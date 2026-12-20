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
  blog: 50,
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
    "id": "criptografia-post-cuantica-2027-2035-viitorul-internetului-nist-fips-rona-qci",
    "gradeTagRo": "Criptografie Post-Cuantică · Ghid de Referință 2027–2035",
    "gradeTagEn": "Post-Quantum Cryptography · 2027–2035 Reference Guide",
    "ro": {
      "slug": "criptografia-post-cuantica-2027-2035-viitorul-internetului-nist-fips-rona-qci",
      "categoryLabel": "Siguranță Online",
      "breadcrumbLabel": "Criptografia Post-Cuantică",
      "metaDescription": "Ghid complet de referință despre criptografia post-cuantică (PQC): algoritmii Shor și Grover, atacul Harvest Now Decrypt Later, standardele NIST FIPS 203/204/205, HQC, calendarul UE/DNSC 2026–2035, rețeaua RoNaQCI, Cloudflare 71–73%, OpenSSL 3.5, OpenSSH 10, Signal SPQR, Apple PQ3 și Bitcoin BIP-360."
    },
    "en": {
      "slug": "post-quantum-cryptography-2027-2035-future-of-internet-nist-fips-qkd",
      "categoryLabel": "Cyber Safety",
      "breadcrumbLabel": "Post-Quantum Cryptography",
      "metaDescription": "Authoritative reference guide to Post-Quantum Cryptography (PQC): Shor vs. Grover, Harvest Now Decrypt Later, Mosca’s inequality, NIST FIPS 203/204/205, HQC, FN-DSA, byte-size table, Cloudflare 71–73%, OpenSSL 3.5, OpenSSH 10, Signal SPQR, Apple PQ3, EU/NSA timelines, Romania’s RoNaQCI, and Bitcoin BIP-360."
    }
  },
  {
    "id": "claude-pentru-elevi-scoala-learning-mode-artifacts-comparatie-chatgpt-gemini",
    "gradeTagRo": "AI la Școală · Claude Learning Mode, Artifacts & Ghid Etic",
    "gradeTagEn": "AI for Study · Claude Learning Mode, Artifacts & Ethics",
    "ro": {
      "slug": "claude-pentru-elevi-scoala-learning-mode-artifacts-comparatie-chatgpt-gemini",
      "categoryLabel": "AI & Competențe",
      "breadcrumbLabel": "Claude pentru Elevi",
      "metaDescription": "Cum folosești Claude corect la școală fără să copiezi: Learning Mode socratic, Artifacts interactive, Projects + RAG, fereastra de 200K tokeni, vârsta minimă (18+ vs. supravegheat) și comparație cu ChatGPT și Gemini."
    },
    "en": {
      "slug": "claude-for-students-study-guide-learning-mode-artifacts-vs-chatgpt-gemini",
      "categoryLabel": "AI & Literacy",
      "breadcrumbLabel": "Claude for Students",
      "metaDescription": "Learn how to use Claude ethically for school: Socratic Learning Mode, interactive Artifacts, Projects with RAG, 200K context window, 18+ age terms & ChatGPT/Gemini comparison."
    }
  },
  {
    "id": "atacuri-cibernetice-ai-2027-phishing-ai-vishing-deepfake-voce-dnsc",
    "gradeTagRo": "Securitate 2027 · Phishing AI, Vishing & Ghid DNSC",
    "gradeTagEn": "Cyber Safety 2027 · AI Phishing, Vishing & Voice Clones",
    "ro": {
      "slug": "atacuri-cibernetice-ai-2027-phishing-ai-vishing-deepfake-voce-dnsc",
      "categoryLabel": "Siguranță Online",
      "breadcrumbLabel": "Atacuri AI & Phishing 2027",
      "metaDescription": "Ghid complet bazat pe datele DNSC (vishing 42%, +40,2% fraude), FBI IC3 și Gartner: cum recunoști phishingul AI, deepfake voce, SMS false, QRishing și cum te protejezi în 5 minute."
    },
    "en": {
      "slug": "ai-cyberattacks-2027-phishing-vishing-voice-cloning-dnsc-guide",
      "categoryLabel": "Cyber Safety",
      "breadcrumbLabel": "AI Attacks & Phishing 2027",
      "metaDescription": "Data-backed 2027 defense guide citing DNSC Romania (42% vishing), FBI IC3 ($893M AI losses), and Gartner (62% deepfake attacks). Spot AI emails, voice clones & QR scams."
    }
  },
  {
    "id": "bac-oji-2027-grile-informatica-pseudocod-cpp-rezolvate",
    "gradeTagRo": "BAC & OJI 2027 · Grile, Pseudocod & C++20 Rezolvate",
    "gradeTagEn": "BAC & OJI 2027 · Solved Grids, Pseudocode & C++20",
    "ro": {
      "slug": "bac-oji-2027-grile-informatica-pseudocod-cpp-rezolvate",
      "categoryLabel": "C++ & Algoritmi",
      "breadcrumbLabel": "Ghid BAC & OJI 2027",
      "metaDescription": "Calendar oficial OJI (13–14 martie), Simulare BAC (24 martie) și BAC Info (17 iunie 2027). Metodă pas cu pas pentru grile, pseudocod, capcane C++ și simulator gratuit."
    },
    "en": {
      "slug": "bac-oji-2027-cpp-pseudocode-guide-solved-grids-calendar",
      "categoryLabel": "C++ & Algorithms",
      "breadcrumbLabel": "OJI & BAC 2027 Guide",
      "metaDescription": "Official 2027 Romania CS calendar (OJI Mar 13–14, Mock BAC Mar 24, Final BAC Jun 17), step-by-step trace tables, top exam traps & free dual-view simulator."
    }
  },
  {
    "id": "real-sau-ai-c2pa-synthid-eu-ai-act-2026-ghid-complet",
    "gradeTagRo": "Ghid Forensic 2026 · Deepfake, C2PA, SynthID & EU AI Act",
    "gradeTagEn": "2026 Forensic Guide · Deepfakes, C2PA, SynthID & EU AI Act",
    "ro": {
      "slug": "real-sau-ai-detectare-deepfake-c2pa-synthid-eu-ai-act-2026",
      "categoryLabel": "AI & Verificare Media",
      "breadcrumbLabel": "Real sau AI? Ghid Forensic 2026",
      "metaDescription": "Cum distingi realul de AI în 2026: poze, deepfake audio, text LLM, cod, phishing, C2PA, SynthID și EU AI Act Art. 50. Ghid practic, întrebări & simulator."
    },
    "en": {
      "slug": "real-or-ai-detect-deepfake-c2pa-synthid-eu-ai-act-2026-guide",
      "categoryLabel": "AI & Media Literacy",
      "breadcrumbLabel": "Real or AI? 2026 Forensic Guide",
      "metaDescription": "How to tell real from AI in 2026: images, voice clones, LLM text, code, phishing, C2PA, SynthID & EU AI Act Art. 50. Practical guide, FAQs & simulator."
    }
  },
  {
    "id": "ce-este-algoritm-ip-dns-iot-llm-ghid-complet-tic",
    "gradeTagRo": "Enciclopedie „Ce este X?” · Clasele V–VIII, Liceu & Quiz",
    "gradeTagEn": "“What Is X?” Encyclopedia · Grades 5–8, High School & Quiz",
    "ro": {
      "slug": "ce-este-un-algoritm-ip-dns-iot-llm-explicat-simplu",
      "categoryLabel": "AI & Fundamente TIC",
      "breadcrumbLabel": "Ce este X? Ghid Complet TIC",
      "metaDescription": "Ce este un algoritm, o adresă IP, DNS, HTTPS, IoT, SQL, API sau un LLM? 63 definiții „Ce este X?” explicate simplu cu exemple reale, cod și quiz interactiv."
    },
    "en": {
      "slug": "what-is-an-algorithm-ip-dns-iot-llm-explained-simply",
      "categoryLabel": "AI & CS Fundamentals",
      "breadcrumbLabel": "What Is X? Full CS Guide",
      "metaDescription": "What is an algorithm, IP address, DNS, HTTPS, IoT, SQL, API, or LLM? 63 \"What is X?\" computer science definitions explained simply with examples and quiz."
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
