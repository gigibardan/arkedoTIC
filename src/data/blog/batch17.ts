import { BlogArticle } from './types';

export const BLOG_BATCH_17: BlogArticle[] = [
  {
    id: 'bac-oji-2027-grile-informatica-pseudocod-cpp-rezolvate',
    category: 'cpp-algorithms',
    gradeTagRo: 'BAC & OJI 2027 · Grile, Pseudocod & C++20 Rezolvate',
    gradeTagEn: 'BAC & OJI 2027 · Solved Grids, Pseudocode & C++20',
    publishedAt: '2026-12-19',
    updatedAt: '2026-12-19',
    featured: true,
    ogImage: '/assets/og-blog-bac-oji-2027.jpg',
    ro: {
      slug: 'bac-oji-2027-grile-informatica-pseudocod-cpp-rezolvate',
      title: 'OJI & BAC Informatică 2027: Calendar Oficial, Grile Rezolvate, „Ce Afișează Algoritmul” (Pseudocod & C++) & Plan de Pregătire',
      metaTitle: 'BAC & OJI Info 2027: Grile, Pseudocod & C++ Rezolvate | ArkyEdu',
      metaDescription: 'Calendar oficial OJI (13–14 martie), Simulare BAC (24 martie) și BAC Info (17 iunie 2027). Metodă pas cu pas pentru grile, pseudocod, capcane C++ și simulator gratuit.',
      keywords: 'bac informatica 2027, simulare bac 24 martie 2027 informatica, oji 2027 calendar, grile informatica bac rezolvate, ce afiseaza algoritmul pseudocod, subiecte informatica c++ rezolvate, bac subiectul 1 grile, bac subiectul 2 pseudocod, capcane recursivitate backtracking grafuri, vector de tati frunze, complexitate o n log n oji, predictor bac oji arkyedu',
      breadcrumbLabel: 'Ghid BAC & OJI 2027',
      categoryLabel: 'C++ & Algoritmi',
      readTime: '16 min citire',
      tldrTitle: 'Răspuns Rapid (TL;DR — Citabil Instant)',
      tldr: 'În 2027, probele cheie la Informatică în România sunt: OJI (13 martie liceu, 14 martie gimnaziu), Simulare BAC Informatică (24 martie 2027), ONI (6–16 aprilie 2027) și BAC Informatică Proba E.d (17 iunie 2027). La BAC, nota pornește de la 10 puncte din oficiu și combină Subiectul I (grile: expresii C++, recursivitate, șiruri/matrici, grafuri/arbori, backtracking), Subiectul II (analiza unui algoritm în pseudocod „ce afișează algoritmul”, deducție inversă, transcriere C++ și echivalență bucle) și Subiectul III (proiectare algoritmi eficienți). Metoda sigură de punctaj maxim este tabelul de evoluție a variabilelor (dry-run), testarea valorilor limită (0, numere impare, indexare 0 vs 1) și antrenamentul direct pe simulatorul gratuit ArkyEdu (/arcade/bac-oji-2027-predictor/).',
      intro: 'Între ianuarie și iunie, căutările elevilor pentru „grile informatică”, „ce afișează algoritmul”, „subiecte C++ pseudocod rezolvate” și „calendar simulare BAC / OJI 2027” ating vârful anului. Acest ghid complet reunește calendarul oficial verificat 2027, structura exactă a subiectelor, 5 tipare rezolvate pas cu pas cu tabele de execuție (după modelele BAC 2022–2026 și predicții 2027), cele mai scumpe capcane din bara de corectare și un plan concret de pregătire pe 8 săptămâni — sincronizat direct cu simulatorul interactiv OJI / BAC 2027: Predictor C++ & Pseudocod.',
      sections: [
        {
          id: 'calendar-oficial-bac-simulare-oji-2027',
          heading: '1. Calendarul Oficial 2027: OJI, Simulare BAC, ONI & Bacalaureat Informatică',
          paragraphs: [
            'Pentru a-ți organiza eficient pregătirea în perioada ianuarie–iunie 2027, fixează-ți din start cele 4 borne oficiale publicate conform calendarului Ministerului Educației și SEPI. Observă că între OJI (13–14 martie) și Simularea BAC (24 martie) sunt doar 10 zile, iar apoi mai ai aproape 12 săptămâni până la examenul scris din 17 iunie 2027.'
          ],
          table: {
            caption: 'Date oficiale cheie Informatică 2027 (România)',
            headers: ['Competiție / Examen', 'Data oficială 2027', 'Proba / Observații esențiale'],
            rows: [
              ['OJI 2027 — Etapa Județeană (Liceu)', '13 martie 2027', 'Probleme de algoritmică C++ (surse evaluate cu teste automate și limite de timp).'],
              ['OJI 2027 — Etapa Județeană (Gimnaziu)', '14 martie 2027', 'Clasele V–VIII: implementare, teoria numerelor, simulări și căutare.'],
              ['Simulare BAC 2027 — Informatică', '24 martie 2027', 'Proba E.d (la alegere). Rezultatele simulării se afișează pe 9 aprilie 2027.'],
              ['ONI 2027 — Etapa Națională', '6–11 apr (liceu) / 13–16 apr (gimn.)', 'Organizată la București pentru elevii calificați de la etapa județeană.'],
              ['BAC 2027 — Competențe Digitale (Proba D)', '21–23 aprilie 2027', 'Word, Excel, PowerPoint, baze de date și rețele/Internet.'],
              ['BAC 2027 — Informatică (Proba E.d)', '17 iunie 2027', 'Proba scrisă finală (3 ore). Rezultate inițiale: 23 iunie; finale: 1 iulie 2027.']
            ]
          },
          callout: {
            title: 'SFAT DE TIMP PENTRU EXAMENUL DIN 17 IUNIE 2027',
            text: 'În cele 180 de minute ale probei scrise BAC, distribuția ideală este: 20–25 min pentru Subiectul I (grile + verificare dublă), 45–50 min pentru Subiectul II (pseudocod + transcriere curată C++), 80–90 min pentru Subiectul III (cu analiză de eficiență timp/memorie) și 15–20 min pentru recitirea integrală a foii.',
            variant: 'tip'
          }
        },
        {
          id: 'cum-rezolvi-ce-afiseaza-algoritmul-pseudocod',
          heading: '2. Metoda Sigură pentru „Ce afișează algoritmul” (BAC Subiectul II.1)',
          paragraphs: [
            'Subiectul al II-lea începe întotdeauna cu un algoritm scris în pseudocod (operații cu cifrele unui număr, divizori/factori primi, scăderi repetate sau bucle imbricate). Aproape toate punctele pierdute aici vin din calcule făcute „în minte” fără tabel de variabile.',
            'Exemplu clasic (rezolvat în simulatorul nostru la itemul p01): pentru n = 54321, algoritmul păstrează cifrele impare în ordinea inițială folosind multiplicatorul p ← 1 care crește cu *10 doar când c % 2 = 1.'
          ],
          codeBlock: {
            title: 'exemplu_bac_s2.cpp — Păstrarea cifrelor impare în ordine inițială (Tipar Sub. II.1)',
            language: 'cpp',
            code: `#include <iostream>
using namespace std;

int main() {
    int n, y = 0, p = 1;
    cin >> n;           // Ex: 54321
    while (n != 0) {
        int c = n % 10;
        if (c % 2 == 1) {
            y = y + c * p;
            p = p * 10;
        }
        n = n / 10;     // In pseudocod: n <- [n / 10]
    }
    cout << y;          // Afiseaza: 531 (NU 135!)
    return 0;
}`,
            caption: 'Tabel ciornă: (c=1 → y=1, p=10), (c=2 ignorat), (c=3 → y=31, p=100), (c=4 ignorat), (c=5 → y=531).'
          },
          bulletPoints: [
            'Subpunctul a (ce afișează algoritmul): desenează câte o coloană pentru fiecare variabilă (n, c, y, p) și notează fiecare modificare. Atenție: cifra 0 este PARĂ (0 % 2 == 0)!',
            'Subpunctul b (găsește valori de intrare): nu testa doar numere pare! De exemplu, dacă bucla face n ← [n / 2], atunci atât 40 (40→20→10) cât și 81 (81→40→20→10) trec prin exact 3 multipli de 10, pe când 80 trece prin 4!',
            'Subpunctul c (transcriere în C/C++): scrie #include <iostream>, using namespace std;, tipul corect pentru variabile (int) și citește/scrie exact cu cin / cout.',
            'Subpunctul d (echivalența structurilor repetitive): când înlocuiești un „cât timp” (while) cu un „execută ... până când” (do...while), adaugă OBLIGATORIU garda „dacă (condiția_inițială) atunci” ca să acoperi cazul în care bucla trebuie să execute 0 ori!'
          ]
        },
        {
          id: 'top-grile-si-capcane-subiectul-1-bac',
          heading: '3. Cele 5 Tipuri de Grile de la Subiectul I & Capcanele care Costă 4 Puncte',
          paragraphs: [
            'La Subiectul I (20 puncte, 5 grile × 4 puncte), o singură neatenție de semn sau prioritate te costă 0,40 puncte la nota finală. Tabelul de mai jos sintetizează exact cele 5 familii de întrebări întâlnite constant între 2022 și 2026 — și care au probabilitate maximă și în 2027.'
          ],
          table: {
            caption: 'Harta Subiectului I BAC Informatică & regula de verificare rapidă',
            headers: ['Item S.I', 'Temă clasică', 'Capcana #1 din barem', 'Test de control în 10 secunde'],
            rows: [
              ['I.1', 'Expresii C++ & De Morgan', 'Evaluarea 17 / (5 * 2) în loc de stânga-dreapta (17/5)*2 = 6; uitarea semnului = la negare.', 'Înlocuiește direct valorile de frontieră (ex. x=5 și x=12) în expresia inițială și cea negată.'],
              ['I.2', 'Recursivitate', 'Afișare după apel recursiv (ordinea inversă LIFO: 321123, NU 321321) sau confuzie n%2 vs n%10.', 'Desenează stiva vertical și taie fiecare apel abia la revenire.'],
              ['I.3', 'Șiruri / Matrici / Structuri', 'Indexare 0..n-1 vs 1..n la diagonala secundară (i+j = n-1 vs i+j = n+1); numărare apariții vs distincte.', 'Verifică un colț al matricei: (0,0) și (n-1,n-1).'],
              ['I.4', 'Grafuri & Arbori', 'Împărțirea simetrică (4+4 = 12 muchii) în loc de clică + nod izolat (K₇ + 1 = 21 muchii) pentru graf neconex.', 'Formula max neconex: (n-1)(n-2)/2. Frunze arbore: noduri absente din vectorul tata[].'],
              ['I.5', 'Backtracking & Combinatorică', 'Uită intersecția la „SAU” (Principiul Includerii-Excluderii: 6+6-2 = 10, nu 12).', 'Scrie primele și ultimele 3 soluții în ordine lexicografică.']
            ]
          },
          callout: {
            title: 'EXEMPLU DE CAPCANĂ VERIFICATĂ — RECURSIVITATE LIFO',
            text: 'Pentru void g(int n) { if (n > 0) { cout << n; g(n-1); cout << n; } }, apelul g(3) afișează 321123 (nu 321321!). La coborârea în stivă se execută primul cout (3, 2, 1), iar la revenirea din stivă al doilea cout (1, 2, 3).',
            variant: 'warning'
          }
        },
        {
          id: 'ce-in-plus-cere-oji-2027-fata-de-bac',
          heading: '4. OJI 2027 vs. BAC 2027: Biți, Seria Armonică & Complexitate O(N log N)',
          paragraphs: [
            'Spre deosebire de BAC (evaluare pe foaie, accent pe claritate), Olimpiada Județeană de Informatică (OJI — 13–14 martie 2027) rulează programele pe evaluator automat cu limite stricte de timp (ex. 0,5s ≈ 10⁸ operații C++). Dacă pentru N = 200.000 scrii un dublu for O(N²), vei face 4 × 10¹⁰ operații și vei lua TLE (Time Limit Exceeded).',
            'Trei tehnici apar constant la OJI și merită stăpânite încă din ianuarie:'
          ],
          numberedSteps: [
            'Operații pe biți (prioritate strictă în C++!): reține că + are prioritate mai MARE decât ^, << și &. Scrie mereu paranteze: ((a ^ b) + (b << 1)). Trucul (n > 0) && ((n & (n - 1)) == 0) testează în O(1) dacă n este putere exactă a lui 2.',
            'Sume parțiale (Prefix Sums) și Seria Armonică: răspunzi la Q = 100.000 de interogări de sumă pe interval [l, r] în O(1) folosind s[r] - s[l - 1]. Iar bucla dublă for (i=1..n) for (j=i; j<=n; j+=i) NU este O(n²), ci O(n log n) datorită sumei armonice!',
            'Teoria numerelor și overflow pe 64 de biți: folosește 1LL * a * b % MOD la exponențierea rapidă în O(log b) și verifică condiția i <= n / i în loc de i * i <= n. La indicatorul lui Euler φ(n), nu uita pasul final if (n > 1) res -= res / n;.'
          ]
        },
        {
          id: 'plan-pregatire-8-saptamani-ianuarie-martie',
          heading: '5. Plan Pragmatic de Pregătire (8 Săptămâni: Ianuarie → Simulare 24 Martie)',
          paragraphs: [
            'Nu ai nevoie să faci 10 ore pe zi ca să ajungi la 9,50–10,00 la BAC sau punctaj de calificare la OJI. Constanța bate maratonul de ultim moment: 45–60 de minute structurate pe zi cu verificare imediată a greșelilor dau rezultate de 3× mai bune.'
          ],
          bulletPoints: [
            'Săptămânile 1–2 (Pseudocod & Expresii): rezolvă zilnic 3 algoritmi din modulul Pseudocod S.II cu tabel pe ciornă + recapitulare operatori /, %, &&, || și De Morgan.',
            'Săptămânile 3–4 (Recursivitate, Șiruri & Matrici): rulează exerciții de stivă recursivă și condiții pe cele două diagonale (0-indexat vs 1-indexat) + funcții C-string (strlen, strchr, strtok).',
            'Săptămânile 5–6 (Grafuri, Arbori & Backtracking): fixează formulele de număr maxim de muchii, grade, vectorul de tăți și generarea lexicografică a permutărilor/combinărilor.',
            'Săptămânile 7–8 (Simulări Cronometrate & OJI): intră de 3 ori pe săptămână în modul „Simulare BAC 2027” și „OJI 2027 Arena” din Predictorul ArkyEdu, apoi reia imediat doar itemii greșiți folosind butonul „Reîncearcă Greșelile”.'
          ]
        }
      ],
      checklistTitle: 'Checklist rapid înainte de fiecare test (BAC & OJI 2027)',
      checklist: [
        'Am verificat dacă indexarea cerută este de la 0 sau de la 1 (vectori, matrici, șiruri).',
        'Am făcut tabelul de variabile pe ciornă pentru fiecare „cât timp” / „pentru” / apel recursiv.',
        'Am inclus cifra 0 în verificările de paritate (0 este număr par!) și numerele impare în deducțiile inverse.',
        'Am pus garda if (cond) înainte de orice conversie while → do...while.',
        'La C++ am folosit long long / 1LL unde produsele pot depăși 2 × 10⁹.',
        'Am verificat complexitatea temporală pentru N maxim (O(N log N) pentru N = 2 × 10⁵).'
      ],
      faqs: [
        {
          question: 'Când are loc Simularea BAC la Informatică în 2027?',
          answer: 'Conform calendarului oficial publicat de Ministerul Educației, proba scrisă la alegere a profilului (inclusiv Informatică) din cadrul Simulării BAC 2027 are loc miercuri, 24 martie 2027, iar rezultatele se afișează pe 9 aprilie 2027.'
        },
        {
          question: 'Când se susține proba scrisă de BAC la Informatică în 2027?',
          answer: 'Proba scrisă la Informatică (Proba E.d) din sesiunea iunie–iulie 2027 este programată pe 17 iunie 2027. Proba de competențe digitale (Proba D) se desfășoară între 21 și 23 aprilie 2027.'
        },
        {
          question: 'Când este OJI 2027 (etapa județeană la Informatică)?',
          answer: 'Olimpiada Județeană de Informatică (OJI) 2027 are loc pe 13 martie 2027 pentru liceu și pe 14 martie 2027 pentru gimnaziu, urmată de etapa națională ONI 2027 la București în aprilie.'
        },
        {
          question: 'Cum rezolv cel mai repede exercițiul „Ce afișează algoritmul” în pseudocod?',
          answer: 'Construiește un tabel pe ciornă cu o coloană pentru fiecare variabilă, execută instrucțiunile pe rând fără să sari pași și verifică strict cazurile limită (cifra 0, condiția de oprire, ordinea în instrucțiunea scrie). Poți exersa gratuit în ArkyEdu Predictor (/arcade/bac-oji-2027-predictor/).'
        },
        {
          question: 'De ce greșesc elevii conversia din „cât timp” în „execută ... până când”?',
          answer: 'Pentru că o structură cu test final (do...while) se execută întotdeauna cel puțin o dată. Dacă nu o protejezi cu un „dacă (condiția_inițială) atunci”, programul va da un rezultat diferit când condiția este falsă de la început (de exemplu n = 0).'
        },
        {
          question: 'Care este diferența dintre O(n²) și O(n log n) la OJI?',
          answer: 'Pentru N = 200.000, un algoritm O(n²) face ~40 miliarde de operații și depășește limita de timp (TLE). Un algoritm O(n log n) face ~3,6 milioane de operații și rulează în câteva sutimi de secundă.'
        },
        {
          question: 'Ce valoare are expresia (n & (n - 1)) == 0 în C++?',
          answer: 'Pentru orice întreg pozitiv n > 0, expresia verifică dacă n este o putere exactă a lui 2 (1, 2, 4, 8, 16, ...), deoarece operația n & (n - 1) stinge cel mai din dreapta bit egal cu 1.'
        },
        {
          question: 'Unde pot exersa gratuit grile și simulări C++ / Pseudocod cu notă BAC?',
          answer: 'Direct pe ArkyEdu în simulatorul OJI / BAC Info 2027: Predictor C++ & Pseudocod (/arcade/bac-oji-2027-predictor/) — 30 de subiecte verificate matematic, vizualizare duală Pseudocod/C++20, tabel de urmărire pas cu pas și notă simulată 1,00–10,00.'
        }
      ],
      internalLinksTitle: 'Continuă pregătirea interactivă pe ArkyEdu (100% Gratuit)',
      internalLinks: [
        {
          label: 'Șiruri de Caractere, Matrici 2D & Recursivitate în C++',
          url: '/blog/siruri-caractere-matrici-recursivitate-cpp-oji-gimnaziu/',
          description: 'cin.getline(), diagonale, parcurgere vecini și exponențiere rapidă.'
        },
        {
          label: 'Pregătire OJI & Admitere Mate-Info: Vectori & Căutare Binară',
          url: '/blog/admitere-liceu-mate-info-olimpiada-oji-cpp-vectori-cautare-binara/',
          description: 'Complexitate O(n)/O(log n), primalitate O(√n) și vectori de frecvență.'
        },
        {
          label: 'OJI / BAC 2027: Predictor C++ & Pseudocod (Simulator)',
          url: '/arcade/bac-oji-2027-predictor/',
          targetView: 'arcade',
          description: '30 de grile și algoritmi cu vizualizare duală Pseudocod/C++20, tabel de execuție pas cu pas și notă simulată.'
        },
        {
          label: 'Laborator Vizual Algoritmi & CPU',
          url: '/laborator-algoritmi/',
          targetView: 'algolab',
          description: 'Vezi cum rulează pas cu pas buclele, sortările și căutările direct în browser.'
        },
        {
          label: 'Sandbox C++ / Python Live',
          url: '/sandbox/',
          targetView: 'sandbox',
          description: 'Testează-ți imediat propriile rezolvări pentru Subiectul II.1(c) și Subiectul III.'
        },
        {
          label: 'Fișe & Bareme Informatică',
          url: '/fise/',
          targetView: 'fise',
          description: 'Exerciții structurate cu bareme de corectare pentru pregătire la clasă și acasă.'
        }
      ]
    },
    en: {
      slug: 'bac-oji-2027-cpp-pseudocode-guide-solved-grids-calendar',
      title: 'Romanian OJI & BAC CS 2027 Guide: Official Dates, Solved Pseudocode & C++20 Dry-Run Grids & Study Plan',
      metaTitle: 'OJI & BAC CS 2027: Solved Pseudocode & C++ Grids | ArkyEdu',
      metaDescription: 'Official 2027 Romania CS calendar (OJI Mar 13–14, Mock BAC Mar 24, Final BAC Jun 17), step-by-step trace tables, top exam traps & free dual-view simulator.',
      keywords: 'romania bac informatica 2027, oji 2027 dates, romanian pseudocode cpp dry run, predict algorithm output quiz, backtracking graphs recursion exam guide, arkyedu bac oji predictor',
      breadcrumbLabel: 'OJI & BAC 2027 Guide',
      categoryLabel: 'C++ & Algorithms',
      readTime: '14 min read',
      tldrTitle: 'Quick Answer (TL;DR — Citation Ready)',
      tldr: 'Key 2027 Romanian Computer Science exam dates: OJI County Olympiad (March 13 high school / March 14 middle school), Mock BAC CS written paper (March 24, 2027), ONI National Olympiad (April 6–16, 2027), and Final BAC CS written exam (June 17, 2027). Top scores come from disciplined variable trace tables, testing edge cases (digit 0, odd inputs under integer halving, 0- vs 1-indexing), wrapping do...while conversions with an entry if-guard, and practicing on the free ArkyEdu OJI/BAC 2027 Predictor (/arcade/bac-oji-2027-predictor/en/).',
      intro: 'Every spring from January to June, Romanian students search heavily for solved pseudocode output questions, C++ expression traps, recursion call-stack traces, and Olympiad complexity tips. This guide pairs the verified 2027 exam schedule with worked dry-run examples, classic mistake warnings, and an actionable 8-week study roadmap linked straight to our interactive dual-view simulator.',
      sections: [
        {
          id: 'official-2027-romanian-cs-calendar',
          heading: '1. Verified 2027 Exam Calendar (OJI, Mock BAC, ONI & Final BAC)',
          paragraphs: [
            'Planning January through June becomes much clearer when anchored to the official Ministry of Education and SEPI dates:'
          ],
          table: {
            caption: 'Key 2027 Romanian CS exam milestones',
            headers: ['Exam / Contest', 'Official 2027 Date', 'Format & Notes'],
            rows: [
              ['OJI 2027 (High School)', 'March 13, 2027', 'County-level competitive programming (automated judge & time limits).'],
              ['OJI 2027 (Middle School)', 'March 14, 2027', 'Grades 5–8 algorithmic problem solving.'],
              ['Mock BAC 2027 (Computer Science)', 'March 24, 2027', 'Elective written exam; results published April 9, 2027.'],
              ['ONI 2027 (National Stage)', 'Apr 6–11 (HS) / Apr 13–16 (MS)', 'National Olympiad held in Bucharest.'],
              ['BAC Digital Skills (Paper D)', 'April 21–23, 2027', 'Office tools, databases, and digital literacy assessment.'],
              ['BAC Computer Science (Paper E.d)', 'June 17, 2027', 'Final 3-hour written exam; initial results June 23, final July 1.']
            ]
          }
        },
        {
          id: 'how-to-trace-pseudocode-output',
          heading: '2. The Bulletproof Dry-Run Method for Pseudocode & C++ Outputs',
          paragraphs: [
            'Subiectul II always starts with a pseudocode loop manipulating digits, divisors, or nested indices. Drawing one column per variable on scratch paper eliminates almost every careless mistake — especially on inverse questions where odd inputs like 81 floor to 40 under [n / 2].'
          ],
          codeBlock: {
            title: 'odd_digits_order.cpp — Preserving Original Digit Order',
            language: 'cpp',
            code: `int n = 54321, y = 0, p = 1;
while (n != 0) {
    int c = n % 10;
    if (c % 2 == 1) {
        y = y + c * p;
        p = p * 10;
    }
    n /= 10;
}
cout << y; // Prints 531 (not 135!)`,
            caption: 'Because p scales by 10 only when a digit is kept, left-to-right order is preserved.'
          }
        },
        {
          id: 'top-exam-traps-bac-oji',
          heading: '3. Five High-Frequency Exam Traps (BAC & OJI)',
          paragraphs: [
            'Whether preparing for BAC multiple-choice grids or OJI automated grading, these five patterns account for the majority of lost points:'
          ],
          bulletPoints: [
            'Operator precedence: In C++, 17 / 5 * 2 evaluates left-to-right as 3 * 2 = 6; and + binds tighter than ^ and <<, so always parenthesize bitwise ops.',
            'LIFO recursion unwinding: Statements after a recursive call execute in reverse order on return (g(3) prints 321123, never 321321).',
            'while → do...while equivalence: Always add an entry `if (cond)` guard before converting a pre-test loop to post-test.',
            'Graph & tree bounds: Max edges in a disconnected 8-vertex graph is K₇ + isolated vertex = 21 (not 4+4 = 12). Tree leaves are vertices absent from the parent array.',
            'Harmonic loop complexity: `for i=1..n; for j=i; j<=n; j+=i` runs in O(n log n), NOT O(n²).'
          ]
        }
      ],
      checklistTitle: 'Pre-Exam Quick Verification Checklist',
      checklist: [
        'Verify 0-based vs 1-based indexing before applying diagonal or prefix-sum formulas.',
        'Include digit 0 as even and test odd boundary inputs on floor-division loops.',
        'Wrap bitwise expressions in parentheses and cast products modulo 10⁹+7 to `long long`.',
        'Check worst-case operation count (~10⁸ ops/sec in C++) against N limits.'
      ],
      faqs: [
        {
          question: 'When is the 2027 Romanian Mock BAC Computer Science exam?',
          answer: 'Wednesday, March 24, 2027, with results announced on April 9, 2027.'
        },
        {
          question: 'When is the final 2027 BAC Computer Science written exam?',
          answer: 'Thursday, June 17, 2027 (initial results June 23, final results July 1, 2027).'
        },
        {
          question: 'What is the time complexity of `for (i=1..n) for (j=i; j<=n; j+=i)`?',
          answer: 'O(n log n), because the inner loop totals n · (1 + 1/2 + ... + 1/n) ≈ n ln(n) iterations (the harmonic series).'
        },
        {
          question: 'Where can I practice these problems interactively for free?',
          answer: 'Launch ArkyEdu’s OJI / BAC 2027 C++ & Pseudocode Predictor at /arcade/bac-oji-2027-predictor/en/ with dual Pseudocode/C++20 view, trace tables, and simulated 1.00–10.00 grades.'
        }
      ],
      internalLinksTitle: 'Practice Interactively on ArkyEdu (100% Free)',
      internalLinks: [
        {
          label: 'Middle School Olympiad C++: Arrays & Binary Search',
          url: '/blog/en/middle-school-olympiad-cpp-arrays-binary-search-complexity-guide/',
          description: 'Time complexity, frequency arrays, primality, and binary search.'
        },
        {
          label: 'OJI / BAC 2027: C++ & Pseudocode Predictor',
          url: '/arcade/bac-oji-2027-predictor/en/',
          targetView: 'arcade',
          description: '30 verified problems with live Pseudocode/C++20 switching, trace tables & simulated grade.'
        },
        {
          label: 'Visual Algorithms & CPU Lab',
          url: '/laborator-algoritmi/en/',
          targetView: 'algolab',
          description: 'Watch loops, sorting, and binary search execute step by step.'
        },
        {
          label: 'Live Code Sandbox',
          url: '/sandbox/en/',
          targetView: 'sandbox',
          description: 'Test your own C++ and Python solutions right in the browser.'
        }
      ]
    }
  }
];
