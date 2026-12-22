import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

type InspectionMode = 'enamel' | 'endodontic' | 'implant';

function detectSoftwareWebGL(): { supported: boolean; isSoftware: boolean } {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return { supported: false, isSoftware: true };
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    const isSoftware = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    return { supported: true, isSoftware };
  } catch {
    return { supported: false, isSoftware: true };
  }
}

function createMolarCrownGeometry(): THREE.BufferGeometry {
  const geo = new THREE.SphereGeometry(1, 64, 48);
  const pos = geo.attributes.position;
  const v = new THREE.Vector3();

  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const x = v.x;
    const y = v.y;
    const z = v.z;

    const angle = Math.atan2(z, x);
    const horizR = Math.sqrt(x * x + z * z);

    // Slightly rounded square molar cross-section
    const squareFactor = 1 + 0.095 * Math.cos(4 * angle + Math.PI / 4);
    let nx = x * squareFactor * 1.05;
    let nz = z * squareFactor * 0.98;
    let ny = y * 0.95;

    // Taper smoothly toward cervical neck (y < 0)
    if (ny < 0) {
      const neckTaper = 1 - Math.abs(ny) * 0.24;
      nx *= neckTaper;
      nz *= neckTaper;
      ny *= 0.72;
    }

    // Sculpt 4 anatomical cusps and central occlusal fossa on top (y > 0.2)
    if (ny > 0.15) {
      const t = Math.min(1, (ny - 0.15) / 0.85);
      const cuspWave =
        Math.pow(Math.max(0, Math.cos(2 * angle - Math.PI / 2)), 1.6) * 0.14 +
        Math.pow(Math.max(0, Math.sin(2 * angle)), 1.6) * 0.11;
      const centerDip = Math.exp(-horizR * horizR * 4.5) * 0.22;
      const grooveX = Math.exp(-Math.abs(x) * 6) * 0.05 * horizR;
      const grooveZ = Math.exp(-Math.abs(z) * 6) * 0.05 * horizR;
      ny = ny * 0.86 + t * (cuspWave - centerDip - grooveX - grooveZ);
    }

    pos.setXYZ(i, nx, ny + 0.42, nz);
  }

  geo.computeVertexNormals();
  return geo;
}

function createRootGeometry(
  curvePoints: THREE.Vector3[],
  radiusStart: number,
  radiusEnd: number,
): THREE.BufferGeometry {
  const curve = new THREE.CatmullRomCurve3(curvePoints);
  const radialSegments = 20;
  const tubularSegments = 28;
  const geo = new THREE.TubeGeometry(curve, tubularSegments, 1, radialSegments, false);
  const pos = geo.attributes.position;
  const frames = curve.computeFrenetFrames(tubularSegments, false);

  const P = new THREE.Vector3();
  const N = new THREE.Vector3();
  const B = new THREE.Vector3();

  for (let i = 0; i <= tubularSegments; i++) {
    const t = i / tubularSegments;
    const radius = THREE.MathUtils.lerp(radiusStart, radiusEnd, Math.pow(t, 0.85));
    curve.getPointAt(t, P);
    N.copy(frames.normals[i]);
    B.copy(frames.binormals[i]);

    for (let j = 0; j <= radialSegments; j++) {
      const idx = i * (radialSegments + 1) + j;
      const theta = (j / radialSegments) * Math.PI * 2;
      const sin = Math.sin(theta);
      const cos = -Math.cos(theta);
      const vx = P.x + radius * (cos * N.x + sin * B.x);
      const vy = P.y + radius * (cos * N.y + sin * B.y);
      const vz = P.z + radius * (cos * N.z + sin * B.z);
      pos.setXYZ(idx, vx, vy, vz);
    }
  }

  geo.computeVertexNormals();
  return geo;
}

function StudioEnvironment() {
  const { gl, scene } = useThree();

  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    pmrem.dispose();

    return () => {
      envTex.dispose();
      scene.environment = null;
    };
  }, [gl, scene]);

  return null;
}

