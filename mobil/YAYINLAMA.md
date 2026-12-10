# Kare'yi App Store ve Google Play'de yayınlama

Kod tarafı hazır. Her güncellemede GitHub, Android uygulamasını (AAB + APK) kendisi derliyor. iOS'u da Apple anahtarları eklenince derleyip TestFlight'a yüklüyor. Aşağıdakiler yalnızca senin hesabınla yapılabilen adımlar. Hepsi iPhone'dan Safari ile yapılabilir.

## 0. Bana söylemen gerekenler
- **Destek e-posta adresi:** Gizlilik ve koşullar sayfalarında görünecek. Mağazalar zorunlu tutuyor.
- **Yönetici Gmail adresin:** Moderasyon paneli bu adresle açılır.

## 1. Firebase (anlık bildirimler için)
1. console.firebase.google.com adresinde **kare-burak-34e3b** projesine gir, sol alttan **Yükselt**'e dokun ve **Blaze** planını seç. Kullandıkça ödersin. **Bütçe uyarısı** kur, örneğin 10 $.
2. console.cloud.google.com/iam-admin/iam?project=kare-burak-34e3b adresini aç.
   1. `firebase-adminsdk-fbsvc@kare-burak-34e3b.iam.gserviceaccount.com` satırında kalem simgesine dokun.
   2. **Rol ekle**'ye dokun ve **Düzenleyici (Editor)** rolünü seç.
   3. Kaydet.
3. Bana "Firebase tamam" yaz. Bildirim sunucusunu ben yüklerim.

## 2. Apple App Store
1. **Geliştirici hesabı:** developer.apple.com/programs/enroll adresinden kaydol. Ücreti yılda 99 $. Onay 1–2 gün sürebilir.
2. **Uygulama kimliği:**
   1. developer.apple.com/account/resources/identifiers adresine gir ve **+** simgesine dokun.
   2. **App IDs** seç, Bundle ID olarak `com.modafebric.kare` yaz.
   3. **Push Notifications** kutusunu işaretle.
3. **App Store Connect'te uygulama:**
   1. appstoreconnect.apple.com adresinde **Uygulamalar**'a, ardından **+** ve **Yeni Uygulama**'ya dokun.
   2. Ad: **Kare**. Dil: Türkçe. Bundle ID: `com.modafebric.kare`. SKU: `kare`.
4. **Derleme anahtarı:**
   1. App Store Connect'te **Kullanıcılar ve Erişim → Entegrasyonlar → App Store Connect API** bölümünü aç.
   2. **+** ile yeni anahtar oluştur, rolü **Yönetici (Admin)** olsun.
   3. **Anahtar kimliğini (Key ID)** ve **Düzenleyen kimliğini (Issuer ID)** not et.
   4. `.p8` dosyasını indir. **Bu dosya yalnızca bir kez indirilebilir.**
5. **Bildirim anahtarı (APNs):**
   1. developer.apple.com/account/resources/authkeys adresinde **+** simgesine dokun.
   2. **Apple Push Notifications service (APNs)** seç ve `.p8` dosyasını indir.
   3. Firebase konsolunda **Proje ayarları → Cloud Messaging → Apple uygulaması → APNs kimlik doğrulama anahtarı → Yükle** yolunu izle.
   4. Yüklediğin dosyayı, onun Key ID'sini ve Team ID'ni gir.
6. **GitHub'a gizli değerleri ekle:**
   1. github.com/modafebric/kare/settings/secrets/actions adresinde **New repository secret**'e dokun.
   2. Şu 4 değeri ekle:
      - `ASC_KEY_ID`: 4. adımdaki Key ID
      - `ASC_ISSUER_ID`: 4. adımdaki Issuer ID
      - `ASC_KEY_P8`: 4. adımdaki .p8 dosyasının **tüm metni**. İpucu: Dosyalar uygulamasında adını `.txt` yapınca açılıp kopyalanabilir.
      - `APPLE_TEAM_ID`: developer.apple.com/account sayfasında **Üyelik ayrıntıları → Team ID**
   3. **Bu değerleri sohbete yazma.**
