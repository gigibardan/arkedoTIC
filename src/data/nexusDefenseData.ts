import { NexusDefenseCloudSave } from '../types';

export type TowerId =
  | 'firewall_laser'
  | 'cryo_cooler'
  | 'antivirus_sniper'
  | 'regex_trap'
  | 'quantum_beam';

export type TargetPriority = 'first' | 'strongest' | 'closest' | 'fastest';

export type EnemyTypeId =
  | 'packet_worm'
  | 'phishing_drone'
  | 'trojan_horse'
  | 'ransomware_tank'
  | 'zero_day_stealth'
  | 'trojan_hydra_boss'
  | 'ddos_sovereign_boss';

export interface TowerTierSpec {
  level: 1 | 2 | 3;
  nameRo: string;
  nameEn: string;
  upgradeCost: number;
  damage: number;
  rangeCells: number;
  fireRate: number; // shots or pulses per second
  slowPct?: number; // 0..0.7
  slowDuration?: number;
  splashCells?: number;
  chainTargets?: number;
  armorPierce?: boolean;
  detectsStealth?: boolean;
  shredArmorPct?: number;
  stunChance?: number;
  perkRo: string;
  perkEn: string;
}

export interface TowerDef {
  id: TowerId;
  hotkey: string;
  nameRo: string;
  nameEn: string;
  roleRo: string;
  roleEn: string;
  icon: string;
  accentHex: string;
  glowHex: string;
  buildCost: number;
  csLessonRo: string;
  csLessonEn: string;
  tiers: [TowerTierSpec, TowerTierSpec, TowerTierSpec];
}

export interface EnemyArchetypeDef {
  id: EnemyTypeId;
  nameRo: string;
  nameEn: string;
  icon: string;
  colorHex: string;
  baseHp: number;
  speedCellsPerSec: number;
  armor: number; // flat damage reduction fraction 0..0.55 unless pierced
  stealth?: boolean;
  isBoss?: boolean;
  rewardCredits: number;
  coreDamage: number;
  radiusScale: number;
  spawnOnDeath?: { type: EnemyTypeId; count: number };
  descRo: string;
  descEn: string;
}

export interface GridPoint {
  c: number; // 0..13
  r: number; // 0..8
}

export interface TdMapDef {
  id: string;
  index: number;
  nameRo: string;
  nameEn: string;
  subtitleRo: string;
  subtitleEn: string;
  difficultyRo: string;
  difficultyEn: string;
  scoreMultiplier: number;
  startingCredits: number;
  startingIntegrity: number;
  gridCols: number;
  gridRows: number;
  paths: GridPoint[][];
  blockedPadKeys?: string[]; // "c,r" decorative server rack obstacles
  themeBgHex: string;
  trackColorHex: string;
  accentHex: string;
}

export interface TacticalAuditQuestion {
  id: string;
  topicRo: string;
  topicEn: string;
  promptRo: string;
  promptEn: string;
  optionsRo: string[];
  optionsEn: string[];
  correctIdx: number;
  rewardCredits: number;
  explainRo: string;
  explainEn: string;
}

export const TD_GRID_COLS = 14;
export const TD_GRID_ROWS = 9;

