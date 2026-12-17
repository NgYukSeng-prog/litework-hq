import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { CSS2DRenderer, CSS2DObject } from "three/addons/renderers/CSS2DRenderer.js";

const LIVE_WEBHOOK_URL = "https://claw.20.205.96.122.sslip.io/webhook/hq-status";
const isLocalHost = ["localhost", "127.0.0.1"].includes(window.location.hostname);
const forceLiveApi = new URLSearchParams(window.location.search).get("api") === "live";

const HQ_CONFIG = {
  apiBase: isLocalHost && !forceLiveApi ? "/api/status" : LIVE_WEBHOOK_URL,
  pollIntervalMs: 1500,
  doneHoldMs: 5000,
  autoIdleMs: 900000,
  timezone: "Asia/Kuala_Lumpur",
};

const DIRECTORS = [
  {
    id: "x1",
    name: "X1",
    role: "Marketing Director",
    accent: "#8B5CF6",
    accentHex: 0x8b5cf6,
    pos: [8.2, 0, -2.2],
    rugColor: 0x8b5cf6,
    suitColor: 0x5b21b6,
    shirtColor: 0xf5f3ff,
    tieColor: 0xc4b5fd,
    skinColor: 0xf8d7bc,
    hairColor: 0x0f172a,
    hairStyle: "styled",
    glasses: "stylish",
    headset: false,
    sternBrows: false,
    outfitType: "blazer",
    deskProp: "laptop",
    screenTheme: "campaign",
    demoTasks: [
      "Orchestrating launch narrative wave",
      "Analyzing multi-channel lift metrics",
      "Refining brand positioning deck",
    ],
  },
  {
    id: "x2",
    name: "X2",
    role: "Assistant Marketing Director",
    accent: "#D946EF",
    accentHex: 0xd946ef,
    pos: [11.1, 0, 3.2],
    rugColor: 0xd946ef,
    suitColor: 0xa21caf,
    shirtColor: 0xfdf4ff,
    tieColor: 0xf0abfc,
    skinColor: 0xf4cab0,
    hairColor: 0x312e81,
    hairStyle: "bob",
    glasses: "none",
    headset: false,
    sternBrows: false,
    outfitType: "cardigan",
    deskProp: "tablet",
    screenTheme: "social",
    demoTasks: [
      "Producing short-form launch reels",
      "Tracking creator engagement spikes",
      "Designing social carousel assets",
    ],
  },
  {
    id: "x3",
    name: "X3",
    role: "Sales Director",
    accent: "#3B82F6",
    accentHex: 0x3b82f6,
    pos: [-8.2, 0, -2.2],
    rugColor: 0x3b82f6,
    suitColor: 0x172554,
    shirtColor: 0xf8fafc,
    tieColor: 0x60a5fa,
    skinColor: 0xf7d0b0,
    hairColor: 0x1e293b,
    hairStyle: "sleek",
    glasses: "none",
    headset: false,
    sternBrows: false,
    outfitType: "blazer",
    deskProp: "mug",
    screenTheme: "revenue",
    demoTasks: [
      "Closing Q4 enterprise AI partnership",
      "Forecasting ARR pipeline targets",
      "Structuring Fortune 500 AI SLA",
    ],
  },
  {
    id: "x4",
    name: "X4",
    role: "Assistant Sales Director",
    accent: "#06B6D4",
    accentHex: 0x06b6d4,
    pos: [-11.1, 0, 3.2],
    rugColor: 0x06b6d4,
    suitColor: 0x0284c7,
    shirtColor: 0xe0f2fe,
    tieColor: 0x0e7490,
    skinColor: 0xf2c5a0,
    hairColor: 0x334155,
    hairStyle: "parted",
    glasses: "none",
    headset: true,
    sternBrows: false,
    outfitType: "sweater",
    deskProp: "mug",
    screenTheme: "crm",
    demoTasks: [
      "Qualifying inbound enterprise leads",
      "Syncing CRM follow-ups for APAC",
      "Preparing discovery brief for X3",
    ],
  },
  {
    id: "x5",
    name: "X5",
    role: "Google Colab Director",
    accent: "#10B981",
    accentHex: 0x10b981,
    pos: [3.7, 0, 3.2],
    rugColor: 0x10b981,
    suitColor: 0x047857,
    shirtColor: 0xd1fae5,
    tieColor: 0x34d399,
    skinColor: 0xefc09c,
    hairColor: 0x1e1b4b,
    hairStyle: "tousled",
    glasses: "tech",
    headset: false,
    sternBrows: false,
    outfitType: "hoodie",
    deskProp: "gpu",
    screenTheme: "colab",
    demoTasks: [
      "Fine-tuning multimodal weights on A100",
      "Optimizing CUDA batch throughput",
      "Evaluating checkpoint loss on Colab",
    ],
  },
  {
    id: "x6",
    name: "X6",
    role: "Business Idea & Research Director",
    accent: "#F59E0B",
    accentHex: 0xf59e0b,
    pos: [0, 0, -2.2],
    rugColor: 0xf59e0b,
    suitColor: 0x27272a,
    shirtColor: 0xfafaf9,
    tieColor: 0xf59e0b,
    skinColor: 0xf6cfb5,
    hairColor: 0x94a3b8,
    hairStyle: "trim",
    glasses: "none",
    headset: false,
    sternBrows: true,
    outfitType: "blazer",
    deskProp: "strategy",
    screenTheme: "research",
    demoTasks: [
      "Mapping blue-ocean AI moats",
      "Synthesizing competitor pricing intel",
      "Validating venture unit economics",
    ],
  },
  {
    id: "x7",
    name: "X7",
    role: "Sales",
    accent: "#F43F5E",
    accentHex: 0xf43f5e,
    pos: [-3.7, 0, 3.2],
    rugColor: 0xf43f5e,
    suitColor: 0x9f1239,
    shirtColor: 0xfff1f2,
    tieColor: 0xfda4af,
    skinColor: 0xf5cba7,
    hairColor: 0x1e293b,
    hairStyle: "styled",
    glasses: "none",
    headset: true,
    sternBrows: false,
    outfitType: "blazer",
    deskProp: "phone",
    screenTheme: "sales",
    demoTasks: [
      "Prospecting B2B SaaS decision makers",
      "Following up outbound sales proposals",
      "Booking enterprise product demos",
    ],
  },
];

const LEGACY_AGENT_ALIASES = {
  elon: "x3",
  james: "x4",
  russel: "x5",
  putin: "x6",
};

const DIRECTOR_MAP = Object.fromEntries(DIRECTORS.map((d) => [d.id, d]));

const OVERVIEW_CAM = {
  pos: new THREE.Vector3(0, 14.5, 20.5),
  target: new THREE.Vector3(0, 1.0, -0.4),
};

const COFFEE_SPOTS = [
  { x: 11.2, z: 6.9, faceX: 12.9, faceZ: 7.2 },
  { x: 11.2, z: 7.9, faceX: 12.9, faceZ: 7.6 },
  { x: 8.4, z: 8.9, faceX: 10.0, faceZ: 9.0 },
];

const LOUNGE_SPOTS = [
  { x: 11.4, z: 8.6, faceX: 12.7, faceZ: 10.1, emote: "😌" },
  { x: 3.2, z: 7.1, faceX: 3.2, faceZ: 8.6, emote: "💡" },
  { x: -13.2, z: 0.5, faceX: -15.8, faceZ: 0.5, emote: "🏙️" },
  { x: 0.0, z: -7.8, faceX: 0.0, faceZ: -10.2, emote: "✨" },
];

const CHAT_MEET_SPOTS = [
  { x: 0.0, z: 0.5 },
  { x: -1.0, z: 5.8 },
  { x: 8.4, z: 6.2 },
];

const POD_MEETINGS = [
  {
    id: "west_pod",
    cx: -11.6,
    cz: -8.3,
    doorEntry: new THREE.Vector3(-11.6, 0, -5.2),
    doorInside: new THREE.Vector3(-11.6, 0, -6.95),
    seats: [
      { x: -12.62, z: -9.32 },
      { x: -10.58, z: -9.32 },
      { x: -12.62, z: -7.28 },
      { x: -10.58, z: -7.28 },
    ],
  },
  {
    id: "east_pod",
    cx: 11.6,
    cz: -8.3,
    doorEntry: new THREE.Vector3(11.6, 0, -5.2),
    doorInside: new THREE.Vector3(11.6, 0, -6.95),
    seats: [
      { x: 10.58, z: -9.32 },
      { x: 12.62, z: -9.32 },
      { x: 10.58, z: -7.28 },
      { x: 12.62, z: -7.28 },
    ],
  },
];

const CONF_TABLE_CENTER = new THREE.Vector3(-6.2, 0, 8.6);
const CONF_SEATS = [
  { x: -7.7, z: 7.4, entryX: -7.7, entryZ: 6.5 },
  { x: -6.2, z: 7.4, entryX: -6.2, entryZ: 6.5 },
  { x: -4.7, z: 7.4, entryX: -4.7, entryZ: 6.5 },
  { x: -7.7, z: 9.8, entryX: -7.7, entryZ: 10.45 },
  { x: -6.2, z: 9.8, entryX: -6.2, entryZ: 10.45 },
  { x: -4.7, z: 9.8, entryX: -4.7, entryZ: 10.45 },
];

const MEETING_LINES = [
  "Q4 roadmap?",
  "Ship it!",
  "Need more GPUs",
  "LGTM 👍",
  "Pipeline looks 🔥",
  "Sprint sync!",
];

const BRAINSTORM_LINES = ["💡 Big idea!", "Drawing flowchart...", "Wait—what if..."];
const KPI_LINES = ["📈 Looking sharp", "Nice numbers!"];
const STRETCH_LINES = ["🙆 Stretch break!", "Need posture check"];

const CHIT_CHAT_PAIRS = [
  ["Coffee break?", "Always time for espresso!"],
  ["Q4 looking good!", "Nice pitch!"],
  ["GPUs are cool today", "Zero thermal throttling!"],
  ["Skyline looks sunny", "Best penthouse in KL!"],
  ["Ready for the sprint?", "Ship it!"],
  ["How's the pipeline?", "Up and to the right!"],
];

const PINGPONG_POS = { x: -1.0, z: 8.6 };
const PINGPONG_SEATS = [
  { x: -2.65, z: 8.6, faceX: -1.0, faceZ: 8.6 },
  { x: 0.65, z: 8.6, faceX: -1.0, faceZ: 8.6 },
];
const PINGPONG_LINES = ["🏓 Nice shot!", "Rematch!"];

const ARCADE_POS = { x: 6.8, z: 8.8 };
const ARCADE_SPOT = { x: 6.8, z: 7.45, faceX: 6.8, faceZ: 8.8 };
const ARCADE_LINES = ["🕹️ New high score!", "One more round!"];

const PARTY_SPOTS = [
  { x: -1.6, z: 0.4 },
  { x: -0.5, z: 0.7 },
  { x: 0.6, z: 0.4 },
  { x: 1.6, z: 0.7 },
  { x: -1.0, z: -0.4 },
  { x: 1.0, z: -0.4 },
  { x: 0.0, z: 0.1 },
];

const appState = {
  soundEnabled: false,
  demoActive: false,
  demoTimer: null,
  partyMode: false,
  lightingMode: "day", // day | sunset | night
  audioCtx: null,
  serverOnline: true,
  selectedDirectorId: null,
  liveAgents: {},
  liveActivity: [],
  demoAgents: {},
  demoActivity: [],
  previousRawState: {},
  lastFeedSig: "",
  tasksDoneSession: 0,
  lastKpiSecond: "",
  cameraGlide: null,
};

const directorRigs = {};
const clickableObjects = [];

// ---------- Utilities ----------

function escapeHtml(str) {
  return String(str ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function formatMytTime(dateInput) {
  const date = dateInput instanceof Date ? dateInput : new Date(dateInput);
  if (Number.isNaN(date.getTime())) return "--:--";
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: HQ_CONFIG.timezone,
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(date);
}

function formatMytClock(date, includeSeconds = true) {
  const options = {
    timeZone: HQ_CONFIG.timezone,
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  };
  if (includeSeconds) options.second = "2-digit";
  const clock = new Intl.DateTimeFormat("en-GB", options).format(date);
  return `${clock} MYT`;
}

function lerpAngle(current, target, alpha) {
  let diff = ((target - current + Math.PI) % (Math.PI * 2)) - Math.PI;
  if (diff < -Math.PI) diff += Math.PI * 2;
  return current + diff * alpha;
}

function randRange(min, max) {
  return min + Math.random() * (max - min);
}

function playChime(kind) {
  if (!appState.soundEnabled) return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    if (!appState.audioCtx) appState.audioCtx = new AudioCtx();
    if (appState.audioCtx.state === "suspended") {
      appState.audioCtx.resume().catch(() => {});
    }
    const ctx = appState.audioCtx;
    const now = ctx.currentTime;
    const notes =
      kind === "done"
        ? [523.25, 659.25, 783.99]
        : kind === "arcade"
          ? [330, 440, 554.37, 659.25]
          : kind === "chirp"
            ? [880, 1174.66]
            : [440, 587.33];
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = kind === "arcade" ? "square" : "sine";
      osc.frequency.setValueAtTime(freq, now + idx * 0.07);
      gain.gain.setValueAtTime(0.0001, now + idx * 0.07);
      gain.gain.exponentialRampToValueAtTime(kind === "arcade" ? 0.025 : 0.04, now + idx * 0.07 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.07 + 0.2);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.07);
      osc.stop(now + idx * 0.07 + 0.21);
    });
  } catch {
    // Ignore autoplay errors.
  }
}

// ---------- 2D Obstacle Grid & A* Pathfinding ----------

const NAV = {
  minX: -14.8,
  maxX: 14.8,
  minZ: -10.8,
  maxZ: 10.8,
  cell: 0.4,
  cols: 0,
  rows: 0,
  blocked: null,
};

function initNavGrid() {
  NAV.cols = Math.ceil((NAV.maxX - NAV.minX) / NAV.cell);
  NAV.rows = Math.ceil((NAV.maxZ - NAV.minZ) / NAV.cell);
  NAV.blocked = new Uint8Array(NAV.cols * NAV.rows);

  const blockAabb = (minX, maxX, minZ, maxZ, pad = 0.6) => {
    const x0 = minX - pad;
    const x1 = maxX + pad;
    const z0 = minZ - pad;
    const z1 = maxZ + pad;
    const c0 = Math.max(0, Math.floor((x0 - NAV.minX) / NAV.cell));
    const c1 = Math.min(NAV.cols - 1, Math.floor((x1 - NAV.minX) / NAV.cell));
    const r0 = Math.max(0, Math.floor((z0 - NAV.minZ) / NAV.cell));
    const r1 = Math.min(NAV.rows - 1, Math.floor((z1 - NAV.minZ) / NAV.cell));
    for (let r = r0; r <= r1; r++) {
      for (let c = c0; c <= c1; c++) {
        NAV.blocked[r * NAV.cols + c] = 1;
      }
    }
  };

  // All 6 desks + monitors and swivel chairs
  DIRECTORS.forEach((dir) => {
    const [dx, , dz] = dir.pos;
    blockAabb(dx - 1.4, dx + 1.4, dz - 0.15, dz + 0.92, 0.6);
    blockAabb(dx - 0.3, dx + 0.3, dz - 0.74, dz - 0.25, 0.6);
  });

  // Both glass meeting pods: thin perimeter walls with open 2.3-unit front doorway + interior table
  [
    [-11.6, -8.3],
    [11.6, -8.3],
  ].forEach(([cx, cz]) => {
    blockAabb(cx - 2.7, cx + 2.7, cz - 2.15, cz - 2.05, 0.35); // back wall
    blockAabb(cx - 2.75, cx - 2.65, cz - 2.1, cz + 2.1, 0.35); // left wall
    blockAabb(cx + 2.65, cx + 2.75, cz - 2.1, cz + 2.1, 0.35); // right wall
    blockAabb(cx - 2.7, cx - 1.15, cz + 2.05, cz + 2.15, 0.35); // front-left wall
    blockAabb(cx + 1.15, cx + 2.7, cz + 2.05, cz + 2.15, 0.35); // front-right wall
    blockAabb(cx - 0.95, cx + 0.95, cz - 0.95, cz + 0.95, 0.32); // interior round table
  });

  // Central KPI monolith
  blockAabb(-3.8, 3.8, -10.5, -9.9, 0.6);

  // Shared outside conference table (chairs stay accessible around it)
  blockAabb(-8.6, -3.8, 7.72, 9.48, 0.45);

  // Freestanding whiteboard
  blockAabb(1.9, 4.5, 8.1, 9.1, 0.6);

  // Mini Ping-Pong table & Retro Arcade cabinet
  blockAabb(-2.2, 0.2, 7.9, 9.3, 0.42);
  blockAabb(6.35, 7.25, 8.35, 9.25, 0.42);

  // Coffee bar counter, café table, lounge sofa & beanbag
  blockAabb(12.3, 13.7, 6.1, 8.7, 0.6);
  blockAabb(9.3, 10.7, 8.3, 9.7, 0.6);
  blockAabb(10.4, 14.0, 9.5, 11.0, 0.6);

  // All 6 potted indoor plants
  [
    [-14.3, -4.2],
    [-14.3, 5.8],
    [14.3, -4.2],
    [14.6, 5.5],
    [-4.6, -9.8],
    [4.6, -9.8],
  ].forEach(([px, pz]) => blockAabb(px - 0.4, px + 0.4, pz - 0.4, pz + 0.4, 0.6));
}

function worldToGrid(x, z) {
  const c = Math.max(0, Math.min(NAV.cols - 1, Math.floor((x - NAV.minX) / NAV.cell)));
  const r = Math.max(0, Math.min(NAV.rows - 1, Math.floor((z - NAV.minZ) / NAV.cell)));
  return [c, r];
}

function gridToWorld(c, r) {
  return new THREE.Vector3(
    NAV.minX + (c + 0.5) * NAV.cell,
    0,
    NAV.minZ + (r + 0.5) * NAV.cell
  );
}

function isCellWalkable(c, r) {
  if (c < 0 || c >= NAV.cols || r < 0 || r >= NAV.rows) return false;
  return NAV.blocked[r * NAV.cols + c] === 0;
}

function isWorldWalkable(x, z) {
  if (x < NAV.minX || x > NAV.maxX || z < NAV.minZ || z > NAV.maxZ) return false;
  const [c, r] = worldToGrid(x, z);
  return isCellWalkable(c, r);
}

function nearestWalkableCell(c, r) {
  if (isCellWalkable(c, r)) return [c, r];
  const visited = new Set([`${c},${r}`]);
  const queue = [[c, r]];
  while (queue.length > 0) {
    const [cc, cr] = queue.shift();
    for (let dr = -1; dr <= 1; dr++) {
      for (let dc = -1; dc <= 1; dc++) {
        const nc = cc + dc;
        const nr = cr + dr;
        const key = `${nc},${nr}`;
        if (nc < 0 || nc >= NAV.cols || nr < 0 || nr >= NAV.rows || visited.has(key)) continue;
        if (isCellWalkable(nc, nr)) return [nc, nr];
        visited.add(key);
        queue.push([nc, nr]);
      }
    }
  }
  return [c, r];
}

function hasLineOfSight(a, b) {
  const dx = b.x - a.x;
  const dz = b.z - a.z;
  const dist = Math.hypot(dx, dz);
  const steps = Math.ceil(dist / (NAV.cell * 0.45));
  for (let i = 1; i < steps; i++) {
    const t = i / steps;
    if (!isWorldWalkable(a.x + dx * t, a.z + dz * t)) return false;
  }
  return true;
}

function smoothPath(points) {
  if (points.length <= 2) return points;
  const smoothed = [points[0]];
  let i = 0;
  while (i < points.length - 1) {
    let furthest = i + 1;
    for (let j = points.length - 1; j > i + 1; j--) {
      if (hasLineOfSight(points[i], points[j])) {
        furthest = j;
        break;
      }
    }
    smoothed.push(points[furthest]);
    i = furthest;
  }
  return smoothed;
}

