// Ortak karakter modeli — tam vücutlu, iskeletli, animasyonlu 3D karakter (glTF).
// Prototip modeli: "RobotExpressive" (Tomás Laulhé, CC0). Kare'ye özel karakter aynı arayüzle değiştirilebilir:
// glTF + iskelet + şu klip adları yeterli: Idle, Wave, Yes, No, Dance, Jump, ThumbsUp (+ isteğe bağlı yüz morph'ları).
import * as THREE from 'three';
import { GLTFLoader } from '../lib/GLTFLoader.js';

const CLIP = { idle: 'Idle', wave: 'Wave', yes: 'Yes', no: 'No', dance: 'Dance', jump: 'Jump', thumbsup: 'ThumbsUp', talk: 'Idle' };
const ONCE = new Set(['Wave', 'Yes', 'No', 'Jump', 'ThumbsUp']);

export class KareCharacter {
  constructor() {
    this.root = new THREE.Group(); this.root.name = 'KareCharacter';
    this.mixer = null; this.actions = {}; this.current = null;
    this.talking = false; this.talkT = 0; this.head = null; this.face = null; this.height = 1;
  }

  async load(url) {
    const gltf = await new GLTFLoader().loadAsync(url);
    const model = gltf.scene;
    model.traverse(o => { if (o.isMesh) { o.castShadow = true; o.frustumCulled = false; } if (o.name === 'Head' && o.isBone !== false && !this.head) this.head = o; if (o.morphTargetDictionary && 'Surprised' in o.morphTargetDictionary) this.face = o; });
    // birim boy = 1: modlar ölçeği kendisi belirler (AR'de metre, hologramda ekran birimi)
    // iskeletli modelde kutuyu kemik pozuyla hesapla (düz setFromObject bağlama pozunu ölçüp yanlış ölçek veriyor)
    model.updateMatrixWorld(true);
    const box = new THREE.Box3();
    model.traverse(o => { if (o.isSkinnedMesh) { o.computeBoundingBox(); box.union(o.boundingBox.clone().applyMatrix4(o.matrixWorld)); } else if (o.isMesh) box.expandByObject(o); });
    const size = box.getSize(new THREE.Vector3());
    const s = 1 / size.y; model.scale.setScalar(s); model.position.y = -box.min.y * s;
    this.root.add(model); this.model = model;
    this.mixer = new THREE.AnimationMixer(model);
    for (const c of gltf.animations) { const a = this.mixer.clipAction(c); if (ONCE.has(c.name)) { a.clampWhenFinished = true; a.loop = THREE.LoopOnce; } this.actions[c.name] = a; }
    this.mixer.addEventListener('finished', () => this.play('idle'));
    this.play('idle');
    return this;
  }

  play(action) {
    const name = CLIP[action] || 'Idle', next = this.actions[name];
    if (!next || next === this.current && !ONCE.has(name)) return;
    next.reset().setEffectiveWeight(1).fadeIn(0.25).play();
    if (this.current && this.current !== next) this.current.fadeOut(0.25);
    this.current = next;
  }

  setTalking(on) { this.talking = on; if (!on) this.setExpression(null); }

  setExpression(name, v = 1) {
    if (!this.face) return;
    const d = this.face.morphTargetDictionary, inf = this.face.morphTargetInfluences;
    for (const k in d) inf[d[k]] = (k === name ? v : 0);
  }

  update(dt) {
    // önceki karedeki ek salınımı geri al (animasyonu olmayan kemikte birikmesin); animasyon sonra mutlak değeri yazar
    if (this.head) { this.head.rotation.x -= this._ox || 0; this.head.rotation.z -= this._oz || 0; this._ox = this._oz = 0; }
    this.mixer?.update(dt);
    // konuşma: kafa küçük hızlı salınımlar + "şaşkın" yüz morph'u ritimli açılıp kapanır (ağız benzetimi)
    if (this.head) {
      if (this.talking) {
        this.talkT += dt;
        this._ox = Math.sin(this.talkT * 9) * 0.06; this._oz = Math.sin(this.talkT * 5.3) * 0.035;
        this.head.rotation.x += this._ox; this.head.rotation.z += this._oz;
        this.setExpression('Surprised', 0.35 + 0.35 * Math.abs(Math.sin(this.talkT * 11)));
      }
    }
  }
}
