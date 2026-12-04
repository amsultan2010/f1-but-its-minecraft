// "Shader pack" rendering: directional aerial fog, sky with clouds, 1/4-res Dual-Kawase bloom,
// CAS anti-aliased sharpening, sun shafts, ACES+sRGB grading, and cube-map reflection probe.
import * as THREE from 'three';

// ---------------------------------------------------------------- fog + RTX vibrant voxel lighting
export const fogU = {
  uFogSun: { value: new THREE.Vector3(0, 1, 0) },
  uFogSunCol: { value: new THREE.Color(0xffffff) },
  uFogBase: { value: 60 },
  uCaus: { value: 0 }, uCausT: { value: 0 }, uCausTop: { value: 0 },
  // RTX Vibrant Shaders atmosphere, lighting contrast, emissive glow & cave-pool caustics
  uFogHazeCol: { value: new THREE.Color(0xd8eaff) },
  uFogHazeAmt: { value: 0.36 },
  uCaveCaus: { value: 0 },
  uCaveWaterY: { value: 60 },
  uRtxTime: { value: 0 },
  uRtxActive: { value: 1 },
  uRtxSunWarm: { value: new THREE.Color(1.12, 1.03, 0.91) },
  uRtxSkyBounce: { value: new THREE.Color(0.76, 0.91, 1.18) },
  uRtxGroundBounce: { value: new THREE.Color(0.08, 0.07, 0.05) },
  uRtxEmissive: { value: 1.28 },
  uRtxSpecBoost: { value: 0.68 },
  uRtxRoadSheen: { value: 0.34 },
  // Seamless outer-frustum radial shadow fade + horizon-wide baked shadow contract
  uShadowCenter: { value: new THREE.Vector3(0, 0, 0) },
  uShadowRadius: { value: 168.0 },
  uShadowFarAmt: { value: 1.0 },
  // Dreamy low-altitude valley mist hugging mountain passes & river basins (0 in caves/underwater)
  uValleyMist: { value: 0.0 },
  uValleyMistCol: { value: new THREE.Color(0xcce4ff) },
};
const SC = THREE.ShaderChunk;
SC.fog_pars_vertex = '#ifdef USE_FOG\nvarying float vFogDepth;\nvarying vec3 vFogW;\n#endif';
SC.fog_vertex = '#ifdef USE_FOG\nvFogDepth = - mvPosition.z;\nvFogW = (modelMatrix * vec4(transformed, 1.0)).xyz;\n#endif';
SC.fog_pars_fragment = `#ifdef USE_FOG
  uniform vec3 fogColor; varying float vFogDepth; varying vec3 vFogW;
  #ifdef FOG_EXP2
    uniform float fogDensity;
  #else
    uniform float fogNear; uniform float fogFar;
  #endif
  uniform vec3 uFogSun; uniform vec3 uFogSunCol; uniform float uFogBase;
  uniform vec3 uFogHazeCol; uniform float uFogHazeAmt;
  uniform float uValleyMist; uniform vec3 uValleyMistCol;
  uniform float uCaus, uCausT, uCausTop;
  uniform float uCaveCaus, uCaveWaterY;
  // Fast shimmering dual-wave underwater caustics net (zero pow / nested trig)
  float causNet(vec2 p) {
    float t = uCausT * 0.90;
    float s1 = sin(p.x * 1.18 + p.y * 0.42 + t);
    float s2 = cos(p.y * 1.14 - p.x * 0.48 - t * 0.85);
    float s3 = sin((p.x - p.y) * 0.92 + t * 0.65);
    float c = clamp(1.0 - (abs(s1 * s2) * 0.68 + abs(s3) * 0.32), 0.0, 1.0);
    float c2 = c * c;
    return c2 * c2;
  }
#endif`;
SC.fog_fragment = `#ifdef USE_FOG
  vec3 fv = vFogW - cameraPosition; float fd = length(fv); vec3 fdir = fv / max(fd, 1e-3);
  if (uCaus > 0.001) {
    // Vivid sunlit underwater caustic ribbons dancing across sandy seabed, coral reefs & ruins
    float cd = clamp((uCausTop - vFogW.y) / 68.0, 0.0, 1.0);
    float cDist = 1.0 - smoothstep(85.0, 195.0, fd);
    float cNet = causNet(vFogW.xz * 0.22 + vec2(uCausT * 0.04, -uCausT * 0.03)) * 2.25
               + causNet(vFogW.xz * 0.46 + vec2(3.1 - uCausT * 0.05, 1.7)) * 0.92;
    vec3 cTint = mix(vec3(0.46, 0.96, 1.08), vec3(0.96, 1.00, 0.90), clamp(cNet * 0.42, 0.0, 1.0));
    gl_FragColor.rgb *= 1.0 + uCaus * (1.0 - cd * 0.52) * cDist * cNet * cTint * 0.88;
  }
  if (uCaveCaus > 0.001) {
    float relY = vFogW.y - uCaveWaterY;
    if (relY > -9.0 && relY < 4.5) {
      float band = relY <= 0.0
        ? (1.0 - smoothstep(0.0, 9.0, -relY))
        : (1.0 - smoothstep(0.0, 4.5, relY)) * 0.55;
      float cn = causNet(vFogW.xz * 0.36 + vec2(0.0, uCausT * 0.12));
      gl_FragColor.rgb += vec3(0.10, 0.58, 0.52) * cn * band * uCaveCaus * 0.34;
    }
  }
  #ifdef FOG_EXP2
    float df = max(fd * fogDensity, 0.0);
    float fogF = 1.0 - exp(-df * sqrt(df));
  #else
    float fogF = smoothstep(fogNear, fogFar, fd);
  #endif
  // Preserve distant mountain & ridge silhouettes while smoothly blending warm lower horizon haze
  float hgt = clamp((vFogW.y - uFogBase) / 115.0, 0.0, 1.0);
  fogF *= mix(1.0, 0.40, hgt);
  float sunDot = max(dot(fdir, uFogSun), 0.0);
  float s2 = sunDot * sunDot;
  float s4 = s2 * s2;
  float s16 = s4 * s4;
  float mie = s4 * sunDot * 0.52 + s16 * s4 * 0.28;
  float horBand = exp(-max(fdir.y, 0.0) * 6.2);
  vec3 baseFog = mix(fogColor, uFogHazeCol, clamp(horBand * uFogHazeAmt, 0.0, 0.74));
  if (uCaus > 0.001) {
    // Bright sunlit tropical underwater vertical column gradient (radiant sky-aqua above -> rich sapphire below)
    float upGrad = smoothstep(-0.22, 0.52, fdir.y);
    vec3 deepOceanFog = mix(fogColor * vec3(0.76, 0.90, 1.12), uFogHazeCol * 0.72, 0.35);
    vec3 brightOceanFog = mix(uFogHazeCol, vec3(0.28, 0.80, 1.02), 0.32);
    baseFog = mix(deepOceanFog, brightOceanFog, upGrad);
    mie *= 0.85;
  }
  vec3 fc = baseFog + uFogSunCol * mie;
  // Subtle sunlit valley mist cradling low river basins & alpine passes while peaks stay crystal clear
  if (uValleyMist > 0.001 && uCaus < 0.001) {
    float vLow = exp(-max(vFogW.y - (uFogBase - 4.0), 0.0) * 0.048);
    float vDist = smoothstep(52.0, 265.0, fd);
    float vAmt = clamp(vLow * vDist * uValleyMist, 0.0, 0.56);
    vec3 vCol = uValleyMistCol + uFogSunCol * (s4 * 0.24 + 0.04);
    gl_FragColor.rgb = mix(gl_FragColor.rgb, vCol, vAmt);
  }
  gl_FragColor.rgb = mix(gl_FragColor.rgb, fc, clamp(fogF, 0.0, 0.96));
#endif`;

// Patch directional shadow lookup once globally (strictly guarded by #ifdef RTX_FAR_SHADOW)
// so fogPatch materials get a smooth outer-22% radial frustum fade into permanent horizon-wide
// baked sun-slope + cavity/height AO shadows with ZERO shadow pop-in boundary.
const _DIR_SHADOW_ORIG = `		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif`;
if (SC.lights_fragment_begin && SC.lights_fragment_begin.includes(_DIR_SHADOW_ORIG)) {
  SC.lights_fragment_begin = SC.lights_fragment_begin.replace(_DIR_SHADOW_ORIG, `		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		{
			float rtxSh = ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
			#if defined( RTX_FAR_SHADOW ) && defined( USE_FOG )
			if ( directLight.visible && receiveShadow && uShadowFarAmt > 0.001 ) {
				vec3 scProj = vDirectionalShadowCoord[ i ].xyz / max( vDirectionalShadowCoord[ i ].w, 1e-5 );
				vec2 scD = abs( scProj.xy - 0.5 ) * 2.0;
				float scEdge = max( max( scD.x, scD.y ), length( scD ) * 0.94 );
				float zEdge = max( smoothstep( 0.94, 1.0, scProj.z ), 1.0 - smoothstep( 0.0, 0.04, scProj.z ) );
				float shFade = max( smoothstep( 0.76, 0.98, scEdge ), zEdge );
				if ( shFade > 0.001 ) {
					float rtxNdl = max( dot( geometryNormal, directLight.direction ), 0.0 );
					float slopeSh = smoothstep( 0.03, 0.36, rtxNdl );
					float cavAo = 1.0;
					#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
						float vLum = dot( vColor.rgb, vec3( 0.30, 0.59, 0.11 ) );
						cavAo = smoothstep( 0.24, 0.80, vLum );
					#endif
					float relH = vFogW.y - uFogBase;
					float valleySh = mix( 0.74, 1.0, smoothstep( -20.0, -1.5, relH ) );
					float ridgeMod = 0.92 + 0.08 * sin( vFogW.x * 0.016 + vFogW.z * 0.012 ) * cos( vFogW.x * 0.011 - vFogW.z * 0.018 );
					float farSh = mix( 1.0, clamp( slopeSh * mix( 0.38, 1.0, cavAo ) * valleySh * ridgeMod, 0.24, 1.0 ), uShadowFarAmt );
					rtxSh = mix( rtxSh, farSh, shFade );
				}
			}
			#endif
			directLight.color *= rtxSh;
		}
		#else
		#if defined( RTX_FAR_SHADOW ) && defined( USE_FOG )
		if ( directLight.visible && uShadowFarAmt > 0.001 ) {
			float rtxNdl = max( dot( geometryNormal, directLight.direction ), 0.0 );
			float slopeSh = smoothstep( 0.03, 0.36, rtxNdl );
			float cavAo = 1.0;
			#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
				float vLum = dot( vColor.rgb, vec3( 0.30, 0.59, 0.11 ) );
				cavAo = smoothstep( 0.24, 0.80, vLum );
			#endif
			float relH = vFogW.y - uFogBase;
			float valleySh = mix( 0.74, 1.0, smoothstep( -20.0, -1.5, relH ) );
			float farSh = mix( 1.0, clamp( slopeSh * mix( 0.42, 1.0, cavAo ) * valleySh, 0.28, 1.0 ), uShadowFarAmt );
			directLight.color *= farSh;
		}
		#endif
		#endif`);
}

function bindFogUniforms(sh) {
  sh.uniforms.uFogSun = fogU.uFogSun;
  sh.uniforms.uFogSunCol = fogU.uFogSunCol;
  sh.uniforms.uFogBase = fogU.uFogBase;
  sh.uniforms.uFogHazeCol = fogU.uFogHazeCol;
  sh.uniforms.uFogHazeAmt = fogU.uFogHazeAmt;
  sh.uniforms.uCaus = fogU.uCaus;
  sh.uniforms.uCausT = fogU.uCausT;
  sh.uniforms.uCausTop = fogU.uCausTop;
  sh.uniforms.uCaveCaus = fogU.uCaveCaus;
  sh.uniforms.uCaveWaterY = fogU.uCaveWaterY;
  sh.uniforms.uRtxTime = fogU.uRtxTime;
  sh.uniforms.uRtxActive = fogU.uRtxActive;
  sh.uniforms.uRtxSunWarm = fogU.uRtxSunWarm;
  sh.uniforms.uRtxSkyBounce = fogU.uRtxSkyBounce;
  sh.uniforms.uRtxGroundBounce = fogU.uRtxGroundBounce;
  sh.uniforms.uRtxEmissive = fogU.uRtxEmissive;
  sh.uniforms.uRtxSpecBoost = fogU.uRtxSpecBoost;
  sh.uniforms.uRtxRoadSheen = fogU.uRtxRoadSheen;
  sh.uniforms.uShadowCenter = fogU.uShadowCenter;
  sh.uniforms.uShadowRadius = fogU.uShadowRadius;
  sh.uniforms.uShadowFarAmt = fogU.uShadowFarAmt;
  sh.uniforms.uValleyMist = fogU.uValleyMist;
  sh.uniforms.uValleyMistCol = fogU.uValleyMistCol;
}

export function fogPatch(mat, extra) {
  const prev = mat.onBeforeCompile;
  const isPbr = !!(mat.isMeshStandardMaterial || mat.isMeshPhysicalMaterial);
  const isLit = isPbr || !!mat.isMeshLambertMaterial;
  const isRoadMat = isPbr && !!mat.map;
  mat.onBeforeCompile = (sh, r) => {
    if (extra) extra(sh, r);
    else if (prev) prev.call(mat, sh, r);
    bindFogUniforms(sh);
    if (isLit && sh.fragmentShader.includes('#include <aomap_fragment>')) {
      const hasWN = sh.fragmentShader.includes('vWN');
      const isRoad = isRoadMat && !hasWN;
      sh.fragmentShader = sh.fragmentShader.replace(
        '#include <common>',
        `#include <common>
        #define RTX_FAR_SHADOW 1
        uniform float uRtxTime, uRtxActive, uRtxEmissive, uRtxSpecBoost, uRtxRoadSheen;
        uniform vec3 uRtxSunWarm, uRtxSkyBounce, uRtxGroundBounce;
        uniform vec3 uShadowCenter;
        uniform float uShadowRadius, uShadowFarAmt;`
      );
      const roadSheenChunk = isRoad ? `
          // Subtle motorsport wet-asphalt Fresnel sheen gated by direct sunlight so car shadows stay deep & grounded
          #ifdef USE_FOG
            float roadLit = clamp(dot(reflectedLight.directDiffuse, vec3(0.45, 0.45, 0.45)), 0.0, 1.0);
            float tarmacVar = 0.80 + 0.20 * sin(vFogW.x * 0.19 + vFogW.z * 0.13) * cos(vFogW.x * 0.11 - vFogW.z * 0.21);
            vec3 rViewW = normalize(cameraPosition - vFogW);
            vec3 rReflW = reflect(-rViewW, vec3(0.0, 1.0, 0.0));
            float rSun = max(dot(rReflW, uFogSun), 0.0);
            float rs2 = rSun * rSun;
            float rs4 = rs2 * rs2;
            float rs16 = rs4 * rs4;
            float roadGlint = (rs16 * rs4 * 0.52 + rs4 * 0.07) * tarmacVar * uRtxRoadSheen * roadLit;
            reflectedLight.directSpecular += uRtxSunWarm * roadGlint * (0.28 + 0.72 * fres);
            reflectedLight.indirectSpecular += uRtxSkyBounce * (0.072 * fres * tarmacVar * uRtxRoadSheen * (0.30 + 0.70 * roadLit));
          #endif` : '';
      const faceShadeChunk = hasWN ? `
          // Crisp BSL/Complementary Minecraft directional face shading: warm sunlit top vs sapphire-cool vertical sides
          float topFace = clamp(vWN.y, 0.0, 1.0);
          float sideFace = clamp(1.0 - abs(vWN.y), 0.0, 1.0);
          float gndMask = clamp(-vWN.y * 0.5 + 0.5, 0.0, 1.0);
          float skyMask = clamp(vWN.y * 0.5 + 0.5, 0.0, 1.0);
          reflectedLight.directDiffuse *= uRtxSunWarm * (1.0 + 0.05 * topFace);
          reflectedLight.indirectDiffuse *= mix(vec3(1.0), uRtxSkyBounce, 0.40 + 0.48 * skyMask)
                                          * mix(vec3(1.0), vec3(0.90, 0.96, 1.08), sideFace * 0.44);
          reflectedLight.indirectDiffuse += diffuseColor.rgb * uRtxGroundBounce * (0.36 + 0.64 * gndMask);` : `
          reflectedLight.directDiffuse *= uRtxSunWarm;
          reflectedLight.indirectDiffuse *= mix(vec3(1.0), uRtxSkyBounce, 0.62);
          reflectedLight.indirectDiffuse += diffuseColor.rgb * uRtxGroundBounce * 0.48;`;
      const rtxChunk = isPbr ? `#include <aomap_fragment>
        if (uRtxActive > 0.5) {${faceShadeChunk}
          // Fast squaring-chain Fresnel + crisp micro-bump specular glints on ice/crystal/wet/polished blocks
          float gloss = clamp(1.0 - roughnessFactor, 0.0, 1.0);
          float gloss2 = gloss * gloss;
          vec3 Vdir = normalize(vViewPosition);
          float f1 = 1.0 - max(dot(normal, Vdir), 0.0);
          float f2 = f1 * f1;
          float fres = f2 * f2;
          reflectedLight.directSpecular *= (1.0 + uRtxSpecBoost * (0.48 + 1.02 * gloss2));
          reflectedLight.indirectSpecular += uRtxSkyBounce * (0.052 * fres * gloss2 * uRtxSpecBoost);${roadSheenChunk}
          // Vivid breathing glow on sculk, glow berries, amethyst, lava, sea/soul lanterns
          float emLum = dot(totalEmissiveRadiance, vec3(0.3, 0.6, 0.1));
          if (emLum > 0.005) {
            #ifdef USE_FOG
              float ep = 0.93 + 0.07 * sin(uRtxTime * 2.1 + vFogW.x * 0.14 + vFogW.z * 0.14);
            #else
              float ep = 0.95 + 0.05 * sin(uRtxTime * 2.1);
            #endif
            totalEmissiveRadiance *= uRtxEmissive * ep;
          }
        }` : `#include <aomap_fragment>
        if (uRtxActive > 0.5) {
          reflectedLight.directDiffuse *= mix(vec3(1.0), uRtxSunWarm, 0.68);
          reflectedLight.indirectDiffuse *= mix(vec3(1.0), uRtxSkyBounce, 0.40);
          float emLum = dot(totalEmissiveRadiance, vec3(0.3, 0.6, 0.1));
          if (emLum > 0.005) totalEmissiveRadiance *= uRtxEmissive;
        }`;
      sh.fragmentShader = sh.fragmentShader.replace('#include <aomap_fragment>', rtxChunk);
    }
  };
  const prevKey = mat.customProgramCacheKey;
  mat.customProgramCacheKey = () => (prevKey ? prevKey.call(mat) : '') + (isRoadMat ? '|rtxfog4r' : '|rtxfog4');
  return mat;
}

