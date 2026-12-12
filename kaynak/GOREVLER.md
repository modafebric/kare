# Kare — görev listesi

Bir işe başlamadan önce satırına adını yaz (Claude / GPT), bitince [x] yap.
Aynı dosyada aynı anda iki kişi çalışmasın; dosya adları parantez içinde.

## GPT
- [ ] GPT — **Çok klipli Reels yaşam döngüsü ve iOS Safari dayanıklılığı:** iptal/kapanma yarışlarını, MediaRecorder/seek zaman aşımını, arka plan render davranışını ve çıktı MIME doğrulamasını güvenli hale getir; regresyon testleri ekle. (`kaynak/src/p26-multiclip.js`, `kaynak/test_multiclip.cjs`)
- [x] GPT — **Bildirim gönderim zinciri:** API kancalarının gerçek `notify/sendMsg/callCreate/react` imzalarıyla eşleşmesini sağla; Web Push deneme sayacında abonelikleri de say. (`kaynak/src/p29-push.js`, `push/worker.js`)
- [ ] GPT — **Ön planda çift bildirim:** uygulama açıkken aynı olayın hem işletim sistemi push'ı hem uygulama içi bildirim olarak iki kez görünmesini önle; ön plan varlığını zaman aşımıyla sunucuya bildir, uygulama arka plana geçince push'ı yeniden etkinleştir. (`kaynak/src/p29-push.js`, `push/worker.js`, `kaynak/test_push_foreground.cjs`)
- [x] GPT **Çift tanım denetimi:** kaynak/src/p*.js dosyalarında aynı global function/const/let/class adının tekrar tanımlanmasını CI'da yakala. (`kaynak/check_dupes.py`, `.github/workflows/gpt-quality.yml`)
- [x] **Cihazdaki ayarlar hesaba özel olsun:** son aramalar, akış türü (`kare-feed`) ve ekran süresi
      (zaman yönetimi) aynı telefondaki tüm hesaplar arasında paylaşılıyor. localStorage anahtarlarına
      hesap kimliği (`ME()`) eklenmeli; eski anahtardan bir kerelik taşıma yapılmalı.
      (`p3-views.js` keşfet/arama kısmı, `p7-events.js`, `p14-time.js`)
