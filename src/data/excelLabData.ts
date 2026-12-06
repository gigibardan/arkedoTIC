import { EvaluatedWorkbook } from '../utils/excelEngine';

export interface ExcelScenario {
  id: string;
  titleRo: string;
  titleEn: string;
  descRo: string;
  descEn: string;
  rowsCount: number;
  colsCount: number;
  cells: Record<string, string>;
  chartConfig: {
    titleRo: string;
    titleEn: string;
    labelsRange: string[];
    valuesRange: string[];
  };
}

export interface ExcelFunctionGuide {
  fn: string;
  badgeRo: string;
  badgeEn: string;
  syntax: string;
  descRo: string;
  descEn: string;
  example: string;
  pitfallRo: string;
  pitfallEn: string;
  template: string;
}

export interface ExcelChallenge {
  id: string;
  scenarioId: string;
  order: number;
  rewardCoins: number;
  targetCell: string;
  titleRo: string;
  titleEn: string;
  briefRo: string;
  briefEn: string;
  hintRo: string;
  hintEn: string;
  validate: (wb: EvaluatedWorkbook, rawCells: Record<string, string>) => { passed: boolean; feedbackRo: string; feedbackEn: string };
}

export const EXCEL_FUNCTION_GUIDES: ExcelFunctionGuide[] = [
  {
    fn: 'SUM',
    badgeRo: 'Agregare',
    badgeEn: 'Aggregate',
    syntax: '=SUM(B2:B6)',
    descRo: 'Adună toate numerele dintr-un domeniu de celule. Ignoră automat textele și celulele goale.',
    descEn: 'Adds all numbers inside a cell range while safely ignoring text and blanks.',
    example: '=SUM(C2:C6)',
    pitfallRo: 'Atenție să nu incluzi și celula cu Total în domeniu — creezi #CIRCULAR!.',
    pitfallEn: 'Do not include the Total cell itself inside the range or Excel throws #CIRCULAR!.',
    template: '=SUM(',
  },
  {
    fn: 'AVERAGE',
    badgeRo: 'Statistică',
    badgeEn: 'Stats',
    syntax: '=AVERAGE(B2:E2)',
    descRo: 'Calculează media aritmetică a numerelor dintr-o listă sau linie de tabel.',
    descEn: 'Computes the arithmetic mean across a range of numbers.',
    example: '=AVERAGE(B2:D2)',
    pitfallRo: 'Celulele goale nu intră la numitor, dar cifra 0 DA (îți scade media).',
    pitfallEn: 'Empty cells are ignored, whereas explicit 0 values lower the average.',
    template: '=AVERAGE(',
  },
  {
    fn: 'IF',
    badgeRo: 'Decizie Logică',
    badgeEn: 'Conditional',
    syntax: '=IF(E2>=5; "Admis"; "Respins")',
    descRo: 'Verifică o condiție: returnează prima valoare dacă este adevărată, sau pe a doua dacă este falsă. Suportă atât ";" cât și ","!',
    descEn: 'Evaluates a logical condition and returns one value if TRUE or another if FALSE. Supports both ";" and "," separators!',
    example: '=IF(E2>=8.5; "Bursă"; "Standard")',
    pitfallRo: 'Textele rezultate ("Admis") se pun mereu între ghilimele duble, altfel primești #NAME?!',
    pitfallEn: 'Text outputs must always be wrapped in double quotes or Excel throws #NAME?!',
    template: '=IF(',
  },
  {
    fn: 'COUNTIF',
    badgeRo: 'Numărare Condiționată',
    badgeEn: 'Conditional Count',
    syntax: '=COUNTIF(F2:F6; "Admis")',
    descRo: 'Numără câte celule dintr-un domeniu respectă un criteriu (text exact sau comparație ca ">=9").',
    descEn: 'Counts how many cells in a range match a criteria (exact text or comparison like ">=9").',
    example: '=COUNTIF(E2:E6; ">=8.5")',
    pitfallRo: 'Condițiile cu operatori (">=8.5") se scriu tot între ghilimele!',
    pitfallEn: 'Comparison criteria like ">=8.5" must be enclosed in quotes!',
    template: '=COUNTIF(',
  },
  {
    fn: 'VLOOKUP / XLOOKUP',
    badgeRo: 'Căutare Tabel',
    badgeEn: 'Table Lookup',
    syntax: '=VLOOKUP(B2; $E$2:$F$5; 2; 0)',
    descRo: 'Caută un cod sau produs într-un tabel de referință și aduce prețul ori denumirea corespunzătoare.',
    descEn: 'Looks up an ID or product name in a reference table and returns its matching column value.',
    example: '=XLOOKUP(B2; $E$2:$E$5; $F$2:$F$5)',
    pitfallRo: 'Blochează tabelul de referință cu F4 ($E$2:$F$5) înainte de Fill Down!',
    pitfallEn: 'Lock the lookup table range with F4 ($E$2:$F$5) before dragging Fill Down!',
    template: '=VLOOKUP(',
  },
  {
    fn: 'F4 ($A$1)',
    badgeRo: 'Referință Absolută',
    badgeEn: 'Absolute Lock',
    syntax: '=B2*$F$1',
    descRo: 'Semnul $ îngheață coloana sau rândul când copiezi formula în jos (Fill Down). Apasă tasta F4 sau butonul F4 din bara de formule!',
    descEn: 'The $ symbol locks the column or row when copying formulas via Fill Down. Press F4 in the Formula Bar!',
    example: '=C2*(1-$F$1)',
    pitfallRo: 'Fără $ pe cota de TVA / reducere, pe rândul următor devine F2 (celulă goală) și dă 0!',
    pitfallEn: 'Without $ locking the tax/discount cell, Fill Down shifts F1 to F2 and breaks every row below!',
    template: '$',
  },
];

