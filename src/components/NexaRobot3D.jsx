import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { createNexaSceneEnv, createNexaRobotRig } from '../utils/nexaRobot';

/**
 * Compact 3D NEXA AI Assistant badge rendered inside the floating chatbot trigger.
 * Tracks global pointer position smoothly, waves on hover, blinks naturally,
 * and falls back cleanly to the static mascot image if WebGL is unavailable.
 */
const NexaRobot3D = ({ isHovered = false, triggerSpinKey = 0, className = '' }) => {
  const hostRef = useRef(null);
  const stateRef = useRef({
    mx: 0,
    my: 0,
    hasMouse: false,
    hovered: isHovered,
    hitAnim: 0,
  });

  useEffect(() => {
    stateRef.current.hovered = isHovered;
  }, [isHovered]);

  useEffect(() => {
    if (triggerSpinKey > 0) {
      stateRef.current.hitAnim = 1;
    }
  }, [triggerSpinKey]);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch {
      const img = document.createElement('img');
      img.src = '/chatbot-icon.png';
      img.alt = 'SPIDEY AI';
      img.className = 'w-full h-full object-cover rounded-full';
      host.appendChild(img);
      return () => {
        if (img.parentNode === host) host.removeChild(img);
      };
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.NoToneMapping;
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 60);
    camera.position.set(0, 0, 10);

    const envRT = createNexaSceneEnv(THREE, renderer, scene);
    const rig = createNexaRobotRig(THREE, scene, { includeAuraRing: true });
    const { botRoot, botGroup, eyeGroupL, eyeGroupR, waveArm, auraRing, dispose } = rig;

    const handleResize = () => {
      const w = Math.max(host.clientWidth, Math.round(host.getBoundingClientRect().width), 64);
      const h = Math.max(host.clientHeight, Math.round(host.getBoundingClientRect().height), 64);
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();

      const visH = 2 * Math.tan((40 * Math.PI) / 360) * 10;
      const scale = (visH * 0.88) / 3.45;
      botRoot.scale.setScalar(scale);
      botRoot.position.set(0, 0.22 * scale, 0);
    };
    handleResize();

    let resizeObs = null;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObs = new ResizeObserver(() => handleResize());
      resizeObs.observe(host);
    }

    const onPointerMove = (e) => {
      const rect = host.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) / Math.max(260, window.innerWidth * 0.45);
      const dy = (e.clientY - cy) / Math.max(220, window.innerHeight * 0.45);
      stateRef.current.mx = Math.max(-1, Math.min(1, dx));
      stateRef.current.my = Math.max(-1, Math.min(1, dy));
      stateRef.current.hasMouse = true;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    let blinkTimer = 2.8;
    let floatPhase = 0;
    let rotX = -0.08;
    let rotY = -0.22;
    let rotZ = 0.03;
    let rafId = 0;
    let lastNow = performance.now();

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const step = (now) => {
      if (document.hidden) {
        rafId = 0;
        return;
      }

      const dt = Math.min(0.05, (now - lastNow) / 1000);
      lastNow = now;
      const st = stateRef.current;

      const targetRotX = st.hasMouse ? Math.max(-0.48, Math.min(0.48, st.my * 0.52)) : -0.08;
      const targetRotY = st.hasMouse ? Math.max(-0.55, Math.min(0.55, st.mx * 0.58)) : -0.22;
      const targetRotZ = st.hasMouse ? st.mx * 0.12 : 0.03;

      const ease = prefersReduced ? 0.4 : 1 - Math.pow(1 - 0.09, 60 * dt);
      rotX += (targetRotX - rotX) * ease;
      rotY += (targetRotY - rotY) * ease;
      rotZ += (targetRotZ - rotZ) * ease;

      if (!prefersReduced) {
        floatPhase += dt * (st.hovered ? 3.2 : 1.7);
        const visH = 2 * Math.tan((40 * Math.PI) / 360) * 10;
        const scale = (visH * 0.88) / 3.45;
        botRoot.position.y = 0.22 * scale + Math.sin(floatPhase) * 0.08;
        waveArm.rotation.z = -0.68 + Math.sin(floatPhase * 2.4) * (st.hovered ? 0.48 : 0.22);
        if (auraRing) auraRing.rotation.z += dt * (st.hovered ? 0.75 : 0.28);
      }

      let addY = 0;
      if (st.hitAnim > 0) {
        st.hitAnim = Math.max(0, st.hitAnim - dt * 1.8);
        addY = (1 - st.hitAnim) * Math.PI * 2;
      }

      botGroup.rotation.set(rotX, rotY + addY, rotZ);

      blinkTimer -= dt;
      if (blinkTimer <= 0) blinkTimer = 2.6 + Math.random() * 2.4;
      const eyeScaleY = blinkTimer < 0.14 ? 0.12 : 1;
      eyeGroupL.scale.y = eyeScaleY;
      eyeGroupR.scale.y = eyeScaleY;

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(step);
    };

    const onVisibility = () => {
      if (!document.hidden && !rafId) {
        lastNow = performance.now();
        rafId = requestAnimationFrame(step);
      }
    };
    document.addEventListener('visibilitychange', onVisibility);
    rafId = requestAnimationFrame(step);

    return () => {
      resizeObs?.disconnect();
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('visibilitychange', onVisibility);
      cancelAnimationFrame(rafId);
      envRT.dispose();
      dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={hostRef} className={`w-full h-full pointer-events-none ${className}`} aria-hidden="true" />;
};

export default NexaRobot3D;
