import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { HERO_SLIDES, type LightingMood } from '../data/restaurant';

interface HeroCinemaCanvasProps {
  activeSlideIndex: number;
  lightingMood: LightingMood;
}

const MOOD_PARAMS: Record<
  LightingMood,
  {
    keyColor: [number, number, number];
    fillColor: [number, number, number];
    rimColor: [number, number, number];
    shadowTint: [number, number, number];
    exposure: number;
    steamColor: [number, number, number];
  }
> = {
  candlelight: {
    keyColor: [1.0, 0.72, 0.36],
    fillColor: [0.22, 0.16, 0.13],
    rimColor: [1.0, 0.62, 0.25],
    shadowTint: [0.05, 0.04, 0.05],
    exposure: 1.06,
    steamColor: [0.98, 0.85, 0.64],
  },
  golden: {
    keyColor: [1.0, 0.86, 0.56],
    fillColor: [0.30, 0.24, 0.18],
    rimColor: [1.0, 0.78, 0.42],
    shadowTint: [0.07, 0.05, 0.03],
    exposure: 1.15,
    steamColor: [1.0, 0.93, 0.78],
  },
  ember: {
    keyColor: [1.0, 0.54, 0.28],
    fillColor: [0.16, 0.10, 0.09],
    rimColor: [0.95, 0.38, 0.18],
    shadowTint: [0.06, 0.03, 0.03],
    exposure: 0.98,
    steamColor: [0.95, 0.68, 0.46],
  },
};

const VERTEX_SHADER = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

