import {
  doc,
  setDoc,
  getDoc,
  collection,
  addDoc,
  onSnapshot,
  updateDoc,
  deleteDoc,
  query,
  orderBy,
  limit,
  getDocs,
  type Unsubscribe,
} from 'firebase/firestore';
import { db, isCloudConnected } from './firebase';

export interface GameDefinition {
  id: string;
  titleRo: string;
  titleEn: string;
  category: string;
  categoryEn: string;
  iconName: string;
  descRo: string;
  descEn: string;
  gradeBadge: string;
}

export interface GameSettings {
  allGamesOpen: boolean;
  gameStatus: Record<string, boolean>; // true = deschis, false = inchis de profesor
  customMessage: string;
  updatedAt: number;
}

export interface StudentUnlockRequest {
  id?: string;
  gameId: string;
  gameTitle: string;
  studentName: string;
  studentAvatar: string;
  timestamp: number;
  status: 'pending' | 'resolved';
}

export const ALL_GAMES: GameDefinition[] = [
  {
    id: 'typing',
    titleRo: 'Vitezomanul Tastaturii',
    titleEn: 'Speed Typing TIC',
    category: 'Viteză & Tastatură',
    categoryEn: 'Typing & Speed',
    iconName: 'Keyboard',
    descRo: 'Tastează termeni reali din TIC (procesor, memorie, folder) contra cronometru.',
    descEn: 'Type curriculum computer science words under time pressure.',
    gradeBadge: 'Clasa V-VI',
  },
  {
    id: 'mouse',
    titleRo: 'Țintește & Click',
    titleEn: 'Mouse Precision',
    category: 'Periferice & Reflexe',
    categoryEn: 'Peripherals & Reflexes',
    iconName: 'MousePointer',
    descRo: 'Țintește și elimină fișiere virusate cu reflexe rapide și precizie de mouse.',
    descEn: 'Aim and click corrupted file nodes rapidly.',
    gradeBadge: 'Clasa V-VI',
  },
  {
    id: 'mouse_v2',
    titleRo: 'Maestrul Mouse-ului 2.0 (Cyber Clicker)',
    titleEn: 'Mouse Master Pro 2.0 (Cyber Clicker)',
    category: 'Periferice & Clicker',
    categoryEn: 'Peripherals & Clicker',
    iconName: 'Zap',
    descRo: 'Versiunea 2 super-complexă: circuite optice, scroll-storm, selecție lasso, bătălii CPS și laborator upgrade-uri DPI.',
    descEn: 'Ultra-advanced V2: circuit tracing, scroll-storm, lasso select, boss CPS frenzy, and DPI hardware lab.',
    gradeBadge: 'Versiunea 2.0 PRO',
  },
  {
    id: '2048',
    titleRo: '2048 Binar TIC',
    titleEn: 'Binary 2048',
    category: 'Binar & Matematică',
    categoryEn: 'Binary Math',
    iconName: 'Binary',
    descRo: 'Combină puterile lui 2 (2, 4, 8, 16... 1024, 2048) prin tastele săgeți.',
    descEn: 'Merge binary powers of 2 up to 2048.',
    gradeBadge: 'Clasa V-VI',
  },
  {
    id: 'pcbuilder',
    titleRo: 'Atelierul PC & Arhitectură',
    titleEn: 'Custom PC Builder',
    category: 'Hardware & Arhitectură',
    categoryEn: 'Hardware & Architecture',
    iconName: 'Cpu',
    descRo: 'Asamblează componente compatibile (CPU, RAM, Placă de bază, GPU, SSD) într-o carcasă.',
    descEn: 'Assemble matching PC components in a virtual rig.',
    gradeBadge: 'Unitatea 1',
  },
  {
    id: 'detective',
    titleRo: 'Detectivul Cyber-Safe',
    titleEn: 'Cyber-Safe Detective',
    category: 'Securitate & Internet',
    categoryEn: 'Security & Internet',
    iconName: 'ShieldCheck',
    descRo: 'Investighează capcane de phishing, linkuri false și pop-up-uri înșelătoare.',
    descEn: 'Investigate phishing traps, fake URLs, and suspicious popups.',
    gradeBadge: 'Unitatea 3',
  },
  {
    id: 'files',
    titleRo: 'Managerul de Fișiere',
    titleEn: 'File Tree Master',
    category: 'Sistem de Operare',
    categoryEn: 'Operating System',
    iconName: 'Folder',
    descRo: 'Organizează documente, imagini și muzică în structuri de directoare arborescente corecte.',
    descEn: 'Sort and organize file trees cleanly.',
    gradeBadge: 'Unitatea 2',
  },
  {
    id: 'binary_factory',
    titleRo: 'Fabrica Binară',
    titleEn: 'Binary Converter Factory',
    category: 'Binar & Matematică',
    categoryEn: 'Binary Math',
    iconName: 'Zap',
    descRo: 'Activează comutatoarele de biți (128, 64, 32, 16, 8, 4, 2, 1) pentru a forma numere zecimale.',
    descEn: 'Convert decimal targets into 8-bit binary packets.',
    gradeBadge: 'Unitatea 1',
  },
  {
    id: 'maze',
    titleRo: 'Labirintul Algoritmilor',
    titleEn: 'Algorithm Maze Runner',
    category: 'Algoritmi & Logică',
    categoryEn: 'Algorithms & Logic',
    iconName: 'Bot',
    descRo: 'Programează robotul Arky prin comenzi secvențiale (Înainte, Rotește, Colectează) spre ieșire.',
    descEn: 'Program Arky step-by-step through grid labyrinths.',
    gradeBadge: 'Algoritmi',
  },
  {
    id: 'firewall',
    titleRo: 'Apărătorul Firewall',
    titleEn: 'Firewall Packet Defender',
    category: 'Securitate & Internet',
    categoryEn: 'Security & Internet',
    iconName: 'ShieldAlert',
    descRo: 'Filtrează pachetele de date legitime și respinge atacurile malware și flood DDoS.',
    descEn: 'Filter TCP/IP packets and block DDoS attacks.',
    gradeBadge: 'Unitatea 3',
  },
  {
    id: 'rgb_pixel',
    titleRo: 'Maestrul Culorilor RGB',
    titleEn: 'RGB Pixel Studio',
    category: 'Grafică & Pixeli',
    categoryEn: 'Graphics & Pixels',
    iconName: 'Palette',
    descRo: 'Amestecă cele trei canale primare (Roșu, Verde, Albastru: 0-255) pentru a reproduce culori țintă.',
    descEn: 'Master color mixing with red, green, and blue channels.',
    gradeBadge: 'Grafică Digitală',
  },
  {
    id: 'byte_slider',
    titleRo: 'Convertor Unități Binar',
    titleEn: 'Byte & Bit Converter',
    category: 'Memorie & Unități',
    categoryEn: 'Storage & Units',
    iconName: 'Layers',
    descRo: 'Calculează capacități de stocare convertind rapid între B, KB, MB, GB și TB.',
    descEn: 'Scale and convert storage quantities smoothly.',
    gradeBadge: 'Unitatea 1',
  },
  {
    id: 'file_drop',
    titleRo: 'Căsuța de Sortare Fișiere',
    titleEn: 'File Drop Sorter',
    category: 'Sistem de Operare',
    categoryEn: 'Operating System',
    iconName: 'FileDown',
    descRo: 'Prinde fișierele în cădere și sortează-le după extensie (.docx, .jpg, .mp3, .zip, .exe).',
    descEn: 'Catch falling files and classify by extension.',
    gradeBadge: 'Unitatea 2',
  },
  {
    id: 'virus_sweeper',
    titleRo: 'Mina Cybernetică',
    titleEn: 'Cyber Sweeper',
    category: 'Algoritmi & Logică',
    categoryEn: 'Logic & Scanning',
    iconName: 'Biohazard',
    descRo: 'Găsește sectoarele corupte și izolează virușii fără a declanșa o infectare de sistem.',
    descEn: 'Uncover malware clusters using proximity counts.',
    gradeBadge: 'Securitate',
  },
  {
    id: 'cyber_dino',
    titleRo: 'Cyber Dinozaurul TIC',
    titleEn: 'Cyber Dino Runner',
    category: 'Arcade Clasic',
    categoryEn: 'Classic Arcade',
    iconName: 'Footprints',
    descRo: 'Sari peste bug-uri de sistem, cabluri deconectate și firewall-uri într-o cursă nesfârșită.',
    descEn: 'Leap over bugs and firewalls in endless retro sprint.',
    gradeBadge: 'Arcade',
  },
  {
    id: 'redstone_lab',
    titleRo: 'Laboratorul Redstone',
    titleEn: 'Redstone Logic Lab',
    category: 'Binar & Porți Logice',
    categoryEn: 'Logic Gates',
    iconName: 'Boxes',
    descRo: 'Circuite logice stil Minecraft: porți AND, OR, NOT, XOR, decodificatoare și sumatoare binare.',
    descEn: 'Minecraft-inspired logic circuits and gates.',
    gradeBadge: 'Logic & Porți',
  },
  {
    id: 'voxel_architect',
    titleRo: 'Voxel Architect 3D',
    titleEn: 'Minecraft Voxel Architect',
    category: '3D & Creativ',
    categoryEn: '3D & Creativity',
    iconName: 'Boxes',
    descRo: 'Construcții voxel tridimensionale de hardware, monitoare, procesoare și servere.',
    descEn: 'Build 3D voxel architectures and hardware models.',
    gradeBadge: '3D & Creativ',
  },
  {
    id: 'roblox_clicker',
    titleRo: 'Roblox Clicker Duel',
    titleEn: 'Roblox Blox Clicker',
    category: 'Arcade & Clicker',
    categoryEn: 'Arcade & Clicker',
    iconName: 'Flame',
    descRo: 'Minează Blox-Coins, cumpără servere cloud, deblochează pet-uri și mărește puterea de calcul.',
    descEn: 'Tap Blox-Coins and purchase hardware server upgrades.',
    gradeBadge: 'Clicker',
  },
  {
    id: 'page_craft',
    titleRo: 'PageCraft: Arhitectul de Tabele & Layout',
    titleEn: 'PageCraft: Table & Layout Architect',
    category: 'Documente & Machetare',
    categoryEn: 'Documents & Layout',
    iconName: 'LayoutTemplate',
    descRo: 'Atelierul arcade de design grafic: tabele rapide, îmbinare celule, text wrapping în timp real, proporții imagini și paginare A4.',
    descEn: 'Arcade document design studio: rapid tables, cell merging, real-time text wrapping, aspect ratio clinics, and A4 page layout.',
    gradeBadge: 'Unitatea 4B',
  },
  {
    id: 'hacker_defense',
    titleRo: 'Hacker vs. Defender 1v1',
    titleEn: 'Hacker vs Defender 1v1',
    category: 'Securitate Cibernetică',
    categoryEn: 'Cybersecurity',
    iconName: 'ShieldAlert',
    descRo: 'Atacatorul lansează valuri de Troieni, Phishing și forțare parolă; Apărătorul activează Firewall, Antivirus sau 2FA. La 45s rolurile se inversează!',
    descEn: 'Attacker launches tactical waves of Trojans, Phishing and Brute-force; Defender counters with Firewall, Antivirus or 2FA. Roles swap at 45s!',
    gradeBadge: 'Securitate 1v1',
  },
  {
    id: 'cyber_snake',
    titleRo: 'Cyber Snake: Șarpele Algoritmic 🐍',
    titleEn: 'Cyber Snake: Algorithmic Serpent 🐍',
    category: 'Gândire Algoritmică & Scratch',
    categoryEn: 'Algorithmic Thinking & Scratch',
    iconName: 'Cpu',
    descRo: 'Colectează blocuri de cod Scratch (Mergi 10 pași, Dacă perete Ocolește, Repetă de 4 ori) pentru a compila algoritmi, obține scuturi și devora virușii roșii ce patrulează!',
    descEn: 'Collect Scratch code blocks (Move 10 steps, If wall Turn, Repeat 4x) to compile algorithms, earn shields, and defeat patrolling red bugs!',
    gradeBadge: 'Scratch & Algo',
  },
  {
    id: 'circuit_master',
    titleRo: 'Circuit Master Retro 80s: Arduino & Smart City ⚡',
    titleEn: 'Circuit Master Retro 80s: Arduino & Smart City ⚡',
    category: 'Robotică & Circuite Smart City',
    categoryEn: 'Robotics & Smart City Circuits',
    iconName: 'Cpu',
    descRo: 'Simulator hardware retro: conectează senzori (LDR, PIR, Ultrasonic, Gas MQ-2), evită scurtcircuitele, gestionează evenimente multitasking millis() și salvează orașul inteligent!',
    descEn: 'Retro hardware simulator: wire Arduino breadboards (LDR, PIR, Ultrasonic, MQ-2 Gas), avoid short circuits, dispatch millis() non-blocking events, and stabilize the Smart City grid!',
    gradeBadge: 'Robotică Clasa VII-VIII',
  },
  {
    id: 'cyber_invaders',
    titleRo: 'Cyber Invaders: Galaxia Codului & Bug Buster 🚀👾',
    titleEn: 'Cyber Invaders: Code Galaxy & Bug Buster 🚀👾',
    category: 'Arcade Clasic & Shooters',
    categoryEn: 'Classic Arcade & Shooters',
    iconName: 'Rocket',
    descRo: 'Arcade retro legendar în stil Space Invaders: pilotează Nava Arky pe magistrala plăcii de bază, spulberă valuri de viermi Troieni, spyware și ransomware, colectează capsule de overclock și învinge boșii Zero-Day!',
    descEn: 'Legendary retro Space Invaders arcade: pilot the Arky Sentinel across the motherboard bus, blast waves of Trojan worms, spyware and ransomware, catch overclock trivia capsules, and defeat Zero-Day bosses!',
    gradeBadge: 'Arcade & Reflexe Clasa V-VIII',
  },
  {
    id: 'cyber_pacman',
    titleRo: 'Cyber Pac-Man: Labirintul Biților & Algoritmul Neon 🟡👾',
    titleEn: 'Cyber Pac-Man: The Neon Motherboard Maze 🟡👾',
    category: 'Arcade Clasic & Labirint',
    categoryEn: 'Classic Arcade & Maze',
    iconName: 'Gamepad2',
    descRo: 'Joc arcade retro legendar din 1980 adaptat pe placa de bază: ghidează-l pe Cyber Pac-Man prin circuitele neon, mănâncă toți biții de date, activează pastilele de Firewall și pune virușii Troieni în carantină!',
    descEn: 'Legendary 1980 retro arcade reborn on the motherboard: guide Cyber Pac-Man across neon PCB tracks, devour all data bits, trigger Firewall Power-Pellets, and quarantine Trojan ghosts!',
    gradeBadge: 'Arcade & Gândire Algoritmică',
  },
  {
    id: 'cyber_arkanoid',
    titleRo: 'Cyber Arkanoid: Spărgătorul de Firewall 🧱⚡',
    titleEn: 'Cyber Arkanoid: Firewall Breaker 🧱⚡',
    category: 'Arcade Clasic & Reflexe',
    categoryEn: 'Classic Arcade & Reflexes',
    iconName: 'Gamepad2',
    descRo: 'Clasicul Arkanoid din 1986 reimaginat cibernetic: respinge Sfera Cuantică prin 6 sectoare, prinde capsule cu Laser, Multi-Sferă, Plasmă și Magnet, și distruge Nucleul AI Corupt!',
    descEn: 'Classic 1986 Arkanoid reborn in cyberspace: deflect the Quantum Bit through 6 sectors, catch Laser, Multi-Ball, Plasma & Magnet capsules, and purge the Rogue AI Kernel!',
    gradeBadge: 'Arcade Retro Clasa V-VIII',
  },
  {
    id: 'cyber_frogger',
    titleRo: 'Cyber Frogger: Traversarea Rețelei 🐸⚡',
    titleEn: 'Cyber Frogger: Network Hopper 🐸⚡',
    category: 'Arcade Clasic & Rețele',
    categoryEn: 'Classic Arcade & Networks',
    iconName: 'Gamepad2',
    descRo: 'Clasicul Frogger din 1981 în rețeaua Internet: sari peste autostrada cu Troieni și Phishing, traversează râul de date pe pachete și țestoase Sync până în cele 5 Porturi Server!',
    descEn: 'Classic 1981 Frogger across the Internet: dodge Trojan & Phishing traffic, hop across Data Logs and diving Sync Turtles, and dock into all 5 Server Ports!',
    gradeBadge: 'Arcade & Rețele TIC',
  },
  {
    id: 'cyber_sokoban',
    titleRo: 'Cyber Sokoban: Inginerul de Servere 🤖📦',
    titleEn: 'Cyber Sokoban: Data Center Architect 🤖📦',
    category: 'Logică & Algoritmi Complecși',
    categoryEn: 'Complex Logic & Algorithms',
    iconName: 'Cpu',
    descRo: 'Puzzle legendar din 1982 cu 12 nivele complexe: ghidează robotul Arky-Bot, împinge lăzi de date, deschide porți laser prin senzori P, traversează portaluri cuantice și previne deadlock-urile!',
    descEn: 'Legendary 1982 puzzle with 12 complex vaults: guide Arky-Bot, push encrypted crates, trigger laser gates with pressure plates, warp via quantum portals, and prevent deadlocks!',
    gradeBadge: 'Logică Avansată V-VIII',
  },
  {
    id: 'cyber_asteroids',
    titleRo: 'Cyber Asteroids: Reactorul Vectorial ☄️🚀',
    titleEn: 'Cyber Asteroids: Vector Command ☄️🚀',
    category: 'Arcade Clasic & Fizică 2D',
    categoryEn: 'Classic Arcade & 2D Physics',
    iconName: 'Gamepad2',
    descRo: 'Clasicul Asteroids din 1979 reimaginat vectorial: alege din 3 nave stelare, sparge asteroizi cu inerție newtoniană 360°, înfruntă OZN-uri AI și Bossul Dreadnought cu lasere Triple, EMP și Time Freeze!',
    descEn: 'Classic 1979 Asteroids reborn in neon vector space: pick 3 starships, shatter splitting asteroids with 360° Newtonian thrust, battle AI saucers & Dreadnought Bosses using Triple Laser, EMP & Time Freeze!',
    gradeBadge: 'Arcade Retro Clasa V-VIII',
  },
  {
    id: 'vice_leonida_world',
    titleRo: 'Vice Leonida: Open World (GTA 6 Story Sandbox) 🗺️🌴',
    titleEn: 'Vice Leonida: Open World (GTA 6 Story Sandbox) 🗺️🌴',
    category: 'Open-World, Coding & Rețele',
    categoryEn: 'Open-World, Coding & Networks',
    iconName: 'Compass',
    descRo: 'Hartă liberă 2D a statului Leonida (6 regiuni: Vice City, Leonida Keys, Port Gellhorn, Grassrivers, Mount Kalaga, Ambrosia) cu 5 vehicule pilotabile (inclusiv Airboat pe apă), urmăriri VCPD 1★–5★ și 6 misiuni TIC/C++/Arduino.',
    descEn: 'Free-roam 2D State of Leonida map (6 regions: Vice City, Keys, Port Gellhorn, Grassrivers, Mount Kalaga, Ambrosia) with 5 drivable vehicles (including swamp Airboat), 1★–5★ chases & 6 CS/C++/Arduino missions.',
    gradeBadge: 'Open-World V-VIII',
  },
  {
    id: 'vice_leonida_clicker',
    titleRo: 'Vice Leonida: Cyber Syndicate Clicker (GTA 6 Empire) 💎⚡',
    titleEn: 'Vice Leonida: Cyber Syndicate Clicker (GTA 6 Empire) 💎⚡',
    category: 'Clicker Strategic, Rețele & Cyber',
    categoryEn: 'Strategy Clicker, Networks & Cyber',
    iconName: 'Zap',
    descRo: 'Joc single-player complex cu 12 districte în statul Leonida, botnet GPU, echipaj GTA 6 (Lucia, Jason, Cal), urmăriri VCPD Cyber-Heat 1★–5★, Prestige și jafuri TIC/C++/Binar cu salvare în Cloud.',
    descEn: 'Deep single-player clicker with 12 Leonida districts, GPU botnets, GTA 6 crew (Lucia, Jason, Cal), 1★–5★ Cyber-Heat chases, Prestige cycles & CS/Binary vault heists with Cloud Save.',
    gradeBadge: 'Syndicate Clicker V-VIII',
  },
  {
    id: 'vice_leonida',
    titleRo: 'Vice Leonida VI: Cyber Runner (GTA 6 Tech) 🌴⚡',
    titleEn: 'Vice Leonida VI: Cyber Runner (GTA 6 Tech) 🌴⚡',
    category: 'Cyber-Curier, Rețele & Binar',
    categoryEn: 'Cyber Courier, Networks & Binary',
    iconName: 'Zap',
    descRo: 'Inspirat din GTA 6 (Leonida & Vice City): schimbă live între Lucia și Jason, traversează Vice Beach, Venetian Causeway, Port Gellhorn și Grassrivers Airboat, sparge Relay Vaults cu Binar, Porți Logice și C++!',
    descEn: 'Inspired by GTA 6 (Leonida & Vice City): switch live between Lucia & Jason across Vice Beach, Venetian Causeway, Port Gellhorn & Grassrivers Airboat while cracking Binary, Logic Gates & C++ Relay Vaults!',
    gradeBadge: 'Cyber Tech V-VIII',
  },
  {
    id: 'doomsday_protocol',
    titleRo: 'Doomsday Protocol: Multiverse Core Clicker ⚛️🛡️',
    titleEn: 'Doomsday Protocol: Multiverse Core Clicker ⚛️🛡️',
    category: 'Clicker Strategic, Armură & Securitate',
    categoryEn: 'Strategy Clicker, Tech Tree & Cyber Defense',
    iconName: 'Cpu',
    descRo: 'Combină Clicker Hardware/Boți/Cloud (FLOPS), Breșe Firewall, Boși Doomsday Virus la 60s cu comenzi Terminal Linux, puzzle Binar/Porți Logice la Overheat, Armură Hero-Tech & Multiverse Reset cu salvare Cloud.',
    descEn: 'Hybrid Hardware/Bot/Cloud Clicker (FLOPS), Multiverse Firewall breaches, 60s Doomsday Virus Bosses with Linux Terminal strikes, Binary/Logic Overheat puzzles, Hero Armor Tech Tree & Cloud Save.',
    gradeBadge: 'Multiverse Clicker V-VIII',
  },
  {
    id: 'real_or_ai',
    titleRo: 'Real sau AI? Laborator Forensic (30 Cazuri · 2026) 🔍🛡️',
    titleEn: 'Real or AI? Forensic Media Lab (30 Cases · 2026) 🔍🛡️',
    category: 'Deepfake, C2PA, SynthID & EU AI Act',
    categoryEn: 'Deepfake, C2PA, SynthID & EU AI Act',
    iconName: 'Shield',
    descRo: 'Investighează 30 de cazuri reale din 6 categorii: imagini cu lupă 2×, text LLM, cod cu halucinații, spectrograme vocale, fraude phishing și standarde 2026 (C2PA, SynthID, EU AI Act Art. 50). Scor echitabil max 3.000 XP.',
    descEn: 'Audit 30 cases across 6 forensic tracks: 2× zoom image simulations, LLM text, hallucinated code, audio spectrograms, phishing scams, and 2026 C2PA/SynthID/EU AI Act Art. 50 standards. Fair 3,000 XP cap.',
    gradeBadge: 'Forensic 2026 · V-XII',
  },
  {
    id: 'bac_oji_predictor',
    titleRo: 'OJI / BAC Info 2027: Predictor C++ & Pseudocod 📐💻',
    titleEn: 'OJI / BAC 2027: C++ & Pseudocode Predictor 📐💻',
    category: 'Pseudocod S.II, Grile S.I, OJI & Complexitate',
    categoryEn: 'Pseudocode, Exam Grids, Olympiad & Complexity',
    iconName: 'Code2',
    descRo: '30 de subiecte verificate matematic după tiparele BAC & OJI (2022–2026) și predicții 2027. Comută instant între Pseudocod și C++20, vezi tabelul de execuție pas cu pas și primește nota simulată (1,00–10,00). Max 3.000 XP echitabil.',
    descEn: '30 mathematically verified problems modeled on 2022–2026 Romanian CS exams & 2027 predictions. Dual Pseudocode/C++20 toggle, step-by-step variable trace tables, and simulated 1.00–10.00 grade. Fair 3,000 XP cap.',
    gradeBadge: 'BAC & OJI 2027 · IX-XII',
  },
  {
    id: 'phish_shield_2027',
    titleRo: 'PhishShield 2027: Atacuri AI, Vishing & Inbox 🛡️',
    titleEn: 'PhishShield 2027: AI Attacks, Vishing & Inbox 🛡️',
    category: 'Phishing AI, Vishing, Smishing & QRishing',
    categoryEn: 'AI Phishing, Vishing, Smishing & QRishing',
    iconName: 'ShieldAlert',
    descRo: 'Simulator SOC interactiv cu 24 de scenarii reale inspirate de datele DNSC: emailuri AI cu verificare SPF/DKIM, apeluri vocale clonate (vishing), SMS false, stickere QR și mesaje legitime. Plafon echitabil 3.000 XP.',
    descEn: 'Interactive 24-case SOC simulator grounded in real cyber-fraud patterns: AI emails with SPF/DKIM checks, voice cloning vishing calls, smishing, QRishing, and legitimate checks. Fair 3,000 XP cap.',
    gradeBadge: 'Cyber 2027 · V-XII',
  },
  {
    id: 'what_is_millionaire',
    titleRo: 'Milionarul TIC: Ce este X? (Show TV 63 Întrebări) 💰🧠',
    titleEn: 'Tech Millionaire: What Is X? (TV Quiz 63 Questions) 💰🧠',
    category: 'Logică TIC, Rețele, Securitate & AI',
    categoryEn: 'Tech Concepts, Networks, Cyber & AI',
    iconName: 'Trophy',
    descRo: 'Format Vreau să fiu Milionar cu 63 de întrebări esențiale „Ce este un algoritm?”, „Ce este un IP?”, „Ce este IoT?”: 4 variante, cronometru jos, 4 ajutoare, explicație imediată și praguri sigure. Scor echitabil max 3.000 XP.',
    descEn: 'Who Wants to Be a Millionaire TV quiz on 63 searchable "What is X?" CS concepts: 4 options, live bottom timer, 4 lifelines, post-answer explanations & fair 3,000 XP cap.',
    gradeBadge: 'Quiz TV V-VIII',
  },
  {
    id: 'battleworld_incursion',
    titleRo: 'Battleworld: Doomsday Incursion (3 Eroi × Multivers) ⚔️🌌',
    titleEn: 'Battleworld: Doomsday Incursion (Multiverse Squad) ⚔️🌌',
    category: 'Strategie Multivers, Eroi & Cyber TIC',
    categoryEn: 'Multiverse Action-RPG & Cyber Tech',
    iconName: 'Swords',
    descRo: 'Inspirat de Avengers: Doomsday (Dec 2026): controlează o echipă de 3 eroi (Reed-828, Gambit-X, Sentinel-616, Cyclops-Prime, Torch-828, Gladiator), oprește Incursiunile pe 5 sectoare + Endless, folosește Tech Override cu H.E.R.B.I.E. și învinge-l pe Victor!',
    descEn: 'Inspired by Avengers: Doomsday (Dec 2026): command a 3-hero multiverse squad across 5 Battleworld sectors + Endless, seal dimensional rifts, solve H.E.R.B.I.E. Tech Overrides to shatter Boss Shields & unlock heroes!',
    gradeBadge: 'Doomsday 2026 · V-VIII',
  },
  {
    id: 'cyber_dash_beat_wave',
    titleRo: 'Cyber Dash: Beat Wave (Geometry × Roblox Obby) 🌊⚡',
    titleEn: 'Cyber Dash: Beat Wave (Geometry × Roblox Obby) 🌊⚡',
    category: 'Ritm Web Audio, Gravitație & Obby',
    categoryEn: 'Rhythm Platformer, Gravity & Obby',
    iconName: 'Zap',
    descRo: 'Gameplay ultra-rapid cu un singur buton sincronizat pe beat Web Audio: 6 nivele + Endless Obby, 5 vehicule (Cube, Ship, Wave 45°, Ball, UFO), portaluri de gravitație inversă, lasere Obby & Practice Mode.',
    descEn: 'Ultra-fast one-tap rhythm & gravity dash synced to Web Audio beat synths: 6 progressive stages + Endless Obby, 5 vehicles (Cube, Ship, Wave 45°, Ball, UFO), inverse gravity portals, Obby lasers & Practice Mode.',
    gradeBadge: 'Beat Wave V-VIII',
  },
  {
    id: 'cyber_pulse_dash',
    titleRo: 'Cyber Pulse Dash: Rhythm & Boolean Gates ⚡🎵',
    titleEn: 'Cyber Pulse Dash: Rhythm & Logic Runner ⚡🎵',
    category: 'Ritm, Reflex & Porți Boolene',
    categoryEn: 'Rhythm Platformer & Boolean Logic',
    iconName: 'Zap',
    descRo: 'Platformer ritmic stil Geometry Dash sincronizat BPM: 5 nivele + Mod Endless, 4 vehicule (Cub, Navă, Wave 45°, UFO), Porți Boolene în zbor, Checkpoints de antrenament, Skinuri & Salvare Cloud.',
    descEn: 'BPM-synced Geometry Dash style rhythm runner: 5 tracks + Endless Hyperdrive, 4 vehicles (Cube, Ship, 45° Wave, UFO), Boolean Logic forks, Practice Checkpoints, Skin Garage & Cloud Save.',
    gradeBadge: 'Rhythm & CS V-VIII',
  },
  {
    id: 'nexus_defense_td',
    titleRo: 'Nexus Defense TD: Cyber Tower Defense 🗼⚡',
    titleEn: 'Nexus Defense TD: Cyber Tower Defense 🗼⚡',
    category: 'Tower Defense, Rețele & Securitate',
    categoryEn: 'Tower Defense, Networks & Cyber',
    iconName: 'ShieldAlert',
    descRo: 'Plasează și upgradează 5 turele cibernetice (Firewall Laser, Cryo-Cooler, Antivirus Sniper, Regex Trap, Quantum Beam) pe 3 hărți + Mod Endless împotriva Troienilor, Ransomware și Boșilor DDoS.',
    descEn: 'Build and upgrade 5 cyber turrets (Firewall Laser, Cryo-Cooler, Antivirus Sniper, Regex Trap, Quantum Beam) across 3 maps + Endless Mode vs Trojans, Ransomware & DDoS Bosses.',
    gradeBadge: 'Tower Defense V-VIII',
  },
  {
    id: 'ai_swarm_survivors',
    titleRo: 'AI Swarm Survivors: Rogue Protocol 🤖⚡',
    titleEn: 'AI Swarm Survivors: Rogue Protocol 🤖⚡',
    category: 'Roguelike Acțiune & Upgrade-uri',
    categoryEn: 'Action Roguelike & Upgrades',
    iconName: 'Cpu',
    descRo: 'Supraviețuire Bullet-Heaven inspirată din Vampire Survivors & sisteme AI: 3 agenți cibernetici, 3 arene, 6 arme automate cu evoluții, Dash cu i-frames, Terminale de Hack și Boși Zero-Day!',
    descEn: 'Bullet-Heaven Action Roguelike inspired by Vampire Survivors & AI Swarms: 3 cyber agents, 3 arenas, 6 auto-weapons with evolutions, i-frame Dash, Hack Terminals & Zero-Day Bosses!',
    gradeBadge: 'Roguelike V-VIII',
  },
  {
    id: 'duel',
    titleRo: 'Arena Duel 1v1',
    titleEn: 'Multiplayer 1v1 Duel Arena',
    category: 'Multiplayer 1v1',
    categoryEn: 'Multiplayer 1v1',
    iconName: 'Swords',
    descRo: 'Confruntare 1 la 1 în timp real între colegi cu sincronizare live prin camere de duel.',
    descEn: 'Real-time 1v1 head-to-head student showdown.',
    gradeBadge: 'Multiplayer',
  },
  {
    id: 'cybercity',
    titleRo: 'Metropola Cyber City (Simulator Urban TIC)',
    titleEn: 'Cyber City Builder (ICT Urban Sim)',
    category: 'Simulare & Economie',
    categoryEn: 'Simulation & Strategy',
    iconName: 'Building2',
    descRo: 'Proiectează o metropolă tehnologică sustenabilă: centre cloud, energie solară, rețea 5G/6G, securitate cibernetică și gestionare de incidente.',
    descEn: 'Design a sustainable tech metropolis: cloud data centers, solar arrays, 5G/6G towers, cyber defense grid, and incident response.',
    gradeBadge: 'Simulare TIC',
  },
];

