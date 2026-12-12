import { ViceClickerCloudSave } from '../types';

export interface SyndicateDistrict {
  id: string;
  level: number;
  regionRo: string;
  regionEn: string;
  opNameRo: string;
  opNameEn: string;
  techFocusRo: string;
  techFocusEn: string;
  vaultHp: number;
  cashMultiplier: number;
  shardReward: number;
  accentHex: string;
  glowClass: string;
  bossTitleRo: string;
  bossTitleEn: string;
}

export interface BotnetRigDef {
  id: string;
  nameRo: string;
  nameEn: string;
  icon: string;
  baseCost: number;
  costGrowth: number;
  baseDps: number;
  unlockLevel: number;
  descRo: string;
  descEn: string;
}

export interface ClickTechDef {
  id: string;
  nameRo: string;
  nameEn: string;
  icon: string;
  baseCost: number;
  costGrowth: number;
  clickFlat: number;
  clickPct: number;
  critChanceBonus: number; // e.g. 0.02 = +2%
  critMultBonus: number;   // e.g. 0.25 = +0.25x
  heatControlBonus: number;
  maxLevel: number;
  descRo: string;
  descEn: string;
}

export interface CrewOperativeDef {
  id: string;
  name: string;
  roleRo: string;
  roleEn: string;
  icon: string;
  accent: string;
  baseShardCost: number;
  costGrowth: number;
  maxLevel: number;
  perkSummaryRo: string;
  perkSummaryEn: string;
}

export interface TechVehicleDef {
  id: string;
  nameRo: string;
  nameEn: string;
  icon: string;
  cashCost: number;
  shardCost: number;
  dpsMultBonus: number;
  clickMultBonus: number;
  offlineBonus: number;
  descRo: string;
  descEn: string;
}

export interface PrestigePerkDef {
  id: string;
  nameRo: string;
  nameEn: string;
  icon: string;
  baseTokenCost: number;
  maxLevel: number;
  descRo: string;
  descEn: string;
}

export interface ClickerAchievementDef {
  id: string;
  nameRo: string;
  nameEn: string;
  icon: string;
  bonusDescRo: string;
  bonusDescEn: string;
  globalBonusPct: number;
}

export interface TechHeistQuestion {
  id: string;
  topicRo: string;
  topicEn: string;
  promptRo: string;
  promptEn: string;
  codeSnippet?: string;
  optionsRo: string[];
  optionsEn: string[];
  correctIdx: number;
  explainRo: string;
  explainEn: string;
}