export const TOWER_DEFS: TowerDef[] = [
  {
    id: 'firewall_laser',
    hotkey: '1',
    nameRo: 'Firewall Laser',
    nameEn: 'Firewall Laser',
    roleRo: 'DPS rapid & distrugere armură',
    roleEn: 'Rapid beam DPS & armor melt',
    icon: '🔥',
    accentHex: '#06b6d4',
    glowHex: 'rgba(6,182,212,0.45)',
    buildCost: 90,
    csLessonRo: 'Filtrare pachete TCP/IP la intrarea în rețea',
    csLessonEn: 'Real-time TCP/IP ingress packet filtering',
    tiers: [
      {
        level: 1,
        nameRo: 'Port Laser I',
        nameEn: 'Port Laser I',
        upgradeCost: 0,
        damage: 22,
        rangeCells: 2.8,
        fireRate: 2.4,
        perkRo: 'Rază laser de bază cu cadență mare',
        perkEn: 'High-cadence core filtering beam',
      },
      {
        level: 2,
        nameRo: 'Dual-Port Optics II',
        nameEn: 'Dual-Port Optics II',
        upgradeCost: 115,
        damage: 38,
        rangeCells: 3.3,
        fireRate: 3.2,
        armorPierce: false,
        perkRo: 'Rază dublă + rază extinsă de acoperire',
        perkEn: 'Dual optical pulse & wider range',
      },
      {
        level: 3,
        nameRo: 'Deep Packet Overburn III',
        nameEn: 'Deep Packet Overburn III',
        upgradeCost: 210,
        damage: 66,
        rangeCells: 3.8,
        fireRate: 4.1,
        armorPierce: true,
        shredArmorPct: 0.25,
        perkRo: 'Topire completă a armurii Ransomware',
        perkEn: 'Ignores armor & melts Ransomware shells',
      },
    ],
  },
  {
    id: 'cryo_cooler',
    hotkey: '2',
    nameRo: 'Cryo-Cooler',
    nameEn: 'Cryo-Cooler',
    roleRo: 'Încetinire AoE & detecție Stealth',
    roleEn: 'AoE slow & stealth reveal',
    icon: '❄️',
    accentHex: '#60a5fa',
    glowHex: 'rgba(96,165,250,0.45)',
    buildCost: 105,
    csLessonRo: 'Limitare rată (Rate-Limiting) împotriva valurilor flood',
    csLessonEn: 'Traffic rate-limiting & thermal throttling',
    tiers: [
      {
        level: 1,
        nameRo: 'Radiator Pulse I',
        nameEn: 'Radiator Pulse I',
        upgradeCost: 0,
        damage: 12,
        rangeCells: 2.35,
        fireRate: 1.05,
        slowPct: 0.36,
        slowDuration: 2.2,
        detectsStealth: true,
        perkRo: 'Încetinește cu 36% și demască Zero-Day Stealth',
        perkEn: '36% AoE slow & reveals Zero-Day Stealth',
      },
      {
        level: 2,
        nameRo: 'LN2 Frost Ring II',
        nameEn: 'LN2 Frost Ring II',
        upgradeCost: 130,
        damage: 24,
        rangeCells: 2.85,
        fireRate: 1.3,
        slowPct: 0.48,
        slowDuration: 2.6,
        detectsStealth: true,
        perkRo: 'Undă cu azot lichid: -48% viteză inamici',
        perkEn: 'Liquid nitrogen pulse: 48% AoE slow',
      },
      {
        level: 3,
        nameRo: 'Absolute Zero Stasis III',
        nameEn: 'Absolute Zero Stasis III',
        upgradeCost: 235,
        damage: 42,
        rangeCells: 3.25,
        fireRate: 1.55,
        slowPct: 0.58,
        slowDuration: 3.1,
        detectsStealth: true,
        stunChance: 0.32,
        perkRo: 'Îngheață periodic pachetele timp de 0.7s',
        perkEn: '58% slow + periodic cryo-freeze stun',
      },
    ],
  },
  {
    id: 'antivirus_sniper',
    hotkey: '3',
    nameRo: 'Antivirus Sniper',
    nameEn: 'Antivirus Sniper',
    roleRo: 'Rază lungă & execuție Boși',
    roleEn: 'Long-range high-damage Boss hunter',
    icon: '🎯',
    accentHex: '#10b981',
    glowHex: 'rgba(16,185,129,0.45)',
    buildCost: 135,
    csLessonRo: 'Analiză euristică a semnăturilor malware',
    csLessonEn: 'Heuristic malware signature inspection',
    tiers: [
      {
        level: 1,
        nameRo: 'Rail-Scanner I',
        nameEn: 'Rail-Scanner I',
        upgradeCost: 0,
        damage: 98,
        rangeCells: 5.5,
        fireRate: 0.72,
        armorPierce: true,
        perkRo: 'Străpunge armura la distanță mare',
        perkEn: 'Long-range armor-piercing heuristic shot',
      },
      {
        level: 2,
        nameRo: 'Zero-Day Hunter II',
        nameEn: 'Zero-Day Hunter II',
        upgradeCost: 165,
        damage: 185,
        rangeCells: 6.8,
        fireRate: 0.92,
        armorPierce: true,
        detectsStealth: true,
        perkRo: 'Detectează Stealth & țintește pe aproape toată harta',
        perkEn: 'Stealth optics & near-global rail reach',
      },
      {
        level: 3,
        nameRo: 'Kernel Terminator III',
        nameEn: 'Kernel Terminator III',
        upgradeCost: 295,
        damage: 365,
        rangeCells: 8.5,
        fireRate: 1.18,
        armorPierce: true,
        detectsStealth: true,
        stunChance: 0.2,
        perkRo: 'Daune critice uriașe + micro-stun anti-Boss',
        perkEn: 'Massive anti-Boss caliber & interrupt shock',
      },
    ],
  },
  {
    id: 'regex_trap',
    hotkey: '4',
    nameRo: 'Regex Trap',
    nameEn: 'Regex Trap',
    roleRo: 'Explozii AoE & rupere scuturi',
    roleEn: 'Splash pattern bombs & armor shred',
    icon: '🕸️',
    accentHex: '#f59e0b',
    glowHex: 'rgba(245,158,11,0.45)',
    buildCost: 120,
    csLessonRo: 'Expresii regulate (Regex) pentru capturarea anomaliilor',
    csLessonEn: 'Regular expressions (Regex) payload sanitization',
    tiers: [
      {
        level: 1,
        nameRo: 'Pattern Mortar I',
        nameEn: 'Pattern Mortar I',
        upgradeCost: 0,
        damage: 54,
        rangeCells: 3.1,
        fireRate: 0.85,
        splashCells: 1.45,
        detectsStealth: true,
        shredArmorPct: 0.25,
        perkRo: 'Explozie AoE care demască & scade armura cu 25%',
        perkEn: 'Splash blast revealing stealth & -25% armor',
      },
      {
        level: 2,
        nameRo: 'Sanitizer Cluster II',
        nameEn: 'Sanitizer Cluster II',
        upgradeCost: 150,
        damage: 96,
        rangeCells: 3.6,
        fireRate: 1.05,
        splashCells: 1.85,
        detectsStealth: true,
        shredArmorPct: 0.45,
        perkRo: 'Rază de explozie extinsă + vulnerabilitate sporită',
        perkEn: 'Wide AoE cluster & -45% armor shred',
      },
      {
        level: 3,
        nameRo: 'AST Purifier Matrix III',
        nameEn: 'AST Purifier Matrix III',
        upgradeCost: 265,
        damage: 165,
        rangeCells: 4.1,
        fireRate: 1.28,
        splashCells: 2.25,
        detectsStealth: true,
        shredArmorPct: 0.65,
        armorPierce: true,
        perkRo: 'Bombardament Regex cu daună pură pe grupuri',
        perkEn: 'True-damage AoE sanitization matrix',
      },
    ],
  },
  {
    id: 'quantum_beam',
    hotkey: '5',
    nameRo: 'Quantum Beam',
    nameEn: 'Quantum Beam',
    roleRo: 'Lanț electric multi-țintă',
    roleEn: 'Chained arc lightning spire',
    icon: '⚛️',
    accentHex: '#a855f7',
    glowHex: 'rgba(168,85,247,0.45)',
    buildCost: 220,
    csLessonRo: 'Criptografie cuantică & procesare paralelă multi-nod',
    csLessonEn: 'Post-quantum parallel arc routing',
    tiers: [
      {
        level: 1,
        nameRo: 'Qubit Arc I',
        nameEn: 'Qubit Arc I',
        upgradeCost: 0,
        damage: 62,
        rangeCells: 3.4,
        fireRate: 1.75,
        chainTargets: 3,
        armorPierce: true,
        perkRo: 'Lovește simultan până la 3 inamici prin lanț',
        perkEn: 'Chains across up to 3 enemies per pulse',
      },
      {
        level: 2,
        nameRo: 'Entangled Prism II',
        nameEn: 'Entangled Prism II',
        upgradeCost: 240,
        damage: 112,
        rangeCells: 4.0,
        fireRate: 2.15,
        chainTargets: 4,
        armorPierce: true,
        detectsStealth: true,
        perkRo: 'Lanț cu 4 arce cuantice + detecție Stealth',
        perkEn: '4-target quantum arcs + stealth lock',
      },
      {
        level: 3,
        nameRo: 'Multiverse Singularity III',
        nameEn: 'Multiverse Singularity III',
        upgradeCost: 390,
        damage: 196,
        rangeCells: 4.7,
        fireRate: 2.65,
        chainTargets: 6,
        armorPierce: true,
        detectsStealth: true,
        shredArmorPct: 0.35,
        perkRo: '6 arce simultane cu devastare anti-Boss & roiuri',
        perkEn: '6-target hyper-chain obliterating swarms',
      },
    ],
  },
];

