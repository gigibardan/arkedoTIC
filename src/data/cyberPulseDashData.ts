import { CyberPulseDashCloudSave } from '../types';

export type DashVehicleMode = 'cube' | 'ship' | 'wave' | 'ufo';

export type DashObjectType =
  | 'spike'
  | 'spike_down'
  | 'block'
  | 'moving_block'
  | 'saw'
  | 'pad_yellow'
  | 'pad_gravity'
  | 'orb_yellow'
  | 'orb_gravity'
  | 'portal_cube'
  | 'portal_ship'
  | 'portal_wave'
  | 'portal_ufo'
  | 'portal_gravity_flip'
  | 'portal_gravity_norm'
  | 'portal_speed_1x'
  | 'portal_speed_fast'
  | 'portal_speed_hyper'
  | 'coin'
  | 'bool_gate'
  | 'finish';

export interface DashBoolChallenge {
  id: string;
  expr: string;
  correctLane: 'top' | 'bottom'; // top = TRUE, bottom = FALSE
  explainRo: string;
  explainEn: string;
}

export interface DashWorldObject {
  id: string;
  type: DashObjectType;
  x: number;
  y: number; // baseline Y in logical 960x540 space (GROUND_Y = 440, CEILING_Y = 56)
  w: number;
  h: number;
  coinIndex?: 0 | 1 | 2;
  moveAmpY?: number;
  moveSpeed?: number;
  boolChallenge?: DashBoolChallenge;
}

export interface DashLevelDef {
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
  bgTopHex: string;
  bgBottomHex: string;
  gridHex: string;
  subtitleRo: string;
  subtitleEn: string;
  featuredModes: DashVehicleMode[];
  objects: DashWorldObject[];
}

export interface DashSkinDef {
  id: string;
  nameRo: string;
  nameEn: string;
  costBits: number;
  primaryHex: string;
  secondaryHex: string;
  pattern: 'circuit' | 'visage' | 'matrix' | 'solar' | 'prism' | 'omega';
}

export interface DashTrailDef {
  id: string;
  nameRo: string;
  nameEn: string;
  costBits: number;
  colorA: string;
  colorB: string;
}

export const DASH_CANVAS_W = 960;
export const DASH_CANVAS_H = 540;
export const DASH_GROUND_Y = 448;
export const DASH_CEILING_Y = 56;
export const DASH_PLAYER_SIZE = 32;

export const DASH_SKINS: DashSkinDef[] = [
  {
    id: 'circuit_cyan',
    nameRo: 'Circuit Cyan',
    nameEn: 'Circuit Cyan',
    costBits: 0,
    primaryHex: '#22d3ee',
    secondaryHex: '#0f172a',
    pattern: 'circuit',
  },
  {
    id: 'neon_visage',
    nameRo: 'Cyber Visage',
    nameEn: 'Cyber Visage',
    costBits: 250,
    primaryHex: '#f43f5e',
    secondaryHex: '#fbbf24',
    pattern: 'visage',
  },
  {
    id: 'matrix_core',
    nameRo: 'Matrix Core',
    nameEn: 'Matrix Core',
    costBits: 500,
    primaryHex: '#10b981',
    secondaryHex: '#064e3b',
    pattern: 'matrix',
  },
  {
    id: 'solar_flare',
    nameRo: 'Solar Overclock',
    nameEn: 'Solar Overclock',
    costBits: 850,
    primaryHex: '#f59e0b',
    secondaryHex: '#7c2d12',
    pattern: 'solar',
  },
  {
    id: 'quantum_prism',
    nameRo: 'Quantum Prism',
    nameEn: 'Quantum Prism',
    costBits: 1300,
    primaryHex: '#a855f7',
    secondaryHex: '#38bdf8',
    pattern: 'prism',
  },
  {
    id: 'omega_kernel',
    nameRo: 'Omega Kernel',
    nameEn: 'Omega Kernel',
    costBits: 2000,
    primaryHex: '#f8fafc',
    secondaryHex: '#06b6d4',
    pattern: 'omega',
  },
];

