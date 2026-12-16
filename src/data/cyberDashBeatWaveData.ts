import { CyberDashBeatWaveCloudSave } from '../types';

export type BeatWaveVehicleMode = 'cube' | 'ship' | 'wave' | 'ball' | 'ufo';
export type BeatWaveSynthPackId = 'chiptune_8bit' | 'synthwave_fm' | 'hyper_bass';

export type BeatWaveObjectType =
  | 'spike'
  | 'spike_down'
  | 'block'
  | 'moving_block'
  | 'glitch_platform'
  | 'laser_beam'
  | 'obby_checkpoint'
  | 'saw'
  | 'pad_yellow'
  | 'pad_pink'
  | 'pad_gravity'
  | 'orb_yellow'
  | 'orb_gravity'
  | 'orb_dash'
  | 'portal_cube'
  | 'portal_ship'
  | 'portal_wave'
  | 'portal_ball'
  | 'portal_ufo'
  | 'portal_gravity_flip'
  | 'portal_gravity_norm'
  | 'portal_speed_1x'
  | 'portal_speed_fast'
  | 'portal_speed_hyper'
  | 'beat_ring'
  | 'star_coin'
  | 'finish';

export interface BeatWaveWorldObject {
  id: string;
  type: BeatWaveObjectType;
  x: number;
  y: number;
  w: number;
  h: number;
  coinIndex?: 0 | 1 | 2;
  stageNumber?: number;
  moveAmpY?: number;
  moveSpeed?: number;
  phaseOffset?: number;
}

export interface BeatWaveStageDef {
  id: string;
  index: number;
  nameRo: string;
  nameEn: string;
  difficultyRo: string;
  difficultyEn: string;
  stars: number;
  bpm: number;
  baseSpeed: number;
  lengthPx: number;
  accentHex: string;
  secondaryHex: string;
  bgTopHex: string;
  bgBottomHex: string;
  gridHex: string;
  baseFreq: number;
  subtitleRo: string;
  subtitleEn: string;
  featuredModes: BeatWaveVehicleMode[];
  objects: BeatWaveWorldObject[];
}

export interface BeatWaveChassisDef {
  id: string;
  nameRo: string;
  nameEn: string;
  costShards: number;
  primaryHex: string;
  secondaryHex: string;
  style: 'cyber_core' | 'obby_knight' | 'wave_blade' | 'cobalt_pulse' | 'emerald_volt' | 'solar_apex';
}

export interface BeatWaveTrailDef {
  id: string;
  nameRo: string;
  nameEn: string;
  costShards: number;
  colorA: string;
  colorB: string;
}

export interface BeatWaveSynthPackDef {
  id: BeatWaveSynthPackId;
  nameRo: string;
  nameEn: string;
  descRo: string;
  descEn: string;
  costShards: number;
  waveform: OscillatorType;
}

export interface BeatWaveQuizPrompt {
  id: string;
  topicRo: string;
  topicEn: string;
  questionRo: string;
  questionEn: string;
  options: string[];
  correctIndex: number;
  explainRo: string;
  explainEn: string;
}

export const BW_CANVAS_W = 960;
export const BW_CANVAS_H = 540;
export const BW_GROUND_Y = 448;
export const BW_CEILING_Y = 56;
export const BW_PLAYER_SIZE = 32;

export const BEAT_WAVE_CHASSIS: BeatWaveChassisDef[] = [
  {
    id: 'beat_cyan',
    nameRo: 'Beat Cyan Core',
    nameEn: 'Beat Cyan Core',
    costShards: 0,
    primaryHex: '#22d3ee',
    secondaryHex: '#0f172a',
    style: 'cyber_core',
  },
  {
    id: 'obby_crimson',
    nameRo: 'Obby Runner',
    nameEn: 'Obby Runner',
    costShards: 220,
    primaryHex: '#fb7185',
    secondaryHex: '#1e1b4b',
    style: 'obby_knight',
  },
  {
    id: 'wave_emerald',
    nameRo: 'Volt Matrix 45',
    nameEn: 'Volt Matrix 45',
    costShards: 480,
    primaryHex: '#34d399',
    secondaryHex: '#064e3b',
    style: 'emerald_volt',
  },
  {
    id: 'cobalt_dash',
    nameRo: 'Cobalt Gravity',
    nameEn: 'Cobalt Gravity',
    costShards: 800,
    primaryHex: '#60a5fa',
    secondaryHex: '#172554',
    style: 'cobalt_pulse',
  },
  {
    id: 'amber_overclock',
    nameRo: 'Solar Overclock',
    nameEn: 'Solar Overclock',
    costShards: 1250,
    primaryHex: '#fbbf24',
    secondaryHex: '#451a03',
    style: 'solar_apex',
  },
  {
    id: 'prism_blade',
    nameRo: 'Hypercore Prism',
    nameEn: 'Hypercore Prism',
    costShards: 1900,
    primaryHex: '#f8fafc',
    secondaryHex: '#06b6d4',
    style: 'wave_blade',
  },
];

export const BEAT_WAVE_TRAILS: BeatWaveTrailDef[] = [
  {
    id: 'wave_cyan',
    nameRo: 'Undă Cyan',
    nameEn: 'Cyan Wave',
    costShards: 0,
    colorA: '#22d3ee',
    colorB: '#0ea5e9',
  },
  {
    id: 'obby_emerald',
    nameRo: 'Laser Obby Verde',
    nameEn: 'Emerald Obby Beam',
    costShards: 180,
    colorA: '#34d399',
    colorB: '#10b981',
  },
  {
    id: 'amber_eq',
    nameRo: 'Egalizator Solar',
    nameEn: 'Solar Equalizer',
    costShards: 420,
    colorA: '#fbbf24',
    colorB: '#f97316',
  },
  {
    id: 'crimson_beat',
    nameRo: 'Puls Zero-Day',
    nameEn: 'Zero-Day Pulse',
    costShards: 780,
    colorA: '#fb7185',
    colorB: '#e11d48',
  },
  {
    id: 'prism_spectrum',
    nameRo: 'Spectru Cuantic',
    nameEn: 'Quantum Spectrum',
    costShards: 1300,
    colorA: '#38bdf8',
    colorB: '#f472b6',
  },
];