export const SYNDICATE_DISTRICTS: SyndicateDistrict[] = [
  {
    id: 'ocean_beach_wifi',
    level: 1,
    regionRo: 'Ocean Beach',
    regionEn: 'Ocean Beach',
    opNameRo: 'Nodul Wi-Fi Ocean Drive',
    opNameEn: 'Ocean Drive Wi-Fi Node',
    techFocusRo: 'Rețele Wi-Fi & Parole Sigure',
    techFocusEn: 'Wi-Fi Networks & Strong Passwords',
    vaultHp: 250,
    cashMultiplier: 1,
    shardReward: 2,
    accentHex: '#ec4899',
    glowClass: 'from-pink-500/20 to-cyan-500/15',
    bossTitleRo: 'Router Public Necriptat',
    bossTitleEn: 'Unencrypted Café Router',
  },
  {
    id: 'vice_beach_strip',
    level: 2,
    regionRo: 'Vice Beach',
    regionEn: 'Vice Beach',
    opNameRo: 'Rețeaua Neon Boardwalk',
    opNameEn: 'Neon Boardwalk Grid',
    techFocusRo: 'Anti-Phishing & Linkuri HTTPS',
    techFocusEn: 'Anti-Phishing & HTTPS Links',
    vaultHp: 1800,
    cashMultiplier: 2.8,
    shardReward: 3,
    accentHex: '#f472b6',
    glowClass: 'from-fuchsia-500/20 to-amber-500/15',
    bossTitleRo: 'Server Kiosk Art-Deco',
    bossTitleEn: 'Art-Deco Kiosk Mainframe',
  },
  {
    id: 'leonida_keys_reef',
    level: 3,
    regionRo: 'Leonida Keys',
    regionEn: 'Leonida Keys',
    opNameRo: 'Cablul Submarin Keys',
    opNameEn: 'Keys Subsea Fiber Splice',
    techFocusRo: 'Fibră Optică & Pachete Binare',
    techFocusEn: 'Fiber Optics & Binary Packets',
    vaultHp: 12500,
    cashMultiplier: 7.5,
    shardReward: 4,
    accentHex: '#22d3ee',
    glowClass: 'from-cyan-500/20 to-teal-500/15',
    bossTitleRo: 'Switch Submarin de Bază',
    bossTitleEn: 'Subsea Optical Switch',
  },
  {
    id: 'grassrivers_relay',
    level: 4,
    regionRo: 'Grassrivers',
    regionEn: 'Grassrivers',
    opNameRo: 'Releul Darknet Mlaștină',
    opNameEn: 'Grassrivers Swamp Relay',
    techFocusRo: 'Porți Logice & Criptare XOR',
    techFocusEn: 'Logic Gates & XOR Encryption',
    vaultHp: 85000,
    cashMultiplier: 20,
    shardReward: 6,
    accentHex: '#10b981',
    glowClass: 'from-emerald-500/20 to-cyan-500/15',
    bossTitleRo: 'Turnul Camuflat Airboat',
    bossTitleEn: 'Stealth Airboat Beacon',
  },
  {
    id: 'port_gellhorn_cargo',
    level: 5,
    regionRo: 'Port Gellhorn',
    regionEn: 'Port Gellhorn',
    opNameRo: 'Terminalul Cargo TCP/IP',
    opNameEn: 'Cargo TCP/IP Terminal',
    techFocusRo: 'Porturi Rețea & Firewall',
    techFocusEn: 'Network Ports & Firewalls',
    vaultHp: 620000,
    cashMultiplier: 55,
    shardReward: 8,
    accentHex: '#f59e0b',
    glowClass: 'from-amber-500/20 to-orange-500/15',
    bossTitleRo: 'Firewall-ul Macaralelor',
    bossTitleEn: 'Harbor Crane Firewall',
  },
  {
    id: 'port_gellhorn_customs',
    level: 6,
    regionRo: 'Port Gellhorn',
    regionEn: 'Port Gellhorn',
    opNameRo: 'Baza de Date Vamă',
    opNameEn: 'Customs SQL Mainframe',
    techFocusRo: 'Interogări SQL & Baze de Date',
    techFocusEn: 'SQL Queries & Databases',
    vaultHp: 4800000,
    cashMultiplier: 150,
    shardReward: 10,
    accentHex: '#fb923c',
    glowClass: 'from-orange-500/20 to-rose-500/15',
    bossTitleRo: 'Clusterul Vamal SQL',
    bossTitleEn: 'Customs SQL Cluster',
  },
  {
    id: 'ambrosia_solar',
    level: 7,
    regionRo: 'Ambrosia',
    regionEn: 'Ambrosia',
    opNameRo: 'Rafinăria Solară IoT',
    opNameEn: 'Ambrosia Solar IoT Grid',
    techFocusRo: 'Senzori Arduino & SCADA',
    techFocusEn: 'Arduino Sensors & SCADA',
    vaultHp: 38000000,
    cashMultiplier: 420,
    shardReward: 13,
    accentHex: '#eab308',
    glowClass: 'from-yellow-500/20 to-amber-500/15',
    bossTitleRo: 'Centrala SCADA Ambrosia',
    bossTitleEn: 'Ambrosia SCADA Plant',
  },
  {
    id: 'ambrosia_reactor',
    level: 8,
    regionRo: 'Ambrosia',
    regionEn: 'Ambrosia',
    opNameRo: 'Nucleul Energetic C++',
    opNameEn: 'C++ Reactor Controller',
    techFocusRo: 'Algoritmi C++ & Memorie',
    techFocusEn: 'C++ Loops & Memory Control',
    vaultHp: 320000000,
    cashMultiplier: 1200,
    shardReward: 16,
    accentHex: '#ef4444',
    glowClass: 'from-rose-500/20 to-amber-500/15',
    bossTitleRo: 'Reactorul Industrial',
    bossTitleEn: 'Industrial Core Guard',
  },
  {
    id: 'kalaga_radio',
    level: 9,
    regionRo: 'Mount Kalaga',
    regionEn: 'Mount Kalaga',
    opNameRo: 'Observatorul Radio Kalaga',
    opNameEn: 'Kalaga Telemetry Dish',
    techFocusRo: 'Telemetrie & Hash-uri SHA',
    techFocusEn: 'Telemetry & Cryptographic Hash',
    vaultHp: 2800000000,
    cashMultiplier: 3600,
    shardReward: 20,
    accentHex: '#38bdf8',
    glowClass: 'from-sky-500/20 to-indigo-500/15',
    bossTitleRo: 'Antena Parabolică Kalaga',
    bossTitleEn: 'Kalaga Deep Dish Array',
  },
  {
    id: 'kalaga_orbital',
    level: 10,
    regionRo: 'Mount Kalaga',
    regionEn: 'Mount Kalaga',
    opNameRo: 'Matricea Orbitală AI',
    opNameEn: 'Orbital AI Satellite Link',
    techFocusRo: 'Rețele Neuronale & GPU',
    techFocusEn: 'Neural Nets & GPU Clusters',
    vaultHp: 26000000000,
    cashMultiplier: 11000,
    shardReward: 25,
    accentHex: '#818cf8',
    glowClass: 'from-indigo-500/20 to-violet-500/15',
    bossTitleRo: 'Satelitul AI Leonida-6',
    bossTitleEn: 'Leonida-6 AI Satellite',
  },
  {
    id: 'vice_downtown_bank',
    level: 11,
    regionRo: 'Vice City',
    regionEn: 'Vice City',
    opNameRo: 'Seiful Central Vice Bank',
    opNameEn: 'Vice Central Reserve Vault',
    techFocusRo: 'Criptografie RSA & Zero-Day',
    techFocusEn: 'RSA Cryptography & Zero-Day',
    vaultHp: 250000000000,
    cashMultiplier: 36000,
    shardReward: 32,
    accentHex: '#a855f7',
    glowClass: 'from-purple-500/20 to-pink-500/15',
    bossTitleRo: 'Seiful Biometric Vice Tower',
    bossTitleEn: 'Vice Tower Biometric Vault',
  },
  {
    id: 'leonida_quantum_citadel',
    level: 12,
    regionRo: 'Leonida Apex',
    regionEn: 'Leonida Apex',
    opNameRo: 'Citadela Cuantică Leonida',
    opNameEn: 'Leonida Quantum Citadel',
    techFocusRo: 'Qubiți, Securitate & Arhitectură',
    techFocusEn: 'Qubits, Security & Full Stack',
    vaultHp: 2500000000000,
    cashMultiplier: 120000,
    shardReward: 45,
    accentHex: '#14b8a6',
    glowClass: 'from-teal-500/20 to-fuchsia-500/20',
    bossTitleRo: 'Nucleul Suveran VCPD-AI',
    bossTitleEn: 'Sovereign VCPD-AI Core',
  },
];