// ---------------------------------------------------------------- animated BSL/Complementary RTX water
const RTX_WATER_VERT = `varying vec3 vW;
varying vec2 vDepthUv;
${THREE.ShaderChunk.fog_pars_vertex}
void main() {
  vec3 transformed = position;
  vDepthUv = uv;
  vec4 w = modelMatrix * vec4(position, 1.0);
  vW = w.xyz;
  vec4 mvPosition = viewMatrix * w;
  gl_Position = projectionMatrix * mvPosition;
${THREE.ShaderChunk.fog_vertex}
}`;

const RTX_WATER_FRAG = `uniform float uTime, cover, uWaterCave, uWaterGlow, uWaterClarity, uWaterFoam, uWaterAurora, uWaterSunset;
uniform vec3 zen, hor, sunDir, sunCol, deep, uWaterMid, uWaterShallow;
varying vec3 vW;
varying vec2 vDepthUv;
${THREE.ShaderChunk.common}
${THREE.ShaderChunk.fog_pars_fragment}

float wHash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

float wNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(wHash(i), wHash(i + vec2(1.0, 0.0)), f.x),
    mix(wHash(i + vec2(0.0, 1.0)), wHash(i + vec2(1.0, 1.0)), f.x),
    f.y
  );
}

// 5-octave non-collinear analytical Gerstner-like swell + wind chop + capillary ripples
// with Nyquist distance anti-aliasing so far water stays silky smooth (zero sparkle noise/grid!)
void waterWave(vec2 p, float t, float dist, float calm, out float h, out vec2 grad) {
  float swellFade = 1.0 / (1.0 + dist * 0.0022);
  float midFade = 1.0 / (1.0 + dist * 0.0115);
  float fineFade = 1.0 / (1.0 + dist * 0.038);

  // Broad Mediterranean swells (non-axis-aligned irrational directions -> zero checkerboard)
  float a1 = p.x * 0.29 + p.y * 0.21 + t * 0.92;
  float a2 = p.x * -0.23 + p.y * 0.37 - t * 0.78;
  // Medium cross-chop wind waves
  float a3 = p.x * 0.64 + p.y * -0.49 + t * 1.48;
  float a4 = p.x * -0.82 + p.y * -0.61 - t * 1.26;
  // Fine capillary surface detail (attenuates cleanly before sub-pixel aliasing; 6th harmonic only close-up)
  float a5 = p.x * 1.52 + p.y * 1.14 + t * 2.15;

  float w1 = 0.088 * swellFade * calm;
  float w2 = 0.068 * swellFade * calm;
  float w3 = 0.046 * midFade * calm;
  float w4 = 0.034 * midFade * calm;
  float w5 = 0.022 * fineFade * calm;

  float s1 = sin(a1), s2 = sin(a2), s3 = sin(a3), s4 = sin(a4), s5 = sin(a5);
  float c1 = cos(a1) * (1.0 + 0.24 * s1);
  float c2 = cos(a2) * (1.0 + 0.20 * s2);
  float c3 = cos(a3);
  float c4 = cos(a4);
  float c5 = cos(a5);

  h = (s1 + 0.12 * s1 * s1) * w1
    + (s2 + 0.10 * s2 * s2) * w2
    + s3 * w3 + s4 * w4 + s5 * w5;

  grad = vec2(
    c1 * 0.29 * w1 + c2 * -0.23 * w2 + c3 * 0.64 * w3 + c4 * -0.82 * w4 + c5 * 1.52 * w5,
    c1 * 0.21 * w1 + c2 *  0.37 * w2 + c3 * -0.49 * w3 + c4 * -0.61 * w4 + c5 * 1.14 * w5
  );
  if (dist < 65.0) {
    float a6 = p.x * -1.34 + p.y * 1.76 - t * 1.92;
    float w6 = 0.015 * fineFade * calm;
    float c6 = cos(a6);
    h += sin(a6) * w6;
    grad += vec2(c6 * -1.34 * w6, c6 * 1.76 * w6);
  }
}

vec3 skyReflect(vec3 R, vec3 sd) {
  float y = max(R.y, 0.0);
  vec3 c = mix(hor, zen, sqrt(clamp(y, 0.0, 1.0)));
  float horGlow = exp(-y * 7.5);
  float mu = max(dot(R, sd), 0.0);
  float m2 = mu * mu;
  float m4 = m2 * m2;
  c = mix(c, hor * 1.14 + sunCol * 0.16 * (1.0 - uWaterCave), horGlow * 0.62);
  c += sunCol * (m4 * mu * 0.28 + m4 * m4 * 0.36) * (1.0 - uWaterCave);
  if (cover > 0.01 && uWaterCave < 0.5 && y > 0.015) {
    vec2 cp = R.xz / (y + 0.12) * 0.78 + cameraPosition.xz * 0.00034 + vec2(uTime * 0.0052, uTime * 0.0018);
    float cl = wNoise(cp * 1.45) * 0.64 + wNoise(cp * 3.1 + vec2(5.7, 2.3)) * 0.36;
    float dens = smoothstep(0.90 - cover * 0.58, 1.12 - cover * 0.46, cl) * smoothstep(0.015, 0.20, y);
    if (dens > 0.005) {
      float clSun = wNoise((cp + sd.xz * 0.08) * 1.45);
      float clLit = clamp(0.56 + (cl - clSun) * 2.8, 0.0, 1.0);
      vec3 cShade = mix(zen * 0.65 + hor * 0.35, vec3(0.76, 0.84, 0.96), 0.45);
      vec3 cBright = mix(vec3(0.98, 0.99, 1.02), vec3(1.10, 1.02, 0.94) + sunCol * 0.18, m2);
      c = mix(c, mix(cShade, cBright, clLit) * 1.06, dens * 0.84);
    }
  }
  if (uWaterCave > 0.5) {
    // Warm dripstone/lava & cool amethyst/sculk reflections dancing on cave pools
    float glowWave = 0.5 + 0.5 * sin(R.x * 5.8 + uTime * 0.4) * cos(R.z * 5.8 - uTime * 0.3);
    c += mix(vec3(0.06, 0.40, 0.46), vec3(0.50, 0.26, 0.08), glowWave) * uWaterGlow * 0.54;
  } else if (uWaterAurora > 0.01 && y > 0.04) {
    // Shimmering 360-degree emerald-cyan-violet Northern Lights reflections across arctic waterways
    float az = atan(R.z, R.x + 1e-5);
    float y1 = 0.16 + 0.075 * sin(az * 2.0 + uTime * 0.18) + 0.042 * sin(az * 5.0 - uTime * 0.13 + 1.1);
    float dy1 = y - y1;
    float env1 = smoothstep(-0.035, 0.015, dy1) * exp(-max(dy1, 0.0) * 7.5);
    float fold1 = 0.45 + 0.55 * sin(az * 18.0 + uTime * 0.85);
    vec3 aCol = mix(vec3(0.04, 1.02, 0.50), vec3(0.58, 0.18, 1.02), clamp(dy1 * 5.0, 0.0, 1.0));
    c *= mix(1.0, 0.55, smoothstep(0.06, 0.30, y) * uWaterAurora);
    c += aCol * env1 * (0.45 + 0.55 * fold1) * uWaterAurora * 0.85;
  } else if (uWaterSunset > 0.01) {
    // Dreamy sakura pastel peach-gold-rose sunset reflection across Suzuka waterways
    float sBand = exp(-max(y, 0.0) * 7.2);
    vec3 sunsetTint = mix(vec3(1.02, 0.68, 0.72), vec3(1.12, 0.76, 0.44), clamp(m2 * 0.85 + 0.15, 0.0, 1.0));
    c = mix(c, sunsetTint, sBand * 0.48 * uWaterSunset);
    c += vec3(1.06, 0.74, 0.48) * m4 * 0.30 * uWaterSunset;
  }
  return c;
}

void main() {
  vec3 Vvec = cameraPosition - vW;
  float dist = length(Vvec);
  vec3 V = Vvec / max(dist, 1e-3);
  vec3 sd = normalize(sunDir);

  // Underwater underside view (Miami sunlit ocean ceiling + Snell's Window!)
  if (cameraPosition.y < vW.y - 0.12) {
    float hU; vec2 gU;
    waterWave(vW.xz, uTime, dist, 1.0, hU, gU);
    vec3 un = normalize(vec3(gU.x * 1.55, -1.0, gU.y * 1.55));
    float cosV = max(dot(un, V), 0.0);
    // Snell's critical angle portal: bright shimmering sunlit sky overhead, total internal reflection outside
    float snellWin = smoothstep(0.38, 0.72, cosV);
    float sunLook = max(dot(-V, sd), 0.0);
    float sl2 = sunLook * sunLook;
    float sl8 = (sl2 * sl2) * (sl2 * sl2);
    float sunRipple = clamp(sl8 * 1.65 + smoothstep(0.72, 0.96, sunLook + hU * 0.55) * 0.85, 0.0, 2.2);
    float skyShimmer = causNet(vW.xz * 0.26 + un.xz * 1.1 + vec2(uTime * 0.07, -uTime * 0.05));
    vec3 tirCol = mix(deep * 1.38, uWaterMid * 1.16, smoothstep(0.02, 0.44, cosV))
                + uWaterShallow * skyShimmer * 0.22;
    vec3 portalCol = mix(vec3(0.16, 0.80, 1.02), vec3(0.76, 0.97, 1.05), snellWin * 0.78)
                   + sunCol * sunRipple * 0.92 + vec3(0.55, 0.96, 1.0) * skyShimmer * 0.24;
    vec3 underCol = mix(tirCol, portalCol, snellWin);
    float underAlpha = mix(0.90, 0.62, snellWin);
    gl_FragColor = vec4(underCol, underAlpha);
${THREE.ShaderChunk.fog_fragment}
    return;
  }

  // Detect per-vertex depth & shoreline foam encoding from world.js (auto-falls back if unencoded)
  float hasDepth = step(0.001, vDepthUv.x + vDepthUv.y);
  float depth01;
  float shoreEdge;
  if (hasDepth > 0.5) {
    depth01 = clamp(vDepthUv.x, 0.0, 1.0);
    shoreEdge = clamp(vDepthUv.y, 0.0, 1.0);
  } else {
    float coastVar = wNoise(vW.xz * 0.028);
    depth01 = clamp(0.24 + 0.56 * coastVar, 0.0, 1.0);
    shoreEdge = 0.0;
  }

  float calm = mix(1.0, 0.48, shoreEdge);
  float h; vec2 grad;
  waterWave(vW.xz, uTime, dist, calm, h, grad);
  // Smoothly reduce wave slope intensity with distance so distant ocean reflections stay glassy & clean
  float normalScale = mix(1.95, 0.82, smoothstep(45.0, 320.0, dist));
  vec3 n = normalize(vec3(-grad.x * normalScale, 1.0, -grad.y * normalScale));

  float ndv = max(dot(n, V), 0.0);
  float f1 = 1.0 - ndv;
  float f2 = f1 * f1;
  // Physical water Schlick Fresnel (F0 = 0.024): crystal clear when looking down, mirror-like at grazing angles
  float fres = 0.024 + 0.976 * (f2 * f2 * f1);
  vec3 R = reflect(-V, n);
  vec3 skyc = skyReflect(R, sd);

  // 3-stop Beer-Lambert optical absorption: luminous turquoise shallows -> vibrant azure mid -> rich cobalt deep
  vec3 shallowToMid = mix(uWaterShallow, uWaterMid, smoothstep(0.0, 0.44, depth01));
  vec3 waterBody = mix(shallowToMid, deep, smoothstep(0.30, 0.96, depth01));

  // Subsurface sun scattering through sunlit wave crests (emerald-turquoise glow toward sun)
  float sssView = max(dot(-V, sd), 0.0);
  float sssCrest = clamp(h * 3.8 + 0.35, 0.0, 1.0);
  float sss = (sssView * sssView * sssView * 0.55 + 0.14) * sssCrest * (1.0 - uWaterCave) * (0.45 + 0.55 * (1.0 - depth01));
  waterBody += uWaterShallow * sunCol * sss * 0.36;

  // Refracted dancing caustics visible in clear shallow & mid water (boosted near riverbanks & shallows)
  if (dist < 185.0) {
    float shoreBoost = 1.0 + shoreEdge * 0.65;
    float cFade = (1.0 - smoothstep(110.0, 185.0, dist)) * (1.0 - depth01 * 0.70) * (1.0 - fres * 0.62);
    if (cFade > 0.005) {
      float caust = causNet(vW.xz * 0.34 + n.xz * 1.05 + vec2(uTime * 0.075, -uTime * 0.055));
      waterBody += mix(uWaterShallow, vec3(0.76, 1.0, 1.0), 0.48) * caust * cFade * shoreBoost * (0.32 + 0.38 * uWaterClarity);
    }
  }

  // Distance-stabilized dual-lobe warm solar glint + subtle sunlit crest diamond sparkle
  float rds = max(dot(R, sd), 0.0);
  float r2 = rds * rds;
  float r4 = r2 * r2;
  float r16 = r4 * r4;
  float r32 = r16 * r16;
  float r128 = r32 * r32 * r32 * r32;
  float glintFade = 1.0 / (1.0 + dist * 0.0072);
  float tightGlint = r128 * r128 * (10.5 * glintFade + 2.0);
  float broadGlint = r32 * (0.46 + 0.24 * (1.0 - glintFade)) + r16 * 0.12;
  float diamondSpark = 0.0;
  if (r32 > 0.002 && dist < 180.0) {
    float sparkWave = smoothstep(0.74, 0.98, sin(vW.x * 2.1 + uTime * 2.4) * cos(vW.z * 2.3 - uTime * 1.9));
    diamondSpark = r32 * sparkWave * (1.0 / (1.0 + dist * 0.018)) * 1.35;
  }
  vec3 specCol = sunCol * (tightGlint + broadGlint + diamondSpark) * (1.0 - uWaterCave * 0.74);

  // Subtle organic shoreline foam lapping against cliffs, beaches, piers & rocks
  float foam = 0.0;
  if (shoreEdge > 0.015 && uWaterFoam > 0.01 && dist < 240.0) {
    float fDistFade = 1.0 - smoothstep(160.0, 240.0, dist);
    float fNoise = wNoise(vW.xz * 0.62 + vec2(uTime * 0.22, -uTime * 0.16)) * 0.62
                 + wNoise(vW.xz * 1.48 - vec2(uTime * 0.30, uTime * 0.24)) * 0.38;
    float lap = 0.5 + 0.5 * sin(shoreEdge * 12.0 - uTime * 2.1 + fNoise * 4.2);
    float innerLip = smoothstep(0.58, 0.92, shoreEdge + (fNoise - 0.45) * 0.35);
    float laceBand = smoothstep(0.18, 0.78, shoreEdge) * smoothstep(0.46, 0.76, fNoise * 0.75 + lap * 0.35) * 0.55;
    foam = clamp((innerLip * 0.82 + laceBand) * fDistFade * uWaterFoam, 0.0, 0.86);
  }
  // Faint sunlit whitecap whisper on peak open-water wave crests
  float crest = smoothstep(0.115, 0.19, h) * (1.0 / (1.0 + dist * 0.025)) * 0.12 * (1.0 - shoreEdge);

  // Compose crystal water body + Fresnel sky reflection + warm sun path + organic foam
  float reflMix = clamp(fres * mix(0.86, 1.0, depth01), 0.0, 0.95);
  vec3 col = mix(waterBody, skyc, reflMix) + specCol;
  vec3 foamCol = mix(vec3(0.84, 0.97, 1.0), vec3(0.98, 0.99, 1.0), 0.65) * (0.76 + 0.24 * (1.0 - uWaterCave));
  col = mix(col, foamCol, clamp(foam + crest, 0.0, 0.90));

  // Beer-Lambert optical translucency: crystal-clear shallow seabed visibility -> deep cobalt opacity
  float opticalDepth = 0.26 + depth01 * (3.15 - 1.55 * uWaterClarity);
  float bodyAlpha = 1.0 - exp(-opticalDepth);
  float alpha = clamp(max(mix(bodyAlpha, 0.97, fres), foam * 0.88), 0.24, 0.98);
  gl_FragColor = vec4(col, alpha);

${THREE.ShaderChunk.fog_fragment}
}`;

export function upgradeWaterMaterial(wm) {
  if (!wm || !wm.isShaderMaterial || wm.userData?._rtxWater) return wm;
  const u = wm.uniforms || (wm.uniforms = {});
  if (!u.uTime) u.uTime = { value: 0 };
  if (!u.zen) u.zen = { value: new THREE.Color(0x246ad6) };
  if (!u.hor) u.hor = { value: new THREE.Color(0xd0e4f6) };
  if (!u.sunDir) u.sunDir = { value: new THREE.Vector3(0, 1, 0) };
  if (!u.sunCol) u.sunCol = { value: new THREE.Color(0xfff2dc) };
  if (!u.deep) u.deep = { value: new THREE.Color(0x052e5c) };
  if (!u.uWaterMid) u.uWaterMid = { value: new THREE.Color(0x0a8cc4) };
  if (!u.cover) u.cover = { value: 0.4 };
  if (!u.uWaterShallow) u.uWaterShallow = { value: new THREE.Color(0x28e4dc) };
  if (!u.uWaterCave) u.uWaterCave = { value: 0 };
  if (!u.uWaterGlow) u.uWaterGlow = { value: 0 };
  if (!u.uWaterClarity) u.uWaterClarity = { value: 0.86 };
  if (!u.uWaterFoam) u.uWaterFoam = { value: 0.85 };
  if (!u.uWaterAurora) u.uWaterAurora = { value: 0 };
  if (!u.uWaterSunset) u.uWaterSunset = { value: 0 };
  Object.assign(u, fogU);
  wm.vertexShader = RTX_WATER_VERT;
  wm.fragmentShader = RTX_WATER_FRAG;
  wm.transparent = true;
  wm.depthWrite = false;
  wm.side = THREE.DoubleSide;
  wm.fog = true;
  wm.userData = wm.userData || {};
  wm.userData._rtxWater = true;
  wm.needsUpdate = true;
  return wm;
}

