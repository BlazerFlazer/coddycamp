import { Canvas, useFrame, useThree, type ThreeEvent } from '@react-three/fiber';
import { useLayoutEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { Sky } from 'three/examples/jsm/objects/Sky.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { BRAND, EXPLORE_VIEWS, INTRO_HOLDS, holdEase, stair } from './stairShared';
import { Building, HallWalls, markShape } from './Building';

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
  const V = (x: number, yy: number, zz: number) => new THREE.Vector3(x, yy, zz);
  // cinematic intro stops: arrival on the street → discovery at the entrance → through the doors → lobby
  const pos = [V(-5, 1.9, 50), V(4.6, 1.55, 25), V(6, 1.7, 12.4), V(2.2, 1.75, 8.6)];
  const look = [V(-6.5, 7.2, 14), V(4.2, 7.4, 14), V(3, 1.8, 3), V(0, 2.7, -6)];
  for (let i = 0; i < stations; i++) {
    const L = landings[i];
    const side = i % 2 === 0 ? 1 : -1;
    pos.push(V(-side * 0.55, L.y + 1.7, L.z + 3.5));
    look.push(V(side * 1.05, L.y + 1.4, L.z - 0.6));
  }
  pos.push(V(0, summit.y + 1.9, summit.z + 4.2));
  look.push(V(0, summit.y + 2.9, summit.z - 6));
  return {
    steps, landings, flights, summit,
    posCurve: new THREE.CatmullRomCurve3(pos, false, 'catmullrom', 0.15),
    lookCurve: new THREE.CatmullRomCurve3(look, false, 'catmullrom', 0.15),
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
        <meshStandardMaterial color="#e6ebf2" roughness={0.4} metalness={0.05} />
      </instancedMesh>
      <instancedMesh ref={noseRef} args={[undefined, undefined, layout.steps.length]}>
        <boxGeometry args={[W - 0.5, 0.025, 0.06]} />
        <meshStandardMaterial color={BRAND.orange} emissive={BRAND.orange} emissiveIntensity={0.9} toneMapped={false} />
      </instancedMesh>
      <instancedMesh ref={postRef} args={[undefined, undefined, posts.length]} castShadow={shadows}>
        <cylinderGeometry args={[0.03, 0.03, 0.9, 8]} />
        <meshStandardMaterial color={BRAND.navy2} metalness={0.7} roughness={0.3} />
      </instancedMesh>
    </>
  );
}