export const BEAT_WAVE_SYNTH_PACKS: BeatWaveSynthPackDef[] = [
  {
    id: 'chiptune_8bit',
    nameRo: 'Chiptune 8-Bit Arcade',
    nameEn: 'Chiptune 8-Bit Arcade',
    descRo: 'Puls pătratic retro sincronizat precis cu BPM-ul nivelului.',
    descEn: 'Crisp retro square-wave pulse locked tightly to stage BPM.',
    costShards: 0,
    waveform: 'square',
  },
  {
    id: 'synthwave_fm',
    nameRo: 'Synthwave Neon',
    nameEn: 'Neon Synthwave',
    descRo: 'Lead sawtooth cald cu bas analog și armonici de club.',
    descEn: 'Rich sawtooth lead with analog bassline and club harmonics.',
    costShards: 350,
    waveform: 'sawtooth',
  },
  {
    id: 'hyper_bass',
    nameRo: 'Hypercore Sub-Bass',
    nameEn: 'Hypercore Sub-Bass',
    descRo: 'Kick profund și arpegiu rapid pentru modurile 1.4x–1.8x.',
    descEn: 'Deep kick punch and rapid arpeggio built for 1.4x–1.8x hyper drops.',
    costShards: 750,
    waveform: 'triangle',
  },
];

export const BEAT_WAVE_QUIZ_PROMPTS: BeatWaveQuizPrompt[] = [
  {
    id: 'bw_bpm_hz',
    topicRo: 'Acustică Digitală & Ritm',
    topicEn: 'Digital Audio & Rhythm',
    questionRo: 'Un track de 120 BPM are câte bătăi pe secundă (Hz de tact)?',
    questionEn: 'A 120 BPM track produces how many beats per second?',
    options: ['1 bătaie/s', '2 bătăi/s', '4 bătăi/s', '60 bătăi/s'],
    correctIndex: 1,
    explainRo: '120 BPM împărțit la 60 de secunde = exact 2 bătăi pe secundă.',
    explainEn: '120 BPM divided by 60 seconds equals 2 beats per second.',
  },
  {
    id: 'bw_binary_32',
    topicRo: 'Sistem Binar',
    topicEn: 'Binary System',
    questionRo: 'Ce valoare zecimală are numărul binar 10101₂?',
    questionEn: 'What decimal value does binary 10101₂ represent?',
    options: ['17', '19', '21', '25'],
    correctIndex: 2,
    explainRo: '10101₂ = 16 + 0 + 4 + 0 + 1 = 21.',
    explainEn: '10101₂ = 16 + 0 + 4 + 0 + 1 = 21.',
  },
  {
    id: 'bw_audio_44k',
    topicRo: 'Audio Digital',
    topicEn: 'Digital Audio',
    questionRo: 'Care este frecvența standard de eșantionare audio (CD / Web Audio)?',
    questionEn: 'What is the standard CD / Web Audio sampling rate?',
    options: ['8.000 Hz', '44.100 Hz', '120 Hz', '1.024 Hz'],
    correctIndex: 1,
    explainRo: '44.1 kHz (44.100 Hz) acoperă spectrul auditiv uman până la ~20 kHz (Teorema Nyquist).',
    explainEn: '44.1 kHz (44,100 Hz) captures the full human hearing range (~20 kHz via Nyquist).',
  },
  {
    id: 'bw_logic_xor',
    topicRo: 'Porți Logice',
    topicEn: 'Logic Gates',
    questionRo: 'Ce rezultat produce expresia logică (1 XOR 0) && !(0)?',
    questionEn: 'What does the Boolean expression (1 XOR 0) && !(0) evaluate to?',
    options: ['0 (FALSE)', '1 (TRUE)', 'Eroare de compilare', '2'],
    correctIndex: 1,
    explainRo: '1 XOR 0 = 1 și !(0) = 1, iar 1 && 1 = 1 (TRUE).',
    explainEn: '1 XOR 0 = 1 and !(0) = 1, so 1 && 1 = 1 (TRUE).',
  },
  {
    id: 'bw_fps_60',
    topicRo: 'Grafică & Jocuri 2D',
    topicEn: '2D Game Loops',
    questionRo: 'La 60 FPS, cât timp maxim (delta-time) are un cadru să se randeze?',
    questionEn: 'At 60 FPS, how many milliseconds is each frame budget?',
    options: ['~16.67 ms', '~100 ms', '~2 ms', '~60 ms'],
    correctIndex: 0,
    explainRo: '1000 ms / 60 cadre = ~16.67 milisecunde pe cadru.',
    explainEn: '1000 ms / 60 frames = ~16.67 milliseconds per frame.',
  },
  {
    id: 'bw_big_o',
    topicRo: 'Algoritmi & Eficiență',
    topicEn: 'Algorithms & Complexity',
    questionRo: 'Care complexitate este mai rapidă pentru căutarea într-un vector sortat de 1.000.000 de scoruri?',
    questionEn: 'Which time complexity searches a sorted array of 1,000,000 scores fastest?',
    options: ['O(n²)', 'O(n)', 'O(log n) — Căutare Binară', 'O(2ⁿ)'],
    correctIndex: 2,
    explainRo: 'Căutarea binară O(log n) găsește scorul în cel mult ~20 de comparații!',
    explainEn: 'Binary Search O(log n) locates the target in at most ~20 comparisons!',
  },
  {
    id: 'bw_mod_loop',
    topicRo: 'C++ & Aritmetică',
    topicEn: 'C++ & Modulo',
    questionRo: 'Ce face expresia step % 4 == 0 în bucla sintetizatorului de ritm?',
    questionEn: 'What does step % 4 == 0 trigger in our rhythm synthesizer loop?',
    options: [
      'Oprește sunetul complet',
      'Declanșează toba kick la fiecare al 4-lea timp',
      'Împarte BPM-ul la 0',
      'Desenează un cerc roșu'
    ],
    correctIndex: 1,
    explainRo: 'Operatorul modulo (%) verifică dacă pasul curent este multiplu de 4 (bătaia principală).',
    explainEn: 'The modulo (%) check fires on every 4th beat step for the downbeat kick.',
  },
  {
    id: 'bw_gravity_vec',
    topicRo: 'Fizică în Jocuri',
    topicEn: 'Game Physics',
    questionRo: 'Ce se schimbă matematic când atingi un Portal de Gravitație Inversă?',
    questionEn: 'What mathematical sign flips when entering an Inverse Gravity Portal?',
    options: [
      'Constanta gravitațională își schimbă semnul (+g devine -g)',
      'Viteza pe axa X devine 0',
      'Scorul se resetează la 0',
      'Ecranul se închide'
    ],
    correctIndex: 0,
    explainRo: 'Inversarea semnului accelerației gravitaționale pe axa Y atrage jucătorul spre tavan.',
    explainEn: 'Flipping the sign of vertical gravity acceleration pulls the runner toward the ceiling.',
  },
  {
    id: 'bw_rgb_hex',
    topicRo: 'Grafică Digitală RGB',
    topicEn: 'RGB Color Codes',
    questionRo: 'Ce culoare neon reprezintă codul hexadecimal #22d3ee (folosit la modul Cube)?',
    questionEn: 'Which color does hex code #22d3ee represent on the Cube chassis?',
    options: ['Verde închis', 'Cyan electric', 'Roșu intens', 'Negru pur'],
    correctIndex: 1,
    explainRo: 'Roșu mic (22), Verde mare (d3) și Albastru maxim (ee) dau Cyan electric.',
    explainEn: 'Low Red (22) with high Green (d3) and Blue (ee) creates electric Cyan.',
  },
  {
    id: 'bw_https',
    topicRo: 'Rețele & Securitate',
    topicEn: 'Networks & Security',
    questionRo: 'Ce protocol asigură salvarea criptată a scorurilor între browser și Cloud?',
    questionEn: 'Which protocol encrypts saved game progress between browser and Cloud?',
    options: ['HTTP simplu', 'FTP', 'HTTPS (TLS)', 'Telnet'],
    correctIndex: 2,
    explainRo: 'HTTPS cu criptare TLS protejează datele și autentificarea elevilor.',
    explainEn: 'HTTPS with TLS encryption protects student progress and credentials in transit.',
  },
];

