import { Canvas, useFrame, useThree, type ThreeEvent } from '@react-three/fiber';
import { useLayoutEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { BRAND, holdEase, stair } from './stairShared';

const STEPS = 11;
const RISE = 0.3;
const RUN = 0.62;
const W = 4.2;
const LAND = 3.4;

type Layout = ReturnType<typeof buildLayout>;

function buildLayout(stations: number) {
  const steps: { y: number; z: number; f: number }[] = [];
  const landings: { y: number; z: number }[] = [];
  const flights: { y0: number; z0: number }[] = [];
  let y = 0;
  let z = 0;
  for (let f = 0; f <= stations; f++) {
    flights.push({ y0: y, z0: z });
    for (let s = 0; s < STEPS; s++) steps.push({ y: y + (s + 1) * RISE, z: z - s * RUN - RUN / 2, f });
    y += STEPS * RISE;
    z -= STEPS * RUN;
    landings.push({ y, z: z - LAND / 2 });
    z -= LAND;
  }
  const summit = landings[stations];
  // camera hold points: start, one per station, summit
  const pos: THREE.Vector3[] = [new THREE.Vector3(0, 1.75, 7.5)];
  const look: THREE.Vector3[] = [new THREE.Vector3(0, 3.6, -8)];
  for (let i = 0; i < stations; i++) {
    const L = landings[i];
    const side = i % 2 === 0 ? 1 : -1;
    pos.push(new THREE.Vector3(-side * 0.55, L.y + 1.7, L.z + 3.5));
    look.push(new THREE.Vector3(side * 1.05, L.y + 1.4, L.z - 0.6));
  }
  pos.push(new THREE.Vector3(0, summit.y + 1.9, summit.z + 4.2));
  look.push(new THREE.Vector3(0, summit.y + 2.9, summit.z - 6));
  return {
    steps, landings, flights, summit,
    posCurve: new THREE.CatmullRomCurve3(pos, false, 'catmullrom', 0.2),
    lookCurve: new THREE.CatmullRomCurve3(look, false, 'catmullrom', 0.2),
    holds: pos.length,
  };
}

/* ------------------------------------------------------------------ */

function Steps({ layout, shadows }: { layout: Layout; shadows: boolean }) {
  const stepRef = useRef<THREE.InstancedMesh>(null);
  const noseRef = useRef<THREE.InstancedMesh>(null);
  const postRef = useRef<THREE.InstancedMesh>(null);
  const H = RISE + 0.7;
  const posts = useMemo(() => {
    const out: { x: number; y: number; z: number }[] = [];
    layout.steps.forEach((s, i) => { if (i % 2 === 0) { out.push({ x: W / 2 - 0.12, y: s.y, z: s.z }); out.push({ x: -W / 2 + 0.12, y: s.y, z: s.z }); } });
    return out;
  }, [layout]);

  useLayoutEffect(() => {
    const m = new THREE.Matrix4();
    layout.steps.forEach((s, i) => {
      m.makeTranslation(0, s.y - H / 2, s.z);
      stepRef.current!.setMatrixAt(i, m);
      m.makeTranslation(0, s.y - 0.012, s.z + RUN / 2 - 0.03);
      noseRef.current!.setMatrixAt(i, m);
    });
    posts.forEach((p, i) => { m.makeTranslation(p.x, p.y + 0.45, p.z); postRef.current!.setMatrixAt(i, m); });
    [stepRef, noseRef, postRef].forEach((r) => { r.current!.instanceMatrix.needsUpdate = true; r.current!.computeBoundingSphere(); });
  }, [layout, posts, H]);

  return (
    <>
      <instancedMesh ref={stepRef} args={[undefined, undefined, layout.steps.length]} castShadow={shadows} receiveShadow={shadows}>
        <boxGeometry args={[W, H, RUN]} />
        <meshStandardMaterial color="#e6ebf2" roughness={0.55} metalness={0.05} />
      </instancedMesh>
      {/* thin orange light strip on every step nose */}
      <instancedMesh ref={noseRef} args={[undefined, undefined, layout.steps.length]}>
        <boxGeometry args={[W - 0.5, 0.025, 0.06]} />
        <meshStandardMaterial color={BRAND.orange} emissive={BRAND.orange} emissiveIntensity={0.9} toneMapped={false} />
      </instancedMesh>
      <instancedMesh ref={postRef} args={[undefined, undefined, posts.length]} castShadow={shadows}>
        <cylinderGeometry args={[0.03, 0.03, 0.9, 8]} />
        <meshStandardMaterial color={BRAND.navy2} metalness={0.6} roughness={0.35} />
      </instancedMesh>
    </>
  );
}

function Handrails({ layout }: { layout: Layout }) {
  const len = Math.hypot(STEPS * RUN, STEPS * RISE);
  const ang = Math.atan2(STEPS * RISE, STEPS * RUN);
  return (
    <>
      {layout.flights.map((f, i) => (
        [1, -1].map((side) => (
          <mesh key={`${i}${side}`} position={[side * (W / 2 - 0.12), f.y0 + (STEPS * RISE) / 2 + 0.92, f.z0 - (STEPS * RUN) / 2]} rotation={[ang, 0, 0]}>
            <boxGeometry args={[0.09, 0.06, len]} />
            <meshStandardMaterial color={BRAND.orange} roughness={0.4} emissive={BRAND.orange} emissiveIntensity={0.25} />
          </mesh>
        ))
      ))}
    </>
  );
}

function Landing({ y, z, wide, shadows }: { y: number; z: number; wide?: boolean; shadows: boolean }) {
  const w = wide ? W + 14 : W + 1.6;
  const d = wide ? 16 : LAND;
  const cz = wide ? z - d / 2 + LAND / 2 : z;
  const archR = W / 2 + 1;
  return (
    <group>
      <mesh position={[0, y - 0.35, cz]} receiveShadow={shadows} castShadow={shadows}>
        <boxGeometry args={[w, 0.7, d]} />
        <meshStandardMaterial color="#dde4ee" roughness={0.6} />
      </mesh>
      {!wide && (
        <>
          {/* columns + arch gateway */}
          {[1, -1].map((s) => (
            <group key={s} position={[s * archR, y, z - LAND / 2 + 0.3]}>
              <mesh position={[0, 1.9, 0]} castShadow={shadows}>
                <cylinderGeometry args={[0.2, 0.24, 3.8, 20]} />
                <meshStandardMaterial color="#f4f6fa" roughness={0.4} />
              </mesh>
              <mesh position={[0, 0.12, 0]}>
                <cylinderGeometry args={[0.34, 0.34, 0.24, 20]} />
                <meshStandardMaterial color={BRAND.navy2} roughness={0.5} />
              </mesh>
            </group>
          ))}
          <mesh position={[0, y + 3.8, z - LAND / 2 + 0.3]}>
            <torusGeometry args={[archR, 0.13, 12, 48, Math.PI]} />
            <meshStandardMaterial color={BRAND.orange} emissive={BRAND.orange} emissiveIntensity={0.35} roughness={0.35} />
          </mesh>
          <pointLight position={[0, y + 3.2, z]} intensity={6} distance={9} color={BRAND.orange2} />
        </>
      )}
    </group>
  );
}

function useImageTexture(url: string) {
  return useMemo(() => {
    const t = new THREE.TextureLoader().load(url);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 4;
    return t;
  }, [url]);
}

function Station({ i, layout, image, active, onSelect }: { i: number; layout: Layout; image: string; active: boolean; onSelect: (i: number) => void }) {
  const L = layout.landings[i];
  const side = i % 2 === 0 ? 1 : -1;
  const tex = useImageTexture(image);
  const group = useRef<THREE.Group>(null);
  const ring = useRef<THREE.Mesh>(null);
  const [hover, setHover] = useState(false);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (group.current) {
      group.current.position.y = L.y + 1.55 + Math.sin(t * 0.9 + i) * 0.05;
      const s = THREE.MathUtils.lerp(group.current.scale.x, hover || active ? 1.06 : 1, 0.1);
      group.current.scale.setScalar(s);
    }
    if (ring.current) {
      const m = ring.current.material as THREE.MeshStandardMaterial;
      m.emissiveIntensity = (active ? 1.2 : 0.4) + Math.sin(t * 2.2) * 0.25;
    }
  });
  const over = (e: ThreeEvent<PointerEvent>) => { e.stopPropagation(); setHover(true); document.body.style.cursor = 'pointer'; };
  const out = () => { setHover(false); document.body.style.cursor = ''; };
  return (
    <group position={[side * 1.65, 0, L.z]} rotation={[0, -side * 0.42, 0]}>
      {/* pedestal */}
      <mesh position={[0, L.y + 0.35, 0]} castShadow>
        <cylinderGeometry args={[0.32, 0.42, 0.7, 24]} />
        <meshStandardMaterial color="#f4f6fa" roughness={0.4} />
      </mesh>
      <mesh ref={ring} position={[0, L.y + 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.55, 0.66, 40]} />
        <meshStandardMaterial color={BRAND.lime} emissive={BRAND.lime} emissiveIntensity={0.5} toneMapped={false} side={THREE.DoubleSide} />
      </mesh>
      <group ref={group} position={[0, L.y + 1.55, 0]}
        onClick={(e) => { e.stopPropagation(); onSelect(i); }} onPointerOver={over} onPointerOut={out}>
        <mesh castShadow>
          <boxGeometry args={[1.86, 1.32, 0.08]} />
          <meshStandardMaterial color={BRAND.navy} roughness={0.35} metalness={0.3} />
        </mesh>
        <mesh position={[0, 0, 0.045]}>
          <planeGeometry args={[1.74, 1.2]} />
          <meshBasicMaterial map={tex} toneMapped={false} />
        </mesh>
        {/* orange corner tab = chapter marker */}
        <mesh position={[-0.82, 0.6, 0.06]}>
          <boxGeometry args={[0.34, 0.2, 0.04]} />
          <meshStandardMaterial color={BRAND.orange} emissive={BRAND.orange} emissiveIntensity={0.6} />
        </mesh>
      </group>
    </group>
  );
}

