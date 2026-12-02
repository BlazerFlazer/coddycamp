import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';

const mouse = { x: 0, y: 0 };

function useWindowMouse() {
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);
}

function makeCodeTexture() {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 320;
  const g = c.getContext('2d')!;
  const grd = g.createLinearGradient(0, 0, 512, 320);
  grd.addColorStop(0, '#0b1230'); grd.addColorStop(1, '#170b33');
  g.fillStyle = grd; g.fillRect(0, 0, 512, 320);
  g.fillStyle = '#1e293b'; g.fillRect(0, 0, 512, 34);
  ['#ef4444', '#f59e0b', '#22c55e'].forEach((col, i) => { g.fillStyle = col; g.beginPath(); g.arc(22 + i * 22, 17, 6, 0, Math.PI * 2); g.fill(); });
  g.font = '22px monospace';
  const lines: [string, string][] = [
    ['#c084fc', 'function orbit(kid) {'],
    ['#67e8f9', '  const idea = kid.imagine();'],
    ['#67e8f9', '  const app = build(idea);'],
    ['#fbbf24', '  while (!app.done) {'],
    ['#a5b4fc', '    app.test(); app.improve();'],
    ['#fbbf24', '  }'],
    ['#4ade80', '  return launch(app); // 🚀'],
    ['#c084fc', '}'],
  ];
  lines.forEach(([col, txt], i) => { g.fillStyle = col; g.fillText(txt, 20, 70 + i * 31); });
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function Planet() {
  const group = useRef<THREE.Group>(null);
  const wire = useRef<THREE.Mesh>(null);
  useFrame((_, dt) => {
    if (group.current) group.current.rotation.y += dt * 0.12;
    if (wire.current) wire.current.rotation.y -= dt * 0.05;
  });
  return (
    <group ref={group}>
      <mesh>
        <sphereGeometry args={[1.55, 64, 64]} />
        <meshStandardMaterial color="#1b1f5e" emissive="#2a1a7a" emissiveIntensity={0.55} roughness={0.35} metalness={0.4} />
      </mesh>
      <mesh ref={wire} scale={1.012}>
        <icosahedronGeometry args={[1.55, 3]} />
        <meshBasicMaterial color="#22d3ee" wireframe transparent opacity={0.22} />
      </mesh>
      {/* atmosphere */}
      <mesh scale={1.22}>
        <sphereGeometry args={[1.55, 48, 48]} />
        <meshBasicMaterial color="#6d5cff" transparent opacity={0.09} side={THREE.BackSide} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>
      <mesh rotation={[Math.PI / 2.3, 0.2, 0]}>
        <torusGeometry args={[2.45, 0.018, 16, 160]} />
        <meshBasicMaterial color="#22d3ee" transparent opacity={0.85} />
      </mesh>
      <mesh rotation={[Math.PI / 2.3, 0.2, 0]}>
        <torusGeometry args={[2.75, 0.008, 16, 160]} />
        <meshBasicMaterial color="#a78bfa" transparent opacity={0.6} />
      </mesh>
    </group>
  );
}

function Orbiter({ radius, speed, offset, tilt, children }: { radius: number; speed: number; offset: number; tilt: number; children: React.ReactNode }) {
  const ref = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime * speed + offset;
    if (!ref.current) return;
    ref.current.position.set(Math.cos(t) * radius, Math.sin(t) * radius * tilt, Math.sin(t) * radius * 0.6);
    ref.current.rotation.x += 0.01;
    ref.current.rotation.y += 0.013;
  });
  return <group ref={ref}>{children}</group>;
}

function Monitor() {
  const ref = useRef<THREE.Group>(null);
  const tex = useMemo(makeCodeTexture, []);
  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.elapsedTime;
    ref.current.position.y = 1.35 + Math.sin(t * 0.8) * 0.12;
    ref.current.rotation.y = -0.45 + Math.sin(t * 0.4) * 0.08;
  });
  return (
    <group ref={ref} position={[2.6, 1.35, 0.4]}>
      <mesh>
        <boxGeometry args={[1.7, 1.08, 0.06]} />
        <meshStandardMaterial color="#0f172a" metalness={0.6} roughness={0.3} />
      </mesh>
      <mesh position={[0, 0, 0.035]}>
        <planeGeometry args={[1.6, 1]} />
        <meshBasicMaterial map={tex} toneMapped={false} />
      </mesh>
    </group>
  );
}