// Deterministic helper for clean hand-crafted obstacle sections
function makeGroundSpike(id: string, x: number, count = 1): BeatWaveWorldObject[] {
  const arr: BeatWaveWorldObject[] = [];
  for (let i = 0; i < count; i++) {
    arr.push({
      id: `${id}_${i}`,
      type: 'spike',
      x: x + i * 34,
      y: BW_GROUND_Y - 34,
      w: 32,
      h: 34,
    });
  }
  return arr;
}

function makeCeilingSpike(id: string, x: number, count = 1): BeatWaveWorldObject[] {
  const arr: BeatWaveWorldObject[] = [];
  for (let i = 0; i < count; i++) {
    arr.push({
      id: `${id}_${i}`,
      type: 'spike_down',
      x: x + i * 34,
      y: BW_CEILING_Y,
      w: 32,
      h: 34,
    });
  }
  return arr;
}

function makeBlock(id: string, x: number, y: number, w = 44, h = 44): BeatWaveWorldObject {
  return { id, type: 'block', x, y, w, h };
}

function makeGlitchBlock(id: string, x: number, y: number, w = 88, h = 24, phase = 0): BeatWaveWorldObject {
  return { id, type: 'glitch_platform', x, y, w, h, phaseOffset: phase };
}

function makeLaser(id: string, x: number, y: number, h = 116, ampY = 58, speed = 2.6, phase = 0): BeatWaveWorldObject {
  return { id, type: 'laser_beam', x, y, w: 18, h, moveAmpY: ampY, moveSpeed: speed, phaseOffset: phase };
}

function makePortal(id: string, type: BeatWaveObjectType, x: number, y = BW_CEILING_Y + 24, h = BW_GROUND_Y - BW_CEILING_Y - 48): BeatWaveWorldObject {
  return { id, type, x, y, w: 38, h };
}

function makePad(id: string, type: 'pad_yellow' | 'pad_pink' | 'pad_gravity', x: number, y = BW_GROUND_Y - 14): BeatWaveWorldObject {
  return { id, type, x, y, w: 42, h: 14 };
}

function makeOrb(id: string, type: 'orb_yellow' | 'orb_gravity' | 'orb_dash', x: number, y: number): BeatWaveWorldObject {
  return { id, type, x, y, w: 34, h: 34 };
}

function makeObbyFlag(id: string, x: number, stageNumber: number, y = BW_GROUND_Y - 66): BeatWaveWorldObject {
  return { id, type: 'obby_checkpoint', x, y, w: 32, h: 66, stageNumber };
}

function makeBeatRing(id: string, x: number, y: number): BeatWaveWorldObject {
  return { id, type: 'beat_ring', x, y, w: 28, h: 28 };
}

function makeStarCoin(id: string, x: number, y: number, coinIndex: 0 | 1 | 2): BeatWaveWorldObject {
  return { id, type: 'star_coin', x, y, w: 32, h: 32, coinIndex };
}