export const BOTNET_RIGS: BotnetRigDef[] = [
  {
    id: 'burner_laptop',
    nameRo: 'Laptop Burner Linux',
    nameEn: 'Burner Linux Laptop',
    icon: '💻',
    baseCost: 25,
    costGrowth: 1.14,
    baseDps: 4,
    unlockLevel: 1,
    descRo: 'Script Python automat care scanează porturi deschise.',
    descEn: 'Automated Python script scanning open café ports.',
  },
  {
    id: 'ocean_fiber_tap',
    nameRo: 'Splitter Fibră Ocean Drive',
    nameEn: 'Ocean Drive Fiber Tap',
    icon: '🔌',
    baseCost: 190,
    costGrowth: 1.15,
    baseDps: 26,
    unlockLevel: 1,
    descRo: 'Interceptează pachete optice pe bulevardul neon.',
    descEn: 'Taps optical fiber bundles along Ocean Drive.',
  },
  {
    id: 'rtx_crypto_rig',
    nameRo: 'Rig GPU Overclocked',
    nameEn: 'Overclocked GPU Rig',
    icon: '🎮',
    baseCost: 1450,
    costGrowth: 1.15,
    baseDps: 165,
    unlockLevel: 2,
    descRo: 'Plăci grafice în paralel pentru decriptare SHA.',
    descEn: 'Parallel GPUs crunching SHA hash blocks nonstop.',
  },
  {
    id: 'airboat_relay',
    nameRo: 'Nod Relay Grassrivers',
    nameEn: 'Grassrivers Mesh Relay',
    icon: '🚤',
    baseCost: 11500,
    costGrowth: 1.15,
    baseDps: 980,
    unlockLevel: 3,
    descRo: 'Rețea mesh ascunsă prin canalele statului Leonida.',
    descEn: 'Camouflaged mesh network deep in the wetlands.',
  },
  {
    id: 'port_rack',
    nameRo: 'Server Blade Port Gellhorn',
    nameEn: 'Port Gellhorn Blade Rack',
    icon: '🖥️',
    baseCost: 92000,
    costGrowth: 1.16,
    baseDps: 6200,
    unlockLevel: 4,
    descRo: 'Rack-uri industriale în containere climatizate.',
    descEn: 'Containerized blade servers masked as port cargo.',
  },
  {
    id: 'subsea_backbone',
    nameRo: 'Magistrală Submarină T3',
    nameEn: 'Subsea T3 Backbone',
    icon: '🌊',
    baseCost: 780000,
    costGrowth: 1.16,
    baseDps: 42000,
    unlockLevel: 5,
    descRo: 'Banda trans-caraibiană de mare viteză.',
    descEn: 'High-bandwidth trans-coastal optical trunk line.',
  },
  {
    id: 'ambrosia_solar_farm',
    nameRo: 'Fermă Solară Cloud',
    nameEn: 'Ambrosia Solar Cloud',
    icon: '☀️',
    baseCost: 6800000,
    costGrowth: 1.16,
    baseDps: 295000,
    unlockLevel: 6,
    descRo: 'Datacenter alimentat solar 100% off-grid.',
    descEn: 'Zero-footprint solar datacenter off the VCPD grid.',
  },
  {
    id: 'kalaga_ai_cluster',
    nameRo: 'Cluster Neural Kalaga',
    nameEn: 'Kalaga Neural Cluster',
    icon: '🧠',
    baseCost: 62000000,
    costGrowth: 1.17,
    baseDps: 2150000,
    unlockLevel: 7,
    descRo: 'Agenți AI autonomi care optimizează rutarea pachetelor.',
    descEn: 'Autonomous neural agents routing syndicate traffic.',
  },
  {
    id: 'orbital_uplink',
    nameRo: 'Rețea Sateliți Leonida',
    nameEn: 'Leonida Orbital Uplink',
    icon: '🛰️',
    baseCost: 650000000,
    costGrowth: 1.17,
    baseDps: 17500000,
    unlockLevel: 8,
    descRo: 'Transmisie laser direct din orbita joasă.',
    descEn: 'Low-orbit laser telemetry covering all 6 districts.',
  },
  {
    id: 'quantum_dyson_core',
    nameRo: 'Nucleu Cuantic Vice',
    nameEn: 'Vice Quantum Core',
    icon: '⚛️',
    baseCost: 8500000000,
    costGrowth: 1.18,
    baseDps: 160000000,
    unlockLevel: 9,
    descRo: 'Supercomputer criogenic capabil să spargă orice cifru.',
    descEn: 'Cryogenic qubit array breaking any legacy cipher.',
  },
];

export const CLICK_TECH_UPGRADES: ClickTechDef[] = [
  {
    id: 'mech_switches',
    nameRo: 'Tastatură Mecanică Rapid-Fire',
    nameEn: 'Rapid-Fire Mechanical Rig',
    icon: '⌨️',
    baseCost: 40,
    costGrowth: 1.38,
    clickFlat: 6,
    clickPct: 0.12,
    critChanceBonus: 0,
    critMultBonus: 0,
    heatControlBonus: 0,
    maxLevel: 40,
    descRo: '+6 click de bază și +12% putere click per nivel.',
    descEn: '+6 base click & +12% click power per level.',
  },
  {
    id: 'zero_day_lens',
    nameRo: 'Scanner Zero-Day (Critic)',
    nameEn: 'Zero-Day Crit Scanner',
    icon: '🎯',
    baseCost: 220,
    costGrowth: 1.48,
    clickFlat: 15,
    clickPct: 0.08,
    critChanceBonus: 0.025,
    critMultBonus: 0.25,
    heatControlBonus: 0,
    maxLevel: 20,
    descRo: '+2.5% șansă Crit și +0.25x multiplicator Critic.',
    descEn: '+2.5% Crit Chance and +0.25x Crit multiplier.',
  },
  {
    id: 'binary_macro',
    nameRo: 'Motor Macro Binar C++',
    nameEn: 'C++ Binary Macro Engine',
    icon: '⚡',
    baseCost: 1800,
    costGrowth: 1.45,
    clickFlat: 120,
    clickPct: 0.25,
    critChanceBonus: 0.005,
    critMultBonus: 0.1,
    heatControlBonus: 0,
    maxLevel: 30,
    descRo: 'Compilare rapidă: +25% putere click compusă.',
    descEn: 'Compiled tap loops: +25% compounding click power.',
  },
  {
    id: 'stealth_routing',
    nameRo: 'Tunel VPN Anti-Urmărire',
    nameEn: 'Stealth VPN Heat Shield',
    icon: '🛡️',
    baseCost: 4500,
    costGrowth: 1.55,
    clickFlat: 80,
    clickPct: 0.1,
    critChanceBonus: 0,
    critMultBonus: 0,
    heatControlBonus: 0.08,
    maxLevel: 15,
    descRo: 'Încetinește alerta VCPD și crește recompensa la Counter-Hack.',
    descEn: 'Slows VCPD trace buildup and boosts Counter-Hack payout.',
  },
  {
    id: 'laser_bus',
    nameRo: 'Magistrală Optică 800Gbps',
    nameEn: '800Gbps Optical Tap Bus',
    icon: '🌈',
    baseCost: 45000,
    costGrowth: 1.5,
    clickFlat: 1600,
    clickPct: 0.35,
    critChanceBonus: 0.01,
    critMultBonus: 0.2,
    heatControlBonus: 0,
    maxLevel: 25,
    descRo: 'Injectează explozii masive de date per click.',
    descEn: 'Injects massive optical packet bursts per click.',
  },
  {
    id: 'neural_pointer',
    nameRo: 'Co-Procesor Click Neural',
    nameEn: 'Neural Tap Co-Processor',
    icon: '🤖',
    baseCost: 950000,
    costGrowth: 1.55,
    clickFlat: 24000,
    clickPct: 0.45,
    critChanceBonus: 0.015,
    critMultBonus: 0.35,
    heatControlBonus: 0.02,
    maxLevel: 25,
    descRo: 'Sincronizează fiecare click cu +1.5% din DPS-ul total!',
    descEn: 'Adds +1.5% of total Botnet DPS directly to every click!',
  },
];

