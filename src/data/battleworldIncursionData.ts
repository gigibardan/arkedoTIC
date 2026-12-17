import { BattleworldIncursionCloudSave } from '../types';

export type HeroUniverse = 'Earth-828' | 'Earth-10005' | 'Earth-616';

export interface BattleworldHeroDef {
  id: string;
  codename: string;
  earth: HeroUniverse;
  nameRo: string;
  nameEn: string;
  roleRo: string;
  roleEn: string;
  weaponRo: string;
  weaponEn: string;
  ultNameRo: string;
  ultNameEn: string;
  csConceptRo: string;
  csConceptEn: string;
  primaryColor: string;
  accentColor: string;
  icon: string;
  unlockCost: number;
  baseHp: number;
  baseDamage: number;
  fireIntervalMs: number;
  speed: number;
  projectileSpeed: number;
  critChance: number;
  weaponPattern: 'tether' | 'cards' | 'beam' | 'shield' | 'flame' | 'gladiator';
}

export interface SquadSynergyDef {
  id: string;
  nameRo: string;
  nameEn: string;
  descRo: string;
  descEn: string;
  icon: string;
  color: string;
  checkActive: (squadIds: string[]) => boolean;
}

export interface BattleworldSectorDef {
  id: string;
  index: number;
  nameRo: string;
  nameEn: string;
  subtitleRo: string;
  subtitleEn: string;
  earthLabel: string;
  bossNameRo: string;
  bossNameEn: string;
  bossTitleRo: string;
  bossTitleEn: string;
  wavesCount: number;
  isEndless?: boolean;
  difficulty: number;
  rewardShards: number;
  bgPrimary: string;
  bgSecondary: string;
  gridColor: string;
  accentHex: string;
}

export interface BattleworldTechCardDef {
  id: string;
  titleRo: string;
  titleEn: string;
  descRo: string;
  descEn: string;
  csTag: string;
  icon: string;
  color: string;
}

export interface IncursionTechChallenge {
  id: string;
  topicRo: string;
  topicEn: string;
  promptRo: string;
  promptEn: string;
  options: string[];
  correctIdx: number;
  explanationRo: string;
  explanationEn: string;
}

export interface BattleworldAchievementDef {
  id: string;
  titleRo: string;
  titleEn: string;
  descRo: string;
  descEn: string;
  icon: string;
}