// =========================================================================
// STAGE 1: NEON OBBY BOOT (116 BPM — Easy — Cube + Jump Pads + Checkpoints)
// =========================================================================
const STAGE_1_OBJECTS: BeatWaveWorldObject[] = [
  ...makeGroundSpike('s1_k1', 560, 1),
  makeBeatRing('s1_r1', 640, BW_GROUND_Y - 82),
  ...makeGroundSpike('s1_k2', 940, 1),
  makeBlock('s1_b1', 1280, BW_GROUND_Y - 44, 60, 44),
  makeBeatRing('s1_r2', 1300, BW_GROUND_Y - 96),
  makeBlock('s1_b2', 1420, BW_GROUND_Y - 84, 72, 84),
  makeStarCoin('s1_c0', 1440, BW_GROUND_Y - 140, 0),
  makeObbyFlag('s1_flag1', 1760, 1),

  // Pad launch over triple spikes
  makePad('s1_pad1', 'pad_yellow', 2060),
  ...makeGroundSpike('s1_k3', 2130, 3),
  makeBeatRing('s1_r3', 2220, BW_GROUND_Y - 148),
  makeBlock('s1_b3', 2390, BW_GROUND_Y - 56, 120, 56),
  makeOrb('s1_orb1', 'orb_yellow', 2600, BW_GROUND_Y - 126),
  ...makeGroundSpike('s1_k4', 2580, 2),
  makeBlock('s1_b4', 2740, BW_GROUND_Y - 108, 120, 24),
  makeStarCoin('s1_c1', 2785, BW_GROUND_Y - 160, 1),

  makeObbyFlag('s1_flag2', 3100, 2),
  // Quick pink pad stairs + Ship intro flight
  makePad('s1_pad2', 'pad_pink', 3360),
  makeBlock('s1_b5', 3480, BW_GROUND_Y - 58, 96, 58),
  ...makeGroundSpike('s1_k5', 3630, 2),
  makePortal('s1_p_ship', 'portal_ship', 3920),
  makeBeatRing('s1_r4', 4160, 260),
  { id: 's1_saw1', type: 'saw', x: 4380, y: 130, w: 54, h: 54 },
  { id: 's1_saw2', type: 'saw', x: 4680, y: 340, w: 54, h: 54 },
  makeStarCoin('s1_c2', 4940, 150, 2),
  makePortal('s1_p_cube2', 'portal_cube', 5240),
  ...makeGroundSpike('s1_k6', 5540, 1),
  makeBeatRing('s1_r5', 5680, BW_GROUND_Y - 76),
  { id: 's1_fin', type: 'finish', x: 6000, y: BW_CEILING_Y, w: 48, h: BW_GROUND_Y - BW_CEILING_Y },
];

// =========================================================================
// STAGE 2: GRAVITY SECTOR (124 BPM — Normal — Cube, Ship & Gravity Portals)
// =========================================================================
const STAGE_2_OBJECTS: BeatWaveWorldObject[] = [
  ...makeGroundSpike('s2_k1', 540, 2),
  makeBlock('s2_b1', 840, BW_GROUND_Y - 46, 80, 46),
  makeBeatRing('s2_r1', 960, BW_GROUND_Y - 96),
  // Gravity flip cube section!
  makePortal('s2_gf1', 'portal_gravity_flip', 1240),
  makeBeatRing('s2_r2', 1420, BW_CEILING_Y + 60),
  ...makeCeilingSpike('s2_ck1', 1580, 1),
  makeBlock('s2_cb1', 1860, BW_CEILING_Y, 110, 46),
  ...makeCeilingSpike('s2_ck2', 2080, 2),
  makeStarCoin('s2_c0', 2100, BW_CEILING_Y + 95, 0),
  makePortal('s2_gn1', 'portal_gravity_norm', 2380),
  makeObbyFlag('s2_flag1', 2620, 1),

  // Pad + Orb Rhythm
  makePad('s2_pad1', 'pad_yellow', 2880),
  ...makeGroundSpike('s2_k2', 2950, 3),
  makeOrb('s2_orb1', 'orb_gravity', 3180, BW_GROUND_Y - 122),
  ...makeCeilingSpike('s2_ck3', 3440, 2),
  makePortal('s2_gn2', 'portal_gravity_norm', 3700),
  makeObbyFlag('s2_flag2', 3920, 2),

  // Fast Ship corridor with saws & lasers
  makePortal('s2_pship', 'portal_ship', 4160),
  makePortal('s2_spd1', 'portal_speed_fast', 4240),
  makeBeatRing('s2_r3', 4460, 240),
  { id: 's2_saw1', type: 'saw', x: 4680, y: 140, w: 56, h: 56 },
  makeLaser('s2_las1', 4980, 240, 108, 70, 2.2, 0),
  makeStarCoin('s2_c1', 5260, 130, 1),
  { id: 's2_saw2', type: 'saw', x: 5440, y: 330, w: 56, h: 56 },
  makePortal('s2_pcube', 'portal_cube', 5760),
  makePortal('s2_spd0', 'portal_speed_1x', 5830),
  ...makeGroundSpike('s2_k3', 6120, 2),
  makeOrb('s2_orb2', 'orb_yellow', 6360, BW_GROUND_Y - 104),
  makeStarCoin('s2_c2', 6480, BW_GROUND_Y - 165, 2),
  { id: 's2_fin', type: 'finish', x: 6850, y: BW_CEILING_Y, w: 48, h: BW_GROUND_Y - BW_CEILING_Y },
];

