import { DoomsdayCloudSave } from '../types';

export type InfrastructureTier = 'hardware' | 'automation' | 'cloud';

export interface ComputeUnitDef {
  id: string;
  tier: InfrastructureTier;
  nameRo: string;
  nameEn: string;
  icon: string;
  baseCost: number;
  costGrowth: number;
  baseFps: number;
  unlockSector: number;
  autoPatchRate?: number; // auto-closes small dimensional breaches per second
  coolBonus?: number;     // reduces reactor overheat rate
  descRo: string;
  descEn: string;
}

export interface ArmorSubsystemDef {
  id: string;
  nameRo: string;
  nameEn: string;
  roleRo: string;
  roleEn: string;
  icon: string;
  accentHex: string;
  baseShardCost: number;
  costGrowth: number;
  maxLevel: number;
  csConceptRo: string;
  csConceptEn: string;
  effectSummaryRo: string;
  effectSummaryEn: string;
}

export interface CsTechNodeDef {
  id: string;
  subsystemId: string;
  nameRo: string;
  nameEn: string;
  icon: string;
  csTopicRo: string;
  csTopicEn: string;
  baseCost: number;
  costGrowth: number;
  maxLevel: number;
  clickFlatBonus: number;
  clickMultPct: number;
  fpsMultPct: number;
  critChanceBonus: number;
  critMultBonus: number;
  heatShieldBonus: number;
  descRo: string;
  descEn: string;
}

export interface MultiverseSectorDef {
  id: string;
  index: number;
  nameRo: string;
  nameEn: string;
  bossNameRo: string;
  bossNameEn: string;
  csThemeRo: string;
  csThemeEn: string;
  sectorGoalFlops: number;
  bossBaseHp: number;
  flopsMult: number;
  shardReward: number;
  accentHex: string;
}

export interface TerminalCommandChallenge {
  id: string;
  symptomRo: string;
  symptomEn: string;
  threatType: string;
  options: { cmd: string; descRo: string; descEn: string }[];
  correctIdx: number;
  explainRo: string;
  explainEn: string;
}

export interface PrestigePerkDef {
  id: string;
  nameRo: string;
  nameEn: string;
  icon: string;
  baseCost: number;
  maxLevel: number;
  descRo: string;
  descEn: string;
}

export interface DoomsdayAchievementDef {
  id: string;
  nameRo: string;
  nameEn: string;
  icon: string;
  bonusPct: number;
  descRo: string;
  descEn: string;
}

export interface LogicGateCircuitPuzzle {
  kind: 'logic';
  gate1: 'AND' | 'OR' | 'XOR';
  gate2: 'AND' | 'OR';
  outGate: 'AND' | 'OR' | 'XOR' | 'NAND';
  targetOut: 0 | 1;
  hintRo: string;
  hintEn: string;
}

export interface BinaryPortPuzzle {
  kind: 'binary';
  bits: number; // 4 or 5
  targetDecimal: number;
}

export type OverheatPuzzle = LogicGateCircuitPuzzle | BinaryPortPuzzle;