function Handrails({ layout }: { layout: Layout }) {
  const len = Math.hypot(STEPS * RUN, STEPS * RISE);
  const ang = Math.atan2(STEPS * RISE, STEPS * RUN);
  return (
    <>
      {layout.flights.map((f, i) => [1, -1].map((side) => (
        <mesh key={`${i}${side}`} position={[side * (W / 2 - 0.12), f.y0 + (STEPS * RISE) / 2 + 0.92, f.z0 - (STEPS * RUN) / 2]} rotation={[ang, 0, 0]}>
          <boxGeometry args={[0.09, 0.06, len]} />
          <meshStandardMaterial color={BRAND.orange} roughness={0.4} emissive={BRAND.orange} emissiveIntensity={0.25} />
        </mesh>
      )))}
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
        <meshStandardMaterial color="#dde4ee" roughness={0.45} />
      </mesh>
      {!wide && (
        <>
          {[1, -1].map((s) => (
            <group key={s} position={[s * archR, y, z - LAND / 2 + 0.3]}>
              <mesh position={[0, 1.9, 0]} castShadow={shadows}><cylinderGeometry args={[0.2, 0.24, 3.8, 20]} /><meshStandardMaterial color="#f4f6fa" roughness={0.35} /></mesh>
              <mesh position={[0, 0.12, 0]}><cylinderGeometry args={[0.34, 0.34, 0.24, 20]} /><meshStandardMaterial color={BRAND.navy2} roughness={0.5} /></mesh>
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

function Station({ i, layout, image, active, onSelect }: { i: number; layout: Layout; image: string; active: boolean; onSelect?: (i: number) => void }) {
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
      group.current.scale.setScalar(THREE.MathUtils.lerp(group.current.scale.x, hover || active ? 1.06 : 1, 0.1));
    }
    if (ring.current) (ring.current.material as THREE.MeshStandardMaterial).emissiveIntensity = (active ? 1.2 : 0.4) + Math.sin(t * 2.2) * 0.25;
  });
  return (
    <group position={[side * 1.65, 0, L.z]} rotation={[0, -side * 0.42, 0]}>
      <mesh position={[0, L.y + 0.35, 0]} castShadow><cylinderGeometry args={[0.32, 0.42, 0.7, 24]} /><meshStandardMaterial color="#f4f6fa" roughness={0.35} /></mesh>
      <mesh ref={ring} position={[0, L.y + 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.55, 0.66, 40]} />
        <meshStandardMaterial color={BRAND.lime} emissive={BRAND.lime} emissiveIntensity={0.5} toneMapped={false} side={THREE.DoubleSide} />
      </mesh>
      <group ref={group} position={[0, L.y + 1.55, 0]}
        onClick={(e) => { if (!onSelect) return; e.stopPropagation(); onSelect(i); }}
        onPointerOver={(e: ThreeEvent<PointerEvent>) => { if (!onSelect) return; e.stopPropagation(); setHover(true); document.body.style.cursor = 'pointer'; }}
        onPointerOut={() => { setHover(false); document.body.style.cursor = ''; }}>
        <mesh castShadow><boxGeometry args={[1.86, 1.32, 0.08]} /><meshStandardMaterial color={BRAND.navy} roughness={0.35} metalness={0.3} /></mesh>
        <mesh position={[0, 0, 0.045]}><planeGeometry args={[1.74, 1.2]} /><meshBasicMaterial map={tex} toneMapped={false} /></mesh>
        <mesh position={[-0.82, 0.6, 0.06]}><boxGeometry args={[0.34, 0.2, 0.04]} /><meshStandardMaterial color={BRAND.orange} emissive={BRAND.orange} emissiveIntensity={0.6} /></mesh>
      </group>
    </group>
  );
}

function Sculptures({ layout, count }: { layout: Layout; count: number }) {
  const geo = useMemo(() => {
    const g = new THREE.ExtrudeGeometry(markShape(), { depth: 0.25, bevelEnabled: true, bevelSize: 0.04, bevelThickness: 0.04, bevelSegments: 2 });
    g.center();
    return g;
  }, []);
  const items = useMemo(() => Array.from({ length: count }, (_, i) => {
    const side = i % 2 === 0 ? 1 : -1;
    const k = (i + 0.5) / count;
    return { x: side * (5.6 + (i % 3) * 0.7), y: k * layout.summit.y + 3, z: -4 - k * (Math.abs(layout.summit.z) - 6), s: 0.9 + (i % 4) * 0.25, r: i * 1.3, color: i % 3 === 0 ? BRAND.lime : BRAND.orange };
  }), [layout, count]);
  const refs = useRef<(THREE.Mesh | null)[]>([]);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    refs.current.forEach((m, i) => { if (!m) return; m.rotation.y = items[i].r + t * 0.25 * (i % 2 ? 1 : -1); m.position.y = items[i].y + Math.sin(t * 0.6 + i) * 0.3; });
  });
  return (
    <>
      {items.map((c, i) => (
        <mesh key={i} ref={(el) => { refs.current[i] = el; }} geometry={geo} position={[c.x, c.y, c.z]} scale={c.s}>
          <meshStandardMaterial color={c.color} roughness={0.25} metalness={0.3} emissive={c.color} emissiveIntensity={0.18} />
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
    const depth = Math.abs(layout.summit.z);
    for (let i = 0; i < count; i++) {
      const z = -Math.random() * depth;
      pos.set([(Math.random() - 0.5) * 16, (-z / RUN) * RISE * 0.62 + Math.random() * 8 - 1, z], i * 3);
      const r = Math.random();
      const cc = r < 0.5 ? b : r < 0.85 ? a : c;
      col.set([cc.r, cc.g, cc.b], i * 3);
    }
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    return g;
  }, [count, layout]);
  useFrame(({ clock }) => { if (ref.current) ref.current.position.y = Math.sin(clock.elapsedTime * 0.3) * 0.25; });
  return <points ref={ref} geometry={geo}><pointsMaterial size={0.05} vertexColors transparent opacity={0.75} depthWrite={false} sizeAttenuation /></points>;
}

function SummitPortal({ layout }: { layout: Layout }) {
  const { y, z } = layout.summit;
  const logo = useImageTexture('/cc/logo.webp');
  const logoRef = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    if (!logoRef.current) return;
    const k = THREE.MathUtils.smoothstep(stair.p, 0.84, 0.97);
    logoRef.current.scale.setScalar(0.4 + k * 0.9);
    (logoRef.current.material as THREE.MeshBasicMaterial).opacity = k;
    logoRef.current.position.y = y + 3.1 + Math.sin(clock.elapsedTime * 0.8) * 0.08;
  });
  const R = 3.4;
  return (
    <group>
      {[1, -1].map((s) => <mesh key={s} position={[s * R, y + 2.6, z - 3]} castShadow><boxGeometry args={[0.6, 5.2, 0.6]} /><meshStandardMaterial color="#ffffff" roughness={0.3} /></mesh>)}
      <mesh position={[0, y + 5.2, z - 3]}><torusGeometry args={[R, 0.3, 16, 64, Math.PI]} /><meshStandardMaterial color={BRAND.orange} emissive={BRAND.orange} emissiveIntensity={0.4} /></mesh>
      <mesh ref={logoRef} position={[0, y + 3.1, z - 3]}><planeGeometry args={[3.6, 2.02]} /><meshBasicMaterial map={logo} transparent toneMapped={false} /></mesh>
      <pointLight position={[0, y + 4, z - 1]} intensity={30} distance={22} color="#fff3e8" />
    </group>
  );
}

const HOTSPOTS: Record<string, [number, number, number]> = {
  facade: [6, 3.3, 15.1],
  reception: [-9.4, 2.1, 7.5],
  lounge: [8.4, 1.6, 4.2],
  classrooms: [-2, 7.2, 14.5],
  exhibition: [1.65, 5.6, -8.5],
};

function Hotspot({ id, pos, active, onPick }: { id: string; pos: [number, number, number]; active: boolean; onPick: (id: string) => void }) {
  const ring = useRef<THREE.Mesh>(null);
  useFrame(({ clock, camera }) => {
    if (!ring.current) return;
    const s = 1 + (Math.sin(clock.elapsedTime * 3) + 1) * 0.25;
    ring.current.scale.setScalar(s);
    ring.current.quaternion.copy(camera.quaternion);
  });
  return (
    <group position={pos} onClick={(e) => { e.stopPropagation(); onPick(id); }}
      onPointerOver={() => { document.body.style.cursor = 'pointer'; }} onPointerOut={() => { document.body.style.cursor = ''; }}>
      <mesh><sphereGeometry args={[active ? 0.22 : 0.16, 20, 20]} /><meshBasicMaterial color={active ? BRAND.lime : BRAND.orange} toneMapped={false} /></mesh>
      <mesh ref={ring}><ringGeometry args={[0.26, 0.32, 32]} /><meshBasicMaterial color="#ffffff" transparent opacity={0.85} toneMapped={false} side={THREE.DoubleSide} /></mesh>
    </group>
  );
}

function Rig({ layout, shadows, mode, view, started, reduced }: { layout: Layout; shadows: boolean; mode: 'story' | 'explore'; view?: string; started: boolean; reduced: boolean }) {
  const { camera, scene, size, gl } = useThree();
  const pos = useRef(new THREE.Vector3());
  const look = useRef(new THREE.Vector3());
  const curLook = useRef<THREE.Vector3 | null>(null);
  const key = useRef<THREE.DirectionalLight>(null);
  const hemi = useRef<THREE.HemisphereLight>(null);
  const C = useMemo(() => ({ navy: new THREE.Color(BRAND.navy), light: new THREE.Color(BRAND.light), haze: new THREE.Color("#c4d5e8"), lobby: new THREE.Color('#e3e9f0'), tmp: new THREE.Color() }), []);
  const bg = useMemo(() => new THREE.Color(BRAND.navy), []);
  const fogTarget = useRef({ near: 60, far: 260 });

  const sky = useMemo(() => {
    const s = new Sky();
    s.scale.setScalar(450);
    const u = s.material.uniforms;
    u.turbidity.value = 3.5; u.rayleigh.value = 2.4; u.mieCoefficient.value = 0.006; u.mieDirectionalG.value = 0.82;
    const sun = new THREE.Vector3().setFromSphericalCoords(1, THREE.MathUtils.degToRad(58), THREE.MathUtils.degToRad(200));
    u.sunPosition.value.copy(sun);
    return s;
  }, []);

  useLayoutEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = env;
    gl.toneMappingExposure = 0.95;
    scene.background = bg;
    scene.fog = new THREE.Fog(C.haze.getHex(), 60, 260);
    scene.add(sky);
    return () => { scene.remove(sky); env.dispose(); pmrem.dispose(); };
  }, [scene, gl, sky, bg, C]);

  useFrame((_, dt) => {
    const aspect = size.width / size.height;
    if (mode === 'story') {
      if (started && stair.arrival < 1) stair.arrival = reduced ? 1 : Math.min(1, stair.arrival + dt / 3.6);
      const t = holdEase(stair.p, layout.holds);
      layout.posCurve.getPoint(t, pos.current);
      layout.lookCurve.getPoint(t, look.current);
      // cinematic arrival: glide in from far down the street
      const a = 1 - Math.pow(1 - stair.arrival, 3);
      pos.current.z += (1 - a) * 38;
      pos.current.y += (1 - a) * 7;
      pos.current.x -= (1 - a) * 6;
      if (aspect < 1) {
        if (stair.seg > INTRO_HOLDS - 1.5) { pos.current.z += (1 - aspect) * 3.2; look.current.x *= 1.6; }
        else pos.current.z += (1 - aspect) * 14;
      }
    } else {
      const v = EXPLORE_VIEWS[view || 'facade'];
      pos.current.set(...v.pos);
      look.current.set(...v.look);
      if (aspect < 1 && pos.current.z > 14) pos.current.z += (1 - aspect) * 16;
    }
    const yaw = stair.mouse.x * 0.6 + stair.drag.x * 2.4;
    const pitch = stair.mouse.y * 0.35 + stair.drag.y * 1.2;
    look.current.x += yaw;
    look.current.y += pitch;
    pos.current.x += stair.mouse.x * 0.2;
    const k = 1 - Math.pow(mode === 'explore' ? 0.04 : 0.0015, dt);
    if (!curLook.current) { curLook.current = look.current.clone(); camera.position.copy(pos.current); }
    camera.position.lerp(pos.current, k);
    curLook.current.lerp(look.current, k);
    camera.lookAt(curLook.current);
    if (!stair.drag.active) { stair.drag.x *= 0.94; stair.drag.y *= 0.94; }

    // environment by where the camera is: street → lobby → story hall → bright summit
    const z = camera.position.z;
    const fog = scene.fog as THREE.Fog;
    const outside = z > 13.6;
    sky.visible = outside;
    if (outside) { fogTarget.current = { near: 60, far: 260 }; C.tmp.copy(C.haze); }
    else if (z > 0.2) { fogTarget.current = { near: 45, far: 140 }; C.tmp.copy(C.navy).lerp(C.lobby, 0.15); }
    else {
      const b = mode === 'story' ? THREE.MathUtils.smoothstep(stair.p, 0.82, 0.98) : 0;
      fogTarget.current = { near: 9 + b * 10, far: 38 + b * 40 };
      C.tmp.copy(C.navy).lerp(C.light, b);
    }
    const f = 1 - Math.pow(0.02, dt);
    fog.color.lerp(C.tmp, f);
    fog.near += (fogTarget.current.near - fog.near) * f;
    fog.far += (fogTarget.current.far - fog.far) * f;
    bg.copy(fog.color);
    if (hemi.current) hemi.current.intensity = outside ? 1.1 : z > 0.2 ? 0.42 : 0.9 + THREE.MathUtils.smoothstep(stair.p, 0.82, 0.98) * 1.4;
    if (key.current) {
      key.current.intensity = outside ? 2.6 : 1.4;
      key.current.position.set(camera.position.x + 8, camera.position.y + 14, camera.position.z + 6);
      key.current.target.position.set(camera.position.x, camera.position.y - 2, camera.position.z - 8);
      key.current.target.updateMatrixWorld();
    }
  });

  return (
    <>
      <hemisphereLight ref={hemi} args={['#e4edff', '#4b5563', 1]} />
      <ambientLight intensity={0.2} />
      <directionalLight ref={key} position={[8, 16, 30]} intensity={2.4} color="#fff4e6" castShadow={shadows}
        shadow-mapSize={[2048, 2048]} shadow-camera-left={-22} shadow-camera-right={22} shadow-camera-top={22} shadow-camera-bottom={-22} shadow-camera-far={80} shadow-bias={-0.0004} shadow-normalBias={0.02} />
    </>
  );
}