// =========================================================================
// STAGE 3: BEAT WAVE 45° (134 BPM — Hard — Wave Zig-Zag & Speed Portals)
// =========================================================================
const STAGE_3_OBJECTS: BeatWaveWorldObject[] = [
  makeBlock('s3_b1', 520, BW_GROUND_Y - 48, 84, 48),
  makeOrb('s3_o1', 'orb_yellow', 700, BW_GROUND_Y - 118),
  ...makeGroundSpike('s3_k1', 690, 2),
  makePortal('s3_pwave1', 'portal_wave', 1020),
  makeBeatRing('s3_r1', 1240, 260),

  // Wave diamond pillar corridor
  makeBlock('s3_wt1', 1420, BW_CEILING_Y, 120, 136),
  makeBlock('s3_wb1', 1420, BW_GROUND_Y - 96, 120, 96),
  makeBlock('s3_wt2', 1760, BW_CEILING_Y, 120, 74),
  makeBlock('s3_wb2', 1760, BW_GROUND_Y - 164, 120, 164),
  makeStarCoin('s3_c0', 1805, 198, 0),
  makeBlock('s3_wt3', 2100, BW_CEILING_Y, 130, 146),
  makeBlock('s3_wb3', 2100, BW_GROUND_Y - 94, 130, 94),

  makePortal('s3_pcube1', 'portal_cube', 2460),
  makeObbyFlag('s3_flag1', 2680, 1),
  makePortal('s3_spd_fast', 'portal_speed_fast', 2840),
  ...makeGroundSpike('s3_k2', 3100, 2),
  makePad('s3_pad1', 'pad_gravity', 3340),
  ...makeCeilingSpike('s3_ck1', 3560, 2),
  makeOrb('s3_o2', 'orb_dash', 3820, BW_CEILING_Y + 86),
  makeStarCoin('s3_c1', 3980, BW_CEILING_Y + 96, 1),
  makePortal('s3_gn1', 'portal_gravity_norm', 4160),
  makeObbyFlag('s3_flag2', 4380, 2),

  // Second high-speed Wave Drop!
  makePortal('s3_pwave2', 'portal_wave', 4620),
  { id: 's3_saw1', type: 'saw', x: 4920, y: 120, w: 60, h: 60 },
  { id: 's3_saw2', type: 'saw', x: 5220, y: 340, w: 60, h: 60 },
  { id: 's3_mb1', type: 'moving_block', x: 5520, y: 230, w: 80, h: 64, moveAmpY: 85, moveSpeed: 2.3 },
  makeStarCoin('s3_c2', 5780, 145, 2),
  { id: 's3_saw3', type: 'saw', x: 5980, y: 220, w: 62, h: 62 },
  makePortal('s3_pcube2', 'portal_cube', 6320),
  makePortal('s3_spd_1x', 'portal_speed_1x', 6390),
  ...makeGroundSpike('s3_k3', 6660, 2),
  { id: 's3_fin', type: 'finish', x: 7050, y: BW_CEILING_Y, w: 48, h: BW_GROUND_Y - BW_CEILING_Y },
];

// =========================================================================
// STAGE 4: SPIDER & BALL MATRIX (142 BPM — Harder — Ball Snap + Glitch Obby)
// =========================================================================
const STAGE_4_OBJECTS: BeatWaveWorldObject[] = [
  makePortal('s4_pball1', 'portal_ball', 480),
  makeBeatRing('s4_r1', 680, BW_GROUND_Y - 60),
  ...makeGroundSpike('s4_k1', 860, 2),
  ...makeCeilingSpike('s4_ck1', 1140, 2),
  makeStarCoin('s4_c0', 1320, BW_CEILING_Y + 64, 0),
  ...makeGroundSpike('s4_k2', 1480, 2),
  ...makeCeilingSpike('s4_ck2', 1760, 2),
  makeBlock('s4_b1', 2040, BW_GROUND_Y - 76, 120, 76),
  makeObbyFlag('s4_flag1', 2320, 1),

  // Glitch Obby Bridge as Cube
  makePortal('s4_pcube1', 'portal_cube', 2520),
  makePortal('s4_gn1', 'portal_gravity_norm', 2590),
  makeGlitchBlock('s4_gl1', 2840, BW_GROUND_Y - 82, 110, 24, 0),
  makeGlitchBlock('s4_gl2', 3060, BW_GROUND_Y - 134, 110, 24, 1.5),
  ...makeGroundSpike('s4_k3', 2840, 10),
  makeOrb('s4_dash1', 'orb_dash', 3280, BW_GROUND_Y - 148),
  makeStarCoin('s4_c1', 3450, BW_GROUND_Y - 168, 1),
  makeBlock('s4_b2', 3620, BW_GROUND_Y - 72, 120, 72),
  makeObbyFlag('s4_flag2', 3900, 2),

  // UFO + Ball rapid switch
  makePortal('s4_pufo1', 'portal_ufo', 4120),
  makePortal('s4_spd1', 'portal_speed_fast', 4200),
  makeBlock('s4_ut1', 4520, BW_CEILING_Y, 72, 148),
  makeBlock('s4_ub1', 4820, BW_GROUND_Y - 150, 72, 150),
  makeLaser('s4_las1', 5140, 240, 118, 76, 2.8, 1.1),
  makePortal('s4_pball2', 'portal_ball', 5440),
  ...makeGroundSpike('s4_k4', 5720, 2),
  ...makeCeilingSpike('s4_ck3', 6020, 2),
  makeStarCoin('s4_c2', 6260, BW_GROUND_Y - 74, 2),
  makePortal('s4_pcube2', 'portal_cube', 6540),
  makePortal('s4_gn2', 'portal_gravity_norm', 6610),
  ...makeGroundSpike('s4_k5', 6920, 2),
  { id: 's4_fin', type: 'finish', x: 7350, y: BW_CEILING_Y, w: 48, h: BW_GROUND_Y - BW_CEILING_Y },
];

