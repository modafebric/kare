# KARE KAPSÜL — Claude için güvenlik tasarım notu

Bu dosya öneridir; mevcut `firestore.rules` dosyasına uygulanmış değildir.

## Önerilen veri modeli
- `capsules/{capsuleId}`: `owner`, `title`, `description`, `openAt`, `createdAt`, `state`, `memberCount`.
- `capsules/{capsuleId}/members/{uid}`: `role`, `joinedAt`, `status`.
- `capsules/{capsuleId}/items/{itemId}`: `by`, `type`, `storagePath` veya kontrollü medya referansı, `caption`, `createdAt`.
- Davet kodları düz metin tutulmamalı; yüksek entropili kodun hash'i, sona erme zamanı, kullanım sınırı ve iptal durumu saklanmalı.

## Zorunlu güvenlik koşulları
1. Kimliği doğrulanmamış kullanıcı hiçbir kapsül verisini okuyamaz veya yazamaz.
2. Kapsül ve öğe okumaları yalnızca aktif üyeye açık olmalı.
3. Üyelik yalnızca geçerli davet üzerinden kurulmalı; istemci kendisini doğrudan üye yazamamalı.
4. Sahiplik, zaman damgaları, üye rolü ve sayaç alanları istemciden keyfî güncellenememeli.
5. Açılma tarihi sunucu zamanı ile doğrulanmalı. İstemci saati yalnızca görsel sayaç içindir.
6. Kilitli kapsülün medya URL/token'ı istemciye verilmemeli. Kalıcı herkese açık Cloudinary URL'si bu gizlilik modeline uygun değildir; korumalı teslimat veya sunucu aracılığı gerekir.
7. Üye ayrılma/çıkarılma, kapsül silme, davet iptali ve limitler için sahiplik doğrulaması yapılmalı.
8. Başlık/açıklama/altyazı uzunlukları, öğe türü, dosya boyutu ve toplam öğe sayısı sınırlandırılmalı.
9. Açılma anında herkese açık hale getirme ayrı bir kullanıcı tercihi olmalı; varsayılan özel kalmalı.

## İstemci API sözleşmesi
- `capsuleList()` → kullanıcının üye olduğu kapsüller (özet alanlar).
- `capsuleCreate({title, description, openAt})` → kapsül kimliği.
- `capsuleWatch(id, callback)` → yalnızca yetkili üyeye veri akışı; unsubscribe döndürür.
- `capsuleJoin(code)` → davet kodunu doğrular ve üyeliği kurar.
- `capsuleAddItem(id, file, {type, caption})` → dosyayı özel/korumalı depolamaya yükler; üye ve zaman koşullarını sunucuda doğrular. Cloudinary public upload URL'si kullanılmamalı.

Bu sözleşme arayüzün ihtiyaçlarını tarif eder; güvenlik kuralları ve medya erişimi tasarlanıp test edilmeden canlıya alınmamalıdır.