export function makeRTXWaterMaterial() {
  const wm = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    fog: true,
    uniforms: THREE.UniformsUtils.merge([THREE.UniformsLib.fog, {
      uTime: { value: 0 },
      zen: { value: new THREE.Color(0x246ad6) },
      hor: { value: new THREE.Color(0xd0e4f6) },
      sunDir: { value: new THREE.Vector3(0, 1, 0) },
      sunCol: { value: new THREE.Color(0xfff2dc) },
      deep: { value: new THREE.Color(0x052e5c) },
      uWaterMid: { value: new THREE.Color(0x0a8cc4) },
      cover: { value: 0.4 },
      uWaterShallow: { value: new THREE.Color(0x28e4dc) },
      uWaterCave: { value: 0 },
      uWaterGlow: { value: 0 },
      uWaterClarity: { value: 0.86 },
      uWaterFoam: { value: 0.85 },
      uWaterAurora: { value: 0 },
      uWaterSunset: { value: 0 },
    }]),
    vertexShader: RTX_WATER_VERT,
    fragmentShader: RTX_WATER_FRAG,
  });
  Object.assign(wm.uniforms, fogU);
  wm.userData = { _rtxWater: true };
  return wm;
}

// ---------------------------------------------------------------- sky + signature biome atmospheric spectacles
export const skyU = {
  zen: { value: new THREE.Color() }, hor: { value: new THREE.Color() }, sunDir: { value: new THREE.Vector3(0, 1, 0) },
  sunCol: { value: new THREE.Color() }, cover: { value: 0.4 }, time: { value: 0 }, night: { value: 0 }, camPos: { value: new THREE.Vector3() },
  uAurora: { value: 0 }, uShaftBoost: { value: 1.0 },
  // Biome-signature volumetric sky phenomena & BSL/Complementary atmospheric scattering
  uSunset: { value: 0 },       // Suzuka pastel peach-pink-gold sunset halo & backlit twilight clouds
  uAtmoScatter: { value: 0 },  // Rayleigh/Mie horizon aerial perspective & alpine valley glow
  uAtmoTint: { value: new THREE.Color(0xcce2ff) },
  uCorona: { value: 0 },       // Radiant solar corona & sunlit haze halo
  uSkyWisps: { value: 0 },     // Volumetric-style multi-layered sunlit cumulus & cirrus cloudscapes
  uCloudTint: { value: new THREE.Color(0xfffaf2) },   // Sunlit silver/golden/peach cloud highlight tint
  uCloudShadow: { value: new THREE.Color(0x88a4cc) }, // Soft cool/lavender cloud underside shadow tint
  uLavaGlow: { value: 0 },     // Vegas volcanic crimson-ember lava-horizon shimmer
  uOceanSurface: { value: 0 }, // Miami underwater sunlit surface caustic shimmer
  uCaveGlow: { value: 0 },     // Jeddah pitch-dark subterranean void
};

// Lightweight value-noise helpers injected safely into upgraded sky shaders (unique names prevent collisions)
const SKY_NOISE_HELPERS_GLSL = `
      float _svN(vec2 p){
        vec2 i = floor(p), f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(h21(i), h21(i + vec2(1.0, 0.0)), f.x),
          mix(h21(i + vec2(0.0, 1.0)), h21(i + vec2(1.0, 1.0)), f.x),
          f.y
        );
      }
      float _svFbm(vec2 p){
        float s = 0.0;
        s += 0.54 * _svN(p); p = p * 2.04 + vec2(13.7, 7.9);
        s += 0.29 * _svN(p); p = p * 2.03 + vec2(5.3, 19.1);
        s += 0.17 * _svN(p);
        return s;
      }
      float _svFbm2(vec2 p){
        return 0.64 * _svN(p) + 0.36 * _svN(p * 2.05 + vec2(9.2, 14.3));
      }
`;

// Self-contained 360-degree BSL/Complementary Unbound sky phenomena:
// - Volumetric-style multi-layered sunlit cumulus banks + high-altitude cirrus veils with self-shadowing & silver-lining rims
// - Rayleigh/Mie atmospheric horizon scatter, anti-solar belt, radiant solar corona
// - Suzuka pastel peach-pink-gold sunset halo & backlit twilight clouds
// - Ethereal enhanced Montreal Aurora Borealis curtains & polar twilight stars
// - Vegas volcanic lava-horizon shimmer, Miami underwater surface caustics, Jeddah pitch-dark void
const SIGNATURE_SKY_GLSL = `
        // ---- Suzuka Sakura Pastel Peach-Pink-Gold Sunset Halo ----
        if (uSunset > 0.001) {
          float yPos = max(y, 0.0);
          float m2s = mu * mu;
          float m4s = m2s * m2s;
          float m8s = m4s * m4s;
          // 3-stop dreamy sunset dome: radiant peach-gold horizon -> soft blossom-rose mid -> pastel lavender zenith
          vec3 sHor = mix(vec3(1.02, 0.72, 0.64), vec3(1.18, 0.78, 0.44), clamp(m2s * 0.80 + 0.12, 0.0, 1.0));
          vec3 sMid = mix(vec3(0.96, 0.66, 0.82), vec3(1.08, 0.74, 0.64), m2s * 0.58);
          vec3 sZen = vec3(0.54, 0.44, 0.88);
          vec3 sunsetDome = mix(sHor, sMid, smoothstep(0.0, 0.24, yPos));
          sunsetDome = mix(sunsetDome, sZen, smoothstep(0.18, 0.78, yPos));
          if (y < 0.0) sunsetDome = mix(sHor * 0.92, vec3(0.52, 0.34, 0.42), clamp(-y * 3.2, 0.0, 1.0));
          c = mix(c, sunsetDome, 0.70 * uSunset);
          // Radiant low-horizon golden-peach sunset glow band wrapping softly around the sun
          float peachBand = exp(-abs(y - 0.025) * 9.0) * (0.48 + 0.52 * m2s);
          c += vec3(0.56, 0.30, 0.14) * peachBand * uSunset;
          // Luminous warm sunset sun halo
          c += vec3(1.12, 0.78, 0.46) * (m4s * 0.30 + m8s * 0.46) * uSunset;
        }
        // ---- Rayleigh/Mie Horizon Aerial Perspective & Solar Corona ----
        if (uAtmoScatter > 0.001 && night < 0.5 && uOceanSurface < 0.5) {
          float yA = max(y, 0.0);
          float mistBand = exp(-yA * 5.8) * (1.0 - smoothstep(0.18, 0.58, yA));
          float m2a = mu * mu;
          float antiSun = clamp(-dot(d, sd), 0.0, 1.0);
          vec3 scatterCol = mix(uAtmoTint, uAtmoTint * 1.12 + sunCol * 0.22, m2a * 0.65);
          // Subtle warm-rose Belt of Venus on the anti-solar horizon for photographic sky depth
          scatterCol += vec3(0.10, 0.04, 0.07) * antiSun * antiSun * exp(-yA * 10.0) * (1.0 - uSunset * 0.6);
          c = mix(c, scatterCol, clamp(mistBand * 0.58 * uAtmoScatter, 0.0, 0.72));
        }
        if (uCorona > 0.001 && night < 0.5 && uOceanSurface < 0.5) {
          float m2c = mu * mu;
          float m4c = m2c * m2c;
          float m8c = m4c * m4c;
          float m16c = m8c * m8c;
          float shimmer = 0.94 + 0.06 * sin(atan(d.z, d.x + 1e-5) * 14.0 + time * 0.55);
          c += sunCol * (m4c * 0.18 + m8c * 0.16 + m16c * 0.42 * shimmer) * uCorona;
        }
        // ---- Volumetric-Style Multi-Layered Sunlit Cumulus & High-Altitude Cirrus Cloudscapes (lean 3-octave FBM + early-out) ----
        if (uSkyWisps > 0.01 && night < 0.5 && uOceanSurface < 0.5 && uCaveGlow < 0.5 && uLavaGlow < 0.5 && y > 0.012) {
          float m2w = mu * mu;
          float m4w = m2w * m2w;
          float m8w = m4w * m4w;
          // Curved dome projection prevents horizon stretching and creates panoramic cloud perspective
          vec2 domeP = d.xz / (y + 0.155) + camPos.xz * 0.00014;
          vec2 cDrift = vec2(time * 0.0036, time * 0.0014);
          // Layer 1: High-altitude silky swept cirrus veil catching warm sunlight (only evaluated above y > 0.04)
          if (y > 0.04) {
            vec2 cirP = domeP * vec2(0.55, 0.95) + cDrift * 0.72 + vec2(4.2, -2.7);
            float cirN = _svFbm2(cirP * 1.65);
            float cirMask = smoothstep(0.56, 0.84, cirN) * smoothstep(0.04, 0.22, y) * (1.0 - smoothstep(0.76, 0.98, y));
            if (cirMask > 0.005) {
              vec3 cirCol = mix(uCloudTint, uCloudTint + sunCol * 0.35, m2w * 0.75);
              c = mix(c, cirCol, clamp(cirMask * 0.26 * (0.35 + 0.65 * uSkyWisps), 0.0, 0.38));
            }
          }
          // Layer 2: Volumetric-style puffy cumulus cloud banks with directional self-shadowing & silver-lining rim
          vec2 cumP = domeP * 0.74 + cDrift;
          float dn = _svFbm(cumP * 1.42);
          float covThresh = mix(0.64, 0.41, clamp(uSkyWisps, 0.0, 1.0));
          float cloudDens = smoothstep(covThresh, covThresh + 0.24, dn);
          if (cloudDens > 0.005) {
            // Fast 1-tap directional sunward optical depth estimate for sunlit cloud tops vs cool shadowed undersides
            float dnSun1 = _svN((cumP + sd.xz * 0.095) * 1.42) * 0.66 + _svN((cumP + sd.xz * 0.19) * 2.84 + vec2(13.7, 7.9)) * 0.34;
            float lightTrans = clamp(0.56 + (dn - dnSun1) * 3.4, 0.0, 1.0);
            float thickShadow = smoothstep(0.25, 0.88, cloudDens);
            float shadeMix = clamp(lightTrans * (1.0 - thickShadow * 0.34) + 0.14 * y, 0.0, 1.0);
            vec3 cUnder = mix(uCloudShadow, mix(hor, uAtmoTint, 0.5) * 0.84, 0.35);
            vec3 cTop = uCloudTint * 1.06;
            vec3 cloudCol = mix(cUnder, cTop, shadeMix);
            // Forward silver-lining / golden-sunset rim glow on cloud edges facing the sun
            float edgeFactor = (1.0 - cloudDens * 0.62);
            float silverLine = (m4w * 0.42 + m8w * 0.78) * edgeFactor;
            cloudCol += sunCol * (silverLine * (0.72 + 0.55 * uSunset) + 0.08 * lightTrans);
            // Dreamy horizon aerial blend so distant clouds melt organically into valley mist
            float horFade = smoothstep(0.012, 0.15, y) * (1.0 - smoothstep(0.84, 0.99, y) * 0.22);
            vec3 mistBlend = mix(hor, uAtmoTint, 0.45);
            cloudCol = mix(mistBlend, cloudCol, smoothstep(0.012, 0.20, y));
            float finalAlpha = clamp(cloudDens * horFade * (0.58 + 0.34 * uSkyWisps), 0.0, 0.90);
            c = mix(c, cloudCol, finalAlpha);
          }
        }
        // ---- Vegas Volcanic Lava-Horizon Shimmer ----
        if (uLavaGlow > 0.001) {
          float azL = atan(d.z, d.x + 1e-5);
          float heatWave = 0.5 + 0.5 * sin(azL * 7.0 + time * 0.55 + sin(azL * 3.0 - time * 0.25) * 1.4);
          float lavaBand = exp(-abs(y + 0.02) * 5.8);
          vec3 lavaCol = mix(vec3(0.72, 0.10, 0.03), vec3(1.18, 0.44, 0.06), heatWave * 0.72);
          c += lavaCol * lavaBand * 0.68 * uLavaGlow;
          float smokeV = _svFbm(d.xz / (abs(y) + 0.24) * 1.85 + vec2(time * 0.022, -time * 0.015));
          c += vec3(0.36, 0.06, 0.02) * smoothstep(0.45, 0.85, smokeV) * exp(-abs(y) * 2.2) * 0.48 * uLavaGlow;
          // Faint distant warped-teal spore shimmer low on one horizon arc
          float warpArc = smoothstep(0.35, 0.92, sin(azL * 2.0 - 0.8)) * exp(-abs(y - 0.06) * 10.0);
          c += vec3(0.04, 0.28, 0.30) * warpArc * 0.32 * uLavaGlow;
        }
        // ---- Miami Underwater Surface Caustic Shimmer ----
        if (uOceanSurface > 0.001) {
          float upO = smoothstep(-0.18, 0.68, y);
          vec3 oceanDome = mix(vec3(0.05, 0.42, 0.72), vec3(0.18, 0.80, 0.98), upO);
          c = mix(c, oceanDome, 0.58 * uOceanSurface);
          if (y > 0.02) {
            vec2 op = d.xz / (y + 0.22) * 2.4;
            float c1 = sin(op.x * 1.4 + op.y * 0.6 + time * 0.95);
            float c2 = cos(op.y * 1.3 - op.x * 0.7 - time * 0.80);
            float caustic = clamp(1.0 - abs(c1 * c2), 0.0, 1.0);
            caustic = caustic * caustic * caustic;
            float snell = smoothstep(0.18, 0.82, y);
            float m2o = mu * mu;
            c += vec3(0.36, 0.94, 1.02) * caustic * snell * 0.36 * uOceanSurface;
            c += vec3(0.56, 0.98, 1.04) * (m2o * m2o) * snell * 0.44 * uOceanSurface;
          }
        }
        // ---- Jeddah Pitch-Dark Subterranean Void (zero bright sky or horizon bleed through distant tunnel gaps) ----
        if (uCaveGlow > 0.001) {
          vec3 caveVoid = mix(vec3(0.002, 0.005, 0.009), vec3(0.008, 0.022, 0.030), exp(-abs(y) * 5.2));
          c = mix(c, caveVoid, clamp(uCaveGlow, 0.0, 1.0));
        }
        // ---- Ethereal Montreal Aurora Borealis Curtains & Polar Twilight Stars ----
        if (uAurora > 0.001 && y > 0.0) {
          float sunAvoid = 1.0 - smoothstep(0.72, 0.98, mu) * 0.52;
          // Deepen upper/mid polar twilight backdrop while preserving a crisp rose-gold alpenglow horizon rim
          float twilightDip = smoothstep(0.05, 0.30, y) * uAurora * (1.0 - smoothstep(0.65, 0.96, mu) * 0.65);
          c *= mix(1.0, 0.38, twilightDip);
          float alpenRim = exp(-abs(y - 0.025) * 18.0) * (0.45 + 0.55 * mu * mu);
          c += vec3(0.50, 0.24, 0.32) * alpenRim * uAurora * 0.58;
          // Panoramic azimuth + elevation Aurora Borealis curtains visible across ALL driving headings (y = 0.07..0.52)
          float az = atan(d.z, d.x + 1e-5);
          float horMask = smoothstep(0.025, 0.09, y) * (1.0 - smoothstep(0.58, 0.90, y));
          // Hero sweeping emerald -> luminous turquoise -> royal violet curtain with breathing vertical rays
          float y1 = 0.150 + 0.070 * sin(az * 2.0 + time * 0.18)
                   + 0.038 * sin(az * 5.0 - time * 0.13 + 1.1)
                   + 0.018 * cos(az * 9.0 + time * 0.22);
          float dy1 = y - y1;
          float env1 = smoothstep(-0.028, 0.010, dy1) * exp(-max(dy1, 0.0) * 7.2);
          float fold1 = 0.40 + 0.60 * sin(az * 18.0 + time * 0.85 + sin(az * 6.0 - time * 0.30) * 2.2);
          float fine1 = 0.62 + 0.38 * sin(az * 44.0 - time * 1.40 + dy1 * 7.0);
          float cur1 = env1 * (0.38 + 0.62 * fold1 * fine1);
          float h1 = clamp(dy1 * 4.9, 0.0, 1.0);
          vec3 col1 = mix(
            mix(vec3(0.04, 1.18, 0.52), vec3(0.05, 0.84, 1.14), smoothstep(0.0, 0.50, h1)),
            vec3(0.74, 0.16, 1.12),
            smoothstep(0.40, 1.0, h1)
          );
          // Secondary higher intersecting cyan-magenta aurora ribbon arching across the upper sky
          float y2 = 0.225 + 0.080 * cos(az * 3.0 - time * 0.15 + 0.7)
                   + 0.034 * sin(az * 7.0 + time * 0.19);
          float dy2 = y - y2;
          float env2 = smoothstep(-0.024, 0.014, dy2) * exp(-max(dy2, 0.0) * 6.4);
          float fold2 = 0.42 + 0.58 * cos(az * 24.0 - time * 0.72 + cos(az * 5.0 + time * 0.25) * 1.9);
          float cur2 = env2 * (0.36 + 0.64 * fold2);
          float h2 = clamp(dy2 * 4.5, 0.0, 1.0);
          vec3 col2 = mix(vec3(0.08, 1.04, 0.82), vec3(0.84, 0.20, 1.10), smoothstep(0.12, 0.88, h2));
          // Subtle lower horizon emerald shimmer veil for layered depth above the treeline
          float y3 = 0.102 + 0.036 * sin(az * 4.0 + time * 0.11 + 2.3);
          float dy3 = y - y3;
          float env3 = smoothstep(-0.018, 0.010, dy3) * exp(-max(dy3, 0.0) * 10.5);
          float fold3 = 0.48 + 0.52 * sin(az * 28.0 + time * 0.95);
          float cur3 = env3 * fold3 * 0.68;
          vec3 col3 = mix(vec3(0.05, 1.06, 0.58), vec3(0.10, 0.86, 1.04), clamp(dy3 * 6.2, 0.0, 1.0));
          // Compose vivid ACES-friendly ethereal Northern Lights
          vec3 aurora = (col1 * cur1 * 1.18 + col2 * cur2 * 0.92 + col3 * cur3 * 0.78) * horMask * sunAvoid * uAurora;
          c += aurora;
          // Crisp polar twilight stars gleaming in the deep indigo upper sky
          if (y > 0.12) {
            vec2 sg = floor(d.xz / (y + 0.16) * 42.0);
            float st = step(0.989, h21(sg));
            float tw = 0.55 + 0.45 * sin(time * 2.9 + h21(sg + 11.3) * 6.283);
            float starVis = smoothstep(0.12, 0.34, y) * (1.0 - smoothstep(0.45, 0.88, mu)) * uAurora;
            c += vec3(0.86, 0.95, 1.0) * st * tw * starVis * 1.04;
          }
        }`;

