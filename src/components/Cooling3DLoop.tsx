import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { Language } from '../types/booking';

interface Cooling3DLoopProps {
  language: Language;
  activeStage: number;
  compact?: boolean;
  onWebGLError?: () => void;
}

interface BayDefinition {
  id: string;
  stageMatch: number[];
  labelEn: string;
  labelRoman: string;
  labelUr: string;
}

const BAYS: BayDefinition[] = [
  {
    id: 'split-ac',
    stageMatch: [0],
    labelEn: 'Air Conditioner',
    labelRoman: 'Air Conditioner (AC)',
    labelUr: 'ایئر کنڈیشنر (AC)',
  },
  {
    id: 'refrigerator',
    stageMatch: [1],
    labelEn: 'Refrigerator',
    labelRoman: 'Refrigerator',
    labelUr: 'ریفریجریٹر',
  },
  {
    id: 'compressor',
    stageMatch: [2],
    labelEn: 'Compressor',
    labelRoman: 'Compressor',
    labelUr: 'کمپریسر',
  },
  {
    id: 'evaporator-coil',
    stageMatch: [0, 1],
    labelEn: 'Evaporator Coil',
    labelRoman: 'Evaporator Coil',
    labelUr: 'ایواپوریٹر کوائل',
  },
  {
    id: 'condenser-fan',
    stageMatch: [2, 3],
    labelEn: 'Condenser Fan',
    labelRoman: 'Condenser Fan',
    labelUr: 'کنڈینسر فین',
  },
  {
    id: 'capillary-loop',
    stageMatch: [3],
    labelEn: 'Capillary & Gas',
    labelRoman: 'Capillary & Gas',
    labelUr: 'کیپلری اور گیس',
  },
];

const _vec3 = new THREE.Vector3();

function createRoundedRectShape(width: number, height: number, radius: number): THREE.Shape {
  const shape = new THREE.Shape();
  const x = -width / 2;
  const y = -height / 2;
  shape.moveTo(x + radius, y);
  shape.lineTo(x + width - radius, y);
  shape.quadraticCurveTo(x + width, y, x + width, y + radius);
  shape.lineTo(x + width, y + height - radius);
  shape.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  shape.lineTo(x + radius, y + height);
  shape.quadraticCurveTo(x, y + height, x, y + height - radius);
  shape.lineTo(x, y + radius);
  shape.quadraticCurveTo(x, y, x + radius, y);
  return shape;
}

