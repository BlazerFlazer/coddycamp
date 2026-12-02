/**
 * Reference-based 3D reconstruction of a CoddyCamp building.
 * Source photo: /cc/gallery/g14.webp (official site). Proportions are
 * estimated from that single photo; the interior is CONCEPTUAL (inspired by
 * the official interior photos g1, g8, g12). See src/data/verified.ts.
 */
import { useFrame } from '@react-three/fiber';
import { useLayoutEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { FontLoader } from 'three/examples/jsm/loaders/FontLoader.js';
import { TextGeometry } from 'three/examples/jsm/geometries/TextGeometry.js';
import fontJson from 'three/examples/fonts/helvetiker_bold.typeface.json';
import { BRAND, stair } from './stairShared';

const font = new FontLoader().parse(fontJson as unknown as Parameters<FontLoader['parse']>[0]);

/** Building metrics (metres, estimated). Front facade plane is z = B.front. */
export const B = {
  front: 14, half: 13, ground: 4.4, band1: 5.4, f2top: 8.6, band2: 9.4, f3top: 12.6, top: 14.8,
  doorX: 6, doorW: 3.2,
};
const RED = '#D9262B';
const PANEL = '#34383f';
const PANEL2 = '#2a2d33';

/* ---------- helpers ---------- */
function canvasTex(w: number, h: number, draw: (g: CanvasRenderingContext2D) => void) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  draw(c.getContext('2d')!);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

function drawMark(g: CanvasRenderingContext2D, x: number, y: number, s: number, color: string) {
  // approximation of the CoddyCamp chevron mark
  g.fillStyle = color;
  g.beginPath();
  g.moveTo(x + 0.45 * s, y); g.lineTo(x + 0.95 * s, y); g.lineTo(x + 1.35 * s, y + 0.4 * s); g.lineTo(x + 0.75 * s, y + 1.0 * s);
  g.lineTo(x + 0.25 * s, y + 1.0 * s); g.lineTo(x + 0.85 * s, y + 0.4 * s); g.closePath(); g.fill();
  g.beginPath();
  g.moveTo(x + 0.6 * s, y + 0.62 * s); g.lineTo(x + 1.1 * s, y + 0.62 * s); g.lineTo(x + 0.5 * s, y + 1.22 * s); g.lineTo(x + 0.9 * s, y + 1.62 * s);
  g.lineTo(x + 0.4 * s, y + 1.62 * s); g.lineTo(x, y + 1.22 * s); g.closePath(); g.fill();
}

export function markShape() {
  const s = new THREE.Shape();
  s.moveTo(0.45, 0); s.lineTo(0.95, 0); s.lineTo(1.35, -0.4); s.lineTo(0.75, -1.0); s.lineTo(0.25, -1.0); s.lineTo(0.85, -0.4); s.closePath();
  const s2 = new THREE.Shape();
  s2.moveTo(0.6, -0.62); s2.lineTo(1.1, -0.62); s2.lineTo(0.5, -1.22); s2.lineTo(0.9, -1.62); s2.lineTo(0.4, -1.62); s2.lineTo(0, -1.22); s2.closePath();
  return [s, s2];
}

function Text3D({ text, size, depth = 0.12, color, position, emissive = 0.15, anchor = 'center' }: { text: string; size: number; depth?: number; color: string; position: [number, number, number]; emissive?: number; anchor?: 'center' | 'left' }) {
  const geo = useMemo(() => {
    const g = new TextGeometry(text, { font, size, depth, curveSegments: 5, bevelEnabled: true, bevelThickness: 0.015, bevelSize: 0.012, bevelSegments: 2 });
    g.computeBoundingBox();
    const bb = g.boundingBox!;
    g.translate(anchor === 'center' ? -(bb.max.x + bb.min.x) / 2 : 0, -(bb.max.y + bb.min.y) / 2, 0);
    return g;
  }, [text, size, depth, anchor]);
  return (
    <mesh geometry={geo} position={position} castShadow>
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={emissive} roughness={0.35} metalness={0.2} />
    </mesh>
  );
}

function Box({ p, s, c, r = 0.6, m = 0, e, ei = 0, cast = true, receive = true }: { p: [number, number, number]; s: [number, number, number]; c: string; r?: number; m?: number; e?: string; ei?: number; cast?: boolean; receive?: boolean }) {
  return (
    <mesh position={p} castShadow={cast} receiveShadow={receive}>
      <boxGeometry args={s} />
      <meshStandardMaterial color={c} roughness={r} metalness={m} emissive={e ?? '#000'} emissiveIntensity={ei} />
    </mesh>
  );
}

/* ---------- facade parts ---------- */
const panelTex = () => canvasTex(512, 256, (g) => {
  g.fillStyle = PANEL; g.fillRect(0, 0, 512, 256);
  g.strokeStyle = 'rgba(0,0,0,.45)'; g.lineWidth = 3;
  for (let x = 0; x <= 512; x += 128) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 256); g.stroke(); }
  g.beginPath(); g.moveTo(0, 128); g.lineTo(512, 128); g.stroke();
  const grd = g.createLinearGradient(0, 0, 0, 256); grd.addColorStop(0, 'rgba(255,255,255,.06)'); grd.addColorStop(1, 'rgba(0,0,0,.1)');
  g.fillStyle = grd; g.fillRect(0, 0, 512, 256);
});