export const EXCEL_ERROR_GUIDES = [
  {
    code: '#DIV/0!',
    descRo: 'Împărțire la zero sau la o celulă goală.',
    descEn: 'Division by zero or empty cell.',
    fixRo: 'Verifică numitorul sau folosește =IFERROR(A1/B1; 0).',
    fixEn: 'Check denominator or wrap with =IFERROR(A1/B1, 0).',
  },
  {
    code: '#NAME?',
    descRo: 'Funcție scrisă greșit sau text fără ghilimele.',
    descEn: 'Misspelled function or unquoted text.',
    fixRo: 'Pune ghilimele la texte ("Admis") și verifică numele funcției.',
    fixEn: 'Quote strings ("Pass") and verify function name.',
  },
  {
    code: '#VALUE!',
    descRo: 'Operație matematică pe o celulă care conține text.',
    descEn: 'Arithmetic operation on a text cell.',
    fixRo: 'Folosește doar numere în +, -, *, / sau funcția SUM().',
    fixEn: 'Ensure arithmetic inputs are numbers or use SUM().',
  },
  {
    code: '#N/A',
    descRo: 'Cheie negăsită în VLOOKUP / XLOOKUP.',
    descEn: 'Lookup key not found in VLOOKUP / XLOOKUP.',
    fixRo: 'Verifică ortografia cheii în tabelul sursă.',
    fixEn: 'Verify the lookup key exists in the lookup column.',
  },
  {
    code: '#CIRCULAR!',
    descRo: 'Formula se referă pe ea însăși (buclă infinită).',
    descEn: 'Formula references itself directly or indirectly.',
    fixRo: 'Scoate propria celulă din formula SUM sau referință.',
    fixEn: 'Remove the self-reference from your formula.',
  },
];