export const DASH_TRAILS: DashTrailDef[] = [
  {
    id: 'cyan_pulse',
    nameRo: 'Puls Cyan',
    nameEn: 'Cyan Pulse',
    costBits: 0,
    colorA: '#22d3ee',
    colorB: '#3b82f6',
  },
  {
    id: 'emerald_bit',
    nameRo: 'Flux Matrix',
    nameEn: 'Matrix Stream',
    costBits: 200,
    colorA: '#34d399',
    colorB: '#10b981',
  },
  {
    id: 'amber_spark',
    nameRo: 'Scânteie Overclock',
    nameEn: 'Overclock Spark',
    costBits: 450,
    colorA: '#fbbf24',
    colorB: '#f97316',
  },
  {
    id: 'crimson_laser',
    nameRo: 'Laser Zero-Day',
    nameEn: 'Zero-Day Laser',
    costBits: 750,
    colorA: '#fb7185',
    colorB: '#e11d48',
  },
  {
    id: 'rainbow_prism',
    nameRo: 'Spectru Cuantic',
    nameEn: 'Quantum Spectrum',
    costBits: 1200,
    colorA: '#38bdf8',
    colorB: '#c084fc',
  },
];

export const DASH_BOOL_CHALLENGES: DashBoolChallenge[] = [
  {
    id: 'bin_10',
    expr: '1010₂ == 10',
    correctLane: 'top',
    explainRo: '1010₂ = 8 + 2 = 10 (TRUE)',
    explainEn: '1010₂ = 8 + 2 = 10 (TRUE)',
  },
  {
    id: 'and_gate',
    expr: '1 && 0 == 1',
    correctLane: 'bottom',
    explainRo: 'AND cere ambele intrări 1 (FALSE)',
    explainEn: 'AND requires both inputs 1 (FALSE)',
  },
  {
    id: 'or_gate',
    expr: '0 || 1 == 1',
    correctLane: 'top',
    explainRo: 'OR devine 1 cu cel puțin un 1 (TRUE)',
    explainEn: 'OR outputs 1 if any input is 1 (TRUE)',
  },
  {
    id: 'mod_op',
    expr: '15 % 4 == 3',
    correctLane: 'top',
    explainRo: '15 împărțit la 4 dă rest 3 (TRUE)',
    explainEn: '15 modulo 4 equals remainder 3 (TRUE)',
  },
  {
    id: 'not_gate',
    expr: '!(1 || 0) == 1',
    correctLane: 'bottom',
    explainRo: 'NOT(1) = 0, deci expresia e FALSE',
    explainEn: 'NOT(1) = 0, so expression is FALSE',
  },
  {
    id: 'https_port',
    expr: 'HTTPS == Port 443',
    correctLane: 'top',
    explainRo: 'Protocolul securizat HTTPS folosește 443 (TRUE)',
    explainEn: 'HTTPS runs over TCP port 443 (TRUE)',
  },
  {
    id: 'byte_bits',
    expr: '1 Byte == 4 biți',
    correctLane: 'bottom',
    explainRo: '1 Byte are exact 8 biți (FALSE)',
    explainEn: '1 Byte contains 8 bits, not 4 (FALSE)',
  },
  {
    id: 'xor_gate',
    expr: '1 XOR 1 == 0',
    correctLane: 'top',
    explainRo: 'XOR este 0 când intrările sunt identice (TRUE)',
    explainEn: 'XOR outputs 0 for equal inputs (TRUE)',
  },
  {
    id: 'bin_13',
    expr: '1101₂ == 13',
    correctLane: 'top',
    explainRo: '8 + 4 + 1 = 13 (TRUE)',
    explainEn: '8 + 4 + 1 = 13 (TRUE)',
  },
  {
    id: 'ram_mem',
    expr: 'RAM == Nevolatilă',
    correctLane: 'bottom',
    explainRo: 'Memoria RAM pierde datele fără curent (FALSE)',
    explainEn: 'RAM is volatile memory (FALSE)',
  },
  {
    id: 'cpp_eq',
    expr: '(7 > 3) && (2 == 2)',
    correctLane: 'top',
    explainRo: 'Ambele condiții sunt adevărate (TRUE)',
    explainEn: 'Both comparisons hold (TRUE)',
  },
  {
    id: 'bin_7',
    expr: '0111₂ == 9',
    correctLane: 'bottom',
    explainRo: '0111₂ = 4 + 2 + 1 = 7 (FALSE)',
    explainEn: '0111₂ = 4 + 2 + 1 = 7 (FALSE)',
  },
];