const LOCAL_STORAGE_SETTINGS_KEY = 'arkyedu_game_settings';
const LOCAL_STORAGE_REQUESTS_KEY = 'arkyedu_game_unlock_requests';
const DEFAULT_CUSTOM_MESSAGE = 'Acest joc este închis de profesor, solicită deschiderea.';

export const DEFAULT_GAME_SETTINGS: GameSettings = {
  allGamesOpen: true,
  gameStatus: {}, // gol = toate sunt implicit deschise
  customMessage: DEFAULT_CUSTOM_MESSAGE,
  updatedAt: Date.now(),
};

/**
 * Returnează dacă un joc este deschis pentru elevi.
 * Regula: TOATE JOCURILE SUNT IMPLICIT DESCHISE (default true).
 */
export function isGameOpen(settings: GameSettings | null | undefined, gameId: string): boolean {
  if (!settings) return true;
  // Dacă profesorul a oprit comutatorul general:
  if (!settings.allGamesOpen) {
    // Permis doar dacă e explicit true
    return settings.gameStatus[gameId] === true;
  }
  // Altfel, deschis implicit dacă nu e explicit false
  return settings.gameStatus[gameId] !== false;
}

/**
 * Obține setările din LocalStorage (fallback sigur offline)
 */
export function getLocalGameSettings(): GameSettings {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_SETTINGS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        allGamesOpen: parsed.allGamesOpen ?? true,
        gameStatus: parsed.gameStatus ?? {},
        customMessage: parsed.customMessage || DEFAULT_CUSTOM_MESSAGE,
        updatedAt: parsed.updatedAt || Date.now(),
      };
    }
  } catch {
    // ignore
  }
  return { ...DEFAULT_GAME_SETTINGS };
}