export const CREW_OPERATIVES: CrewOperativeDef[] = [
  {
    id: 'lucia',
    name: 'Lucia Caminos',
    roleRo: 'Arhitectă Crypto & Seifuri',
    roleEn: 'Crypto & Vault Architect',
    icon: '🕶️',
    accent: 'text-pink-300 border-pink-500/40',
    baseShardCost: 2,
    costGrowth: 1.65,
    maxLevel: 15,
    perkSummaryRo: '+25% daune la Seif & +0.35x Crit per nivel',
    perkSummaryEn: '+25% Vault damage & +0.35x Crit Mult per level',
  },
  {
    id: 'jason',
    name: 'Jason Duval',
    roleRo: 'Inginer Overclock & Hardware',
    roleEn: 'Hardware & Overclock Lead',
    icon: '🔧',
    accent: 'text-cyan-300 border-cyan-500/40',
    baseShardCost: 2,
    costGrowth: 1.65,
    maxLevel: 15,
    perkSummaryRo: '+28% producție la toate Rig-urile Botnet per nivel',
    perkSummaryEn: '+28% Botnet DPS across all rigs per level',
  },
  {
    id: 'cal_hampton',
    name: 'Cal Hampton',
    roleRo: 'Specialist Semnal & Firewall',
    roleEn: 'Signal & Firewall Analyst',
    icon: '📡',
    accent: 'text-emerald-300 border-emerald-500/40',
    baseShardCost: 3,
    costGrowth: 1.7,
    maxLevel: 12,
    perkSummaryRo: '+35% recompensă la Counter-Hack VCPD & -Cooldown abilități',
    perkSummaryEn: '+35% VCPD Counter-Hack bounty & faster skill cooldowns',
  },
  {
    id: 'boobie_ike',
    name: 'Boobie Ike',
    roleRo: 'Imperiu Cloud & Venit Pasiv',
    roleEn: 'Cloud Syndicate Mogul',
    icon: '💎',
    accent: 'text-amber-300 border-amber-500/40',
    baseShardCost: 4,
    costGrowth: 1.75,
    maxLevel: 12,
    perkSummaryRo: '+20% bani $V globali & +5% randament offline per nivel',
    perkSummaryEn: '+20% global $V Cash & +5% offline efficiency per level',
  },
  {
    id: 'drequan',
    name: "Dre'Quan Priest",
    roleRo: 'Synth-Wave & Combo Boost',
    roleEn: 'Synth-Wave Overdrive',
    icon: '🎧',
    accent: 'text-violet-300 border-violet-500/40',
    baseShardCost: 4,
    costGrowth: 1.75,
    maxLevel: 10,
    perkSummaryRo: 'Încărcare Neon Overdrive cu 20% mai rapidă + 2s durată',
    perkSummaryEn: '+20% faster Overdrive charge & +2s Overdrive duration',
  },
  {
    id: 'raul_bautista',
    name: 'Raul Bautista',
    roleRo: 'Veteran Jafuri Cyber',
    roleEn: 'Veteran Cyber Breacher',
    icon: '🗝️',
    accent: 'text-rose-300 border-rose-500/40',
    baseShardCost: 5,
    costGrowth: 1.85,
    maxLevel: 10,
    perkSummaryRo: '+1 Shard extra de la Boși & +18% daune Click globale',
    perkSummaryEn: '+1 extra Shard from Boss Vaults & +18% global click gain',
  },
];

export const TECH_VEHICLES: TechVehicleDef[] = [
  {
    id: 'banshee_cyber',
    nameRo: 'Banshee Cyber-Interceptor',
    nameEn: 'Banshee Cyber-Interceptor',
    icon: '🏎️',
    cashCost: 15000,
    shardCost: 2,
    dpsMultBonus: 0.25,
    clickMultBonus: 0.35,
    offlineBonus: 0.05,
    descRo: '+25% DPS, +35% Click și +5% venit offline.',
    descEn: '+25% DPS, +35% Click & +5% offline yield.',
  },
  {
    id: 'swamp_airboat',
    nameRo: 'Airboat Jammer Grassrivers',
    nameEn: 'Grassrivers Jammer Airboat',
    icon: '🛥️',
    cashCost: 1200000,
    shardCost: 6,
    dpsMultBonus: 0.45,
    clickMultBonus: 0.4,
    offlineBonus: 0.08,
    descRo: '+45% DPS, +40% Click și +8% venit offline.',
    descEn: '+45% DPS, +40% Click & +8% offline yield.',
  },
  {
    id: 'vice_penthouse_bunker',
    nameRo: 'Penthouse Server Ocean Drive',
    nameEn: 'Ocean Drive Server Penthouse',
    icon: '🏙️',
    cashCost: 85000000,
    shardCost: 14,
    dpsMultBonus: 0.85,
    clickMultBonus: 0.65,
    offlineBonus: 0.12,
    descRo: '+85% DPS, +65% Click și +12% venit offline.',
    descEn: '+85% DPS, +65% Click & +12% offline yield.',
  },
  {
    id: 'kalaga_stealth_jet',
    nameRo: 'Jet Orbital Comandă Kalaga',
    nameEn: 'Kalaga Orbital Command Jet',
    icon: '✈️',
    cashCost: 9500000000,
    shardCost: 28,
    dpsMultBonus: 1.5,
    clickMultBonus: 1.2,
    offlineBonus: 0.15,
    descRo: '+150% DPS, +120% Click și +15% venit offline.',
    descEn: '+150% DPS, +120% Click & +15% offline yield.',
  },
];