function computeWalkPath(fromWorld, toWorld) {
  if (!NAV.blocked) initNavGrid();
  const [sc0, sr0] = worldToGrid(fromWorld.x, fromWorld.z);
  const [gc0, gr0] = worldToGrid(toWorld.x, toWorld.z);
  const [sc, sr] = nearestWalkableCell(sc0, sr0);
  const [gc, gr] = nearestWalkableCell(gc0, gr0);

  if (sc === gc && sr === gr) {
    return [new THREE.Vector3(toWorld.x, 0, toWorld.z)];
  }

  const total = NAV.cols * NAV.rows;
  const gScore = new Float32Array(total).fill(Infinity);
  const fScore = new Float32Array(total).fill(Infinity);
  const cameFrom = new Int32Array(total).fill(-1);
  const closed = new Uint8Array(total);
  const startIdx = sr * NAV.cols + sc;
  const goalIdx = gr * NAV.cols + gc;

  gScore[startIdx] = 0;
  fScore[startIdx] = Math.hypot(gc - sc, gr - sr);
  const open = [startIdx];

  const dirs = [
    [1, 0, 1],
    [-1, 0, 1],
    [0, 1, 1],
    [0, -1, 1],
    [1, 1, 1.414],
    [1, -1, 1.414],
    [-1, 1, 1.414],
    [-1, -1, 1.414],
  ];

  while (open.length > 0) {
    let bestPos = 0;
    for (let i = 1; i < open.length; i++) {
      if (fScore[open[i]] < fScore[open[bestPos]]) bestPos = i;
    }
    const current = open.splice(bestPos, 1)[0];
    if (current === goalIdx) break;
    closed[current] = 1;

    const cc = current % NAV.cols;
    const cr = Math.floor(current / NAV.cols);

    for (const [dc, dr, cost] of dirs) {
      const nc = cc + dc;
      const nr = cr + dr;
      if (!isCellWalkable(nc, nr)) continue;
      // Prevent corner clipping through diagonal obstacles
      if (dc !== 0 && dr !== 0 && (!isCellWalkable(cc + dc, cr) || !isCellWalkable(cc, cr + dr))) {
        continue;
      }
      const nIdx = nr * NAV.cols + nc;
      if (closed[nIdx]) continue;
      const tentativeG = gScore[current] + cost;
      if (tentativeG < gScore[nIdx]) {
        cameFrom[nIdx] = current;
        gScore[nIdx] = tentativeG;
        fScore[nIdx] = tentativeG + Math.hypot(gc - nc, gr - nr);
        if (!open.includes(nIdx)) open.push(nIdx);
      }
    }
  }

  if (cameFrom[goalIdx] === -1) {
    return [new THREE.Vector3(toWorld.x, 0, toWorld.z)];
  }

  const rawPoints = [];
  let cur = goalIdx;
  while (cur !== -1 && cur !== startIdx) {
    const c = cur % NAV.cols;
    const r = Math.floor(cur / NAV.cols);
    rawPoints.push(gridToWorld(c, r));
    cur = cameFrom[cur];
  }
  rawPoints.push(new THREE.Vector3(fromWorld.x, 0, fromWorld.z));
  rawPoints.reverse();
  rawPoints[rawPoints.length - 1] = new THREE.Vector3(toWorld.x, 0, toWorld.z);

  const smoothed = smoothPath(rawPoints);
  return smoothed.slice(1);
}

// ---------- Procedural Canvas Textures ----------

function createWoodFloorTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = "#d9b482";
  ctx.fillRect(0, 0, 512, 512);

  const plankRows = 8;
  const plankH = 512 / plankRows;
  const tones = ["#d8b17e", "#cfa570", "#dfb988", "#d3aa75", "#e2be90"];

  for (let row = 0; row < plankRows; row++) {
    const y = row * plankH;
    const offset = (row % 2) * 128;
    for (let x = -128; x < 512; x += 256) {
      ctx.fillStyle = tones[(row * 3 + Math.abs(x)) % tones.length];
      ctx.fillRect(x + offset, y, 254, plankH - 2);

      ctx.strokeStyle = "rgba(130, 88, 42, 0.12)";
      ctx.lineWidth = 1;
      for (let g = 8; g < plankH - 6; g += 9) {
        ctx.beginPath();
        ctx.moveTo(x + offset + 4, y + g);
        ctx.bezierCurveTo(
          x + offset + 85,
          y + g + 2,
          x + offset + 165,
          y + g - 2,
          x + offset + 250,
          y + g
        );
        ctx.stroke();
      }
    }
    ctx.fillStyle = "rgba(120, 80, 38, 0.26)";
    ctx.fillRect(0, y + plankH - 2, 512, 2);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(7, 5);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createSkyscraperTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");

  const grad = ctx.createLinearGradient(0, 0, 0, 512);
  grad.addColorStop(0, "#7ea3cc");
  grad.addColorStop(1, "#557499");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 512);

  for (let y = 12; y < 500; y += 22) {
    for (let x = 14; x < 242; x += 26) {
      ctx.fillStyle =
        (x + y) % 5 === 0 ? "rgba(235, 246, 255, 0.55)" : "rgba(205, 228, 250, 0.32)";
      ctx.fillRect(x, y, 16, 13);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createWhiteboardTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 320;
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = "#f8fafc";
  ctx.fillRect(0, 0, 512, 320);

  ctx.fillStyle = "#0f172a";
  ctx.font = "bold 20px sans-serif";
  ctx.fillText("NG AI LABS — Q4 SPRINT ROADMAP", 26, 40);

  const boxes = [
    { x: 32, y: 72, w: 112, h: 52, color: "#3b82f6", label: "Enterprise" },
    { x: 196, y: 72, w: 112, h: 52, color: "#8b5cf6", label: "Campaign" },
    { x: 360, y: 72, w: 112, h: 52, color: "#10b981", label: "Colab GPU" },
  ];
  boxes.forEach((b) => {
    ctx.strokeStyle = b.color;
    ctx.lineWidth = 3;
    ctx.strokeRect(b.x, b.y, b.w, b.h);
    ctx.fillStyle = "#334155";
    ctx.font = "bold 15px sans-serif";
    ctx.fillText(b.label, b.x + 16, b.y + 32);
  });

  ctx.strokeStyle = "#64748b";
  ctx.lineWidth = 2.5;
  [144, 308].forEach((ax) => {
    ctx.beginPath();
    ctx.moveTo(ax + 6, 98);
    ctx.lineTo(ax + 44, 98);
    ctx.stroke();
  });

  ctx.strokeStyle = "#f59e0b";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(42, 265);
  ctx.lineTo(140, 232);
  ctx.lineTo(245, 240);
  ctx.lineTo(350, 186);
  ctx.lineTo(468, 152);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createMonitorScreenTexture(dir) {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 160;
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = "#091124";
  ctx.fillRect(0, 0, 256, 160);

  ctx.fillStyle = dir.accent;
  ctx.fillRect(0, 0, 256, 22);
  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 12px monospace";
  ctx.fillText(`${dir.name.toUpperCase()} // ${dir.screenTheme.toUpperCase()}`, 10, 15);

  ctx.fillStyle = dir.accent;
  for (let i = 0; i < 6; i++) {
    const h = 24 + ((i * 19 + dir.name.length * 11) % 72);
    ctx.globalAlpha = 0.72;
    ctx.fillRect(20 + i * 36, 136 - h, 22, h);
  }
  ctx.globalAlpha = 1;

  ctx.strokeStyle = "#e2e8f0";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(20, 108);
  ctx.lineTo(75, 82);
  ctx.lineTo(130, 92);
  ctx.lineTo(185, 58);
  ctx.lineTo(235, 42);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createLiteWorkPlaqueTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");

  // Obsidian backlit plaque background
  const bg = ctx.createLinearGradient(0, 0, 1024, 256);
  bg.addColorStop(0, "#091020");
  bg.addColorStop(0.5, "#0f172a");
  bg.addColorStop(1, "#0b1328");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 1024, 256);

  // Subtle top/bottom neon accent lines
  const rim = ctx.createLinearGradient(0, 0, 1024, 0);
  rim.addColorStop(0, "#38BDF8");
  rim.addColorStop(1, "#6366F1");
  ctx.fillStyle = rim;
  ctx.fillRect(0, 0, 1024, 8);
  ctx.fillRect(0, 248, 1024, 8);

  // Rounded-square LiteWork badge (x=96, y=38, size=180)
  const bx = 110;
  const by = 38;
  const bs = 180;
  const r = 40;
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(bx + r, by);
  ctx.arcTo(bx + bs, by, bx + bs, by + bs, r);
  ctx.arcTo(bx + bs, by + bs, bx, by + bs, r);
  ctx.arcTo(bx, by + bs, bx, by, r);
  ctx.arcTo(bx, by, bx + bs, by, r);
  ctx.closePath();
  ctx.clip();

  const iconGrad = ctx.createLinearGradient(bx, by, bx + bs, by + bs);
  iconGrad.addColorStop(0, "#38BDF8");
  iconGrad.addColorStop(0.5, "#60A5FA");
  iconGrad.addColorStop(1, "#6366F1");
  ctx.fillStyle = iconGrad;
  ctx.fillRect(bx, by, bs, bs);

  // Subtle glossy sheen circles
  ctx.fillStyle = "rgba(255,255,255,0.1)";
  ctx.beginPath();
  ctx.arc(bx + bs * 0.85, by + bs * 0.22, bs * 0.24, 0, Math.PI * 2);
  ctx.fill();

  // Two glowing white dots in top-right
  const drawGlowDot = (dx, dy, rad) => {
    const g = ctx.createRadialGradient(dx, dy, 0, dx, dy, rad * 2.1);
    g.addColorStop(0, "rgba(255,255,255,1)");
    g.addColorStop(0.5, "rgba(255,255,255,0.85)");
    g.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(dx, dy, rad * 2.1, 0, Math.PI * 2);
    ctx.fill();
  };
  drawGlowDot(bx + bs * 0.79, by + bs * 0.1, bs * 0.026);
  drawGlowDot(bx + bs * 0.89, by + bs * 0.2, bs * 0.048);

  // Helper for rounded mini squares
  const roundRectFill = (x, y, w, h, rad, fill) => {
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.arcTo(x + w, y, x + w, y + h, rad);
    ctx.arcTo(x + w, y + h, x, y + h, rad);
    ctx.arcTo(x, y + h, x, y, rad);
    ctx.arcTo(x, y, x + w, y, rad);
    ctx.closePath();
    ctx.fill();
  };

  // Two stacked dark-navy rounded squares at bottom-left
  roundRectFill(bx + bs * 0.09, by + bs * 0.74, bs * 0.12, bs * 0.12, 6, "rgba(30, 41, 59, 0.88)");
  roundRectFill(bx + bs * 0.09, by + bs * 0.89, bs * 0.12, bs * 0.09, 5, "rgba(49, 46, 129, 0.58)");

  // Soft translucent lavender rounded square at bottom-right
  roundRectFill(bx + bs * 0.8, by + bs * 0.79, bs * 0.12, bs * 0.12, 6, "rgba(224, 215, 255, 0.76)");

  // Bold dark obsidian lightning bolt centered with subtle shadow
  ctx.shadowColor = "rgba(2, 6, 23, 0.45)";
  ctx.shadowBlur = 10;
  ctx.shadowOffsetY = 5;
  ctx.fillStyle = "#0F172A";
  ctx.beginPath();
  ctx.moveTo(bx + bs * 0.66, by + bs * 0.08);
  ctx.lineTo(bx + bs * 0.2, by + bs * 0.54);
  ctx.lineTo(bx + bs * 0.47, by + bs * 0.54);
  ctx.lineTo(bx + bs * 0.34, by + bs * 0.92);
  ctx.lineTo(bx + bs * 0.8, by + bs * 0.45);
  ctx.lineTo(bx + bs * 0.53, by + bs * 0.45);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Clean bold "LiteWork" wordmark + subtitle
  ctx.fillStyle = "#F8FAFC";
  ctx.font = "800 108px Inter, Segoe UI, system-ui, sans-serif";
  ctx.fillText("LiteWork", 334, 146);

  ctx.fillStyle = "#7DD3FC";
  ctx.font = "700 24px monospace";
  ctx.fillText("AI EXECUTIVE COMMAND HQ", 340, 198);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// ---------- Central Live KPI Wall ----------

function createKpiWall(scene) {
  const group = new THREE.Group();
  group.position.set(0, 0, -10.2);

  const woodMat = new THREE.MeshStandardMaterial({
    color: 0x3b2618,
    roughness: 0.55,
    metalness: 0.08,
  });
  const frame = new THREE.Mesh(new THREE.BoxGeometry(7.6, 3.6, 0.32), woodMat);
  frame.position.y = 2.15;
  frame.castShadow = true;
  frame.receiveShadow = true;
  group.add(frame);

  // Illuminated 3D LiteWork Logo Plaque crowning the KPI wall
  const plaqueFrameMat = new THREE.MeshStandardMaterial({
    color: 0x0f172a,
    metalness: 0.45,
    roughness: 0.28,
  });
  const plaqueBackGlow = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x6366f1,
    emissiveIntensity: 0.55,
  });
  const plaqueHalo = new THREE.Mesh(new THREE.BoxGeometry(5.55, 1.42, 0.14), plaqueBackGlow);
  plaqueHalo.position.set(0, 4.72, -0.02);
  group.add(plaqueHalo);

  const plaqueBody = new THREE.Mesh(new THREE.BoxGeometry(5.38, 1.3, 0.24), plaqueFrameMat);
  plaqueBody.position.set(0, 4.72, 0.04);
  plaqueBody.castShadow = true;
  group.add(plaqueBody);

  const plaqueTex = createLiteWorkPlaqueTexture();
  const plaqueFace = new THREE.Mesh(
    new THREE.PlaneGeometry(5.2, 1.22),
    new THREE.MeshStandardMaterial({
      map: plaqueTex,
      emissiveMap: plaqueTex,
      emissive: new THREE.Color(0xffffff),
      emissiveIntensity: 0.52,
      roughness: 0.22,
    })
  );
  plaqueFace.position.set(0, 4.72, 0.165);
  group.add(plaqueFace);

  // Rear face of crowning LiteWork plaque (visible when orbiting 180°)
  const plaqueBackFace = new THREE.Mesh(
    new THREE.PlaneGeometry(5.2, 1.22),
    new THREE.MeshStandardMaterial({
      map: plaqueTex,
      emissiveMap: plaqueTex,
      emissive: new THREE.Color(0xffffff),
      emissiveIntensity: 0.45,
      roughness: 0.25,
    })
  );
  plaqueBackFace.position.set(0, 4.72, -0.095);
  plaqueBackFace.rotation.y = Math.PI;
  group.add(plaqueBackFace);

  // Rear architectural wood paneling + secondary LiteWork emblem on KPI monolith back
  const rearPanelMat = new THREE.MeshStandardMaterial({ color: 0x2c1b10, roughness: 0.58 });
  [-2.35, 0, 2.35].forEach((rx) => {
    const slat = new THREE.Mesh(new THREE.BoxGeometry(2.05, 3.15, 0.04), rearPanelMat);
    slat.position.set(rx, 2.15, -0.175);
    group.add(slat);
  });
  const rearLogoPlate = new THREE.Mesh(
    new THREE.PlaneGeometry(3.2, 0.78),
    new THREE.MeshStandardMaterial({
      map: plaqueTex,
      emissiveMap: plaqueTex,
      emissive: new THREE.Color(0xffffff),
      emissiveIntensity: 0.4,
      roughness: 0.28,
    })
  );
  rearLogoPlate.position.set(0, 2.25, -0.205);
  rearLogoPlate.rotation.y = Math.PI;
  group.add(rearLogoPlate);

  [-2.8, 2.8].forEach((px) => {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.45, 0.36), woodMat);
    leg.position.set(px, 0.225, 0);
    leg.castShadow = true;
    group.add(leg);
  });

  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;

  const screenMat = new THREE.MeshStandardMaterial({
    map: texture,
    emissiveMap: texture,
    emissive: new THREE.Color(0xffffff),
    emissiveIntensity: 0.48,
    roughness: 0.25,
  });

  const screen = new THREE.Mesh(new THREE.PlaneGeometry(7.1, 3.15), screenMat);
  screen.position.set(0, 2.15, 0.17);
  group.add(screen);

  scene.add(group);

  return {
    draw(activeCount, idleCount, doneCount, clockText, directorStates) {
      ctx.fillStyle = "#080f20";
      ctx.fillRect(0, 0, 1024, 512);

      ctx.fillStyle = "#0f1b36";
      ctx.fillRect(0, 0, 1024, 84);
      ctx.fillStyle = "#f8fafc";
      ctx.font = "bold 30px sans-serif";
      ctx.fillText("LiteWork HQ — LIVE EXECUTIVE KPI WALL", 36, 52);

      ctx.fillStyle = "#60a5fa";
      ctx.font = "bold 26px monospace";
      ctx.fillText(clockText, 760, 52);

      const cards = [
        { label: "ACTIVE", value: String(activeCount), color: "#3b82f6", x: 36 },
        { label: "IDLE", value: String(idleCount), color: "#94a3b8", x: 278 },
        { label: "TASKS DONE", value: String(doneCount), color: "#10b981", x: 520 },
        { label: "DIRECTORS", value: String(DIRECTORS.length), color: "#8b5cf6", x: 762 },
      ];

      cards.forEach((c) => {
        ctx.fillStyle = "#111c36";
        ctx.fillRect(c.x, 114, 224, 210);
        ctx.strokeStyle = c.color;
        ctx.lineWidth = 4;
        ctx.strokeRect(c.x, 114, 224, 210);

        ctx.fillStyle = "#94a3b8";
        ctx.font = "bold 20px sans-serif";
        ctx.fillText(c.label, c.x + 22, 156);

        ctx.fillStyle = c.color;
        ctx.font = "bold 88px sans-serif";
        ctx.fillText(c.value, c.x + 22, 272);
      });

      DIRECTORS.forEach((dir, idx) => {
        const bx = 36 + idx * 138;
        const st = directorStates[dir.id] || "idle";
        ctx.fillStyle =
          st === "working"
            ? "rgba(59,130,246,0.22)"
            : st === "done"
              ? "rgba(16,185,129,0.24)"
              : "#0e172c";
        ctx.fillRect(bx, 360, 124, 112);
        ctx.strokeStyle = dir.accent;
        ctx.lineWidth = 3;
        ctx.strokeRect(bx, 360, 124, 112);

        ctx.fillStyle = "#f8fafc";
        ctx.font = "bold 22px sans-serif";
        ctx.fillText(dir.name, bx + 12, 398);

        ctx.fillStyle =
          st === "working" ? "#93c5fd" : st === "done" ? "#6ee7b7" : "#94a3b8";
        ctx.font = "bold 16px monospace";
        ctx.fillText(st.toUpperCase(), bx + 12, 444);
      });

      texture.needsUpdate = true;
    },
  };
}

// ---------- High-Rise Penthouse Architecture, Lounge & Coffee Corner ----------

function createSkyDomeTexture(mode = "day") {
  const canvas = document.createElement("canvas");
  canvas.width = 64;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  const grad = ctx.createLinearGradient(0, 0, 0, 512);
  if (mode === "sunset") {
    grad.addColorStop(0.0, "#7c2d12");
    grad.addColorStop(0.32, "#ea580c");
    grad.addColorStop(0.5, "#fdba74");
    grad.addColorStop(0.7, "#c2410c");
    grad.addColorStop(1.0, "#431407");
  } else if (mode === "night") {
    grad.addColorStop(0.0, "#020617");
    grad.addColorStop(0.38, "#0f172a");
    grad.addColorStop(0.52, "#1e1b4b");
    grad.addColorStop(0.72, "#0f172a");
    grad.addColorStop(1.0, "#020617");
  } else {
    grad.addColorStop(0.0, "#7dd3fc");
    grad.addColorStop(0.38, "#cfe4ff");
    grad.addColorStop(0.52, "#e0efff");
    grad.addColorStop(0.7, "#b8d0eb");
    grad.addColorStop(1.0, "#8fa8c8");
  }
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 512);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function tagPropAction(object, actionName) {
  object.traverse((child) => {
    if (child.isMesh) {
      child.userData.propAction = actionName;
      clickableObjects.push(child);
    }
  });
}