export const COMPUTE_UNITS: ComputeUnitDef[] = [
  // TIER 1: Hardware
  {
    id: 'multicore_cpu',
    tier: 'hardware',
    nameRo: 'Procesor Multi-Core',
    nameEn: 'Multi-Core Neural CPU',
    icon: '🔲',
    baseCost: 15,
    costGrowth: 1.15,
    baseFps: 3,
    unlockSector: 1,
    descRo: 'Execută fire paralele de calcul FLOPS pentru reactor.',
    descEn: 'Executes parallel FLOPS threads for the reactor core.',
  },
  {
    id: 'ln2_cooler',
    tier: 'hardware',
    nameRo: 'Răcire cu Azot Lichid',
    nameEn: 'Liquid Nitrogen Cooler',
    icon: '❄️',
    baseCost: 120,
    costGrowth: 1.16,
    baseFps: 18,
    unlockSector: 1,
    coolBonus: 0.04,
    descRo: 'Menține frecvența turbo și reduce riscul de System Overheat.',
    descEn: 'Sustains turbo clock speeds and reduces System Overheat buildup.',
  },
  {
    id: 'ai_tensor_gpu',
    tier: 'hardware',
    nameRo: 'Placă Video AI Tensor',
    nameEn: 'AI Tensor Matrix GPU',
    icon: '🎮',
    baseCost: 850,
    costGrowth: 1.17,
    baseFps: 115,
    unlockSector: 1,
    descRo: 'Mii de nuclee SIMD procesează vectori de apărare neurală.',
    descEn: 'Thousands of SIMD cores accelerate neural matrix math.',
  },
  {
    id: 'blade_rack',
    tier: 'hardware',
    nameRo: 'Server Blade Rack',
    nameEn: 'Hyper-Density Blade Server',
    icon: '🗄️',
    baseCost: 6400,
    costGrowth: 1.17,
    baseFps: 780,
    unlockSector: 2,
    descRo: 'Cluster modular din centrul de date Latveria.',
    descEn: 'High-density modular data-center compute cluster.',
  },

  // TIER 2: Autonomous Bots & Drones
  {
    id: 'hero_legion_bot',
    tier: 'automation',
    nameRo: 'Bot Autonom Hero Legion',
    nameEn: 'Hero Legion Autonomous Bot',
    icon: '🦾',
    baseCost: 48000,
    costGrowth: 1.18,
    baseFps: 4900,
    unlockSector: 2,
    autoPatchRate: 0.14,
    descRo: 'Minează FLOPS automat și închide breșele mici din Firewall.',
    descEn: 'Mines FLOPS continuously and auto-patches minor firewall breaches.',
  },
  {
    id: 'sentinel_drone',
    tier: 'automation',
    nameRo: 'Dronă de Patrula Firewall',
    nameEn: 'Firewall Patrol Drone',
    icon: '🛸',
    baseCost: 360000,
    costGrowth: 1.18,
    baseFps: 32000,
    unlockSector: 3,
    autoPatchRate: 0.22,
    descRo: 'Interceptează automat anomalii dimensionale și scanează porturi.',
    descEn: 'Autonomously seals dimensional anomalies and inspects ports.',
  },
  {
    id: 'kernel_daemon',
    tier: 'automation',
    nameRo: 'Daemon Kernel Auto-Repair',
    nameEn: 'Self-Healing Kernel Daemon',
    icon: '⚙️',
    baseCost: 2900000,
    costGrowth: 1.19,
    baseFps: 215000,
    unlockSector: 4,
    coolBonus: 0.05,
    descRo: 'Recompilează automat modulele corupte sub atac DDoS.',
    descEn: 'Hot-patches corrupted kernel threads during heavy DDoS surges.',
  },

  // TIER 3: Network & Quantum Cloud
  {
    id: 'orbital_satellite',
    tier: 'cloud',
    nameRo: 'Satelit Orbital Hero-Net',
    nameEn: 'Orbital Hero-Net Satellite',
    icon: '🛰️',
    baseCost: 26000000,
    costGrowth: 1.2,
    baseFps: 1550000,
    unlockSector: 5,
    descRo: 'Rețea laser pe orbită joasă fără latență între continente.',
    descEn: 'Low-orbit optical laser constellation with near-zero latency.',
  },
  {
    id: 'mesh_6g',
    tier: 'cloud',
    nameRo: 'Rețea Terahertz 6G Mesh',
    nameEn: '6G Terahertz Mesh Grid',
    icon: '📡',
    baseCost: 240000000,
    costGrowth: 1.21,
    baseFps: 12000000,
    unlockSector: 6,
    descRo: 'Sincronizează miliarde de noduri IoT într-un scut global.',
    descEn: 'Synchronizes billions of edge nodes into a unified defense mesh.',
  },
  {
    id: 'quantum_supercomputer',
    tier: 'cloud',
    nameRo: 'Supercomputer Cuantic',
    nameEn: 'Quantum Qubit Supercomputer',
    icon: '⚛️',
    baseCost: 2800000000,
    costGrowth: 1.22,
    baseFps: 110000000,
    unlockSector: 7,
    descRo: 'Calcul cu qubiți în superpoziție împotriva algoritmului Doomsday.',
    descEn: 'Entangled qubit processing engineered against Multiverse Doomsday.',
  },
];

export const ARMOR_SUBSYSTEMS: ArmorSubsystemDef[] = [
  {
    id: 'lidar_optics',
    nameRo: 'Senzori LiDAR & Vizor',
    nameEn: 'LiDAR & Optic Visor',
    roleRo: 'Țintire Critică & Sortare',
    roleEn: 'Critical Target Lock',
    icon: '🎯',
    accentHex: '#22d3ee',
    baseShardCost: 2,
    costGrowth: 1.55,
    maxLevel: 15,
    csConceptRo: 'Algoritmi de Sortare & Binary Search',
    csConceptEn: 'Sorting Algorithms & Binary Search',
    effectSummaryRo: '+8% Șansă Critică / nivel & +0.4x Multiplicator Crit',
    effectSummaryEn: '+8% Crit Chance weight & +0.4x Crit Power per level',
  },
  {
    id: 'flight_thrusters',
    nameRo: 'Propulsoare Hipersonice I/O',
    nameEn: 'Hypersonic Flight Thrusters',
    roleRo: 'Putere Manuală pe Click',
    roleEn: 'Reactor Tap Overpressure',
    icon: '🚀',
    accentHex: '#f59e0b',
    baseShardCost: 2,
    costGrowth: 1.55,
    maxLevel: 15,
    csConceptRo: 'Pipelining CPU & Rutare TCP Rapidă',
    csConceptEn: 'CPU Pipelining & Fast TCP Routing',
    effectSummaryRo: '+45% FLOPS pe fiecare click în reactor / nivel',
    effectSummaryEn: '+45% Click FLOPS power per level',
  },
  {
    id: 'tactical_ai',
    nameRo: 'Co-Pilot AI (A.E.G.I.S.)',
    nameEn: 'Tactical AI Co-Pilot (A.E.G.I.S.)',
    roleRo: 'Randament Boți & Predicție',
    roleEn: 'Autonomous Fleet Amplification',
    icon: '🧠',
    accentHex: '#a855f7',
    baseShardCost: 3,
    costGrowth: 1.6,
    maxLevel: 15,
    csConceptRo: 'Machine Learning & Rețele Neuronale',
    csConceptEn: 'Machine Learning & Neural Networks',
    effectSummaryRo: '+35% FLOPS/s de la toate unitățile & Boții / nivel',
    effectSummaryEn: '+35% FPS across all Hardware, Bots & Cloud / level',
  },
  {
    id: 'quantum_shield',
    nameRo: 'Scut Energetic Cuantic',
    nameEn: 'Quantum Energy Shield',
    roleRo: 'Criptografie & Firewall',
    roleEn: 'Lattice Cryptography Defense',
    icon: '🛡️',
    accentHex: '#10b981',
    baseShardCost: 3,
    costGrowth: 1.6,
    maxLevel: 15,
    csConceptRo: 'Criptografie SHA-256 & Chei 256-bit',
    csConceptEn: 'SHA-256 Hashing & 256-bit Encryption',
    effectSummaryRo: '-5% Overheat, +25% Daune Boss & +15% Câștig Offline / nivel',
    effectSummaryEn: '-5% Overheat rate, +25% Boss DMG & +15% Offline yield / lv',
  },
];

