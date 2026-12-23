# Standardul Oficial de Punctaj ArkyEdu (`standard-score.md`)

> **Document de referință obligatoriu** pentru toate implementările, jocurile noi, modurile 1v1 și modificările viitoare ale sistemului de XP din **ArkyEdu** (`https://www.arkyedu.com/`).
>
> Toate valorile, cheile, formulele și plafoanele de mai jos reflectă exact codul sursă actual din repository:
> - `src/data/arcadeRegistry.ts` — sursa unică de adevăr pentru cele **41 de jocuri Arcade**
> - `src/data/missionsRegistry.ts` — sursa unică de adevăr pentru cele **44 de misiuni școlare active** (+ 2 chei legacy `graphics1`, `graphics2`)
> - `src/lib/studentCore.ts` — calculul `totalArcade`, `computeLessonXP`, `totalLessons` și `totalXP`
> - `src/hooks/useMissionProgress.ts` — salvarea scorului, nivelului și cronometrului pe misiuni
> - `src/lib/studentAuthService.ts` — `updateStudentArcadeScore`, `updateStudentLessonProgress` și `recordStudentDuelResult`
> - `src/lib/studentGamificationService.ts` — `saveQuickEvalAttempt`, `dailyQuests`, `dailyStreak`
> - `src/lib/duelService.ts` — `updateDuelProgress`, `executeFirestoreUpdate`, throttling și protecția cotei Firestore
> - `src/components/DuelArena.tsx` și `src/components/minigames/*DuelGame*.tsx` — cele **23 de moduri 1v1 Duel**

---