let objSeq = 0;
function mk(
  type: DashObjectType,
  x: number,
  y: number,
  w: number,
  h: number,
  extra?: Partial<DashWorldObject>
): DashWorldObject {
  objSeq += 1;
  return { id: `o_${objSeq}`, type, x, y, w, h, ...extra };
}

function spike(x: number, groundY = DASH_GROUND_Y): DashWorldObject {
  return mk('spike', x, groundY - 34, 34, 34);
}

function spikeDown(x: number, ceilY = DASH_CEILING_Y): DashWorldObject {
  return mk('spike_down', x, ceilY, 34, 34);
}

function block(x: number, y: number, w = 44, h = 44): DashWorldObject {
  return mk('block', x, y, w, h);
}

function padY(x: number, y = DASH_GROUND_Y - 14): DashWorldObject {
  return mk('pad_yellow', x, y, 42, 14);
}

function padG(x: number, y = DASH_GROUND_Y - 14): DashWorldObject {
  return mk('pad_gravity', x, y, 42, 14);
}

function orbY(x: number, y: number): DashWorldObject {
  return mk('orb_yellow', x, y, 36, 36);
}

function orbG(x: number, y: number): DashWorldObject {
  return mk('orb_gravity', x, y, 36, 36);
}

function portal(
  type:
    | 'portal_cube'
    | 'portal_ship'
    | 'portal_wave'
    | 'portal_ufo'
    | 'portal_gravity_flip'
    | 'portal_gravity_norm'
    | 'portal_speed_1x'
    | 'portal_speed_fast'
    | 'portal_speed_hyper',
  x: number,
  y = DASH_GROUND_Y - 120,
  h = 112
): DashWorldObject {
  return mk(type, x, y, 36, h);
}

function coin(x: number, y: number, coinIndex: 0 | 1 | 2): DashWorldObject {
  return mk('coin', x, y, 32, 32, { coinIndex });
}

function boolGate(x: number, challengeIdx: number): DashWorldObject {
  const ch = DASH_BOOL_CHALLENGES[challengeIdx % DASH_BOOL_CHALLENGES.length];
  return mk('bool_gate', x, DASH_CEILING_Y + 24, 54, DASH_GROUND_Y - DASH_CEILING_Y - 48, {
    boolChallenge: ch,
  });
}

function finishLine(x: number): DashWorldObject {
  return mk('finish', x, DASH_CEILING_Y, 44, DASH_GROUND_Y - DASH_CEILING_Y);
}

function buildLevel1(): DashWorldObject[] {
  const objs: DashWorldObject[] = [];
  // Warmup rhythmic single & double spikes + blocks
  objs.push(spike(580));
  objs.push(spike(920));
  objs.push(spike(1260), spike(1294));
  // Stepping blocks + coin 1 high path
  objs.push(block(1620, DASH_GROUND_Y - 52, 56, 52));
  objs.push(block(1840, DASH_GROUND_Y - 96, 56, 96));
  objs.push(coin(1852, DASH_GROUND_Y - 148, 0));
  objs.push(spike(1980));
  objs.push(block(2120, DASH_GROUND_Y - 52, 56, 52));
  // Yellow Jump Pad leap over triple spike
  objs.push(padY(2420));
  objs.push(spike(2520), spike(2554), spike(2588));
  // Boolean Gate 1
  objs.push(boolGate(2900, 0));
  // Yellow Jump Orb platform sequence
  objs.push(block(3340, DASH_GROUND_Y - 56, 90, 56));
  objs.push(spike(3465), spike(3499));
  objs.push(orbY(3510, DASH_GROUND_Y - 115));
  objs.push(block(3660, DASH_GROUND_Y - 96, 120, 96));
  objs.push(coin(3704, DASH_GROUND_Y - 148, 1));
  objs.push(spike(3920), spike(3954));
  // Ship Mini-Showcase
  objs.push(portal('portal_ship', 4280, DASH_CEILING_Y + 60, 260));
  objs.push(block(4620, DASH_CEILING_Y, 64, 130));
  objs.push(block(4620, DASH_GROUND_Y - 110, 64, 110));
  objs.push(block(4980, DASH_CEILING_Y, 64, 95));
  objs.push(block(4980, DASH_GROUND_Y - 150, 64, 150));
  objs.push(coin(5240, 195, 2));
  objs.push(mk('saw', 5240, 310, 50, 50));
  // Back to Cube finale
  objs.push(portal('portal_cube', 5540, DASH_CEILING_Y + 60, 280));
  objs.push(spike(5840), spike(5874));
  objs.push(padY(6100));
  objs.push(spike(6200), spike(6234), spike(6268));
  objs.push(finishLine(6620));
  return objs;
}

