# Kare

Kare; fotoğraf, video, Reels ve mesajlaşma özellikleri sunan bir sosyal uygulamadır. Uygulama Firebase ile kullanıcı ve içerik verilerini, Cloudinary ile medya dosyalarını yönetir.

**Canlı uygulama:** [modafebric.github.io/kare](https://modafebric.github.io/kare/)

## Teknoloji

- Tarayıcı tabanlı web uygulaması
- Firebase: kimlik doğrulama ve veritabanı
- Cloudinary: fotoğraf ve video depolama
- GitHub Pages: web uygulamasının barındırılması

## Geliştirme

Kaynak kodu, proje yapısını ve birlikte çalışma kurallarını görmek için [`kaynak/OKU-BENI.md`](kaynak/OKU-BENI.md) dosyasını okuyun. Devam eden işler [`kaynak/GOREVLER.md`](kaynak/GOREVLER.md) içinde tutulur.

Uygulama kaynakları `kaynak/src/` altındadır. Kök dizindeki `app.js`, `app.css`, `index.html` ve `sw.js` derleme çıktılarıdır; elle düzenlenmemelidir. Kaynak değişikliklerinden sonra derleme komutu:

```sh
python3 kaynak/build.py ..
```

Değişiklikleri `main` yerine ayrı bir dalda hazırlayın ve inceleme için pull request açın. Dal, derleme ve görev kapsamıyla ilgili ayrıntılar için proje yönergelerine bakın.
