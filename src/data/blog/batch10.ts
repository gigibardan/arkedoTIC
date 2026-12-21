import { BlogArticle } from './types';

export const BLOG_BATCH_10: BlogArticle[] = [
  {
    id: 'javascript-de-la-zero-elevi-dom-evenimente-mini-joc-browser',
    category: 'cpp-algorithms',
    gradeTagRo: 'Clasele VII–VIII · Web JS',
    gradeTagEn: 'Grades 7–8 · Web JS',
    publishedAt: '2026-12-01',
    updatedAt: '2026-12-01',
    featured: true,
    ro: {
      slug: 'javascript-de-la-zero-elevi-dom-evenimente-mini-joc-browser',
      title: 'JavaScript de la Zero pentru Elevi: DOM, Evenimente & Primul Mini-Joc Interactiv în Browser',
      metaTitle: 'JavaScript de la Zero pentru Elevi: DOM, Evenimente & Mini-Joc | ArkyEdu',
      metaDescription: 'Învață JavaScript pas cu pas direct în browser: let/const, funcții arrow, selectare DOM cu querySelector, addEventListener, localStorage și cod complet pentru un joc de reacție.',
      keywords: 'javascript pentru copii incepatori, ce este dom in javascript, addeventlistener click explicat simplu, mini joc javascript html css, let vs const javascript, sandbox html javascript browser',
      breadcrumbLabel: 'JavaScript: DOM, Evenimente & Mini-Joc',
      categoryLabel: 'Programare & Web JS',
      readTime: '14 min citire',
      tldrTitle: 'Răspuns Rapid (TL;DR)',
      tldr: 'Dacă HTML este scheletul unei pagini și CSS este designul, JavaScript (JS) este creierul care reacționează la clicuri, calculează scoruri și modifică pagina în timp real fără reîncărcare. Folosește const pentru valori fixe (let când se schimbă), document.querySelector() pentru a prinde un element HTML și element.addEventListener("click", ...) pentru a declanșa acțiuni — totul rulabil direct în Sandbox-ul HTML5 ArkyEdu.',
      intro: 'Ai construit deja un layout curat cu HTML5 și CSS Flexbox/Grid, dar butoanele încă nu fac nimic? În acest ghid treci la nivelul următor: înțelegi arborele DOM, evenimentele de mouse/tastatură, salvarea scorului în localStorage și construiești un mini-joc de viteză de reacție gata de rulat în browser.',
      sections: [
        {
          id: 'trio-web-html-css-js-si-variabile',
          heading: '1. Ce face JavaScript în browser și diferența let vs. const',
          paragraphs: [
            'Browserul citește codul HTML și construiește în memorie o hartă arborescentă numită DOM (Document Object Model). Prin JavaScript putem citi, schimba textul, adăuga clase CSS sau ascunde orice nod din acest arbore instantaneu.',
            'Regula de aur pentru variabile în JavaScript modern (ES6+): declară cu const tot ce nu își schimbă referința (de ex. butoanele selectate din pagină) și cu let doar variabilele care se modifică (ex: scor, vieți, cronometru). Evită vechiul var!'
          ],
          table: {
            caption: 'Cele 3 declarații și cele mai folosite metode DOM în JavaScript',
            headers: ['Concept JS', 'Sintaxă corectă', 'La ce îl folosești'],
            rows: [
              ['const vs. let', 'const btn = ...; let scor = 0;', 'const blochează reatribuirea accidentală; let permite modificarea valorii'],
              ['document.querySelector()', 'const titlu = document.querySelector("#titlu");', 'Selectează primul element HTML după #id, .clasa sau tag'],
              ['.textContent vs. .innerHTML', 'scorEl.textContent = `Scor: ${scor}`;', 'Preferă textContent pentru text simplu — previne atacurile XSS!'],
              ['.addEventListener()', 'btn.addEventListener("click", () => { ... });', 'Execută o funcție la click, keydown, input sau submit']
            ]
          }
        },
        {
          id: 'evenimente-si-salvare-localstorage',
          heading: '2. Evenimente (click, keydown), Timere & Salvare Record în localStorage',
          paragraphs: [
            'Spre deosebire de un program C++ clasic care rulează liniar de sus în jos și se termină, o aplicație web așteaptă evenimente de la utilizator (event-driven programming): clicuri, taste apăsate, mișcări de mouse sau expirarea unui timer setTimeout / setInterval.',
            'Vrei ca recordul (High Score) să nu dispară când elevul dă Refresh (F5)? Browserul îți oferă gratuit memoria localStorage.setItem("record_js", valoare) și localStorage.getItem("record_js").'
          ],
          bulletPoints: [
            'Folosește === (egalitate strictă) în loc de ==, ca să eviți surprizele de tip ("5" == 5 este true, dar "5" === 5 este false!).',
            'Transformă textele salvate în localStorage înapoi în numere cu Number(valoare) înainte de a le compara.',
            'Anulează reîncărcarea paginii la formulare cu event.preventDefault().'
          ]
        },
        {
          id: 'mini-joc-reactie-html-css-js',
          heading: '3. Mini-Proiect Complet: Joc „Reflex Neon” (HTML + CSS + JS într-un singur fișier)',
          paragraphs: [
            'Copiază codul complet de mai jos în tab-ul HTML5 din Sandbox-ul ArkyEdu (/sandbox/) și testează-ți timpul de reacție în milisecunde (cu salvare automată a recordului!):'
          ],
          codeBlock: {
            title: 'Mini-Joc Browser: Tester Viteză de Reacție (HTML5 + CSS + JavaScript)',
            language: 'html',
            code: `<!DOCTYPE html>
<html lang="ro">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Reflex Neon JS</title>
  <style>
    body { font-family: system-ui, sans-serif; background: #0f172a; color: #f8fafc; text-align: center; padding: 24px; }
    #zona { margin: 20px auto; max-width: 380px; padding: 48px 20px; border-radius: 16px;
            background: #1e293b; border: 2px solid #334155; cursor: pointer; font-weight: 700; font-size: 1.1rem; }
    #zona.gata { background: #059669; border-color: #34d399; color: #fff; }
  </style>
</head>
<body>
  <h2>Reflex Neon ⚡ Mini-Joc JavaScript</h2>
  <p>Record: <strong id="best">--</strong> ms</p>
  <div id="zona">Apasă aici ca să pornești testul!</div>

  <script>
    const zona = document.querySelector("#zona");
    const bestEl = document.querySelector("#best");
    let stare = "idle", startTime = 0, timerId = null;
    let best = Number(localStorage.getItem("reflex_best")) || 0;
    if (best > 0) bestEl.textContent = best;

    zona.addEventListener("click", () => {
      if (stare === "idle") {
        stare = "waiting";
        zona.className = "";
        zona.textContent = "Așteaptă culoarea VERDE...";
        const delay = 1200 + Math.random() * 2000;
        timerId = setTimeout(() => {
          stare = "ready";
          startTime = performance.now();
          zona.className = "gata";
          zona.textContent = "ACUM! APASĂ!";
        }, delay);
      } else if (stare === "waiting") {
        clearTimeout(timerId);
        stare = "idle";
        zona.textContent = "Prea devreme! Apasă iar.";
      } else if (stare === "ready") {
        const ms = Math.round(performance.now() - startTime);
        stare = "idle";
        zona.className = "";
        if (best === 0 || ms < best) {
          best = ms;
          localStorage.setItem("reflex_best", String(best));
          bestEl.textContent = best;
        }
        zona.textContent = \`Timp: \${ms} ms! Apasă pentru o nouă rundă.\`;
      }
    });
  </script>
</body>
</html>`,
            caption: 'Folosește performance.now() pentru măsurare de înaltă precizie la milisecundă și template literals (`...`) pentru afișare.'
          },
          callout: {
            title: 'De ce textContent și NU innerHTML pentru scoruri sau nume?',
            text: 'Dacă pui direct date tastate de utilizator în innerHTML, cineva poate injecta cod malițios <script> (atac XSS). textContent tratează orice text strict ca șir sigur de afișat.',
            variant: 'warning'
          }
        }
      ],
      checklistTitle: 'Checklist JavaScript curat pentru elevi',
      checklist: [
        'Am folosit const pentru referințe DOM fixe și let pentru variabile care se modifică (zero var).',
        'Am verificat egalitatea cu === în loc de ==.',
        'Am folosit .textContent în locul .innerHTML când afișez texte sau scoruri.',
        'Am pus tag-ul <script> la finalul <body> (sau cu atributul defer) ca DOM-ul să fie deja încărcat.'
      ],
      faqs: [
        {
          question: 'JavaScript și Java sunt același limbaj de programare?',
          answer: 'Nu! În ciuda numelui similar ales în 1995 din motive de marketing, JavaScript este limbajul nativ al browserelor web, cu sintaxă flexibilă și tipare dinamică, în timp ce Java este un limbaj compilat strict tipat folosit în aplicații enterprise și Android.'
        },
        {
          question: 'De ce primește document.querySelector() valoarea null?',
          answer: 'Fie selectorul (#id sau .clasa) are o greșeală de scriere, fie scriptul a rulat în <head> înainte ca elementul HTML să existe în pagină. Mută <script> înainte de </body> sau folosește defer.'
        },
        {
          question: 'Cum salvez un obiect sau o listă întreagă în localStorage?',
          answer: 'localStorage stochează doar șiruri de text. Convertești lista cu JSON.stringify(lista) la salvare și o citești înapoi cu JSON.parse(localStorage.getItem("cheie")).'
        },
        {
          question: 'Pot testa cod HTML + CSS + JavaScript direct pe ArkyEdu fără să instalez VS Code?',
          answer: 'Da! În Sandbox-ul ArkyEdu (/sandbox/), selectezi modul HTML5 și lipești pagina cu tot cu <style> și <script> pentru previzualizare instant.'
        }
      ],
      internalLinksTitle: 'Testează HTML5, CSS & JS Live pe ArkyEdu',
      internalLinks: [
        {
          label: 'Vibe Coding, Roblox Obby & Geometry Dash: Jocuri 2D la 60 FPS',
          url: '/blog/vibe-coding-roblox-obby-geometry-dash-creare-jocuri-ai-60fps-web-audio/',
          description: 'Cum construiești propriul joc cu AI, Delta Time și sinteză Web Audio.'
        },
        {
          label: 'Sandbox HTML5, CSS & JavaScript Live',
          url: '/sandbox/',
          targetView: 'sandbox',
          description: 'Rulează mini-jocul Reflex Neon direct în browser fără instalare.'
        },
        {
          label: 'CSS Flexbox, Grid & Design Responsive',
          url: '/blog/css-flexbox-grid-design-responsive-primul-site-web-elevi/',
          description: 'Pregătește layout-ul modern înainte de a adăuga JavaScript.'
        },
        {
          label: 'Test cu Barem Clasa a VIII-a: HTML5, CSS & HTTPS',
          url: '/fise/test-cu-barem-clasa-8-web-design-html5-semantic-css-https/',
          targetView: 'fise',
          description: 'Verifică-ți cunoștințele web cu evaluare automată 1–10.'
        },
        {
          label: 'Modulul Web Design & Publicare Site (Clasa VIII)',
          url: '/cursuri/g8_web_b/',
          missionId: 'g8_web_b',
          description: 'Lecție interactivă despre stilizare și publicare web.'
        }
      ]
    },
    en: {
      slug: 'javascript-for-kids-dom-events-first-browser-game-guide',
      title: 'JavaScript for Beginners: DOM Manipulation, Events & Your First Browser Mini-Game',
      metaTitle: 'JavaScript for Beginners: DOM, Events & Mini-Game | ArkyEdu',
      metaDescription: 'Learn modern JavaScript step by step in your browser: let vs const, querySelector, addEventListener, localStorage high scores, and a runnable HTML+CSS+JS reaction game.',
      keywords: 'javascript for kids beginners, dom manipulation queryselector explained, addeventlistener click tutorial, simple javascript browser mini game, let vs const javascript, html css js sandbox',
      breadcrumbLabel: 'JavaScript: DOM & Browser Game',
      categoryLabel: 'Coding & Web JS',
      readTime: '14 min read',
      tldrTitle: 'Quick Answer (TL;DR)',
      tldr: 'HTML builds page structure, CSS styles it, and JavaScript (JS) adds real interactivity—reacting to clicks, updating scores, and saving records without reloading. Use const by default (let only when values change), document.querySelector() to grab elements, and addEventListener("click", ...) to respond to user actions.',
      intro: 'Once your HTML5 and CSS Grid layout looks sharp, JavaScript brings buttons, timers, and animations to life. Here is everything students need to manipulate the DOM safely and build a playable browser reaction game in one file.',
      sections: [
        {
          id: 'dom-let-const-basics',
          heading: '1. The Browser DOM Tree and Modern let vs. const',
          paragraphs: [
            'When a browser loads HTML, it builds an in-memory tree called the DOM (Document Object Model). JavaScript lets you inspect, update text, toggle CSS classes, and create nodes dynamically.',
            'Always declare variables with const unless you specifically plan to reassign them later (like score counters or timers, where you use let). Avoid legacy var.'
          ],
          table: {
            caption: 'Core Browser JavaScript Building Blocks',
            headers: ['Concept', 'Modern Syntax', 'Purpose'],
            rows: [
              ['const vs. let', 'const btn = ...; let score = 0;', 'const prevents accidental reassignment; let allows updates'],
              ['document.querySelector()', 'const title = document.querySelector("#title");', 'Selects the first matching HTML node via CSS selector'],
              ['.textContent vs. .innerHTML', 'scoreEl.textContent = `Score: ${score}`;', 'Prefer textContent for plain strings to prevent XSS bugs'],
              ['.addEventListener()', 'btn.addEventListener("click", () => { ... });', 'Attaches interactive handlers for click, keydown, or input']
            ]
          }
        },
        {
          id: 'events-timers-localstorage',
          heading: '2. Events, Precision Timers & Persistent High Scores (localStorage)',
          paragraphs: [
            'Web apps are event-driven: they wait for user clicks, key presses, or asynchronous timers (setTimeout / setInterval).',
            'To keep a student’s personal best score across page refreshes, store it locally using localStorage.setItem("reflex_best", value) and read it back on load.'
          ],
          bulletPoints: [
            'Always compare with strict equality === instead of == ("5" === 5 is safely false).',
            'Convert stored localStorage strings back to numbers with Number(value).',
            'Call event.preventDefault() inside form submit handlers to prevent unwanted reloads.'
          ]
        },
        {
          id: 'runnable-neon-reflex-game',
          heading: '3. Complete Runnable Mini-Game: "Neon Reflex" (HTML + CSS + JS)',
          paragraphs: [
            'Paste this self-contained file into ArkyEdu’s HTML5 Sandbox (/sandbox/en/) to measure your millisecond reaction speed with persistent high scores:'
          ],
          codeBlock: {
            title: 'Browser Mini-Game: Neon Reflex Tester (HTML5 + CSS + JS)',
            language: 'html',
            code: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Neon Reflex JS</title>
  <style>
    body { font-family: system-ui, sans-serif; background: #0f172a; color: #f8fafc; text-align: center; padding: 24px; }
    #pad { margin: 20px auto; max-width: 380px; padding: 48px 20px; border-radius: 16px;
           background: #1e293b; border: 2px solid #334155; cursor: pointer; font-weight: 700; font-size: 1.1rem; }
    #pad.go { background: #059669; border-color: #34d399; color: #fff; }
  </style>
</head>
<body>
  <h2>Neon Reflex ⚡ JavaScript Mini-Game</h2>
  <p>Best Score: <strong id="best">--</strong> ms</p>
  <div id="pad">Tap here to start the test!</div>

  <script>
    const pad = document.querySelector("#pad");
    const bestEl = document.querySelector("#best");
    let state = "idle", startTime = 0, timerId = null;
    let best = Number(localStorage.getItem("reflex_best")) || 0;
    if (best > 0) bestEl.textContent = best;

    pad.addEventListener("click", () => {
      if (state === "idle") {
        state = "waiting";
        pad.className = "";
        pad.textContent = "Wait for GREEN...";
        const delay = 1200 + Math.random() * 2000;
        timerId = setTimeout(() => {
          state = "ready";
          startTime = performance.now();
          pad.className = "go";
          pad.textContent = "NOW! CLICK!";
        }, delay);
      } else if (state === "waiting") {
        clearTimeout(timerId);
        state = "idle";
        pad.textContent = "Too soon! Tap to retry.";
      } else if (state === "ready") {
        const ms = Math.round(performance.now() - startTime);
        state = "idle";
        pad.className = "";
        if (best === 0 || ms < best) {
          best = ms;
          localStorage.setItem("reflex_best", String(best));
          bestEl.textContent = best;
        }
        pad.textContent = \`Time: \${ms} ms! Tap to play again.\`;
      }
    });
  </script>
</body>
</html>`,
            caption: 'performance.now() gives sub-millisecond timing accuracy while template literals keep UI updates concise.'
          },
          callout: {
            title: 'Prefer textContent Over innerHTML',
            text: 'Inserting unvalidated user text into innerHTML opens Cross-Site Scripting (XSS) risks. Using textContent treats everything safely as literal text.',
            variant: 'warning'
          }
        }
      ],
      checklistTitle: 'Clean Student JavaScript Checklist',
      checklist: [
        'Use const by default and let only for changing counters or state.',
        'Always compare values using === rather than ==.',
        'Use .textContent instead of .innerHTML when displaying user text or numbers.',
        'Place <script> right before </body> (or use defer) so DOM nodes already exist.'
      ],
      faqs: [
        {
          question: 'Are Java and JavaScript the same language?',
          answer: 'No! Aside from similar branding in 1995, JavaScript runs natively inside web browsers with dynamic typing, whereas Java is a compiled statically typed language used heavily on backends and Android.'
        },
        {
          question: 'Why does document.querySelector() return null?',
          answer: 'Either the CSS selector typo (#id vs .class) does not match, or your script executed in <head> before the HTML element finished parsing.'
        },
        {
          question: 'How do I store arrays or objects in localStorage?',
          answer: 'Serialize arrays/objects into strings using JSON.stringify(data) before calling setItem, and parse back with JSON.parse(raw).'
        },
        {
          question: 'Can I test HTML + CSS + JavaScript in my browser without installing tools?',
          answer: 'Yes! Open ArkyEdu’s Live Sandbox (/sandbox/en/) and switch to the HTML5 tab to preview full HTML+CSS+JS snippets instantly.'
        }
      ],
      internalLinksTitle: 'Run HTML5, CSS & JS Live on ArkyEdu',
      internalLinks: [
        {
          label: 'Vibe Coding, Roblox Obby & Geometry Dash: 2D Games at 60 FPS',
          url: '/blog/en/vibe-coding-roblox-obby-geometry-dash-ai-game-dev-60fps-web-audio/',
          description: 'Build browser games with AI, Delta Time loops, and Web Audio.'
        },
        {
          label: 'Live HTML5, CSS & JS Browser Sandbox',
          url: '/sandbox/en/',
          targetView: 'sandbox',
          description: 'Paste the Neon Reflex game and tweak timers right in your browser.'
        },
        {
          label: 'CSS Flexbox, Grid & Responsive Design Guide',
          url: '/blog/en/css-flexbox-grid-responsive-web-design-student-guide/',
          description: 'Style responsive page layouts before adding JavaScript logic.'
        },
        {
          label: 'Grade 8 HTML5, CSS & HTTPS Practice Exam',
          url: '/fise/en/grade-8-html5-semantics-css-flexbox-https-dns-exam/',
          targetView: 'fise',
          description: 'Test web fundamentals with automated 100-point scoring.'
        },
        {
          label: 'ICT & CS Bilingual Glossary',
          url: '/glosar/en/',
          targetView: 'glossary',
          description: 'Review HTML5, HTTP/HTTPS, DNS, and programming logic terms.'
        }
      ]
    }
  },
  {
    id: 'editare-audio-video-grafica-proiecte-scolare-wavepad-videopad-creative-commons',
    category: 'excel-office',
    gradeTagRo: 'Clasele VI–VII · Multimedia',
    gradeTagEn: 'Grades 6–7 · Multimedia',
    publishedAt: '2026-12-01',
    updatedAt: '2026-12-01',
    featured: false,
    ro: {
      slug: 'editare-audio-video-grafica-proiecte-scolare-wavepad-videopad-creative-commons',
      title: 'Editare Audio, Video & Grafică Vectorială la Școală: WavePad, VideoPad & Licențe Creative Commons',
      metaTitle: 'Editare Audio, Video & Creative Commons (WavePad & VideoPad) | ArkyEdu',
      metaDescription: 'Ghid complet pentru proiectele multimedia (Clasa a VII-a): diferența WAV vs MP3, editare nedistructivă în WavePad, timeline & keyframe în VideoPad, vector SVG vs PNG și drepturi de autor.',
      keywords: 'editare audio wavepad clasa 7, montaj video videopad scoala, diferenta wav vs mp3 44.1 khz, grafica vectoriala svg vs raster png, licente creative commons cc by proiecte, export video 1080p 30fps',
      breadcrumbLabel: 'Audio, Video, Vectori & Copyright',
      categoryLabel: 'Multimedia & Birotică',
      readTime: '12 min citire',
      tldrTitle: 'Răspuns Rapid (TL;DR)',
      tldr: 'În proiectele multimedia de gimnaziu (manual clasa a VII-a), regulile esențiale sunt: 1) înregistrează sunetul necomprimat (WAV 44.1 kHz) și exportă MP3 doar la final (normalize + fade-in/fade-out), 2) montează pe piste separate (Video, Audio Voiceover, Muzică de fundal -18 dB) exportând MP4 (H.264, 1080p, 30 fps), 3) folosește SVG pentru logo-uri scalabile fără pixelare și verifică mereu licențele Creative Commons (CC0 / CC BY) ca să nu încalci drepturile de autor.',
      intro: 'De la podcasturi școlare și documentare video până la afișe digitale în Canva sau Inkscape, elevii de clasa a VI-a și a VII-a produc conținut multimedia zilnic. Diferența dintre un proiect amator și unul de nota 10 stă în formate corecte, niveluri audio echilibrate și respectarea licențelor legale.',
      sections: [
        {
          id: 'editare-audio-wavepad-wav-vs-mp3',
          heading: '1. Editare Audio (WavePad / Audacity): De ce edităm în WAV și exportăm MP3',
          paragraphs: [
            'Sunetul digital se măsoară prin rata de eșantionare (Sample Rate — standardul CD este 44.100 Hz / 44.1 kHz, adică 44.100 de măsurători pe secundă) și adâncimea de biți (16-bit).',
            'Nu lăsa niciodată o pauză bruscă sau un „poc” la începutul și sfârșitul vocii: aplică Fade In (0.2s) și Fade Out (0.5s), elimină zgomotul de fond (Noise Reduction) și normalizează volumul la -1 dB ca să nu distorsioneze (clipping).'
          ],
          table: {
            caption: 'Formate Audio, Video & Grafică esențiale la TIC (Clasele VI–VII)',
            headers: ['Tip fișier', 'Format Recomandat', 'Avantaj cheie', 'Când îl eviți'],
            rows: [
              ['Audio editabil', 'WAV (necomprimat)', 'Calitate 100% lossless fără pierderi la re-salvare', 'Trimitere pe email/WhatsApp (fișiere mari)'],
              ['Audio distribuție', 'MP3 (192–320 kbps)', 'Dimensiune redusă de ~10× cu sunet clar', 'Arhivare master de studio'],
              ['Video final', 'MP4 (codec H.264, 30 fps)', 'Compatibil cu orice telefon, TV și YouTube/Classroom', 'AVI necomprimat (ocupă zeci de GB!)'],
              ['Grafică & Logo', 'SVG (vectorial) vs. PNG', 'SVG se mărește infinit fără pixeli; PNG are fundal transparent', 'JPG pentru text/logo (lasă artefacte neclare)']
            ]
          }
        },
        {
          id: 'montaj-video-videopad-multitrack-keyframe',
          heading: '2. Montaj Video Multitrack (VideoPad / CapCut Desktop): Timeline, B-Roll & Keyframe',
          paragraphs: [
            'Un editor video profesionist nu lipește doar clipuri cap la cap: lucrează pe piste suprapuse (Multitrack). Pista 1 conține filmarea principală sau captura de ecran, Pista 2 conține titlurile/textele sau imaginile B-Roll explicative, iar pe pistele audio separi vocea de muzica de fundal.',
            'Greșeala nr. 1 la prezentările elevilor: muzica de fundal este la fel de tare ca vocea! Scade volumul muzicii între -18 dB și -24 dB (Audio Ducking) ca narațiunea să se audă cristal.'
          ],
          bulletPoints: [
            'Keyframe (Cadru cheie): marchezi poziția/scara la secunda 0 și la secunda 3, iar editorul calculează automat mișcarea fluidă (pan/zoom) între ele.',
            'Regula tranzițiilor: folosește tăieturi curate (Cut) în 85% din cazuri și Crossfade discret doar la schimbarea capitolului.',
            'Aspect Ratio: 16:9 (1920×1080) pentru YouTube/laptop/proiector școlar vs. 9:16 (1080×1920) pentru Shorts/Reels.'
          ]
        },
        {
          id: 'drepturi-autor-creative-commons',
          heading: '3. Drepturi de Autor & Licențe Creative Commons: Cum citezi corect sursele',
          paragraphs: [
            'Doar pentru că o poză apare pe Google Images sau o melodie pe YouTube nu înseamnă că ai voie s-o folosești în proiectul tău public! Folosește surse libere cu licențe deschise și trece creditele la final (Credits):'
          ],
          numberedSteps: [
            'CC0 / Public Domain (ex: Unsplash, Pexels, Wikimedia PD): utilizare complet gratuită chiar și fără citare obligatorie (dar citarea rămâne un semn de bun-simț academic).',
            'CC BY (Attribution): poți folosi și modifica imaginea/muzica gratuit, cu condiția OBLIGATORIE de a menționa numele autorului și licența în genericul de final.',
            'CC BY-NC (Non-Commercial): permisă exclusiv pentru proiecte școlare/educative non-profit, interzisă în reclame monetizate.',
            'Copyright complet (© Toate drepturile rezervate): interzisă republicarea fără acord scris — evită melodiile comerciale populare dacă publici clipul online.'
          ],
          callout: {
            title: 'Formula rapidă de citare a unei imagini/melodii CC BY',
            text: '„Muzică: [Titlu piesă] de [Autor] — Licență CC BY 4.0 (sursa: link)”. O singură linie pe ultimul slide te ferește de acuzații de plagiat sau blocarea clipului.',
            variant: 'tip'
          }
        }
      ],
      checklistTitle: 'Checklist Proiect Audio-Video de Nota 10',
      checklist: [
        'Vocea este clară, fără zgomot de fond și cu muzica de fundal redusă la -20 dB.',
        'Am eliminat pauzele lungi de la început/final și am aplicat Fade In / Fade Out audio.',
        'Video-ul este exportat în format .mp4 (H.264, 1920×1080, 30 fps) și are dimensiune rezonabilă.',
        'Toate imaginile și melodiile folosite au licență liberă (CC0 / CC BY) și sunt citate la final.'
      ],
      faqs: [
        {
          question: 'Care este diferența dintre grafică raster (PNG/JPG) și grafică vectorială (SVG)?',
          answer: 'Grafica raster este formată dintr-o grilă fixă de pixeli (dacă mărești mult un JPG mic, devine pixelat/în ceață). Grafica vectorială (SVG) salvează formule matematice pentru linii și curbe, deci un logo SVG rămâne perfect clar și pe un ecran de telefon, și pe un banner de 10 metri.'
        },
        {
          question: 'De ce fișierul meu video exportat are 2 GB pentru doar 3 minute?',
          answer: 'Probabil ai exportat în format .avi necomprimat sau la un bitrate imens (50+ Mbps). Alege MP4 (codec H.264) la 1080p 30 fps și bitrate 8–12 Mbps: 3 minute vor ocupa doar ~180–250 MB la calitate excelentă.'
        },
        {
          question: 'Când folosesc PNG și când folosesc JPG pentru un proiect școlar?',
          answer: 'Folosește PNG pentru diagrame, capturi de ecran cu text și elemente decupate cu fundal transparent. Folosește JPG (sau WebP) pentru fotografii reale de peisaj/natură.'
        },
        {
          question: 'Ce înseamnă 44.1 kHz la setările audio din WavePad?',
          answer: 'Înseamnă că sunetul analogic este eșantionat (măsurat) de 44.100 de ori în fiecare secundă, suficient pentru a reda fidel toate frecvențele auzite de urechea umană (până la ~20 kHz).'
        }
      ],
      internalLinksTitle: 'Exersează Multimedia & Grafică pe ArkyEdu',
      internalLinks: [
        {
          label: 'Editare Audio & Sunet Digital WavePad (Clasa VII)',
          url: '/cursuri/g7_audio_a/',
          missionId: 'g7_audio_a',
          description: 'Misiune interactivă despre frecvență, WAV vs MP3 și efecte audio.'
        },
        {
          label: 'Montaj Video & Keyframes VideoPad (Clasa VII)',
          url: '/cursuri/g7_video_b/',
          missionId: 'g7_video_b',
          description: 'Învață timeline-ul multitrack, tranzițiile și exportul MP4.'
        },
        {
          label: 'Fișă Practică Word, Audio WavePad & GIS (Clasa VII)',
          url: '/fise/fisa-practica-clasa-7-tehnoredactare-word-audio-wavepad-gis/',
          targetView: 'fise',
          description: 'Testează-ți cunoștințele multimedia cu barem oficial 100p.'
        },
        {
          label: 'Ghid Prezentări PowerPoint 6×6 & Modelare 3D',
          url: '/blog/prezentari-powerpoint-regula-6x6-modelare-3d-scoala/',
          description: 'Combină grafica, contrastul și animațiile curate în slide-uri.'
        }
      ]
    },
    en: {
      slug: 'audio-video-editing-school-projects-wavepad-videopad-creative-commons',
      title: 'Audio, Video & Vector Graphics for School Projects: WavePad, VideoPad & Creative Commons',
      metaTitle: 'Audio, Video Editing & Creative Commons Guide | ArkyEdu',
      metaDescription: 'Practical multimedia guide for middle school students: WAV vs MP3 (44.1 kHz), multitrack video timeline & keyframes, SVG vs PNG graphics, and Creative Commons copyright rules.',
      keywords: 'audio editing wavepad students, video editing timeline keyframes middle school, wav vs mp3 44.1 khz, vector svg vs raster png, creative commons licenses school projects, mp4 h264 1080p export',
      breadcrumbLabel: 'Audio, Video, Vector & Copyright',
      categoryLabel: 'Multimedia & Office',
      readTime: '12 min read',
      tldrTitle: 'Quick Answer (TL;DR)',
      tldr: 'For top school multimedia projects: 1) record and edit lossless audio (WAV 44.1 kHz), normalize to -1 dB, add Fade In/Out, and export MP3 only at the end; 2) edit video on separate tracks (video, B-roll/titles, voice, and background music lowered to -20 dB) and export MP4 (H.264, 1080p, 30 fps); 3) use SVG for crisp scalable logos and always credit CC BY / CC0 sources.',
      intro: 'From classroom podcasts and science explainers to digital posters, students create multimedia every week. Knowing the right file formats, audio mixing levels, and Creative Commons rules separates polished projects from pixelated or copyright-blocked uploads.',
      sections: [
        {
          id: 'audio-editing-wav-vs-mp3',
          heading: '1. Audio Editing Basics: Why Edit in WAV (44.1 kHz) and Export MP3',
          paragraphs: [
            'Digital sound captures snapshots at a Sample Rate (CD standard is 44,100 Hz / 44.1 kHz) and bit depth (16-bit). Edit master recordings in uncompressed WAV so repeated saves never degrade quality, then export compressed MP3 (192–320 kbps) to share.',
            'Always apply short Fade In (0.2s) and Fade Out (0.5s) curves at clip edges to prevent audible clicks, run Noise Reduction on steady room hum, and normalize peaks around -1 dB.'
          ],
          table: {
            caption: 'Essential Multimedia File Formats for School Projects',
            headers: ['Category', 'Best Format', 'Key Strength', 'When to Avoid'],
            rows: [
              ['Editable Audio', 'WAV (lossless)', 'Zero compression artifacts while editing', 'Email attachments (large file sizes)'],
              ['Final Audio', 'MP3 (192–320 kbps)', '~10× smaller size with clean playback', 'Repeated multi-generation re-editing'],
              ['Final Video', 'MP4 (H.264, 30 fps)', 'Plays everywhere (phones, YouTube, smartboards)', 'Uncompressed AVI (huge gigabyte files)'],
              ['Logos vs Photos', 'SVG (vector) / PNG / JPG', 'SVG scales infinitely; PNG keeps transparency', 'JPG for sharp text or icons (creates blur)']
            ]
          }
        },
        {
          id: 'multitrack-video-keyframes',
          heading: '2. Multitrack Video Editing: Timelines, B-Roll & Keyframes',
          paragraphs: [
            'Stack media on distinct tracks: main screen/camera on Track 1, overlays and titles on Track 2, narration on Audio 1, and background music ducked down to -18 dB to -24 dB on Audio 2 so voice stays clear.',
            'A Keyframe stores an object’s position, scale, or opacity at two timestamps—letting the editor animate smooth pans, zooms, or slide-ins automatically.'
          ],
          bulletPoints: [
            'Use simple straight cuts 85% of the time; save fades for chapter transitions.',
            'Match aspect ratio to screen: 16:9 (1920×1080) for laptops/YouTube vs. 9:16 for vertical clips.'
          ]
        },
        {
          id: 'creative-commons-copyright',
          heading: '3. Copyright & Creative Commons Licenses Made Simple',
          paragraphs: [
            'Images and songs found via web search are usually protected by copyright. Filter for open licenses and add clean credits at the end of your project:'
          ],
          numberedSteps: [
            'CC0 / Public Domain (e.g., Unsplash, Pexels, Wikimedia PD): free to reuse without legal restrictions.',
            'CC BY (Attribution): free to reuse and remix as long as you credit the author, title, and license.',
            'CC BY-NC (Non-Commercial): ideal for non-profit school assignments, never for monetized ads.',
            'All Rights Reserved (©): avoid using copyrighted pop songs or commercial graphics without permission.'
          ],
          callout: {
            title: 'One-Line CC BY Credit Template',
            text: '"Music: [Track Title] by [Creator] — Licensed under CC BY 4.0 (source link)". Including a credits slide teaches real digital citizenship.',
            variant: 'tip'
          }
        }
      ],
      checklistTitle: 'A+ Multimedia Project Checklist',
      checklist: [
        'Narration is clear with background music lowered around -20 dB.',
        'Applied Fade In / Fade Out audio envelopes to eliminate pops.',
        'Exported final video as MP4 (H.264, 1080p, 30 fps).',
        'Verified CC0 / CC BY permissions and added a Credits slide at the end.'
      ],
      faqs: [
        {
          question: 'What is the difference between vector (SVG) and raster (PNG/JPG) graphics?',
          answer: 'Raster images are grids of fixed pixels that blur when enlarged far past native size. Vector graphics (SVG) store math paths, staying razor-sharp at any zoom level.'
        },
        {
          question: 'Why did my 3-minute exported video turn into a 2 GB file?',
          answer: 'It was likely exported as uncompressed AVI or at an extreme bitrate. Choose MP4 (H.264) at 1080p 30 fps with an 8–12 Mbps bitrate to keep files compact and crisp.'
        },
        {
          question: 'When should students pick PNG over JPG?',
          answer: 'Pick PNG for screenshots, UI diagrams, text overlays, and transparent stickers; pick JPG for real-world camera photographs.'
        },
        {
          question: 'What does 44.1 kHz sample rate mean?',
          answer: 'It measures the sound wave 44,100 times per second, capturing the full range of human hearing cleanly.'
        }
      ],
      internalLinksTitle: 'Practice Multimedia & Graphics on ArkyEdu',
      internalLinks: [
        {
          label: 'Grade 7 Practical Sheet: Word, WavePad Audio & GIS',
          url: '/fise/en/grade-7-practical-sheet-word-typography-wavepad-audio-gis-maps/',
          targetView: 'fise',
          description: 'Test audio, typography, and digital mapping skills with a 100-point rubric.'
        },
        {
          label: 'PowerPoint 6×6 Rule & 3D Modeling Guide',
          url: '/blog/en/powerpoint-6x6-rule-school-presentations-paint-3d-guide/',
          description: 'Pair clean visuals, contrast ratios, and 3D assets in presentations.'
        },
        {
          label: 'CS & ICT Bilingual Glossary',
          url: '/glosar/en/',
          targetView: 'glossary',
          description: 'Review RGB pixels, keyframe timelines, resolution, and multitrack audio.'
        },
        {
          label: 'Interactive ICT Educational Arcade',
          url: '/arcade/en/',
          targetView: 'arcade',
          description: 'Reinforce multimedia, hardware, and binary skills through games.'
        }
      ]
    }
  },
  {
    id: 'extensii-fisiere-arhive-zip-ransomware-verificare-virustotal-ghid',
    category: 'cyber-safety',
    gradeTagRo: 'Clasele V–VIII · Securitate PC',
    gradeTagEn: 'Grades 5–8 · Malware Defense',
    publishedAt: '2026-12-01',
    updatedAt: '2026-12-01',
    featured: true,
    ro: {
      slug: 'extensii-fisiere-arhive-zip-ransomware-verificare-virustotal-ghid',
      title: 'Extensii de Fișiere, Arhive ZIP, Ransomware & Verificare Sigură cu VirusTotal (Ghid PC & Telefon)',
      metaTitle: 'Extensii Fișiere, Arhive ZIP, Ransomware & VirusTotal | ArkyEdu',
      metaDescription: 'Cum identifici fișierele periculoase (.exe, .bat, .apk, .docm, dublă extensie tema.pdf.exe) înainte să dai dublu clic: setare extensii vizibile în Windows 11, arhive ZIP și scanare VirusTotal.',
      keywords: 'extensii fisiere periculoase windows exe bat apk, cum activez extensii fisiere windows 11, verificare virus fisier virustotal, ce este ransomware criptare fisiere, capcana dubla extensie pdf exe, siguranta descarcari moduri jocuri',
      breadcrumbLabel: 'Extensii Fișiere, Malware & VirusTotal',
      categoryLabel: 'Siguranță Online',
      readTime: '12 min citire',
      tldrTitle: 'Răspuns Rapid (TL;DR)',
      tldr: 'Windows ascunde implicit extensiile fișierelor cunoscute — permițând atacatorilor să deghizeze un virus executabil în tema_mate.pdf.exe! Primul pas pe orice calculator: activează „File name extensions” în File Explorer. Nu rula niciodată fișiere .exe, .bat, .vbs, .scr, .lnk sau .apk descărcate din linkuri de Discord/YouTube înainte să le verifici pe VirusTotal.com și să ai activat Windows Defender + backup offline.',
      intro: 'Majoritatea infecțiilor cu malware (Infostealers care fură conturi de Steam/Discord/Roblox sau Ransomware care criptează toate pozele din calculator) nu intră prin „hacking” magic, ci printr-un simplu dublu clic pe un fișier mascat într-o arhivă ZIP sau într-un „mod gratuit”. Hai să înveți cum să citești extensiile reale ca un specialist cyber.',
      sections: [
        {
          id: 'extensii-sigure-vs-periculoase-tabel',
          heading: '1. Extensii pasive (sigure) vs. Extensii executabile (periculoase) & Capcana Dublei Extensii',
          paragraphs: [
            'Extensia este sufixul de după ultimul punct din numele fișierului și îi spune sistemului de operare dacă fișierul conține doar date statice (o poză, un text) sau instrucțiuni care rulează direct cod pe procesor.',
            'Capcana clasică: un fișier numit Referat_Istorie.pdf.exe are ca extensie reală .exe (program executabil Windows!), nu .pdf! Dacă Windows ascunde extensia finală, elevul vede doar „Referat_Istorie.pdf” și dă dublu clic direct în capcană.'
          ],
          table: {
            caption: 'Clasificarea extensiilor de fișiere după nivelul de risc',
            headers: ['Categorie', 'Extensii tipice', 'Nivel Risc', 'Regulă de siguranță'],
            rows: [
              ['Documente & Text pur', '.txt, .csv, .md, .pdf (în browser)', 'Scăzut', 'Atenție totuși la linkurile din interiorul PDF-urilor suspecte!'],
              ['Office cu Macro-uri', '.docm, .xlsm, .pptm', 'RIDICAT', 'Nu apăsa „Enable Content / Macros” pe fișiere din surse necunoscute!'],
              ['Executabile & Scripturi PC', '.exe, .msi, .bat, .cmd, .ps1, .vbs, .scr', 'CRITIC', 'Rulează COD direct! Niciodată din linkuri Discord/YouTube/torrent'],
              ['Aplicații Android', '.apk', 'CRITIC', 'Instalează doar din Google Play Store, nu „APK-uri modate cu bani infiniți”'],
              ['Arhive', '.zip, .rar, .7z', 'Mediu/Ridicat', 'Pot ascunde .exe-uri cu parolă ca să ocolească scanarea de email!']
            ]
          }
        },
        {
          id: 'activare-extensii-windows-11-si-virustotal',
          heading: '2. 3 Pași obligatorii înainte de a deschide orice fișier descărcat',
          paragraphs: [
            'Configurează Windows o singură dată și transformă verificarea în reflex automat:'
          ],
          numberedSteps: [
            'Activează extensiile reale în Windows 11: deschide File Explorer → butonul „View” (Vizualizare) → „Show” (Afișare) → bifează „File name extensions” (Extensii nume fișiere). Acum vezi imediat orice .exe ascuns.',
            'Scanează pe VirusTotal.com înainte de execuție: încarcă fișierul suspect (sau lipește linkul / hash-ul SHA-256) pe virustotal.com pentru a-l verifica gratuit simultan cu peste 70 de motoare antivirus (Bitdefender, Kaspersky, Microsoft Defender, ESET).',
            'Atenție la arhivele ZIP cu parolă din email/Discord: hackerii pun parola în mesaj (ex: „parola: 1234”) special pentru că antivirusul de pe Gmail sau Discord nu poate decripta și citi un ZIP parolat înainte să îl descarci!'
          ]
        },
        {
          id: 'ransomware-si-infostealers-cum-te-aperi',
          heading: '3. Cum funcționează Ransomware-ul & Infostealers (și de ce Backup-ul 3-2-1 te salvează)',
          paragraphs: [
            'Un Infostealer este un virus silențios (adesea ascuns în „Free Robux Generator” sau „GTA/Minecraft FPS Booster”) care în 3 secunde copiază toate parolele salvate și token-urile de sesiune din Chrome/Discord fără să lase vreun semn pe ecran.',
            'Un Ransomware criptează toate documentele, proiectele și pozele tale cu o cheie matematică și cere bani (răscumpărare) pentru decriptare. Plata nu garantează recuperarea datelor — singura protecție 100% reală este copia de siguranță deconectată (Regula 3-2-1: 3 copii, 2 medii diferite, 1 copie offline/cloud).'
          ],
          callout: {
            title: 'Semn roșu pe Discord sau YouTube: „Dezactivează Windows Defender înainte de instalare!”',
            text: 'Nicio aplicație curată, niciun joc legitim și niciun proiect școlar nu îți cere vreodată să dezactivezi antivirusul. Dacă citești „Turn off Defender so the patch works”, închide pagina și șterge fișierul imediat.',
            variant: 'warning'
          }
        }
      ],
      checklistTitle: 'Checklist Anti-Malware pentru PC & Telefon',
      checklist: [
        'Am activat „File name extensions” în File Explorer (văd extensiile reale .pdf, .exe, .docx).',
        'Nu dezactivez niciodată Windows Defender / Google Play Protect la cererea unui tutorial.',
        'Scanez orice utilitar sau arhivă dubioasă pe VirusTotal.com înainte să o rulez.',
        'Am o copie de rezervă (backup) pe stick extern deconectat sau în cloud securizat cu 2FA.'
      ],
      faqs: [
        {
          question: 'Ce este o dublă extensie (ex: poza_vacanta.jpg.exe) și cum o recunosc?',
          answer: 'Atacatorii pun „.jpg” în nume și adaugă la final „.exe” + o pictogramă falsă de poză. Dacă ai bifată opțiunea „File name extensions” în Windows, vei vedea clar „.exe” la final și vei ști că este un program, nu o fotografie.'
        },
        {
          question: 'Dacă VirusTotal arată 1/72 detecții, este sigur fișierul?',
          answer: 'Depinde de context: uneori 1 motor mai puțin cunoscut dă o alarmă falsă (false positive) pe programe indie nesemnate, dar dacă 3+ motoare majore (Microsoft, Bitdefender, Kaspersky, ESET) sau tab-ul „Behavior” arată conexiuni suspecte ori furt de credențiale Chrome, NU rula fișierul!'
        },
        {
          question: 'Pot lua virus doar dacă dezarhivez un ZIP fără să dau clic pe .exe?',
          answer: 'Simplul extract cu Windows / 7-Zip este de regulă sigur, însă pericolul apare imediat când deschizi fișierul executabil (.exe, .bat, .lnk, .docm) din interior. Ideal este să scanezi direct arhiva sau fișierul extras pe VirusTotal înainte de lansare.'
        },
        {
          question: 'Ce fac dacă am rulat din greșeală un fișier suspect pe calculator?',
          answer: 'Deconectează imediat PC-ul de la Wi-Fi/cablu ca să oprești furtul de date sau răspândirea, rulează o scanare completă offline cu Windows Defender și schimbă parolele conturilor principale (Google, Discord, Steam) DE PE ALT DISPOZITIV curat.'
        }
      ],
      internalLinksTitle: 'Exersează Securitatea Fișierelor pe ArkyEdu',
      internalLinks: [
        {
          label: 'Sisteme de Operare, Structură Arborescentă & Extensii (Clasa V)',
          url: '/cursuri/fisiere-so/',
          missionId: 'files',
          description: 'Misiune interactivă despre căi de fișiere, foldere și extensii reale.'
        },
        {
          label: 'Apărare Anti-Malware & Securitate (Clasa VI)',
          url: '/cursuri/malware-securitate/',
          missionId: 'g6_malware',
          description: 'Recunoaște troienii, ransomware-ul și ingineriile sociale.'
        },
        {
          label: 'Passkeys FIDO2, Scam-uri Discord/Steam & Backup 3-2-1',
          url: '/blog/passkeys-fido2-manager-parole-scam-discord-steam-backup-321/',
          description: 'Protejează-ți conturile împotriva furtului de sesiune.'
        },
        {
          label: 'Fișă de Lucru Sisteme de Operare & Extensii (100p)',
          url: '/fise/fisa-de-lucru-clasa-5-sisteme-operare-arbore-extensii-fisiere/',
          targetView: 'fise',
          description: 'Exersează identificarea extensiilor cu auto-corectare 1–10.'
        }
      ]
    },
    en: {
      slug: 'file-extensions-zip-archives-ransomware-virustotal-safety-guide',
      title: 'File Extensions, ZIP Traps, Ransomware & VirusTotal Checks: Student Malware Defense Guide',
      metaTitle: 'File Extensions, ZIP Traps, Ransomware & VirusTotal | ArkyEdu',
      metaDescription: 'Spot disguised malware (.exe, .bat, .apk, .docm, double extension homework.pdf.exe) before double-clicking: enable Windows file extensions, inspect ZIP archives, and scan with VirusTotal.',
      keywords: 'dangerous file extensions windows exe bat apk, show file extensions windows 11, how to use virustotal safely, double extension scam pdf exe, password protected zip malware trap, ransomware backup 3-2-1',
      breadcrumbLabel: 'File Extensions & VirusTotal',
      categoryLabel: 'Cyber Safety',
      readTime: '12 min read',
      tldrTitle: 'Quick Answer (TL;DR)',
      tldr: 'Windows hides known file extensions by default—letting attackers disguise an executable virus as homework.pdf.exe! Always turn on "File name extensions" in File Explorer, never run .exe, .bat, .vbs, .scr, or .apk files from random Discord/YouTube links, check suspicious downloads on VirusTotal.com first, and keep offline 3-2-1 backups against ransomware.',
      intro: 'Most malware—from Infostealers that hijack Discord/Steam/Roblox sessions to Ransomware that locks family photos—doesn’t break in magically. It waits for one hurried double-click on a disguised "free game mod" or ZIP file. Learning how extensions work is your strongest shield.',
      sections: [
        {
          id: 'safe-vs-executable-extensions',
          heading: '1. Passive Files vs. Executable Code & The Double-Extension Trick',
          paragraphs: [
            'Only the suffix after the very last dot tells Windows or Android how to open a file. A file named Report_Final.pdf.exe is a Windows program (.exe), NOT a PDF—yet hidden extensions make it look harmless.',
            'Watch out for macro-enabled Office files (.docm, .xlsm) too: never click "Enable Content" on documents sent by strangers.'
          ],
          table: {
            caption: 'File Extension Risk Levels for Students',
            headers: ['Category', 'Extensions', 'Risk Level', 'Safety Rule'],
            rows: [
              ['Plain Text / Static Docs', '.txt, .csv, .md, .pdf', 'Low', 'Still avoid clicking shady links inside unknown PDFs'],
              ['Macro-Enabled Office', '.docm, .xlsm, .pptm', 'HIGH', 'Never click Enable Macros on untrusted downloads'],
              ['PC Executables & Scripts', '.exe, .msi, .bat, .ps1, .vbs, .scr', 'CRITICAL', 'Runs direct OS code—never run from random links/mods'],
              ['Android Packages', '.apk', 'CRITICAL', 'Install exclusively from official app stores'],
              ['Archives', '.zip, .rar, .7z', 'Medium/High', 'Password-protected ZIPs bypass email/chat antivirus scanners!']
            ]
          }
        },
        {
          id: 'three-checks-before-opening',
          heading: '2. Three Habits Before Opening Any Downloaded File',
          paragraphs: [
            'Turn visibility on once and verify files before launching:'
          ],
          numberedSteps: [
            'Show real extensions in Windows 11: File Explorer → View → Show → check "File name extensions".',
            'Scan on VirusTotal.com before running: upload the file or check its SHA-256 hash against 70+ antivirus engines for free.',
            'Treat password-protected ZIPs in DMs as red flags: attackers share a ZIP password specifically so Discord/Gmail scanners cannot inspect inside.'
          ]
        },
        {
          id: 'infostealers-and-ransomware',
          heading: '3. Infostealers, Ransomware & Why 3-2-1 Backups Beat Paying Ransoms',
          paragraphs: [
            'Infostealers hidden inside fake "FPS boosters" silently steal saved browser passwords and session tokens in seconds. Ransomware encrypts local drives and demands payment—which never guarantees recovery. Only disconnected 3-2-1 backups guarantee immunity.'
          ],
          callout: {
            title: 'Biggest Red Flag: "Disable Windows Defender Before Installing"',
            text: 'Legitimate software never asks students to turn off antivirus protection. If a tutorial says "pause Defender for this mod," close it and delete the archive immediately.',
            variant: 'warning'
          }
        }
      ],
      checklistTitle: 'PC & Phone Malware Safety Checklist',
      checklist: [
        'Enabled "File name extensions" in File Explorer.',
        'Never disable Windows Defender or Google Play Protect for any download.',
        'Verify unknown installers and tools on VirusTotal.com before opening.',
        'Maintain disconnected/cloud 3-2-1 backups for school projects and photos.'
      ],
      faqs: [
        {
          question: 'What is a double-extension trick (e.g., photo.jpg.exe)?',
          answer: 'Attackers name a program photo.jpg.exe with a picture icon so Windows with hidden extensions displays only "photo.jpg". Showing extensions exposes the real ".exe" suffix immediately.'
        },
        {
          question: 'If VirusTotal reports 1/72 detections, is a file safe?',
          answer: 'Occasionally a single minor engine triggers a false positive on unsigned indie tools, but if major engines flag it or the Behavior tab shows browser credential access, delete it immediately.'
        },
        {
          question: 'Can extracting a ZIP file infect my PC by itself?',
          answer: 'Extracting with built-in tools is normally safe; infection happens when you double-click an executable (.exe, .bat, .lnk, .docm) inside. Scan extracted binaries on VirusTotal before launching.'
        },
        {
          question: 'What should I do if I accidentally ran a shady file?',
          answer: 'Disconnect from Wi-Fi/Ethernet immediately, run a full offline Windows Defender scan, and change your Google, Discord, and Steam passwords from a separate clean device.'
        }
      ],
      internalLinksTitle: 'Practice File Safety on ArkyEdu',
      internalLinks: [
        {
          label: 'Grade 5 Operating Systems & Extensions Worksheet',
          url: '/fise/en/grade-5-operating-systems-folder-tree-extensions-worksheet/',
          targetView: 'fise',
          description: 'Master file paths, folder trees, and safe extensions with a 100-pt rubric.'
        },
        {
          label: 'Grade 6 Cybersecurity & Phishing Exam',
          url: '/fise/en/grade-6-cybersecurity-phishing-2fa-email-bcc-exam/',
          targetView: 'fise',
          description: 'Practice spotting trojans, phishing links, and 2FA defenses.'
        },
        {
          label: 'Passkeys, Password Managers & 3-2-1 Backups Guide',
          url: '/blog/en/passkeys-fido2-password-managers-discord-steam-scams-backup-321/',
          description: 'Protect accounts against Discord/Steam hijackers and session stealers.'
        },
        {
          label: 'VPN, HTTPS, Cookies & Online Privacy Guide',
          url: '/blog/en/vpn-https-cookies-digital-footprint-student-privacy-guide/',
          description: 'Learn what routers see and how to clean up your digital footprint.'
        }
      ]
    }
  }
];