function buildLevel2(): DashWorldObject[] {
  const objs: DashWorldObject[] = [];
  objs.push(spike(540), spike(574));
  objs.push(block(860, DASH_GROUND_Y - 56, 60, 56));
  objs.push(orbY(1020, DASH_GROUND_Y - 118));
  objs.push(spike(1020), spike(1054), spike(1088));
  objs.push(block(1220, DASH_GROUND_Y - 96, 84, 96));
  // Gravity Flip Cube section!
  objs.push(portal('portal_gravity_flip', 1540, DASH_GROUND_Y - 160, 150));
  objs.push(spikeDown(1880), spikeDown(1914));
  objs.push(coin(2140, DASH_CEILING_Y + 95, 0));
  objs.push(spikeDown(2240));
  objs.push(portal('portal_gravity_norm', 2520, DASH_CEILING_Y + 20, 170));
  objs.push(spike(2840));
  // Boolean Gate 2
  objs.push(boolGate(3140, 2));
  // Ship Tunnel with speed boost
  objs.push(portal('portal_ship', 3520, DASH_CEILING_Y + 50, 290));
  objs.push(portal('portal_speed_fast', 3680, DASH_CEILING_Y + 60, 260));
  objs.push(block(3980, DASH_CEILING_Y, 60, 145));
  objs.push(block(3980, DASH_GROUND_Y - 95, 60, 95));
  objs.push(mk('moving_block', 4320, 175, 58, 96, { moveAmpY: 60, moveSpeed: 2.1 }));
  objs.push(coin(4620, 165, 1));
  objs.push(mk('saw', 4620, 315, 54, 54));
  objs.push(block(4940, DASH_CEILING_Y, 64, 110));
  objs.push(block(4940, DASH_GROUND_Y - 140, 64, 140));
  // Back to Cube + Gravity Orb Finish
  objs.push(portal('portal_speed_1x', 5300, DASH_CEILING_Y + 50, 280));
  objs.push(portal('portal_cube', 5400, DASH_CEILING_Y + 50, 280));
  objs.push(spike(5740), spike(5774));
  objs.push(padG(6040));
  objs.push(spikeDown(6320), spikeDown(6354));
  objs.push(coin(6560, DASH_CEILING_Y + 75, 2));
  objs.push(orbG(6760, DASH_CEILING_Y + 120));
  objs.push(spike(7040), spike(7074));
  objs.push(finishLine(7440));
  return objs;
}