export const CS_TECH_NODES: CsTechNodeDef[] = [
  // LiDAR
  {
    id: 'tech_quicksort',
    subsystemId: 'lidar_optics',
    nameRo: 'QuickSort O(n log n)',
    nameEn: 'QuickSort Targeter O(n log n)',
    icon: '📊',
    csTopicRo: 'Algoritmi de Sortare',
    csTopicEn: 'Sorting Algorithms',
    baseCost: 80,
    costGrowth: 1.75,
    maxLevel: 10,
    clickFlatBonus: 8,
    clickMultPct: 0.12,
    fpsMultPct: 0,
    critChanceBonus: 0.025,
    critMultBonus: 0.25,
    heatShieldBonus: 0,
    descRo: 'Sortează pachetele prioritare de 10x mai repede pentru lovituri critice.',
    descEn: 'Prioritizes anomaly vectors cleanly for higher critical strikes.',
  },
  {
    id: 'tech_binary_search',
    subsystemId: 'lidar_optics',
    nameRo: 'Căutare Binară O(log n)',
    nameEn: 'Binary Search Scanner O(log n)',
    icon: '🔍',
    csTopicRo: 'Divide et Impera',
    csTopicEn: 'Divide & Conquer',
    baseCost: 1400,
    costGrowth: 1.85,
    maxLevel: 10,
    clickFlatBonus: 65,
    clickMultPct: 0.18,
    fpsMultPct: 0.05,
    critChanceBonus: 0.03,
    critMultBonus: 0.35,
    heatShieldBonus: 0,
    descRo: 'Localizează punctul slab al virusului Doomsday în câțiva pași logaritmici.',
    descEn: 'Pinpoints Doomsday boss weakpoints in logarithmic steps.',
  },
  {
    id: 'tech_dma_bus',
    subsystemId: 'flight_thrusters',
    nameRo: 'Magistrală DMA & Interrupts',
    nameEn: 'DMA High-Speed Bus',
    icon: '⚡',
    csTopicRo: 'Arhitectura PC',
    csTopicEn: 'PC Architecture',
    baseCost: 120,
    costGrowth: 1.78,
    maxLevel: 12,
    clickFlatBonus: 20,
    clickMultPct: 0.2,
    fpsMultPct: 0.04,
    critChanceBonus: 0,
    critMultBonus: 0,
    heatShieldBonus: 0,
    descRo: 'Transferă FLOPS direct din memoria RAM fără a bloca procesorul.',
    descEn: 'Streams direct memory payloads bypassing CPU wait bottlenecks.',
  },
  {
    id: 'tech_async_pipeline',
    subsystemId: 'flight_thrusters',
    nameRo: 'Pipeline Asincron Multi-Thread',
    nameEn: 'Async Multi-Thread Loop',
    icon: '🔁',
    csTopicRo: 'Programare Concurentă',
    csTopicEn: 'Concurrent Loops',
    baseCost: 4800,
    costGrowth: 1.9,
    maxLevel: 10,
    clickFlatBonus: 420,
    clickMultPct: 0.25,
    fpsMultPct: 0.12,
    critChanceBonus: 0.015,
    critMultBonus: 0.2,
    heatShieldBonus: 0,
    descRo: 'Fiecare click declanșează micro-taskuri paralele în reactor.',
    descEn: 'Each manual reactor pulse spawns parallel compute coroutines.',
  },
  {
    id: 'tech_ml_weights',
    subsystemId: 'tactical_ai',
    nameRo: 'Rețea Neurală & Greutăți AI',
    nameEn: 'Neural Network Pruning',
    icon: '🕸️',
    csTopicRo: 'Machine Learning',
    csTopicEn: 'Machine Learning',
    baseCost: 900,
    costGrowth: 1.85,
    maxLevel: 10,
    clickFlatBonus: 0,
    clickMultPct: 0.08,
    fpsMultPct: 0.22,
    critChanceBonus: 0.01,
    critMultBonus: 0.15,
    heatShieldBonus: 0,
    descRo: 'Antrenează boții Hero Legion să optimizeze automat rutarea FLOPS.',
    descEn: 'Trains autonomous Hero Legion bots for adaptive FLOPS routing.',
  },
  {
    id: 'tech_predictive_heuristics',
    subsystemId: 'tactical_ai',
    nameRo: 'Euristică Predictivă Zero-Day',
    nameEn: 'Zero-Day Threat Prediction',
    icon: '👁️',
    csTopicRo: 'Inteligență Artificială',
    csTopicEn: 'AI Heuristics',
    baseCost: 18500,
    costGrowth: 1.95,
    maxLevel: 8,
    clickFlatBonus: 1200,
    clickMultPct: 0.15,
    fpsMultPct: 0.28,
    critChanceBonus: 0.02,
    critMultBonus: 0.4,
    heatShieldBonus: 0.04,
    descRo: 'Anticipează atacurile DDoS și mărește puterea întregului cluster.',
    descEn: 'Anticipates incoming DDoS vectors and amplifies cluster output.',
  },
  {
    id: 'tech_aes256_firewall',
    subsystemId: 'quantum_shield',
    nameRo: 'Criptare AES-256 & TLS 1.3',
    nameEn: 'AES-256 & TLS 1.3 Handshake',
    icon: '🔐',
    csTopicRo: 'Criptografie Aplicată',
    csTopicEn: 'Applied Cryptography',
    baseCost: 650,
    costGrowth: 1.8,
    maxLevel: 10,
    clickFlatBonus: 15,
    clickMultPct: 0.1,
    fpsMultPct: 0.12,
    critChanceBonus: 0,
    critMultBonus: 0,
    heatShieldBonus: 0.06,
    descRo: 'Criptează canalele între universuri și stabilizează temperatura.',
    descEn: 'Encrypts multiverse uplinks and cuts thermal spike velocity.',
  },
  {
    id: 'tech_quantum_lattice',
    subsystemId: 'quantum_shield',
    nameRo: 'Criptografie Post-Cuantică',
    nameEn: 'Post-Quantum Lattice Keys',
    icon: '💎',
    csTopicRo: 'Securitate Cuantică',
    csTopicEn: 'Post-Quantum Security',
    baseCost: 52000,
    costGrowth: 2.0,
    maxLevel: 8,
    clickFlatBonus: 3200,
    clickMultPct: 0.2,
    fpsMultPct: 0.3,
    critChanceBonus: 0.025,
    critMultBonus: 0.5,
    heatShieldBonus: 0.08,
    descRo: 'Chei matematice invulnerabile chiar și în fața calculului cuantic Doomsday.',
    descEn: 'Lattice encryption resilient against Doomsday quantum decryption.',
  },
];

