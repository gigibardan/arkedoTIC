import { BlogArticle } from './types';

export const BLOG_BATCH_9: BlogArticle[] = [
  {
    id: 'css-flexbox-grid-design-responsive-primul-site-web-elevi',
    category: 'excel-office',
    gradeTagRo: 'Clasa a VIII-a · Web',
    gradeTagEn: 'Grade 8 · Web Design',
    publishedAt: '2026-11-28',
    updatedAt: '2026-11-28',
    featured: false,
    ro: {
      slug: 'css-flexbox-grid-design-responsive-primul-site-web-elevi',
      title: 'CSS Flexbox, Grid & Design Responsive pe Mobil: Ghid Practic pentru Primul Tău Site',
      metaTitle: 'CSS Flexbox, Grid & Design Responsive Mobil (Clasa VIII) | ArkyEdu',
      metaDescription: 'Cum aranjezi elementele într-un site modern fără tabele vechi: Box Model, Flexbox pentru meniuri, CSS Grid auto-fit pentru carduri și Media Queries pentru telefon — cod HTML+CSS testabil live.',
      keywords: 'css flexbox explicat simplu, diferenta flexbox vs css grid, design responsive mobil css media query, box model padding margin border, proiect html css clasa 8, cum fac un site responsive',
      breadcrumbLabel: 'CSS Flexbox, Grid & Site Responsive',
      categoryLabel: 'Web Design & Tehnologii Web',
      readTime: '12 min citire',
      tldrTitle: 'Răspuns Rapid (TL;DR)',
      tldr: 'HTML construiește scheletul unui site, iar CSS controlează aspectul și adaptarea pe telefon (Responsive Web Design). Regula simplă: folosește Flexbox pentru aliniere pe o singură direcție (meniuri, bare de butoane) și CSS Grid pentru grile bidimensionale de carduri (grid-template-columns: repeat(auto-fit, minmax(220px, 1fr))). Nu uita niciodată <meta name="viewport"> și box-sizing: border-box!',
      intro: 'După ce ai învățat etichetele HTML5 (<header>, <main>, <section>, <footer>), următorul pas la proiectele de clasa a VIII-a este să faci site-ul să arate profesionist atât pe monitorul din laboratorul de informatică, cât și pe ecranul unui telefon. Asta fac Box Model, Flexbox și CSS Grid.',
      sections: [
        {
          id: 'box-model-si-viewport-meta',
          heading: '1. Box Model (Padding vs. Margin) și regula box-sizing: border-box',
          paragraphs: [
            'În CSS, orice element este o cutie formată din 4 straturi, din interior spre exterior: Conținut → Padding (spațiu interior între text și chenar) → Border (chenarul) → Margin (distanța exterioară față de alte elemente).',
            'Adaugă mereu * { box-sizing: border-box; } la începutul fișierului CSS: astfel, dacă setezi width: 300px și padding: 20px, cutia rămâne fix 300px în loc să se lățească la 340px și să strice alinierea!'
          ],
          bulletPoints: [
            'Padding = aerul din INTERIORUL butonului sau cardului (mărește zona clicabilă).',
            'Margin = distanța din EXTERIOR între două carduri vecine.',
            'Tag obligatoriu în <head>: <meta name="viewport" content="width=device-width, initial-scale=1.0"> — fără el, telefonul micșorează pagina ca pe desktop.'
          ]
        },
        {
          id: 'flexbox-vs-css-grid-comparatie',
          heading: '2. Flexbox vs. CSS Grid: Pe care îl folosești și când?',
          paragraphs: [
            'Nu mai folosi niciodată float sau <table> pentru a aranja layout-ul unei pagini! Astăzi ai două sisteme moderne complementare:'
          ],
          table: {
            caption: 'Când alegi Flexbox și când alegi CSS Grid',
            headers: ['Criteriu', 'CSS Flexbox (display: flex)', 'CSS Grid (display: grid)'],
            rows: [
              ['Dimensiune', '1D — un singur rând SAU o singură coloană', '2D — rânduri ȘI coloane simultan'],
              ['Ideal pentru', 'Bare de navigație, centrare butoane, liste de badge-uri', 'Galerii de carduri, layout întreg de pagină, dashboard-uri'],
              ['Proprietăți cheie', 'justify-content, align-items, gap, flex-wrap: wrap', 'grid-template-columns, repeat(auto-fit, minmax(...)), gap'],
              ['Responsivitate rapidă', 'flex-wrap: wrap face elementele să coboare pe rând nou', 'repeat(auto-fit, minmax(220px, 1fr)) fără media queries!']
            ]
          }
        },
        {
          id: 'cod-html-css-responsive-live',
          heading: '3. Exemplu complet HTML5 + CSS Responsive (testabil live în Sandbox)',
          paragraphs: [
            'Copiază acest cod în tab-ul HTML5 din Sandbox-ul ArkyEdu (/sandbox/) și redimensionează fereastra ca să vezi cum cardurile trec automat de la 3 coloane pe desktop la 1 coloană pe telefon:'
          ],
          codeBlock: {
            title: 'Mini-Portofoliu Responsive cu Flexbox + CSS Grid',
            language: 'html',
            code: `<!DOCTYPE html>
<html lang="ro">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Portofoliul Meu Tech</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: system-ui, sans-serif; background: #0f172a; color: #f8fafc; padding: 20px; }
    .navbar {
      display: flex; justify-content: space-between; align-items: center;
      flex-wrap: wrap; gap: 12px; padding-bottom: 16px; border-bottom: 1px solid #334155;
    }
    .grid-proiecte {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 16px; margin-top: 20px;
    }
    .card {
      background: #1e293b; border: 1px solid #334155;
      border-radius: 12px; padding: 18px;
    }
    .card h3 { color: #34d399; margin-bottom: 8px; }
    @media (max-width: 600px) {
      body { padding: 12px; }
      .navbar { justify-content: center; text-align: center; }
    }
  </style>
</head>
<body>
  <header class="navbar">
    <strong>Portofoliu Clasa a VIII-a</strong>
    <span>HTML5 · CSS Grid · Responsive</span>
  </header>
  <main class="grid-proiecte">
    <article class="card"><h3>Proiect C++</h3><p>Algoritmi de sortare și numere prime.</p></article>
    <article class="card"><h3>Smart City Arduino</h3><p>Iluminat PWM cu LDR și barieră SG90.</p></article>
    <article class="card"><h3>Siguranță Online</h3><p>Ghid HTTPS, Passkeys și Backup 3-2-1.</p></article>
  </main>
</body>
</html>`,
            caption: 'Linia repeat(auto-fit, minmax(220px, 1fr)) adaptează automat numărul de coloane pe orice ecran!'
          }
        }
      ],
      checklistTitle: 'Checklist înainte de predarea proiectului Web',
      checklist: [
        'Am inclus <meta name="viewport" content="width=device-width, initial-scale=1.0"> în <head>.',
        'Am activat * { box-sizing: border-box; } ca padding-ul să nu strice lățimile.',
        'Am folosit unități relative (%, fr, rem, minmax) și max-width: 100% pe imagini.',
        'Am testat site-ul live în Sandbox-ul HTML5 ArkyEdu și pe ecran îngust de mobil.'
      ],
      faqs: [
        {
          question: 'Care este diferența dintre margin și padding în CSS?',
          answer: 'Padding este spațiul din interiorul elementului (între conținut și chenar/border), iar margin este spațiul din exterior care separă elementul de celelalte elemente vecine.'
        },
        {
          question: 'De ce nu se adaptează pagina mea pe telefon chiar dacă am scris @media queries?',
          answer: 'Cel mai probabil lipsește eticheta <meta name="viewport" content="width=device-width, initial-scale=1.0"> din <head>.'
        },
        {
          question: 'Cum centrez perfect un element atât pe orizontală cât și pe verticală?',
          answer: 'Pe containerul părinte setezi display: flex; justify-content: center; align-items: center; (sau display: grid; place-items: center;).'
        },
        {
          question: 'Este nevoie să știu JavaScript ca să fac un site responsive?',
          answer: 'Nu! Responsivitatea (adaptarea coloanelor, fonturilor și meniurilor pe mobil/tabletă/desktop) se face pur în CSS cu Flexbox, Grid și @media queries.'
        }
      ],
      internalLinksTitle: 'Testează HTML5 & CSS Live pe ArkyEdu',
      internalLinks: [
        {
          label: 'Sandbox HTML5 & CSS Live în Browser',
          url: '/sandbox/',
          targetView: 'sandbox',
          description: 'Lipește codul HTML + CSS și vezi previzualizarea instant.'
        },
        {
          label: 'HTML5 Semantic & HTTPS (Clasa VIII)',
          url: '/cursuri/g8_web_a/',
          missionId: 'g8_web_a',
          description: 'Lecție interactivă despre structura documentului web modern.'
        },
        {
          label: 'CSS & Publicare Site Web (Clasa VIII)',
          url: '/cursuri/g8_web_b/',
          missionId: 'g8_web_b',
          description: 'Stilizare CSS, accesibilitate și publicare gratuită.'
        },
        {
          label: 'Ghid HTML5, HTTPS & Google Sites',
          url: '/blog/primul-site-web-clasa-8-html5-https-google-sites/',
          description: 'Recapitulează structura semantică și regulile HTTPS.'
        }
      ]
    },
    en: {
      slug: 'css-flexbox-grid-responsive-web-design-student-guide',
      title: 'CSS Flexbox, Grid & Mobile-First Responsive Design: Student Web Guide',
      metaTitle: 'CSS Flexbox, Grid & Responsive Design Guide | ArkyEdu',
      metaDescription: 'Build modern responsive websites without outdated tables: CSS Box Model (padding vs margin), Flexbox navbars, CSS Grid auto-fit cards, and mobile media queries with runnable HTML+CSS code.',
      keywords: 'css flexbox vs grid explained kids, responsive web design mobile first students, css box model padding margin border box, html5 css sandbox project grades 5-8, meta viewport tag explained',
      breadcrumbLabel: 'CSS Flexbox, Grid & Responsive Web',
      categoryLabel: 'Web Design & Office Tech',
      readTime: '12 min read',
      tldrTitle: 'Quick Answer (TL;DR)',
      tldr: 'HTML provides structure while CSS handles visual layout and mobile responsiveness. Use Flexbox for 1D alignment (navigation bars, button rows) and CSS Grid for 2D card galleries (grid-template-columns: repeat(auto-fit, minmax(220px, 1fr))). Always include <meta name="viewport"> and * { box-sizing: border-box; }!',
      intro: 'Once you master semantic HTML5 tags (<header>, <main>, <article>, <footer>), the next superpower is making your site look crisp on both school desktops and smartphones using the CSS Box Model, Flexbox, and Grid.',
      sections: [
        {
          id: 'css-box-model-viewport',
          heading: '1. The CSS Box Model & Why box-sizing: border-box Matters',
          paragraphs: [
            'Every HTML element is a rectangular box with 4 layers from inside out: Content → Padding (inner breathing room) → Border → Margin (outer spacing between boxes).',
            'Always set * { box-sizing: border-box; } so padding and borders stay inside your declared width instead of overflowing narrow mobile screens.'
          ],
          bulletPoints: [
            'Padding adds space INSIDE a card or button.',
            'Margin adds space OUTSIDE between neighboring cards.',
            'Never omit <meta name="viewport" content="width=device-width, initial-scale=1.0"> in <head>.'
          ]
        },
        {
          id: 'flexbox-vs-grid-table',
          heading: '2. Flexbox vs. CSS Grid: Which Tool Should You Pick?',
          paragraphs: [
            'Forget legacy float hacks or HTML layout tables. Modern CSS gives you two clean layout engines:'
          ],
          table: {
            caption: 'Flexbox vs. CSS Grid Comparison',
            headers: ['Feature', 'Flexbox (display: flex)', 'CSS Grid (display: grid)'],
            rows: [
              ['Layout Axes', '1D — single row OR column', '2D — rows AND columns together'],
              ['Best For', 'Navbars, centering icons, tag rows', 'Card grids, full page shells, galleries'],
              ['Key Properties', 'justify-content, align-items, gap, flex-wrap', 'grid-template-columns, repeat(auto-fit, minmax(...)), gap'],
              ['Auto-Responsive', 'flex-wrap: wrap wraps items onto new lines', 'repeat(auto-fit, minmax(220px, 1fr)) adapts columns automatically']
            ]
          }
        },
        {
          id: 'live-responsive-html-css-code',
          heading: '3. Complete Responsive Portfolio Template (Test Live in Sandbox)',
          paragraphs: [
            'Paste this code into ArkyEdu’s HTML5 Live Sandbox (/sandbox/en/) and resize the preview to watch the 3-column desktop grid stack cleanly for mobile:'
          ],
          codeBlock: {
            title: 'Responsive HTML5 + CSS Grid & Flexbox Portfolio',
            language: 'html',
            code: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>My Tech Portfolio</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: system-ui, sans-serif; background: #0f172a; color: #f8fafc; padding: 20px; }
    .navbar {
      display: flex; justify-content: space-between; align-items: center;
      flex-wrap: wrap; gap: 12px; padding-bottom: 16px; border-bottom: 1px solid #334155;
    }
    .projects-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 16px; margin-top: 20px;
    }
    .card {
      background: #1e293b; border: 1px solid #334155;
      border-radius: 12px; padding: 18px;
    }
    .card h3 { color: #34d399; margin-bottom: 8px; }
    @media (max-width: 600px) {
      body { padding: 12px; }
      .navbar { justify-content: center; text-align: center; }
    }
  </style>
</head>
<body>
  <header class="navbar">
    <strong>Student Tech Portfolio</strong>
    <span>HTML5 · CSS Grid · Mobile-First</span>
  </header>
  <main class="projects-grid">
    <article class="card"><h3>C++ Algorithms</h3><p>Sorting algorithms & prime number sieves.</p></article>
    <article class="card"><h3>Smart City Arduino</h3><p>LDR PWM streetlights & SG90 servo parking gate.</p></article>
    <article class="card"><h3>Cyber Privacy</h3><p>HTTPS encryption, passkeys & 3-2-1 backups.</p></article>
  </main>
</body>
</html>`,
            caption: 'repeat(auto-fit, minmax(220px, 1fr)) dynamically adapts column counts across phone, tablet, and desktop.'
          }
        }
      ],
      checklistTitle: 'Responsive Web Design Checklist',
      checklist: [
        'Included <meta name="viewport" content="width=device-width, initial-scale=1.0">.',
        'Applied * { box-sizing: border-box; } globally.',
        'Used fluid grid/flex units instead of fixed 1000px widths.',
        'Previewed live on narrow mobile widths inside the HTML5 Sandbox.'
      ],
      faqs: [
        {
          question: 'What is the difference between CSS padding and margin?',
          answer: 'Padding adds space inside the border around the content, while margin creates space outside the border separating neighboring elements.'
        },
        {
          question: 'Why does my @media rule fail on smartphones?',
          answer: 'Almost always because <meta name="viewport" content="width=device-width, initial-scale=1.0"> is missing from <head>.'
        },
        {
          question: 'What is the fastest way to center an element in CSS?',
          answer: 'Apply display: flex; justify-content: center; align-items: center; or display: grid; place-items: center; to the parent container.'
        },
        {
          question: 'Do I need JavaScript to build a responsive layout?',
          answer: 'No! Responsive grids, typography scaling, and flex wrapping work purely with modern CSS.'
        }
      ],
      internalLinksTitle: 'Build HTML5 & CSS Live on ArkyEdu',
      internalLinks: [
        {
          label: 'Live HTML5 & CSS Browser Sandbox',
          url: '/sandbox/en/',
          targetView: 'sandbox',
          description: 'Test HTML and CSS with live rendering directly in your browser.'
        },
        {
          label: 'HTML5, HTTPS & Google Sites Guide',
          url: '/blog/en/first-school-website-grade-8-html5-https-google-sites/',
          description: 'Review semantic tags and secure web publishing basics.'
        },
        {
          label: 'Bilingual Web & CS Glossary',
          url: '/glosar/en/',
          targetView: 'glossary',
          description: 'Check definitions for HTML, CSS, DOM, and HTTP/HTTPS.'
        },
        {
          label: 'Interactive ICT Arcade Games',
          url: '/arcade/en/',
          targetView: 'arcade',
          description: 'Practice coding logic and web design skills through games.'
        }
      ]
    }
  },
  {
    id: 'robot-mobil-arduino-motoare-dc-punte-h-l298n-line-follower',
    category: 'robotics-iot',
    gradeTagRo: 'Clasele VII–VIII · Robotică',
    gradeTagEn: 'Grades 7–8 · Robotics',
    publishedAt: '2026-11-28',
    updatedAt: '2026-11-28',
    featured: false,
    ro: {
      slug: 'robot-mobil-arduino-motoare-dc-punte-h-l298n-line-follower',
      title: 'Robot Mobil Arduino cu Motoare DC, Punte H (L298N), Line Follower & Evitare Obstacole',
      metaTitle: 'Robot Arduino: Motoare DC, Punte H L298N & Line Follower | ArkyEdu',
      metaDescription: 'Ghid complet de robotică mobilă Arduino Uno: de ce ai nevoie de punte H L298N/DRV8833, tabel adevăr IN1–IN4, direcție diferențială, cod Line Follower și evitare obstacole HC-SR04.',
      keywords: 'robot arduino cu motoare dc, punte h l298n arduino explicat, robot line follower arduino cod, robot evitare obstacole hc sr04, directie diferentiala robot, club robotica gimnaziu arduino',
      breadcrumbLabel: 'Robot Mobil Arduino: Punte H & Line Follower',
      categoryLabel: 'Robotică & IoT',
      readTime: '13 min citire',
      tldrTitle: 'Răspuns Rapid (TL;DR)',
      tldr: 'Pinii unui Arduino Uno livrează maximum ~20–40 mA la 5V — dacă legi direct un motor DC (care cere 300–1.000 mA), riști să arzi microcontrollerul! Ai nevoie obligatoriu de un driver Punte H (L298N sau DRV8833), alimentat de la baterii externe cu GND comun la Arduino: pinii IN1/IN2 controlează sensul de rotație, iar pinul PWM ENA reglează viteza (0..255).',
      intro: 'Primul moment magic la un club de robotică este când mașinuța construită de tine urmărește o linie neagră sau ocolește obstacolele din cameră. Hai să vedem exact cum funcționează electronica din spatele motoarelor DC, Puntea H și logica senzorilor IR + ultrasonici.',
      sections: [
        {
          id: 'de-ce-avem-nevoie-de-punte-h',
          heading: '1. De ce nu legăm motoarele DC direct la Arduino și cum funcționează Puntea H',
          paragraphs: [
            'Un motor electric cu perii trage curent mare la pornire și generează vârfuri de tensiune inversă (back-EMF) când se oprește brusc. Puntea H (H-Bridge) are 4 tranzistoare aranjate în forma literei „H” care permit inversarea polarității curentului prin motor și izolează Arduino de curentul mare al bateriei.',
            'Notă practică: clasicul modul L298N este foarte robust și ușor de cablat cu șuruburi, dar pierde ~1.4V–2V căldură pe tranzistoare (de aceea are nevoie de baterie de 7.4V–9V). Modulele moderne MOSFET precum DRV8833 sau TB6612FNG nu se încălzesc aproape deloc.'
          ],
          table: {
            caption: 'Tabel de adevăr pentru un motor pe driver Punte H (L298N)',
            headers: ['IN1', 'IN2', 'ENA (PWM 0..255)', 'Mișcare Motor'],
            rows: [
              ['HIGH', 'LOW', '180–255', 'Rotație ÎNAINTE cu viteză proporțională cu ENA'],
              ['LOW', 'HIGH', '180–255', 'Rotație ÎNAPOI (sens inversat)'],
              ['LOW', 'LOW', 'orice', 'Oprire liberă (Coasting / Rulare din inerție)'],
              ['HIGH', 'HIGH', 'HIGH', 'Frână activă (Short Brake)']
            ]
          }
        },
        {
          id: 'directie-diferentiala-si-senzori-ir',
          heading: '2. Direcție diferențială (2 roți motoare) & Senzori IR Line Follower',
          paragraphs: [
            'Cum virează un robot fără volan? Prin direcție diferențială (ca un tanc): dacă roata stângă stă pe loc (sau merge înapoi) iar roata dreaptă merge înainte, robotul virează strâns la STÂNGA! Pentru viraj lin în curbă, încetinești o roată cu PWM (ex: 90) și o lași pe cealaltă la 200.',
            'Senzorii IR de linie emit lumină infraroșie: suprafața albă reflectă lumina (semnal LOW/0 pe modulele digitale uzuale), iar banda izolatoare neagră absoarbe lumina (semnal HIGH/1).'
          ],
          bulletPoints: [
            'Ambii senzori pe ALB (0, 0) → linia e între ei → mergi DREPT ÎNAINTE.',
            'Senzor STÂNGA pe NEGRU (1, 0) → robotul a deviat spre dreapta → virează STÂNGA.',
            'Senzor DREAPTA pe NEGRU (0, 1) → robotul a deviat spre stânga → virează DREAPTA.',
            'Obstacol HC-SR04 < 20 cm → oprește imediat, dă puțin înapoi și rotește 90°!'
          ]
        },
        {
          id: 'cod-arduino-robot-line-follower-obstacole',
          heading: '3. Cod C++ Arduino: Line Follower + Oprire de Urgență la Obstacol',
          paragraphs: [
            'Acest schelet curat combină citirea a 2 senzori IR cu protecția de coliziune prin senzorul ultrasonic HC-SR04:'
          ],
          codeBlock: {
            title: 'Robot Arduino Uno cu L298N, 2 Senzori IR & HC-SR04',
            language: 'cpp',
            code: `const int ENA = 5, IN1 = 7, IN2 = 8;   // Motor Stanga
const int ENB = 6, IN3 = 9, IN4 = 10;  // Motor Dreapta
const int IR_ST = 2, IR_DR = 3;        // Senzori linie (1 = negru)
const int TRIG = 11, ECHO = 12;        // Senzor ultrasonic

void controleazaMotoare(int vSt, int vDr) {
  digitalWrite(IN1, vSt >= 0); digitalWrite(IN2, vSt < 0);
  analogWrite(ENA, abs(vSt));
  digitalWrite(IN3, vDr >= 0); digitalWrite(IN4, vDr < 0);
  analogWrite(ENB, abs(vDr));
}

long distantaCm() {
  digitalWrite(TRIG, LOW); delayMicroseconds(2);
  digitalWrite(TRIG, HIGH); delayMicroseconds(10);
  digitalWrite(TRIG, LOW);
  long durata = pulseIn(ECHO, HIGH, 20000);
  return durata == 0 ? 999 : (long)(durata * 0.034 / 2);
}

void setup() {
  for (int p : {ENA, IN1, IN2, ENB, IN3, IN4, TRIG}) pinMode(p, OUTPUT);
  for (int p : {IR_ST, IR_DR, ECHO}) pinMode(p, INPUT);
}

void loop() {
  if (distantaCm() < 18) {
    controleazaMotoare(0, 0); // Oprire sigura la obstacol!
    return;
  }
  int s = digitalRead(IR_ST), d = digitalRead(IR_DR);
  if (s == 0 && d == 0) controleazaMotoare(170, 170);      // Inainte
  else if (s == 1 && d == 0) controleazaMotoare(60, 180);  // Corectie Stanga
  else if (s == 0 && d == 1) controleazaMotoare(180, 60);  // Corectie Dreapta
  else controleazaMotoare(0, 0);                           // Intersectie / Stop
}`,
            caption: 'Folosirea funcției controleazaMotoare(vSt, vDr) cu semne (+/-) face codul mult mai ușor de citit și extins!'
          },
          callout: {
            title: 'Regula Nr. 1 a Robotului Mobil: GND Comun & Baterii Separate',
            text: 'Pinii L298N primesc 7.4V–9V din acumulatorii Li-Ion (2×18650) la borna +12V, iar minusul bateriei TREBUIE unit cu GND-ul Arduino! Dacă motoarele se bâlbâie și Arduino se resetează, bateriile AA sunt descărcate sau USB-ul nu are suficient curent.',
            variant: 'warning'
          }
        }
      ],
      checklistTitle: 'Checklist înainte de prima probă pe pistă',
      checklist: [
        'Motoarele sunt legate prin driver Punte H (L298N / DRV8833), niciodată direct la pinii Arduino.',
        'GND-ul bateriei motoarelor este unit cu GND-ul plăcii Arduino.',
        'Am verificat cu Serial Monitor dacă senzorii IR returnează 1 pe banda neagră și 0 pe alb.',
        'Pinii ENA și ENB sunt conectați la pini PWM (~3, 5, 6, 9, 10, 11).'
      ],
      faqs: [
        {
          question: 'De ce se resetează placa Arduino când pornesc motoarele robotului?',
          answer: 'Motoarele DC trag un vârf de curent mare la pornire, făcând tensiunea să scadă brusc sub 4.5V. Folosește baterii dedicate (ex: 2 acumulatori Li-Ion 18650 în serie = 7.4V) separate de cablul USB sau cu condensator de filtrare.'
        },
        {
          question: 'Robotul meu merge înapoi când codul îi spune să meargă înainte. Cum repar?',
          answer: 'Nu rescrie codul: pur și simplu inversează cele două fire ale motorului respectiv în clemele de ieșire ale modulului L298N (sau inversează IN1 cu IN2).'
        },
        {
          question: 'Ce face jumper-ul „5V EN” de pe modulul L298N?',
          answer: 'Când alimentezi L298N cu 7V–12V și jumper-ul este pus, regulatorul intern scoate 5V pe borna +5V (poți alimenta Arduino la pinul 5V/Vin). Dacă treci de 12V, scoate jumper-ul ca să nu arzi regulatorul!'
        },
        {
          question: 'Este mai bun DRV8833 sau L298N pentru un robot ușor cu 4 baterii AA?',
          answer: 'DRV8833 (sau TB6612FNG) este mult mai eficient pe baterii AA de 6V deoarece L298N pierde aproape 2V intern și abia mai mișcă motoarele.'
        }
      ],
      internalLinksTitle: 'Simulează Senzori & Smart City pe ArkyEdu',
      internalLinks: [
        {
          label: 'Robotică, Punte H & Senzori Arduino (Clasa VIII)',
          url: '/cursuri/g8_robot_a/',
          missionId: 'g8_robot_a',
          description: 'Misiune interactivă despre motoare, punte H și HC-SR04.'
        },
        {
          label: 'ArkyEdu Smart City: Simulator IoT în Browser',
          url: '/oras/',
          targetView: 'city',
          description: 'Testează automatizări cu senzori și actuatori virtuali.'
        },
        {
          label: 'Arduino Uno vs ESP32 vs Micro:bit & Greșeli Breadboard',
          url: '/blog/robotica-iot-arduino-uno-vs-esp32-microbit-pwm-i2c-proiecte/',
          description: 'Compară plăcile de robotică și evită arderea componentelor.'
        },
        {
          label: 'Fișă Proiect Arduino Smart City (Barem 100p)',
          url: '/fise/fisa-proiect-clasa-8-arduino-uno-smart-city-senzori-ohm-millis/',
          targetView: 'fise',
          description: 'Subiect practic tipăribil cu schemă și barem.'
        }
      ]
    },
    en: {
      slug: 'arduino-mobile-robot-dc-motors-l298n-line-follower-guide',
      title: 'Arduino Mobile Robot: DC Motors, L298N H-Bridge, Line Follower & Obstacle Avoidance',
      metaTitle: 'Arduino Robot Guide: DC Motors, L298N H-Bridge & Line Follower | ArkyEdu',
      metaDescription: 'Complete Arduino robotics guide: why DC motors need an H-Bridge (L298N/DRV8833), IN1–IN4 truth table, differential steering, and working C++ code for line following + HC-SR04 obstacle stops.',
      keywords: 'arduino dc motor l298n h bridge tutorial, line follower arduino code kids, differential steering robot arduino, hc-sr04 obstacle avoiding robot code, middle school stem robotics guide',
      breadcrumbLabel: 'Arduino Robot: H-Bridge & Line Follower',
      categoryLabel: 'Robotics & IoT',
      readTime: '13 min read',
      tldrTitle: 'Quick Answer (TL;DR)',
      tldr: 'Arduino pins deliver only ~20–40 mA—hooking a DC motor directly can fry the board. You need an H-Bridge driver (L298N or DRV8833) powered by an external battery sharing a common GND with Arduino: IN1/IN2 control direction while PWM on ENA controls speed (0..255).',
      intro: 'Watching a homemade rover follow a black track or brake before hitting a wall is every robotics student’s favorite milestone. Here is how H-Bridges, differential steering, IR line sensors, and ultrasonic collision stops actually work together.',
      sections: [
        {
          id: 'why-h-bridge-is-mandatory',
          heading: '1. Why DC Motors Require an H-Bridge Driver (L298N vs. DRV8833)',
          paragraphs: [
            'Brushed DC motors pull 300–1,000+ mA stall current and emit voltage spikes when stopped. An H-Bridge uses four switches arranged like the letter H to flip current polarity (forward/reverse) safely without stressing Arduino I/O pins.',
            'Tip: Classic L298N boards are rugged and screw-terminal friendly, though they drop ~1.5–2V as heat (best with 7.4V+ battery packs). MOSFET drivers like DRV8833 or TB6612FNG stay cool and run great on 4×AA packs.'
          ],
          table: {
            caption: 'Single-Motor H-Bridge Truth Table (L298N)',
            headers: ['IN1', 'IN2', 'ENA (PWM 0..255)', 'Motor Action'],
            rows: [
              ['HIGH', 'LOW', '180–255', 'Spin FORWARD at PWM speed'],
              ['LOW', 'HIGH', '180–255', 'Spin REVERSE at PWM speed'],
              ['LOW', 'LOW', 'any', 'Coast / Free Stop'],
              ['HIGH', 'HIGH', 'HIGH', 'Active Brake']
            ]
          }
        },
        {
          id: 'differential-steering-and-ir',
          heading: '2. Differential Steering & Digital IR Line Tracking',
          paragraphs: [
            'Two-wheel rovers steer like tanks: slowing or reversing the left wheel while driving the right wheel swings the robot sharply LEFT. Most classroom IR modules output 0 (reflection) over white paper and 1 (absorption) over black electrical tape.'
          ],
          bulletPoints: [
            'Both IR sensors on WHITE (0, 0) → drive straight ahead.',
            'Left IR on BLACK (1, 0) → correct left (slow left motor, power right motor).',
            'Right IR on BLACK (0, 1) → correct right (power left motor, slow right motor).',
            'HC-SR04 < 18 cm → emergency brake before collision!'
          ]
        },
        {
          id: 'arduino-line-follower-code',
          heading: '3. Complete Arduino C++ Code: Line Follower + Ultrasonic Safety Stop',
          paragraphs: [
            'This clean helper function accepts signed speeds (-255 to +255), keeping main loop logic effortless to read:'
          ],
          codeBlock: {
            title: 'Arduino Uno Line Follower & Obstacle Stop (L298N + IR + HC-SR04)',
            language: 'cpp',
            code: `const int ENA = 5, IN1 = 7, IN2 = 8;   // Left Motor
const int ENB = 6, IN3 = 9, IN4 = 10;  // Right Motor
const int IR_L = 2, IR_R = 3;          // Line sensors (1 = black)
const int TRIG = 11, ECHO = 12;        // Ultrasonic sensor

void driveMotors(int leftSpd, int rightSpd) {
  digitalWrite(IN1, leftSpd >= 0); digitalWrite(IN2, leftSpd < 0);
  analogWrite(ENA, abs(leftSpd));
  digitalWrite(IN3, rightSpd >= 0); digitalWrite(IN4, rightSpd < 0);
  analogWrite(ENB, abs(rightSpd));
}

long getDistanceCm() {
  digitalWrite(TRIG, LOW); delayMicroseconds(2);
  digitalWrite(TRIG, HIGH); delayMicroseconds(10);
  digitalWrite(TRIG, LOW);
  long dur = pulseIn(ECHO, HIGH, 20000);
  return dur == 0 ? 999 : (long)(dur * 0.034 / 2);
}

void setup() {
  for (int p : {ENA, IN1, IN2, ENB, IN3, IN4, TRIG}) pinMode(p, OUTPUT);
  for (int p : {IR_L, IR_R, ECHO}) pinMode(p, INPUT);
}

void loop() {
  if (getDistanceCm() < 18) {
    driveMotors(0, 0); // Safe obstacle stop
    return;
  }
  int l = digitalRead(IR_L), r = digitalRead(IR_R);
  if (l == 0 && r == 0) driveMotors(170, 170);      // Straight
  else if (l == 1 && r == 0) driveMotors(60, 180);  // Steer Left
  else if (l == 0 && r == 1) driveMotors(180, 60);  // Steer Right
  else driveMotors(0, 0);                           // Cross / Stop
}`,
            caption: 'Signed speed helpers eliminate dozens of duplicated digitalWrite blocks.'
          },
          callout: {
            title: 'Always Share Common Ground (GND)',
            text: 'Connect your motor battery pack’s negative terminal directly to both the L298N GND and Arduino GND—without a shared voltage reference, PWM signals behave erratically.',
            variant: 'warning'
          }
        }
      ],
      checklistTitle: 'Track Test Safety Checklist',
      checklist: [
        'Motors wired exclusively through an H-Bridge driver, never straight to Arduino pins.',
        'Motor battery GND connected to Arduino GND.',
        'ENA/ENB wired to true PWM pins (~3, 5, 6, 9, 10, 11).',
        'IR sensors calibrated over the actual track tape using Serial Monitor.'
      ],
      faqs: [
        {
          question: 'Why does my Arduino reboot whenever the wheels start spinning?',
          answer: 'DC motor startup spikes pull voltage below 4.5V if powered from weak USB or AA batteries. Use a dedicated 7.4V 2S battery pack for motors.'
        },
        {
          question: 'One wheel spins backward when driving forward—what is the fastest fix?',
          answer: 'Simply swap that motor’s two wires at the L298N terminal block instead of rewriting your code.'
        },
        {
          question: 'Should beginners pick L298N or DRV8833?',
          answer: 'L298N is easy to wire on 7.4V–9V packs, while DRV8833 or TB6612FNG is far more battery-efficient on lighter 4×AA bots.'
        },
        {
          question: 'Can I simulate Smart City sensors before buying hardware?',
          answer: 'Yes! Practice sensor logic in ArkyEdu’s Smart City Lab (/oras/en/) right in your browser.'
        }
      ],
      internalLinksTitle: 'Explore Robotics & Smart City on ArkyEdu',
      internalLinks: [
        {
          label: 'ArkyEdu Smart City: Arduino IoT Lab',
          url: '/oras/en/',
          targetView: 'city',
          description: 'Experiment with ultrasonic, gas, and PWM lighting systems in browser.'
        },
        {
          label: 'Arduino Uno vs ESP32 vs Micro:bit Guide',
          url: '/blog/en/robotics-iot-arduino-uno-vs-esp32-microbit-pwm-i2c-projects/',
          description: 'Pick the right microcontroller and avoid 7 fatal breadboard mistakes.'
        },
        {
          label: 'Smart City Arduino Project Worksheet (100pt Rubric)',
          url: '/fise/en/grade-8-arduino-uno-smart-city-iot-sensors-ohms-millis-project/',
          targetView: 'fise',
          description: 'Printable robotics challenge with complete grading criteria.'
        },
        {
          label: 'Visual Algorithms & CPU Lab',
          url: '/laborator-algoritmi/en/',
          targetView: 'algolab',
          description: 'Strengthen logic gates and control flow behind robot behavior.'
        }
      ]
    }
  },
  {
    id: 'control-parental-family-link-timp-ecran-sanatos-copii-ghid',
    category: 'parents-teachers',
    gradeTagRo: 'Părinți · 6–15 Ani',
    gradeTagEn: 'Parents · Ages 6–15',
    publishedAt: '2026-11-28',
    updatedAt: '2026-11-28',
    featured: true,
    ro: {
      slug: 'control-parental-family-link-timp-ecran-sanatos-copii-ghid',
      title: 'Control Parental & Timp pe Ecran (6–15 Ani): Google Family Link, Apple Screen Time și Reguli Sănătoase',
      metaTitle: 'Control Parental Family Link & Timp pe Ecran Copii (Ghid Părinți) | ArkyEdu',
      metaDescription: 'Ghid practic pentru părinți fără certuri zilnice: configurare pas cu pas Google Family Link și Apple Screen Time, diferența dintre ecran pasiv vs activ pe vârste (6–15 ani) și reguli realiste.',
      keywords: 'control parental google family link setare, cat timp pe telefon copil 10 12 ani, apple screen time pentru copii, reguli sanatoase timp pe ecran, ecran pasiv vs activ educativ, siguranta online copii parinti',
      breadcrumbLabel: 'Control Parental & Screen Time (6–15 Ani)',
      categoryLabel: 'Ghid Părinți & Profesori',
      readTime: '11 min citire',
      tldrTitle: 'Răspuns Rapid (TL;DR)',
      tldr: 'Un control parental eficient combină două piese: 1) limite tehnice clare (Google Family Link pe Android / Screen Time pe iOS + blocare automată la ora de somn și aprobare aplicații noi) și 2) diferența clară între consumul pasiv (TikTok/Shorts/Reels — max 20–30 min) și timpul activ creativ (coding, Scratch, C++, robotică, șah — încurajat). Interdicția totală fără explicație îi împinge pe copii să ocolească filtrele.',
      intro: '„Mai lasă telefonul!” este probabil cea mai repetată replică din familiile cu copii între 6 și 15 ani. Problema reală nu este numărul absolut de minute în fața unui ecran, ci CE face copilul acolo și când se oprește seara. Iată un ghid realist și tehnic pentru părinți.',
      sections: [
        {
          id: 'consum-pasiv-vs-timp-activ-pe-varste',
          heading: '1. Nu toate ecranele sunt egale: Tabel orientativ pe vârste (6–15 ani)',
          paragraphs: [
            'O oră de scrolling pe videoclipuri scurte (dopamină rapidă, atenție fragmentată) obosește creierul mult mai tare decât 45 de minute în care copilul construiește un algoritm în Scratch, depanează cod C++ sau citește un articol interactiv.'
          ],
          table: {
            caption: 'Repere sănătoase de timp recreațional vs. creativ pe categorii de vârstă',
            headers: ['Vârstă', 'Ecran pasiv / recreațional (Shorts, gaming pasiv)', 'Ecran activ / educativ (Coding, proiecte, citit)', 'Ora limită de somn (Downtime)'],
            rows: [
              ['6–9 ani', 'Max 30–45 min/zi (doar cu aprobare conținut)', '30 min asistat (logică vizuală, Scratch Jr)', 'Cu 60 min înainte de culcare (20:30)'],
              ['10–12 ani (V–VI)', 'Max 45–60 min/zi în zilele de școală', '30–60 min (Scratch, Excel, ArkyEdu TIC)', '21:00–21:30 telefon în afara dormitorului'],
              ['13–15 ani (VII–VIII)', 'Negociat (60–90 min/zi) cu prioritizare teme', 'Nelimitat constructiv (C++, Python, HTML, Arduino)', '22:00 (mod somn + fără notificări noaptea)']
            ]
          }
        },
        {
          id: 'configurare-family-link-si-screen-time',
          heading: '2. Configurare rapidă: Google Family Link, Apple Screen Time & DNS SafeSearch',
          paragraphs: [
            'Aplicațiile oficiale ale sistemului de operare sunt mult mai greu de dezinstalat decât aplicațiile terțe de control parental:'
          ],
          numberedSteps: [
            'Pe Android (Google Family Link): creează cont Google de copil cu data nașterii reală (nu pe contul părintelui!), activează „Cere aprobare” la fiecare instalare din Play Store și setează intervalul Bedtime (21:30–07:00).',
            'Pe iPhone/iPad (Apple Screen Time): activează Family Sharing → Screen Time → folosește un cod PIN separat pe care copilul NU îl știe, plus Content & Privacy Restrictions (oprește achizițiile in-app și schimbarea parolei/contului).',
            'Excepții inteligente (Always Allowed): lasă mereu active apelurile de urgență către părinți și site-ul/aplicația educativă (ex: ArkyEdu / dicționare), ca să nu blochezi temele când expiră limita de gaming.',
            'Nivel rețea (Bonus acasă): setează DNS-ul routerului pe Cloudflare Family (1.1.1.3) sau CleanBrowsing Family pentru filtrare automată la nivel de casă, inclusiv pe Smart TV.'
          ],
          callout: {
            title: 'De ce nu funcționează „spionajul total” după 11–12 ani',
            text: 'Dacă instalezi aplicații ascunse fără să discuți cu copilul, îl transformi într-un „hacker de ocazie” care va folosi telefonul unui coleg sau browserul din alt joc. Explică transparent de ce există Downtime-ul (pentru somn și ochi) și renegociază regulile o dată la 3 luni pe măsură ce crește responsabil.',
            variant: 'tip'
          }
        },
        {
          id: 'regula-parcarii-si-inlocuirea-pasivului',
          heading: '3. Regula „Parcării de Seară” & Cum transformi 20 min în competență reală',
          paragraphs: [
            'Cea mai simplă regulă cu zero discuții în casă este stația comună de încărcare din hol sau sufragerie: după ora 21:30, TOATE telefoanele (inclusiv ale părinților!) se pun la încărcat în afara dormitoarelor.',
            'Iar pentru timpul de zi, regula „Întâi creezi, apoi consumi” dă rezultate spectaculoase: 15–20 de minute pe o misiune TIC sau problemă de logică pe ArkyEdu (100% gratuit, fără reclame și fără algoritmi de dependență) deblochează timpul de joc sau relaxare.'
          ]
        }
      ],
      checklistTitle: 'Plan de Acțiune pentru Părinți (Implementare în 15 Minute)',
      checklist: [
        'Am activat Family Link (Android) sau Screen Time cu PIN secret (iOS) pe telefonul copilului.',
        'Am oprit achizițiile in-app (Robux, skin-uri, cutii loot) fără parolă/aprobare parentală.',
        'Am setat oprirea ecranelor cu 45–60 min înainte de somn cu încărcător în afara dormitorului.',
        'Am pus ArkyEdu.com în lista de resurse permise mereu pentru teme, fișe și practică TIC.'
      ],
      faqs: [
        {
          question: 'La ce vârstă nu mai poate opri copilul singur Google Family Link?',
          answer: 'Sub vârsta de consimțământ digital (13–16 ani în funcție de țară; în România 16 ani pentru GDPR, 14–16 ani practic în setările Google), copilul nu poate dezactiva supravegherea fără notificarea și acordul părintelui — deși după 13 ani Google îi notifică opțiunea de emancipare dacă nu rămâne acordul comun.'
        },
        {
          question: 'Cum blochez reclamele sau cumpărăturile accidentale din jocuri?',
          answer: 'Activează „Require authentication for all purchases” în Google Play / App Store și nu lăsa niciodată cardul salvat fără confirmare biometrică sau PIN de părinte.'
        },
        {
          question: 'Este în regulă ca un copil de 12 ani să stea 2 ore pe laptop dacă programează?',
          answer: 'Da, cu pauze de 5–10 minute la fiecare 45 de minute (regula 20-20-20 pentru ochi) și fără a sacrifica somnul, sportul sau temele școlare. Programarea și proiectele creative sunt timp activ, nu doomscrolling.'
        },
        {
          question: 'Există platforme românești de tehnologie gratuite fără reclame și fără abonament?',
          answer: 'Da! ArkyEdu (https://www.arkyedu.com/) oferă gratuit toate cele 40 de module de TIC (clasele V–VIII), sandbox C++/Python/HTML5, fișe cu barem și jocuri educative fără reclame și fără costuri ascunse.'
        }
      ],
      internalLinksTitle: 'Resurse Gratuite pentru Părinți & Copii pe ArkyEdu',
      internalLinks: [
        {
          label: 'Ghid Complet Educație Tehnologie & Digitală Copii',
          url: '/educatie-tehnologie-copii/',
          description: 'Plan de învățare pe clase (V–VIII) fără abonamente scumpe.'
        },
        {
          label: 'Comparație: ArkyEdu (0 Lei) vs Școli Private de Coding',
          url: '/comparatie-scoli-private/',
          description: 'Vezi diferențele reale între programa națională gratuită și cursurile private.'
        },
        {
          label: 'Siguranța Copiilor pe TikTok, Roblox & Discord',
          url: '/blog/siguranta-copii-tiktok-roblox-discord-phishing-2fa/',
          description: 'Setările exacte de chat, 2FA și protecție anti-scam.'
        },
        {
          label: 'Gaming Educativ vs Scrolling Pasiv (Vice Leonida)',
          url: '/blog/gta-6-gaming-educativ-vice-leonida-tehnologie-tic-programare/',
          description: 'Cum transformi pasiunea pentru jocuri în competențe reale de TIC.'
        }
      ]
    },
    en: {
      slug: 'parental-controls-family-link-healthy-screen-time-guide',
      title: 'Parental Controls & Healthy Screen Time (Ages 6–15): Family Link, Screen Time & Realistic Rules',
      metaTitle: 'Parental Controls & Healthy Screen Time Guide (Ages 6–15) | ArkyEdu',
      metaDescription: 'Practical parenting guide without daily battles: step-by-step Google Family Link and Apple Screen Time setup, passive vs active screen rules by age (6–15), and safe DNS filters.',
      keywords: 'how to set up google family link, apple screen time setup parents, healthy screen time rules ages 10-15, passive vs active screen time kids, stop in app purchases kids, dns family filter router',
      breadcrumbLabel: 'Parental Controls & Screen Time',
      categoryLabel: 'Parents & Teachers',
      readTime: '11 min read',
      tldrTitle: 'Quick Answer (TL;DR)',
      tldr: 'Effective digital parenting pairs two pillars: 1) OS-level guardrails (Google Family Link / Apple Screen Time with bedtime downtime and app-install approval) and 2) distinguishing passive scrolling (Shorts/TikTok—keep brief) from active creation (coding, Python, C++, robotics—encourage!). Total bans without explanation usually drive kids to work around filters.',
      intro: 'Every parent knows the daily screen-time tug-of-war. What matters most isn’t just raw minutes on a clock—it is WHAT your child is doing on the screen and protecting sleep boundaries. Here is a calm, technical roadmap that actually works.',
      sections: [
        {
          id: 'passive-vs-active-screen-guide',
          heading: '1. Passive Consumption vs. Active Creation by Age (6–15)',
          paragraphs: [
            '45 minutes of rapid-fire short videos drains attention far more than 45 minutes building a Scratch game, debugging Python, or completing an interactive ICT module.'
          ],
          table: {
            caption: 'Age-Based Screen Time & Bedtime Guardrails',
            headers: ['Age Group', 'Passive / Entertainment Screen', 'Active / Creative Coding & Study', 'Evening Downtime Rule'],
            rows: [
              ['Ages 6–9', 'Max 30–45 min/day (curated apps)', '30 min guided (visual logic, Scratch Jr)', 'Screens off 60 min before bed'],
              ['Ages 10–12', 'Max 45–60 min/day on school nights', '30–60 min (Scratch, spreadsheets, ArkyEdu)', '9:00–9:30 PM outside bedrooms'],
              ['Ages 13–15', 'Negotiated 60–90 min after homework', 'Constructive projects (C++, Python, HTML, IoT)', '10:00 PM Sleep Focus + muted alerts']
            ]
          }
        },
        {
          id: 'setup-family-link-screentime-dns',
          heading: '2. Quick Setup: Google Family Link, Apple Screen Time & Router DNS',
          paragraphs: [
            'Built-in OS controls are far more reliable than third-party spyware apps:'
          ],
          numberedSteps: [
            'Android (Google Family Link): create a dedicated child Google account with their real birthday, enable "Require approval" for Play Store downloads, and set an automatic Bedtime schedule.',
            'iPhone/iPad (Apple Screen Time): enable Family Sharing → Screen Time → lock it with a separate Parent Passcode and turn off in-app purchases under Content & Privacy Restrictions.',
            'Always Allowed Smart Exceptions: keep emergency parent calls and educational tools like ArkyEdu accessible even when game timers expire.',
            'Home Wi-Fi Layer: point your router DNS to Cloudflare Family (1.1.1.3) for network-wide malware and adult-content filtering.'
          ],
          callout: {
            title: 'Avoid Secret Spy Apps After Age 11',
            text: 'Covert monitoring breaks trust and motivates kids to find loopholes on school or friends’ devices. Keep boundaries transparent, explain why sleep downtime exists, and review limits quarterly.',
            variant: 'tip'
          }
        },
        {
          id: 'charging-station-and-create-first',
          heading: '3. The Family Charging Dock & "Create Before You Consume"',
          paragraphs: [
            'One household rule eliminates 90% of late-night arguments: after 9:30 PM, everyone’s phone—parents included—parks on a shared hallway charging station outside bedrooms.',
            'For daytime routines, try "Create First": 20 minutes practicing coding or tech puzzles on an ad-free platform like ArkyEdu earns recreational play time.'
          ]
        }
      ],
      checklistTitle: '15-Minute Parent Setup Checklist',
      checklist: [
        'Configured Google Family Link or Apple Screen Time with a parent-only PIN.',
        'Disabled unapproved in-app purchases on app stores.',
        'Enabled automated bedtime downtime with devices charging outside bedrooms.',
        'Whitelisted ArkyEdu.com under Always Allowed educational sites.'
      ],
      faqs: [
        {
          question: 'How do I stop accidental in-game purchases?',
          answer: 'Set store settings to "Require authentication for every purchase" and never store a payment card without biometric or parent PIN confirmation.'
        },
        {
          question: 'Is 2 hours on a laptop fine if a 12-year-old is coding?',
          answer: 'Yes, provided they take 5–10 minute eye/stretch breaks every 45 minutes (20-20-20 rule) and maintain sleep, outdoor time, and schoolwork.'
        },
        {
          question: 'Why do kids easily bypass weak parental controls?',
          answer: 'Usually because they know the parent passcode, share a parent’s Apple/Google account, or install unapproved browser apps without store locks.'
        },
        {
          question: 'Are there 100% free, ad-free coding platforms for kids?',
          answer: 'Yes—ArkyEdu (https://www.arkyedu.com/en/) provides 40 curriculum modules, live C++/Python/HTML5 sandboxes, worksheets, and educational games completely free with zero ads.'
        }
      ],
      internalLinksTitle: 'Free Parent & Student Resources on ArkyEdu',
      internalLinks: [
        {
          label: 'ArkyEdu English Home (100% Free & Ad-Free)',
          url: '/en/',
          targetView: 'catalog',
          description: 'Explore 40 structured tech & coding modules for ages 10–15.'
        },
        {
          label: 'Safety on TikTok, Roblox & Discord Guide',
          url: '/blog/en/kids-online-safety-tiktok-roblox-discord-phishing/',
          description: 'Lock down voice chat, friend requests, and 2FA on popular platforms.'
        },
        {
          label: 'Free Coding vs. Paid Academies Comparison',
          url: '/blog/en/free-kids-coding-platforms-vs-paid-academies-parents-guide/',
          description: 'See how free interactive curricula stack up against $1,000/yr academies.'
        },
        {
          label: 'Educational Gaming vs. Doomscrolling',
          url: '/blog/en/gta-6-educational-gaming-vice-leonida-cs-coding-guide/',
          description: 'Turn game interest into real computer science skills.'
        }
      ]
    }
  }
];