function buildLevel3(): DashWorldObject[] {
  const objs: DashWorldObject[] = [];
  objs.push(padY(540));
  objs.push(spike(640), spike(674), spike(708));
  objs.push(orbY(860, DASH_GROUND_Y - 120));
  objs.push(spike(860), spike(894));
  objs.push(block(1040, DASH_GROUND_Y - 82, 80, 82));
  // WAVE Section 1 (45-deg zig zag!)
  objs.push(portal('portal_wave', 1360, DASH_CEILING_Y + 50, 280));
  objs.push(block(1720, DASH_CEILING_Y, 70, 145));
  objs.push(block(1720, DASH_GROUND_Y - 90, 70, 90));
  objs.push(block(2060, DASH_CEILING_Y, 70, 85));
  objs.push(block(2060, DASH_GROUND_Y - 165, 70, 165));
  objs.push(coin(2260, 210, 0));
  objs.push(block(2420, DASH_CEILING_Y, 70, 155));
  objs.push(block(2420, DASH_GROUND_Y - 90, 70, 90));
  // Cube + Boolean Gate
  objs.push(portal('portal_cube', 2780, DASH_CEILING_Y + 50, 280));
  objs.push(spike(3100), spike(3134));
  objs.push(boolGate(3400, 3));
  // Fast Speed Cube + Gravity Orbs
  objs.push(portal('portal_speed_fast', 3820, DASH_CEILING_Y + 50, 280));
  objs.push(spike(4140), spike(4174));
  objs.push(orbG(4440, DASH_GROUND_Y - 95));
  objs.push(spike(4440), spike(4474));
  objs.push(spikeDown(4760), spikeDown(4794));
  objs.push(coin(4980, DASH_CEILING_Y + 88, 1));
  objs.push(orbG(5220, DASH_CEILING_Y + 115));
  objs.push(spikeDown(5220));
  // WAVE Finale
  objs.push(portal('portal_wave', 5620, DASH_CEILING_Y + 50, 280));
  objs.push(mk('saw', 5980, 140, 56, 56));
  objs.push(mk('saw', 5980, 320, 56, 56));
  objs.push(mk('moving_block', 6340, 165, 64, 110, { moveAmpY: 65, moveSpeed: 2.3 }));
  objs.push(coin(6660, 245, 2));
  objs.push(block(6920, DASH_CEILING_Y, 64, 130));
  objs.push(block(6920, DASH_GROUND_Y - 115, 64, 115));
  objs.push(portal('portal_cube', 7320, DASH_CEILING_Y + 50, 280));
  objs.push(spike(7660), spike(7694));
  objs.push(finishLine(8080));
  return objs;
}

function buildLevel4(): DashWorldObject[] {
  const objs: DashWorldObject[] = [];
  // Intro UFO Multi-Hop!
  objs.push(portal('portal_ufo', 480, DASH_CEILING_Y + 50, 280));
  objs.push(block(860, DASH_GROUND_Y - 125, 58, 125));
  objs.push(block(1200, DASH_CEILING_Y, 58, 135));
  objs.push(block(1560, DASH_GROUND_Y - 145, 58, 145));
  objs.push(coin(1572, DASH_GROUND_Y - 210, 0));
  objs.push(mk('saw', 1900, 230, 58, 58));
  // Fast Cube + Gravity Flips
  objs.push(portal('portal_cube', 2260, DASH_CEILING_Y + 50, 280));
  objs.push(portal('portal_speed_fast', 2380, DASH_CEILING_Y + 50, 280));
  objs.push(spike(2700), spike(2734));
  objs.push(padY(2980));
  objs.push(spike(3080), spike(3114), spike(3148));
  objs.push(boolGate(3440, 5));
  // Ship Gravity Invert!
  objs.push(portal('portal_ship', 3880, DASH_CEILING_Y + 50, 280));
  objs.push(portal('portal_gravity_flip', 4160, DASH_CEILING_Y + 50, 280));
  objs.push(block(4520, DASH_CEILING_Y, 64, 115));
  objs.push(block(4520, DASH_GROUND_Y - 125, 64, 125));
  objs.push(coin(4840, 260, 1));
  objs.push(mk('moving_block', 5140, 180, 62, 100, { moveAmpY: 70, moveSpeed: 2.6 }));
  objs.push(portal('portal_gravity_norm', 5500, DASH_CEILING_Y + 50, 280));
  // Wave Speed Gauntlet
  objs.push(portal('portal_wave', 5860, DASH_CEILING_Y + 50, 280));
  objs.push(block(6240, DASH_CEILING_Y, 66, 145));
  objs.push(block(6240, DASH_GROUND_Y - 105, 66, 105));
  objs.push(block(6600, DASH_CEILING_Y, 66, 95));
  objs.push(block(6600, DASH_GROUND_Y - 155, 66, 155));
  objs.push(coin(6940, 165, 2));
  objs.push(mk('saw', 6940, 295, 58, 58));
  objs.push(portal('portal_ufo', 7340, DASH_CEILING_Y + 50, 280));
  objs.push(block(7720, DASH_CEILING_Y, 58, 140));
  objs.push(block(7720, DASH_GROUND_Y - 95, 58, 95));
  objs.push(portal('portal_cube', 8100, DASH_CEILING_Y + 50, 280));
  objs.push(spike(8440), spike(8474));
  objs.push(finishLine(8860));
  return objs;
}

