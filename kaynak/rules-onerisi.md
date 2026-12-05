# Canlı yayın Firestore kuralları — Claude incelemesi için öneri

Bu dosya ÖNERİDİR; firestore.rules dosyasına uygulanmış değildir. Mevcut kurallarla birleştirilip Firebase Emulator Suite üzerinde test edilmeden yayımlanmasın.

## Veri modeli

- liveRooms/{roomId}: owner, title, state (live / ended), visibility, createdAt, endedAt.
- liveRooms/{roomId}/viewers/{uid}: uid, state (joined / left), joinedAt, lastSeen.
- liveRooms/{roomId}/signals/{uid}: yalnızca bu izleyiciye ait offer ve answer SDP alanları.
- liveRooms/{roomId}/viewers/{uid}/hostIce/{candidateId} ve viewerIce/{candidateId}: WebRTC ICE adayları.
- liveRooms/{roomId}/comments/{commentId}: from, x, t.
- liveRooms/{roomId}/hearts/{uid}: kullanıcının kalp gönderme kaydı.

## Güvenlik gereksinimleri

1. Yalnızca doğrulanmış oturum açmış kullanıcılar erişebilir.
2. Yayın oluştururken owner == request.auth.uid; başlık en fazla 80 karakter; durum ilk yazımda live.
3. Yayını yalnızca sahibi ended yapabilir. Sahiplik, owner ve createdAt alanları değiştirilemez.
4. Yayını listeleyen sorgular state == live ve visibility == public ile sınırlandırılmalı. Özel yayınlar için ayrıca takipçi/izin kontrolü uygulanmalı.
5. Engellenen taraflar birbirlerinin yayınına katılamamalı. Özel hesap görünürlüğü canSee(owner) ile kontrol edilmeli.
6. İzleyici yalnızca kendi viewers/{uid} kaydını oluşturabilir/güncelleyebilir. Oda sahibi izleyici listesini okuyabilir; diğer izleyiciler birbirlerinin kişisel kayıtlarını okuyamaz.
7. SDP sinyali yalnızca yayın sahibi ve ilgili izleyici tarafından okunabilir/yazılabilir. Bir izleyici başka izleyicinin SDP/ICE verisine erişemez.
8. ICE adayları yalnızca ilgili yayıncı-izleyici çifti arasında okunup yazılabilir; aday başına belge kullanılmalı, sınırsız büyüyen array alanı kullanılmamalı.
9. Yorumlar yalnızca canlı yayına katılmış kullanıcılarca oluşturulabilir; from == request.auth.uid, x 1–240 karakter, t makul zaman aralığında olmalı. Yorumlar okunurken engelleme ve yayın görünürlüğü korunmalı.
10. Kalp spam'ini azaltmak için kullanıcı başına kısa zaman aralığında tek kalp belgesi/işlemi veya sunucu tarafı oran sınırlaması kullanılmalı. İstemci sayacına güvenilmemeli.
11. Yayın sahibi yayını bitirdiğinde yeni katılımlar ve yeni yorumlar reddedilmeli. Eski oda ve sinyal verileri için TTL/temizlik planı belirlenmeli.
12. İstemci tarafından gönderilen viewerCount değerine güvenilmemeli; sayı izleyici belgelerinden türetilmeli veya güvenilir sunucu işlemiyle güncellenmeli.

## Önemli mimari not

Mevcut calls koleksiyonundaki kurallar iki taraflı arama için yazılmıştır (from / to). Canlı yayın için bu kuralları gevşetip aynı belgeyi herkese açmayın. Ayrı liveRooms hiyerarşisi ve katılımcı başına izole sinyal belgeleri kullanılmalı.

## Kabul testleri

- Oturumsuz kullanıcı oda, sinyal, yorum veya ICE okuyamaz/yazamaz.
- A kullanıcısı B'nin yayınını başlatamaz veya bitiremez.
- İzleyici X, izleyici Y'nin SDP/ICE verisini okuyamaz.
- Yayına katılmamış kullanıcı yorum/kalp gönderemez.
- Yayın bittiğinde yeni izleyici ve yorum oluşturulamaz.
- Engellenmiş kullanıcı yayına erişemez.
- Sekizden fazla eşzamanlı izleyiciye izin verilmez; bu sınır yalnızca istemciye bırakılmayıp kurallarla/işlem katmanıyla desteklenir.
- Firestore Emulator ile izin verilen ve reddedilen her işlem ayrı ayrı doğrulanır.