// Real-time procedural normal map (Sobel luminance + fBm micro-grain),
// dynamic roughness & specular ghee/copper glint, volumetric steam noise,
// parallax depth, cursor-tracked lighting, anamorphic DOF blur,
// ACES film grade, warm/cool split tone, and 35mm film grain.
const FRAGMENT_SHADER = `
  precision highp float;

  varying vec2 vUv;

  uniform sampler2D uTexA;
  uniform sampler2D uTexB;
  uniform float uMix;
  uniform float uTime;
  uniform vec2 uResolution;
  uniform vec2 uImgAspectA;
  uniform vec2 uImgAspectB;
  uniform vec2 uMouse;
  uniform vec2 uFocus;
  uniform vec2 uSteamOrigin;
  uniform float uSteamIntensity;
  uniform vec3 uKeyColor;
  uniform vec3 uFillColor;
  uniform vec3 uRimColor;
  uniform vec3 uShadowTint;
  uniform float uExposure;
  uniform vec3 uSteamColor;
  uniform float uLowQuality;

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float valueNoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = hash21(i);
    float b = hash21(i + vec2(1.0, 0.0));
    float c = hash21(i + vec2(0.0, 1.0));
    float d = hash21(i + vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
    for (int i = 0; i < 4; i++) {
      v += a * valueNoise(p);
      p = rot * p * 2.02 + vec2(17.1, 31.7);
      a *= 0.5;
    }
    return v;
  }

  vec2 coverUv(vec2 uv, float screenAspect, float imgAspect) {
    vec2 res = uv;
    if (screenAspect > imgAspect) {
      float scale = imgAspect / screenAspect;
      res.y = (uv.y - 0.5) * scale + 0.5;
    } else {
      float scale = screenAspect / imgAspect;
      res.x = (uv.x - 0.5) * scale + 0.5;
    }
    return res;
  }

  float luma(vec3 c) {
    return dot(c, vec3(0.299, 0.587, 0.114));
  }

  vec3 sampleBlended(vec2 screenUv, float screenAspect) {
    vec2 uvA = coverUv(screenUv, screenAspect, uImgAspectA.x / max(uImgAspectA.y, 0.001));
    vec2 uvB = coverUv(screenUv, screenAspect, uImgAspectB.x / max(uImgAspectB.y, 0.001));
    vec3 colA = texture2D(uTexA, clamp(uvA, 0.001, 0.999)).rgb;
    vec3 colB = texture2D(uTexB, clamp(uvB, 0.001, 0.999)).rgb;
    return mix(colA, colB, uMix);
  }

  vec3 acesToneMap(vec3 x) {
    const float a = 2.51;
    const float b = 0.03;
    const float c = 2.43;
    const float d = 0.59;
    const float e = 0.14;
    return clamp((x * (a * x + b)) / (x * (c * x + d) + e), 0.0, 1.0);
  }

  void main() {
    float screenAspect = uResolution.x / max(uResolution.y, 1.0);

    // Subtle slow cinematic Ken Burns breath + mouse parallax depth offset
    float breath = 1.0 + 0.025 * sin(uTime * 0.22);
    vec2 centered = (vUv - 0.5) / breath + 0.5;

    // Approximate radial depth for gentle 3D tilt parallax
    float focusDist = length((vUv - uFocus) * vec2(screenAspect * 0.65, 1.0));
    float depthMask = smoothstep(0.0, 0.95, focusDist);
    vec2 parallaxOffset = (uMouse - 0.5) * mix(0.016, -0.007, depthMask);
    vec2 uv = centered + parallaxOffset;

    // Anamorphic radial depth-of-field bokeh blur near frame edges
    float blurAmount = smoothstep(0.32, 0.92, focusDist) * (uLowQuality > 0.5 ? 0.0028 : 0.0052);
    vec3 baseCol = sampleBlended(uv, screenAspect);

    if (blurAmount > 0.0005) {
      vec3 acc = baseCol * 0.28;
      float total = 0.28;
      // 8-tap golden-angle bokeh disk
      vec2 offsets[8];
      offsets[0] = vec2(1.0, 0.0);
      offsets[1] = vec2(-1.0, 0.0);
      offsets[2] = vec2(0.0, 1.0);
      offsets[3] = vec2(0.0, -1.0);
      offsets[4] = vec2(0.707, 0.707);
      offsets[5] = vec2(-0.707, 0.707);
      offsets[6] = vec2(0.707, -0.707);
      offsets[7] = vec2(-0.707, -0.707);
      for (int i = 0; i < 8; i++) {
        // Horizontal anamorphic stretch
        vec2 o = offsets[i] * vec2(blurAmount * 1.35, blurAmount * 0.85);
        vec3 s = sampleBlended(uv + o, screenAspect);
        // Subtle bokeh highlight boost on bright background lights
        float w = 0.09 + smoothstep(0.45, 0.95, luma(s)) * 0.14;
        acc += s * w;
        total += w;
      }
      baseCol = acc / total;
    }

    // Procedural Normal Map from Sobel luminance gradient + fBm micro-grain
    vec2 texel = vec2(1.6 / max(uResolution.x, 1.0), 1.6 / max(uResolution.y, 1.0));
    float hL = luma(sampleBlended(uv - vec2(texel.x, 0.0), screenAspect));
    float hR = luma(sampleBlended(uv + vec2(texel.x, 0.0), screenAspect));
    float hD = luma(sampleBlended(uv - vec2(0.0, texel.y), screenAspect));
    float hU = luma(sampleBlended(uv + vec2(0.0, texel.y), screenAspect));
    float hC = luma(baseCol);

    // Subtle procedural rice/spice surface noise perturbation
    float microNoise = fbm(uv * vec2(26.0 * screenAspect, 26.0) + vec2(0.0, 0.0));
    float microNoiseX = fbm(uv * vec2(26.0 * screenAspect, 26.0) + vec2(0.08, 0.0));
    float microNoiseY = fbm(uv * vec2(26.0 * screenAspect, 26.0) + vec2(0.0, 0.08));

    vec3 normal = normalize(vec3(
      (hL - hR) * 4.5 + (microNoise - microNoiseX) * 0.55,
      (hD - hU) * 4.5 + (microNoise - microNoiseY) * 0.55,
      1.0
    ));

    // Procedural Roughness Map: glossy ghee & hammered brass/copper vs matte rice & dark slate
    float wetness = smoothstep(0.26, 0.72, hC) * (0.65 + 0.35 * microNoise);
    float warmthMask = clamp(baseCol.r - baseCol.b * 0.85, 0.0, 1.0);
    float roughness = clamp(0.76 - wetness * 0.52 - warmthMask * 0.16, 0.14, 0.88);
    float shininess = mix(12.0, 96.0, 1.0 - roughness);

    // Dynamic cursor-tracked tungsten key light with subtle candle flicker
    float flicker = 0.96 + 0.04 * sin(uTime * 3.1) * sin(uTime * 1.9 + 1.3);
    vec2 lightPos2d = mix(vec2(0.68, 0.78), uMouse + vec2(0.06, 0.18), 0.62);
    vec3 fragPos = vec3(vUv.x * screenAspect, vUv.y, 0.0);
    vec3 lightPos = vec3(lightPos2d.x * screenAspect, lightPos2d.y, 0.52);
    vec3 lightDir = normalize(lightPos - fragPos);
    vec3 viewDir = normalize(vec3(0.5 * screenAspect, 0.5, 1.2) - fragPos);
    vec3 halfVec = normalize(lightDir + viewDir);

    float ndl = max(dot(normal, lightDir), 0.0);
    float spec = pow(max(dot(normal, halfVec), 0.0), shininess) * (1.0 - roughness * 0.68);
    float distAtten = 1.0 / (1.0 + 0.9 * dot(lightPos.xy - fragPos.xy, lightPos.xy - fragPos.xy));

    // Rim light silhouette boost from upper right
    vec3 rimDir = normalize(vec3(0.85, 0.75, 0.32));
    float rim = pow(1.0 - max(dot(normal, viewDir), 0.0), 3.0) * max(dot(normal, rimDir), 0.0);

    // Combine PBR-inspired relighting over original photograph
    vec3 relit = baseCol * (0.76 + uFillColor * 0.45);
    relit += baseCol * uKeyColor * ndl * distAtten * 0.68 * flicker;
    relit += uKeyColor * spec * distAtten * 0.52 * flicker * (0.35 + 0.65 * smoothstep(0.18, 0.68, hC));
    relit += uRimColor * rim * 0.24 * (1.0 - depthMask * 0.5);

    // Subtle moving golden anamorphic light flare sweep
    float sweep = smoothstep(0.35, 0.0, abs((vUv.x * 0.9 + vUv.y * 0.25) - (fract(uTime * 0.065) * 1.6 - 0.3)));
    relit += uKeyColor * sweep * 0.055 * (1.0 - depthMask * 0.6);

    // Volumetric rising procedural steam plumes (fBm curl noise)
    vec2 sUv = vUv - uSteamOrigin;
    sUv.x *= screenAspect * 0.9;
    float rise = smoothstep(-0.04, 0.14, sUv.y) * smoothstep(0.62, 0.16, sUv.y);
    float spread = 0.08 + max(sUv.y, 0.0) * 0.48;
    float cone = exp(-(sUv.x * sUv.x) / max(spread * spread, 0.002));
    vec2 steamCoord = vec2(sUv.x * 5.2 + sin(sUv.y * 5.0 - uTime * 0.55) * 0.38, sUv.y * 4.4 - uTime * 0.34);
    float sNoise = fbm(steamCoord);
    float sNoise2 = fbm(steamCoord * 1.7 + vec2(-uTime * 0.12, -uTime * 0.26));
    float steam = smoothstep(0.36, 0.84, sNoise * 0.62 + sNoise2 * 0.48) * rise * cone * uSteamIntensity;
    relit = mix(relit, relit + uSteamColor * 0.46, clamp(steam, 0.0, 0.42));

    // Measured editorial scrim on the left side blending into Imperial Emerald (#0B1512)
    float leftScrim = smoothstep(0.62, 0.05, vUv.x);
    relit = mix(relit, vec3(0.043, 0.082, 0.071), leftScrim * 0.88);

    // Bottom scrim dissolving invisibly into Imperial Emerald (#0B1512)
    float bottomScrim = smoothstep(0.38, 0.0, vUv.y);
    relit = mix(relit, vec3(0.043, 0.082, 0.071), bottomScrim * 0.96);

    // Top subtle vignette for crisp navbar contrast
    float topScrim = smoothstep(0.76, 1.0, vUv.y);
    relit = mix(relit, relit * 0.45, topScrim);

    // Film-grade exposure + ACES tone map + split toning (champagne highlights, deep emerald shadows)
    relit = acesToneMap(relit * uExposure);
    float lumOut = luma(relit);
    vec3 warmHigh = vec3(1.04, 1.01, 0.92);
    vec3 coolShad = vec3(0.90, 0.98, 0.96);
    relit = mix(relit * coolShad + vec3(0.015, 0.032, 0.027), relit * warmHigh, smoothstep(0.24, 0.84, lumOut));

    // Gentle S-curve contrast lift
    relit = mix(relit, smoothstep(0.0, 1.0, relit), 0.28);

    // Soft cinema lens vignette
    float vig = smoothstep(1.25, 0.38, length((vUv - vec2(0.54, 0.50)) * vec2(1.15, 1.05)));
    relit *= mix(0.64, 1.0, vig);

    // Living 35mm film grain (subtle organic luminance noise)
    float grain = (hash21(vUv * uResolution + fract(uTime * 17.3) * 191.7) - 0.5) * 0.042;
    relit = clamp(relit + grain * (0.45 + 0.55 * (1.0 - lumOut)), 0.0, 1.0);

    gl_FragColor = vec4(relit, 1.0);
  }
`;