function buildLevel5(): DashWorldObject[] {
  const objs: DashWorldObject[] = [];
  // Kernel Chaos: Hyper-Speed Multi-Form Finale!
  objs.push(portal('portal_speed_fast', 420, DASH_CEILING_Y + 50, 280));
  objs.push(spike(760), spike(794));
  objs.push(orbY(1040, DASH_GROUND_Y - 115));
  objs.push(spike(1040), spike(1074), spike(1108));
  objs.push(block(1280, DASH_GROUND_Y - 90, 90, 90));
  objs.push(padG(1460));
  objs.push(spikeDown(1780), spikeDown(1814));
  objs.push(coin(2060, DASH_CEILING_Y + 78, 0));
  objs.push(orbG(2260, DASH_CEILING_Y + 120));
  objs.push(spikeDown(2260));
  // Hyper Wave!
  objs.push(portal('portal_wave', 2640, DASH_CEILING_Y + 50, 280));
  objs.push(portal('portal_speed_hyper', 2800, DASH_CEILING_Y + 50, 280));
  objs.push(block(3200, DASH_CEILING_Y, 64, 150));
  objs.push(block(3200, DASH_GROUND_Y - 100, 64, 100));
  objs.push(mk('saw', 3580, 150, 56, 56));
  objs.push(mk('saw', 3580, 325, 56, 56));
  objs.push(block(3960, DASH_CEILING_Y, 64, 95));
  objs.push(block(3960, DASH_GROUND_Y - 160, 64, 160));
  objs.push(coin(4280, 235, 1));
  // Boolean Gate + Ship Dual-Barrier
  objs.push(portal('portal_cube', 4600, DASH_CEILING_Y + 50, 280));
  objs.push(portal('portal_speed_fast', 4740, DASH_CEILING_Y + 50, 280));
  objs.push(boolGate(5080, 7));
  objs.push(portal('portal_ship', 5500, DASH_CEILING_Y + 50, 280));
  objs.push(mk('moving_block', 5880, 175, 62, 110, { moveAmpY: 75, moveSpeed: 2.7 }));
  objs.push(block(6260, DASH_CEILING_Y, 64, 130));
  objs.push(block(6260, DASH_GROUND_Y - 115, 64, 115));
  // UFO + Cube Final Drop
  objs.push(portal('portal_ufo', 6660, DASH_CEILING_Y + 50, 280));
  objs.push(block(7060, DASH_GROUND_Y - 150, 60, 150));
  objs.push(coin(7380, 165, 2));
  objs.push(mk('saw', 7380, 315, 58, 58));
  objs.push(portal('portal_cube', 7760, DASH_CEILING_Y + 50, 280));
  objs.push(padY(8100));
  objs.push(spike(8210), spike(8244), spike(8278));
  objs.push(orbY(8560, DASH_GROUND_Y - 118));
  objs.push(spike(8560), spike(8594));
  objs.push(finishLine(9040));
  return objs;
}