7. Bana "Apple tamam" yaz. Derlemeyi başlatırım ve uygulama birkaç dakika içinde **TestFlight**'a düşer. iPhone'una TestFlight uygulamasını kurup Kare'yi dene.
8. **İncelemeye gönder.** App Store Connect'te şunları doldur:
   - **Gizlilik politikası URL'si:** https://modafebric.github.io/kare/gizlilik.html
   - **Destek URL'si:** https://modafebric.github.io/kare/kosullar.html
   - **Ekran görüntüleri:** 6,9" ve 6,5" iPhone boyutlarında, en az 3'er tane.
   - **App Review bilgileri:** Bir **deneme hesabı** (e-posta + şifre) ver. Apple, girişli uygulamalarda bunu ister.
   - **Yaş derecelendirmesi:** Kullanıcı içeriği olduğu için büyük olasılıkla **13+** ya da **16+** çıkar.
   - **Uygulama gizliliği** formu:
     - **Toplanan veriler:** e-posta, kullanıcı içeriği, fotoğraf/video, kullanıcı kimliği.
     - **İzleme (tracking):** yok.

## 3. Google Play
1. **Geliştirici hesabı:** play.google.com/console/signup adresinden kaydol. Tek seferlik 25 $ ödersin ve kimlik doğrulaması yaparsın.
2. **Uygulama oluştur:** Ad **Kare**, uygulama türü Uygulama, ücretsiz.
3. **Uygulama içeriği** formlarını doldur:
   - **Gizlilik politikası:** https://modafebric.github.io/kare/gizlilik.html
   - **Veri güvenliği:** E-posta, fotoğraf/video ve kullanıcı içeriği toplanıyor. Veriler aktarım sırasında şifreleniyor. Kullanıcı hesabını silebiliyor.
   - **Hedef kitle:** 13 yaş ve üzeri.
   - **İçerik derecelendirme anketi** ve **Reklam yok** beyanı.
4. **İlk sürüm:**
   1. github.com/modafebric/kare/releases/tag/android-son sayfasından **Kare.aab** dosyasını indir.
   2. Play Console'da **Test → Kapalı test** bölümünde yeni sürüm oluştur ve bu dosyayı yükle.
   3. **Play Uygulama İmzalama**'yı kabul et.
5. **12 testçi, 14 gün:** Yeni kişisel hesaplarda zorunlu. En az 12 kişinin (tercihen 15–20) Gmail adresini kapalı teste ekle. Bu kişiler 14 gün boyunca testte kalmalı ve uygulamayı kullanmalı. Sonra **Üretime erişim başvurusu** yaparsın.
6. **İsteğe bağlı otomatik yükleme:**
   1. Play Console'da **Kullanıcılar ve izinler → Yeni kullanıcı davet et** bölümüne git.
   2. `firebase-adminsdk-fbsvc@kare-burak-34e3b.iam.gserviceaccount.com` adresini **Sürüm yöneticisi** olarak ekle.
   3. Bana yaz. Bundan sonra her güncelleme Play'e kendiliğinden yüklenir.

**Android telefona hemen denemek için:** Aynı sayfadaki **Kare.apk** dosyası doğrudan kurulabilir.

## Bilinmesi gerekenler
- **Apple reddi riski:** Apple, web tabanlı uygulamaları "web sitesinden farkı yok" diyerek reddedebilir (kural 4.2). Kare'de anlık bildirim, telefonun paylaşma menüsü, titreşim, kamera ve arama gibi yerel özellikler var; yine de ilk incelemede ek soru gelebilir. Gelirse bana ilet.
- **Güncellemeler:** Web sürümü her zaman anında güncellenir. Mağaza sürümünü güncellemek için yeni derleme gerekir; bu da her `main` güncellemesinde otomatik başlar.