const SKY_EXTRA_UNIFORMS_DECL = `uniform float uAurora, uSunset, uAtmoScatter, uCorona, uSkyWisps, uLavaGlow, uOceanSurface, uCaveGlow; uniform vec3 uAtmoTint, uCloudTint, uCloudShadow;`;

export function upgradeSkyMaterial(mat) {
  if (!mat || !mat.isShaderMaterial || mat.userData?._rtxSky) return mat;
  if (!mat.uniforms) mat.uniforms = {};
  if (!mat.uniforms.uAurora) mat.uniforms.uAurora = skyU.uAurora;
  if (!mat.uniforms.uSunset) mat.uniforms.uSunset = skyU.uSunset;
  if (!mat.uniforms.uAtmoScatter) mat.uniforms.uAtmoScatter = skyU.uAtmoScatter;
  if (!mat.uniforms.uAtmoTint) mat.uniforms.uAtmoTint = skyU.uAtmoTint;
  if (!mat.uniforms.uCorona) mat.uniforms.uCorona = skyU.uCorona;
  if (!mat.uniforms.uSkyWisps) mat.uniforms.uSkyWisps = skyU.uSkyWisps;
  if (!mat.uniforms.uCloudTint) mat.uniforms.uCloudTint = skyU.uCloudTint;
  if (!mat.uniforms.uCloudShadow) mat.uniforms.uCloudShadow = skyU.uCloudShadow;
  if (!mat.uniforms.uLavaGlow) mat.uniforms.uLavaGlow = skyU.uLavaGlow;
  if (!mat.uniforms.uOceanSurface) mat.uniforms.uOceanSurface = skyU.uOceanSurface;
  if (!mat.uniforms.uCaveGlow) mat.uniforms.uCaveGlow = skyU.uCaveGlow;
  if (typeof mat.fragmentShader === 'string' && !mat.fragmentShader.includes('uSunset')) {
    let fs = mat.fragmentShader;
    if (fs.includes('uniform float cover, time, night;')) {
      fs = fs.replace('uniform float cover, time, night;', `uniform float cover, time, night; ${SKY_EXTRA_UNIFORMS_DECL}`);
    } else {
      fs = `${SKY_EXTRA_UNIFORMS_DECL}\n${fs}`;
    }
    if (!fs.includes('_svFbm')) {
      fs = fs.replace(/void\s+main\s*\(\s*\)\s*\{/, `${SKY_NOISE_HELPERS_GLSL}\n      void main(){`);
    }
    const outIdx = fs.lastIndexOf('gl_FragColor = vec4(c, 1.0);');
    if (outIdx !== -1) {
      fs = fs.slice(0, outIdx) + SIGNATURE_SKY_GLSL + '\n        ' + fs.slice(outIdx);
      mat.fragmentShader = fs;
    }
  }
  mat.userData = mat.userData || {};
  mat.userData._rtxSky = true;
  mat.needsUpdate = true;
  return mat;
}

export function makeSky() {
  const m = new THREE.Mesh(new THREE.SphereGeometry(1500, 48, 24), new THREE.ShaderMaterial({
    uniforms: skyU, side: THREE.BackSide, depthWrite: false, fog: false,
    vertexShader: 'varying vec3 vD; void main(){ vD = position; vec4 p = modelViewMatrix*vec4(position,1.0); gl_Position = projectionMatrix*p; gl_Position.z = gl_Position.w; }',
    fragmentShader: `uniform vec3 zen, hor, sunDir, sunCol, camPos; uniform float cover, time, night; ${SKY_EXTRA_UNIFORMS_DECL} varying vec3 vD;
      float h21(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
      float vn(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);
        return mix(mix(h21(i),h21(i+vec2(1,0)),f.x), mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x), f.y); }
      float fbm(vec2 p){ float a=0.5, s=0.0; for(int i=0;i<4;i++){ s+=a*vn(p); p=p*2.03+vec2(17.1,9.3); a*=0.5; } return s; }
      ${SKY_NOISE_HELPERS_GLSL}
      void main(){
        vec3 d = normalize(vD);
        float y = d.y;
        vec3 sd = normalize(sunDir);
        float mu = max(dot(d, sd), 0.0);
        float m2 = mu * mu; float m4 = m2 * m2; float m16 = m4 * m4;
        vec3 c = mix(hor, zen, pow(clamp(y, 0.0, 1.0), 0.42));
        c = mix(c, hor * 1.12 + sunCol * 0.10 * (1.0 - night), exp(-max(y, 0.0) * 8.2) * 0.64);
        c += sunCol * (m4 * mu * 0.22 + m16 * m16 * 0.56) * (1.0 - night);
        if (y < 0.0) c = mix(hor * 0.92, hor * 0.6, clamp(-y * 3.0, 0.0, 1.0));
        // sun disc
        c += sunCol * smoothstep(0.99955, 0.99975, mu) * 40.0 * (1.0 - night);
        // clouds
        if (cover > 0.0 && y > 0.0) {
          vec2 p = d.xz / (y + 0.06) * 0.9 + camPos.xz * 0.00045 + vec2(time * 0.006, time * 0.002);
          float n = fbm(p * 1.6);
          float dens = smoothstep(1.0 - cover * 0.75, 1.0 - cover * 0.75 + 0.28, n);
          float n2 = fbm(p * 1.6 + sd.xz * 0.08);
          float lit = clamp(0.55 + (n - n2) * 4.0, 0.0, 1.0);
          vec3 cc = mix(mix(hor, zen, 0.35) * 0.75, vec3(1.0, 0.98, 0.95) * 1.15, lit);
          cc += sunCol * (m4 * m2) * 0.82 * (1.0 - dens * 0.5);
          dens *= smoothstep(0.0, 0.18, y);
          c = mix(c, cc, dens * 0.95);
        }
        if (night > 0.5) {
          c += vec3(0.5, 0.08, 0.0) * exp(-abs(y) * 4.0) * 0.6;
          c += vec3(0.25, 0.04, 0.0) * fbm(d.xz / (abs(y) + 0.2) * 2.0 + time * 0.01) * 0.35;
        }${SIGNATURE_SKY_GLSL}
        gl_FragColor = vec4(c, 1.0);
      }`,
  }));
  m.material.userData = { _rtxSky: true };
  m.renderOrder = -10; m.frustumCulled = false;
  return m;
}

// ---------------------------------------------------------------- post (Single HDR RT + 1/4-res Dual-Kawase bloom + CAS + merged ACES/sRGB final pass)
const FS_VERT = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }';

const BLOOM_EXTRACT_FRAG = `
  uniform sampler2D tSrc;
  uniform vec2 invSrc;
  uniform float threshold;
  varying vec2 vUv;
  vec3 sampleSoft(vec2 uv) {
    vec3 c = min(texture2D(tSrc, uv).rgb, vec3(9.0));
    float br = max(c.r, max(c.g, c.b));
    float knee = threshold * 0.36 + 0.001;
    float soft = clamp(br - threshold + knee, 0.0, 2.0 * knee);
    soft = (soft * soft) / (4.0 * knee);
    float contrib = max(soft, br - threshold) / max(br, 1e-4);
    return c * contrib;
  }
  void main() {
    vec2 o = invSrc * 0.75;
    vec3 acc = sampleSoft(vUv + vec2(-o.x, -o.y))
             + sampleSoft(vUv + vec2( o.x, -o.y))
             + sampleSoft(vUv + vec2(-o.x,  o.y))
             + sampleSoft(vUv + vec2( o.x,  o.y));
    gl_FragColor = vec4(acc * 0.25, 1.0);
  }`;

const BLOOM_DOWN_FRAG = `
  uniform sampler2D tSrc;
  uniform vec2 invSrc;
  varying vec2 vUv;
  void main() {
    vec2 o = invSrc * 1.25;
    vec3 c = texture2D(tSrc, vUv).rgb * 0.28
           + (texture2D(tSrc, vUv + vec2(-o.x, -o.y)).rgb
            + texture2D(tSrc, vUv + vec2( o.x, -o.y)).rgb
            + texture2D(tSrc, vUv + vec2(-o.x,  o.y)).rgb
            + texture2D(tSrc, vUv + vec2( o.x,  o.y)).rgb) * 0.18;
    gl_FragColor = vec4(c, 1.0);
  }`;

const BLOOM_UP_FRAG = `
  uniform sampler2D tWide;
  uniform sampler2D tTight;
  uniform vec2 invWide;
  varying vec2 vUv;
  void main() {
    vec2 o = invWide * 1.1;
    vec3 wide = (texture2D(tWide, vUv + vec2(-o.x, -o.y)).rgb
               + texture2D(tWide, vUv + vec2( o.x, -o.y)).rgb
               + texture2D(tWide, vUv + vec2(-o.x,  o.y)).rgb
               + texture2D(tWide, vUv + vec2( o.x,  o.y)).rgb) * 0.25;
    vec3 tight = texture2D(tTight, vUv).rgb;
    gl_FragColor = vec4(wide * 0.64 + tight * 0.36, 1.0);
  }`;

const FINAL_GRADE_FRAG = `
  uniform sampler2D tDiffuse;
  uniform sampler2D tBloom;
  uniform vec2 sunPos, px;
  uniform float sunVis, sat, sharp, rays, aspect, flare, contrast, bloomStr, underwater, uTime;
  uniform vec3 sunCol, shadowTint, hiTint;
  #include <tonemapping_pars_fragment>
  varying vec2 vUv;
  float luma(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
  void main() {
    vec3 col = texture2D(tDiffuse, vUv).rgb;
    // Contrast-Adaptive Sharpening (CAS): keeps voxels & F1 liveries razor-sharp while
    // suppressing aliasing shimmer/pixelation on high-contrast edges while driving fast.
    if (sharp > 0.001) {
      vec3 cN = texture2D(tDiffuse, vUv + vec2(0.0, px.y)).rgb;
      vec3 cS = texture2D(tDiffuse, vUv - vec2(0.0, px.y)).rgb;
      vec3 cE = texture2D(tDiffuse, vUv + vec2(px.x, 0.0)).rgb;
      vec3 cW = texture2D(tDiffuse, vUv - vec2(px.x, 0.0)).rgb;
      float lC = luma(col);
      float lMin = min(lC, min(min(luma(cN), luma(cS)), min(luma(cE), luma(cW))));
      float lMax = max(lC, max(max(luma(cN), luma(cS)), max(luma(cE), luma(cW))));
      float casAmp = clamp(min(lMin, 2.0 - lMax) / max(lMax, 0.001), 0.0, 1.0);
      float hiGuard = 1.0 - smoothstep(1.05, 2.5, lC) * 0.74;
      float casW = -sharp * 0.21 * sqrt(casAmp) * hiGuard;
      col = max((col + (cN + cS + cE + cW) * casW) / (1.0 + 4.0 * casW), 0.0);
    }
    // 1/4-res Dual-Kawase selective bloom merged directly (zero extra full-res composite pass!)
    if (bloomStr > 0.001) {
      col += texture2D(tBloom, vUv).rgb * bloomStr;
    }
    // Radiant underwater volumetric sun-shafts streaming diagonally down from overhead ocean surface (Miami)
    if (underwater > 0.5 && rays > 0.008) {
      vec2 uSrc = vec2(clamp(sunPos.x, 0.14, 0.86), max(sunPos.y, 1.08));
      vec2 rel = (vUv - uSrc) * vec2(aspect, 1.0);
      float ang = atan(rel.x, -rel.y);
      float beam1 = 0.5 + 0.5 * sin(ang * 13.0 + uTime * 0.32);
      float beam2 = 0.5 + 0.5 * sin(ang * 23.0 - uTime * 0.24 + 1.4);
      float beam3 = 0.5 + 0.5 * sin(ang * 7.0 + uTime * 0.14 + 2.6);
      float shaft = (beam1 * 0.52 + beam2 * 0.30 + beam3 * 0.18);
      shaft = shaft * shaft * shaft;
      float vFade = smoothstep(0.06, 0.96, vUv.y) * exp(-abs(rel.x) * 0.85);
      float topGlow = exp(-max(1.0 - vUv.y, 0.0) * 3.8) * exp(-abs(rel.x) * 1.15);
      vec3 aquaBeam = mix(vec3(0.28, 0.90, 1.06), vec3(0.88, 0.99, 1.08), shaft * 0.68);
      col += aquaBeam * (shaft * vFade * 0.30 + topGlow * 0.18) * rays;
    }
    // Ultra-light 3-tap color-space volumetric sun shafts & subtle optical flare
    if (sunVis > 0.008 && rays > 0.008) {
      vec2 qd = (vUv - sunPos) * vec2(aspect, 1.0);
      float dist = length(qd);
      if (dist < 1.15) {
        float inFrame = smoothstep(-0.20, 0.04, sunPos.x) * (1.0 - smoothstep(0.96, 1.20, sunPos.x))
                      * smoothstep(-0.20, 0.04, sunPos.y) * (1.0 - smoothstep(0.96, 1.20, sunPos.y));
        vec2 stepUv = (sunPos - vUv) * 0.22;
        vec2 s1 = clamp(vUv + stepUv, 0.005, 0.995);
        vec2 s2 = clamp(vUv + stepUv * 2.0, 0.005, 0.995);
        vec2 s3 = clamp(vUv + stepUv * 3.0, 0.005, 0.995);
        float shaftAcc = smoothstep(0.72, 1.80, luma(texture2D(tDiffuse, s1).rgb))
                       + smoothstep(0.72, 1.80, luma(texture2D(tDiffuse, s2).rgb)) * 0.76
                       + smoothstep(0.72, 1.80, luma(texture2D(tDiffuse, s3).rgb)) * 0.54;
        float occ = 0.32;
        if (inFrame > 0.001) {
          float sunLum = luma(texture2D(tDiffuse, clamp(sunPos, 0.015, 0.985)).rgb);
          occ = mix(0.32, smoothstep(0.72, 1.90, sunLum), inFrame);
        }
        float shaftFalloff = exp(-dist * 1.65);
        float veil = (exp(-dist * 1.95) * 0.14 + exp(-dist * 5.8) * 0.18) * rays * sunVis;
        float shaftTerm = shaftAcc * 0.115 * shaftFalloff * rays * sunVis * (0.36 + 0.64 * occ);
        col += sunCol * (veil * (0.34 + 0.66 * occ) + shaftTerm);
        if (flare > 0.001 && inFrame > 0.01 && occ > 0.02) {
          vec2 axis = vec2(0.5) - sunPos;
          vec2 c1 = sunPos + axis * 0.52;
          vec2 c2 = sunPos + axis * 1.04;
          float d1 = length((vUv - c1) * vec2(aspect, 1.0));
          float d2 = length((vUv - c2) * vec2(aspect, 1.0));
          float fl = (1.0 - smoothstep(0.016, 0.036, d1)) * 0.075
                   + (1.0 - smoothstep(0.024, 0.054, d2)) * 0.042;
          float ring = (1.0 - smoothstep(0.0, 0.022, abs(dist - 0.30))) * 0.032;
          col += sunCol * (fl + ring) * occ * inFrame * sunVis * flare;
        }
      }
    }
    // BSL/Complementary/RTX split toning: deep sapphire-azure shadows, rich sunlit golden highlights
    float l = luma(col);
    col *= mix(shadowTint, hiTint, smoothstep(0.05, 0.85, l));
    // Bounded filmic S-curve contrast (preserves cave shadow floor & HDR headroom)
    float l2 = max(luma(col), 0.0);
    float t = clamp(l2, 0.0, 1.0);
    float sBoost = (t * t * (3.0 - 2.0 * t) - t) * (contrast - 1.0);
    col = max(col * (1.0 + sBoost / max(l2, 0.075)), 0.0);
    // Vibrance-protected lush biome saturation (keeps F1 liveries clean without neon-clipping)
    float l3 = luma(col);
    float cMax = max(col.r, max(col.g, col.b));
    float cMin = min(col.r, min(col.g, col.b));
    float curSat = (cMax - cMin) / max(cMax, 0.001);
    float effSat = mix(sat, 1.0 + (sat - 1.0) * 0.45, smoothstep(0.46, 0.92, curSat));
    col = max(mix(vec3(l3), col, effSat), 0.0);
    // Gentle cinematic vignette
    vec2 v = (vUv - 0.5) * vec2(aspect * 0.72, 1.0);
    col *= mix(0.86, 1.0, 1.0 - smoothstep(0.34, 1.08, length(v)));
    // Merged ACES Filmic tone mapping + sRGB OETF (eliminates separate OutputPass!)
    vec4 outCol = vec4(ACESFilmicToneMapping(col), 1.0);
    gl_FragColor = sRGBTransferOETF(outCol);
  }`;

