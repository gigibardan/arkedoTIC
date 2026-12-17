// Lightweight homepage catalog summaries & counts (auto-synced during SEO build).
// Keeps ~850 KB of full blog articles, glossary entries, and worksheet items out of the initial JS bundle.

export interface CatalogBlogPreview {
  id: string;
  gradeTagRo: string;
  gradeTagEn: string;
  ro: {
    slug: string;
    categoryLabel: string;
    breadcrumbLabel: string;
    metaDescription: string;
  };
  en: {
    slug: string;
    categoryLabel: string;
    breadcrumbLabel: string;
    metaDescription: string;
  };
}

export interface CatalogGlossaryPreview {
  id: string;
  gradeTagRo: string;
  gradeTagEn: string;
  ro: {
    slug: string;
    term: string;
    shortAnswer: string;
  };
  en: {
    slug: string;
    term: string;
    shortAnswer: string;
  };
}

export interface CatalogWorksheetPreview {
  id: string;
  maxPoints: number;
  gradeRo: string;
  gradeEn: string;
  kindRo: string;
  kindEn: string;
  ro: {
    slug: string;
    breadcrumbLabel: string;
    directAnswerSummary: string;
  };
  en: {
    slug: string;
    breadcrumbLabel: string;
    directAnswerSummary: string;
  };
}

export const CATALOG_COUNTS = {
  blog: 44,
  glossary: 44,
  worksheets: 16,
};

export const SANDBOX_LANG_BY_ID: Record<string, 'cpp' | 'python' | 'html'> = {
  "cpp-swap-3-pahare": "cpp",
  "cpp-suma-cifrelor": "cpp",
  "cpp-numar-prim": "cpp",
  "cpp-vector-pare": "cpp",
  "py-par-impar": "python",
  "py-gauss-sum": "python",
  "py-lista-note": "python",
  "html-card-profil": "html",
  "html-orar-tabel": "html"
};