export const ENEMY_DEFS: Record<EnemyTypeId, EnemyArchetypeDef> = {
  packet_worm: {
    id: 'packet_worm',
    nameRo: 'Vierme Rețea',
    nameEn: 'Packet Worm',
    icon: '🐛',
    colorHex: '#ef4444',
    baseHp: 62,
    speedCellsPerSec: 1.55,
    armor: 0,
    rewardCredits: 9,
    coreDamage: 1,
    radiusScale: 0.78,
    descRo: 'Pachet malițios rapid care se replică în roiuri.',
    descEn: 'Fast self-replicating swarm packet.',
  },
  phishing_drone: {
    id: 'phishing_drone',
    nameRo: 'Dronă Phishing',
    nameEn: 'Phishing Drone',
    icon: '🪝',
    colorHex: '#fb923c',
    baseHp: 85,
    speedCellsPerSec: 2.45,
    armor: 0,
    rewardCredits: 13,
    coreDamage: 1,
    radiusScale: 0.72,
    descRo: 'Viteză foarte mare, ocolește turelele lente fără Cryo-Cooler.',
    descEn: 'High-speed sprinter vulnerable to Cryo slowing.',
  },
  trojan_horse: {
    id: 'trojan_horse',
    nameRo: 'Cal Troian',
    nameEn: 'Trojan Carrier',
    icon: '🐴',
    colorHex: '#f43f5e',
    baseHp: 210,
    speedCellsPerSec: 1.25,
    armor: 0.15,
    rewardCredits: 22,
    coreDamage: 2,
    radiusScale: 0.96,
    spawnOnDeath: { type: 'packet_worm', count: 2 },
    descRo: 'La distrugere eliberează 2 Viermi de Rețea din payload.',
    descEn: 'Splits into 2 Packet Worms when breached.',
  },
  ransomware_tank: {
    id: 'ransomware_tank',
    nameRo: 'Tanc Ransomware',
    nameEn: 'Ransomware Vault',
    icon: '🔐',
    colorHex: '#c026d3',
    baseHp: 490,
    speedCellsPerSec: 0.9,
    armor: 0.45,
    rewardCredits: 36,
    coreDamage: 3,
    radiusScale: 1.12,
    descRo: 'Blindaj criptografic (-45% daune fără Pierce sau Regex Shred).',
    descEn: 'Heavy crypto armor (-45% dmg unless pierced/shredded).',
  },
  zero_day_stealth: {
    id: 'zero_day_stealth',
    nameRo: 'Exploit Zero-Day',
    nameEn: 'Zero-Day Ghost',
    icon: '👻',
    colorHex: '#2dd4bf',
    baseHp: 175,
    speedCellsPerSec: 1.85,
    armor: 0.1,
    stealth: true,
    rewardCredits: 26,
    coreDamage: 2,
    radiusScale: 0.84,
    descRo: 'Camuflat! Necesită Cryo-Cooler, Regex Trap sau Sniper Tier 2.',
    descEn: 'Stealthed! Needs Cryo, Regex Trap, or Tier 2+ Sniper.',
  },
  trojan_hydra_boss: {
    id: 'trojan_hydra_boss',
    nameRo: 'Boss: Hydra Trojană',
    nameEn: 'Boss: Trojan Hydra',
    icon: '🐉',
    colorHex: '#e11d48',
    baseHp: 2350,
    speedCellsPerSec: 0.72,
    armor: 0.35,
    isBoss: true,
    rewardCredits: 180,
    coreDamage: 6,
    radiusScale: 1.38,
    spawnOnDeath: { type: 'trojan_horse', count: 2 },
    descRo: 'Mini-Boss blindat care lansează 2 Cai Troieni la distrugere.',
    descEn: 'Armored Mini-Boss releasing 2 Trojan Carriers.',
  },
  ddos_sovereign_boss: {
    id: 'ddos_sovereign_boss',
    nameRo: 'Mega-Boss: Suveranul DDoS',
    nameEn: 'Mega-Boss: DDoS Sovereign',
    icon: '👑',
    colorHex: '#9333ea',
    baseHp: 6200,
    speedCellsPerSec: 0.62,
    armor: 0.48,
    isBoss: true,
    rewardCredits: 340,
    coreDamage: 12,
    radiusScale: 1.56,
    spawnOnDeath: { type: 'ransomware_tank', count: 2 },
    descRo: 'Boss suprem cu blindaj masiv și rezistență la valuri lungi.',
    descEn: 'Apex network sovereign with massive armored chassis.',
  },
};