export const PRESTIGE_PERKS: PrestigePerkDef[] = [
  {
    id: 'starter_seed',
    nameRo: 'Capital Inițial Sindicat',
    nameEn: 'Syndicate Seed Capital',
    icon: '💵',
    baseTokenCost: 1,
    maxLevel: 5,
    descRo: 'Începi fiecare ciclu nou cu bani și 3 Laptopuri Burner instant.',
    descEn: 'Start every new Prestige cycle with bonus cash and 3 Laptops.',
  },
  {
    id: 'cloud_daemons',
    nameRo: 'Demoni Cloud Offline',
    nameEn: 'Offline Cloud Daemons',
    icon: '☁️',
    baseTokenCost: 2,
    maxLevel: 5,
    descRo: '+8% eficiență câștig pasiv când nu ești în joc (până la 75%).',
    descEn: '+8% offline botnet earning efficiency per level (up to 75%).',
  },
  {
    id: 'prestige_discount',
    nameRo: 'Furnizori Black-Market',
    nameEn: 'Black-Market Discounts',
    icon: '🏷️',
    baseTokenCost: 2,
    maxLevel: 5,
    descRo: 'Reduce costul tuturor Rig-urilor Botnet cu 6% per nivel.',
    descEn: 'Reduces all Botnet Rig prices by 6% per level.',
  },
  {
    id: 'auto_crit_matrix',
    nameRo: 'Matrice Auto-Critic',
    nameEn: 'Auto-Crit Matrix',
    icon: '⚡',
    baseTokenCost: 3,
    maxLevel: 4,
    descRo: 'Botnet-ul declanșează click-uri fantomă critice automate la fiecare secundă!',
    descEn: 'Your botnet triggers automatic critical phantom clicks every second!',
  },
  {
    id: 'shard_magnet',
    nameRo: 'Extractor de Shards 💎',
    nameEn: 'Shard Extractor 💎',
    icon: '💎',
    baseTokenCost: 3,
    maxLevel: 5,
    descRo: '+25% Shards de la seifuri Boss & terminal breaches.',
    descEn: '+25% Encrypted Shards from Boss vaults & terminal hacks.',
  },
  {
    id: 'cooldown_master',
    nameRo: 'Sincronizare Kernel',
    nameEn: 'Kernel Cooldown Sync',
    icon: '⏱️',
    baseTokenCost: 2,
    maxLevel: 4,
    descRo: 'Scade timpul de reîncărcare al abilităților Q/W/E/R cu 10% per nivel.',
    descEn: 'Cuts Q/W/E/R skill cooldowns by 10% per level.',
  },
];

export const CLICKER_ACHIEVEMENTS: ClickerAchievementDef[] = [
  { id: 'first_click', nameRo: 'Primul Pachet', nameEn: 'First Packet', icon: '👆', bonusDescRo: '+4% putere globală', bonusDescEn: '+4% global power', globalBonusPct: 0.04 },
  { id: 'clicks_250', nameRo: 'Degete de Neon', nameEn: 'Neon Fingers', icon: '⚡', bonusDescRo: '+5% putere globală', bonusDescEn: '+5% global power', globalBonusPct: 0.05 },
  { id: 'clicks_1500', nameRo: 'Auto-Tapper Uman', nameEn: 'Cyber Tap Legend', icon: '🔥', bonusDescRo: '+6% putere globală', bonusDescEn: '+6% global power', globalBonusPct: 0.06 },
  { id: 'cash_10k', nameRo: 'Start în Ocean Beach', nameEn: 'Ocean Beach Hustle', icon: '💵', bonusDescRo: '+4% putere globală', bonusDescEn: '+4% global power', globalBonusPct: 0.04 },
  { id: 'cash_1m', nameRo: 'Milionar Vice City', nameEn: 'Vice Millionaire', icon: '💰', bonusDescRo: '+6% putere globală', bonusDescEn: '+6% global power', globalBonusPct: 0.06 },
  { id: 'cash_1b', nameRo: 'Miliardar Leonida', nameEn: 'Leonida Billionaire', icon: '🏦', bonusDescRo: '+8% putere globală', bonusDescEn: '+8% global power', globalBonusPct: 0.08 },
  { id: 'cash_1t', nameRo: 'Imperiu Trilionar', nameEn: 'Trillion Dollar Grid', icon: '👑', bonusDescRo: '+10% putere globală', bonusDescEn: '+10% global power', globalBonusPct: 0.1 },
  { id: 'lv_3', nameRo: 'Cablul Leonida Keys', nameEn: 'Keys Explorer', icon: '🏝️', bonusDescRo: '+4% putere globală', bonusDescEn: '+4% global power', globalBonusPct: 0.04 },
  { id: 'lv_6', nameRo: 'Maestru Port Gellhorn', nameEn: 'Port Gellhorn Boss', icon: '🚢', bonusDescRo: '+6% putere globală', bonusDescEn: '+6% global power', globalBonusPct: 0.06 },
  { id: 'lv_9', nameRo: 'Vârful Mount Kalaga', nameEn: 'Kalaga Summit', icon: '🏔️', bonusDescRo: '+8% putere globală', bonusDescEn: '+8% global power', globalBonusPct: 0.08 },
  { id: 'lv_12', nameRo: 'Stăpânul Citadelei', nameEn: 'Citadel Sovereign', icon: '⚛️', bonusDescRo: '+12% putere globală', bonusDescEn: '+12% global power', globalBonusPct: 0.12 },
  { id: 'hacks_5', nameRo: 'Hacker Etic Junior', nameEn: 'Junior White-Hat', icon: '💻', bonusDescRo: '+5% putere globală', bonusDescEn: '+5% global power', globalBonusPct: 0.05 },
  { id: 'hacks_20', nameRo: 'Arhitect Zero-Day', nameEn: 'Zero-Day Architect', icon: '🔐', bonusDescRo: '+8% putere globală', bonusDescEn: '+8% global power', globalBonusPct: 0.08 },
  { id: 'vcpd_5', nameRo: 'Fantoma VCPD', nameEn: 'VCPD Ghost', icon: '🚓', bonusDescRo: '+6% putere globală', bonusDescEn: '+6% global power', globalBonusPct: 0.06 },
  { id: 'rigs_50', nameRo: 'Fermă de Servere', nameEn: 'Server Farm', icon: '🖥️', bonusDescRo: '+5% putere globală', bonusDescEn: '+5% global power', globalBonusPct: 0.05 },
  { id: 'rigs_200', nameRo: 'Megacluster Cloud', nameEn: 'Cloud Megacluster', icon: '🌐', bonusDescRo: '+8% putere globală', bonusDescEn: '+8% global power', globalBonusPct: 0.08 },
  { id: 'crew_3', nameRo: 'Echipa Lucia & Jason', nameEn: 'Leonida Crew', icon: '🕶️', bonusDescRo: '+5% putere globală', bonusDescEn: '+5% global power', globalBonusPct: 0.05 },
  { id: 'vehicle_1', nameRo: 'Garaj Cyber-Vice', nameEn: 'Vice Cyber Garage', icon: '🏎️', bonusDescRo: '+5% putere globală', bonusDescEn: '+5% global power', globalBonusPct: 0.05 },
  { id: 'vehicle_all', nameRo: 'Flota Supremă Leonida', nameEn: 'Full Syndicate Fleet', icon: '✈️', bonusDescRo: '+10% putere globală', bonusDescEn: '+10% global power', globalBonusPct: 0.1 },
  { id: 'prestige_1', nameRo: 'Ciclu Prestige I', nameEn: 'First Reboot', icon: '⭐', bonusDescRo: '+10% putere globală', bonusDescEn: '+10% global power', globalBonusPct: 0.1 },
];

