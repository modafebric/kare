# KARE — GPT kod incelemesi (2026-12-11)

## Kapsam ve sınır

İnceleme main dalının kaynak modülleri, derleme betiği, Firestore kuralları, Cloud Functions ve GitHub Actions iş akışları üzerinden statik olarak yapıldı. Bu belge otomatik tarama + kod okuması bulgularını kaydeder; tüm cihazlarda/hesaplarda tüm davranışların hatasız olduğunu kanıtlamaz. Firebase üretim verisine erişim veya iPhone üzerinde gerçek cihaz testi yapılmadı.

## Bu PR'da düzeltilen bulgular

1. **Kamera kapanırken yerel müzik Object URL'si sızabiliyordu.** Kayıt normal yoldan durdurulursa URL serbest bırakılıyordu; kamera penceresi erken kapatılırsa yalnızca Audio duraklatılıyordu. URL açıkça izlenip hem normal durdurmada hem kapatmada serbest bırakılıyor.
2. **Canlı yayın sayfası pagehide olduğunda WebRTC/medya ve dizin dinleyicisi temizliği eksikti.** Oda sonlandırma/ayrılma isteğinden sonra ortak liveCleanup() çağrılıyor; listener'lar, peer bağlantıları ve yerel kamera/mikrofon track'leri kapatılıyor. Ayrıca aktif oda olmasa bile canlı yayın dizini Firestore aboneliği kapatılıyor; sayfa geri açıldığında liveStrip yeniden bağlanabiliyor.

## Bulunan, ancak bu PR'da güvenle tamamlanamayan önemli konular

1. **Canlı yayın için 8 izleyici sınırı sunucu tarafında garanti edilmiyor.** İstemci en fazla 8 kişiyi peer bağlantısına alıyor; Firestore viewers/{uid} oluşturma kuralı ise atomik bir kapasite rezervasyonu yapmıyor. 9. ve sonraki kullanıcılar Firestore'a joined kaydı yazabilir. Bunu gerçek sınır yapmak için güvenilir Cloud Function/transaction ile rezervasyon ve kurallarda istemci doğrudan yazımının kapatılması gerekir. p2-api.js ve firestore.rules Claude'un açık görev alanında olduğundan bu PR'da değiştirilmedi.
2. **Eski kullanıcı gizlilik listelerinin geçişi tamamlanmamış olabilir.** firestore.rules içindeki users/{uid} okuması oturum açmış herkese açık. Güncel p2-api.js updateMe yeni yazımlarda mut/fav/hw/dis/rej/rejT alanlarını users/{uid}/priv/lists altına yazıp genel belgedeki kopyalarını silmek üzere işaretliyor; ancak yorumunda da belirtildiği gibi eski genel kopyalar ancak kullanıcı bu ayarları yeniden yazınca kaldırılıyor. Eski kayıtların tamamı için açık bir tek seferlik migration görünmüyor. Bu nedenle eski kullanıcı belgelerindeki alanlar, temizlenene kadar diğer oturumlarca okunabilir. Claude'un migration/rules göreviyle doğrulanmalı.
3. **TURN sunucusu yapılandırılmamış.** Canlı yayın ve arama yalnızca STUN sunucuları kullanıyor. Bazı mobil operatör/Wi-Fi/NAT koşullarında eşler arası bağlantı kurulamayabilir. Güvenilir TURN servisi/kimlik bilgisi ve gerçek ağ testi gerekiyor.
4. **Firestore kuralları için emulator regresyon testleri mevcut iş akışında görünmüyor.** rules.yml, main dalına kurallar değişikliği geldiğinde kuralları Firebase'e dağıtıyor; dağıtımdan önce emulator izin/ret test adımı eklenmeli.
5. **Hesap silme işlemi alt koleksiyonların tamamını temizlemiyor.** p2-api.js içindeki deleteAccount; kullanıcının posts/stories/highlights belgelerini, users/{uid}/priv/lists ve profil/handle belgelerini siliyor. Ancak users/{uid}/saved, notifs, priv/cf, priv/push gibi diğer alt koleksiyonlar ve kullanıcının sohbet/mesaj kayıtları için kapsamlı silme/anonimleştirme akışı görünmüyor. Firebase'de üst belgeyi silmek alt koleksiyonları otomatik silmez. Bu, veri saklama ve gizlilik açısından ürün kararıyla tamamlanmalı; p2-api.js Claude'un sahipliğinde olduğundan bu PR'da değiştirilmedi.
6. **Gerçek cihaz doğrulaması yok.** Özellikle iPhone Safari/PWA kamera-mikrofon izinleri, arka plana geçiş, canlı ses, yeniden bağlanma ve çoklu klip dışa aktarma gerçek cihazda sınanmalı.

Profil satırındaki canlı yayın başlatma düğmesinin bulunmaması hata olarak değerlendirilmedi: Claude bu düğmeyi dar ekranlarda profil satırının taşmaması için bilinçli kaldırmış; yayın kamera CANLI modu ve + menüsünden başlatılıyor.

## Kontrol edilenler

- Kaynak modüller ve kaynak/build.py sırası.
- Kök derlenmiş dosyaların elle düzenlenmemesi.
- Firebase istemci API'si ile canlı yayın çağrılarının eşleşmesi.
- Firestore canlı oda, izleyici, SDP/ICE, yorum ve kalp izinleri.
- Cloud Functions bildirim tetikleyicileri.
- GitHub Actions derleme, kurallar dağıtımı ve mobil derleme iş akışları.

## Doğrulama

PR CI sonucu gelmeden derlemenin geçtiği söylenemez. CI başarılı olsa bile bu, Firestore güvenlik testlerinin veya gerçek iPhone/WebRTC testlerinin yerine geçmez.
