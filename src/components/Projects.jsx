import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import {
  FiExternalLink,
  FiGithub,
  FiCheckCircle,
  FiZap,
  FiDownload,
  FiPlay,
  FiX,
  FiArrowLeft,
  FiArrowRight,
} from 'react-icons/fi';
import ProjectPresentationModal from './ProjectPresentationModal';

/* ─────────────────────────────────────────────────────────────
   PORTFOLIO ARCHIVE CATALOG (6 Real Projects × 4 Loops = 24 Tapes)
   ───────────────────────────────────────────────────────────── */
const projectsList = [
  {
    id: 'labintel',
    category: 'ai-health',
    title: 'LabIntel – AI Lab Report Manager',
    subtitle: 'MULTI-TENANT CLOUD PATHOLOGY',
    year: '2026',
    genre: 'HEALTHCARE SaaS',
    tagline: 'AI-Powered Diagnostic Lab Management SaaS',
    color: '#1F3FB0',
    spineBg: 'linear-gradient(180deg, #1E3A8A 0%, #172554 100%)',
    spineAccent: '#60A5FA',
    spineCode: 'LIMS-01',
    hasDeck: true,
    deckFile: '/projects/labintel/Labintel_Presentation.pptx',
    deckLabel: 'PPTX',
    badge: 'Enterprise Healthcare',
    description:
      'AI-powered diagnostic lab management SaaS with separate secure portals for lab staff and patients. Extracts biomarker data with Vision AI & OCR and generates 9-section patient-friendly summaries.',
    link: 'https://labintelorg.vercel.app/lab/secondlab/login',
    github: 'https://github.com/Sayantanmaji2005',
    tech: ['React.js', 'Vite', 'Tailwind CSS', 'Node.js', 'Express.js', 'Groq AI', 'Llama 4 Vision', 'Google Gemini', 'OCR', 'Supabase', 'PostgreSQL', 'Twilio', 'Google Cloud TTS'],
    stats: [
      { label: 'Team Size', val: '10 Devs' },
      { label: 'Audio', val: '30s Hinglish' },
      { label: 'Infra Cost', val: '₹0 Bootstrap' },
    ],
    features: [
      'Separate secure portals for lab staff and patients with passwordless Twilio SMS OTP login',
      'Vision AI & OCR extract biomarker data into a 9-section health summary with dietary tips',
      'Reads a 30-second Hinglish audio summary via Google Cloud TTS with critical-value alerts',
      'Interactive longitudinal health-trend graphs & Supabase PostgreSQL multi-tenant RLS',
    ],
    previewImage: '/projects/labintel/labintel_lims_portal.jpg',
    previewBg: '#f4f7fc',
  },
  {
    id: 'labintel-ai',
    category: 'ai-health',
    title: 'LabIntel AI Co-Pilot',
    subtitle: 'MULTIMODAL CLINICAL INTELLIGENCE',
    year: '2026',
    genre: 'APPLIED AI',
    tagline: 'Multimodal Neural Report Translation',
    color: '#059669',
    spineBg: 'linear-gradient(180deg, #065F46 0%, #022C22 100%)',
    spineAccent: '#34D399',
    spineCode: 'AI-02',
    hasDeck: true,
    deckFile: '/projects/labintel/Labintel_Presentation.pptx',
    deckLabel: 'PPTX',
    badge: 'Certified AI Builder',
    description:
      'An intelligent medical copilot translating raw clinical test ranges into readable patient insights in 15 seconds, featuring voice report narration in Hindi, Bengali, Tamil, and Telugu.',
    link: 'https://labintelorg.vercel.app/',
    github: 'https://github.com/Sayantanmaji2005',
    tech: ['Groq Cloud API', 'Llama 3 (70B)', 'Gemini Vision OCR', 'Regional TTS', 'React', 'Zustand'],
    stats: [
      { label: 'Inference', val: '<200ms' },
      { label: 'Languages', val: '4 Regional' },
      { label: 'OCR Speed', val: '15s' },
    ],
    features: [
      'Voice Report Narration breaking language barriers for 300M+ Indians',
      'Gemini Vision OCR scanning paper reports into plain-language summaries',
      'Dynamic Biomarker Risk Score plotting historical organ parameters',
      'HIPAA-inspired anonymized data pipelines preventing patient PII leakage',
    ],
    previewImage: '/projects/labintel/labintel_ai_portal.jpg',
    previewBg: '#ffffff',
  },
  {
    id: 'indica',
    category: 'ai-voice',
    title: 'INDICA: The AI Indic Voice Assistant',
    subtitle: 'NATIVE ACOUSTIC VOICE REASONING',
    year: '2026',
    genre: 'MULTILINGUAL AI',
    tagline: 'Indic Dialect Voice Assistant & Multi-Engine Reasoning',
    color: '#D95332',
    spineBg: 'linear-gradient(180deg, #112A2A 0%, #071616 100%)',
    spineAccent: '#E86C4A',
    spineCode: 'AI-03',
    hasDeck: false,
    badge: '🎙️ AI Voice Assistant // Live',
    description:
      'INDICA replaces awkward machine transliteration with native acoustic reasoning. Speak in any Indian dialect—Indica retrieves live multi-engine evidence, analyzes dense documents, and speaks with human warmth.',
    link: 'https://ai-indic-voice-assistent.vercel.app/',
    github: 'https://github.com/Sayantanmaji2005/Ai-Indic-Voice-Assistent',
    tech: ['React.js', 'Voice AI Studio', 'Indic Acoustic Reasoning', 'Multi-Engine RAG', 'Document Analyzer', 'Tailwind CSS'],
    stats: [
      { label: 'Focus', val: 'Indic Voice' },
      { label: 'Engine', val: 'Multi-RAG' },
      { label: 'Status', val: 'Live App' },
    ],
    features: [
      'Native acoustic reasoning across diverse Indian dialects without transliteration lag',
      'Live multi-engine evidence retrieval and structured dense-document analysis',
      'Interactive Voice Studio & Tap-to-Speak Digital Worker live conversational mode',
      'Clean enterprise typography and low-latency multilingual audio synthesis',
    ],
    previewImage: '/projects/indica/indica_portal.jpg',
    previewBg: '#faf7f2',
  },
  {
    id: 'apnabite',
    category: 'fullstack',
    title: 'ApnaBite',
    subtitle: 'HYPERLOCAL FOOD ORDERING',
    year: '2026',
    genre: 'FOOD-TECH',
    tagline: 'Hyperlocal Food Ordering & Delivery Platform',
    color: '#EA580C',
    spineBg: 'linear-gradient(180deg, #9A3412 0%, #431407 100%)',
    spineAccent: '#FB923C',
    spineCode: 'FOOD-03',
    hasDeck: false,
    badge: '🍔 Food-Tech // Live Platform',
    description:
      'A full-stack hyperlocal food ordering and delivery platform bringing fresh local meals—from Biryani and Kathi Rolls to Bengali Specials—straight to doorsteps in Tier-2/3 towns with 1-tap ordering.',
    link: 'https://apna-bite.vercel.app/',
    github: 'https://github.com/Sayantanmaji2005',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS', 'REST APIs', 'JWT Auth'],
    stats: [
      { label: 'Status', val: 'Live App' },
      { label: 'Sector', val: 'Food-Tech' },
      { label: 'Delivery', val: 'Hyperlocal' },
    ],
    features: [
      'Location-aware hyperlocal delivery flow bringing fresh food to non-metro towns',
      'Curated category discovery across Biryani, Chicken/Mutton Specials, Rolls & Thalis',
      'Seamless cart, promo offers, and real-time order confirmation email notifications',
      'Responsive web & mobile-first interface engineered for fast 1-tap checkout',
    ],
    previewImage: '/projects/apnabite/apnabite_portal.jpg',
    previewBg: '#ffecd4',
  },
  {
    id: 'seedmart',
    category: 'fullstack',
    title: 'SeedMart',
    subtitle: 'SMART AGRO-COMMERCE PLATFORM',
    year: '2026',
    genre: 'AGRI-TECH',
    tagline: 'Smart Agro-Commerce & Seed Marketplace',
    color: '#10B981',
    spineBg: 'linear-gradient(180deg, #166534 0%, #052E16 100%)',
    spineAccent: '#4ADE80',
    spineCode: 'AGRI-04',
    hasDeck: false,
    badge: '🌱 Agro-Commerce // Demo Mode',
    demoNote: '⚡ Note: Platform is currently active in Demo / Testing Mode with sample seed catalogs.',
    description:
      'A modern full-stack e-commerce marketplace connecting farmers with certified seed suppliers, featuring seasonal crop catalogs, bulk weight tier pricing, and automated inventory logistics.',
    link: 'https://seed-mart-one.vercel.app/',
    github: 'https://github.com/Sayantanmaji2005',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS', 'REST APIs', 'JWT Auth'],
    stats: [
      { label: 'Status', val: 'Live Demo' },
      { label: 'Sector', val: 'Agri-Tech' },
      { label: 'Pricing', val: 'Tiered Bulk' },
    ],
    features: [
      'Seasonal seed categorization for Kharif, Rabi, and Zaid cultivation cycles',
      'Dynamic volume-based tier discounting engine for large farming collectives',
      'Real-time inventory thresholds, germination batch validation, and order tracking',
      'Farmer-friendly responsive portal with optimized high-speed mobile checkout',
    ],
    previewImage: '/projects/seedmart/seedmart_portal.jpg',
    previewBg: '#0c0e0c',
  },
  {
    id: 'bookstore',
    category: 'fullstack',
    title: 'Online Book Store',
    subtitle: 'MERN E-COMMERCE ARCHITECTURE',
    year: '2026',
    genre: 'FULL-STACK WEB',
    tagline: 'Modern MERN E-Commerce Architecture',
    color: '#7C3AED',
    spineBg: 'linear-gradient(180deg, #5B21B6 0%, #2E1065 100%)',
    spineAccent: '#C084FC',
    spineCode: 'MERN-05',
    hasDeck: true,
    deckFile: '/projects/bookstore/Online_Bookstore_Full_Stack_Project.pdf',
    deckLabel: 'PDF',
    badge: 'Full-Stack Web',
    description:
      'A complete e-commerce MERN platform to search, browse, and purchase catalog items with secure checkouts, admin stock telemetry, and real-time inventory validation.',
    link: 'https://bookstore-iota-three.vercel.app',
    github: 'https://github.com/Sayantanmaji2005',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs', 'CSS3'],
    stats: [
      { label: 'Architecture', val: 'MERN' },
      { label: 'Catalog', val: 'Dynamic' },
      { label: 'Security', val: 'JWT Protected' },
    ],
    features: [
      'Secure customer sign-in portals and personal order log dashboards',
      'Interactive shopping cart workflows with real-time stock validations',
      'Comprehensive admin inventories to update catalogs, pricing, and entries',
      'Filtered search queries categorizing database records by genre',
    ],
    previewImage: '/projects/bookstore/bookstore_portal.jpg',
    previewBg: '#f8f9fd',
  },
];