/**
 * Salvează setările în LocalStorage și emite eveniment local
 */
export function saveLocalGameSettings(settings: GameSettings): void {
  try {
    localStorage.setItem(LOCAL_STORAGE_SETTINGS_KEY, JSON.stringify(settings));
    window.dispatchEvent(new CustomEvent('arkyedu_game_settings_changed', { detail: settings }));
  } catch {
    // ignore
  }
}

/**
 * Ascultă modificările de setări jocuri în timp real (Firestore + LocalStorage)
 */
export function subscribeGameSettings(callback: (settings: GameSettings) => void): Unsubscribe {
  // Trimite imediat starea curentă din cache local
  callback(getLocalGameSettings());

  let firestoreUnsub: Unsubscribe | null = null;

  if (isCloudConnected && db) {
    try {
      const docRef = doc(db, 'setari_jocuri', 'status');
      firestoreUnsub = onSnapshot(
        docRef,
        (snap) => {
          if (snap.exists()) {
            const data = snap.data();
            const synced: GameSettings = {
              allGamesOpen: data.allGamesOpen ?? true,
              gameStatus: data.gameStatus ?? {},
              customMessage: data.customMessage || DEFAULT_CUSTOM_MESSAGE,
              updatedAt: data.updatedAt || Date.now(),
            };
            saveLocalGameSettings(synced);
            callback(synced);
          } else {
            // Dacă nu există încă pe Firestore, creăm cu valorile implicite (toate deschise)
            const initial = getLocalGameSettings();
            setDoc(docRef, initial).catch(() => {});
            callback(initial);
          }
        },
        (err) => {
          console.warn('[GameControl] Eroare ascultare setari cloud, fallback local:', err);
          callback(getLocalGameSettings());
        }
      );
    } catch (e) {
      console.warn('[GameControl] Firestore init listener error:', e);
    }
  }

  // Ascultător pentru evenimente locale / schimbări între tab-uri
  const handleLocalChange = (e: Event) => {
    const custom = e as CustomEvent<GameSettings>;
    if (custom.detail) {
      callback(custom.detail);
    } else {
      callback(getLocalGameSettings());
    }
  };

  const handleStorageChange = (e: StorageEvent) => {
    if (e.key === LOCAL_STORAGE_SETTINGS_KEY) {
      callback(getLocalGameSettings());
    }
  };

  window.addEventListener('arkyedu_game_settings_changed', handleLocalChange);
  window.addEventListener('storage', handleStorageChange);

  return () => {
    if (firestoreUnsub) firestoreUnsub();
    window.removeEventListener('arkyedu_game_settings_changed', handleLocalChange);
    window.removeEventListener('storage', handleStorageChange);
  };
}

