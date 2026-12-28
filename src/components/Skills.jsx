import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  FiSearch,
  FiBookmark,
  FiArrowRight,
  FiArrowLeft,
  FiX,
  FiCheck,
  FiCopy,
  FiGrid,
  FiDisc,
  FiBookOpen,
} from 'react-icons/fi';
import {
  SiReact,
  SiTailwindcss,
  SiJavascript,
  SiVite,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiPostgresql,
  SiGit,
  SiVercel,
  SiPython,
  SiCplusplus,
  SiSupabase,
  SiHtml5,
} from 'react-icons/si';
import { FaJava } from 'react-icons/fa6';

/* ─────────────────────────────────────────────────────────────
   18 SKILLS AS 3D HARDCOVER BOOKS (Real Portfolio Data + Folio Colours)
   ───────────────────────────────────────────────────────────── */
const skillsCatalog = [
  {
    id: 'react',
    name: 'React.js',
    author: 'Frontend Architecture',
    category: 'Frontend',
    level: 'Expert',
    proficiency: 95,
    year: '2023',
    icon: <SiReact />,
    coverBg: '#0F172A',
    spineBg: '#0284C7',
    endpaperBg: '#E0F2FE',
    coverText: '#F8FAFC',
    accent: '#38BDF8',
    tilt: -14,
    appliedIn: 'LabIntel LIMS, ApnaBite, SeedMart, Bookstore',
    note: 'Reactive component trees, custom hooks, concurrent UI rendering, and state orchestration across production web apps.',
    concepts: ['Custom Hooks', 'Context API', 'Performance Optimization', 'Zustand State', 'Virtual DOM'],
    snippet: 'const [state, dispatch] = useReducer(reducer, initialState);',
  },
  {
    id: 'tailwind',
    name: 'Tailwind CSS',
    author: 'Design Systems',
    category: 'Frontend',
    level: 'Expert',
    proficiency: 96,
    year: '2023',
    icon: <SiTailwindcss />,
    coverBg: '#E0F2FE',
    spineBg: '#0369A1',
    endpaperBg: '#0F172A',
    coverText: '#0F172A',
    accent: '#0284C7',
    tilt: 11,
    appliedIn: 'LabIntel, ApnaBite, SeedMart, Portfolio UI',
    note: 'Utility-first modern styling, theme engines, fluid typography, and responsive layouts built with precision.',
    concepts: ['Design Tokens', 'Fluid Typography', 'Responsive Grids', 'Dark Mode Sync', 'Micro-Interactions'],
    snippet: '@apply backdrop-blur-xl bg-white/90 dark:bg-slate-900/80;',
  },
  {
    id: 'html-css',
    name: 'HTML5 & CSS3',
    author: 'Semantic Web',
    category: 'Frontend',
    level: 'Expert',
    proficiency: 95,
    year: '2022',
    icon: <SiHtml5 />,
    coverBg: '#F26B1D',
    spineBg: '#C9520F',
    endpaperBg: '#141414',
    coverText: '#FFFFFF',
    accent: '#FED7AA',
    tilt: -8,
    appliedIn: 'All Production Apps & Print Reports',
    note: 'Accessible semantic structures, CSS Grid, Flexbox, 3D transforms, and print-ready diagnostic report stylesheets.',
    concepts: ['Semantic HTML5', 'CSS Grid & Flexbox', 'Print Stylesheets', 'Accessibility (ARIA)', 'CSS Variables'],
    snippet: '@media print { body { visibility: visible !important; } }',
  },
  {
    id: 'vite',
    name: 'Vite',
    author: 'Build Tooling',
    category: 'Frontend',
    level: 'Advanced',
    proficiency: 90,
    year: '2024',
    icon: <SiVite />,
    coverBg: '#C9B8EE',
    spineBg: '#7E22CE',
    endpaperBg: '#FEF08A',
    coverText: '#141414',
    accent: '#6B21A8',
    tilt: 14,
    appliedIn: 'Client SPAs & Dev Pipelines',
    note: 'Lightning-fast HMR, Rollup optimized production bundles, tree-shaking, and zero-config ESM workflows.',
    concepts: ['Native ESM', 'HMR Engine', 'Rollup Plugins', 'Tree Shaking', 'Asset Inlining'],
    snippet: 'export default defineConfig({ plugins: [react()] });',
  },
  {
    id: 'javascript',
    name: 'JavaScript ES6+',
    author: 'Core Language',
    category: 'Languages',
    level: 'Expert',
    proficiency: 94,
    year: '2022',
    icon: <SiJavascript />,
    coverBg: '#F5E72D',
    spineBg: '#D6C61B',
    endpaperBg: '#141414',
    coverText: '#141414',
    accent: '#141414',
    tilt: -12,
    appliedIn: 'Full-Stack JavaScript Ecosystem',
    note: 'Asynchronous event loops, functional closures, prototypes, Web APIs, and modular full-stack architecture.',
    concepts: ['Async/Await & Promises', 'Event Loop', 'Closures & Scopes', 'Prototypes', 'Modular Architecture'],
    snippet: 'const pipeline = async (data) => await Promise.all(tasks.map(run));',
  },
  {
    id: 'python',
    name: 'Python',
    author: 'AI & Automation',
    category: 'Languages',
    level: 'Advanced',
    proficiency: 88,
    year: '2023',
    icon: <SiPython />,
    coverBg: '#1D4FD6',
    spineBg: '#153BA3',
    endpaperBg: '#F4F1EA',
    coverText: '#FFFFFF',
    accent: '#FDE047',
    tilt: 9,
    appliedIn: 'LabIntel AI Clinical Co-Pilot',
    note: 'AI integrations, LLM prompt orchestration, clinical data pipelines, and rapid backend scripting.',
    concepts: ['LLM Orchestration', 'Data Pipelines', 'Automation Scripts', 'Object Oriented Python', 'API Integrations'],
    snippet: 'def analyze_medical_telemetry(data: dict) -> ClinicalReport: ...',
  },
  {
    id: 'java',
    name: 'Java',
    author: 'OOP & Systems',
    category: 'Languages',
    level: 'Advanced',
    proficiency: 85,
    year: '2023',
    icon: <FaJava />,
    coverBg: '#F0491F',
    spineBg: '#C23612',
    endpaperBg: '#141414',
    coverText: '#FFFFFF',
    accent: '#FEF2F2',
    tilt: -16,
    appliedIn: 'Object-Oriented Design & Core CS',
    note: 'Object-oriented architecture, multithreading, collections framework, and robust enterprise application logic.',
    concepts: ['OOP Principles', 'Collections Framework', 'Exception Handling', 'Multithreading', 'Generics'],
    snippet: 'public class Main { public static void main(String[] args) { ... } }',
  },
  {
    id: 'cpp',
    name: 'C / C++',
    author: 'Memory & DSA',
    category: 'Languages',
    level: 'Intermediate',
    proficiency: 82,
    year: '2023',
    icon: <SiCplusplus />,
    coverBg: '#EFE6D4',
    spineBg: '#1F4FD6',
    endpaperBg: '#F26B1D',
    coverText: '#141414',
    accent: '#1F4FD6',
    tilt: 11,
    appliedIn: 'DSA & Algorithmic Optimization',
    note: 'Low-level memory management, pointers, STL containers, and algorithmic time-space complexity mastery.',
    concepts: ['Pointers & References', 'STL Containers', 'Dynamic Memory', 'Time/Space Complexity', 'OOP Design'],
    snippet: 'std::vector<int> adjList[MAX_NODES];',
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    author: 'Server Runtime',
    category: 'Backend',
    level: 'Advanced',
    proficiency: 92,
    year: '2024',
    icon: <SiNodedotjs />,
    coverBg: '#1F4A3A',
    spineBg: '#163629',
    endpaperBg: '#EFE6D4',
    coverText: '#F8FAFC',
    accent: '#4ADE80',
    tilt: -6,
    appliedIn: 'LabIntel LIMS, ApnaBite, SeedMart, Bookstore',
    note: 'High-throughput event-driven servers, non-blocking I/O streams, PDF automation, and scalable microservices.',
    concepts: ['Event-Driven Architecture', 'Cluster Mode', 'Streams & Buffers', 'Middleware Pipelines', 'Security'],
    snippet: 'const server = createServer(async (req, res) => { ... });',
  },
  {
    id: 'express',
    name: 'Express.js',
    author: 'API Framework',
    category: 'Backend',
    level: 'Expert',
    proficiency: 93,
    year: '2024',
    icon: <SiExpress />,
    coverBg: '#ECEBE6',
    spineBg: '#CFCCC4',
    endpaperBg: '#1A1A1A',
    coverText: '#141414',
    accent: '#334155',
    tilt: 15,
    appliedIn: 'LIMS Core, ApnaBite, SeedMart & Bookstore APIs',
    note: 'Clean REST routing, error interception, rate limiting, CORS policies, and JWT-authenticated middleware.',
    concepts: ['Router Pipelines', 'Global Error Handling', 'Rate Limiting', 'CORS & Helmet', 'Validation'],
    snippet: 'app.use("/api/v1/patients", authMiddleware, patientRouter);',
  },
  {
    id: 'rest-api',
    name: 'RESTful APIs',
    author: 'Protocol Design',
    category: 'Backend',
    level: 'Expert',
    proficiency: 94,
    year: '2024',
    icon: <FiBookOpen />,
    coverBg: '#121212',
    spineBg: '#000000',
    endpaperBg: '#D7FF3A',
    coverText: '#FFFFFF',
    accent: '#2DD4BF',
    tilt: -11,
    appliedIn: 'All 5 Production Platforms',
    note: 'Idempotent HTTP semantics, structured JSON schemas, paginated queries, and secure multi-tenant endpoints.',
    concepts: ['HTTP Verbs & Status', 'JSON Schemas', 'Payload Validation', 'Error Standards', 'Pagination'],
    snippet: 'GET /api/v1/labs/:id/reports?page=1&limit=20',
  },
  {
    id: 'mongodb',
    name: 'MongoDB',
    author: 'NoSQL Database',
    category: 'Databases',
    level: 'Expert',
    proficiency: 92,
    year: '2024',
    icon: <SiMongodb />,
    coverBg: '#14532D',
    spineBg: '#052E16',
    endpaperBg: '#DCFCE7',
    coverText: '#FFFFFF',
    accent: '#4ADE80',
    tilt: 7,
    appliedIn: 'ApnaBite, SeedMart & Bookstore Catalogs',
    note: 'Aggregation pipelines, compound indexes, Mongoose schema validation, and high-speed order catalogs.',
    concepts: ['Aggregation Framework', 'Compound Indexing', 'Schema Validation', 'Replica Sets', 'Transactions'],
    snippet: 'await Order.aggregate([{ $match: { status: "completed" } }]);',
  },
  {
    id: 'postgresql',
    name: 'PostgreSQL',
    author: 'Relational SQL',
    category: 'Databases',
    level: 'Advanced',
    proficiency: 86,
    year: '2025',
    icon: <SiPostgresql />,
    coverBg: '#1E3A8A',
    spineBg: '#172554',
    endpaperBg: '#DBEAFE',
    coverText: '#FFFFFF',
    accent: '#93C5FD',
    tilt: -13,
    appliedIn: 'LabIntel Multi-Tenant Pathology Data',
    note: 'ACID transactions, relational normalization, foreign key integrity, and indexed diagnostic queries.',
    concepts: ['Relational Schemas', 'Foreign Keys', 'ACID Transactions', 'EXPLAIN ANALYZE', 'JSONB Storage'],
    snippet: 'SELECT p.name, t.result FROM patients p JOIN tests t ON p.id = t.patient_id;',
  },
  {
    id: 'supabase',
    name: 'Supabase',
    author: 'BaaS & RLS',
    category: 'Databases',
    level: 'Advanced',
    proficiency: 88,
    year: '2025',
    icon: <SiSupabase />,
    coverBg: '#064E3B',
    spineBg: '#022C22',
    endpaperBg: '#A7F3D0',
    coverText: '#FFFFFF',
    accent: '#34D399',
    tilt: 10,
    appliedIn: 'LabIntel Multi-Tenant Isolation',
    note: 'Postgres Row-Level Security (RLS) multi-tenancy, realtime WebSocket channels, and cloud storage buckets.',
    concepts: ['Row-Level Security', 'Realtime WebSockets', 'Postgres Functions', 'Edge Functions', 'Auth Policies'],
    snippet: 'supabase.channel("live-tests").on("postgres_changes", { event: "*" }, handle);',
  },
  {
    id: 'git',
    name: 'Git & GitHub',
    author: 'Version Control',
    category: 'Cloud',
    level: 'Expert',
    proficiency: 95,
    year: '2023',
    icon: <SiGit />,
    coverBg: '#F4F0E6',
    spineBg: '#D8D2C3',
    endpaperBg: '#D62B20',
    coverText: '#141414',
    accent: '#DC2626',
    tilt: -9,
    appliedIn: 'All Open-Source & Production Repos',
    note: 'Clean branching workflows, rebasing, pull requests, release tagging, and continuous integration.',
    concepts: ['Feature Branching', 'Rebasing & Merging', 'Pull Requests', 'Git Hooks', 'Release Tagging'],
    snippet: 'git checkout -b feature/release-v2 && git commit -m "feat: ready"',
  },
  {
    id: 'vercel',
    name: 'Vercel & Cloud',
    author: 'Edge Hosting',
    category: 'Cloud',
    level: 'Advanced',
    proficiency: 92,
    year: '2024',
    icon: <SiVercel />,
    coverBg: '#B9B7B2',
    spineBg: '#8F8D88',
    endpaperBg: '#141414',
    coverText: '#141414',
    accent: '#0284C7',
    tilt: 13,
    appliedIn: '5 Live Deployed Production Platforms',
    note: 'Global edge network deployments, serverless API routes, preview environments, and instant CI/CD.',
    concepts: ['Edge Network', 'Serverless Functions', 'Custom Domains', 'Environment Vaults', 'Build Caching'],
    snippet: 'export const config = { runtime: "edge", regions: ["bom1"] };',
  },
  {
    id: 'dsa',
    name: 'DSA & Logic',
    author: 'Problem Solving',
    category: 'Core CS',
    level: 'Advanced',
    proficiency: 90,
    year: '2024',
    icon: <FiGrid />,
    coverBg: '#312E81',
    spineBg: '#1E1B4B',
    endpaperBg: '#E0E7FF',
    coverText: '#FFFFFF',
    accent: '#A5B4FC',
    tilt: -15,
    appliedIn: 'Algorithmic Efficiency & Core CS',
    note: 'Trees, graphs, dynamic programming, greedy optimization, and Big-O runtime analysis.',
    concepts: ['Graphs & Trees', 'Dynamic Programming', 'Binary Search', 'Hash Tables', 'Big-O Analysis'],
    snippet: 'const lowestCommonAncestor = (root, p, q) => { ... };',
  },
  {
    id: 'web-security',
    name: 'Web Security & JWT',
    author: 'Auth & Protection',
    category: 'Core CS',
    level: 'Advanced',
    proficiency: 89,
    year: '2025',
    icon: <FiDisc />,
    coverBg: '#EC3D8C',
    spineBg: '#BF2A6C',
    endpaperBg: '#FFE066',
    coverText: '#FFFFFF',
    accent: '#FDE047',
    tilt: 8,
    appliedIn: 'LabIntel, ApnaBite & SeedMart Auth',
    note: 'JWT signing lifecycles, bcrypt password hashing, RBAC multi-role gates, and XSS/CSRF mitigation.',
    concepts: ['JWT & Refresh Tokens', 'Bcrypt Hashing', 'CORS Mitigation', 'SQL Injection Defense', 'RBAC'],
    snippet: 'const token = jwt.sign({ sub: userId, role: "staff" }, SECRET);',
  },
].map((b, i) => ({
  ...b,
  index: i,
  seed: Math.sin(i * 91.7) * 0.5 + 0.5,
}));