export const FEATURED_BLOG_PREVIEWS: CatalogBlogPreview[] = [
  {
    "id": "vibe-coding-roblox-obby-geometry-dash-creare-jocuri-ai-60fps-web-audio",
    "gradeTagRo": "Clasele VI–VIII & Creatori · Vibe Coding & Game Dev 60 FPS",
    "gradeTagEn": "Grades 6–8 & Creators · Vibe Coding & 60 FPS Game Dev",
    "ro": {
      "slug": "vibe-coding-roblox-obby-geometry-dash-creare-jocuri-ai-60fps-web-audio",
      "categoryLabel": "Game Dev & Algoritmi",
      "breadcrumbLabel": "Vibe Coding & Jocuri 60 FPS",
      "metaDescription": "Ce este Vibe Coding și cum creezi un joc tip Geometry Dash sau Roblox Obby cu AI: bucla 60 FPS cu Delta Time, coliziuni AABB, sintetizator Web Audio BPM și Regex."
    },
    "en": {
      "slug": "vibe-coding-roblox-obby-geometry-dash-ai-game-dev-60fps-web-audio",
      "categoryLabel": "Game Dev & Algorithms",
      "breadcrumbLabel": "Vibe Coding & 60 FPS Games",
      "metaDescription": "Learn what Vibe Coding is and how to build a Geometry Dash or Roblox Obby game with AI: 60 FPS Delta Time physics, AABB collision, Web Audio BPM & Tower Defense math."
    }
  },
  {
    "id": "avengers-doomsday-2026-battleworld-grafuri-criptografie-gaming-educativ",
    "gradeTagRo": "Clasele VI–VIII & Liceu · Grafuri, Criptografie & Gaming",
    "gradeTagEn": "Grades 6–8 & High School · Graphs, Crypto & Gaming",
    "ro": {
      "slug": "avengers-doomsday-2026-battleworld-grafuri-criptografie-gaming-educativ",
      "categoryLabel": "AI, Grafuri & Cyber",
      "breadcrumbLabel": "Avengers: Doomsday & CS",
      "metaDescription": "Cum explică Avengers: Doomsday (decembrie 2026) și Battleworld concepte reale de Informatică: grafuri BFS/O(log n), raycasting 2D, portul 443, AES-256 și DDoS."
    },
    "en": {
      "slug": "avengers-doomsday-2026-battleworld-graphs-cryptography-educational-gaming",
      "categoryLabel": "AI, Graphs & Cyber",
      "breadcrumbLabel": "Avengers: Doomsday & CS",
      "metaDescription": "Explore how Avengers: Doomsday (Dec 2026) & Battleworld connect to real Computer Science: O(log n) Binary Search, 2D Raycasting, HTTPS 443, XOR & DDoS defense."
    }
  },
  {
    "id": "cont-spart-whatsapp-instagram-tiktok-recuperare-urgenta-protectie-date-gdpr",
    "gradeTagRo": "Clasele V–VIII & Părinți · Recuperare Cont",
    "gradeTagEn": "Grades 5–8 & Parents · Account Recovery",
    "ro": {
      "slug": "cont-spart-whatsapp-instagram-tiktok-recuperare-urgenta-protectie-date-gdpr",
      "categoryLabel": "Siguranță Cibernetică",
      "breadcrumbLabel": "Recuperare Cont Spart & Urgențe",
      "metaDescription": "Ghid de urgență pas cu pas dacă ți-au spart contul de WhatsApp („Votează pentru nepoata mea”), Instagram sau TikTok: deconectare dispozitive asociate, SIM/PIN, DNSC 1911 & 119."
    },
    "en": {
      "slug": "hacked-whatsapp-instagram-tiktok-recovery-emergency-privacy-guide",
      "categoryLabel": "Cyber Safety",
      "breadcrumbLabel": "Hacked Account Recovery",
      "metaDescription": "Step-by-step emergency playbook if your WhatsApp (\"Vote for my niece\" scam), Instagram, or TikTok gets hacked: kick out Linked Devices, reclaim email first, enable 2FA, and stop online blackmail."
    }
  },
  {
    "id": "prompt-engineering-avansat-elevi-profesor-chatgpt-gemini-exemple-teme",
    "gradeTagRo": "Clasele V–VIII & Profesori · Prompting AI",
    "gradeTagEn": "Grades 5–8 & Teachers · AI Prompting",
    "ro": {
      "slug": "prompt-engineering-avansat-elevi-profesor-chatgpt-gemini-exemple-teme",
      "categoryLabel": "AI & Competențe Digitale",
      "breadcrumbLabel": "Prompt Engineering pentru Școală",
      "metaDescription": "Cum scrii prompturi avansate în ChatGPT, Gemini sau Claude fără halucinații: Zero-Shot vs Few-Shot, Chain-of-Thought, debugging C++ cu indicii și generare teste pentru profesori."
    },
    "en": {
      "slug": "prompt-engineering-for-students-few-shot-study-prompts-guide",
      "categoryLabel": "AI & Literacy",
      "breadcrumbLabel": "Prompt Engineering for School",
      "metaDescription": "Write high-precision AI prompts in ChatGPT, Gemini, or Claude without hallucinations: Zero-Shot vs Few-Shot, Socratic C++ debugging, Excel prompts, and teacher rubrics."
    }
  },
  {
    "id": "sql-baze-de-date-de-la-zero-elevi-select-where-join-exemple",
    "gradeTagRo": "Clasele VII–VIII & Liceu · SQL",
    "gradeTagEn": "Grades 7–8 & High School · SQL",
    "ro": {
      "slug": "sql-baze-de-date-de-la-zero-elevi-select-where-join-exemple",
      "categoryLabel": "Programare & Date",
      "breadcrumbLabel": "SQL & Baze de Date Relaționale",
      "metaDescription": "Învață SQL de la zero cu exemple școlare clare: tabele, Primary Key vs Foreign Key, SELECT, WHERE, ORDER BY, COUNT/AVG, INNER JOIN și prevenirea SQL Injection."
    },
    "en": {
      "slug": "sql-databases-for-students-select-where-join-guide",
      "categoryLabel": "Coding & Data",
      "breadcrumbLabel": "SQL & Relational Databases",
      "metaDescription": "Learn SQL step by step with school database examples: tables, Primary vs Foreign Keys, SELECT, WHERE, ORDER BY, COUNT/AVG, INNER JOIN, and preventing SQL Injection."
    }
  },
  {
    "id": "ghid-admitere-liceu-informatica-olimpiada-oji-tic-plan-pregatire-gimnaziu",
    "gradeTagRo": "Clasele V–VIII · OJI & Admitere",
    "gradeTagEn": "Grades 5–8 · Olympiad Roadmap",
    "ro": {
      "slug": "ghid-admitere-liceu-informatica-olimpiada-oji-tic-plan-pregatire-gimnaziu",
      "categoryLabel": "Ghid Părinți & Profesori",
      "breadcrumbLabel": "Plan Admitere Mate-Info & OJI / TIC",
      "metaDescription": "Cum pregătești eficient Olimpiada de Informatică (OJI), Olimpiada TIC și admiterea la liceu Matematică-Informatică din clasa a V-a până în a VIII-a: diferența OJI vs OTIC, rutină săptămânală și resurse 0 lei."
    },
    "en": {
      "slug": "middle-school-cs-olympiad-high-school-admissions-study-roadmap",
      "categoryLabel": "Parents & Teachers",
      "breadcrumbLabel": "CS Olympiad & HS Prep Roadmap",
      "metaDescription": "Structured study plan for Grades 5–8 coding olympiads and top CS high school tracks: competitive C++ vs practical ICT olympiad, 3-hour weekly routine, contest strategy, and free browser labs."
    }
  }
];