// =========================================================================
// STAGE 5: ROBLOX LASER OBBY (150 BPM — Harder — Lasers, Glitch Bridges, UFO)
// =========================================================================
const STAGE_5_OBJECTS: BeatWaveWorldObject[] = [
  makePortal('s5_spd1', 'portal_speed_fast', 420),
  makePad('s5_pad1', 'pad_yellow', 620),
  ...makeGroundSpike('s5_k1', 690, 3),
  makeLaser('s5_las1', 960, 270, 110, 68, 2.8, 0),
  makeGlitchBlock('s5_gl1', 1180, BW_GROUND_Y - 88, 120, 24, 0),
  makeGlitchBlock('s5_gl2', 1420, BW_GROUND_Y - 144, 120, 24, 1.4),
  ...makeGroundSpike('s5_k2', 1200, 9),
  makeStarCoin('s5_c0', 1465, BW_GROUND_Y - 196, 0),
  makeObbyFlag('s5_flag1', 1760, 1),

  // Ship Anti-Gravity Laser Gauntlet
  makePortal('s5_pship', 'portal_ship', 1980),
  makePortal('s5_gf1', 'portal_gravity_flip', 2060),
  makeBeatRing('s5_r1', 2280, 190),
  makeLaser('s5_las2', 2480, 220, 124, 80, 3.0, 0.7),
  { id: 's5_saw1', type: 'saw', x: 2780, y: 130, w: 62, h: 62 },
  makeLaser('s5_las3', 3080, 260, 124, 78, 3.1, 2.0),
  makeStarCoin('s5_c1', 3340, 340, 1),
  makePortal('s5_gn1', 'portal_gravity_norm', 3540),
  makeObbyFlag('s5_flag2', 3760, 2),

  // Wave + Ball Combo Obby
  makePortal('s5_pwave', 'portal_wave', 3980),
  { id: 's5_mb1', type: 'moving_block', x: 4320, y: 180, w: 90, h: 72, moveAmpY: 75, moveSpeed: 2.5 },
  { id: 's5_mb2', type: 'moving_block', x: 4680, y: 310, w: 90, h: 72, moveAmpY: 75, moveSpeed: 2.5, phaseOffset: 2.1 },
  makePortal('s5_pball', 'portal_ball', 5060),
  ...makeGroundSpike('s5_k3', 5340, 2),
  ...makeCeilingSpike('s5_ck1', 5640, 2),
  makePortal('s5_pufo', 'portal_ufo', 5980),
  makeLaser('s5_las4', 6320, 240, 124, 75, 3.2, 0.3),
  makeStarCoin('s5_c2', 6620, 145, 2),
  makePortal('s5_pcube', 'portal_cube', 6940),
  makePortal('s5_gn2', 'portal_gravity_norm', 7010),
  makeOrb('s5_dash1', 'orb_dash', 7280, BW_GROUND_Y - 120),
  ...makeGroundSpike('s5_k4', 7340, 3),
  { id: 's5_fin', type: 'finish', x: 7750, y: BW_CEILING_Y, w: 48, h: BW_GROUND_Y - BW_CEILING_Y },
];

// =========================================================================
// STAGE 6: BEAT WAVE HYPERCORE (160 BPM — Insane — Full 5-Vehicle Gauntlet)
// =========================================================================
const STAGE_6_OBJECTS: BeatWaveWorldObject[] = [
  makePortal('s6_spd_fast', 'portal_speed_fast', 380),
  ...makeGroundSpike('s6_k1', 640, 2),
  makeOrb('s6_o1', 'orb_yellow', 880, BW_GROUND_Y - 120),
  ...makeGroundSpike('s6_k2', 880, 3),
  makeOrb('s6_o2', 'orb_gravity', 1140, BW_GROUND_Y - 134),
  ...makeCeilingSpike('s6_ck1', 1420, 2),
  makeOrb('s6_dash1', 'orb_dash', 1680, BW_CEILING_Y + 92),
  makeStarCoin('s6_c0', 1840, BW_CEILING_Y + 92, 0),
  makePortal('s6_gn1', 'portal_gravity_norm', 2020),
  makeObbyFlag('s6_flag1', 2260, 1),

  // Hyper Wave Section (1.8x speed!)
  makePortal('s6_pwave1', 'portal_wave', 2480),
  makePortal('s6_spd_hyper', 'portal_speed_hyper', 2560),
  makeBlock('s6_wt1', 2920, BW_CEILING_Y, 130, 138),
  makeBlock('s6_wb1', 2920, BW_GROUND_Y - 96, 130, 96),
  { id: 's6_saw1', type: 'saw', x: 3320, y: 150, w: 64, h: 64 },
  { id: 's6_saw2', type: 'saw', x: 3640, y: 310, w: 64, h: 64 },
  makeLaser('s6_las1', 3980, 240, 128, 82, 3.6, 0),
  makeStarCoin('s6_c1', 4280, 148, 1),
  makeObbyFlag('s6_flag2', 4540, 2),

  // Ship + Ball + UFO Final Rush
  makePortal('s6_pship', 'portal_ship', 4760),
  makeLaser('s6_las2', 5120, 230, 122, 82, 3.4, 1.5),
  { id: 's6_mb1', type: 'moving_block', x: 5480, y: 240, w: 86, h: 74, moveAmpY: 85, moveSpeed: 2.8 },
  makePortal('s6_pball', 'portal_ball', 5860),
  ...makeGroundSpike('s6_k3', 6180, 2),
  ...makeCeilingSpike('s6_ck2', 6520, 2),
  makePortal('s6_pufo', 'portal_ufo', 6880),
  makeBlock('s6_ut1', 7220, BW_CEILING_Y, 76, 144),
  makeBlock('s6_ub1', 7560, BW_GROUND_Y - 144, 76, 144),
  makeStarCoin('s6_c2', 7820, 142, 2),
  makePortal('s6_pcube', 'portal_cube', 8060),
  makePortal('s6_gn2', 'portal_gravity_norm', 8130),
  makePad('s6_pad1', 'pad_yellow', 8420),
  ...makeGroundSpike('s6_k4', 8500, 3),
  { id: 's6_fin', type: 'finish', x: 8920, y: BW_CEILING_Y, w: 48, h: BW_GROUND_Y - BW_CEILING_Y },
];