export const MULTIVERSE_SECTORS: MultiverseSectorDef[] = [
  {
    id: 'sector_alpha',
    index: 0,
    nameRo: 'Sector 01: Laboratorul Core',
    nameEn: 'Sector 01: Stark-Grade Lab',
    bossNameRo: 'Troianul Latveria v1',
    bossNameEn: 'Latveria Trojan v1',
    csThemeRo: 'Cod Binar & Arhitectura CPU',
    csThemeEn: 'Binary Code & CPU Architecture',
    sectorGoalFlops: 450,
    bossBaseHp: 600,
    flopsMult: 1,
    shardReward: 2,
    accentHex: '#22d3ee',
  },
  {
    id: 'sector_beta',
    index: 1,
    nameRo: 'Sector 02: Rețeaua Subterană',
    nameEn: 'Sector 02: Underground Fiber Hub',
    bossNameRo: 'Viermele Bot-Hydra',
    bossNameEn: 'Bot-Hydra Network Worm',
    csThemeRo: 'Porți Logice AND / OR / XOR',
    csThemeEn: 'Boolean Logic Gates',
    sectorGoalFlops: 3800,
    bossBaseHp: 2200,
    flopsMult: 2.2,
    shardReward: 3,
    accentHex: '#10b981',
  },
  {
    id: 'sector_gamma',
    index: 2,
    nameRo: 'Sector 03: Citadela Firewall',
    nameEn: 'Sector 03: Firewall Citadel',
    bossNameRo: 'Flooder DDoS Alpha',
    bossNameEn: 'DDoS Packet Flooder',
    csThemeRo: 'Protocoale IP, Porturi & DNS',
    csThemeEn: 'IP Routing, Ports & DNS',
    sectorGoalFlops: 32000,
    bossBaseHp: 9500,
    flopsMult: 5.5,
    shardReward: 4,
    accentHex: '#38bdf8',
  },
  {
    id: 'sector_delta',
    index: 3,
    nameRo: 'Sector 04: Buncărul Criptografic',
    nameEn: 'Sector 04: Cryptographic Vault',
    bossNameRo: 'Decriptorul Smarald',
    bossNameEn: 'Emerald Key Breaker',
    csThemeRo: 'Criptare SHA-256 & AES',
    csThemeEn: 'SHA-256 & AES Cryptography',
    sectorGoalFlops: 260000,
    bossBaseHp: 45000,
    flopsMult: 14,
    shardReward: 5,
    accentHex: '#a855f7',
  },
  {
    id: 'sector_epsilon',
    index: 4,
    nameRo: 'Sector 05: Orbita Sateliților',
    nameEn: 'Sector 05: Low-Orbit Grid',
    bossNameRo: 'Sentinelul Latverian MK-IV',
    bossNameEn: 'Latverian Sentinel MK-IV',
    csThemeRo: 'Algoritmi de Sortare & Grafuri',
    csThemeEn: 'Sorting & Graph Traversal',
    sectorGoalFlops: 2400000,
    bossBaseHp: 220000,
    flopsMult: 38,
    shardReward: 7,
    accentHex: '#f59e0b',
  },
  {
    id: 'sector_zeta',
    index: 5,
    nameRo: 'Sector 06: Centrul Neural AI',
    nameEn: 'Sector 06: Neural AI Core',
    bossNameRo: 'Protocolul Rogue Perceptron',
    bossNameEn: 'Rogue Perceptron Overmind',
    csThemeRo: 'Machine Learning & Tensori',
    csThemeEn: 'Machine Learning & Tensors',
    sectorGoalFlops: 24000000,
    bossBaseHp: 1150000,
    flopsMult: 95,
    shardReward: 9,
    accentHex: '#ec4899',
  },
  {
    id: 'sector_eta',
    index: 6,
    nameRo: 'Sector 07: Rețeaua 6G Globală',
    nameEn: 'Sector 07: 6G Mesh Nexus',
    bossNameRo: 'Interceptorul Zero-Day',
    bossNameEn: 'Zero-Day Interceptor',
    csThemeRo: 'Securitate Cloud & Linux',
    csThemeEn: 'Cloud Security & Linux',
    sectorGoalFlops: 250000000,
    bossBaseHp: 6200000,
    flopsMult: 260,
    shardReward: 12,
    accentHex: '#14b8a6',
  },
  {
    id: 'sector_omega',
    index: 7,
    nameRo: 'Sector 08: Nucleul Doomsday',
    nameEn: 'Sector 08: Multiverse Doomsday Nexus',
    bossNameRo: 'Arhitectul Doomsday (Virus Suprem)',
    bossNameEn: 'Doomsday Overlord Virus',
    csThemeRo: 'Calcul Cuantic & Securitate Totală',
    csThemeEn: 'Quantum Compute & Full Defense',
    sectorGoalFlops: 3200000000,
    bossBaseHp: 38000000,
    flopsMult: 750,
    shardReward: 18,
    accentHex: '#10b981',
  },
];