export const FEATURED_GLOSSARY_PREVIEWS: CatalogGlossaryPreview[] = [
  {
    "id": "cpu-processor",
    "gradeTagRo": "Clasa a V-a",
    "gradeTagEn": "Grade 5",
    "ro": {
      "slug": "procesor-cpu",
      "term": "Procesor (CPU — Central Processing Unit)",
      "shortAnswer": "Procesorul (CPU) este „creierul” calculatorului: circuitul electronic integrat montat pe placa de bază care citește, decodifică și execută miliarde de instrucțiuni pe secundă pentru sistemele de operare, aplicații și jocuri."
    },
    "en": {
      "slug": "cpu-processor",
      "term": "CPU (Central Processing Unit)",
      "shortAnswer": "The CPU (Central Processing Unit) is the \"brain\" of a computer: the microchip mounted on the motherboard that fetches, decodes, and executes instructions every second for the operating system, school apps, and programs."
    }
  },
  {
    "id": "modulo-integer-division",
    "gradeTagRo": "Clasele VII–VIII",
    "gradeTagEn": "Grades 7–8",
    "ro": {
      "slug": "operatorul-modulo-si-impartirea-intreaga",
      "term": "Operatorul Modulo (%) și Împărțirea Întreagă (/) în C++",
      "shortAnswer": "În C++, când împarți două numere întregi, operatorul / calculează câtul întreg (fără zecimale), iar operatorul modulo % calculează restul împărțirii. Împreună cu baza 10 (% 10 și / 10), stau la baza tuturor algoritmilor pe cifre."
    },
    "en": {
      "slug": "modulo-integer-division",
      "term": "Modulo (%) & Integer Division (/) in C++",
      "shortAnswer": "When both operands are integers in C++, / computes the integer quotient (discarding decimals), while modulo % returns the remainder. Together with base 10 (% 10 and / 10), they power digit-extraction and divisibility algorithms."
    }
  },
  {
    "id": "excel-if-countif",
    "gradeTagRo": "Clasa a VIII-a",
    "gradeTagEn": "Grade 8",
    "ro": {
      "slug": "functiile-if-si-countif-excel",
      "term": "Funcțiile Logice IF și COUNTIF în Excel",
      "shortAnswer": "Funcția IF verifică o condiție logică și returnează o valoare dacă este adevărată sau altă valoare dacă este falsă. Funcția COUNTIF numără câte celule dintr-un domeniu respectă un anumit criteriu (ex. note peste 5)."
    },
    "en": {
      "slug": "excel-if-countif",
      "term": "Logical Spreadsheet Functions: IF & COUNTIF",
      "shortAnswer": "The IF function tests a condition and returns one result when true and another when false. COUNTIF counts how many cells in a range match a given criterion (such as scores >= 8)."
    }
  },
  {
    "id": "phishing-social-engineering",
    "gradeTagRo": "Clasele V–VIII",
    "gradeTagEn": "Grades 5–8",
    "ro": {
      "slug": "phishing-inginerie-sociala",
      "term": "Phishing și Inginerie Socială",
      "shortAnswer": "Phishing-ul („pescuitul digital”) este o metodă de fraudă online prin care atacatorii se dau drept companii, jocuri sau prieteni (prin SMS, Discord, TikTok sau e-mail) pentru a păcăli victima să își introducă parola, codul 2FA sau datele cardului pe un site clonat."
    },
    "en": {
      "slug": "phishing-social-engineering",
      "term": "Phishing & Social Engineering",
      "shortAnswer": "Phishing is a cyberattack where scammers impersonate trusted brands, games, or friends via email, SMS, or Discord/TikTok DMs to trick victims into entering passwords, 2FA codes, or payment details on fake login pages."
    }
  },
  {
    "id": "arduino-millis",
    "gradeTagRo": "Clasa a VIII-a",
    "gradeTagEn": "Grade 8",
    "ro": {
      "slug": "functia-millis-vs-delay-arduino",
      "term": "Multitasking în Arduino: Funcția millis() vs. delay()",
      "shortAnswer": "Funcția delay(ms) îngheață complet procesorul Arduino pe durata așteptării, ratând apăsările de butoane și senzorii. Funcția millis() returnează milisecundele trecute de la pornirea plăcii, permițând execuția simultană (non-blocking) a mai multor sarcini."
    },
    "en": {
      "slug": "arduino-millis",
      "term": "Non-Blocking Arduino Timing: millis() vs. delay()",
      "shortAnswer": "The delay(ms) function freezes the entire Arduino processor during the pause, missing button presses and urgent sensors. The millis() function returns milliseconds since boot, letting multiple LEDs, buzzers, and sensors run simultaneously without blocking."
    }
  },
  {
    "id": "prompt-engineering-rccl",
    "gradeTagRo": "Clasele VI–VIII",
    "gradeTagEn": "Grades 6–8",
    "ro": {
      "slug": "inginerie-prompturi-metoda-rccl",
      "term": "Prompt Engineering & Formula R.C.C.L. pentru Învățare",
      "shortAnswer": "Un prompt este instrucțiunea pe care o scrii unui sistem AI. Metoda educațională R.C.C.L. (Rol, Context, Cerință clară, Limitări) transformă întrebările vagi în cereri precise care generează explicații pe înțelesul vârstei tale."
    },
    "en": {
      "slug": "prompt-engineering-rccl",
      "term": "Prompt Engineering & R.C.C.F. Study Framework",
      "shortAnswer": "A prompt is the instruction you give an AI system. Using a structured framework—Role, Context, Clear Task, and Format/Constraints (R.C.C.F.)—turns vague questions into tailored, age-appropriate study guides."
    }
  }
];