function ToothAssembly({
  mode,
  reducedMotion,
  pointerRef,
}: {
  mode: InspectionMode;
  reducedMotion: boolean;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const particlesRef = useRef<THREE.Points>(null);

  const crownGeo = useMemo(() => createMolarCrownGeometry(), []);

  const rootsGeo = useMemo(() => {
    const r1 = createRootGeometry(
      [
        new THREE.Vector3(-0.34, 0.05, 0.25),
        new THREE.Vector3(-0.42, -0.55, 0.28),
        new THREE.Vector3(-0.36, -1.18, 0.18),
        new THREE.Vector3(-0.26, -1.52, 0.08),
      ],
      0.34,
      0.04,
    );
    const r2 = createRootGeometry(
      [
        new THREE.Vector3(0.36, 0.05, 0.22),
        new THREE.Vector3(0.45, -0.52, 0.24),
        new THREE.Vector3(0.41, -1.14, 0.14),
        new THREE.Vector3(0.3, -1.48, 0.05),
      ],
      0.33,
      0.04,
    );
    const r3 = createRootGeometry(
      [
        new THREE.Vector3(0.0, 0.08, -0.34),
        new THREE.Vector3(0.02, -0.58, -0.44),
        new THREE.Vector3(-0.02, -1.24, -0.32),
        new THREE.Vector3(-0.05, -1.62, -0.18),
      ],
      0.38,
      0.045,
    );
    return [r1, r2, r3];
  }, []);

  const pulpGeo = useMemo(() => {
    return createRootGeometry(
      [
        new THREE.Vector3(0, 0.56, 0),
        new THREE.Vector3(0, 0.12, 0),
        new THREE.Vector3(-0.28, -0.65, 0.18),
        new THREE.Vector3(-0.26, -1.35, 0.1),
      ],
      0.24,
      0.025,
    );
  }, []);

  const particlePositions = useMemo(() => {
    const count = 42;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const radius = 1.9 + (i % 5) * 0.28;
      const theta = (i / count) * Math.PI * 2;
      const y = ((i * 7) % 19) / 19 * 2.8 - 1.4;
      arr[i * 3] = Math.cos(theta) * radius;
      arr[i * 3 + 1] = y;
      arr[i * 3 + 2] = Math.sin(theta) * radius;
    }
    return arr;
  }, []);

  useEffect(() => {
    return () => {
      crownGeo.dispose();
      rootsGeo.forEach((g) => g.dispose());
      pulpGeo.dispose();
    };
  }, [crownGeo, rootsGeo, pulpGeo]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();

    if (groupRef.current) {
      if (!reducedMotion) {
        groupRef.current.rotation.y += dt * 0.36;
        groupRef.current.position.y = Math.sin(t * 1.15) * 0.09;
      }
      const targetRotX = pointerRef.current.y * 0.18;
      const targetRotZ = -pointerRef.current.x * 0.12;
      groupRef.current.rotation.x = THREE.MathUtils.damp(
        groupRef.current.rotation.x,
        targetRotX,
        4.5,
        dt,
      );
      groupRef.current.rotation.z = THREE.MathUtils.damp(
        groupRef.current.rotation.z,
        targetRotZ,
        4.5,
        dt,
      );
    }

    if (ringRef.current && !reducedMotion) {
      ringRef.current.rotation.z = t * 0.4;
      ringRef.current.rotation.x = Math.PI * 0.42 + Math.sin(t * 0.7) * 0.08;
    }

    if (particlesRef.current && !reducedMotion) {
      particlesRef.current.rotation.y = -t * 0.08;
    }
  });

  const isXray = mode === 'endodontic';
  const isImplant = mode === 'implant';

  return (
    <>
      <group ref={groupRef} scale={0.94} position={[0, 0.1, 0]}>
        {/* Primary Enamel Crown */}
        <mesh geometry={crownGeo} castShadow receiveShadow>
          <meshPhysicalMaterial
            color={isXray ? '#CBEAF6' : '#F8FBFE'}
            roughness={isXray ? 0.2 : 0.14}
            metalness={0.02}
            clearcoat={1}
            clearcoatRoughness={0.08}
            sheen={0.35}
            sheenColor="#8DD9E8"
            transparent={isXray}
            opacity={isXray ? 0.46 : 1}
            depthWrite={!isXray}
          />
        </mesh>

        {/* Cervical Collar Ring */}
        <mesh position={[0, -0.02, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.76, 0.045, 16, 48]} />
          <meshStandardMaterial
            color={isImplant ? '#247BA0' : '#EBF3FA'}
            roughness={isImplant ? 0.25 : 0.35}
            metalness={isImplant ? 0.85 : 0.05}
          />
        </mesh>

        {/* Anatomical Roots or Titanium Implant Fixture */}
        {!isImplant ? (
          <group>
            {rootsGeo.map((geo, idx) => (
              <mesh key={idx} geometry={geo} castShadow>
                <meshPhysicalMaterial
                  color={isXray ? '#9EDAF0' : '#EFECE6'}
                  roughness={0.32}
                  metalness={0.04}
                  clearcoat={0.3}
                  transparent={isXray}
                  opacity={isXray ? 0.38 : 1}
                  depthWrite={!isXray}
                />
              </mesh>
            ))}
          </group>
        ) : (
          <group position={[0, -0.05, 0]}>
            {/* Titanium Abutment */}
            <mesh position={[0, -0.18, 0]}>
              <cylinderGeometry args={[0.36, 0.3, 0.38, 32]} />
              <meshStandardMaterial color="#94A3B8" metalness={0.92} roughness={0.18} />
            </mesh>
            {/* Threaded Implant Body */}
            <mesh position={[0, -0.82, 0]}>
              <cylinderGeometry args={[0.3, 0.21, 0.96, 32]} />
              <meshStandardMaterial color="#247BA0" metalness={0.88} roughness={0.24} />
            </mesh>
            {[-0.48, -0.64, -0.8, -0.96, -1.12].map((yPos) => (
              <mesh key={yPos} position={[0, yPos, 0]} rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry args={[0.28 + (yPos + 0.48) * 0.08, 0.032, 12, 32]} />
                <meshStandardMaterial color="#8DD9E8" metalness={0.85} roughness={0.2} />
              </mesh>
            ))}
          </group>
        )}

        {/* Inner Pulp & Canal Network (highlighted in Endodontic view) */}
        {isXray && (
          <group>
            <mesh position={[0, 0.45, 0]}>
              <sphereGeometry args={[0.34, 24, 24]} />
              <meshStandardMaterial
                color="#247BA0"
                emissive="#247BA0"
                emissiveIntensity={0.65}
                roughness={0.2}
              />
            </mesh>
            <mesh geometry={pulpGeo}>
              <meshStandardMaterial
                color="#8DD9E8"
                emissive="#247BA0"
                emissiveIntensity={0.55}
                roughness={0.25}
              />
            </mesh>
          </group>
        )}
      </group>

      {/* Subtle Orbital Diagnostic Halo */}
      <mesh ref={ringRef} position={[0, 0.12, 0]} rotation={[Math.PI * 0.42, 0, 0]}>
        <torusGeometry args={[1.68, 0.012, 12, 84]} />
        <meshStandardMaterial
          color="#8DD9E8"
          emissive="#247BA0"
          emissiveIntensity={0.25}
          transparent
          opacity={0.55}
        />
      </mesh>

      {/* Floating Micro Particles */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[particlePositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#247BA0"
          size={0.045}
          transparent
          opacity={0.45}
          sizeAttenuation
        />
      </points>
    </>
  );
}

function ToothSvgFallback() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
      <svg viewBox="0 0 240 240" className="w-56 h-56 drop-shadow-sm" fill="none" aria-hidden="true">
        <circle cx="120" cy="120" r="96" fill="#FFFFFF" stroke="#DCEAF5" strokeWidth="1.5" />
        <circle cx="120" cy="120" r="76" stroke="#8DD9E8" strokeWidth="1.2" strokeDasharray="5 5" />
        <path
          d="M78 88C78 65 96 58 120 66C144 58 162 65 162 88C162 110 150 124 146 148L140 184C139 190 132 190 130 183L120 148L110 183C108 190 101 190 100 184L94 148C90 124 78 110 78 88Z"
          fill="#FFFFFF"
          stroke="#102A43"
          strokeWidth="3"
        />
        <path d="M98 86C106 78 115 79 120 83" stroke="#8DD9E8" strokeWidth="3" strokeLinecap="round" />
      </svg>
      <p className="mt-3 text-xs text-[#64748B]">Interactive 3D Molar Anatomy Preview</p>
    </div>
  );
}

