/**
 * ParticleEffects:
 * Crafts a living, breathing celestial fantasy background for The Vayu Astra: Skybound Odyssey.
 * 
 * Environmental Layers:
 * 1. Floating Atmospheric Particles: Soft glowing cyan, pale-gold, and celestial white motes.
 * 2. Animated Clouds and Mist: Multi-level rolling cloud canopy beneath the archipelago and
 *    gentle valley mist undulating between distant floating islands.
 * 3. Flowing Magical Wind Streams: Distant curved cyan ribbons with flowing animated energy trails.
 * 4. Distant Floating Ruins: Levitating ancient rock monoliths and ruined pillars hovering in the far sky.
 * 5. Celestial Atmosphere Breathing: Subtle rhythmic shifts in sky glow and rune pulses.
 * 
 * Strict Constraint: Visual-only atmospheric effects with zero impact on player physics,
 * ring collision detection, or gameplay progression.
 */
class ParticleEffects {
  constructor(scene) {
    this.scene = scene;
    this.time = 0;

    // Sub-system holders for clean lifecycle management
    this.windRibbons = [];
    this.mistBanks = [];
    this.distantIsles = [];

    this.setupTextures();
    this.setupAtmosphericMotes();
    this.setupCloudCanopyAndMist();
    this.setupMagicalWindStreams();
    this.setupDistantFloatingIslands();
    this.setupAtmosphericLighting();
  }

  setupTextures() {
    // 1. Procedural Soft Cyan Mote Texture
    const cyanCanvas = document.createElement('canvas');
    cyanCanvas.width = 64;
    cyanCanvas.height = 64;
    const cCtx = cyanCanvas.getContext('2d');
    const cGrad = cCtx.createRadialGradient(32, 32, 0, 32, 32, 32);
    cGrad.addColorStop(0, 'rgba(255, 255, 255, 1)');
    cGrad.addColorStop(0.25, 'rgba(0, 229, 255, 0.85)');
    cGrad.addColorStop(0.65, 'rgba(0, 168, 255, 0.25)');
    cGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    cCtx.fillStyle = cGrad;
    cCtx.fillRect(0, 0, 64, 64);
    this.cyanMoteTex = new THREE.CanvasTexture(cyanCanvas);

    // 2. Procedural Warm Golden Ancient Shrine Mote Texture
    const goldCanvas = document.createElement('canvas');
    goldCanvas.width = 64;
    goldCanvas.height = 64;
    const gCtx = goldCanvas.getContext('2d');
    const gGrad = gCtx.createRadialGradient(32, 32, 0, 32, 32, 32);
    gGrad.addColorStop(0, 'rgba(255, 255, 255, 1)');
    gGrad.addColorStop(0.3, 'rgba(245, 176, 65, 0.9)');
    gGrad.addColorStop(0.7, 'rgba(218, 165, 32, 0.3)');
    gGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    gCtx.fillStyle = gGrad;
    gCtx.fillRect(0, 0, 64, 64);
    this.goldMoteTex = new THREE.CanvasTexture(goldCanvas);

    // 3. Procedural Flowing Wind Stream Ribbon Texture
    const windCanvas = document.createElement('canvas');
    windCanvas.width = 512;
    windCanvas.height = 64;
    const wCtx = windCanvas.getContext('2d');
    const wGrad = wCtx.createLinearGradient(0, 0, 512, 0);
    wGrad.addColorStop(0, 'rgba(0, 210, 255, 0)');
    wGrad.addColorStop(0.15, 'rgba(0, 210, 255, 0.45)');
    wGrad.addColorStop(0.5, 'rgba(255, 255, 255, 0.9)');
    wGrad.addColorStop(0.85, 'rgba(0, 210, 255, 0.45)');
    wGrad.addColorStop(1, 'rgba(0, 210, 255, 0)');
    wCtx.fillStyle = wGrad;
    wCtx.fillRect(0, 0, 512, 64);

    // Horizontal wispy celestial wind filaments
    for (let i = 0; i < 45; i++) {
      const y = Math.random() * 64;
      const len = 50 + Math.random() * 140;
      const x = Math.random() * (512 - len);
      const alpha = 0.2 + Math.random() * 0.4;
      wCtx.strokeStyle = `rgba(255, 255, 255, ${alpha})`;
      wCtx.lineWidth = 1 + Math.random() * 2.5;
      wCtx.beginPath();
      wCtx.moveTo(x, y);
      wCtx.lineTo(x + len, y);
      wCtx.stroke();
    }
    this.windRibbonTex = new THREE.CanvasTexture(windCanvas);
    this.windRibbonTex.wrapS = THREE.RepeatWrapping;
    this.windRibbonTex.wrapT = THREE.ClampToEdgeWrapping;
  }