export const TERMINAL_STRIKE_CHALLENGES: TerminalCommandChallenge[] = [
  {
    id: 'term_kill_proc',
    symptomRo: 'Procesul malefic `doom_miner.exe` (PID 4096) consumă 99% CPU! Oprește-l forțat instant:',
    symptomEn: 'Rogue process `doom_miner.exe` (PID 4096) is locking 99% CPU! Terminate it immediately:',
    threatType: 'ROGUE PROCESS',
    options: [
      { cmd: 'kill -9 4096', descRo: 'Trimite semnal SIGKILL forțat', descEn: 'Force immediate SIGKILL' },
      { cmd: 'ls -la /tmp', descRo: 'Listează fișierele temporare', descEn: 'List temp folder' },
      { cmd: 'ping 127.0.0.1', descRo: 'Testează placa de rețea locală', descEn: 'Test loopback' },
    ],
    correctIdx: 0,
    explainRo: '`kill -9 <PID>` trimite semnalul SIGKILL și oprește instant procesul malefic.',
    explainEn: '`kill -9 <PID>` dispatches SIGKILL for instant process termination.',
  },
  {
    id: 'term_iptables_drop',
    symptomRo: 'Atac DDoS masiv din IP-ul `198.51.100.77` pe Firewall! Blochează toate pachetele de intrare:',
    symptomEn: 'Massive DDoS flood detected from `198.51.100.77`! Drop all inbound packets from that IP:',
    threatType: 'DDoS FLOOD',
    options: [
      { cmd: 'mkdir firewall_log', descRo: 'Creează un folder gol', descEn: 'Create empty folder' },
      { cmd: 'sudo iptables -A INPUT -s 198.51.100.77 -j DROP', descRo: 'Respinge pachetele sursei', descEn: 'Drop source packets' },
      { cmd: 'cat /etc/hostname', descRo: 'Afișează numele calculatorului', descEn: 'Show host name' },
    ],
    correctIdx: 1,
    explainRo: 'Regula `iptables -A INPUT ... -j DROP` aruncă automat traficul malițios la intrarea în Firewall.',
    explainEn: '`iptables -A INPUT ... -j DROP` drops malicious inbound packets at the kernel firewall.',
  },
  {
    id: 'term_chmod_key',
    symptomRo: 'Cheia privată a armurii `shield_key.pem` este vizibilă public! Restricționează accesul doar pentru proprietar:',
    symptomEn: 'Armor key `shield_key.pem` has world-read permissions! Lock it strictly to owner read/write:',
    threatType: 'EXPOSED SECRET',
    options: [
      { cmd: 'chmod 777 shield_key.pem', descRo: 'Oferă acces tuturor (periculos)', descEn: 'Allow everyone (unsafe)' },
      { cmd: 'echo "unlocked" > key', descRo: 'Scrie text într-un fișier', descEn: 'Write text file' },
      { cmd: 'chmod 600 shield_key.pem', descRo: 'Citire/scriere doar proprietar', descEn: 'Owner read/write only' },
    ],
    correctIdx: 2,
    explainRo: '`chmod 600` permite citirea și scrierea exclusiv proprietarului (6 = 4+2, 0, 0).',
    explainEn: '`chmod 600` restricts access exclusively to the file owner (6 = r+w, 0, 0).',
  },
  {
    id: 'term_sha256_verify',
    symptomRo: 'Actualizarea BIOS pentru Reactor poate fi falsificată! Verifică integritatea fișierului `core_update.bin`:',
    symptomEn: 'A multiverse firmware patch arrived! Verify the cryptographic SHA-256 checksum of `core_update.bin`:',
    threatType: 'TAMPER CHECK',
    options: [
      { cmd: 'sha256sum core_update.bin', descRo: 'Calculează amprenta criptografică', descEn: 'Compute SHA-256 digest' },
      { cmd: 'rm -rf /boot', descRo: 'Șterge partiția de pornire!', descEn: 'Erase boot folder!' },
      { cmd: 'date +%s', descRo: 'Afișează timestamp-ul curent', descEn: 'Show epoch timestamp' },
    ],
    correctIdx: 0,
    explainRo: '`sha256sum` verifică dacă fișierul a fost modificat chiar și cu 1 singur bit.',
    explainEn: '`sha256sum` verifies integrity; flipping even 1 bit alters the entire hash.',
  },
  {
    id: 'term_netstat_ports',
    symptomRo: 'Un backdoor ascultă ascuns pe un port TCP deschis! Inspectează toate porturile în ascultare:',
    symptomEn: 'A hidden Doomsday backdoor opened a socket! List all listening TCP/UDP network ports:',
    threatType: 'OPEN BACKDOOR',
    options: [
      { cmd: 'ss -tulnp', descRo: 'Afișează porturile TCP/UDP active', descEn: 'Inspect listening sockets' },
      { cmd: 'clear && history', descRo: 'Șterge ecranul terminalului', descEn: 'Clear terminal display' },
      { cmd: 'whoami', descRo: 'Afișează utilizatorul logat', descEn: 'Print username' },
    ],
    correctIdx: 0,
    explainRo: '`ss -tulnp` arată rapid toate porturile TCP/UDP deschise și procesele care ascultă pe ele.',
    explainEn: '`ss -tulnp` reveals active listening TCP/UDP sockets and owning PIDs.',
  },
];