export const TD_MAPS: TdMapDef[] = [
  {
    id: 'campus_bus',
    index: 0,
    nameRo: 'Campus Bus LAN',
    nameEn: 'Campus Bus LAN',
    subtitleRo: 'Magistrală școlară cu buclă dublă — ideală pentru intersecții Firewall',
    subtitleEn: 'Double-loop school bus backbone ideal for crossfire overlaps',
    difficultyRo: 'Standard (1.0× XP)',
    difficultyEn: 'Standard (1.0× XP)',
    scoreMultiplier: 1.0,
    startingCredits: 290,
    startingIntegrity: 20,
    gridCols: TD_GRID_COLS,
    gridRows: TD_GRID_ROWS,
    paths: [
      [
        { c: 0, r: 1 },
        { c: 4, r: 1 },
        { c: 4, r: 4 },
        { c: 2, r: 4 },
        { c: 2, r: 7 },
        { c: 7, r: 7 },
        { c: 7, r: 2 },
        { c: 10, r: 2 },
        { c: 10, r: 6 },
        { c: 13, r: 6 },
      ],
    ],
    blockedPadKeys: ['5,2', '5,6', '8,4', '11,3'],
    themeBgHex: '#0b1222',
    trackColorHex: '#17253d',
    accentHex: '#06b6d4',
  },
  {
    id: 'datacenter_split',
    index: 1,
    nameRo: 'Cloud Datacenter Split',
    nameEn: 'Cloud Datacenter Split',
    subtitleRo: 'Două magistrale paralele ce converg spre Nucleul Central — strategie mixtă',
    subtitleEn: 'Dual ingress fiber lanes converging onto the central Nexus Core',
    difficultyRo: 'Tactic (1.15× XP)',
    difficultyEn: 'Tactical (1.15× XP)',
    scoreMultiplier: 1.15,
    startingCredits: 320,
    startingIntegrity: 18,
    gridCols: TD_GRID_COLS,
    gridRows: TD_GRID_ROWS,
    paths: [
      [
        { c: 0, r: 1 },
        { c: 5, r: 1 },
        { c: 5, r: 4 },
        { c: 9, r: 4 },
        { c: 9, r: 2 },
        { c: 13, r: 2 },
      ],
      [
        { c: 0, r: 7 },
        { c: 5, r: 7 },
        { c: 5, r: 4 },
        { c: 9, r: 4 },
        { c: 9, r: 6 },
        { c: 13, r: 6 },
      ],
    ],
    blockedPadKeys: ['3,4', '7,2', '7,6', '11,4'],
    themeBgHex: '#0d1024',
    trackColorHex: '#1d2142',
    accentHex: '#a855f7',
  },
  {
    id: 'zeroday_citadel',
    index: 2,
    nameRo: 'Citadela Zero-Day',
    nameEn: 'Zero-Day Citadel',
    subtitleRo: 'Traseu rapid cu noduri restrânse — risc crescut și multiplicator maxim',
    subtitleEn: 'High-speed express routing with restricted server pads & max multiplier',
    difficultyRo: 'Expert (1.30× XP)',
    difficultyEn: 'Expert (1.30× XP)',
    scoreMultiplier: 1.3,
    startingCredits: 350,
    startingIntegrity: 15,
    gridCols: TD_GRID_COLS,
    gridRows: TD_GRID_ROWS,
    paths: [
      [
        { c: 0, r: 4 },
        { c: 3, r: 4 },
        { c: 3, r: 1 },
        { c: 6, r: 1 },
        { c: 6, r: 7 },
        { c: 10, r: 7 },
        { c: 10, r: 4 },
        { c: 13, r: 4 },
      ],
    ],
    blockedPadKeys: ['1,2', '1,6', '4,5', '8,3', '8,5', '12,2', '12,6'],
    themeBgHex: '#140c1f',
    trackColorHex: '#27173b',
    accentHex: '#f59e0b',
  },
];

