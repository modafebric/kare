// TRUE HOLOGRAM MODE
// Hedef: özel optik/projeksiyon donanımıyla karakterin gerçek ortamda havada görünmesi; telefon kontrol ve
// görüntü kaynağıdır. Telefonun ekranı tek başına hologram üretemez — bu yüzden mod üç katmanlıdır ve
// hangisinin çalıştığını her an açıkça gösterir:
//   A) DONANIM KÖPRÜSÜ   — gerçek 3D ekran / projeksiyon donanımı bağlıysa ona çıktı verir. Algılanamazsa
//                          "bağlı değil" yazar; asla bağlıymış gibi davranmaz.
//   B) PİRAMİT ÇIKIŞI     — telefon ekranına 4 yönlü görüntü çizer; üstüne konan şeffaf plastik piramit
//                          (Pepper hayaleti) görüntüyü havada süzülüyormuş gibi yansıtır. Gerçek ortamda
//                          çalışan fiziksel bir illüzyondur ama TEKNİK OLARAK HOLOGRAM DEĞİLDİR.
//   C) SİMÜLASYON         — donanım yokken ekranda hologram görünümünü taklit eder; ekranda "SİMÜLASYON" yazar.
import * as THREE from 'three';

// ---- Donanım adaptörleri: her biri {id, name, detect(): Promise<{ok, why}>} ----
export const HOLO_ADAPTERS = [
  {
    id: 'lkg', name: 'Looking Glass ışık alanı ekranı',
    async detect() {
      // Looking Glass, bilgisayardaki "Bridge" yazılımı + WebXR kütüphanesiyle sürülür. Telefondaki tarayıcıdan
      // açık bir web arayüzü yok (Looking Glass Go kendi uygulamasıyla Wi-Fi üzerinden çalışır).
      const mobile = /Android|iPhone|iPad/.test(navigator.userAgent);
      return { ok: false, why: mobile ? 'Telefondan doğrudan sürülemiyor; bilgisayar + Looking Glass Bridge gerekir.' : 'Looking Glass Bridge algılanmadı.' };
    }
  },
  {
    id: 'ext', name: 'Harici ekran / projektör (Pepper hayaleti camı, büyük piramit)',
    async detect() {
      try {
        if ('getScreenDetails' in window) { const d = await window.getScreenDetails(); if (d.screens.length > 1) return { ok: true, why: d.screens.length + ' ekran bulundu.' }; }
        if (window.screen?.isExtended) return { ok: true, why: 'Genişletilmiş ekran var.' };
      } catch (e) {}
      return { ok: false, why: 'Bağlı ikinci ekran algılanmadı (iPhone 17 Pro USB-C ile ekran verebilir, ama tarayıcı bunu bildirmez).' };
    }
  },
  {
    id: 'fan', name: 'LED hologram pervanesi (POV)',
    async detect() {
      return { ok: false, why: navigator.bluetooth ? 'Standart bir protokol yok; üreticinin SDK\'sı gerekir.' : 'Bu tarayıcıda Bluetooth erişimi yok (iPhone Safari desteklemez).' };
    }
  }
];

export async function detectHardware() {
  const out = [];
  for (const a of HOLO_ADAPTERS) out.push({ id: a.id, name: a.name, ...(await a.detect()) });
  return out;
}