export const PRESTIGE_PERKS: PrestigePerkDef[] = [
  {
    id: 'perk_multiverse_core',
    nameRo: 'Reactor Cuantic Infinit',
    nameEn: 'Infinity Core Harmonics',
    icon: '⚛️',
    baseCost: 1,
    maxLevel: 10,
    descRo: '+35% Putere Click și FLOPS/sec permanent în fiecare univers nou.',
    descEn: '+35% Global Click & FPS multiplier across all universes.',
  },
  {
    id: 'perk_quantum_boot',
    nameRo: 'Fast-Boot Hardware',
    nameEn: 'Zero-Latency Cold Boot',
    icon: '🚀',
    baseCost: 1,
    maxLevel: 8,
    descRo: 'Pornești fiecare Multiverse Reset cu FLOPS de start și +15% reducere la unități.',
    descEn: 'Start resets with bonus FLOPS and -6% Compute Unit cost per level.',
  },
  {
    id: 'perk_auto_pulse',
    nameRo: 'Auto-Tapper Neural',
    nameEn: 'Neural Auto-Pulse',
    icon: '🤖',
    baseCost: 2,
    maxLevel: 6,
    descRo: 'A.E.G.I.S. apasă singur reactorul automat de mai multe ori pe secundă.',
    descEn: 'A.E.G.I.S. automatically triggers extra reactor pulses per second.',
  },
  {
    id: 'perk_shard_magnet',
    nameRo: 'Extractor de Shards',
    nameEn: 'Dimensional Shard Harvester',
    icon: '💎',
    baseCost: 2,
    maxLevel: 8,
    descRo: '+1 Shard extra la fiecare Boss înfrânt sau Breșă reparată.',
    descEn: '+1 bonus Infinity Shard from Boss victories & Breach streaks.',
  },
];