function detectSoftwareWebGL(): boolean {
  try {
    const probe = document.createElement('canvas');
    const gl = probe.getContext('webgl2') || probe.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) ?? '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export function Cooling3DLoop({
  language,
  activeStage,
  compact = false,
  onWebGLError,
}: Cooling3DLoopProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<number>(activeStage);
  const onErrorRef = useRef(onWebGLError);

  stageRef.current = activeStage;
  onErrorRef.current = onWebGLError;

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareWebGL();
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
        alpha: false,
      });
    } catch {
      onErrorRef.current?.();
      return;
    }

    let currentW = Math.max(container.clientWidth, 300);
    let currentH = Math.max(container.clientHeight, 210);

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(currentW, currentH, false);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.pointerEvents = 'none';
    container.appendChild(renderer.domElement);

    // Studio Reflection Environment shared across all 6 sub-scenes
    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmrem.fromScene(roomEnv, 0.04);
    roomEnv.dispose();
    pmrem.dispose();

    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];
    const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
      geometries.push(g);
      return g;
    };
    const trackMat = <T extends THREE.Material>(m: T): T => {
      materials.push(m);
      return m;
    };

    // PBR Materials
    const plinthMat = trackMat(
      new THREE.MeshStandardMaterial({ color: 0x13203b, metalness: 0.5, roughness: 0.6 })
    );
    const plinthRingMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x38bdf8,
        emissive: 0x0284c7,
        emissiveIntensity: 0.45,
        metalness: 0.8,
        roughness: 0.2,
      })
    );
    const acShellMat = trackMat(
      new THREE.MeshStandardMaterial({ color: 0xf1f5f9, metalness: 0.08, roughness: 0.22 })
    );
    const darkTrimMat = trackMat(
      new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.55, roughness: 0.35 })
    );
    const fridgeMetalMat = trackMat(
      new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.65, roughness: 0.24 })
    );
    const chromeMat = trackMat(
      new THREE.MeshStandardMaterial({ color: 0xf8fafc, metalness: 0.94, roughness: 0.12 })
    );
    const compressorMat = trackMat(
      new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.76, roughness: 0.28 })
    );
    const rubberMat = trackMat(
      new THREE.MeshStandardMaterial({ color: 0x090d16, metalness: 0.05, roughness: 0.9 })
    );
    const copperMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xd97745,
        emissive: 0x7c2d12,
        emissiveIntensity: 0.18,
        metalness: 0.88,
        roughness: 0.2,
      })
    );
    const finMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x93c5fd,
        emissive: 0x0369a1,
        emissiveIntensity: 0.35,
        metalness: 0.78,
        roughness: 0.24,
      })
    );
    const cyanGlowMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xe0f2fe,
        emissive: 0x38bdf8,
        emissiveIntensity: 0.95,
        roughness: 0.18,
      })
    );
    const amberGlowMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xfdba74,
        emissive: 0xea580c,
        emissiveIntensity: 0.85,
        metalness: 0.4,
        roughness: 0.22,
      })
    );
    const condenserHousingMat = trackMat(
      new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.45, roughness: 0.55 })
    );
    const fanBladeMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x38bdf8,
        emissive: 0x075985,
        emissiveIntensity: 0.28,
        metalness: 0.25,
        roughness: 0.32,
      })
    );

    const basePedestalGeo = trackGeo(new THREE.CylinderGeometry(0.95, 1.04, 0.09, 36));
    const baseRingGeo = trackGeo(new THREE.TorusGeometry(0.95, 0.018, 10, 48));

    interface BayScene {
      scene: THREE.Scene;
      camera: THREE.PerspectiveCamera;
      turntable: THREE.Group;
      accentRing: THREE.Mesh;
      stageMatch: number[];
    }

    const bays: BayScene[] = [];

    const createBayScene = (stageMatch: number[], camY = 1.05, camZ = 3.2): BayScene => {
      const scene = new THREE.Scene();
      scene.background = new THREE.Color(0x0b1324);
      scene.environment = envTarget.texture;

      const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 20);
      camera.position.set(0, camY, camZ);
      camera.lookAt(0, 0.42, 0);

      scene.add(new THREE.HemisphereLight(0x93c5fd, 0x0f172a, 0.9));
      const key = new THREE.DirectionalLight(0xfff1dc, 1.9);
      key.position.set(3, 5, 4);
      scene.add(key);
      const rim = new THREE.DirectionalLight(0x38bdf8, 1.25);
      rim.position.set(-3, 2.5, -3);
      scene.add(rim);

      const turntable = new THREE.Group();
      scene.add(turntable);

      const ped = new THREE.Mesh(basePedestalGeo, plinthMat);
      ped.position.y = -0.045;
      turntable.add(ped);

      const ringMat = plinthRingMat.clone();
      materials.push(ringMat);
      const accentRing = new THREE.Mesh(baseRingGeo, ringMat);
      accentRing.rotation.x = Math.PI / 2;
      accentRing.position.y = 0.005;
      turntable.add(accentRing);

      return { scene, camera, turntable, accentRing, stageMatch };
    };

    // ---------------- BAY 0: Split AC Indoor Unit (No fixed °C) ----------------
    const bayAc = createBayScene([0], 0.95, 3.05);
    const acProfile = createRoundedRectShape(1.48, 0.48, 0.07);
    const acGeo = trackGeo(
      new THREE.ExtrudeGeometry(acProfile, {
        depth: 0.34,
        bevelEnabled: true,
        bevelThickness: 0.025,
        bevelSize: 0.025,
        bevelSegments: 3,
      })
    );
    acGeo.center();
    const acBody = new THREE.Mesh(acGeo, acShellMat);
    acBody.position.set(0, 0.52, 0);
    bayAc.turntable.add(acBody);

    const acFrontTrim = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(1.38, 0.055, 0.02)), darkTrimMat);
    acFrontTrim.position.set(0, 0.5, 0.195);
    bayAc.turntable.add(acFrontTrim);

    const acLedStrip = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.28, 0.018, 0.024)), cyanGlowMat);
    acLedStrip.position.set(0.45, 0.5, 0.198);
    bayAc.turntable.add(acLedStrip);

    const acLouver = new THREE.Group();
    acLouver.position.set(0, 0.32, 0.16);
    bayAc.turntable.add(acLouver);
    const acBlade = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(1.32, 0.036, 0.08)), acShellMat);
    acBlade.position.z = 0.02;
    acLouver.add(acBlade);

    // Airflow particles under Split AC
    const airDropletGeo = trackGeo(new THREE.SphereGeometry(0.028, 8, 8));
    const airDrops: { mesh: THREE.Mesh; phase: number; x: number }[] = [];
    for (let i = 0; i < 4; i++) {
      const m = new THREE.Mesh(airDropletGeo, cyanGlowMat);
      bayAc.turntable.add(m);
      airDrops.push({ mesh: m, phase: i / 4, x: -0.45 + i * 0.3 });
    }
    bays.push(bayAc);

    // ---------------- BAY 1: Double-Door Refrigerator ----------------
    const bayFridge = createBayScene([1], 1.1, 3.25);
    const fridgeGeo = trackGeo(
      new THREE.ExtrudeGeometry(createRoundedRectShape(0.76, 1.44, 0.05), {
        depth: 0.6,
        bevelEnabled: true,
        bevelThickness: 0.025,
        bevelSize: 0.025,
        bevelSegments: 2,
      })
    );
    fridgeGeo.center();
    const fridgeCabinet = new THREE.Mesh(fridgeGeo, fridgeMetalMat);
    fridgeCabinet.position.set(0, 0.76, 0);
    bayFridge.turntable.add(fridgeCabinet);

    const topDoor = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.72, 0.46, 0.05)), fridgeMetalMat);
    topDoor.position.set(0, 1.21, 0.33);
    bayFridge.turntable.add(topDoor);

    const botDoor = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.72, 0.86, 0.05)), fridgeMetalMat);
    botDoor.position.set(0, 0.51, 0.33);
    bayFridge.turntable.add(botDoor);

    const frostSeam = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.64, 0.028, 0.055)), cyanGlowMat);
    frostSeam.position.set(0, 0.96, 0.33);
    bayFridge.turntable.add(frostSeam);

    const hTop = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.016, 0.016, 0.28, 12)), chromeMat);
    hTop.position.set(0.28, 1.21, 0.38);
    bayFridge.turntable.add(hTop);

    const hBot = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.016, 0.016, 0.44, 12)), chromeMat);
    hBot.position.set(0.28, 0.62, 0.38);
    bayFridge.turntable.add(hBot);
    bays.push(bayFridge);

    // ---------------- BAY 2: Hermetic Compressor ----------------
    const bayComp = createBayScene([2], 0.95, 2.9);
    const compPts = [
      new THREE.Vector2(0, 0.04),
      new THREE.Vector2(0.32, 0.04),
      new THREE.Vector2(0.34, 0.08),
      new THREE.Vector2(0.34, 0.74),
      new THREE.Vector2(0.28, 0.86),
      new THREE.Vector2(0.14, 0.92),
      new THREE.Vector2(0, 0.94),
    ];
    const compBody = new THREE.Mesh(trackGeo(new THREE.LatheGeometry(compPts, 32)), compressorMat);
    bayComp.turntable.add(compBody);

    const compPlate = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.78, 0.04, 0.78)), condenserHousingMat);
    compPlate.position.y = 0.03;
    bayComp.turntable.add(compPlate);

    const compAccum = new THREE.Mesh(trackGeo(new THREE.CapsuleGeometry(0.11, 0.4, 8, 16)), compressorMat);
    compAccum.position.set(-0.4, 0.44, 0.05);
    bayComp.turntable.add(compAccum);

    const compStub1 = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.035, 0.035, 0.22, 12)), copperMat);
    compStub1.position.set(0.18, 0.94, 0);
    bayComp.turntable.add(compStub1);

    const compCollar = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(0.35, 0.022, 10, 32)), amberGlowMat);
    compCollar.rotation.x = Math.PI / 2;
    compCollar.position.y = 0.68;
    bayComp.turntable.add(compCollar);
    bays.push(bayComp);

    // ---------------- BAY 3: Evaporator Coil ----------------
    const bayEvap = createBayScene([0, 1], 0.95, 2.95);
    const finCount = 20;
    const finGeo = trackGeo(new THREE.BoxGeometry(0.016, 0.62, 0.26));
    const finInst = new THREE.InstancedMesh(finGeo, finMat, finCount);
    const finDummy = new THREE.Object3D();
    for (let i = 0; i < finCount; i++) {
      finDummy.position.set(-0.52 + i * 0.055, 0.48, 0);
      finDummy.updateMatrix();
      finInst.setMatrixAt(i, finDummy.matrix);
    }
    finInst.instanceMatrix.needsUpdate = true;
    finInst.computeBoundingSphere();
    bayEvap.turntable.add(finInst);

    // Copper U-bend loops running back and forth across fins
    const evapPts: THREE.Vector3[] = [];
    for (let r = 0; r < 4; r++) {
      const y = 0.24 + r * 0.16;
      const z = r % 2 === 0 ? 0.06 : -0.06;
      if (r % 2 === 0) {
        evapPts.push(new THREE.Vector3(-0.62, y, z));
        evapPts.push(new THREE.Vector3(0.62, y, z));
      } else {
        evapPts.push(new THREE.Vector3(0.62, y, z));
        evapPts.push(new THREE.Vector3(-0.62, y, z));
      }
    }
    const evapCurve = new THREE.CatmullRomCurve3(evapPts);
    bayEvap.turntable.add(
      new THREE.Mesh(trackGeo(new THREE.TubeGeometry(evapCurve, 64, 0.024, 10, false)), copperMat)
    );
    bays.push(bayEvap);

    // ---------------- BAY 4: Outdoor Condenser & Spinning Fan ----------------
    const bayCond = createBayScene([2, 3], 0.95, 3.05);
    const condBox = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(1.18, 0.88, 0.48)), condenserHousingMat);
    condBox.position.y = 0.46;
    bayCond.turntable.add(condBox);

    const shroud = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.32, 0.32, 0.05, 28)), rubberMat);
    shroud.rotation.x = Math.PI / 2;
    shroud.position.set(-0.14, 0.46, 0.23);
    bayCond.turntable.add(shroud);

    const condFanRotor = new THREE.Group();
    condFanRotor.position.set(-0.14, 0.46, 0.265);
    bayCond.turntable.add(condFanRotor);

    const fanHub = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.07, 0.07, 0.05, 16)), chromeMat);
    fanHub.rotation.x = Math.PI / 2;
    condFanRotor.add(fanHub);

    const fanBladeGeo = trackGeo(new THREE.BoxGeometry(0.095, 0.26, 0.015));
    for (let b = 0; b < 4; b++) {
      const wrap = new THREE.Group();
      wrap.rotation.z = (b * Math.PI) / 2;
      const blade = new THREE.Mesh(fanBladeGeo, fanBladeMat);
      blade.position.y = 0.16;
      blade.rotation.y = 0.35;
      wrap.add(blade);
      condFanRotor.add(wrap);
    }

    const condCoilPts: THREE.Vector3[] = [];
    for (let i = 0; i < 6; i++) {
      const y = 0.16 + i * 0.12;
      condCoilPts.push(new THREE.Vector3(0.61, y, i % 2 === 0 ? -0.18 : 0.18));
      condCoilPts.push(new THREE.Vector3(0.61, y, i % 2 === 0 ? 0.18 : -0.18));
    }
    bayCond.turntable.add(
      new THREE.Mesh(
        trackGeo(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(condCoilPts), 48, 0.018, 8, false)),
        copperMat
      )
    );
    bays.push(bayCond);

    // ---------------- BAY 5: Capillary Helix, Filter Drier & Refrigerant Loop ----------------
    const bayCap = createBayScene([3], 0.95, 2.95);
    const drierBody = new THREE.Mesh(trackGeo(new THREE.CapsuleGeometry(0.11, 0.36, 8, 18)), copperMat);
    drierBody.position.set(-0.36, 0.48, 0);
    bayCap.turntable.add(drierBody);

    // Coiled helical capillary tube
    const helixPts: THREE.Vector3[] = [];
    const turns = 4.5;
    const totalPts = 64;
    for (let i = 0; i <= totalPts; i++) {
      const t = i / totalPts;
      const angle = t * Math.PI * 2 * turns;
      helixPts.push(
        new THREE.Vector3(
          0.22 + Math.cos(angle) * 0.22,
          0.2 + t * 0.56,
          Math.sin(angle) * 0.22
        )
      );
    }
    const capCurve = new THREE.CatmullRomCurve3(helixPts);
    bayCap.turntable.add(
      new THREE.Mesh(trackGeo(new THREE.TubeGeometry(capCurve, 80, 0.018, 8, false)), copperMat)
    );

    const loopCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.36, 0.72, 0),
      new THREE.Vector3(-0.08, 0.88, 0.15),
      new THREE.Vector3(0.22, 0.76, 0.22),
      new THREE.Vector3(0.22, 0.2, 0.22),
      new THREE.Vector3(-0.36, 0.24, 0),
    ]);
    const beadGeo = trackGeo(new THREE.SphereGeometry(0.042, 10, 10));
    const flowBeads: { mesh: THREE.Mesh; offset: number }[] = [];
    for (let i = 0; i < 4; i++) {
      const m = new THREE.Mesh(beadGeo, i % 2 === 0 ? cyanGlowMat : amberGlowMat);
      bayCap.turntable.add(m);
      flowBeads.push({ mesh: m, offset: i / 4 });
    }
    bays.push(bayCap);

    // ResizeObserver for crisp multi-device sizing
    const handleResize = () => {
      if (!container) return;
      currentW = Math.max(container.clientWidth, 280);
      currentH = Math.max(container.clientHeight, 200);
      renderer.setSize(currentW, currentH, false);
    };
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    const clock = new THREE.Clock();
    let frameId = 0;
    let disposed = false;

    const afterDraw = (cb: () => void) => {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      if (!sync) {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      gl.flush();
      const poll = () => {
        if (disposed) {
          gl.deleteSync(sync);
          return;
        }
        const status = gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (status === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    };

    const tick = () => {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.1);
      const elapsed = clock.getElapsedTime();
      const stage = stageRef.current;

      // Continuous individual rotation on each bay's turntable
      for (let i = 0; i < bays.length; i++) {
        const bay = bays[i];
        bay.turntable.rotation.y += delta * (0.48 + (i % 2) * 0.08);

        const isHighlighted = bay.stageMatch.includes(stage);
        const ringMat = bay.accentRing.material as THREE.MeshStandardMaterial;
        ringMat.emissiveIntensity = THREE.MathUtils.damp(
          ringMat.emissiveIntensity,
          isHighlighted ? 1.25 : 0.25,
          6,
          delta
        );
      }

      // Specific part animations
      acLouver.rotation.x = 0.35 + Math.sin(elapsed * 2.1) * 0.28;
      condFanRotor.rotation.z -= delta * 8.2;

      for (let i = 0; i < airDrops.length; i++) {
        const d = airDrops[i];
        const p = (elapsed * 0.65 + d.phase) % 1;
        d.mesh.position.set(d.x, 0.28 - p * 0.3, 0.2 + p * 0.12);
        d.mesh.scale.setScalar(1 - p * 0.55);
      }

      for (let i = 0; i < flowBeads.length; i++) {
        const t = (elapsed * 0.34 + flowBeads[i].offset) % 1;
        loopCurve.getPointAt(t, _vec3);
        flowBeads[i].mesh.position.copy(_vec3);
      }

      // Render 3x2 Scissor Grid cleanly in one WebGL pass
      const cols = 3;
      const rows = 2;
      const cellW = currentW / cols;
      const cellH = currentH / rows;
      const cellAspect = cellW / cellH;

      renderer.setScissorTest(true);
      for (let idx = 0; idx < bays.length; idx++) {
        const col = idx % cols;
        const row = Math.floor(idx / cols);
        const vx = col * cellW;
        const vy = (rows - 1 - row) * cellH;

        const bay = bays[idx];
        if (Math.abs(bay.camera.aspect - cellAspect) > 0.01) {
          bay.camera.aspect = cellAspect;
          bay.camera.updateProjectionMatrix();
        }
        renderer.setViewport(vx, vy, cellW, cellH);
        renderer.setScissor(vx, vy, cellW, cellH);
        renderer.render(bay.scene, bay.camera);
      }
      renderer.setScissorTest(false);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();

      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      envTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      dir="ltr"
      aria-label="Non-touchable 3D rotating showcase of Split AC, Refrigerator, Compressor, Evaporator Coil, Condenser Fan, and Capillary Loop"
      className={`relative w-full ${
        compact ? 'h-56 sm:h-64' : 'h-64 sm:h-72'
      } pointer-events-none select-none overflow-hidden bg-[#0B1324]`}
    >
      <div ref={mountRef} className="absolute inset-0" />

      {/* Crisp non-touchable 3x2 blueprint dividers & part labels */}
      <div className="relative z-10 grid grid-cols-3 grid-rows-2 w-full h-full pointer-events-none">
        {BAYS.map((bay) => {
          const isActive = bay.stageMatch.includes(activeStage);
          const label =
            language === 'ur'
              ? bay.labelUr
              : language === 'roman'
                ? bay.labelRoman
                : bay.labelEn;

          return (
            <div
              key={bay.id}
              className={`border border-slate-800/75 flex items-end justify-center pb-1.5 px-1 transition-colors ${
                isActive ? 'border-sky-400/45' : ''
              }`}
            >
              <span
                className={`px-1.5 py-0.5 rounded text-[9px] sm:text-[10px] font-medium tracking-wide truncate bg-[#09101E]/90 border ${
                  isActive
                    ? 'text-sky-300 border-sky-500/40'
                    : 'text-slate-300 border-slate-800'
                }`}
              >
                {label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