function chevronGeometry() {
  // two-stroke chevron reminiscent of the CoddyCamp mark
  const s = new THREE.Shape();
  s.moveTo(0, 0); s.lineTo(0.9, 0.9); s.lineTo(0, 1.8); s.lineTo(-0.55, 1.8); s.lineTo(0.35, 0.9); s.lineTo(-0.55, 0); s.closePath();
  const g = new THREE.ExtrudeGeometry(s, { depth: 0.3, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 2 });
  g.center();
  return g;
}

function Chevrons({ layout, count }: { layout: Layout; count: number }) {
  const geo = useMemo(chevronGeometry, []);
  const items = useMemo(() => {
    const top = layout.summit.y;
    return Array.from({ length: count }, (_, i) => {
      const side = i % 2 === 0 ? 1 : -1;
      const k = i / count;
      return {
        x: side * (7 + (i * 37) % 6), y: k * top + 2 + ((i * 13) % 4), z: 2 - k * Math.abs(layout.summit.z) - ((i * 7) % 5),
        s: 0.8 + ((i * 17) % 10) / 8, r: (i * 1.7) % Math.PI, color: i % 3 === 0 ? BRAND.sky : BRAND.orange,
      };
    });
  }, [layout, count]);
  const refs = useRef<(THREE.Mesh | null)[]>([]);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    refs.current.forEach((m, i) => {
      if (!m) return;
      m.rotation.y = items[i].r + t * 0.15 * (i % 2 ? 1 : -1);
      m.position.y = items[i].y + Math.sin(t * 0.5 + i) * 0.35;
    });
  });
  return (
    <>
      {items.map((c, i) => (
        <mesh key={i} ref={(el) => { refs.current[i] = el; }} geometry={geo} position={[c.x, c.y, c.z]} scale={c.s} rotation={[0, c.r, Math.PI / 2 * (i % 2)]}>
          <meshStandardMaterial color={c.color} roughness={0.3} metalness={0.2} emissive={c.color} emissiveIntensity={0.15} transparent opacity={0.92} />
        </mesh>
      ))}
    </>
  );
}