function buildPingPongTable(scene) {
  const group = new THREE.Group();
  group.position.set(PINGPONG_POS.x, 0, PINGPONG_POS.z);

  const tableMat = new THREE.MeshStandardMaterial({ color: 0x1d4ed8, roughness: 0.4 });
  const lineMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.5 });
  const metalMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.5, roughness: 0.35 });
  const netMat = new THREE.MeshStandardMaterial({
    color: 0xe2e8f0,
    transparent: true,
    opacity: 0.72,
    side: THREE.DoubleSide,
  });

  const top = new THREE.Mesh(new THREE.BoxGeometry(2.35, 0.08, 1.32), tableMat);
  top.position.y = 0.74;
  top.castShadow = true;
  top.receiveShadow = true;
  group.add(top);

  const centerLine = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.01, 0.03), lineMat);
  centerLine.position.y = 0.782;
  group.add(centerLine);

  const net = new THREE.Mesh(new THREE.PlaneGeometry(1.34, 0.16), netMat);
  net.rotation.y = Math.PI / 2;
  net.position.set(0, 0.86, 0);
  group.add(net);

  [
    [-0.95, -0.5],
    [0.95, -0.5],
    [-0.95, 0.5],
    [0.95, 0.5],
  ].forEach(([lx, lz]) => {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.72, 8), metalMat);
    leg.position.set(lx, 0.36, lz);
    leg.castShadow = true;
    group.add(leg);
  });

  const makePaddle = (xPos, colorHex) => {
    const pGroup = new THREE.Group();
    pGroup.position.set(xPos, 0.88, 0);
    const blade = new THREE.Mesh(
      new THREE.CylinderGeometry(0.11, 0.11, 0.02, 14),
      new THREE.MeshStandardMaterial({ color: colorHex, roughness: 0.45 })
    );
    blade.rotation.z = Math.PI / 2;
    pGroup.add(blade);
    const handle = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.12, 0.03), metalMat);
    handle.position.y = -0.14;
    pGroup.add(handle);
    group.add(pGroup);
    return pGroup;
  };

  const paddleL = makePaddle(-1.05, 0xef4444);
  const paddleR = makePaddle(1.05, 0x0f172a);

  const ball = new THREE.Mesh(
    new THREE.SphereGeometry(0.045, 12, 10),
    new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfef08a, emissiveIntensity: 0.25 })
  );
  ball.position.set(0, 0.85, 0);
  group.add(ball);

  scene.add(group);
  tagPropAction(group, "pingpong");

  return { group, paddleL, paddleR, ball, rallyTimer: 0 };
}

function buildArcadeCabinet(scene) {
  const group = new THREE.Group();
  group.position.set(ARCADE_POS.x, 0, ARCADE_POS.z);
  group.rotation.y = Math.PI; // Faces -z toward office

  const cabMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.42, metalness: 0.2 });
  const trimMat = new THREE.MeshStandardMaterial({
    color: 0x6366f1,
    emissive: 0x6366f1,
    emissiveIntensity: 0.35,
  });

  const body = new THREE.Mesh(new THREE.BoxGeometry(0.84, 1.82, 0.78), cabMat);
  body.position.y = 0.91;
  body.castShadow = true;
  group.add(body);

  const marquee = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.22, 0.82), trimMat);
  marquee.position.y = 1.72;
  group.add(marquee);

  const controlDeck = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.12, 0.32), cabMat);
  controlDeck.position.set(0, 0.94, 0.45);
  group.add(controlDeck);

  const stick = new THREE.Mesh(
    new THREE.CylinderGeometry(0.02, 0.02, 0.14, 8),
    new THREE.MeshStandardMaterial({ color: 0xef4444 })
  );
  stick.position.set(-0.18, 1.04, 0.46);
  group.add(stick);

  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;

  const screen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.68, 0.56),
    new THREE.MeshStandardMaterial({
      map: tex,
      emissiveMap: tex,
      emissive: new THREE.Color(0xffffff),
      emissiveIntensity: 0.85,
    })
  );
  screen.position.set(0, 1.32, 0.4);
  screen.rotation.x = -0.18;
  group.add(screen);

  scene.add(group);
  tagPropAction(group, "arcade");

  const palettes = [
    ["#38bdf8", "#8b5cf6"],
    ["#10b981", "#f59e0b"],
    ["#ec4899", "#6366f1"],
  ];

  return {
    group,
    paletteIdx: 0,
    drawScreen(t) {
      const [c1, c2] = palettes[this.paletteIdx % palettes.length];
      ctx.fillStyle = "#050816";
      ctx.fillRect(0, 0, 128, 128);
      for (let i = 0; i < 6; i++) {
        const y = 22 + ((i * 18 + Math.floor(t * 16)) % 88);
        ctx.fillStyle = i % 2 === 0 ? c1 : c2;
        ctx.fillRect(14 + i * 18, y, 12, 12);
      }
      ctx.fillStyle = "#f8fafc";
      ctx.fillRect(52 + Math.sin(t * 4) * 32, 110, 24, 8);
      tex.needsUpdate = true;
    },
  };
}

function buildLiteBot(scene) {
  const root = new THREE.Group();
  root.position.set(2.5, 0, 0.5);
  const body = new THREE.Group();
  root.add(body);

  const shellMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.35, metalness: 0.1 });
  const visorMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.2 });
  const glowMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x38bdf8,
    emissiveIntensity: 0.9,
  });
  const accentMat = new THREE.MeshStandardMaterial({
    color: 0x6366f1,
    emissive: 0x6366f1,
    emissiveIntensity: 0.35,
  });

  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.18, 0.16, 8, 14), shellMat);
  torso.position.y = 0.24;
  torso.castShadow = true;
  body.add(torso);

  const chestBadge = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 0.04), accentMat);
  chestBadge.position.set(0, 0.24, 0.17);
  body.add(chestBadge);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.21, 20, 16), shellMat);
  head.scale.set(1.12, 0.94, 0.98);
  head.position.set(0, 0.52, 0.02);
  head.castShadow = true;
  body.add(head);

  const visor = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.12, 0.06), visorMat);
  visor.position.set(0, 0.52, 0.19);
  body.add(visor);

  [-0.075, 0.075].forEach((ex) => {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.028, 10, 8), glowMat);
    eye.position.set(ex, 0.52, 0.22);
    body.add(eye);
  });

  [-0.14, 0.14].forEach((ex, i) => {
    const ear = new THREE.Mesh(new THREE.ConeGeometry(0.065, 0.14, 6), accentMat);
    ear.position.set(ex, 0.72, 0);
    ear.rotation.z = i === 0 ? 0.22 : -0.22;
    body.add(ear);
  });

  const tail = new THREE.Mesh(new THREE.CapsuleGeometry(0.025, 0.22, 6, 8), glowMat);
  tail.position.set(0, 0.34, -0.22);
  tail.rotation.x = -0.6;
  body.add(tail);

  scene.add(root);
  tagPropAction(root, "litebot");

  return {
    root,
    body,
    tail,
    waypoints: [],
    timer: 3,
    spinTimer: 0,
    napping: false,
  };
}

function buildPartyRig(scene) {
  const group = new THREE.Group();
  group.position.set(0, 4.4, 0.5);
  group.visible = false;

  const ball = new THREE.Mesh(
    new THREE.SphereGeometry(0.46, 14, 10),
    new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      metalness: 0.9,
      roughness: 0.15,
      flatShading: true,
    })
  );
  group.add(ball);

  const cord = new THREE.Mesh(
    new THREE.CylinderGeometry(0.015, 0.015, 1.8, 6),
    new THREE.MeshStandardMaterial({ color: 0x334155 })
  );
  cord.position.y = 0.9;
  group.add(cord);

  const lightA = new THREE.PointLight(0xd946ef, 3.2, 16);
  lightA.position.set(-2.5, -1.2, 1.5);
  group.add(lightA);

  const lightB = new THREE.PointLight(0x38bdf8, 3.2, 16);
  lightB.position.set(2.5, -1.2, -1.5);
  group.add(lightB);

  scene.add(group);
  return { group, ball, lightA, lightB };
}

function buildPenthouseEnvironment(scene) {
  // Full spherical sky dome so 360° orbit has zero clipping
  const skyDomeMat = new THREE.MeshBasicMaterial({
    map: createSkyDomeTexture("day"),
    side: THREE.BackSide,
    fog: false,
  });
  const skyDome = new THREE.Mesh(new THREE.SphereGeometry(165, 32, 24), skyDomeMat);
  scene.add(skyDome);

  const floorTex = createWoodFloorTexture();
  const floorTopMat = new THREE.MeshStandardMaterial({
    map: floorTex,
    roughness: 0.62,
    metalness: 0.05,
  });
  const undersideMat = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    roughness: 0.68,
    metalness: 0.25,
  });
  const steelTrimMat = new THREE.MeshStandardMaterial({
    color: 0x475569,
    roughness: 0.42,
    metalness: 0.45,
  });

  // Solid 0.48-thick architectural penthouse slab (+Y wood, -Y dark-slate, sides steel trim)
  const floor = new THREE.Mesh(new THREE.BoxGeometry(32.2, 0.48, 24.2), [
    steelTrimMat,
    steelTrimMat,
    floorTopMat,
    undersideMat,
    steelTrimMat,
    steelTrimMat,
  ]);
  floor.position.set(0, -0.24, 0);
  floor.receiveShadow = true;
  floor.castShadow = true;
  scene.add(floor);

  // Subtle perimeter steel fascia trim (top 5mm below wood surface to avoid z-fighting)
  const trimBandMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.4, metalness: 0.35 });
  const fascia = new THREE.Mesh(new THREE.BoxGeometry(32.6, 0.14, 24.6), trimBandMat);
  fascia.position.set(0, -0.075, 0);
  scene.add(fascia);

  // Underside recessed structural steel I-beams & central architectural core
  const beamMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.5, metalness: 0.4 });
  [-10.5, -3.5, 3.5, 10.5].forEach((bx) => {
    const ribZ = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.22, 23.2), beamMat);
    ribZ.position.set(bx, -0.58, 0);
    scene.add(ribZ);
  });
  [-7.5, 0, 7.5].forEach((bz) => {
    const ribX = new THREE.Mesh(new THREE.BoxGeometry(31.2, 0.22, 0.42), beamMat);
    ribX.position.set(0, -0.58, bz);
    scene.add(ribX);
  });
  const coreUnder = new THREE.Mesh(new THREE.BoxGeometry(8.4, 0.34, 6.4), steelTrimMat);
  coreUnder.position.set(0, -0.65, -0.5);
  scene.add(coreUnder);

  const whiteColMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.4 });
  const colPositions = [
    [-15.7, -11.7],
    [-8.0, -11.7],
    [0, -11.7],
    [8.0, -11.7],
    [15.7, -11.7],
    [-15.7, -4.0],
    [-15.7, 4.0],
    [-15.7, 11.7],
  ];
  colPositions.forEach(([cx, cz]) => {
    const col = new THREE.Mesh(new THREE.BoxGeometry(0.62, 5.4, 0.62), whiteColMat);
    col.position.set(cx, 2.7, cz);
    col.castShadow = true;
    col.receiveShadow = true;
    scene.add(col);
  });

  // Top perimeter header beams on back & left panoramic walls
  const backBeam = new THREE.Mesh(new THREE.BoxGeometry(32, 0.42, 0.5), whiteColMat);
  backBeam.position.set(0, 5.2, -11.7);
  scene.add(backBeam);

  const leftBeam = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.42, 24), whiteColMat);
  leftBeam.position.set(-15.7, 5.2, 0);
  scene.add(leftBeam);

  // Clear 2-sided panoramic glass windows (back + left walls only; front & right stay open)
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0xdbeafe,
    transparent: true,
    opacity: 0.16,
    roughness: 0.08,
    metalness: 0.08,
    depthWrite: false,
  });

  const backGlass = new THREE.Mesh(new THREE.PlaneGeometry(31.2, 5.0), glassMat);
  backGlass.position.set(0, 2.5, -11.75);
  backGlass.raycast = () => {};
  scene.add(backGlass);

  const leftGlass = new THREE.Mesh(new THREE.PlaneGeometry(23.4, 5.0), glassMat);
  leftGlass.rotation.y = Math.PI / 2;
  leftGlass.position.set(-15.75, 2.5, 0);
  leftGlass.raycast = () => {};
  scene.add(leftGlass);

  const mullionMat = new THREE.MeshStandardMaterial({
    color: 0xcbd5e1,
    metalness: 0.5,
    roughness: 0.35,
  });
  for (let x = -12; x <= 12; x += 4) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(0.08, 5.0, 0.08), mullionMat);
    m.position.set(x, 2.5, -11.75);
    scene.add(m);
  }
  for (let z = -8; z <= 8; z += 4) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(0.08, 5.0, 0.08), mullionMat);
    m.position.set(-15.75, 2.5, z);
    scene.add(m);
  }

  // Stylized City Skyline only behind back & left panoramic windows (zero front/right obstruction)
  const skyTex = createSkyscraperTexture();
  const towerMatA = new THREE.MeshStandardMaterial({
    map: skyTex,
    emissiveMap: skyTex,
    emissive: new THREE.Color(0xfef08a),
    emissiveIntensity: 0.0,
    roughness: 0.45,
    metalness: 0.2,
  });
  const towerMatB = new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.55, metalness: 0.15 });
  const towerSpecs = [
    [-28, -22, 6, 28, 6],
    [-19, -25, 7, 36, 7],
    [-9, -26, 6.5, 31, 6.5],
    [1, -29, 8, 44, 7.5],
    [11, -24, 6, 33, 6],
    [21, -26, 7.5, 39, 7],
    [-28, -10, 6, 30, 6.5],
    [-27, 0, 7, 38, 7],
    [-29, 10, 6.5, 27, 6],
    [-26, 20, 6, 24, 6],
    [-16, -38, 9, 52, 8],
    [15, -39, 8.5, 48, 8],
    [-38, -2, 8, 46, 8],
  ];
  towerSpecs.forEach(([tx, tz, w, h, d], idx) => {
    const fullH = h + 28;
    const bldg = new THREE.Mesh(
      new THREE.BoxGeometry(w, fullH, d),
      idx % 2 === 0 ? towerMatA : towerMatB
    );
    bldg.position.set(tx, fullH * 0.5 - 44, tz);
    scene.add(bldg);
  });

  // 2 Glass-Walled Meeting Pods (back corners)
  buildMeetingPod(scene, -11.6, -8.3);
  buildMeetingPod(scene, 11.6, -8.3);

  // Shared Conference Table + Whiteboard (front-left & front-center)
  buildConferenceArea(scene, -6.2, 8.6);
  buildWhiteboard(scene, 3.2, 8.6);

  // Cozy Coffee Bar & Lounge Corner (front-right corner)
  buildCoffeeLoungeArea(scene);

  // Interactive Mini Ping-Pong Table, Retro Arcade & LiteBot Robo-Cat
  const pingPongRig = buildPingPongTable(scene);
  const arcadeRig = buildArcadeCabinet(scene);
  const liteBotRig = buildLiteBot(scene);
  const partyRig = buildPartyRig(scene);

  // Warm night-mode desk/lounge lights
  const nightLamps = [
    new THREE.PointLight(0xfbbf24, 0, 14),
    new THREE.PointLight(0x60a5fa, 0, 14),
    new THREE.PointLight(0xf472b6, 0, 14),
  ];
  nightLamps[0].position.set(11.4, 2.8, 8.6);
  nightLamps[1].position.set(-8.2, 2.6, 0.5);
  nightLamps[2].position.set(8.2, 2.6, 0.5);
  nightLamps.forEach((l) => scene.add(l));

  // Potted Indoor Plants
  [
    [-14.3, -4.2, "palm"],
    [-14.3, 5.8, "snake"],
    [14.3, -4.2, "snake"],
    [14.6, 5.5, "palm"],
    [-4.6, -9.8, "snake"],
    [4.6, -9.8, "palm"],
  ].forEach(([px, pz, kind]) => buildPlant(scene, px, pz, kind));

  return { skyDomeMat, towerMatA, pingPongRig, arcadeRig, liteBotRig, partyRig, nightLamps };
}

function buildCoffeeLoungeArea(scene) {
  const lounge = new THREE.Group();
  lounge.position.set(11.4, 0, 8.6);

  // Cozy warm cream lounge rug
  const rug = new THREE.Mesh(
    new THREE.BoxGeometry(6.8, 0.025, 4.8),
    new THREE.MeshStandardMaterial({ color: 0xf1e8dc, roughness: 0.92 })
  );
  rug.position.y = 0.012;
  rug.receiveShadow = true;
  lounge.add(rug);

  // Espresso Bar Counter (right side of lounge: local +1.4, -1.2 -> world ~ 12.8, 7.4)
  const woodMat = new THREE.MeshStandardMaterial({ color: 0x7c4a2d, roughness: 0.55 });
  const marbleMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.28 });
  const chromeMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.72, roughness: 0.24 });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.45 });

  const counterBase = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.92, 2.5), woodMat);
  counterBase.position.set(1.6, 0.46, -1.2);
  counterBase.castShadow = true;
  counterBase.receiveShadow = true;
  lounge.add(counterBase);

  const counterTop = new THREE.Mesh(new THREE.BoxGeometry(1.22, 0.08, 2.62), marbleMat);
  counterTop.position.set(1.6, 0.96, -1.2);
  counterTop.castShadow = true;
  lounge.add(counterTop);

  // Espresso Machine (clickable!)
  const espressoGroup = new THREE.Group();
  const machineBody = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.48, 0.62), chromeMat);
  machineBody.position.set(1.68, 1.24, -1.55);
  machineBody.castShadow = true;
  espressoGroup.add(machineBody);

  const machineTop = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.08, 0.56), darkMat);
  machineTop.position.set(1.68, 1.5, -1.55);
  espressoGroup.add(machineTop);

  const glowBar = new THREE.Mesh(
    new THREE.BoxGeometry(0.03, 0.04, 0.42),
    new THREE.MeshStandardMaterial({ color: 0xfbbf24, emissive: 0xf59e0b, emissiveIntensity: 0.85 })
  );
  glowBar.position.set(1.4, 1.28, -1.55);
  espressoGroup.add(glowBar);
  lounge.add(espressoGroup);
  tagPropAction(espressoGroup, "espresso");

  // Cup stacks & coffee canister on counter
  const cupMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.3 });
  [-0.75, -0.52].forEach((cz, idx) => {
    const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.06, 0.14 + idx * 0.05, 14), cupMat);
    cup.position.set(1.42, 1.07 + idx * 0.025, cz);
    cup.castShadow = true;
    lounge.add(cup);
  });

  // Small Round Café Table (local -1.4, 0.4 -> world ~ 10.0, 9.0)
  const cafeTop = new THREE.Mesh(new THREE.CylinderGeometry(0.66, 0.66, 0.07, 24), marbleMat);
  cafeTop.position.set(-1.4, 0.74, 0.4);
  cafeTop.castShadow = true;
  lounge.add(cafeTop);

  const cafeStem = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.24, 0.72, 16), darkMat);
  cafeStem.position.set(-1.4, 0.36, 0.4);
  lounge.add(cafeStem);

  // Tiny coffee cups on café table
  [-0.18, 0.16].forEach((cx, i) => {
    const mug = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.05, 0.1, 12), cupMat);
    mug.position.set(-1.4 + cx, 0.82, 0.4 + (i === 0 ? -0.1 : 0.12));
    lounge.add(mug);
  });

  // Cozy Lounge Sofa (local +1.2, +1.5 -> world ~ 12.6, 10.1)
  const sofaGroup = new THREE.Group();
  sofaGroup.position.set(1.3, 0, 1.45);
  sofaGroup.rotation.y = -0.38;

  const sofaMat = new THREE.MeshStandardMaterial({ color: 0x3b82f6, roughness: 0.82 });
  const cushionMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.78 });

  const sofaBase = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.36, 0.92), sofaMat);
  sofaBase.position.y = 0.24;
  sofaBase.castShadow = true;
  sofaGroup.add(sofaBase);

  const sofaBack = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.56, 0.24), sofaMat);
  sofaBack.position.set(0, 0.58, 0.34);
  sofaBack.castShadow = true;
  sofaGroup.add(sofaBack);

  [-0.98, 0.98].forEach((ax) => {
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.48, 0.92), sofaMat);
    arm.position.set(ax, 0.38, 0);
    arm.castShadow = true;
    sofaGroup.add(arm);
  });

  [-0.62, 0.62].forEach((px, i) => {
    const pillow = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.32, 0.14), cushionMat);
    pillow.position.set(px, 0.54, 0.14);
    pillow.rotation.z = i === 0 ? 0.15 : -0.15;
    sofaGroup.add(pillow);
  });

  lounge.add(sofaGroup);

  // Cozy Beanbag (local -0.2, +1.6 -> world ~ 11.2, 10.2)
  const beanbag = new THREE.Mesh(
    new THREE.SphereGeometry(0.52, 18, 14),
    new THREE.MeshStandardMaterial({ color: 0x10b981, roughness: 0.85 })
  );
  beanbag.scale.set(1.15, 0.65, 1.15);
  beanbag.position.set(-0.35, 0.28, 1.55);
  beanbag.castShadow = true;
  lounge.add(beanbag);

  scene.add(lounge);
}