export const VICE_HEIST_CHALLENGES: TechHeistQuestion[] = [
  {
    id: 'bin_42',
    topicRo: 'Sistem Binar (Baza 2)',
    topicEn: 'Binary Systems',
    promptRo: 'Portul de acces pentru releul Ocean Beach este 10101₂. Ce număr zecimal reprezintă?',
    promptEn: 'The Ocean Beach relay gate is binary 10101₂. What decimal value is it?',
    optionsRo: ['19', '21', '25', '17'],
    optionsEn: ['19', '21', '25', '17'],
    correctIdx: 1,
    explainRo: '1×16 + 0×8 + 1×4 + 0×2 + 1×1 = 21.',
    explainEn: '1×16 + 0×8 + 1×4 + 0×2 + 1×1 = 21.',
  },
  {
    id: 'logic_xor',
    topicRo: 'Porți Logice',
    topicEn: 'Boolean Logic Gates',
    promptRo: 'Ce rezultat returnează poarta XOR (1 XOR 1) în circuitul de criptare Grassrivers?',
    promptEn: 'What does an XOR gate output for (1 XOR 1) in the Grassrivers cipher?',
    optionsRo: ['1', '0', '2', 'Eroare'],
    optionsEn: ['1', '0', '2', 'Error'],
    correctIdx: 1,
    explainRo: 'XOR returnează 1 doar când intrările sunt diferite; 1 XOR 1 = 0.',
    explainEn: 'XOR outputs 1 only when inputs differ; 1 XOR 1 = 0.',
  },
  {
    id: 'net_https',
    topicRo: 'Securitate Rețea',
    topicEn: 'Network Security',
    promptRo: 'Care port TCP standard este folosit pentru traficul web criptat HTTPS?',
    promptEn: 'Which standard TCP port is used for encrypted HTTPS traffic?',
    optionsRo: ['Port 21 (FTP)', 'Port 80 (HTTP)', 'Port 443 (HTTPS)', 'Port 25 (SMTP)'],
    optionsEn: ['Port 21 (FTP)', 'Port 80 (HTTP)', 'Port 443 (HTTPS)', 'Port 25 (SMTP)'],
    correctIdx: 2,
    explainRo: 'HTTPS utilizează implicit portul 443 cu criptare TLS/SSL.',
    explainEn: 'HTTPS uses port 443 with TLS/SSL encryption by default.',
  },
  {
    id: 'cpp_mod',
    topicRo: 'Programare C++',
    topicEn: 'C++ Programming',
    promptRo: 'Ce afișează secvența de cod C++ de mai jos?',
    promptEn: 'What does this C++ snippet print to the terminal?',
    codeSnippet: 'int x = 17;\nint r = x % 5;\ncout << r * 2;',
    optionsRo: ['4', '6', '2', '10'],
    optionsEn: ['4', '6', '2', '10'],
    correctIdx: 0,
    explainRo: '17 % 5 = 2 (restul împărțirii), iar 2 * 2 = 4.',
    explainEn: '17 % 5 = 2 (remainder), and 2 * 2 = 4.',
  },
  {
    id: 'sql_select',
    topicRo: 'Baze de Date SQL',
    topicEn: 'SQL Databases',
    promptRo: 'Care instrucțiune SQL filtrează înregistrările din tabelul `vaults` unde `district` este "Port"?',
    promptEn: 'Which SQL clause filters rows in `vaults` where `district` equals "Port"?',
    optionsRo: ['ORDER BY district = "Port"', 'WHERE district = "Port"', 'GROUP district "Port"', 'FILTER district = "Port"'],
    optionsEn: ['ORDER BY district = "Port"', 'WHERE district = "Port"', 'GROUP district "Port"', 'FILTER district = "Port"'],
    correctIdx: 1,
    explainRo: 'Clauza WHERE filtrează rândurile care respectă o condiție.',
    explainEn: 'The WHERE clause filters rows matching a condition.',
  },
  {
    id: 'phish_url',
    topicRo: 'Detecție Phishing',
    topicEn: 'Phishing Forensics',
    promptRo: 'Lucia a primit un alert SMS. Care dintre următoarele domenii este legitim și sigur?',
    promptEn: 'Lucia received an alert SMS. Which domain below is genuinely legitimate?',
    optionsRo: [
      'https://vice-bank-login.verify-update.top',
      'http://v1cebank-security.ru/reset',
      'https://portal.vicebank.edu/auth',
      'https://vicebank.com.attacker-proxy.xyz',
    ],
    optionsEn: [
      'https://vice-bank-login.verify-update.top',
      'http://v1cebank-security.ru/reset',
      'https://portal.vicebank.edu/auth',
      'https://vicebank.com.attacker-proxy.xyz',
    ],
    correctIdx: 2,
    explainRo: 'Domeniul rădăcină este exact înainte de primul "/" — `vicebank.edu` cu HTTPS.',
    explainEn: 'The true root domain sits right before the first "/" — `vicebank.edu` over HTTPS.',
  },
  {
    id: 'cpp_loop',
    topicRo: 'Bucle C++',
    topicEn: 'C++ Loops',
    promptRo: 'Câte iterări execută această buclă `for`?',
    promptEn: 'How many iterations does this `for` loop execute?',
    codeSnippet: 'int s = 0;\nfor(int i = 1; i <= 5; i += 2) {\n  s += i;\n}',
    optionsRo: ['3 iterări (s = 9)', '5 iterări (s = 15)', '2 iterări (s = 4)', '4 iterări (s = 10)'],
    optionsEn: ['3 iterations (s = 9)', '5 iterations (s = 15)', '2 iterations (s = 4)', '4 iterations (s = 10)'],
    correctIdx: 0,
    explainRo: 'i ia valorile 1, 3, 5 -> 3 iterări, iar suma 1 + 3 + 5 = 9.',
    explainEn: 'i takes values 1, 3, 5 -> 3 iterations, sum = 9.',
  },
  {
    id: 'storage_kb',
    topicRo: 'Unități de Memorie',
    topicEn: 'Storage Units',
    promptRo: 'Câți Megabytes (MiB) încap exact în 4 Gigabytes (GiB) în sistem binar?',
    promptEn: 'How many Megabytes (MiB) are in 4 Gigabytes (GiB) in binary?',
    optionsRo: ['4000 MB', '4096 MB', '2048 MB', '8192 MB'],
    optionsEn: ['4000 MB', '4096 MB', '2048 MB', '8192 MB'],
    correctIdx: 1,
    explainRo: '1 GiB = 1024 MiB, deci 4 × 1024 = 4096 MiB.',
    explainEn: '1 GiB = 1024 MiB, so 4 × 1024 = 4096 MiB.',
  },
  {
    id: 'arduino_pin',
    topicRo: 'Arduino & IoT',
    topicEn: 'Arduino & IoT',
    promptRo: 'Ce funcție Arduino setează un pin digital (ex. LED sau releu) ca ieșire?',
    promptEn: 'Which Arduino function configures a digital pin as an output?',
    optionsRo: ['digitalRead(pin, OUT);', 'pinMode(pin, OUTPUT);', 'analogWrite(pin, HIGH);', 'setPinOutput(pin);'],
    optionsEn: ['digitalRead(pin, OUT);', 'pinMode(pin, OUTPUT);', 'analogWrite(pin, HIGH);', 'setPinOutput(pin);'],
    correctIdx: 1,
    explainRo: 'pinMode(pin, OUTPUT) configurează direcția pinului în setup().',
    explainEn: 'pinMode(pin, OUTPUT) sets the pin direction inside setup().',
  },
  {
    id: 'cipher_2fa',
    topicRo: 'Autentificare 2FA',
    topicEn: '2FA Security',
    promptRo: 'De ce este autentificarea 2FA (cu aplicație Authenticator) mult mai sigură decât o simplă parolă?',
    promptEn: 'Why is 2FA (Authenticator TOTP) vastly safer than a password alone?',
    optionsRo: [
      'Mărește viteza internetului Wi-Fi',
      'Necesită al doilea factor temporar (cod TOTP), blocând hoții chiar dacă au parola',
      'Șterge automat istoricul browserului',
      'Permite parole scurte din 3 litere',
    ],
    optionsEn: [
      'Boosts Wi-Fi download bandwidth',
      'Requires a second rotating factor (TOTP), blocking attackers even with the password',
      'Clears browser cookies automatically',
      'Allows 3-character passwords',
    ],
    correctIdx: 1,
    explainRo: 'Chiar dacă parola este furată, atacatorul nu are codul unic de 30s de pe telefon.',
    explainEn: 'Even if a password leaks, an attacker lacks the rotating 30-second token.',
  },
  {
    id: 'logic_and_or',
    topicRo: 'Logica Booleana',
    topicEn: 'Boolean Expressions',
    promptRo: 'Dacă A = true și B = false, ce valoare are expresia `(A && B) || !B`?',
    promptEn: 'If A = true and B = false, what does `(A && B) || !B` evaluate to?',
    optionsRo: ['false', 'true', 'null', '0'],
    optionsEn: ['false', 'true', 'null', '0'],
    correctIdx: 1,
    explainRo: '(true && false) = false, !false = true -> false || true = true.',
    explainEn: '(true && false) = false, !false = true -> false || true = true.',
  },
  {
    id: 'ram_vs_ssd',
    topicRo: 'Arhitectură Hardware',
    topicEn: 'Hardware Architecture',
    promptRo: 'Care memorie este volatilă (își pierde conținutul când oprești serverul din Ambrosia)?',
    promptEn: 'Which memory type is volatile (loses data when the Ambrosia server powers off)?',
    optionsRo: ['SSD NVMe', 'Memoria RAM (DDR5)', 'HDD Magnetic', 'Stick USB Flash'],
    optionsEn: ['NVMe SSD', 'RAM Memory (DDR5)', 'Magnetic HDD', 'USB Flash Drive'],
    correctIdx: 1,
    explainRo: 'RAM-ul stochează datele active doar cât timp primește curent electric.',
    explainEn: 'RAM retains working memory only while powered on.',
  },
];

