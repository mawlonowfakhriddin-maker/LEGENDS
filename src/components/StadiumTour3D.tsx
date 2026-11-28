import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import {
  ChevronDown,
  ChevronUp,
  Maximize2,
  Minimize2,
  Moon,
  RotateCw,
  Sun,
  MapPin,
} from 'lucide-react';
import { STADIUM_TOURS, StadiumHotspot, StadiumTourConfig } from '../data/footballData';
import { buildStadiumGroup, BuiltStadium } from '../three/stadiumBuilder';

interface StadiumTour3DProps {
  selectedStadiumId: StadiumTourConfig['id'];
  onSelectStadium: (id: StadiumTourConfig['id']) => void;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
}

// Pre-allocated helpers for zero GC in tick/raycast
const _raycaster = new THREE.Raycaster();
_raycaster.layers.set(1);
const _pointer = new THREE.Vector2();

function detectSoftwareGl(): boolean {
  try {
    const gl = document.createElement('canvas').getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return false;
  }
}

export const StadiumTour3D: React.FC<StadiumTour3DProps> = ({
  selectedStadiumId,
  onSelectStadium,
  isFullscreen,
  onToggleFullscreen,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [isNight, setIsNight] = useState(true);
  const [autoRotate, setAutoRotate] = useState(true);
  const [hudCollapsed, setHudCollapsed] = useState(false);
  const [activePresetId, setActivePresetId] = useState<string>('overview');
  const [activeHotspot, setActiveHotspot] = useState<StadiumHotspot | null>(null);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  const stadium = STADIUM_TOURS.find((s) => s.id === selectedStadiumId) ?? STADIUM_TOURS[0];

  // Mutable refs so React UI updates never tear down the WebGL context
  const cameraGoalRef = useRef<{
    active: boolean;
    pos: THREE.Vector3;
    target: THREE.Vector3;
  }>({
    active: false,
    pos: new THREE.Vector3(...stadium.cameraPresets[0].position),
    target: new THREE.Vector3(...stadium.cameraPresets[0].target),
  });

  const autoRotateRef = useRef(autoRotate);
  autoRotateRef.current = autoRotate;

  const sceneRefs = useRef<{
    renderer?: THREE.WebGLRenderer;
    scene?: THREE.Scene;
    camera?: THREE.PerspectiveCamera;
    controls?: OrbitControls;
    built?: BuiltStadium;
    hemiLight?: THREE.HemisphereLight;
    keyLight?: THREE.DirectionalLight;
    rimLight?: THREE.DirectionalLight;
    isSoftwareGl: boolean;
  }>({ isSoftwareGl: false });

  const flyTo = (pos: [number, number, number], target: [number, number, number]) => {
    cameraGoalRef.current.pos.set(pos[0], pos[1], pos[2]);
    cameraGoalRef.current.target.set(target[0], target[1], target[2]);
    cameraGoalRef.current.active = true;
  };

  // Keyboard shortcut 'H' to toggle HUD dock
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'h' || e.key === 'H') {
        if (document.activeElement?.tagName !== 'INPUT' && document.activeElement?.tagName !== 'TEXTAREA') {
          setHudCollapsed((prev) => !prev);
        }
      }
      if (e.key === 'Escape' && isFullscreen) {
        onToggleFullscreen();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isFullscreen, onToggleFullscreen]);

  // Initialize Three.js WebGL scene ONCE
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareGl();
    sceneRefs.current.isSoftwareGl = isSoftwareGl;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglUnavailable(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const bgHex = 0x0b1220;
    scene.background = new THREE.Color(bgHex);
    scene.fog = new THREE.FogExp2(bgHex, 0.0042);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTexture = pmremGenerator.fromScene(roomEnv, 0.04).texture;
    scene.environment = envTexture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(
      46,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.5,
      600,
    );
    camera.position.set(...stadium.cameraPresets[0].position);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.minDistance = 12;
    controls.maxDistance = 150;
    controls.maxPolarAngle = Math.PI / 2 - 0.04;
    controls.minPolarAngle = 0.14;
    controls.target.set(...stadium.cameraPresets[0].target);

    // Cancel scripted fly-to when user manually drags/zooms
    const onControlStart = () => {
      cameraGoalRef.current.active = false;
    };
    controls.addEventListener('start', onControlStart);

    // Three-point warm/cool stadium lighting rig
    const hemiLight = new THREE.HemisphereLight(0x93c5fd, 0x1e293b, 0.75);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff7ed, 2.2);
    keyLight.position.set(55, 85, 45);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    keyLight.shadow.camera.near = 10;
    keyLight.shadow.camera.far = 220;
    const d = 68;
    keyLight.shadow.camera.left = -d;
    keyLight.shadow.camera.right = d;
    keyLight.shadow.camera.top = d;
    keyLight.shadow.camera.bottom = -d;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x60a5fa, 0.9);
    rimLight.position.set(-60, 42, -55);
    scene.add(rimLight);

    // Subtle atmospheric stars / stadium night particles
    const starCount = 260;
    const starPositions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      const theta = (i * 2.39996) % (Math.PI * 2);
      const rad = 110 + (i % 70);
      starPositions[i * 3] = Math.cos(theta) * rad;
      starPositions[i * 3 + 1] = 28 + (i % 65);
      starPositions[i * 3 + 2] = Math.sin(theta) * rad;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    const starMat = new THREE.PointsMaterial({
      color: 0xe0f2fe,
      size: 0.7,
      transparent: true,
      opacity: 0.55,
    });
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    sceneRefs.current = {
      renderer,
      scene,
      camera,
      controls,
      hemiLight,
      keyLight,
      rimLight,
      isSoftwareGl,
    };

    // Context lost/restored handlers
    const handleContextLost = (e: Event) => {
      e.preventDefault();
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);

    // Pointer click raycasting on Layer 1 hotspot beacons
    let downX = 0;
    let downY = 0;
    const onPointerDown = (e: PointerEvent) => {
      downX = e.clientX;
      downY = e.clientY;
    };
    const onPointerUp = (e: PointerEvent) => {
      const dist = Math.hypot(e.clientX - downX, e.clientY - downY);
      if (dist > 6) return; // Dragging camera, not clicking
      const built = sceneRefs.current.built;
      if (!built) return;
      const rect = renderer.domElement.getBoundingClientRect();
      _pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      _pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      _raycaster.setFromCamera(_pointer, camera);
      const hits = _raycaster.intersectObjects(built.hotspotMeshes, false);
      if (hits.length > 0) {
        const hsId = hits[0].object.userData.hotspotId as string;
        const currentConfig =
          STADIUM_TOURS.find((s) => s.id === selectedStadiumRef.current) ?? STADIUM_TOURS[0];
        const found = currentConfig.hotspots.find((h) => h.id === hsId);
        if (found) {
          setActiveHotspot(found);
          setActivePresetId('');
          flyTo(found.cameraPos, found.cameraTarget);
        }
      }
    };

    let lastHoverCheck = 0;
    const onPointerMove = (e: PointerEvent) => {
      const now = performance.now();
      if (now - lastHoverCheck < 50) return;
      lastHoverCheck = now;
      const built = sceneRefs.current.built;
      if (!built) return;
      const rect = renderer.domElement.getBoundingClientRect();
      _pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      _pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      _raycaster.setFromCamera(_pointer, camera);
      const hits = _raycaster.intersectObjects(built.hotspotMeshes, false);
      renderer.domElement.style.cursor = hits.length > 0 ? 'pointer' : 'grab';
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointerup', onPointerUp);
    renderer.domElement.addEventListener('pointermove', onPointerMove);

    // ResizeObserver so both inline and fullscreen transitions resize cleanly
    const resizeObserver = new ResizeObserver(() => {
      if (!container) return;
      const w = container.clientWidth;
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    // Paced Animation Loop (Software WebGL safe)
    const clock = new THREE.Clock();
    let frameId = 0;
    let disposed = false;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function tick() {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.1);
      const elapsed = clock.getElapsedTime();

      // Smooth exponential camera fly-to
      const goal = cameraGoalRef.current;
      if (goal.active) {
        const lambda = 4.5;
        camera.position.x = THREE.MathUtils.damp(camera.position.x, goal.pos.x, lambda, delta);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, goal.pos.y, lambda, delta);
        camera.position.z = THREE.MathUtils.damp(camera.position.z, goal.pos.z, lambda, delta);

        controls.target.x = THREE.MathUtils.damp(controls.target.x, goal.target.x, lambda, delta);
        controls.target.y = THREE.MathUtils.damp(controls.target.y, goal.target.y, lambda, delta);
        controls.target.z = THREE.MathUtils.damp(controls.target.z, goal.target.z, lambda, delta);

        if (
          camera.position.distanceTo(goal.pos) < 0.25 &&
          controls.target.distanceTo(goal.target) < 0.2
        ) {
          goal.active = false;
        }
      }

      controls.autoRotate = !isSoftwareGl && autoRotateRef.current && !goal.active;
      controls.autoRotateSpeed = 0.65;
      controls.update();

      // Animate 3D Stadium Elements (match ball arc, LED ribbon scroll, hotspot beacons)
      const built = sceneRefs.current.built;
      if (built) {
        built.ribbonTexture.offset.x = (elapsed * 0.035) % 1;
        built.ballMesh.position.y = 0.52 + Math.abs(Math.sin(elapsed * 2.2)) * 1.45;
        built.ballMesh.rotation.y = elapsed * 1.4;
        built.ballMesh.rotation.x = elapsed * 0.9;

        built.hotspotMeshes.forEach((beacon, idx) => {
          beacon.rotation.y = elapsed * 1.3 + idx;
          beacon.position.y += Math.sin(elapsed * 2.4 + idx) * 0.004;
        });
      }

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      controls.removeEventListener('start', onControlStart);
      controls.dispose();
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      if (sceneRefs.current.built) {
        scene.remove(sceneRefs.current.built.group);
        sceneRefs.current.built.dispose();
      }
      starGeo.dispose();
      starMat.dispose();
      envTexture.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  const selectedStadiumRef = useRef(selectedStadiumId);
  selectedStadiumRef.current = selectedStadiumId;

  // Rebuild stadium mesh & lighting atmosphere when stadium or Day/Night changes
  useEffect(() => {
    const { scene, renderer, hemiLight, keyLight, rimLight, isSoftwareGl } = sceneRefs.current;
    if (!scene || !renderer || !hemiLight || !keyLight || !rimLight) return;

    // Remove previous stadium cleanly
    if (sceneRefs.current.built) {
      scene.remove(sceneRefs.current.built.group);
      sceneRefs.current.built.dispose();
    }

    const built = buildStadiumGroup(stadium, renderer, isNight);
    scene.add(built.group);
    sceneRefs.current.built = built;

    // Update sky, fog & 3-point light temperatures
    const bgHex = isNight ? 0x0b1220 : 0xdbeafe;
    scene.background = new THREE.Color(bgHex);
    scene.fog = new THREE.FogExp2(bgHex, isNight ? 0.0042 : 0.0028);

    if (isNight) {
      hemiLight.color.setHex(0x93c5fd);
      hemiLight.groundColor.setHex(0x1e293b);
      hemiLight.intensity = 0.78;
      keyLight.color.setHex(0xfff7ed);
      keyLight.intensity = 2.25;
      rimLight.intensity = 0.95;
    } else {
      hemiLight.color.setHex(0xe0f2fe);
      hemiLight.groundColor.setHex(0xd6d0c4);
      hemiLight.intensity = 1.1;
      keyLight.color.setHex(0xfffbeb);
      keyLight.intensity = 2.6;
      rimLight.intensity = 0.55;
    }

    if (!isSoftwareGl) {
      renderer.compile(scene, sceneRefs.current.camera!);
    }

    // Smoothly fly to overview preset when switching stadiums
    const overview = stadium.cameraPresets[0];
    setActivePresetId(overview.id);
    setActiveHotspot(null);
    flyTo(overview.position, overview.target);
  }, [stadium, isNight]);

  return (
    <section
      id="virtual-stadionlar"
      className={
        isFullscreen
          ? 'fixed inset-0 z-50 bg-[#0B1220] flex flex-col'
          : 'py-16 lg:py-24 bg-[#FBF9F5]'
      }
    >
      <div className={isFullscreen ? 'flex-1 flex flex-col h-full' : 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'}>
        {/* Inline Editorial Header (hidden in Fullscreen to maximize 3D viewport) */}
        {!isFullscreen && (
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#78350F] font-medium mb-2">
                Virtual Olamga Sayohat · Three.js 3D
              </p>
              <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl lg:text-5xl font-semibold text-stone-950 tracking-tight">
                Afsonaviy Stadionlarga 3D Sayohat
              </h2>
            </div>

            <p className="text-sm text-stone-600 max-w-md leading-relaxed">
              Sichqoncha bilan stadionni 360° aylantiring, yaqinlashtiring va maydon ustidagi
              oltin nuqtalarni bosib har bir hudud tarixini kashf eting.
            </p>
          </div>
        )}

        {/* 3D Viewport Container */}
        <div
          className={
            isFullscreen
              ? 'relative flex-1 w-full h-full overflow-hidden bg-[#0B1220]'
              : 'relative w-full h-[640px] lg:h-[720px] rounded-2xl overflow-hidden border border-stone-300 bg-[#0B1220] shadow-md'
          }
        >
          {/* Isolated WebGL Mount Point */}
          <div ref={mountRef} className="w-full h-full" />

          {/* WebGL Fallback if unavailable */}
          {webglUnavailable && (
            <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center text-stone-200 bg-[#0B1220]">
              <p className="font-[family-name:var(--font-display)] text-3xl font-semibold mb-2">
                {stadium.name}
              </p>
              <p className="text-sm text-stone-400 max-w-md">
                {stadium.architecturalSummary}
              </p>
            </div>
          )}

          {/* Top-Left Minimal Stadium Title Readout (No backdrop-blur over WebGL) */}
          <div className="pointer-events-none absolute top-4 left-4 right-4 sm:right-auto sm:max-w-md z-10">
            <div className="pointer-events-auto inline-block rounded-xl bg-[#0B1220]/90 border border-white/15 px-4 py-3 text-[#FBF9F5]">
              <p className="text-[11px] uppercase tracking-[0.18em] text-amber-300 font-medium">
                {stadium.clubOrNation} · {stadium.city}
              </p>
              <h3 className="font-[family-name:var(--font-display)] text-2xl font-semibold leading-tight mt-0.5">
                {stadium.name}
              </h3>
              <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-stone-300 tabular-nums">
                <span>Sigʻimi: {stadium.capacity}</span>
                <span aria-hidden="true">·</span>
                <span>Ochilgan: {stadium.opened}</span>
              </div>
            </div>
          </div>

          {/* Unified Collapsible Bottom Control Dock (Zero Viewport Occlusion) */}
          <div
            className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center transition-transform duration-300 ease-out"
            style={{ width: 'min(960px, 94vw)' }}
          >
            {/* Collapse / Expand Toggle */}
            <button
              type="button"
              onClick={() => setHudCollapsed((c) => !c)}
              className="mb-2 inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium text-stone-100 bg-[#0B1220]/92 border border-white/15 rounded-t-lg hover:bg-[#17223B] transition-colors cursor-pointer whitespace-nowrap"
            >
              {hudCollapsed ? (
                <>
                  <ChevronUp className="w-3.5 h-3.5" />
                  <span>Boshqaruvni koʻrsatish (H)</span>
                </>
              ) : (
                <>
                  <ChevronDown className="w-3.5 h-3.5" />
                  <span>Boshqaruvni yashirish (H)</span>
                </>
              )}
            </button>

            {!hudCollapsed && (
              <div className="w-full rounded-xl bg-[#0B1220]/94 border border-white/15 p-3.5 sm:p-4 text-[#FBF9F5] shadow-xl space-y-3">
                {/* Active Hotspot Detail Strip (if user clicked a 3D beacon or hotspot button) */}
                {activeHotspot && (
                  <div className="pb-3 border-b border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <p className="text-[11px] uppercase tracking-widest text-amber-300 font-medium">
                        {activeHotspot.zoneLabel} · {activeHotspot.factMetric}
                      </p>
                      <p className="text-sm font-semibold text-white mt-0.5">
                        {activeHotspot.title}
                      </p>
                      <p className="text-xs text-stone-300 mt-0.5 leading-relaxed max-w-3xl">
                        {activeHotspot.description}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveHotspot(null)}
                      className="self-start sm:self-center px-2.5 py-1 text-xs text-stone-300 hover:text-white border border-white/20 rounded-md cursor-pointer whitespace-nowrap shrink-0"
                    >
                      Yopish
                    </button>
                  </div>
                )}

                {/* Row 1: Stadium Selector + Environment & View Utilities */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-1.5 bg-white/5 p-1 rounded-lg">
                    {STADIUM_TOURS.map((st) => {
                      const active = st.id === selectedStadiumId;
                      return (
                        <button
                          key={st.id}
                          type="button"
                          onClick={() => onSelectStadium(st.id)}
                          className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                            active
                              ? 'bg-[#1E3A8A] text-white'
                              : 'text-stone-300 hover:text-white hover:bg-white/10'
                          }`}
                        >
                          {st.name.replace('Estadio ', '')}
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setIsNight((n) => !n)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md bg-white/10 hover:bg-white/15 text-stone-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {isNight ? <Moon className="w-3.5 h-3.5 text-amber-300" /> : <Sun className="w-3.5 h-3.5 text-amber-300" />}
                      <span>{isNight ? 'Kechki Chiroq' : 'Kunduzgi Nur'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setAutoRotate((r) => !r)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        autoRotate
                          ? 'bg-amber-500/20 text-amber-200 border border-amber-400/40'
                          : 'bg-white/10 text-stone-300 hover:bg-white/15'
                      }`}
                    >
                      <RotateCw className="w-3.5 h-3.5" />
                      <span>Aylanma Sayohat</span>
                    </button>

                    <button
                      type="button"
                      onClick={onToggleFullscreen}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md bg-white/10 hover:bg-white/15 text-stone-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {isFullscreen ? (
                        <>
                          <Minimize2 className="w-3.5 h-3.5" />
                          <span>Chiqish</span>
                        </>
                      ) : (
                        <>
                          <Maximize2 className="w-3.5 h-3.5" />
                          <span>Katta Ekran</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Row 2: Camera Presets + 3D Hotspot Quick-Jumps */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-white/10">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-[11px] uppercase tracking-wider text-stone-400 mr-1">
                      Kamera:
                    </span>
                    {stadium.cameraPresets.map((preset) => (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => {
                          setActivePresetId(preset.id);
                          setActiveHotspot(null);
                          flyTo(preset.position, preset.target);
                        }}
                        className={`px-2.5 py-1 text-xs rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          activePresetId === preset.id
                            ? 'bg-white text-stone-950 font-semibold'
                            : 'bg-white/5 text-stone-300 hover:bg-white/10 hover:text-white'
                        }`}
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-[11px] uppercase tracking-wider text-amber-300/90 mr-1">
                      Nuqtalar:
                    </span>
                    {stadium.hotspots.map((hs) => (
                      <button
                        key={hs.id}
                        type="button"
                        onClick={() => {
                          setActiveHotspot(hs);
                          setActivePresetId('');
                          flyTo(hs.cameraPos, hs.cameraTarget);
                        }}
                        className={`inline-flex items-center gap-1 px-2.5 py-1 text-xs rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          activeHotspot?.id === hs.id
                            ? 'bg-amber-400 text-stone-950 font-semibold'
                            : 'bg-amber-500/15 text-amber-200 hover:bg-amber-500/25'
                        }`}
                      >
                        <MapPin className="w-3 h-3" />
                        <span>{hs.title.split(' ')[0]}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Architectural Spec Strip below inline 3D viewport */}
        {!isFullscreen && (
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-stone-200">
            <div>
              <p className="text-xs uppercase tracking-widest text-stone-500 mb-1">Maydon Oʻlchami</p>
              <p className="font-[family-name:var(--font-mono)] text-sm font-semibold text-stone-900 tabular-nums">
                {stadium.dimensions}
              </p>
            </div>
            <div className="md:col-span-2">
              <p className="text-xs uppercase tracking-widest text-stone-500 mb-1">
                Meʼmoriy Tavsif
              </p>
              <p className="text-sm text-stone-700 leading-relaxed">
                {stadium.architecturalSummary}
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