function buildMeetingPod(scene, cx, cz) {
  const pod = new THREE.Group();
  pod.position.set(cx, 0, cz);

  const w = 5.4;
  const d = 4.2;
  const h = 3.2;

  const frameMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.3, roughness: 0.4 });
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0xe0f2fe,
    transparent: true,
    opacity: 0.22,
    roughness: 0.08,
    depthWrite: false,
  });
  const frostMat = new THREE.MeshStandardMaterial({
    color: 0xf8fafc,
    transparent: true,
    opacity: 0.45,
    roughness: 0.4,
    depthWrite: false,
  });

  // Split front glass into left & right panels to leave a clear 2.2-unit walkable doorway
  [-1.9, 1.9].forEach((fx) => {
    const frontGlass = new THREE.Mesh(new THREE.BoxGeometry(1.6, h, 0.05), glassMat);
    frontGlass.position.set(fx, h / 2, d / 2);
    pod.add(frontGlass);

    const frontFrost = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.65, 0.06), frostMat);
    frontFrost.position.set(fx, 1.45, d / 2);
    pod.add(frontFrost);
  });

  // Slim doorway frame posts
  [-1.1, 1.1].forEach((dx) => {
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.08, h, 0.08), frameMat);
    post.position.set(dx, h / 2, d / 2);
    pod.add(post);
  });

  [-w / 2, w / 2].forEach((sx) => {
    const sideGlass = new THREE.Mesh(new THREE.BoxGeometry(0.05, h, d), glassMat);
    sideGlass.position.set(sx, h / 2, 0);
    pod.add(sideGlass);

    const sideFrost = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.65, d), frostMat);
    sideFrost.position.set(sx, 1.45, 0);
    pod.add(sideFrost);
  });

  const topRim = new THREE.Mesh(new THREE.BoxGeometry(w + 0.1, 0.1, d + 0.1), frameMat);
  topRim.position.set(0, h, 0);
  pod.add(topRim);

  const tableMat = new THREE.MeshStandardMaterial({ color: 0xc28f5c, roughness: 0.5 });
  const tableTop = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 1.05, 0.08, 28), tableMat);
  tableTop.position.set(0, 0.75, 0);
  tableTop.castShadow = true;
  pod.add(tableTop);

  const tableLeg = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.25, 0.72, 16), frameMat);
  tableLeg.position.set(0, 0.36, 0);
  pod.add(tableLeg);

  const chairColors = [0x3b82f6, 0x06b6d4, 0x8b5cf6, 0x10b981];
  chairColors.forEach((col, i) => {
    const angle = (i * Math.PI) / 2 + Math.PI / 4;
    const ch = buildSimpleChair(col);
    ch.position.set(Math.cos(angle) * 1.45, 0, Math.sin(angle) * 1.45);
    ch.rotation.y = -angle - Math.PI / 2;
    pod.add(ch);
  });

  scene.add(pod);
}

function buildSimpleChair(colorHex) {
  const g = new THREE.Group();
  const seatMat = new THREE.MeshStandardMaterial({ color: colorHex, roughness: 0.55 });
  const metalMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.5, roughness: 0.4 });

  const seat = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.08, 0.48), seatMat);
  seat.position.y = 0.45;
  seat.castShadow = true;
  g.add(seat);

  const back = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.45, 0.08), seatMat);
  back.position.set(0, 0.68, -0.2);
  back.castShadow = true;
  g.add(back);

  const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.22, 0.44, 12), metalMat);
  leg.position.y = 0.22;
  g.add(leg);

  return g;
}

function buildConferenceArea(scene, cx, cz) {
  const group = new THREE.Group();
  group.position.set(cx, 0, cz);

  const woodMat = new THREE.MeshStandardMaterial({ color: 0xb6824e, roughness: 0.5 });
  const legMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.45, roughness: 0.4 });

  const top = new THREE.Mesh(new THREE.BoxGeometry(4.8, 0.1, 1.75), woodMat);
  top.position.y = 0.76;
  top.castShadow = true;
  top.receiveShadow = true;
  group.add(top);

  [-1.8, 1.8].forEach((lx) => {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.74, 1.25), legMat);
    leg.position.set(lx, 0.37, 0);
    leg.castShadow = true;
    group.add(leg);
  });

  const colors = [0x3b82f6, 0x06b6d4, 0x8b5cf6, 0xd946ef, 0xf59e0b, 0x10b981];
  [-1.5, 0, 1.5].forEach((xOff, i) => {
    const c1 = buildSimpleChair(colors[i]);
    c1.position.set(xOff, 0, -1.2);
    group.add(c1);

    const c2 = buildSimpleChair(colors[i + 3]);
    c2.position.set(xOff, 0, 1.2);
    c2.rotation.y = Math.PI;
    group.add(c2);
  });

  scene.add(group);
}

function buildWhiteboard(scene, cx, cz) {
  const group = new THREE.Group();
  group.position.set(cx, 0, cz);
  group.rotation.y = -0.28;

  const metalMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.5, roughness: 0.35 });
  [-1.1, 1.1].forEach((px) => {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 2.0, 10), metalMat);
    post.position.set(px, 1.0, 0);
    post.castShadow = true;
    group.add(post);

    const foot = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.06, 0.65), metalMat);
    foot.position.set(px, 0.03, 0);
    group.add(foot);
  });

  const boardTex = createWhiteboardTexture();
  const board = new THREE.Mesh(
    new THREE.BoxGeometry(2.3, 1.35, 0.07),
    new THREE.MeshStandardMaterial({ map: boardTex, roughness: 0.35 })
  );
  board.position.set(0, 1.38, 0);
  board.castShadow = true;
  group.add(board);

  scene.add(group);
}

function buildPlant(scene, cx, cz, kind) {
  const g = new THREE.Group();
  g.position.set(cx, 0, cz);

  const potMat = new THREE.MeshStandardMaterial({
    color: kind === "snake" ? 0xf1f5f9 : 0xd97745,
    roughness: 0.6,
  });
  const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.25, 0.52, 16), potMat);
  pot.position.y = 0.26;
  pot.castShadow = true;
  g.add(pot);

  const leafMat = new THREE.MeshStandardMaterial({
    color: kind === "snake" ? 0x15803d : 0x22c55e,
    roughness: 0.55,
    side: THREE.DoubleSide,
  });

  if (kind === "snake") {
    for (let i = 0; i < 7; i++) {
      const blade = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.85 + (i % 3) * 0.18, 5), leafMat);
      const a = (i / 7) * Math.PI * 2;
      blade.position.set(Math.cos(a) * 0.1, 0.85, Math.sin(a) * 0.1);
      blade.rotation.z = Math.cos(a) * 0.12;
      blade.rotation.x = Math.sin(a) * 0.12;
      blade.castShadow = true;
      g.add(blade);
    }
  } else {
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const frond = new THREE.Mesh(new THREE.ConeGeometry(0.18, 1.15, 6), leafMat);
      frond.position.set(Math.cos(a) * 0.28, 0.95, Math.sin(a) * 0.28);
      frond.rotation.z = -Math.cos(a) * 0.72;
      frond.rotation.x = Math.sin(a) * 0.72;
      frond.castShadow = true;
      g.add(frond);
    }
  }

  scene.add(g);
}

// ---------- Cute Chibi Cartoon Characters & Workstations ----------

function tagClickable(object, directorId) {
  object.traverse((child) => {
    if (child.isMesh) {
      child.userData.directorId = directorId;
      clickableObjects.push(child);
    }
  });
}

function buildChibiCharacter(dir) {
  const root = new THREE.Group();
  const bodyRoot = new THREE.Group();
  root.add(bodyRoot);

  const skinMat = new THREE.MeshStandardMaterial({ color: dir.skinColor, roughness: 0.62 });
  const suitMat = new THREE.MeshStandardMaterial({ color: dir.suitColor, roughness: 0.48 });
  const shirtMat = new THREE.MeshStandardMaterial({ color: dir.shirtColor, roughness: 0.55 });
  const tieMat = new THREE.MeshStandardMaterial({ color: dir.tieColor, roughness: 0.4 });
  const hairMat = new THREE.MeshStandardMaterial({ color: dir.hairColor, roughness: 0.58 });
  const shoeMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.42 });
  const eyeMat = new THREE.MeshStandardMaterial({ color: 0x0b1020, roughness: 0.12, metalness: 0.15 });
  const whiteMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.15 });
  const pantsMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.65 });

  // Short Stubby Legs + Soft Rounded Shoes
  function makeLeg(side) {
    const legPivot = new THREE.Group();
    legPivot.position.set(side * 0.12, 0.36, 0);

    const leg = new THREE.Mesh(new THREE.CapsuleGeometry(0.082, 0.14, 8, 12), pantsMat);
    leg.position.y = -0.13;
    leg.castShadow = true;
    legPivot.add(leg);

    const shoe = new THREE.Mesh(new THREE.SphereGeometry(0.095, 14, 10), shoeMat);
    shoe.scale.set(0.95, 0.62, 1.38);
    shoe.position.set(0, -0.28, 0.035);
    shoe.castShadow = true;
    legPivot.add(shoe);

    bodyRoot.add(legPivot);
    return legPivot;
  }

  const leftLeg = makeLeg(-1);
  const rightLeg = makeLeg(1);

  // Cute Chubby Pill/Bean Torso
  const torsoPivot = new THREE.Group();
  torsoPivot.position.set(0, 0.36, 0);
  bodyRoot.add(torsoPivot);

  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.24, 0.22, 10, 18), suitMat);
  torso.scale.set(1.05, 1.0, 0.88);
  torso.position.y = 0.25;
  torso.castShadow = true;
  torsoPivot.add(torso);

  // Shirt Collar & Tie / Hoodie Accent
  const shirt = new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.24, 4), shirtMat);
  shirt.rotation.z = Math.PI;
  shirt.rotation.y = Math.PI / 4;
  shirt.position.set(0, 0.35, 0.16);
  torsoPivot.add(shirt);

  if (dir.outfitType === "blazer") {
    const tie = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.22, 0.035), tieMat);
    tie.position.set(0, 0.3, 0.215);
    torsoPivot.add(tie);
  } else if (dir.outfitType === "hoodie") {
    const hoodCollar = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.062, 10, 22), tieMat);
    hoodCollar.rotation.x = Math.PI / 2 + 0.16;
    hoodCollar.position.set(0, 0.47, -0.02);
    torsoPivot.add(hoodCollar);
  } else if (dir.outfitType === "cardigan") {
    [-0.07, 0.07].forEach((bx) => {
      const trim = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.34, 0.03), tieMat);
      trim.position.set(bx, 0.25, 0.21);
      torsoPivot.add(trim);
    });
  }

  // Oversized Round Chibi Head (~45% of total height!)
  const headGroup = new THREE.Group();
  headGroup.position.set(0, 0.82, 0.02);
  torsoPivot.add(headGroup);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.36, 28, 22), skinMat);
  head.scale.set(1.07, 0.97, 0.98);
  head.castShadow = true;
  headGroup.add(head);

  // Little Chibi Ears
  [-0.36, 0.36].forEach((ex) => {
    const ear = new THREE.Mesh(new THREE.SphereGeometry(0.075, 12, 10), skinMat);
    ear.position.set(ex, -0.02, -0.02);
    headGroup.add(ear);
  });

  // Big Glossy Cartoon Eyes + Dual White Specular Catchlights + Eyelids
  const eyelids = [];
  [-0.135, 0.135].forEach((ex) => {
    const eyeBall = new THREE.Mesh(new THREE.SphereGeometry(0.076, 16, 14), eyeMat);
    eyeBall.scale.set(0.95, 1.18, 0.56);
    eyeBall.position.set(ex, 0.02, 0.31);
    headGroup.add(eyeBall);

    const sparkleMain = new THREE.Mesh(new THREE.SphereGeometry(0.023, 10, 8), whiteMat);
    sparkleMain.position.set(ex + 0.022, 0.052, 0.345);
    headGroup.add(sparkleMain);

    const sparkleTiny = new THREE.Mesh(new THREE.SphereGeometry(0.011, 8, 8), whiteMat);
    sparkleTiny.position.set(ex - 0.022, -0.01, 0.345);
    headGroup.add(sparkleTiny);

    const lid = new THREE.Mesh(new THREE.SphereGeometry(0.08, 12, 10), skinMat);
    lid.scale.set(1.04, 0.12, 0.65);
    lid.position.set(ex, 0.078, 0.315);
    headGroup.add(lid);
    eyelids.push(lid);

    // Expressive Cartoon Eyebrows
    const brow = new THREE.Mesh(new THREE.CapsuleGeometry(0.016, 0.07, 6, 8), hairMat);
    brow.rotation.z = Math.PI / 2;
    brow.position.set(ex, 0.14, 0.318);
    if (dir.sternBrows) {
      brow.rotation.z += ex < 0 ? -0.28 : 0.28;
    } else {
      brow.rotation.z += ex < 0 ? 0.1 : -0.1;
    }
    headGroup.add(brow);
  });

  // Rosy Pink Cheek Blushes
  const cheekMat = new THREE.MeshStandardMaterial({ color: 0xf472b6, roughness: 0.72 });
  [-0.21, 0.21].forEach((cx) => {
    const cheek = new THREE.Mesh(new THREE.SphereGeometry(0.055, 12, 10), cheekMat);
    cheek.scale.set(1.3, 0.75, 0.3);
    cheek.position.set(cx, -0.08, 0.29);
    headGroup.add(cheek);
  });

  // Cute Minimal Smile / Mouth
  const mouth = new THREE.Mesh(
    new THREE.TorusGeometry(0.048, 0.013, 8, 16, Math.PI),
    new THREE.MeshStandardMaterial({ color: 0x9a3412, roughness: 0.5 })
  );
  mouth.rotation.x = Math.PI;
  mouth.position.set(0, -0.11, 0.325);
  headGroup.add(mouth);

  // Chunky Stylized Cartoon Hair
  const hairCap = new THREE.Mesh(
    new THREE.SphereGeometry(0.382, 24, 18, 0, Math.PI * 2, 0, Math.PI * 0.56),
    hairMat
  );
  hairCap.scale.set(1.07, 0.98, 0.99);
  hairCap.position.set(0, 0.035, -0.02);
  hairCap.rotation.x = -0.22;
  hairCap.castShadow = true;
  headGroup.add(hairCap);

  if (dir.hairStyle === "sleek" || dir.hairStyle === "styled") {
    const swoop = new THREE.Mesh(new THREE.CapsuleGeometry(0.1, 0.26, 8, 12), hairMat);
    swoop.rotation.z = Math.PI / 2 - 0.18;
    swoop.position.set(0.03, 0.29, 0.16);
    headGroup.add(swoop);
  } else if (dir.hairStyle === "parted") {
    [-0.14, 0.14].forEach((hx, i) => {
      const bang = new THREE.Mesh(new THREE.CapsuleGeometry(0.07, 0.14, 8, 10), hairMat);
      bang.position.set(hx, 0.24, 0.22);
      bang.rotation.z = i === 0 ? 0.45 : -0.45;
      headGroup.add(bang);
    });
  } else if (dir.hairStyle === "bob") {
    [-0.33, 0.33].forEach((hx) => {
      const sideLock = new THREE.Mesh(new THREE.CapsuleGeometry(0.09, 0.26, 8, 12), hairMat);
      sideLock.position.set(hx, -0.04, -0.03);
      headGroup.add(sideLock);
    });
    const bangs = new THREE.Mesh(new THREE.CapsuleGeometry(0.08, 0.28, 8, 12), hairMat);
    bangs.rotation.z = Math.PI / 2;
    bangs.position.set(0, 0.26, 0.21);
    headGroup.add(bangs);
  } else if (dir.hairStyle === "tousled") {
    [-0.14, 0, 0.14].forEach((hx, i) => {
      const tuft = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.2, 8), hairMat);
      tuft.position.set(hx, 0.36, 0.08 + (i % 2) * 0.06);
      tuft.rotation.x = 0.28;
      headGroup.add(tuft);
    });
  }

  // Stylized Glasses (X1 & Russel)
  if (dir.glasses !== "none") {
    const rimMat = new THREE.MeshStandardMaterial({
      color: dir.glasses === "tech" ? 0x10b981 : 0xc4b5fd,
      metalness: 0.55,
      roughness: 0.25,
    });
    [-0.135, 0.135].forEach((gx) => {
      const rim = new THREE.Mesh(new THREE.TorusGeometry(0.095, 0.015, 8, 22), rimMat);
      rim.position.set(gx, 0.02, 0.352);
      headGroup.add(rim);
    });
    const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.018, 0.018), rimMat);
    bridge.position.set(0, 0.03, 0.352);
    headGroup.add(bridge);
  }

  // Headset (James)
  if (dir.headset) {
    const hsMat = new THREE.MeshStandardMaterial({ color: 0x06b6d4, metalness: 0.5, roughness: 0.3 });
    const band = new THREE.Mesh(new THREE.TorusGeometry(0.39, 0.022, 8, 26, Math.PI), hsMat);
    band.position.set(0, 0.06, 0);
    headGroup.add(band);

    const earCup = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.095, 0.06, 14), hsMat);
    earCup.rotation.z = Math.PI / 2;
    earCup.position.set(-0.39, 0.0, 0);
    headGroup.add(earCup);

    const micBoom = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.022, 0.28), shoeMat);
    micBoom.position.set(-0.3, -0.09, 0.16);
    micBoom.rotation.y = 0.38;
    headGroup.add(micBoom);
  }

  // Short Stubby Arms + Rounded Hands
  function makeArm(side) {
    const shoulder = new THREE.Group();
    shoulder.position.set(side * 0.27, 0.36, 0.02);

    const armMesh = new THREE.Mesh(new THREE.CapsuleGeometry(0.066, 0.18, 8, 12), suitMat);
    armMesh.position.y = -0.13;
    armMesh.castShadow = true;
    shoulder.add(armMesh);

    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.072, 12, 10), skinMat);
    hand.position.y = -0.26;
    shoulder.add(hand);

    torsoPivot.add(shoulder);
    return { shoulder, hand };
  }

  const leftArm = makeArm(-1);
  const rightArm = makeArm(1);

  // Handheld Coffee Mug attached to right hand (shown when drinking coffee)
  const handMug = new THREE.Group();
  handMug.position.set(0, -0.28, 0.09);
  const mugBody = new THREE.Mesh(
    new THREE.CylinderGeometry(0.055, 0.048, 0.11, 12),
    whiteMat
  );
  handMug.add(mugBody);
  const coffeeTop = new THREE.Mesh(
    new THREE.CircleGeometry(0.048, 12),
    new THREE.MeshStandardMaterial({ color: 0x4a2c16, roughness: 0.3 })
  );
  coffeeTop.rotation.x = -Math.PI / 2;
  coffeeTop.position.y = 0.056;
  handMug.add(coffeeTop);
  handMug.visible = false;
  rightArm.shoulder.add(handMug);

  return {
    root,
    bodyRoot,
    torsoPivot,
    headGroup,
    eyelids,
    mouth,
    leftArm,
    rightArm,
    leftLeg,
    rightLeg,
    handMug,
  };
}