export const BATTLEWORLD_HEROES: BattleworldHeroDef[] = [
  {
    id: 'reed_828',
    codename: 'REED-828',
    earth: 'Earth-828',
    nameRo: 'Reed-828 · Arhitect Cuantic',
    nameEn: 'Reed-828 · Quantum Architect',
    roleRo: 'Control & Grafuri',
    roleEn: 'Graph & Tether Control',
    weaponRo: 'Puls Elastic Cuantic (străpunge și leagă 2 ținte)',
    weaponEn: 'Elastic Quantum Tether (pierces & chains 2 targets)',
    ultNameRo: 'Pod Singularitate',
    ultNameEn: 'Singularity Bridge',
    csConceptRo: 'Algoritmi pe Grafuri & Arbore de Acoperire',
    csConceptEn: 'Graph Traversal & Spanning Trees',
    primaryColor: '#38bdf8',
    accentColor: '#e0f2fe',
    icon: '🧬',
    unlockCost: 0,
    baseHp: 135,
    baseDamage: 24,
    fireIntervalMs: 310,
    speed: 255,
    projectileSpeed: 640,
    critChance: 0.14,
    weaponPattern: 'tether',
  },
  {
    id: 'gambit_x',
    codename: 'GAMBIT-X',
    earth: 'Earth-10005',
    nameRo: 'Gambit-X · Asul Cinetic',
    nameEn: 'Gambit-X · Kinetic Packet Ace',
    roleRo: 'Burst & Critice',
    roleEn: 'Burst & Critical Strike',
    weaponRo: '3 Cărți Cinetice Explozive în evantai',
    weaponEn: '3-Card Kinetic Fan Spread with AoE Burst',
    ultNameRo: 'Chintă 52-Bit',
    ultNameEn: '52-Bit Royal Flush',
    csConceptRo: 'Vectori (Arrays) & Entropie Criptografică',
    csConceptEn: 'Arrays & Cryptographic Entropy',
    primaryColor: '#f472b6',
    accentColor: '#fbcfe8',
    icon: '🃏',
    unlockCost: 0,
    baseHp: 115,
    baseDamage: 17,
    fireIntervalMs: 280,
    speed: 285,
    projectileSpeed: 680,
    critChance: 0.24,
    weaponPattern: 'cards',
  },
  {
    id: 'cap_sam',
    codename: 'SENTINEL-616',
    earth: 'Earth-616',
    nameRo: 'Sentinel Wing · Scut Vibranium',
    nameEn: 'Sentinel Wing · Vibranium Router',
    roleRo: 'Tanc & Ricoșeu',
    roleEn: 'Shield Tank & Ricochet',
    weaponRo: 'Disc Vibranium cu 3 Ricoșeuri automate',
    weaponEn: 'Vibranium Shield Disc (3 Auto-Bounces)',
    ultNameRo: 'Dom Firewall Aegis',
    ultNameEn: 'Aegis Firewall Dome',
    csConceptRo: 'Rutare Pachete de Rețea & Firewall AES-256',
    csConceptEn: 'Network Packet Routing & AES-256 Firewall',
    primaryColor: '#60a5fa',
    accentColor: '#f8fafc',
    icon: '🛡️',
    unlockCost: 0,
    baseHp: 165,
    baseDamage: 26,
    fireIntervalMs: 360,
    speed: 265,
    projectileSpeed: 620,
    critChance: 0.12,
    weaponPattern: 'shield',
  },
  {
    id: 'cyclops_prime',
    codename: 'OPTIC-PRIME',
    earth: 'Earth-10005',
    nameRo: 'Cyclops-Prime · Laser Rubin',
    nameEn: 'Cyclops-Prime · Optic Raycaster',
    roleRo: 'Sniper & Raycast',
    roleEn: 'Piercing Raycaster',
    weaponRo: 'Rază Optică Rubin de mare viteză + knockback',
    weaponEn: 'High-Velocity Ruby Optic Laser + Knockback',
    ultNameRo: 'Matrice Optic Sweep',
    ultNameEn: 'Wide-Array Optic Sweep',
    csConceptRo: 'Raycasting 2D & Matrici de Coliziune',
    csConceptEn: '2D Raycasting & Collision Matrices',
    primaryColor: '#fb7185',
    accentColor: '#ffe4e6',
    icon: '🕶️',
    unlockCost: 160,
    baseHp: 120,
    baseDamage: 32,
    fireIntervalMs: 250,
    speed: 250,
    projectileSpeed: 900,
    critChance: 0.2,
    weaponPattern: 'beam',
  },
  {
    id: 'johnny_828',
    codename: 'TORCH-828',
    earth: 'Earth-828',
    nameRo: 'Torch-828 · Overclock Termic',
    nameEn: 'Torch-828 · Thermal Overclock',
    roleRo: 'Multithreading & DoT',
    roleEn: 'Parallel Threads & Burn',
    weaponRo: 'Proiectile Supernova cu ardere continuă',
    weaponEn: 'Supernova Plasma Bolts with Thermal Burn',
    ultNameRo: 'Centură Supernova',
    ultNameEn: 'Supernova Overclock Ring',
    csConceptRo: 'Procesare Paralelă & Management Termic CPU',
    csConceptEn: 'Multithreading & CPU Thermal Scaling',
    primaryColor: '#fb923c',
    accentColor: '#fef3c7',
    icon: '🔥',
    unlockCost: 240,
    baseHp: 125,
    baseDamage: 22,
    fireIntervalMs: 220,
    speed: 295,
    projectileSpeed: 720,
    critChance: 0.16,
    weaponPattern: 'flame',
  },
  {
    id: 'gladiator_616',
    codename: 'VANGUARD-X',
    earth: 'Earth-616',
    nameRo: 'Gladiator-616 · Scut Battleworld',
    nameEn: 'Gladiator-616 · Battleworld Shield',
    roleRo: 'Undă de Șoc & Vindecare',
    roleEn: 'Shockwave & Squad Heal',
    weaponRo: 'Arc dublu Chrono-Slash + ricoșeu greu',
    weaponEn: 'Dual Chrono-Slash Arc + Heavy Ricochet',
    ultNameRo: 'Impact Incursion Breaker',
    ultNameEn: 'Incursion Breaker',
    csConceptRo: 'Sincronizare Fire & Mutexuri fără Deadlock',
    csConceptEn: 'Concurrency Locks & Deadlock Recovery',
    primaryColor: '#fbbf24',
    accentColor: '#34d399',
    icon: '⚔️',
    unlockCost: 340,
    baseHp: 185,
    baseDamage: 30,
    fireIntervalMs: 320,
    speed: 260,
    projectileSpeed: 640,
    critChance: 0.18,
    weaponPattern: 'gladiator',
  },
];