export const DOOMSDAY_ACHIEVEMENTS: DoomsdayAchievementDef[] = [
  {
    id: 'ach_first_spark',
    nameRo: 'Prima Scânteie Cuantică',
    nameEn: 'First Reactor Spark',
    icon: '⚡',
    bonusPct: 5,
    descRo: 'Atinge 25 de click-uri manuale în Reactor.',
    descEn: 'Reach 25 manual taps on the Reactor Core.',
  },
  {
    id: 'ach_hardware_architect',
    nameRo: 'Arhitect Hardware',
    nameEn: 'Hardware Architect',
    icon: '🖥️',
    bonusPct: 8,
    descRo: 'Deține 25 de unități de calcul (CPU/GPU/Boți/Cloud).',
    descEn: 'Own 25 total Compute Units across all tiers.',
  },
  {
    id: 'ach_firewall_guardian',
    nameRo: 'Gardianul Multiversului',
    nameEn: 'Multiverse Guardian',
    icon: '🟢',
    bonusPct: 10,
    descRo: 'Închide 5 Breșe Dimensionale înainte de saturație.',
    descEn: 'Patch 5 Dimensional Breaches before corruption hits 100%.',
  },
  {
    id: 'ach_boss_slayer',
    nameRo: 'Distrugătorul de Viruși',
    nameEn: 'Doomsday Virus Slayer',
    icon: '👑',
    bonusPct: 12,
    descRo: 'Înfrânge 3 Boși Doomsday Virus.',
    descEn: 'Defeat 3 Doomsday Virus Bosses.',
  },
  {
    id: 'ach_terminal_ninja',
    nameRo: 'Maestru Terminal Linux',
    nameEn: 'Terminal Command Master',
    icon: '💻',
    bonusPct: 12,
    descRo: 'Execută 5 contraatacuri valide din Terminal pe Boși.',
    descEn: 'Execute 5 critical Linux Terminal counter-strikes.',
  },
  {
    id: 'ach_binary_wizard',
    nameRo: 'Magician Binar & Logic',
    nameEn: 'Binary & Logic Engineer',
    icon: '🔢',
    bonusPct: 12,
    descRo: 'Rezolvă 4 puzzle-uri de System Overheat / DDoS.',
    descEn: 'Solve 4 System Overheat Binary/Logic puzzles.',
  },
  {
    id: 'ach_armor_forge',
    nameRo: 'Armură Hero-Tech Activă',
    nameEn: 'Hero-Tech Armor Forged',
    icon: '🦾',
    bonusPct: 15,
    descRo: 'Ridică toate cele 4 module ale Armurii cel puțin la Nivelul 2.',
    descEn: 'Upgrade all 4 Armor Subsystems to Level 2+.',
  },
  {
    id: 'ach_multiverse_explorer',
    nameRo: 'Călător Multivers',
    nameEn: 'Multiverse Reset Explorer',
    icon: '🌀',
    bonusPct: 20,
    descRo: 'Activează primul Multiverse Reset (Prestige).',
    descEn: 'Trigger your first Multiverse Reset (Prestige).',
  },
];

export function generateOverheatPuzzle(): OverheatPuzzle {
  if (Math.random() < 0.55) {
    const bits = Math.random() < 0.5 ? 4 : 5;
    const maxVal = (1 << bits) - 1;
    const targetDecimal = Math.max(3, Math.floor(Math.random() * (maxVal - 1)) + 2);
    return {
      kind: 'binary',
      bits,
      targetDecimal,
    };
  }
  const presets: LogicGateCircuitPuzzle[] = [
    {
      kind: 'logic',
      gate1: 'AND',
      gate2: 'OR',
      outGate: 'AND',
      targetOut: 1,
      hintRo: 'Ambele intrări în poarta finală AND trebuie să fie 1.',
      hintEn: 'Both inputs into the final AND gate must equal 1.',
    },
    {
      kind: 'logic',
      gate1: 'XOR',
      gate2: 'AND',
      outGate: 'AND',
      targetOut: 1,
      hintRo: 'XOR dă 1 când A și B sunt diferite; AND dă 1 doar când B și C sunt 1.',
      hintEn: 'XOR outputs 1 when A ≠ B; final AND needs both branches = 1.',
    },
    {
      kind: 'logic',
      gate1: 'AND',
      gate2: 'OR',
      outGate: 'XOR',
      targetOut: 1,
      hintRo: 'XOR final returnează 1 când cele două ramuri au valori diferite.',
      hintEn: 'Final XOR outputs 1 when the two branch outputs differ.',
    },
  ];
  return presets[Math.floor(Math.random() * presets.length)];
}