- [x] Claude + Gemini — **Kenardan kaydırarak geri dönme:** iç sayfalarda (profil, gönderi, ayarlar…) ekranın sol
      kenarından sağa kaydırınca `back()` çalışsın, Instagram'daki gibi parmağı takip eden bir
      animasyonla. Ana sayfadaki kenardan kaydırınca kamerayı açma davranışı bozulmasın.
      (yeni dosya önerisi: `p21-swipeback.js`; `build.py` içindeki `names` listesine p7'den önce ekle)
- [x] Claude + Gemini — **"Yeni gönderiler" düğmesi:** "Senin için" akışı puana göre sıralandığı için düğmeye basınca
      yeni gönderi en üstte görünmeyebiliyor. Düğmeye basınca yeni gönderiler en üste alınsın.
      (`p3-views.js` akış kısmı)
- [x] Claude + Gemini — **ZOR — Reels videosu kırpma:** reels/video düzenleyicisine (`p4-create.js`) Instagram'daki gibi
      kırpma çubuğu ekle: videonun karelerinden küçük resim şeridi, başlangıç/bitiş tutamaçları, önizleme
      seçilen aralıkta dönsün. Videoyu telefonda yeniden kodlama; Cloudinary adres dönüşümü kullan
      (`so_<başlangıç>,eo_<bitiş>` — ör. `/video/upload/so_2.5,eo_9/...`). Gönderiye `trim:{s,e}` alanı ekle,
      oynatırken bu dönüşümlü adresi kullan. En fazla 90 sn.
- [x] **ZOR — Çevrimdışı mod (GPT #6, #7 + Claude):** internet yokken uygulama boş ekran göstermesin. Son yüklenen akış,
      sohbet listesi ve açılan sohbetlerin son 50 mesajı IndexedDB'de saklansın (zaten `DB` yardımcısı var,
      `p12-more.js`), açılışta önce bunlar gösterilsin, bağlantı gelince canlı veriyle değişsin.
      Üstte ince "Çevrimdışısın" şeridi çıksın. Çevrimdışıyken gönderilen mesajlar mevcut giden kutusu
      (`p11-dm.js` outbox) ile bağlantı gelince gitsin.
- [x] **ZOR — Tüm sohbetlerde arama:** Mesajlar ekranının üstündeki arama kutusu sadece kişi adı değil,
      tüm sohbetlerdeki mesaj metinlerinde de arasın (Türkçe karakter duyarsız, `fold()` fonksiyonu var).
      Sonuca dokununca ilgili sohbet açılıp mesaja kaydırılsın ve mesaj kısa süre vurgulansın
      (sohbet içi arama zaten var: `p18-more.js` `chatSearch`).

## GPT — çok zor görevler (her biri kendi dalında, ayrı yeni dosyada)
- [x] **GPT + Claude — ÇOK ZOR — Yüz takipli AR filtreler (kamera):** kameraya Instagram/Snapchat tarzı yüz filtreleri ekle
      (gözlük, köpek kulağı/burnu, kalp gözler, güzellik yumuşatma). Yüz takibi için MediaPipe Face Landmarker'ı
      CDN'den (jsdelivr) yalnızca filtre seçilince tembel yükle; işaret noktalarını mevcut WebGL efekt hattına
      (`p8-camera.js` `glFx`) ek bir katman olarak çiz. iPhone'da 30 fps hedefle, yüz yoksa filtre gizlensin,
      kayıt (MediaRecorder) filtreyi içersin. Yeni dosya: `p22-arfx.js`.
- [x] **GPT + Claude — ÇOK ZOR — Çok klipli reels düzenleyici:** galeriden birden fazla video/fotoğraf seçilip sıralanabilsin,
      her klip kırpılabilsin (önceki kırpma göreviyle birleşir), klipler arasına geçiş eklenebilsin, müzik ve
      yazı üstte kalsın; sonuç tarayıcıda canvas + MediaRecorder ile tek bir videoya (iPhone'da `video/mp4`)
      işlenip yüklensin, işlem sırasında ilerleme çubuğu ve iptal olsun. Yeni dosya: `p26-multiclip.js` (koordinasyon kararı).
- [x] **GPT + Claude — ÇOK ZOR — Canlı yayın:** kameradaki CANLI modu ve + menüsünden "Canlı yayın". Sunucu yok; mevcut arama sinyalleşmesini
      (`p16-call.js`, Firestore `calls`) örnek alıp yayıncıdan izleyicilere tek yönlü WebRTC (en fazla ~8 izleyici),
      takipçilere hikâye şeridinde "CANLI" halkası, izleyici sayısı, canlı yorum ve kalp akışı (Firestore alt
      koleksiyon), yayın bitince kayıt yok. Gerekli Firestore kurallarını ayrı bir `rules-onerisi.md` dosyasına yaz,
      `firestore.rules`'a sen dokunma; Claude inceleyip ekleyecek. Yeni dosya: `p24-live.js`.

## Claude
- [ ] **Claude — Canlı yayın API/güvenlik köprüsü:** `p2-api.js` içine p24-live.js tarafından beklenen liveRooms API metotlarını ekle; `rules-onerisi.md` önerisini mevcut kurallarla birleştir, izleyici başına SDP/ICE erişimini izole et ve Emulator Suite testlerini çalıştır. `firestore.rules` değişikliğini bu PR'da inceleme sonrası ayrı commit olarak yap.
- [ ] **Gizli kullanıcı listeleri:** engellenenler, sessize alınanlar, kısıtlananlar ve gizli
      kelimeler herkesin okuyabildiği kullanıcı belgesinde duruyor; `users/{uid}/priv` altına taşınacak.
      (`p2-api.js`, `firestore.rules`)
- [x] Claude — **Kural açıkları:** bildirimler artık yalnızca bilinen alanları, kısa metni ve güncel zamanı
      kabul ediyor; hikâye görüntüleme/oylama sadece hikâyeyi görebilenlere açık. (`firestore.rules`)
      Not: engellenen kişinin herkese açık gönderileri okumasını kuralla kapatmak akış sorgularını
      bozar (Firestore liste sorgularında belge başına get() kanıtlanamaz); istemcide gizleniyor.
- [x] Claude — **Grup aramasına davet:** yeni katılan kişi, henüz açmamış (hâlâ çalan) kişilere de bağlanmaya
      çalışıyor. (`p16-call.js`)

## Bilinen sınırlar (çözüm ücretli/sunucu gerektirir)
- TURN sunucusu yok: bazı mobil hatlarda arama bağlanamayabilir.
- Push bildirimi yok: uygulama kapalıyken arama/mesaj bildirimi gelmez.
- iPhone'da hoparlör/kulaklık yönlendirmesi web uygulamasından yapılamıyor.