export const BEAT_WAVE_STAGES: BeatWaveStageDef[] = [
  {
    id: 'stage_1_neon_obby',
    index: 0,
    nameRo: 'Stage 1: Neon Obby Boot',
    nameEn: 'Stage 1: Neon Obby Boot',
    difficultyRo: 'Ușor',
    difficultyEn: 'Easy',
    stars: 3,
    bpm: 116,
    baseSpeed: 335,
    lengthPx: 6000,
    accentHex: '#22d3ee',
    secondaryHex: '#34d399',
    bgTopHex: '#071124',
    bgBottomHex: '#0b1c36',
    gridHex: '#164e63',
    baseFreq: 220,
    subtitleRo: 'Cub sincronizat pe beat, Jump Pads, Checkpoints Obby și introducere în modul Navă.',
    subtitleEn: 'Beat-locked Cube rhythm, Jump Pads, Obby Checkpoints, and Ship flight intro.',
    featuredModes: ['cube', 'ship'],
    objects: STAGE_1_OBJECTS,
  },
  {
    id: 'stage_2_gravity_sector',
    index: 1,
    nameRo: 'Stage 2: Gravity Sector',
    nameEn: 'Stage 2: Gravity Sector',
    difficultyRo: 'Normal',
    difficultyEn: 'Normal',
    stars: 4,
    bpm: 124,
    baseSpeed: 360,
    lengthPx: 6850,
    accentHex: '#38bdf8',
    secondaryHex: '#f59e0b',
    bgTopHex: '#080e26',
    bgBottomHex: '#111d42',
    gridHex: '#1d4ed8',
    baseFreq: 247,
    subtitleRo: 'Portale de gravitație inversă, orburi gravitaționale și coridor cu lasere mobile.',
    subtitleEn: 'Inverse gravity portals, gravity orbs, and sweeping Obby laser ship corridors.',
    featuredModes: ['cube', 'ship'],
    objects: STAGE_2_OBJECTS,
  },
  {
    id: 'stage_3_beat_wave_45',
    index: 2,
    nameRo: 'Stage 3: Beat Wave 45°',
    nameEn: 'Stage 3: Beat Wave 45°',
    difficultyRo: 'Greu',
    difficultyEn: 'Hard',
    stars: 5,
    bpm: 134,
    baseSpeed: 382,
    lengthPx: 7050,
    accentHex: '#10b981',
    secondaryHex: '#22d3ee',
    bgTopHex: '#051a18',
    bgBottomHex: '#082c26',
    gridHex: '#047857',
    baseFreq: 261.6,
    subtitleRo: 'Tuneluri diagonale 45° în modul Wave, Dash Orbs și portaluri de viteză 1.4x.',
    subtitleEn: '45° diagonal Wave tunnels, horizontal Dash Orbs, and 1.4x speed transitions.',
    featuredModes: ['cube', 'wave'],
    objects: STAGE_3_OBJECTS,
  },
  {
    id: 'stage_4_ball_matrix',
    index: 3,
    nameRo: 'Stage 4: Spider & Ball Matrix',
    nameEn: 'Stage 4: Spider & Ball Matrix',
    difficultyRo: 'Avansat',
    difficultyEn: 'Harder',
    stars: 6,
    bpm: 142,
    baseSpeed: 400,
    lengthPx: 7350,
    accentHex: '#f59e0b',
    secondaryHex: '#fb7185',
    bgTopHex: '#1b1106',
    bgBottomHex: '#2c1908',
    gridHex: '#b45309',
    baseFreq: 293.7,
    subtitleRo: 'Schimb instant podea/tavan cu Gravity Ball, poduri Roblox Glitch și zbor UFO.',
    subtitleEn: 'Instant floor/ceiling Gravity Ball snaps, Roblox Glitch bridges, and UFO hops.',
    featuredModes: ['ball', 'cube', 'ufo'],
    objects: STAGE_4_OBJECTS,
  },
  {
    id: 'stage_5_roblox_laser_obby',
    index: 4,
    nameRo: 'Stage 5: Roblox Laser Obby',
    nameEn: 'Stage 5: Roblox Laser Obby',
    difficultyRo: 'Expert',
    difficultyEn: 'Harder',
    stars: 7,
    bpm: 150,
    baseSpeed: 416,
    lengthPx: 7750,
    accentHex: '#fb7185',
    secondaryHex: '#38bdf8',
    bgTopHex: '#1c0916',
    bgBottomHex: '#2e0d22',
    gridHex: '#be185d',
    baseFreq: 329.6,
    subtitleRo: 'Turnul cu lasere oscilante, platforme intermitente și tranziții rapide Wave/Ball/UFO.',
    subtitleEn: 'Oscillating Obby laser tower, blinking glitch blocks, and rapid Wave/Ball/UFO swaps.',
    featuredModes: ['cube', 'ship', 'wave', 'ball', 'ufo'],
    objects: STAGE_5_OBJECTS,
  },
  {
    id: 'stage_6_beat_wave_hypercore',
    index: 5,
    nameRo: 'Stage 6: Beat Wave Hypercore',
    nameEn: 'Stage 6: Beat Wave Hypercore',
    difficultyRo: 'Demon',
    difficultyEn: 'Insane',
    stars: 9,
    bpm: 160,
    baseSpeed: 432,
    lengthPx: 8920,
    accentHex: '#c084fc',
    secondaryHex: '#22d3ee',
    bgTopHex: '#100826',
    bgBottomHex: '#1c1040',
    gridHex: '#7e22ce',
    baseFreq: 349.2,
    subtitleRo: 'Testul suprem la 160 BPM cu drop 1.8x Hyperdrive și toate cele 5 vehicule.',
    subtitleEn: 'The ultimate 160 BPM gauntlet featuring a 1.8x Hyperdrive drop and all 5 vehicles.',
    featuredModes: ['cube', 'ship', 'wave', 'ball', 'ufo'],
    objects: STAGE_6_OBJECTS,
  },
];

