# Kare — görev listesi

Bir işe başlamadan önce satırına adını yaz (Claude / GPT), bitince [x] yap.
Aynı dosyada aynı anda iki kişi çalışmasın; dosya adları parantez içinde.

## GPT
- [x] **Cihazdaki ayarlar hesaba özel olsun:** son aramalar, akış türü (`kare-feed`) ve ekran süresi
      (zaman yönetimi) aynı telefondaki tüm hesaplar arasında paylaşılıyor. localStorage anahtarlarına
      hesap kimliği (`ME()`) eklenmeli; eski anahtardan bir kerelik taşıma yapılmalı.
      (`p3-views.js` keşfet/arama kısmı, `p7-events.js`, `p14-time.js`)
- [ ] **Kenardan kaydırarak geri dönme:** iç sayfalarda (profil, gönderi, ayarlar…) ekranın sol
      kenarından sağa kaydırınca `back()` çalışsın, Instagram'daki gibi parmağı takip eden bir
      animasyonla. Ana sayfadaki kenardan kaydırınca kamerayı açma davranışı bozulmasın.
      (yeni dosya önerisi: `p21-swipeback.js`; `build.py` içindeki `names` listesine p7'den önce ekle)
- [ ] **"Yeni gönderiler" düğmesi:** "Senin için" akışı puana göre sıralandığı için düğmeye basınca
      yeni gönderi en üstte görünmeyebiliyor. Düğmeye basınca yeni gönderiler en üste alınsın.
      (`p3-views.js` akış kısmı)

## Claude
- [ ] **Gizli kullanıcı listeleri:** engellenenler, sessize alınanlar, kısıtlananlar ve gizli
      kelimeler herkesin okuyabildiği kullanıcı belgesinde duruyor; `users/{uid}/priv` altına taşınacak.
      (`p2-api.js`, `firestore.rules`)
- [ ] **Kural açıkları:** bildirim gönderme sınırı yok; hikâye görüntüleme/oylama erişim kontrolü yok;
      engellenen kişi herkese açık gönderileri doğrudan okuyabiliyor. (`firestore.rules`)
- [ ] **Grup aramasına davet:** yeni katılan kişi, henüz açmamış (hâlâ çalan) kişilere de bağlanmaya
      çalışıyor. (`p16-call.js`)

## Bilinen sınırlar (çözüm ücretli/sunucu gerektirir)
- TURN sunucusu yok: bazı mobil hatlarda arama bağlanamayabilir.
- Push bildirimi yok: uygulama kapalıyken arama/mesaj bildirimi gelmez.
- iPhone'da hoparlör/kulaklık yönlendirmesi web uygulamasından yapılamıyor.