function buildWorkstation(scene, dir) {
  const zone = new THREE.Group();
  zone.position.set(...dir.pos);

  // Colored Area Rug
  const rug = new THREE.Mesh(
    new THREE.BoxGeometry(4.4, 0.025, 3.6),
    new THREE.MeshStandardMaterial({ color: dir.rugColor, roughness: 0.88 })
  );
  rug.position.y = 0.012;
  rug.receiveShadow = true;
  zone.add(rug);

  // Glowing Status Ring under Chair
  const ringMat = new THREE.MeshStandardMaterial({
    color: dir.accentHex,
    emissive: dir.accentHex,
    emissiveIntensity: 0.12,
    roughness: 0.3,
  });
  const statusRing = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.042, 10, 42), ringMat);
  statusRing.rotation.x = Math.PI / 2;
  statusRing.position.set(0, 0.035, -0.45);
  zone.add(statusRing);

  // Modern White & Wood Desk
  const deskWhiteMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.45 });
  const deskWoodMat = new THREE.MeshStandardMaterial({ color: 0xd4a977, roughness: 0.55 });
  const metalMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.5, roughness: 0.35 });

  const deskTop = new THREE.Mesh(new THREE.BoxGeometry(2.75, 0.08, 1.05), deskWhiteMat);
  deskTop.position.set(0, 0.76, 0.38);
  deskTop.castShadow = true;
  deskTop.receiveShadow = true;
  zone.add(deskTop);

  const deskTrim = new THREE.Mesh(new THREE.BoxGeometry(2.77, 0.03, 1.07), deskWoodMat);
  deskTrim.position.set(0, 0.71, 0.38);
  zone.add(deskTrim);

  [-1.22, 1.22].forEach((lx) => {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.72, 0.85), metalMat);
    leg.position.set(lx, 0.36, 0.38);
    leg.castShadow = true;
    zone.add(leg);
  });

  const keyboard = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.025, 0.2), metalMat);
  keyboard.position.set(0, 0.81, 0.14);
  zone.add(keyboard);

  // Dual Angled Monitors
  const screenTex = createMonitorScreenTexture(dir);
  const monitorScreens = [];
  [-0.76, 0.76].forEach((mx, idx) => {
    const monGroup = new THREE.Group();
    monGroup.position.set(mx, 1.06, 0.62);
    monGroup.rotation.y = idx === 0 ? 0.38 : -0.38;

    const stand = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.05, 0.3, 10), metalMat);
    stand.position.y = -0.15;
    monGroup.add(stand);

    const frame = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.46, 0.045), metalMat);
    frame.castShadow = true;
    monGroup.add(frame);

    const screenMat = new THREE.MeshStandardMaterial({
      map: screenTex,
      emissiveMap: screenTex,
      emissive: new THREE.Color(dir.accentHex),
      emissiveIntensity: 0.18,
      roughness: 0.25,
    });
    const screen = new THREE.Mesh(new THREE.PlaneGeometry(0.78, 0.4), screenMat);
    screen.position.z = -0.025;
    screen.rotation.y = Math.PI;
    monGroup.add(screen);

    const backGlow = new THREE.Mesh(
      new THREE.BoxGeometry(0.55, 0.06, 0.015),
      new THREE.MeshStandardMaterial({
        color: dir.accentHex,
        emissive: dir.accentHex,
        emissiveIntensity: 0.25,
      })
    );
    backGlow.position.z = 0.026;
    monGroup.add(backGlow);

    monitorScreens.push(screenMat, backGlow.material);
    zone.add(monGroup);
  });

  // Ergonomic Swivel Chair
  const chairGroup = new THREE.Group();
  chairGroup.position.set(0, 0, -0.58);
  const chairMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.55 });
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.34, 0.38, 12), metalMat);
  base.position.y = 0.19;
  chairGroup.add(base);
  const seat = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.1, 0.52), chairMat);
  seat.position.set(0, 0.44, 0.08);
  chairGroup.add(seat);
  const backrest = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.7, 0.09), chairMat);
  backrest.position.set(0, 0.84, -0.14);
  backrest.castShadow = true;
  chairGroup.add(backrest);
  zone.add(chairGroup);

  // Director-specific Desk Prop
  let gpuLedMat = null;
  if (dir.deskProp === "mug") {
    const mug = new THREE.Mesh(
      new THREE.CylinderGeometry(0.06, 0.055, 0.12, 12),
      new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.3 })
    );
    mug.position.set(1.06, 0.86, 0.16);
    mug.castShadow = true;
    zone.add(mug);
  } else if (dir.deskProp === "laptop") {
    const lapBase = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.025, 0.28), metalMat);
    lapBase.position.set(1.02, 0.81, 0.2);
    zone.add(lapBase);
    const lapLid = new THREE.Mesh(
      new THREE.BoxGeometry(0.42, 0.26, 0.02),
      new THREE.MeshStandardMaterial({ color: 0x8b5cf6, emissive: 0x8b5cf6, emissiveIntensity: 0.35 })
    );
    lapLid.position.set(1.02, 0.93, 0.33);
    lapLid.rotation.x = -0.25;
    zone.add(lapLid);
  } else if (dir.deskProp === "tablet") {
    const pad = new THREE.Mesh(
      new THREE.BoxGeometry(0.36, 0.025, 0.26),
      new THREE.MeshStandardMaterial({ color: 0xd946ef, emissive: 0xd946ef, emissiveIntensity: 0.35 })
    );
    pad.position.set(0.95, 0.815, 0.16);
    pad.rotation.y = -0.2;
    zone.add(pad);
  } else if (dir.deskProp === "strategy") {
    const board = new THREE.Mesh(
      new THREE.BoxGeometry(0.42, 0.03, 0.3),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.4 })
    );
    board.position.set(1.0, 0.815, 0.18);
    zone.add(board);
    [-0.1, 0.05, 0.12].forEach((px, i) => {
      const pin = new THREE.Mesh(
        new THREE.ConeGeometry(0.03, 0.09, 8),
        new THREE.MeshStandardMaterial({ color: 0xf59e0b, emissive: 0xf59e0b, emissiveIntensity: 0.5 })
      );
      pin.position.set(1.0 + px, 0.87, 0.18 + (i - 1) * 0.06);
      zone.add(pin);
    });
  } else if (dir.deskProp === "phone") {
    const stand = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.03, 0.16), metalMat);
    stand.position.set(1.0, 0.815, 0.22);
    zone.add(stand);
    const phone = new THREE.Mesh(
      new THREE.BoxGeometry(0.14, 0.22, 0.025),
      new THREE.MeshStandardMaterial({ color: 0xf43f5e, emissive: 0xf43f5e, emissiveIntensity: 0.45 })
    );
    phone.position.set(1.0, 0.92, 0.25);
    phone.rotation.x = -0.3;
    zone.add(phone);
  } else if (dir.deskProp === "gpu") {
    const tower = new THREE.Mesh(
      new THREE.BoxGeometry(0.24, 0.44, 0.36),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.35, metalness: 0.4 })
    );
    tower.position.set(1.12, 1.02, 0.24);
    tower.castShadow = true;
    zone.add(tower);
    gpuLedMat = new THREE.MeshStandardMaterial({
      color: 0x10b981,
      emissive: 0x10b981,
      emissiveIntensity: 0.8,
    });
    const ledStrip = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.32, 0.025), gpuLedMat);
    ledStrip.position.set(1.01, 1.02, 0.055);
    zone.add(ledStrip);
  }

  scene.add(zone);
  tagClickable(zone, dir.id);

  // Chibi Character placed in world coordinates so they can roam freely
  const character = buildChibiCharacter(dir);
  const homePos = new THREE.Vector3(dir.pos[0], 0, dir.pos[2] - 0.46);
  character.root.position.copy(homePos);
  scene.add(character.root);
  tagClickable(character.root, dir.id);

  // CSS2D Floating Speech Bubble & Name Tag attached to character head
  const labelWrap = document.createElement("div");
  labelWrap.className = "director-bubble-wrap";

  const bubbleEl = document.createElement("div");
  bubbleEl.className = "speech-bubble";
  bubbleEl.style.setProperty("--bubble-accent", dir.accent);
  bubbleEl.hidden = true;

  const tagEl = document.createElement("div");
  tagEl.className = "director-nametag";
  tagEl.textContent = dir.name;

  labelWrap.appendChild(bubbleEl);
  labelWrap.appendChild(tagEl);

  const labelObj = new CSS2DObject(labelWrap);
  labelObj.position.set(0, 1.72, 0);
  character.root.add(labelObj);

  // Stagger initial idle timers so directors begin roaming naturally right away
  const idx = DIRECTORS.findIndex((d) => d.id === dir.id);
  const chairSidePoint = new THREE.Vector3(dir.pos[0] + 0.68, 0, dir.pos[2] - 0.52);
  const chairExitPoint = new THREE.Vector3(dir.pos[0], 0, dir.pos[2] - 1.65);

  directorRigs[dir.id] = {
    dir,
    zone,
    character,
    homePos,
    chairSidePoint,
    chairExitPoint,
    ringMat,
    monitorScreens,
    gpuLedMat,
    bubbleEl,
    tagEl,
    apiState: "idle",
    apiTask: "",
    blinkPhase: Math.random() * 5,
    // Autonomous Idle Finite State Machine
    fsm: {
      phase: "desk_rest",
      timer: 2.0 + idx * 1.9,
      waypoints: [],
      lookTarget: new THREE.Vector3(homePos.x, 0, homePos.z + 2),
      emote: "",
      partnerId: null,
      groupId: null,
      groupTurn: 0,
      groupTotal: 1,
      inPod: null,
      napSpot: null,
      chatLine: "",
      chatSpeakOffset: 0,
      doneSpinStart: 0,
    },
  };
}

// ---------- Autonomous Idle Life FSM ----------

function buildLeaveCurrentLocation(rig, targetWorld) {
  const pos = rig.character.root.position;
  const prefix = [];
  let start = pos;

  if (rig.fsm.inPod) {
    const pod = rig.fsm.inPod;
    prefix.push(pod.doorInside.clone(), pod.doorEntry.clone());
    start = pod.doorEntry;
    rig.fsm.inPod = null;
  } else if (pos.distanceTo(rig.homePos) < 0.75) {
    prefix.push(rig.chairSidePoint.clone(), rig.chairExitPoint.clone());
    start = rig.chairExitPoint;
  }

  return [...prefix, ...computeWalkPath(start, targetWorld)];
}

function buildReturnToDeskRoute(rig) {
  const pos = rig.character.root.position;
  if (!rig.fsm.inPod && pos.distanceTo(rig.homePos) < 0.75) {
    return [rig.homePos.clone()];
  }
  return [
    ...buildLeaveCurrentLocation(rig, rig.chairExitPoint),
    rig.chairSidePoint.clone(),
    rig.homePos.clone(),
  ];
}

function releaseGroupOrPartner(rig) {
  rig.fsm.groupId = null;
  const pid = rig.fsm.partnerId;
  if (!pid) return;
  rig.fsm.partnerId = null;
  const partner = directorRigs[pid];
  if (partner && partner.fsm.partnerId === rig.dir.id) {
    partner.fsm.partnerId = null;
    if (partner.apiState === "idle") {
      partner.fsm.timer = randRange(5, 10);
      partner.fsm.waypoints = buildReturnToDeskRoute(partner);
      partner.fsm.phase = "walk_to_desk";
    }
  }
}

function sendToDestination(rig, targetWorld, lookAtWorld, nextPhase, holdSeconds, emote = "") {
  rig.fsm.waypoints = buildLeaveCurrentLocation(rig, targetWorld);
  rig.fsm.phase = nextPhase;
  rig.fsm.lookTarget.set(lookAtWorld.x, 0, lookAtWorld.z);
  rig.fsm.timer = holdSeconds;
  rig.fsm.emote = emote;
}

function sendToPodSeat(rig, pod, seat, duration, turnIdx, totalCount, line) {
  const route = [
    ...buildLeaveCurrentLocation(rig, pod.doorEntry),
    pod.doorInside.clone(),
    new THREE.Vector3(seat.x, 0, seat.z),
  ];
  rig.fsm.waypoints = route;
  rig.fsm.inPod = pod;
  rig.fsm.phase = "walk_to_pod";
  rig.fsm.lookTarget.set(pod.cx, 0, pod.cz);
  rig.fsm.timer = duration;
  rig.fsm.groupId = pod.id;
  rig.fsm.groupTurn = turnIdx;
  rig.fsm.groupTotal = totalCount;
  rig.fsm.chatLine = line;
}

function sendToConfSeat(rig, seat, duration, turnIdx, totalCount, line) {
  const entry = new THREE.Vector3(seat.entryX, 0, seat.entryZ);
  const route = [
    ...buildLeaveCurrentLocation(rig, entry),
    new THREE.Vector3(seat.x, 0, seat.z),
  ];
  rig.fsm.waypoints = route;
  rig.fsm.phase = "walk_to_conf";
  rig.fsm.lookTarget.copy(CONF_TABLE_CENTER);
  rig.fsm.timer = duration;
  rig.fsm.groupId = "conf_table";
  rig.fsm.groupTurn = turnIdx;
  rig.fsm.groupTotal = totalCount;
  rig.fsm.chatLine = line;
}

function pickNextIdleActivity(rig) {
  if (appState.partyMode) {
    const idx = DIRECTORS.findIndex((d) => d.id === rig.dir.id);
    const spot = PARTY_SPOTS[idx % PARTY_SPOTS.length];
    sendToDestination(
      rig,
      new THREE.Vector3(spot.x, 0, spot.z),
      new THREE.Vector3(0, 0, 0.5),
      "walk_to_party",
      20,
      Math.random() < 0.5 ? "🎵" : "🪩"
    );
    return;
  }

  const freePeers = DIRECTORS.map((d) => directorRigs[d.id]).filter(
    (other) =>
      other &&
      other.dir.id !== rig.dir.id &&
      other.apiState === "idle" &&
      !other.fsm.partnerId &&
      !other.fsm.groupId &&
      ["desk_rest", "relax", "drink_coffee", "kpi_admire", "office_stretch"].includes(other.fsm.phase)
  );

  const roll = Math.random();

  // Ping-pong rally (2 idle directors)
  if (freePeers.length >= 1 && roll < 0.16) {
    const partner = freePeers[Math.floor(Math.random() * freePeers.length)];
    const duration = randRange(12, 18);
    rig.fsm.partnerId = partner.dir.id;
    rig.fsm.chatLine = PINGPONG_LINES[0];
    rig.fsm.chatSpeakOffset = 0;
    sendToDestination(
      rig,
      new THREE.Vector3(PINGPONG_SEATS[0].x, 0, PINGPONG_SEATS[0].z),
      new THREE.Vector3(PINGPONG_SEATS[0].faceX, 0, PINGPONG_SEATS[0].faceZ),
      "walk_to_pingpong",
      duration,
      ""
    );

    partner.fsm.partnerId = rig.dir.id;
    partner.fsm.chatLine = PINGPONG_LINES[1];
    partner.fsm.chatSpeakOffset = 1;
    sendToDestination(
      partner,
      new THREE.Vector3(PINGPONG_SEATS[1].x, 0, PINGPONG_SEATS[1].z),
      new THREE.Vector3(PINGPONG_SEATS[1].faceX, 0, PINGPONG_SEATS[1].faceZ),
      "walk_to_pingpong",
      duration,
      ""
    );
    return;
  }

  // Group meetings when 1+ peers are free (2-3 in Glass Pod, 2-4 at Conference Table, or 2 in Aisle)
  if (freePeers.length >= 1 && roll < 0.34) {
    const pod = POD_MEETINGS[Math.floor(Math.random() * POD_MEETINGS.length)];
    const group = [rig, ...freePeers.slice(0, Math.min(2, freePeers.length))];
    const duration = randRange(12, 20);
    group.forEach((member, i) => {
      const line = MEETING_LINES[(i + Math.floor(Math.random() * MEETING_LINES.length)) % MEETING_LINES.length];
      sendToPodSeat(member, pod, pod.seats[i], duration, i, group.length, line);
    });
    return;
  }

  if (freePeers.length >= 1 && roll < 0.44) {
    const group = [rig, ...freePeers.slice(0, Math.min(3, freePeers.length))];
    const duration = randRange(12, 20);
    group.forEach((member, i) => {
      const line = MEETING_LINES[(i + 2) % MEETING_LINES.length];
      sendToConfSeat(member, CONF_SEATS[i], duration, i, group.length, line);
    });
    return;
  }

  if (freePeers.length >= 1 && roll < 0.56) {
    const partner = freePeers[Math.floor(Math.random() * freePeers.length)];
    const spot = CHAT_MEET_SPOTS[Math.floor(Math.random() * CHAT_MEET_SPOTS.length)];
    const pairLines = CHIT_CHAT_PAIRS[Math.floor(Math.random() * CHIT_CHAT_PAIRS.length)];
    const duration = randRange(10, 16);

    const posA = new THREE.Vector3(spot.x - 0.65, 0, spot.z);
    const posB = new THREE.Vector3(spot.x + 0.65, 0, spot.z);

    rig.fsm.partnerId = partner.dir.id;
    rig.fsm.chatLine = pairLines[0];
    rig.fsm.chatSpeakOffset = 0;
    sendToDestination(rig, posA, posB, "walk_to_chat", duration, "");

    partner.fsm.partnerId = rig.dir.id;
    partner.fsm.chatLine = pairLines[1];
    partner.fsm.chatSpeakOffset = 1;
    sendToDestination(partner, posB, posA, "walk_to_chat", duration, "");
    return;
  }

  // Solo fun behaviors (weighted random, 10-22s)
  const soloRoll = Math.random();
  if (soloRoll < 0.16) {
    // Desk Nap
    rig.fsm.waypoints = buildReturnToDeskRoute(rig);
    rig.fsm.phase = rig.character.root.position.distanceTo(rig.homePos) > 0.25 ? "walk_to_desk_nap" : "desk_nap";
    rig.fsm.lookTarget.set(rig.homePos.x, 0, rig.homePos.z + 2);
    rig.fsm.timer = randRange(11, 19);
    rig.fsm.emote = Math.random() < 0.5 ? "💤" : "Zzz...";
    return;
  }

  if (soloRoll < 0.30) {
    // Lounge Sofa / Beanbag Nap
    const useBeanbag = Math.random() < 0.5;
    const entry = useBeanbag ? new THREE.Vector3(10.5, 0, 9.0) : new THREE.Vector3(11.9, 0, 8.9);
    const seat = useBeanbag ? new THREE.Vector3(11.05, 0, 10.15) : new THREE.Vector3(12.6, 0, 9.95);
    rig.fsm.waypoints = [...buildLeaveCurrentLocation(rig, entry), seat];
    rig.fsm.phase = "walk_to_lounge_nap";
    rig.fsm.napSpot = useBeanbag ? "beanbag" : "sofa";
    rig.fsm.lookTarget.set(useBeanbag ? 10.0 : 11.4, 0, 8.5);
    rig.fsm.timer = randRange(12, 20);
    rig.fsm.emote = "💤";
    return;
  }

  if (soloRoll < 0.46) {
    // Whiteboard Brainstorm
    sendToDestination(
      rig,
      new THREE.Vector3(3.1, 0, 7.1),
      new THREE.Vector3(3.2, 0, 8.6),
      "walk_to_whiteboard",
      randRange(11, 18),
      BRAINSTORM_LINES[Math.floor(Math.random() * BRAINSTORM_LINES.length)]
    );
    return;
  }

  if (soloRoll < 0.60) {
    // Admire KPI Wall
    sendToDestination(
      rig,
      new THREE.Vector3(randRange(-1.5, 1.5), 0, -7.8),
      new THREE.Vector3(0, 0, -10.2),
      "walk_to_kpi",
      randRange(10, 16),
      KPI_LINES[Math.floor(Math.random() * KPI_LINES.length)]
    );
    return;
  }

  if (soloRoll < 0.74) {
    // Office Stretch
    sendToDestination(
      rig,
      rig.chairExitPoint.clone(),
      new THREE.Vector3(rig.chairExitPoint.x, 0, rig.chairExitPoint.z + 2),
      "walk_to_stretch",
      randRange(10, 15),
      STRETCH_LINES[Math.floor(Math.random() * STRETCH_LINES.length)]
    );
    return;
  }

  if (soloRoll < 0.84) {
    // Retro Arcade Cabinet
    sendToDestination(
      rig,
      new THREE.Vector3(ARCADE_SPOT.x, 0, ARCADE_SPOT.z),
      new THREE.Vector3(ARCADE_SPOT.faceX, 0, ARCADE_SPOT.faceZ),
      "walk_to_arcade",
      randRange(10, 16),
      ARCADE_LINES[Math.floor(Math.random() * ARCADE_LINES.length)]
    );
    return;
  }

  if (soloRoll < 0.92) {
    const cSpot = COFFEE_SPOTS[Math.floor(Math.random() * COFFEE_SPOTS.length)];
    sendToDestination(
      rig,
      new THREE.Vector3(cSpot.x, 0, cSpot.z),
      new THREE.Vector3(cSpot.faceX, 0, cSpot.faceZ),
      "walk_to_coffee",
      randRange(10, 16),
      "☕"
    );
    return;
  }

  const lSpot = LOUNGE_SPOTS[Math.floor(Math.random() * LOUNGE_SPOTS.length)];
  sendToDestination(
    rig,
    new THREE.Vector3(lSpot.x, 0, lSpot.z),
    new THREE.Vector3(lSpot.faceX, 0, lSpot.faceZ),
    "walk_to_lounge",
    randRange(10, 16),
    lSpot.emote
  );
}