export const FEATURED_WORKSHEET_PREVIEWS: CatalogWorksheetPreview[] = [
  {
    "id": "ws-g5-test-algoritmi-scratch",
    "maxPoints": 100,
    "gradeRo": "Clasa a V-a",
    "gradeEn": "Grade 5",
    "kindRo": "Test cu Barem 1–10",
    "kindEn": "Graded Exam (Rubric)",
    "ro": {
      "slug": "test-evaluare-barem-clasa-5-algoritmi-scheme-logice-scratch",
      "breadcrumbLabel": "Test Cls. V: Algoritmi & Scratch",
      "directAnswerSummary": "Test complet de 100 puncte (90p + 10p oficiu) pentru semestrul II la Clasa a V-a: proprietățile fundamentale ale algoritmului, simbolurile schemelor logice, urmărirea unei variabile prin pași liniari și sistemul de coordonate Scratch (-240..240 pe X, -180..180 pe Y)."
    },
    "en": {
      "slug": "grade-5-assessment-algorithms-flowcharts-scratch-rubric",
      "breadcrumbLabel": "G5 Exam: Algorithms & Scratch",
      "directAnswerSummary": "Complete 100-point exam (90 + 10 pts) covering algorithm properties, standard flowchart shapes, linear variable tracing, and Scratch 3.0 coordinates (X: -240..240, Y: -180..180)."
    }
  },
  {
    "id": "ws-g6-test-securitate-email",
    "maxPoints": 100,
    "gradeRo": "Clasa a VI-a",
    "gradeEn": "Grade 6",
    "kindRo": "Test cu Barem 1–10",
    "kindEn": "Graded Exam (Rubric)",
    "ro": {
      "slug": "test-cu-barem-clasa-6-securitate-cibernetica-phishing-2fa-email-bcc",
      "breadcrumbLabel": "Test Cls. VI: Malware, Phishing & E-mail",
      "directAnswerSummary": "Test complet cu barem 100p: deosebirea între Ransomware, Trojan și Phishing; protecția conturilor cu 2FA; diferența de confidențialitate dintre CC (Carbon Copy vizibil) și BCC (Blind Carbon Copy ascuns); regula backup 3-2-1 și apelul 119 pentru cyberbullying."
    },
    "en": {
      "slug": "grade-6-cybersecurity-phishing-2fa-email-bcc-exam",
      "breadcrumbLabel": "G6 Exam: Cyber Safety & Email",
      "directAnswerSummary": "Graded 100-point test covering Ransomware vs Trojan vs Phishing, 2FA account protection, 3-2-1 backups, and why BCC hides recipient email addresses for privacy."
    }
  },
  {
    "id": "ws-g7-oji-while-cifre",
    "maxPoints": 100,
    "gradeRo": "Clasa a VII-a",
    "gradeEn": "Grade 7",
    "kindRo": "Subiect OJI / Admitere",
    "kindEn": "Olympiad / Prep",
    "ro": {
      "slug": "fisa-oji-clasa-7-cpp-bucle-while-oglindit-palindrom-numar-prim",
      "breadcrumbLabel": "OJI Cls. VII: while, Oglindit & Prim",
      "directAnswerSummary": "Fișă de performanță (100p) pentru clasa a VII-a și pregătire OJI: construirea oglinditului (`og = og * 10 + n % 10`), salvarea lui `copie = n` înainte de `while` pentru testul de palindrom, algoritmul lui Euclid prin împărțiri repetate și verificarea numerelor prime până la √n."
    },
    "en": {
      "slug": "grade-7-olympiad-cpp-while-loops-palindrome-prime-worksheet",
      "breadcrumbLabel": "G7 OJI Sheet: while & Primes",
      "directAnswerSummary": "Competition-ready Grade 7 worksheet (100 pts) covering `while (n > 0)` digit decomposition, reversed number (`rev = rev * 10 + n % 10`), saving `copy = n` for palindrome checks, and prime divisor counting."
    }
  },
  {
    "id": "ws-g8-teza-admitere-vectori",
    "maxPoints": 100,
    "gradeRo": "Clasa a VIII-a",
    "gradeEn": "Grade 8",
    "kindRo": "Subiect OJI / Admitere",
    "kindEn": "Olympiad / Prep",
    "ro": {
      "slug": "subiect-teza-admitere-mate-info-cpp-clasa-8-vectori-sortare-cautare-binara",
      "breadcrumbLabel": "Teză / Admitere Cls. VIII: Vectori C++",
      "directAnswerSummary": "Subiect tip Teză & Admitere Mate-Info (100p): indexarea corectă `0..n-1` (evitând Out-Of-Bounds), verificarea sortării cu variabila semafor `ok = 1`, parcurgerea comparativă până la `i < n - 1`, complexitatea căutării binare `O(log₂ n)` și numărul maxim de comparații pe 1.024 elemente."
    },
    "en": {
      "slug": "grade-8-cpp-high-school-prep-arrays-sorting-binary-search-exam",
      "breadcrumbLabel": "G8 Prep Exam: C++ Arrays & Search",
      "directAnswerSummary": "High-school CS prep paper (100 pts): 0-based C++ array bounds (`0..n-1`), flag variable verification (`ok = 1`), adjacent pair loop limits `i < n - 1`, and binary search `O(log₂ n)` step bounds."
    }
  }
];
