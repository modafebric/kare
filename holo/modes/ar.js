// AUGMENTED REALITY MODE
// 1) Tam AR (WebXR immersive-ar + hit-test): ARCore destekli Android telefonlarda Chrome'da. Karakter gerçek zemine
//    yerleştirilir, telefonla etrafında dolaşılabilir, karakter yerinde kalır.
// 2) Kamera görünümü (yedek): WebXR AR olmayan cihazlarda — iPhone Safari dahil. Arka kamera görüntüsünün üstüne
//    karakter çizilir; zemin/konum takibi YOKTUR, telefon hareket edince karakter ekranla birlikte hareket eder
//    (yalnızca jiroskopla hafif bakış açısı değişir). Arayüz bunu açıkça yazar.
// iPhone'da tam AR için yerel uygulama (ARKit/RealityKit) gerekir; bkz. docs/HOLOGRAM.md.
import * as THREE from 'three';

export async function arSupport() {
  try { return !!(navigator.xr && await navigator.xr.isSessionSupported('immersive-ar')); } catch (e) { return false; }
}

export class ARMode {
  constructor({ renderer, character, overlay, status }) {
    Object.assign(this, { renderer, character, overlay, status });
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(60, 1, 0.01, 50);
    this.scene.add(new THREE.HemisphereLight(0xffffff, 0x445566, 2.2));
    const d = new THREE.DirectionalLight(0xffffff, 1.6); d.position.set(1, 3, 2); this.scene.add(d);
    this.shadow = new THREE.Mesh(new THREE.CircleGeometry(0.28, 32), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.25 }));
    this.shadow.rotation.x = -Math.PI / 2;
    this.anchor = new THREE.Group(); this.anchor.add(this.shadow); this.scene.add(this.anchor);
    this.kind = null; this.size = 1.0; // metre (gerçek insan boyu için 1.7 seçilebilir)
  }

  setSize(m) { this.size = m; this.character.root.scale.setScalar(m); this.shadow.scale.setScalar(m); }

  async start() {
    this.anchor.add(this.character.root); this.setSize(this.size);
    if (await arSupport()) return this.startXR();
    return this.startCamera();
  }

  // ---------- Tam AR (WebXR) ----------
  async startXR() {
    this.kind = 'webxr';
    const r = this.renderer;
    r.xr.enabled = true; r.xr.setReferenceSpaceType('local');
    const session = await navigator.xr.requestSession('immersive-ar', {
      requiredFeatures: ['hit-test'], optionalFeatures: ['dom-overlay', 'light-estimation', 'anchors'],
      domOverlay: { root: this.overlay }
    });
    this.session = session;
    await r.xr.setSession(session);
    const viewer = await session.requestReferenceSpace('viewer');
    this.hitSource = await session.requestHitTestSource({ space: viewer });
    this.reticle = new THREE.Mesh(new THREE.RingGeometry(0.07, 0.09, 32).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xff6a2b }));
    this.reticle.matrixAutoUpdate = false; this.reticle.visible = false; this.scene.add(this.reticle);
    this.anchor.visible = false; this.placed = false;
    session.addEventListener('select', () => {
      if (!this.reticle.visible) return;
      this.anchor.position.setFromMatrixPosition(this.reticle.matrix);
      // karakter kullanıcıya dönsün
      const cam = r.xr.getCamera(); const p = new THREE.Vector3().setFromMatrixPosition(cam.matrixWorld);
      this.anchor.lookAt(p.x, this.anchor.position.y, p.z);
      this.anchor.visible = true; this.placed = true;
      this.status('Karakter zemine yerleştirildi. Etrafında dolaşabilirsin.');
    });
    session.addEventListener('end', () => this.onEnd?.());
    this.status('Telefonu yavaşça gezdir; zemin bulununca turuncu halkaya dokun.');
    r.setAnimationLoop((t, frame) => this.xrFrame(t, frame));
    return 'webxr';
  }

  xrFrame(t, frame) {
    const dt = Math.min(0.05, (t - (this._lt || t)) / 1000); this._lt = t;
    if (frame && this.hitSource) {
      const ref = this.renderer.xr.getReferenceSpace();
      const hits = frame.getHitTestResults(this.hitSource);
      if (hits.length) { const pose = hits[0].getPose(ref); this.reticle.visible = !this.placed || true; this.reticle.matrix.fromArray(pose.transform.matrix); }
      else this.reticle.visible = false;
    }
    this.character.update(dt);
    this.renderer.render(this.scene, this.camera);
  }

  // ---------- Kamera görünümü (konum takibi yok) ----------
  async startCamera() {
    this.kind = 'camera';
    const v = document.createElement('video');
    v.playsInline = true; v.muted = true; v.autoplay = true; v.className = 'arcam';
    try {
      this.stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: 'environment' } }, audio: false });
      v.srcObject = this.stream; await v.play();
    } catch (e) { this.status('Kameraya erişilemedi: karakter düz arka planda gösteriliyor.'); }
    this.video = v; document.body.prepend(v);
    const r = this.renderer; r.setClearColor(0x000000, 0);
    this.camera.position.set(0, 0.9 * this.size, 2.4 * this.size); this.camera.lookAt(0, 0.55 * this.size, 0);
    this.anchor.position.set(0, -0.15, 0);
    this.yaw = 0; this.pitch = 0;
    this.onOri = e => { if (e.gamma == null) return; this.yaw = THREE.MathUtils.degToRad(e.gamma) * 0.25; this.pitch = THREE.MathUtils.degToRad((e.beta || 60) - 60) * 0.15; };
    // iPhone jiroskop izni: dokunuşla istenir (app.js), burada yalnızca dinlenir
    addEventListener('deviceorientation', this.onOri);
    this.status('Kamera görünümü: bu cihazda gerçek zemin takibi yok. Karakter kameranın önünde duruyor, odada sabit değil.');
    r.setAnimationLoop(t => {
      const dt = Math.min(0.05, (t - (this._lt || t)) / 1000); this._lt = t;
      this.anchor.rotation.y = -this.yaw; this.camera.position.y = (0.9 + this.pitch) * this.size; this.camera.lookAt(0, 0.55 * this.size, 0);
      this.character.update(dt); r.render(this.scene, this.camera);
    });
    return 'camera';
  }

  resize(w, h) { this.camera.aspect = w / h; this.camera.updateProjectionMatrix(); }

  async stop() {
    this.renderer.setAnimationLoop(null);
    if (this.session) { try { await this.session.end(); } catch (e) {} this.session = null; }
    this.renderer.xr.enabled = false;
    this.stream?.getTracks().forEach(t => t.stop()); this.video?.remove();
    removeEventListener('deviceorientation', this.onOri);
    this.anchor.remove(this.character.root);
  }
}