export const SQUAD_SYNERGIES: SquadSynergyDef[] = [
  {
    id: 'fantastic_link',
    nameRo: 'Legătură Cuantică Earth-828',
    nameEn: 'Earth-828 Quantum Link',
    descRo: '+25% rază explozie & ricoșeu (Reed-828 + Torch-828)',
    descEn: '+25% blast & chain radius (Reed-828 + Torch-828)',
    icon: '🌌',
    color: 'text-sky-300',
    checkActive: (ids) => ids.includes('reed_828') && ids.includes('johnny_828'),
  },
  {
    id: 'mutant_protocol',
    nameRo: 'Protocol Mutant Earth-10005',
    nameEn: 'Earth-10005 Mutant Protocol',
    descRo: '+18% șansă lovitură critică (Gambit-X + Cyclops-Prime)',
    descEn: '+18% critical hit chance (Gambit-X + Cyclops-Prime)',
    icon: '✖️',
    color: 'text-pink-300',
    checkActive: (ids) => ids.includes('gambit_x') && ids.includes('cyclops_prime'),
  },
  {
    id: 'vanguard_bastion',
    nameRo: 'Bastion Vibranium 616',
    nameEn: '616 Vibranium Bastion',
    descRo: '+35 HP maxim & +25% viteză regenerare scut (Sentinel + Gladiator)',
    descEn: '+35 Max HP & +25% faster shield regen (Sentinel + Gladiator)',
    icon: '🛡️',
    color: 'text-amber-300',
    checkActive: (ids) => ids.includes('cap_sam') && ids.includes('gladiator_616'),
  },
  {
    id: 'triple_convergence',
    nameRo: 'Convergență Triplă a Universurilor',
    nameEn: 'Triple Universe Convergence',
    descRo: '+16% viteză tragere & încărcare Ultimată (3 eroi din 3 Earth-uri)',
    descEn: '+16% fire rate & Ult charge (3 heroes from 3 distinct Earths)',
    icon: '⚛️',
    color: 'text-emerald-300',
    checkActive: (ids) => {
      const earths = new Set(
        ids
          .map((id) => BATTLEWORLD_HEROES.find((h) => h.id === id)?.earth)
          .filter(Boolean)
      );
      return earths.size >= 3;
    },
  },
];

