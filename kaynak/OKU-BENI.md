# Kare — kaynak kod ve birlikte çalışma kuralları

Site dosyaları (index.html, app.js, app.css, sw.js) **derlenmiş** dosyalardır. Onları elle düzenlemeyin;
bir sonraki derleme değişikliklerinizi siler.

## Nereyi düzenlemeli
- `kaynak/src/p*.js` — uygulama kodu. Derleme bunları `build.py` içindeki `names` sırasıyla tek bir
  `app.js` dosyasında birleştirir. Bu yüzden tüm üst düzey fonksiyonlar ortak (global) isimlerdir.
- `kaynak/src/base.css`, `new.css`, `kare-ui.css` — stiller, bu sırayla birleşir (son yazılan kazanır).
- `firestore.rules` — Firestore güvenlik kuralları. `main`'e gönderilince GitHub Actions otomatik yükler.

## Derleme
```
python3 kaynak/build.py ..
```
Bu komut `app.js` ve `app.css`'i depo köküne yazar, sürüm etiketini (hash) `index.html` ve `sw.js`
içinde günceller ve `node --check` ile söz dizimini denetler. Kaynakla birlikte derlenmiş dosyaları da commit'leyin.

## Dallar
- `main` canlı sitedir (GitHub Pages). Doğrudan `main`'e göndermeyin.
- Değişiklikleri ayrı bir dalda yapın (ör. `kare-v2`) ve Burak'a haber verin; birleştirme, test ve
  yayına alma `main` üzerinde yapılır.
- Çalışmaya başlamadan önce `main`'i çekin; aynı dosyanın aynı satırını iki kişi aynı anda düzenlemesin.