export function HeroCinemaCanvas({ activeSlideIndex, lightingMood }: HeroCinemaCanvasProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const stateRef = useRef({
    activeSlideIndex,
    lightingMood,
  });

  useEffect(() => {
    stateRef.current.activeSlideIndex = activeSlideIndex;
    stateRef.current.lightingMood = lightingMood;
  }, [activeSlideIndex, lightingMood]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Detect software WebGL cleanly from renderer string (per Three.js skill)
    const isSoftwareGl = (() => {
      const probe = document.createElement('canvas');
      const gl = probe.getContext('webgl2') || probe.getContext('webgl');
      if (!gl) return true;
      const ext = gl.getExtension('WEBGL_debug_renderer_info');
      const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
      const gpu = String(gl.getParameter(param));
      gl.getExtension('WEBGL_lose_context')?.loseContext();
      return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    })();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
        alpha: false,
      });
    } catch {
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 10);
    camera.position.z = 2;

    // Load all hero slide textures up front with safe placeholder canvas fallback
    const loader = new THREE.TextureLoader();
    const placeholderCanvas = document.createElement('canvas');
    placeholderCanvas.width = 4;
    placeholderCanvas.height = 4;
    const pCtx = placeholderCanvas.getContext('2d');
    if (pCtx) {
      pCtx.fillStyle = '#0B0908';
      pCtx.fillRect(0, 0, 4, 4);
    }
    const placeholderTex = new THREE.CanvasTexture(placeholderCanvas);
    placeholderTex.colorSpace = THREE.SRGBColorSpace;

    const textures: THREE.Texture[] = HERO_SLIDES.map(() => placeholderTex);
    const aspects: [number, number][] = HERO_SLIDES.map(() => [16, 9]);

    let disposed = false;

    HERO_SLIDES.forEach((slide, idx) => {
      loader.load(
        slide.image,
        (tex) => {
          if (disposed) {
            tex.dispose();
            return;
          }
          tex.minFilter = THREE.LinearFilter;
          tex.magFilter = THREE.LinearFilter;
          tex.wrapS = THREE.ClampToEdgeWrapping;
          tex.wrapT = THREE.ClampToEdgeWrapping;
          tex.generateMipmaps = false;
          tex.needsUpdate = true;
          textures[idx] = tex;
          if (tex.image && tex.image.width && tex.image.height) {
            aspects[idx] = [tex.image.width, tex.image.height];
          }
          if (idx === currentA) {
            uniforms.uTexA.value = tex;
            uniforms.uImgAspectA.value.set(aspects[idx][0], aspects[idx][1]);
          }
          if (idx === currentB) {
            uniforms.uTexB.value = tex;
            uniforms.uImgAspectB.value.set(aspects[idx][0], aspects[idx][1]);
          }
        },
        undefined,
        () => {
          // Silently retain dark placeholder if image fails
        },
      );
    });

    let currentA = stateRef.current.activeSlideIndex;
    let currentB = stateRef.current.activeSlideIndex;
    let mixVal = 0;

    const initialMood = MOOD_PARAMS[stateRef.current.lightingMood];
    const initialSlide = HERO_SLIDES[currentA];

    const uniforms = {
      uTexA: { value: textures[currentA] },
      uTexB: { value: textures[currentB] },
      uMix: { value: 0 },
      uTime: { value: 0 },
      uResolution: { value: new THREE.Vector2(container.clientWidth || 1440, container.clientHeight || 900) },
      uImgAspectA: { value: new THREE.Vector2(16, 9) },
      uImgAspectB: { value: new THREE.Vector2(16, 9) },
      uMouse: { value: new THREE.Vector2(0.62, 0.56) },
      uFocus: { value: new THREE.Vector2(initialSlide.focusX, initialSlide.focusY) },
      uSteamOrigin: { value: new THREE.Vector2(initialSlide.steamOriginX, initialSlide.steamOriginY) },
      uSteamIntensity: { value: initialSlide.steamIntensity },
      uKeyColor: { value: new THREE.Vector3(...initialMood.keyColor) },
      uFillColor: { value: new THREE.Vector3(...initialMood.fillColor) },
      uRimColor: { value: new THREE.Vector3(...initialMood.rimColor) },
      uShadowTint: { value: new THREE.Vector3(...initialMood.shadowTint) },
      uExposure: { value: initialMood.exposure },
      uSteamColor: { value: new THREE.Vector3(...initialMood.steamColor) },
      uLowQuality: { value: isSoftwareGl ? 1.0 : 0.0 },
    };

    const quadGeo = new THREE.PlaneGeometry(2, 2);
    const quadMat = new THREE.ShaderMaterial({
      uniforms,
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      depthWrite: false,
      depthTest: false,
    });
    const quadMesh = new THREE.Mesh(quadGeo, quadMat);
    scene.add(quadMesh);

    // Floating golden saffron & ember spice particles (additive glow over hero)
    const particleCount = 68;
    const pPositions = new Float32Array(particleCount * 3);
    const pSpeeds = new Float32Array(particleCount);
    const pPhases = new Float32Array(particleCount);
    const pSizes = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      // Cluster more densely over the biryani/handi zone on the right half
      pPositions[i * 3] = Math.random() * 2.0 - 0.85;
      pPositions[i * 3 + 1] = Math.random() * 2.0 - 1.0;
      pPositions[i * 3 + 2] = 0.5;
      pSpeeds[i] = 0.04 + Math.random() * 0.09;
      pPhases[i] = Math.random() * Math.PI * 2;
      pSizes[i] = 3.0 + Math.random() * 9.0;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
    particleGeo.setAttribute('aSize', new THREE.BufferAttribute(pSizes, 1));
    particleGeo.setAttribute('aPhase', new THREE.BufferAttribute(pPhases, 1));

    const particleUniforms = {
      uTime: { value: 0 },
      uColor: { value: new THREE.Color('#F2B764') },
      uPixelRatio: { value: isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2) },
    };

    const particleMat = new THREE.ShaderMaterial({
      uniforms: particleUniforms,
      vertexShader: `
        attribute float aSize;
        attribute float aPhase;
        uniform float uTime;
        uniform float uPixelRatio;
        varying float vAlpha;
        void main() {
          vAlpha = 0.25 + 0.55 * (0.5 + 0.5 * sin(uTime * 1.4 + aPhase * 3.0));
          // Fade softly at vertical edges
          vAlpha *= smoothstep(-1.0, -0.55, position.y) * smoothstep(1.0, 0.35, position.y);
          gl_PointSize = aSize * uPixelRatio;
          gl_Position = vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        precision highp float;
        uniform vec3 uColor;
        varying float vAlpha;
        void main() {
          vec2 c = gl_PointCoord - vec2(0.5);
          float d = length(c) * 2.0;
          if (d > 1.0) discard;
          // Soft warm bokeh circle for floating saffron & ember motes
          float glow = pow(1.0 - d, 2.2);
          gl_FragColor = vec4(uColor, glow * vAlpha * 0.58);
        }
      `,
      transparent: true,
      depthWrite: false,
      depthTest: false,
      blending: THREE.AdditiveBlending,
    });

    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Reusable pointer targets (zero GC allocations in render loop)
    let targetMouseX = 0.62;
    let targetMouseY = 0.56;

    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      targetMouseX = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      targetMouseY = Math.max(0, Math.min(1, 1.0 - (e.clientY - rect.top) / rect.height));
    };

    const handlePointerLeave = () => {
      targetMouseX = HERO_SLIDES[stateRef.current.activeSlideIndex].focusX;
      targetMouseY = HERO_SLIDES[stateRef.current.activeSlideIndex].focusY;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    container.addEventListener('pointerleave', handlePointerLeave);

    const handleResize = () => {
      if (!container) return;
      const w = Math.max(container.clientWidth, 1);
      const h = Math.max(container.clientHeight, 1);
      renderer.setSize(w, h);
      uniforms.uResolution.value.set(w, h);
    };
    window.addEventListener('resize', handleResize);

    // Clock & loop pacing (uses afterDraw fenceSync on software WebGL per Three.js skill)
    const clock = new THREE.Clock();
    let frameId = 0;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (typeof gl.fenceSync === 'function') {
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (disposed) return;
          const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
          if (state === gl.UNSIGNALED) {
            frameId = window.setTimeout(poll, 5);
          } else {
            if (sync) gl.deleteSync(sync);
            frameId = window.setTimeout(cb, 80);
          }
        };
        frameId = window.setTimeout(poll, 5);
      } else {
        frameId = window.setTimeout(cb, 80);
      }
    }

    function stepFrame() {
      if (disposed) return;
      const dt = Math.min(clock.getDelta(), 0.08);
      const elapsed = clock.elapsedTime;
      const timeScale = prefersReducedMotion ? 0.15 : 1.0;

      uniforms.uTime.value = elapsed * timeScale;
      particleUniforms.uTime.value = elapsed * timeScale;

      // Smooth slide cross-fade
      const desiredSlideIdx = stateRef.current.activeSlideIndex;
      if (desiredSlideIdx !== currentB) {
        currentA = currentB;
        currentB = desiredSlideIdx;
        mixVal = 0;
        uniforms.uTexA.value = textures[currentA];
        uniforms.uImgAspectA.value.set(aspects[currentA][0], aspects[currentA][1]);
        uniforms.uTexB.value = textures[currentB];
        uniforms.uImgAspectB.value.set(aspects[currentB][0], aspects[currentB][1]);
      }

      if (mixVal < 1) {
        mixVal = Math.min(1, mixVal + dt * 2.2);
        uniforms.uMix.value = mixVal * mixVal * (3 - 2 * mixVal);
      } else {
        uniforms.uMix.value = 1;
      }

      const desiredSlide = HERO_SLIDES[desiredSlideIdx];
      const damp = 1 - Math.exp(-3.6 * dt);
      uniforms.uFocus.value.x += (desiredSlide.focusX - uniforms.uFocus.value.x) * damp;
      uniforms.uFocus.value.y += (desiredSlide.focusY - uniforms.uFocus.value.y) * damp;
      uniforms.uSteamOrigin.value.x += (desiredSlide.steamOriginX - uniforms.uSteamOrigin.value.x) * damp;
      uniforms.uSteamOrigin.value.y += (desiredSlide.steamOriginY - uniforms.uSteamOrigin.value.y) * damp;
      uniforms.uSteamIntensity.value += (desiredSlide.steamIntensity - uniforms.uSteamIntensity.value) * damp;

      // Smooth lighting mood interpolation
      const targetMood = MOOD_PARAMS[stateRef.current.lightingMood];
      const mDamp = 1 - Math.exp(-3.2 * dt);
      uniforms.uKeyColor.value.x += (targetMood.keyColor[0] - uniforms.uKeyColor.value.x) * mDamp;
      uniforms.uKeyColor.value.y += (targetMood.keyColor[1] - uniforms.uKeyColor.value.y) * mDamp;
      uniforms.uKeyColor.value.z += (targetMood.keyColor[2] - uniforms.uKeyColor.value.z) * mDamp;
      uniforms.uFillColor.value.x += (targetMood.fillColor[0] - uniforms.uFillColor.value.x) * mDamp;
      uniforms.uFillColor.value.y += (targetMood.fillColor[1] - uniforms.uFillColor.value.y) * mDamp;
      uniforms.uFillColor.value.z += (targetMood.fillColor[2] - uniforms.uFillColor.value.z) * mDamp;
      uniforms.uRimColor.value.x += (targetMood.rimColor[0] - uniforms.uRimColor.value.x) * mDamp;
      uniforms.uRimColor.value.y += (targetMood.rimColor[1] - uniforms.uRimColor.value.y) * mDamp;
      uniforms.uRimColor.value.z += (targetMood.rimColor[2] - uniforms.uRimColor.value.z) * mDamp;
      uniforms.uShadowTint.value.x += (targetMood.shadowTint[0] - uniforms.uShadowTint.value.x) * mDamp;
      uniforms.uShadowTint.value.y += (targetMood.shadowTint[1] - uniforms.uShadowTint.value.y) * mDamp;
      uniforms.uShadowTint.value.z += (targetMood.shadowTint[2] - uniforms.uShadowTint.value.z) * mDamp;
      uniforms.uSteamColor.value.x += (targetMood.steamColor[0] - uniforms.uSteamColor.value.x) * mDamp;
      uniforms.uSteamColor.value.y += (targetMood.steamColor[1] - uniforms.uSteamColor.value.y) * mDamp;
      uniforms.uSteamColor.value.z += (targetMood.steamColor[2] - uniforms.uSteamColor.value.z) * mDamp;
      uniforms.uExposure.value += (targetMood.exposure - uniforms.uExposure.value) * mDamp;

      particleUniforms.uColor.value.setRGB(
        uniforms.uKeyColor.value.x,
        uniforms.uKeyColor.value.y * 0.96,
        uniforms.uKeyColor.value.z * 0.88,
      );

      // Exponential mouse damping
      const pDamp = 1 - Math.exp(-4.5 * dt);
      uniforms.uMouse.value.x += (targetMouseX - uniforms.uMouse.value.x) * pDamp;
      uniforms.uMouse.value.y += (targetMouseY - uniforms.uMouse.value.y) * pDamp;

      // Update floating saffron & ember spice particles
      if (!prefersReducedMotion) {
        const posAttr = particleGeo.getAttribute('position') as THREE.BufferAttribute;
        const arr = posAttr.array as Float32Array;
        for (let i = 0; i < particleCount; i++) {
          arr[i * 3 + 1] += pSpeeds[i] * dt;
          arr[i * 3] += Math.sin(elapsed * 0.65 + pPhases[i]) * 0.025 * dt;
          if (arr[i * 3 + 1] > 1.05) {
            arr[i * 3 + 1] = -0.85 - Math.random() * 0.25;
            arr[i * 3] = Math.random() * 1.9 - 0.75;
          }
        }
        posAttr.needsUpdate = true;
      }

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(stepFrame);
      } else {
        frameId = requestAnimationFrame(stepFrame);
      }
    }

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }
    stepFrame();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('pointermove', handlePointerMove);
      container.removeEventListener('pointerleave', handlePointerLeave);
      window.removeEventListener('resize', handleResize);
      quadGeo.dispose();
      quadMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      textures.forEach((t) => {
        if (t !== placeholderTex) t.dispose();
      });
      placeholderTex.dispose();
      renderer.dispose();
    };
  }, []);

  return <div ref={mountRef} className="absolute inset-0 w-full h-full" aria-hidden="true" />;
}