export const DASH_LEVELS: DashLevelDef[] = [
  {
    id: 'neon_boot',
    index: 0,
    nameRo: '01. Neon Boot',
    nameEn: '01. Neon Boot',
    difficultyRo: 'Ușor · 2★',
    difficultyEn: 'Easy · 2★',
    stars: 2,
    bpm: 112,
    baseSpeed: 350,
    lengthPx: 6620,
    accentHex: '#22d3ee',
    bgTopHex: '#061124',
    bgBottomHex: '#0b1e3b',
    gridHex: 'rgba(34, 211, 238, 0.14)',
    subtitleRo: 'Cub, Jump Pads/Orbs, poartă Binară și prima secțiune Ship.',
    subtitleEn: 'Cube timing, Jump Pads/Orbs, Binary Gate fork, and intro Ship flight.',
    featuredModes: ['cube', 'ship'],
    objects: buildLevel1(),
  },
  {
    id: 'binary_beat',
    index: 1,
    nameRo: '02. Binary Beat',
    nameEn: '02. Binary Beat',
    difficultyRo: 'Normal · 4★',
    difficultyEn: 'Normal · 4★',
    stars: 4,
    bpm: 124,
    baseSpeed: 375,
    lengthPx: 7440,
    accentHex: '#10b981',
    bgTopHex: '#041a15',
    bgBottomHex: '#092e25',
    gridHex: 'rgba(16, 185, 129, 0.14)',
    subtitleRo: 'Portaluri de Gravitație inversată, Platforme mobile și Tunel Ship 1.4×.',
    subtitleEn: 'Inverted Gravity portals, moving circuit blocks, and 1.4× Speed Ship tunnel.',
    featuredModes: ['cube', 'ship'],
    objects: buildLevel2(),
  },
  {
    id: 'logic_overdrive',
    index: 2,
    nameRo: '03. Logic Overdrive',
    nameEn: '03. Logic Overdrive',
    difficultyRo: 'Greu · 6★',
    difficultyEn: 'Hard · 6★',
    stars: 6,
    bpm: 134,
    baseSpeed: 390,
    lengthPx: 8080,
    accentHex: '#a855f7',
    bgTopHex: '#160929',
    bgBottomHex: '#260d42',
    gridHex: 'rgba(168, 85, 247, 0.16)',
    subtitleRo: 'Debutează modul Wave 45° în zig-zag, Orbs de Gravitație și Lame Cyber.',
    subtitleEn: 'Introduces razor-sharp 45° Wave mode, Gravity Orbs, and spinning Saws.',
    featuredModes: ['cube', 'wave'],
    objects: buildLevel3(),
  },
  {
    id: 'quantum_pulse',
    index: 3,
    nameRo: '04. Quantum Pulse',
    nameEn: '04. Quantum Pulse',
    difficultyRo: 'Foarte Greu · 8★',
    difficultyEn: 'Harder · 8★',
    stars: 8,
    bpm: 144,
    baseSpeed: 405,
    lengthPx: 8860,
    accentHex: '#f59e0b',
    bgTopHex: '#1c1004',
    bgBottomHex: '#331b06',
    gridHex: 'rgba(245, 158, 11, 0.15)',
    subtitleRo: 'Modul UFO Multi-Hop, Zbor Ship cu gravitație inversată și coridoare Wave.',
    subtitleEn: 'Multi-hop UFO thrusters, inverted-gravity Ship flight, and tight Wave corridors.',
    featuredModes: ['ufo', 'cube', 'ship', 'wave'],
    objects: buildLevel4(),
  },
  {
    id: 'kernel_chaos',
    index: 4,
    nameRo: '05. Kernel Chaos',
    nameEn: '05. Kernel Chaos',
    difficultyRo: 'Demon · 10★',
    difficultyEn: 'Demon · 10★',
    stars: 10,
    bpm: 156,
    baseSpeed: 415,
    lengthPx: 9040,
    accentHex: '#f43f5e',
    bgTopHex: '#1f060d',
    bgBottomHex: '#380917',
    gridHex: 'rgba(244, 63, 94, 0.16)',
    subtitleRo: 'Viteză Hyper 1.8×, schimbări fulger Cube → Wave → Ship → UFO și Finale sincronizat.',
    subtitleEn: '1.8× Hyper speed, rapid Cube → Wave → Ship → UFO morphs, and synced finale.',
    featuredModes: ['cube', 'wave', 'ship', 'ufo'],
    objects: buildLevel5(),
  },
];