const shutterTex = () => canvasTex(256, 256, (g) => {
  g.fillStyle = '#8d939b'; g.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 8) { g.fillStyle = y % 16 ? 'rgba(0,0,0,.16)' : 'rgba(255,255,255,.12)'; g.fillRect(0, y, 256, 3); }
});

const signTex = () => canvasTex(1024, 256, (g) => {
  g.fillStyle = BRAND.orange; g.fillRect(0, 0, 1024, 256);
  drawMark(g, 70, 46, 100, '#ffffff');
  g.fillStyle = '#fff'; g.font = 'bold 118px Arial, sans-serif'; g.textBaseline = 'middle';
  g.fillText('CoddyCamp', 250, 108);
  g.font = '600 44px Arial, sans-serif';
  g.fillText('I T   A C A D E M Y', 420, 205);
});

function GlassFloor({ y0, y1, lit }: { y0: number; y1: number; lit: number }) {
  // curtain wall: 3 bays split by panel columns, mullions, glass, and a lit room behind
  const h = y1 - y0;
  const bays = [[-11.4, -4.4], [-3.6, 3.6], [4.4, 11.4]];
  const mullions = useMemo(() => {
    const out: number[] = [];
    bays.forEach(([a, b]) => { for (let i = 0; i <= 4; i++) out.push(a + ((b - a) * i) / 4); });
    return out;
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const mref = useRef<THREE.InstancedMesh>(null);
  useLayoutEffect(() => {
    const m = new THREE.Matrix4();
    mullions.forEach((x, i) => { m.makeTranslation(x, y0 + h / 2, B.front - 0.02); mref.current!.setMatrixAt(i, m); });
    mref.current!.instanceMatrix.needsUpdate = true;
  }, [mullions, y0, h]);
  const lights = useMemo(() => {
    const out: { p: [number, number, number]; s: [number, number, number]; r: number }[] = [];
    for (let i = 0; i < 7; i++) out.push({ p: [-10 + i * 3.4, y1 - 0.12, B.front - 0.9], s: [2.6, 0.04, 0.06], r: (i % 3 === 1 ? 0.6 : 0) });
    return out;
  }, [y1]);
  return (
    <group>
      {/* columns between bays + ends */}
      {[-12.4, -4, 4, 12.4].map((x) => <Box key={x} p={[x, y0 + h / 2, B.front]} s={[x === -12.4 || x === 12.4 ? 1.2 : 0.8, h, 0.3]} c={PANEL} r={0.45} m={0.3} />)}
      <instancedMesh ref={mref} args={[undefined, undefined, mullions.length]} castShadow>
        <boxGeometry args={[0.08, h, 0.14]} />
        <meshStandardMaterial color="#1c1e22" roughness={0.4} metalness={0.6} />
      </instancedMesh>
      <Box p={[0, y0 + h * 0.72, B.front - 0.02]} s={[24, 0.07, 0.12]} c="#1c1e22" r={0.4} m={0.6} cast={false} />
      {/* glass */}
      <mesh position={[0, y0 + h / 2, B.front - 0.05]}>
        <planeGeometry args={[24.4, h]} />
        <meshPhysicalMaterial color="#a9b9c8" metalness={0.15} roughness={0.04} transparent opacity={0.32} envMapIntensity={1.6} clearcoat={1} />
      </mesh>
      {/* lit room behind glass */}
      <mesh position={[0, y0 + h / 2, B.front - 1.3]}>
        <boxGeometry args={[24.6, h - 0.05, 2.5]} />
        <meshStandardMaterial color="#d8dde4" roughness={0.8} side={THREE.BackSide} emissive="#fff6ea" emissiveIntensity={0.18 * lit} />
      </mesh>
      {lights.map((l, i) => (
        <mesh key={i} position={l.p} rotation={[0, l.r, 0]}>
          <boxGeometry args={l.s} />
          <meshBasicMaterial color="#ffffff" toneMapped={false} />
        </mesh>
      ))}
      {/* desks + plants seen through glass */}
      {[-9, -2, 6].map((x) => <Box key={x} p={[x, y0 + 0.75, B.front - 1.6]} s={[3, 0.08, 0.9]} c="#f2f4f7" r={0.4} cast={false} />)}
      {[-11.6, 11.2].map((x) => (
        <group key={x} position={[x, y0, B.front - 0.7]}>
          <mesh position={[0, 0.3, 0]}><cylinderGeometry args={[0.22, 0.18, 0.6, 12]} /><meshStandardMaterial color="#e8ecef" /></mesh>
          <mesh position={[0, 1.15, 0]}><icosahedronGeometry args={[0.6, 1]} /><meshStandardMaterial color="#3f7a3a" roughness={0.9} flatShading /></mesh>
        </group>
      ))}
    </group>
  );
}

function Doors() {
  const l = useRef<THREE.Mesh>(null);
  const r = useRef<THREE.Mesh>(null);
  useFrame(() => {
    // open between "discovery" (hold 1) and "entering" (hold 2)
    const k = THREE.MathUtils.smoothstep(stair.seg, 1.15, 1.75);
    const open = Math.max(k, stair.doorsOpen);
    if (l.current) l.current.position.x = B.doorX - B.doorW / 4 - open * (B.doorW / 2 - 0.1);
    if (r.current) r.current.position.x = B.doorX + B.doorW / 4 + open * (B.doorW / 2 - 0.1);
  });
  const glass = <meshPhysicalMaterial color="#b9c7d3" roughness={0.05} metalness={0.1} transparent opacity={0.35} clearcoat={1} />;
  return (
    <group>
      <mesh ref={l} position={[B.doorX - B.doorW / 4, 1.3, B.front + 0.02]}><boxGeometry args={[B.doorW / 2, 2.6, 0.05]} />{glass}</mesh>
      <mesh ref={r} position={[B.doorX + B.doorW / 4, 1.3, B.front + 0.02]}><boxGeometry args={[B.doorW / 2, 2.6, 0.05]} />{glass}</mesh>
      {/* frame */}
      <Box p={[B.doorX, 2.75, B.front]} s={[B.doorW + 0.3, 0.3, 0.3]} c="#15171a" m={0.6} r={0.3} />
      <Box p={[B.doorX - B.doorW / 2 - 0.08, 1.4, B.front]} s={[0.16, 2.8, 0.3]} c="#15171a" m={0.6} r={0.3} />
      <Box p={[B.doorX + B.doorW / 2 + 0.08, 1.4, B.front]} s={[0.16, 2.8, 0.3]} c="#15171a" m={0.6} r={0.3} />
    </group>
  );
}

function Tree({ x, z, s = 1, bare = true }: { x: number; z: number; s?: number; bare?: boolean }) {
  const branches = useMemo(() => Array.from({ length: 7 }, (_, i) => ({ y: 2.2 + i * 0.45, a: i * 2.3, t: 0.55 + (i % 3) * 0.12, l: 1.3 - i * 0.1 })), []);
  return (
    <group position={[x, 0, z]} scale={s}>
      <mesh position={[0, 1.6, 0]} castShadow><cylinderGeometry args={[0.09, 0.14, 3.2, 8]} /><meshStandardMaterial color="#5b4a3d" roughness={0.9} /></mesh>
      {branches.map((b, i) => (
        <mesh key={i} position={[Math.cos(b.a) * b.l * 0.4, b.y, Math.sin(b.a) * b.l * 0.4]} rotation={[Math.sin(b.a) * b.t, 0, -Math.cos(b.a) * b.t]} castShadow>
          <cylinderGeometry args={[0.025, 0.05, b.l, 5]} /><meshStandardMaterial color="#6b5848" roughness={0.9} />
        </mesh>
      ))}
      {!bare && <mesh position={[0, 4.2, 0]} castShadow><icosahedronGeometry args={[1.8, 1]} /><meshStandardMaterial color="#4c7a3f" roughness={0.95} flatShading /></mesh>}
    </group>
  );
}

function Exterior({ lite }: { lite: boolean }) {
  const panel = useMemo(panelTex, []);
  const shutter = useMemo(shutterTex, []);
  const sign = useMemo(signTex, []);
  const blinds = useMemo(() => canvasTex(256, 256, (g) => { g.fillStyle = '#c9c2b4'; g.fillRect(0, 0, 256, 256); for (let y = 0; y < 256; y += 12) { g.fillStyle = 'rgba(0,0,0,.08)'; g.fillRect(0, y, 256, 4); } }), []);
  const fasciaTex = useMemo(() => { const t = panelTex(); t.wrapS = THREE.RepeatWrapping; t.repeat.set(6, 1); return t; }, []);
  const mark = useMemo(() => new THREE.ExtrudeGeometry(markShape(), { depth: 0.35, bevelEnabled: true, bevelSize: 0.04, bevelThickness: 0.04, bevelSegments: 2 }), []);
  panel.wrapS = THREE.RepeatWrapping; panel.repeat.set(4, 1);
  return (
    <group>
      {/* body behind facade (upper floors) */}
      <Box p={[0, (B.ground + B.top) / 2, B.front / 2 - 1.3]} s={[B.half * 2, B.top - B.ground, B.front - 2.6]} c={PANEL2} r={0.7} />
      {/* ground floor facade */}
      <mesh position={[-6.2, B.ground / 2, B.front]} castShadow receiveShadow>
        <boxGeometry args={[13.6, B.ground, 0.25]} />
        <meshStandardMaterial color="#9aa0a7" map={shutter} roughness={0.55} metalness={0.4} />
      </mesh>
      <Box p={[2.45, B.ground / 2, B.front]} s={[3.7, B.ground, 0.3]} c={PANEL} r={0.45} m={0.3} />
      <Box p={[10.3, B.ground / 2, B.front]} s={[5.4, B.ground, 0.3]} c="#2f6b4f" r={0.5} m={0.2} />
      <Box p={[B.doorX, 3.6, B.front]} s={[B.doorW + 0.6, 1.6, 0.3]} c={PANEL} r={0.45} m={0.3} />
      <Doors />
      {/* band 1 + red stripes */}
      <mesh position={[0, (B.ground + B.band1) / 2, B.front + 0.05]} castShadow>
        <boxGeometry args={[B.half * 2, B.band1 - B.ground, 0.4]} />
        <meshStandardMaterial map={panel} roughness={0.45} metalness={0.35} />
      </mesh>
      {[B.ground + 0.05, B.f2top + 0.12, B.top - 0.06].map((y, i) => <Box key={i} p={[0, y, B.front + 0.27]} s={[B.half * 2 + 0.1, 0.1, 0.05]} c={RED} e={RED} ei={0.45} cast={false} />)}
      {/* orange ground-floor sign */}
      <mesh position={[8.3, 4.95, B.front + 0.32]} castShadow>
        <boxGeometry args={[8.6, 2.15, 0.22]} />
        <meshStandardMaterial attach="material-0" color={BRAND.orange} />
        <meshStandardMaterial attach="material-1" color={BRAND.orange} />
        <meshStandardMaterial attach="material-2" color={BRAND.orange} />
        <meshStandardMaterial attach="material-3" color={BRAND.orange} />
        <meshStandardMaterial attach="material-4" map={sign} emissiveMap={sign} emissive="#ffffff" emissiveIntensity={0.25} roughness={0.4} />
        <meshStandardMaterial attach="material-5" color={BRAND.orange} />
      </mesh>
      {/* upper floors */}
      <GlassFloor y0={B.band1} y1={B.f2top} lit={1} />
      <mesh position={[0, (B.f2top + B.band2) / 2, B.front + 0.05]} castShadow>
        <boxGeometry args={[B.half * 2, B.band2 - B.f2top, 0.4]} />
        <meshStandardMaterial map={panel} roughness={0.45} metalness={0.35} />
      </mesh>
      <GlassFloor y0={B.band2} y1={B.f3top} lit={0.8} />
      {/* fascia */}
      <mesh position={[0, (B.f3top + B.top) / 2, B.front + 0.05]} castShadow>
        <boxGeometry args={[B.half * 2 + 0.2, B.top - B.f3top, 0.45]} />
        <meshStandardMaterial map={fasciaTex} roughness={0.45} metalness={0.35} />
      </mesh>
      <Text3D text="YOSH DASTURCHILAR IT AKADEMIYASI" size={0.5} depth={0.08} color="#eceef3" position={[-2.6, 13.6, B.front + 0.3]} emissive={0.25} />
      <Box p={[8.6, 13.6, B.front + 0.33]} s={[5.2, 1.05, 0.12]} c={BRAND.orange} e={BRAND.orange} ei={0.3} />
      <Text3D text="78 113 07 03" size={0.48} depth={0.06} color="#ffffff" position={[8.6, 13.6, B.front + 0.4]} emissive={0.3} />
      {/* roof + rooftop sign on a steel frame */}
      <Box p={[0, B.top + 0.1, B.front / 2 - 0.6]} s={[B.half * 2 + 0.2, 0.2, B.front + 0.4]} c="#24272c" />
      {[-7.2, -5.6, -1.8, 2.5, 6.8, 10.5].map((x) => <Box key={x} p={[x, B.top + 0.75, B.front - 0.3]} s={[0.08, 1.3, 0.08]} c="#555b63" m={0.7} r={0.3} />)}
      <Box p={[1.5, B.top + 0.45, B.front - 0.3]} s={[19, 0.08, 0.08]} c="#555b63" m={0.7} r={0.3} />
      <mesh geometry={mark} position={[-7.6, B.top + 3.1, B.front - 0.45]} scale={1.55} castShadow>
        <meshStandardMaterial color={BRAND.orange} emissive={BRAND.orange} emissiveIntensity={0.25} roughness={0.35} />
      </mesh>
      <Text3D text="CoddyCamp" size={1.55} depth={0.22} color="#d6d3ea" position={[2.4, B.top + 1.75, B.front - 0.4]} emissive={0.12} />
      {/* neighbours */}
      <mesh position={[-19.5, 6.2, B.front - 4]} castShadow receiveShadow>
        <boxGeometry args={[12.8, 12.4, 10]} />
        <meshStandardMaterial color="#cfc7b8" map={blinds} roughness={0.85} />
      </mesh>
      <Box p={[18.5, 4.5, B.front - 5]} s={[11, 9, 10]} c="#cdb89a" r={0.9} />
      <Box p={[18.5, 9.1, B.front - 5]} s={[11.4, 0.3, 10.4]} c="#6f4b3a" r={0.8} />
      {/* street */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, B.front + 3]} receiveShadow>
        <planeGeometry args={[80, 6]} /><meshStandardMaterial color="#b9bcbf" roughness={0.9} />
      </mesh>
      <Box p={[0, 0.08, B.front + 6.05]} s={[80, 0.16, 0.25]} c="#d7d9db" cast={false} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, B.front + 16]} receiveShadow>
        <planeGeometry args={[120, 20]} /><meshStandardMaterial color="#3d4146" roughness={0.85} />
      </mesh>
      {[-30, -18, -6, 6, 18, 30].map((x) => <Box key={x} p={[x, 0.012, B.front + 16]} s={[5, 0.01, 0.18]} c="#e9e6dc" cast={false} />)}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, B.front + 60]} receiveShadow>
        <planeGeometry args={[160, 70]} /><meshStandardMaterial color="#8b9097" roughness={0.95} />
      </mesh>
      <Tree x={-11.5} z={B.front + 2.6} />
      <Tree x={-16} z={B.front + 3} s={1.1} />
      {!lite && <Tree x={16} z={B.front + 3.2} s={1.05} bare={false} />}
      {/* lamp post + overhead wire */}
      <Box p={[-4, 3.2, B.front + 5.4]} s={[0.14, 6.4, 0.14]} c="#4a4f55" m={0.6} r={0.4} />
      <Box p={[-4, 6.35, B.front + 4.9]} s={[0.12, 0.12, 1.1]} c="#4a4f55" m={0.6} r={0.4} />
      <mesh position={[-4, 6.25, B.front + 4.4]}><boxGeometry args={[0.5, 0.08, 0.3]} /><meshBasicMaterial color="#fff7e0" /></mesh>
      <mesh position={[4.5, 13.2, B.front + 2.7]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.012, 0.012, 34, 4]} /><meshBasicMaterial color="#202326" /></mesh>
    </group>
  );
}