  setupAtmosphericMotes() {
    // A. Cyan & Celestial White Drifting Motes across the sky archipelago
    const cyanCount = 320;
    const cyanGeo = new THREE.BufferGeometry();
    const cyanPos = new Float32Array(cyanCount * 3);
    this.cyanSpeeds = new Float32Array(cyanCount);
    this.cyanPhases = new Float32Array(cyanCount);

    for (let i = 0; i < cyanCount; i++) {
      cyanPos[i * 3] = (Math.random() - 0.5) * 360;
      cyanPos[i * 3 + 1] = -15 + Math.random() * 95;
      cyanPos[i * 3 + 2] = -50 + Math.random() * 500;
      this.cyanSpeeds[i] = 0.6 + Math.random() * 1.4;
      this.cyanPhases[i] = Math.random() * Math.PI * 2;
    }
    cyanGeo.setAttribute('position', new THREE.BufferAttribute(cyanPos, 3));

    const cyanMat = new THREE.PointsMaterial({
      map: this.cyanMoteTex,
      color: 0x00e5ff,
      size: 1.6,
      transparent: true,
      opacity: 0.65,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    this.cyanMotes = new THREE.Points(cyanGeo, cyanMat);
    this.scene.add(this.cyanMotes);

    // B. Warm Pale-Gold Shrine Embers clustered around ancient ruins
    const goldCount = 160;
    const goldGeo = new THREE.BufferGeometry();
    const goldPos = new Float32Array(goldCount * 3);
    this.goldSpeeds = new Float32Array(goldCount);
    this.goldPhases = new Float32Array(goldCount);
    this.goldBaseY = new Float32Array(goldCount);

    const shrineAnchors = [
      new THREE.Vector3(0, 4, -8),      // Plateau of Awakening Temple
      new THREE.Vector3(25, 8, 75),     // Platform 1: Sky Perch Shrine
      new THREE.Vector3(-30, 16, 175),  // Platform 2: Sunken Pillars
      new THREE.Vector3(-25, 20, 210),  // Storm Ridge Ancient Shrine
      new THREE.Vector3(15, 33, 315),   // Platform 4: Puzzle Terrace
      new THREE.Vector3(0, 55, 410)     // Sanctuary Grand Sun Terrace
    ];

    for (let i = 0; i < goldCount; i++) {
      const anchor = shrineAnchors[i % shrineAnchors.length];
      const radius = 6.0 + Math.random() * 18.0;
      const angle = Math.random() * Math.PI * 2;
      goldPos[i * 3] = anchor.x + Math.cos(angle) * radius;
      const yOffset = Math.random() * 18;
      goldPos[i * 3 + 1] = anchor.y + yOffset;
      this.goldBaseY[i] = anchor.y;
      goldPos[i * 3 + 2] = anchor.z + Math.sin(angle) * radius;
      this.goldSpeeds[i] = 0.4 + Math.random() * 0.9;
      this.goldPhases[i] = Math.random() * Math.PI * 2;
    }
    goldGeo.setAttribute('position', new THREE.BufferAttribute(goldPos, 3));

    const goldMat = new THREE.PointsMaterial({
      map: this.goldMoteTex,
      color: 0xf5b041,
      size: 1.4,
      transparent: true,
      opacity: 0.75,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    this.goldMotes = new THREE.Points(goldGeo, goldMat);
    this.scene.add(this.goldMotes);
  }

  setupCloudCanopyAndMist() {
    // 1. Vast Celestial Cloud Sea beneath the archipelago at y ≈ -52
    const cloudCount = 130;
    const group = new THREE.Group();
    const cloudGeo = new THREE.DodecahedronGeometry(18, 1);

    const cloudColors = [0x78909c, 0x8da1b4, 0x607d8b, 0x90a4ae];
    const materials = cloudColors.map(col => new THREE.MeshBasicMaterial({
      color: col,
      transparent: true,
      opacity: 0.55,
      depthWrite: false
    }));

    for (let i = 0; i < cloudCount; i++) {
      const mat = materials[i % materials.length];
      const mesh = new THREE.Mesh(cloudGeo, mat);
      const angle = Math.random() * Math.PI * 2;
      const dist = 35 + Math.random() * 340;
      mesh.position.set(
        Math.cos(angle) * dist,
        -52 + (Math.random() - 0.5) * 14,
        Math.sin(angle) * dist + 160 // bias center along the route
      );
      mesh.scale.set(
        1.1 + Math.random() * 1.6,
        0.45 + Math.random() * 0.45,
        1.1 + Math.random() * 1.6
      );
      group.add(mesh);
    }
    this.cloudGroup = group;
    this.scene.add(group);

    // 2. Mid-Elevation Valley Mist Banks in the deep chasms between islands
    // Positioned safely beneath the bridge gaps and ring trajectories
    const mistLocations = [
      { pos: new THREE.Vector3(-25, -12, 35), scale: new THREE.Vector3(2.4, 0.28, 2.4), phase: 0 },
      { pos: new THREE.Vector3(35, -6, 115), scale: new THREE.Vector3(2.2, 0.30, 2.2), phase: 1.1 },
      { pos: new THREE.Vector3(-30, 2, 185), scale: new THREE.Vector3(2.6, 0.32, 2.6), phase: 2.2 },
      { pos: new THREE.Vector3(25, 14, 265), scale: new THREE.Vector3(2.4, 0.30, 2.4), phase: 3.3 },
      { pos: new THREE.Vector3(-20, 28, 355), scale: new THREE.Vector3(2.8, 0.34, 2.8), phase: 4.4 },
      { pos: new THREE.Vector3(15, 38, 425), scale: new THREE.Vector3(2.5, 0.32, 2.5), phase: 5.5 }
    ];

    const mistGeo = new THREE.SphereGeometry(22, 8, 6);
    mistLocations.forEach((m, idx) => {
      const mistMat = new THREE.MeshBasicMaterial({
        color: 0x81d4fa,
        transparent: true,
        opacity: 0.16,
        depthWrite: false,
        side: THREE.DoubleSide
      });
      const mistMesh = new THREE.Mesh(mistGeo, mistMat);
      mistMesh.position.copy(m.pos);
      mistMesh.scale.copy(m.scale);
      this.mistBanks.push({
        mesh: mistMesh,
        mat: mistMat,
        basePos: m.pos.clone(),
        phase: m.phase
      });
      this.scene.add(mistMesh);
    });
  }

  setupMagicalWindStreams() {
    // 4 flowing curved 3D wind ribbons placed around the mountain flanks and chasm sides
    // Positioned at |x| >= 45m so they never obstruct critical ring openings
    const streamSplines = [
      // Stream 1: West mountain flank (Plateau of Awakening to Platform 1)
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(-75, -2, -15),
        new THREE.Vector3(-60, 8, 45),
        new THREE.Vector3(-70, 14, 115),
        new THREE.Vector3(-55, 18, 175)
      ]),
      // Stream 2: East sky canyon (Between Platform 1 and 2)
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(72, 8, 55),
        new THREE.Vector3(56, 16, 115),
        new THREE.Vector3(68, 20, 185),
        new THREE.Vector3(52, 24, 245)
      ]),
      // Stream 3: Storm Ridge outer vortex flank
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(-68, 18, 195),
        new THREE.Vector3(-46, 26, 255),
        new THREE.Vector3(-60, 32, 305),
        new THREE.Vector3(-42, 38, 355)
      ]),
      // Stream 4: Sanctuary soaring ascent
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(48, 28, 305),
        new THREE.Vector3(36, 42, 365),
        new THREE.Vector3(22, 52, 415),
        new THREE.Vector3(42, 56, 465)
      ])
    ];

    streamSplines.forEach((spline, idx) => {
      const geom = new THREE.TubeGeometry(spline, 48, 0.85, 6, false);
      const mat = new THREE.MeshBasicMaterial({
        map: this.windRibbonTex,
        color: 0x00d2ff,
        transparent: true,
        opacity: 0.42,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
        depthWrite: false
      });
      const mesh = new THREE.Mesh(geom, mat);
      this.windRibbons.push({ mesh, mat, phase: idx * 1.5 });
      this.scene.add(mesh);
    });
  }

  setupDistantFloatingIslands() {
    // 6 distant background floating mini-isles and ancient ruin monoliths
    // Placed far off (|x| >= 95m) to establish layered visual depth
    const distantData = [
      { pos: new THREE.Vector3(-125, -6, 50), radius: 14, height: 22, rotSpeed: 0.015, phase: 0 },
      { pos: new THREE.Vector3(135, 14, 150), radius: 16, height: 25, rotSpeed: -0.018, phase: 1.2 },
      { pos: new THREE.Vector3(-145, 24, 240), radius: 18, height: 28, rotSpeed: 0.012, phase: 2.4 },
      { pos: new THREE.Vector3(130, 36, 330), radius: 15, height: 24, rotSpeed: -0.014, phase: 3.6 },
      { pos: new THREE.Vector3(-120, 56, 435), radius: 20, height: 32, rotSpeed: 0.02, phase: 4.8 },
      { pos: new THREE.Vector3(95, 26, 220), radius: 8, height: 18, rotSpeed: 0.022, phase: 0.8 }
    ];

    const stoneMat = new THREE.MeshLambertMaterial({
      color: 0x2c3e50,
      flatShading: true
    });
    const grassMat = new THREE.MeshLambertMaterial({
      color: 0x1b5e20
    });
    const pillarMat = new THREE.MeshLambertMaterial({
      color: 0x546e7a
    });

    distantData.forEach(d => {
      const isleGroup = new THREE.Group();
      isleGroup.position.copy(d.pos);

      // Jagged underbelly cone
      const coneGeo = new THREE.ConeGeometry(d.radius * 0.9, d.height, 8);
      const coneMesh = new THREE.Mesh(coneGeo, stoneMat);
      coneMesh.position.y = -d.height * 0.5;
      coneMesh.rotation.x = Math.PI;
      isleGroup.add(coneMesh);

      // Top grassy plateau
      const topGeo = new THREE.CylinderGeometry(d.radius, d.radius * 0.85, 2.2, 10);
      const topMesh = new THREE.Mesh(topGeo, grassMat);
      topMesh.position.y = 0;
      isleGroup.add(topMesh);

      // Ancient broken pillars on plateau
      const pillarCount = 2 + Math.floor(Math.random() * 2);
      for (let p = 0; p < pillarCount; p++) {
        const pHeight = 4.0 + Math.random() * 4.0;
        const pGeo = new THREE.CylinderGeometry(0.7, 0.9, pHeight, 6);
        const pMesh = new THREE.Mesh(pGeo, pillarMat);
        const pAngle = (p / pillarCount) * Math.PI * 2;
        const pDist = d.radius * 0.45;
        pMesh.position.set(Math.cos(pAngle) * pDist, pHeight * 0.5, Math.sin(pAngle) * pDist);
        pMesh.rotation.z = (Math.random() - 0.5) * 0.25;
        isleGroup.add(pMesh);
      }

      // Glowing ancient runic core crystal
      const runeGeo = new THREE.OctahedronGeometry(1.2, 0);
      const runeMat = new THREE.MeshLambertMaterial({
        color: 0x00d2ff,
        emissive: 0x00d2ff,
        emissiveIntensity: 0.8
      });
      const runeMesh = new THREE.Mesh(runeGeo, runeMat);
      runeMesh.position.set(0, 3.5, 0);
      isleGroup.add(runeMesh);

      this.distantIsles.push({
        group: isleGroup,
        runeMat,
        baseY: d.pos.y,
        rotSpeed: d.rotSpeed,
        phase: d.phase
      });
      this.scene.add(isleGroup);
    });
  }

  setupAtmosphericLighting() {
    // Subtle visual-only ambient celestial twilight light that breathes gently
    this.ambientBreathingLight = new THREE.HemisphereLight(0x00d2ff, 0x1a2e5c, 0.22);
    this.scene.add(this.ambientBreathingLight);
  }

  update(delta) {
    this.time += delta;
    const t = this.time;

    // 1. Update Cyan Atmospheric Motes
    if (this.cyanMotes) {
      const pos = this.cyanMotes.geometry.attributes.position.array;
      const count = pos.length / 3;
      for (let i = 0; i < count; i++) {
        // Slow gentle sinusoidal drift and forward wind flow
        pos[i * 3] += Math.sin(t * 0.7 + this.cyanPhases[i]) * 0.08;
        pos[i * 3 + 1] += Math.cos(t * 0.5 + this.cyanPhases[i]) * 0.04;
        pos[i * 3 + 2] += this.cyanSpeeds[i] * delta * 7.5;

        // Wrap seamlessly around scene bounds
        if (pos[i * 3 + 2] > 460) {
          pos[i * 3 + 2] = -50;
        }
      }
      this.cyanMotes.geometry.attributes.position.needsUpdate = true;
    }

    // 2. Update Warm Golden Shrine Motes (slowly float upward from shrines)
    if (this.goldMotes) {
      const pos = this.goldMotes.geometry.attributes.position.array;
      const count = pos.length / 3;
      for (let i = 0; i < count; i++) {
        pos[i * 3] += Math.sin(t * 1.2 + this.goldPhases[i]) * 0.03;
        pos[i * 3 + 1] += this.goldSpeeds[i] * delta * 2.8;

        // Reset if floated 20m above base shrine height
        if (pos[i * 3 + 1] > this.goldBaseY[i] + 20) {
          pos[i * 3 + 1] = this.goldBaseY[i] + 0.5;
        }
      }
      this.goldMotes.geometry.attributes.position.needsUpdate = true;
    }

    // 3. Update Cloud Sea Canopy & Chasm Mist Banks
    if (this.cloudGroup) {
      this.cloudGroup.rotation.y += delta * 0.007;
    }

    if (this.mistBanks) {
      this.mistBanks.forEach(m => {
        m.mesh.position.x = m.basePos.x + Math.sin(t * 0.35 + m.phase) * 2.5;
        m.mat.opacity = 0.14 + Math.sin(t * 0.5 + m.phase) * 0.05;
      });
    }

    // 4. Update Flowing Magical Wind Streams
    if (this.windRibbonTex) {
      this.windRibbonTex.offset.x -= delta * 0.32;
    }
    if (this.windRibbons) {
      this.windRibbons.forEach(ribbon => {
        ribbon.mat.opacity = 0.35 + Math.sin(t * 1.8 + ribbon.phase) * 0.12;
      });
    }

    // 5. Update Distant Floating Ruins & Levitating Monoliths
    if (this.distantIsles) {
      this.distantIsles.forEach(isle => {
        // Subtle vertical hover
        isle.group.position.y = isle.baseY + Math.sin(t * 0.45 + isle.phase) * 1.3;
        // Very slow ambient rotational drift
        isle.group.rotation.y += delta * isle.rotSpeed;
        // Soft pulsing ancient runic core
        isle.runeMat.emissiveIntensity = 0.6 + Math.sin(t * 1.8 + isle.phase) * 0.35;
      });
    }

    // 6. Subtle Celestial Sky Breathing
    if (this.ambientBreathingLight) {
      this.ambientBreathingLight.intensity = 0.22 + Math.sin(t * 0.25) * 0.04;
    }
  }

  dispose() {
    if (this.cyanMotes) this.scene.remove(this.cyanMotes);
    if (this.goldMotes) this.scene.remove(this.goldMotes);
    if (this.cloudGroup) this.scene.remove(this.cloudGroup);
    if (this.ambientBreathingLight) this.scene.remove(this.ambientBreathingLight);

    this.mistBanks.forEach(m => this.scene.remove(m.mesh));
    this.windRibbons.forEach(r => this.scene.remove(r.mesh));
    this.distantIsles.forEach(i => this.scene.remove(i.group));

    this.cyanMoteTex?.dispose();
    this.goldMoteTex?.dispose();
    this.windRibbonTex?.dispose();
  }
}