export const BATTLEWORLD_SECTORS: BattleworldSectorDef[] = [
  {
    id: 'baxter_828',
    index: 1,
    nameRo: 'Earth-828 · Turnul Cuantic Baxter',
    nameEn: 'Earth-828 · Baxter Quantum Spire',
    subtitleRo: 'Incursiune Nivel 1 · Oprește dronele de recunoaștere ale lui Victor',
    subtitleEn: 'Incursion Level 1 · Halt Victor’s Quantum Recon Swarm',
    earthLabel: 'EARTH-828 ↔ EARTH-616',
    bossNameRo: 'Doombot Mk-IV Prime',
    bossNameEn: 'Doombot Mk-IV Prime',
    bossTitleRo: 'Santinela Cuantică din Latveria',
    bossTitleEn: 'Latverian Quantum Sentinel',
    wavesCount: 4,
    difficulty: 1.0,
    rewardShards: 150,
    bgPrimary: '#061529',
    bgSecondary: '#0b223d',
    gridColor: 'rgba(56, 189, 248, 0.14)',
    accentHex: '#38bdf8',
  },
  {
    id: 'xmansion_10005',
    index: 2,
    nameRo: 'Earth-10005 · Seiful Cerebro',
    nameEn: 'Earth-10005 · X-Mansion Cerebro Vault',
    subtitleRo: 'Coliziune Mutantă · Apără nodurile Cerebro de santinele infectate',
    subtitleEn: 'Mutant Collision · Defend Cerebro Nodes from Hijacked Sentinels',
    earthLabel: 'EARTH-10005 ↔ EARTH-828',
    bossNameRo: 'Santinela Cerebro Hijacker',
    bossNameEn: 'Cerebro Hijacker Sentinel',
    bossTitleRo: 'Prototip Omega reprogramat de Doom',
    bossTitleEn: 'Doom-Reprogrammed Omega Prototype',
    wavesCount: 4,
    difficulty: 1.3,
    rewardShards: 210,
    bgPrimary: '#130c2b',
    bgSecondary: '#1f123f',
    gridColor: 'rgba(244, 114, 182, 0.14)',
    accentHex: '#f472b6',
  },
  {
    id: 'tva_loom',
    index: 3,
    nameRo: 'TVA Loom · Firele Temporale Rupte',
    nameEn: 'TVA Loom · Broken Timeline Threads',
    subtitleRo: 'Ramuri Temporale · Închide breșele de timp înainte de colaps',
    subtitleEn: 'Timeline Branches · Seal Multiverse Tears Before Collapse',
    earthLabel: 'TVA SECTOR-00 ↔ MULTIVERSE',
    bossNameRo: 'Chrono-Warden',
    bossNameEn: 'Chrono-Warden',
    bossTitleRo: 'Țesătorul Ramurilor Temporale',
    bossTitleEn: 'Sovereign Thread Weaver',
    wavesCount: 5,
    difficulty: 1.6,
    rewardShards: 280,
    bgPrimary: '#061c17',
    bgSecondary: '#0c2e24',
    gridColor: 'rgba(52, 211, 153, 0.15)',
    accentHex: '#34d399',
  },
  {
    id: 'doomstadt_latveria',
    index: 4,
    nameRo: 'Castelul Doomstadt · Nucleul Latveria',
    nameEn: 'Castle Doomstadt · Latveria Core',
    subtitleRo: '„New Mask, Same Task” · Străpunge scutul lui Victor Prime',
    subtitleEn: '“New Mask, Same Task” · Shatter Victor Prime’s Firewall',
    earthLabel: 'LATVERIA NEXUS-9',
    bossNameRo: 'Victor Prime',
    bossNameEn: 'Victor Prime',
    bossTitleRo: 'Arhitectul Doomsday (Faza I)',
    bossTitleEn: 'Architect of Doomsday (Phase I)',
    wavesCount: 5,
    difficulty: 1.95,
    rewardShards: 360,
    bgPrimary: '#04120c',
    bgSecondary: '#0a2417',
    gridColor: 'rgba(16, 185, 129, 0.18)',
    accentHex: '#10b981',
  },
  {
    id: 'patchwork_battleworld',
    index: 5,
    nameRo: 'Battleworld · Convergența Finală',
    nameEn: 'Patchwork Battleworld · Final Convergence',
    subtitleRo: 'Planeta cârpită din fragmente de lumi · Înfruntă-l pe Suveranul Doom',
    subtitleEn: 'Stitched Planet of Dead Worlds · Confront Sovereign Victor',
    earthLabel: 'BATTLEWORLD CORE-Ω',
    bossNameRo: 'God-Emperor Victor',
    bossNameEn: 'God-Emperor Victor',
    bossTitleRo: 'Suveranul Suprem Battleworld',
    bossTitleEn: 'Supreme Sovereign of Battleworld',
    wavesCount: 6,
    difficulty: 2.35,
    rewardShards: 520,
    bgPrimary: '#1a0a18',
    bgSecondary: '#0b1e1c',
    gridColor: 'rgba(251, 191, 36, 0.16)',
    accentHex: '#fbbf24',
  },
  {
    id: 'endless_incursion',
    index: 6,
    nameRo: 'Endless Battleworld · Incursiune Infinită',
    nameEn: 'Endless Battleworld · Infinite Incursion',
    subtitleRo: 'Valuri infinite cu Boși din 3 în 3 runde · Mod Leaderboard & Record',
    subtitleEn: 'Infinite Scaling Waves with Bosses Every 3 Waves · Record Mode',
    earthLabel: 'INFINITE CONVERGENCE',
    bossNameRo: 'Doomsday Avatar',
    bossNameEn: 'Doomsday Avatar',
    bossTitleRo: 'Entitate Multiversală Escaladată',
    bossTitleEn: 'Escalating Multiverse Entity',
    wavesCount: 999,
    isEndless: true,
    difficulty: 1.25,
    rewardShards: 180,
    bgPrimary: '#080e1e',
    bgSecondary: '#151232',
    gridColor: 'rgba(139, 92, 246, 0.16)',
    accentHex: '#a78bfa',
  },
];

