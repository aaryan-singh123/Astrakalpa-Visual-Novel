import * as THREE from '../vendor/three.module.js';
import { KaaldharCharacter } from './kaaldhar.js';
import { AakashGuardianCharacter } from './aakashGuardian.js';
import { AarivCharacter } from './aariv.js';

/**
 * CodexManager: Real-time 3D Character Inspector and Codex
 * Allows players to inspect Kaaldhar, Aakash Guardian, and Aariv in full 3D,
 * rotate/zoom the models, view enhanced materials and animations, and toggle
 * between the 3D models and high-res concept artwork.
 */
export class CodexManager {
  constructor() {
    this.modal = document.getElementById('modal-codex');
    this.canvas = document.getElementById('codex-canvas');
    this.artImg = document.getElementById('codex-art-img');
    this.infoBox = document.getElementById('codex-info');
    this.btn3D = document.getElementById('btn-toggle-3d');
    this.btnArt = document.getElementById('btn-toggle-art');
    this.isOpen = false;
    this.currentChar = 'kaaldhar';

    if (!this.canvas) return;

    // 1. Setup Three.js scene for Codex
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x382115);

    this.camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    this.camera.position.set(0, 1.8, 4.5);

    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: true,
      alpha: true
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.2;

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.85);
    this.scene.add(ambientLight);

    this.keyLight = new THREE.DirectionalLight(0xffeedd, 2.0);
    this.keyLight.position.set(3, 4, 4);
    this.scene.add(this.keyLight);

    this.rimLight = new THREE.DirectionalLight(0x00d4ff, 1.8);
    this.rimLight.position.set(-3, 2, -3);
    this.scene.add(this.rimLight);

    // Characters
    this.models = {
      kaaldhar: new KaaldharCharacter({ scale: 0.95 }),
      aakash: new AakashGuardianCharacter({ scale: 0.95 }),
      aariv: new AarivCharacter()
    };

    // Position models
    Object.values(this.models).forEach((model) => {
      model.root.position.set(0, 0, 0);
      model.root.visible = false;
      this.scene.add(model.root);
    });

    this.models.kaaldhar.root.visible = true;

    // Interaction state (orbit dragging)
    this.isDragging = false;
    this.prevMouse = { x: 0, y: 0 };
    this.orbitAngles = { yaw: 0, pitch: 0 };
    this.cameraDist = 4.5;

    this.clock = new THREE.Clock();
    this.initEvents();
    this.updateInfo();
  }

  initEvents() {
    // Navigation Tabs
    const tabs = document.querySelectorAll('.codex-tab');
    tabs.forEach((tab) => {
      tab.addEventListener('click', (e) => {
        tabs.forEach((t) => t.classList.remove('active'));
        tab.classList.add('active');
        this.selectCharacter(tab.dataset.char);
      });
    });

    // Toggle 3D vs Art
    if (this.btn3D && this.btnArt) {
      this.btn3D.addEventListener('click', () => {
        this.btn3D.classList.add('active');
        this.btnArt.classList.remove('active');
        this.canvas.style.display = 'block';
        if (this.artImg) this.artImg.style.display = 'none';
      });

      this.btnArt.addEventListener('click', () => {
        this.btnArt.classList.add('active');
        this.btn3D.classList.remove('active');
        this.canvas.style.display = 'none';
        if (this.artImg) this.artImg.style.display = 'block';
      });
    }

    // Close button
    const closeBtn = document.getElementById('btn-close-codex');
    if (closeBtn) {
      closeBtn.addEventListener('click', () => this.close());
    }

    // Drag rotate
    const box = document.getElementById('codex-3d-box');
    if (box) {
      box.addEventListener('mousedown', (e) => {
        this.isDragging = true;
        this.prevMouse = { x: e.clientX, y: e.clientY };
      });

      window.addEventListener('mousemove', (e) => {
        if (!this.isDragging || !this.isOpen) return;
        const dx = e.clientX - this.prevMouse.x;
        const dy = e.clientY - this.prevMouse.y;
        this.orbitAngles.yaw += dx * 0.01;
        this.orbitAngles.pitch = Math.max(-0.6, Math.min(0.6, this.orbitAngles.pitch + dy * 0.01));
        this.prevMouse = { x: e.clientX, y: e.clientY };
      });

      window.addEventListener('mouseup', () => {
        this.isDragging = false;
      });

      box.addEventListener('wheel', (e) => {
        e.preventDefault();
        this.cameraDist = Math.max(2.5, Math.min(7.0, this.cameraDist + e.deltaY * 0.003));
      }, { passive: false });
    }

    // Hotkey 'C' to toggle codex
    window.addEventListener('keydown', (e) => {
      if (e.key === 'c' || e.key === 'C') {
        if (this.isOpen) this.close();
        else this.open();
      }
    });

    const hudBtn = document.getElementById('btn-codex');
    if (hudBtn) {
      hudBtn.addEventListener('click', () => this.open());
    }
  }

  selectCharacter(charKey) {
    if (!this.models[charKey]) return;
    this.currentChar = charKey;

    Object.keys(this.models).forEach((k) => {
      this.models[k].root.visible = (k === charKey);
    });

    // Adjust lighting per character (warm mythological temple themes)
    if (charKey === 'kaaldhar') {
      this.scene.background.setHex(0x3a1b12);
      this.rimLight.color.setHex(0xea580c);
      this.keyLight.color.setHex(0xffba77);
      if (this.artImg) this.artImg.src = 'assets/characters/kaaldhar.png';
    } else if (charKey === 'aakash') {
      this.scene.background.setHex(0x281d36);
      this.rimLight.color.setHex(0x38bdf8);
      this.keyLight.color.setHex(0xfde68a);
      if (this.artImg) this.artImg.src = 'assets/characters/aakash_guardian.png';
    } else {
      this.scene.background.setHex(0x362216);
      this.rimLight.color.setHex(0x0284c7);
      this.keyLight.color.setHex(0xfcd34d);
      if (this.artImg) this.artImg.src = 'assets/aariv_portrait.jpg';
    }

    this.orbitAngles.yaw = 0;
    this.orbitAngles.pitch = 0;
    this.updateInfo();
  }

  updateInfo() {
    if (!this.infoBox) return;

    if (this.currentChar === 'kaaldhar') {
      this.infoBox.innerHTML = `
        <div class="codex-name">KAALDHAR</div>
        <div class="codex-role">OCCULT DARK WARLORD • VOID SOVEREIGN</div>
        <div class="codex-stats-grid">
          <div class="codex-stat"><span>Affiliation</span><strong>Dark Legion</strong></div>
          <div class="codex-stat"><span>Skin Shading</span><strong>Pale Grey / Ash</strong></div>
          <div class="codex-stat"><span>Eyes & Symbols</span><strong>Glowing Crimson</strong></div>
          <div class="codex-stat"><span>Appendages</span><strong>6 Eldritch Tentacles</strong></div>
          <div class="codex-stat"><span>Halo</span><strong>Concentric Occult Runes</strong></div>
          <div class="codex-stat"><span>Vestments</span><strong>Dark Ritualistic Silks</strong></div>
        </div>
        <p class="codex-desc">
          The supreme occult conqueror of the Astral Realms. Kaaldhar commands the forbidden void energies. 
          His towering muscular frame is sheathed in dark ceremonial robes, his eyes burn with unholy crimson fire, 
          and multiple supernatural tentacles writhe from his shadow mantle, each studded with living, blinking eyes. 
          Behind his head spins a dual-ring occult mandala inscribed with glowing red runes.
        </p>
      `;
    } else if (this.currentChar === 'aakash') {
      this.infoBox.innerHTML = `
        <div class="codex-name">AAKASH GUARDIAN</div>
        <div class="codex-role">CELESTIAL ELEMENT SOVEREIGN • SKY SAGE</div>
        <div class="codex-stats-grid">
          <div class="codex-stat"><span>Affiliation</span><strong>Aakash Shakti Peeth</strong></div>
          <div class="codex-stat"><span>Hair & Beard</span><strong>Long Silver-White</strong></div>
          <div class="codex-stat"><span>Crown</span><strong>7-Point Sunburst Gold</strong></div>
          <div class="codex-stat"><span>Robes</span><strong>Golden Mantle & Starry Blue</strong></div>
          <div class="codex-stat"><span>Celestial Staff</span><strong>Rotating Miniature Galaxy</strong></div>
          <div class="codex-stat"><span>Halo</span><strong>Radiant Golden Cosmic Sun</strong></div>
        </div>
        <p class="codex-desc">
          The venerable sovereign of the celestial heavens. Clad in an imperial saffron-gold mantle over a midnight-blue gown 
          embroidered with glowing stars, he wields the legendary Celestial Staff of the Cosmos—enshrining a real spinning 3D 
          spiral galaxy within its sun-wheel crest. His cascading silver beard and glowing blue cosmic aura proclaim his divine authority.
        </p>
      `;
    } else {
      this.infoBox.innerHTML = `
        <div class="codex-name">AARIV</div>
        <div class="codex-role">ASTRAL HERO • BEARER OF THE FIVE ASTRAS</div>
        <div class="codex-stats-grid">
          <div class="codex-stat"><span>Weapon</span><strong>Runic Astral Blade</strong></div>
          <div class="codex-stat"><span>Attunement</span><strong>Jal, Vayu, Agni, Dharti</strong></div>
          <div class="codex-stat"><span>Attire</span><strong>Royal Blue & Gold Pauldrons</strong></div>
          <div class="codex-stat"><span>Destination</span><strong>Aakash Astra Sanctuary</strong></div>
        </div>
        <p class="codex-desc">
          The chosen champion destined to unite the shattered Astra elements. With his agility, blade mastery, and command of Jal (Water) 
          and Vayu (Wind) astras, Aariv has conquered the elemental sentinels to prevent Kaaldhar from seizing the cosmic throne.
        </p>
      `;
    }
  }

  open() {
    this.isOpen = true;
    if (this.modal) this.modal.classList.add('active');
    this.resize();
  }

  close() {
    this.isOpen = false;
    if (this.modal) this.modal.classList.remove('active');
  }

  resize() {
    const box = document.getElementById('codex-3d-box');
    if (!box || !this.renderer) return;
    const width = box.clientWidth || 360;
    const height = box.clientHeight || 420;
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height);
  }

  update(delta) {
    // Animate active character
    const activeModel = this.models[this.currentChar];
    if (activeModel) {
      if (typeof activeModel.update === 'function') {
        activeModel.update(delta);
      }
    }

    if (!this.isOpen) return;

    // Camera Orbit
    const cy = Math.cos(this.orbitAngles.pitch) * this.cameraDist;
    this.camera.position.x = Math.sin(this.orbitAngles.yaw) * cy;
    this.camera.position.z = Math.cos(this.orbitAngles.yaw) * cy;
    this.camera.position.y = 1.6 + Math.sin(this.orbitAngles.pitch) * this.cameraDist * 0.7;
    this.camera.lookAt(0, 1.45, 0);

    this.renderer.render(this.scene, this.camera);
  }
}