export const TACTICAL_AUDIT_QUESTIONS: TacticalAuditQuestion[] = [
  {
    id: 'audit_ddos',
    topicRo: 'Securitate Rețea',
    topicEn: 'Network Security',
    promptRo: 'Ce urmărește în principal un atac DDoS (Distributed Denial of Service)?',
    promptEn: 'What is the primary goal of a DDoS (Distributed Denial of Service) attack?',
    optionsRo: [
      'Suprasaturarea serverului cu trafic fals până devine indisponibil',
      'Creșterea automată a vitezei SSD-ului utilizatorului',
      'Traducerea fișierelor HTML în C++',
    ],
    optionsEn: [
      'Flooding a server with fake traffic until it becomes unreachable',
      'Speeding up the user SSD drive automatically',
      'Compiling HTML files into binary C++',
    ],
    correctIdx: 0,
    rewardCredits: 95,
    explainRo: 'Atacul DDoS inundă rețeaua cu mii de cereri simultane din boți.',
    explainEn: 'DDoS floods servers using thousands of botnet requests.',
  },
  {
    id: 'audit_ransomware',
    topicRo: 'Criptografie & Malware',
    topicEn: 'Malware Defense',
    promptRo: 'Cum blochează un virus de tip Ransomware accesul la fișierele elevului?',
    promptEn: 'How does Ransomware lock a user out of their own files?',
    optionsRo: [
      'Criptează fișierele cu o cheie secretă și cere răscumpărare',
      'Șterge doar fundalul desktop-ului Windows',
      'Crește frecvența ventilatorului CPU',
    ],
    optionsEn: [
      'Encrypts personal files with a secret key and demands ransom',
      'Only hides desktop wallpaper icons',
      'Increases CPU fan RPM speeds',
    ],
    correctIdx: 0,
    rewardCredits: 105,
    explainRo: 'Backup-ul offline și blocarea execuției opresc Ransomware-ul.',
    explainEn: 'Offline backups & execution filtering stop Ransomware.',
  },
  {
    id: 'audit_port443',
    topicRo: 'Protocoale Web',
    topicEn: 'Web Protocols',
    promptRo: 'Ce port TCP standard folosește traficul Web criptat HTTPS?',
    promptEn: 'Which standard TCP port is used for encrypted HTTPS traffic?',
    optionsRo: ['Port 21 (FTP)', 'Port 443 (HTTPS / TLS)', 'Port 25 (SMTP)'],
    optionsEn: ['Port 21 (FTP)', 'Port 443 (HTTPS / TLS)', 'Port 25 (SMTP)'],
    correctIdx: 1,
    rewardCredits: 95,
    explainRo: 'HTTPS rulează implicit pe portul 443 folosind criptare TLS.',
    explainEn: 'HTTPS runs over TCP port 443 secured with TLS encryption.',
  },
  {
    id: 'audit_trojan',
    topicRo: 'Clasificare Malware',
    topicEn: 'Malware Classification',
    promptRo: 'De ce se numește „Cal Troian” (Trojan) acest tip de malware?',
    promptEn: 'Why is a Trojan Horse malware named after the ancient myth?',
    optionsRo: [
      'Se deghizează într-un program legitim ca să păcălească utilizatorul',
      'Funcționează doar pe sisteme fără internet',
      'Este o extensie oficială pentru Excel',
    ],
    optionsEn: [
      'Disguises itself as useful software to trick users into installing it',
      'Only runs on unplugged computers',
      'It is an official spreadsheet plugin',
    ],
    correctIdx: 0,
    rewardCredits: 100,
    explainRo: 'Troianul pare sigur din exterior, dar ascunde un payload periculos.',
    explainEn: 'A Trojan mimics safe apps while hiding a malicious payload.',
  },
  {
    id: 'audit_regex',
    topicRo: 'Algoritmi & Șiruri',
    topicEn: 'Algorithms & Strings',
    promptRo: 'La ce folosesc expresiile regulate (Regex) într-un Firewall modern?',
    promptEn: 'Why do modern Web Firewalls use Regular Expressions (Regex)?',
    optionsRo: [
      'Pentru a detecta șabloane malițioase (SQLi / XSS) în cererile text',
      'Pentru a răci procesorul cu azot lichid',
      'Pentru a desena poligoane 3D în GPU',
    ],
    optionsEn: [
      'Matching suspicious string patterns (SQLi / XSS) inside packets',
      'Cooling down CPU dies with liquid nitrogen',
      'Rasterizing 3D meshes inside GPUs',
    ],
    correctIdx: 0,
    rewardCredits: 110,
    explainRo: 'Regex caută rapid tipare periculoase în input-urile trimise serverului.',
    explainEn: 'Regex rapidly matches dangerous patterns in incoming requests.',
  },
  {
    id: 'audit_zeroday',
    topicRo: 'Securitate Avansată',
    topicEn: 'Zero-Day Threat',
    promptRo: 'Ce înseamnă o vulnerabilitate de tip „Zero-Day”?',
    promptEn: 'What defines a "Zero-Day" security vulnerability?',
    optionsRo: [
      'O breșă necunoscută încă producătorului, fără patch oficial lansat',
      'Un calculator produs înainte de anul 2000',
      'Un fișier text gol cu extensia .txt',
    ],
    optionsEn: [
      'A flaw unknown to the vendor with zero days of patch protection',
      'Hardware manufactured before the year 2000',
      'An empty plain-text file on disk',
    ],
    correctIdx: 0,
    rewardCredits: 115,
    explainRo: 'Necesită analiză comportamentală/euristică până la apariția patch-ului.',
    explainEn: 'Requires behavioral detection before an official patch exists.',
  },
];