export const BATTLEWORLD_TECH_CARDS: BattleworldTechCardDef[] = [
  {
    id: 'multishot',
    titleRo: 'Multishot Pachete (+1 Proiectil)',
    titleEn: 'Packet Multishot (+1 Projectile)',
    descRo: 'Fiecare atac al echipei trimite încă 1 proiectil paralel.',
    descEn: 'Every squad attack launches +1 extra parallel projectile.',
    csTag: 'Parallelism',
    icon: '🔀',
    color: 'from-cyan-500/20 to-blue-600/20 border-cyan-400/50',
  },
  {
    id: 'overclock',
    titleRo: 'Clock Boost 4.2 GHz (+22% Viteză Tragere)',
    titleEn: '4.2 GHz Overclock (+22% Fire Rate)',
    descRo: 'Reduce intervalul dintre atacuri pentru toți cei 3 eroi.',
    descEn: 'Reduces attack cooldown for all 3 active heroes.',
    csTag: 'CPU Clock',
    icon: '⚡',
    color: 'from-amber-500/20 to-orange-600/20 border-amber-400/50',
  },
  {
    id: 'vibranium_aes',
    titleRo: 'Armură AES-256 (+35 HP & Scut Full)',
    titleEn: 'AES-256 Armor (+35 Max HP & Full Heal)',
    descRo: 'Crește HP maxim și reface imediat 50 HP echipei.',
    descEn: 'Increases Max HP by 35 and restores 50 HP immediately.',
    csTag: 'Encryption',
    icon: '🛡️',
    color: 'from-emerald-500/20 to-teal-600/20 border-emerald-400/50',
  },
  {
    id: 'herbie_overdrive',
    titleRo: 'H.E.R.B.I.E. Turbo (+45% Daune Dronă)',
    titleEn: 'H.E.R.B.I.E. Overdrive (+45% Drone DPS)',
    descRo: 'Drona H.E.R.B.I.E. trage mai rapid și colectează sharduri de la distanță.',
    descEn: 'H.E.R.B.I.E. fires faster and expands XP shard magnet range.',
    csTag: 'AI Companion',
    icon: '🤖',
    color: 'from-sky-500/20 to-indigo-600/20 border-sky-400/50',
  },
  {
    id: 'recursive_ricochet',
    titleRo: 'Ricoșeu Recursiv (+2 Sărituri & +18% DMG)',
    titleEn: 'Recursive Ricochet (+2 Bounces & +18% DMG)',
    descRo: 'Proiectilele ricoșează spre inamici apropiați și lovesc mai tare.',
    descEn: 'Projectiles bounce to nearby foes with +18% bonus damage.',
    csTag: 'Recursion',
    icon: '🔁',
    color: 'from-pink-500/20 to-rose-600/20 border-pink-400/50',
  },
  {
    id: 'branch_prediction',
    titleRo: 'Branch Prediction (+15% Crit & +12% Viteză)',
    titleEn: 'Branch Prediction (+15% Crit & +12% Speed)',
    descRo: 'Crește șansa de lovitură critică și mobilitatea pe hartă.',
    descEn: 'Boosts critical strike chance and movement speed.',
    csTag: 'CPU Pipeline',
    icon: '🎯',
    color: 'from-violet-500/20 to-purple-600/20 border-violet-400/50',
  },
  {
    id: 'timeline_stitch',
    titleRo: 'Împletire Temporală (+35% Încărcare Ultimată)',
    titleEn: 'Timeline Stitch (+35% Ult Charge Speed)',
    descRo: 'Încarcă abilitatea Ultimată mult mai rapid și scade cooldown-ul Dash.',
    descEn: 'Charges Hero Ultimate much faster and reduces Dash cooldown.',
    csTag: 'Async Queue',
    icon: '⏳',
    color: 'from-teal-500/20 to-emerald-600/20 border-teal-400/50',
  },
  {
    id: 'quantum_siphon',
    titleRo: 'Sifon Cuantic (+4 HP la fiecare Breșă / Elite)',
    titleEn: 'Quantum Siphon (+4 HP per Rift & Elite)',
    descRo: 'Vindecă echipa la închiderea portalurilor și eliminarea boșilor.',
    descEn: 'Heals squad when sealing incursion rifts or defeating elites.',
    csTag: 'Garbage Collect',
    icon: '💚',
    color: 'from-lime-500/20 to-emerald-600/20 border-lime-400/50',
  },
];

