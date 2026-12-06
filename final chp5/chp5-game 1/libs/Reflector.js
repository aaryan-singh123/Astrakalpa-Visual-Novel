/**
 * ASTROKALP: CHAPTER 5 — REAL-TIME PLANAR MIRROR REFLECTOR
 * High-performance, crystal-clear real-time optical mirror reflection for Three.js (r128+).
 * Renders the player character (Aariv), corridor, lights, and surroundings with mathematically
 * accurate perspective reflection across the mirror plane.
 */

(function () {
  'use strict';

  if (typeof THREE === 'undefined') {
    return;
  }

  class Reflector extends THREE.Mesh {
    constructor(geometry, options = {}) {
      super(geometry);

      this.isReflector = true;
      this.type = 'Reflector';

      const scope = this;

      const color = (options.color !== undefined)
        ? new THREE.Color(options.color)
        : new THREE.Color(0x808080);

      const textureWidth = options.textureWidth || 1024;
      const textureHeight = options.textureHeight || 1024;
      const clipBias = options.clipBias || 0.003;
      const shader = options.shader || Reflector.ReflectorShader;

      const reflectorPlane = new THREE.Plane();
      const normal = new THREE.Vector3();
      const reflectorWorldPosition = new THREE.Vector3();
      const cameraWorldPosition = new THREE.Vector3();
      const rotationMatrix = new THREE.Matrix4();
      const lookAtPosition = new THREE.Vector3(0, 0, -1);
      const clipPlane = new THREE.Vector4();

      const view = new THREE.Vector3();
      const target = new THREE.Vector3();
      const q = new THREE.Vector4();

      const virtualCamera = new THREE.PerspectiveCamera();
      virtualCamera.userData.isReflectorCamera = true;
      this.virtualCamera = virtualCamera;

      const parameters = {
        minFilter: THREE.LinearFilter,
        magFilter: THREE.LinearFilter,
        format: THREE.RGBAFormat,
        stencilBuffer: false
      };

      const renderTarget = new THREE.WebGLRenderTarget(textureWidth, textureHeight, parameters);
      renderTarget.texture.generateMipmaps = false;

      const material = new THREE.ShaderMaterial({
        uniforms: THREE.UniformsUtils.clone(shader.uniforms),
        fragmentShader: shader.fragmentShader,
        vertexShader: shader.vertexShader,
        transparent: false,
        depthWrite: true,
        depthTest: true
      });

      material.uniforms['tDiffuse'].value = renderTarget.texture;
      material.uniforms['color'].value = color;
      material.uniforms['textureMatrix'].value = new THREE.Matrix4();

      this.material = material;

      this.onBeforeRender = function (renderer, scene, camera) {
        // 1. Prevent recursion: never render reflections within a reflection camera
        if (camera.userData && camera.userData.isReflectorCamera) return;
        if (Reflector.isRenderingGlobal) return;

        // 2. Realm isolation check: only render mirrors located in player's current realm
        if (scope.userData && scope.userData.realm && window.Game && window.Game.stageManager) {
          if (window.Game.stageManager.currentRealm !== scope.userData.realm) {
            return;
          }
        }

        reflectorWorldPosition.setFromMatrixPosition(scope.matrixWorld);
        cameraWorldPosition.setFromMatrixPosition(camera.matrixWorld);

        // 3. Distance culling: Skip reflection pass if player/camera is > 36 meters away
        const distSq = cameraWorldPosition.distanceToSquared(reflectorWorldPosition);
        if (distSq > 1300) return; // ~36m cutoff for 60 FPS performance

        // 4. Orientation check: Skip if mirror is facing away from camera
        rotationMatrix.extractRotation(scope.matrixWorld);
        normal.set(0, 0, 1);
        normal.applyMatrix4(rotationMatrix);

        view.subVectors(reflectorWorldPosition, cameraWorldPosition);
        if (view.dot(normal) > 0) return; // Player is behind mirror plane

        // 5. Compute virtual reflected camera transform
        view.reflect(normal).negate();
        view.add(reflectorWorldPosition);

        rotationMatrix.extractRotation(camera.matrixWorld);

        lookAtPosition.set(0, 0, -1);
        lookAtPosition.applyMatrix4(rotationMatrix);
        lookAtPosition.add(cameraWorldPosition);

        target.subVectors(reflectorWorldPosition, lookAtPosition);
        target.reflect(normal).negate();
        target.add(reflectorWorldPosition);

        virtualCamera.position.copy(view);
        virtualCamera.up.set(0, 1, 0);
        virtualCamera.up.applyMatrix4(rotationMatrix);
        virtualCamera.up.reflect(normal);
        virtualCamera.lookAt(target);

        virtualCamera.far = camera.far;
        virtualCamera.near = camera.near;
        virtualCamera.updateMatrixWorld();
        virtualCamera.projectionMatrix.copy(camera.projectionMatrix);

        // 6. Calculate texture projection matrix
        material.uniforms['textureMatrix'].value.set(
          0.5, 0.0, 0.0, 0.5,
          0.0, 0.5, 0.0, 0.5,
          0.0, 0.0, 0.5, 0.5,
          0.0, 0.0, 0.0, 1.0
        );
        material.uniforms['textureMatrix'].value.multiply(virtualCamera.projectionMatrix);
        material.uniforms['textureMatrix'].value.multiply(virtualCamera.matrixWorldInverse);
        material.uniforms['textureMatrix'].value.multiply(scope.matrixWorld);

        // 7. Oblique near plane clipping to avoid rendering objects behind the mirror
        reflectorPlane.setFromNormalAndCoplanarPoint(normal, reflectorWorldPosition);
        reflectorPlane.applyMatrix4(virtualCamera.matrixWorldInverse);

        clipPlane.set(
          reflectorPlane.normal.x,
          reflectorPlane.normal.y,
          reflectorPlane.normal.z,
          reflectorPlane.constant
        );

        const proj = virtualCamera.projectionMatrix;
        q.x = (Math.sign(clipPlane.x) + proj.elements[8]) / proj.elements[0];
        q.y = (Math.sign(clipPlane.y) + proj.elements[9]) / proj.elements[5];
        q.z = -1.0;
        q.w = (1.0 + proj.elements[10]) / proj.elements[14];

        clipPlane.multiplyScalar(2.0 / clipPlane.dot(q));

        proj.elements[2] = clipPlane.x;
        proj.elements[6] = clipPlane.y;
        proj.elements[10] = clipPlane.z + 1.0 - clipBias;
        proj.elements[14] = clipPlane.w;

        // 8. Execute reflection render pass
        Reflector.isRenderingGlobal = true;
        scope.visible = false;

        const currentRenderTarget = renderer.getRenderTarget();
        const currentXrEnabled = renderer.xr ? renderer.xr.enabled : false;
        const currentShadowAutoUpdate = renderer.shadowMap ? renderer.shadowMap.autoUpdate : false;

        if (renderer.xr) renderer.xr.enabled = false;
        if (renderer.shadowMap) renderer.shadowMap.autoUpdate = false;

        renderer.setRenderTarget(renderTarget);
        if (renderer.state && renderer.state.buffers && renderer.state.buffers.depth) {
          renderer.state.buffers.depth.setMask(true);
        }

        if (renderer.autoClear === false) renderer.clear();
        renderer.render(scene, virtualCamera);

        if (renderer.xr) renderer.xr.enabled = currentXrEnabled;
        if (renderer.shadowMap) renderer.shadowMap.autoUpdate = currentShadowAutoUpdate;

        renderer.setRenderTarget(currentRenderTarget);

        const viewport = camera.viewport;
        if (viewport !== undefined && renderer.state && typeof renderer.state.viewport === 'function') {
          renderer.state.viewport(viewport);
        }

        scope.visible = true;
        Reflector.isRenderingGlobal = false;
      };

      this.getRenderTarget = function () {
        return renderTarget;
      };

      this.dispose = function () {
        renderTarget.dispose();
        scope.material.dispose();
      };
    }
  }

  Reflector.isRenderingGlobal = false;

  Reflector.ReflectorShader = {
    uniforms: {
      color: { value: null },
      tDiffuse: { value: null },
      textureMatrix: { value: null }
    },

    vertexShader: /* glsl */ `
      uniform mat4 textureMatrix;
      varying vec4 vUv;
      varying vec2 vCoords;

      void main() {
        vCoords = uv;
        vUv = textureMatrix * vec4( position, 1.0 );
        gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
      }
    `,

    fragmentShader: /* glsl */ `
      uniform vec3 color;
      uniform sampler2D tDiffuse;
      varying vec4 vUv;
      varying vec2 vCoords;

      float blendOverlay( float base, float blend ) {
        return ( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );
      }

      vec3 blendOverlay( vec3 base, vec3 blend ) {
        return vec3(
          blendOverlay( base.r, blend.r ),
          blendOverlay( base.g, blend.g ),
          blendOverlay( base.b, blend.b )
        );
      }

      void main() {
        // High-clarity projected planar reflection
        vec4 base = texture2DProj( tDiffuse, vUv );
        vec3 reflected = blendOverlay( base.rgb, color );

        // Subtle realistic mirror glass edge bevel & polished sheen
        float edgeDist = min(min(vCoords.x, 1.0 - vCoords.x), min(vCoords.y, 1.0 - vCoords.y));
        float borderVignette = smoothstep(0.0, 0.04, edgeDist);
        float bevelGleam = smoothstep(0.015, 0.03, edgeDist) * (1.0 - smoothstep(0.03, 0.05, edgeDist)) * 0.18;

        // Pristine, real mirror reflection with authentic silver glass sheen
        vec3 finalColor = reflected * (0.94 + 0.06 * borderVignette) + vec3(bevelGleam);
        gl_FragColor = vec4( finalColor, 1.0 );
      }
    `
  };

  THREE.Reflector = Reflector;
})();