const BIOME_GRADE_MOODS = {
  default:    { sh: [0.87, 0.96, 1.12], hi: [1.10, 1.02, 0.90], sat: 1.21, bloom: 1.04, thresh: 1.06, contrast: 1.21 },
  shore:      { sh: [0.84, 0.96, 1.15], hi: [1.11, 1.03, 0.90], sat: 1.23, bloom: 1.06, thresh: 1.06, contrast: 1.22 },
  coast:      { sh: [0.84, 0.96, 1.15], hi: [1.11, 1.03, 0.90], sat: 1.23, bloom: 1.06, thresh: 1.06, contrast: 1.22 },
  plains:     { sh: [0.86, 0.96, 1.13], hi: [1.11, 1.04, 0.89], sat: 1.23, bloom: 1.04, thresh: 1.07, contrast: 1.21 },
  meadow:     { sh: [0.84, 0.95, 1.15], hi: [1.14, 1.03, 0.86], sat: 1.23, bloom: 1.12, thresh: 1.03, contrast: 1.22 },
  forest:     { sh: [0.84, 0.95, 1.15], hi: [1.14, 1.03, 0.86], sat: 1.23, bloom: 1.12, thresh: 1.03, contrast: 1.22 },
  darkforest: { sh: [0.85, 0.95, 1.13], hi: [1.12, 1.03, 0.90], sat: 1.25, bloom: 1.12, thresh: 1.04, contrast: 1.22 },
  monza:      { sh: [0.85, 0.95, 1.13], hi: [1.12, 1.03, 0.90], sat: 1.25, bloom: 1.12, thresh: 1.04, contrast: 1.22 },
  taiga:      { sh: [0.84, 0.95, 1.15], hi: [1.14, 1.02, 0.86], sat: 1.23, bloom: 1.12, thresh: 1.03, contrast: 1.22 },
  spa:        { sh: [0.84, 0.95, 1.15], hi: [1.14, 1.02, 0.86], sat: 1.23, bloom: 1.12, thresh: 1.03, contrast: 1.22 },
  jungle:     { sh: [0.85, 0.99, 1.08], hi: [1.11, 1.05, 0.88], sat: 1.25, bloom: 1.10, thresh: 1.04, contrast: 1.21 },
  cherry:     { sh: [0.94, 0.91, 1.12], hi: [1.14, 0.98, 0.92], sat: 1.24, bloom: 1.18, thresh: 0.98, contrast: 1.19 },
  suzuka:     { sh: [0.94, 0.91, 1.12], hi: [1.14, 0.98, 0.92], sat: 1.24, bloom: 1.18, thresh: 0.98, contrast: 1.19 },
  desert:     { sh: [0.87, 0.95, 1.13], hi: [1.08, 1.03, 0.93], sat: 1.20, bloom: 1.02, thresh: 1.10, contrast: 1.21 },
  badlands:   { sh: [0.84, 0.93, 1.16], hi: [1.13, 1.02, 0.87], sat: 1.24, bloom: 1.06, thresh: 1.06, contrast: 1.22 },
  peaks:      { sh: [0.81, 0.93, 1.17], hi: [1.06, 1.03, 0.98], sat: 1.19, bloom: 1.02, thresh: 1.12, contrast: 1.21 },
  mexico:     { sh: [0.81, 0.93, 1.17], hi: [1.06, 1.03, 0.98], sat: 1.19, bloom: 1.02, thresh: 1.12, contrast: 1.21 },
  arctic:     { sh: [0.80, 0.92, 1.18], hi: [1.10, 1.01, 0.97], sat: 1.21, bloom: 1.08, thresh: 1.06, contrast: 1.21 },
  ocean:      { sh: [0.80, 0.98, 1.17], hi: [1.06, 1.09, 1.11], sat: 1.28, bloom: 1.26, thresh: 0.96, contrast: 1.19 },
  miami:      { sh: [0.80, 0.98, 1.17], hi: [1.06, 1.09, 1.11], sat: 1.28, bloom: 1.26, thresh: 0.96, contrast: 1.19 },
  nether:     { sh: [1.06, 0.80, 0.86], hi: [1.22, 0.98, 0.78], sat: 1.27, bloom: 1.52, thresh: 0.82, contrast: 1.26 },
  vegas:      { sh: [1.06, 0.80, 0.86], hi: [1.22, 0.98, 0.78], sat: 1.27, bloom: 1.52, thresh: 0.82, contrast: 1.26 },
  // Jeddah dark moody cavern: deep shadowy rock + radiant cyan sculk & warm golden glow-berry bloom halos
  deepdark:   { sh: [0.78, 0.92, 1.08], hi: [1.12, 1.05, 1.02], sat: 1.30, bloom: 1.85, thresh: 0.62, contrast: 1.26 },
  jeddah:     { sh: [0.78, 0.92, 1.08], hi: [1.12, 1.05, 1.02], sat: 1.30, bloom: 1.85, thresh: 0.62, contrast: 1.26 },
};

export class Post {
  constructor(renderer, scene, camera) {
    this.renderer = renderer; this.scene = scene; this.camera = camera;
    this.enabled = true; this.composer = null; this.q = -1; this._samples = -1;
    this._rt = null;
    this._bloomA = null;
    this._bloomB = null;
    this._bloomC = null;
    this._blackTex = null;
    this._fsScene = null;
    this._fsCam = null;
    this._fsMesh = null;
    this._fsGeo = null;
    this._matExtract = null;
    this._matDown = null;
    this._matUp = null;
    this._matFinal = null;
    this.bloom = null;
    this.grade = null;
    this._qualityKey = 'high';
    this._mood = BIOME_GRADE_MOODS.default;
    this.underwater = false;
    this._bloomResScale = 1.0;
    this._bloomStrengthMul = 1.0;
    this._raysMul = 1.0;
    this._v1 = new THREE.Vector3();
    this._v2 = new THREE.Vector3();
    this._sz = new THREE.Vector2();
    this._bw = 1;
    this._bh = 1;
  }
  setBiomeMood(style) {
    const k = typeof style === 'string' ? style.toLowerCase() : 'default';
    this._mood = BIOME_GRADE_MOODS[k] || (k === 'jeddah' || k === 'cave' ? BIOME_GRADE_MOODS.deepdark : BIOME_GRADE_MOODS.default);
    this._applyMood();
  }
  setQuality(q) {
    if (typeof q === 'string') this._qualityKey = q.toLowerCase();
    else if (typeof q === 'number') this._qualityKey = q >= 2 ? 'ultra' : (q === 1 ? 'high' : 'low');
    this._applyMood();
  }
  setAdaptiveScales({ bloomResScale = 1.0, bloomStrengthMul = 1.0, raysMul = 1.0 } = {}) {
    const nextRes = THREE.MathUtils.clamp(bloomResScale, 0.40, 1.0);
    const resChanged = Math.abs(nextRes - this._bloomResScale) > 0.06;
    this._bloomResScale = nextRes;
    this._bloomStrengthMul = THREE.MathUtils.clamp(bloomStrengthMul, 0, 1.2);
    this._raysMul = THREE.MathUtils.clamp(raysMul, 0, 1.2);
    if (resChanged && this._rt && this._bloomA) {
      const sz = this.renderer.getDrawingBufferSize(this._sz);
      this._resizeBloomTargets(Math.max(1, sz.x | 0), Math.max(1, sz.y | 0));
    }
  }
  _applyMood() {
    const m = this._mood;
    if (this._matFinal) {
      const g = this._matFinal.uniforms;
      g.shadowTint.value.setRGB(m.sh[0], m.sh[1], m.sh[2]);
      g.hiTint.value.setRGB(m.hi[0], m.hi[1], m.hi[2]);
      g.sat.value = m.sat;
      g.contrast.value = m.contrast ?? 1.20;
    }
    if (this.bloom) {
      this.bloom.threshold = m.thresh ?? 1.08;
    }
  }
  _calcBloomSize(width, height) {
    // Strictly 1/4-res selective bloom (<=360px wide -> 4x+ faster GPU fill-rate, identical soft glow)
    const maxBloomW = this.q >= 2 ? 360 : 280;
    const sc = 0.25 * this._bloomResScale;
    const tw = Math.max(48, Math.min(maxBloomW, Math.round(width * sc)));
    const th = Math.max(28, Math.round(tw * (Math.max(1, height) / Math.max(1, width))));
    return [tw, th];
  }
  _resizeBloomTargets(w, h) {
    if (!this._bloomA) return;
    const [bw, bh] = this._calcBloomSize(w, h);
    if (bw === this._bw && bh === this._bh) return;
    this._bw = bw;
    this._bh = bh;
    const hw = Math.max(24, bw >> 1);
    const hh = Math.max(14, bh >> 1);
    this._bloomA.setSize(bw, bh);
    this._bloomB.setSize(hw, hh);
    this._bloomC.setSize(bw, bh);
    this._matDown.uniforms.invSrc.value.set(1 / bw, 1 / bh);
    this._matUp.uniforms.invWide.value.set(1 / hw, 1 / hh);
  }
  _disposeComposer() {
    this._rt?.dispose?.(); this._rt = null;
    this._bloomA?.dispose?.(); this._bloomA = null;
    this._bloomB?.dispose?.(); this._bloomB = null;
    this._bloomC?.dispose?.(); this._bloomC = null;
    this._blackTex?.dispose?.(); this._blackTex = null;
    this._fsGeo?.dispose?.(); this._fsGeo = null;
    this._matExtract?.dispose?.(); this._matExtract = null;
    this._matDown?.dispose?.(); this._matDown = null;
    this._matUp?.dispose?.(); this._matUp = null;
    this._matFinal?.dispose?.(); this._matFinal = null;
    this._fsScene = null;
    this._fsCam = null;
    this._fsMesh = null;
    this.bloom = null;
    this.grade = null;
    this.composer = null;
    this._bw = 0;
    this._bh = 0;
  }
  setup(q) {
    const r = this.renderer;
    const pr = r.getPixelRatio ? r.getPixelRatio() : 1;
    // On high-DPR Retina displays (>=1.5x), 4x MSAA on a full-screen HalfFloat FBO is a huge Metal/ANGLE
    // bandwidth bottleneck with virtually zero visual benefit over native subpixel density + CAS.
    const dprSampleCap = pr >= 1.5 ? 0 : 2;
    const maxSamples = r.capabilities.isWebGL2 ? Math.min(dprSampleCap, r.capabilities.maxSamples || 0) : 0;
    const samples = Math.max(0, Math.min(maxSamples, this.msaa ?? 2));
    if (this._rt && q === this.q && samples === this._samples) return;
    this.q = q;
    this._samples = samples;
    this._disposeComposer();
    if (q === 0) { this.enabled = false; return; }
    this.enabled = true;

    const size = r.getDrawingBufferSize(this._sz);
    const w = Math.max(1, size.x | 0);
    const h = Math.max(1, size.y | 0);

    // Single full-res HDR MSAA render target (no redundant EffectComposer rt2 -> 50% less HDR VRAM!)
    // NEVER attach a DepthTexture to a multisampled RT (avoids WebGL2/Metal framebuffer feedback).
    this._rt = new THREE.WebGLRenderTarget(w, h, {
      type: THREE.HalfFloatType,
      samples,
      depthBuffer: true,
      stencilBuffer: false,
    });
    this._rt.texture.minFilter = THREE.LinearFilter;
    this._rt.texture.magFilter = THREE.LinearFilter;

    const [bw, bh] = this._calcBloomSize(w, h);
    this._bw = bw;
    this._bh = bh;
    const hw = Math.max(24, bw >> 1);
    const hh = Math.max(14, bh >> 1);
    const bloomOpts = {
      type: THREE.HalfFloatType,
      depthBuffer: false,
      stencilBuffer: false,
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
    };
    this._bloomA = new THREE.WebGLRenderTarget(bw, bh, bloomOpts);
    this._bloomB = new THREE.WebGLRenderTarget(hw, hh, bloomOpts);
    this._bloomC = new THREE.WebGLRenderTarget(bw, bh, bloomOpts);

    this._blackTex = new THREE.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1);
    this._blackTex.needsUpdate = true;

    const makeQuadMat = (fragmentShader, uniforms) => new THREE.ShaderMaterial({
      uniforms,
      vertexShader: FS_VERT,
      fragmentShader,
      depthTest: false,
      depthWrite: false,
      blending: THREE.NoBlending,
      toneMapped: false,
    });

    this._matExtract = makeQuadMat(BLOOM_EXTRACT_FRAG, {
      tSrc: { value: this._rt.texture },
      invSrc: { value: new THREE.Vector2(1 / w, 1 / h) },
      threshold: { value: this._mood.thresh ?? 1.08 },
    });
    this._matDown = makeQuadMat(BLOOM_DOWN_FRAG, {
      tSrc: { value: this._bloomA.texture },
      invSrc: { value: new THREE.Vector2(1 / bw, 1 / bh) },
    });
    this._matUp = makeQuadMat(BLOOM_UP_FRAG, {
      tWide: { value: this._bloomB.texture },
      tTight: { value: this._bloomA.texture },
      invWide: { value: new THREE.Vector2(1 / hw, 1 / hh) },
    });
    this._matFinal = makeQuadMat(FINAL_GRADE_FRAG, {
      tDiffuse: { value: this._rt.texture },
      tBloom: { value: this._bloomC.texture },
      sunPos: { value: new THREE.Vector2(0.5, 0.5) },
      sunVis: { value: 0 },
      sunCol: { value: new THREE.Color(1, 0.96, 0.88) },
      sat: { value: 1.19 },
      sharp: { value: 0.28 },
      rays: { value: 0.40 },
      aspect: { value: 1.7 },
      flare: { value: 0.36 },
      contrast: { value: 1.21 },
      bloomStr: { value: 0.24 },
      underwater: { value: 0.0 },
      uTime: { value: 0.0 },
      shadowTint: { value: new THREE.Color(0.88, 0.96, 1.11) },
      hiTint: { value: new THREE.Color(1.08, 1.02, 0.91) },
      px: { value: new THREE.Vector2(1 / w, 1 / h) },
      toneMappingExposure: { value: r.toneMappingExposure || 1.0 },
    });

    this._fsGeo = new THREE.PlaneGeometry(2, 2);
    this._fsMesh = new THREE.Mesh(this._fsGeo, this._matFinal);
    this._fsMesh.frustumCulled = false;
    this._fsScene = new THREE.Scene();
    this._fsScene.add(this._fsMesh);
    this._fsCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    // Lightweight compatibility handles for callers inspecting post.bloom / post.grade / post.composer
    this.bloom = {
      strength: 0.24,
      threshold: this._mood.thresh ?? 1.08,
      enabled: true,
      setSize: (width, height) => this._resizeBloomTargets(width, height),
    };
    this.grade = { uniforms: this._matFinal.uniforms };
    this.composer = {
      render: () => this.render(this._v1.set(0, 1, 0), this._matFinal.uniforms.sunCol.value, false),
      setSize: (rw, rh) => this.resize(rw, rh),
      setPixelRatio: () => {},
      dispose: () => this._disposeComposer(),
    };
    this._applyMood();
  }
  resize(w, h) {
    if (!this._rt) return;
    const pr = this.renderer.getPixelRatio();
    const dprCap = pr >= 1.5 ? 0 : 2;
    const maxS = this.renderer.capabilities.isWebGL2 ? Math.min(dprCap, this.renderer.capabilities.maxSamples || 0) : 0;
    const wantS = Math.max(0, Math.min(maxS, this.msaa ?? 2));
    if (wantS !== this._samples) { this.setup(this.q); return; }
    const dw = Math.max(1, Math.round(w * pr));
    const dh = Math.max(1, Math.round(h * pr));
    if (this._rt.width !== dw || this._rt.height !== dh) {
      this._rt.setSize(dw, dh);
      this._matExtract.uniforms.invSrc.value.set(1 / dw, 1 / dh);
      this._matFinal.uniforms.px.value.set(1 / dw, 1 / dh);
    }
    this._resizeBloomTargets(dw, dh);
  }
  render(sunDir, sunCol, night) {
    if (!this.enabled || !this._rt) { this.renderer.render(this.scene, this.camera); return; }
    const r = this.renderer;
    const g = this._matFinal.uniforms;

    // Keep render target synchronized if drawing buffer changed externally
    const sz = r.getDrawingBufferSize(this._sz);
    const dw = Math.max(1, sz.x | 0);
    const dh = Math.max(1, sz.y | 0);
    if (this._rt.width !== dw || this._rt.height !== dh) {
      this._rt.setSize(dw, dh);
      this._matExtract.uniforms.invSrc.value.set(1 / dw, 1 / dh);
      this._resizeBloomTargets(dw, dh);
    }

    const p = this._v1.copy(this.camera.position).addScaledVector(sunDir, 1000).project(this.camera);
    const facing = this._v2.set(0, 0, -1).applyQuaternion(this.camera.quaternion).dot(sunDir);
    g.sunPos.value.set(p.x * 0.5 + 0.5, p.y * 0.5 + 0.5);
    g.sunVis.value = night ? 0 : THREE.MathUtils.smoothstep(facing, -0.05, 0.5) * (p.z < 1 ? 1 : 0);
    g.sunCol.value.copy(sunCol);
    g.aspect.value = this.camera.aspect;
    g.px.value.set(1 / dw, 1 / dh);
    g.flare.value = this.noFlare ? 0 : 0.36 * this._raysMul;
    g.underwater.value = this.underwater ? 1.0 : 0.0;
    g.uTime.value = fogU.uRtxTime.value;
    g.toneMappingExposure.value = r.toneMappingExposure || 1.0;

    let bStr = this.bloom.strength;
    if (this.fx) {
      bStr = (this.fx.bloom ?? 0) * (this._mood?.bloom ?? 1.0) * this._bloomStrengthMul;
      this.bloom.strength = bStr;
      g.rays.value = (this.fx.rays ?? 0.40) * this._raysMul;
      g.sharp.value = this.fx.sharp ?? 0.28;
    }
    const runBloom = bStr > 0.001;
    this.bloom.enabled = runBloom;

    // Pass 1: Render scene once into single HDR MSAA target
    r.setRenderTarget(this._rt);
    r.render(this.scene, this.camera);

    const prevSM = r.shadowMap.autoUpdate;
    const prevAutoClear = r.autoClear;
    r.shadowMap.autoUpdate = false;
    r.autoClear = false;

    if (runBloom) {
      // Pass 2: 1/4-res bright extract + box downsample
      this._matExtract.uniforms.tSrc.value = this._rt.texture;
      this._matExtract.uniforms.threshold.value = this.bloom.threshold;
      this._fsMesh.material = this._matExtract;
      r.setRenderTarget(this._bloomA);
      r.render(this._fsScene, this._fsCam);

      // Pass 3: 1/8-res Kawase wide downsample blur
      this._fsMesh.material = this._matDown;
      r.setRenderTarget(this._bloomB);
      r.render(this._fsScene, this._fsCam);

      // Pass 4: 1/4-res Kawase upsample + tight core blend
      this._fsMesh.material = this._matUp;
      r.setRenderTarget(this._bloomC);
      r.render(this._fsScene, this._fsCam);

      g.tBloom.value = this._bloomC.texture;
      // Scale Dual-Kawase bloom output to match rich BSL/RTX selective glow intensity
      g.bloomStr.value = bStr * 1.15;
    } else {
      g.tBloom.value = this._blackTex;
      g.bloomStr.value = 0;
    }

    // Pass 5: Single merged CAS + bloom + shafts + BSL grade + ACES Filmic + sRGB directly to screen!
    g.tDiffuse.value = this._rt.texture;
    this._fsMesh.material = this._matFinal;
    r.setRenderTarget(null);
    r.render(this._fsScene, this._fsCam);

    r.autoClear = prevAutoClear;
    r.shadowMap.autoUpdate = prevSM;
  }
  dispose() {
    this._disposeComposer();
  }
}