export interface WaveSpawnGroup {
  type: EnemyTypeId;
  count: number;
  intervalSec: number;
  hpScale: number;
}

export function generateWaveGroups(wave: number, mapIndex: number): WaveSpawnGroup[] {
  const mapScale = 1 + mapIndex * 0.14;
  // Progressive HP curve: smooth W1..W15, steeper exponential in Endless W16+
  const waveHpScale =
    wave <= 15
      ? (0.78 + wave * 0.16 + Math.pow(Math.max(0, wave - 6), 1.45) * 0.08) * mapScale
      : (3.85 * Math.pow(1.21, wave - 15)) * mapScale;

  const groups: WaveSpawnGroup[] = [];

  if (wave === 1) {
    groups.push({ type: 'packet_worm', count: 8, intervalSec: 0.9, hpScale: waveHpScale });
  } else if (wave === 2) {
    groups.push({ type: 'packet_worm', count: 10, intervalSec: 0.78, hpScale: waveHpScale });
    groups.push({ type: 'phishing_drone', count: 4, intervalSec: 0.95, hpScale: waveHpScale });
  } else if (wave === 3) {
    groups.push({ type: 'packet_worm', count: 10, intervalSec: 0.65, hpScale: waveHpScale });
    groups.push({ type: 'trojan_horse', count: 3, intervalSec: 1.25, hpScale: waveHpScale });
  } else if (wave === 4) {
    groups.push({ type: 'phishing_drone', count: 10, intervalSec: 0.62, hpScale: waveHpScale });
    groups.push({ type: 'zero_day_stealth', count: 4, intervalSec: 1.0, hpScale: waveHpScale });
  } else if (wave === 5) {
    groups.push({ type: 'trojan_horse', count: 4, intervalSec: 1.1, hpScale: waveHpScale });
    groups.push({ type: 'trojan_hydra_boss', count: 1, intervalSec: 1.5, hpScale: waveHpScale * 0.8 });
  } else {
    // Rich tactical waves 6..15 & Endless 16+
    const extraCount = Math.min(26, Math.floor(wave * 0.95));
    groups.push({
      type: 'packet_worm',
      count: 6 + Math.floor(extraCount * 0.55),
      intervalSec: Math.max(0.24, 0.55 - wave * 0.014),
      hpScale: waveHpScale,
    });
    if (wave >= 6) {
      groups.push({
        type: 'phishing_drone',
        count: 4 + Math.floor(wave * 0.45),
        intervalSec: Math.max(0.28, 0.6 - wave * 0.012),
        hpScale: waveHpScale,
      });
    }
    if (wave >= 7) {
      groups.push({
        type: 'ransomware_tank',
        count: 2 + Math.floor((wave - 5) * 0.48),
        intervalSec: Math.max(0.55, 1.05 - wave * 0.015),
        hpScale: waveHpScale,
      });
    }
    if (wave >= 8) {
      groups.push({
        type: 'zero_day_stealth',
        count: 3 + Math.floor((wave - 6) * 0.42),
        intervalSec: Math.max(0.38, 0.85 - wave * 0.012),
        hpScale: waveHpScale,
      });
    }
    if (wave >= 9) {
      groups.push({
        type: 'trojan_horse',
        count: 3 + Math.floor((wave - 7) * 0.35),
        intervalSec: Math.max(0.5, 0.95 - wave * 0.012),
        hpScale: waveHpScale,
      });
    }
    if (wave === 10 || (wave > 15 && wave % 5 === 0 && wave % 10 !== 0)) {
      groups.push({
        type: 'trojan_hydra_boss',
        count: wave > 20 ? 2 : 1,
        intervalSec: 2.2,
        hpScale: waveHpScale,
      });
    }
    if (wave === 15 || (wave > 15 && wave % 10 === 0)) {
      groups.push({
        type: 'ddos_sovereign_boss',
        count: wave >= 30 ? 2 : 1,
        intervalSec: 3.0,
        hpScale: waveHpScale,
      });
    }
  }

  return groups;
}

