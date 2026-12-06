// Shared materials: PBR stone sets per environment + animated shader materials
// for water, waterfalls, lava, fire and magic energy.
import * as THREE from 'three';
import * as T from './textures.js';

const NOISE_GLSL = `
float h21(vec2 p){ p = fract(p*vec2(123.34,456.21)); p += dot(p,p+45.32); return fract(p.x*p.y); }
float vn(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(h21(i),h21(i+vec2(1,0)),f.x), mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x), f.y); }
float fbm2(vec2 p){ float s=0., a=.5; for(int i=0;i<4;i++){ s+=a*vn(p); p*=2.03; a*=.5; } return s; }
`;

function fogShader(opts) {
  const decl = Object.entries(opts.uniforms).filter(([k]) => k !== 'uTime')
    .map(([k, u]) => `uniform ${u.value && u.value.isColor ? 'vec3' : 'float'} ${k};`).join('\n');
  opts.fragHead = decl + '\n' + (opts.fragHead || '');
  const uniforms = THREE.UniformsUtils.merge([THREE.UniformsLib.fog, opts.uniforms]);
  return new THREE.ShaderMaterial({
    uniforms, fog: true, transparent: !!opts.transparent, depthWrite: opts.depthWrite ?? !opts.transparent,
    blending: opts.blending ?? THREE.NormalBlending, side: opts.side ?? THREE.FrontSide,
    vertexShader: `
      #include <fog_pars_vertex>
      varying vec2 vUv; varying vec3 vW; varying vec3 vN;
      uniform float uTime;
      ${opts.vertexHead || ''}
      void main(){
        vUv = uv; vec3 p = position;
        ${opts.vertexBody || ''}
        vec4 wp = modelMatrix * vec4(p,1.0); vW = wp.xyz;
        vN = normalize(mat3(modelMatrix) * normal);
        vec4 mvPosition = viewMatrix * wp;
        gl_Position = projectionMatrix * mvPosition;
        #include <fog_vertex>
      }`,
    fragmentShader: `
      #include <fog_pars_fragment>
      varying vec2 vUv; varying vec3 vW; varying vec3 vN;
      uniform float uTime;
      ${NOISE_GLSL}
      ${opts.fragHead || ''}
      void main(){
        ${opts.fragBody}
        #include <fog_fragment>
      }`,
  });
}