// Deterministic procedural generator for Endless Beat-Obby Mode
export function generateBeatWaveEndlessChunk(
  chunkIndex: number,
  startX: number
): { objects: BeatWaveWorldObject[]; endX: number } {
  const objs: BeatWaveWorldObject[] = [];
  let cursor = startX + 180;
  const seed = (chunkIndex * 73 + 17) % 5;

  if (seed === 0) {
    // Cube Obby Glitch + Pad
    objs.push(makePortal(`ew_c_${chunkIndex}`, 'portal_cube', cursor));
    objs.push(makePortal(`ew_gn_${chunkIndex}`, 'portal_gravity_norm', cursor + 65));
    cursor += 280;
    objs.push(makePad(`ew_p_${chunkIndex}`, 'pad_yellow', cursor));
    objs.push(...makeGroundSpike(`ew_ks_${chunkIndex}`, cursor + 70, 3));
    cursor += 340;
    objs.push(makeGlitchBlock(`ew_gl_${chunkIndex}`, cursor, BW_GROUND_Y - 88, 120, 24, chunkIndex));
    objs.push(...makeGroundSpike(`ew_ks2_${chunkIndex}`, cursor, 4));
    objs.push(makeBeatRing(`ew_r_${chunkIndex}`, cursor + 55, BW_GROUND_Y - 135));
    cursor += 340;
  } else if (seed === 1) {
    // Wave 45 Corridor
    objs.push(makePortal(`ew_w_${chunkIndex}`, 'portal_wave', cursor));
    cursor += 260;
    objs.push(makeBlock(`ew_wt_${chunkIndex}`, cursor, BW_CEILING_Y, 120, 130));
    objs.push(makeBlock(`ew_wb_${chunkIndex}`, cursor, BW_GROUND_Y - 92, 120, 92));
    objs.push(makeBeatRing(`ew_r_${chunkIndex}`, cursor + 55, 255));
    cursor += 360;
    objs.push({
      id: `ew_sw_${chunkIndex}`,
      type: 'saw',
      x: cursor,
      y: chunkIndex % 2 === 0 ? 150 : 310,
      w: 58,
      h: 58,
    });
    cursor += 320;
  } else if (seed === 2) {
    // Anti-gravity Ship + Lasers
    objs.push(makePortal(`ew_s_${chunkIndex}`, 'portal_ship', cursor));
    if (chunkIndex % 2 === 1) {
      objs.push(makePortal(`ew_gf_${chunkIndex}`, 'portal_gravity_flip', cursor + 70));
    }
    cursor += 310;
    objs.push(makeLaser(`ew_l1_${chunkIndex}`, cursor, 240, 118, 76, 2.9, chunkIndex * 0.8));
    objs.push(makeBeatRing(`ew_r_${chunkIndex}`, cursor + 150, 220));
    cursor += 340;
    objs.push({
      id: `ew_mb_${chunkIndex}`,
      type: 'moving_block',
      x: cursor,
      y: 230,
      w: 84,
      h: 70,
      moveAmpY: 80,
      moveSpeed: 2.5,
    });
    cursor += 320;
  } else if (seed === 3) {
    // Ball Gravity Snap
    objs.push(makePortal(`ew_b_${chunkIndex}`, 'portal_ball', cursor));
    cursor += 280;
    objs.push(...makeGroundSpike(`ew_bk1_${chunkIndex}`, cursor, 2));
    objs.push(makeBeatRing(`ew_r_${chunkIndex}`, cursor + 120, BW_CEILING_Y + 62));
    cursor += 300;
    objs.push(...makeCeilingSpike(`ew_bk2_${chunkIndex}`, cursor, 2));
    cursor += 340;
  } else {
    // UFO Laser Hop
    objs.push(makePortal(`ew_u_${chunkIndex}`, 'portal_ufo', cursor));
    objs.push(makePortal(`ew_gn2_${chunkIndex}`, 'portal_gravity_norm', cursor + 70));
    cursor += 300;
    objs.push(makeBlock(`ew_ut_${chunkIndex}`, cursor, BW_CEILING_Y, 72, 138));
    objs.push(makeBeatRing(`ew_r_${chunkIndex}`, cursor + 160, 260));
    cursor += 320;
    objs.push(makeBlock(`ew_ub_${chunkIndex}`, cursor, BW_GROUND_Y - 140, 72, 140));
    cursor += 320;
  }

  // Periodic speed surge every 4 chunks
  if (chunkIndex > 0 && chunkIndex % 4 === 0) {
    objs.push(makePortal(`ew_spd_${chunkIndex}`, chunkIndex % 8 === 0 ? 'portal_speed_hyper' : 'portal_speed_fast', cursor - 40));
  }

  return { objects: objs, endX: cursor + 120 };
}

export function createInitialBeatWaveSave(): CyberDashBeatWaveCloudSave {
  return {
    version: 1,
    bestPercentByStage: {},
    clearedStageIds: [],
    obbyClearedStageIds: [],
    starsByStage: {},
    totalAttempts: 0,
    totalTaps: 0,
    onBeatHits: 0,
    bestCombo: 0,
    vaultQuizzesSolved: 0,
    bestEndlessMeters: 0,
    shards: 0,
    unlockedChassis: ['beat_cyan'],
    unlockedTrails: ['wave_cyan'],
    unlockedSynths: ['chiptune_8bit'],
    equippedChassis: 'beat_cyan',
    equippedTrail: 'wave_cyan',
    equippedSynth: 'chiptune_8bit',
    rankScore: 0,
    lastSavedAt: Date.now(),
  };
}

/**
 * Fair rank score capped strictly at 6,000 raw -> 3,000 XP on ArkyEdu Leaderboard
 */
export function computeBeatWaveRankScore(save: CyberDashBeatWaveCloudSave): number {
  const progressPts = Object.values(save.bestPercentByStage).reduce((acc, pct) => acc + Math.min(100, pct) * 4, 0); // max 6*400 = 2400
  const clearPts = save.clearedStageIds.length * 320; // max 6*320 = 1920
  const obbyPts = save.obbyClearedStageIds.length * 100; // max 600
  const starPts = Object.values(save.starsByStage).reduce((sum, arr) => sum + (Array.isArray(arr) ? arr.length : 0), 0) * 65; // max 18*65 = 1170
  const endlessPts = Math.min(900, Math.round(save.bestEndlessMeters * 0.45));
  const comboPts = Math.min(350, save.bestCombo * 12);
  const quizPts = Math.min(450, save.vaultQuizzesSolved * 45);
  return Math.min(6000, Math.round(progressPts + clearPts + obbyPts + starPts + endlessPts + comboPts + quizPts));
}
