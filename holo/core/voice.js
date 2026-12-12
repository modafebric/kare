// Sesli komut motoru — iki mod aynı motoru kullanır.
// Tanıma: Web Speech API (Android Chrome: Google bulut tanıma; iPhone Safari 14.5+: Apple tanıma).
// Sınır: iPhone'da ana ekrana eklenmiş web uygulamasında ve uygulama içi WebView'de (Capacitor) tanıma
// çalışmaz; orada yerel eklenti gerekir. Bu durumda yazılı komuta düşülür.
// Konuşma: speechSynthesis, Türkçe ses varsa onu seçer.

export function voiceCaps() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const standalone = matchMedia?.('(display-mode: standalone)').matches || navigator.standalone === true;
  const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const wv = !!window.Capacitor || /; wv\)/.test(navigator.userAgent);
  const listen = !!SR && !(ios && (standalone || wv));
  return {
    listen, speak: 'speechSynthesis' in window,
    note: !SR ? 'Bu tarayıcı sesli komutu desteklemiyor; yazarak konuşabilirsin.'
      : (ios && standalone) ? 'iPhone, ana ekrana eklenmiş web uygulamasında sesli komuta izin vermiyor; Safari\'de açarsan çalışır.'
      : (ios && wv) ? 'Uygulama içi tarayıcıda sesli komut için yerel eklenti gerekiyor (planlandı).' : ''
  };
}

export class Voice {
  constructor(lang = 'tr-TR') { this.lang = lang; this.rec = null; this.trVoice = null; this._pickVoice(); }

  _pickVoice() {
    if (!('speechSynthesis' in window)) return;
    const choose = () => { const vs = speechSynthesis.getVoices(); this.trVoice = vs.find(v => v.lang?.toLowerCase().startsWith('tr')) || null; };
    choose(); speechSynthesis.onvoiceschanged = choose;
  }

  /** Bir kez dinler; sonucu döndürür. Kullanıcı dokunuşuyla başlatılmalı (tarayıcı kuralı). */
  listenOnce({ onInterim } = {}) {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) return Promise.reject(new Error('desteklenmiyor'));
    return new Promise((res, rej) => {
      const r = new SR(); this.rec = r;
      r.lang = this.lang; r.interimResults = true; r.maxAlternatives = 1; r.continuous = false;
      let final = '';
      r.onresult = e => {
        let interim = '';
        for (let i = e.resultIndex; i < e.results.length; i++) {
          const s = e.results[i][0].transcript;
          if (e.results[i].isFinal) final += s; else interim += s;
        }
        onInterim?.(final || interim);
      };
      r.onerror = e => rej(new Error(e.error || 'hata'));
      r.onend = () => { this.rec = null; res(final.trim()); };
      try { r.start(); } catch (e) { rej(e); }
    });
  }

  stop() { try { this.rec?.stop(); } catch (e) {} }

  /** Metni seslendirir; konuşma boyunca onTalk(true/false) çağrılır (karakter ağız/kafa hareketi için). */
  speak(text, { onTalk } = {}) {
    return new Promise(res => {
      if (!('speechSynthesis' in window) || !text) { onTalk?.(true); setTimeout(() => { onTalk?.(false); res(); }, Math.min(6000, 60 * (text || '').length)); return; }
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = this.lang; if (this.trVoice) u.voice = this.trVoice; u.rate = 1.02; u.pitch = 1.05;
      u.onstart = () => onTalk?.(true);
      u.onend = u.onerror = () => { onTalk?.(false); res(); };
      speechSynthesis.speak(u);
    });
  }
}