export class HologramMode {
  constructor({ renderer, character, status }) {
    Object.assign(this, { renderer, character, status });
    this.scene = new THREE.Scene(); this.scene.background = new THREE.Color(0x000000);
    this.scene.add(new THREE.HemisphereLight(0xbfe8ff, 0x000000, 2.4));
    const d = new THREE.DirectionalLight(0xffffff, 1.2); d.position.set(1, 2, 2); this.scene.add(d);
    this.cam = new THREE.PerspectiveCamera(30, 1, 0.1, 50);
    this.view = 'sim'; this.flip = false; this.holder = new THREE.Group(); this.scene.add(this.holder);
    // simülasyon için "ışık konisi" ve tarama çizgisi etkisi
    const cone = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.55, 1.35, 48, 1, true),
      new THREE.MeshBasicMaterial({ color: 0x3fb6ff, transparent: true, opacity: 0.07, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending }));
    cone.position.y = 0.6; this.cone = cone;
    const base = new THREE.Mesh(new THREE.RingGeometry(0.4, 0.56, 64).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x3fb6ff, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending }));
    base.position.y = -0.02; this.base = base;
  }

  setView(v) { // 'sim' | 'pyramid' | 'device'
    this.view = v;
    const sim = v === 'sim';
    this.cone.visible = this.base.visible = sim;
    this.character.root.traverse(o => { if (o.isMesh) { o.material.transparent = sim; o.material.opacity = sim ? 0.82 : 1; } });
  }

  start() {
    this.holder.add(this.character.root); this.holder.add(this.cone, this.base);
    this.character.root.scale.setScalar(1);
    this.setView(this.view);
    this.renderer.setClearColor(0x000000, 1);
    this.renderer.setAnimationLoop(t => this.frame(t));
  }

  frame(t) {
    const dt = Math.min(0.05, (t - (this._lt || t)) / 1000); this._lt = t;
    this.character.update(dt);
    const r = this.renderer, W = r.domElement.width / r.getPixelRatio(), H = r.domElement.height / r.getPixelRatio();
    r.setScissorTest(false); r.setViewport(0, 0, W, H); r.clear();
    if (this.view === 'pyramid') return this.drawPyramid(W, H);
    // simülasyon / donanım önizlemesi: yavaş dönen tek görünüm
    this.holder.rotation.y = t * 0.0003;
    this.cone.material.opacity = 0.06 + 0.02 * Math.sin(t * 0.004);
    this.cam.aspect = W / H; this.cam.fov = W < H ? 38 : 26; this.cam.updateProjectionMatrix();
    this.cam.position.set(0, 0.8, 3.9); this.cam.up.set(0, 1, 0); this.cam.lookAt(0, 0.5, 0);
    r.render(this.scene, this.cam);
  }

  // Pepper hayaleti piramidi için 4 görüntü: ekranın ortası boş, her kenarda karakterin bir yüzü.
  // Ayakları merkeze, başı kenara bakar (piramit yüzeyi dışa doğru yükseldiği için yansımada baş yukarıda görünür).
  drawPyramid(W, H) {
    const r = this.renderer, S = Math.min(W, H), q = Math.floor(S / 3), ox = Math.floor((W - 3 * q) / 2), oy = Math.floor((H - 3 * q) / 2);
    this.holder.rotation.y = 0; r.setScissorTest(true);
    const views = [ // [x, y (alttan), görünüm açısı, ekran yönü (başın gösterdiği taraf)]
      [ox + q, oy, 0, [0, -1]],            // alt  → önden
      [ox + q, oy + 2 * q, Math.PI, [0, 1]],  // üst  → arkadan
      [ox, oy + q, -Math.PI / 2, [-1, 0]],   // sol  → soldan
      [ox + 2 * q, oy + q, Math.PI / 2, [1, 0]] // sağ  → sağdan
    ];
    const f = this.flip ? -1 : 1;
    for (const [x, y, ang, [ux, uy]] of views) {
      r.setViewport(x, y, q, q); r.setScissor(x, y, q, q);
      this.cam.aspect = 1; this.cam.fov = 34; this.cam.updateProjectionMatrix();
      this.cam.position.set(Math.sin(ang) * 2.6, 0.55, Math.cos(ang) * 2.6);
      // kameranın "yukarısı" ekranda başın göstereceği yöne çevrilir (görüntü döndürme)
      const fwd = new THREE.Vector3(0, 0.5, 0).sub(this.cam.position).normalize();
      const right = new THREE.Vector3().crossVectors(fwd, new THREE.Vector3(0, 1, 0)).normalize();
      const up0 = new THREE.Vector3().crossVectors(right, fwd).normalize();
      // ekran düzleminde (sağ=+x, yukarı=+y) istenen yön → dünya vektörü
      this.cam.up.copy(right.clone().multiplyScalar(ux * f).add(up0.clone().multiplyScalar(uy * f))).normalize();
      this.cam.lookAt(0, 0.5, 0);
      r.render(this.scene, this.cam);
    }
    r.setScissorTest(false);
  }

  resize() {}
  stop() { this.renderer.setAnimationLoop(null); this.renderer.setScissorTest(false); this.holder.clear(); this.setView('device'); }
}