function Particles({ count = 1400 }) {
  const ref = useRef<THREE.Points>(null);
  const geo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const a = new THREE.Color('#22d3ee'), b = new THREE.Color('#a78bfa');
    for (let i = 0; i < count; i++) {
      const r = 4 + Math.random() * 10;
      const th = Math.random() * Math.PI * 2;
      const ph = Math.acos(2 * Math.random() - 1);
      pos.set([r * Math.sin(ph) * Math.cos(th), r * Math.sin(ph) * Math.sin(th) * 0.6, r * Math.cos(ph) - 3], i * 3);
      const c = a.clone().lerp(b, Math.random());
      col.set([c.r, c.g, c.b], i * 3);
    }
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    return g;
  }, [count]);
  useFrame((_, dt) => { if (ref.current) ref.current.rotation.y += dt * 0.02; });
  return (
    <points ref={ref} geometry={geo}>
      <pointsMaterial size={0.045} vertexColors transparent opacity={0.85} sizeAttenuation depthWrite={false} blending={THREE.AdditiveBlending} />
    </points>
  );
}

function Rig({ reduced }: { reduced: boolean }) {
  const { camera, size } = useThree();
  const root = useRef<THREE.Group>(null);
  useFrame(() => {
    const k = reduced ? 0 : 1;
    const aspect = size.width / size.height;
    const narrow = aspect < 1;
    const baseX = narrow ? 1.2 : 0;
    camera.position.x += (baseX + mouse.x * 0.9 * k - camera.position.x) * 0.04;
    camera.position.y += (mouse.y * 0.6 * k + 0.2 - camera.position.y) * 0.04;
    // drift scene with scroll for depth; pull back on portrait screens so the planet fits
    const sy = window.scrollY / window.innerHeight;
    camera.position.z = (narrow ? 8 / Math.max(aspect, 0.55) : 8) + sy * 2.5;
    camera.lookAt(narrow ? 1.2 : 0.6, 0, 0);
    if (root.current) root.current.rotation.z = mouse.x * 0.05 * k;
  });
  return <group ref={root} />;
}

export default function HeroScene({ reduced }: { reduced: boolean }) {
  useWindowMouse();
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0.2, 8], fov: 45 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      frameloop={reduced ? 'demand' : 'always'}
      aria-hidden
    >
      <ambientLight intensity={0.35} />
      <pointLight position={[5, 4, 5]} intensity={60} color="#22d3ee" />
      <pointLight position={[-5, -2, 3]} intensity={40} color="#8b5cf6" />
      <Rig reduced={reduced} />
      <group position={[1.2, -0.1, 0]}>
        <Planet />
        <Orbiter radius={3.1} speed={0.35} offset={0} tilt={0.35}>
          <mesh><boxGeometry args={[0.38, 0.38, 0.38]} /><meshStandardMaterial color="#22d3ee" emissive="#0e7490" emissiveIntensity={0.6} metalness={0.3} roughness={0.2} /></mesh>
        </Orbiter>
        <Orbiter radius={3.4} speed={0.28} offset={2.1} tilt={-0.3}>
          <mesh><torusGeometry args={[0.24, 0.09, 16, 6]} /><meshStandardMaterial color="#f59e0b" emissive="#b45309" emissiveIntensity={0.5} metalness={0.6} roughness={0.3} /></mesh>
        </Orbiter>
        <Orbiter radius={2.9} speed={0.42} offset={4.2} tilt={0.5}>
          <mesh><octahedronGeometry args={[0.3]} /><meshStandardMaterial color="#ec4899" emissive="#9d174d" emissiveIntensity={0.6} roughness={0.2} /></mesh>
        </Orbiter>
        <Orbiter radius={3.7} speed={0.22} offset={5.5} tilt={0.2}>
          <mesh><coneGeometry args={[0.24, 0.42, 4]} /><meshStandardMaterial color="#a78bfa" emissive="#6d28d9" emissiveIntensity={0.6} roughness={0.25} /></mesh>
        </Orbiter>
        <Monitor />
      </group>
      <Particles count={reduced ? 500 : 1400} />
    </Canvas>
  );
}