function Particles({ layout, count }: { layout: Layout; count: number }) {
  const ref = useRef<THREE.Points>(null);
  const geo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const a = new THREE.Color(BRAND.orange2), b = new THREE.Color('#ffffff'), c = new THREE.Color(BRAND.lime);
    const depth = Math.abs(layout.summit.z) + 12;
    for (let i = 0; i < count; i++) {
      const z = 6 - Math.random() * depth;
      const yBase = Math.max(0, (-z / RUN) * RISE * 0.62);
      pos.set([(Math.random() - 0.5) * 18, yBase + Math.random() * 7 - 1, z], i * 3);
      const r = Math.random();
      const cc = r < 0.5 ? b : r < 0.85 ? a : c;
      col.set([cc.r, cc.g, cc.b], i * 3);
    }
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    return g;
  }, [count, layout]);
  useFrame(({ clock }) => { if (ref.current) ref.current.position.y = Math.sin(clock.elapsedTime * 0.3) * 0.25; });
  return (
    <points ref={ref} geometry={geo}>
      <pointsMaterial size={0.055} vertexColors transparent opacity={0.8} depthWrite={false} sizeAttenuation />
    </points>
  );
}

function Summit({ layout }: { layout: Layout }) {
  const { y, z } = layout.summit;
  const logo = useImageTexture('/cc/logo.webp');
  const logoRef = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    if (!logoRef.current) return;
    const k = THREE.MathUtils.smoothstep(stair.p, 0.8, 0.97);
    logoRef.current.scale.setScalar(0.4 + k * 0.9);
    (logoRef.current.material as THREE.MeshBasicMaterial).opacity = k;
    logoRef.current.position.y = y + 3.1 + Math.sin(clock.elapsedTime * 0.8) * 0.08;
  });
  const R = 3.4;
  return (
    <group>
      {[1, -1].map((s) => (
        <mesh key={s} position={[s * R, y + 2.6, z - 3]} castShadow>
          <boxGeometry args={[0.6, 5.2, 0.6]} />
          <meshStandardMaterial color="#ffffff" roughness={0.35} />
        </mesh>
      ))}
      <mesh position={[0, y + 5.2, z - 3]}>
        <torusGeometry args={[R, 0.3, 16, 64, Math.PI]} />
        <meshStandardMaterial color={BRAND.orange} emissive={BRAND.orange} emissiveIntensity={0.4} />
      </mesh>
      <mesh ref={logoRef} position={[0, y + 3.1, z - 3]}>
        <planeGeometry args={[3.6, 2.02]} />
        <meshBasicMaterial map={logo} transparent toneMapped={false} />
      </mesh>
      <pointLight position={[0, y + 4, z - 1]} intensity={30} distance={22} color="#fff3e8" />
    </group>
  );
}

