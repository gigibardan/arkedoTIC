export type PredictorTrack = 'bac_2027' | 'pseudocod_s2' | 'oji_2027';

export type PredictorTopic =
  | 'pseudocod'
  | 'cpp_expr'
  | 'recursion'
  | 'strings_arrays'
  | 'graphs_trees'
  | 'backtracking'
  | 'bitwise_nt'
  | 'complexity';

export type PredictorQuestionType = 'mcq' | 'output';

export interface PredictorTraceRow {
  step: string;
  vars: string;
  noteRo: string;
  noteEn: string;
}

export interface PredictorProblem {
  id: string;
  track: PredictorTrack;
  topic: PredictorTopic;
  difficulty: 1 | 2 | 3;
  questionType: PredictorQuestionType;
  examRefRo: string;
  examRefEn: string;
  titleRo: string;
  titleEn: string;
  promptRo: string;
  promptEn: string;
  inputSample?: string;
  pseudocodeRo: string;
  pseudocodeEn: string;
  cppCode: string;
  /** Multiple choice options (4 items for 'mcq') */
  optionsRo?: string[];
  optionsEn?: string[];
  correctIndex?: number;
  /** Exact accepted outputs for 'output' prediction items */
  acceptedOutputs?: string[];
  outputPlaceholderRo?: string;
  outputPlaceholderEn?: string;
  traceSteps: PredictorTraceRow[];
  hintRo: string;
  hintEn: string;
  explanationRo: string;
  explanationEn: string;
  trapNoteRo: string;
  trapNoteEn: string;
}

export interface ExamCalendarMilestone {
  dateRo: string;
  dateEn: string;
  isoDate: string;
  eventRo: string;
  eventEn: string;
  tag: 'oji' | 'simulare' | 'oni' | 'bac';
}

export const EXAM_2027_CALENDAR: ExamCalendarMilestone[] = [
  {
    dateRo: '13 martie 2027',
    dateEn: 'March 13, 2027',
    isoDate: '2027-03-13',
    eventRo: 'OJI 2027 — Etapa Județeană (Liceu)',
    eventEn: 'OJI 2027 — County Olympiad (High School)',
    tag: 'oji',
  },
  {
    dateRo: '14 martie 2027',
    dateEn: 'March 14, 2027',
    isoDate: '2027-03-14',
    eventRo: 'OJI 2027 — Etapa Județeană (Gimnaziu)',
    eventEn: 'OJI 2027 — County Olympiad (Middle School)',
    tag: 'oji',
  },
  {
    dateRo: '24 martie 2027',
    dateEn: 'March 24, 2027',
    isoDate: '2027-03-24',
    eventRo: 'Simulare BAC 2027 — Proba la alegere (Informatică)',
    eventEn: 'Mock BAC 2027 — Computer Science Written Exam',
    tag: 'simulare',
  },
  {
    dateRo: '6–11 aprilie 2027',
    dateEn: 'April 6–11, 2027',
    isoDate: '2027-04-06',
    eventRo: 'ONI 2027 — Etapa Națională (Liceu, București)',
    eventEn: 'ONI 2027 — National Olympiad (High School)',
    tag: 'oni',
  },
  {
    dateRo: '21–23 aprilie 2027',
    dateEn: 'April 21–23, 2027',
    isoDate: '2027-04-21',
    eventRo: 'BAC 2027 — Competențe Digitale (Proba D)',
    eventEn: 'BAC 2027 — Digital Skills Exam (Paper D)',
    tag: 'bac',
  },
  {
    dateRo: '17 iunie 2027',
    dateEn: 'June 17, 2027',
    isoDate: '2027-06-17',
    eventRo: 'BAC 2027 — Informatică (Proba E.d, scris)',
    eventEn: 'BAC 2027 — Computer Science Final Exam',
    tag: 'bac',
  },
];

export const PREDICTOR_TOPIC_META: Record<
  PredictorTopic,
  { labelRo: string; labelEn: string; color: string; icon: string }
> = {
  pseudocod: { labelRo: 'Pseudocod S.II', labelEn: 'Pseudocode', color: 'emerald', icon: '📋' },
  cpp_expr: { labelRo: 'Expresii C++', labelEn: 'C++ Expressions', color: 'sky', icon: '⚡' },
  recursion: { labelRo: 'Recursivitate', labelEn: 'Recursion', color: 'indigo', icon: '🔁' },
  strings_arrays: { labelRo: 'Șiruri & Matrici', labelEn: 'Strings & Matrices', color: 'cyan', icon: '🧱' },
  graphs_trees: { labelRo: 'Grafuri & Arbori', labelEn: 'Graphs & Trees', color: 'violet', icon: '🕸️' },
  backtracking: { labelRo: 'Backtracking', labelEn: 'Backtracking', color: 'amber', icon: '🌿' },
  bitwise_nt: { labelRo: 'Biți & Nr. Prime', labelEn: 'Bitwise & Math', color: 'teal', icon: '🧮' },
  complexity: { labelRo: 'Complexitate O(·)', labelEn: 'Time Complexity', color: 'rose', icon: '⏱️' },
};