function updateBubbleUi(rig, t) {
  const { bubbleEl, dir, apiState, apiTask, fsm } = rig;
  bubbleEl.classList.remove("is-done", "is-emote", "is-chat");

  if (apiState === "working") {
    bubbleEl.hidden = false;
    bubbleEl.innerHTML = `<strong>${escapeHtml(dir.name)}:</strong> "${escapeHtml(
      apiTask || "Executing priority directive"
    )}"`;
    return;
  }

  if (apiState === "done") {
    bubbleEl.hidden = false;
    bubbleEl.classList.add("is-done");
    bubbleEl.textContent = "✓ Done!";
    return;
  }

  if (fsm.funReaction && fsm.funReaction.until > t) {
    bubbleEl.hidden = false;
    bubbleEl.classList.add("is-emote");
    bubbleEl.textContent = fsm.funReaction.kind === "cheer" ? "🎉" : "☕";
    return;
  }

  if (fsm.phase === "party_dance") {
    bubbleEl.hidden = false;
    bubbleEl.classList.add("is-emote");
    bubbleEl.textContent = (Math.floor(t * 1.5) + fsm.groupTurn) % 2 === 0 ? "🎵" : "🪩";
    return;
  }

  if (fsm.funReaction && fsm.funReaction.until > t) {
    bubbleEl.hidden = false;
    bubbleEl.classList.add("is-emote");
    bubbleEl.textContent = fsm.funReaction.kind === "cheer" ? "🎉" : "☕";
    return;
  }

  if (fsm.phase === "party_dance") {
    bubbleEl.hidden = false;
    bubbleEl.classList.add("is-emote");
    bubbleEl.textContent = (Math.floor(t * 1.5) + fsm.groupTurn) % 2 === 0 ? "🎵" : "🪩";
    return;
  }

  if (fsm.phase === "drink_coffee") {
    bubbleEl.hidden = false;
    bubbleEl.classList.add("is-emote");
    bubbleEl.textContent = "☕";
    return;
  }

  if (fsm.phase === "desk_nap" || fsm.phase === "lounge_nap") {
    bubbleEl.hidden = false;
    bubbleEl.classList.add("is-emote");
    bubbleEl.textContent = fsm.emote || "💤";
    return;
  }

  if (
    (fsm.phase === "whiteboard_brainstorm" ||
      fsm.phase === "kpi_admire" ||
      fsm.phase === "office_stretch" ||
      fsm.phase === "play_arcade") &&
    fsm.emote
  ) {
    bubbleEl.hidden = false;
    bubbleEl.classList.add("is-chat");
    bubbleEl.textContent = fsm.emote;
    return;
  }

  if (fsm.phase === "relax" && fsm.emote) {
    bubbleEl.hidden = false;
    bubbleEl.classList.add("is-emote");
    bubbleEl.textContent = fsm.emote;
    return;
  }

  if (fsm.phase === "desk_rest" && fsm.emote && Math.sin(t * 0.7) > 0.25) {
    bubbleEl.hidden = false;
    bubbleEl.classList.add("is-emote");
    bubbleEl.textContent = fsm.emote;
    return;
  }

  if ((fsm.phase === "pod_meeting" || fsm.phase === "conf_meeting") && fsm.chatLine) {
    const turn = Math.floor(t / 2.4) % Math.max(1, fsm.groupTotal);
    if (turn === fsm.groupTurn) {
      bubbleEl.hidden = false;
      bubbleEl.classList.add("is-chat");
      bubbleEl.textContent = fsm.chatLine;
      return;
    }
  }

  if ((fsm.phase === "chit_chat" || fsm.phase === "play_pingpong") && fsm.chatLine) {
    const turn = Math.floor(t / 2.2) % 2;
    if (turn === fsm.chatSpeakOffset) {
      bubbleEl.hidden = false;
      bubbleEl.classList.add("is-chat");
      bubbleEl.textContent = fsm.chatLine;
      return;
    }
  }

  bubbleEl.hidden = true;
}

// ---------- State Sync, Polling & Demo ----------

function resolveEffectiveState(agentData) {
  const rawState = agentData?.state || "idle";
  const updatedMs = agentData?.updated_at ? Date.parse(agentData.updated_at) : NaN;
  const ageMs = Number.isNaN(updatedMs) ? 0 : Date.now() - updatedMs;

  if (rawState === "working" && ageMs > HQ_CONFIG.autoIdleMs) return "idle";
  if (rawState === "done" && ageMs > HQ_CONFIG.doneHoldMs) return "idle";
  return rawState;
}

function getCurrentDataset() {
  if (appState.demoActive) {
    return { agents: appState.demoAgents, activityLog: appState.demoActivity };
  }
  return { agents: appState.liveAgents, activityLog: appState.liveActivity };
}

function syncDashboardAndRigs(kpiWall) {
  const { agents, activityLog } = getCurrentDataset();
  let activeCount = 0;
  let idleCount = 0;
  const stateMap = {};

  DIRECTORS.forEach((dir) => {
    const entry = agents[dir.id] || { agent: dir.id, state: "idle", task: "", updated_at: "" };
    const effective = resolveEffectiveState(entry);
    stateMap[dir.id] = effective;

    if (effective === "working") activeCount += 1;
    else if (effective === "idle") idleCount += 1;

    const prevRaw = appState.previousRawState[dir.id];
    if (prevRaw && prevRaw !== entry.state) {
      if (entry.state === "working") playChime("working");
      if (entry.state === "done") {
        appState.tasksDoneSession += 1;
        playChime("done");
      }
    }
    appState.previousRawState[dir.id] = entry.state;

    const rig = directorRigs[dir.id];
    if (!rig) return;

    const prevEffective = rig.apiState;
    rig.apiState = effective;
    rig.apiTask = entry.task || "";

    // Instant snap-back when assigned work!
    if (effective === "working" && prevEffective !== "working") {
      releaseGroupOrPartner(rig);
      rig.character.handMug.visible = false;
      const dist = rig.character.root.position.distanceTo(rig.homePos);
      if (dist > 0.14) {
        rig.fsm.waypoints = buildReturnToDeskRoute(rig);
        rig.fsm.phase = "scurry_to_desk";
      } else {
        rig.fsm.phase = "desk_work";
        rig.fsm.waypoints = [];
      }
    } else if (effective === "done" && prevEffective !== "done") {
      releaseGroupOrPartner(rig);
      rig.character.handMug.visible = false;
      rig.fsm.doneSpinStart = performance.now() / 1000;
    } else if (effective === "idle" && prevEffective !== "idle") {
      rig.fsm.phase = rig.character.root.position.distanceTo(rig.homePos) > 0.2 ? "walk_to_desk" : "desk_rest";
      rig.fsm.timer = randRange(3, 8);
      if (rig.fsm.phase === "walk_to_desk") {
        rig.fsm.waypoints = buildReturnToDeskRoute(rig);
      }
    }
  });

  const activeEl = document.getElementById("active-count");
  const nextCounter = `${activeCount} / ${DIRECTORS.length}`;
  if (activeEl.textContent !== nextCounter) activeEl.textContent = nextCounter;

  const mobileActiveEl = document.getElementById("mobile-active-count");
  if (mobileActiveEl) {
    const compactCounter = `${activeCount}/${DIRECTORS.length}`;
    if (mobileActiveEl.textContent !== compactCounter) mobileActiveEl.textContent = compactCounter;
  }

  renderActivityFeed(activityLog);

  if (appState.selectedDirectorId) {
    refreshModalContents(appState.selectedDirectorId);
  }

  const doneCount = Math.max(
    appState.tasksDoneSession,
    (Array.isArray(activityLog) ? activityLog : []).filter((item) => item.state === "done").length
  );
  const nowClock = formatMytClock(new Date()).replace(" MYT", "");
  kpiWall.draw(activeCount, idleCount, doneCount, nowClock, stateMap);
}

function renderActivityFeed(activityLog) {
  const list = Array.isArray(activityLog) ? [...activityLog].reverse() : [];
  const sig = JSON.stringify(list.map((e) => `${e.timestamp}|${e.agent}|${e.state}|${e.task}`));
  if (sig === appState.lastFeedSig) return;
  appState.lastFeedSig = sig;

  document.getElementById("feed-badge").textContent = String(list.length);
  const feedEl = document.getElementById("activity-feed");
  if (list.length === 0) {
    feedEl.innerHTML = `<li class="feed-empty">Awaiting director telemetry...</li>`;
    return;
  }

  feedEl.innerHTML = list
    .map((item) => {
      const canonicalId = LEGACY_AGENT_ALIASES[item.agent] || item.agent;
      const dir = DIRECTOR_MAP[canonicalId] || { name: item.name || item.agent, accent: "#3b82f6" };
      const t = formatMytTime(item.timestamp);
      const verb =
        item.state === "working" ? "started:" : item.state === "done" ? "completed:" : "went idle:";
      const text = item.task ? `"${escapeHtml(item.task)}"` : "Standing by";
      return `
        <li class="feed-item" style="--feed-accent: ${dir.accent}">
          <span class="feed-time">[${escapeHtml(t)}]</span>
          <span class="feed-name">${escapeHtml(dir.name)}</span>
          <span class="feed-verb">${verb}</span>
          <span>${text}</span>
        </li>
      `;
    })
    .join("");
}

function updateSystemStatus(online) {
  if (appState.serverOnline === online) return;
  appState.serverOnline = online;
  const pill = document.getElementById("system-pill");
  const label = document.getElementById("system-label");
  pill.classList.toggle("is-offline", !online);
  label.textContent = online ? "System Online" : "Bridge Offline";
}

async function pollServer(kpiWall) {
  try {
    const res = await fetch(HQ_CONFIG.apiBase, { cache: "no-store" });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const payload = await res.json();
    appState.liveAgents = payload.agents || {};
    appState.liveActivity = Array.isArray(payload.activity_log) ? payload.activity_log : [];
    updateSystemStatus(true);
  } catch {
    updateSystemStatus(false);
  }
  syncDashboardAndRigs(kpiWall);
}

async function postStatus(agentId, nextState, task, kpiWall) {
  const ts = new Date().toISOString();
  const dir = DIRECTOR_MAP[agentId];
  const entry = {
    agent: agentId,
    name: dir ? dir.name : agentId,
    state: nextState,
    task,
    updated_at: ts,
  };

  if (appState.demoActive) {
    appState.demoAgents[agentId] = entry;
    appState.demoActivity = [...appState.demoActivity, { ...entry, timestamp: ts }].slice(-30);
    syncDashboardAndRigs(kpiWall);
    return;
  }

  try {
    const res = await fetch(HQ_CONFIG.apiBase, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ agent: agentId, state: nextState, task }),
    });
    if (res.ok) {
      await pollServer(kpiWall);
      return;
    }
  } catch {
    // Fallback to local state if server is unreachable.
  }

  appState.liveAgents[agentId] = entry;
  appState.liveActivity = [...appState.liveActivity, { ...entry, timestamp: ts }].slice(-30);
  syncDashboardAndRigs(kpiWall);
}

// ---------- Dossier Modal & Camera Presets ----------

function getOverviewCameraPreset() {
  const aspect = window.innerWidth / Math.max(1, window.innerHeight);
  if (aspect < 0.85) {
    // Portrait phone: wide enough FOV & distance so the full 32-unit penthouse width fits cleanly
    return {
      fov: 66,
      pos: new THREE.Vector3(0, 31.5, 45.5),
      target: new THREE.Vector3(0, 0.5, 0.2),
    };
  }
  if (aspect < 1.35) {
    return {
      fov: 50,
      pos: new THREE.Vector3(0, 17.5, 25.0),
      target: new THREE.Vector3(0, 0.8, -0.2),
    };
  }
  return {
    fov: 46,
    pos: OVERVIEW_CAM.pos.clone(),
    target: OVERVIEW_CAM.target.clone(),
  };
}

function glideCameraTo(pos, target) {
  appState.cameraGlide = {
    pos: pos.clone(),
    target: target.clone(),
  };
}

function focusDirectorCamera(directorId) {
  const rig = directorRigs[directorId];
  const dir = DIRECTOR_MAP[directorId];
  if (!dir) return;
  const p = rig ? rig.character.root.position : new THREE.Vector3(...dir.pos);
  glideCameraTo(
    new THREE.Vector3(p.x + 1.5, 3.2, p.z + 5.0),
    new THREE.Vector3(p.x, 1.1, p.z)
  );
  document.getElementById("cam-overview").classList.remove("is-active");
  document.getElementById("focus-director-select").value = directorId;
}

function resetOverviewCamera() {
  const preset = getOverviewCameraPreset();
  glideCameraTo(preset.pos, preset.target);
  document.getElementById("cam-overview").classList.add("is-active");
  document.getElementById("focus-director-select").value = "";
}

function openDossierModal(directorId) {
  appState.selectedDirectorId = directorId;
  refreshModalContents(directorId);
  document.getElementById("dossier-modal").hidden = false;
}

function closeDossierModal() {
  appState.selectedDirectorId = null;
  document.getElementById("dossier-modal").hidden = true;
}

function refreshModalContents(directorId) {
  const dir = DIRECTOR_MAP[directorId];
  if (!dir) return;
  const { agents, activityLog } = getCurrentDataset();
  const entry = agents[directorId] || { state: "idle", task: "", updated_at: "" };
  const effective = resolveEffectiveState(entry);

  document.getElementById("modal-color-dot").style.background = dir.accent;
  document.getElementById("modal-director-id").textContent = `ID: ${dir.id.toUpperCase()}`;
  document.getElementById("modal-director-name").textContent = dir.name;
  document.getElementById("modal-director-role").textContent = dir.role;

  const badge = document.getElementById("modal-state-badge");
  badge.textContent =
    effective === "working" ? "● Working" : effective === "done" ? "✓ Done!" : "Standby";
  badge.className = `state-pill ${
    effective === "working" ? "is-working" : effective === "done" ? "is-done" : ""
  }`;

  document.getElementById("modal-updated-at").textContent = entry.updated_at
    ? `Ping ${formatMytTime(entry.updated_at)} MYT`
    : "—";
  document.getElementById("modal-current-task").textContent =
    entry.task || "Roaming / enjoying autonomous office break.";

  const recent = (Array.isArray(activityLog) ? activityLog : [])
    .filter((item) => item.agent === directorId)
    .slice(-5)
    .reverse();

  const historyEl = document.getElementById("modal-task-history");
  if (recent.length === 0) {
    historyEl.innerHTML = `<li>No recorded tasks yet for ${escapeHtml(dir.name)}.</li>`;
  } else {
    historyEl.innerHTML = recent
      .map(
        (item) =>
          `<li><strong>[${escapeHtml(formatMytTime(item.timestamp))}]</strong> (${escapeHtml(
            item.state
          )}) ${escapeHtml(item.task || "Standing by")}</li>`
      )
      .join("");
  }
}

// ---------- Demo Simulation ----------

function runDemoTick(kpiWall) {
  const shuffled = [...DIRECTORS].sort(() => Math.random() - 0.5);
  const count = Math.random() < 0.5 ? 2 : 3;
  const activeSet = new Set(shuffled.slice(0, count).map((d) => d.id));
  const nowIso = new Date().toISOString();

  DIRECTORS.forEach((dir) => {
    const prev = appState.demoAgents[dir.id];
    if (activeSet.has(dir.id)) {
      const task = dir.demoTasks[Math.floor(Math.random() * dir.demoTasks.length)];
      const entry = { agent: dir.id, name: dir.name, state: "working", task, updated_at: nowIso };
      appState.demoAgents[dir.id] = entry;
      appState.demoActivity.push({ ...entry, timestamp: nowIso });
    } else if (prev && prev.state === "working") {
      const entry = {
        agent: dir.id,
        name: dir.name,
        state: "done",
        task: prev.task,
        updated_at: nowIso,
      };
      appState.demoAgents[dir.id] = entry;
      appState.demoActivity.push({ ...entry, timestamp: nowIso });
    } else {
      appState.demoAgents[dir.id] = {
        agent: dir.id,
        name: dir.name,
        state: "idle",
        task: "",
        updated_at: nowIso,
      };
    }
  });

  appState.demoActivity = appState.demoActivity.slice(-30);
  syncDashboardAndRigs(kpiWall);
}

// ---------- Main Three.js Bootstrap & Animation Loop ----------