function Rig({ layout, shadows }: { layout: Layout; shadows: boolean }) {
  const { camera, scene, size } = useThree();
  const pos = useRef(new THREE.Vector3());
  const look = useRef(new THREE.Vector3());
  const curLook = useRef<THREE.Vector3 | null>(null);
  const key = useRef<THREE.DirectionalLight>(null);
  const hemi = useRef<THREE.HemisphereLight>(null);
  const navy = useMemo(() => new THREE.Color(BRAND.navy), []);
  const light = useMemo(() => new THREE.Color(BRAND.light), []);
  const bg = useMemo(() => new THREE.Color(), []);

  useLayoutEffect(() => {
    scene.background = bg.copy(navy);
    scene.fog = new THREE.Fog(navy.getHex(), 9, 38);
  }, [scene, bg, navy]);

  useFrame((_, dt) => {
    const t = holdEase(stair.p, layout.holds);
    layout.posCurve.getPoint(t, pos.current);
    layout.lookCurve.getPoint(t, look.current);
    // portrait screens: pull back a little so the stations stay in frame
    const aspect = size.width / size.height;
    if (aspect < 1) {
      pos.current.z += (1 - aspect) * 3.2;
      look.current.x *= 1.6; // centre the side station on narrow screens
    }
    const yaw = stair.mouse.x * 0.6 + stair.drag.x * 2.4;
    const pitch = stair.mouse.y * 0.35 + stair.drag.y * 1.2;
    look.current.x += yaw;
    look.current.y += pitch;
    pos.current.x += stair.mouse.x * 0.25;
    const k = 1 - Math.pow(0.0015, dt);
    if (!curLook.current) { curLook.current = look.current.clone(); camera.position.copy(pos.current); }
    camera.position.lerp(pos.current, k);
    curLook.current.lerp(look.current, k);
    camera.lookAt(curLook.current);
    if (!stair.drag.active) { stair.drag.x *= 0.94; stair.drag.y *= 0.94; }

    // world brightens as we approach the summit
    const b = THREE.MathUtils.smoothstep(stair.p, 0.78, 0.98);
    bg.copy(navy).lerp(light, b);
    (scene.fog as THREE.Fog).color.copy(bg);
    (scene.fog as THREE.Fog).far = 38 + b * 40;
    if (hemi.current) hemi.current.intensity = 0.9 + b * 1.4;
    if (key.current && shadows) {
      key.current.position.set(camera.position.x + 6, camera.position.y + 10, camera.position.z + 4);
      key.current.target.position.set(camera.position.x, camera.position.y - 2, camera.position.z - 6);
      key.current.target.updateMatrixWorld();
    }
  });

  return (
    <>
      <hemisphereLight ref={hemi} args={['#dfe9ff', BRAND.navy, 0.9]} />
      <ambientLight intensity={0.25} />
      <directionalLight ref={key} position={[6, 12, 6]} intensity={1.6} color="#fff6ee" castShadow={shadows}
        shadow-mapSize={[1024, 1024]} shadow-camera-left={-12} shadow-camera-right={12} shadow-camera-top={12} shadow-camera-bottom={-12} shadow-bias={-0.0005} />
    </>
  );
}