/**
 * Comută starea unui joc individual (Deschis / Închis)
 */
export async function toggleGameLock(gameId: string, shouldBeOpen: boolean): Promise<void> {
  const current = getLocalGameSettings();
  const updated: GameSettings = {
    ...current,
    gameStatus: {
      ...current.gameStatus,
      [gameId]: shouldBeOpen,
    },
    updatedAt: Date.now(),
  };

  saveLocalGameSettings(updated);

  if (isCloudConnected && db) {
    try {
      const docRef = doc(db, 'setari_jocuri', 'status');
      await setDoc(docRef, updated, { merge: true });
    } catch (err) {
      console.error('[GameControl] Eroare la actualizare Firestore:', err);
    }
  }
}

/**
 * Comutator General: Deschide sau Închide Toate Jocurile
 */
export async function setAllGamesOpen(open: boolean): Promise<void> {
  const current = getLocalGameSettings();
  const newStatus: Record<string, boolean> = {};
  
  // Setăm explicit starea fiecărui joc
  ALL_GAMES.forEach((g) => {
    newStatus[g.id] = open;
  });

  const updated: GameSettings = {
    ...current,
    allGamesOpen: open,
    gameStatus: newStatus,
    updatedAt: Date.now(),
  };

  saveLocalGameSettings(updated);

  if (isCloudConnected && db) {
    try {
      const docRef = doc(db, 'setari_jocuri', 'status');
      await setDoc(docRef, updated, { merge: true });
    } catch (err) {
      console.error('[GameControl] Eroare salvare comutator general Firestore:', err);
    }
  }
}