export const EXCEL_SCENARIOS: ExcelScenario[] = [
  {
    id: 'catalog_note',
    titleRo: '1. Catalog Note Clasa a VIII-a (AVERAGE, IF, COUNTIF)',
    titleEn: '1. Grade 8 Gradebook (AVERAGE, IF, COUNTIF)',
    descRo: 'Calculează mediile elevilor, statusul „Promovat/Corigent” cu IF și numărul de burse cu COUNTIF.',
    descEn: 'Compute student averages, Pass/Fail status with IF, and honor counts via COUNTIF.',
    rowsCount: 9,
    colsCount: 7,
    cells: {
      A1: 'Elev',
      B1: 'Mate',
      C1: 'Info',
      D1: 'Română',
      E1: 'Media',
      F1: 'Status',
      G1: 'Prag Bursă',
      A2: 'Ana Ionescu',
      B2: '10',
      C2: '10',
      D2: '9',
      E2: '=AVERAGE(B2:D2)',
      F2: '=IF(E2>=5; "Admis"; "Respins")',
      G2: '8.5',
      A3: 'Vlad Popescu',
      B3: '8',
      C3: '9',
      D3: '8',
      E3: '=AVERAGE(B3:D3)',
      F3: '=IF(E3>=5; "Admis"; "Respins")',
      A4: 'Matei Radu',
      B4: '4',
      C4: '5',
      D4: '4',
      E4: '=AVERAGE(B4:D4)',
      F4: '=IF(E4>=5; "Admis"; "Respins")',
      A5: 'Sofia Marin',
      B5: '9',
      C5: '10',
      D5: '9',
      E5: '=AVERAGE(B5:D5)',
      F5: '=IF(E5>=5; "Admis"; "Respins")',
      A6: 'Alex Stoica',
      B6: '7',
      C6: '8',
      D6: '6',
      E6: '=AVERAGE(B6:D6)',
      F6: '=IF(E6>=5; "Admis"; "Respins")',
      A8: 'Media Clasei',
      E8: '=AVERAGE(E2:E6)',
      F8: 'Nr. Admiși',
      G8: '=COUNTIF(F2:F6; "Admis")',
    },
    chartConfig: {
      titleRo: 'Grafic Medii Elevi (Coloana E)',
      titleEn: 'Student Averages Chart (Column E)',
      labelsRange: ['A2', 'A3', 'A4', 'A5', 'A6'],
      valuesRange: ['E2', 'E3', 'E4', 'E5', 'E6'],
    },
  },
  {
    id: 'procent_f4',
    titleRo: '2. Reduceri & Referință Absolută F4 ($G$1)',
    titleEn: '2. Discounts & F4 Absolute Lock ($G$1)',
    descRo: 'Exersează blocarile $G$1 cu F4 și butonul Fill Down pe o listă de kituri Arduino!',
    descEn: 'Practice locking $G$1 with F4 and dragging formulas with Fill Down across STEM kits!',
    rowsCount: 8,
    colsCount: 7,
    cells: {
      A1: 'Kit STEM',
      B1: 'Preț (RON)',
      C1: 'Bucăți',
      D1: 'Total Brut',
      E1: 'După Reducere',
      F1: 'Discount =',
      G1: '0.15',
      A2: 'Arduino Uno R3',
      B2: '145',
      C2: '2',
      D2: '=B2*C2',
      E2: '=D2*(1-$G$1)',
      A3: 'ESP32 Wi-Fi',
      B3: '55',
      C3: '4',
      D3: '=B3*C3',
      E3: '=D3*(1-$G$1)',
      A4: 'Senzor HC-SR04',
      B4: '18',
      C4: '5',
      D4: '=B4*C4',
      E4: '=D4*(1-$G$1)',
      A5: 'Ecran OLED I2C',
      B5: '32',
      C5: '3',
      D5: '=B5*C5',
      E5: '=D5*(1-$G$1)',
      A7: 'Total Final',
      D7: '=SUM(D2:D5)',
      E7: '=SUM(E2:E5)',
    },
    chartConfig: {
      titleRo: 'Valoare Netă pe Kit (Coloana E)',
      titleEn: 'Discounted Revenue per Kit (Column E)',
      labelsRange: ['A2', 'A3', 'A4', 'A5'],
      valuesRange: ['E2', 'E3', 'E4', 'E5'],
    },
  },
  {
    id: 'stoc_vlookup',
    titleRo: '3. Căutare Prețuri cu VLOOKUP & XLOOKUP',
    titleEn: '3. Price Lookup with VLOOKUP & XLOOKUP',
    descRo: 'Adu prețul automat din tabelul de nomenclator (coloanele F:G) folosind VLOOKUP.',
    descEn: 'Pull unit prices dynamically from a lookup catalog (F:G) using VLOOKUP.',
    rowsCount: 8,
    colsCount: 7,
    cells: {
      A1: 'Cod Produs',
      B1: 'Cantitate',
      C1: 'Preț Unitar',
      D1: 'Subtotal',
      F1: 'Catalog Cod',
      G1: 'Preț Oficial',
      A2: 'ARD-01',
      B2: '3',
      C2: '=VLOOKUP(A2; $F$2:$G$5; 2; 0)',
      D2: '=B2*C2',
      F2: 'ARD-01',
      G2: '140',
      A3: 'SEN-04',
      B3: '6',
      C3: '=VLOOKUP(A3; $F$2:$G$5; 2; 0)',
      D3: '=B3*C3',
      F3: 'ESP-32',
      G3: '60',
      A4: 'ESP-32',
      B4: '2',
      C4: '=VLOOKUP(A4; $F$2:$G$5; 2; 0)',
      D4: '=B4*C4',
      F4: 'SEN-04',
      G4: '20',
      A5: 'OLED-96',
      B5: '4',
      C5: '=VLOOKUP(A5; $F$2:$G$5; 2; 0)',
      D5: '=B5*C5',
      F5: 'OLED-96',
      G5: '35',
      A7: 'Total Factură',
      D7: '=SUM(D2:D5)',
    },
    chartConfig: {
      titleRo: 'Subtotal pe Produs (Coloana D)',
      titleEn: 'Line Subtotal Chart (Column D)',
      labelsRange: ['A2', 'A3', 'A4', 'A5'],
      valuesRange: ['D2', 'D3', 'D4', 'D5'],
    },
  },
  {
    id: 'buget_proiect',
    titleRo: '4. Debug Erori Excel (#DIV/0!, #NAME?, #CIRCULAR!)',
    titleEn: '4. Excel Errors Debug Clinic (#DIV/0!, #NAME?, #CIRCULAR!)',
    descRo: 'Inspectează 3 formule defecte intenționat și repară-le cu tooltips de diagnostic!',
    descEn: 'Inspect 3 intentionally broken formulas and repair them with live error diagnostics!',
    rowsCount: 7,
    colsCount: 6,
    cells: {
      A1: 'Test',
      B1: 'Valoare A',
      C1: 'Valoare B',
      D1: 'Formulă Defectă',
      E1: 'Cum o repari',
      A2: 'Împărțire 0',
      B2: '100',
      C2: '0',
      D2: '=B2/C2',
      E2: 'Schimbă C2 sau folosește IFERROR',
      A3: 'Text fără ghilimele',
      B3: '9',
      C3: '5',
      D3: '=IF(B3>=C3; Admis; Respins)',
      E3: 'Pune "Admis" între ghilimele',
      A4: 'Referință circulară',
      B4: '10',
      C4: '20',
      D4: '=SUM(B4:D4)',
      E4: 'Schimbă D4 în =SUM(B4:C4)',
    },
    chartConfig: {
      titleRo: 'Valori A (Coloana B)',
      titleEn: 'Input A Values (Column B)',
      labelsRange: ['A2', 'A3', 'A4'],
      valuesRange: ['B2', 'B3', 'B4'],
    },
  },
];