export type StairSceneProps = { images: string[]; active: number | null; onSelect: (i: number) => void; lite: boolean };

export default function StairScene({ images, active, onSelect, lite }: StairSceneProps) {
  const layout = useMemo(() => buildLayout(images.length), [images.length]);
  const shadows = !lite;
  return (
    <Canvas
      shadows={shadows}
      dpr={lite ? [1, 1.25] : [1, 1.6]}
      camera={{ position: [0, 1.75, 7.5], fov: lite ? 62 : 52, near: 0.1, far: 140 }}
      gl={{ antialias: !lite, powerPreference: 'high-performance' }}
      onPointerMissed={() => { document.body.style.cursor = ''; }}
    >
      <Rig layout={layout} shadows={shadows} />
      {/* ground plaza */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow={shadows}>
        <planeGeometry args={[60, 30]} />
        <meshStandardMaterial color="#14304d" roughness={0.75} metalness={0.15} />
      </mesh>
      <Steps layout={layout} shadows={shadows} />
      <Handrails layout={layout} />
      {layout.landings.map((L, i) => <Landing key={i} y={L.y} z={L.z} wide={i === images.length} shadows={shadows} />)}
      {images.map((img, i) => <Station key={i} i={i} layout={layout} image={img} active={active === i} onSelect={onSelect} />)}
      <Summit layout={layout} />
      <Chevrons layout={layout} count={lite ? 8 : 16} />
      <Particles layout={layout} count={lite ? 260 : 700} />
    </Canvas>
  );
}