const categories = ['Frontend', 'Languages', 'Backend', 'Databases', 'Cloud', 'Core CS'];

const THROW_MESSAGES = ['Nice throw.', 'It always comes back.', 'Gravity: optional.'];

const normalizeText = (str) =>
  (str || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

const getContrastColor = (hex) => {
  const clean = (hex || '#FFFFFF').replace('#', '');
  const full = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean;
  const r = parseInt(full.slice(0, 2), 16) || 0;
  const g = parseInt(full.slice(2, 4), 16) || 0;
  const b = parseInt(full.slice(4, 6), 16) || 0;
  const brightness = (r * 299 + g * 587 + b * 114) / 1000;
  return brightness > 150 ? '#090B10' : '#FFFFFF';
};

/* Build evenly arc-length parameterized superellipse ring (exponent 0.5) */
function buildSuperellipseLUT(rx, ry, cx, cy, samples = 720) {
  const raw = [];
  let total = 0;
  let prevX = 0;
  let prevY = 0;

  for (let i = 0; i <= samples; i++) {
    const t = (i / samples) * Math.PI * 2 - Math.PI / 2;
    const cos = Math.cos(t);
    const sin = Math.sin(t);
    // Superellipse with exponent 0.5 -> rounded-rectangle orbit
    const x = cx + rx * Math.sign(cos) * Math.pow(Math.abs(cos), 0.5);
    const y = cy + ry * Math.sign(sin) * Math.pow(Math.abs(sin), 0.5);
    if (i > 0) {
      total += Math.hypot(x - prevX, y - prevY);
    }
    raw.push({ x, y, len: total });
    prevX = x;
    prevY = y;
  }

  return { raw, total };
}

function sampleRing(lut, u) {
  const frac = ((u % 1) + 1) % 1;
  const target = frac * lut.total;
  const arr = lut.raw;
  let lo = 0;
  let hi = arr.length - 1;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (arr[mid].len < target) lo = mid + 1;
    else hi = mid;
  }
  const i0 = Math.max(0, lo - 1);
  const p0 = arr[i0];
  const p1 = arr[lo];
  const seg = p1.len - p0.len;
  const f = seg > 0 ? (target - p0.len) / seg : 0;
  return {
    x: p0.x + (p1.x - p0.x) * f,
    y: p0.y + (p1.y - p0.y) * f,
  };
}