## Cuprins
1. [Arhitectura Generală a XP-ului](#1-arhitectura-generală-a-xp-ului)
2. [Cum funcționează sistemul de punctaj Arcade](#2-cum-funcționează-sistemul-de-punctaj-arcade)
3. [Tabelul complet al celor 41 de jocuri Arcade](#3-tabelul-complet-al-celor-41-de-jocuri-arcade)
4. [Cum funcționează sistemul de punctaj 1v1 Duel](#4-cum-funcționează-sistemul-de-punctaj-1v1-duel)
5. [Tabelul complet al celor 23 de moduri 1v1 Duel](#5-tabelul-complet-al-celor-23-de-moduri-1v1-duel)
6. [Punctajul la Misiuni Școlare / Orele de Clasă & Evaluări](#6-punctajul-la-misiuni-școlare--orele-de-clasă--evaluări)
7. [Tabelul complet al celor 44 de misiuni școlare (V–VIII)](#7-tabelul-complet-al-celor-44-de-misiuni-școlare-vviii)
8. [Auditul de Echitabilitate — Probleme Identificate & Propuneri](#8-auditul-de-echitabilitate--probleme-identificate--propuneri)
9. [Jocuri duale (Arcade + 1v1 Duel)](#9-jocuri-duale-arcade--1v1-duel)
10. [Protecția cotei Firebase Spark & Sincronizarea Live](#10-protecția-cotei-firebase-spark--sincronizarea-live)
11. [Checklist obligatoriu pentru implementări viitoare](#11-checklist-obligatoriu-pentru-implementări-viitoare)

---

## 1. Arhitectura Generală a XP-ului

Profilul unui elev (`StudentProfile`) combină **patru** surse care scriu în `totalXP`:

| Sursă | Câmp principal | Regulă implementată de acumulare | Maxim teoretic |
| :--- | :--- | :--- | :---: |
| **Lecții / Misiuni Carnet (44 active)** | `lessonsProgress.totalLessonScore` | `computeLessonXP(lesson)`: incomplet = `clamp(0, 100, score)`; finalizat = **`1.000` bază + `score × 3` (0–300) + bonus studiu** (`+200` pt. `>= 90s` fără limită superioară punitivă, `+100` pt. `41s–89s`, `0` pt. `<= 40s`). Cheile legacy `graphics1`/`graphics2` nu mai dau avantaj. | **`66.000 XP`** *(44 × 1.500 XP)* |
| **Jocuri Arcade (41 jocuri)** | `arcadeScores.totalArcade` | **Personal Best (PB) per joc**, normalizat prin `normalizeXP` (dacă există) și plafonat la `xpCap`. | **`94.930 XP`** |
| **Dueluri 1v1 (23 moduri)** | `duelStats.duelPoints` | **Cumulativ per meci**, plafonat universal la **`1.000 XP` / meci**. Câștigător = **100%**, Învins = **25%**. | Nelimitat *(cumulativ)* |
| **Evaluare Rapidă (`QuickEvalSimulator`)** | `quickEvalXP` + `quickEvalHistory` | `+Math.round(score * 0.5)` XP (`15–50 XP`) și `+Math.max(5, Math.round(score * 0.4))` Byte-Coins **doar** pt. scor **`>= 30%`** și max **`3` încercări recompensate / zi** (ora României). | **`150 XP / zi`** |

> **Notă:** Celelalte module educaționale (`AlgoCpuLabHub`, `AiDeepfakeLabHub`, `SqlPlaygroundLab`, `CodeSandboxHub`, `ExcelSimulatorLab`, `OlympiadArena`, `WorksheetsHub`, `CyberCityView`, `DailyQuests`) acordă **exclusiv Byte-Coins**, NU `totalXP`.

### Formula unificată pentru `totalXP`

Definită într-un singur loc în `src/lib/studentCore.ts` și folosită consecvent în `registerStudent`, `updateStudentArcadeScore`, `updateStudentLessonProgress`, `recordStudentDuelResult`, `saveQuickEvalAttempt`, `refreshActiveStudentFromCloud` și `studentTeacherAdminService.ts`:

```ts
export function computeTotalXP(
  arcadeTotal: number,
  lessonsTotal: number,
  duelPoints: number = 0,
  quickEvalXP: number = 0
): number {
  const safe = (n: number) => (Number.isFinite(n) ? Math.max(0, Math.round(n)) : 0);
  return safe(arcadeTotal) + safe(lessonsTotal) + safe(duelPoints) + safe(quickEvalXP);
}
```

> **Protecție anti-pierdere XP:** Niciun update Arcade, Lecție, Duel sau `QuickEval` nu mai poate șterge punctele provenite din celelalte surse.

---

## 2. Cum funcționează sistemul de punctaj Arcade

### 2.1. Calculul `totalArcade` — `computeNormalizedArcadeXP(scores)`
Definit în `src/data/arcadeRegistry.ts` (`L665–675`) și apelat de `computeTotalArcade()` din `src/lib/studentCore.ts`:

```ts
export function computeNormalizedArcadeXP(scores: Partial<ArcadeScores>): number {
  let total = 0;
  for (const game of ARCADE_REGISTRY) {
    const raw = Number((scores as Record<string, unknown>)[game.scoreKey] ?? 0);
    if (!Number.isFinite(raw) || raw <= 0) continue;
    const normalized = game.normalizeXP ? game.normalizeXP(raw) : raw;
    if (!Number.isFinite(normalized) || normalized <= 0) continue;
    total += Math.round(Math.min(game.xpCap, Math.max(0, normalized)));
  }
  return total;
}
```

### 2.2. Fluxul de salvare — `updateStudentArcadeScore(gameKey, newScore)`
Definit în `src/lib/studentAuthService.ts` (`L345–448`):

1. **Validare:** ignoră orice valoare care nu este finită sau este `<= 0`; rotunjește `cleanScore = Math.round(newScore)`.
2. **Doar Personal Best (PB-only):** dacă `cleanScore <= currentBest`, funcția iese imediat (`return`) — nu scade niciodată recordul și nu risipește scrieri Firestore.
3. **Actualizare locală instant:** salvează în `localStorage` profilul actualizat și `totalArcade` recalculat, plus marchează misiunea zilnică `playedArcadeToday`.
4. **Scriere Firestore cu debounce (`2500 ms`):** prin `pendingScoreWrites` (`Map<studentId_gameKey, timer>`), mai multe actualizări rapide pentru același joc se comprimă într-un singur `updateDoc`.
5. **Cache record global (`recorduri_jocuri/arcade_records`):** dacă `cleanScore > currentGlobalRecord`, actualizează atât cache-ul local, cât și documentul global cu `{ merge: true }`.
   - Aliasuri sincronizate automat în `recordsCache`: `game2048` → `2048`, `detective` → `cyber`, `rgb_pixel` → `rgb_pixels`.
6. **Sincronizare localStorage la încărcare (`syncProfileToLocalStorage` în `src/lib/studentCore.ts`):** iterează generic toate cele **41** de intrări din `ARCADE_REGISTRY` și scrie valoarea în `game.localStorageKey`.

### 2.3. Praguri anti-fraudă (`suspiciousThreshold`)
- **41 / 41** jocuri Arcade au definit câmpul `suspiciousThreshold` în `ARCADE_REGISTRY`.
- Dacă un elev trimite un scor brut mai mare decât `suspiciousThreshold`, scorul este semnalat în `TeacherScoreModal` pentru verificare manuală de către profesor.
- **Notă:** `suspiciousThreshold` se aplică pe **scorul brut** (înainte de `normalizeXP`), nu pe XP-ul normalizat. De aceea, jocurile cu normalizare au `suspiciousThreshold` mult mai mare decât `xpCap` (ex: `game2048`: `xpCap = 2500`, `normalizeXP = raw / 10`, `suspiciousThreshold = 200000`).

### 2.4. Sumar distribuție Arcade (41 jocuri)

| Categorie | Număr jocuri | XP Maxim cumulat |
| :--- | :---: | :---: |
| `cyber` | 16 | **39.550 XP** |
| `agility` | 10 | **19.950 XP** |
| `logic` | 8 | **18.630 XP** |
| `retro` | 7 | **16.800 XP** |
| **TOTAL ARCADE** | **41** | **94.930 XP** |

Distribuția pe plafoane (`xpCap`):
- `3.000 XP`: **13** jocuri (`39.000 XP`)
- `2.500 XP`: **11** jocuri (`27.500 XP`)
- `2.450 XP`: **1** joc (`2.450 XP`)
- `2.250 XP`: **1** joc (`2.250 XP`)
- `2.000 XP`: **3** jocuri (`6.000 XP`)
- `1.800 XP`: **3** jocuri (`5.400 XP`)
- `1.630 XP`: **1** joc (`1.630 XP`)
- `1.500 XP`: **5** jocuri (`7.500 XP`)
- `1.200 XP`: **1** joc (`1.200 XP`)
- `1.000 XP`: **2** jocuri (`2.000 XP`)
- **Total jocuri cu `normalizeXP` personalizat:** **13 / 41**
- **Total jocuri cu `suspiciousThreshold` definit:** **41 / 41**

---

## 3. Tabelul complet al celor 41 de jocuri Arcade

Ordinea respectă exact `ARCADE_REGISTRY` din `src/data/arcadeRegistry.ts`.

| # | `scoreKey` | `controlId` | `localStorageKey` | Categorie | Normalizare (`normalizeXP`) | `xpCap` (XP max) | `suspiciousThreshold` (brut) | Scor brut minim pt. max XP |
| :---: | :--- | :--- | :--- | :---: | :--- | :---: | :---: | :---: |
| 1 | `real_or_ai` | `real_or_ai` | `arkyedu_highscore_real_or_ai` | `cyber` | `Math.min(3000, Math.round(raw * 0.5))` | **3.000** | `12.000` | `6.000` |
| 2 | `what_is_millionaire` | `what_is_millionaire` | `arkyedu_highscore_what_is_millionaire` | `logic` | `Math.min(3000, Math.round(raw * 0.5))` | **3.000** | `12.000` | `6.000` |
| 3 | `battleworld_incursion` | `battleworld_incursion` | `arkyedu_highscore_battleworld_incursion` | `cyber` | `Math.min(3000, Math.round(raw * 0.5))` | **3.000** | `7.000` | `6.000` |
| 4 | `cyber_dash_beat_wave` | `cyber_dash_beat_wave` | `arkyedu_highscore_cyber_dash_beat_wave` | `agility` | `Math.min(3000, Math.round(raw * 0.5))` | **3.000** | `7.000` | `6.000` |
| 5 | `cyber_pulse_dash` | `cyber_pulse_dash` | `arkyedu_highscore_cyber_pulse_dash` | `agility` | `Math.min(3000, Math.round(raw * 0.5))` | **3.000** | `7.000` | `6.000` |
| 6 | `nexus_defense_td` | `nexus_defense_td` | `arkyedu_highscore_nexus_defense_td` | `cyber` | `Math.min(3000, Math.round(raw * 0.5))` | **3.000** | `7.000` | `6.000` |
| 7 | `phish_shield_2027` | `phish_shield_2027` | `arkyedu_highscore_phish_shield_2027` | `cyber` | `Math.min(3000, Math.round(raw * 0.5))` | **3.000** | `12.000` | `6.000` |
| 8 | `doomsday_protocol` | `doomsday_protocol` | `arkyedu_highscore_doomsday_protocol` | `cyber` | `Math.min(3000, Math.round(raw * 0.5))` | **3.000** | `7.000` | `6.000` |
| 9 | `ai_swarm_survivors` | `ai_swarm_survivors` | `arkyedu_highscore_ai_swarm_survivors` | `cyber` | 1:1 (`raw`) | **3.000** | `4.000` | `3.000` |
| 10 | `vice_leonida_world` | `vice_leonida_world` | `arkyedu_highscore_vice_leonida_world` | `cyber` | 1:1 (`raw`) | **3.000** | `4.000` | `3.000` |
| 11 | `vice_leonida_clicker` | `vice_leonida_clicker` | `arkyedu_highscore_vice_leonida_clicker` | `cyber` | `Math.min(3000, Math.round(raw * 0.5))` | **3.000** | `7.000` | `6.000` |
| 12 | `vice_leonida` | `vice_leonida` | `arkyedu_highscore_vice_leonida` | `cyber` | 1:1 (`raw`) | **3.000** | `4.000` | `3.000` |
| 13 | `cyber_asteroids` | `cyber_asteroids` | `arkyedu_highscore_cyber_asteroids` | `retro` | 1:1 (`raw`) | **2.500** | `3.500` | `2.500` |
| 14 | `cyber_sokoban` | `cyber_sokoban` | `arkyedu_highscore_cyber_sokoban` | `retro` | 1:1 (`raw`) | **2.500** | `3.500` | `2.500` |
| 15 | `cyber_frogger` | `cyber_frogger` | `arkyedu_highscore_cyber_frogger` | `retro` | 1:1 (`raw`) | **2.500** | `3.500` | `2.500` |
| 16 | `cyber_arkanoid` | `cyber_arkanoid` | `arkyedu_highscore_cyber_arkanoid` | `retro` | 1:1 (`raw`) | **2.500** | `3.500` | `2.500` |
| 17 | `cyber_pacman` | `cyber_pacman` | `arkyedu_highscore_cyber_pacman` | `retro` | 1:1 (`raw`) | **2.500** | `3.500` | `2.500` |
| 18 | `cyber_invaders` | `cyber_invaders` | `arkyedu_highscore_cyber_invaders` | `retro` | 1:1 (`raw`) | **2.500** | `3.500` | `2.500` |
| 19 | `roblox_clicker` | `roblox_clicker` | `arkyedu_highscore_roblox_clicker` | `agility` | `Math.min(1000, Math.max(0, Math.round(raw / 5)))` | **1.000** | `6.000` | `5.000` |
| 20 | `voxel_architect` | `voxel_architect` | `arkyedu_highscore_voxel_architect` | `cyber` | 1:1 (`raw`) | **2.250** | `3.000` | `2.250` |
| 21 | `redstone_lab` | `redstone_lab` | `arkyedu_highscore_redstone_lab` | `logic` | 1:1 (`raw`) | **1.630** | `2.200` | `1.630` |
| 22 | `cyber_dino` | `cyber_dino` | `arkyedu_highscore_cyber_dino` | `retro` | 1:1 (`raw`) | **1.800** | `3.000` | `1.800` |
| 23 | `typing` | `typing` | `arkyedu_highscore_typing` | `agility` | `Math.min(2500, Math.max(0, Math.round(raw * 25)))` *(WPM)* | **2.500** | `250` *(WPM)* | `100 WPM` |
| 24 | `mouse` | `mouse` | `arkyedu_highscore_mouse` | `agility` | 1:1 (`raw`) | **1.500** | `2.500` | `1.500` |
| 25 | `mouse_v2` | `mouse_v2` | `arkyedu_highscore_mouse_v2` | `agility` | 1:1 (`raw`) | **1.500** | `2.500` | `1.500` |
| 26 | `game2048` | `2048` | `arkyedu_highscore_2048` *(alias: `2048`)* | `logic` | `Math.min(2500, Math.max(0, Math.round(raw / 10)))` | **2.500** | `200.000` | `25.000` |
| 27 | `bac_oji_predictor` | `bac_oji_predictor` | `arkyedu_highscore_bac_oji_predictor` | `logic` | `Math.min(3000, Math.round(raw * 0.5))` | **3.000** | `12.000` | `6.000` |
| 28 | `virus_sweeper` | `virus_sweeper` | `arkyedu_highscore_virus_sweeper` | `cyber` | 1:1 (`raw`) | **1.800** | `2.200` | `1.800` |
| 29 | `file_drop` | `file_drop` | `arkyedu_highscore_file_drop` | `agility` | 1:1 (`raw`) | **1.800** | `2.600` | `1.800` |
| 30 | `byte_slider` | `byte_slider` | `arkyedu_highscore_byte_slider` | `logic` | 1:1 (`raw`) | **1.500** | `2.000` | `1.500` |
| 31 | `rgb_pixel` | `rgb_pixel` | `arkyedu_highscore_rgb_pixels` *(alias: `rgb_pixels`)* | `agility` | 1:1 (`raw`) | **2.450** | `2.800` | `2.450` |
| 32 | `pcbuilder` | `pcbuilder` | `arkyedu_highscore_pcbuilder` | `cyber` | 1:1 (`raw`) | **2.500** | `9.000` | `2.500` |
| 33 | `detective` | `detective` | `arkyedu_highscore_cyber` *(alias: `cyber`)* | `cyber` | 1:1 (`raw`) | **1.500** | `2.000` | `1.500` |
| 34 | `files` | `files` | `arkyedu_highscore_files` | `agility` | 1:1 (`raw`) | **1.200** | `2.000` | `1.200` |
| 35 | `binary_factory` | `binary_factory` | `arkyedu_highscore_binary_factory` | `logic` | 1:1 (`raw`) | **2.500** | `3.500` | `2.500` |
| 36 | `maze` | `maze` | `arkyedu_highscore_maze` | `logic` | 1:1 (`raw`) | **2.500** | `3.500` | `2.500` |
| 37 | `firewall` | `firewall` | `arkyedu_highscore_firewall` | `cyber` | 1:1 (`raw`) | **1.500** | `2.200` | `1.500` |
| 38 | `page_craft` | `page_craft` | `arkyedu_highscore_page_craft` | `agility` | 1:1 (`raw`) | **2.000** | `2.800` | `2.000` |
| 39 | `hacker_defense` | `hacker_defense` | `arkyedu_highscore_hacker_defense` | `cyber` | 1:1 (`raw`) | **1.000** | `1.500` | `1.000` |
| 40 | `cyber_snake` | `cyber_snake` | `arkyedu_highscore_cyber_snake` | `logic` | 1:1 (`raw`) | **2.000** | `3.200` | `2.000` |
| 41 | `circuit_master` | `circuit_master` | `arkyedu_highscore_circuit_master` | `cyber` | 1:1 (`raw`) | **2.000** | `2.800` | `2.000` |

> **Atenție la chei moștenite (legacy):** Doar 3 jocuri au `localStorageKey` diferit de `arkyedu_highscore_${scoreKey}`:
> - `game2048` → `controlId: '2048'`, `localStorageKey: 'arkyedu_highscore_2048'`
> - `rgb_pixel` → `localStorageKey: 'arkyedu_highscore_rgb_pixels'`
> - `detective` → `localStorageKey: 'arkyedu_highscore_cyber'`
>
> Pentru **orice joc Arcade nou**, păstrează `scoreKey === controlId` și `localStorageKey === 'arkyedu_highscore_' + scoreKey`.

---

## 4. Cum funcționează sistemul de punctaj 1v1 Duel

### 4.1. Funcția centrală — `recordStudentDuelResult(...)`
Definită în `src/lib/studentAuthService.ts` (`L1748–1832`):

- **Semnături acceptate:**
  - `recordStudentDuelResult(isWinner: boolean, mode: string, pointsEarned: number)`
  - `recordStudentDuelResult({ mode: string, won: boolean, score: number })`
- **Formula exactă și plafonul universal:**
  ```ts
  const safePoints   = Number.isFinite(pointsEarned) ? Math.round(pointsEarned) : 0;
  const cappedPoints = Math.min(1000, Math.max(0, safePoints));
  const awardAmount  = isWinner ? cappedPoints : Math.round(cappedPoints / 4);
  ```
- **Regula 100% / 25%:**
  - **Câștigător (`won = true`):** primește **100%** din `cappedPoints` (**maxim `1.000 XP` / meci**).
  - **Învins (`won = false`):** primește **25%** (`Math.round(cappedPoints / 4)`, **maxim `250 XP` / meci**).
- **Statistici incrementate la fiecare meci:**
  - `duelStats.wins` (`+1` la victorie) / `duelStats.losses` (`+1` la înfrângere)
  - `duelStats.matchesPlayed` (`+1` mereu)
  - `duelStats.duelPoints` (`+awardAmount`)
  - `totalXP` (`+awardAmount`)
  - Contorul specific `*Wins` (doar pentru cele **15** moduri care îl au definit — vezi secțiunea 4.3).

### 4.2. Tipuri de declarare a câștigătorului (în `DuelArena.tsx`)

1. **Moduri inline pe bază de scor (`SCORE_BASED_MODES`):** `quiz_blitz`, `cyber_shield`, `block_coding`.
   - În PvP live, câștigătorul se decide **după ce termină ambii jucători** (cel cu scor mai mare; la egalitate câștigă cine a terminat primul `now <= opponent.finishedAt`).
   - Primul care termină trimite `progress: 100` și `finishedAt`, dar **fără `winnerId`**, ca să nu închidă camera prematur.
2. **Moduri inline pe bază de viteză (Race):** `cyber_sprint`, `pc_rush`, `speed_crafting`, `roblox_clicker`.
   - Primul jucător care ajunge la `progress: 100` este declarat câștigător (`winnerId = myId`).
   - Al doilea jucător care termină își înregistrează `losses + 1` și `25%` din scorul propriu (fără a suprascrie `winnerId`).
3. **Moduri standalone (`*DuelGame.tsx`):** își gestionează singure `finish*` + `recordStudentDuelResult(...)` + `updateDuelProgress(...)`.
   - **Regulă critică anti-dublu-XP:** `DuelArena.tsx` **nu** apelează `onAwardXP(...)` peste `recordStudentDuelResult(...)`. Există **0** apeluri duplicate în `DuelArena.tsx`.
4. **Bot / Solo (`practice_bot` / `bot_*`):**
   ```ts
   const isLivePvP = Boolean(roomData?.roomCode && roomData?.guest && roomData.guest.id !== 'practice_bot');
   ```
   - În `finishInlineDuelMatch`, `isBotOrSolo = !opponent || opponent.id.startsWith('bot_')`.
   - Nu se presupune niciodată `won = true` hardcoded: se compară real `finalScore` cu scorul adversarului/botului (iar pentru modurile pe bază de scor se cere și `finalScore > 0`).

### 4.3. Contoare dedicate `duelStats.*Wins`
- **15 moduri au contor dedicat în `studentAuthService.ts` (`L1793–1807`):**
  `cyberSprintWins`, `blockCodingWins`, `speedCraftingWins`, `quizBlitzWins`, `cyberShieldWins`, `pcRushWins`, `mouseDuelWins`, `hackerDefenseWins`, `cyberClashWins`, `systemSabotageWins`, `fileDropAttackWins`, `cyberBattleshipWins`, `viceLeonidaWins`, `whatIsMillionaireWins`, `realOrAiDuelWins`.
- **8 moduri nu au contor dedicat `*Wins`** (dar contribuie normal la `wins`, `losses`, `matchesPlayed`, `duelPoints` și `totalXP`):
  `binary_clash`, `algo_race_cpp`, `circuit_duel`, `circuit_overdrive`, `cyber_precision`, `network_racer`, `pixel_clash`, `roblox_clicker`.

---

## 5. Tabelul complet al celor 23 de moduri 1v1 Duel

Toate cele **23** de moduri din `MODES_CONFIG` (`src/components/DuelArena.tsx`): **19** componente standalone `*DuelGame.tsx` + **4** moduri inline în `DuelArena.tsx`. Plafonul final transmis în `recordStudentDuelResult` este întotdeauna **`Math.min(1000, Math.max(0, Math.round(score)))`**.

| # | Cheie mod (`mode`) | Tip / Fișier sursă | Structură & Formulă exactă de scor | Scor brut max / Cap | Câștig (100%) | Înfrângere (25%) | Contor dedicat `duelStats` |
| :---: | :--- | :--- | :--- | :---: | :---: | :---: | :--- |
| 1 | `real_or_ai_duel` | Standalone (`RealOrAiDuelGame.tsx`) | `TOTAL_ROUNDS = 10`; `accBonus = round((correct/10)*280)`, `strikeBonus = min(200, firstStrikes*30 + shieldsBlocked*40)`, `fairXP = clamp(120, 1000, (won ? 320 : 120) + accBonus + strikeBonus)` | **1.000** *(actual max formula: 800 win / 600 loss)* | până la **800 XP** *(cap 1.000)* | până la **150 XP** | `realOrAiDuelWins` |
| 2 | `what_is_millionaire_duel` | Standalone (`WhatIsMillionaireDuelGame.tsx`) | `TOTAL_ROUNDS = 12`; `awardXP = min(1000, (won ? 480 : 180) + round(myScore/10) + myCorrect*15 + bestStreak*15)` | **1.000** | până la **1.000 XP** | până la **250 XP** | `whatIsMillionaireWins` |
| 3 | `vice_leonida_duel` | Standalone (`ViceLeonidaDuelGame.tsx`) | `awardXP = min(1000, (won ? 500 : 180) + min(450, round(myScore/6)) + attacksSent*35)` | **1.000** | până la **1.000 XP** | până la **250 XP** | `viceLeonidaWins` |
| 4 | `cyber_battleship` | Standalone (`CyberBattleshipDuelGame.tsx`) | `finalScore = clamp(90, 1000, scoreRef + (won ? 300 : 0))` | **1.000** | până la **1.000 XP** | până la **250 XP** | `cyberBattleshipWins` |
| 5 | `file_drop_attack` | Standalone (`FileDropAttackDuelGame.tsx`) | `finalScore = clamp(80, 1000, scoreRef + (won ? 280 : 0))` | **1.000** | până la **1.000 XP** | până la **250 XP** | `fileDropAttackWins` |
| 6 | `system_sabotage` | Standalone (`SystemSabotageDuelGame.tsx`) | `finalScore = min(1000, (won ? 500 : 180) + finalTasks*90 + sabotagesSent*40)` | **1.000** | până la **1.000 XP** | până la **250 XP** | `systemSabotageWins` |
| 7 | `cyber_clash` | Standalone (`CyberClashDuelGame.tsx`) | `bonusBase = won ? 550 : draw ? 300 : 180`; `finalScore = clamp(0, 1000, bonusBase + pCrowns*150 - eCrowns*30)` (tiebreak: `pTotalHp vs eTotalHp`) | **1.000** | până la **1.000 XP** *(3–0)* | până la **98 XP** *(2–3; egalitate 2–2: **135 XP**)* | `cyberClashWins` |
| 8 | `cyber_sprint` | Inline (`DuelArena.tsx`) | Cursă tastare: progres `round((nextIdx/words)*900)` + bonus finish **`+100`** | **1.000** | **1.000 XP** | până la **250 XP** | `cyberSprintWins` |
| 9 | `cyber_precision` | Standalone (`CyberPrecisionDuelGame.tsx`) | Ținte cu multiplicator combo (`round(points * comboMultiplier)`) + bonus finish **`+40`**, plafonat la `1000` | **1.000** | până la **1.000 XP** | până la **250 XP** | *(doar general)* |
| 10 | `circuit_overdrive` | Standalone (`CircuitOverdriveDuelGame.tsx`) | 5 etape hardware (align, wire, sparks, breakers, oscilloscope) cu `round(points * multiplier)` + bonus victorie **`+45`** | **1.000** | până la **1.000 XP** *(tipic ~260–310)* | până la **250 XP** *(tipic ~65–78)* | *(doar general)* |
| 11 | `speed_crafting` | Standalone (`SpeedCraftingDuelGame.tsx` → `DuelArena.tsx`) | `TARGET_CRAFTS_TO_WIN = 5` rețete (din pool de 8 `CRAFTING_RECIPES`); progres live `min(1000, count * 160)`; la final `finishInlineDuelMatch(..., 800)` | **800** *(fix)* | **800 XP** | **200 XP** | `speedCraftingWins` |
| 12 | `block_coding` | Standalone (`BlockCodingDuelGame.tsx` → `DuelArena.tsx`) | `4` nivele (`DUEL_BLOCK_CODING_CHALLENGES`); per nivel: `round(600/totalLevels) + speed(max 40) + items(25 ea) + efficiency(35)` | **1.000** | până la **1.000 XP** | până la **250 XP** | `blockCodingWins` |
| 13 | `roblox_clicker` | Standalone (`RobloxClickerDuelGame.tsx` → `DuelArena.tsx`) | Duel clicker; normalizat în `DuelArena.tsx`: `min(800, max(0, round(raw > 1000 ? raw / 5 : raw)))` | **800** | până la **800 XP** | până la **200 XP** | *(doar general)* |
| 14 | `quiz_blitz` | Inline (`DuelArena.tsx`) | `5` întrebări extrase aleator (din pool de 20 `DUEL_QUIZ_QUESTIONS`); per răspuns corect: **`100 + newStreak * 25`** (greșit = `0`) | **875** *(125+150+175+200+225; cap 1.000)* | până la **875 XP** | până la **219 XP** | `quizBlitzWins` |
| 15 | `cyber_shield` | Inline (`DuelArena.tsx`) | `6` itemi extrași aleator (din pool de 8 `DUEL_CYBER_SHIELD_ITEMS`); per decizie corectă: **`150 + newStreak * 30`** (greșit = `0`) | **1.000** *(brut max 1.530, plafonat)* | până la **1.000 XP** | până la **250 XP** | `cyberShieldWins` |
| 16 | `pc_rush` | Inline (`DuelArena.tsx`) | `6` componente (`DUEL_PC_PARTS`); per piesă în ordine corectă: **`+150`** (`6 × 150 = 900`) + bonus asamblare **`+100`** (greșit = lock `1.8s`, fără penalizare scor) | **1.000** | **1.000 XP** | până la **250 XP** | `pcRushWins` |
| 17 | `mouse_duel` | Standalone (`MouseMasterDuelGame.tsx`) | Ținte (`80` standard, `120` rapid_double, `150` gold, `200` micro_snipe) + combo `min(50, (combo-1)*2)`; victorie **`+500`**, înfrângere fără bonus | **1.000** | până la **1.000 XP** | până la **250 XP** | `mouseDuelWins` |
| 18 | `hacker_defense` | Standalone (`HackerDefenderDuelGame.tsx`) | 2 runde × `45s` (`5s` pauză); atac reușit **`+30`**, apărare/peticire reușită **`+25`** (bot: `+25`/breșă, `+20`/blocare); plafonat la `1000` | **1.000** | până la **1.000 XP** | până la **250 XP** | `hackerDefenseWins` |
| 19 | `binary_clash` | Standalone (`BinaryClashDuelGame.tsx`) | `8` octeți (`TARGET_CHALLENGES`); per octet corect: **`100 + streak * 10`** (cu `streak` înainte de increment) | **1.000** *(brut max 1.080, plafonat)* | până la **1.000 XP** | până la **250 XP** | *(doar general)* |
| 20 | `circuit_duel` | Standalone (`CircuitMasterDuelGame.tsx`) | `5` etape (`CIRCUIT_STAGES`); per etapă: **`+75`** cablare + **`100 + streak * 10`** Ohm | **975** *(brut max 5×75 + 100+110+120+130+140; cap 1.000)* | până la **975 XP** | până la **244 XP** | *(doar general)* |
| 21 | `algo_race_cpp` | Standalone (`CodeRacerCppDuelGame.tsx`) | `6` algoritmi (`CPP_CHALLENGES`); per algoritm corect: **`120 + streak * 20`** | **1.000** *(brut max 1.020, plafonat)* | până la **1.000 XP** | până la **250 XP** | *(doar general)* |
| 22 | `pixel_clash` | Standalone (`PixelClashDuelGame.tsx`) | `5` sprite-uri (`SPRITE_CHALLENGES`); per etapă 100% acuratețe: **`+200`** (`5 × 200 = 1.000`) | **1.000** | **1.000 XP** | până la **250 XP** | *(doar general)* |
| 23 | `network_racer` | Standalone (`NetworkPacketRacerDuelGame.tsx`) | Rutare pachete: **`80 + newStreak * 4`** per pachet corect (penalizare greșit: **`-30`**), plafonat la `1000` | **1.000** | până la **1.000 XP** | până la **250 XP** | *(doar general)* |

> **Notă asupra formulei `binary_clash` / `algo_race_cpp` / `circuit_duel`:** Scorul brut de final al câștigătorului este limitat explicit cu `Math.min(1000, Math.max(0, Math.round(rawScore)))` atât în componenta jocului, cât și din nou în `recordStudentDuelResult`.

---

## 6. Punctajul la Misiuni Școlare / Orele de Clasă & Evaluări

### 6.1. Formula echitabilă `computeLessonXP` (`1.500 XP` / misiune — `src/lib/studentCore.ts`)
```ts
export const LESSON_MAX_XP = 1500;
export const LESSON_BASE_COMPLETION_XP = 1000;
export const LESSON_SCORE_BONUS_MAX_XP = 300;
export const LESSON_STUDY_BONUS_FULL_XP = 200;
export const LESSON_STUDY_BONUS_PARTIAL_XP = 100;

export function computeLessonXP(lesson: { completed?: boolean; score?: number; elapsedSeconds?: number }): number {
  const rawScore = Number(lesson?.score ?? 0);
  const clampedScore = Number.isFinite(rawScore) ? Math.min(100, Math.max(0, Math.round(rawScore))) : 0;

  if (!lesson || !lesson.completed) {
    return clampedScore;
  }

  const rawSec = Number(lesson.elapsedSeconds ?? 0);
  const sec = Number.isFinite(rawSec) ? Math.max(0, rawSec) : 0;

  let timeBonus = 0;
  if (sec >= 90) {
    timeBonus = LESSON_STUDY_BONUS_FULL_XP;
  } else if (sec > 40) {
    timeBonus = LESSON_STUDY_BONUS_PARTIAL_XP;
  }

  return LESSON_BASE_COMPLETION_XP + clampedScore * 3 + timeBonus;
}
```
- `computeTotalLessons()` sumează **strict cele 44 de misiuni active** din `CARNET_MISSIONS` (**maxim `66.000 XP`**, raport echitabil **41% Școală / 59% Arcade**).
- Cheile legacy (`graphics1`, `graphics2`) rămân lizibile în arhiva profilului pentru istoric, dar **nu mai acordă avantaj** (`+0 XP` în `totalLessonScore`).
- **Exemplu de echitabilitate (pe 10 misiuni):**
  - Elevul A (**100/100**, studiu atent `12 min`): `10 × (1.000 + 300 + 200) =` **`15.000 XP`**
  - Elevul B (**20/100**, grăbit `2 min`): `10 × (1.000 + 60 + 200) =` **`12.600 XP`**
  - Elevul C (**100/100**, skip rapid `30s`): `10 × (1.000 + 300 + 0) =` **`13.000 XP`**
- **Reguli în `useMissionProgress.ts`:**
  - Misiunea este marcată `completed = true` **exclusiv** după parcurgerea ultimului nivel (`level > maxLevels` / flag `completed`), **NICIODATĂ** pe baza `score >= 100`.
  - Misiunile aditive pe felii (`internet1`, `internet2`, `text1`, `algo1` — Clasa a V-a) acumulează corect punctajul pe fiecare nivel (`internet2`, cu `6 × 15 = 90` brut, se normalizează corect la `0–100`).
  - Toate celelalte misiuni cu test/proiect final (`text2`, `algo2`, `scratch1`, `scratch2` + **toate clasele VI–VIII**) evaluează nota reală **`0–100`** la nivelul final, iar `hardware` și `files` folosesc praguri fixe până la `100`.
  - Timpul de studiu înregistrat la finalizare nu se mai degradează și nu se mai pierde la recapitulare.

### 6.2. Distribuția pe clase (materia școlară)

| Clasă | Nr. misiuni active | Nr. total nivele | XP max (`1.500 / misiune`) | Chei legacy |
| :--- | :---: | :---: | :---: | :--- |
| **Clasa a V-a** | **10** | **66** *(hardware: 5; internet1/2: 6; restul: 7)* | **15.000 XP** | `graphics1`, `graphics2` *(arhivate, `0 XP` în total)* |
| **Clasa a VI-a** | **8** | **56** *(8 × 7)* | **12.000 XP** | — |
| **Clasa a VII-a** | **12** | **84** *(12 × 7)* | **18.000 XP** | — |
| **Clasa a VIII-a** | **14** | **98** *(14 × 7)* | **21.000 XP** | — |
| **TOTAL ACTIVE** | **44** | **304** | **66.000 XP** | **Paritate totală între generații** |

### 6.3. Evaluarea Rapidă (`QuickEvalSimulator.tsx` + `studentGamificationService.ts`)
- **Prag minim pentru recompense:** `QUICK_EVAL_MIN_REWARD_SCORE = 30` (sub `30%` = **`0 XP`** și **`0 Byte-Coins`**).
- **Plafon zilnic anti-farm:** `QUICK_EVAL_DAILY_REWARD_LIMIT = 3` încercări recompensate / zi (fus orar `Europe/Bucharest`). Peste limită, simularea rămâne disponibilă în **mod antrenament** (salvată în istoric, dar cu `0 XP` și `0 Byte-Coins`).
- **Recompense per încercare eligibilă:**
  - `xpAwarded = Math.round(score * 0.5)` (**`15–50 XP`**, max **`150 XP / zi`**), acumulat persistent în `profile.quickEvalXP` și inclus în `computeTotalXP(...)`.
  - `coins = Math.max(5, Math.round(score * 0.4))` (**`12–40 Byte-Coins`**).
- Misiunea zilnică `completedLessonToday` se marchează doar dacă `score >= 30%`.

---

## 7. Tabelul complet al celor 44 de misiuni școlare (V–VIII)

Ordinea respectă exact `CARNET_MISSIONS` din `src/data/missionsRegistry.ts`. Toate au `maxScore: 100` și oferă între **`1.000 XP`** (finalizare `0/100` în `<= 40s`) și **`1.500 XP`** (finalizare `100/100` în `>= 90s`).

| # | Clasă | Modul | `id` | `lessonsKey` | `localPrefix` | Nivele | Mod calcul scor | XP max |
| :---: | :---: | :---: | :--- | :--- | :--- | :---: | :--- | :---: |
| 1 | V | M1 | `hardware` | `hardware` | `hw` | 5 | Praguri fixe (`20→100`) | **1.500** |
| 2 | V | M2 | `files` | `files` | `files` | 7 | Praguri fixe (`10→100`) | **1.500** |
| 3 | V | M3A | `internet1` | `internet1` | `internet1` | 6 | Aditiv pe felii (`sum→100`) | **1.500** |
| 4 | V | M3B | `internet2` | `internet2` | `internet2` | 6 | Aditiv normalizat (`sum/90×100`) | **1.500** |
| 5 | V | M4A | `text1` | `text1` | `text1` | 7 | Aditiv pe felii (`sum→100`) | **1.500** |
| 6 | V | M4B | `text2` | `text2` | `text2` | 7 | Evaluare finală (`0–100`) | **1.500** |
| 7 | V | M5A | `algo1` | `algo1` | `algo1` | 7 | Aditiv pe felii (`sum→100`) | **1.500** |
| 8 | V | M5B | `algo2` | `algo2` | `algo2` | 7 | Evaluare finală (`0–100`) | **1.500** |
| 9 | V | M6A | `scratch1` | `scratch1` | `scratch1` | 7 | Evaluare finală (`0–100`) | **1.500** |
| 10 | V | M6B | `scratch2` | `scratch2` | `scratch2` | 7 | Evaluare finală (`0–100`) | **1.500** |
| 11 | VI | M1A | `g6_presentation1` | `presentation1` | `g6p1` | 7 | Evaluare finală (`0–100`) | **1.500** |
| 12 | VI | M1B | `g6_presentation2` | `presentation2` | `g6p2` | 7 | Evaluare finală (`0–100`) | **1.500** |
| 13 | VI | M2A | `g6_paint3d` | `model3d1` | `g6p3` | 7 | Evaluare finală (`0–100`) | **1.500** |
| 14 | VI | M2B | `g6_anim3d` | `model3d2` | `g6a1` | 7 | Evaluare finală (`0–100`) | **1.500** |
| 15 | VI | M3A | `g6_malware` | `cyber6a` | `g6m1` | 7 | Evaluare finală (`0–100`) | **1.500** |
| 16 | VI | M3B | `g6_email` | `cyber6b` | `g6e1` | 7 | Evaluare finală (`0–100`) | **1.500** |
| 17 | VI | M4A | `g6_scratch1` | `scratch6a` | `g6s1` | 7 | Evaluare finală (`0–100`) | **1.500** |
| 18 | VI | M4B | `g6_scratch2` | `scratch6b` | `g6s2` | 7 | Evaluare finală (`0–100`) | **1.500** |
| 19 | VII | M1A | `g7_word_a` | `g7_word_a` | `g7w1` | 7 | Evaluare finală (`0–100`) | **1.500** |
| 20 | VII | M1B | `g7_word_b` | `g7_word_b` | `g7w2` | 7 | Evaluare finală (`0–100`) | **1.500** |
| 21 | VII | M2A | `g7_audio_a` | `g7_audio_a` | `g7a1` | 7 | Evaluare finală (`0–100`) | **1.500** |
| 22 | VII | M2B | `g7_video_b` | `g7_video_b` | `g7v2` | 7 | Evaluare finală (`0–100`) | **1.500** |
| 23 | VII | M3A | `g7_cloud_a` | `g7_cloud_a` | `g7c1` | 7 | Evaluare finală (`0–100`) | **1.500** |
| 24 | VII | M3B | `g7_gis_b` | `g7_gis_b` | `g7g1` | 7 | Evaluare finală (`0–100`) | **1.500** |
| 25 | VII | M4A | `g7_cpp_a` | `g7_cpp_a` | `g7cp1` | 7 | Evaluare finală (`0–100`) | **1.500** |
| 26 | VII | M4B | `g7_cpp_b` | `g7_cpp_b` | `g7cp2` | 7 | Evaluare finală (`0–100`) | **1.500** |
| 27 | VII | M4C | `g7_decision_a` | `g7_decision_a` | `g7dec` | 7 | Evaluare finală (`0–100`) | **1.500** |
| 28 | VII | M4D | `g7_loop_b` | `g7_loop_b` | `g7loop` | 7 | Evaluare finală (`0–100`) | **1.500** |
| 29 | VII | M4E | `g7_stem_a` | `g7_stem_a` | `g7stem` | 7 | Evaluare finală (`0–100`) | **1.500** |
| 30 | VII | M4F | `g7_robot_b` | `g7_robot_b` | `g7robot` | 7 | Evaluare finală (`0–100`) | **1.500** |
| 31 | VIII | M1A | `g8_calc_a` | `g8_calc_a` | `g8_calc_a` *(legacy: `g8ca`)* | 7 | Evaluare finală (`0–100`) | **1.500** |
| 32 | VIII | M1B | `g8_calc_b` | `g8_calc_b` | `g8_calc_b` *(legacy: `g8cb`)* | 7 | Evaluare finală (`0–100`) | **1.500** |
| 33 | VIII | M1C | `g8_calc_c` | `g8_calc_c` | `g8_calc_c` *(legacy: `g8cc`)* | 7 | Evaluare finală (`0–100`) | **1.500** |
| 34 | VIII | M1D | `g8_calc_d` | `g8_calc_d` | `g8_calc_d` *(legacy: `g8cd`)* | 7 | Evaluare finală (`0–100`) | **1.500** |
| 35 | VIII | M2A | `g8_web_a` | `g8_web_a` | `g8_web_a` *(legacy: `g8wa`)* | 7 | Evaluare finală (`0–100`) | **1.500** |
| 36 | VIII | M2B | `g8_web_b` | `g8_web_b` | `g8_web_b` *(legacy: `g8wb`)* | 7 | Evaluare finală (`0–100`) | **1.500** |
| 37 | VIII | M2C | `g8_web_c` | `g8_web_c` | `g8_web_c` *(legacy: `g8wc`)* | 7 | Evaluare finală (`0–100`) | **1.500** |
| 38 | VIII | M3A | `g8_algo_a` | `g8_algo_a` | `g8_algo_a` *(legacy: `g8aa`)* | 7 | Evaluare finală (`0–100`) | **1.500** |
| 39 | VIII | M3B | `g8_algo_b` | `g8_algo_b` | `g8_algo_b` *(legacy: `g8ab`)* | 7 | Evaluare finală (`0–100`) | **1.500** |
| 40 | VIII | M3C | `g8_algo_c` | `g8_algo_c` | `g8_algo_c` *(legacy: `g8ac`)* | 7 | Evaluare finală (`0–100`) | **1.500** |
| 41 | VIII | M3D | `g8_algo_d` | `g8_algo_d` | `g8_algo_d` *(legacy: `g8ad`)* | 7 | Evaluare finală (`0–100`) | **1.500** |
| 42 | VIII | M3E | `g8_algo_e` | `g8_algo_e` | `g8_algo_e` *(legacy: `g8ae`)* | 7 | Evaluare finală (`0–100`) | **1.500** |
| 43 | VIII | M4A | `g8_robot_a` | `g8_robot_a` | `g8_robot_a` | 7 | Evaluare finală (`0–100`, `L1=150` plafonat) | **1.500** |
| 44 | VIII | M4B | `g8_robot_b` | `g8_robot_b` | `g8_robot_b` | 7 | Evaluare finală (`0–100`) | **1.500** |
| *L1* | *legacy* | *—* | *(arhivat)* | `graphics1` | `graphics1` | 7 | Arhivat (exclus din total) | **0** |
| *L2* | *legacy* | *—* | *(arhivat)* | `graphics2` | `graphics2` | 7 | Arhivat (exclus din total) | **0** |

---

## 8. Auditul de Echitabilitate — Toate Problemele Rezolvate

| # | Severitate | Problemă inițială | Status | Soluția implementată |
| :---: | :---: | :--- | :---: | :--- |
| **1** | **CRITICĂ** | `totalXP` pierdea `duelPoints` și XP-ul din `QuickEval` | **REZOLVAT ✅** | `computeTotalXP(arcade, lessons, duelPoints, quickEvalXP)` folosit peste tot (`studentAuthService.ts`, `studentGamificationService.ts`, `studentTeacherAdminService.ts`). |
| **2** | **CRITICĂ** | Nota (`0–100`) era ignorată (`Math.max(score, 400)`) și neplafonată | **REZOLVAT ✅** | `1.000` bază + `clamp(0, 100, score) × 3` (până la `+300 XP`), plafonat și în `TeacherScoreModal`. |
| **3** | **MARE** | Elevii care studiau `> 10 min` pierdeau bonusul de timp | **REZOLVAT ✅** | Eliminat plafonul superior `<= 600s` (`>= 90s` păstrează `+200 XP` pentru totdeauna); `elapsedSeconds` nu mai este suprascris după finalizare. |
| **4** | **MARE** | Dezechilibru Școală (`22.000`) vs. Arcade (`94.930`) | **REZOLVAT ✅** | Scala **`1.500 XP` / misiune** = **`66.000 XP`** (raport sănătos **41% Școală / 59% Arcade**). |
| **5** | **MARE** | `score >= 100` închidea prematur misiunea la Nivelul 1 | **REZOLVAT ✅** | Eliminat `score >= 100` din `isMissionCompleted`; completare strict pe ultimul nivel / flag `completed`. |
| **6** | **MARE** | Misiunile aditive Clasa V (`internet1`, `internet2`, `text1`, `algo1`) pierdeau punctele anterioare cu `Math.max` | **REZOLVAT ✅** | Adăugat `ADDITIVE_SLICE_MISSIONS` cu sumare pe felii și normalizare `internet2` (`sum / 90 × 100`). |
| **7** | **MEDIE** | `QuickEvalSimulator` farmabil nelimitat (`0%` dădea `10` monede) | **REZOLVAT ✅** | Limitat la **`3` încercări recompensate / zi** (ora României) + minim **`30%`** scor; XP salvat în `quickEvalXP`. |
| **8** | **MEDIE** | Avantaj legacy `graphics1`/`graphics2` | **REZOLVAT ✅** | `computeTotalLessons` sumează exclusiv cele **44** de misiuni active din `CARNET_MISSIONS`. |
| **9** | **MICĂ** | Inconsecvență `LeaderboardSection` (`duels` + fallback `total`) | **REZOLVAT ✅** | `total` include `duelPoints + quickEvalXP`; tab-ul `duels` sortează și afișează `Duel XP` (tiebreak `victorii`). |

---

## 9. Jocuri duale (Arcade + 1v1 Duel)

Anumite teme există atât ca joc Arcade solo (PB în `totalArcade`), cât și ca mod 1v1 (cumulativ în `duelStats.duelPoints`). Regulile exacte pentru separarea punctajelor sunt:

| Temă | Intrare Arcade (`arcadeScores`) | Intrare 1v1 Duel (`duelStats`) | Comportament special |
| :--- | :--- | :--- | :--- |
| **Roblox Blox Clicker** | `roblox_clicker` (`xpCap: 1000`, `normalizeXP: raw / 5`, `suspiciousThreshold: 6000`, key: `arkyedu_highscore_roblox_clicker`) | `roblox_clicker` (max **`800 XP`**, normalizat `raw > 1000 ? raw / 5 : raw`) | `RobloxClickerDuelGame.tsx` salvează PB-ul în `updateStudentArcadeScore('roblox_clicker', safeBlox)` și trimite scorul meciului în `DuelArena.tsx` → `finishInlineDuelMatch`. |
| **Hacker vs Defender** | `hacker_defense` (`xpCap: 1000`, 1:1, `suspiciousThreshold: 1500`, key: `arkyedu_highscore_hacker_defense`) | `hacker_defense` (max **`1.000 XP`**, `hackerDefenseWins`) | `HackerDefenderDuelGame.tsx` apelează atât `recordStudentDuelResult(won, 'hacker_defense', latestMyTotal)`, cât și `updateStudentArcadeScore('hacker_defense', latestMyTotal)` și sincronizează `arkyedu_highscore_hacker_defense` + `arkyedu_highscore_duel_hacker_defense`. |
| **Real sau AI?** | `real_or_ai` (`xpCap: 3000`, `raw * 0.5`, `suspiciousThreshold: 12000`) | `real_or_ai_duel` (max **`1.000 XP`**, `realOrAiDuelWins`) | Complet separate (componente și chei distincte). |
| **Milionarul TIC** | `what_is_millionaire` (`xpCap: 3000`, `raw * 0.5`, `suspiciousThreshold: 12000`) | `what_is_millionaire_duel` (max **`1.000 XP`**, `whatIsMillionaireWins`) | Complet separate (componente și chei distincte). |
| **Vice Leonida** | `vice_leonida` / `vice_leonida_world` / `vice_leonida_clicker` (fiecare `xpCap: 3000`) | `vice_leonida_duel` (max **`1.000 XP`**, `viceLeonidaWins`) | Complet separate (componente și chei distincte). |

---

## 10. Protecția cotei Firebase Spark & Sincronizarea Live

### 10.1. Scrieri Arcade (`src/lib/studentAuthService.ts`)
- **Debounce:** **`2.500 ms`** per `(studentId, gameKey)` prin `pendingScoreWrites`.
- **PB-only:** niciun `updateDoc` dacă scorul nou nu depășește strict recordul personal curent.
- **Quota Guard:** la `resource-exhausted` / `quota`, se activează `markQuotaExhausted()` și scorurile continuă să se salveze local în siguranță.

### 10.2. Scrieri 1v1 Duel (`src/lib/duelService.ts`)
Funcția `updateDuelProgress(roomCode, isHost, data, allFinishedWinnerId?, winnerName?)` aplică două priorități:
- **Prioritatea 1 (imediată):** când `allFinishedWinnerId` este furnizat **SAU** `data.progress === 100`, anulează timer-ul pending și scrie imediat în Firestore.
  - **REGULĂ CRITICĂ:** `allFinishedWinnerId` setează imediat `status: 'finished'`, `winnerId`, `winnerName` și adaugă camera în `finishedRoomsCache`. **Nu transmite NICIODATĂ `allFinishedWinnerId` la milestone-uri intermediare!**
- **Prioritatea 2 (throttled):** deduplică payload-uri identice și scrie doar la trecerea granițelor **`25%`, `50%`, `75%`** (sau după `9.000 ms`), cu un interval minim **`MIN_WRITE_INTERVAL_MS = 3.500 ms`** (bufferizat între `1.200 ms` și `4.000 ms`).
- **Quota Guard:** `isFirestoreQuotaExhausted` oprește scrierile Firestore dacă se atinge limita zilnică Spark, menținând meciul jucabil local.

---

## 11. Checklist obligatoriu pentru implementări viitoare

### Când adaugi un **joc Arcade nou**:
1. Adaugă intrarea în `ARCADE_REGISTRY` (`src/data/arcadeRegistry.ts`) cu:
   - `scoreKey === controlId` (evită aliasuri noi)
   - `localStorageKey: 'arkyedu_highscore_' + scoreKey`
   - `xpCap` aliniat categoriei (`1.000–3.000 XP`)
   - `normalizeXP` obligatoriu dacă scorul brut poate depăși ușor `xpCap` (ex: clickere, WPM, multiplicatori, quiz-uri de mii de puncte)
   - `suspiciousThreshold` obligatoriu, setat realist **peste** scorul brut necesar pentru `xpCap`
2. Salvează scorul exclusiv prin `updateStudentArcadeScore(scoreKey, rawScore)` (niciodată direct cu `updateDoc`).
3. Verifică `npx tsx` / `npm run lint` și faptul că `syncProfileToLocalStorage` preia automat cheia (este generic din `ARCADE_REGISTRY`).
4. Dacă modifici un scor `raw` existent, actualizează și acest fișier (`standard-score.md`) cu noul `MAX_TOTAL_ARCADE`.

### Când adaugi un **mod 1v1 Duel nou**:
1. **Plafon universal:** orice scor trimis la final trebuie trecut prin `Math.min(1000, Math.max(0, Math.round(score)))`.
2. **O singură înregistrare de XP:**
   - Mod standalone: apelează `recordStudentDuelResult(won, mode, cappedScore)` **o singură dată**, protejat cu `finishedRef.current` (nu mai adăuga `onAwardXP` în `DuelArena.tsx`).
   - Mod care deleagă la `DuelArena.tsx`: folosește `finishInlineDuelMatch(currentRoom, mode, rawScore)`.
3. **Distinge corect Live PvP vs. Practice Bot:**
   ```ts
   const isLivePvP = Boolean(roomData?.roomCode && roomData?.guest && roomData.guest.id !== 'practice_bot');
   ```
   Nu hardcoda `won = true` și nu compara cu botul în meciuri PvP reale.
4. **Fără `winnerId` pe actualizări intermediare:** transmite `allFinishedWinnerId` **doar** când meciul s-a încheiat definitiv pentru câștigător.
5. **UI onest la final:** afișează jucătorului XP-ul real acordat: `won ? capped : Math.round(capped / 4)` (100% câștig / 25% înfrângere).
6. **Igienă React & anti-exploit:**
   - Folosește `finishedRef` pentru a preveni declanșarea dublă a ecranului de final.
   - Fără efecte secundare (`recordStudentDuelResult`, `updateDuelProgress`, `setState` extern) în interiorul callback-urilor updater `setState(prev => ...)`.
   - Curăță toate `setTimeout` / `setInterval` / `requestAnimationFrame` în `useEffect` cleanup.
   - Adaugă contor dedicat `*Wins` în `src/lib/studentAuthService.ts` dacă modul are nevoie de statistică separată în profil/clasament.
7. Actualizează tabelul din secțiunea 5 a acestui document (`standard-score.md`).