// ---------------------------------------------------------------- lightweight volumetric sun shafts / godray glow
// Single additive billboard quad around the sun disc: near-zero GPU cost, works on ALL quality tiers!
export class SunShafts {
  constructor() {
    this.uniforms = {
      uCol: { value: new THREE.Color(0xffe0a8) },
      uTime: { value: 0 },
      uIntensity: { value: 0.72 },
      uSunset: { value: 0 },
      uCorona: { value: 0 },
    };
    const geo = new THREE.PlaneGeometry(1, 1);
    const mat = new THREE.ShaderMaterial({
      uniforms: this.uniforms,
      transparent: true,
      depthWrite: false,
      depthTest: true,
      fog: false,
      blending: THREE.AdditiveBlending,
      side: THREE.FrontSide,
      toneMapped: false,
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }`,
      fragmentShader: `
        uniform vec3 uCol;
        uniform float uTime;
        uniform float uIntensity;
        uniform float uSunset;
        uniform float uCorona;
        varying vec2 vUv;
        void main() {
          vec2 p = vUv * 2.0 - 1.0;
          float r = length(p);
          if (r >= 0.94) discard;
          // Smooth radial envelope guaranteed to reach exact 0.0 well before quad edges
          float edgeFade = 1.0 - smoothstep(0.14, 0.92, r);
          float edgePow = edgeFade * edgeFade;
          float a = atan(p.y, p.x);
          // Silky multi-frequency volumetric cathedral sunbeams slowly breathing (4 harmonics, zero texture fetches)
          float ray1 = 0.5 + 0.5 * sin(a * 6.0 + uTime * 0.12);
          float ray2 = 0.5 + 0.5 * sin(a * 11.0 - uTime * 0.08 + 1.3);
          float ray3 = 0.5 + 0.5 * sin(a * 17.0 + uTime * 0.06 + 2.4);
          float ray4 = 0.5 + 0.5 * cos(a * 25.0 - uTime * 0.05 + 0.7);
          float shafts = (ray1 * 0.44 + ray2 * 0.28 + ray3 * 0.18 + ray4 * 0.10);
          shafts = shafts * shafts;
          float core = exp(-r * 6.2) * (1.26 + 0.30 * uCorona);
          float corona = exp(-r * 2.25) * (0.54 + 0.26 * uSunset + 0.20 * uCorona);
          float rad1 = clamp(1.0 - r * 1.075, 0.0, 1.0);
          float radial = rad1 * rad1 * (0.28 + 0.76 * shafts);
          // Subtle warm pastel halo ring in sunset/high-altitude biomes
          float haloRing = exp(-abs(r - 0.38) * 14.0) * 0.18 * max(uSunset, uCorona * 0.65);
          float glow = (core + corona + radial * 0.84 + haloRing) * edgePow * uIntensity;
          if (glow <= 0.0005) discard;
          vec3 sunsetTint = uSunset > 0.01 ? mix(uCol, vec3(1.06, 0.70, 0.60), clamp(r * 1.15 * uSunset, 0.0, 0.64)) : uCol;
          vec3 col = mix(sunsetTint, vec3(1.0, 0.97, 0.90), clamp(core * 0.60, 0.0, 1.0));
          gl_FragColor = vec4(col * glow, 1.0);
        }`,
    });
    this.mesh = new THREE.Mesh(geo, mat);
    this.mesh.frustumCulled = false;
    this.mesh.castShadow = false;
    this.mesh.receiveShadow = false;
    this.mesh.renderOrder = -8;
    this.mesh.scale.set(500, 500, 1);
    this._fwd = new THREE.Vector3();
  }
  update(camera, sunDir, sunCol, time, enabled = true) {
    if (!enabled
      || (skyU.uCaveGlow && skyU.uCaveGlow.value > 0.5)
      || (skyU.uLavaGlow && skyU.uLavaGlow.value > 0.5)
      || (skyU.uShaftBoost && skyU.uShaftBoost.value <= 0.01)) {
      this.mesh.visible = false;
      return;
    }
    camera.getWorldDirection(this._fwd);
    const dot = this._fwd.dot(sunDir);
    if (dot < -0.15) { this.mesh.visible = false; return; }
    this.mesh.visible = true;
    // Stay strictly inside camera.far * 0.72 and sky sphere so the billboard can never clip
    const dist = Math.max(120, Math.min((camera.far || 2000) * 0.72, 1320));
    const boost = skyU.uShaftBoost ? skyU.uShaftBoost.value : 1.0;
    const sunsetAmt = skyU.uSunset ? skyU.uSunset.value : 0.0;
    const coronaAmt = skyU.uCorona ? skyU.uCorona.value : 0.0;
    const sc = dist * (0.42 + 0.06 * Math.min(boost, 1.5) + 0.07 * sunsetAmt);
    this.mesh.scale.set(sc, sc, 1);
    this.mesh.position.copy(camera.position).addScaledVector(sunDir, dist);
    this.mesh.quaternion.copy(camera.quaternion);
    this.uniforms.uCol.value.copy(sunCol);
    this.uniforms.uTime.value = time;
    this.uniforms.uSunset.value = sunsetAmt;
    this.uniforms.uCorona.value = coronaAmt;
    // Stronger warm shafts when looking toward the sun, amplified gently in golden-hour/canopy biomes
    const vis = THREE.MathUtils.smoothstep(dot, -0.1, 0.52);
    const elevBoost = 1.0 + (1.0 - THREE.MathUtils.clamp(sunDir.y, 0.0, 1.0)) * 0.58;
    this.uniforms.uIntensity.value = 0.68 * vis * elevBoost * boost;
  }
  dispose() {
    this.mesh.geometry?.dispose?.();
    this.mesh.material?.dispose?.();
  }
}
export function createSunShafts() { return new SunShafts(); }

// ---------------------------------------------------------------- reflection probe (one face per frame)
export class EnvProbe {
  constructor(renderer, size = 128) {
    this.rt = new THREE.WebGLCubeRenderTarget(size, {
      type: THREE.HalfFloatType,
      generateMipmaps: false,
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      depthBuffer: true,
      stencilBuffer: false,
    });
    this.cam = new THREE.CubeCamera(0.5, 120, this.rt);
    this.cam.coordinateSystem = renderer.coordinateSystem;
    this.cam.updateCoordinateSystem();
    this.face = 0;
    this._seeded = 0;
    this._skip = 0;
    this._lastPos = new THREE.Vector3(1e9, 1e9, 1e9);
  }
  update(renderer, scene, pos, hide) {
    // Seed all 6 faces immediately on startup/world switch; during racing, throttle cube re-renders
    // so the entire 3D world isn't redundantly re-drawn every 3rd frame for metallic car reflections!
    if (this._seeded >= 6) {
      const d2 = this._lastPos.distanceToSquared(pos);
      if (d2 < 324 && ++this._skip < 6) return;
      if (d2 < 16 && this._skip < 18) return;
      this._skip = 0;
    } else {
      this._seeded++;
    }
    this._lastPos.copy(pos);
    this.cam.position.copy(pos);
    this.cam.updateMatrixWorld(true);
    const prev = renderer.getRenderTarget();
    const prevSM = renderer.shadowMap.autoUpdate;
    renderer.shadowMap.autoUpdate = false;
    hide(true);
    renderer.setRenderTarget(this.rt, this.face);
    renderer.render(scene, this.cam.children[this.face]);
    renderer.setRenderTarget(prev);
    hide(false);
    renderer.shadowMap.autoUpdate = prevSM;
    this.face = (this.face + 1) % 6;
    if (this.face === 0) this.rt.texture.needsPMREMUpdate = true;
  }
}

// ---------------------------------------------------------------- VFX quality presets
export const VFX_QUALITY = {
  low:    { key: 'low',    sparks: 0.35, smoke: 0.35, skids: 0.4,  weather: 0.22 },
  medium: { key: 'medium', sparks: 0.6,  smoke: 0.6,  skids: 0.65, weather: 0.40 },
  high:   { key: 'high',   sparks: 0.85, smoke: 0.85, skids: 0.85, weather: 0.56 },
  ultra:  { key: 'ultra',  sparks: 1.0,  smoke: 1.0,  skids: 1.0,  weather: 0.72 },
};
const _QUALITY_BY_INDEX = [VFX_QUALITY.low, VFX_QUALITY.medium, VFX_QUALITY.high, VFX_QUALITY.ultra];

export function resolveVfxQuality(level) {
  if (typeof level === 'number') return _QUALITY_BY_INDEX[Math.max(0, Math.min(3, level | 0))];
  if (typeof level === 'string') {
    const k = level.toLowerCase();
    if (VFX_QUALITY[k]) return VFX_QUALITY[k];
  }
  return VFX_QUALITY.high;
}

// ---------------------------------------------------------------- titanium sparks (zero-GC instanced streaks)
export class Sparks {
  constructor(opts = {}) {
    const max = this.max = opts.max ?? 420;
    this.budget = max;
    this.emitScale = 1;
    this.enabled = true;
    this.cursor = 0;
    this.active = 0;

    // Flat SoA pools (zero per-frame object allocations)
    this.pos = new Float32Array(max * 3);
    this.vel = new Float32Array(max * 3);
    this.life = new Float32Array(max);
    this.maxLife = new Float32Array(max);
    this.size = new Float32Array(max);
    this.groundY = new Float32Array(max);

    const base = new THREE.BoxGeometry(1, 1, 1);
    const g = this.geom = new THREE.InstancedBufferGeometry();
    g.index = base.index;
    g.attributes.position = base.attributes.position;
    g.attributes.normal = base.attributes.normal;
    g.instanceCount = max;

    this.aPos = new THREE.InstancedBufferAttribute(this.pos, 3).setUsage(THREE.DynamicDrawUsage);
    this.aVel = new THREE.InstancedBufferAttribute(this.vel, 3).setUsage(THREE.DynamicDrawUsage);
    this.aLife = new THREE.InstancedBufferAttribute(this.life, 1).setUsage(THREE.DynamicDrawUsage);
    this.aSize = new THREE.InstancedBufferAttribute(this.size, 1).setUsage(THREE.DynamicDrawUsage);
    g.setAttribute('aPos', this.aPos);
    g.setAttribute('aVel', this.aVel);
    g.setAttribute('aLife', this.aLife);
    g.setAttribute('aSize', this.aSize);

    const mat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      toneMapped: false,
      vertexShader: `
        attribute vec3 aPos;
        attribute vec3 aVel;
        attribute float aLife;
        attribute float aSize;
        varying float vLife;
        varying float vShade;
        void main() {
          if (aLife <= 0.001) {
            gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
            vLife = 0.0; vShade = 1.0;
            return;
          }
          float spd = length(aVel);
          vec3 fwd = spd > 0.05 ? aVel / spd : vec3(0.0, 1.0, 0.0);
          vec3 upRef = abs(fwd.y) < 0.92 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
          vec3 right = normalize(cross(upRef, fwd));
          vec3 up = cross(fwd, right);
          float thick = (0.026 + 0.022 * aLife) * aSize;
          float len = clamp(spd * 0.024, 0.12, 0.9) * aSize * (0.35 + 0.65 * aLife);
          vec3 world = aPos + right * (position.x * thick) + up * (position.y * thick) + fwd * (position.z * len);
          vLife = aLife;
          vShade = 0.85 + 0.15 * abs(normal.y);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(world, 1.0);
        }`,
      fragmentShader: `
        varying float vLife;
        varying float vShade;
        void main() {
          if (vLife <= 0.001) discard;
          // White-hot titanium core -> crisp orange -> glowing red ember
          vec3 ember = vec3(1.55, 0.28, 0.04);
          vec3 orange = vec3(2.3, 1.08, 0.18);
          vec3 core = vec3(2.6, 2.45, 1.85);
          vec3 col = vLife > 0.65
            ? mix(orange, core, (vLife - 0.65) / 0.35)
            : mix(ember, orange, vLife / 0.65);
          float alpha = smoothstep(0.0, 0.18, vLife);
          gl_FragColor = vec4(col * vShade, alpha);
        }`,
    });

    this.mesh = new THREE.Mesh(g, mat);
    this.mesh.frustumCulled = false;
    this.mesh.castShadow = false;
    this.mesh.receiveShadow = false;
    this.mesh.visible = false;
    this.setQuality('high');
  }

  setQuality(level) {
    const q = resolveVfxQuality(level);
    this.emitScale = q.sparks;
    this.budget = Math.max(32, Math.round(this.max * q.sparks));
    this.geom.instanceCount = this.budget;
    return this;
  }

  setEnabled(on) {
    this.enabled = !!on;
    if (!this.enabled) { this.clear(); this.mesh.visible = false; }
    return this;
  }

  clear() {
    this.life.fill(0);
    this.active = 0;
    this.aLife.needsUpdate = true;
    this.mesh.visible = false;
  }

  emit(x, y, z, vx, vy, vz, count = 4, intensity = 1, groundY = y - 0.05) {
    if (!this.enabled || count <= 0 || intensity <= 0.01) return;
    const n = Math.max(1, Math.round(count * this.emitScale));
    const bud = this.budget;
    for (let j = 0; j < n; j++) {
      const i = this.cursor = (this.cursor + 1) % bud;
      const i3 = i * 3;
      const spread = 1.4 + intensity * 2.2;
      this.pos[i3]     = x + (Math.random() - 0.5) * 0.16;
      this.pos[i3 + 1] = y + Math.random() * 0.06;
      this.pos[i3 + 2] = z + (Math.random() - 0.5) * 0.16;
      this.vel[i3]     = vx + (Math.random() - 0.5) * spread;
      this.vel[i3 + 1] = vy + (0.8 + Math.random() * 2.4) * (0.6 + 0.5 * intensity);
      this.vel[i3 + 2] = vz + (Math.random() - 0.5) * spread;
      const ml = (0.16 + Math.random() * 0.28) * (0.75 + 0.35 * intensity);
      this.maxLife[i] = ml;
      this.life[i] = 1.0;
      this.size[i] = (0.7 + Math.random() * 0.75) * (0.75 + 0.35 * intensity);
      this.groundY[i] = groundY;
    }
    this.active = bud;
    this.mesh.visible = true;
    this.aPos.needsUpdate = true;
    this.aVel.needsUpdate = true;
    this.aLife.needsUpdate = true;
    this.aSize.needsUpdate = true;
  }

  emitBottoming(x, y, z, vx, vz, intensity = 1, groundY = y) {
    const cnt = 3 + Math.round(intensity * 7);
    this.emit(x, y + 0.05, z, vx * 0.45, 0.7 + intensity * 1.4, vz * 0.45, cnt, intensity, groundY);
  }

  emitScrape(x, y, z, vx, vz, nx = 0, nz = 0, intensity = 1, groundY = y - 0.25) {
    const cnt = 4 + Math.round(intensity * 8);
    const kick = 2.5 + intensity * 3.0;
    this.emit(x, y, z, vx * 0.35 + nx * kick, 1.4 + intensity * 1.6, vz * 0.35 + nz * kick, cnt, intensity, groundY);
  }

  update(dt) {
    if (!this.enabled || this.active === 0) return;
    const cdt = dt > 0.05 ? 0.05 : dt;
    const bud = this.budget;
    const pos = this.pos, vel = this.vel, life = this.life, maxLife = this.maxLife, gy = this.groundY;
    const drag = Math.max(0, 1 - 1.35 * cdt);
    let alive = 0;
    for (let i = 0; i < bud; i++) {
      let l = life[i];
      if (l <= 0) continue;
      l -= cdt / maxLife[i];
      if (l <= 0) { life[i] = 0; continue; }
      const i3 = i * 3;
      let vx = vel[i3] * drag;
      let vy = vel[i3 + 1] - 18.5 * cdt;
      let vz = vel[i3 + 2] * drag;
      let px = pos[i3] + vx * cdt;
      let py = pos[i3 + 1] + vy * cdt;
      let pz = pos[i3 + 2] + vz * cdt;
      const floor = gy[i] + 0.025;
      if (py < floor) {
        py = floor;
        vy = Math.abs(vy) * 0.42 + 0.35;
        vx = vx * 0.76 + (Math.random() - 0.5) * 2.2;
        vz = vz * 0.76 + (Math.random() - 0.5) * 2.2;
        l *= 0.84;
      }
      pos[i3] = px; pos[i3 + 1] = py; pos[i3 + 2] = pz;
      vel[i3] = vx; vel[i3 + 1] = vy; vel[i3 + 2] = vz;
      life[i] = l;
      alive++;
    }
    this.active = alive;
    this.mesh.visible = alive > 0;
    this.aPos.needsUpdate = true;
    this.aVel.needsUpdate = true;
    this.aLife.needsUpdate = true;
  }
}
export function createSparks(opts) { return new Sparks(opts); }

// ---------------------------------------------------------------- blocky Minecraft tyre smoke (zero-GC instanced voxels)
export class TyreSmoke {
  constructor(opts = {}) {
    const max = this.max = opts.max ?? 260;
    this.budget = max;
    this.emitScale = 1;
    this.enabled = true;
    this.cursor = 0;
    this.active = 0;

    this.pos = new Float32Array(max * 3);
    this.vel = new Float32Array(max * 3);
    this.meta = new Float32Array(max * 4); // scale, alpha, rotY, rotX
    this.tint = new Float32Array(max * 3);
    this.life = new Float32Array(max);
    this.maxLife = new Float32Array(max);
    this.baseAlpha = new Float32Array(max);
    this.baseSize = new Float32Array(max);
    this.rotSpd = new Float32Array(max * 2);

    const base = new THREE.BoxGeometry(1, 1, 1);
    const g = this.geom = new THREE.InstancedBufferGeometry();
    g.index = base.index;
    g.attributes.position = base.attributes.position;
    g.attributes.normal = base.attributes.normal;
    g.instanceCount = max;

    this.aPos = new THREE.InstancedBufferAttribute(this.pos, 3).setUsage(THREE.DynamicDrawUsage);
    this.aMeta = new THREE.InstancedBufferAttribute(this.meta, 4).setUsage(THREE.DynamicDrawUsage);
    this.aTint = new THREE.InstancedBufferAttribute(this.tint, 3).setUsage(THREE.DynamicDrawUsage);
    g.setAttribute('aPos', this.aPos);
    g.setAttribute('aMeta', this.aMeta);
    g.setAttribute('aTint', this.aTint);

    const mat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: {
        uSunDir: fogU.uFogSun,
        uSunCol: fogU.uFogSunCol,
      },
      vertexShader: `
        attribute vec3 aPos;
        attribute vec4 aMeta;
        attribute vec3 aTint;
        varying vec3 vNormal;
        varying vec3 vTint;
        varying float vAlpha;
        void main() {
          float sc = aMeta.x;
          float al = aMeta.y;
          if (al <= 0.002 || sc <= 0.001) {
            gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
            vAlpha = 0.0; vNormal = vec3(0.0, 1.0, 0.0); vTint = aTint;
            return;
          }
          float cy = cos(aMeta.z), sy = sin(aMeta.z);
          float cx = cos(aMeta.w), sx = sin(aMeta.w);
          vec3 p = position * sc;
          // rotate X then Y
          vec3 p1 = vec3(p.x, p.y * cx - p.z * sx, p.y * sx + p.z * cx);
          vec3 p2 = vec3(p1.x * cy + p1.z * sy, p1.y, -p1.x * sy + p1.z * cy);
          vec3 n1 = vec3(normal.x, normal.y * cx - normal.z * sx, normal.y * sx + normal.z * cx);
          vNormal = normalize(vec3(n1.x * cy + n1.z * sy, n1.y, -n1.x * sy + n1.z * cy));
          vTint = aTint;
          vAlpha = al;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(aPos + p2, 1.0);
        }`,
      fragmentShader: `
        uniform vec3 uSunDir;
        uniform vec3 uSunCol;
        varying vec3 vNormal;
        varying vec3 vTint;
        varying float vAlpha;
        void main() {
          if (vAlpha <= 0.002) discard;
          vec3 sd = normalize(uSunDir + vec3(0.0, 0.001, 0.0));
          float ndl = max(dot(vNormal, sd), 0.0);
          float hemi = 0.72 + 0.28 * vNormal.y;
          vec3 col = vTint * (hemi * 0.78 + ndl * 0.34) + uSunCol * ndl * 0.1;
          gl_FragColor = vec4(col, vAlpha);
        }`,
    });

    this.mesh = new THREE.Mesh(g, mat);
    this.mesh.frustumCulled = false;
    this.mesh.castShadow = false;
    this.mesh.receiveShadow = false;
    this.mesh.visible = false;
    this.pts = this.mesh; // backwards-compatible alias for main.js
    this.setQuality('high');
  }

  setQuality(level) {
    const q = resolveVfxQuality(level);
    this.emitScale = q.smoke;
    this.budget = Math.max(36, Math.round(this.max * q.smoke));
    this.geom.instanceCount = this.budget;
    return this;
  }

  setEnabled(on) {
    this.enabled = !!on;
    if (!this.enabled) { this.clear(); this.mesh.visible = false; }
    return this;
  }

  clear() {
    this.life.fill(0);
    for (let i = 0; i < this.max; i++) this.meta[i * 4 + 1] = 0;
    this.active = 0;
    this.aMeta.needsUpdate = true;
    this.mesh.visible = false;
  }

  emit(x, y, z, vx, vz, a = 0.55, opts) {
    if (!this.enabled || a <= 0.01) return;
    // Scale emission probability cleanly on lower quality presets
    if (this.emitScale < 0.99 && Math.random() > this.emitScale) return;
    const i = this.cursor = (this.cursor + 1) % this.budget;
    const i3 = i * 3, i4 = i * 4, i2 = i * 2;
    const ml = (opts && opts.life) ? opts.life : (1.05 + Math.random() * 0.75);
    const sz = (opts && opts.size) ? opts.size : (0.28 + Math.random() * 0.18);
    const vy = (opts && opts.vy !== undefined) ? opts.vy : (0.55 + Math.random() * 0.75);

    this.pos[i3]     = x + (Math.random() - 0.5) * 0.22;
    this.pos[i3 + 1] = y + 0.18 + Math.random() * 0.08;
    this.pos[i3 + 2] = z + (Math.random() - 0.5) * 0.22;
    this.vel[i3]     = vx * 0.34 + (Math.random() - 0.5) * 1.4;
    this.vel[i3 + 1] = vy;
    this.vel[i3 + 2] = vz * 0.34 + (Math.random() - 0.5) * 1.4;

    this.life[i] = ml;
    this.maxLife[i] = ml;
    this.baseAlpha[i] = Math.min(0.68, a * 0.62);
    this.baseSize[i] = sz;
    this.meta[i4]     = sz;
    this.meta[i4 + 1] = this.baseAlpha[i] * 0.35;
    this.meta[i4 + 2] = Math.random() * 6.2831;
    this.meta[i4 + 3] = Math.random() * 6.2831;
    this.rotSpd[i2]     = (Math.random() - 0.5) * 1.8;
    this.rotSpd[i2 + 1] = (Math.random() - 0.5) * 1.4;

    const shade = 0.84 + Math.random() * 0.14;
    if (opts && opts.color) {
      this.tint[i3]     = opts.color[0] * shade;
      this.tint[i3 + 1] = opts.color[1] * shade;
      this.tint[i3 + 2] = opts.color[2] * shade;
    } else {
      this.tint[i3]     = 0.90 * shade;
      this.tint[i3 + 1] = 0.91 * shade;
      this.tint[i3 + 2] = 0.93 * shade;
    }

    this.active = this.budget;
    this.mesh.visible = true;
    this.aPos.needsUpdate = true;
    this.aMeta.needsUpdate = true;
    this.aTint.needsUpdate = true;
  }

  emitLockup(x, y, z, vx, vz, intensity = 0.7) {
    const n = intensity > 0.6 ? 2 : 1;
    for (let j = 0; j < n; j++) this.emit(x, y, z, vx, vz, Math.min(1, intensity * 0.9));
  }

  emitLaunch(x, y, z, vx, vz, intensity = 0.8) {
    const n = 2 + Math.round(intensity * 2);
    for (let j = 0; j < n; j++) {
      this.emit(x + (Math.random() - 0.5) * 0.35, y, z + (Math.random() - 0.5) * 0.35, vx * 0.5, vz * 0.5, Math.min(1, intensity));
    }
  }

  update(dt) {
    if (!this.enabled || this.active === 0) return;
    const cdt = dt > 0.05 ? 0.05 : dt;
    const bud = this.budget;
    const pos = this.pos, vel = this.vel, meta = this.meta, life = this.life, maxLife = this.maxLife;
    const baseA = this.baseAlpha, baseS = this.baseSize, rSpd = this.rotSpd;
    const drag = Math.max(0, 1 - 2.1 * cdt);
    let alive = 0;
    for (let i = 0; i < bud; i++) {
      let l = life[i];
      const i4 = i * 4;
      if (l <= 0) { meta[i4 + 1] = 0; continue; }
      l -= cdt;
      if (l <= 0) { life[i] = 0; meta[i4 + 1] = 0; continue; }
      life[i] = l;
      const i3 = i * 3, i2 = i * 2;
      vel[i3] *= drag;
      vel[i3 + 2] *= drag;
      vel[i3 + 1] *= Math.max(0, 1 - 0.65 * cdt);
      pos[i3]     += vel[i3] * cdt;
      pos[i3 + 1] += vel[i3 + 1] * cdt;
      pos[i3 + 2] += vel[i3 + 2] * cdt;

      const t = l / maxLife[i]; // 1 -> 0
      const age = 1 - t;        // 0 -> 1
      // Fast puff expansion early, soft dissipation toward end of life
      const fadeIn = age < 0.14 ? (age / 0.14) : 1.0;
      const fadeOut = t * t;
      meta[i4]     = baseS[i] * (1.0 + age * 2.85);
      meta[i4 + 1] = baseA[i] * fadeIn * fadeOut;
      meta[i4 + 2] += rSpd[i2] * cdt;
      meta[i4 + 3] += rSpd[i2 + 1] * cdt;
      alive++;
    }
    this.active = alive;
    this.mesh.visible = alive > 0;
    this.aPos.needsUpdate = true;
    this.aMeta.needsUpdate = true;
  }
}
export function createTyreSmoke(opts) { return new TyreSmoke(opts); }

// ---------------------------------------------------------------- persistent ring-buffer skidmarks (zero-GC)
export class SkidMarks {
  constructor(opts = {}) {
    const max = this.max = opts.max ?? 4000;
    this.budget = max;
    this.enabled = true;
    this.head = 0;
    this.count = 0;
    this.dirty = false;

    this.pos = new Float32Array(max * 4 * 3);
    this.alpha = new Float32Array(max * 4);
    this.uv = new Float32Array(max * 4 * 2);
    // Pre-fill quad UVs once (u across tyre width 0..1, v along segment)
    for (let i = 0; i < max; i++) {
      const o = i * 8;
      this.uv[o] = 0; this.uv[o + 1] = 0;
      this.uv[o + 2] = 1; this.uv[o + 3] = 0;
      this.uv[o + 4] = 1; this.uv[o + 5] = 1;
      this.uv[o + 6] = 0; this.uv[o + 7] = 1;
    }

    const idx = new Uint32Array(max * 6);
    for (let i = 0; i < max; i++) {
      const o = i * 6, v = i * 4;
      idx[o] = v; idx[o + 1] = v + 1; idx[o + 2] = v + 2;
      idx[o + 3] = v; idx[o + 4] = v + 2; idx[o + 5] = v + 3;
    }

    const g = this.geom = new THREE.BufferGeometry();
    this.aPos = new THREE.BufferAttribute(this.pos, 3).setUsage(THREE.DynamicDrawUsage);
    this.aAlpha = new THREE.BufferAttribute(this.alpha, 1).setUsage(THREE.DynamicDrawUsage);
    g.setAttribute('position', this.aPos);
    g.setAttribute('a', this.aAlpha);
    g.setAttribute('uv', new THREE.BufferAttribute(this.uv, 2));
    g.setIndex(new THREE.BufferAttribute(idx, 1));
    g.setDrawRange(0, 0);

    const mat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -2,
      vertexShader: `
        attribute float a;
        varying float vA;
        varying vec2 vUv;
        void main() {
          vA = a;
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }`,
      fragmentShader: `
        varying float vA;
        varying vec2 vUv;
        void main() {
          if (vA <= 0.005) discard;
          // Crisp tyre contact patch with subtle shoulder & tread groove contrast
          float edge = smoothstep(0.0, 0.14, vUv.x) * smoothstep(1.0, 0.86, vUv.x);
          float groove = 0.86 + 0.14 * step(0.18, fract(vUv.x * 3.0));
          gl_FragColor = vec4(0.028, 0.028, 0.034, vA * 0.56 * edge * groove);
        }`,
    });

    this.mesh = new THREE.Mesh(g, mat);
    this.mesh.frustumCulled = false;
    this.mesh.castShadow = false;
    this.mesh.receiveShadow = false;

    // Flat per-wheel trail state (4 wheels max, zero array allocations)
    this._lastPos = new Float32Array(4 * 3);
    this._lastRight = new Float32Array(4 * 2);
    this._lastAlpha = new Float32Array(4);
    this._lastValid = new Uint8Array(4);
    this.setQuality('high');
  }

  setQuality(level) {
    const q = resolveVfxQuality(level);
    const nextBudget = Math.max(600, Math.round(this.max * q.skids));
    if (nextBudget < this.budget) {
      this.head = this.head % nextBudget;
      if (this.count > nextBudget) this.count = nextBudget;
      this.geom.setDrawRange(0, this.count * 6);
    }
    this.budget = nextBudget;
    return this;
  }

  setEnabled(on) {
    this.enabled = !!on;
    this.mesh.visible = this.enabled;
    return this;
  }

  clear() {
    this.head = 0;
    this.count = 0;
    this.dirty = false;
    this._lastValid.fill(0);
    this.geom.setDrawRange(0, 0);
  }

  // Drop-in compatible with main.js: skid.add(wheelIdx, x, y, z, rx, rz, alpha, halfWidth)
  add(w, x, y, z, rx, rz, a, halfWidth = 0.185) {
    if (!this.enabled || w < 0 || w > 3) return;
    const w3 = w * 3, w2 = w * 2;
    if (a <= 0.005) {
      this._lastValid[w] = 0;
      return;
    }
    if (!this._lastValid[w]) {
      this._lastPos[w3] = x; this._lastPos[w3 + 1] = y; this._lastPos[w3 + 2] = z;
      this._lastRight[w2] = rx; this._lastRight[w2 + 1] = rz;
      this._lastAlpha[w] = a;
      this._lastValid[w] = 1;
      return;
    }
    const px = this._lastPos[w3], py = this._lastPos[w3 + 1], pz = this._lastPos[w3 + 2];
    const dx = x - px, dz = z - pz;
    const d2 = dx * dx + dz * dz;
    if (d2 < 0.2) return;
    // Break trail on teleport / respawn
    if (d2 > 36) {
      this._lastPos[w3] = x; this._lastPos[w3 + 1] = y; this._lastPos[w3 + 2] = z;
      this._lastRight[w2] = rx; this._lastRight[w2 + 1] = rz;
      this._lastAlpha[w] = a;
      return;
    }

    const prx = this._lastRight[w2] * halfWidth, prz = this._lastRight[w2 + 1] * halfWidth;
    const crx = rx * halfWidth, crz = rz * halfWidth;
    const pa = this._lastAlpha[w];

    const i = this.head;
    this.head = (this.head + 1) % this.budget;
    if (this.count < this.budget) {
      this.count++;
      this.geom.setDrawRange(0, this.count * 6);
    }

    const p = this.pos, o = i * 12;
    p[o]      = px - prx; p[o + 1]  = py; p[o + 2]  = pz - prz;
    p[o + 3]  = px + prx; p[o + 4]  = py; p[o + 5]  = pz + prz;
    p[o + 6]  = x + crx;  p[o + 7]  = y;  p[o + 8]  = z + crz;
    p[o + 9]  = x - crx;  p[o + 10] = y;  p[o + 11] = z - crz;

    const al = this.alpha, ao = i * 4;
    al[ao] = pa; al[ao + 1] = pa; al[ao + 2] = a; al[ao + 3] = a;

    this._lastPos[w3] = x; this._lastPos[w3 + 1] = y; this._lastPos[w3 + 2] = z;
    this._lastRight[w2] = rx; this._lastRight[w2 + 1] = rz;
    this._lastAlpha[w] = a;
    this.dirty = true;
  }

  update() {
    if (!this.dirty) return;
    this.aPos.needsUpdate = true;
    this.aAlpha.needsUpdate = true;
    this.dirty = false;
  }
}
export function createSkidMarks(opts) { return new SkidMarks(opts); }

// ---------------------------------------------------------------- biome ambient weather & atmosphere (zero-GC dual-layer points)
// Shape IDs: 0=pixel/glow orb, 1=tumbling petal/leaf, 2=translucent bubble ring, 3=wind dust streak, 4=sparkling crystal/snow, 5=dandelion/spray mote
const WEATHER_PRESETS = {
  snow:         { colA: [0.97, 0.99, 1.00], colB: [0.70, 0.94, 1.00], sizeA: 11,   sizeB: 9,    fall: 2.35,  windX: 2.2, windZ: 0.8,  sway: 1.05, opacity: 0.92, shapeA: 4, shapeB: 4, glowA: 0.18, glowB: 1.12, split: 0.68 },
  alpineSnow:   { colA: [0.98, 0.99, 1.00], colB: [0.78, 0.94, 1.00], sizeA: 11.5, sizeB: 9.5,  fall: 1.75,  windX: 2.1, windZ: 0.85, sway: 1.15, opacity: 0.92, shapeA: 4, shapeB: 4, glowA: 0.34, glowB: 1.32, split: 0.62 },
  petals:       { colA: [1.00, 0.62, 0.80], colB: [1.00, 0.88, 0.84], sizeA: 14,   sizeB: 15,   fall: 0.95,  windX: 2.6, windZ: 1.15, sway: 2.25, opacity: 0.96, shapeA: 1, shapeB: 1, glowA: 0.22, glowB: 0.34, split: 0.56 },
  embers:       { colA: [1.00, 0.64, 0.16], colB: [1.00, 0.26, 0.06], sizeA: 11,   sizeB: 9.5,  fall: -1.90, windX: 1.0, windZ: 0.45, sway: 1.25, opacity: 0.96, shapeA: 0, shapeB: 1, glowA: 1.55, glowB: 0.95, split: 0.60 },
  ash:          { colA: [1.00, 0.50, 0.14], colB: [0.34, 0.20, 0.16], sizeA: 9,    sizeB: 9,    fall: -1.25, windX: 0.8, windZ: 0.35, sway: 0.95, opacity: 0.90, shapeA: 0, shapeB: 1, glowA: 1.10, glowB: 0.00, split: 0.58 },
  dust:         { colA: [0.98, 0.90, 0.70], colB: [1.00, 0.92, 0.62], sizeA: 13,   sizeB: 8.5,  fall: 0.14,  windX: 4.4, windZ: 1.4,  sway: 0.75, opacity: 0.70, shapeA: 3, shapeB: 4, glowA: 0.24, glowB: 1.12, split: 0.48 },
  badlandsDust: { colA: [0.95, 0.64, 0.38], colB: [1.00, 0.84, 0.46], sizeA: 13,   sizeB: 8.5,  fall: 0.16,  windX: 4.2, windZ: 1.4,  sway: 0.75, opacity: 0.72, shapeA: 3, shapeB: 4, glowA: 0.22, glowB: 1.15, split: 0.48 },
  bubbles:      { colA: [0.88, 0.99, 1.00], colB: [0.32, 0.98, 1.00], sizeA: 13,   sizeB: 9.5,  fall: -2.45, windX: 0.45, windZ: 0.30, sway: 1.05, opacity: 0.84, shapeA: 2, shapeB: 4, glowA: 0.42, glowB: 1.25, split: 0.54 },
  fireflies:    { colA: [1.00, 0.92, 0.30], colB: [0.92, 0.96, 0.52], sizeA: 10.5, sizeB: 11,   fall: 0.22,  windX: 0.75, windZ: 0.38, sway: 1.75, opacity: 0.92, shapeA: 0, shapeB: 5, glowA: 1.45, glowB: 0.62, split: 0.54 },
  jungle:       { colA: [0.88, 1.00, 0.42], colB: [0.34, 0.80, 0.30], sizeA: 9,    sizeB: 12,   fall: 0.55,  windX: 0.9, windZ: 0.45, sway: 1.70, opacity: 0.88, shapeA: 0, shapeB: 1, glowA: 1.22, glowB: 0.00, split: 0.54 },
  taiga:        { colA: [1.00, 0.88, 0.42], colB: [0.96, 0.82, 0.44], sizeA: 9.5,  sizeB: 11,   fall: 0.28,  windX: 1.0, windZ: 0.45, sway: 1.55, opacity: 0.90, shapeA: 0, shapeB: 5, glowA: 1.32, glowB: 0.58, split: 0.52 },
  leaves:       { colA: [0.46, 0.76, 0.28], colB: [0.92, 0.84, 0.32], sizeA: 12,   sizeB: 8,    fall: 0.85,  windX: 1.1, windZ: 0.5,  sway: 1.55, opacity: 0.88, shapeA: 1, shapeB: 0, glowA: 0.00, glowB: 0.85, split: 0.60 },
  plains:       { colA: [1.00, 0.98, 0.88], colB: [1.00, 0.90, 0.42], sizeA: 11.5, sizeB: 8,    fall: 0.20,  windX: 2.2, windZ: 0.90, sway: 1.55, opacity: 0.82, shapeA: 5, shapeB: 0, glowA: 0.28, glowB: 0.96, split: 0.56 },
  meadow:       { colA: [1.00, 0.92, 0.56], colB: [1.00, 0.94, 0.34], sizeA: 10.5, sizeB: 9.5,  fall: 0.18,  windX: 1.35, windZ: 0.60, sway: 1.65, opacity: 0.88, shapeA: 5, shapeB: 0, glowA: 0.52, glowB: 1.38, split: 0.55 },
  seaSpray:     { colA: [0.88, 0.96, 1.00], colB: [1.00, 0.97, 0.88], sizeA: 9,    sizeB: 7,    fall: 0.35,  windX: 2.6, windZ: 1.0,  sway: 0.85, opacity: 0.62, shapeA: 5, shapeB: 4, glowA: 0.28, glowB: 0.96, split: 0.64 },
  mist:         { colA: [0.86, 0.94, 0.98], colB: [0.96, 0.98, 1.00], sizeA: 9,    sizeB: 7,    fall: 0.45,  windX: 2.2, windZ: 0.7,  sway: 0.70, opacity: 0.58, shapeA: 5, shapeB: 4, glowA: 0.20, glowB: 0.80, split: 0.64 },
  // Jeddah: glowing bioluminescent cyan sculk spores + warm golden-amber lush cave firefly/pollen motes
  sculk:        { colA: [0.04, 1.00, 0.95], colB: [1.00, 0.76, 0.20], sizeA: 10.5, sizeB: 11.5, fall: -0.28, windX: 0.26, windZ: 0.18, sway: 1.65, opacity: 0.96, shapeA: 0, shapeB: 0, glowA: 1.68, glowB: 1.78, split: 0.50 },
};

const BIOME_TO_WEATHER = {
  arctic: 'snow', tundra: 'snow',
  mexico: 'alpineSnow', peaks: 'alpineSnow',
  suzuka: 'petals', cherry: 'petals',
  vegas: 'embers', nether: 'embers',
  desert: 'dust',
  badlands: 'badlandsDust',
  miami: 'bubbles', ocean: 'bubbles',
  monza: 'fireflies', darkforest: 'fireflies',
  jungle: 'jungle',
  spa: 'taiga', taiga: 'taiga',
  plains: 'plains',
  forest: 'meadow', meadow: 'meadow',
  coast: 'seaSpray', shore: 'seaSpray',
  jeddah: 'sculk', deepdark: 'sculk', cave: 'sculk',
};

// Precomputed 64-entry sine LUT avoids thousands of Math.sin/Math.cos calls per frame in BiomeWeather
const _SIN_LUT = new Float32Array(64);
for (let _i = 0; _i < 64; _i++) _SIN_LUT[_i] = Math.sin((_i / 64) * Math.PI * 2);

export class BiomeWeather {
  constructor(opts = {}) {
    const max = this.max = opts.max ?? 1800;
    this.radius = opts.radius ?? 48;
    this.height = opts.height ?? 36;
    this.budget = max;
    this.enabled = true;
    this.kind = null;
    this.preset = null;
    this.time = 0;

    this.pos = new Float32Array(max * 3);
    this.vel = new Float32Array(max);
    this.seed = new Float32Array(max);

    const R = this.radius, H = this.height;
    for (let i = 0; i < max; i++) {
      this.pos[i * 3]     = (Math.random() - 0.5) * R * 2;
      this.pos[i * 3 + 1] = Math.random() * H;
      this.pos[i * 3 + 2] = (Math.random() - 0.5) * R * 2;
      this.vel[i] = 0.6 + Math.random() * 0.85;
      this.seed[i] = Math.random();
    }

    const g = this.geom = new THREE.BufferGeometry();
    this.aPos = new THREE.BufferAttribute(this.pos, 3).setUsage(THREE.DynamicDrawUsage);
    g.setAttribute('position', this.aPos);
    g.setAttribute('aSeed', new THREE.BufferAttribute(this.seed, 1));
    g.setDrawRange(0, max);

    this.uniforms = {
      uColA:    { value: new THREE.Color(1, 1, 1) },
      uColB:    { value: new THREE.Color(1, 1, 1) },
      uSize:    { value: 10.0 },
      uSizeB:   { value: 10.0 },
      uOpacity: { value: 0.85 },
      uShape:   { value: 0.0 },
      uShapeB:  { value: 0.0 },
      uGlow:    { value: 0.0 },
      uGlowB:   { value: 0.0 },
      uSplit:   { value: 0.6 },
      uTime:    { value: 0.0 },
    };

    const mat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: this.uniforms,
      vertexShader: `
        attribute float aSeed;
        uniform float uSize;
        uniform float uSizeB;
        uniform float uTime;
        uniform float uGlow;
        uniform float uGlowB;
        uniform float uSplit;
        varying float vSeed;
        varying float vFade;
        varying float vIsB;
        void main() {
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          float dist = -mv.z;
          // Early-cull particles behind camera or past fade horizon (skips >50% of point rasterization!)
          if (dist < 1.1 || dist > 48.0) {
            gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
            gl_PointSize = 0.0;
            vFade = 0.0; vSeed = 0.0; vIsB = 0.0;
            return;
          }
          float isB = step(uSplit, aSeed);
          float localSeed = isB > 0.5
            ? clamp((aSeed - uSplit) / max(1.0 - uSplit, 0.001), 0.0, 1.0)
            : clamp(aSeed / max(uSplit, 0.001), 0.0, 1.0);
          float baseSz = mix(uSize, uSizeB, isB);
          float sz = baseSz * (0.72 + 0.56 * localSeed) * (19.0 / dist);
          gl_PointSize = clamp(sz, 1.8, 22.0);
          vSeed = localSeed;
          vIsB = isB;
          float glw = mix(uGlow, uGlowB, isB);
          float pulse = glw > 0.45 ? (0.52 + 0.48 * sin(uTime * (3.2 + 2.2 * localSeed) + aSeed * 62.83)) : 1.0;
          vFade = (1.0 - smoothstep(24.0, 48.0, dist)) * smoothstep(1.2, 3.6, dist) * pulse;
          gl_Position = projectionMatrix * mv;
        }`,
      fragmentShader: `
        uniform vec3 uColA;
        uniform vec3 uColB;
        uniform float uOpacity;
        uniform float uShape;
        uniform float uShapeB;
        uniform float uGlow;
        uniform float uGlowB;
        uniform float uTime;
        varying float vSeed;
        varying float vFade;
        varying float vIsB;
        void main() {
          vec2 p = gl_PointCoord - 0.5;
          float sh = mix(uShape, uShapeB, vIsB);
          float glw = mix(uGlow, uGlowB, vIsB);
          float a = 1.0;
          if (sh > 4.5) {
            // Soft sunlit dandelion tuft / coastal sea-spray sparkle mote
            float d = length(p);
            float core = 1.0 - smoothstep(0.10, 0.24, d);
            float tuft = exp(-d * 5.2) * 0.65;
            float rays = (1.0 - smoothstep(0.05, 0.14, abs(p.x))) * (1.0 - smoothstep(0.18, 0.44, abs(p.y)))
                       + (1.0 - smoothstep(0.05, 0.14, abs(p.y))) * (1.0 - smoothstep(0.18, 0.44, abs(p.x)));
            a = clamp(core + tuft + rays * 0.35, 0.0, 1.0);
            if (a < 0.04) discard;
          } else if (sh > 3.5) {
            // Crisp sparkling 4-point ice crystal / alpine snowflake
            float ax = abs(p.x), ay = abs(p.y);
            float star = min(ax + ay * 2.2, ay + ax * 2.2);
            float core = 1.0 - smoothstep(0.24, 0.44, star);
            float center = 1.0 - smoothstep(0.14, 0.28, max(ax, ay));
            a = clamp(max(core, center) + exp(-length(p) * 5.5) * 0.45 * glw, 0.0, 1.0);
            if (a < 0.04) discard;
          } else if (sh > 2.5) {
            // Wind-swept sunlit dust streak (slanted horizontal sand/terracotta wisp)
            float ang = -0.18 + (vSeed - 0.5) * 0.14;
            float ca = cos(ang), sa = sin(ang);
            vec2 q = vec2(p.x * ca - p.y * sa, p.x * sa + p.y * ca);
            if (abs(q.y) > 0.14) discard;
            a = (1.0 - smoothstep(0.04, 0.14, abs(q.y))) * (1.0 - smoothstep(0.10, 0.48, abs(q.x)));
            if (a < 0.03) discard;
          } else if (sh > 1.5) {
            // Crisp translucent pixel bubble ring with sunlit specular rim
            float d = length(p);
            if (d > 0.46) discard;
            float rim = smoothstep(0.22, 0.34, d) * (1.0 - smoothstep(0.38, 0.46, d));
            float spec = 1.0 - smoothstep(0.06, 0.16, length(p - vec2(-0.14, -0.14)));
            a = clamp(rim * 0.92 + spec * 0.85 + 0.14 * (1.0 - smoothstep(0.0, 0.38, d)), 0.0, 1.0);
          } else if (sh > 0.5) {
            // Tumbling fluttering cherry petal / woodland leaf diamond
            float ang = uTime * (1.6 + vSeed * 2.2) + vSeed * 6.283;
            float ca = cos(ang), sa = sin(ang);
            vec2 q = vec2(p.x * ca - p.y * sa, p.x * sa + p.y * ca);
            float d = abs(q.x) * 1.15 + abs(q.y) * 1.65;
            if (d > 0.48) discard;
            a = 1.0 - smoothstep(0.34, 0.48, d);
          } else {
            // Crisp Minecraft square particle (+ soft emissive halo when glowing)
            float sq = max(abs(p.x), abs(p.y));
            if (glw > 0.35) {
              float core = 1.0 - smoothstep(0.16, 0.28, sq);
              float halo = exp(-length(p) * 5.0) * 0.78;
              a = clamp(core + halo, 0.0, 1.0);
              if (a < 0.03) discard;
            } else if (sq > 0.44) {
              discard;
            }
          }
          vec3 baseCol = mix(uColA, uColB, vIsB);
          // Slight natural brightness variation per particle
          vec3 col = baseCol * (0.88 + 0.24 * vSeed) * (1.0 + glw * 0.95);
          gl_FragColor = vec4(col, a * uOpacity * vFade);
        }`,
    });

    this.mesh = new THREE.Points(g, mat);
    this.mesh.frustumCulled = false;
    this.mesh.castShadow = false;
    this.mesh.receiveShadow = false;
    this.mesh.visible = false;
    this.p = this.mesh; // backwards-compatible alias for main.js
    this.setQuality('high');
  }

  setQuality(level) {
    const q = resolveVfxQuality(level);
    this.budget = Math.max(150, Math.round(this.max * q.weather));
    this.geom.setDrawRange(0, this.budget);
    return this;
  }

  setEnabled(on) {
    this.enabled = !!on;
    this.mesh.visible = this.enabled && !!this.kind;
    return this;
  }

  set(kind) {
    const p = kind ? WEATHER_PRESETS[kind] : null;
    this.kind = p ? kind : null;
    this.preset = p;
    this.mesh.visible = this.enabled && !!p;
    if (!p) return this;
    const u = this.uniforms;
    u.uColA.value.setRGB(p.colA[0], p.colA[1], p.colA[2]);
    u.uColB.value.setRGB(p.colB[0], p.colB[1], p.colB[2]);
    u.uSize.value = p.sizeA ?? p.size ?? 10;
    u.uSizeB.value = p.sizeB ?? p.sizeA ?? p.size ?? 10;
    u.uOpacity.value = p.opacity;
    u.uShape.value = p.shapeA ?? p.shape ?? 0;
    u.uShapeB.value = p.shapeB ?? p.shapeA ?? p.shape ?? 0;
    u.uGlow.value = p.glowA ?? p.glow ?? 0;
    u.uGlowB.value = p.glowB ?? p.glowA ?? p.glow ?? 0;
    u.uSplit.value = p.split ?? 0.6;
    return this;
  }

  setBiome(biomeKeyOrObj) {
    if (!biomeKeyOrObj) return this.set(null);
    const key = typeof biomeKeyOrObj === 'string'
      ? biomeKeyOrObj.toLowerCase()
      : ((biomeKeyOrObj.style || biomeKeyOrObj.key || '').toLowerCase());
    return this.set(BIOME_TO_WEATHER[key] || null);
  }

  update(dt, cx, cy, cz) {
    if (!this.enabled || !this.preset) return;
    const cdt = dt > 0.05 ? 0.05 : dt;
    this.time += cdt;
    this.uniforms.uTime.value = this.time;

    const p = this.preset;
    const bud = this.budget, R = this.radius, R2 = R * 2, H = this.height;
    const pos = this.pos, vel = this.vel;
    const fallDt = p.fall * cdt;
    const txBase = (this.time * 14.26) | 0;
    const tzBase = ((this.time * 11.20) | 0) + 16;
    const gust = this.kind === 'petals' ? (1.0 + 0.42 * _SIN_LUT[(txBase >> 2) & 63]) : 1.0;
    const wxDt = p.windX * gust * cdt;
    const wzDt = p.windZ * gust * cdt;
    const swayDt = p.sway * cdt;
    const minY = cy - 8, maxY = cy + H - 8;

    for (let i = 0; i < bud; i++) {
      const i3 = i * 3;
      const v = vel[i];
      let x = pos[i3]     + wxDt * v + _SIN_LUT[(txBase + (i * 4)) & 63] * swayDt;
      let y = pos[i3 + 1] - fallDt * v;
      let z = pos[i3 + 2] + wzDt * v + _SIN_LUT[(tzBase + (i * 5)) & 63] * swayDt;

      let rx = x - cx, rz = z - cz;
      if (rx > R || rx < -R) {
        if (rx > R2 || rx < -R2) rx = ((rx + R) % R2 + R2) % R2 - R;
        else rx = rx > R ? rx - R2 : rx + R2;
        x = cx + rx;
      }
      if (rz > R || rz < -R) {
        if (rz > R2 || rz < -R2) rz = ((rz + R) % R2 + R2) % R2 - R;
        else rz = rz > R ? rz - R2 : rz + R2;
        z = cz + rz;
      }
      if (y < minY || y > maxY) {
        let ry = y - minY;
        if (ry < -H || ry > H * 2) ry = ((ry % H) + H) % H;
        else ry = ry < 0 ? ry + H : ry - H;
        y = minY + ry;
      }

      pos[i3] = x; pos[i3 + 1] = y; pos[i3 + 2] = z;
    }
    if (this.aPos.clearUpdateRanges) {
      this.aPos.clearUpdateRanges();
      this.aPos.addUpdateRange(0, bud * 3);
    }
    this.aPos.needsUpdate = true;
  }
}
export function createBiomeWeather(opts) { return new BiomeWeather(opts); }

// ---------------------------------------------------------------- unified VFX manager
export class VFXManager {
  constructor(opts = {}) {
    this.group = new THREE.Group();
    this.sparks = new Sparks(opts.sparks);
    this.smoke = new TyreSmoke(opts.smoke);
    this.skids = new SkidMarks(opts.skids);
    this.weather = new BiomeWeather(opts.weather);
    this.group.add(this.skids.mesh, this.smoke.mesh, this.sparks.mesh, this.weather.mesh);
    if (opts.quality !== undefined) this.setQuality(opts.quality);
  }
  setQuality(level) {
    this.quality = resolveVfxQuality(level).key;
    this.sparks.setQuality(level);
    this.smoke.setQuality(level);
    this.skids.setQuality(level);
    this.weather.setQuality(level);
    return this;
  }
  setEnabled(on) {
    this.sparks.setEnabled(on);
    this.smoke.setEnabled(on);
    this.weather.setEnabled(on);
    return this;
  }
  setBiome(biomeKeyOrObj) {
    this.weather.setBiome(biomeKeyOrObj);
    return this;
  }
  clear() {
    this.sparks.clear();
    this.smoke.clear();
    this.skids.clear();
  }
  update(dt, cx = 0, cy = 0, cz = 0) {
    this.sparks.update(dt);
    this.smoke.update(dt);
    this.skids.update();
    this.weather.update(dt, cx, cy, cz);
  }
}
export function createVFX(opts) { return new VFXManager(opts); }