function init() {
  const container = document.getElementById("scene-container");

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0xd7e9ff);
  scene.fog = new THREE.Fog(0xd7e9ff, 54, 138);

  const initialPreset = getOverviewCameraPreset();
  const camera = new THREE.PerspectiveCamera(
    initialPreset.fov,
    window.innerWidth / window.innerHeight,
    0.1,
    220
  );
  camera.position.copy(initialPreset.pos);

  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.06;
  container.appendChild(renderer.domElement);

  const labelRenderer = new CSS2DRenderer();
  labelRenderer.setSize(window.innerWidth, window.innerHeight);
  labelRenderer.domElement.className = "label-layer";
  document.body.appendChild(labelRenderer.domElement);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;
  controls.touches = { ONE: THREE.TOUCH.ROTATE, TWO: THREE.TOUCH.DOLLY_PAN };
  controls.target.copy(initialPreset.target);
  controls.minDistance = 4.0;
  controls.maxDistance = 68;
  controls.minPolarAngle = 0;
  controls.maxPolarAngle = Math.PI / 2 - 0.05;
  controls.addEventListener("start", () => {
    appState.cameraGlide = null;
  });

  const hemi = new THREE.HemisphereLight(0xf8fbff, 0xd8b88a, 1.08);
  scene.add(hemi);

  const sun = new THREE.DirectionalLight(0xfff4e0, 2.05);
  sun.position.set(-16, 22, -14);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.near = 2;
  sun.shadow.camera.far = 65;
  sun.shadow.camera.left = -20;
  sun.shadow.camera.right = 20;
  sun.shadow.camera.top = 18;
  sun.shadow.camera.bottom = -18;
  sun.shadow.bias = -0.0005;
  scene.add(sun);

  const fillLight = new THREE.DirectionalLight(0xeef6ff, 0.55);
  fillLight.position.set(14, 16, 16);
  scene.add(fillLight);

  initNavGrid();
  const env = buildPenthouseEnvironment(scene);
  const kpiWall = createKpiWall(scene);
  DIRECTORS.forEach((dir) => buildWorkstation(scene, dir));

  // Lightweight 3D Particle System (confetti, sparkles, steam, hearts)
  const particles = [];
  function spawnBurst(origin, kind) {
    const count = kind === "steam" ? 8 : 16;
    const palette =
      kind === "confetti"
        ? [0x3b82f6, 0x10b981, 0xf59e0b, 0xd946ef, 0x38bdf8]
        : kind === "hearts"
          ? [0xf43f5e, 0x38bdf8, 0xa855f7]
          : kind === "steam"
            ? [0xf8fafc, 0xe2e8f0]
            : [0xfef08a, 0x38bdf8, 0xffffff];
    for (let i = 0; i < count; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: palette[i % palette.length],
        transparent: true,
        opacity: 0.92,
      });
      const size = kind === "steam" ? 0.08 : 0.06;
      const mesh = new THREE.Mesh(
        kind === "confetti" ? new THREE.BoxGeometry(size, size * 0.6, size * 0.2) : new THREE.SphereGeometry(size, 6, 6),
        mat
      );
      mesh.position.set(
        origin.x + (Math.random() - 0.5) * 0.4,
        origin.y + (kind === "steam" ? 1.4 : 1.1),
        origin.z + (Math.random() - 0.5) * 0.4
      );
      scene.add(mesh);
      particles.push({
        mesh,
        vel: new THREE.Vector3(
          (Math.random() - 0.5) * (kind === "steam" ? 0.4 : 2.6),
          kind === "steam" ? 1.1 + Math.random() * 0.6 : 2.0 + Math.random() * 2.2,
          (Math.random() - 0.5) * (kind === "steam" ? 0.4 : 2.6)
        ),
        life: kind === "steam" ? 1.4 : 1.1,
        maxLife: kind === "steam" ? 1.4 : 1.1,
        gravity: kind === "steam" ? -0.2 : 5.5,
      });
    }
  }

  // Lighting Mode Cycle (Day -> Sunset -> Night)
  const lightingBtn = document.getElementById("lighting-toggle");
  const lightingLabel = document.getElementById("lighting-label");
  const applyLightingMode = (mode) => {
    appState.lightingMode = mode;
    if (env.skyDomeMat.map) env.skyDomeMat.map.dispose();
    env.skyDomeMat.map = createSkyDomeTexture(mode);
    env.skyDomeMat.needsUpdate = true;

    if (mode === "sunset") {
      lightingLabel.textContent = "🌇 Sunset";
      scene.background.setHex(0xfed7aa);
      scene.fog.color.setHex(0xfed7aa);
      hemi.color.setHex(0xffedd5);
      hemi.groundColor.setHex(0x9a3412);
      hemi.intensity = 0.92;
      sun.color.setHex(0xff9e44);
      sun.intensity = 2.1;
      sun.position.set(-22, 10, -14);
      fillLight.intensity = 0.4;
      env.towerMatA.emissiveIntensity = 0.25;
      env.nightLamps.forEach((l) => (l.intensity = 1.2));
    } else if (mode === "night") {
      lightingLabel.textContent = "🌙 Night";
      scene.background.setHex(0x0b1120);
      scene.fog.color.setHex(0x0b1120);
      hemi.color.setHex(0x3b82f6);
      hemi.groundColor.setHex(0x0f172a);
      hemi.intensity = 0.48;
      sun.color.setHex(0x93c5fd);
      sun.intensity = 0.6;
      sun.position.set(-16, 22, -14);
      fillLight.intensity = 0.25;
      env.towerMatA.emissiveIntensity = 0.85;
      env.nightLamps.forEach((l) => (l.intensity = 3.2));
    } else {
      lightingLabel.textContent = "☀️ Day";
      scene.background.setHex(0xd7e9ff);
      scene.fog.color.setHex(0xd7e9ff);
      hemi.color.setHex(0xf8fbff);
      hemi.groundColor.setHex(0xd8b88a);
      hemi.intensity = 1.08;
      sun.color.setHex(0xfff4e0);
      sun.intensity = 2.05;
      sun.position.set(-16, 22, -14);
      fillLight.intensity = 0.55;
      env.towerMatA.emissiveIntensity = 0.0;
      env.nightLamps.forEach((l) => (l.intensity = 0));
    }
  };
  lightingBtn.addEventListener("click", () => {
    const order = ["day", "sunset", "night"];
    const next = order[(order.indexOf(appState.lightingMode) + 1) % order.length];
    applyLightingMode(next);
  });

  // Break Party Toggle
  const partyBtn = document.getElementById("party-toggle");
  partyBtn.addEventListener("click", () => {
    appState.partyMode = !appState.partyMode;
    partyBtn.setAttribute("aria-pressed", String(appState.partyMode));
    partyBtn.classList.toggle("is-active", appState.partyMode);
    env.partyRig.group.visible = appState.partyMode;

    DIRECTORS.forEach((dir, idx) => {
      const rig = directorRigs[dir.id];
      if (!rig || rig.apiState !== "idle") return;
      releaseGroupOrPartner(rig);
      if (appState.partyMode) {
        const spot = PARTY_SPOTS[idx % PARTY_SPOTS.length];
        rig.fsm.groupTurn = idx;
        sendToDestination(
          rig,
          new THREE.Vector3(spot.x, 0, spot.z),
          new THREE.Vector3(0, 0, 0.5),
          "walk_to_party",
          25,
          "🪩"
        );
      } else {
        pickNextIdleActivity(rig);
      }
    });
  });

  // Clock + HUD Bindings
  const clockEl = document.getElementById("live-clock");
  const updateClock = () => {
    const showSeconds = window.innerWidth >= 1200;
    const str = formatMytClock(new Date(), showSeconds);
    clockEl.textContent = str;
    if (str !== appState.lastKpiSecond) {
      appState.lastKpiSecond = str;
      syncDashboardAndRigs(kpiWall);
    }
  };
  updateClock();
  window.setInterval(updateClock, 1000);

  // Mobile Controls Drawer & One-Tap Overview FAB
  const controlsBar = document.getElementById("hq-controls-bar");
  const mobileControlsBtn = document.getElementById("mobile-controls-toggle");
  const mobileControlsClose = document.getElementById("mobile-controls-close");
  const mobileBackdrop = document.getElementById("mobile-sheet-backdrop");
  const setMobileControlsOpen = (open) => {
    controlsBar.classList.toggle("is-open", open);
    mobileBackdrop.hidden = !open;
    mobileControlsBtn.setAttribute("aria-expanded", String(open));
  };
  mobileControlsBtn.addEventListener("click", () => {
    setMobileControlsOpen(!controlsBar.classList.contains("is-open"));
  });
  mobileControlsClose.addEventListener("click", () => setMobileControlsOpen(false));
  mobileBackdrop.addEventListener("click", () => setMobileControlsOpen(false));

  document.getElementById("mobile-overview-fab").addEventListener("click", () => {
    resetOverviewCamera();
    setMobileControlsOpen(false);
  });

  // Device-Aware Hint Bar + Auto-Fade on Touch / Tablet
  const hintEl = document.getElementById("hud-hint");
  const isTouchLike = window.matchMedia("(pointer: coarse)").matches || window.innerWidth <= 1199;
  if (isTouchLike && hintEl) {
    hintEl.textContent = "1 finger: Orbit · Pinch: Zoom · 2 fingers: Pan · Tap director to inspect";
    const fadeHint = () => hintEl.classList.add("is-faded");
    window.setTimeout(fadeHint, 5000);
    window.addEventListener("pointerdown", fadeHint, { once: true });
  }

  document.getElementById("cam-overview").addEventListener("click", () => {
    resetOverviewCamera();
    setMobileControlsOpen(false);
  });
  document.getElementById("focus-director-select").addEventListener("change", (event) => {
    if (event.target.value) focusDirectorCamera(event.target.value);
    else resetOverviewCamera();
    setMobileControlsOpen(false);
  });

  const drawer = document.getElementById("activity-drawer");
  const drawerBtn = document.getElementById("activity-toggle");
  drawerBtn.addEventListener("click", () => {
    const open = drawer.hidden;
    drawer.hidden = !open;
    drawerBtn.setAttribute("aria-expanded", String(open));
    drawerBtn.classList.toggle("is-active", open);
    if (open) setMobileControlsOpen(false);
  });
  document.getElementById("drawer-close").addEventListener("click", () => {
    drawer.hidden = true;
    drawerBtn.setAttribute("aria-expanded", "false");
    drawerBtn.classList.remove("is-active");
  });

  document.getElementById("sound-toggle").addEventListener("click", () => {
    appState.soundEnabled = !appState.soundEnabled;
    const btn = document.getElementById("sound-toggle");
    btn.setAttribute("aria-pressed", String(appState.soundEnabled));
    document.getElementById("sound-icon").textContent = appState.soundEnabled ? "🔊" : "🔇";
    if (appState.soundEnabled) playChime("working");
  });

  document.getElementById("demo-toggle").addEventListener("click", () => {
    const btn = document.getElementById("demo-toggle");
    const label = document.getElementById("demo-label");
    appState.demoActive = !appState.demoActive;
    btn.setAttribute("aria-pressed", String(appState.demoActive));
    btn.classList.toggle("is-active", appState.demoActive);
    if (appState.demoActive) {
      label.textContent = "Stop Demo";
      appState.demoAgents = {};
      appState.demoActivity = [];
      runDemoTick(kpiWall);
      appState.demoTimer = window.setInterval(() => runDemoTick(kpiWall), 4800);
    } else {
      label.textContent = "Demo Simulation";
      if (appState.demoTimer) {
        window.clearInterval(appState.demoTimer);
        appState.demoTimer = null;
      }
      syncDashboardAndRigs(kpiWall);
    }
  });

  document.getElementById("modal-close").addEventListener("click", closeDossierModal);
  const modalBackdrop = document.getElementById("dossier-modal");
  modalBackdrop.addEventListener("click", (event) => {
    if (event.target === modalBackdrop) closeDossierModal();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && appState.selectedDirectorId) closeDossierModal();
  });

  document.querySelectorAll(".action-btn[data-action-state]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (!appState.selectedDirectorId) return;
      const dir = DIRECTOR_MAP[appState.selectedDirectorId];
      const nextState = btn.getAttribute("data-action-state");
      const task =
        nextState === "idle"
          ? ""
          : dir.demoTasks[Math.floor(Math.random() * dir.demoTasks.length)];
      postStatus(dir.id, nextState, task, kpiWall);
    });
  });

  document.querySelectorAll(".action-btn[data-fun-action]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (!appState.selectedDirectorId) return;
      const rig = directorRigs[appState.selectedDirectorId];
      if (!rig) return;
      const action = btn.getAttribute("data-fun-action");
      const nowSec = performance.now() / 1000;
      rig.fsm.funReaction = { kind: action, until: nowSec + (action === "cheer" ? 4.2 : 5.5) };
      if (action === "cheer") {
        spawnBurst(rig.character.root.position, "confetti");
        playChime("done");
      } else {
        spawnBurst(rig.character.root.position, "steam");
        playChime("working");
      }
    });
  });

  // Raycast Click/Tap-to-Inspect (distinguish tap < 10px from orbit/pinch)
  const raycaster = new THREE.Raycaster();
  const pointerDown = new THREE.Vector2();
  const pointerNdc = new THREE.Vector2();
  const activePointers = new Set();
  let tapPointerId = null;

  renderer.domElement.addEventListener("pointerdown", (event) => {
    activePointers.add(event.pointerId);
    if (activePointers.size === 1) {
      tapPointerId = event.pointerId;
      pointerDown.set(event.clientX, event.clientY);
    } else {
      tapPointerId = null;
    }
  });

  renderer.domElement.addEventListener("pointercancel", (event) => {
    activePointers.delete(event.pointerId);
    if (event.pointerId === tapPointerId) tapPointerId = null;
  });

  renderer.domElement.addEventListener("pointerup", (event) => {
    activePointers.delete(event.pointerId);
    if (event.pointerId !== tapPointerId) return;
    tapPointerId = null;
    const dist = Math.hypot(event.clientX - pointerDown.x, event.clientY - pointerDown.y);
    if (dist > 10) return;

    const rect = renderer.domElement.getBoundingClientRect();
    pointerNdc.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    pointerNdc.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointerNdc, camera);

    const hits = raycaster.intersectObjects(clickableObjects, false);
    if (hits.length > 0) {
      const hitData = hits[0].object.userData;
      if (hitData.propAction === "pingpong") {
        env.pingPongRig.rallyTimer = 5.0;
        spawnBurst(new THREE.Vector3(PINGPONG_POS.x, 0.2, PINGPONG_POS.z), "sparkle");
        playChime("working");
        return;
      }
      if (hitData.propAction === "arcade") {
        env.arcadeRig.paletteIdx += 1;
        spawnBurst(new THREE.Vector3(ARCADE_POS.x, 0.4, ARCADE_POS.z), "sparkle");
        playChime("arcade");
        return;
      }
      if (hitData.propAction === "litebot") {
        env.liteBotRig.spinTimer = 1.6;
        spawnBurst(env.liteBotRig.root.position, "hearts");
        playChime("chirp");
        return;
      }
      if (hitData.propAction === "espresso") {
        spawnBurst(new THREE.Vector3(12.9, 0.2, 7.2), "steam");
        playChime("working");
        // Invite nearest idle director over for espresso
        let nearest = null;
        let bestDist = Infinity;
        for (const rig of Object.values(directorRigs)) {
          if (rig.apiState === "idle" && !rig.fsm.groupId && !rig.fsm.partnerId) {
            const d = rig.character.root.position.distanceTo(new THREE.Vector3(11.2, 0, 7.2));
            if (d < bestDist) {
              bestDist = d;
              nearest = rig;
            }
          }
        }
        if (nearest) {
          const cSpot = COFFEE_SPOTS[0];
          sendToDestination(
            nearest,
            new THREE.Vector3(cSpot.x, 0, cSpot.z),
            new THREE.Vector3(cSpot.faceX, 0, cSpot.faceZ),
            "walk_to_coffee",
            10,
            "☕"
          );
        }
        return;
      }

      const directorId = hitData.directorId;
      if (directorId) {
        focusDirectorCamera(directorId);
        openDossierModal(directorId);
      }
    }
  });

  window.addEventListener("resize", () => {
    const preset = getOverviewCameraPreset();
    camera.fov = preset.fov;
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    labelRenderer.setSize(window.innerWidth, window.innerHeight);
    if (!appState.selectedDirectorId && !document.getElementById("focus-director-select").value) {
      camera.position.copy(preset.pos);
      controls.target.copy(preset.target);
    }
    updateClock();
  });

  pollServer(kpiWall);
  window.setInterval(() => pollServer(kpiWall), HQ_CONFIG.pollIntervalMs);

  // ---------- Character Motion & Pose Helpers ----------

  function stepWalkWaypoints(rig, speed, dt) {
    if (rig.fsm.waypoints.length === 0) return false;
    const pos = rig.character.root.position;
    const target = rig.fsm.waypoints[0];
    const dx = target.x - pos.x;
    const dz = target.z - pos.z;
    const dist = Math.hypot(dx, dz);

    if (dist < 0.09) {
      pos.x = target.x;
      pos.z = target.z;
      rig.fsm.waypoints.shift();
      return rig.fsm.waypoints.length > 0;
    }

    let vx = dx / dist;
    let vz = dz / dist;

    // Gentle local agent separation on the open floor (skip during final chair/pod/seat entry)
    const isFinalSeatEntry =
      (["walk_to_desk", "scurry_to_desk", "walk_to_pod", "walk_to_conf", "walk_to_lounge_nap"].includes(
        rig.fsm.phase
      ) &&
        rig.fsm.waypoints.length <= 3) ||
      rig.fsm.inPod !== null;

    if (!isFinalSeatEntry) {
      let sepX = 0;
      let sepZ = 0;
      for (const other of Object.values(directorRigs)) {
        if (other.dir.id === rig.dir.id) continue;
        const ox = pos.x - other.character.root.position.x;
        const oz = pos.z - other.character.root.position.z;
        const d = Math.hypot(ox, oz);
        if (d > 0.01 && d < 1.05) {
          const push = (1.05 - d) / 1.05;
          sepX += (ox / d) * push * 0.9;
          sepZ += (oz / d) * push * 0.9;
        }
      }
      if (sepX !== 0 || sepZ !== 0) {
        const candX = pos.x + (vx + sepX) * Math.min(dist, speed * dt);
        const candZ = pos.z + (vz + sepZ) * Math.min(dist, speed * dt);
        if (isWorldWalkable(candX, candZ)) {
          const len = Math.hypot(vx + sepX, vz + sepZ);
          vx = (vx + sepX) / len;
          vz = (vz + sepZ) / len;
        }
      }
    }

    const step = Math.min(dist, speed * dt);
    pos.x += vx * step;
    pos.z += vz * step;

    const desiredYaw = Math.atan2(vx, vz);
    rig.character.root.rotation.y = lerpAngle(rig.character.root.rotation.y, desiredYaw, Math.min(1, dt * 10));
    return true;
  }

  function applyWaddlePose(c, t, speedFactor) {
    const walkT = t * 9.5 * speedFactor;
    c.bodyRoot.position.y = Math.abs(Math.sin(walkT)) * 0.075;
    c.bodyRoot.rotation.z = Math.sin(walkT) * 0.11;
    c.bodyRoot.rotation.y = 0;

    c.torsoPivot.rotation.x = speedFactor > 1.5 ? 0.22 : 0.05;
    c.headGroup.rotation.y = Math.sin(t * 2.2) * 0.08;
    c.headGroup.rotation.x = 0;

    c.leftLeg.rotation.x = Math.sin(walkT) * 0.62;
    c.rightLeg.rotation.x = -Math.sin(walkT) * 0.62;

    c.leftArm.shoulder.rotation.x = -Math.sin(walkT) * 0.72;
    c.leftArm.shoulder.rotation.z = 0.14;
    c.rightArm.shoulder.rotation.x = Math.sin(walkT) * 0.72;
    c.rightArm.shoulder.rotation.z = -0.14;
  }

  function applySeatedPose(c, t, isWorking, idx) {
    c.bodyRoot.position.y = THREE.MathUtils.lerp(c.bodyRoot.position.y, 0.24, 0.2);
    c.bodyRoot.rotation.z = THREE.MathUtils.lerp(c.bodyRoot.rotation.z, 0, 0.2);
    c.bodyRoot.rotation.y = THREE.MathUtils.lerp(c.bodyRoot.rotation.y, 0, 0.2);

    c.leftLeg.rotation.x = THREE.MathUtils.lerp(c.leftLeg.rotation.x, -1.45, 0.22);
    c.rightLeg.rotation.x = THREE.MathUtils.lerp(c.rightLeg.rotation.x, -1.45, 0.22);

    if (isWorking) {
      c.torsoPivot.rotation.x = THREE.MathUtils.lerp(c.torsoPivot.rotation.x, 0.16, 0.18);
      c.headGroup.rotation.y = Math.sin(t * 2.3 + idx) * 0.12;
      c.headGroup.rotation.x = 0.08;
      c.leftArm.shoulder.rotation.x = -1.1 + Math.sin(t * 19) * 0.24;
      c.leftArm.shoulder.rotation.z = 0.08;
      c.rightArm.shoulder.rotation.x = -1.1 + Math.cos(t * 19) * 0.24;
      c.rightArm.shoulder.rotation.z = -0.08;
    } else {
      // Cozy desk rest: occasional stretch or coffee sip
      c.torsoPivot.rotation.x = THREE.MathUtils.lerp(c.torsoPivot.rotation.x, Math.sin(t * 1.5 + idx) * 0.025, 0.12);
      c.headGroup.rotation.y = Math.sin(t * 0.8 + idx * 1.3) * 0.22;
      c.headGroup.rotation.x = Math.sin(t * 1.2 + idx) * 0.04;
      c.leftArm.shoulder.rotation.x = THREE.MathUtils.lerp(c.leftArm.shoulder.rotation.x, -0.55, 0.12);
      c.leftArm.shoulder.rotation.z = 0.12;
      c.rightArm.shoulder.rotation.x = THREE.MathUtils.lerp(c.rightArm.shoulder.rotation.x, -0.55, 0.12);
      c.rightArm.shoulder.rotation.z = -0.12;
    }
  }

  let prevTime = performance.now();
  function animate(now) {
    requestAnimationFrame(animate);
    const dt = Math.min((now - prevTime) / 1000, 0.05);
    prevTime = now;
    const t = now / 1000;

    if (appState.cameraGlide) {
      const alpha = 1 - Math.exp(-5.5 * dt);
      camera.position.lerp(appState.cameraGlide.pos, alpha);
      controls.target.lerp(appState.cameraGlide.target, alpha);
      if (
        camera.position.distanceTo(appState.cameraGlide.pos) < 0.05 &&
        controls.target.distanceTo(appState.cameraGlide.target) < 0.05
      ) {
        appState.cameraGlide = null;
      }
    }

    controls.update();

    // Update 3D Particles
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.life -= dt;
      if (p.life <= 0) {
        scene.remove(p.mesh);
        p.mesh.geometry.dispose();
        p.mesh.material.dispose();
        particles.splice(i, 1);
        continue;
      }
      p.vel.y -= p.gravity * dt;
      p.mesh.position.addScaledVector(p.vel, dt);
      p.mesh.rotation.x += dt * 4;
      p.mesh.rotation.y += dt * 5;
      p.mesh.material.opacity = Math.max(0, p.life / p.maxLife);
    }

    // Animate Retro Arcade Screen
    env.arcadeRig.drawScreen(t);

    // Animate Mini Ping-Pong Rally (either idle directors playing or user tapped)
    const someonePingPong = Object.values(directorRigs).some((r) => r.fsm.phase === "play_pingpong");
    if (env.pingPongRig.rallyTimer > 0) env.pingPongRig.rallyTimer = Math.max(0, env.pingPongRig.rallyTimer - dt);
    if (someonePingPong || env.pingPongRig.rallyTimer > 0) {
      const bx = Math.sin(t * 7.2) * 0.92;
      const by = 0.85 + Math.abs(Math.sin(t * 7.2)) * 0.24;
      const bz = Math.cos(t * 3.6) * 0.34;
      env.pingPongRig.ball.position.set(bx, by, bz);
      env.pingPongRig.paddleL.rotation.z = Math.sin(t * 7.2) * 0.45;
      env.pingPongRig.paddleR.rotation.z = -Math.sin(t * 7.2) * 0.45;
    } else {
      env.pingPongRig.ball.position.set(0, 0.81, 0);
      env.pingPongRig.paddleL.rotation.z = 0;
      env.pingPongRig.paddleR.rotation.z = 0;
    }

    // Animate Autonomous LiteBot Mini Robo-Cat
    const bot = env.liteBotRig;
    bot.tail.rotation.z = Math.sin(t * 6) * 0.35;
    if (bot.spinTimer > 0) {
      bot.spinTimer = Math.max(0, bot.spinTimer - dt);
      bot.body.rotation.y += dt * 12;
      bot.body.position.y = Math.abs(Math.sin(t * 11)) * 0.24;
    } else {
      bot.body.rotation.y = THREE.MathUtils.lerp(bot.body.rotation.y, 0, 0.15);
      if (bot.waypoints.length > 0) {
        const target = bot.waypoints[0];
        const dx = target.x - bot.root.position.x;
        const dz = target.z - bot.root.position.z;
        const d = Math.hypot(dx, dz);
        if (d < 0.08) {
          bot.waypoints.shift();
        } else {
          const step = Math.min(d, 1.8 * dt);
          bot.root.position.x += (dx / d) * step;
          bot.root.position.z += (dz / d) * step;
          bot.root.rotation.y = lerpAngle(bot.root.rotation.y, Math.atan2(dx, dz), Math.min(1, dt * 8));
        }
        bot.body.position.y = Math.abs(Math.sin(t * 10)) * 0.05;
      } else {
        bot.body.position.y = Math.sin(t * 2.5) * 0.015;
        bot.timer -= dt;
        if (bot.timer <= 0) {
          bot.timer = randRange(5, 10);
          const idleList = Object.values(directorRigs).filter((r) => r.apiState === "idle");
          if (Math.random() < 0.5 && idleList.length > 0) {
            const targetRig = idleList[Math.floor(Math.random() * idleList.length)];
            const p = targetRig.character.root.position;
            bot.waypoints = computeWalkPath(bot.root.position, new THREE.Vector3(p.x + 0.5, 0, p.z + 0.4));
          } else {
            const spot = LOUNGE_SPOTS[Math.floor(Math.random() * LOUNGE_SPOTS.length)];
            bot.waypoints = computeWalkPath(bot.root.position, new THREE.Vector3(spot.x, 0, spot.z));
          }
        }
      }
    }

    // Animate Break Party Disco Ball & Spotlights
    if (appState.partyMode) {
      env.partyRig.ball.rotation.y += dt * 1.8;
      env.partyRig.lightA.color.setHSL((t * 0.4) % 1, 0.9, 0.55);
      env.partyRig.lightB.color.setHSL((t * 0.4 + 0.5) % 1, 0.9, 0.55);
      env.partyRig.lightA.position.x = Math.cos(t * 2) * 3.2;
      env.partyRig.lightB.position.x = -Math.cos(t * 2) * 3.2;
    }

    DIRECTORS.forEach((dir, idx) => {
      const rig = directorRigs[dir.id];
      if (!rig) return;
      const c = rig.character;
      const st = rig.apiState;
      const fsm = rig.fsm;

      // Natural eye blink (keep eyes closed while napping!)
      const isSleeping = st === "idle" && (fsm.phase === "desk_nap" || fsm.phase === "lounge_nap");
      const blinkCycle = (t + rig.blinkPhase) % 4.4;
      const isBlinking = isSleeping || blinkCycle > 4.24;
      c.eyelids.forEach((lid) => {
        lid.scale.y = isBlinking ? 1.15 : 0.12;
      });

      if (st === "working") {
        c.handMug.visible = false;
        c.mouth.scale.set(1, 1, 1);

        if (fsm.phase === "scurry_to_desk") {
          const stillWalking = stepWalkWaypoints(rig, 5.6, dt);
          applyWaddlePose(c, t, 2.0);
          if (!stillWalking) {
            fsm.phase = "desk_work";
          }
        } else {
          rig.character.root.position.lerp(rig.homePos, 0.25);
          rig.character.root.rotation.y = lerpAngle(rig.character.root.rotation.y, 0, Math.min(1, dt * 12));
          applySeatedPose(c, t, true, idx);
        }

        const pulse = 0.65 + Math.sin(t * 5) * 0.35;
        rig.ringMat.color.setHex(dir.accentHex);
        rig.ringMat.emissive.setHex(dir.accentHex);
        rig.ringMat.emissiveIntensity = 0.55 + pulse * 0.65;
        rig.monitorScreens.forEach((m) => {
          m.emissiveIntensity = 0.55 + pulse * 0.45;
        });
        if (rig.gpuLedMat) rig.gpuLedMat.emissiveIntensity = 0.8 + pulse * 0.9;
      } else if (st === "done") {
        // Joyful chibi jump & celebratory twirl!
        c.handMug.visible = false;
        const elapsed = t - fsm.doneSpinStart;
        c.bodyRoot.position.y = 0.15 + Math.abs(Math.sin(t * 8.5)) * 0.26;
        c.bodyRoot.rotation.y = Math.min(Math.PI * 2, elapsed * 4.2);
        c.bodyRoot.rotation.z = 0;

        c.torsoPivot.rotation.x = -0.06;
        c.headGroup.rotation.y = 0;
        c.headGroup.rotation.x = -0.08;
        c.leftLeg.rotation.x = -0.25;
        c.rightLeg.rotation.x = -0.25;

        c.leftArm.shoulder.rotation.x = -2.55 + Math.sin(t * 10) * 0.22;
        c.leftArm.shoulder.rotation.z = 0.35;
        c.rightArm.shoulder.rotation.x = -2.55 + Math.cos(t * 10) * 0.22;
        c.rightArm.shoulder.rotation.z = -0.35;
        c.mouth.scale.set(1.4, 1.4, 1);

        rig.ringMat.color.setHex(0x10b981);
        rig.ringMat.emissive.setHex(0x10b981);
        rig.ringMat.emissiveIntensity = 1.0;
        rig.monitorScreens.forEach((m) => {
          m.emissiveIntensity = 0.5;
        });
      } else {
        // Autonomous Idle Finite State Machine
        rig.ringMat.color.setHex(dir.accentHex);
        rig.ringMat.emissive.setHex(dir.accentHex);
        rig.ringMat.emissiveIntensity = 0.1;
        rig.monitorScreens.forEach((m) => {
          m.emissiveIntensity = 0.12;
        });
        if (rig.gpuLedMat) rig.gpuLedMat.emissiveIntensity = 0.35;

        const isWalkingPhase = fsm.phase.startsWith("walk_to_");
        if (isWalkingPhase) {
          c.handMug.visible = false;
          c.mouth.scale.set(1, 1, 1);
          const stillWalking = stepWalkWaypoints(rig, 2.2, dt);
          applyWaddlePose(c, t, 1.0);

          if (!stillWalking) {
            if (fsm.phase === "walk_to_coffee") fsm.phase = "drink_coffee";
            else if (fsm.phase === "walk_to_lounge") fsm.phase = "relax";
            else if (fsm.phase === "walk_to_chat") fsm.phase = "chit_chat";
            else if (fsm.phase === "walk_to_pod") fsm.phase = "pod_meeting";
            else if (fsm.phase === "walk_to_conf") fsm.phase = "conf_meeting";
            else if (fsm.phase === "walk_to_desk_nap") fsm.phase = "desk_nap";
            else if (fsm.phase === "walk_to_lounge_nap") fsm.phase = "lounge_nap";
            else if (fsm.phase === "walk_to_whiteboard") fsm.phase = "whiteboard_brainstorm";
            else if (fsm.phase === "walk_to_kpi") fsm.phase = "kpi_admire";
            else if (fsm.phase === "walk_to_stretch") fsm.phase = "office_stretch";
            else if (fsm.phase === "walk_to_pingpong") fsm.phase = "play_pingpong";
            else if (fsm.phase === "walk_to_arcade") fsm.phase = "play_arcade";
            else if (fsm.phase === "walk_to_party") fsm.phase = "party_dance";
            else fsm.phase = "desk_rest";
          }
        } else if (fsm.phase === "desk_rest" || fsm.phase === "desk_nap") {
          rig.character.root.position.lerp(rig.homePos, 0.15);
          rig.character.root.rotation.y = lerpAngle(rig.character.root.rotation.y, 0, Math.min(1, dt * 8));
          c.handMug.visible = false;
          c.mouth.scale.set(1, 1, 1);
          applySeatedPose(c, t, false, idx);
          if (fsm.phase === "desk_nap") {
            c.torsoPivot.rotation.x = THREE.MathUtils.lerp(c.torsoPivot.rotation.x, 0.52, 0.12);
            c.headGroup.rotation.x = 0.34 + Math.sin(t * 1.4) * 0.03;
            c.headGroup.rotation.y = 0;
            c.leftArm.shoulder.rotation.x = -1.2;
            c.rightArm.shoulder.rotation.x = -1.2;
          }
          fsm.timer -= dt;
          if (fsm.timer <= 0) pickNextIdleActivity(rig);
        } else if (fsm.phase === "pod_meeting" || fsm.phase === "conf_meeting") {
          const dx = fsm.lookTarget.x - rig.character.root.position.x;
          const dz = fsm.lookTarget.z - rig.character.root.position.z;
          rig.character.root.rotation.y = lerpAngle(rig.character.root.rotation.y, Math.atan2(dx, dz), Math.min(1, dt * 8));
          c.handMug.visible = false;
          applySeatedPose(c, t, false, idx);
          const speaking = Math.floor(t / 2.4) % Math.max(1, fsm.groupTotal) === fsm.groupTurn;
          c.torsoPivot.rotation.x = speaking ? 0.1 : 0.02;
          c.headGroup.rotation.y = Math.sin(t * 1.8 + idx) * 0.14;
          c.headGroup.rotation.x = speaking ? Math.sin(t * 7) * 0.07 : 0;
          c.leftArm.shoulder.rotation.x = speaking ? -0.8 + Math.sin(t * 8) * 0.22 : -0.55;
          c.rightArm.shoulder.rotation.x = speaking ? -0.7 + Math.cos(t * 8) * 0.22 : -0.55;
          c.mouth.scale.set(speaking ? 1.25 : 1, speaking ? 1.3 : 1, 1);
          fsm.timer -= dt;
          if (fsm.timer <= 0) {
            releaseGroupOrPartner(rig);
            pickNextIdleActivity(rig);
          }
        } else if (fsm.phase === "lounge_nap") {
          const dx = fsm.lookTarget.x - rig.character.root.position.x;
          const dz = fsm.lookTarget.z - rig.character.root.position.z;
          rig.character.root.rotation.y = lerpAngle(rig.character.root.rotation.y, Math.atan2(dx, dz), Math.min(1, dt * 6));
          c.handMug.visible = false;
          c.bodyRoot.position.y = THREE.MathUtils.lerp(c.bodyRoot.position.y, 0.26, 0.15);
          c.bodyRoot.rotation.z = Math.sin(t * 1.1) * 0.03;
          c.leftLeg.rotation.x = -1.35;
          c.rightLeg.rotation.x = -1.35;
          c.torsoPivot.rotation.x = fsm.napSpot === "beanbag" ? 0.35 : -0.22;
          c.headGroup.rotation.x = 0.25 + Math.sin(t * 1.3) * 0.04;
          c.headGroup.rotation.y = 0.15;
          c.leftArm.shoulder.rotation.x = -0.35;
          c.rightArm.shoulder.rotation.x = -0.35;
          fsm.timer -= dt;
          if (fsm.timer <= 0) pickNextIdleActivity(rig);
        } else {
          // Standing idle activities: drink_coffee | relax | chit_chat | whiteboard_brainstorm | kpi_admire | office_stretch
          const dx = fsm.lookTarget.x - rig.character.root.position.x;
          const dz = fsm.lookTarget.z - rig.character.root.position.z;
          const targetYaw = Math.atan2(dx, dz);
          rig.character.root.rotation.y = lerpAngle(rig.character.root.rotation.y, targetYaw, Math.min(1, dt * 7));

          c.bodyRoot.position.y = Math.sin(t * 2.2 + idx) * 0.025;
          c.bodyRoot.rotation.z = 0;
          c.bodyRoot.rotation.y = 0;
          c.leftLeg.rotation.x = THREE.MathUtils.lerp(c.leftLeg.rotation.x, 0, 0.2);
          c.rightLeg.rotation.x = THREE.MathUtils.lerp(c.rightLeg.rotation.x, 0, 0.2);

          if (fsm.funReaction && fsm.funReaction.until > t) {
            if (fsm.funReaction.kind === "cheer") {
              c.handMug.visible = false;
              c.bodyRoot.position.y = Math.abs(Math.sin(t * 8.5)) * 0.24;
              c.bodyRoot.rotation.y = (t * 4.5) % (Math.PI * 2);
              c.leftArm.shoulder.rotation.x = -2.5;
              c.rightArm.shoulder.rotation.x = -2.5;
              c.mouth.scale.set(1.4, 1.4, 1);
            } else {
              c.handMug.visible = true;
              const sip = Math.max(0, Math.sin(t * 2.4));
              c.rightArm.shoulder.rotation.x = -0.95 - sip * 0.55;
              c.headGroup.rotation.x = -sip * 0.12;
            }
          } else if (fsm.phase === "party_dance") {
            c.handMug.visible = false;
            c.bodyRoot.position.y = Math.abs(Math.sin(t * 6.5 + idx)) * 0.14;
            c.bodyRoot.rotation.z = Math.sin(t * 4.5 + idx) * 0.14;
            c.leftArm.shoulder.rotation.x = -1.6 + Math.sin(t * 6.5 + idx) * 0.65;
            c.rightArm.shoulder.rotation.x = -1.6 - Math.sin(t * 6.5 + idx) * 0.65;
            c.leftArm.shoulder.rotation.z = 0.28;
            c.rightArm.shoulder.rotation.z = -0.28;
            c.mouth.scale.set(1.3, 1.3, 1);
          } else if (fsm.phase === "play_pingpong") {
            c.handMug.visible = false;
            c.rightArm.shoulder.rotation.x = -1.1 + Math.sin(t * 7.2 + idx) * 0.55;
            c.rightArm.shoulder.rotation.z = -0.25;
            c.leftArm.shoulder.rotation.x = -0.35;
            c.bodyRoot.position.y = Math.abs(Math.sin(t * 5.2)) * 0.05;
          } else if (fsm.phase === "play_arcade") {
            c.handMug.visible = false;
            c.leftArm.shoulder.rotation.x = -1.0 + Math.sin(t * 14) * 0.16;
            c.rightArm.shoulder.rotation.x = -1.0 + Math.cos(t * 14) * 0.16;
            c.headGroup.rotation.y = Math.sin(t * 3) * 0.08;
          } else if (fsm.phase === "drink_coffee") {
            c.handMug.visible = true;
            const sipCycle = Math.max(0, Math.sin(t * 1.9 + idx));
            c.rightArm.shoulder.rotation.x = -0.95 - sipCycle * 0.55;
            c.rightArm.shoulder.rotation.z = -0.15;
            c.leftArm.shoulder.rotation.x = 0.08;
            c.leftArm.shoulder.rotation.z = 0.12;
            c.headGroup.rotation.x = -sipCycle * 0.12;
            c.headGroup.rotation.y = Math.sin(t * 0.9) * 0.12;
          } else if (fsm.phase === "whiteboard_brainstorm") {
            c.handMug.visible = false;
            c.rightArm.shoulder.rotation.x = -1.6 + Math.sin(t * 7.5) * 0.35;
            c.rightArm.shoulder.rotation.z = -0.25 + Math.cos(t * 5) * 0.2;
            c.leftArm.shoulder.rotation.x = -0.35;
            c.leftArm.shoulder.rotation.z = 0.15;
            c.headGroup.rotation.y = Math.sin(t * 1.8) * 0.12;
            c.headGroup.rotation.x = -0.1;
          } else if (fsm.phase === "kpi_admire") {
            c.handMug.visible = false;
            c.headGroup.rotation.x = -0.24 + Math.sin(t * 2.5) * 0.06;
            c.headGroup.rotation.y = Math.sin(t * 0.9) * 0.15;
            c.leftArm.shoulder.rotation.x = 0.1;
            c.rightArm.shoulder.rotation.x = 0.1;
          } else if (fsm.phase === "office_stretch") {
            c.handMug.visible = false;
            c.bodyRoot.position.y = Math.abs(Math.sin(t * 3.5)) * 0.09;
            c.leftArm.shoulder.rotation.x = -2.6 + Math.sin(t * 3.5) * 0.18;
            c.leftArm.shoulder.rotation.z = 0.25;
            c.rightArm.shoulder.rotation.x = -2.6 + Math.sin(t * 3.5) * 0.18;
            c.rightArm.shoulder.rotation.z = -0.25;
            c.headGroup.rotation.x = -0.14;
          } else if (fsm.phase === "chit_chat") {
            c.handMug.visible = false;
            const speaking = Math.floor(t / 2.2) % 2 === fsm.chatSpeakOffset;
            const bob = speaking ? Math.abs(Math.sin(t * 8.5)) * 0.05 : 0;
            c.bodyRoot.position.y += bob;
            c.leftArm.shoulder.rotation.x = speaking ? -0.55 + Math.sin(t * 9) * 0.22 : 0.08;
            c.rightArm.shoulder.rotation.x = speaking ? -0.45 + Math.cos(t * 9) * 0.22 : 0.08;
            c.leftArm.shoulder.rotation.z = 0.16;
            c.rightArm.shoulder.rotation.z = -0.16;
            c.headGroup.rotation.y = Math.sin(t * 2.0 + idx) * 0.12;
            c.headGroup.rotation.x = speaking ? Math.sin(t * 10) * 0.05 : 0;
            c.mouth.scale.set(speaking ? 1.25 : 1, speaking ? 1.3 : 1, 1);
          } else {
            // relax
            c.handMug.visible = false;
            c.mouth.scale.set(1, 1, 1);
            c.leftArm.shoulder.rotation.x = 0.08;
            c.rightArm.shoulder.rotation.x = 0.08;
            c.leftArm.shoulder.rotation.z = 0.14;
            c.rightArm.shoulder.rotation.z = -0.14;
            c.headGroup.rotation.y = Math.sin(t * 0.8 + idx) * 0.25;
            c.headGroup.rotation.x = -0.04;
          }

          fsm.timer -= dt;
          if (fsm.timer <= 0) {
            releaseGroupOrPartner(rig);
            pickNextIdleActivity(rig);
          }
        }
      }

      updateBubbleUi(rig, t);
    });

    renderer.render(scene, camera);
    labelRenderer.render(scene, camera);
  }

  requestAnimationFrame(animate);
}

document.addEventListener("DOMContentLoaded", init);