export const INCURSION_TECH_CHALLENGES: IncursionTechChallenge[] = [
  {
    id: 'bin_22',
    topicRo: 'Conversie Binar → Zecimal',
    topicEn: 'Binary → Decimal Shield Key',
    promptRo: 'Scutul lui Doom cere cheia binară `10110`₂ în zecimal pentru dezactivare:',
    promptEn: 'Doom’s shield requires binary key `10110`₂ in decimal to disarm:',
    options: ['20', '22', '24', '18'],
    correctIdx: 1,
    explanationRo: '1×16 + 0×8 + 1×4 + 1×2 + 0×1 = 22!',
    explanationEn: '16 + 4 + 2 = 22!',
  },
  {
    id: 'xor_gate',
    topicRo: 'Porți Logice (XOR)',
    topicEn: 'Boolean Logic Gate (XOR)',
    promptRo: 'Semnalul portalului este `1 XOR 1` OR `0 AND 1`. Care este rezultatul final?',
    promptEn: 'Portal signal evaluates `(1 XOR 1) OR (0 AND 1)`. What is the output?',
    options: ['0 (FALSE)', '1 (TRUE)', 'NULL', '2'],
    correctIdx: 0,
    explanationRo: '1 XOR 1 = 0, iar 0 AND 1 = 0; deci 0 OR 0 = 0!',
    explanationEn: '1 XOR 1 = 0 and 0 AND 1 = 0, so 0 OR 0 = 0!',
  },
  {
    id: 'https_port',
    topicRo: 'Rețelistică & Securitate',
    topicEn: 'Networking & Encryption Ports',
    promptRo: 'Pe ce port standard rulează traficul securizat HTTPS între Earth-828 și Earth-616?',
    promptEn: 'Which standard port secures encrypted HTTPS communication?',
    options: ['21', '80', '443', '3306'],
    correctIdx: 2,
    explanationRo: 'Portul 443 este standardul HTTPS (TLS criptat).',
    explanationEn: 'Port 443 is the standard encrypted HTTPS port.',
  },
  {
    id: 'big_o_binary_search',
    topicRo: 'Eficiența Algoritmilor',
    topicEn: 'Algorithm Time Complexity',
    promptRo: 'Reed-828 caută un univers într-un vector sortat de 1.000.000 noduri prin Căutare Binară:',
    promptEn: 'Reed-828 runs Binary Search on a sorted array of 1,000,000 worlds. Complexity:',
    options: ['O(n²)', 'O(n)', 'O(log n)', 'O(2ⁿ)'],
    correctIdx: 2,
    explanationRo: 'Căutarea binară înjumătățește spațiul la fiecare pas → O(log n) (~20 pași).',
    explanationEn: 'Binary search halves the search space each step → O(log n).',
  },
  {
    id: 'cpp_modulo',
    topicRo: 'C++ Operatori',
    topicEn: 'C++ Modulo Operator',
    promptRo: 'În C++, ce valoare returnează expresia `19 % 5 + 2 * 3`?',
    promptEn: 'In C++, what does `19 % 5 + 2 * 3` evaluate to?',
    options: ['9', '10', '7', '12'],
    correctIdx: 1,
    explanationRo: '19 % 5 = 4 (restul împărțirii), 2 * 3 = 6 → 4 + 6 = 10.',
    explanationEn: '19 % 5 = 4, 2 * 3 = 6 → 4 + 6 = 10.',
  },
  {
    id: 'dns_role',
    topicRo: 'Protocol Internet',
    topicEn: 'Internet Naming Protocol',
    promptRo: 'Ce protocol traduce numele domeniului `baxter.earth828` în adresă IP numerică?',
    promptEn: 'Which protocol translates domain names into numeric IP addresses?',
    options: ['DHCP', 'DNS', 'FTP', 'SMTP'],
    correctIdx: 1,
    explanationRo: 'DNS (Domain Name System) funcționează ca agenda telefonică a internetului.',
    explanationEn: 'DNS (Domain Name System) resolves hostnames into IP addresses.',
  },
  {
    id: 'ram_vs_rom',
    topicRo: 'Arhitectura PC',
    topicEn: 'Computer Memory Architecture',
    promptRo: 'Care memorie este volatilă și pierde starea incursiunii când reactorul rămâne fără curent?',
    promptEn: 'Which memory type is volatile and clears when power is lost?',
    options: ['SSD NVMe', 'RAM', 'ROM BIOS', 'Flash USB'],
    correctIdx: 1,
    explanationRo: 'RAM (Random Access Memory) păstrează datele doar cât timp sistemul are energie.',
    explanationEn: 'RAM loses stored data immediately once power is removed.',
  },
  {
    id: 'hex_ff',
    topicRo: 'Sistem Hexazecimal',
    topicEn: 'Hexadecimal Encoding',
    promptRo: 'Codul RGB `#FF00FF` pentru cărțile cinetice ale lui Gambit-X combină roșu și albastru. Cât este `FF`₁₆?',
    promptEn: 'Gambit-X’s magenta card `#FF00FF` uses `FF`₁₆ intensity. What is `FF` in decimal?',
    options: ['128', '255', '256', '199'],
    correctIdx: 1,
    explanationRo: '15×16 + 15 = 255 (valoarea maximă pe 8 biți / 1 byte).',
    explanationEn: '15×16 + 15 = 255 (maximum 8-bit unsigned byte value).',
  },
  {
    id: 'ddos_mitigation',
    topicRo: 'Apărare Cibernetică',
    topicEn: 'Cybersecurity Defense',
    promptRo: 'Mii de Doombot-uri inundă același server simultan ca să îl blocheze. Cum se numește atacul?',
    promptEn: 'Thousands of bots flood one server simultaneously to take it offline. Attack type:',
    options: ['Phishing', 'DDoS', 'SQL Injection', 'Keylogger'],
    correctIdx: 1,
    explanationRo: 'DDoS (Distributed Denial of Service) supraîncarcă serviciul cu trafic distribuit.',
    explanationEn: 'DDoS (Distributed Denial of Service) overwhelms targets using botnets.',
  },
  {
    id: 'stack_lifo',
    topicRo: 'Structuri de Date',
    topicEn: 'Data Structures (Stack)',
    promptRo: 'TVA salvează ultimele ramuri temporale într-o Stivă (`Stack`). După ce regulă sunt extrase?',
    promptEn: 'The TVA stores timeline snapshots in a Stack. Which order are items popped?',
    options: ['FIFO (First In First Out)', 'LIFO (Last In First Out)', 'Aleatoriu', 'Sortat alfabetic'],
    correctIdx: 1,
    explanationRo: 'Stiva funcționează după principiul LIFO — ultimul element adăugat iese primul.',
    explanationEn: 'A Stack follows LIFO (Last In, First Out).',
  },
  {
    id: 'sql_select',
    topicRo: 'Baze de Date SQL',
    topicEn: 'SQL Query Filter',
    promptRo: 'Ce clauză SQL folosește H.E.R.B.I.E. pentru a filtra doar eroii din `earth = "Earth-828"`?',
    promptEn: 'Which SQL clause filters heroes where `earth = "Earth-828"`?',
    options: ['ORDER BY', 'GROUP BY', 'WHERE', 'JOIN'],
    correctIdx: 2,
    explanationRo: 'Clauza `WHERE` filtrează rândurile care respectă condiția dată.',
    explanationEn: 'The `WHERE` clause filters rows matching a condition.',
  },
  {
    id: 'html_semantic',
    topicRo: 'Web & SEO Semantic',
    topicEn: 'Semantic HTML & SEO',
    promptRo: 'Care etichetă JSON-LD ajută motoarele de căutare să afișeze date bogate despre un joc video?',
    promptEn: 'Which Schema.org type describes a browser game for rich search snippets?',
    options: ['VideoGame', 'Recipe', 'Invoice', 'LocalBusiness'],
    correctIdx: 0,
    explanationRo: '`@type: VideoGame` oferă metadate despre gen, platformă și rating motoarelor de căutare.',
    explanationEn: '`@type: VideoGame` provides rich game metadata to search engines.',
  },
];