export const PREDICTOR_PROBLEMS: PredictorProblem[] = [
  // =========================================================================
  // TRACK 1: PSEUDOCOD SUBIECTUL II (10 problems)
  // =========================================================================
  {
    id: 'p01',
    track: 'pseudocod_s2',
    topic: 'pseudocod',
    difficulty: 1,
    questionType: 'output',
    examRefRo: 'Tipar BAC Sub. II.1(a)',
    examRefEn: 'BAC Pattern Sub. II.1(a)',
    titleRo: 'Reconstrucție număr cu cifre impare',
    titleEn: 'Odd-Digit Number Builder',
    promptRo: 'Ce număr se afișează dacă se introduce n = 54321?',
    promptEn: 'What number is printed when the input is n = 54321?',
    inputSample: '54321',
    pseudocodeRo: `citește n (număr natural)
y ← 0; p ← 1
┌cât timp n ≠ 0 execută
│  c ← n % 10
│  ┌dacă c % 2 = 1 atunci
│  │  y ← y + c * p
│  │  p ← p * 10
│  └■
│  n ← [n / 10]
└■
scrie y`,
    pseudocodeEn: `read n (natural number)
y ← 0; p ← 1
while n ≠ 0 do
   c ← n % 10
   if c % 2 = 1 then
      y ← y + c * p
      p ← p * 10
   n ← [n / 10]
print y`,
    cppCode: `#include <iostream>
using namespace std;
int main() {
    int n, y = 0, p = 1;
    cin >> n;
    while (n != 0) {
        int c = n % 10;
        if (c % 2 == 1) {
            y = y + c * p;
            p = p * 10;
        }
        n = n / 10;
    }
    cout << y;
}`,
    acceptedOutputs: ['531'],
    outputPlaceholderRo: 'Ex: 531',
    outputPlaceholderEn: 'Ex: 531',
    traceSteps: [
      { step: 'Init', vars: 'n=54321, y=0, p=1', noteRo: 'Valori inițiale', noteEn: 'Initial values' },
      { step: 'Pas 1', vars: 'c=1 (impar), y=1, p=10, n=5432', noteRo: '1 este impar, intră în rezultat', noteEn: '1 is odd, appended at 1s place' },
      { step: 'Pas 2', vars: 'c=2 (par), y=1, p=10, n=543', noteRo: '2 este par, ignorat', noteEn: '2 is even, skipped' },
      { step: 'Pas 3', vars: 'c=3 (impar), y=31, p=100, n=54', noteRo: '3 la zeci', noteEn: '3 added at 10s place' },
      { step: 'Pas 4', vars: 'c=4 (par), y=31, p=100, n=5', noteRo: '4 este par, ignorat', noteEn: '4 is even, skipped' },
      { step: 'Pas 5', vars: 'c=5 (impar), y=531, p=1000, n=0', noteRo: 'Bucla se oprește, scrie 531', noteEn: 'Loop stops, prints 531' },
    ],
    hintRo: 'Puterea p crește cu *10 doar când cifra este impară, păstrând ordinea inițială a cifrelor.',
    hintEn: 'Multiplier p scales by *10 only for odd digits, preserving original left-to-right order.',
    explanationRo: 'Algoritmul păstrează toate cifrele impare ale lui n în ordinea lor inițială: din 54321 rămân 5, 3 și 1 → 531.',
    explanationEn: 'The algorithm keeps only the odd digits of n in original order: from 54321 we retain 5, 3, 1 → 531.',
    trapNoteRo: 'Mulți elevi inversează cifrele scriind 135 — dar y = y + c * p menține ordinea originală!',
    trapNoteEn: 'Common trap: reversing into 135. Because y += c * p multiplies by growing powers of 10, original order is kept.',
  },
  {
    id: 'p02',
    track: 'pseudocod_s2',
    topic: 'pseudocod',
    difficulty: 1,
    questionType: 'output',
    examRefRo: 'Model BAC Sub. II.1(a)',
    examRefEn: 'BAC Model Sub. II.1(a)',
    titleRo: 'Contorizare și transformare cifre',
    titleEn: 'Digit Transform Counter',
    promptRo: 'Ce valoare se afișează pentru n = 27045?',
    promptEn: 'What value is printed for n = 27045?',
    inputSample: '27045',
    pseudocodeRo: `citește n (număr natural)
s ← 0
┌cât timp n > 0 execută
│  c ← n % 10
│  ┌dacă c % 2 = 0 atunci
│  │  s ← s + 1
│  │altfel
│  │  s ← s + c
│  └■
│  n ← [n / 10]
└■
scrie s`,
    pseudocodeEn: `read n (natural number)
s ← 0
while n > 0 do
   c ← n % 10
   if c % 2 = 0 then
      s ← s + 1
   else
      s ← s + c
   n ← [n / 10]
print s`,
    cppCode: `#include <iostream>
using namespace std;
int main() {
    int n, s = 0;
    cin >> n;
    while (n > 0) {
        int c = n % 10;
        if (c % 2 == 0) s += 1;
        else s += c;
        n /= 10;
    }
    cout << s;
}`,
    acceptedOutputs: ['15'],
    outputPlaceholderRo: 'Ex: 15',
    outputPlaceholderEn: 'Ex: 15',
    traceSteps: [
      { step: 'c=5', vars: 'impar → s=0+5=5, n=2704', noteRo: 'Adună cifra impară 5', noteEn: 'Adds odd digit 5' },
      { step: 'c=4', vars: 'par → s=5+1=6, n=270', noteRo: 'Adună +1 pentru cifra pară', noteEn: 'Adds +1 for even digit' },
      { step: 'c=0', vars: 'par → s=6+1=7, n=27', noteRo: '0 este par! Adună +1', noteEn: '0 is even! Adds +1' },
      { step: 'c=7', vars: 'impar → s=7+7=14, n=2', noteRo: 'Adună cifra impară 7', noteEn: 'Adds odd digit 7' },
      { step: 'c=2', vars: 'par → s=14+1=15, n=0', noteRo: 'Final: afișează 15', noteEn: 'Final: prints 15' },
    ],
    hintRo: 'Nu uita că cifra 0 din interiorul numărului (27045) este PARĂ: 0 % 2 == 0.',
    hintEn: 'Do not forget that digit 0 inside 27045 is EVEN: 0 % 2 == 0.',
    explanationRo: 'Cifrele impare (5, 7) adună valoarea lor (12), iar cele 3 cifre pare (4, 0, 2) adună câte 1 (+3). Total: 15.',
    explanationEn: 'Odd digits (5, 7) add their value (12); the 3 even digits (4, 0, 2) each add 1 (+3). Total: 15.',
    trapNoteRo: 'Capcana clasică la BAC: elevii sar peste cifra 0 sau o cred „neutră” și obțin 14 în loc de 15.',
    trapNoteEn: 'Classic trap: skipping digit 0 gives 14 instead of 15.',
  },
  {
    id: 'p03',
    track: 'pseudocod_s2',
    topic: 'pseudocod',
    difficulty: 2,
    questionType: 'output',
    examRefRo: 'Tipar BAC 2024–2026 Sub. II',
    examRefEn: 'BAC 2024–2026 Sub. II Pattern',
    titleRo: 'Factori primi cu putere și pas',
    titleEn: 'Prime Factor Exponents Trace',
    promptRo: 'Ce afișează algoritmul dacă se citește n = 72?',
    promptEn: 'What does the algorithm print for input n = 72?',
    inputSample: '72',
    pseudocodeRo: `citește n (număr natural, n ≥ 2)
d ← 2; k ← 0
┌cât timp n > 1 execută
│  p ← 0
│  ┌cât timp n % d = 0 execută
│  │  n ← [n / d]; p ← p + 1
│  └■
│  ┌dacă p > 0 atunci
│  │  k ← k + p * d
│  └■
│  d ← d + 1
└■
scrie k`,
    pseudocodeEn: `read n (n ≥ 2)
d ← 2; k ← 0
while n > 1 do
   p ← 0
   while n % d = 0 do
      n ← [n / d]; p ← p + 1
   if p > 0 then
      k ← k + p * d
   d ← d + 1
print k`,
    cppCode: `#include <iostream>
using namespace std;
int main() {
    int n, d = 2, k = 0;
    cin >> n;
    while (n > 1) {
        int p = 0;
        while (n % d == 0) {
            n /= d;
            p++;
        }
        if (p > 0) k += p * d;
        d++;
    }
    cout << k;
}`,
    acceptedOutputs: ['12'],
    outputPlaceholderRo: 'Ex: 12',
    outputPlaceholderEn: 'Ex: 12',
    traceSteps: [
      { step: 'd=2', vars: '72→36→18→9, p=3', noteRo: 'k = 0 + 3 * 2 = 6', noteEn: 'k = 0 + 3 * 2 = 6' },
      { step: 'd=3', vars: '9→3→1, p=2', noteRo: 'k = 6 + 2 * 3 = 12', noteEn: 'k = 6 + 2 * 3 = 12' },
      { step: 'Stop', vars: 'n=1, k=12', noteRo: 'Se oprește și scrie 12', noteEn: 'Stops and prints 12' },
    ],
    hintRo: 'Descompune 72 în factori primi: 72 = 2³ · 3².',
    hintEn: 'Factorize 72 into primes: 72 = 2³ · 3².',
    explanationRo: 'Algoritmul calculează suma produselor (exponent × factor prim) = 3·2 + 2·3 = 6 + 6 = 12.',
    explanationEn: 'It sums (exponent × prime factor) = 3·2 + 2·3 = 12.',
    trapNoteRo: 'Atenție: calculează 3*2 + 2*3 = 12, nu suma factorilor (2+3=5) și nici suma exponenților (3+2=5).',
    trapNoteEn: 'It adds p * d (weighted sum), not just d or just p.',
  },
  {
    id: 'p04',
    track: 'pseudocod_s2',
    topic: 'pseudocod',
    difficulty: 2,
    questionType: 'output',
    examRefRo: 'Tipar BAC Sub. II.1(a)',
    examRefEn: 'BAC Pattern Sub. II.1(a)',
    titleRo: 'Scăderi repetate (CMMDC modificat)',
    titleEn: 'Modified Euclidean Subtractions',
    promptRo: 'Ce afișează algoritmul pentru a = 18, b = 12?',
    promptEn: 'What does the algorithm print for a = 18, b = 12?',
    inputSample: '18 12',
    pseudocodeRo: `citește a, b (numere naturale nenule)
c ← 0
┌cât timp a ≠ b execută
│  ┌dacă a > b atunci a ← a - b
│  │altfel b ← b - a
│  └■
│  c ← c + 1
└■
scrie a, ' ', c`,
    pseudocodeEn: `read a, b (positive integers)
c ← 0
while a ≠ b do
   if a > b then a ← a - b
   else b ← b - a
   c ← c + 1
print a, ' ', c`,
    cppCode: `#include <iostream>
using namespace std;
int main() {
    int a, b, c = 0;
    cin >> a >> b;
    while (a != b) {
        if (a > b) a -= b;
        else b -= a;
        c++;
    }
    cout << a << ' ' << c;
}`,
    acceptedOutputs: ['6 2'],
    outputPlaceholderRo: 'Ex: 6 2',
    outputPlaceholderEn: 'Ex: 6 2',
    traceSteps: [
      { step: 'Init', vars: 'a=18, b=12, c=0', noteRo: 'Start', noteEn: 'Start' },
      { step: 'Pas 1', vars: 'a=6, b=12, c=1', noteRo: '18>12 → a=18-12=6', noteEn: '18>12 → a=6' },
      { step: 'Pas 2', vars: 'a=6, b=6, c=2', noteRo: '12>6 → b=12-6=6', noteEn: '12>6 → b=6' },
      { step: 'Stop', vars: 'a=b=6, c=2', noteRo: 'Afișează: 6 2', noteEn: 'Prints: 6 2' },
    ],
    hintRo: 'a va deveni CMMDC(18, 12), iar c numără câte scăderi se fac.',
    hintEn: 'a becomes GCD(18, 12) and c counts total subtractions.',
    explanationRo: 'Pas 1: a=6, b=12 (c=1). Pas 2: a=6, b=6 (c=2). Se afișează 6 2 (separate prin spațiu).',
    explanationEn: 'Step 1: a=6, b=12 (c=1). Step 2: a=6, b=6 (c=2). Output: 6 2.',
    trapNoteRo: 'Scrie ambele valori separate prin spațiu, exact în ordinea din instrucțiunea scrie (întâi a, apoi c).',
    trapNoteEn: 'Include both values separated by a space in exact print order.',
  },
  {
    id: 'p05',
    track: 'pseudocod_s2',
    topic: 'pseudocod',
    difficulty: 2,
    questionType: 'output',
    examRefRo: 'Predicție Simulare 2027',
    examRefEn: '2027 Mock Prediction',
    titleRo: 'Bucle imbricate și afișare pe linie',
    titleEn: 'Nested Loop Output Trace',
    promptRo: 'Ce șir de cifre (fără spații) se afișează pentru n = 4?',
    promptEn: 'What digit sequence (no spaces) is printed for n = 4?',
    inputSample: '4',
    pseudocodeRo: `citește n (număr natural)
┌pentru i ← 1, n execută
│  ┌pentru j ← i, n execută
│  │  ┌dacă (i + j) % 2 = 0 atunci
│  │  │  scrie i
│  │  └■
│  └■
└■`,
    pseudocodeEn: `read n
for i ← 1 to n do
   for j ← i to n do
      if (i + j) % 2 = 0 then
         print i`,
    cppCode: `#include <iostream>
using namespace std;
int main() {
    int n;
    cin >> n;
    for (int i = 1; i <= n; i++)
        for (int j = i; j <= n; j++)
            if ((i + j) % 2 == 0)
                cout << i;
}`,
    acceptedOutputs: ['112234'],
    outputPlaceholderRo: 'Ex: 112234',
    outputPlaceholderEn: 'Ex: 112234',
    traceSteps: [
      { step: 'i=1', vars: 'j∈{1,2,3,4}', noteRo: '1+j par pt j=1,3 → scrie 11', noteEn: '1+j even for j=1,3 → 11' },
      { step: 'i=2', vars: 'j∈{2,3,4}', noteRo: '2+j par pt j=2,4 → scrie 22', noteEn: '2+j even for j=2,4 → 22' },
      { step: 'i=3', vars: 'j∈{3,4}', noteRo: '3+j par pt j=3 → scrie 3', noteEn: '3+j even for j=3 → 3' },
      { step: 'i=4', vars: 'j∈{4}', noteRo: '4+4=8 par → scrie 4', noteEn: '4+4=8 even → 4' },
    ],
    hintRo: '(i + j) este par exact atunci când i și j au aceeași paritate.',
    hintEn: '(i + j) is even iff i and j share the same parity.',
    explanationRo: 'Se afișează 1 de 2 ori (j=1,3), 2 de 2 ori (j=2,4), 3 o dată (j=3) și 4 o dată (j=4) → 112234.',
    explanationEn: 'Prints 1 twice, 2 twice, 3 once, 4 once → 112234.',
    trapNoteRo: 'Atenție: instrucțiunea scrie afișează i, NU j și nici (i+j)!',
    trapNoteEn: 'Notice the print outputs i, not j.',
  },
  {
    id: 'p06',
    track: 'pseudocod_s2',
    topic: 'pseudocod',
    difficulty: 1,
    questionType: 'mcq',
    examRefRo: 'Tipar BAC Sub. II.1(d)',
    examRefEn: 'BAC Pattern Sub. II.1(d)',
    titleRo: 'Echivalența structurilor repetitive',
    titleEn: 'Loop Equivalence Rule',
    promptRo: 'Când este secvența "execută ... până când cond" (do...while) STRICT echivalentă cu "cât timp (!cond) execută"?',
    promptEn: 'When is a post-test loop "repeat ... until cond" strictly equivalent to "while (!cond) do"?',
    pseudocodeRo: `// Varianta A (test inițial)
┌cât timp n > 0 execută
│  s ← s + n % 10; n ← [n / 10]
└■

// Varianta B (test final)
┌dacă n > 0 atunci
│  ┌execută
│  │  s ← s + n % 10; n ← [n / 10]
│  └până când n = 0
└■`,
    pseudocodeEn: `// Variant A (pre-test)
while n > 0 do
   s ← s + n % 10; n ← [n / 10]

// Variant B (post-test)
if n > 0 then
   repeat
      s ← s + n % 10; n ← [n / 10]
   until n = 0`,
    cppCode: `// Test inițial (while)
while (n > 0) { s += n % 10; n /= 10; }

// Test final (do...while) echivalent
if (n > 0) {
    do { s += n % 10; n /= 10; } while (n > 0);
}`,
    optionsRo: [
      'Când o protejăm cu un "dacă" având condiția inițială de intrare (în caz că e falsă de la început)',
      'Întotdeauna, chiar dacă condiția inițială este falsă',
      'Doar când variabila de control este negativă',
      'Niciodată nu pot fi echivalente',
    ],
    optionsEn: [
      'When wrapped inside an "if" guard checking the initial entry condition',
      'Always, even if the initial condition is false',
      'Only when the loop counter is negative',
      'They can never be equivalent',
    ],
    correctIndex: 0,
    traceSteps: [
      { step: 'Caz n=0', vars: 'while: 0 execuții', noteRo: 'Fără if, do..while ar executa o dată!', noteEn: 'Without guard, do..while runs once!' },
      { step: 'Cu if', vars: 'if(n>0) → 0 execuții', noteRo: 'Echivalență perfectă pe toate intrările', noteEn: 'Exact equivalence on all inputs' },
    ],
    hintRo: 'Testează cazul limită n = 0!',
    hintEn: 'Test the edge case n = 0!',
    explanationRo: 'Structura cu test final (do...while / execută...până când) se execută cel puțin o dată. La BAC Sub. II.1(d) pierzi puncte dacă uiți garda "dacă (cond_intrare) atunci"!',
    explanationEn: 'A post-test loop always executes at least once, so wrapping it with an entry `if` guard is mandatory for strict equivalence.',
    trapNoteRo: 'Greșeala #1 la Subiectul II.1(d) — omisiunea lui `if (cond)` înainte de `do { ... } while(...)`!',
    trapNoteEn: '#1 lost-point mistake on BAC Sub. II.1(d): omitting the `if` guard before `do...while`.',
  },
  {
    id: 'p07',
    track: 'pseudocod_s2',
    topic: 'pseudocod',
    difficulty: 2,
    questionType: 'mcq',
    examRefRo: 'Tipar BAC Sub. II.1(b)',
    examRefEn: 'BAC Pattern Sub. II.1(b)',
    titleRo: 'Determinarea valorilor de intrare',
    titleEn: 'Inverse Input Deduction',
    promptRo: 'Pentru câte numere naturale nenule n de 2 cifre (10 ≤ n ≤ 99) afișează algoritmul valoarea 3?',
    promptEn: 'For how many 2-digit positive integers n (10 ≤ n ≤ 99) does the algorithm print 3?',
    pseudocodeRo: `citește n (număr natural)
c ← 0
┌cât timp n ≠ 0 execută
│  ┌dacă n % 10 = 0 atunci c ← c + 1
│  └■
│  n ← [n / 2]
└■
scrie c`,
    pseudocodeEn: `read n (natural number)
c ← 0
while n ≠ 0 do
   if n % 10 = 0 then c ← c + 1
   n ← [n / 2]
print c`,
    cppCode: `int n, c = 0;
cin >> n;
while (n != 0) {
    if (n % 10 == 0) c++;
    n /= 2;
}
cout << c;`,
    optionsRo: [
      '2 numere (n = 40 și n = 81)',
      '1 număr (n = 40)',
      '2 numere (n = 40 și n = 80)',
      '3 numere (n = 20, 40, 80)',
    ],
    optionsEn: [
      '2 numbers (n = 40 and n = 81)',
      '1 number (n = 40)',
      '2 numbers (n = 40 and n = 80)',
      '3 numbers (n = 20, 40, 80)',
    ],
    correctIndex: 0,
    traceSteps: [
      { step: 'n=40', vars: '40(1)→20(2)→10(3)→5→2→1', noteRo: 'Exact 3 multipli de 10 → c = 3 ✓', noteEn: '3 multiples of 10 → c = 3 ✓' },
      { step: 'n=80', vars: '80(1)→40(2)→20(3)→10(4)→5→2→1', noteRo: '4 multipli de 10 → c = 4 ✗', noteEn: '4 multiples of 10 → c = 4 ✗' },
      { step: 'n=81', vars: '81→40(1)→20(2)→10(3)→5→2→1', noteRo: '81 sare peste 80, trece prin 40,20,10 → c = 3 ✓', noteEn: '81 floors to 40→20→10 → c = 3 ✓' },
    ],
    hintRo: 'Nu uita numerele impare! Ce valoare dă [81 / 2]?',
    hintEn: 'Check odd numbers too! What is floor(81 / 2)?',
    explanationRo: 'Verificând intervalul [10, 99], exact 2 numere dau c = 3: n = 40 (40→20→10) și n = 81 (81→40→20→10). Numărul 80 dă c = 4!',
    explanationEn: 'Across [10, 99], exactly 2 inputs yield c = 3: n = 40 and n = 81 (since ⌊81/2⌋ = 40). Meanwhile n = 80 yields c = 4!',
    trapNoteRo: 'Capcană de 10 puncte la Sub. II.1(b): mulți uită de n = 81 și răspund greșit „doar n = 40” sau „40 și 80”.',
    trapNoteEn: 'Top BAC Sub. II.1(b) trap: forgetting odd input n = 81 (which floors to 40)!',
  },
  {
    id: 'p08',
    track: 'pseudocod_s2',
    topic: 'pseudocod',
    difficulty: 2,
    questionType: 'output',
    examRefRo: 'Tipar BAC Sub. II.1(a)',
    examRefEn: 'BAC Pattern Sub. II.1(a)',
    titleRo: 'Conversie în baza 2 pe biți',
    titleEn: 'Binary Accumulator Trace',
    promptRo: 'Ce număr se afișează dacă se introduce n = 19?',
    promptEn: 'What number is printed when input is n = 19?',
    inputSample: '19',
    pseudocodeRo: `citește n (număr natural)
r ← 0; p ← 1
┌cât timp n > 0 execută
│  r ← r + (n % 2) * p
│  p ← p * 10
│  n ← [n / 2]
└■
scrie r`,
    pseudocodeEn: `read n
r ← 0; p ← 1
while n > 0 do
   r ← r + (n % 2) * p
   p ← p * 10
   n ← [n / 2]
print r`,
    cppCode: `int n, r = 0, p = 1;
cin >> n;
while (n > 0) {
    r += (n % 2) * p;
    p *= 10;
    n /= 2;
}
cout << r;`,
    acceptedOutputs: ['10011'],
    outputPlaceholderRo: 'Ex: 10011',
    outputPlaceholderEn: 'Ex: 10011',
    traceSteps: [
      { step: 'n=19', vars: '19%2=1, r=1, p=10, n=9', noteRo: 'Bitul 0 (1)', noteEn: 'Bit 0 (1)' },
      { step: 'n=9', vars: '9%2=1, r=11, p=100, n=4', noteRo: 'Bitul 1 (1)', noteEn: 'Bit 1 (1)' },
      { step: 'n=4', vars: '4%2=0, r=11, p=1000, n=2', noteRo: 'Bitul 2 (0)', noteEn: 'Bit 2 (0)' },
      { step: 'n=2', vars: '2%2=0, r=11, p=10000, n=1', noteRo: 'Bitul 3 (0)', noteEn: 'Bit 3 (0)' },
      { step: 'n=1', vars: '1%2=1, r=10011, p=100000, n=0', noteRo: 'Bitul 4 (1) → 10011', noteEn: 'Bit 4 (1) → 10011' },
    ],
    hintRo: '19 = 16 + 2 + 1 = 2⁴ + 2¹ + 2⁰.',
    hintEn: '19 = 16 + 2 + 1 = 2⁴ + 2¹ + 2⁰.',
    explanationRo: 'Algoritmul construiește reprezentarea binară a lui n în baza 10: 19₁₀ = 10011₂.',
    explanationEn: 'This classic algorithm builds the binary representation as a base-10 integer: 19₁₀ = 10011₂.',
    trapNoteRo: 'Verifică invers: 1·16 + 0·8 + 0·4 + 1·2 + 1·1 = 19.',
    trapNoteEn: 'Double-check backwards: 16 + 2 + 1 = 19.',
  },
  {
    id: 'p09',
    track: 'pseudocod_s2',
    topic: 'pseudocod',
    difficulty: 3,
    questionType: 'output',
    examRefRo: 'Predicție BAC 2027 Sub. II',
    examRefEn: 'BAC 2027 Prediction Sub. II',
    titleRo: 'Eliminare cifre duplicate consecutive',
    titleEn: 'Consecutive Duplicate Digit Squash',
    promptRo: 'Ce afișează algoritmul pentru n = 1223331?',
    promptEn: 'What does the algorithm print for n = 1223331?',
    inputSample: '1223331',
    pseudocodeRo: `citește n (număr natural)
y ← n % 10; p ← 10; prev ← y
n ← [n / 10]
┌cât timp n > 0 execută
│  c ← n % 10
│  ┌dacă c ≠ prev atunci
│  │  y ← y + c * p
│  │  p ← p * 10
│  │  prev ← c
│  └■
│  n ← [n / 10]
└■
scrie y`,
    pseudocodeEn: `read n
y ← n % 10; p ← 10; prev ← y
n ← [n / 10]
while n > 0 do
   c ← n % 10
   if c ≠ prev then
      y ← y + c * p
      p ← p * 10
      prev ← c
   n ← [n / 10]
print y`,
    cppCode: `int n;
cin >> n;
int y = n % 10, p = 10, prev = y;
n /= 10;
while (n > 0) {
    int c = n % 10;
    if (c != prev) {
        y += c * p;
        p *= 10;
        prev = c;
    }
    n /= 10;
}
cout << y;`,
    acceptedOutputs: ['1231'],
    outputPlaceholderRo: 'Ex: 1231',
    outputPlaceholderEn: 'Ex: 1231',
    traceSteps: [
      { step: 'Init', vars: 'y=1, prev=1, p=10, n=122333', noteRo: 'Ultima cifră e 1', noteEn: 'Last digit is 1' },
      { step: 'c=3', vars: '3≠1 → y=31, prev=3, p=100', noteRo: 'Primele două 3 ignorate apoi', noteEn: 'Next two 3s skipped' },
      { step: 'c=2', vars: '2≠3 → y=231, prev=2, p=1000', noteRo: 'Al doilea 2 ignorat', noteEn: 'Second 2 skipped' },
      { step: 'c=1', vars: '1≠2 → y=1231, prev=1, p=10000', noteRo: 'Final: 1231', noteEn: 'Final: 1231' },
    ],
    hintRo: 'Compară cifra curentă c doar cu cifra anterioară (prev), nu cu toate cifrele văzute.',
    hintEn: 'Compares only with the previous digit (prev), not all seen digits.',
    explanationRo: 'Elimină doar cifrele egale CONSECUTIVE: din 1223331 obținem 1231 (primul 1 și ultimul 1 rămân amândouă!).',
    explanationEn: 'Removes only consecutive duplicate digits: 1223331 → 1231.',
    trapNoteRo: 'NU elimina al doilea 1! Nu este un vector de frecvență, ci doar comparație cu vecinul prev.',
    trapNoteEn: 'Do not drop the leading 1 — it is consecutive deduplication, not global deduplication.',
  },
  {
    id: 'p10',
    track: 'pseudocod_s2',
    topic: 'pseudocod',
    difficulty: 3,
    questionType: 'mcq',
    examRefRo: 'Model BAC Sub. II.1(c)',
    examRefEn: 'BAC Model Sub. II.1(c)',
    titleRo: 'Identificarea proprietății unui algoritm',
    titleEn: 'Identifying Algorithm Meaning',
    promptRo: 'Ce determină algoritmul pentru un număr natural n ≥ 1?',
    promptEn: 'What mathematical property does this algorithm compute for n ≥ 1?',
    pseudocodeRo: `citește n
m ← 0
┌pentru i ← 1, n execută
│  ┌dacă i * i ≤ n atunci m ← i
│  └■
└■
scrie m`,
    pseudocodeEn: `read n
m ← 0
for i ← 1 to n do
   if i * i ≤ n then m ← i
print m`,
    cppCode: `int n, m = 0;
cin >> n;
for (int i = 1; i <= n; i++)
    if (i * i <= n) m = i;
cout << m;`,
    optionsRo: [
      'Partea întreagă a radicalului din n: ⌊√n⌋',
      'Cel mai mic pătrat perfect mai mare decât n',
      'Numărul de divizori ai lui n',
      'Cel mai mare divizor propriu al lui n',
    ],
    optionsEn: [
      'The integer square root of n: ⌊√n⌋',
      'The smallest perfect square greater than n',
      'The number of divisors of n',
      'The largest proper divisor of n',
    ],
    correctIndex: 0,
    traceSteps: [
      { step: 'n=15', vars: 'i=1(1≤15), 2(4), 3(9), 4(16✗)', noteRo: 'Ultimul i valid: m = 3', noteEn: 'Last valid i: m = 3' },
      { step: 'n=16', vars: 'i=4 → 4*4=16≤16 ✓', noteRo: 'Ultimul i valid: m = 4', noteEn: 'Last valid i: m = 4' },
    ],
    hintRo: 'Testează rapid n = 15 și n = 16!',
    hintEn: 'Quickly test n = 15 and n = 16!',
    explanationRo: 'Variabila m păstrează cel mai mare întreg i cu proprietatea i² ≤ n, adică exact ⌊√n⌋.',
    explanationEn: 'm retains the largest integer i such that i² ≤ n, i.e. ⌊√n⌋.',
    trapNoteRo: 'În C++ pentru n mare, condiția i*i <= n poate face overflow pe int — la OJI folosește long long sau i <= n / i!',
    trapNoteEn: 'In C++ for large n, i*i overflows int — use long long or `i <= n / i` at OJI.',
  },

  // =========================================================================
  // TRACK 2: BAC 2027 SUBIECTUL I GRILE (10 problems)
  // =========================================================================
  {
    id: 'b01',
    track: 'bac_2027',
    topic: 'cpp_expr',
    difficulty: 1,
    questionType: 'mcq',
    examRefRo: 'Tipar BAC Sub. I.1',
    examRefEn: 'BAC Pattern Sub. I.1',
    titleRo: 'Prioritatea operatorilor și împărțirea întreagă',
    titleEn: 'Operator Precedence & Integer Division',
    promptRo: 'Care este valoarea expresiei C++: 17 / 5 * 2 + 17 % 5 ?',
    promptEn: 'What is the value of the C++ expression: 17 / 5 * 2 + 17 % 5 ?',
    pseudocodeRo: `// Evaluează expresia în aritmetică întreagă:
[17 / 5] * 2 + (17 % 5)`,
    pseudocodeEn: `// Evaluate in integer arithmetic:
[17 / 5] * 2 + (17 % 5)`,
    cppCode: `cout << (17 / 5 * 2 + 17 % 5);`,
    optionsRo: ['8', '7', '9', '10'],
    optionsEn: ['8', '7', '9', '10'],
    correctIndex: 0,
    traceSteps: [
      { step: '17 / 5', vars: '3', noteRo: 'Împărțire întreagă (se taie partea zecimală)', noteEn: 'Integer division truncates decimals' },
      { step: '3 * 2', vars: '6', noteRo: 'Asociativitate stânga-dreapta pentru / și *', noteEn: 'Left-to-right associativity' },
      { step: '17 % 5', vars: '2', noteRo: 'Restul împărțirii lui 17 la 5', noteEn: 'Remainder of 17 ÷ 5' },
      { step: '6 + 2', vars: '8', noteRo: 'Rezultat final: 8', noteEn: 'Final result: 8' },
    ],
    hintRo: 'Operatorii / și * au aceeași prioritate și se evaluează de la stânga la dreapta.',
    hintEn: '/ and * share the same precedence and evaluate left-to-right.',
    explanationRo: '17/5 = 3; 3*2 = 6; 17%5 = 2; 6 + 2 = 8.',
    explanationEn: '17/5 = 3, 3*2 = 6, 17%5 = 2, 6 + 2 = 8.',
    trapNoteRo: 'Greșeală frecventă: 17 / (5 * 2) = 1 → 1 + 2 = 3. Parantezele lipsesc, deci se face de la stânga la dreapta!',
    trapNoteEn: 'Common mistake: evaluating 5 * 2 first instead of left-to-right.',
  },
  {
    id: 'b02',
    track: 'bac_2027',
    topic: 'cpp_expr',
    difficulty: 1,
    questionType: 'mcq',
    examRefRo: 'Tipar BAC Sub. I.1',
    examRefEn: 'BAC Pattern Sub. I.1',
    titleRo: 'Legile lui De Morgan în expresii C++',
    titleEn: 'De Morgan Negation in C++',
    promptRo: 'Care expresie C++ este echivalentă logic cu: !(x >= 5 && x < 12) ?',
    promptEn: 'Which C++ expression is logically equivalent to: !(x >= 5 && x < 12) ?',
    pseudocodeRo: `// Negarea condiției:
NU (x ≥ 5 ȘI x < 12)`,
    pseudocodeEn: `// Negation of condition:
NOT (x ≥ 5 AND x < 12)`,
    cppCode: `bool e1 = !(x >= 5 && x < 12);`,
    optionsRo: [
      'x < 5 || x >= 12',
      'x < 5 && x >= 12',
      'x <= 5 || x > 12',
      'x > 5 && x <= 12',
    ],
    optionsEn: [
      'x < 5 || x >= 12',
      'x < 5 && x >= 12',
      'x <= 5 || x > 12',
      'x > 5 && x <= 12',
    ],
    correctIndex: 0,
    traceSteps: [
      { step: 'De Morgan', vars: '!(A && B) ≡ !A || !B', noteRo: '&& devine || la negare', noteEn: '&& flips to ||' },
      { step: '!A', vars: '!(x >= 5) ≡ x < 5', noteRo: 'Atenție la egalitate!', noteEn: 'Watch the boundary equality!' },
      { step: '!B', vars: '!(x < 12) ≡ x >= 12', noteRo: '12 intră în negație', noteEn: '12 is included in negation' },
    ],
    hintRo: 'Aplică !(A && B) ≡ (!A) || (!B) și nu uita de semnul =.',
    hintEn: 'Apply !(A && B) ≡ (!A) || (!B) and flip strict vs non-strict inequalities.',
    explanationRo: 'Complementul intervalului [5, 12) este (-∞, 5) ∪ [12, +∞), adică x < 5 || x >= 12.',
    explanationEn: 'The complement of [5, 12) is x < 5 || x >= 12.',
    trapNoteRo: 'Testează valorile de frontieră x = 5 și x = 12! La x = 5, originalul e fals, deci și echivalentul trebuie să fie fals.',
    trapNoteEn: 'Test boundary points x = 5 and x = 12.',
  },
  {
    id: 'b03',
    track: 'bac_2027',
    topic: 'recursion',
    difficulty: 2,
    questionType: 'mcq',
    examRefRo: 'Tipar BAC Sub. I.2',
    examRefEn: 'BAC Pattern Sub. I.2',
    titleRo: 'Funcție recursivă cu returnare de valoare',
    titleEn: 'Value-Returning Recursive Call',
    promptRo: 'Ce valoare returnează apelul f(2027) ?',
    promptEn: 'What value does f(2027) return?',
    pseudocodeRo: `funcție f(n):
  dacă n = 0 atunci returnează 0
  altfel returnează f([n / 10]) + (n % 2)`,
    pseudocodeEn: `function f(n):
  if n = 0 then return 0
  else return f([n / 10]) + (n % 2)`,
    cppCode: `int f(int n) {
    if (n == 0) return 0;
    return f(n / 10) + (n % 2);
}`,
    optionsRo: ['1', '11', '2', '4'],
    optionsEn: ['1', '11', '2', '4'],
    correctIndex: 0,
    traceSteps: [
      { step: 'f(2027)', vars: 'f(202) + 1', noteRo: '7 impar → +1', noteEn: '7 odd → +1' },
      { step: 'f(202)', vars: 'f(20) + 0', noteRo: '2 par → +0', noteEn: '2 even → +0' },
      { step: 'f(20)', vars: 'f(2) + 0', noteRo: '0 par → +0', noteEn: '0 even → +0' },
      { step: 'f(2)', vars: 'f(0) + 0 = 0', noteRo: '2 par → +0 → Total: 1', noteEn: '2 even → +0 → Total: 1' },
    ],
    hintRo: 'Numără câte cifre impare are 2027 (n % 2 testează paritatea ultimei cifre!).',
    hintEn: 'Count how many odd digits appear in 2027.',
    explanationRo: 'Funcția numără cifrele impare din n: 2 (par), 0 (par), 2 (par), 7 (impar) → exact 1 cifră impară!',
    explanationEn: 'f(n) counts the odd digits of n. For 2027: only 7 is odd → 1.',
    trapNoteRo: 'Nu confunda `n % 2` (numărare cifre impare → 1) cu `n % 10` (suma cifrelor → 11)!',
    trapNoteEn: 'Do not confuse `n % 2` (odd-digit count → 1) with `n % 10` (digit sum → 11)!',
  },
  {
    id: 'b04',
    track: 'bac_2027',
    topic: 'recursion',
    difficulty: 2,
    questionType: 'output',
    examRefRo: 'Tipar BAC Sub. I.2',
    examRefEn: 'BAC Pattern Sub. I.2',
    titleRo: 'Ordinea afișării în recursivitate (înainte & după apel)',
    titleEn: 'Pre- & Post-Recursion Print Order',
    promptRo: 'Ce afișează apelul g(3) (fără spații)?',
    promptEn: 'What does g(3) print (no spaces)?',
    pseudocodeRo: `procedură g(n):
  dacă n > 0 atunci
     scrie n
     g(n - 1)
     scrie n`,
    pseudocodeEn: `procedure g(n):
  if n > 0 then
     print n
     g(n - 1)
     print n`,
    cppCode: `void g(int n) {
    if (n > 0) {
        cout << n;
        g(n - 1);
        cout << n;
    }
}`,
    acceptedOutputs: ['321123'],
    outputPlaceholderRo: 'Ex: 321123',
    outputPlaceholderEn: 'Ex: 321123',
    traceSteps: [
      { step: 'g(3) in', vars: 'scrie 3', noteRo: 'Apelează g(2)', noteEn: 'Calls g(2)' },
      { step: 'g(2) in', vars: 'scrie 2', noteRo: 'Apelează g(1)', noteEn: 'Calls g(1)' },
      { step: 'g(1) in', vars: 'scrie 1', noteRo: 'Apelează g(0) → return', noteEn: 'Calls g(0) → return' },
      { step: 'g(1) out', vars: 'scrie 1', noteRo: 'Revine la g(2)', noteEn: 'Returns to g(2)' },
      { step: 'g(2) out', vars: 'scrie 2', noteRo: 'Revine la g(3)', noteEn: 'Returns to g(3)' },
      { step: 'g(3) out', vars: 'scrie 3', noteRo: 'Total: 321123', noteEn: 'Total: 321123' },
    ],
    hintRo: 'Desenează stiva de apeluri: la coborâre scrie 3,2,1; la urcare scrie invers.',
    hintEn: 'Draw the call stack: descending prints 3,2,1; unwinding prints 1,2,3.',
    explanationRo: 'Afișarea înainte de apel dă 321, iar afișarea la revenirea din stivă dă 123 → 321123.',
    explanationEn: 'Pre-order prints 321, post-order unwinding prints 123 → 321123.',
    trapNoteRo: 'Cel mai frecvent răspuns greșit este 321321 (uită că stiva se descarcă invers: LIFO)!',
    trapNoteEn: 'Most common mistake: 321321 (forgetting LIFO stack unwinding).',
  },
  {
    id: 'b05',
    track: 'bac_2027',
    topic: 'strings_arrays',
    difficulty: 2,
    questionType: 'mcq',
    examRefRo: 'Tipar BAC Sub. I.3',
    examRefEn: 'BAC Pattern Sub. I.3',
    titleRo: 'Prelucrare șir de caractere cu strchr / substr',
    titleEn: 'C-String Vowel Filter',
    promptRo: 'Ce se afișează pentru șirul s = "INFORMATICA"?',
    promptEn: 'What is printed for string s = "INFORMATICA"?',
    pseudocodeRo: `s ← "INFORMATICA"
k ← 0
┌pentru i ← 0, lungime(s)-1 execută
│  dacă s[i] ∈ "AEIOU" atunci k ← k + 1
└■
scrie k`,
    pseudocodeEn: `s ← "INFORMATICA"
k ← 0
for i ← 0 to len(s)-1 do
   if s[i] in "AEIOU" then k ← k + 1
print k`,
    cppCode: `char s[] = "INFORMATICA";
int k = 0;
for (int i = 0; s[i]; i++)
    if (strchr("AEIOU", s[i]) != NULL)
        k++;
cout << k;`,
    optionsRo: ['5', '4', '6', '11'],
    optionsEn: ['5', '4', '6', '11'],
    correctIndex: 0,
    traceSteps: [
      { step: 'Vocale', vars: 'I, O, A, I, A', noteRo: '5 vocale găsite', noteEn: '5 vowels matched' },
      { step: 'Consoane', vars: 'N, F, R, M, T, C', noteRo: '6 consoane ignorate', noteEn: '6 consonants skipped' },
    ],
    hintRo: 'Numără fiecare apariție a vocalelor (inclusiv cele care se repetă: I și A).',
    hintEn: 'Count every occurrence including repeats (I and A appear twice).',
    explanationRo: 'INFORMATICA are vocalele I, O, A, I, A → 5 apariții.',
    explanationEn: 'INFORMATICA contains vowels I, O, A, I, A → 5 occurrences.',
    trapNoteRo: 'Atenție: la BAC se cere frecvent numărul de apariții (5), nu de vocale distincte (3: A, I, O)!',
    trapNoteEn: 'Count total occurrences (5), not distinct vowels (3).',
  },
  {
    id: 'b06',
    track: 'bac_2027',
    topic: 'strings_arrays',
    difficulty: 2,
    questionType: 'mcq',
    examRefRo: 'Tipar BAC Sub. I.3 / II.3',
    examRefEn: 'BAC Pattern Sub. I.3 / II.3',
    titleRo: 'Matrice pătratică: condiția diagonalei secundare',
    titleEn: 'Matrix Anti-Diagonal Condition',
    promptRo: 'Pentru o matrice A cu n linii și n coloane (indexate 0..n-1), care condiție selectează strict elementele de SUB diagonala secundară?',
    promptEn: 'For an n×n matrix indexed 0..n-1, which condition selects elements STRICTLY BELOW the secondary diagonal?',
    pseudocodeRo: `// n = 4 (indici 0,1,2,3)
// Diag. secundară: (0,3), (1,2), (2,1), (3,0)`,
    pseudocodeEn: `// n = 4 (indices 0,1,2,3)
// Anti-diagonal: (0,3), (1,2), (2,1), (3,0)`,
    cppCode: `for (int i = 0; i < n; i++)
    for (int j = 0; j < n; j++)
        if (/* CONDIȚIE */) cout << a[i][j] << " ";`,
    optionsRo: [
      'i + j > n - 1',
      'i + j < n - 1',
      'i + j == n - 1',
      'i > j',
    ],
    optionsEn: [
      'i + j > n - 1',
      'i + j < n - 1',
      'i + j == n - 1',
      'i > j',
    ],
    correctIndex: 0,
    traceSteps: [
      { step: 'Colț jos-dreapta', vars: 'i=n-1, j=n-1', noteRo: 'i+j = 2n-2 > n-1 ✓', noteEn: 'Bottom-right satisfies > n-1' },
      { step: 'Colț sus-stânga', vars: 'i=0, j=0', noteRo: 'i+j = 0 < n-1 ✗', noteEn: 'Top-left fails > n-1' },
    ],
    hintRo: 'Testează colțul din dreapta-jos (n-1, n-1): este sub diagonala secundară!',
    hintEn: 'Plug in bottom-right corner (n-1, n-1)!',
    explanationRo: 'Pe diagonala secundară (indexată de la 0) avem i + j = n - 1. Sub ea, i și j cresc, deci i + j > n - 1.',
    explanationEn: 'On the 0-indexed anti-diagonal, i+j = n-1; strictly below it, i+j > n-1.',
    trapNoteRo: 'Dacă matricea e indexată de la 1 la n, condiția devine i + j > n + 1! Verifică întotdeauna indexarea.',
    trapNoteEn: 'For 1-indexed matrices, the condition shifts to i + j > n + 1!',
  },
  {
    id: 'b07',
    track: 'bac_2027',
    topic: 'graphs_trees',
    difficulty: 2,
    questionType: 'mcq',
    examRefRo: 'Tipar BAC Sub. I.4',
    examRefEn: 'BAC Pattern Sub. I.4',
    titleRo: 'Număr maxim de muchii într-un graf neorientat neconex',
    titleEn: 'Max Edges in a Disconnected Graph',
    promptRo: 'Care este numărul MAXIM de muchii pe care le poate avea un graf neorientat simplu cu 8 noduri care NU este conex?',
    promptEn: 'What is the MAXIMUM number of edges in a simple undirected graph with 8 vertices that is NOT connected?',
    pseudocodeRo: `// n = 8 noduri
// Graf neorientat simplu (fără bucle, fără muchii duble)
// Condiție: cel puțin 2 componente conexe`,
    pseudocodeEn: `// n = 8 vertices
// Simple undirected graph
// Constraint: at least 2 connected components`,
    cppCode: `// Formula optimă: K_{n-1} + nod izolat
int maxEdges = (n - 1) * (n - 2) / 2;`,
    optionsRo: ['21', '28', '15', '18'],
    optionsEn: ['21', '28', '15', '18'],
    correctIndex: 0,
    traceSteps: [
      { step: 'Configurație optimă', vars: 'K₇ + 1 nod izolat', noteRo: 'Cât mai dezechilibrat', noteEn: 'Most unbalanced split' },
      { step: 'Calcul', vars: '7 * 6 / 2 = 21', noteRo: 'K₈ ar avea 28 (conex)', noteEn: 'K₈ would have 28 (connected)' },
    ],
    hintRo: 'Maximizează muchiile punând 7 noduri într-o clică completă K₇ și 1 nod izolat.',
    hintEn: 'Put 7 vertices into a clique K₇ and leave 1 isolated vertex.',
    explanationRo: 'Un graf neconex cu n=8 noduri are maxim C(n-1, 2) = 7×6/2 = 21 muchii (K₇ + 1 nod izolat).',
    explanationEn: 'Max edges = C(7, 2) = 21 (a K₇ clique plus 1 isolated vertex).',
    trapNoteRo: 'Dacă împarți în două componente de 4 și 4 noduri obții doar 6+6=12 muchii — greșeală clasică!',
    trapNoteEn: 'Splitting 4+4 yields only 12 edges, far less than 7+1 = 21!',
  },
  {
    id: 'b08',
    track: 'bac_2027',
    topic: 'graphs_trees',
    difficulty: 2,
    questionType: 'mcq',
    examRefRo: 'Tipar BAC Sub. I.4',
    examRefEn: 'BAC Pattern Sub. I.4',
    titleRo: 'Vectorul de tăți al unui arbore cu rădăcină',
    titleEn: 'Parent Array Tree Analysis',
    promptRo: 'Fie vectorul de tăți tata = [3, 3, 0, 1, 1, 3, 4] (noduri 1..7, rădăcina este 3). Câte frunze are arborele?',
    promptEn: 'Given parent array parent = [3, 3, 0, 1, 1, 3, 4] (nodes 1..7, root is 3), how many leaf nodes are in this tree?',
    pseudocodeRo: `// nod:   1  2  3  4  5  6  7
// tata:  3  3  0  1  1  3  4
// Rădăcina: nodul 3 (tata[3] = 0)`,
    pseudocodeEn: `// node:   1  2  3  4  5  6  7
// parent: 3  3  0  1  1  3  4
// Root: node 3 (parent = 0)`,
    cppCode: `int t[8] = {0, 3, 3, 0, 1, 1, 3, 4}; // 1-indexed`,
    optionsRo: ['4', '3', '5', '2'],
    optionsEn: ['4', '3', '5', '2'],
    correctIndex: 0,
    traceSteps: [
      { step: 'Noduri interne', vars: '{3, 1, 4}', noteRo: 'Apar ca valoare în t[]', noteEn: 'Appear as values in t[]' },
      { step: 'Frunze', vars: '{2, 5, 6, 7}', noteRo: 'Nu apar în t[] → 4 frunze', noteEn: 'Never appear in t[] → 4 leaves' },
    ],
    hintRo: 'Un nod este frunză exact dacă NU apare drept valoare (părinte) în vectorul t[1..7].',
    hintEn: 'A node is a leaf iff it never appears as a parent value in t[1..7].',
    explanationRo: 'Mulțimea părinților nenuli este {1, 3, 4}. Restul nodurilor {2, 5, 6, 7} nu au copii → 4 frunze!',
    explanationEn: 'Non-zero parents are {1, 3, 4}, leaving {2, 5, 6, 7} as the 4 leaves.',
    trapNoteRo: 'Verificați dacă rădăcina poate fi frunză (doar dacă arborele are un singur nod). Aici rădăcina 3 are copii {1,2,6}.',
    trapNoteEn: 'Remember the root is only a leaf if n = 1.',
  },
  {
    id: 'b09',
    track: 'bac_2027',
    topic: 'backtracking',
    difficulty: 2,
    questionType: 'mcq',
    examRefRo: 'Tipar BAC Sub. I.5',
    examRefEn: 'BAC Pattern Sub. I.5',
    titleRo: 'Ordine lexicografică la Backtracking',
    titleEn: 'Backtracking Lexicographical Successor',
    promptRo: 'Se generează în ordine lexicografică toate combinările de 5 elemente luate câte 3 din {1,2,3,4,5}. Ce soluție urmează IMEDIAT după (1, 4, 5)?',
    promptEn: 'Generating all 3-combinations of {1,2,3,4,5} in lexicographical order, what comes immediately after (1, 4, 5)?',
    pseudocodeRo: `// Combinări C(5, 3), strict crescătoare:
// (1,2,3), (1,2,4), (1,2,5), (1,3,4), (1,3,5), (1,4,5), ???`,
    pseudocodeEn: `// Combinations C(5, 3), strictly increasing:
// (1,2,3), (1,2,4), (1,2,5), (1,3,4), (1,3,5), (1,4,5), ???`,
    cppCode: `// x[1] < x[2] < x[3] <= 5
// După (1, 4, 5): x[3] și x[2] nu mai pot crește!`,
    optionsRo: ['(2, 3, 4)', '(2, 3, 5)', '(2, 4, 5)', '(1, 5, 6)'],
    optionsEn: ['(2, 3, 4)', '(2, 3, 5)', '(2, 4, 5)', '(1, 5, 6)'],
    correctIndex: 0,
    traceSteps: [
      { step: 'Nivel 3', vars: 'x[3]=5 (max)', noteRo: 'Nu mai poate crește, ne întoarcem', noteEn: 'Maxed out, backtrack' },
      { step: 'Nivel 2', vars: 'x[2]=4 (max pt loc 2)', noteRo: 'Pt că 4<x[3]≤5 nu are 2 locuri', noteEn: 'Cannot hold x[3]>5' },
      { step: 'Nivel 1', vars: 'x[1]=2', noteRo: 'Reset restul: (2, 3, 4)', noteEn: 'Refill minimal: (2, 3, 4)' },
    ],
    hintRo: 'Crește cel mai din dreapta element care încă permite completarea strict crescătoare până la 5.',
    hintEn: 'Increment the rightmost position that still leaves room up to 5.',
    explanationRo: 'După (1,4,5), nici x[3] nici x[2] nu mai pot crește, deci x[1] devine 2 și completăm minim: (2, 3, 4).',
    explanationEn: 'x[3] and x[2] are maxed out, so x[1] increments to 2 and remaining slots reset minimally: (2, 3, 4).',
    trapNoteRo: 'Total combinări C(5,3) = 10. Primele 6 încep cu 1, următoarele 3 cu 2, ultima cu 3.',
    trapNoteEn: 'C(5,3) = 10 total: 6 start with 1, 3 with 2, 1 with 3.',
  },
  {
    id: 'b10',
    track: 'bac_2027',
    topic: 'backtracking',
    difficulty: 3,
    questionType: 'mcq',
    examRefRo: 'Predicție BAC 2027 Sub. I.5',
    examRefEn: 'BAC 2027 Prediction Sub. I.5',
    titleRo: 'Numărul de soluții Backtracking cu restricție',
    titleEn: 'Restricted Backtracking Count',
    promptRo: 'Câte permutări ale mulțimii {1, 2, 3, 4} au elementul 1 pe prima poziție SAU elementul 4 pe ultima poziție?',
    promptEn: 'How many permutations of {1, 2, 3, 4} have 1 in the first position OR 4 in the last position?',
    pseudocodeRo: `// Principiul includerii și excluderii:
// |A ∪ B| = |A| + |B| - |A ∩ B|`,
    pseudocodeEn: `// Inclusion-Exclusion Principle:
// |A ∪ B| = |A| + |B| - |A ∩ B|`,
    cppCode: `// A: p[0] == 1  -> 3! = 6
// B: p[3] == 4  -> 3! = 6
// A∩B: p[0]==1 && p[3]==4 -> 2! = 2`,
    optionsRo: ['10', '12', '8', '14'],
    optionsEn: ['10', '12', '8', '14'],
    correctIndex: 0,
    traceSteps: [
      { step: '|A|', vars: '3! = 6', noteRo: '1 fixat pe prima poziție', noteEn: '1 fixed at start' },
      { step: '|B|', vars: '3! = 6', noteRo: '4 fixat pe ultima poziție', noteEn: '4 fixed at end' },
      { step: '|A∩B|', vars: '2! = 2', noteRo: 'Scădem cele numărate de două ori', noteEn: 'Subtract overlap' },
      { step: 'Total', vars: '6 + 6 - 2 = 10', noteRo: 'Răspuns final: 10', noteEn: 'Final answer: 10' },
    ],
    hintRo: 'Aplică Principiul Includerii și Excluderii: |A ∪ B| = |A| + |B| - |A ∩ B|.',
    hintEn: 'Apply Inclusion-Exclusion: |A ∪ B| = |A| + |B| - |A ∩ B|.',
    explanationRo: '6 permutări încep cu 1, 6 se termină cu 4, dar 2 dintre ele (1234 și 1324) au ambele proprietăți. 6 + 6 - 2 = 10.',
    explanationEn: '6 + 6 - 2 = 10 (1234 and 1324 were counted twice).',
    trapNoteRo: 'NU răspunde 12! „SAU” matematic include și intersecția (pe care trebuie să o scazi o dată).',
    trapNoteEn: 'Don’t forget to subtract the 2 overlapping permutations.',
  },

  // =========================================================================
  // TRACK 3: OJI 2027 (GIMNAZIU & LICEU — BITWISE, MATH, COMPLEXITY, GRAPHS)
  // =========================================================================
  {
    id: 'o01',
    track: 'oji_2027',
    topic: 'bitwise_nt',
    difficulty: 2,
    questionType: 'output',
    examRefRo: 'Tipar OJI Liceu',
    examRefEn: 'OJI High School Pattern',
    titleRo: 'Operatori pe biți: XOR și shift stânga',
    titleEn: 'Bitwise XOR & Left Shift',
    promptRo: 'Ce valoare afișează codul C++ pentru a = 5, b = 3?',
    promptEn: 'What does the C++ code print for a = 5, b = 3?',
    inputSample: '5 3',
    pseudocodeRo: `// În binar:
// 5 = 0101₂
// 3 = 0011₂
// Calculăm: (a XOR b) + (b << 1)`,
    pseudocodeEn: `// In binary:
// 5 = 0101₂
// 3 = 0011₂
// Compute: (a XOR b) + (b << 1)`,
    cppCode: `int a = 5, b = 3;
cout << ((a ^ b) + (b << 1));`,
    acceptedOutputs: ['12'],
    outputPlaceholderRo: 'Ex: 12',
    outputPlaceholderEn: 'Ex: 12',
    traceSteps: [
      { step: 'a ^ b', vars: '0101 ^ 0011 = 0110₂', noteRo: '6 în baza 10', noteEn: '6 in decimal' },
      { step: 'b << 1', vars: '0011 << 1 = 0110₂', noteRo: 'Înmulțire cu 2 → 6', noteEn: 'Multiply by 2 → 6' },
      { step: 'Suma', vars: '6 + 6 = 12', noteRo: 'Rezultat final: 12', noteEn: 'Final result: 12' },
    ],
    hintRo: 'Operatorul ^ este XOR pe biți, iar << 1 înmulțește cu 2.',
    hintEn: '^ is bitwise XOR; << 1 multiplies by 2.',
    explanationRo: '5 ^ 3 = 0101₂ ^ 0011₂ = 0110₂ = 6. 3 << 1 = 6. Total: 6 + 6 = 12.',
    explanationEn: '5 ^ 3 = 6 and 3 << 1 = 6, so 6 + 6 = 12.',
    trapNoteRo: 'Atenție la prioritate în C++: operatorul `+` are prioritate mai MARE decât `^` și `<<`! Pune mereu paranteze.',
    trapNoteEn: 'In C++, `+` binds tighter than `^` and `<<` — always wrap bitwise ops in parentheses!',
  },
  {
    id: 'o02',
    track: 'oji_2027',
    topic: 'bitwise_nt',
    difficulty: 2,
    questionType: 'mcq',
    examRefRo: 'Tipar OJI / ONI',
    examRefEn: 'OJI / ONI Pattern',
    titleRo: 'Trucul Brian Kernighan: n & (n - 1)',
    titleEn: 'Brian Kernighan Bit Trick',
    promptRo: 'Pentru un întreg pozitiv n > 0, ce testează expresia (n & (n - 1)) == 0 ?',
    promptEn: 'For any positive integer n > 0, what does (n & (n - 1)) == 0 test?',
    pseudocodeRo: `// Exemple:
// n = 8 (1000₂), n-1 = 7 (0111₂) -> 1000 & 0111 = 0
// n = 6 (0110₂), n-1 = 5 (0101₂) -> 0110 & 0101 = 0100 ≠ 0`,
    pseudocodeEn: `// Examples:
// n = 8 (1000₂), n-1 = 7 (0111₂) -> 0
// n = 6 (0110₂), n-1 = 5 (0101₂) -> 4 ≠ 0`,
    cppCode: `bool ok = (n > 0) && ((n & (n - 1)) == 0);`,
    optionsRo: [
      'Dacă n este o putere exactă a lui 2 (1, 2, 4, 8, ...)',
      'Dacă n este număr prim',
      'Dacă n este pătrat perfect',
      'Dacă n este par',
    ],
    optionsEn: [
      'Whether n is an exact power of 2 (1, 2, 4, 8, ...)',
      'Whether n is a prime number',
      'Whether n is a perfect square',
      'Whether n is even',
    ],
    correctIndex: 0,
    traceSteps: [
      { step: 'n & (n-1)', vars: 'Șterge cel mai din dreapta bit 1', noteRo: 'LSB set bit cleared', noteEn: 'Clears lowest set bit' },
      { step: '== 0', vars: 'Avea un singur bit 1', noteRo: 'Exact 2ᵏ!', noteEn: 'Exactly 2ᵏ!' },
    ],
    hintRo: 'Operația n & (n - 1) stinge exact cel mai nesemnificativ bit egal cu 1.',
    hintEn: 'n & (n - 1) clears the lowest set bit of n.',
    explanationRo: 'Un număr n > 0 este putere a lui 2 dacă și numai dacă are un singur bit 1 în baza 2 — stingerea lui lasă 0.',
    explanationEn: 'A positive integer is a power of 2 iff it has exactly one 1-bit in binary.',
    trapNoteRo: 'Pentru n = 0 expresia dă tot 0, de aceea verificăm mereu `n > 0` înainte!',
    trapNoteEn: 'Edge case: 0 also evaluates to 0, so always guard with `n > 0`.',
  },
  {
    id: 'o03',
    track: 'oji_2027',
    topic: 'bitwise_nt',
    difficulty: 2,
    questionType: 'output',
    examRefRo: 'Tipar OJI — Exponențiere Rapidă',
    examRefEn: 'OJI Pattern — Fast Power',
    titleRo: 'Exponențiere logaritmică modulo m',
    titleEn: 'Binary Exponentiation Mod m',
    promptRo: 'Ce afișează algoritmul pentru a = 3, b = 5, m = 10?',
    promptEn: 'What does the algorithm print for a = 3, b = 5, m = 10?',
    inputSample: '3 5 10',
    pseudocodeRo: `r ← 1; a ← a % m
┌cât timp b > 0 execută
│  dacă b % 2 = 1 atunci r ← (r * a) % m
│  a ← (a * a) % m
│  b ← [b / 2]
└■
scrie r`,
    pseudocodeEn: `r ← 1; a ← a % m
while b > 0 do
   if b % 2 = 1 then r ← (r * a) % m
   a ← (a * a) % m
   b ← [b / 2]
print r`,
    cppCode: `int a = 3, b = 5, m = 10, r = 1;
a %= m;
while (b > 0) {
    if (b & 1) r = (r * a) % m;
    a = (a * a) % m;
    b >>= 1;
}
cout << r;`,
    acceptedOutputs: ['3'],
    outputPlaceholderRo: 'Ex: 3',
    outputPlaceholderEn: 'Ex: 3',
    traceSteps: [
      { step: 'b=5 (imp)', vars: 'r=3, a=9, b=2', noteRo: '3¹ = 3 mod 10', noteEn: '3¹ = 3 mod 10' },
      { step: 'b=2 (par)', vars: 'r=3, a=81%10=1, b=1', noteRo: 'a devine 3⁴ ≡ 1 mod 10', noteEn: 'a becomes 3⁴ ≡ 1' },
      { step: 'b=1 (imp)', vars: 'r=3*1=3, a=1, b=0', noteRo: 'Final: 3⁵ = 243 ≡ 3', noteEn: 'Final: 243 ≡ 3' },
    ],
    hintRo: '3⁵ = 243. Care este ultima cifră a lui 243?',
    hintEn: '3⁵ = 243. What is 243 mod 10?',
    explanationRo: 'Algoritmul calculează rapid aᵇ mod m în O(log b): 3⁵ mod 10 = 243 mod 10 = 3.',
    explanationEn: 'Computes aᵇ mod m in O(log b): 3⁵ mod 10 = 3.',
    trapNoteRo: 'La OJI folosește `1LL * r * a % m` pentru a evita overflow-ul la înmulțirea modulo 10⁹+7!',
    trapNoteEn: 'At OJI, cast to `1LL` before multiplying modulo 10⁹+7 to prevent 32-bit overflow!',
  },
  {
    id: 'o04',
    track: 'oji_2027',
    topic: 'complexity',
    difficulty: 2,
    questionType: 'mcq',
    examRefRo: 'Tipar OJI Liceu / Admitere',
    examRefEn: 'OJI / Admission Pattern',
    titleRo: 'Complexitatea unei bucle interioare logaritmice',
    titleEn: 'Logarithmic Inner Loop Complexity',
    promptRo: 'Care este complexitatea temporală exactă (Big-O) pentru secvența următoare?',
    promptEn: 'What is the exact Big-O time complexity of this loop?',
    pseudocodeRo: `pentru i ← 1, n execută
   j ← 1
   cât timp j ≤ i execută
      cnt ← cnt + 1
      j ← j * 2`,
    pseudocodeEn: `for i ← 1 to n do
   j ← 1
   while j ≤ i do
      cnt ← cnt + 1
      j ← j * 2`,
    cppCode: `for (int i = 1; i <= n; i++)
    for (int j = 1; j <= i; j *= 2)
        cnt++;`,
    optionsRo: ['O(n log n)', 'O(n²)', 'O(n)', 'O(log² n)'],
    optionsEn: ['O(n log n)', 'O(n²)', 'O(n)', 'O(log² n)'],
    correctIndex: 0,
    traceSteps: [
      { step: 'Inner loop', vars: 'j = 1, 2, 4, ..., ≤ i', noteRo: '≈ ⌊log₂(i)⌋ + 1 pași', noteEn: '≈ log₂(i) steps' },
      { step: 'Sumă', vars: '∑ log₂(i) = log₂(n!)', noteRo: 'Stirling → Θ(n log n)', noteEn: 'Stirling → Θ(n log n)' },
    ],
    hintRo: 'De câte ori se dublează j până depășește i?',
    hintEn: 'How many doublings of j before exceeding i?',
    explanationRo: 'Bucla interioară execută Θ(log i) pași, iar suma după i=1..n este log(n!) = Θ(n log n).',
    explanationEn: 'Inner loop runs Θ(log i) times; summed over 1..n gives log(n!) = Θ(n log n).',
    trapNoteRo: 'Faptul că există două bucle imbricate NU înseamnă automat O(n²)!',
    trapNoteEn: 'Two nested loops do not automatically mean O(n²)!',
  },
  {
    id: 'o05',
    track: 'oji_2027',
    topic: 'complexity',
    difficulty: 3,
    questionType: 'mcq',
    examRefRo: 'Capcană OJI — Seria Armonică',
    examRefEn: 'OJI Classic — Harmonic Series',
    titleRo: 'Complexitatea buclei cu pas j += i (Ciur / Divizori)',
    titleEn: 'Harmonic Series Loop Complexity',
    promptRo: 'Ce complexitate are secvența care numără multiplii fiecărui i ≤ n?',
    promptEn: 'What is the time complexity of iterating over all multiples j += i up to n?',
    pseudocodeRo: `pentru i ← 1, n execută
   pentru j ← i, n pas i execută
      divCount[j] ← divCount[j] + 1`,
    pseudocodeEn: `for i ← 1 to n do
   for j ← i to n step i do
      divCount[j] ← divCount[j] + 1`,
    cppCode: `for (int i = 1; i <= n; i++)
    for (int j = i; j <= n; j += i)
        divCount[j]++;`,
    optionsRo: ['O(n log n)', 'O(n²)', 'O(n √n)', 'O(n)'],
    optionsEn: ['O(n log n)', 'O(n²)', 'O(n √n)', 'O(n)'],
    correctIndex: 0,
    traceSteps: [
      { step: 'Pași / i', vars: 'n/1 + n/2 + n/3 + ... + n/n', noteRo: 'n · Hₙ', noteEn: 'n · Hₙ' },
      { step: 'Seria armonică', vars: 'Hₙ ≈ ln(n) + γ', noteRo: 'Total: Θ(n log n)', noteEn: 'Total: Θ(n log n)' },
    ],
    hintRo: 'Scoate factor comun pe n: n · (1 + 1/2 + 1/3 + ... + 1/n).',
    hintEn: 'Factor out n: n · (1 + 1/2 + 1/3 + ... + 1/n).',
    explanationRo: 'Suma armonică 1 + 1/2 + ... + 1/n ≈ ln(n), deci întreaga dublă buclă rulează în O(n log n) — intră lejer în 0.2s pentru n = 10⁶!',
    explanationEn: 'The harmonic sum grows as ln(n), giving Θ(n log n) total runtime.',
    trapNoteRo: 'Același truc stă în spatele Ciurului lui Eratostene: O(n log log n)!',
    trapNoteEn: 'Restricting i to primes reduces this to the Sieve: O(n log log n).',
  },
  {
    id: 'o06',
    track: 'oji_2027',
    topic: 'recursion',
    difficulty: 3,
    questionType: 'output',
    examRefRo: 'Tipar OJI Gimnaziu & Liceu',
    examRefEn: 'OJI Middle & High School',
    titleRo: 'Număr total de apeluri recursive (Arbore Fibonacci)',
    titleEn: 'Fibonacci Call Count',
    promptRo: 'De câte ori se apelează în total funcția fib (inclusiv apelul inițial) pentru fib(4)?',
    promptEn: 'How many total calls to fib (including the initial call) occur for fib(4)?',
    pseudocodeRo: `funcție fib(n):
  apeluri ← apeluri + 1
  dacă n ≤ 1 atunci returnează n
  returnează fib(n - 1) + fib(n - 2)`,
    pseudocodeEn: `function fib(n):
  calls ← calls + 1
  if n ≤ 1 then return n
  return fib(n - 1) + fib(n - 2)`,
    cppCode: `int calls = 0;
int fib(int n) {
    calls++;
    if (n <= 1) return n;
    return fib(n - 1) + fib(n - 2);
}`,
    acceptedOutputs: ['9'],
    outputPlaceholderRo: 'Ex: 9',
    outputPlaceholderEn: 'Ex: 9',
    traceSteps: [
      { step: 'c(0), c(1)', vars: '1, 1', noteRo: 'Cazuri de bază', noteEn: 'Base cases' },
      { step: 'c(2)', vars: '1 + c(1) + c(0) = 3', noteRo: 'fib(2) face 3 apeluri', noteEn: '3 calls' },
      { step: 'c(3)', vars: '1 + c(2) + c(1) = 5', noteRo: 'fib(3) face 5 apeluri', noteEn: '5 calls' },
      { step: 'c(4)', vars: '1 + c(3) + c(2) = 9', noteRo: 'Total: 9 apeluri!', noteEn: 'Total: 9 calls!' },
    ],
    hintRo: 'Recurența numărului de apeluri este C(n) = 1 + C(n-1) + C(n-2).',
    hintEn: 'The call-count recurrence is C(n) = 1 + C(n-1) + C(n-2).',
    explanationRo: 'C(0)=1, C(1)=1, C(2)=3, C(3)=5, C(4)=9. Fără memoizare, fib crește exponențial O(φⁿ)!',
    explanationEn: 'C(4) = 1 + 5 + 3 = 9 calls; without memoization it grows exponentially.',
    trapNoteRo: 'De la n = 45 în sus, fib recursiv simplu ia peste 5 secunde — folosește programare dinamică sau memoizare!',
    trapNoteEn: 'Above n ≈ 45, naive recursive Fibonacci times out at OJI.',
  },
  {
    id: 'o07',
    track: 'oji_2027',
    topic: 'strings_arrays',
    difficulty: 2,
    questionType: 'mcq',
    examRefRo: 'Tipar OJI Clasa a IX–X-a',
    examRefEn: 'OJI Grade 9–10 Pattern',
    titleRo: 'Sume parțiale (Prefix Sums) în O(1)',
    titleEn: 'Prefix Sum Range Query',
    promptRo: 'Fie a = [0, 3, 5, 2, 7, 4] (1-indexat) și s[i] = s[i-1] + a[i]. Care este formula și valoarea sumei pe intervalul [2, 4]?',
    promptEn: 'Given 1-indexed a = [0, 3, 5, 2, 7, 4] and prefix sums s[i] = s[i-1] + a[i], what is the formula and value for sum(2..4)?',
    pseudocodeRo: `// a[1..5] = {3, 5, 2, 7, 4}
// s[0..5] = {0, 3, 8, 10, 17, 21}`,
    pseudocodeEn: `// a[1..5] = {3, 5, 2, 7, 4}
// s[0..5] = {0, 3, 8, 10, 17, 21}`,
    cppCode: `int sumLR = s[4] - s[1]; // s[r] - s[l - 1]`,
    optionsRo: [
      's[4] - s[1] = 17 - 3 = 14',
      's[4] - s[2] = 17 - 8 = 9',
      's[3] - s[1] = 10 - 3 = 7',
      's[5] - s[2] = 21 - 8 = 13',
    ],
    optionsEn: [
      's[4] - s[1] = 17 - 3 = 14',
      's[4] - s[2] = 17 - 8 = 9',
      's[3] - s[1] = 10 - 3 = 7',
      's[5] - s[2] = 21 - 8 = 13',
    ],
    correctIndex: 0,
    traceSteps: [
      { step: 'Verificare directă', vars: 'a[2]+a[3]+a[4] = 5+2+7 = 14', noteRo: 'Valoarea corectă: 14', noteEn: 'Direct sum: 14' },
      { step: 'Prefix sum', vars: 's[4] - s[2-1] = 17 - 3 = 14', noteRo: 'Timp O(1) pe interogare!', noteEn: 'O(1) per query!' },
    ],
    hintRo: 'Ca să îl păstrezi și pe a[l], scazi s[l - 1], NU s[l].',
    hintEn: 'Subtract s[l - 1], not s[l], to keep element a[l].',
    explanationRo: 'Suma pe [l, r] este s[r] - s[l-1]. Pentru [2, 4]: s[4] - s[1] = 17 - 3 = 14 (= 5+2+7).',
    explanationEn: 'Range sum [l, r] = s[r] - s[l-1] = 17 - 3 = 14.',
    trapNoteRo: 'Eroare classică off-by-one: `s[r] - s[l]` îl exclude pe a[l]!',
    trapNoteEn: 'Classic off-by-one bug: `s[r] - s[l]` drops a[l].',
  },
  {
    id: 'o08',
    track: 'oji_2027',
    topic: 'graphs_trees',
    difficulty: 3,
    questionType: 'mcq',
    examRefRo: 'Tipar OJI Clasa a XI-a',
    examRefEn: 'OJI Grade 11 Pattern',
    titleRo: 'Sortare topologică și DAG',
    titleEn: 'Topological Sort & DAGs',
    promptRo: 'Pentru care categorie de grafuri există întotdeauna cel puțin o sortare topologică validă?',
    promptEn: 'For which class of graphs does a valid topological ordering always exist?',
    pseudocodeRo: `// Sortare topologică: pentru orice arc u → v,
// nodul u apare ÎNAINTEA lui v în ordonare.`,
    pseudocodeEn: `// Topological sort: for every edge u → v,
// vertex u appears BEFORE v in the linear order.`,
    cppCode: `// Algoritmul lui Kahn: O(V + E) cu coadă de grad intern 0`,
    optionsRo: [
      'Graf orientat aciclic (DAG)',
      'Orice graf neorientat conex',
      'Orice graf orientat tare conex cu ≥ 2 noduri',
      'Orice graf complet Kₙ',
    ],
    optionsEn: [
      'Directed Acyclic Graph (DAG)',
      'Any connected undirected graph',
      'Any strongly connected directed graph (n ≥ 2)',
      'Any complete graph Kₙ',
    ],
    correctIndex: 0,
    traceSteps: [
      { step: 'Dacă există ciclu', vars: 'u → v → ... → u', noteRo: 'Imposibil să pui u înaintea lui u', noteEn: 'Contradiction in ordering' },
      { step: 'DAG', vars: 'Fără cicluri orientate', noteRo: 'Are mereu un nod cu indegree 0', noteEn: 'Always has a zero-indegree node' },
    ],
    hintRo: 'Întreabă-te: dacă există un ciclu A → B → A, poate apărea A înaintea lui B și B înaintea lui A?',
    hintEn: 'Can A precede B and B precede A simultaneously?',
    explanationRo: 'Sortarea topologică există dacă și numai dacă graful este orientat și NU are cicluri (DAG). Se calculează în O(V + E) cu Kahn sau DFS.',
    explanationEn: 'A topological order exists iff the directed graph contains no cycles (DAG).',
    trapNoteRo: 'Un graf tare conex cu n ≥ 2 noduri conține obligatoriu cel puțin un ciclu, deci NU admite sortare topologică!',
    trapNoteEn: 'A strongly connected digraph with ≥ 2 nodes necessarily contains a cycle.',
  },
  {
    id: 'o09',
    track: 'oji_2027',
    topic: 'bitwise_nt',
    difficulty: 3,
    questionType: 'output',
    examRefRo: 'Tipar OJI Teoria Numerelor',
    examRefEn: 'OJI Number Theory Pattern',
    titleRo: 'Indicatorul lui Euler φ(12)',
    titleEn: 'Euler Totient Function φ(12)',
    promptRo: 'Ce număr afișează algoritmul pentru n = 12?',
    promptEn: 'What number does the algorithm print for n = 12?',
    inputSample: '12',
    pseudocodeRo: `citește n
res ← n; d ← 2
┌cât timp d * d ≤ n execută
│  ┌dacă n % d = 0 atunci
│  │  cât timp n % d = 0 execută n ← [n / d]
│  │  res ← res - [res / d]
│  └■
│  d ← d + 1
└■
dacă n > 1 atunci res ← res - [res / n]
scrie res`,
    pseudocodeEn: `read n
res ← n; d ← 2
while d * d ≤ n do
   if n % d = 0 then
      while n % d = 0 do n ← [n / d]
      res ← res - [res / d]
   d ← d + 1
if n > 1 then res ← res - [res / n]
print res`,
    cppCode: `int n = 12, res = n;
for (int d = 2; d * d <= n; d++) {
    if (n % d == 0) {
        while (n % d == 0) n /= d;
        res -= res / d;
    }
}
if (n > 1) res -= res / n;
cout << res;`,
    acceptedOutputs: ['4'],
    outputPlaceholderRo: 'Ex: 4',
    outputPlaceholderEn: 'Ex: 4',
    traceSteps: [
      { step: 'd=2', vars: 'n: 12→6→3, res: 12-6=6', noteRo: 'Scoate factorul prim 2', noteEn: 'Eliminates factor 2' },
      { step: 'Loop end', vars: 'd=3, 3*3=9 > 3', noteRo: 'Rămâne n = 3 > 1', noteEn: 'Remaining prime n = 3' },
      { step: 'Final', vars: 'res = 6 - 6/3 = 4', noteRo: 'φ(12) = 4 ({1,5,7,11})', noteEn: 'φ(12) = 4 ({1,5,7,11})' },
    ],
    hintRo: 'Numără câte numere din {1, 2, ..., 12} sunt prime între ele cu 12 (CMMDC = 1).',
    hintEn: 'Count integers in {1..12} coprime with 12.',
    explanationRo: 'Algoritmul calculează φ(n) — indicatorul lui Euler. Numerele prime cu 12 din [1..12] sunt 1, 5, 7, 11 → 4.',
    explanationEn: 'Computes Euler’s totient φ(12) = |{1, 5, 7, 11}| = 4.',
    trapNoteRo: 'NU uita ultimul `if (n > 1)` — dacă n are un factor prim > √n (aici 3!), altfel îl pierzi!',
    trapNoteEn: 'Don’t forget the trailing `if (n > 1)` for any prime factor > √n.',
  },
  {
    id: 'o10',
    track: 'oji_2027',
    topic: 'complexity',
    difficulty: 3,
    questionType: 'mcq',
    examRefRo: 'Strategie OJI 2027 (Limită Timp)',
    examRefEn: 'OJI 2027 Time Limit Strategy',
    titleRo: 'Alegerea algoritmului pentru N = 200.000 și TL = 0.5s',
    titleEn: 'Picking Complexity for N = 200,000, TL = 0.5s',
    promptRo: 'La OJI ai N = 200.000 și limita de timp 0.5 secunde (~10⁸ operații C++). Ce complexitate ia garantat 100 de puncte fără TLE?',
    promptEn: 'At OJI with N = 200,000 and 0.5s time limit (~10⁸ C++ ops), which complexity safely passes without TLE?',
    pseudocodeRo: `// N = 2 × 10⁵
// O(N²)        ≈ 4 × 10¹⁰  (TLE!)
// O(N √N)      ≈ 9 × 10⁷   (La limită!)
// O(N log₂ N)  ≈ 3.6 × 10⁶ (Instant!)`,
    pseudocodeEn: `// N = 2 × 10⁵
// O(N²)        ≈ 4 × 10¹⁰  (TLE!)
// O(N √N)      ≈ 9 × 10⁷   (Borderline!)
// O(N log₂ N)  ≈ 3.6 × 10⁶ (Instant!)`,
    cppCode: `// Sortare + Doi Pointeri / Căutare Binară / Fenwick / Segment Tree`,
    optionsRo: [
      'O(N log N) (~3,6 milioane operații)',
      'O(N²) (~40 miliarde operații)',
      'O(N² / 2) (~20 miliarde operații)',
      'O(2ᴺ) (exponențial)',
    ],
    optionsEn: [
      'O(N log N) (~3.6 million operations)',
      'O(N²) (~40 billion operations)',
      'O(N² / 2) (~20 billion operations)',
      'O(2ᴺ) (exponential)',
    ],
    correctIndex: 0,
    traceSteps: [
      { step: 'N log₂ N', vars: '200000 * 18 ≈ 3.6×10⁶', noteRo: 'Rulează în ~0.03s în C++!', noteEn: 'Runs in ~0.03s!' },
      { step: 'N²', vars: '4×10¹⁰ operații', noteRo: 'Depășește limita de 400×!', noteEn: '400× over budget!' },
    ],
    hintRo: 'log₂(200.000) ≈ 18. Înmulțește 200.000 × 18!',
    hintEn: 'log₂(200,000) ≈ 18.',
    explanationRo: 'O(N log N) execută ~3.6×10⁶ operații, de ~25× sub bugetul de 0.5s — alegerea standard pentru 100p la N = 2×10⁵.',
    explanationEn: 'O(N log N) runs in ~3.6×10⁶ operations — well within a 0.5s C++ time limit.',
    trapNoteRo: 'O(N² / 2) rămâne tot O(N²) și ia sigur TLE la N = 200.000!',
    trapNoteEn: 'Halving a quadratic loop (N²/2) is still O(N²) and TLEs.',
  },
];

// --- Quick Sanity Fix Note ---
// We will immediately run an automated Node/TS check script on p07 (inverse input)
// and b03 (f(2027) options) right after creating this file and patch anything needed!
