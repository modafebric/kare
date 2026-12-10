#!/usr/bin/env python3
"""Detect duplicate top-level declarations across KARE source modules.

The build concatenates kaynak/src/p*.js into one classic script, so declarations
in separate modules share the same global lexical environment. This lightweight
lexer ignores comments and quoted/template strings, and only reports declarations
at the top level. It intentionally does not attempt to parse arbitrary JavaScript.
"""
from __future__ import annotations
import sys
from collections import defaultdict
from dataclasses import dataclass
from pathlib import Path

ROOT = Path(__file__).resolve().parent
SRC = ROOT / "src"
KINDS = {"const", "let", "function", "class"}
ALLOWLIST: set[str] = set()

@dataclass(frozen=True)
class Token:
    value: str
    line: int

def tokenize(source: str) -> list[Token]:
    out: list[Token] = []
    i = 0
    line = 1
    n = len(source)
    previous: str | None = None
    while i < n:
        ch = source[i]
        if ch in " \t\r":
            i += 1
            continue
        if ch == "\n":
            line += 1
            i += 1
            continue
        if source.startswith("//", i):
            end = source.find("\n", i + 2)
            if end < 0:
                break
            i = end
            continue
        if source.startswith("/*", i):
            end = source.find("*/", i + 2)
            if end < 0:
                raise ValueError(f"line {line}: unterminated block comment")
            line += source[i:end + 2].count("\n")
            i = end + 2
            continue

        # Strings and templates are opaque; text inside them is not code.
        if ch in ("'", '"', chr(96)):
            quote = ch
            start_line = line
            i += 1
            while i < n:
                if source[i] == "\\":
                    if i + 1 < n and source[i + 1] == "\n":
                        line += 1
                    i += 2
                    continue
                if source[i] == "\n":
                    line += 1
                if source[i] == quote:
                    i += 1
                    break
                i += 1
            else:
                raise ValueError(f"line {start_line}: unterminated string/template")
            out.append(Token("<string>", start_line))
            previous = "<string>"
            continue

        # Regex literals in expression-start positions must not affect scope.
        if ch == "/" and previous in {
            None, "=", "(", "[", "{", ",", ":", ";", "!", "?", "return",
            "=>", "&&", "||", "??", "case", "throw"
        }:
            start_line = line
            i += 1
            in_class = False
            while i < n:
                cur = source[i]
                if cur == "\\":
                    i += 2
                    continue
                if cur == "\n":
                    break
                if cur == "[":
                    in_class = True
                elif cur == "]":
                    in_class = False
                elif cur == "/" and not in_class:
                    i += 1
                    while i < n and (source[i].isalpha() or source[i].isdigit()):
                        i += 1
                    break
                i += 1
            out.append(Token("<regex>", start_line))
            previous = "<regex>"
            continue

        if ch.isalpha() or ch in "_$" or ord(ch) > 127:
            start = i
            i += 1
            while i < n and (source[i].isalnum() or source[i] in "_$" or ord(source[i]) > 127):
                i += 1
            value = source[start:i]
            out.append(Token(value, line))
            previous = value
            continue

        punct = next((p for p in ("=>", "?.", "++", "--", "&&", "||", "??", "===", "!==", "==", "!=", "<=", ">=", "**", "...") if source.startswith(p, i)), ch)
        out.append(Token(punct, line))
        previous = punct
        i += len(punct)
    return out

def is_identifier(value: str) -> bool:
    return value not in {"<string>", "<regex>"} and (
        value.isidentifier() or (value and (value[0].isalpha() or value[0] in "_$"))
    )

def declarations_in(tokens: list[Token]) -> list[tuple[str, str, int]]:
    found: list[tuple[str, str, int]] = []
    braces = parens = brackets = 0
    previous: str | None = None
    for index, token in enumerate(tokens):
        value = token.value
        top = braces == 0 and parens == 0 and brackets == 0
        if top and value in KINDS:
            expression_context = previous in {"=", "(", "[", ",", ":", "return", "=>", "new"}
            if value in {"function", "class"} and expression_context:
                pass
            elif value in {"function", "class"}:
                j = index + 1
                if value == "function" and j < len(tokens) and tokens[j].value == "*":
                    j += 1
                if j < len(tokens) and is_identifier(tokens[j].value):
                    found.append((tokens[j].value, value, token.line))
            else:
                j = index + 1
                if j < len(tokens) and is_identifier(tokens[j].value):
                    found.append((tokens[j].value, value, token.line))
                    local_b = local_p = local_s = 0
                    k = j + 1
                    while k < len(tokens):
                        v = tokens[k].value
                        if v == "{":
                            local_b += 1
                        elif v == "}":
                            if local_b == 0:
                                break
                            local_b -= 1
                        elif v == "(":
                            local_p += 1
                        elif v == ")":
                            if local_p == 0:
                                break
                            local_p -= 1
                        elif v == "[":
                            local_s += 1
                        elif v == "]":
                            if local_s == 0:
                                break
                            local_s -= 1
                        elif local_b == local_p == local_s == 0:
                            if v == ";":
                                break
                            if v == "," and k + 1 < len(tokens) and is_identifier(tokens[k + 1].value):
                                found.append((tokens[k + 1].value, value, tokens[k + 1].line))
                        k += 1

        if value == "{":
            braces += 1
        elif value == "}":
            braces = max(0, braces - 1)
        elif value == "(":
            parens += 1
        elif value == ")":
            parens = max(0, parens - 1)
        elif value == "[":
            brackets += 1
        elif value == "]":
            brackets = max(0, brackets - 1)
        if value not in {"<string>", "<regex>"}:
            previous = value
    return found

def main() -> int:
    files = sorted(SRC.glob("p*.js"))
    if not files:
        print(f"[ERROR] No p*.js source files found in {SRC}", file=sys.stderr)
        return 2
    declarations: dict[str, list[str]] = defaultdict(list)
    total = 0
    for path in files:
        try:
            tokens = tokenize(path.read_text(encoding="utf-8"))
            for name, kind, line in declarations_in(tokens):
                if name in ALLOWLIST:
                    continue
                declarations[name].append(f"{path.relative_to(ROOT)}:{line} ({kind})")
                total += 1
        except (OSError, UnicodeError, ValueError) as exc:
            print(f"[ERROR] {path.relative_to(ROOT)}: {exc}", file=sys.stderr)
            return 2
    duplicates = {name: locations for name, locations in declarations.items() if len(locations) > 1}
    if duplicates:
        print("[FAIL] Duplicate top-level declarations found:")
        for name, locations in sorted(duplicates.items()):
            print(f"  {name}:")
            for location in locations:
                print(f"    - {location}")
        print("\nRename conflicting symbols with a unique module prefix (for example mc* or arFx*).")
        return 1
    print(f"[OK] Checked {len(files)} source modules and {total} top-level declarations; no duplicates found.")
    return 0

if __name__ == "__main__":
    raise SystemExit(main())