export const EXCEL_CHALLENGES: ExcelChallenge[] = [
  {
    id: 'excel_c1_average',
    scenarioId: 'catalog_note',
    order: 1,
    rewardCoins: 35,
    targetCell: 'E8',
    titleRo: 'Media Generală a Clasei în E8',
    titleEn: 'Class Overall Average in E8',
    briefRo: 'În scenariul Catalog Note, asigură-te că celula E8 calculează media exactă a celor 5 medii din E2:E6 folosind =AVERAGE(E2:E6) și verifică ce se întâmplă dacă modifici nota lui Matei (B4) în 9.',
    briefEn: 'In Gradebook scenario, verify E8 computes =AVERAGE(E2:E6) and raise B4 from 4 to 9 so the class average updates above 8.0!',
    hintRo: 'Dă click pe B4, schimbă 4 în 9, iar în E8 lasă =AVERAGE(E2:E6).',
    hintEn: 'Select cell B4, change 4 to 9, and ensure E8 uses =AVERAGE(E2:E6).',
    validate: (wb, raw) => {
      const f = (raw.E8 || '').toUpperCase();
      const val = Number(wb.cells.E8?.value || 0);
      const passed = (f.includes('AVERAGE(') || f.includes('MEDIA(')) && val >= 8.2;
      return {
        passed,
        feedbackRo: passed ? `Excelent! Media clasei a urcat live la ${val} cu formulă dinamică.` : `E8 trebuie să conțină AVERAGE(...) și media să fie >= 8.2 (acum ${val}). Schimbă B4 din 4 în 9!`,
        feedbackEn: passed ? `Nice! Class average dynamically updated to ${val}.` : `E8 must use AVERAGE(...) and evaluate >= 8.2 (currently ${val}). Raise B4 from 4 to 9!`,
      };
    },
  },
  {
    id: 'excel_c2_countif_bursa',
    scenarioId: 'catalog_note',
    order: 2,
    rewardCoins: 40,
    targetCell: 'G9',
    titleRo: 'Numără Elevii Eligibili de Bursă (>= 8.5) în G9',
    titleEn: 'Count Scholarship-Eligible Students (>= 8.5) in G9',
    briefRo: 'Scrie o formulă COUNTIF în celula G9 care numără câte medii din E2:E6 sunt >= 8.5 (criteriu: ">=8.5").',
    briefEn: 'Write a COUNTIF formula in cell G9 counting how many averages in E2:E6 are >= 8.5 (criteria: ">=8.5").',
    hintRo: 'Selectează G9 și scrie: =COUNTIF(E2:E6; ">=8.5")',
    hintEn: 'Select G9 and type: =COUNTIF(E2:E6; ">=8.5")',
    validate: (wb, raw) => {
      const f = (raw.G9 || '').toUpperCase();
      const val = Number(wb.cells.G9?.value ?? -1);
      const passed = f.includes('COUNTIF(') && val >= 2 && !wb.cells.G9?.error;
      return {
        passed,
        feedbackRo: passed ? `Corect! Celula G9 a găsit ${val} elevi cu media >= 8.5.` : 'Folosește =COUNTIF(E2:E6; ">=8.5") direct în celula G9.',
        feedbackEn: passed ? `Spot on! G9 counted ${val} students with average >= 8.5.` : 'Enter =COUNTIF(E2:E6; ">=8.5") inside cell G9.',
      };
    },
  },
  {
    id: 'excel_c3_f4_lock',
    scenarioId: 'procent_f4',
    order: 3,
    rewardCoins: 45,
    targetCell: 'F2',
    titleRo: 'TVA 19% cu Referință Absolută ($F$6 -> F2:F5)',
    titleEn: '19% VAT Tax with F4 Absolute Reference ($G$1)',
    briefRo: 'În scenariul Reduceri, scrie în F2 formula =E2*$G$1 (cu $ blocat pe G și 1!) ca să calculezi economia de 15%, apoi apasă „Trage în Jos (Fill Down)” până în F5!',
    briefEn: 'In Discounts scenario, write =D2*$G$1 in F2 (using $ locks on G1) to compute the discount amount, then Fill Down to F5!',
    hintRo: 'Scrie în F2: =D2*$G$1 (poți apăsa butonul F4), apoi folosește Fill Down.',
    hintEn: 'Write =D2*$G$1 in F2 (use F4 lock button), then click Fill Down.',
    validate: (wb, raw) => {
      const f2 = (raw.F2 || '').toUpperCase();
      const f5 = (raw.F5 || '').toUpperCase();
      const hasLock = f2.includes('$G$1') && f5.includes('$G$1');
      const v5 = Number(wb.cells.F5?.value || 0);
      const passed = hasLock && Math.abs(v5 - 14.4) < 0.2;
      return {
        passed,
        feedbackRo: passed ? 'Superb! Ai blocat corect $G$1 cu F4 și ai copiat formula pe F2:F5.' : 'Asigură-te că F2 are =D2*$G$1 (cu $) și apasă Fill Down ca F5 să folosească tot $G$1.',
        feedbackEn: passed ? 'Awesome! $G$1 stayed locked across Fill Down onto F5.' : 'Put =D2*$G$1 in F2 (with $ signs) and Fill Down so F5 also locks $G$1.',
      };
    },
  },
  {
    id: 'excel_c4_if_status',
    scenarioId: 'catalog_note',
    order: 4,
    rewardCoins: 45,
    targetCell: 'G3',
    titleRo: 'Etichetă Performanță cu IF în G3',
    titleEn: 'Honor Status Tier with IF in G3',
    briefRo: 'În celula G3 (pentru Vlad Popescu, media E3), scrie o formulă IF care afișează "Excelent" dacă E3>=8, altfel "Mediu".',
    briefEn: 'In cell G3 (Vlad Popescu, avg E3), write an IF formula returning "Excellent" if E3>=8, otherwise "Standard".',
    hintRo: '=IF(E3>=8; "Excelent"; "Mediu")',
    hintEn: '=IF(E3>=8; "Excellent"; "Standard")',
    validate: (wb, raw) => {
      const f = (raw.G3 || '').toUpperCase();
      const val = String(wb.cells.G3?.value || '');
      const passed = (f.includes('IF(') || f.includes('DACA(')) && /excel/i.test(val) && !wb.cells.G3?.error;
      return {
        passed,
        feedbackRo: passed ? `Bravo! IF a evaluat E3 (${wb.cells.E3?.display}) și a afișat "${val}".` : 'Scrie =IF(E3>=8; "Excelent"; "Mediu") în G3 (atenție la ghilimele!).',
        feedbackEn: passed ? `Great! IF evaluated E3 and displayed "${val}".` : 'Write =IF(E3>=8; "Excellent"; "Standard") in G3 (remember quotes!).',
      };
    },
  },
  {
    id: 'excel_c5_vlookup',
    scenarioId: 'stoc_vlookup',
    order: 5,
    rewardCoins: 50,
    targetCell: 'C6',
    titleRo: 'Căutare Produs Nou cu VLOOKUP în C6',
    titleEn: 'Dynamic Product Lookup with VLOOKUP in C6',
    briefRo: 'În scenariul VLOOKUP, adaugă codul "ESP-32" în A6, cantitatea 5 în B6, și în C6 scrie formula =VLOOKUP(A6; $F$2:$G$5; 2; 0) ca să aduci automat prețul 60!',
    briefEn: 'In Lookup scenario, enter "ESP-32" in A6 and in C6 write =VLOOKUP(A6; $F$2:$G$5; 2; 0) to retrieve price 60!',
    hintRo: 'A6 = ESP-32, apoi C6 = =VLOOKUP(A6; $F$2:$G$5; 2; 0).',
    hintEn: 'A6 = ESP-32, then C6 = =VLOOKUP(A6; $F$2:$G$5; 2; 0).',
    validate: (wb, raw) => {
      const f = (raw.C6 || '').toUpperCase();
      const val = Number(wb.cells.C6?.value || 0);
      const passed = (f.includes('VLOOKUP(') || f.includes('XLOOKUP(')) && val === 60 && !wb.cells.C6?.error;
      return {
        passed,
        feedbackRo: passed ? 'Perfect! VLOOKUP a găsit ESP-32 în tabel și a returnat 60 RON.' : 'Pune ESP-32 în A6 și =VLOOKUP(A6; $F$2:$G$5; 2; 0) în C6.',
        feedbackEn: passed ? 'Spot on! Lookup resolved ESP-32 to 60 RON.' : 'Put ESP-32 in A6 and =VLOOKUP(A6; $F$2:$G$5; 2; 0) in C6.',
      };
    },
  },
  {
    id: 'excel_c6_fix_errors',
    scenarioId: 'buget_proiect',
    order: 6,
    rewardCoins: 60,
    targetCell: 'D4',
    titleRo: 'Repară Toate Cele 3 Erori (#DIV/0!, #NAME?, #CIRCULAR!)',
    titleEn: 'Fix All 3 Spreadsheet Errors (#DIV/0!, #NAME?, #CIRCULAR!)',
    briefRo: 'În scenariul Debug Erori, repară celulele D2 (fără împărțire la 0 / cu IFERROR), D3 (adaugă ghilimele la "Admis"/"Respins") și D4 (elimină referința circulară: =SUM(B4:C4)).',
    briefEn: 'In Errors Clinic scenario, repair D2 (prevent #DIV/0!), D3 (quote "Admis"/"Respins"), and D4 (fix #CIRCULAR! using =SUM(B4:C4)).',
    hintRo: 'D2: =IFERROR(B2/C2; 0) · D3: =IF(B3>=C3; "Admis"; "Respins") · D4: =SUM(B4:C4).',
    hintEn: 'D2: =IFERROR(B2/C2; 0) · D3: =IF(B3>=C3; "Admis"; "Respins") · D4: =SUM(B4:C4).',
    validate: (wb) => {
      const e2 = wb.cells.D2?.error;
      const e3 = wb.cells.D3?.error;
      const e4 = wb.cells.D4?.error;
      const passed = !e2 && !e3 && !e4 && wb.cells.D2?.isFormula && wb.cells.D3?.isFormula && wb.cells.D4?.isFormula && Number(wb.cells.D4?.value) === 30;
      return {
        passed,
        feedbackRo: passed ? 'Maestru Excel! Toate cele 3 erori au fost eliminate păstrând formule dinamice.' : 'Mai sunt erori active în D2, D3 sau D4. Verifică tooltip-urile roșii de pe celulele cu eroare!',
        feedbackEn: passed ? 'Spreadsheet Pro! All 3 errors resolved while keeping live formulas.' : 'Errors still exist in D2, D3, or D4. Inspect the red error tooltips!',
      };
    },
  },
];

