import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import {
  computeParticleControlState,
  generateHologramTargets,
} from '../../lib/shorts_lab_engine.mjs';

const PARTICLE_COUNT = 2200;

function createGlowSpriteTexture() {
  const size = 64;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  const grad = ctx.createRadialGradient(size / 2, size / 2, 1, size / 2, size / 2, size / 2);
  grad.addColorStop(0, 'rgba(255,255,255,1)');
  grad.addColorStop(0.28, 'rgba(255,255,255,0.88)');
  grad.addColorStop(0.65, 'rgba(180,220,255,0.28)');
  grad.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function detectSoftwareWebGL() {
  try {
    const gl = document.createElement('canvas').getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export function HologramParticleViewport({
  shapeId = 'galaxy',
  pinchSpan = 0.52,
  isOpenPalm = false,
  burstTrigger = 0,
  handX = 0.5,
  handY = 0.5,
  isDark = true,
  active = true,
  canvasExportRef = null,
  onPointerInteract = null,
}) {
  const mountRef = useRef(null);
  const [contextError, setContextError] = useState(false);

  // Store reactive props in refs so WebGLRenderer mounts once and never tears down on UI state changes
  const stateRef = useRef({
    shapeId,
    pinchSpan,
    isOpenPalm,
    handX,
    handY,
    isDark,
    active,
    burstEnergy: 0,
    lastBurstTrigger: burstTrigger,
    pointerDown: false,
    pointerX: 0.5,
    pointerY: 0.5,
  });

  const targetBuffersRef = useRef({
    shapeId: null,
    positions: null,
    colors: null,
  });
  const wakeUpRef = useRef(null);

  useEffect(() => {
    const s = stateRef.current;
    const becameActive = !s.active && active;
    s.pinchSpan = pinchSpan;
    s.isOpenPalm = isOpenPalm;
    s.handX = handX;
    s.handY = handY;
    s.isDark = isDark;
    s.active = active;
    if (burstTrigger !== s.lastBurstTrigger) {
      s.lastBurstTrigger = burstTrigger;
      s.burstEnergy = 1.75;
    }
    if (s.shapeId !== shapeId) {
      s.shapeId = shapeId;
      const next = generateHologramTargets(shapeId, PARTICLE_COUNT);
      targetBuffersRef.current = next;
    }
    if (becameActive && typeof wakeUpRef.current === 'function') {
      wakeUpRef.current();
    }
  }, [shapeId, pinchSpan, isOpenPalm, burstTrigger, handX, handY, isDark, active]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return undefined;

    const isSoftwareGl = detectSoftwareWebGL();
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: false,
        powerPreference: 'high-performance',
        preserveDrawingBuffer: true,
      });
    } catch {
      setContextError(true);
      return undefined;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = false;

    const domCanvas = renderer.domElement;
    domCanvas.style.width = '100%';
    domCanvas.style.height = '100%';
    domCanvas.style.display = 'block';
    domCanvas.setAttribute('data-testid', 'hologram-webgl-canvas');
    container.innerHTML = '';
    container.appendChild(domCanvas);
    if (canvasExportRef) canvasExportRef.current = domCanvas;

    const scene = new THREE.Scene();
    const darkBg = new THREE.Color('#090517');
    const lightBg = new THREE.Color('#0F172A');
    scene.background = stateRef.current.isDark ? darkBg.clone() : lightBg.clone();
    scene.fog = new THREE.FogExp2(scene.background.getHex(), 0.055);

    const camera = new THREE.PerspectiveCamera(50, 16 / 9, 0.1, 60);
    camera.position.set(0, 0.55, 7.6);
    camera.lookAt(0, 0, 0);

    // Studio RoomEnvironment PBR reflections (mandatory per Three.js skill)
    let envTexture = null;
    try {
      const pmrem = new THREE.PMREMGenerator(renderer);
      envTexture = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
      scene.environment = envTexture;
      pmrem.dispose();
    } catch {
      // fallback lighting below still illuminates emitter rig
    }

    // Warm/cool 3-point lighting rig
    const hemiLight = new THREE.HemisphereLight(0x93c5fd, 0x1e1b4b, 0.9);
    scene.add(hemiLight);
    const keyLight = new THREE.DirectionalLight(0xfff1db, 1.45);
    keyLight.position.set(5, 6, 5);
    scene.add(keyLight);
    const rimLight = new THREE.DirectionalLight(0x38bdf8, 1.0);
    rimLight.position.set(-5, -2, -4);
    scene.add(rimLight);

    // Composite 4-part procedural Holo-Emitter pedestal + gyroscope gimbal (Group)
    const emitterGroup = new THREE.Group();
    emitterGroup.position.set(0, -2.65, 0);

    const basePlinthMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      metalness: 0.72,
      roughness: 0.34,
    });
    const accentTrimMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0ea5e9,
      emissiveIntensity: 0.65,
      metalness: 0.4,
      roughness: 0.22,
    });
    const lensMat = new THREE.MeshStandardMaterial({
      color: 0x67e8f9,
      emissive: 0x22d3ee,
      emissiveIntensity: 0.95,
      metalness: 0.15,
      roughness: 0.12,
    });

    const baseHull = new THREE.Mesh(new THREE.CylinderGeometry(1.45, 1.72, 0.22, 32), basePlinthMat);
    const collarRing = new THREE.Mesh(new THREE.TorusGeometry(1.18, 0.055, 12, 48), accentTrimMat);
    collarRing.rotation.x = Math.PI / 2;
    collarRing.position.y = 0.12;
    const innerLens = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.78, 0.08, 28), lensMat);
    innerLens.position.y = 0.12;
    const outerGimbal = new THREE.Mesh(new THREE.TorusGeometry(1.62, 0.028, 10, 48), basePlinthMat);
    outerGimbal.rotation.x = Math.PI / 2;
    outerGimbal.position.y = 0.04;

    emitterGroup.add(baseHull, collarRing, innerLens, outerGimbal);
    scene.add(emitterGroup);

    // Subtle spatial calibration grid beneath emitter
    const gridHelper = new THREE.GridHelper(16, 20, 0x38bdf8, 0x1e293b);
    gridHelper.position.y = -2.78;
    gridHelper.material.transparent = true;
    gridHelper.material.opacity = 0.22;
    scene.add(gridHelper);

    // Main 3D Morphing Particle Cloud
    const initialTargets = generateHologramTargets(stateRef.current.shapeId, PARTICLE_COUNT);
    targetBuffersRef.current = initialTargets;

    const currentPos = new Float32Array(initialTargets.positions);
    const currentCol = new Float32Array(initialTargets.colors);
    const explodeDirs = new Float32Array(PARTICLE_COUNT * 3);
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const idx = i * 3;
      const vx = currentPos[idx] || 0.1;
      const vy = currentPos[idx + 1] || 0.1;
      const vz = currentPos[idx + 2] || 0.1;
      const len = Math.hypot(vx, vy, vz) || 1;
      explodeDirs[idx] = vx / len;
      explodeDirs[idx + 1] = vy / len;
      explodeDirs[idx + 2] = vz / len;
    }

    const particleGeo = new THREE.BufferGeometry();
    const posAttr = new THREE.BufferAttribute(currentPos, 3);
    const colAttr = new THREE.BufferAttribute(currentCol, 3);
    particleGeo.setAttribute('position', posAttr);
    particleGeo.setAttribute('color', colAttr);

    const spriteTex = createGlowSpriteTexture();
    const particleMat = new THREE.PointsMaterial({
      size: 0.145,
      map: spriteTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.94,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true,
    });

    const holoGroup = new THREE.Group();
    const particleCloud = new THREE.Points(particleGeo, particleMat);
    holoGroup.add(particleCloud);

    // Subtle inner orbital rings around the particle cloud for sci-fi spatial depth
    const orbitRingA = new THREE.Mesh(
      new THREE.TorusGeometry(3.25, 0.012, 8, 64),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.22 })
    );
    orbitRingA.rotation.x = Math.PI * 0.42;
    const orbitRingB = new THREE.Mesh(
      new THREE.TorusGeometry(3.55, 0.01, 8, 64),
      new THREE.MeshBasicMaterial({ color: 0xa855f7, transparent: true, opacity: 0.18 })
    );
    orbitRingB.rotation.x = Math.PI * 0.62;
    orbitRingB.rotation.y = Math.PI * 0.25;
    holoGroup.add(orbitRingA, orbitRingB);
    scene.add(holoGroup);

    const handleResize = () => {
      const w = Math.max(240, container.clientWidth || 640);
      const h = Math.max(200, container.clientHeight || 400);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };
    handleResize();

    const resizeObs = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(handleResize) : null;
    if (resizeObs) resizeObs.observe(container);

    const onContextLost = (ev) => {
      ev.preventDefault();
      setContextError(true);
    };
    const onContextRestored = () => {
      setContextError(false);
    };
    domCanvas.addEventListener('webglcontextlost', onContextLost, false);
    domCanvas.addEventListener('webglcontextrestored', onContextRestored, false);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    let disposed = false;
    let frameId = 0;
    let lastTimeMs = performance.now();
    let smoothScale = 1.0;
    let smoothDispersion = 0;
    let autoSpin = 0;

    function afterDraw(cb) {
      const gl = renderer.getContext();
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 90);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const status = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (status === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 8);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 85);
        }
      };
      frameId = window.setTimeout(poll, 8);
    }

    function tick() {
      if (disposed) return;
      const now = performance.now();
      const dt = Math.min(0.08, Math.max(0.004, (now - lastTimeMs) / 1000));
      lastTimeMs = now;

      const s = stateRef.current;
      if (!s.active || document.hidden) {
        frameId = window.setTimeout(tick, 220);
        return;
      }

      const activeX = s.pointerDown ? s.pointerX : s.handX;
      const activeY = s.pointerDown ? s.pointerY : s.handY;
      const ctrl = computeParticleControlState({
        pinchSpan: s.pinchSpan,
        isOpenPalm: s.isOpenPalm,
        handX: activeX,
        handY: activeY,
        burstEnergy: s.burstEnergy,
        dtSec: dt,
      });
      s.burstEnergy = ctrl.nextBurstEnergy;

      const morphRate = 1 - Math.exp(-5.4 * dt);
      const colorRate = 1 - Math.exp(-4.2 * dt);
      smoothScale = THREE.MathUtils.damp(smoothScale, ctrl.targetScale, 6.0, dt);
      smoothDispersion = THREE.MathUtils.damp(smoothDispersion, ctrl.dispersion, 5.2, dt);

      const tPos = targetBuffersRef.current.positions;
      const tCol = targetBuffersRef.current.colors;
      const posArr = posAttr.array;
      const colArr = colAttr.array;

      const waveT = now * 0.0014;
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const idx = i * 3;
        const disp = smoothDispersion * (1.25 + (i % 7) * 0.16);
        const shimmer = Math.sin(waveT + i * 0.03) * 0.035;
        const tx = tPos[idx] * smoothScale + explodeDirs[idx] * disp;
        const ty = tPos[idx + 1] * smoothScale + explodeDirs[idx + 1] * disp + shimmer;
        const tz = tPos[idx + 2] * smoothScale + explodeDirs[idx + 2] * disp;

        posArr[idx] += (tx - posArr[idx]) * morphRate;
        posArr[idx + 1] += (ty - posArr[idx + 1]) * morphRate;
        posArr[idx + 2] += (tz - posArr[idx + 2]) * morphRate;

        colArr[idx] += (tCol[idx] - colArr[idx]) * colorRate;
        colArr[idx + 1] += (tCol[idx + 1] - colArr[idx + 1]) * colorRate;
        colArr[idx + 2] += (tCol[idx + 2] - colArr[idx + 2]) * colorRate;
      }
      posAttr.needsUpdate = true;
      colAttr.needsUpdate = true;

      autoSpin += dt * 0.28;
      holoGroup.rotation.y = THREE.MathUtils.damp(holoGroup.rotation.y, autoSpin + ctrl.targetRotY, 4.5, dt);
      holoGroup.rotation.x = THREE.MathUtils.damp(holoGroup.rotation.x, ctrl.targetRotX * 0.7, 4.5, dt);
      orbitRingA.rotation.z += dt * 0.35;
      orbitRingB.rotation.z -= dt * 0.26;
      collarRing.rotation.z -= dt * 0.5;

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    wakeUpRef.current = () => {
      if (disposed) return;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      handleResize();
      lastTimeMs = performance.now();
      tick();
    };

    tick();

    return () => {
      disposed = true;
      wakeUpRef.current = null;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      if (resizeObs) resizeObs.disconnect();
      domCanvas.removeEventListener('webglcontextlost', onContextLost);
      domCanvas.removeEventListener('webglcontextrestored', onContextRestored);
      if (canvasExportRef && canvasExportRef.current === domCanvas) {
        canvasExportRef.current = null;
      }
      particleGeo.dispose();
      particleMat.dispose();
      spriteTex.dispose();
      basePlinthMat.dispose();
      accentTrimMat.dispose();
      lensMat.dispose();
      if (envTexture) envTexture.dispose();
      renderer.dispose();
    };
  }, []);

  const handlePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = Math.max(0, Math.min(1, (e.clientX - rect.left) / Math.max(1, rect.width)));
    const ny = Math.max(0, Math.min(1, (e.clientY - rect.top) / Math.max(1, rect.height)));
    stateRef.current.pointerX = nx;
    stateRef.current.pointerY = ny;
    if (onPointerInteract) onPointerInteract({ nx, ny, down: stateRef.current.pointerDown });
  };

  if (contextError) {
    return (
      <div
        className="w-full h-full flex flex-col items-center justify-center bg-[#090517] text-slate-200 p-6 text-center"
        data-testid="hologram-fallback"
      >
        <p className="font-display font-bold text-base">3D Hologram Preview Standby</p>
        <p className="text-xs opacity-70 mt-1 max-w-sm">
          WebGL context is temporarily unavailable on this display adapter. Air Canvas, Radial Menu, and Air Synth remain fully active.
        </p>
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      data-testid="hologram-viewport"
      data-shape={shapeId}
      className="w-full h-full relative cursor-grab active:cursor-grabbing select-none"
      onPointerDown={(e) => {
        stateRef.current.pointerDown = true;
        handlePointerMove(e);
      }}
      onPointerMove={handlePointerMove}
      onPointerUp={() => {
        stateRef.current.pointerDown = false;
      }}
      onPointerLeave={() => {
        stateRef.current.pointerDown = false;
      }}
    />
  );
}