export const BATTLEWORLD_ACHIEVEMENTS: BattleworldAchievementDef[] = [
  {
    id: 'first_incursion',
    titleRo: 'Gardian Earth-828',
    titleEn: 'Earth-828 Guardian',
    descRo: 'Finalizează Sectorul 1 (Turnul Cuantic Baxter).',
    descEn: 'Clear Sector 1 (Baxter Quantum Spire).',
    icon: '🌌',
  },
  {
    id: 'cerebro_savior',
    titleRo: 'Protocol Mutant X',
    titleEn: 'X-Mansion Savior',
    descRo: 'Învinge Santinela Cerebro în Sectorul 2.',
    descEn: 'Defeat the Cerebro Hijacker in Sector 2.',
    icon: '✖️',
  },
  {
    id: 'doomstadt_breaker',
    titleRo: 'Spărgătorul de Scuturi',
    titleEn: 'Doomstadt Breaker',
    descRo: 'Învinge-l pe Victor Prime în Castelul Doomstadt.',
    descEn: 'Defeat Victor Prime in Castle Doomstadt.',
    icon: '🏰',
  },
  {
    id: 'battleworld_legend',
    titleRo: 'Salvatorul Battleworld',
    titleEn: 'Battleworld Liberator',
    descRo: 'Câștigă Convergența Finală (Sector 5).',
    descEn: 'Win the Final Convergence (Sector 5).',
    icon: '👑',
  },
  {
    id: 'tech_master_5',
    titleRo: 'Arhitect H.E.R.B.I.E.',
    titleEn: 'H.E.R.B.I.E. Tech Ace',
    descRo: 'Rezolvă 5 provocări Tech Override corect.',
    descEn: 'Solve 5 Tech Override challenges correctly.',
    icon: '🧠',
  },
  {
    id: 'full_roster',
    titleRo: 'Asamblare Multivers',
    titleEn: 'Multiverse Assemble',
    descRo: 'Deblochează toți cei 6 eroi ai echipei.',
    descEn: 'Unlock all 6 Multiverse Heroes.',
    icon: '⚡',
  },
];