// Procedural endless chunk generator (returns objects starting at startX and ending at endX)
export function generateEndlessChunk(
  startX: number,
  chunkIndex: number
): { objects: DashWorldObject[]; endX: number } {
  const objs: DashWorldObject[] = [];
  let cursor = startX + 260;

  // Pick a vehicle portal at start of every 2nd chunk
  if (chunkIndex > 0 && chunkIndex % 2 === 0) {
    const modes: Array<'portal_cube' | 'portal_ship' | 'portal_wave' | 'portal_ufo'> = [
      'portal_cube',
      'portal_ship',
      'portal_wave',
      'portal_ufo',
    ];
    const picked = modes[(chunkIndex / 2) % modes.length];
    objs.push(portal(picked, cursor, DASH_CEILING_Y + 50, 280));
    cursor += 340;
    const modeNow = picked.replace('portal_', '') as DashVehicleMode;

    if (modeNow === 'ship' || modeNow === 'wave' || modeNow === 'ufo') {
      for (let i = 0; i < 3; i += 1) {
        const gapTop = 95 + ((chunkIndex * 43 + i * 71) % 105);
        objs.push(block(cursor, DASH_CEILING_Y, 64, gapTop));
        objs.push(block(cursor, DASH_GROUND_Y - (220 - gapTop), 64, 220 - gapTop));
        if (i === 1) {
          objs.push(coin(cursor + 170, 225, (chunkIndex % 3) as 0 | 1 | 2));
        }
        cursor += 390;
      }
      objs.push(portal('portal_cube', cursor, DASH_CEILING_Y + 50, 280));
      cursor += 320;
      return { objects: objs, endX: cursor };
    }
  }

  // Cube / Boolean Gate rhythm pattern
  for (let s = 0; s < 3; s += 1) {
    const pat = (chunkIndex + s) % 4;
    if (pat === 0) {
      objs.push(spike(cursor));
      if (chunkIndex >= 2) objs.push(spike(cursor + 34));
      cursor += 360;
    } else if (pat === 1) {
      objs.push(padY(cursor));
      objs.push(spike(cursor + 100), spike(cursor + 134), spike(cursor + 168));
      cursor += 420;
    } else if (pat === 2) {
      objs.push(orbY(cursor + 40, DASH_GROUND_Y - 115));
      objs.push(spike(cursor + 40), spike(cursor + 74));
      objs.push(block(cursor + 190, DASH_GROUND_Y - 76, 84, 76));
      cursor += 440;
    } else {
      objs.push(boolGate(cursor, chunkIndex + s));
      cursor += 420;
    }
  }

  return { objects: objs, endX: cursor };
}

export function createInitialCyberPulseDashSave(): CyberPulseDashCloudSave {
  return {
    version: 1,
    bestPercentByLevel: {},
    clearedLevelIds: [],
    coinsByLevel: {},
    totalAttempts: 0,
    totalJumps: 0,
    boolGatesSolved: 0,
    bestEndlessMeters: 0,
    bits: 0,
    unlockedSkins: ['circuit_cyan'],
    unlockedTrails: ['cyan_pulse'],
    equippedSkin: 'circuit_cyan',
    equippedTrail: 'cyan_pulse',
    rankScore: 0,
    lastSavedAt: Date.now(),
  };
}

export function computeCyberPulseDashRankScore(save: {
  bestPercentByLevel: Record<string, number>;
  clearedLevelIds: string[];
  coinsByLevel: Record<string, number[]>;
  boolGatesSolved: number;
  bestEndlessMeters: number;
}): number {
  const clearedSet = new Set(save.clearedLevelIds || []);
  let score = 0;

  // Up to 5 * 550 = 2,750 pts from level completions + partial % progress
  let partialCredits = 0;
  for (const lvl of DASH_LEVELS) {
    if (clearedSet.has(lvl.id)) {
      score += 550;
    } else {
      const pct = Math.min(99, Math.max(0, save.bestPercentByLevel?.[lvl.id] || 0));
      partialCredits += Math.round((pct / 100) * 180);
    }
  }
  score += Math.min(350, partialCredits);

  // Secret Data Coins: up to 15 * 100 = 1,500 pts
  let totalCoins = 0;
  for (const arr of Object.values(save.coinsByLevel || {})) {
    totalCoins += Math.min(3, arr.length);
  }
  score += Math.min(1500, totalCoins * 100);

  // Boolean Logic Gates solved mid-run: up to 15 * 50 = 750 pts
  score += Math.min(750, Math.max(0, save.boolGatesSolved || 0) * 50);

  // Endless Hyperdrive distance: up to 1,000 pts (1 pt per 3m -> 3,000m for max)
  score += Math.min(1000, Math.round(Math.max(0, save.bestEndlessMeters || 0) / 3));

  // Cap raw rank score at 6,000 so normalized XP (raw * 0.5) caps fairly at 3,000 XP
  return Math.min(6000, Math.max(0, Math.round(score)));
}