export type StairSceneProps = {
  images: string[];
  active: number | null;
  onSelect?: (i: number) => void;
  lite: boolean;
  running: boolean;
  mode?: 'story' | 'explore';
  view?: string;
  onHotspot?: (id: string) => void;
  started?: boolean;
  reduced?: boolean;
};

export default function StairScene({ images, active, onSelect, lite, running, mode = 'story', view, onHotspot, started = true, reduced = false }: StairSceneProps) {
  const layout = useMemo(() => buildLayout(images.length), [images.length]);
  const shadows = !lite;
  return (
    <Canvas
      shadows={shadows}
      frameloop={running ? 'always' : 'never'}
      dpr={lite ? [1, 1.25] : [1, 1.6]}
      camera={{ position: [-11, 9, 88], fov: lite ? 60 : 50, near: 0.1, far: 900 }}
      gl={{ antialias: !lite, powerPreference: 'high-performance' }}
      onPointerMissed={() => { document.body.style.cursor = ''; }}
    >
      <Rig layout={layout} shadows={shadows} mode={mode} view={view} started={started} reduced={reduced} />
      <Building lite={lite} />
      {/* story hall floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -40]} receiveShadow={shadows}>
        <planeGeometry args={[18, 80]} />
        <meshStandardMaterial color="#14304d" roughness={0.6} metalness={0.2} />
      </mesh>
      <HallWalls flights={layout.flights} />
      <Steps layout={layout} shadows={shadows} />
      <Handrails layout={layout} />
      {layout.landings.map((L, i) => <Landing key={i} y={L.y} z={L.z} wide={i === images.length} shadows={shadows} />)}
      {images.map((img, i) => <Station key={i} i={i} layout={layout} image={img} active={active === i} onSelect={mode === 'story' ? onSelect : undefined} />)}
      <SummitPortal layout={layout} />
      <Sculptures layout={layout} count={lite ? 4 : 8} />
      <Particles layout={layout} count={lite ? 220 : 600} />
      {mode === 'explore' && onHotspot && Object.entries(HOTSPOTS).map(([id, p]) => <Hotspot key={id} id={id} pos={p} active={view === id} onPick={onHotspot} />)}
    </Canvas>
  );
}