const COPIES = 4; // 4 × 6 = 24 virtual tapes along the receding bowl arc
const TOTAL_TAPES = projectsList.length * COPIES;
const PERSPECTIVE = 1400;

const smoothstep = (x) => {
  const t = Math.max(0, Math.min(1, x));
  return t * t * (3 - 2 * t);
};

const mod = (n, m) => ((n % m) + m) % m;

const INK_CIRCLES = [
  { cx: 150, cy: 330, delay: 0 },
  { cx: 340, cy: 600, delay: 110 },
  { cx: 250, cy: 120, delay: 200 },
  { cx: 90, cy: 760, delay: 280 },
  { cx: 400, cy: 250, delay: 340 },
  { cx: 260, cy: 860, delay: 400 },
  { cx: 230, cy: 470, delay: 160 },
];

const Projects = () => {
  const stageContainerRef = useRef(null);
  const tapeRefs = useRef([]);
  const spineShadeRefs = useRef([]);
  const coverShadeRefs = useRef([]);
  const playRingRef = useRef(null);
  const dotRef = useRef(null);

  const detailRef = useRef(null);
  const inkCircleRefs = useRef([]);
  const textLineRefs = useRef([]);

  const projPicRef = useRef(null);
  const { scrollYProgress: projScrollProgress } = useScroll({
    target: projPicRef,
    offset: ['start 96%', 'start 38%'],
  });
  const smoothProjScroll = useSpring(projScrollProgress, { stiffness: 120, damping: 24, mass: 0.35 });
  const projPicY = useTransform(smoothProjScroll, [0, 1], [34, 0]);
  const projPicScale = useTransform(smoothProjScroll, [0, 1], [0.92, 1]);
  const projPicRotate = useTransform(smoothProjScroll, [0, 1], [-1.8, 0]);
  const projPicOpacity = useTransform(smoothProjScroll, [0, 0.35, 1], [0.15, 0.9, 1]);

  const [activeIndex, setActiveIndex] = useState(0);
  const [captionDir, setCaptionDir] = useState(1);
  const [dims, setDims] = useState({ H: 360, ws: 62, d: 224 });
  const [detailProject, setDetailProject] = useState(null);
  const [isDeckOpen, setIsDeckOpen] = useState(false);
  const [activeProjectForDeck, setActiveProjectForDeck] = useState(projectsList[0]);

  // Physics state kept in mutable ref for locked 120 FPS rAF updates
  const physRef = useRef({
    s: projectsList.length * 2, // Start at index 0 (LabIntel LIMS) in middle loop
    T: projectsList.length * 2,
    dragging: false,
    dragMoved: false,
    dragStartX: 0,
    dragT0: 0,
    hoveredV: -1,
    lifts: new Float32Array(TOTAL_TAPES),
    mx: 0,
    my: 0,
    hasPointer: false,
    tiltX: 0,
    tiltY: 0,
    dotPos: 0,
    lastActive: 0,
    detailOpen: false,
    H: 360,
    ws: 62,
    d: 224,
    gap: 12,
    U: 468,
    XS: [],
    stageW: 1200,
    stageH: 460,
  });

  const virtualTapes = useMemo(() => {
    const items = [];
    for (let copy = 0; copy < COPIES; copy++) {
      for (let i = 0; i < projectsList.length; i++) {
        items.push({
          v: copy * projectsList.length + i,
          projectIndex: i,
          project: projectsList[i],
        });
      }
    }
    return items;
  }, []);

  // Recompute responsive shelf dimensions & cumulative arc-length lookup table
  const measureShelf = useCallback(() => {
    const el = stageContainerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const isMobile = window.innerWidth < 768;
    const H = isMobile
      ? Math.min(window.innerWidth * 0.68, window.innerHeight * 0.42, 300)
      : Math.min(window.innerHeight * 0.46, window.innerWidth * 0.28, 370);

    const ws = H * (150 / 840);
    const d = H * (560 / 900);
    const gap = H * 0.038;
    const U = H * (isMobile ? 1.05 : 1.32);

    // Precompute screen X integral table XS[0..3U in 2px steps]
    const maxU = Math.ceil(U * 3);
    const XS = [0];
    let acc = 0;
    for (let u = 2; u <= maxU; u += 2) {
      acc += 2 / (1 + Math.pow(u / U, 1.6));
      XS.push(acc);
    }

    const p = physRef.current;
    p.H = H;
    p.ws = ws;
    p.d = d;
    p.gap = gap;
    p.U = U;
    p.XS = XS;
    p.stageW = rect.width;
    p.stageH = rect.height;
    setDims({ H, ws, d });
  }, []);

  useEffect(() => {
    measureShelf();
    window.addEventListener('resize', measureShelf);
    return () => window.removeEventListener('resize', measureShelf);
  }, [measureShelf]);

  // 120 FPS requestAnimationFrame Shelf Physics Loop (Paused when off-screen)
  useEffect(() => {
    const stageEl = stageContainerRef.current;
    let rafId = 0;
    let isVisible = false;
    let lastTime = performance.now();

    const step = (now) => {
      if (!isVisible && !physRef.current.detailOpen) {
        rafId = 0;
        return;
      }
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const p = physRef.current;
      const { H, ws, d, gap, U, XS } = p;

      // Spring toward target T
      const kSpring = p.dragging ? 18 : 5.6;
      p.s += (p.T - p.s) * (1 - Math.exp(-kSpring * dt));

      // Keep s & T bounded near center loop to avoid floating-point drift
      if (Math.abs(p.s - TOTAL_TAPES / 2) > projectsList.length * 2) {
        const shift = Math.round((p.s - TOTAL_TAPES / 2) / projectsList.length) * projectsList.length;
        p.s -= shift;
        p.T -= shift;
      }

      const settledIdx = mod(Math.round(p.s), projectsList.length);
      if (settledIdx !== p.lastActive) {
        setCaptionDir(p.T >= p.s ? 1 : -1);
        p.lastActive = settledIdx;
        setActiveIndex(settledIdx);
      }

      // Smooth timeline indicator dot (normalized 0..1 across 5 projects)
      const normIdx = mod(p.s, projectsList.length) / Math.max(1, projectsList.length - 1);
      if (Math.abs(normIdx - p.dotPos) > 0.6) {
        p.dotPos = normIdx;
      } else {
        p.dotPos += (normIdx - p.dotPos) * (1 - Math.exp(-14 * dt));
      }
      if (dotRef.current) {
        dotRef.current.style.left = `${p.dotPos * 100}%`;
      }

      // Pointer tilt calculation relative to stage center
      const stageRect = stageContainerRef.current?.getBoundingClientRect();
      let targetTiltX = 0;
      let targetTiltY = 0;
      if (p.hasPointer && stageRect && !p.detailOpen) {
        const cx = stageRect.left + stageRect.width / 2;
        const cy = stageRect.top + stageRect.height / 2;
        const dx = p.mx - cx;
        const dy = p.my - cy;
        const onCover =
          Math.abs(dx) < d * 0.56 &&
          Math.abs(dy) < H * 0.56 &&
          Math.abs(p.T - p.s) < 0.35;

        if (onCover) {
          targetTiltY = (dx / (d * 0.55)) * 8;
          targetTiltX = -(dy / (H * 0.5)) * 5;
        } else {
          targetTiltY = (dx / Math.max(1, stageRect.width)) * 4;
          targetTiltX = 0;
        }
      }
      const tiltEase = 1 - Math.exp(-7 * dt);
      p.tiltX += (targetTiltX - p.tiltX) * tiltEase;
      p.tiltY += (targetTiltY - p.tiltY) * tiltEase;

      // Play ring visibility scale
      const playVis = p.detailOpen ? 0 : smoothstep(Math.max(0, 1 - Math.abs(p.T - p.s) * 3));
      if (playRingRef.current) {
        playRingRef.current.style.transform = `translate3d(0,0,0) scale(${playVis})`;
        playRingRef.current.style.opacity = `${playVis}`;
      }

      const xsc = (u) => {
        if (!XS.length) return u;
        const idx = Math.min(XS.length - 1, Math.floor(Math.abs(u) / 2));
        return Math.sign(u) * XS[idx];
      };

      // Update each tape transform in 3D space
      for (let v = 0; v < TOTAL_TAPES; v++) {
        const el = tapeRefs.current[v];
        if (!el) continue;

        let r = mod(v - p.s, TOTAL_TAPES);
        if (r >= TOTAL_TAPES / 2) r -= TOTAL_TAPES;

        const targetLift = p.hoveredV === v && Math.abs(r) > 0.5 ? 1 : 0;
        p.lifts[v] += (targetLift - p.lifts[v]) * (1 - Math.exp(-12 * dt));
        const lift = p.lifts[v];

        const o = smoothstep(Math.max(0, 1 - Math.abs(r)));
        const B = Math.abs(r) < 1 ? (r + Math.sin(Math.PI * r) / Math.PI) / 2 : Math.sign(r) * 0.5;
        const u = r * (ws + gap) + (d - ws + 1.4 * gap) * B;

        if (Math.abs(u) > U * 1.98) {
          el.style.visibility = 'hidden';
          continue;
        }
        el.style.visibility = 'visible';

        const sc = 1 / (1 + Math.pow(Math.abs(u) / U, 1.6));
        const k = 1 / sc;

        const z = PERSPECTIVE * (1 - k) + o * H * 0.1;
        const x = xsc(u) * k;
        const y = (H * 0.5 * (1 - sc) * 0.42 + o * H * 0.012 - lift * H * 0.05) * k;

        const rotY = Math.sign(u) * Math.min(1, Math.abs(u) / U) * 26 * (1 - o) - 90 * o + p.tiltY * o;
        const rotX = p.tiltX * o;

        el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, ${z.toFixed(2)}px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;
        el.style.zIndex = String(Math.round(3000 + z));

        const spineShade = Math.min(0.62, o * 0.55 + (1 - sc) * 0.34);
        const coverShade = (1 - o) * 0.82;
        if (spineShadeRefs.current[v]) {
          spineShadeRefs.current[v].style.opacity = spineShade.toFixed(3);
        }
        if (coverShadeRefs.current[v]) {
          coverShadeRefs.current[v].style.opacity = coverShade.toFixed(3);
        }
      }

      if (isVisible || physRef.current.detailOpen) {
        rafId = requestAnimationFrame(step);
      } else {
        rafId = 0;
      }
    };

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          isVisible = entry.isIntersecting;
          if (isVisible && !rafId) {
            lastTime = performance.now();
            rafId = requestAnimationFrame(step);
          }
        });
      },
      { rootMargin: '250px 0px' }
    );
    if (stageEl) obs.observe(stageEl);

    return () => {
      obs.disconnect();
      cancelAnimationFrame(rafId);
    };
  }, []);

  // Step active tape smoothly by delta
  const stepShelf = useCallback((delta) => {
    const p = physRef.current;
    if (p.detailOpen) return;
    p.T = Math.round(p.T + delta);
  }, []);

  const jumpToProjectIndex = useCallback((targetIdx) => {
    const p = physRef.current;
    if (p.detailOpen) return;
    const currentIdx = mod(Math.round(p.T), projectsList.length);
    let diff = targetIdx - currentIdx;
    if (diff > projectsList.length / 2) diff -= projectsList.length;
    if (diff < -projectsList.length / 2) diff += projectsList.length;
    p.T = Math.round(p.T + diff);
  }, []);

  // Open Detail Sheet growing via clip-path out of the centered cover
  const openDetailSheet = useCallback((project, coverElement) => {
    const p = physRef.current;
    p.T = Math.round(p.T);
    p.s = p.T;
    p.detailOpen = true;
    setDetailProject(project);

    requestAnimationFrame(() => {
      const sheet = detailRef.current;
      if (!sheet) return;

      const rect = coverElement?.getBoundingClientRect();
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const top = rect ? Math.max(0, rect.top) : vh * 0.25;
      const right = rect ? Math.max(0, vw - rect.right) : vw * 0.35;
      const bottom = rect ? Math.max(0, vh - rect.bottom) : vh * 0.25;
      const left = rect ? Math.max(0, rect.left) : vw * 0.35;

      sheet.animate(
        [
          { clipPath: `inset(${top}px ${right}px ${bottom}px ${left}px round 4px)` },
          { clipPath: 'inset(0px 0px 0px 0px round 0px)' },
        ],
        {
          duration: 850,
          easing: 'cubic-bezier(0.76, 0, 0.18, 1)',
          fill: 'both',
        }
      );

      textLineRefs.current.forEach((lineEl, idx) => {
        if (!lineEl) return;
        lineEl.animate(
          [
            { transform: 'translateY(110%)' },
            { transform: 'translateY(0%)' },
          ],
          {
            duration: 750,
            delay: 420 + idx * 65,
            easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)',
            fill: 'both',
          }
        );
      });

      inkCircleRefs.current.forEach((circleEl, idx) => {
        if (!circleEl) return;
        const cfg = INK_CIRCLES[idx];
        circleEl.animate(
          [{ r: 0 }, { r: 720 }],
          {
            duration: 1150,
            delay: 380 + (cfg?.delay || 0),
            easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
            fill: 'both',
          }
        );
      });
    });
  }, []);

  const closeDetailSheet = useCallback(() => {
    const sheet = detailRef.current;
    const p = physRef.current;
    if (!sheet) {
      p.detailOpen = false;
      setDetailProject(null);
      return;
    }

    const activeV = Math.round(p.s);
    const activeCover = tapeRefs.current[mod(activeV, TOTAL_TAPES)]?.querySelector('.cv');
    const rect = activeCover?.getBoundingClientRect();
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const top = rect ? Math.max(0, rect.top) : vh * 0.25;
    const right = rect ? Math.max(0, vw - rect.right) : vw * 0.35;
    const bottom = rect ? Math.max(0, vh - rect.bottom) : vh * 0.25;
    const left = rect ? Math.max(0, rect.left) : vw * 0.35;

    const anim = sheet.animate(
      [
        { clipPath: 'inset(0px 0px 0px 0px round 0px)' },
        { clipPath: `inset(${top}px ${right}px ${bottom}px ${left}px round 4px)` },
      ],
      {
        duration: 620,
        easing: 'cubic-bezier(0.76, 0, 0.18, 1)',
        fill: 'both',
      }
    );

    anim.onfinish = () => {
      p.detailOpen = false;
      setDetailProject(null);
    };
  }, []);

  // Keyboard navigation when detail is open or projects focused
  useEffect(() => {
    const handleKey = (e) => {
      if (physRef.current.detailOpen) {
        if (e.key === 'Escape') closeDetailSheet();
        return;
      }
      const section = document.getElementById('projects');
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const inView = rect.top < window.innerHeight * 0.7 && rect.bottom > window.innerHeight * 0.3;
      if (!inView) return;

      if (e.key === 'ArrowRight') stepShelf(1);
      else if (e.key === 'ArrowLeft') stepShelf(-1);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [closeDetailSheet, stepShelf]);

  // Pointer drag scrubbing on the curved shelf
  const handlePointerDown = (e) => {
    if (physRef.current.detailOpen) return;
    const p = physRef.current;
    p.dragging = true;
    p.dragMoved = false;
    p.dragStartX = e.clientX;
    p.dragT0 = p.T;
  };

  const handlePointerMove = (e) => {
    const p = physRef.current;
    p.mx = e.clientX;
    p.my = e.clientY;
    p.hasPointer = true;

    if (!p.dragging) return;
    const dx = e.clientX - p.dragStartX;
    if (Math.abs(dx) > 5) p.dragMoved = true;
    if (p.dragMoved) {
      p.T = p.dragT0 - dx / Math.max(40, p.ws + p.gap);
    }
  };

  const handlePointerUp = () => {
    const p = physRef.current;
    if (!p.dragging) return;
    p.dragging = false;
    if (p.dragMoved) {
      p.T = Math.round(p.T);
    }
  };

  const activeProject = projectsList[activeIndex];

  const openPresentationDeck = (project) => {
    setActiveProjectForDeck(project || projectsList[0]);
    setIsDeckOpen(true);
  };

  return (
    <section
      id="projects"
      className="py-20 sm:py-24 relative z-10 w-full overflow-hidden select-none"
    >
      {/* Top Section Title Header with Open-Canvas Scroll-Animated Illustration flush above Heading */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6 relative z-20">
        <div
          ref={projPicRef}
          className="relative flex items-end justify-start border-b border-slate-200/90 mb-4 overflow-hidden pt-2"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-10 w-80 h-48 rounded-full opacity-75"
            style={{
              background: 'radial-gradient(circle, rgba(37, 99, 235, 0.08) 0%, transparent 70%)',
            }}
          />
          <motion.img
            src="/projects-sayantan.png"
            alt="Sayantan Maji — My Projects"
            style={{
              y: projPicY,
              scale: projPicScale,
              rotate: projPicRotate,
              opacity: projPicOpacity,
              transformOrigin: 'bottom center',
              willChange: 'transform, opacity',
            }}
            className="relative z-10 w-full max-w-[460px] sm:max-w-[540px] h-auto object-contain object-bottom drop-shadow-[0_12px_22px_rgba(15,23,42,0.1)]"
          />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4"
        >
          <div>
            <span className="section-label">05 // Interactive Project Archive</span>
            <h3
              className="text-4xl sm:text-5xl md:text-6xl font-bold mt-2 tracking-tight text-[#090B10]"
              style={{ fontFamily: "'Kalam', cursive" }}
            >
              <span className="text-gradient">Featured</span>
              <span> Archive</span>
            </h3>
          </div>
          <p
            className="text-base sm:text-[18px] max-w-md text-slate-700 font-normal leading-snug"
            style={{ fontFamily: "'Kalam', cursive" }}
          >
            Drag the curved shelf, tap any spine to glide, or click the centered cover to expand the full case study.
          </p>
        </motion.div>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          CURVED 3D ARCHIVE STAGE (Giant Halftone Backdrop + 3D Bowl)
         ───────────────────────────────────────────────────────────── */}
      <div
        ref={stageContainerRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onPointerLeave={() => {
          physRef.current.hasPointer = false;
          handlePointerUp();
        }}
        className="relative w-full h-[350px] sm:h-[430px] md:h-[470px] flex items-center justify-center cursor-grab active:cursor-grabbing touch-pan-y"
        style={{ perspective: `${PERSPECTIVE}px`, perspectiveOrigin: '50% 50%' }}
      >
        {/* Left & Right Giant Editorial Halftone Watermark Text */}
        <div
          aria-hidden="true"
          className="hidden md:block absolute left-[2.5vw] top-8 pointer-events-none font-black uppercase tracking-wider opacity-20 text-[#DC2626]"
          style={{
            writingMode: 'vertical-rl',
            fontSize: 'min(14vh, 9vw)',
            lineHeight: 0.95,
            fontFamily: 'Syne, sans-serif',
          }}
        >
          作品集
        </div>
        <div
          aria-hidden="true"
          className="hidden md:block absolute right-[2.5vw] top-4 pointer-events-none font-black uppercase tracking-wider opacity-20 text-[#1D4ED8]"
          style={{
            writingMode: 'vertical-rl',
            fontSize: 'min(14vh, 9vw)',
            lineHeight: 0.95,
            fontFamily: 'Syne, sans-serif',
          }}
        >
          開発記録
        </div>

        {/* Soft Bowl Floor Shadow */}
        <div
          aria-hidden="true"
          className="absolute left-1/2 -translate-x-1/2 bottom-4 pointer-events-none"
          style={{
            width: 'min(92vw, 1100px)',
            height: '88px',
            background:
              'radial-gradient(50% 50% at 50% 45%, rgba(15,23,42,0.28), rgba(15,23,42,0.08) 55%, transparent 72%)',
          }}
        />

        {/* Zero-Size 3D Stage Anchor */}
        <div
          className="relative w-0 h-0"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {virtualTapes.map(({ v, project }) => {
            const { H, ws, d } = dims;

            return (
              <div
                key={v}
                ref={(el) => (tapeRefs.current[v] = el)}
                onMouseEnter={() => {
                  physRef.current.hoveredV = v;
                }}
                onMouseLeave={() => {
                  if (physRef.current.hoveredV === v) physRef.current.hoveredV = -1;
                }}
                onClick={(e) => {
                  if (physRef.current.dragMoved) return;
                  let r = mod(v - physRef.current.s, TOTAL_TAPES);
                  if (r >= TOTAL_TAPES / 2) r -= TOTAL_TAPES;
                  if (Math.abs(r) < 0.45) {
                    const coverEl = e.currentTarget.querySelector('.cv');
                    openDetailSheet(project, coverEl);
                  } else {
                    physRef.current.T = Math.round(physRef.current.T + r);
                  }
                }}
                className="absolute top-0 left-0 w-0 h-0 cursor-pointer"
                style={{ transformStyle: 'preserve-3d', willChange: 'transform' }}
              >
                {/* ── SPINE FACE ── */}
                <div
                  className="sp absolute rounded-[3px] overflow-hidden border border-white/15 flex flex-col items-center justify-between py-3 px-1 shadow-md"
                  style={{
                    width: `${ws}px`,
                    height: `${H}px`,
                    top: `${-H / 2}px`,
                    left: `${-ws / 2}px`,
                    transform: `translateZ(${d / 2}px)`,
                    backfaceVisibility: 'hidden',
                    background: project.spineBg,
                  }}
                >
                  {/* Top Small Accent Dot / Year */}
                  <span
                    className="text-[9px] font-mono font-bold tracking-wider px-1.5 py-0.5 rounded bg-black/30 text-white/90 border border-white/15"
                  >
                    {project.year}
                  </span>

                  {/* Vertical Condensed Spine Title */}
                  <span
                    className="font-bold text-white tracking-wider uppercase whitespace-nowrap text-[10px] sm:text-xs max-h-[68%] overflow-hidden text-ellipsis"
                    style={{
                      writingMode: 'vertical-rl',
                      transform: 'rotate(180deg)',
                      fontFamily: 'Inter Tight, Syne, sans-serif',
                    }}
                  >
                    {project.title}
                  </span>

                  {/* Bottom Boxed Tag */}
                  <div className="flex flex-col items-center gap-1">
                    <span className="text-[7.5px] font-mono font-bold text-white/75 tracking-widest">
                      SAYANTAN
                    </span>
                    <span
                      className="text-[8px] font-mono font-extrabold px-1.5 py-0.5 rounded border text-white"
                      style={{ borderColor: project.spineAccent, color: project.spineAccent }}
                    >
                      {project.spineCode}
                    </span>
                  </div>

                  {/* Depth Shading Overlay */}
                  <div
                    ref={(el) => (spineShadeRefs.current[v] = el)}
                    className="absolute inset-0 bg-black pointer-events-none"
                    style={{ opacity: 0 }}
                  />
                </div>

                {/* ── FRONT COVER FACE (Turned 90° to face viewer when active) ── */}
                <div
                  className="cv absolute rounded-[4px] overflow-hidden border border-slate-300 dark:border-white/20 bg-[#F6F3EC] dark:bg-[#0F172A] flex flex-col justify-between p-3 sm:p-3.5"
                  style={{
                    width: `${d}px`,
                    height: `${H}px`,
                    top: `${-H / 2}px`,
                    left: `${-d / 2}px`,
                    transform: `rotateY(90deg) translateZ(${ws / 2}px)`,
                    backfaceVisibility: 'hidden',
                    boxShadow: '0 34px 60px -26px rgba(15,23,42,0.55)',
                  }}
                >
                  {/* Cover Top Editorial Strip */}
                  <div className="flex items-center justify-between border-b border-slate-900/15 dark:border-white/15 pb-1.5">
                    <span className="text-[8px] font-mono font-bold tracking-[0.14em] uppercase text-slate-600 dark:text-slate-300">
                      SAYANTAN MAJI
                    </span>
                    <span
                      className="text-[8px] font-mono font-extrabold px-1.5 py-0.5 rounded border"
                      style={{ borderColor: project.color, color: project.color }}
                    >
                      {project.year}
                    </span>
                  </div>

                  {/* Cover Bold Title */}
                  <div className="my-1.5 min-w-0">
                    <h4
                      className="text-[14px] sm:text-[16px] font-bold leading-[1.15] tracking-tight text-[#090B10] line-clamp-2 break-words"
                      style={{ fontFamily: "'Kalam', cursive" }}
                    >
                      {project.title}
                    </h4>
                    <p
                      className="text-[8.5px] font-mono font-bold uppercase tracking-wider truncate mt-0.5"
                      style={{ color: project.color }}
                    >
                      {project.genre}
                    </p>
                  </div>

                  {/* Framed Project UI Screenshot with Crisp Black Outline */}
                  <div
                    className="w-full flex-grow min-h-[110px] rounded-xl overflow-hidden border-2 border-black flex items-center justify-center shadow-sm"
                    style={{ backgroundColor: project.previewBg }}
                  >
                    <img
                      src={project.previewImage}
                      alt={`${project.title} preview`}
                      draggable={false}
                      className="w-full h-full object-contain pointer-events-none"
                    />
                  </div>

                  {/* Cover Bottom Stats + Open Badge */}
                  <div className="pt-2 mt-2 border-t border-slate-900/15 dark:border-white/15 flex items-center justify-between gap-2">
                    <span className="text-[9px] font-mono font-bold text-slate-700 dark:text-slate-300 truncate">
                      {project.stats[0].label}: {project.stats[0].val}
                    </span>
                    <span
                      className="text-[8px] font-mono font-bold px-2 py-0.5 rounded text-white shrink-0"
                      style={{ backgroundColor: project.color }}
                    >
                      OPEN ↗
                    </span>
                  </div>

                  {/* Cover Depth Shading Overlay */}
                  <div
                    ref={(el) => (coverShadeRefs.current[v] = el)}
                    className="absolute inset-0 bg-black pointer-events-none"
                    style={{ opacity: 0.82 }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Floating Open / Play Ring on Settled Active Cover */}
        <button
          ref={playRingRef}
          type="button"
          onClick={() => {
            const activeV = Math.round(physRef.current.s);
            const coverEl = tapeRefs.current[mod(activeV, TOTAL_TAPES)]?.querySelector('.cv');
            openDetailSheet(activeProject, coverEl);
          }}
          title="Open Project Case Study"
          aria-label={`Inspect ${activeProject.title}`}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 translate-y-2 z-30 w-10 h-10 rounded-full border-[1.5px] border-[#090B10] bg-white flex items-center justify-center text-[#DC2626] shadow-[2px_2px_0px_#090B10] hover:scale-110 transition-transform cursor-pointer"
        >
          <FiPlay className="w-3.5 h-3.5 ml-0.5 fill-current" />
        </button>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          CAPTION BLOCK WITH MASK-SLIDE SWAP & NAVIGATION ARROWS
         ───────────────────────────────────────────────────────────── */}
      <div className="max-w-3xl mx-auto px-4 mt-2 relative flex items-center justify-center">
        {/* Left Arrow */}
        <button
          type="button"
          onClick={() => stepShelf(-1)}
          aria-label="Previous Project"
          className="w-11 h-11 rounded-full border-[1.5px] border-[#090B10] bg-white hover:bg-red-50 text-[#090B10] hover:text-[#DC2626] flex items-center justify-center transition-all hover:scale-105 cursor-pointer shrink-0 shadow-[2px_2px_0px_#090B10]"
        >
          <FiArrowLeft className="w-4 h-4" />
        </button>

        {/* Masked Caption Center */}
        <div className="flex-1 text-center px-3 sm:px-6 overflow-hidden">
          <div className="overflow-hidden">
            <motion.h4
              key={`title-${activeProject.id}`}
              initial={{ y: `${captionDir * 105}%` }}
              animate={{ y: '0%' }}
              transition={{ duration: 0.55, ease: [0.2, 0.8, 0.2, 1] }}
              className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1D4ED8]"
              style={{ fontFamily: "'Kalam', cursive" }}
            >
              {activeProject.title}
            </motion.h4>
          </div>

          <div className="overflow-hidden mt-1">
            <motion.p
              key={`sub-${activeProject.id}`}
              initial={{ y: `${captionDir * 105}%` }}
              animate={{ y: '0%' }}
              transition={{ duration: 0.55, delay: 0.04, ease: [0.2, 0.8, 0.2, 1] }}
              className="text-xs sm:text-sm font-bold tracking-[0.14em] uppercase text-[#DC2626]"
              style={{ fontFamily: "'Kalam', cursive" }}
            >
              {activeProject.subtitle}
            </motion.p>
          </div>

          <div className="w-6 h-[2px] bg-[#DC2626] mx-auto my-2.5" />

          <div className="overflow-hidden">
            <motion.p
              key={`meta-${activeProject.id}`}
              initial={{ y: `${captionDir * 105}%` }}
              animate={{ y: '0%' }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.2, 0.8, 0.2, 1] }}
              className="text-xs font-mono font-bold tracking-wider text-[#090B10]/80"
            >
              {activeProject.year} — {activeProject.genre}
            </motion.p>
          </div>
        </div>

        {/* Right Arrow */}
        <button
          type="button"
          onClick={() => stepShelf(1)}
          aria-label="Next Project"
          className="w-11 h-11 rounded-full border-[1.5px] border-[#090B10] bg-white hover:bg-blue-50 text-[#090B10] hover:text-[#1D4ED8] flex items-center justify-center transition-all hover:scale-105 cursor-pointer shrink-0 shadow-[2px_2px_0px_#090B10]"
        >
          <FiArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Quick Action Bar for Active Film */}
      <div className="max-w-2xl mx-auto px-4 mt-5 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => {
            const activeV = Math.round(physRef.current.s);
            const coverEl = tapeRefs.current[mod(activeV, TOTAL_TAPES)]?.querySelector('.cv');
            openDetailSheet(activeProject, coverEl);
          }}
          className="px-5 py-2 rounded-full bg-[#DC2626] hover:bg-[#b91c1c] text-white text-sm font-bold flex items-center gap-1.5 border-[1.5px] border-[#090B10] shadow-[3px_3px_0px_#090B10] transition-all hover:-translate-y-0.5 cursor-pointer"
          style={{ fontFamily: "'Kalam', cursive" }}
        >
          <FiZap className="w-3.5 h-3.5 text-amber-300" />
          <span>Open Case Study</span>
        </button>

        <a
          href={activeProject.link}
          target="_blank"
          rel="noopener noreferrer"
          className="px-5 py-2 rounded-full bg-white border-[1.5px] border-[#090B10] hover:bg-blue-50 text-[#090B10] text-sm font-bold flex items-center gap-1.5 shadow-[3px_3px_0px_#1D4ED8] transition-all cursor-pointer"
          style={{ fontFamily: "'Kalam', cursive" }}
        >
          <span>Live Demo</span>
          <FiExternalLink className="w-3.5 h-3.5 text-[#1D4ED8]" />
        </a>

        {activeProject.hasDeck && (
          <button
            type="button"
            onClick={() => openPresentationDeck(activeProject)}
            className="px-5 py-2 rounded-full bg-white border-[1.5px] border-[#090B10] hover:bg-red-50 text-[#090B10] text-sm font-bold flex items-center gap-1.5 shadow-[3px_3px_0px_#090B10] transition-all cursor-pointer"
            style={{ fontFamily: "'Kalam', cursive" }}
          >
            <span>View {activeProject.deckLabel} Deck</span>
          </button>
        )}
      </div>

      {/* ─────────────────────────────────────────────────────────────
          BOTTOM TIMELINE RULER (Spider-Man Red & Blue Indicator Dot)
         ───────────────────────────────────────────────────────────── */}
      <div className="max-w-5xl mx-auto px-6 sm:px-10 mt-10">
        <div className="relative pt-3 pb-6">
          {/* Ruler Line */}
          <div className="relative h-[2px] bg-[#090B10]/20">
            {/* Gliding Dot */}
            <div
              ref={dotRef}
              className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-[#DC2626] border border-[#090B10] shadow-[0_0_8px_rgba(220,38,38,0.65)] pointer-events-none"
              style={{ left: '0%' }}
            />
          </div>

          {/* Project Waypoints Along Ruler */}
          <div className="relative flex items-start justify-between mt-1">
            {projectsList.map((proj, idx) => {
              const isCurrent = idx === activeIndex;
              return (
                <button
                  key={proj.id}
                  type="button"
                  onClick={() => jumpToProjectIndex(idx)}
                  className="group flex flex-col items-center cursor-pointer focus:outline-none"
                >
                  <span
                    className={`w-[1.5px] transition-all duration-300 ${
                      isCurrent
                        ? 'h-3.5 bg-blue-600 dark:bg-sky-400'
                        : 'h-2 bg-blue-600/40 dark:bg-sky-400/40 group-hover:h-3'
                    }`}
                  />
                  <span
                    className={`mt-1.5 text-[9.5px] font-mono transition-colors ${
                      isCurrent
                        ? 'font-bold text-blue-700 dark:text-sky-400'
                        : 'font-medium text-slate-500 dark:text-slate-400 group-hover:text-slate-900 dark:group-hover:text-white'
                    }`}
                  >
                    <span className="hidden sm:inline">{proj.title}</span>
                    <span className="sm:hidden">0{idx + 1}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          FULL-SCREEN DETAIL SHEET (Grows Out of Cover + Ink-Bleed Poster)
         ───────────────────────────────────────────────────────────── */}
      {detailProject &&
        createPortal(
          <div
            ref={detailRef}
            className="fixed inset-0 z-[100] bg-[#F3F0EA] dark:bg-[#0B0F19] text-slate-900 dark:text-white overflow-y-auto"
          >
            {/* Top Bar Inside Detail Sheet */}
            <div className="sticky top-0 z-30 flex items-center justify-between px-5 sm:px-9 py-5 bg-[#F3F0EA]/90 dark:bg-[#0B0F19]/90 backdrop-blur-md border-b border-slate-900/10 dark:border-white/10">
              <button
                type="button"
                onClick={closeDetailSheet}
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border-[1.5px] border-[#090B10] shadow-[2px_2px_0px_#090B10] text-xs font-bold tracking-[0.1em] uppercase text-[#090B10] hover:bg-[#DC2626] hover:text-white transition-colors cursor-pointer"
                style={{ fontFamily: "'Kalam', cursive" }}
              >
                <FiX className="w-3.5 h-3.5" />
                <span>CLOSE / 閉じる</span>
              </button>

              <div
                className="hidden sm:flex items-center gap-4 text-xs font-bold tracking-[0.12em] uppercase text-[#1D4ED8]"
                style={{ fontFamily: "'Kalam', cursive" }}
              >
                <span>SAYANTAN MAJI</span>
                <span className="w-10 h-[2px] bg-[#DC2626]" />
                <span className="text-[#DC2626]">PROJECT ARCHIVE</span>
              </div>
            </div>

            {/* Two-Column Editorial Case Study Layout */}
            <div className="max-w-7xl mx-auto px-5 sm:px-10 py-8 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center min-h-[calc(100vh-80px)]">
              {/* Left Column: Masked Staggered Editorial Details */}
              <div className="lg:col-span-6 space-y-5 order-2 lg:order-1">
                <div className="overflow-hidden">
                  <div ref={(el) => (textLineRefs.current[0] = el)}>
                    <span
                      className="text-xs sm:text-sm font-bold tracking-[0.14em] uppercase text-[#DC2626]"
                      style={{ fontFamily: "'Kalam', cursive" }}
                    >
                      {detailProject.subtitle}
                    </span>
                  </div>
                </div>

                <div className="overflow-hidden">
                  <div ref={(el) => (textLineRefs.current[1] = el)}>
                    <h2
                      className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[#090B10] leading-[1.04]"
                      style={{ fontFamily: "'Kalam', cursive" }}
                    >
                      {detailProject.title}
                    </h2>
                  </div>
                </div>

                <div className="overflow-hidden">
                  <div ref={(el) => (textLineRefs.current[2] = el)}>
                    <p className="text-xs font-mono font-bold text-[#1D4ED8] uppercase tracking-wider">
                      {detailProject.year} / {detailProject.genre} / {detailProject.badge}
                    </p>
                  </div>
                </div>

                <div className="overflow-hidden">
                  <div ref={(el) => (textLineRefs.current[3] = el)}>
                    <p
                      className="text-base sm:text-xl leading-relaxed text-slate-800 max-w-[46ch]"
                      style={{ fontFamily: "'Kalam', cursive" }}
                    >
                      {detailProject.description}
                    </p>
                  </div>
                </div>

                {/* Stats Row */}
                <div className="overflow-hidden">
                  <div ref={(el) => (textLineRefs.current[4] = el)} className="grid grid-cols-3 gap-3 pt-1">
                    {detailProject.stats.map((s) => (
                      <div
                        key={s.label}
                        className="p-3 rounded-xl bg-white border-[1.5px] border-[#090B10] shadow-[3px_3px_0px_#090B10]"
                      >
                        <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500 block">
                          {s.label}
                        </span>
                        <span
                          className="text-base font-bold text-[#1D4ED8]"
                          style={{ fontFamily: "'Kalam', cursive" }}
                        >
                          {s.val}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Capabilities + Tech Stack */}
                <div className="overflow-hidden">
                  <div ref={(el) => (textLineRefs.current[5] = el)} className="space-y-3">
                    <ul className="space-y-1.5">
                      {detailProject.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2 text-sm sm:text-base text-slate-800"
                          style={{ fontFamily: "'Kalam', cursive" }}
                        >
                          <FiCheckCircle className="w-4 h-4 mt-1 shrink-0 text-[#DC2626]" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {detailProject.tech.map((t) => (
                        <span
                          key={t}
                          className="px-2.5 py-1 rounded-lg text-xs font-bold bg-blue-50 border-[1.5px] border-[#090B10]/70 text-[#090B10]"
                          style={{ fontFamily: "'Kalam', cursive" }}
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="overflow-hidden pt-2">
                  <div ref={(el) => (textLineRefs.current[6] = el)} className="flex flex-wrap items-center gap-3">
                    <a
                      href={detailProject.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-5 py-2.5 rounded-full border-[1.5px] border-[#090B10] bg-[#DC2626] hover:bg-[#b91c1c] text-white text-sm font-bold shadow-[3px_3px_0px_#090B10] inline-flex items-center gap-2 transition-colors cursor-pointer"
                      style={{ fontFamily: "'Kalam', cursive" }}
                    >
                      <span>LAUNCH LIVE DEMO</span>
                      <FiExternalLink className="w-3.5 h-3.5" />
                    </a>

                    <a
                      href={detailProject.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-5 py-2.5 rounded-full border-[1.5px] border-[#090B10] bg-white text-[#090B10] text-sm font-bold shadow-[3px_3px_0px_#1D4ED8] inline-flex items-center gap-2 hover:bg-blue-50 transition-colors cursor-pointer"
                      style={{ fontFamily: "'Kalam', cursive" }}
                    >
                      <FiGithub className="w-3.5 h-3.5 text-[#1D4ED8]" />
                      <span>SOURCE CODE</span>
                    </a>

                    {detailProject.hasDeck && (
                      <>
                        <button
                          type="button"
                          onClick={() => openPresentationDeck(detailProject)}
                          className="px-4 py-2.5 rounded-full border-[1.5px] border-[#090B10] bg-[#1D4ED8] text-white text-sm font-bold shadow-[3px_3px_0px_#090B10] inline-flex items-center gap-1.5 hover:bg-[#1e40af] transition-colors cursor-pointer"
                          style={{ fontFamily: "'Kalam', cursive" }}
                        >
                          <FiZap className="w-3.5 h-3.5" />
                          <span>OPEN {detailProject.deckLabel} DECK</span>
                        </button>

                        <a
                          href={detailProject.deckFile}
                          download
                          className="px-4 py-2.5 rounded-full border-[1.5px] border-[#090B10] bg-white text-[#090B10] text-sm font-bold shadow-[2px_2px_0px_#090B10] inline-flex items-center gap-1.5 hover:bg-red-50 transition-colors cursor-pointer"
                          style={{ fontFamily: "'Kalam', cursive" }}
                          title={`Download ${detailProject.deckLabel}`}
                        >
                          <FiDownload className="w-3.5 h-3.5 text-[#DC2626]" />
                          <span>{detailProject.deckLabel}</span>
                        </a>
                      </>
                    )}
                  </div>
                </div>
              </div>

              {/* Right Column: SVG Ink-Bleed Poster Showcase */}
              <div className="lg:col-span-6 flex items-center justify-center order-1 lg:order-2">
                <svg
                  className="w-full max-w-[440px] max-h-[55vh] lg:max-h-[76vh] drop-shadow-2xl"
                  viewBox="0 0 474 900"
                  aria-label={`${detailProject.title} poster`}
                >
                  <defs>
                    <filter id="ink-bleed-filter">
                      <feTurbulence
                        type="fractalNoise"
                        baseFrequency="0.011"
                        numOctaves="3"
                        seed="7"
                        result="noise"
                      />
                      <feDisplacementMap
                        in="SourceGraphic"
                        in2="noise"
                        scale="120"
                        xChannelSelector="R"
                        yChannelSelector="G"
                      />
                    </filter>
                    <mask id="ink-bleed-mask">
                      <rect width="474" height="900" fill="black" />
                      <g filter="url(#ink-bleed-filter)">
                        {INK_CIRCLES.map((c, idx) => (
                          <circle
                            key={idx}
                            ref={(el) => (inkCircleRefs.current[idx] = el)}
                            cx={c.cx}
                            cy={c.cy}
                            r="0"
                            fill="white"
                          />
                        ))}
                      </g>
                    </mask>
                  </defs>

                  <g mask="url(#ink-bleed-mask)">
                    {/* Editorial Poster Frame */}
                    <rect
                      x="2"
                      y="2"
                      width="470"
                      height="896"
                      rx="14"
                      fill="#FAF8F3"
                      stroke="#141414"
                      strokeWidth="4"
                    />

                    {/* Top Header */}
                    <text
                      x="32"
                      y="54"
                      fill="#141414"
                      fontSize="14"
                      fontFamily="JetBrains Mono, monospace"
                      fontWeight="700"
                      letterSpacing="2"
                    >
                      SAYANTAN MAJI ARCHIVE
                    </text>
                    <text
                      x="442"
                      y="54"
                      textAnchor="end"
                      fill={detailProject.color}
                      fontSize="14"
                      fontFamily="JetBrains Mono, monospace"
                      fontWeight="700"
                    >
                      {detailProject.year}
                    </text>
                    <line x1="32" y1="74" x2="442" y2="74" stroke="#141414" strokeWidth="1.5" opacity="0.2" />

                    {/* Responsive Auto-Fitted Title (never overflows poster border) */}
                    {(() => {
                      const words = detailProject.title.split(' ');
                      const lines = [];
                      let curr = '';
                      words.forEach((w) => {
                        if ((curr + ' ' + w).trim().length <= 21) {
                          curr = (curr + ' ' + w).trim();
                        } else {
                          if (curr) lines.push(curr);
                          curr = w;
                        }
                      });
                      if (curr) lines.push(curr);
                      const titleLines = lines.slice(0, 2);
                      const isTwoLine = titleLines.length > 1;
                      const fontSize = isTwoLine ? (detailProject.title.length > 28 ? 27 : 31) : detailProject.title.length > 14 ? 32 : 38;
                      return (
                        <>
                          {titleLines.map((ln, idx) => (
                            <text
                              key={idx}
                              x="32"
                              y={isTwoLine ? 120 + idx * 36 : 136}
                              fill="#141414"
                              fontSize={fontSize}
                              fontFamily="Inter Tight, Plus Jakarta Sans, sans-serif"
                              fontWeight="800"
                              letterSpacing="-0.8"
                            >
                              {ln}
                            </text>
                          ))}
                          <text
                            x="32"
                            y={isTwoLine ? 186 : 172}
                            fill={detailProject.color}
                            fontSize="12.5"
                            fontFamily="JetBrains Mono, monospace"
                            fontWeight="700"
                            letterSpacing="1.8"
                          >
                            {detailProject.subtitle}
                          </text>
                        </>
                      );
                    })()}

                    {/* Framed UI Screenshot inside Poster */}
                    <rect
                      x="32"
                      y="214"
                      width="410"
                      height="250"
                      rx="12"
                      fill={detailProject.previewBg}
                      stroke="#141414"
                      strokeWidth="3"
                    />
                    <image
                      href={detailProject.previewImage}
                      x="36"
                      y="218"
                      width="402"
                      height="242"
                      preserveAspectRatio="xMidYMid meet"
                    />

                    {/* Key Metrics inside Poster */}
                    <line x1="32" y1="504" x2="442" y2="504" stroke="#141414" strokeWidth="1.5" opacity="0.2" />
                    {detailProject.stats.map((st, idx) => (
                      <g key={st.label} transform={`translate(32, ${544 + idx * 66})`}>
                        <text
                          x="0"
                          y="0"
                          fill="#6D6A63"
                          fontSize="12"
                          fontFamily="JetBrains Mono, monospace"
                          fontWeight="600"
                        >
                          {st.label.toUpperCase()}
                        </text>
                        <text
                          x="410"
                          y="0"
                          textAnchor="end"
                          fill={detailProject.color}
                          fontSize="20"
                          fontFamily="Inter Tight, Plus Jakarta Sans, sans-serif"
                          fontWeight="800"
                        >
                          {st.val}
                        </text>
                        <line x1="0" y1="22" x2="410" y2="22" stroke="#141414" strokeWidth="1" opacity="0.12" />
                      </g>
                    ))}

                    {/* Footer Stamp */}
                    <rect
                      x="32"
                      y="790"
                      width="410"
                      height="68"
                      rx="10"
                      fill={detailProject.color}
                    />
                    <text
                      x="237"
                      y="831"
                      textAnchor="middle"
                      fill="#FFFFFF"
                      fontSize="16"
                      fontFamily="JetBrains Mono, monospace"
                      fontWeight="700"
                      letterSpacing="2"
                    >
                      {detailProject.genre} // VERIFIED BUILD
                    </text>
                  </g>
                </svg>
              </div>
            </div>
          </div>,
          document.body
        )}

      {/* Interactive Presentation Modal */}
      <ProjectPresentationModal
        isOpen={isDeckOpen}
        onClose={() => setIsDeckOpen(false)}
        project={activeProjectForDeck}
      />
    </section>
  );
};

export default Projects;