export function HeroToothCanvas() {
  const [mode, setMode] = useState<InspectionMode>('enamel');
  const [glInfo, setGlInfo] = useState<{ supported: boolean; isSoftware: boolean }>({
    supported: true,
    isSoftware: false,
  });
  const [contextLost, setContextLost] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const pointerRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    setGlInfo(detectSoftwareWebGL());
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    pointerRef.current = {
      x: THREE.MathUtils.clamp(nx, -1, 1),
      y: THREE.MathUtils.clamp(ny, -1, 1),
    };
  };

  const handlePointerLeave = () => {
    pointerRef.current = { x: 0, y: 0 };
  };

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative w-full h-[380px] sm:h-[440px] lg:h-[520px] rounded-2xl bg-gradient-to-br from-[#F3F8FC] via-[#FFFFFF] to-[#E6F3FA] border border-[#DCEAF5] overflow-hidden"
    >
      {!glInfo.supported || contextLost ? (
        <ToothSvgFallback />
      ) : (
        <Canvas
          shadows={!glInfo.isSoftware}
          dpr={glInfo.isSoftware ? 1 : [1, 1.8]}
          camera={{ position: [0, 0.35, 4.4], fov: 38 }}
          gl={{
            antialias: !glInfo.isSoftware,
            alpha: true,
            powerPreference: 'high-performance',
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.08,
          }}
          onCreated={({ gl }) => {
            const canvas = gl.domElement;
            canvas.addEventListener('webglcontextlost', (e) => {
              e.preventDefault();
              setContextLost(true);
            });
            canvas.addEventListener('webglcontextrestored', () => {
              setContextLost(false);
            });
          }}
          aria-label="Interactive 3D anatomical tooth model"
        >
          <StudioEnvironment />
          <hemisphereLight args={['#E6F4FA', '#D9E6F2', 0.7]} />
          <directionalLight
            position={[4, 6, 5]}
            intensity={1.7}
            color="#FFFDF9"
            castShadow={!glInfo.isSoftware}
          />
          <directionalLight position={[-4, 2, -3]} intensity={0.95} color="#8DD9E8" />
          <ToothAssembly
            mode={mode}
            reducedMotion={reducedMotion}
            pointerRef={pointerRef}
          />
        </Canvas>
      )}

      {/* Subtle Bottom-Center Interactive View Selector (No Backdrop-Blur Over WebGL) */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 flex items-center gap-1 p-1 rounded-xl bg-white/95 border border-[#DCEAF5] shadow-sm">
        {(
          [
            { id: 'enamel', label: 'Enamel Anatomy' },
            { id: 'endodontic', label: 'Root & Canal' },
            { id: 'implant', label: 'Implant Fit' },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setMode(tab.id)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
              mode === tab.id
                ? 'bg-[#102A43] text-white'
                : 'text-[#64748B] hover:text-[#102A43]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
    </div>
  );
}