export function buildTrackMask(map: TdMapDef): Set<string> {
  const occupied = new Set<string>();
  for (const path of map.paths) {
    for (let i = 0; i < path.length - 1; i++) {
      const a = path[i];
      const b = path[i + 1];
      const dc = Math.sign(b.c - a.c);
      const dr = Math.sign(b.r - a.r);
      let c = a.c;
      let r = a.r;
      occupied.add(`${c},${r}`);
      while (c !== b.c || r !== b.r) {
        c += dc;
        r += dr;
        occupied.add(`${c},${r}`);
      }
    }
  }
  return occupied;
}

/**
 * Fair Rank Score formula (0..6,000 raw -> normalized 0.5x in arcadeRegistry.ts -> capped at 3,000 XP).
 * Rewards tactical mastery across all 3 maps, Endless endurance, Boss kills & TIC Audits without inflation.
 */
export function computeNexusDefenseRankScore(params: {
  highestWaveByMap: Record<string, number>;
  clearedMapIds: string[];
  bossesDefeated: number;
  tacticalQuizzesSolved: number;
  totalEnemiesPurged: number;
  bestEndlessWave: number;
}): number {
  const mapSum = Object.values(params.highestWaveByMap).reduce(
    (acc, w) => acc + Math.min(25, Math.max(0, w)) * 55,
    0
  ); // up to 3 * 25 * 55 = 4,125 theoretical, let's weight cleanly below
  const bestSingleMapWave = Math.max(0, ...Object.values(params.highestWaveByMap));
  const campaignWaveScore = Math.min(1800, bestSingleMapWave * 105);
  const mapMasteryScore = Math.min(1800, params.clearedMapIds.length * 600);
  const multiMapProgress = Math.min(750, Math.round(mapSum * 0.2));
  const endlessSkillScore =
    params.bestEndlessWave > 15
      ? Math.min(900, Math.round(Math.sqrt(params.bestEndlessWave - 15) * 210))
      : 0;
  const bossScore = Math.min(600, params.bossesDefeated * 60);
  const auditScore = Math.min(450, params.tacticalQuizzesSolved * 45);
  const purgeScore = Math.min(300, Math.floor(Math.sqrt(Math.max(0, params.totalEnemiesPurged)) * 9));

  return Math.min(
    6000,
    Math.round(
      campaignWaveScore +
        mapMasteryScore +
        multiMapProgress +
        endlessSkillScore +
        bossScore +
        auditScore +
        purgeScore
    )
  );
}

export function createInitialNexusDefenseSave(): NexusDefenseCloudSave {
  return {
    version: 1,
    highestWaveByMap: {},
    clearedMapIds: [],
    totalEnemiesPurged: 0,
    bossesDefeated: 0,
    tacticalQuizzesSolved: 0,
    bestEndlessWave: 0,
    rankScore: 0,
    lastSavedAt: Date.now(),
  };
}