const Skills = () => {
  const stageRef = useRef(null);
  const bookElRefs = useRef([]);
  const shadowElRefs = useRef([]);
  const frontElRefs = useRef([]);
  const sheenElRefs = useRef([]);
  const tooltipRef = useRef(null);
  const searchInputRef = useRef(null);
  const shelfBtnRef = useRef(null);

  const [layoutMode, setLayoutMode] = useState('orbit'); // 'orbit' | 'grid'
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchCursor, setSearchCursor] = useState(0);
  const [focusedBook, setFocusedBook] = useState(null);
  const [coverOpenToggle, setCoverOpenToggle] = useState(true);
  const [pinnedIds, setPinnedIds] = useState(['react', 'nodejs']);
  const [shelfOpen, setShelfOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState('');
  const [copiedSnippet, setCopiedSnippet] = useState(false);
  const [miniIndex, setMiniIndex] = useState(0);
  const [bookDims, setBookDims] = useState({ BW: 130, BH: 172, D: 13 });

  const toastTimerRef = useRef(null);
  const showToast = useCallback((msg) => {
    setToastMsg(msg);
    clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToastMsg(''), 2200);
  }, []);

  // Filtered active books
  const activeBooks = useMemo(() => {
    const q = normalizeText(searchQuery.trim());
    return skillsCatalog.filter((b) => {
      if (selectedCategory && b.category !== selectedCategory) return false;
      if (!q) return true;
      return (
        normalizeText(b.name).includes(q) ||
        normalizeText(b.author).includes(q) ||
        normalizeText(b.category).includes(q)
      );
    });
  }, [selectedCategory, searchQuery]);

  const activeSet = useMemo(() => new Set(activeBooks.map((b) => b.index)), [activeBooks]);

  // Physics engine state kept in mutable ref for 120 FPS 4-substep spring integration
  const simRef = useRef({
    W: 1200,
    H: 760,
    BW: 130,
    BH: 172,
    D: 13,
    isMobile: false,
    lut: buildSuperellipseLUT(480, 310, 600, 400),
    phase: 0,
    phaseV: 0,
    mx: 0.5,
    my: 0.5,
    pointerX: 0,
    pointerY: 0,
    hasPointer: false,
    hoveredIdx: -1,
    dragIdx: -1,
    dragOffX: 0,
    dragOffY: 0,
    dragStartX: 0,
    dragStartY: 0,
    dragMoved: false,
    vx: 0,
    vy: 0,
    lastPointerX: 0,
    lastPointerY: 0,
    spinningEmpty: false,
    spinStartX: 0,
    introStarted: false,
    introStartTime: 0,
    tilts: skillsCatalog.map((b) => b.tilt),
    focusOpenDelayTimer: null,
    books: skillsCatalog.map((b, i) => ({
      x: 600,
      y: 380,
      z: 0,
      rx: 0,
      ry: 0,
      rz: b.tilt,
      s: 0.15,
      o: 0,
      open: 0,
      vx: 0,
      vy: 0,
      vz: 0,
      vrx: 0,
      vry: 0,
      vrz: 0,
      vs: 0,
      vo: 0,
      vopen: 0,
      released: false,
      index: i,
    })),
    layoutMode: 'orbit',
    focusedIdx: -1,
    coverOpenTarget: 0.92,
    activeSet: new Set(skillsCatalog.map((b) => b.index)),
    activeList: skillsCatalog.map((b) => b.index),
  });

  // Sync React state into simRef without recreating loop
  useEffect(() => {
    simRef.current.layoutMode = layoutMode;
  }, [layoutMode]);

  useEffect(() => {
    simRef.current.activeSet = activeSet;
    simRef.current.activeList = activeBooks.map((b) => b.index);
  }, [activeSet, activeBooks]);

  // Mini inline book flips cover every 2.6s
  useEffect(() => {
    const id = setInterval(() => {
      setMiniIndex((prev) => (prev + 1) % skillsCatalog.length);
    }, 2600);
    return () => clearInterval(id);
  }, []);

  // Measure stage & rebuild superellipse LUT only on actual width change (ignores mobile URL-bar height flicker)
  const measureStage = useCallback(() => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const W = rect.width;
    const H = rect.height;
    if (simRef.current.lastW && Math.abs(simRef.current.lastW - W) < 2 && simRef.current.lut?.length) {
      return;
    }
    simRef.current.lastW = W;
    const isMobile = window.innerWidth < 760;
    const BW = isMobile
      ? Math.min(window.innerWidth * 0.24, 108)
      : Math.max(106, Math.min(window.innerWidth * 0.095, 152));
    const BH = BW * 1.327;
    const D = BW * 0.095;

    const rx = isMobile ? W * 0.42 : Math.min(W * 0.41, 610);
    const ry = isMobile ? H * 0.31 : H * 0.32;
    const cx = W / 2;
    const cy = isMobile ? H * 0.56 : H * 0.55;

    const sim = simRef.current;
    sim.W = W;
    sim.H = H;
    sim.BW = BW;
    sim.BH = BH;
    sim.D = D;
    sim.isMobile = isMobile;
    sim.lut = buildSuperellipseLUT(rx, ry, cx, cy);

    setBookDims({ BW, BH, D });
  }, []);

  useEffect(() => {
    measureStage();
    window.addEventListener('resize', measureStage);
    return () => window.removeEventListener('resize', measureStage);
  }, [measureStage]);

  // Trigger burst intro when Skills enters viewport
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !simRef.current.introStarted) {
            simRef.current.introStarted = true;
            simRef.current.introStartTime = performance.now();
            simRef.current.books.forEach((bk) => {
              bk.x = simRef.current.W / 2;
              bk.y = simRef.current.H * 0.5;
              bk.s = 0.15;
              bk.o = 0;
            });
          }
        });
      },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  // Main 120 FPS Spring Physics & 3D Transform Loop (Paused automatically when off-screen)
  useEffect(() => {
    const stageEl = stageRef.current;
    let rafId = 0;
    let isVisible = false;
    let lastNow = performance.now();

    const STIFF = { x: 120, y: 120, z: 140, rx: 160, ry: 160, rz: 120, s: 170, o: 90, open: 110 };
    const DAMP = { x: 17, y: 17, z: 20, rx: 18, ry: 18, rz: 15, s: 21, o: 19, open: 20 };

    const step = (now) => {
      if (!isVisible && simRef.current.focusedIdx === -1) {
        rafId = 0;
        return;
      }
      const dt = Math.min(0.033, (now - lastNow) / 1000);
      lastNow = now;
      const sim = simRef.current;
      const { W, H, BW, BH, isMobile, lut } = sim;
      const tSec = now / 1000;

      // Orbit drift & momentum decay
      if (sim.layoutMode === 'orbit' && sim.focusedIdx === -1 && !sim.spinningEmpty) {
        sim.phase += 0.035 * dt + sim.phaseV;
        sim.phaseV *= Math.pow(0.93, dt * 60);
      }

      const activeList = sim.activeList;
      const nActive = Math.max(1, activeList.length);
      const introElapsed = sim.introStarted ? (now - sim.introStartTime) / 1000 : 0;

      // Compute targets & integrate 4 substeps per frame
      const subDt = dt / 4;
      const depthOrder = [];

      for (let i = 0; i < skillsCatalog.length; i++) {
        const bk = sim.books[i];
        const bMeta = skillsCatalog[i];
        const isActive = sim.activeSet.has(i);
        const activePos = isActive ? activeList.indexOf(i) : -1;

        // Release stagger
        if (sim.introStarted && introElapsed >= 0.12 + i * 0.055) {
          bk.released = true;
        }

        let tx = W / 2;
        let ty = H * 0.5;
        let tz = 0;
        let trx = 0;
        let tryy = 0;
        let trz = sim.tilts[i];
        let ts = 1;
        let to = 1;
        let topen = 0;

        if (!bk.released) {
          tx = W / 2;
          ty = H * 0.5;
          ts = 0.15;
          to = 0;
        } else if (sim.dragIdx === i) {
          // Directly follows pointer while dragging
          bk.x = sim.pointerX - sim.dragOffX;
          bk.y = sim.pointerY - sim.dragOffY;
          bk.vx = sim.vx * 60;
          bk.vy = sim.vy * 60;
          tz = 110;
          ts = 1.1;
          trz = sim.tilts[i] + Math.max(-25, Math.min(25, sim.vx * 1.4));
          tryy = Math.max(-25, Math.min(25, sim.vx * 2.0));
          trx = Math.max(-25, Math.min(25, -sim.vy * 2.0));
        } else if (sim.focusedIdx !== -1) {
          // Focus mode
          if (sim.focusedIdx === i) {
            ts = isMobile ? Math.min(1.35, (H * 0.34) / BH) : Math.min(1.65, (H * 0.52) / BH);
            tx = isMobile
              ? W / 2
              : Math.max(BW * ts * 0.72 + 24, W * 0.36);
            ty = isMobile ? H * 0.25 : H * 0.5;
            tz = 120;
            trz = 0;
            tryy = -12 + (sim.mx - 0.5) * 10;
            trx = (sim.my - 0.5) * -8;
            to = 1;
            topen = sim.coverOpenTarget;
          } else {
            const angle = (i / skillsCatalog.length) * Math.PI * 2;
            tx = W / 2 + Math.cos(angle) * W * 0.65;
            ty = H / 2 + Math.sin(angle) * H * 0.65;
            tz = -120;
            ts = 0.6;
            to = 0;
          }
        } else if (!isActive) {
          // Filtered out -> fall gracefully below stage
          tx = W / 2 + (bMeta.seed - 0.5) * W * 0.6;
          ty = H + 1.25 * BH;
          tz = -80;
          trz = sim.tilts[i] * 2.5;
          ts = 0.7;
          to = 0;
        } else if (sim.layoutMode === 'grid') {
          // Clean Grid Layout
          const cols = isMobile ? 3 : 6;
          const rows = Math.ceil(nActive / cols);
          const col = activePos % cols;
          const row = Math.floor(activePos / cols);
          const gScale = isMobile
            ? Math.min(0.84, (W * 0.25) / BW)
            : Math.min(0.82, (H * 0.22) / BH);
          const cellW = BW * gScale * 1.24;
          const cellH = BH * gScale * 1.22;
          const startX = W / 2 - ((Math.min(cols, nActive) - 1) * cellW) / 2;
          const startY = (isMobile ? H * 0.56 : H * 0.63) - ((rows - 1) * cellH) / 2;

          tx = startX + col * cellW + (sim.mx - 0.5) * -14;
          ty = startY + row * cellH + (sim.my - 0.5) * -10;
          ts = gScale;
          trz = sim.tilts[i] * 0.35;
          trx = (sim.my - 0.5) * -10;
          tryy = (sim.mx - 0.5) * 14;
          tz = 0;
          to = 1;
        } else {
          // Orbit Mode along superellipse LUT
          const u = sim.phase / (Math.PI * 2) + activePos / nActive;
          const pos = sampleRing(lut, u);
          const depth = 0.6 + bMeta.seed * 0.8;

          tx = pos.x + (sim.mx - 0.5) * -32 * depth;
          ty =
            pos.y +
            (sim.my - 0.5) * -22 * depth +
            Math.sin(tSec * 0.7 + i * 1.7) * 5;

          // Keep top center bar (Skill Room & search pill) completely clear
          const dxCenter = tx - W / 2;
          if (ty < H * 0.38 && Math.abs(dxCenter) < W * 0.24) {
            const factor = 1 - Math.abs(dxCenter) / (W * 0.24);
            ty += factor * (H * 0.05 + BH * 0.16);
            ts *= 1 - 0.14 * factor;
          }

          // Cursor repel inside 1.25 * BW
          if (sim.hasPointer && sim.hoveredIdx !== i) {
            const pdx = tx - sim.pointerX;
            const pdy = ty - sim.pointerY;
            const dist = Math.hypot(pdx, pdy);
            const repelR = BW * 1.25;
            if (dist > 1 && dist < repelR) {
              const push = (1 - dist / repelR) * BW * 0.32;
              tx += (pdx / dist) * push;
              ty += (pdy / dist) * push;
            }
          }

          trx = (sim.my - 0.5) * -16;
          tryy = (sim.mx - 0.5) * 22;
          trz = sim.tilts[i] + Math.sin(tSec * 0.5 + i) * 2.2;
          to = 1;
        }

        // Hover lift (when not dragging or focused)
        if (sim.hoveredIdx === i && sim.dragIdx === -1 && sim.focusedIdx === -1 && isActive) {
          tz += 70;
          ts *= 1.08;
          trz *= 0.45;
          topen = 0.08;
        }

        // 4-substep spring integration
        for (let stepIdx = 0; stepIdx < 4; stepIdx++) {
          if (sim.dragIdx !== i) {
            bk.vx += ((tx - bk.x) * STIFF.x - bk.vx * DAMP.x) * subDt;
            bk.vy += ((ty - bk.y) * STIFF.y - bk.vy * DAMP.y) * subDt;
            bk.x += bk.vx * subDt;
            bk.y += bk.vy * subDt;
          }
          bk.vz += ((tz - bk.z) * STIFF.z - bk.vz * DAMP.z) * subDt;
          bk.vrx += ((trx - bk.rx) * STIFF.rx - bk.vrx * DAMP.rx) * subDt;
          bk.vry += ((tryy - bk.ry) * STIFF.ry - bk.vry * DAMP.ry) * subDt;
          bk.vrz += ((trz - bk.rz) * STIFF.rz - bk.vrz * DAMP.rz) * subDt;
          bk.vs += ((ts - bk.s) * STIFF.s - bk.vs * DAMP.s) * subDt;
          bk.vo += ((to - bk.o) * STIFF.o - bk.vo * DAMP.o) * subDt;
          bk.vopen += ((topen - bk.open) * STIFF.open - bk.vopen * DAMP.open) * subDt;

          bk.z += bk.vz * subDt;
          bk.rx += bk.vrx * subDt;
          bk.ry += bk.vry * subDt;
          bk.rz += bk.vrz * subDt;
          bk.s += bk.vs * subDt;
          bk.o += bk.vo * subDt;
          bk.open += bk.vopen * subDt;
        }

        depthOrder.push({ i, z: bk.z + (sim.hoveredIdx === i ? 200 : 0) });
      }

      // Sort depth for clean stacking
      depthOrder.sort((a, b) => a.z - b.z);

      for (let rank = 0; rank < depthOrder.length; rank++) {
        const { i } = depthOrder[rank];
        const bk = sim.books[i];
        const el = bookElRefs.current[i];
        const sh = shadowElRefs.current[i];
        const fr = frontElRefs.current[i];
        const sheen = sheenElRefs.current[i];

        if (el) {
          el.style.transform = `translate3d(${(bk.x - BW / 2).toFixed(2)}px, ${(bk.y - BH / 2).toFixed(2)}px, ${bk.z.toFixed(2)}px) rotateZ(${bk.rz.toFixed(2)}deg) rotateX(${bk.rx.toFixed(2)}deg) rotateY(${bk.ry.toFixed(2)}deg) scale(${bk.s.toFixed(4)})`;
          el.style.opacity = Math.max(0, Math.min(1, bk.o)).toFixed(3);
          el.style.zIndex = String(10 + rank);
          el.style.pointerEvents = bk.o > 0.25 ? 'auto' : 'none';
        }

        if (fr) {
          fr.style.transform = `translateZ(${(sim.D / 2).toFixed(2)}px) rotateY(${(bk.open * -158).toFixed(2)}deg)`;
        }

        if (sheen) {
          sheen.style.transform = `translateX(${(bk.ry * 1.4).toFixed(1)}%)`;
        }

        if (sh) {
          const liftFactor = Math.max(0, bk.z / 120);
          const shOpacity = Math.max(0, Math.min(1, bk.o * (0.34 - liftFactor * 0.16)));
          sh.style.transform = `translate3d(${(bk.x - BW / 2 + 8 + liftFactor * 14).toFixed(1)}px, ${(bk.y + BH * 0.44 * bk.s + liftFactor * 18).toFixed(1)}px, 0px) scale(${(bk.s * (0.9 + liftFactor * 0.12)).toFixed(3)}, ${(bk.s * 0.22).toFixed(3)})`;
          sh.style.opacity = shOpacity.toFixed(3);
        }
      }

      // Cursor tooltip follow
      if (tooltipRef.current) {
        if (sim.hoveredIdx !== -1 && sim.dragIdx === -1 && sim.focusedIdx === -1 && !isMobile) {
          const hb = skillsCatalog[sim.hoveredIdx];
          tooltipRef.current.style.opacity = '1';
          tooltipRef.current.style.transform = `translate3d(${(sim.pointerX + 16).toFixed(0)}px, ${(sim.pointerY - 22).toFixed(0)}px, 0px)`;
          tooltipRef.current.textContent = `${hb.name} · ${hb.proficiency}%`;
        } else {
          tooltipRef.current.style.opacity = '0';
        }
      }

      if (isVisible || simRef.current.focusedIdx !== -1) {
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
            lastNow = performance.now();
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

  // Open a specific book in Focus View
  const openBookFocus = useCallback((book) => {
    const sim = simRef.current;
    clearTimeout(sim.focusOpenDelayTimer);
    sim.focusedIdx = book.index;
    sim.coverOpenTarget = 0.0;
    setFocusedBook(book);
    setCoverOpenToggle(true);
    setSearchOpen(false);
    setShelfOpen(false);

    sim.focusOpenDelayTimer = setTimeout(() => {
      if (simRef.current.focusedIdx === book.index) {
        simRef.current.coverOpenTarget = 0.92;
      }
    }, 520);
  }, []);

  const closeBookFocus = useCallback(() => {
    clearTimeout(simRef.current.focusOpenDelayTimer);
    simRef.current.focusedIdx = -1;
    simRef.current.coverOpenTarget = 0;
    setFocusedBook(null);
  }, []);

  // Toggle layout Orbit <-> Grid with energetic velocity kick
  const toggleLayout = useCallback(
    (nextMode) => {
      const target = nextMode || (layoutMode === 'orbit' ? 'grid' : 'orbit');
      if (target === layoutMode) return;
      setLayoutMode(target);
      simRef.current.books.forEach((bk, idx) => {
        bk.vrz += (idx % 2 === 0 ? 1 : -1) * 140;
        bk.vz += 180;
      });
    },
    [layoutMode]
  );

  // Shuffle tilts & kick velocities
  const shuffleShelf = useCallback(() => {
    const sim = simRef.current;
    sim.tilts = skillsCatalog.map(() => Math.round((Math.random() - 0.5) * 34));
    sim.books.forEach((bk, idx) => {
      bk.vrz += (idx % 2 === 0 ? 1 : -1) * 200;
      bk.vz += 240;
    });
    showToast('Stack shuffled');
  }, [showToast]);

  // Pin to Shelf with flying cover animation
  const handlePinBook = useCallback(
    (book, sourceEl) => {
      if (pinnedIds.includes(book.id)) {
        setPinnedIds((prev) => prev.filter((id) => id !== book.id));
        return;
      }
      setPinnedIds((prev) => [...prev, book.id]);

      // Arc fly clone animation into Pinned Stack counter
      if (sourceEl && shelfBtnRef.current) {
        const sRect = sourceEl.getBoundingClientRect();
        const tRect = shelfBtnRef.current.getBoundingClientRect();
        const clone = document.createElement('div');
        clone.style.cssText = `
          position:fixed; left:${sRect.left}px; top:${sRect.top}px;
          width:44px; height:58px; border-radius:4px;
          background:${book.coverBg}; border:1px solid rgba(255,255,255,0.3);
          z-index:9999; pointer-events:none; box-shadow:0 10px 25px rgba(0,0,0,0.25);
        `;
        document.body.appendChild(clone);
        const dx = tRect.left + tRect.width / 2 - sRect.left - 22;
        const dy = tRect.top + tRect.height / 2 - sRect.top - 29;
        const anim = clone.animate(
          [
            { transform: 'translate(0,0) rotate(0deg) scale(1)', opacity: 1 },
            { transform: `translate(${dx * 0.5}px, ${Math.min(-60, dy * 0.5 - 50)}px) rotate(-18deg) scale(0.7)`, opacity: 0.9 },
            { transform: `translate(${dx}px, ${dy}px) rotate(12deg) scale(0.15)`, opacity: 0.2 },
          ],
          { duration: 760, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' }
        );
        anim.onfinish = () => clone.remove();
      }
    },
    [pinnedIds]
  );

  // Keyboard shortcuts (`/` search focus, Esc/Arrows in focus)
  useEffect(() => {
    const onKey = (e) => {
      if (focusedBook) {
        if (e.key === 'Escape') closeBookFocus();
        else if (e.key === 'ArrowRight') {
          const next = skillsCatalog[(focusedBook.index + 1) % skillsCatalog.length];
          openBookFocus(next);
        } else if (e.key === 'ArrowLeft') {
          const prev = skillsCatalog[(focusedBook.index - 1 + skillsCatalog.length) % skillsCatalog.length];
          openBookFocus(prev);
        }
        return;
      }

      const sec = document.getElementById('skills');
      if (!sec) return;
      const r = sec.getBoundingClientRect();
      const inView = r.top < window.innerHeight * 0.7 && r.bottom > window.innerHeight * 0.2;
      if (!inView) return;

      if (e.key === '/' && document.activeElement !== searchInputRef.current) {
        e.preventDefault();
        searchInputRef.current?.focus();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [closeBookFocus, focusedBook, openBookFocus]);

  // Stage pointer handlers (drag book to throw, or drag empty space to spin orbit)
  const handleStagePointerMove = (e) => {
    const sim = simRef.current;
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;

    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    sim.vx = px - sim.lastPointerX;
    sim.vy = py - sim.lastPointerY;
    sim.lastPointerX = px;
    sim.lastPointerY = py;
    sim.pointerX = px;
    sim.pointerY = py;
    sim.mx = Math.max(0, Math.min(1, px / Math.max(1, rect.width)));
    sim.my = Math.max(0, Math.min(1, py / Math.max(1, rect.height)));
    sim.hasPointer = true;

    if (sim.dragIdx !== -1) {
      if (Math.hypot(px - sim.dragStartX, py - sim.dragStartY) > 6) {
        sim.dragMoved = true;
      }
    } else if (sim.spinningEmpty && sim.layoutMode === 'orbit') {
      const dx = px - sim.spinStartX;
      sim.spinStartX = px;
      sim.phase += dx * 0.004;
      sim.phaseV = dx * 0.002;
    }
  };

  const handleStagePointerDown = (e) => {
    if (e.target.closest('[data-ui-interactive="true"]')) return;
    if (simRef.current.focusedIdx !== -1) {
      closeBookFocus();
      return;
    }
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    simRef.current.spinningEmpty = true;
    simRef.current.spinStartX = px;
    simRef.current.lastPointerX = px;
    simRef.current.lastPointerY = py;
  };

  const handleStagePointerUp = () => {
    const sim = simRef.current;
    if (sim.dragIdx !== -1) {
      const draggedBook = skillsCatalog[sim.dragIdx];
      const wasMoved = sim.dragMoved;
      sim.dragIdx = -1;
      if (!wasMoved) {
        openBookFocus(draggedBook);
      } else {
        showToast(THROW_MESSAGES[Math.floor(Math.random() * THROW_MESSAGES.length)]);
      }
    }
    sim.spinningEmpty = false;
  };

  const handleBookPointerDown = (e, idx) => {
    e.stopPropagation();
    if (simRef.current.focusedIdx !== -1) return;
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    const bk = simRef.current.books[idx];

    simRef.current.dragIdx = idx;
    simRef.current.dragMoved = false;
    simRef.current.dragStartX = px;
    simRef.current.dragStartY = py;
    simRef.current.lastPointerX = px;
    simRef.current.lastPointerY = py;
    simRef.current.dragOffX = px - bk.x;
    simRef.current.dragOffY = py - bk.y;
  };

  // Search dropdown matches
  const searchMatches = useMemo(() => {
    const q = normalizeText(searchQuery.trim());
    if (!q) return skillsCatalog.slice(0, 6);
    return skillsCatalog.filter(
      (b) =>
        normalizeText(b.name).includes(q) ||
        normalizeText(b.author).includes(q) ||
        normalizeText(b.category).includes(q)
    );
  }, [searchQuery]);

  const highlightMatch = (text, q) => {
    if (!q.trim()) return text;
    const idx = normalizeText(text).indexOf(normalizeText(q.trim()));
    if (idx === -1) return text;
    return (
      <>
        {text.slice(0, idx)}
        <mark className="bg-[#FFE066] text-[#141414] rounded-xs px-0.5">{text.slice(idx, idx + q.trim().length)}</mark>
        {text.slice(idx + q.trim().length)}
      </>
    );
  };

  const miniBook = skillsCatalog[miniIndex];
  const { BW, BH, D } = bookDims;

  const handleCopySnippet = (text) => {
    if (!text) return;
    navigator.clipboard.writeText(text);
    setCopiedSnippet(true);
    setTimeout(() => setCopiedSnippet(false), 2000);
  };

  return (
    <section
      id="skills"
      className="py-12 sm:py-16 relative z-10 w-full overflow-hidden select-none"
    >
      {/* ── SOFT MARVEL WATERMARK BACKDROP BEHIND 3D SKILL LIBRARY ── */}
      <div
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-white"
        style={{ transform: 'translateZ(0)' }}
      >
        <img
          src="/skills-marvel-bg.jpg"
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover object-center opacity-[0.16] sm:opacity-[0.19] saturate-[0.88] contrast-[1.04] select-none"
        />
        {/* Smooth Top & Bottom White Seamless Fades + Center Soft Veil */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-white via-white/30 to-white"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at 50% 50%, rgba(255, 255, 255, 0.56) 0%, rgba(255, 255, 255, 0.22) 55%, transparent 85%)',
          }}
        />
      </div>

      {/* Full-Bleed Main Page Stage (No outer box/card border — books float directly on page) */}
      <div
        ref={stageRef}
        onPointerMove={handleStagePointerMove}
        onPointerDown={handleStagePointerDown}
        onPointerUp={handleStagePointerUp}
        onPointerCancel={handleStagePointerUp}
        onPointerLeave={() => {
          simRef.current.hasPointer = false;
          simRef.current.hoveredIdx = -1;
          handleStagePointerUp();
        }}
        className="relative z-10 w-full h-[780px] sm:h-[880px] overflow-x-clip overflow-y-visible bg-transparent text-slate-900 dark:text-slate-100 touch-pan-y"
        style={{ perspective: '1900px' }}
      >
        {/* ── TOP BAR ALIGNED WITH PAGE CONTAINER ── */}
        <div
          data-ui-interactive="true"
          className="relative z-40 max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 lg:px-8 pt-4"
        >
          {/* Left Counter */}
          <div
            className="hidden md:flex items-center gap-2 text-sm font-bold text-[#090B10]"
            style={{ fontFamily: "'Kalam', cursive" }}
          >
            <span className="w-2.5 h-2.5 rounded-full bg-[#DC2626] animate-pulse border border-[#090B10]" />
            <span>{skillsCatalog.length} skills · 6 engineering domains</span>
          </div>

          {/* Center Stacked Wordmark + Search Pill */}
          <div className="flex flex-1 md:flex-initial items-center justify-center gap-3 sm:gap-5">
            <div
              className="text-left leading-[0.88] tracking-tight font-bold text-xl sm:text-2xl text-[#090B10] shrink-0"
              style={{ fontFamily: "'Kalam', cursive" }}
            >
              <div>Skill</div>
              <div className="text-[#DC2626]">Room</div>
            </div>

            {/* Search Pill */}
            <div className="relative w-full max-w-[240px] sm:max-w-[310px]">
              <div className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-white border-[1.5px] border-[#090B10] shadow-[2px_2px_0px_#090B10]">
                <FiSearch className="w-3.5 h-3.5 text-[#1D4ED8] shrink-0" />
                <input
                  ref={searchInputRef}
                  type="text"
                  value={searchQuery}
                  onFocus={() => setSearchOpen(true)}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setSearchOpen(true);
                    setSearchCursor(0);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'ArrowDown') {
                      e.preventDefault();
                      setSearchCursor((c) => Math.min(searchMatches.length - 1, c + 1));
                    } else if (e.key === 'ArrowUp') {
                      e.preventDefault();
                      setSearchCursor((c) => Math.max(0, c - 1));
                    } else if (e.key === 'Enter' && searchMatches[searchCursor]) {
                      openBookFocus(searchMatches[searchCursor]);
                    } else if (e.key === 'Escape') {
                      setSearchOpen(false);
                    }
                  }}
                  placeholder="Search 18 skills..."
                  className="w-full bg-transparent text-sm font-bold text-[#090B10] placeholder:text-slate-500 focus:outline-none"
                  style={{ fontFamily: "'Kalam', cursive" }}
                />
                {searchQuery ? (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="text-[#86827A] hover:text-[#141414] dark:hover:text-white cursor-pointer"
                  >
                    <FiX className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <kbd className="hidden sm:inline-block px-1.5 py-0.5 text-[10px] font-mono rounded bg-[#141414]/5 dark:bg-white/10 text-[#86827A]">
                    /
                  </kbd>
                )}
              </div>

              {/* Search Results Dropdown */}
              {searchOpen && (
                <div className="absolute left-0 right-0 mt-2 rounded-2xl bg-[#FBFAF6] dark:bg-slate-900 border border-[#141414]/15 dark:border-white/15 shadow-2xl overflow-hidden z-50">
                  {searchMatches.length === 0 ? (
                    <div className="px-4 py-3 text-xs text-[#86827A]">
                      No skills match &ldquo;{searchQuery}&rdquo;
                    </div>
                  ) : (
                    searchMatches.slice(0, 6).map((m, idx) => (
                      <button
                        type="button"
                        key={m.id}
                        onClick={() => openBookFocus(m)}
                        className={`w-full flex items-center gap-3 px-3.5 py-2.5 text-left text-xs transition-colors cursor-pointer ${
                          idx === searchCursor
                            ? 'bg-[#141414]/10 dark:bg-white/10'
                            : 'hover:bg-[#141414]/5 dark:hover:bg-white/5'
                        }`}
                      >
                        <span
                          className="w-6 h-8 rounded-[3px] flex items-center justify-center text-xs shrink-0 shadow-xs border border-black/15"
                          style={{ backgroundColor: m.coverBg, color: m.coverText }}
                        >
                          {m.icon}
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="font-semibold text-[#141414] dark:text-white truncate">
                            {highlightMatch(m.name, searchQuery)}
                          </div>
                          <div className="text-[10px] text-[#86827A] truncate">
                            {m.category} · {m.proficiency}%
                          </div>
                        </div>
                      </button>
                    ))
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Right Pinned Stack Pill */}
          <div className="relative">
            <button
              ref={shelfBtnRef}
              type="button"
              onClick={() => setShelfOpen((o) => !o)}
              className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#FBFAF6]/90 dark:bg-slate-900/90 border border-[#141414]/15 dark:border-white/15 text-xs font-semibold text-[#141414] dark:text-white shadow-sm hover:scale-105 transition-transform cursor-pointer"
            >
              <FiBookmark className="w-3.5 h-3.5 text-blue-600 dark:text-sky-400" />
              <span className="hidden sm:inline">My Stack</span>
              <span className="px-1.5 py-0.2 rounded-full bg-[#141414] dark:bg-blue-600 text-white text-[10px] font-mono tabular-nums">
                {pinnedIds.length}
              </span>
            </button>

            {shelfOpen && (
              <div className="absolute right-0 mt-2 w-60 rounded-2xl bg-[#FBFAF6] dark:bg-slate-900 border border-[#141414]/15 dark:border-white/15 shadow-2xl p-2 z-50">
                <div className="px-2.5 py-1.5 text-[10px] font-mono uppercase tracking-wider text-[#86827A] font-bold">
                  Pinned Stack ({pinnedIds.length})
                </div>
                {pinnedIds.length === 0 ? (
                  <p className="px-2.5 py-3 text-xs text-[#86827A]">Open any skill book to pin it here.</p>
                ) : (
                  pinnedIds.map((id) => {
                    const bk = skillsCatalog.find((b) => b.id === id);
                    if (!bk) return null;
                    return (
                      <button
                        type="button"
                        key={id}
                        onClick={() => openBookFocus(bk)}
                        className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-xl hover:bg-[#141414]/5 dark:hover:bg-white/5 text-left text-xs cursor-pointer"
                      >
                        <span
                          className="w-5 h-7 rounded-[2px] flex items-center justify-center text-[10px] shrink-0"
                          style={{ backgroundColor: bk.coverBg, color: bk.coverText }}
                        >
                          {bk.icon}
                        </span>
                        <span className="font-semibold text-[#141414] dark:text-white truncate flex-1">
                          {bk.name}
                        </span>
                        <span className="text-[10px] font-mono text-[#86827A]">{bk.proficiency}%</span>
                      </button>
                    );
                  })
                )}
              </div>
            )}
          </div>
        </div>

        {/* ── CENTER EDITORIAL HERO COPY (Scales & lifts smoothly when switching to Grid; fades in Focus) ── */}
        <div
          data-ui-interactive="true"
          className={`absolute left-1/2 -translate-x-1/2 z-30 flex flex-col items-center text-center transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] w-[92%] max-w-2xl ${
            focusedBook
              ? 'opacity-0 pointer-events-none scale-90 top-1/2 -translate-y-1/2'
              : layoutMode === 'grid'
                ? 'top-[92px] sm:top-[84px] scale-[0.76] sm:scale-[0.72]'
                : 'top-1/2 -translate-y-1/2 scale-100'
          }`}
        >
          <span
            className="text-xs sm:text-sm font-bold uppercase tracking-[0.14em] text-[#DC2626] mb-2"
            style={{ fontFamily: "'Kalam', cursive" }}
          >
            02 // Interactive 3D Skill Library
          </span>

          {/* Headline with inline Mini 3D Book */}
          <h3
            className="text-4xl sm:text-5xl md:text-[58px] font-bold tracking-[-0.015em] leading-[1.06] text-[#090B10]"
            style={{ fontFamily: "'Kalam', cursive" }}
          >
            <span className="block">One Stack for</span>
            <span className="flex items-center justify-center gap-2 sm:gap-3 flex-wrap">
              <span>Every</span>
              {/* Inline Interactive Mini 3D Book (Click to Shuffle!) */}
              <button
                type="button"
                onClick={shuffleShelf}
                title="Click to shuffle skill books"
                className="inline-flex items-center justify-center w-[0.68em] h-[0.9em] -rotate-[9deg] hover:scale-115 transition-transform duration-300 cursor-pointer relative rounded-[3px] shadow-[2px_2px_0px_#090B10] border-[1.5px] border-[#090B10]"
                style={{
                  backgroundColor: miniBook.coverBg,
                  color: miniBook.coverText,
                }}
              >
                <span className="text-[0.38em]">{miniBook.icon}</span>
              </button>
              <span className="text-[#1D4ED8]">Curious Build.</span>
            </span>
          </h3>

          <p
            className="mt-3 text-base sm:text-[18px] text-slate-700 max-w-lg font-normal leading-snug"
            style={{ fontFamily: "'Kalam', cursive" }}
          >
            A 3D engineering archive of production frameworks, languages, databases, and cloud systems.
          </p>

          {/* CTA Pill ("View Collections" <-> "Back to Orbit") */}
          <div className="mt-4 flex items-center gap-3">
            <button
              type="button"
              onClick={() => toggleLayout()}
              className="group inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#DC2626] text-white text-sm sm:text-base font-bold border-[1.5px] border-[#090B10] shadow-[3px_3px_0px_#090B10] hover:bg-[#b91c1c] hover:-translate-y-0.5 transition-all cursor-pointer"
              style={{ fontFamily: "'Kalam', cursive" }}
            >
              <span>{layoutMode === 'grid' ? 'Back to Orbit' : 'View Collections'}</span>
              <FiArrowRight className="w-4 h-4 group-hover:-rotate-45 transition-transform duration-300" />
            </button>
          </div>

          {/* Category Chips */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
            {categories.map((cat) => {
              const count = skillsCatalog.filter((b) => b.category === cat).length;
              const isSelected = selectedCategory === cat;
              return (
                <button
                  type="button"
                  key={cat}
                  onClick={() => setSelectedCategory((prev) => (prev === cat ? null : cat))}
                  className={`px-3.5 py-1 rounded-full text-xs sm:text-[13px] font-bold border-[1.5px] transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#1D4ED8] text-white border-[#090B10] shadow-[2px_2px_0px_#090B10]'
                      : 'bg-white text-[#090B10] border-[#090B10]/70 hover:border-[#DC2626] hover:text-[#DC2626] shadow-[2px_2px_0px_rgba(9,11,16,0.12)]'
                  }`}
                  style={{ fontFamily: "'Kalam', cursive" }}
                >
                  {cat} <span className="opacity-75 font-mono text-[11px]">{count}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* ── 3D BOOK STAGE (Shadows + 18 CSS-3D Hardcover Books) ── */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* Pre-softened Radial Floor Shadows (0 CSS blur cost) */}
          {skillsCatalog.map((b, i) => (
            <div
              key={`sh-${b.id}`}
              ref={(el) => (shadowElRefs.current[i] = el)}
              className="absolute top-0 left-0 rounded-full pointer-events-none"
              style={{
                width: `${BW}px`,
                height: `${BH}px`,
                background:
                  'radial-gradient(ellipse at center, rgba(58, 44, 28, 0.36) 0%, rgba(58, 44, 28, 0.14) 45%, transparent 72%)',
                transformOrigin: 'center',
                willChange: 'transform, opacity',
              }}
            />
          ))}

          {/* 18 CSS-3D Hardcover Skill Books */}
          {skillsCatalog.map((b, i) => {
            const spineInk = getContrastColor(b.spineBg);
            const endpaperInk = getContrastColor(b.endpaperBg);
            const endpaperIsDark = endpaperInk === '#FFFFFF';
            return (
            <div
              key={b.id}
              ref={(el) => (bookElRefs.current[i] = el)}
              onPointerDown={(e) => handleBookPointerDown(e, i)}
              onMouseEnter={() => {
                simRef.current.hoveredIdx = i;
              }}
              onMouseLeave={() => {
                if (simRef.current.hoveredIdx === i) simRef.current.hoveredIdx = -1;
              }}
              className="book absolute top-0 left-0 cursor-grab active:cursor-grabbing"
              style={{
                width: `${BW}px`,
                height: `${BH}px`,
                transformStyle: 'preserve-3d',
                willChange: 'transform, opacity',
              }}
            >
              <div
                className="b3d relative w-full h-full"
                style={{ transformStyle: 'preserve-3d' }}
              >
                {/* BACK COVER */}
                <div
                  className="absolute inset-0 rounded-[2px_5px_5px_2px]"
                  style={{
                    backgroundColor: b.spineBg,
                    transform: `translateZ(${-D / 2}px) rotateY(180deg)`,
                    backfaceVisibility: 'hidden',
                  }}
                />

                {/* SPINE */}
                <div
                  className="absolute top-0 bottom-0 flex items-center justify-center overflow-hidden"
                  style={{
                    width: `${D}px`,
                    left: `${-D / 2}px`,
                    background: `linear-gradient(90deg, rgba(255,255,255,0.22), ${b.spineBg}, rgba(0,0,0,0.25))`,
                    backgroundColor: b.spineBg,
                    color: spineInk,
                    transform: 'rotateY(-90deg)',
                    transformOrigin: 'center',
                  }}
                >
                  <span
                    className="text-[7px] font-mono font-bold uppercase tracking-widest whitespace-nowrap"
                    style={{ writingMode: 'vertical-rl' }}
                  >
                    {b.name}
                  </span>
                </div>

                {/* FORE-EDGE (Cream Page Stripes) */}
                <div
                  className="absolute top-[2px] bottom-[2px]"
                  style={{
                    width: `${D - 2}px`,
                    right: `${-(D - 2) / 2}px`,
                    background:
                      'repeating-linear-gradient(to right, #fbf8f1 0px, #fbf8f1 1px, #e3dccf 1px, #e3dccf 2px)',
                    transform: 'rotateY(90deg)',
                  }}
                />

                {/* TOP & BOTTOM PAGE EDGES */}
                <div
                  className="absolute left-[2px] right-[2px]"
                  style={{
                    height: `${D - 2}px`,
                    top: `${-(D - 2) / 2 + 1}px`,
                    background:
                      'repeating-linear-gradient(to bottom, #fbf8f1 0px, #fbf8f1 1px, #e3dccf 1px, #e3dccf 2px)',
                    transform: 'rotateX(90deg)',
                  }}
                />
                <div
                  className="absolute left-[2px] right-[2px]"
                  style={{
                    height: `${D - 2}px`,
                    bottom: `${-(D - 2) / 2 + 1}px`,
                    background:
                      'repeating-linear-gradient(to bottom, #fbf8f1 0px, #fbf8f1 1px, #e3dccf 1px, #e3dccf 2px)',
                    transform: 'rotateX(-90deg)',
                  }}
                />

                {/* FIRST INNER PAGE (Visible when front cover opens in Focus View!) */}
                <div
                  className="absolute inset-[2px] rounded-r-[3px] bg-[#FFFDF8] text-[#090B10] p-2.5 flex flex-col justify-between overflow-hidden border-l border-black/25"
                  style={{
                    transform: `translateZ(${D / 2 - 1.5}px)`,
                    boxShadow: 'inset 10px 0 18px -10px rgba(0,0,0,0.22)',
                  }}
                >
                  <div>
                    <div className="text-[7px] font-mono uppercase tracking-wider text-[#DC2626] font-extrabold">
                      {b.category} · {b.proficiency}%
                    </div>
                    <div
                      className="text-[11.5px] font-black leading-tight mt-0.5 text-[#090B10]"
                      style={{ fontFamily: 'Syne, sans-serif' }}
                    >
                      {b.name}
                    </div>
                    <div className="mt-1 h-[2px] w-full rounded-full bg-slate-200 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[#1D4ED8]"
                        style={{ width: `${b.proficiency}%` }}
                      />
                    </div>
                    <p className="text-[7.3px] leading-[1.35] font-semibold text-[#111827] mt-1.5 line-clamp-5">
                      {b.note}
                    </p>
                  </div>
                  <div className="border-t border-[#090B10]/25 pt-1 flex items-center justify-between text-[6.8px] font-mono font-bold text-[#090B10]">
                    <span className="truncate pr-1">{b.author}</span>
                    <span className="shrink-0">{b.year}</span>
                  </div>
                </div>

                {/* FRONT COVER (Swings open via --open transform) */}
                <div
                  ref={(el) => (frontElRefs.current[i] = el)}
                  className="absolute inset-0 rounded-[2px_5px_5px_2px]"
                  style={{
                    transformStyle: 'preserve-3d',
                    transformOrigin: 'left center',
                    transform: `translateZ(${D / 2}px) rotateY(0deg)`,
                  }}
                >
                  {/* Exterior Front Artwork */}
                  <div
                    className="absolute inset-0 rounded-[2px_5px_5px_2px] overflow-hidden p-2.5 sm:p-3 flex flex-col justify-between border border-black/15 shadow-inner"
                    style={{
                      backgroundColor: b.coverBg,
                      color: b.coverText,
                      backfaceVisibility: 'hidden',
                    }}
                  >
                    {/* Hinge Crease */}
                    <div
                      className="absolute top-0 bottom-0 left-[3.2%] w-[1.8%] pointer-events-none"
                      style={{
                        background:
                          'linear-gradient(90deg, rgba(0,0,0,0.28), rgba(255,255,255,0.2), rgba(0,0,0,0.12))',
                      }}
                    />

                    {/* Dynamic Specular Sheen */}
                    <div
                      ref={(el) => (sheenElRefs.current[i] = el)}
                      className="absolute inset-0 pointer-events-none mix-blend-soft-light"
                      style={{
                        background:
                          'linear-gradient(115deg, transparent 25%, rgba(255,255,255,0.55) 50%, transparent 75%)',
                      }}
                    />

                    {/* Top Meta */}
                    <div className="flex items-center justify-between text-[7.5px] sm:text-[8px] font-mono font-extrabold opacity-95 pl-1">
                      <span className="uppercase tracking-wider truncate">{b.category}</span>
                      <span>{b.proficiency}%</span>
                    </div>

                    {/* Center Emblem Icon */}
                    <div className="flex items-center justify-center my-auto">
                      <div
                        className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center text-2xl sm:text-3xl shadow-sm border border-current/25"
                        style={{ color: b.accent }}
                      >
                        {b.icon}
                      </div>
                    </div>

                    {/* Bottom Title & Author */}
                    <div className="pl-1">
                      <div
                        className="font-extrabold text-xs sm:text-sm leading-tight tracking-tight truncate"
                        style={{ fontFamily: 'Syne, sans-serif' }}
                      >
                        {b.name}
                      </div>
                      <div className="text-[7.5px] font-mono font-semibold opacity-90 truncate mt-0.5">
                        {b.author}
                      </div>
                    </div>
                  </div>

                  {/* Inside Endpaper (Visible on reverse side when cover opens) */}
                  <div
                    className="absolute inset-0 rounded-[5px_2px_2px_5px] p-2.5 flex flex-col justify-between border-r border-black/20"
                    style={{
                      backgroundColor: b.endpaperBg,
                      color: endpaperInk,
                      transform: 'rotateY(180deg)',
                      backfaceVisibility: 'hidden',
                      boxShadow: 'inset -10px 0 18px -10px rgba(0,0,0,0.22)',
                    }}
                  >
                    <span className="text-[6.8px] font-mono font-extrabold uppercase tracking-wider">
                      Sayantan Maji · Folio
                    </span>

                    <div
                      className="my-auto mx-auto w-full rounded-lg p-2 flex flex-col items-center text-center gap-1 border"
                      style={{
                        backgroundColor: endpaperIsDark ? 'rgba(255,255,255,0.1)' : 'rgba(9,11,16,0.06)',
                        borderColor: endpaperIsDark ? 'rgba(255,255,255,0.28)' : 'rgba(9,11,16,0.22)',
                      }}
                    >
                      <span className="text-xl sm:text-2xl">{b.icon}</span>
                      <span className="text-[6.5px] font-mono font-extrabold uppercase tracking-wide leading-tight line-clamp-2">
                        {b.appliedIn}
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-[7.5px] font-mono font-extrabold pt-1 border-t border-current/25">
                      <span>{b.level}</span>
                      <span>{b.year}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            );
          })}
        </div>

        {/* Floating Cursor Tooltip */}
        <div
          ref={tooltipRef}
          className="hidden md:block fixed top-0 left-0 px-3 py-1 rounded-full bg-[#141414] text-white text-[11px] font-semibold pointer-events-none z-50 shadow-lg transition-opacity duration-150"
          style={{ opacity: 0 }}
        />

        {/* ── FOCUS VIEW OVERLAY (Backdrop + Side Editorial Spec Panel) ── */}
        {focusedBook && (
          <div
            data-ui-interactive="true"
            className="absolute inset-0 z-40 pointer-events-none"
          >
            <div className="relative max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-end">
            {/* Close Button Top Left */}
            <button
              type="button"
              onClick={closeBookFocus}
              aria-label="Close skill detail"
              className="pointer-events-auto absolute top-5 left-4 sm:left-6 lg:left-8 w-10 h-10 rounded-full bg-[#141414] dark:bg-white text-white dark:text-[#141414] flex items-center justify-center shadow-xl hover:scale-110 transition-transform cursor-pointer z-50"
            >
              <FiX className="w-4 h-4" />
            </button>

            {/* Right / Bottom Editorial Focus Panel */}
            <div className="pointer-events-auto w-full md:w-[46%] mt-auto md:mt-0 mb-14 md:mb-0 p-5 sm:p-7 rounded-3xl bg-white/95 backdrop-blur-xl border-[1.5px] border-[#090B10] shadow-[5px_5px_0px_#090B10] space-y-3.5 max-h-[54%] md:max-h-[82%] overflow-y-auto">
              <div className="text-[10px] font-mono font-bold uppercase tracking-[0.18em] text-[#1D4ED8]">
                {focusedBook.category} · {focusedBook.year}
              </div>

              <h4
                className="text-3xl sm:text-4xl font-bold tracking-tight text-[#090B10] leading-tight"
                style={{ fontFamily: "'Kalam', cursive" }}
              >
                {focusedBook.name}
              </h4>

              <p
                className="text-sm font-bold text-[#1D4ED8]"
                style={{ fontFamily: "'Kalam', cursive" }}
              >
                by {focusedBook.author}
              </p>

              {/* Meta Hairline Row */}
              <div className="grid grid-cols-3 gap-2 py-2.5 border-y-[1.5px] border-[#090B10]/15 text-xs">
                <div>
                  <span className="text-[10px] font-mono uppercase text-slate-500 block">Proficiency</span>
                  <span className="font-bold text-sm text-[#DC2626]" style={{ fontFamily: "'Kalam', cursive" }}>{focusedBook.proficiency}%</span>
                </div>
                <div>
                  <span className="text-[10px] font-mono uppercase text-slate-500 block">Tier</span>
                  <span className="font-bold text-sm text-[#090B10]" style={{ fontFamily: "'Kalam', cursive" }}>{focusedBook.level}</span>
                </div>
                <div>
                  <span className="text-[10px] font-mono uppercase text-slate-500 block">Applied In</span>
                  <span className="font-bold text-sm text-[#1D4ED8] truncate block" style={{ fontFamily: "'Kalam', cursive" }}>{focusedBook.appliedIn}</span>
                </div>
              </div>

              <p
                className="hidden sm:block text-sm sm:text-base leading-relaxed text-slate-700"
                style={{ fontFamily: "'Kalam', cursive" }}
              >
                {focusedBook.note}
              </p>

              {/* Key Concepts */}
              <div className="flex flex-wrap gap-1.5">
                {focusedBook.concepts.map((c) => (
                  <span
                    key={c}
                    className="px-2.5 py-0.5 rounded-md text-xs font-bold bg-blue-50 border border-[#090B10]/60 text-[#090B10]"
                    style={{ fontFamily: "'Kalam', cursive" }}
                  >
                    {c}
                  </span>
                ))}
              </div>

              {/* Code Pattern */}
              <div className="p-2.5 rounded-xl bg-[#090B10] border-[1.5px] border-[#090B10] text-sky-300 font-mono text-[10.5px] flex items-center justify-between gap-2 overflow-x-auto no-scrollbar">
                <code className="truncate">{focusedBook.snippet}</code>
                <button
                  type="button"
                  onClick={() => handleCopySnippet(focusedBook.snippet)}
                  className="text-slate-400 hover:text-white shrink-0 cursor-pointer"
                  title="Copy pattern"
                >
                  {copiedSnippet ? <FiCheck className="w-3.5 h-3.5 text-emerald-400" /> : <FiCopy className="w-3.5 h-3.5" />}
                </button>
              </div>

              {/* Actions: Read sample (toggle cover) + Pin to stack */}
              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    const next = !coverOpenToggle;
                    setCoverOpenToggle(next);
                    simRef.current.coverOpenTarget = next ? 0.92 : 0.08;
                  }}
                  className="px-5 py-2 rounded-full bg-[#DC2626] text-white text-sm font-bold border-[1.5px] border-[#090B10] shadow-[2px_2px_0px_#090B10] hover:bg-[#b91c1c] transition-colors cursor-pointer"
                  style={{ fontFamily: "'Kalam', cursive" }}
                >
                  {coverOpenToggle ? 'Close cover' : 'Read sample'}
                </button>

                <button
                  type="button"
                  onClick={(e) => handlePinBook(focusedBook, e.currentTarget)}
                  className={`px-5 py-2 rounded-full text-sm font-bold border-[1.5px] transition-colors cursor-pointer shadow-[2px_2px_0px_#090B10] ${
                    pinnedIds.includes(focusedBook.id)
                      ? 'bg-[#1D4ED8] border-[#090B10] text-white'
                      : 'bg-white border-[#090B10] text-[#090B10] hover:bg-blue-50'
                  }`}
                  style={{ fontFamily: "'Kalam', cursive" }}
                >
                  {pinnedIds.includes(focusedBook.id) ? 'On your stack ✓' : 'Add to stack'}
                </button>
              </div>
            </div>

            {/* Bottom Center Prev/Next Focus Controls */}
            <div className="pointer-events-auto absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 z-50">
              <button
                type="button"
                onClick={() =>
                  openBookFocus(skillsCatalog[(focusedBook.index - 1 + skillsCatalog.length) % skillsCatalog.length])
                }
                className="w-9 h-9 rounded-full bg-[#090B10] text-white border-[1.5px] border-[#090B10] flex items-center justify-center shadow-[2px_2px_0px_#1D4ED8] hover:scale-105 transition-transform cursor-pointer"
                aria-label="Previous skill"
              >
                <FiArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => openBookFocus(skillsCatalog[(focusedBook.index + 1) % skillsCatalog.length])}
                className="w-9 h-9 rounded-full bg-[#141414] dark:bg-white text-white dark:text-[#141414] flex items-center justify-center shadow-md hover:scale-105 transition-transform cursor-pointer"
                aria-label="Next skill"
              >
                <FiArrowRight className="w-4 h-4" />
              </button>
            </div>
            </div>
          </div>
        )}

        {/* ── BOTTOM CORNERS ALIGNED WITH PAGE CONTAINER ── */}
        {!focusedBook && (
          <div
            data-ui-interactive="true"
            className="absolute bottom-2 inset-x-0 z-30 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-center md:justify-between pointer-events-none"
          >
            <div className="hidden md:block text-[11px] font-medium text-slate-500 dark:text-slate-400 pointer-events-auto">
              Drag to throw · Drag empty space to spin · Click to open
            </div>

            <div className="pointer-events-auto flex items-center p-1 rounded-full bg-white/95 dark:bg-slate-900/95 border border-slate-200 dark:border-white/15 shadow-sm">
              <button
                type="button"
                onClick={() => toggleLayout('orbit')}
                className={`px-3.5 py-1 rounded-full text-[11px] font-semibold transition-all cursor-pointer ${
                  layoutMode === 'orbit'
                    ? 'bg-slate-900 dark:bg-blue-600 text-white shadow-xs'
                    : 'text-slate-500 dark:text-slate-300'
                }`}
              >
                Orbit
              </button>
              <button
                type="button"
                onClick={() => toggleLayout('grid')}
                className={`px-3.5 py-1 rounded-full text-[11px] font-semibold transition-all cursor-pointer ${
                  layoutMode === 'grid'
                    ? 'bg-slate-900 dark:bg-blue-600 text-white shadow-xs'
                    : 'text-slate-500 dark:text-slate-300'
                }`}
              >
                Grid
              </button>
            </div>
          </div>
        )}

        {/* ── CENTERED TOAST PILL ── */}
        {toastMsg && (
          <div className="absolute bottom-14 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full bg-[#141414] text-white text-xs font-semibold shadow-xl z-50 pointer-events-none">
            {toastMsg}
          </div>
        )}
      </div>
    </section>
  );
};

export default Skills;