export function createInitialBattleworldSave(): BattleworldIncursionCloudSave {
  return {
    version: 1,
    clearedSectorIds: [],
    bestWaveBySector: {},
    bestEndlessWave: 0,
    totalBossesDefeated: 0,
    totalRiftsSealed: 0,
    techOverridesSolved: 0,
    shards: 100,
    unlockedHeroIds: ['reed_828', 'gambit_x', 'cap_sam'],
    squadHeroIds: ['reed_828', 'gambit_x', 'cap_sam'],
    heroLevels: {
      reed_828: 1,
      gambit_x: 1,
      cap_sam: 1,
    },
    unlockedAchievements: [],
    herbieLevel: 1,
    totalDamageDealt: 0,
    rankScore: 0,
    lastSavedAt: Date.now(),
  };
}

/**
 * Fair, balanced Arcade scoring (max 6,000 raw => max 3,000 XP via arcadeRegistry normalizeXP)
 */
export function computeBattleworldRankScore(save: BattleworldIncursionCloudSave): number {
  const sectorScore = save.clearedSectorIds.length * 640; // max 5*640 = 3200
  const endlessScore = Math.min(1200, save.bestEndlessWave * 80);
  const heroUnlockScore = Math.max(0, save.unlockedHeroIds.length - 3) * 220; // max 660
  const techScore = Math.min(540, save.techOverridesSolved * 45);
  const bossScore = Math.min(400, save.totalBossesDefeated * 40);
  const raw = sectorScore + endlessScore + heroUnlockScore + techScore + bossScore;
  return Math.min(6000, Math.round(raw));
}