export function formatViceCash(n: number): string {
  if (!Number.isFinite(n) || n < 0) return '$0';
  if (n < 1000) return `$${Math.floor(n).toLocaleString('en-US')}`;
  const suffixes = ['', 'K', 'M', 'B', 'T', 'Qa', 'Qi', 'Sx'];
  const tier = Math.min(suffixes.length - 1, Math.floor(Math.log10(n) / 3));
  const scaled = n / Math.pow(1000, tier);
  return `$${scaled >= 100 ? scaled.toFixed(0) : scaled >= 10 ? scaled.toFixed(1) : scaled.toFixed(2)}${suffixes[tier]}`;
}

export function formatCompactNumber(n: number): string {
  if (!Number.isFinite(n) || n < 0) return '0';
  if (n < 1000) return `${Math.floor(n)}`;
  const suffixes = ['', 'K', 'M', 'B', 'T', 'Qa', 'Qi'];
  const tier = Math.min(suffixes.length - 1, Math.floor(Math.log10(n) / 3));
  const scaled = n / Math.pow(1000, tier);
  return `${scaled >= 100 ? scaled.toFixed(0) : scaled >= 10 ? scaled.toFixed(1) : scaled.toFixed(2)}${suffixes[tier]}`;
}

export function getRigSingleCost(rig: BotnetRigDef, owned: number, discountPct: number): number {
  const raw = rig.baseCost * Math.pow(rig.costGrowth, owned);
  return Math.max(10, Math.floor(raw * (1 - discountPct)));
}

