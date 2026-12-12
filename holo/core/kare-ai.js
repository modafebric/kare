// KARE AI çekirdeği — iki mod (Hologram ve AR) aynı çekirdeği kullanır.
// Prototipte yerel, kural tabanlı bir Türkçe niyet motoru çalışır (internet ve anahtar gerektirmez).
// Gerçek bir dil modeli için "uzak uç nokta" bağlanabilir: anahtar ASLA istemcide tutulmaz,
// sunucu tarafında (ör. Cloudflare worker) saklanır; istemci yalnızca metni gönderir.

const norm = s => (s || '').toLocaleLowerCase('tr').replace(/[.,!?;:'"]/g, ' ').replace(/\s+/g, ' ').trim();
const has = (t, ...ws) => ws.some(w => t.includes(w));
const pick = a => a[Math.floor(Math.random() * a.length)];

export const ACTIONS = ['idle', 'wave', 'yes', 'no', 'dance', 'jump', 'thumbsup', 'talk'];

export class KareAI {
  /** @param {{remoteUrl?: string, name?: string}} o */
  constructor(o = {}) {
    this.name = o.name || 'Kare';
    this.remoteUrl = o.remoteUrl || '';
    this.history = [];
  }

  get mode() { return this.remoteUrl ? 'uzak' : 'yerel'; }

  /** Kullanıcı metnine yanıt: {text, action, emotion, source} */
  async reply(input, ctx = {}) {
    const t = norm(input);
    this.history.push({ role: 'user', text: input });
    let r = this.local(t, ctx);
    if (!r && this.remoteUrl) r = await this.remote(input, ctx).catch(() => null);
    if (!r) r = { text: 'Bunu henüz anlayamıyorum. Bana "dans et", "el salla", "saat kaç" ya da "sen gerçek hologram mısın" diyebilirsin.', action: 'no', emotion: 'Sad', source: 'yerel' };
    this.history.push({ role: 'ai', text: r.text });
    if (this.history.length > 40) this.history.splice(0, this.history.length - 40);
    return r;
  }

  local(t, ctx) {
    const R = (text, action = 'talk', emotion = null) => ({ text, action, emotion, source: 'yerel' });
    if (!t) return null;
    if (has(t, 'merhaba', 'selam', 'günaydın', 'iyi akşamlar', 'hey')) return R(pick(['Merhaba! Ben Kare. Seni gördüğüme sevindim.', 'Selam! Bugün ne yapalım?']), 'wave');
    if (has(t, 'nasılsın', 'naber', 'ne haber')) return R('Harikayım, devrelerim tıkır tıkır çalışıyor. Sen nasılsın?', 'thumbsup');
    if (has(t, 'adın ne', 'kimsin', 'sen kimsin')) return R('Ben Kare AI. Kare uygulamasının yardımcı karakteriyim.', 'wave');
    if (has(t, 'dans')) return R('Müziği aç, dans ediyorum!', 'dance');
    if (has(t, 'zıpla', 'atla')) return R('Hop!', 'jump');
    if (has(t, 'el salla', 'selam ver')) return R('Selam!', 'wave');
    if (has(t, 'teşekkür', 'sağ ol', 'eyvallah')) return R('Rica ederim!', 'thumbsup');
    if (has(t, 'saat kaç', 'saat')) return R('Saat ' + new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }) + '.', 'yes');
    if (has(t, 'bugün günlerden', 'tarih', 'bugün ne')) return R('Bugün ' + new Date().toLocaleDateString('tr-TR', { weekday: 'long', day: 'numeric', month: 'long' }) + '.', 'yes');
    if (has(t, 'gerçek hologram', 'hologram mısın', 'gerçek misin', 'havada mısın'))
      return R(ctx.mode === 'holo' && !ctx.hardware
        ? 'Dürüst olayım: şu an gerçek hologram donanımı bağlı değil. Ekranda gördüğün bir simülasyon. Plastik piramitle havada süzülüyormuş gibi görünebilirim ama bu da teknik olarak hologram değil, bir yansıma illüzyonu.'
        : ctx.mode === 'ar' ? 'Ben artırılmış gerçeklikteyim: telefonunun ekranında, kamera görüntüsünün üstüne çiziliyorum. Odada gerçekten yokum.' : 'Ben bir 3D karakterim; nerede göründüğüm seçtiğin moda bağlı.', 'no');
    if (has(t, 'kare nedir', 'kare ne', 'uygulama')) return R('Kare, arkadaşlarınla fotoğraf, klip, yazı ve mesaj paylaştığın bir sosyal uygulama. Ben de onun yapay zekâ karakteriyim.', 'thumbsup');
    if (has(t, 'şaka', 'güldür')) return R(pick(['Bilgisayar neden üşümüş? Çünkü pencereleri açık kalmış!', 'Robotlar neden hiç yalan söylemez? Çünkü devrelerine ters düşer!']), 'yes');
    if (has(t, 'hayır', 'istemiyorum')) return R('Tamam, sorun değil.', 'no');
    if (has(t, 'evet', 'tamam', 'olur')) return R('Süper!', 'yes');
    if (has(t, 'görüşürüz', 'hoşça kal', 'bay bay')) return R('Görüşürüz! Yine beklerim.', 'wave');
    return null;
  }

  async remote(text, ctx) {
    const res = await fetch(this.remoteUrl, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text, mode: ctx.mode, history: this.history.slice(-10) })
    });
    if (!res.ok) throw new Error('uzak yanıt ' + res.status);
    const j = await res.json();
    return { text: String(j.text || '').slice(0, 600), action: ACTIONS.includes(j.action) ? j.action : 'talk', emotion: j.emotion || null, source: 'uzak' };
  }
}