export const EXCEL_LAB_FAQS = [
  {
    qRo: 'Care este diferența dintre referința relativă A1 și referința absolută $A$1 în Excel?',
    qEn: 'What is the difference between relative A1 and absolute $A$1 references?',
    aRo: 'O referință relativă (A1) se deplasează automat când tragi formula în jos sau la dreapta (Fill Down). Referința absolută ($A$1) blochează coloana și rândul cu semnul $, rămânând fixă — obligatoriu pentru celule cu TVA, reduceri sau praguri unice. Tasta F4 adaugă automat simbolul $.',
    aEn: 'Relative references (A1) shift automatically during Fill Down. Absolute references ($A$1) lock column and row with $ signs so discounts, tax rates, or lookup ranges stay fixed. Pressing F4 cycles these locks automatically.',
  },
  {
    qRo: 'De ce apar erorile #DIV/0!, #NAME?, #VALUE! și #N/A în Excel?',
    qEn: 'Why do #DIV/0!, #NAME?, #VALUE!, and #N/A happen in spreadsheets?',
    aRo: '#DIV/0! apare la împărțirea la 0 sau celulă goală; #NAME? apare când scrii greșit numele funcției ori uiți ghilimelele la texte ("Admis"); #VALUE! când faci calcule matematice cu un text; iar #N/A când VLOOKUP/XLOOKUP nu găsește cheia căutată.',
    aEn: '#DIV/0! happens on division by zero or blank cells; #NAME? from misspelled functions or unquoted text; #VALUE! from math on text strings; and #N/A when VLOOKUP/XLOOKUP fails to match a key.',
  },
  {
    qRo: 'Se folosește punct și virgulă (;) sau virgulă (,) în formulele Excel?',
    qEn: 'Should Excel formulas use semicolon (;) or comma (,) separators?',
    aRo: 'În România și Europa (Windows în română) Excel folosește punct și virgulă (;), ex: =IF(E2>=5; "Admis"; "Respins"), iar în versiunile US folosește virgulă (,). Simulatorul ArkyEdu le acceptă pe ambele fără eroare!',
    aEn: 'European locales typically use semicolons (;) while US English locales use commas (,). ArkyEdu’s Excel engine cleanly accepts both!',
  },
  {
    qRo: 'Cum funcționează trasorul de dependențe (Precedents) în foi de calcul complexe?',
    qEn: 'How does the Formula Precedent Tracer help debug spreadsheets?',
    aRo: 'Când dai click pe o celulă cu formulă în simulatorul ArkyEdu, celulele din care aceasta își ia datele se evidențiază automat cu cyan, astfel încât vezi instant de unde vine un rezultat sau o eroare în lanț.',
    aEn: 'Clicking any formula cell highlights all precedent cells feeding into it, helping you trace broken links, shifted Fill Down references, or circular loops.',
  },
];