export function getRigBulkCost(
  rig: BotnetRigDef,
  owned: number,
  count: number,
  discountPct: number
): number {
  let total = 0;
  for (let i = 0; i < count; i++) {
    total += getRigSingleCost(rig, owned + i, discountPct);
  }
  return total;
}

export function getMaxAffordableRigCount(
  rig: BotnetRigDef,
  owned: number,
  cash: number,
  discountPct: number
): { count: number; cost: number } {
  let count = 0;
  let cost = 0;
  while (count < 100) {
    const next = getRigSingleCost(rig, owned + count, discountPct);
    if (cost + next > cash) break;
    cost += next;
    count++;
  }
  return { count, cost };
}

export function getRigMilestoneMultiplier(owned: number): number {
  let mult = 1;
  if (owned >= 10) mult *= 2;
  if (owned >= 25) mult *= 2;
  if (owned >= 50) mult *= 2.5;
  if (owned >= 100) mult *= 3;
  return mult;
}

export function getClickTechCost(tech: ClickTechDef, level: number): number {
  return Math.max(15, Math.floor(tech.baseCost * Math.pow(tech.costGrowth, level)));
}

export function getCrewShardCost(crew: CrewOperativeDef, level: number): number {
  return Math.max(1, Math.ceil(crew.baseShardCost * Math.pow(crew.costGrowth, level)));
}

/**
 * Fair Arcade Rank Score (0..~6500 pts typical; capped before XP normalization at 3000 XP).
 * Ensures millions/trillions of in-game ViceCredits stay thrilling while leaderboard XP remains 100% fair!
 */
export function computeViceClickerRankScore(save: Pick<
  ViceClickerCloudSave,
  | 'highestLevelIdx'
  | 'bossesDefeated'
  | 'hacksSolved'
  | 'vcpdCleared'
  | 'rigCounts'
  | 'clickTechLevels'
  | 'crewLevels'
  | 'unlockedAchievements'
  | 'prestigeCount'
  | 'lifetimeCash'
>): number {
  const levelPts = Math.min(12, Math.max(0, save.highestLevelIdx)) * 180; // up to 2,160
  const bossPts = Math.min(900, (save.bossesDefeated || 0) * 35);
  const hackPts = Math.min(850, (save.hacksSolved || 0) * 40);
  const vcpdPts = Math.min(420, (save.vcpdCleared || 0) * 28);

  const rigSum = Object.values(save.rigCounts || {}).reduce((acc, v) => acc + (v || 0), 0);
  const techSum = Object.values(save.clickTechLevels || {}).reduce((acc, v) => acc + (v || 0), 0);
  const crewSum = Object.values(save.crewLevels || {}).reduce((acc, v) => acc + (v || 0), 0);
  const upgradePts = Math.min(720, Math.floor((rigSum + techSum * 2 + crewSum * 4) * 2.2));

  const achPts = Math.min(750, (save.unlockedAchievements?.length || 0) * 35);
  const prestigePts = Math.min(4, save.prestigeCount || 0) * 320; // up to 1,280
  const cashLogPts = Math.min(
    520,
    Math.floor(Math.log10(Math.max(1, save.lifetimeCash || 1)) * 34)
  );

  return Math.round(levelPts + bossPts + hackPts + vcpdPts + upgradePts + achPts + prestigePts + cashLogPts);
}

export function createInitialViceClickerSave(): ViceClickerCloudSave {
  return {
    version: 1,
    cash: 0,
    lifetimeCash: 0,
    shards: 1,
    prestigeCount: 0,
    reputationTokens: 0,
    currentLevelIdx: 0,
    highestLevelIdx: 0,
    districtDamage: 0,
    bossesDefeated: 0,
    hacksSolved: 0,
    vcpdCleared: 0,
    totalClicks: 0,
    rigCounts: {},
    clickTechLevels: {},
    crewLevels: {},
    vehicleOwnedIds: [],
    prestigePerks: {},
    unlockedAchievements: [],
    rankScore: 0,
    lastSavedAt: Date.now(),
  };
}