/* ---------- conceptual interior (lobby) ---------- */
function Interior() {
  const logoWall = useMemo(() => canvasTex(1024, 512, (g) => {
    g.fillStyle = BRAND.orange; g.fillRect(0, 0, 1024, 512);
    drawMark(g, 150, 150, 130, '#ffffff');
    g.fillStyle = '#fff'; g.font = 'bold 150px Arial, sans-serif'; g.textBaseline = 'middle'; g.fillText('CoddyCamp', 370, 250);
    g.font = '600 46px Arial, sans-serif'; g.fillText('I T   A C A D E M Y', 560, 360);
  }), []);
  const storySign = useMemo(() => canvasTex(1024, 160, (g) => {
    g.fillStyle = BRAND.navy; g.fillRect(0, 0, 1024, 160);
    g.fillStyle = BRAND.lime; g.font = 'bold 70px Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText('CODDYCAMP HIKOYASI  ↑', 512, 84);
  }), []);
  const photos = useMemo(() => ['/cc/gallery/g4.webp', '/cc/gallery/g12.webp', '/cc/gallery/g5.webp'].map((u) => {
    const t = new THREE.TextureLoader().load(u); t.colorSpace = THREE.SRGBColorSpace; return t;
  }), []);
  const ceilingLines = useMemo(() => {
    const out: { p: [number, number, number]; r: number; l: number }[] = [];
    for (let i = 0; i < 5; i++) out.push({ p: [-8 + i * 4, B.ground - 0.03, 7], r: i % 2 ? 0.7 : -0.7, l: 5 });
    for (let i = 0; i < 4; i++) out.push({ p: [-6 + i * 4, B.ground - 0.03, 11.5], r: Math.PI / 2, l: 3 });
    return out;
  }, []);
  const W = B.half * 2;
  return (
    <group>
      {/* floor + ceiling */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.005, B.front / 2]} receiveShadow>
        <planeGeometry args={[W, B.front]} /><meshStandardMaterial color="#e7eaee" roughness={0.18} metalness={0.05} envMapIntensity={0.8} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, B.ground - 0.03, B.front / 2]}>
        <planeGeometry args={[W, B.front]} /><meshStandardMaterial color="#f4f5f7" roughness={0.9} />
      </mesh>
      {ceilingLines.map((c, i) => (
        <mesh key={i} position={c.p} rotation={[0, c.r, 0]}><boxGeometry args={[c.l, 0.03, 0.07]} /><meshBasicMaterial color="#ffffff" toneMapped={false} /></mesh>
      ))}
      {/* side walls */}
      <Box p={[-B.half, B.ground / 2, B.front / 2]} s={[0.3, B.ground, B.front]} c="#f2f3f5" r={0.85} />
      <Box p={[B.half, B.ground / 2, B.front / 2]} s={[0.3, B.ground, B.front]} c="#f2f3f5" r={0.85} />
      {/* orange reception wall with logo (left) */}
      <mesh position={[-B.half + 0.17, 2.2, 7.5]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[8, 4]} /><meshStandardMaterial map={logoWall} emissiveMap={logoWall} emissive="#ffffff" emissiveIntensity={0.12} roughness={0.6} />
      </mesh>
      <Box p={[-9.4, 0.55, 7.5]} s={[1.1, 1.1, 4.4]} c="#ffffff" r={0.3} />
      <Box p={[-8.83, 0.55, 7.5]} s={[0.04, 0.9, 4.2]} c={BRAND.orange} e={BRAND.orange} ei={0.25} cast={false} />
      {/* photo wall (real photos from coddycamp.uz) on the right wall */}
      {photos.map((t, i) => (
        <group key={i} position={[B.half - 0.17, 2.3, 3.2 + i * 3.6]} rotation={[0, -Math.PI / 2, 0]}>
          <mesh position={[0, 0, -0.03]}><boxGeometry args={[3.1, 2.1, 0.05]} /><meshStandardMaterial color={BRAND.navy} /></mesh>
          <mesh><planeGeometry args={[2.9, 1.9]} /><meshBasicMaterial map={t} toneMapped={false} /></mesh>
        </group>
      ))}
      {/* orange lounge sofas */}
      {[[7.2, 2.8], [10.2, 4.6]].map(([x, z], i) => (
        <group key={i} position={[x, 0, z]} rotation={[0, i ? -Math.PI / 2 : 0, 0]}>
          <Box p={[0, 0.25, 0]} s={[2.4, 0.5, 0.95]} c={BRAND.orange} r={0.85} />
          <Box p={[0, 0.65, -0.38]} s={[2.4, 0.8, 0.2]} c={BRAND.orange} r={0.85} />
        </group>
      ))}
      <mesh position={[7.6, 0.45, 4.8]} castShadow><cylinderGeometry args={[0.6, 0.6, 0.06, 24]} /><meshStandardMaterial color="#fafafa" roughness={0.3} /></mesh>
      <mesh position={[7.6, 0.22, 4.8]}><cylinderGeometry args={[0.06, 0.06, 0.44, 8]} /><meshStandardMaterial color="#c9ced6" metalness={0.6} /></mesh>
      {/* white round tables */}
      {[[-3, 9.5], [1.5, 10.5]].map(([x, z]) => (
        <group key={x} position={[x, 0, z]}>
          <mesh position={[0, 0.74, 0]} castShadow><cylinderGeometry args={[0.55, 0.55, 0.05, 24]} /><meshStandardMaterial color="#fff" roughness={0.3} /></mesh>
          <mesh position={[0, 0.37, 0]}><cylinderGeometry args={[0.05, 0.05, 0.74, 8]} /><meshStandardMaterial color="#cfd4db" metalness={0.5} /></mesh>
        </group>
      ))}
      {/* back wall with the opening into the story hall */}
      <Box p={[-8.75, B.ground / 2, 0]} s={[8.5, B.ground, 0.3]} c="#f2f3f5" r={0.85} />
      <Box p={[8.75, B.ground / 2, 0]} s={[8.5, B.ground, 0.3]} c="#f2f3f5" r={0.85} />
      <mesh position={[0, 3.95, 0.2]}><planeGeometry args={[6.4, 1]} /><meshBasicMaterial map={storySign} toneMapped={false} /></mesh>
      <pointLight position={[-4, 3.6, 8]} intensity={9} distance={14} color="#fff3e6" />
      <pointLight position={[6, 3.6, 5]} intensity={8} distance={12} color="#fff3e6" />
      <pointLight position={[0, 3.4, 12]} intensity={6} distance={10} color="#ffffff" />
    </group>
  );
}

/* ---------- story hall walls (wraps the existing staircase) ---------- */
export function HallWalls({ flights }: { flights: { y0: number; z0: number }[] }) {
  return (
    <group>
      {flights.map((f, i) => (
        [1, -1].map((s) => (
          <group key={`${i}${s}`} position={[s * 9, f.y0 + 5, f.z0 - 5.1]}>
            <mesh receiveShadow><boxGeometry args={[0.4, 14, 10.3]} /><meshStandardMaterial color="#182c42" roughness={0.7} metalness={0.2} /></mesh>
            <mesh position={[-s * 0.22, -1, 0]}><boxGeometry args={[0.02, 12, 0.08]} /><meshBasicMaterial color={BRAND.orange} toneMapped={false} /></mesh>
            <mesh position={[-s * 0.22, 2.5, 0]}><boxGeometry args={[0.03, 0.08, 10.3]} /><meshStandardMaterial color={RED} emissive={RED} emissiveIntensity={0.6} /></mesh>
          </group>
        ))
      ))}
    </group>
  );
}

export function Building({ lite }: { lite: boolean }) {
  return (
    <group>
      <Exterior lite={lite} />
      <Interior />
    </group>
  );
}