/**
 * Actualizează mesajul personalizat afișat elevilor
 */
export async function updateCustomLockMessage(message: string): Promise<void> {
  const current = getLocalGameSettings();
  const updated: GameSettings = {
    ...current,
    customMessage: message.trim() || DEFAULT_CUSTOM_MESSAGE,
    updatedAt: Date.now(),
  };

  saveLocalGameSettings(updated);

  if (isCloudConnected && db) {
    try {
      const docRef = doc(db, 'setari_jocuri', 'status');
      await setDoc(docRef, { customMessage: updated.customMessage, updatedAt: updated.updatedAt }, { merge: true });
    } catch (err) {
      console.error('[GameControl] Eroare salvare mesaj personalizat:', err);
    }
  }
}

/**
 * Trimite o solicitare de deschidere din partea unui elev către profesor
 */
export async function sendUnlockRequest(
  gameId: string,
  studentName: string,
  studentAvatar: string = '🎓'
): Promise<boolean> {
  const game = ALL_GAMES.find((g) => g.id === gameId);
  const gameTitle = game ? game.titleRo : gameId;
  const safeName = studentName.trim() || 'Elev Anonim';

  const newReq: StudentUnlockRequest = {
    id: `req_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
    gameId,
    gameTitle,
    studentName: safeName,
    studentAvatar,
    timestamp: Date.now(),
    status: 'pending',
  };

  // Salvare locală
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_REQUESTS_KEY);
    const existing: StudentUnlockRequest[] = raw ? JSON.parse(raw) : [];
    // Păstrăm ultimele 50
    const updated = [newReq, ...existing.filter((r) => r.gameId !== gameId || r.studentName !== safeName)].slice(0, 50);
    localStorage.setItem(LOCAL_STORAGE_REQUESTS_KEY, JSON.stringify(updated));
    window.dispatchEvent(new CustomEvent('arkyedu_unlock_requests_changed', { detail: updated }));
  } catch {
    // ignore
  }

  // Trimitere către Firestore
  if (isCloudConnected && db) {
    try {
      const colRef = collection(db, 'solicitari_jocuri');
      await addDoc(colRef, newReq);
      return true;
    } catch (err) {
      console.warn('[GameControl] Nu s-a putut trimite pe Firestore cererea, salvată doar local:', err);
    }
  }

  return true;
}

/**
 * Obține cererile locale de deschidere
 */
export function getLocalUnlockRequests(): StudentUnlockRequest[] {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_REQUESTS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

/**
 * Ascultă cererile de deblocare venite de la elevi (pentru panoul profesorului)
 */
export function subscribeUnlockRequests(callback: (requests: StudentUnlockRequest[]) => void): Unsubscribe {
  callback(getLocalUnlockRequests());

  let firestoreUnsub: Unsubscribe | null = null;

  if (isCloudConnected && db) {
    try {
      const colRef = collection(db, 'solicitari_jocuri');
      const q = query(colRef, orderBy('timestamp', 'desc'), limit(30));
      firestoreUnsub = onSnapshot(
        q,
        (snap) => {
          const cloudRequests: StudentUnlockRequest[] = [];
          snap.forEach((docSnap) => {
            const data = docSnap.data();
            cloudRequests.push({
              id: docSnap.id,
              gameId: data.gameId || '',
              gameTitle: data.gameTitle || '',
              studentName: data.studentName || 'Elev Anonim',
              studentAvatar: data.studentAvatar || '🎓',
              timestamp: data.timestamp || Date.now(),
              status: data.status || 'pending',
            });
          });
          callback(cloudRequests);
        },
        (err) => {
          console.warn('[GameControl] Eroare listener cereri cloud:', err);
          callback(getLocalUnlockRequests());
        }
      );
    } catch (e) {
      console.warn('[GameControl] Listener cereri init error:', e);
    }
  }

  const handleLocalChange = (e: Event) => {
    const custom = e as CustomEvent<StudentUnlockRequest[]>;
    if (custom.detail) {
      callback(custom.detail);
    } else {
      callback(getLocalUnlockRequests());
    }
  };

  window.addEventListener('arkyedu_unlock_requests_changed', handleLocalChange);

  return () => {
    if (firestoreUnsub) firestoreUnsub();
    window.removeEventListener('arkyedu_unlock_requests_changed', handleLocalChange);
  };
}

/**
 * Șterge o cerere de deblocare după ce profesorul a rezolvat-o
 */
export async function deleteUnlockRequest(requestId: string): Promise<void> {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_REQUESTS_KEY);
    if (raw) {
      const existing: StudentUnlockRequest[] = JSON.parse(raw);
      const filtered = existing.filter((r) => r.id !== requestId);
      localStorage.setItem(LOCAL_STORAGE_REQUESTS_KEY, JSON.stringify(filtered));
      window.dispatchEvent(new CustomEvent('arkyedu_unlock_requests_changed', { detail: filtered }));
    }
  } catch {
    // ignore
  }

  if (isCloudConnected && db && !requestId.startsWith('req_')) {
    try {
      const docRef = doc(db, 'solicitari_jocuri', requestId);
      await deleteDoc(docRef);
    } catch (err) {
      console.warn('[GameControl] Eroare ștergere cerere cloud:', err);
    }
  }
}

/**
 * Șterge toate cererile de deblocare
 */
export async function clearAllUnlockRequests(): Promise<void> {
  try {
    localStorage.removeItem(LOCAL_STORAGE_REQUESTS_KEY);
    window.dispatchEvent(new CustomEvent('arkyedu_unlock_requests_changed', { detail: [] }));
  } catch {
    // ignore
  }

  if (isCloudConnected && db) {
    try {
      const colRef = collection(db, 'solicitari_jocuri');
      const snap = await getDocs(colRef);
      snap.forEach((d) => {
        deleteDoc(d.ref).catch(() => {});
      });
    } catch (err) {
      console.warn('[GameControl] Eroare golire cereri cloud:', err);
    }
  }
}