export function evalGate(gate: 'AND' | 'OR' | 'XOR' | 'NAND', a: 0 | 1, b: 0 | 1): 0 | 1 {
  if (gate === 'AND') return a && b ? 1 : 0;
  if (gate === 'OR') return a || b ? 1 : 0;
  if (gate === 'XOR') return a !== b ? 1 : 0;
  return a && b ? 0 : 1;
}

export function formatFlops(n: number): string {
  if (!Number.isFinite(n) || n < 0) return '0';
  if (n < 1000) return Math.floor(n).toLocaleString('en-US');
  const suffixes = ['', 'K', 'M', 'B', 'T', 'Qa', 'Qi', 'Sx', 'Sp'];
  const tier = Math.min(suffixes.length - 1, Math.floor(Math.log10(n) / 3));
  const scaled = n / Math.pow(1000, tier);
  return `${scaled >= 100 ? scaled.toFixed(0) : scaled >= 10 ? scaled.toFixed(1) : scaled.toFixed(2)}${suffixes[tier]}`;
}

export function getUnitSingleCost(unit: ComputeUnitDef, owned: number, discountPct: number): number {
  const raw = unit.baseCost * Math.pow(unit.costGrowth, owned);
  return Math.max(10, Math.floor(raw * Math.max(0.4, 1 - discountPct)));
}

export function getUnitBulkCost(
  unit: ComputeUnitDef,
  owned: number,
  count: number,
  discountPct: number
): number {
  let total = 0;
  for (let i = 0; i < count; i++) {
    total += getUnitSingleCost(unit, owned + i, discountPct);
  }
  return total;
}

export function getUnitMilestoneMult(owned: number): number {
  let mult = 1;
  if (owned >= 10) mult *= 2;
  if (owned >= 25) mult *= 2;
  if (owned >= 50) mult *= 2.5;
  if (owned >= 100) mult *= 3;
  return mult;
}

export function getArmorUpgradeCost(sub: ArmorSubsystemDef, level: number): number {
  return Math.max(1, Math.ceil(sub.baseShardCost * Math.pow(sub.costGrowth, level)));
}

export function getTechNodeCost(node: CsTechNodeDef, level: number): number {
  return Math.max(25, Math.floor(node.baseCost * Math.pow(node.costGrowth, level)));
}

/**
 * Fair Arcade Rank Score (0..6000 raw -> normalized at 0.5x to max 3000 XP on leaderboard).
 * Big thrilling FLOPS numbers stay inside the game while total ArkyEdu XP stays 100% fair!
 */
export function computeDoomsdayRankScore(
  save: Pick<
    DoomsdayCloudSave,
    | 'highestSectorIdx'
    | 'bossesDefeated'
    | 'puzzlesSolved'
    | 'breachesPatched'
    | 'terminalStrikes'
    | 'unitCounts'
    | 'techTreeLevels'
    | 'armorLevels'
    | 'unlockedAchievements'
    | 'prestigeCount'
    | 'lifetimeFlops'
  >
): number {
  const sectorPts = Math.min(8, Math.max(0, save.highestSectorIdx)) * 210; // up to 1,680
  const bossPts = Math.min(960, (save.bossesDefeated || 0) * 60);
  const puzzlePts = Math.min(800, (save.puzzlesSolved || 0) * 65);
  const breachPts = Math.min(480, (save.breachesPatched || 0) * 24);
  const termPts = Math.min(450, (save.terminalStrikes || 0) * 45);

  const unitsSum = Object.values(save.unitCounts || {}).reduce((acc, v) => acc + (v || 0), 0);
  const techSum = Object.values(save.techTreeLevels || {}).reduce((acc, v) => acc + (v || 0), 0);
  const armorSum = Object.values(save.armorLevels || {}).reduce((acc, v) => acc + (v || 0), 0);
  const infraPts = Math.min(680, Math.floor((unitsSum + techSum * 2 + armorSum * 4) * 2.1));

  const achPts = Math.min(400, (save.unlockedAchievements?.length || 0) * 50);
  const prestigePts = Math.min(3, save.prestigeCount || 0) * 250; // up to 750
  const flopsLogPts = Math.min(
    450,
    Math.floor(Math.log10(Math.max(1, save.lifetimeFlops || 1)) * 32)
  );

  return Math.min(
    6000,
    Math.round(sectorPts + bossPts + puzzlePts + breachPts + termPts + infraPts + achPts + prestigePts + flopsLogPts)
  );
}

export function createInitialDoomsdaySave(): DoomsdayCloudSave {
  return {
    version: 1,
    flops: 0,
    lifetimeFlops: 0,
    shards: 2,
    infinityFragments: 0,
    prestigeCount: 0,
    currentSectorIdx: 0,
    highestSectorIdx: 0,
    sectorProgress: 0,
    bossesDefeated: 0,
    puzzlesSolved: 0,
    breachesPatched: 0,
    terminalStrikes: 0,
    totalClicks: 0,
    unitCounts: {},
    techTreeLevels: {},
    armorLevels: {},
    prestigePerks: {},
    unlockedAchievements: [],
    rankScore: 0,
    lastSavedAt: Date.now(),
  };
}