export function createMaterials(texSize) {
  const S = texSize;
  const M = {};
  const std = (set, o = {}) => new THREE.MeshStandardMaterial({
    map: set.map, normalMap: set.normalMap, emissiveMap: set.emissiveMap || null,
    roughness: o.roughness ?? 0.88, metalness: o.metalness ?? 0.0,
    color: o.color ?? 0xffffff, emissive: set.emissiveMap ? (o.emissive ?? 0xffffff) : 0x000000,
    emissiveIntensity: o.emissiveIntensity ?? 1, normalScale: new THREE.Vector2(o.ns ?? 1, o.ns ?? 1),
  });
  const rep = (m, x, y) => { for (const k of ['map', 'normalMap', 'emissiveMap']) if (m[k]) { m[k] = m[k].clone(); m[k].repeat.set(x, y); m[k].needsUpdate = true; } return m; };
  M.rep = rep;

  const sand = T.stoneTexture(S, [196, 160, 118], 1, { carve: true });
  const sandPlain = T.stoneTexture(S, [186, 152, 112], 4, { rows: 3, cols: 2 });
  const floorSand = T.stoneTexture(S, [170, 140, 105], 9, { rows: 2, cols: 2, bump: 2 });
  const frieze = T.friezeTexture(S, [200, 165, 120], 7);
  const wet = T.stoneTexture(S, [132, 138, 134], 12, { wet: true, moss: true, carve: true, rows: 5, cols: 3 });
  const wetFloor = T.stoneTexture(S, [92, 114, 108], 13, { rows: 2, cols: 2, wet: true, moss: true });
  const basalt = T.stoneTexture(S, [76, 62, 56], 21, { cracksGlow: true, bump: 4 });
  const basaltFloor = T.stoneTexture(S, [118, 102, 92], 22, { rows: 2, cols: 2, bump: 3 });
  const darkStone = T.stoneTexture(S, [118, 112, 104], 31, { carve: true });
  const granite = T.stoneTexture(S, [150, 144, 132], 41, { rows: 3, cols: 3 });
  const obsidian = T.stoneTexture(S, [132, 116, 168], 51, { crystalVeins: true, carve: true });
  const obsFloor = T.stoneTexture(S, [148, 134, 186], 52, { rows: 2, cols: 2, crystalVeins: true });
  const wood = T.woodTexture(S, 3);
  const rope = T.ropeTexture(Math.min(256, S));

  M.stone = { wall: std(sand), wall2: std(sandPlain), floor: std(floorSand, { roughness: 0.92 }), frieze: std(frieze, { ns: 1.4 }) };
  M.water = { wall: std(wet, { roughness: 0.45 }), wall2: std(wet, { roughness: 0.5, color: 0xc8d8d8 }), floor: std(wetFloor, { roughness: 0.35 }), frieze: std(T.friezeTexture(S, [120, 145, 140], 8), { roughness: 0.4 }) };
  M.fire = { wall: std(basalt, { emissive: 0xff7030, emissiveIntensity: 1.5 }), wall2: std(basalt, { emissive: 0xff7030, emissiveIntensity: 0.9, color: 0xb0a096 }), floor: std(basaltFloor, { roughness: 0.85 }), frieze: std(T.friezeTexture(S, [96, 78, 70], 23)) };
  M.rope = { wall: std(darkStone), wall2: std(darkStone, { color: 0xb0aca4 }), floor: std(wood, { roughness: 0.8 }), frieze: std(T.friezeTexture(S, [130, 122, 112], 33)) };
  M.wind = { wall: std(granite), wall2: std(granite, { color: 0xc8c0b0 }), floor: std(T.stoneTexture(S, [140, 134, 124], 42, { rows: 2, cols: 2 })), frieze: std(T.friezeTexture(S, [160, 152, 138], 43)) };
  M.crystal = { wall: std(obsidian, { emissive: 0xa070ff, emissiveIntensity: 1.3, roughness: 0.35 }), wall2: std(obsidian, { emissive: 0x50e0ff, emissiveIntensity: 0.9, roughness: 0.3 }), floor: std(obsFloor, { emissive: 0x9060ff, emissiveIntensity: 1.0, roughness: 0.3 }), frieze: std(T.friezeTexture(S, [140, 120, 175], 53), { roughness: 0.4 }) };
  M.byEnv = [M.stone, M.water, M.fire, M.rope, M.wind, M.crystal];

  M.wood = std(wood, { roughness: 0.8 });
  M.ropeMat = new THREE.MeshStandardMaterial({ map: rope.map, normalMap: rope.normalMap, roughness: 0.95 });
  M.ropeFrayed = new THREE.MeshStandardMaterial({ map: rope.map, normalMap: rope.normalMap, roughness: 1, color: 0x8a5a48 });
  M.metal = new THREE.MeshStandardMaterial({ color: 0x8a7a60, roughness: 0.45, metalness: 0.8 });
  M.bronze = new THREE.MeshStandardMaterial({ color: 0xb08040, roughness: 0.35, metalness: 0.9 });
  M.gold = new THREE.MeshStandardMaterial({ color: 0xffc860, roughness: 0.25, metalness: 1, emissive: 0x7a4a00, emissiveIntensity: 0.6 });
  M.rubble = std(sandPlain, { roughness: 0.95 });
  M.moss = new THREE.MeshStandardMaterial({ color: 0x2c5624, roughness: 0.88, metalness: 0.0 });
  M.aquaticGrass = new THREE.MeshStandardMaterial({ color: 0x366a2a, roughness: 0.65, side: THREE.DoubleSide });
  M.crystalGem = [
    new THREE.MeshStandardMaterial({ color: 0xa070ff, emissive: 0x7a3aff, emissiveIntensity: 1.6, roughness: 0.15, metalness: 0.1, transparent: true, opacity: 0.92 }),
    new THREE.MeshStandardMaterial({ color: 0x70f0ff, emissive: 0x20c0ff, emissiveIntensity: 1.6, roughness: 0.15, metalness: 0.1, transparent: true, opacity: 0.92 }),
  ];

  const timeU = { value: 0 };
  M.time = timeU;

  M.waterSurface = fogShader({
    uniforms: { uTime: timeU, uDeep: { value: new THREE.Color(0x063544) }, uShallow: { value: new THREE.Color(0x289aa6) }, uFlow: { value: 1.0 } },
    transparent: true, depthWrite: false,
    vertexBody: `p.z += sin(p.x*0.9 + p.y*0.35 + uTime*3.2)*0.055 + cos(p.y*0.75 + uTime*4.4)*0.04;`,
    fragBody: `
      vec2 q = vec2(vW.x*0.55, vW.z*0.22 + uTime*2.35);
      float n = fbm2(q) * 0.62 + fbm2(q*2.6 + vec2(sin(uTime*0.6)*0.2, uTime*1.3))*0.38;
      vec3 V = normalize(cameraPosition - vW);
      float fres = pow(1.0 - max(dot(V, vec3(0,1,0)), 0.0), 3.0);
      vec3 col = mix(uDeep, uShallow, smoothstep(0.25, 0.82, n));
      float crest = smoothstep(0.67, 0.86, n);
      float edgeFoam = smoothstep(3.55, 4.45, abs(vW.x)) * (0.45 + 0.55 * fbm2(vec2(vW.x*1.6, vW.z*0.4 + uTime*2.6)));
      float spec = pow(max(0., n - 0.60)*2.5, 3.0);
      col = mix(col, vec3(0.84, 0.96, 0.98), clamp(crest*0.42 + edgeFoam*0.72, 0.0, 0.88));
      col += vec3(0.85, 0.98, 1.0)*spec*0.65 + fres*vec3(0.18, 0.38, 0.44);
      float alpha = mix(0.76, 0.92, clamp(edgeFoam*0.5 + fres*0.4 + crest*0.3, 0.0, 1.0));
      gl_FragColor = vec4(col, alpha);`,
  });
  M.waterFoam = fogShader({
    uniforms: { uTime: timeU }, transparent: true, depthWrite: false, side: THREE.DoubleSide,
    fragBody: `
      vec2 q = vec2(vW.x*1.4, vW.z*0.35 + uTime*2.7);
      float n = fbm2(q)*0.65 + fbm2(q*2.4 + 4.1)*0.35;
      float edgeFade = smoothstep(0.0, 0.22, vUv.x) * smoothstep(1.0, 0.78, vUv.x);
      float a = smoothstep(0.36, 0.70, n) * edgeFade * 0.85;
      gl_FragColor = vec4(mix(vec3(0.68, 0.92, 0.96), vec3(0.95, 0.99, 1.0), n), a);`,
  });
  M.waterVolume = fogShader({
    uniforms: { uTime: timeU }, transparent: true, depthWrite: false, side: THREE.DoubleSide,
    fragBody: `float n = fbm2(vW.xz*0.45 + vec2(0., uTime*0.8));
      gl_FragColor = vec4(mix(vec3(0.08,0.36,0.46), vec3(0.24,0.68,0.78), n), 0.14);`,
  });
  M.waterfall = fogShader({
    uniforms: { uTime: timeU }, transparent: true, side: THREE.DoubleSide,
    fragBody: `
      vec2 q = vec2(vUv.x*8.0, vUv.y*3.0 + uTime*2.6);
      float s = fbm2(q) * 0.7 + fbm2(q*vec2(3.,1.) + 3.)*0.5;
      float a = smoothstep(0.35, 0.85, s) * 0.85 + 0.15;
      a *= smoothstep(0.0,0.08,vUv.x) * smoothstep(1.0,0.92,vUv.x);
      vec3 col = mix(vec3(0.35,0.65,0.75), vec3(0.95,1.0,1.0), s);
      gl_FragColor = vec4(col, a*0.9);`,
  });
  M.lava = fogShader({
    uniforms: { uTime: timeU },
    vertexBody: `p.z += sin(p.x*0.5 + uTime*0.8)*0.12 + sin(p.y*0.7 - uTime)*0.1;`,
    fragBody: `
      vec2 q = vW.xz*0.18 + vec2(uTime*0.04, uTime*0.12);
      float n = fbm2(q*2.0 + fbm2(q*3.0 + uTime*0.1)*1.5);
      float crust = smoothstep(0.56, 0.78, n);
      vec3 hot = mix(vec3(1.0,0.45,0.04), vec3(1.0,0.92,0.38), smoothstep(0.0,0.48,n));
      vec3 col = mix(hot*1.55, vec3(0.28,0.07,0.02), crust);
      float pulse = 0.85 + 0.15*sin(uTime*2.0 + vW.x*0.3);
      gl_FragColor = vec4(col*pulse, 1.0);`,
  });
  M.lavaFall = fogShader({
    uniforms: { uTime: timeU }, side: THREE.DoubleSide,
    fragBody: `vec2 q = vec2(vUv.x*5.0, vUv.y*2.0 + uTime*0.9);
      float n = fbm2(q*2.0);
      vec3 col = mix(vec3(1.0,0.3,0.02)*1.3, vec3(1.0,0.75,0.25)*1.5, n);
      col = mix(col, vec3(0.15,0.04,0.02), smoothstep(0.55,0.75,n));
      gl_FragColor = vec4(col, 1.0);`,
  });
  M.flame = fogShader({
    uniforms: { uTime: timeU, uColA: { value: new THREE.Color(1.0, 0.35, 0.05) }, uColB: { value: new THREE.Color(1.0, 0.9, 0.4) }, uOn: { value: 1 } },
    transparent: true, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    fragBody: `
      vec2 q = vec2(vUv.x*3.0, vUv.y*2.0 - uTime*3.5);
      float n = fbm2(q*2.0);
      float shape = (1.0 - vUv.y) * smoothstep(0.5, 0.1, abs(vUv.x-0.5) + (vUv.y)*0.15 - n*0.25);
      vec3 col = mix(uColA, uColB, shape);
      gl_FragColor = vec4(col*1.6, clamp(shape*1.5,0.,1.)*uOn);`,
  });
  M.energy = fogShader({
    uniforms: { uTime: timeU, uCol: { value: new THREE.Color(0.7, 0.4, 1.0) }, uAlpha: { value: 1 } },
    transparent: true, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    fragBody: `
      float n = fbm2(vUv*vec2(6.,3.) + vec2(uTime*0.8, -uTime*1.3));
      float lines = pow(abs(sin(vUv.y*40.0 + uTime*6.0)), 12.0)*0.5;
      float edge = smoothstep(0.0,0.1,vUv.x)*smoothstep(1.0,0.9,vUv.x)*smoothstep(0.0,0.1,vUv.y)*smoothstep(1.0,0.9,vUv.y);
      float a = (0.35 + n*0.6 + lines) * (0.4 + 0.6*edge);
      gl_FragColor = vec4(uCol*(1.2+n), a*0.75*uAlpha);`,
  });
  M.illusion = fogShader({
    uniforms: { uTime: timeU, uBase: { value: new THREE.Color(0x3a2c58) }, uClue: { value: 1.0 } },
    transparent: true,
    fragBody: `
      // looks almost like the real wall — but shimmers in waves (the clue)
      float n = fbm2(vUv*vec2(4.,6.) + vec2(0., uTime*0.4));
      float wave = sin(vUv.y*24.0 - uTime*4.0 + n*4.0)*0.5+0.5;
      vec3 col = uBase*(0.6+n*0.6) + vec3(0.55,0.35,1.0)*pow(wave,6.0)*0.6*uClue;
      gl_FragColor = vec4(col, 0.82 - wave*0.18*uClue);`,
  });
  M.void = fogShader({
    uniforms: { uTime: timeU },
    fragBody: `float n = fbm2(vW.xz*0.12 + uTime*0.03);
      gl_FragColor = vec4(vec3(0.28,0.12,0.52)*n + vec3(0.05,0.28,0.42)*fbm2(vW.xz*0.3-uTime*0.05), 1.0);`,
  });
  M.abyss = new THREE.MeshBasicMaterial({ color: 0x050403 });
  M.shaft = new THREE.MeshBasicMaterial({ map: T.shaftTexture(), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false, opacity: 0.6 });
  M.glowTex = T.glowTexture();
  M.goldLight = new THREE.MeshBasicMaterial({ color: 0xffe0a0, transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
  M.telegraph = new THREE.MeshBasicMaterial({ color: 0xff3010, transparent: true, opacity: 0.35, depthWrite: false });
  M.shadowBlob = new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.4, depthWrite: false });

  // character textures
  M.fabric = T.fabricTexture(Math.min(256, S));
  M.skin = T.skinTexture(Math.min(256, S));
  M.hair = T.hairTexture(Math.min(256, S));
  return M;
}
