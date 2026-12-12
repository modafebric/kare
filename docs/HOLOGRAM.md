# KARE Hologram AI — DUAL REALITY mimarisi

Dal: `hologram-ai` · Prototip: `holo/` · Kare uygulamasının koduna (`kaynak/src`, `index.html`, `app.js`) dokunulmadı.

## 1. Kısa sonuç

| | iPhone 17 / 17 Pro (Safari) | Android (Chrome, ARCore'lu) |
|---|---|---|
| **AR modu — tam (zemine sabitlenen karakter)** | Web'de **yok**. Safari WebXR "immersive-ar" desteklemiyor. Yerel uygulama (ARKit/RealityKit) gerekir. | **Var.** WebXR + hit-test + anchor + derinlik + ışık tahmini. |
| **AR modu — kamera görünümü (konum takibi yok)** | Var (prototipte çalışıyor). | Var (WebXR yoksa yedek). |
| **Sesli komut** | Safari'de var (14.5+). Ana ekrana eklenmiş web uygulamasında ve uygulama içi WebView'de **yok** → yerel eklenti gerekir. | Var (Chrome; ses Google'a gider). |
| **Sesli yanıt (TTS)** | Var. | Var. |
| **Hologram modu — simülasyon** | Var (açıkça "SİMÜLASYON" yazar). | Var. |
| **Hologram modu — piramit çıkışı (Pepper hayaleti)** | Var. Fiziksel plastik piramit gerekir. Gerçek hologram değil. | Var. |
| **Hologram modu — gerçek havada görüntü** | **Telefonla tek başına imkânsız.** Harici donanım gerekir (bölüm 4). | Aynı. |

iPhone 17 Pro ve Pro Max'te LiDAR tarayıcı var; temel iPhone 17'de yok. LiDAR yalnızca yerel ARKit uygulamasında kullanılabilir (web'e açık değil). iPhone 17 Pro'nun USB-C'si DisplayPort çıkışı verir; harici ekran/projektörle Pepper hayaleti kurulumu yapılabilir.

## 2. Terimler — neyin ne olduğunu gizlemiyoruz

- **Gerçek hologram:** ışığın girişimiyle kaydedilip yeniden üretilen ışık alanı. Etrafında dolaşınca nesnenin farklı yüzleri görünür, gözlük gerekmez. Telefon ekranı bunu üretemez.
- **Işık alanı (light field) ekranı:** Looking Glass gibi. Gözlüksüz 3D, birden çok kişi aynı anda görür. Görüntü ekranın "içinde/önünde" durur, odanın ortasında havada değil.
- **Pepper hayaleti:** şeffaf yüzeyden yansıma. Plastik piramit, sahne camı. Karakter havada süzülüyor gibi görünür ama bir yansımadır. Kare'de "piramit çıkışı" budur ve arayüz bunu böyle adlandırır.
- **LED pervane (POV):** dönen LED'lerle havada parlak görüntü. Gerçek ortamda havada görünen en ucuz seçenek, ama düz (2D) görüntüdür.
- **AR (artırılmış gerçeklik):** karakter telefon ekranında, kamera görüntüsünün üstüne çizilir. Odada fiziksel olarak yoktur.

## 3. Mimari

```
                ┌──────────────────────────────┐
   ses/yazı ──▶ │  Voice (sesli komut motoru)   │ ─ metin ─┐
                └──────────────────────────────┘          ▼
                                               ┌──────────────────────┐
                                               │  KareAI (çekirdek)    │  yerel niyet motoru
                                               │  {text, action, mood} │  + isteğe bağlı uzak model
                                               └──────────┬───────────┘  (anahtar sunucuda)
                         TTS + konuşma ritmi ◀────────────┤
                                                          ▼
                                       ┌──────────────────────────────┐
                                       │ KareCharacter (ortak model)   │ glTF, iskelet, animasyon,
                                       │ play(action) setTalking()     │ yüz ifadeleri
                                       └──────────┬───────────────────┘
                         ┌────────────────────────┴───────────────────────┐
                         ▼                                                ▼
          ┌───────────────────────────────┐              ┌───────────────────────────────┐
          │ TRUE HOLOGRAM MODE            │              │ AUGMENTED REALITY MODE        │
          │  A) Donanım köprüsü (adaptör) │              │  1) Tam AR: WebXR / ARKit     │
          │  B) Piramit çıkışı (4 görünüm)│              │  2) Kamera görünümü (yedek)   │
          │  C) Simülasyon (etiketli)     │              │                               │
          └───────────────────────────────┘              └───────────────────────────────┘
```

Dosyalar:

- `holo/core/kare-ai.js` — çekirdek. Prototipte çevrimdışı, kural tabanlı Türkçe niyet motoru: selamlama, dans, saat, "gerçek misin" gibi sorulara dürüst yanıt. `?ai=<uç nokta>` verilirse uzak modele sorar. API anahtarı istemcide tutulmaz: Cloudflare worker gibi bir sunucu anahtarı saklar, istemci yalnızca metni yollar.
- `holo/core/voice.js` — tanıma (Web Speech API, tr-TR) ve seslendirme (speechSynthesis). Desteklenmeyen ortamı algılar ve yazılı girişe düşer.
- `holo/core/character.js` — ortak karakter. Prototip modeli: RobotExpressive (Tomás Laulhé, CC0). Kare'ye özel karakter aynı arayüzle takılır: glTF + iskelet + Idle/Wave/Yes/No/Dance/Jump/ThumbsUp klipleri.
- `holo/modes/ar.js` — AR modu (WebXR tam AR + kamera yedeği).
- `holo/modes/hologram.js` — hologram modu (adaptörler + piramit + simülasyon).
- `holo/app.js` — arayüz. Üstte her an görünen **dürüstlük şeridi** hangi gerçeklikte olunduğunu yazar.

### Dürüstlük kuralları (kodda uygulanıyor)

1. Donanım algılanmadıkça "DONANIM YOK / SİMÜLASYON" yazılır. Algılama adaptör üzerinden yapılır, varsayılmaz.
2. Piramit çıkışı her zaman "yansıma illüzyonu, gerçek hologram değil" etiketiyle gösterilir.
3. Kamera görünümünde "zemin takibi yok, karakter odaya sabitlenmez" yazılır.
4. Karakter "gerçek misin / hologram mısın" sorusuna o anki moda göre dürüst yanıt verir.

## 4. Donanım ihtiyaçları (gerçek ortamda görüntü için)

| Seçenek | Ne verir | Telefonla bağlantı | Yaklaşık maliyet | Not |
|---|---|---|---|---|
| Plastik piramit | Küçük, havada süzülen yansıma (Pepper hayaleti) | Telefon ekranı üstüne konur | Neredeyse bedava (asetat + bant) | Karanlık oda ister. Prototipte hazır. |
| Büyük Pepper camı + harici ekran/projektör | İnsan boyu yansıma | USB-C ekran çıkışı (iPhone 17 Pro, birçok Android), kablosuz yansıtma | Orta | Sahne/mağaza kurulumu. Görüntü yine yansımadır. |
| LED hologram pervanesi (POV) | Havada parlak, düz görüntü | Üreticinin uygulaması/SDK'sı (Bluetooth/Wi-Fi) | Orta | Açık standart yok; marka seçilince adaptör yazılır. |
| Looking Glass ışık alanı ekranı | Gözlüksüz gerçek 3D, çok kişi | Go modeli kendi uygulamasıyla Wi-Fi; büyük modeller bilgisayar + Bridge | Go ≈ 199–300 $ | Telefondan doğrudan web arayüzü yok; bilgisayar köprüsü gerekir. |
| Lazer plazma / hacimsel ekran | Havada nokta nokta gerçek 3D | Özel denetleyici | Çok yüksek (laboratuvar) | Tüketici için uygun değil. |

**Önerilen yol:** önce piramit (bugün çalışıyor), sonra harici ekran + Pepper camı (USB-C). Bütçe olursa Looking Glass + bilgisayar köprüsü.

## 5. Platform yol haritası

1. **Web prototip** (bu dal): iki mod, ortak çekirdek, ses, karakter. Android'de tam AR.
2. **iPhone'da tam AR:** Kare'nin iOS uygulamasına (Capacitor) yerel eklenti. ARKit + RealityKit ile karakter yerleştirme, LiDAR'lı modellerde daha iyi zemin ve kapatma (occlusion). Karakter USDZ'ye çevrilir. Apple Developer hesabı (yıllık 99 $) gerekir.
3. **Yerel ses:** iOS'ta `SFSpeechRecognizer` / iOS 26 `SpeechAnalyzer` eklentisi (WebView'de Web Speech çalışmadığı için).
4. **Uzak yapay zekâ:** Cloudflare worker'a `/ai` uç noktası, anahtar GitHub secret'ta. Kullanım maliyeti ve kötüye kullanım sınırı (hız limiti) tasarlanmalı.
5. **Donanım adaptörü:** seçilen donanım markası için `HOLO_ADAPTERS` listesine gerçek `detect()` + çıktı sürücüsü.
6. **Kare'ye özel karakter:** Meshy/Higgsfield ile üretilip rig'lenmiş glTF (ücretli araçlar, onaya bağlı).

## 6. Test

- Masaüstü/Chromium: iki mod, piramit görünümü, donanım paneli, kamera görünümü, yerel çekirdek yanıtları hatasız (`holo/` ön izleme).
- Gerçek cihazda yapılması gerekenler: Android'de WebXR yerleştirme, iPhone Safari'de ses tanıma ve kamera görünümü, plastik piramitle görüntü yönü (gerekirse "Görüntüyü ters çevir").
