import type { WhatIsMillionaireCloudSave } from '../types';

export type MillionaireCategoryId =
  | 'algoritmi'
  | 'internet'
  | 'hardware'
  | 'security'
  | 'ai_future'
  | 'iot_data';

export type MillionaireGameMode = 'classic' | 'blitz' | 'topic';

export interface MillionaireCategory {
  id: MillionaireCategoryId;
  icon: string;
  nameRo: string;
  nameEn: string;
  accentColor: string;
}

export interface MillionaireTier {
  tier: number;
  prize: number;
  isSafe: boolean;
  difficulty: 1 | 2 | 3;
  seconds: number;
  blitzSeconds: number;
}

export interface WhatIsQuestion {
  id: string;
  category: MillionaireCategoryId;
  tier: 1 | 2 | 3;
  termRo: string;
  termEn: string;
  questionRo: string;
  questionEn: string;
  optionsRo: [string, string, string, string];
  optionsEn: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  simpleAnswerRo: string;
  simpleAnswerEn: string;
  realExampleRo: string;
  realExampleEn: string;
  arkyHintRo: string;
  arkyHintEn: string;
  searchKeywordsRo: string[];
  searchKeywordsEn: string[];
}

export interface PreparedMillionaireQuestion {
  base: WhatIsQuestion;
  optionsRo: [string, string, string, string];
  optionsEn: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
}

export interface MillionaireAchievement {
  id: string;
  icon: string;
  titleRo: string;
  titleEn: string;
  descRo: string;
  descEn: string;
}

export const MILLIONAIRE_CATEGORIES: MillionaireCategory[] = [
  {
    id: 'algoritmi',
    icon: '🧠',
    nameRo: 'Algoritmi & Cod',
    nameEn: 'Algorithms & Code',
    accentColor: '#38bdf8',
  },
  {
    id: 'internet',
    icon: '🌐',
    nameRo: 'Internet & Rețele',
    nameEn: 'Internet & Networks',
    accentColor: '#34d399',
  },
  {
    id: 'hardware',
    icon: '⚡',
    nameRo: 'Hardware & Binar',
    nameEn: 'Hardware & Binary',
    accentColor: '#fbbf24',
  },
  {
    id: 'security',
    icon: '🛡️',
    nameRo: 'Securitate Cyber',
    nameEn: 'Cybersecurity',
    accentColor: '#f87171',
  },
  {
    id: 'ai_future',
    icon: '🤖',
    nameRo: 'AI & Tehnologii Noi',
    nameEn: 'AI & Future Tech',
    accentColor: '#c084fc',
  },
  {
    id: 'iot_data',
    icon: '☁️',
    nameRo: 'IoT, Cloud & Date',
    nameEn: 'IoT, Cloud & Data',
    accentColor: '#2dd4bf',
  },
];

export const MILLIONAIRE_TIERS: MillionaireTier[] = [
  { tier: 1, prize: 100, isSafe: false, difficulty: 1, seconds: 22, blitzSeconds: 14 },
  { tier: 2, prize: 200, isSafe: false, difficulty: 1, seconds: 22, blitzSeconds: 14 },
  { tier: 3, prize: 300, isSafe: false, difficulty: 1, seconds: 22, blitzSeconds: 14 },
  { tier: 4, prize: 500, isSafe: false, difficulty: 1, seconds: 22, blitzSeconds: 14 },
  { tier: 5, prize: 1000, isSafe: true, difficulty: 1, seconds: 24, blitzSeconds: 14 },
  { tier: 6, prize: 2000, isSafe: false, difficulty: 2, seconds: 25, blitzSeconds: 15 },
  { tier: 7, prize: 4000, isSafe: false, difficulty: 2, seconds: 25, blitzSeconds: 15 },
  { tier: 8, prize: 8000, isSafe: false, difficulty: 2, seconds: 25, blitzSeconds: 15 },
  { tier: 9, prize: 16000, isSafe: false, difficulty: 2, seconds: 26, blitzSeconds: 15 },
  { tier: 10, prize: 32000, isSafe: true, difficulty: 2, seconds: 28, blitzSeconds: 15 },
  { tier: 11, prize: 64000, isSafe: false, difficulty: 3, seconds: 30, blitzSeconds: 16 },
  { tier: 12, prize: 125000, isSafe: false, difficulty: 3, seconds: 30, blitzSeconds: 16 },
  { tier: 13, prize: 250000, isSafe: false, difficulty: 3, seconds: 32, blitzSeconds: 16 },
  { tier: 14, prize: 500000, isSafe: false, difficulty: 3, seconds: 32, blitzSeconds: 16 },
  { tier: 15, prize: 1000000, isSafe: true, difficulty: 3, seconds: 35, blitzSeconds: 18 },
];

export const WHAT_IS_QUESTIONS: WhatIsQuestion[] = [
  // =====================================================================
  // TIER 1 — NIVEL BAZĂ (15 întrebări fundamentale „Ce este X?”)
  // =====================================================================
  {
    id: 'q_algoritm',
    category: 'algoritmi',
    tier: 1,
    termRo: 'Algoritm',
    termEn: 'Algorithm',
    questionRo: 'Ce este un algoritm în informatică?',
    questionEn: 'What is an algorithm in computer science?',
    optionsRo: [
      'O succesiune finită și clară de pași pentru a rezolva o problemă',
      'Un cablu de fibră optică folosit la servere',
      'Un tip de virus care șterge fișierele PDF',
      'O componentă fizică de pe placa de bază',
    ],
    optionsEn: [
      'A finite, step-by-step sequence of clear instructions to solve a problem',
      'A fiber-optic cable used in server racks',
      'A malware program that erases PDF files',
      'A physical microchip soldered onto the motherboard',
    ],
    correctIndex: 0,
    simpleAnswerRo:
      'Un algoritm este exact ca o rețetă de gătit pentru calculator: o listă ordonată de pași clari, fără ambiguități, care transformă datele de intrare în rezultatul dorit.',
    simpleAnswerEn:
      'An algorithm is like a cooking recipe for a computer: an ordered list of unambiguous steps that turns inputs into a clear result.',
    realExampleRo:
      'Exemplu: Pașii prin care Google Maps calculează cel mai rapid drum de acasă la școală evitând traficul.',
    realExampleEn:
      'Example: The exact steps Google Maps follows to find the fastest route from home to school avoiding traffic.',
    arkyHintRo: 'Gândește-te la o rețetă de clătite: dacă respecți pașii în ordine, obții mereu același rezultat.',
    arkyHintEn: 'Think of a pancake recipe: follow clear steps in order and you always reach the goal.',
    searchKeywordsRo: ['ce este un algoritm', 'algoritm explicat simplu', 'algoritm informatica'],
    searchKeywordsEn: ['what is an algorithm', 'algorithm explained simply'],
  },
  {
    id: 'q_variabila',
    category: 'algoritmi',
    tier: 1,
    termRo: 'Variabilă',
    termEn: 'Variable',
    questionRo: 'Ce este o variabilă într-un limbaj de programare?',
    questionEn: 'What is a variable in a programming language?',
    optionsRo: [
      'O eroare care oprește programul brusc',
      'O „cutie” cu nume din memorie unde păstrăm o valoare ce se poate schimba',
      'Un buton grafic din meniul jocului',
      'Viteza maximă a plăcii video măsurată în FPS',
    ],
    optionsEn: [
      'A crash error that halts execution immediately',
      'A named container in memory that stores a value which can change',
      'A menu button drawn on the game screen',
      'Maximum graphics card frame rate measured in FPS',
    ],
    correctIndex: 1,
    simpleAnswerRo:
      'O variabilă este o locație etichetată în memoria RAM a programului unde stocăm informații precum scorul, numele jucătorului sau numărul de vieți rămase.',
    simpleAnswerEn:
      'A variable is a labeled slot in program memory used to hold data—like a player score, name, or remaining lives—that can update during execution.',
    realExampleRo:
      'Exemplu: `let scor = 0;` — mai târziu în joc, când colectezi o monedă, devine `scor = scor + 10;`.',
    realExampleEn:
      'Example: `let score = 0;` — later, when collecting a coin, it updates via `score = score + 10;`.',
    arkyHintRo: 'Imaginează-ți un borcan cu etichetă pe care scrie „Scor”: conținutul din interior se actualizează mereu.',
    arkyHintEn: 'Picture a labeled jar marked "Score": the label stays, while what is inside updates.',
    searchKeywordsRo: ['ce este o variabila', 'variabila programare explicata'],
    searchKeywordsEn: ['what is a variable in coding', 'programming variable explained'],
  },
  {
    id: 'q_if_else',
    category: 'algoritmi',
    tier: 1,
    termRo: 'Structura if-else',
    termEn: 'If-Else Statement',
    questionRo: 'Ce este structura decizională „if-else” în programare?',
    questionEn: 'What is an "if-else" conditional statement in programming?',
    optionsRo: [
      'O instrucțiune care repetă un sunet la infinit',
      'O ramificare logică ce alege ce cod să ruleze în funcție de o condiție Adevărat/Fals',
      'Un format de comprimare a fotografiilor PNG',
      'Un cablu de alimentare pentru laptop',
    ],
    optionsEn: [
      'A command that loops background music forever',
      'A logic branch that chooses which code runs based on a True/False condition',
      'A lossless image compression format like PNG',
      'A laptop power supply adapter',
    ],
    correctIndex: 1,
    simpleAnswerRo:
      'Structura `if-else` (Dacă ... Altfel ...) îi permite calculatorului să ia decizii inteligente pe baza unei verificări logice, exact ca o intersecție cu semafor.',
    simpleAnswerEn:
      'An `if-else` branch lets a program make decisions by testing whether a condition is true or false, choosing one path or the other.',
    realExampleRo:
      'Exemplu: `if (parolaCorecta) { deschideCont(); } else { afiseazaEroare(); }`.',
    realExampleEn:
      'Example: `if (passwordValid) { unlockAccount(); } else { showError(); }`.',
    arkyHintRo: 'Cuvintele din engleză spun totul: DACĂ plouă iei umbrela, ALTFEL iei ochelarii de soare.',
    arkyHintEn: 'Think everyday choices: IF it rains take an umbrella, ELSE wear sunglasses.',
    searchKeywordsRo: ['ce este if else', 'structura alternativa informatica'],
    searchKeywordsEn: ['what is if else statement', 'conditional logic coding'],
  },
  {
    id: 'q_ip_address',
    category: 'internet',
    tier: 1,
    termRo: 'Adresă IP',
    termEn: 'IP Address',
    questionRo: 'Ce este o adresă IP pe Internet?',
    questionEn: 'What is an IP address on the Internet?',
    optionsRo: [
      'Numărul unic de identificare al unui dispozitiv conectat la rețea',
      'Parola de la contul de e-mail',
      'Numele monitorului conectat prin HDMI',
      'Un tip de baterie reîncărcabilă pentru router',
    ],
    optionsEn: [
      'The unique numerical identifier assigned to a device connected to a network',
      'Your personal email account password',
      'The model name of an HDMI monitor',
      'A rechargeable backup battery inside a router',
    ],
    correctIndex: 0,
    simpleAnswerRo:
      'Adresa IP (Internet Protocol) funcționează exact ca adresa poștală a casei tale: fără ea, pachetele de date și paginile web nu ar ști către ce dispozitiv să se întoarcă.',
    simpleAnswerEn:
      'An IP (Internet Protocol) address acts like a postal street address for your phone or PC so data packets know exactly where to go.',
    realExampleRo:
      'Exemplu: `192.168.1.1` este adresa IP tipică a routerului tău de acasă (IPv4), iar `2001:db8::1` este un exemplu modern IPv6.',
    realExampleEn:
      'Example: `192.168.1.1` is a classic home router IPv4 address, while IPv6 uses longer hex strings like `2001:db8::1`.',
    arkyHintRo: 'Cum știe curierul la ce apartament să lase coletul? După adresa exactă!',
    arkyHintEn: 'How does a delivery driver know which house gets the package? By its unique address!',
    searchKeywordsRo: ['ce este o adresa ip', 'ip explicat simplu', 'ipv4 ipv6'],
    searchKeywordsEn: ['what is an ip address', 'ip address explained simply'],
  },
  {
    id: 'q_https',
    category: 'internet',
    tier: 1,
    termRo: 'HTTP vs HTTPS',
    termEn: 'HTTP vs HTTPS',
    questionRo: 'Ce este „S”-ul din protocolul HTTPS afișat lângă lacătul din browser?',
    questionEn: 'What does the "S" in HTTPS stand for next to the browser lock icon?',
    optionsRo: [
      'Speed (viteză dublă de descărcare)',
      'Secure (conexiune criptată SSL/TLS între browser și site)',
      'Serverless (fără servere fizice)',
      'Social (conectat la rețele sociale)',
    ],
    optionsEn: [
      'Speed (double download bandwidth)',
      'Secure (encrypted SSL/TLS connection between browser and website)',
      'Serverless (runs without physical servers)',
      'Social (linked directly to social networks)',
    ],
    correctIndex: 1,
    simpleAnswerRo:
      'HTTPS înseamnă Hypertext Transfer Protocol Secure. Spre deosebire de vechiul HTTP (unde textul circula la vedere), HTTPS criptează parolele și cardurile ca nimeni din rețea să nu le poată citi.',
    simpleAnswerEn:
      'HTTPS stands for Hypertext Transfer Protocol Secure. Unlike plain HTTP, it encrypts traffic via TLS so hackers on public Wi-Fi cannot read your passwords.',
    realExampleRo:
      'Exemplu: Nu introduce niciodată parola sau datele bancare pe un site care începe doar cu `http://` fără criptare!',
    realExampleEn:
      'Example: Never type passwords or card numbers into a site running plain `http://` without HTTPS encryption.',
    arkyHintRo: 'Lacătul din bara browserului îți arată că traficul tău este în siguranță și criptat.',
    arkyHintEn: 'The padlock icon guarantees your browser traffic is locked and encrypted.',
    searchKeywordsRo: ['ce este https', 'diferenta http si https', 'certificat ssl tls'],
    searchKeywordsEn: ['what is https', 'http vs https explained'],
  },
  {
    id: 'q_cpu',
    category: 'hardware',
    tier: 1,
    termRo: 'Procesor (CPU)',
    termEn: 'CPU (Processor)',
    questionRo: 'Ce este CPU-ul (Central Processing Unit) într-un calculator?',
    questionEn: 'What is the CPU (Central Processing Unit) in a computer?',
    optionsRo: [
      'Locul unde sunt salvate pozele chiar și când PC-ul este oprit',
      '„Creierul” care execută calculele aritmetice, logice și instrucțiunile programelor',
      'Ventilatorul care răcește carcasa pe dinafară',
      'Mufa de rețea RJ45 pentru cablul de internet',
    ],
    optionsEn: [
      'Permanent storage that keeps photos when power is off',
      'The "brain" that executes arithmetic, logic, and program instructions',
      'The plastic case fan that cools the monitor',
      'The RJ45 Ethernet jack for internet cables',
    ],
    correctIndex: 1,
    simpleAnswerRo:
      'CPU-ul este cipul principal al calculatorului sau telefonului: miliarde de tranzistori minusculi care prelucrează miliarde de instrucțiuni pe secundă (măsurate în GHz).',
    simpleAnswerEn:
      'The CPU is the core chip of a computer or phone—billions of microscopic transistors executing billions of instructions every second (measured in GHz).',
    realExampleRo:
      'Exemplu: Când apeși tastă sau deschizi un joc, CPU-ul citește codul, face calculele de logică și coordonează restul componentelor.',
    realExampleEn:
      'Example: Every keystroke and game physics step passes through the CPU via its Fetch-Decode-Execute cycle.',
    arkyHintRo: 'Dacă SSD-ul este biblioteca și RAM-ul este biroul, CPU-ul este elevul care rezolvă problemele.',
    arkyHintEn: 'If storage is a library and RAM is a desk, the CPU is the brain solving the problems.',
    searchKeywordsRo: ['ce este cpu', 'ce este procesorul', 'cpu explicat simplu'],
    searchKeywordsEn: ['what is a cpu', 'central processing unit explained'],
  },
  {
    id: 'q_ram_vs_ssd',
    category: 'hardware',
    tier: 1,
    termRo: 'Memorie RAM',
    termEn: 'RAM Memory',
    questionRo: 'Ce este memoria RAM și ce se întâmplă cu datele din ea când oprești calculatorul?',
    questionEn: 'What is RAM memory and what happens to its data when you power off the PC?',
    optionsRo: [
      'Este memoria de lucru ultrarapidă, dar volatilă — datele nesalvate se șterg la oprire',
      'Este discul permanent unde stă sistemul de operare Windows',
      'Este placa ce controlează volumul boxelor audio',
      'Este o memorie care nu se golește niciodată fără baterie',
    ],
    optionsEn: [
      'Ultra-fast working memory that is volatile — unsaved data vanishes on power off',
      'The permanent drive where Windows and your photos live forever',
      'The circuit board controlling speaker volume',
      'Non-volatile memory that keeps files permanently without power',
    ],
    correctIndex: 0,
    simpleAnswerRo:
      'RAM (Random Access Memory) este „suprafața de lucru” a biroului tău digital. Aplicațiile deschise stau în RAM pentru viteză instantanee, dar dacă nu salvezi pe SSD, totul dispare la pană de curent.',
    simpleAnswerEn:
      'RAM (Random Access Memory) is your digital workbench. Open apps run in RAM for near-instant access, but unsaved work disappears once power stops.',
    realExampleRo:
      'Exemplu: Când deschizi 30 de tab-uri în Chrome și un joc, memoria RAM (ex. 16 GB) se umple, iar fișierele salvate rămân pe SSD (ex. 512 GB).',
    realExampleEn:
      'Example: Opening 30 browser tabs plus a game fills your 16 GB RAM, while saved files stay safe on your 512 GB SSD.',
    arkyHintRo: 'Cuvântul-cheie este „volatilă”: rapidă cât ai curent, goală când scoți PC-ul din priză.',
    arkyHintEn: 'Think "temporary desk space": blazingly fast while powered, wiped clean at shutdown.',
    searchKeywordsRo: ['ce este memoria ram', 'diferenta ram si ssd', 'ram explicat simplu'],
    searchKeywordsEn: ['what is ram memory', 'ram vs ssd explained'],
  },
  {
    id: 'q_binary',
    category: 'hardware',
    tier: 1,
    termRo: 'Sistem Binar',
    termEn: 'Binary System',
    questionRo: 'Ce este sistemul binar folosit de toate calculatoarele moderne?',
    questionEn: 'What is the binary system used by all modern computers?',
    optionsRo: [
      'Un sistem numeric în baza 10, cu cifre de la 0 la 9',
      'Un limbaj de reprezentare a datelor folosind doar două cifre: 0 și 1',
      'Un tip de monitor cu două ecrane lipite',
      'Un program care traduce automat din română în engleză',
    ],
    optionsEn: [
      'A base-10 counting system using digits 0 through 9',
      'A data representation language using only two digits: 0 and 1',
      'A dual-screen gaming monitor setup',
      'Translation software for converting Romanian to English',
    ],
    correctIndex: 1,
    simpleAnswerRo:
      'Sistemul binar (baza 2) folosește doar stările 0 (curent oprit / Fals) și 1 (curent pornit / Adevărat). Orice video, cântec sau mesaj trimis pe telefon devine în final miliarde de 0 și 1.',
    simpleAnswerEn:
      'Binary (base-2) uses just two states—0 (off/false) and 1 (on/true). Every photo, video, and text message inside a chip ultimately reduces to streams of 0s and 1s.',
    realExampleRo:
      'Exemplu: Numărul zecimal `5` se scrie în binar `101` (4 + 0 + 1), iar litera mare `A` are codul ASCII `01000001`.',
    realExampleEn:
      'Example: Decimal `5` is `101` in binary (4 + 0 + 1), and uppercase `A` is encoded as `01000001`.',
    arkyHintRo: 'Prefixul „bi-” înseamnă DOI (ca la bicicletă cu două roți).',
    arkyHintEn: 'The prefix "bi-" means TWO—just like a bicycle has two wheels.',
    searchKeywordsRo: ['ce este sistemul binar', 'cod binar 0 si 1 explicat'],
    searchKeywordsEn: ['what is binary code', 'binary system explained simply'],
  },
  {
    id: 'q_bit_byte',
    category: 'hardware',
    tier: 1,
    termRo: 'Bit vs Byte',
    termEn: 'Bit vs Byte',
    questionRo: 'Ce este un Byte (Octet) în comparație cu un Bit?',
    questionEn: 'What is a Byte compared to a Bit?',
    optionsRo: [
      '1 Byte este format din 8 Biți',
      '1 Bit este format din 100 de Bytes',
      'Sunt exact același lucru cu nume diferite',
      '1 Byte reprezintă exact 1.000 de Gigabytes',
    ],
    optionsEn: [
      '1 Byte is made of 8 Bits',
      '1 Bit is made of 100 Bytes',
      'They are identical terms for the same unit',
      '1 Byte equals 1,000 Gigabytes',
    ],
    correctIndex: 0,
    simpleAnswerRo:
      'Bitul (b) este cea mai mică unitate de informație (un singur 0 sau 1). Grupând 8 biți împreună obținem 1 Byte (B / Octet), suficient pentru a stoca o literă sau un caracter!',
    simpleAnswerEn:
      'A bit (b) is a single 0 or 1. Grouping 8 bits together forms 1 Byte (B)—enough combinations (256) to store a single letter or character.',
    realExampleRo:
      'Exemplu: Atenție la viteza internetului! `100 Mbps` (Megabiți/s) înseamnă de fapt descărcare de `12,5 MB/s` (Megabytes/s), pentru că împarți la 8.',
    realExampleEn:
      'Example: Watch out on internet plans! `100 Mbps` (megabits/s) downloads at `12.5 MB/s` (megabytes/s) because you divide by 8.',
    arkyHintRo: 'În limba română i se spune și „Octet” — cuvânt care îți șoptește exact numărul!',
    arkyHintEn: 'In French and Romanian a Byte is called an "Octet"—remember the number 8!',
    searchKeywordsRo: ['ce este un byte', 'diferenta bit si byte', 'cati biti are un octet'],
    searchKeywordsEn: ['what is a byte vs bit', 'how many bits in a byte'],
  },
  {
    id: 'q_phishing',
    category: 'security',
    tier: 1,
    termRo: 'Phishing',
    termEn: 'Phishing',
    questionRo: 'Ce este un atac de tip „Phishing”?',
    questionEn: 'What is a "Phishing" cyberattack?',
    optionsRo: [
      'Un joc de pescuit sportiv pe calculator',
      'O înșelătorie prin mesaje sau site-uri false care imită branduri reale pentru a-ți fura parola sau cardul',
      'Curățarea automată a prafului din ventilatorul laptopului',
      'Accelerarea legală a procesorului peste limita din fabrică',
    ],
    optionsEn: [
      'A casual fishing simulator PC game',
      'A scam using fake emails, texts, or clone websites to trick you into handing over passwords or bank details',
      'Automated dust removal from laptop fans',
      'Safely overclocking a processor past stock limits',
    ],
    correctIndex: 1,
    simpleAnswerRo:
      'Phishing-ul (de la „fishing” = pescuit) aruncă o „momeală” falsă — un SMS urgent despre un colet sau un link fals de Roblox/bancă — ca să te păcălească să introduci datele tale.',
    simpleAnswerEn:
      'Phishing ("fishing" for victims) uses fake urgency—like a bogus delivery SMS or lookalike login page—to trick you into typing your credentials.',
    realExampleRo:
      'Exemplu: Un mesaj cu link `g00gle-security-login.xyz` în loc de `accounts.google.com` care cere parola „în 10 minute sau pierzi contul”.',
    realExampleEn:
      'Example: A fake email linking to `paypa1-verify.xyz` warning your account will close in 10 minutes unless you log in immediately.',
    arkyHintRo: 'Atacatorii „pescuiesc” victime naive folosind site-uri clonate și mesaje false de urgență.',
    arkyHintEn: 'Think "fishing" with digital bait—fake urgent links designed to hook your password.',
    searchKeywordsRo: ['ce este phishing', 'atac phishing explicat simplu'],
    searchKeywordsEn: ['what is phishing attack', 'phishing scam explained'],
  },
  {
    id: 'q_2fa',
    category: 'security',
    tier: 1,
    termRo: 'Autentificare 2FA',
    termEn: 'Two-Factor Auth (2FA)',
    questionRo: 'Ce este autentificarea în doi pași (2FA)?',
    questionEn: 'What is Two-Factor Authentication (2FA)?',
    optionsRo: [
      'Conectarea a două tastaturi simultan la același PC',
      'O barieră suplimentară de securitate care cere pe lângă parolă și un cod unic (SMS / aplicație)',
      'Introducerea aceleiași parole de două ori într-un formular',
      'Partajarea contului cu cel mai bun prieten',
    ],
    optionsEn: [
      'Plugging two USB keyboards into one computer',
      'An extra security layer requiring both your password and a second verification proof like a one-time code',
      'Typing the exact same password twice during login',
      'Sharing one login account between two friends',
    ],
    correctIndex: 1,
    simpleAnswerRo:
      '2FA combină ceva ce ȘTII (parola) cu ceva ce AI la tine (telefonul cu aplicația Authenticator sau un SMS). Chiar dacă cineva îți află parola, nu poate intra în cont fără al doilea cod.',
    simpleAnswerEn:
      '2FA combines something you KNOW (your password) with something you HAVE (an authenticator app or security key). Stolen passwords alone become useless.',
    realExampleRo:
      'Exemplu: Când te loghezi pe Discord sau Steam de pe un laptop nou, primești un cod de 6 cifre valabil doar 30 de secunde.',
    realExampleEn:
      'Example: Signing into Discord or Google from a new laptop asks for a 6-digit rotating code from your phone.',
    arkyHintRo: 'O ușă cu două încuietori diferite: cheia clasică + codul de pe telefon.',
    arkyHintEn: 'Two separate locks on one door: your secret password plus a live code on your phone.',
    searchKeywordsRo: ['ce este 2fa', 'autentificare in doi pasi explicata'],
    searchKeywordsEn: ['what is 2fa', 'two factor authentication explained'],
  },
  {
    id: 'q_ai_general',
    category: 'ai_future',
    tier: 1,
    termRo: 'Inteligență Artificială (AI)',
    termEn: 'Artificial Intelligence (AI)',
    questionRo: 'Ce este Inteligența Artificială (AI)?',
    questionEn: 'What is Artificial Intelligence (AI)?',
    optionsRo: [
      'Capacitatea sistemelor informatice de a învăța din date, a recunoaște tipare și a lua decizii similare gândirii umane',
      'Orice monitor LED cu rezoluție 4K',
      'Un robot făcut obligatoriu din metal care vorbește la TV',
      'Un cablu de mare viteză pentru console de jocuri',
    ],
    optionsEn: [
      'Software systems capable of learning from data, spotting patterns, and performing tasks requiring human-like intelligence',
      'Any LED monitor with 4K display resolution',
      'A physical metal robot shown in sci-fi movies',
      'A high-speed console HDMI cable',
    ],
    correctIndex: 0,
    simpleAnswerRo:
      'AI este domeniul informaticii care creează programe capabile să înțeleagă limbajul, să recunoască obiecte în imagini, să prezică rezultate și să rezolve probleme noi fără reguli scrise manual pentru fiecare caz.',
    simpleAnswerEn:
      'AI is the branch of computer science building systems that understand language, recognize images, and adapt from data rather than following rigid hard-coded rules.',
    realExampleRo:
      'Exemplu: Recomandările YouTube/Spotify, recunoașterea feței pe telefon (Face ID) și asistenții conversaționali sunt aplicații AI.',
    realExampleEn:
      'Example: Face ID unlock, spam filters, YouTube recommendations, and language assistants all run on AI models.',
    arkyHintRo: 'Nu are nevoie de corp de robot! Este software care învață tipare și ia decizii inteligente.',
    arkyHintEn: 'No metal robot body needed—it is smart software that learns patterns from vast data.',
    searchKeywordsRo: ['ce este inteligenta artificiala', 'ce este ai explicat simplu'],
    searchKeywordsEn: ['what is artificial intelligence', 'ai explained for students'],
  },
  {
    id: 'q_iot',
    category: 'iot_data',
    tier: 1,
    termRo: 'IoT (Internet of Things)',
    termEn: 'IoT (Internet of Things)',
    questionRo: 'Ce este IoT (Internet of Things / Internetul Lucrurilor)?',
    questionEn: 'What is IoT (Internet of Things)?',
    optionsRo: [
      'Rețeaua de obiecte fizice zilnice (ceasuri, becuri, senzori, frigidere) dotate cu cipuri și conectate la Internet',
      'O aplicație de editat videoclipuri scurte',
      'Numele vechi al rețelei de telefonie 2G',
      'Un format de fișier audio fără pierderi',
    ],
    optionsEn: [
      'Everyday physical objects (watches, smart bulbs, thermostats, sensors) embedded with chips and connected to the Internet',
      'A short-form video editing mobile app',
      'The legacy name for 2G cellular towers',
      'A lossless studio audio file format',
    ],
    correctIndex: 0,
    simpleAnswerRo:
      'IoT conectează la internet dispozitive care înainte erau „mute”: senzori de temperatură în sere, brățări de fitness, semafoare inteligente și camere de securitate care comunică automat.',
    simpleAnswerEn:
      'IoT turns everyday things—smartwatches, home thermostats, greenhouse soil sensors—into internet-connected devices that share real-time data.',
    realExampleRo:
      'Exemplu: Să pornești căldura din casă de pe telefon înainte să ajungi din excursie sau un smartwatch care detectează pulsul.',
    realExampleEn:
      'Example: Turning on your smart thermostat from your phone or a smartwatch alerting you to a high heart rate.',
    arkyHintRo: 'Cuvântul „Things” (Lucruri) se referă la obiecte fizice cu senzori legate la rețea.',
    arkyHintEn: '"Things" means real-world gadgets with sensors talking over the Internet.',
    searchKeywordsRo: ['ce este iot', 'internet of things explicat simplu', 'ce este internetul lucrurilor'],
    searchKeywordsEn: ['what is iot', 'internet of things explained simply'],
  },
  {
    id: 'q_cloud_computing',
    category: 'iot_data',
    tier: 1,
    termRo: 'Cloud Computing',
    termEn: 'Cloud Computing',
    questionRo: 'Ce este Cloud Computing („Norul”) în tehnologie?',
    questionEn: 'What is Cloud Computing?',
    optionsRo: [
      'Sateliți meteo care prognozează ploaia de mâine',
      'Folosirea serverelor de pe Internet pentru stocare, aplicații și putere de calcul în loc de propriul hard-disk',
      'Un sistem de răcire cu aburi pentru procesoare',
      'Descărcarea fișierelor exclusiv pe stick USB',
    ],
    optionsEn: [
      'Weather satellites tracking rain clouds',
      'Using remote servers over the Internet for storage, apps, and computing power instead of local hard drives',
      'A steam cooling pipe inside gaming PCs',
      'Saving documents exclusively onto USB flash sticks',
    ],
    correctIndex: 1,
    simpleAnswerRo:
      '„Cloud” nu este un nor adevărat pe cer, ci mii de centre de date gigantice cu servere rapide pe care le accesezi prin internet. Îți salvezi proiectele acolo și le deschizi de pe orice telefon sau PC.',
    simpleAnswerEn:
      '"The Cloud" isn’t in the sky—it’s huge data centers full of servers you rent or access online so your files and apps work from any device.',
    realExampleRo:
      'Exemplu: Google Drive, iCloud, Netflix sau salvările jocurilor tale în contul ArkyEdu funcționează prin Cloud!',
    realExampleEn:
      'Example: Google Drive, iCloud, Spotify, and your ArkyEdu cloud game saves all run in the Cloud.',
    arkyHintRo: 'Dacă îți cade telefonul și tot îți poți recupera pozele pe altul nou, unde erau păstrate?',
    arkyHintEn: 'If your phone breaks and your photos still load on a new one, where were they stored?',
    searchKeywordsRo: ['ce este cloud computing', 'ce este cloud-ul explicat simplu'],
    searchKeywordsEn: ['what is cloud computing', 'cloud storage explained simply'],
  },
  {
    id: 'q_malware',
    category: 'security',
    tier: 1,
    termRo: 'Malware & Ransomware',
    termEn: 'Malware & Ransomware',
    questionRo: 'Ce este Malware-ul și ce face varianta numită „Ransomware”?',
    questionEn: 'What is Malware and what does the "Ransomware" type do?',
    optionsRo: [
      'Este un software rău intenționat; Ransomware-ul îți criptează fișierele și cere recompensă pentru cheie',
      'Este un program gratuit de desenat 3D',
      'Este memoria internă a camerei foto',
      'Este un antivirus preinstalat în browser',
    ],
    optionsEn: [
      'Malicious software; Ransomware encrypts your files and demands a ransom payment to unlock them',
      'A free 3D modeling software suite',
      'Internal buffer memory inside a camera',
      'A built-in browser ad-blocker',
    ],
    correctIndex: 0,
    simpleAnswerRo:
      '„Malware” vine de la „Malicious Software” (soft rău-intenționat: viruși, troieni, spyware). Ransomware-ul este forma cea mai agresivă: blochează datele unui spital sau PC și cere bani ca să le deblocheze.',
    simpleAnswerEn:
      '"Malware" combines Malicious + Software (viruses, trojans, spyware). Ransomware locks and encrypts your precious files and demands money for the decryption key.',
    realExampleRo:
      'Exemplu: Cea mai bună protecție împotriva Ransomware este backup-ul regulat offline sau în Cloud + să nu deschizi atașamente `.exe` dubioase.',
    realExampleEn:
      'Example: Regular offline or cloud backups plus never opening suspicious email attachments defeat Ransomware.',
    arkyHintRo: '„Ransom” în engleză înseamnă „răscumpărare” — exact ce cer hackerii ca să-ți dea datele înapoi!',
    arkyHintEn: '"Ransom" literally means demanding money to return something held hostage.',
    searchKeywordsRo: ['ce este malware', 'ce este ransomware explicat simplu'],
    searchKeywordsEn: ['what is malware', 'what is ransomware explained'],
  },

  // =====================================================================
  // TIER 2 — NIVEL MEDIU (15 întrebări esențiale Gimnaziu / Tehnologie)
  // =====================================================================
  {
    id: 'q_loop_for_while',
    category: 'algoritmi',
    tier: 2,
    termRo: 'Buclă (for / while)',
    termEn: 'Loop (for / while)',
    questionRo: 'Ce este o buclă (structură repetitivă `for` sau `while`) în programare?',
    questionEn: 'What is a loop (`for` or `while`) in programming?',
    optionsRo: [
      'O comandă care șterge codul sursă după prima rulare',
      'O structură care execută repetat un bloc de cod cât timp o condiție rămâne adevărată',
      'Un fir de cupru încolăcit în interiorul routerului',
      'Un comentariu ignorat complet de calculator',
    ],
    optionsEn: [
      'A command that deletes source code after one run',
      'A control structure that repeats a block of code while a condition remains true',
      'A coiled copper wire inside a Wi-Fi router',
      'A code comment completely skipped by the computer',
    ],
    correctIndex: 1,
    simpleAnswerRo:
      'Buclele ne scutesc să scriem aceeași linie de 1.000 de ori! Folosim `for` când știm exact de câte ori repetăm (ex. de 10 ori) și `while` când repetăm până se întâmplă ceva (ex. cât timp jucătorul mai are viață).',
    simpleAnswerEn:
      'Loops stop programmers from copy-pasting lines thousands of times. Use `for` for known repeat counts and `while` to repeat until a condition changes.',
    realExampleRo:
      'Exemplu: `for (let i = 1; i <= 10; i++) { console.log(i); }` numără rapid de la 1 la 10 în doar 3 linii!',
    realExampleEn:
      'Example: `for (let i = 1; i <= 10; i++) { console.log(i); }` counts cleanly from 1 to 10 in one compact loop.',
    arkyHintRo: 'Dacă trebuie să verifici scorul la 100 de elevi, nu scrii 100 de comenzi — pui o structură repetitivă.',
    arkyHintEn: 'Instead of writing 100 lines for 100 students, repeat one block automatically.',
    searchKeywordsRo: ['ce este o bucla in programare', 'for si while explicat simplu'],
    searchKeywordsEn: ['what is a loop in coding', 'for vs while loop explained'],
  },
  {
    id: 'q_pseudocode',
    category: 'algoritmi',
    tier: 2,
    termRo: 'Pseudocod',
    termEn: 'Pseudocode',
    questionRo: 'Ce este pseudocodul folosit înainte de a scrie un program real?',
    questionEn: 'What is pseudocode used for before writing real code?',
    optionsRo: [
      'Descrierea logicii unui algoritm într-un limbaj apropiat de cel uman, independent de sintaxa C++ sau Python',
      'Un virus fals creat pentru testarea școlilor',
      'Cod criptat pe care nu îl poate citi niciun programator',
      'Un limbaj folosit exclusiv pentru design grafic 3D',
    ],
    optionsEn: [
      'Writing an algorithm’s logic in plain human-friendly steps independent of strict Python or C++ syntax',
      'A harmless decoy virus used in classroom tests',
      'Encrypted machine code unreadable by programmers',
      'A shading language reserved only for 3D rendering',
    ],
    correctIndex: 0,
    simpleAnswerRo:
      'Pseudocodul („aproape cod”) este ciorna universală a programatorului: scrii „citește x; dacă x > 0 atunci scrie Pozitiv” ca să verifici logica fără să te blochezi în paranteze sau punct-și-virgulă.',
    simpleAnswerEn:
      'Pseudocode ("almost code") is a plain-language blueprint for an algorithm so you can focus on pure logic without syntax errors like missing semicolons.',
    realExampleRo:
      'Exemplu: La Evaluarea Națională și Olimpiada de Informatică, mulți algoritmi sunt gândiți întâi în pseudocod.',
    realExampleEn:
      'Example: Developers sketch tricky sorting or game mechanics in pseudocode on a whiteboard before typing Python or TypeScript.',
    arkyHintRo: '„Pseudo” înseamnă „fals/aproape” — arată ca un program, dar se citește ca limba română sau engleză.',
    arkyHintEn: '"Pseudo" means mock/draft—it reads like plain English while keeping code structure.',
    searchKeywordsRo: ['ce este pseudocodul', 'pseudocod informatica explicat'],
    searchKeywordsEn: ['what is pseudocode', 'pseudocode explained for beginners'],
  },
  {
    id: 'q_dns',
    category: 'internet',
    tier: 2,
    termRo: 'DNS (Domain Name System)',
    termEn: 'DNS (Domain Name System)',
    questionRo: 'Ce este DNS-ul (Domain Name System) pe Internet?',
    questionEn: 'What is DNS (Domain Name System) on the Internet?',
    optionsRo: [
      '„Agenda telefonică” a Internetului care traduce numele de site (ex. google.com) în adresă IP numerică',
      'Un program de antivirus instalat pe router',
      'Un cablu submarin care leagă Europa de America',
      'Viteza maximă a memoriei RAM',
    ],
    optionsEn: [
      'The Internet’s "phonebook" translating readable domain names (like google.com) into numeric IP addresses',
      'Antivirus firmware running on home routers',
      'An undersea optical cable connecting continents',
      'Maximum RAM clock frequency',
    ],
    correctIndex: 0,
    simpleAnswerRo:
      'Oamenii rețin ușor `wikipedia.org`, dar serverele comunică prin cifre (ex. `185.15.59.224`). DNS-ul face traducerea instantaneu în fundal de fiecare dată când tastezi un link.',
    simpleAnswerEn:
      'Humans remember names like `wikipedia.org`, while routers speak numbers (`185.15.59.224`). DNS translates domain names to IP addresses in milliseconds.',
    realExampleRo:
      'Exemplu: Dacă DNS-ul pică, browserul spune „Server IP address could not be found”, chiar dacă internetul fizic merge.',
    realExampleEn:
      'Example: When DNS goes down, browsers show "DNS_PROBE_FINISHED" even though your Wi-Fi signal is strong.',
    arkyHintRo: 'Nu reții 50 de numere de telefon pe de rost — cauți numele prietenului în agenda telefonului!',
    arkyHintEn: 'You don’t memorize 50 phone numbers—you look up your friend’s name in Contacts!',
    searchKeywordsRo: ['ce este dns', 'cum functioneaza dns explicat simplu'],
    searchKeywordsEn: ['what is dns', 'how dns works explained simply'],
  },
  {
    id: 'q_ping_latency',
    category: 'internet',
    tier: 2,
    termRo: 'Ping & Latență',
    termEn: 'Ping & Latency',
    questionRo: 'Ce este „Ping”-ul (latența) într-un joc online sau într-o rețea?',
    questionEn: 'What is "Ping" (latency) in online gaming and networking?',
    optionsRo: [
      'Cantitatea totală de GB descărcați într-o lună',
      'Timpul în milisecunde (ms) necesar unui pachet de date să ajungă la server și să se întoarcă',
      'Numărul de jucători conectați pe același server',
      'Luminozitatea ecranului în jocuri competitive',
    ],
    optionsEn: [
      'Total gigabytes downloaded per month',
      'The round-trip time in milliseconds (ms) for a small data packet to reach a server and return',
      'Total player count inside a multiplayer lobby',
      'Monitor brightness in competitive esports',
    ],
    correctIndex: 1,
    simpleAnswerRo:
      'Ping-ul măsoară „viteza de reacție” a conexiunii tale în milisecunde (ms). Un ping mic (15–30 ms) înseamnă comenzi instantanee fără lag; un ping mare (250+ ms) face personajul să se teleporteze.',
    simpleAnswerEn:
      'Ping measures connection responsiveness in milliseconds (ms). Low ping (15–30 ms) feels instant; high ping (250+ ms) causes frustrating lag and rubber-banding.',
    realExampleRo:
      'Exemplu: Diferența dintre Ping și Bandwidth: Bandwidth e lățimea autostrăzii (câte mașini încap), iar Ping-ul e cât de repede face o mașină dus-întors!',
    realExampleEn:
      'Example: Bandwidth is how wide the highway is; Ping is how fast one sports car completes the round trip.',
    arkyHintRo: 'Cu cât valoarea în „ms” este mai MICĂ, cu atât reacționezi mai repede în joc!',
    arkyHintEn: 'Unlike FPS, in competitive gaming a LOWER millisecond number is better!',
    searchKeywordsRo: ['ce este ping-ul', 'ce este latenta in jocuri', 'diferenta ping bandwidth'],
    searchKeywordsEn: ['what is ping in gaming', 'latency vs bandwidth explained'],
  },
  {
    id: 'q_firewall',
    category: 'internet',
    tier: 2,
    termRo: 'Firewall',
    termEn: 'Firewall',
    questionRo: 'Ce este un Firewall („zid de foc”) într-un calculator sau o rețea?',
    questionEn: 'What is a Firewall in a computer or network?',
    optionsRo: [
      'Un sistem de securitate care filtrează traficul de rețea și blochează conexiunile neautorizate după reguli stricte',
      'Un perete ignifug fizic din camera serverelor',
      'Un program care mărește temperatura procesorului',
      'Un efect grafic de foc pentru jocuri',
    ],
    optionsEn: [
      'A security gatekeeper that monitors network traffic and blocks unauthorized connections based on rules',
      'A fireproof brick wall built inside server rooms',
      'Software designed to heat up the CPU',
      'A realistic fire particle shader in games',
    ],
    correctIndex: 0,
    simpleAnswerRo:
      'Firewall-ul stă la intrarea în rețeaua ta ca un paznic vigilent la poarta unei clădiri: verifică fiecare pachet de date și lasă să treacă doar traficul permis pe porturile sigure.',
    simpleAnswerEn:
      'A firewall acts like a building security guard at your network’s entrance, inspecting incoming and outgoing traffic and blocking suspicious ports.',
    realExampleRo:
      'Exemplu: Windows Defender Firewall te întreabă imediat dacă permiți unui joc nou descărcat să acceseze rețeaua publică sau privată.',
    realExampleEn:
      'Example: When launching a new multiplayer game, your OS firewall asks whether to allow incoming connections.',
    arkyHintRo: 'Gândește-te la paznicul de la intrare care verifică invitațiile înainte să deschidă ușa.',
    arkyHintEn: 'Think of a bouncer checking guest lists before letting packets inside.',
    searchKeywordsRo: ['ce este un firewall', 'cum functioneaza firewall'],
    searchKeywordsEn: ['what is a firewall', 'firewall explained simply'],
  },
  {
    id: 'q_vpn',
    category: 'internet',
    tier: 2,
    termRo: 'VPN (Virtual Private Network)',
    termEn: 'VPN (Virtual Private Network)',
    questionRo: 'Ce este un VPN (Virtual Private Network)?',
    questionEn: 'What is a VPN (Virtual Private Network)?',
    optionsRo: [
      'Un tunel criptat care îți protejează traficul pe Wi-Fi public și îți ascunde adresa IP reală',
      'Un cablu VGA mai vechi pentru proiectoare',
      'O aplicație care crește capacitatea bateriei telefonului',
      'Un format de compresie pentru arhive ZIP',
    ],
    optionsEn: [
      'An encrypted tunnel that secures your traffic on public Wi-Fi and masks your real IP address',
      'An old analog VGA cable for classroom projectors',
      'An app that physically expands phone battery mAh',
      'A compression codec for ZIP archives',
    ],
    correctIndex: 0,
    simpleAnswerRo:
      'Un VPN creează un „tunel blindat și criptat” între dispozitivul tău și un server intermediar. Astfel, pe Wi-Fi-ul dintr-o cafenea sau aeroport, nimeni nu îți poate intercepta traficul.',
    simpleAnswerEn:
      'A VPN builds an encrypted tunnel between your device and a remote server so public Wi-Fi snoops cannot spy on your browsing or see your real IP.',
    realExampleRo:
      'Exemplu: Angajații companiilor folosesc VPN ca să acceseze în siguranță serverele interne ale firmei atunci când lucrează de acasă.',
    realExampleEn:
      'Example: Remote engineers connect via corporate VPN to reach private company databases securely from home.',
    arkyHintRo: 'Cuvântul-cheie este „tunel privat și criptat” peste internetul public.',
    arkyHintEn: 'Think of an armored, encrypted private tunnel running through public roads.',
    searchKeywordsRo: ['ce este un vpn', 'cum functioneaza vpn explicat'],
    searchKeywordsEn: ['what is a vpn', 'virtual private network explained'],
  },
  {
    id: 'q_cookie',
    category: 'internet',
    tier: 2,
    termRo: 'Cookie Web',
    termEn: 'Web Cookie',
    questionRo: 'Ce este un „Cookie” pe site-urile web?',
    questionEn: 'What is an HTTP "Cookie" stored by websites?',
    optionsRo: [
      'Un fișier text mic salvat în browser care reține sesiunea de autentificare, coșul de cumpărături sau limba preferată',
      'Un virus care îți formatează automat discul',
      'O imagine JPEG de fundal',
      'Un senzor fizic din tastatură',
    ],
    optionsEn: [
      'A small text file stored in your browser to remember login sessions, shopping carts, or language settings',
      'A destructive worm that wipes hard drives',
      'A high-resolution JPEG wallpaper',
      'A physical optical sensor inside mechanical keys',
    ],
    correctIndex: 0,
    simpleAnswerRo:
      'Cookie-urile nu sunt viruși, ci mici „bilețele cu notițe” pe care un site le lasă în browserul tău ca să nu fii delogat de fiecare dată când dai refresh sau schimbi pagina.',
    simpleAnswerEn:
      'Cookies aren’t malware—they are tiny sticky notes a website leaves in your browser so your shopping cart and login stay intact as you click around.',
    realExampleRo:
      'Exemplu: Când adaugi căști în coș, închizi tab-ul și revii după 10 minute, coșul nu e gol datorită unui cookie!',
    realExampleEn:
      'Example: Adding items to an online cart, closing the tab, and seeing them still waiting when you return.',
    arkyHintRo: 'Nu e prăjitură și nu e virus: e un bilețel de memorie care reține cine ești și ce preferi pe site.',
    arkyHintEn: 'Not a virus and not dessert—a tiny memory note keeping your session alive.',
    searchKeywordsRo: ['ce sunt cookie-urile', 'ce este un cookie web'],
    searchKeywordsEn: ['what are browser cookies', 'http cookies explained'],
  },
  {
    id: 'q_gpu',
    category: 'hardware',
    tier: 2,
    termRo: 'GPU (Placă Video)',
    termEn: 'GPU (Graphics Unit)',
    questionRo: 'Ce este un GPU (Graphics Processing Unit) și de ce e vital atât în gaming, cât și în AI?',
    questionEn: 'What is a GPU and why is it crucial for both 3D gaming and modern AI?',
    optionsRo: [
      'Un procesor cu mii de nuclee mici specializat în calcule matematice masive în paralel (grafică 3D și rețele neurale)',
      'O unitate care citește doar discuri DVD vechi',
      'Bateria de rezervă a ceasului din PC',
      'Un protocol pentru trimis e-mailuri',
    ],
    optionsEn: [
      'A chip with thousands of smaller cores built for massive parallel math—powering 3D graphics and AI training',
      'A legacy drive made solely for reading old DVDs',
      'The tiny coin-cell battery keeping your system clock ticking',
      'An email delivery network protocol',
    ],
    correctIndex: 0,
    simpleAnswerRo:
      'Dacă CPU-ul are câteva nuclee foarte rapide pentru sarcini complexe pe rând, GPU-ul are mii de nuclee care calculează milioane de pixeli sau matrice AI SIMULTAN (în paralel).',
    simpleAnswerEn:
      'While a CPU has a few super-fast cores for sequential tasks, a GPU packs thousands of cores calculating millions of pixels or AI matrix multiplications simultaneously.',
    realExampleRo:
      'Exemplu: Aceleași cipuri NVIDIA/AMD care randează umbrele din jocuri antrenează astăzi modelele AI generative!',
    realExampleEn:
      'Example: The exact same parallel matrix architecture rendering 3D game shadows also trains modern AI models.',
    arkyHintRo: 'Gândește-te la paralelism masiv: mii de muncitori care vopsesc un stadion în același timp!',
    arkyHintEn: 'Think massive parallelism: thousands of workers painting millions of pixels all at once.',
    searchKeywordsRo: ['ce este un gpu', 'diferenta cpu si gpu', 'placa video ai'],
    searchKeywordsEn: ['what is a gpu', 'cpu vs gpu explained'],
  },
  {
    id: 'q_bios_uefi',
    category: 'hardware',
    tier: 2,
    termRo: 'BIOS / UEFI',
    termEn: 'BIOS / UEFI',
    questionRo: 'Ce este BIOS-ul (sau modernul UEFI) dintr-un calculator?',
    questionEn: 'What is BIOS (or modern UEFI) inside a computer?',
    optionsRo: [
      'Primul micro-program din cipul plăcii de bază care verifică componentele și pornește sistemul de operare',
      'Un browser web creat pentru Linux',
      'O aplicație de editat muzică electronică',
      'Numele cablului de conectare la imprimantă',
    ],
    optionsEn: [
      'Low-level firmware on the motherboard that tests hardware (POST) and boots the operating system',
      'An open-source web browser built for Linux',
      'An electronic music synthesizer app',
      'The name of a legacy printer connector',
    ],
    correctIndex: 0,
    simpleAnswerRo:
      'Înainte să apară Windows sau Linux pe ecran, cineva trebuie să „trezească” tastatura, SSD-ul și memoria RAM. Aceasta este treaba firmware-ului BIOS/UEFI imediat ce apeși butonul Power.',
    simpleAnswerEn:
      'Before Windows or Linux can load, motherboard firmware called UEFI/BIOS wakes up RAM, checks hardware (POST), and hands control to the OS.',
    realExampleRo:
      'Exemplu: Apăsând `F2` sau `DEL` la pornirea PC-ului intri în meniul UEFI pentru a alege de pe ce SSD sau stick USB să pornească.',
    realExampleEn:
      'Example: Pressing `F2` or `DEL` during startup opens UEFI settings to pick your boot drive or check CPU temperatures.',
    arkyHintRo: 'Este primul software care rulează în secunda 0 când apeși butonul de pornire!',
    arkyHintEn: 'It is the very first firmware that wakes up the instant you press the Power button.',
    searchKeywordsRo: ['ce este bios', 'ce este uefi explicat simplu'],
    searchKeywordsEn: ['what is bios uefi', 'bios vs uefi explained'],
  },
  {
    id: 'q_ddos',
    category: 'security',
    tier: 2,
    termRo: 'Atac DDoS',
    termEn: 'DDoS Attack',
    questionRo: 'Ce este un atac DDoS (Distributed Denial of Service)?',
    questionEn: 'What is a DDoS (Distributed Denial of Service) attack?',
    optionsRo: [
      'Inundarea unui server cu milioane de cereri false simultane de pe mii de dispozitive (botnet) până când acesta se blochează',
      'Actualizarea normală a sistemului de operare',
      'Furtul fizic al laptopului dintr-un rucsac',
      'Salvarea unui fișier în format PDF',
    ],
    optionsEn: [
      'Flooding a server with millions of fake simultaneous requests from a botnet until real users cannot connect',
      'A routine overnight operating system patch',
      'Physically stealing a laptop from a classroom',
      'Exporting a spreadsheet as a PDF document',
    ],
    correctIndex: 0,
    simpleAnswerRo:
      'Un atac DDoS este ca un ambuteiaj provocat intenționat: mii de calculatoare infectate trimit cereri inutile către același site simultan, blocând accesul utilizatorilor reali.',
    simpleAnswerEn:
      'A DDoS attack works like an intentional traffic jam: thousands of hijacked devices flood one server simultaneously so real visitors get locked out.',
    realExampleRo:
      'Exemplu: Serverele de jocuri sau site-urile de știri folosesc servicii precum Cloudflare pentru a filtra traficul DDoS înainte să cadă.',
    realExampleEn:
      'Example: Game studios and portals put Cloudflare shields in front of servers to absorb massive DDoS floods.',
    arkyHintRo: '„Denial of Service” = refuzul serviciului prin supraîncărcare totală cu trafic fals.',
    arkyHintEn: '"Denial of Service" means drowning a server in fake traffic so legitimate players can’t get in.',
    searchKeywordsRo: ['ce este un atac ddos', 'ddos explicat simplu'],
    searchKeywordsEn: ['what is a ddos attack', 'ddos attack explained simply'],
  },
  {
    id: 'q_machine_learning',
    category: 'ai_future',
    tier: 2,
    termRo: 'Machine Learning',
    termEn: 'Machine Learning (ML)',
    questionRo: 'Ce este Machine Learning (Învățarea Automată)?',
    questionEn: 'What is Machine Learning (ML)?',
    optionsRo: [
      'Ramura AI în care algoritmii își îmbunătățesc singuri performanța analizând mii de exemple reale fără să fie programați manual pas cu pas',
      'Ungerea mecanică a pieselor unui robot industrial',
      'Instalarea manuală a driverelor de imprimantă',
      'Memorarea parolelor pe un carnețel',
    ],
    optionsEn: [
      'A subset of AI where algorithms improve automatically by learning patterns from training examples rather than explicit hand-coded rules',
      'Lubricating mechanical gears inside factory robots',
      'Manually installing printer drivers on Windows',
      'Writing down passwords in a paper notebook',
    ],
    correctIndex: 0,
    simpleAnswerRo:
      'În programarea clasică scrii reguli exacte (`dacă are urechi ascuțite -> pisică`). În Machine Learning îi arăți programului 100.000 de poze cu pisici și câini, iar el își deduce singur regulile matematice!',
    simpleAnswerEn:
      'Instead of hand-writing rules (`if pointy ears -> cat`), Machine Learning feeds a model thousands of labeled examples so it discovers the math patterns itself.',
    realExampleRo:
      'Exemplu: Filtrul de Spam din Gmail care învață tot mai bine ce e-mailuri sunt periculoase pe măsură ce milioane de oameni dau „Report Spam”.',
    realExampleEn:
      'Example: Email spam filters getting sharper every day as models learn from millions of spam examples.',
    arkyHintRo: 'Calculatorul învață din EXEMPLE și date, exact cum învață un copil să recunoască animalele din cărți.',
    arkyHintEn: 'Computers learn directly from labeled examples rather than rigid step-by-step if-else trees.',
    searchKeywordsRo: ['ce este machine learning', 'diferenta ai si machine learning'],
    searchKeywordsEn: ['what is machine learning', 'machine learning explained simply'],
  },
  {
    id: 'q_llm',
    category: 'ai_future',
    tier: 2,
    termRo: 'LLM (Large Language Model)',
    termEn: 'LLM (Large Language Model)',
    questionRo: 'Ce este un LLM (Large Language Model), motorul din spatele asistenților AI conversaționali?',
    questionEn: 'What is an LLM (Large Language Model) behind modern conversational AI?',
    optionsRo: [
      'Un model AI antrenat pe volume imense de text și cod care prezice inteligent următorul fragment (token) în context',
      'Un limbaj vechi de asamblare din anii 1970',
      'Un tip de monitor curbat ultrawide',
      'O bază de date care conține doar numere de telefon',
    ],
    optionsEn: [
      'An AI model trained on massive text and code datasets to understand context and predict the next token accurately',
      'A 1970s assembly language for punch-card machines',
      'An ultrawide curved OLED display format',
      'A phone-directory-only SQL database',
    ],
    correctIndex: 0,
    simpleAnswerRo:
      'Un LLM (Model Lingvistic Mare) a citit miliarde de pagini de cărți, site-uri și cod. El înțelege relațiile dintre cuvinte și generează răspunsuri, rezumate, traduceri sau chiar cod Python/HTML.',
    simpleAnswerEn:
      'A Large Language Model trains on billions of documents and codebases to grasp deep context, answering questions, translating, and writing code.',
    realExampleRo:
      'Exemplu: Când întrebi un asistent AI să explice teorema lui Pitagora sau să găsească o eroare într-un script, un LLM calculează răspunsul cuvânt cu cuvânt.',
    realExampleEn:
      'Example: Asking an AI coding assistant to debug a React bug uses an LLM predicting valid code tokens step by step.',
    arkyHintRo: 'Literele vin de la „Large LANGUAGE Model” — specializat pe limbaj natural și cod!',
    arkyHintEn: 'Notice the middle word: "LANGUAGE"—it masters human text and programming languages.',
    searchKeywordsRo: ['ce este un llm', 'large language model explicat simplu'],
    searchKeywordsEn: ['what is an llm', 'large language model explained'],
  },
  {
    id: 'q_api',
    category: 'iot_data',
    tier: 2,
    termRo: 'API (Application Programming Interface)',
    termEn: 'API (Application Programming Interface)',
    questionRo: 'Ce este un API în dezvoltarea aplicațiilor moderne?',
    questionEn: 'What is an API in modern software development?',
    optionsRo: [
      '„Chelnerul” digital care preia cereri între două aplicații și livrează datele înapoi în siguranță',
      'Un tip de tastatură mecanică silențioasă',
      'Un program care șterge automat fișierele vechi',
      'Un cablu de alimentare pentru servere',
    ],
    optionsEn: [
      'A standardized digital "waiter" allowing two separate apps to request and exchange data cleanly',
      'A silent mechanical keyboard switch style',
      'A disk cleanup utility for temporary caches',
      'A high-voltage server power cable',
    ],
    correctIndex: 0,
    simpleAnswerRo:
      'API-ul este puntea standardizată de comunicare dintre două programe. Aplicația ta de vreme nu are propriii sateliți: ea apelează un API meteo și primește gradele instantaneu.',
    simpleAnswerEn:
      'An API is a clean contract between two software systems. Your phone’s weather app doesn’t own satellites—it calls a weather API to fetch live temperatures.',
    realExampleRo:
      'Exemplu: Când plătești într-un joc sau folosești harta Google Maps în interiorul unei aplicații de livrări, totul comunică prin API-uri.',
    realExampleEn:
      'Example: Embedding Google Maps inside a food-delivery app works because Maps exposes an API.',
    arkyHintRo: 'E exact ca chelnerul din restaurant: tu (aplicația) nu intri în bucătărie (baza de date) — îi dai comanda lui!',
    arkyHintEn: 'Just like a restaurant waiter carrying your order to the kitchen and returning your food!',
    searchKeywordsRo: ['ce este un api', 'api explicat simplu', 'cum functioneaza un api'],
    searchKeywordsEn: ['what is an api', 'api explained with examples'],
  },
  {
    id: 'q_sql_db',
    category: 'iot_data',
    tier: 2,
    termRo: 'Bază de Date SQL',
    termEn: 'SQL Database',
    questionRo: 'Ce este SQL și la ce folosește într-o bază de date relațională?',
    questionEn: 'What is SQL and how is it used in a relational database?',
    optionsRo: [
      'Limbajul standard prin care stocăm, căutăm, actualizăm și legăm date organizate în tabele cu rânduri și coloane',
      'Un format audio pentru jocuri mobile',
      'Un tip de ecran tactil pentru tablete',
      'Un emulator de console retro',
    ],
    optionsEn: [
      'The standard query language used to store, search, update, and join structured data in tables of rows and columns',
      'An audio compression format for mobile games',
      'A capacitive touch-screen glass layer',
      'A retro console emulator runtime',
    ],
    correctIndex: 0,
    simpleAnswerRo:
      'SQL (Structured Query Language) este limbajul cu care vorbești cu tabele uriașe de date (elevi, note, produse). Cu o singură comandă `SELECT` găsești instant un utilizator din 10 milioane!',
    simpleAnswerEn:
      'SQL (Structured Query Language) lets apps query massive structured tables (students, orders, scores) to insert, filter, or join records in milliseconds.',
    realExampleRo:
      'Exemplu: `SELECT username, totalXP FROM elevi WHERE clasa = "7B" ORDER BY totalXP DESC;` afișează clasamentul clasei 7B.',
    realExampleEn:
      'Example: `SELECT username, score FROM players WHERE grade = 7 ORDER BY score DESC;` builds a live class leaderboard.',
    arkyHintRo: '„Query Language” înseamnă limbaj de interogare — pui întrebări bazei de date structurate în tabele.',
    arkyHintEn: '"Structured Query Language" means asking clear questions to organized tables.',
    searchKeywordsRo: ['ce este sql', 'baze de date sql explicate simplu'],
    searchKeywordsEn: ['what is sql', 'relational database sql explained'],
  },
  {
    id: 'q_git_repo',
    category: 'iot_data',
    tier: 2,
    termRo: 'Git & Repository',
    termEn: 'Git & Repository',
    questionRo: 'Ce este sistemul Git folosit de aproape toți programatorii din lume?',
    questionEn: 'What is Git used for by software engineers worldwide?',
    optionsRo: [
      'Controlul versiunilor: salvează istoricul modificărilor codului și permite echipei să lucreze paralel fără să își strice munca',
      'Un motor de căutare pentru rețete culinare',
      'Un driver necesar exclusiv pentru imprimante laser',
      'Un tip de baterie pentru laptopuri de gaming',
    ],
    optionsEn: [
      'Version control: tracks every code history snapshot and lets teams collaborate safely on branches without overwriting work',
      'A search engine dedicated to cooking recipes',
      'A hardware driver strictly for laser printers',
      'A lithium-ion cell inside gaming laptops',
    ],
    correctIndex: 0,
    simpleAnswerRo:
      'Git este „mașina timpului” pentru codul sursă! Fiecare salvare (`commit`) creează un punct de restaurare, iar mai mulți elevi pot lucra pe ramuri (`branches`) separate la același proiect.',
    simpleAnswerEn:
      'Git is a time machine for code. Each `commit` saves a snapshot you can revert to, and `branches` let teammates build features safely in parallel.',
    realExampleRo:
      'Exemplu: Dacă strici jocul modificând o funcție, cu `git checkout` sau `git revert` revii în 2 secunde la versiunea care mergea perfect.',
    realExampleEn:
      'Example: Break a feature right before a demo? Git lets you roll back to the last working snapshot in seconds.',
    arkyHintRo: 'Gândește-te la salvările (checkpoints) dintr-un joc video, dar pentru fișiere de cod pe GitHub!',
    arkyHintEn: 'Think of save-state checkpoints in a video game, built for team coding on GitHub!',
    searchKeywordsRo: ['ce este git', 'ce este github repository explicat'],
    searchKeywordsEn: ['what is git', 'git version control explained'],
  },

  // =====================================================================
  // TIER 3 — NIVEL EXPERT / MILIONAR (15 întrebări avansate de top)
  // =====================================================================
  {
    id: 'q_recursion',
    category: 'algoritmi',
    tier: 3,
    termRo: 'Recursivitate',
    termEn: 'Recursion',
    questionRo: 'Ce este recursivitatea în algoritmică și ce element NU poate lipsi din ea?',
    questionEn: 'What is recursion in algorithms and what component is strictly mandatory?',
    optionsRo: [
      'O funcție care se apelează pe sine însăși și are obligatoriu un caz de bază (condiție de oprire)',
      'O variabilă care nu își schimbă valoarea niciodată',
      'Un fișier șters din Coșul de Gunoi',
      'Conectarea a două monitoare pe același PC',
    ],
    optionsEn: [
      'A function that calls itself on smaller subproblems and strictly requires a stopping base case',
      'A constant variable whose value never changes',
      'Recovering deleted files from the Recycle Bin',
      'Connecting dual monitors to a single GPU',
    ],
    correctIndex: 0,
    simpleAnswerRo:
      'Recursivitatea împarte o problemă mare în versiuni mai mici ale aceleiași probleme (ca păpușile Matrioșka). Fără „cazul de oprire”, funcția s-ar apela la nesfârșit și ar umple stiva (`Stack Overflow`)!',
    simpleAnswerEn:
      'Recursion solves big problems by calling the same function on smaller versions—like Russian nesting dolls. Without a base case, memory crashes with Stack Overflow!',
    realExampleRo:
      'Exemplu: Calculul factorialului `n! = n * (n-1)!` unde cazul de oprire este `dacă n <= 1 returnează 1`.',
    realExampleEn:
      'Example: Computing `factorial(n) = n * factorial(n - 1)` until the base case `n <= 1` returns `1`.',
    arkyHintRo: 'Imaginează-ți două oglinzi față în față sau păpuși Matrioșka: trebuie să existe o păpușă cea mai mică unde te oprești!',
    arkyHintEn: 'Think Russian nesting dolls: you keep opening smaller ones until you hit the solid smallest doll.',
    searchKeywordsRo: ['ce este recursivitatea', 'recursivitate informatica stack overflow'],
    searchKeywordsEn: ['what is recursion in programming', 'recursion base case explained'],
  },
  {
    id: 'q_big_o',
    category: 'algoritmi',
    tier: 3,
    termRo: 'Complexitate Big-O',
    termEn: 'Big-O Complexity',
    questionRo: 'Ce este notația Big-O — de exemplu `O(1)`, `O(log n)` sau `O(n²)` — în analiza algoritmilor?',
    questionEn: 'What does Big-O notation—such as `O(1)`, `O(log n)`, or `O(n²)`—measure?',
    optionsRo: [
      'Cât de repede crește timpul sau memoria unui algoritm pe măsură ce volumul de date `n` devine uriaș',
      'Dimensiunea în pixeli a logo-ului Google',
      'Prețul în dolari al unui procesor nou',
      'Temperatura maximă în grade Celsius a SSD-ului',
    ],
    optionsEn: [
      'How an algorithm’s runtime or memory scales as input size `n` grows very large',
      'Pixel dimensions of circular UI icons',
      'Retail price of enterprise server CPUs',
      'Maximum safe SSD operating temperature',
    ],
    correctIndex: 0,
    simpleAnswerRo:
      'Big-O nu măsoară secunde fixe (care diferă de la un laptop la altul), ci tendința de scalare! Căutarea binară `O(log n)` găsește un nume într-un miliard de înregistrări în ~30 de pași, pe când `O(n²)` s-ar bloca ore întregi.',
    simpleAnswerEn:
      'Big-O measures growth rate regardless of hardware speed. Binary search `O(log n)` scans 1 billion sorted items in ~30 steps, whereas `O(n²)` explodes into trillions.',
    realExampleRo:
      'Exemplu: Căutarea unui cuvânt în dicționar deschizând mereu la mijloc este `O(log n)` — mult mai rapidă decât să citești pagină cu pagină `O(n)`!',
    realExampleEn:
      'Example: Flipping a dictionary in half repeatedly is `O(log n)`—vastly faster than flipping page-by-page `O(n)`.',
    arkyHintRo: 'Se referă la eficiență și scalare atunci când datele de intrare cresc de la 100 la 1.000.000!',
    arkyHintEn: 'Think scalability: how many extra steps does an algorithm need when input grows 1000x?',
    searchKeywordsRo: ['ce este big o', 'complexitate algoritmi o log n', 'timp de executie informatica'],
    searchKeywordsEn: ['what is big o notation', 'algorithm time complexity explained'],
  },
  {
    id: 'q_compiler_interpreter',
    category: 'algoritmi',
    tier: 3,
    termRo: 'Compilator vs Interpretor',
    termEn: 'Compiler vs Interpreter',
    questionRo: 'Ce este un Compilator (ex. C++) spre deosebire de un Interpretor (ex. Python clasic)?',
    questionEn: 'What is a Compiler (like C++) compared to an Interpreter (like classic Python)?',
    optionsRo: [
      'Compilatorul traduce tot programul în cod mașină înainte de rulare; interpretorul execută instrucțiunile linie cu linie la rulare',
      'Compilatorul funcționează doar fără curent electric',
      'Interpretorul traduce doar fotografii în text',
      'Nu există nicio diferență de funcționare între ele',
    ],
    optionsEn: [
      'A compiler translates the whole program into native machine code upfront; an interpreter reads and executes line-by-line at runtime',
      'A compiler runs exclusively without electricity',
      'An interpreter only converts images into text',
      'Both tools perform the exact same operation identically',
    ],
    correctIndex: 0,
    simpleAnswerRo:
      'Compilatorul este ca un traducător care traduce toată cartea înainte să o citești (rezultă un `.exe` ultrarapid). Interpretorul este ca un traducător simultan care traduce fiecare propoziție pe măsură ce o aude.',
    simpleAnswerEn:
      'A compiler translates an entire book into native language upfront (yielding a fast `.exe`), while an interpreter translates sentence-by-sentence live.',
    realExampleRo:
      'Exemplu: Motoarele de jocuri AAA (Unreal Engine în C++) sunt compilate pentru viteză maximă, iar scripturile Python sunt ușor de testat rapid datorită interpretorului.',
    realExampleEn:
      'Example: AAA game engines compile C++ for peak FPS, while Python uses an interpreter for rapid experimentation.',
    arkyHintRo: 'Gândește-te la „traducerea întregii cărți dinainte” vs „traducere în direct, propoziție cu propoziție”.',
    arkyHintEn: 'Think translating an entire book beforehand vs live simultaneous translation line by line.',
    searchKeywordsRo: ['ce este un compilator', 'diferenta compilator interpretor'],
    searchKeywordsEn: ['compiler vs interpreter explained', 'what is a compiler'],
  },
  {
    id: 'q_cpu_cache',
    category: 'hardware',
    tier: 3,
    termRo: 'Memorie Cache (L1/L2/L3)',
    termEn: 'CPU Cache (L1/L2/L3)',
    questionRo: 'Ce este memoria Cache (L1, L2, L3) integrată direct în procesor?',
    questionEn: 'What is L1 / L2 / L3 Cache memory built directly inside a CPU?',
    optionsRo: [
      'O memorie minusculă, dar extrem de rapidă (SRAM), care păstrează datele folosite frecvent ca CPU-ul să nu aștepte după RAM',
      'Un spațiu de 2 TB pentru filme și jocuri',
      'Un cablu de rețea ecranat',
      'Numele aplicației care curăță ecranul',
    ],
    optionsEn: [
      'A tiny, ultra-fast SRAM buffer inside the processor holding hot instructions so cores never stall waiting on main RAM',
      'A 2 TB external drive for storing movies',
      'A shielded Category-8 Ethernet cable',
      'A browser extension for clearing cookies',
    ],
    correctIndex: 0,
    simpleAnswerRo:
      'Chiar și memoria RAM este „prea lentă” pentru viteza amețitoare a CPU-ului! De aceea procesorul are chiar lângă nucleele sale o mică rezervă SRAM (Cache L1/L2/L3) cu acces în câteva nanosecunde.',
    simpleAnswerEn:
      'Even main RAM feels slow to a 5 GHz CPU! So chips place tiny, blazingly fast SRAM pools (L1/L2/L3 Cache) right beside the cores.',
    realExampleRo:
      'Exemplu: Procesoarele moderne de gaming (precum seriile X3D) adaugă extra memorie L3 Cache (ex. 96 MB) și cresc masiv FPS-urile în jocuri.',
    realExampleEn:
      'Example: Gaming chips like Ryzen X3D stack massive L3 Cache (96 MB+) so game frame times drop dramatically.',
    arkyHintRo: 'Dacă RAM-ul e frigiderul din bucătărie, Cache-ul este buzunarul tău unde ții pixul folosit la fiecare 2 secunde!',
    arkyHintEn: 'If RAM is the kitchen fridge, CPU Cache is keeping your favorite pen right in your hand.',
    searchKeywordsRo: ['ce este memoria cache', 'cache l1 l2 l3 procesor'],
    searchKeywordsEn: ['what is cpu cache l1 l2 l3', 'cpu cache explained'],
  },
  {
    id: 'q_encryption_hash',
    category: 'security',
    tier: 3,
    termRo: 'Criptare vs Hashing',
    termEn: 'Encryption vs Hashing',
    questionRo: 'Care este diferența fundamentală dintre Criptare (Encryption) și Hashing (ex. SHA-256)?',
    questionEn: 'What is the fundamental difference between Encryption and Hashing (e.g., SHA-256)?',
    optionsRo: [
      'Criptarea este reversibilă cu o cheie secretă; Hashing-ul este într-un singur sens și nu poate fi „decriptat” înapoi',
      'Hashing-ul se folosește doar pentru imagini, iar criptarea doar pentru sunete',
      'Criptarea șterge datele, iar Hashing-ul le dublează dimensiunea',
      'Nu există nicio diferență: ambele sunt sinonime perfecte',
    ],
    optionsEn: [
      'Encryption is reversible using a key; Hashing is a one-way mathematical fingerprint that cannot be reversed back',
      'Hashing only works on PNG photos while encryption only hides audio',
      'Encryption deletes text while hashing doubles file sizes',
      'They are exact synonyms for the same math operation',
    ],
    correctIndex: 0,
    simpleAnswerRo:
      'Criptarea (AES, TLS) este ca un seif cu cheie: încui mesajul și destinatarul îl descuie. Hashing-ul (bcrypt, SHA-256) transformă parola într-o „amprentă matematică” ireversibilă — nici măcar site-ul nu îți mai poate citi parola!',
    simpleAnswerEn:
      'Encryption locks data with a key so authorized receivers can unlock it. Hashing turns a password into a one-way fingerprint so even the server never knows your plain password.',
    realExampleRo:
      'Exemplu: Când te loghezi, serverul calculează hash-ul parolei tastate și îl compară cu hash-ul salvat în baza de date — dacă s-au potrivit, intri!',
    realExampleEn:
      'Example: At login, the server hashes whatever password you just typed and compares fingerprints against its stored hash.',
    arkyHintRo: 'Poți face din mere un smoothie (Hashing), dar nu mai poți transforma smoothie-ul înapoi în mere întregi!',
    arkyHintEn: 'You can blend fruit into a smoothie (one-way hash), but you can never un-blend it back into whole fruit!',
    searchKeywordsRo: ['diferenta criptare si hashing', 'ce este sha256 hashing'],
    searchKeywordsEn: ['encryption vs hashing explained', 'what is cryptographic hashing'],
  },
  {
    id: 'q_zero_day',
    category: 'security',
    tier: 3,
    termRo: 'Vulnerabilitate Zero-Day',
    termEn: 'Zero-Day Vulnerability',
    questionRo: 'Ce este o vulnerabilitate de securitate „Zero-Day”?',
    questionEn: 'What is a "Zero-Day" cybersecurity vulnerability?',
    optionsRo: [
      'O breșă de securitate nou-descoperită pe care creatorii softului nu o știu încă și pentru care au „zero zile” de patch pregătit',
      'Un bug care apare doar pe 1 ianuarie la miezul nopții',
      'Un software gratuit care expiră după zero zile',
      'Resetarea automată a scorurilor din jocuri',
    ],
    optionsEn: [
      'A newly discovered software flaw unknown to the vendor, leaving developers "zero days" of advance patch time',
      'A calendar glitch occurring strictly on January 1st',
      'A free trial app that expires after zero days',
      'Automatic leaderboard reset at midnight',
    ],
    correctIndex: 0,
    simpleAnswerRo:
      'Se numește „Zero-Day” pentru că dezvoltatorul aplicației a aflat de fisură în aceeași zi cu atacul — deci a avut ZERO zile la dispoziție pentru a lansa un update de protecție.',
    simpleAnswerEn:
      'Called "Zero-Day" because the vendor learns about the flaw the same day hackers exploit it—giving defenders zero days to prepare a patch.',
    realExampleRo:
      'Exemplu: De aceea trebuie să instalezi mereu update-urile de browser și telefon — ele repară exact vulnerabilitățile descoperite recent!',
    realExampleEn:
      'Example: That is why Chrome and iOS urgent security patches roll out fast—to close newly uncovered Zero-Day flaws.',
    arkyHintRo: 'Creatorii aplicației au avut „zero zile” avans pentru a repara gaura de securitate!',
    arkyHintEn: 'Vendors had "zero days" notice before the flaw went public or was exploited.',
    searchKeywordsRo: ['ce este zero day', 'vulnerabilitate zero day explicata'],
    searchKeywordsEn: ['what is a zero day vulnerability', 'zero day exploit explained'],
  },
  {
    id: 'q_sql_injection',
    category: 'security',
    tier: 3,
    termRo: 'SQL Injection',
    termEn: 'SQL Injection',
    questionRo: 'Ce este atacul web numit „SQL Injection”?',
    questionEn: 'What is a "SQL Injection" web vulnerability?',
    optionsRo: [
      'Introducerea unor comenzi SQL malițioase într-un câmp de formular (ex. Login) pentru a păcăli baza de date să scurgă informații',
      'Instalarea bazei de date pe un stick USB',
      'Comprimarea tabelelor mari pentru viteză',
      'Crearea unui tabel nou în Excel',
    ],
    optionsEn: [
      'Injecting sneaky SQL commands into an unprotected form input (like a login box) to trick the database into leaking or altering data',
      'Moving a database file onto a USB flash drive',
      'Compressing large tables to save disk space',
      'Creating a pivot chart in Excel',
    ],
    correctIndex: 0,
    simpleAnswerRo:
      'Dacă un site lipește textul tastat de utilizator direct în comanda SQL fără validare, un atacator poate scrie `\' OR 1=1 --` în căsuța de parolă și poate păcăli serverul să îl logheze fără parolă!',
    simpleAnswerEn:
      'When an app glues raw user input straight into a SQL query, attackers type payloads like `\' OR 1=1 --` to bypass logins or dump entire tables.',
    realExampleRo:
      'Exemplu: Programatorii buni previn SQL Injection 100% folosind „interogări parametrizate” (prepared statements) care separă datele de comenzi.',
    realExampleEn:
      'Example: Parameterized queries (prepared statements) neutralize SQL Injection completely by treating user text strictly as data.',
    arkyHintRo: 'Atacatorul „injectează” cod de bază de date acolo unde serverul se aștepta la un simplu nume de utilizator.',
    arkyHintEn: 'The attacker sneaks live database commands into a plain username box.',
    searchKeywordsRo: ['ce este sql injection', 'atac sql injection explicat'],
    searchKeywordsEn: ['what is sql injection', 'sql injection explained simply'],
  },
  {
    id: 'q_prompt_engineering',
    category: 'ai_future',
    tier: 3,
    termRo: 'Prompt Engineering',
    termEn: 'Prompt Engineering',
    questionRo: 'Ce este „Prompt Engineering” atunci când lucrezi cu modele AI?',
    questionEn: 'What is "Prompt Engineering" when working with AI models?',
    optionsRo: [
      'Arta de a formula instrucțiuni clare, cu context, rol și exemple, pentru ca modelul AI să ofere răspunsuri precise',
      'Construirea fizică a carcasei unui server AI',
      'Scoaterea bateriei dintr-un robot autonom',
      'Creșterea luminozității ecranului',
    ],
    optionsEn: [
      'The skill of crafting clear instructions with context, constraints, and examples so AI produces accurate, reliable outputs',
      'Welding aluminum racks for AI data centers',
      'Swapping batteries inside autonomous drones',
      'Adjusting monitor gamma and contrast',
    ],
    correctIndex: 0,
    simpleAnswerRo:
      'Un prompt vag dă un răspuns vag. Prompt Engineering înseamnă să îi dai AI-ului rolul („Ești profesor de informatică”), formatul dorit, publicul țintă și exemple concrete pentru rezultate de 10x mai bune.',
    simpleAnswerEn:
      'Vague prompts yield generic answers. Prompt Engineering supplies role, constraints, target audience, and examples to steer AI toward high-precision results.',
    realExampleRo:
      'Exemplu: În loc de „Scrie despre algoritmi”, ceri: „Explică pentru clasa a VII-a ce este căutarea binară folosind o analogie cu un dicționar, în max 4 rânduri”.',
    realExampleEn:
      'Example: Instead of "Explain sorting", prompt: "Explain Merge Sort to a 7th grader using a deck of cards analogy in 4 bullet points."',
    arkyHintRo: 'Nu e programare clasică cu acolade — e modul structurat și clar în care „întrebi” inteligent AI-ul!',
    arkyHintEn: 'It is the craft of asking AI with surgical clarity, role framing, and context.',
    searchKeywordsRo: ['ce este prompt engineering', 'cum scrii un prompt bun ai'],
    searchKeywordsEn: ['what is prompt engineering', 'prompt engineering explained'],
  },
  {
    id: 'q_token_ai',
    category: 'ai_future',
    tier: 3,
    termRo: 'Token AI',
    termEn: 'AI Token',
    questionRo: 'Ce este un „Token” în contextul modelelor de limbaj AI (LLM)?',
    questionEn: 'What is a "Token" inside AI Large Language Models?',
    optionsRo: [
      'Unitatea de bază de text (un cuvânt sau o silabă/fragment de ~3–4 caractere) în care AI-ul împarte și procesează propozițiile',
      'O monedă fizică de plastic din sala de jocuri',
      'Un cablu USB-C de încărcare rapidă',
      'Numărul total de GPU-uri din lume',
    ],
    optionsEn: [
      'The basic chunk of text—a whole word, subword, or ~3–4 characters—that an AI model reads and predicts',
      'A plastic arcade coin used in physical machines',
      'A fast-charging USB-C power cable',
      'The global count of server GPUs',
    ],
    correctIndex: 0,
    simpleAnswerRo:
      'Modelele AI nu citesc literă cu literă și nici cuvinte întregi mereu — ele sparg textul în piese matematice numite „tokeni”. Un cuvânt scurt e 1 token; unul lung poate fi 2–3 tokeni!',
    simpleAnswerEn:
      'LLMs don’t read plain letters—they split sentences into numbered subword chunks called tokens (roughly 3–4 characters each in English/Romanian).',
    realExampleRo:
      'Exemplu: O fereastră de context de „1 milion de tokeni” permite AI-ului să analizeze simultan cărți întregi sau zeci de mii de linii de cod!',
    realExampleEn:
      'Example: A 1-million-token context window lets an AI read an entire novel or huge codebase in one single prompt.',
    arkyHintRo: 'Gândește-te la piese de Lego lingvistice — silabe sau cuvinte în care este tăiat textul înainte să devină numere.',
    arkyHintEn: 'Think of word-building Lego pieces: subword chunks converted into numeric IDs.',
    searchKeywordsRo: ['ce este un token ai', 'token llm explicat simplu'],
    searchKeywordsEn: ['what is an ai token', 'llm tokens explained'],
  },
  {
    id: 'q_neural_network',
    category: 'ai_future',
    tier: 3,
    termRo: 'Rețea Neurală',
    termEn: 'Neural Network',
    questionRo: 'Ce este o Rețea Neurală Artificială în Deep Learning?',
    questionEn: 'What is an Artificial Neural Network in Deep Learning?',
    optionsRo: [
      'O structură matematică inspirată de neuronii creierului, organizată pe straturi interconectate cu ponderi ajustabile',
      'Un cablu de internet pus între două calculatoare',
      'Un program de editat tabele financiare',
      'Un disc optic Blu-ray de mare capacitate',
    ],
    optionsEn: [
      'A layered mathematical model inspired by brain neurons, made of interconnected nodes with tunable weights',
      'A patch cable linking two desktop PCs',
      'Spreadsheet software for accounting budgets',
      'A high-capacity Blu-ray optical disc',
    ],
    correctIndex: 0,
    simpleAnswerRo:
      'O rețea neurală este formată din mii sau miliarde de noduri („neuroni matematici”) dispuse în straturi: primele straturi văd margini sau culori, straturile adânci recunosc ochi, iar ultimul strat spune „Este o pisică!”.',
    simpleAnswerEn:
      'A neural network passes numbers through layers of connected nodes: early layers spot simple edges, deeper layers recognize shapes, and the output layer classifies the image.',
    realExampleRo:
      'Exemplu: În timpul antrenamentului, rețeaua își ajustează treptat „ponderile” (weights) de milioane de ori până greșește tot mai puțin.',
    realExampleEn:
      'Example: During training, the network tweaks millions of numeric weights slightly after every mistake until accuracy soars.',
    arkyHintRo: 'Cuvântul „Neural” vine de la modul în care comunică neuronii în straturi succesive!',
    arkyHintEn: '"Neural" is inspired directly by interconnected layers of neurons in the human brain.',
    searchKeywordsRo: ['ce este o retea neurala', 'deep learning retele neurale explicat'],
    searchKeywordsEn: ['what is a neural network', 'deep learning neural net explained'],
  },
  {
    id: 'q_hallucination',
    category: 'ai_future',
    tier: 3,
    termRo: 'Halucinație AI',
    termEn: 'AI Hallucination',
    questionRo: 'Ce este o „halucinație AI” și de ce trebuie să verificăm faptele generate de modele lingvistice?',
    questionEn: 'What is an "AI Hallucination" and why must users verify AI claims?',
    optionsRo: [
      'Momentul în care AI-ul inventează cu mare încredere un fapt, o dată sau un link care sună plauzibil, dar este complet fals',
      'O defecțiune fizică a monitorului care pâlpâie',
      'Un mod grafic 3D pentru căști VR',
      'Un filtru de culoare pentru camere web',
    ],
    optionsEn: [
      'When an AI confidently invents a plausible-sounding fact, citation, or event that is completely false',
      'A flickering hardware defect on LCD monitors',
      'A stereoscopic 3D mode for VR headsets',
      'A color-grading filter for webcams',
    ],
    correctIndex: 0,
    simpleAnswerRo:
      'Pentru că un LLM prezice cel mai probabil cuvânt următor — și nu „caută” mereu într-o enciclopedie dacă nu are instrumente de Search — poate fabrica o informație falsă pe un ton foarte convingător.',
    simpleAnswerEn:
      'Because LLMs predict likely word sequences rather than always looking up verified records, they can fabricate fake dates, books, or code APIs convincingly.',
    realExampleRo:
      'Exemplu: Să citești sursele reale sau să verifici în documentație codul generat înainte să îl predai la un proiect școlar!',
    realExampleEn:
      'Example: Always verify AI-cited statistics and test generated code instead of trusting fluent confidence blindly.',
    arkyHintRo: 'Nu e o eroare de ecran! Este momentul când AI-ul „inventează povești false” cu ton serios și sigur pe el.',
    arkyHintEn: 'Not a screen glitch—it’s when an AI makes up fake facts while sounding 100% confident.',
    searchKeywordsRo: ['ce este halucinatia ai', 'de ce greseste ai-ul'],
    searchKeywordsEn: ['what is ai hallucination', 'why do llms hallucinate'],
  },
  {
    id: 'q_qubit',
    category: 'ai_future',
    tier: 3,
    termRo: 'Qubit (Calcul Cuantic)',
    termEn: 'Qubit (Quantum Bit)',
    questionRo: 'Ce este un „Qubit” în calculul cuantic față de un bit clasic?',
    questionEn: 'What is a "Qubit" in quantum computing compared to a classical bit?',
    optionsRo: [
      'Unitatea cuantică ce poate exista într-o superpoziție de 0 și 1 simultan până la măsurare, accelerând enorm anumite probleme',
      'Un cub Rubik programat în JavaScript',
      'Un bit clasic vopsit în albastru',
      'Un stick USB cu capacitate de 1 KB',
    ],
    optionsEn: [
      'A quantum unit able to exist in a superposition of 0 and 1 simultaneously until measured, accelerating specialized problems',
      'A Rubik’s cube solver written in JavaScript',
      'A standard transistor coated in blue silicon',
      'A vintage 1 KB flash drive',
    ],
    correctIndex: 0,
    simpleAnswerRo:
      'Un bit clasic este ca o monedă așezată pe masă: ori Cap (1), ori Pajură (0). Un Qubit este ca moneda cât timp se învârte — într-o combinație cuantică de ambele stări, permițând explorarea paralelă a soluțiilor complexe.',
    simpleAnswerEn:
      'A classic bit is a coin resting on heads (1) or tails (0). A Qubit is like a spinning coin—in a quantum superposition of both states—letting quantum processors tackle chemistry and crypto math.',
    realExampleRo:
      'Exemplu: Calculatoarele cuantice nu sunt făcute ca să ruleze Roblox mai bine, ci ca să simuleze molecule de medicamente noi sau să testeze criptografia viitoare.',
    realExampleEn:
      'Example: Quantum computers won’t replace gaming PCs—they aim to discover new battery materials, molecules, and post-quantum cryptography.',
    arkyHintRo: 'Bitul clasic e DOAR 0 sau DOAR 1; Qubitul folosește superpoziția cuantică!',
    arkyHintEn: 'Classic bits are strictly 0 OR 1; Qubits leverage quantum superposition of both!',
    searchKeywordsRo: ['ce este un qubit', 'calcul cuantic explicat simplu'],
    searchKeywordsEn: ['what is a qubit', 'quantum computing explained simply'],
  },
  {
    id: 'q_json',
    category: 'iot_data',
    tier: 3,
    termRo: 'Format JSON',
    termEn: 'JSON Format',
    questionRo: 'Ce este JSON (JavaScript Object Notation) în schimbul de date pe web?',
    questionEn: 'What is JSON (JavaScript Object Notation) used for across the web?',
    optionsRo: [
      'Un format text ușor de citit, cu perechi „cheie: valoare”, folosit de API-uri pentru a trimite date structurate între server și browser',
      'Un tip de tastatură wireless pentru gaming',
      'Un sistem de operare dezvoltat pentru roboți',
      'Un format de compresie pentru clipuri video 8K',
    ],
    optionsEn: [
      'A lightweight human-readable text format using "key: value" pairs for exchanging structured data between servers and apps',
      'A wireless mechanical gaming keyboard standard',
      'An embedded operating system for factory arms',
      'An 8K video streaming compression codec',
    ],
    correctIndex: 0,
    simpleAnswerRo:
      'Când o aplicație cere scorul unui elev de la server prin API, serverul îi trimite un mic text curat în format JSON, precum `{"nume": "Alex", "scor": 2400}`, ușor de citit atât de oameni, cât și de orice limbaj (Python, JS, Java).',
    simpleAnswerEn:
      'When an app fetches your profile from an API, the server typically replies in clean JSON like `{"name": "Alex", "xp": 2400}`—readable by humans and every modern language.',
    realExampleRo:
      'Exemplu: Aproape toate aplicațiile mobile, configurările React/Node (`package.json`) și salvările moderne folosesc JSON.',
    realExampleEn:
      'Example: Mobile apps, API responses, and config files like `package.json` all rely on JSON.',
    arkyHintRo: 'Are acolade `{}` și perechi `"cheie": valoare` — limbajul universal al datelor pe Internet!',
    arkyHintEn: 'Look for curly braces `{}` and `"key": value` pairs—the web’s universal data envelope!',
    searchKeywordsRo: ['ce este json', 'format json explicat simplu'],
    searchKeywordsEn: ['what is json format', 'json explained with example'],
  },
  {
    id: 'q_edge_computing',
    category: 'iot_data',
    tier: 3,
    termRo: 'Edge Computing',
    termEn: 'Edge Computing',
    questionRo: 'Ce este „Edge Computing” în arhitecturile moderne IoT și AI?',
    questionEn: 'What is "Edge Computing" in modern IoT and real-time systems?',
    optionsRo: [
      'Procesarea datelor direct lângă sursă (pe mașină, cameră sau senzor local), în loc să trimiți totul prin internet la un Cloud îndepărtat',
      'Curățarea marginilor ecranului telefonului',
      'Un browser creat exclusiv pentru imprimante',
      'O metodă de a șterge salvările mai vechi de 30 de zile',
    ],
    optionsEn: [
      'Processing data directly near the physical source (on a car, camera, or local gateway) instead of sending everything far away to the Cloud',
      'Polishing the beveled edges of smartphone glass',
      'A specialized browser built for thermal printers',
      'Archiving cloud backups older than 30 days',
    ],
    correctIndex: 0,
    simpleAnswerRo:
      'O mașină autonomă care vede un pieton nu își poate permite să trimită videoul în Cloud și să aștepte răspunsul! Cu Edge Computing, calculul se face instantaneu chiar pe cipul mașinii, cu latență aproape zero.',
    simpleAnswerEn:
      'A self-driving car spotting a pedestrian cannot wait for video to travel to a faraway Cloud! Edge Computing runs inference right on the vehicle’s local chip in milliseconds.',
    realExampleRo:
      'Exemplu: Camerele smart care detectează mișcarea local pe cip și alertează telefonul fără să încarce internetul cu video 24/7.',
    realExampleEn:
      'Example: Smart security cameras running person detection locally on the camera chip instead of streaming raw video 24/7.',
    arkyHintRo: '„Edge” înseamnă „la marginea” rețelei — adică fix pe dispozitivul din fața ta, nu într-un datacenter la 2.000 km!',
    arkyHintEn: '"Edge" means at the outer edge of the network—right inside the gadget itself!',
    searchKeywordsRo: ['ce este edge computing', 'diferenta cloud si edge computing'],
    searchKeywordsEn: ['what is edge computing', 'edge computing vs cloud explained'],
  },

  // =====================================================================
  // ÎNTREBĂRI SUPLIMENTARE — EXTINDERE BAZĂ LA 45 ÎNTREBĂRI UNICE
  // =====================================================================
  {
    id: 'q_browser_search',
    category: 'internet',
    tier: 1,
    termRo: 'Browser vs Motor de Căutare',
    termEn: 'Browser vs Search Engine',
    questionRo: 'Care este diferența dintre un Browser Web (ex. Chrome) și un Motor de Căutare (ex. Google)?',
    questionEn: 'What is the difference between a Web Browser (e.g., Chrome) and a Search Engine (e.g., Google)?',
    optionsRo: [
      'Browserul este aplicația instalată pe PC care afișează paginile; Motorul de căutare este un site care indexează și găsește alte site-uri',
      'Browserul funcționează doar fără internet, iar Motorul de căutare doar prin cablu HDMI',
      'Sunt două nume identice pentru același buton',
      'Browserul este un antivirus, iar Google este sistemul de operare Windows',
    ],
    optionsEn: [
      'A browser is the app installed on your device that renders web pages; a search engine is a website that indexes and finds pages',
      'A browser works offline only while search engines require HDMI cables',
      'They are identical synonyms for the exact same software',
      'A browser is an antivirus while Google is an operating system',
    ],
    correctIndex: 0,
    simpleAnswerRo:
      'Browserul (Chrome, Firefox, Safari, Edge) este „automobilul” pe care îl deschizi pe calculator; Motorul de căutare (Google, Bing, DuckDuckGo) este „harta/ghidul” pe care îl vizitezi ca să găsești adrese pe web.',
    simpleAnswerEn:
      'A browser (Chrome, Firefox, Safari) is the app installed on your PC; a search engine (Google, DuckDuckGo) is a web service you open inside that browser to find pages.',
    realExampleRo:
      'Exemplu: Dacă știi adresa exactă `arkyedu.ro`, o tastezi direct în bara browserului fără să mai treci printr-un motor de căutare!',
    realExampleEn:
      'Example: Typing an exact URL into the address bar opens the page straight in your browser without searching first.',
    arkyHintRo: 'Unul e programul instalat pe desktop/telefon; celălalt e un site pe care îl deschizi înăuntrul lui!',
    arkyHintEn: 'One is an app installed on your device; the other is a website you visit inside it!',
    searchKeywordsRo: ['diferenta browser si motor de cautare', 'ce este un browser web'],
    searchKeywordsEn: ['browser vs search engine explained', 'what is a web browser'],
  },
  {
    id: 'q_os_system',
    category: 'hardware',
    tier: 1,
    termRo: 'Sistem de Operare (OS)',
    termEn: 'Operating System (OS)',
    questionRo: 'Ce este un Sistem de Operare (precum Windows, macOS, Linux, Android sau iOS)?',
    questionEn: 'What is an Operating System (like Windows, Linux, macOS, Android, or iOS)?',
    optionsRo: [
      'Software-ul principal care gestionează componentele hardware și permite rularea tuturor aplicațiilor și jocurilor',
      'Doar tapetul de fundal de pe ecranul principal',
      'Un program opțional folosit exclusiv la editarea pozelor',
      'Carcasa de plastic a laptopului',
    ],
    optionsEn: [
      'The core system software that manages hardware resources and lets all apps and games run',
      'Just the background wallpaper image on the desktop',
      'An optional tool used strictly for photo filters',
      'The external plastic or aluminum laptop chassis',
    ],
    correctIndex: 0,
    simpleAnswerRo:
      'Fără sistemul de operare, calculatorul ar fi doar o cutie de piese mute! El împarte procesorul, memoria RAM, sunetul și internetul între toate aplicațiile deschise și îți oferă ferestrele pe care dai click.',
    simpleAnswerEn:
      'Without an OS, hardware is useless silicon. The Operating System schedules CPU time, manages RAM, handles files, and gives users a visual or terminal interface.',
    realExampleRo:
      'Exemplu: Telefoanele folosesc în principal Android sau iOS, laptopurile Windows/macOS, iar peste 90% din serverele Internetului rulează Linux!',
    realExampleEn:
      'Example: Phones run Android or iOS, laptops run Windows or macOS, and the vast majority of cloud servers run Linux.',
    arkyHintRo: 'Este „dirijorul orchestrei” care leagă utilizatorul și aplicațiile de piesele fizice (CPU, RAM, disc)!',
    arkyHintEn: 'Think of the orchestra conductor connecting your apps directly to physical CPU, RAM, and disks!',
    searchKeywordsRo: ['ce este sistemul de operare', 'exemple sisteme de operare'],
    searchKeywordsEn: ['what is an operating system', 'os explained simply'],
  },
  {
    id: 'q_open_source',
    category: 'algoritmi',
    tier: 1,
    termRo: 'Software Open Source',
    termEn: 'Open Source Software',
    questionRo: 'Ce înseamnă că un program este „Open Source” (cu sursă deschisă)?',
    questionEn: 'What does "Open Source" software mean?',
    optionsRo: [
      'Codul sursă este public, astfel încât oricine îl poate inspecta, învăța din el și contribui cu îmbunătățiri sub licență deschisă',
      'Programul lasă ușa laptopului deschisă fizic',
      'Nu are nevoie deloc de cod pentru a funcționa',
      'Poate fi rulat exclusiv pe internet, fără descărcare',
    ],
    optionsEn: [
      'Its source code is publicly readable so anyone can inspect, learn from, modify, and contribute improvements under an open license',
      'The software leaves the laptop screen physically open',
      'It works magically without any source code written',
      'It can only run on paid cloud subscriptions',
    ],
    correctIndex: 0,
    simpleAnswerRo:
      'Open Source nu înseamnă doar „gratuit”, ci transparență totală a rețetei! Comunitatea mondială poate verifica codul de erori sau breșe de securitate și poate construi proiecte noi pe baza lui.',
    simpleAnswerEn:
      'Open Source means the recipe is open to inspect, audit for bugs, and improve collaboratively—powering much of the modern web.',
    realExampleRo:
      'Exemplu: Linux, Python, Firefox, Blender (animație 3D), VS Code și Chromium sunt proiecte Open Source celebre!',
    realExampleEn:
      'Example: Linux, Python, Blender, Firefox, and React are powerhouse Open Source projects.',
    arkyHintRo: '„Sursa” (codul scris de programatori) este „deschisă” publicului ca să o poată citi și îmbunătăți!',
    arkyHintEn: 'The programmer’s "source" code is "open" to inspect, share, and improve.',
    searchKeywordsRo: ['ce este open source', 'software open source exemple'],
    searchKeywordsEn: ['what is open source software', 'open source explained'],
  },
  {
    id: 'q_ssd_vs_hdd',
    category: 'hardware',
    tier: 1,
    termRo: 'SSD vs HDD',
    termEn: 'SSD vs HDD',
    questionRo: 'De ce este un SSD (Solid State Drive) mult mai rapid și rezistent la șocuri decât un vechi HDD?',
    questionEn: 'Why is an SSD (Solid State Drive) vastly faster and more shock-resistant than an older HDD?',
    optionsRo: [
      'SSD-ul folosește cipuri de memorie Flash fără piese în mișcare, pe când HDD-ul are discuri magnetice care se rotesc cu un braț mecanic',
      'SSD-ul conține un ventilator cu turbină',
      'HDD-ul nu poate salva poze color',
      'SSD-ul funcționează doar dacă este conectat prin Bluetooth',
    ],
    optionsEn: [
      'SSDs store data on solid-state flash chips with no moving parts, whereas HDDs use spinning magnetic platters and a mechanical arm',
      'SSDs house a miniature jet turbine inside',
      'HDDs cannot store color JPEG images',
      'SSDs operate wirelessly over Bluetooth',
    ],
    correctIndex: 0,
    simpleAnswerRo:
      'Într-un HDD vechi, un ac mecanic trebuie să aștepte fizic ca discul să se rotească până la date. Într-un SSD modern (NVMe), totul este electric pe cipuri — pornind calculatorul în 5–10 secunde!',
    simpleAnswerEn:
      'An HDD relies on a mechanical head chasing data on spinning disks; an SSD accesses flash memory cells electronically in microseconds—booting PCs in seconds.',
    realExampleRo:
      'Exemplu: Schimbarea unui vechi HDD cu un SSD face un laptop de acum 7 ani să se simtă de 5 ori mai rapid la pornire și în jocuri.',
    realExampleEn:
      'Example: Upgrading an old laptop from HDD to SSD cuts Windows boot time from 90 seconds down to under 10.',
    arkyHintRo: '„Solid State” înseamnă fără piese mecanice care se învârt sau se zgârie la șocuri!',
    arkyHintEn: '"Solid State" means zero spinning disks or fragile moving mechanical arms.',
    searchKeywordsRo: ['ce este un ssd', 'diferenta ssd si hdd', 'nvme explicat'],
    searchKeywordsEn: ['what is an ssd', 'ssd vs hdd explained'],
  },
  {
    id: 'q_url_structure',
    category: 'internet',
    tier: 1,
    termRo: 'Adresă URL',
    termEn: 'URL Address',
    questionRo: 'Ce este un URL (Uniform Resource Locator)?',
    questionEn: 'What is a URL (Uniform Resource Locator)?',
    optionsRo: [
      'Adresa completă și unică a unei resurse sau pagini pe Web (ex. https://arkyedu.ro/arcade)',
      'Un program care șterge istoricul browserului',
      'Un cablu USB cu mufă reversibilă',
      'Un limbaj folosit doar la roboți industriali',
    ],
    optionsEn: [
      'The complete unique web address pointing to a specific page or resource online (e.g., https://arkyedu.ro/arcade)',
      'A utility that wipes browser history',
      'A reversible USB-C connector cable',
      'A robotics assembly instruction set',
    ],
    correctIndex: 0,
    simpleAnswerRo:
      'URL-ul este adresa exactă pe care o vezi în bara de sus a browserului. El conține protocolul (`https://`), domeniul (`arkyedu.ro`) și calea exactă către pagină (`/arcade`).',
    simpleAnswerEn:
      'A URL is the exact web address in your browser bar, combining protocol (`https://`), domain (`arkyedu.ro`), and page path (`/arcade`).',
    realExampleRo:
      'Exemplu: Verifică mereu domeniul din URL (partea chiar dinaintea primului `/`) ca să te asiguri că nu ești pe un site fals!',
    realExampleEn:
      'Example: Always inspect the domain part of a URL right before the first `/` before entering a password.',
    arkyHintRo: 'Este exact „link-ul” complet pe care îl copiezi și îl trimiți prietenilor ca să deschidă o anumită pagină!',
    arkyHintEn: 'It is the full web link you copy and paste to jump straight to an exact page.',
    searchKeywordsRo: ['ce este un url', 'structura unui link url'],
    searchKeywordsEn: ['what is a url', 'parts of a url explained'],
  },
  {
    id: 'q_array_list',
    category: 'algoritmi',
    tier: 2,
    termRo: 'Tablou / Listă (Array)',
    termEn: 'Array / List',
    questionRo: 'Ce este un Tablou / Array (Listă indexată) în programare și de la ce număr începe de obicei indexarea?',
    questionEn: 'What is an Array (List) in programming, and what index does its first element usually have?',
    optionsRo: [
      'O colecție ordonată de elemente stocate sub un singur nume, unde primul element are de obicei indexul 0',
      'O funcție care rulează doar o dată pe lună, pornind de la indexul 100',
      'Un fișier text care conține doar litere mari',
      'Un buton de închidere a ferestrei',
    ],
    optionsEn: [
      'An ordered collection of items under one variable name, where the very first item usually sits at index 0',
      'A cron job running monthly starting at index 100',
      'A text document storing strictly uppercase letters',
      'The top-right close button of an app window',
    ],
    correctIndex: 0,
    simpleAnswerRo:
      'În loc să creezi 30 de variabile `elev1, elev2... elev30`, pui totul într-o singură listă `elevi = ["Ana", "Radu", "Ioana"]`. În majoritatea limbajelor (JS, Python, C++), primul element este `elevi[0]`!',
    simpleAnswerEn:
      'Instead of making 30 separate variables, store them in one array `players = ["Ana", "Max", "Leo"]`. In JS, Python, and C++, the first slot is `players[0]`!',
    realExampleRo:
      'Exemplu: Inventarul tău cu 5 obiecte într-un joc este un Array: `sloturi[0]` este sabia, `sloturi[1]` este scutul!',
    realExampleEn:
      'Example: Your 5-slot game hotbar is an array: `slots[0]` holds your sword, `slots[1]` holds your shield.',
    arkyHintRo: 'Programatorii încep numărătoarea pozițiilor din listă de la ZERO, nu de la 1!',
    arkyHintEn: 'Programmers famously start counting array positions from ZERO, not 1!',
    searchKeywordsRo: ['ce este un array', 'vector lista index 0 programare'],
    searchKeywordsEn: ['what is an array in programming', 'zero based indexing explained'],
  },
  {
    id: 'q_bug_debug',
    category: 'algoritmi',
    tier: 2,
    termRo: 'Bug & Debugging',
    termEn: 'Bug & Debugging',
    questionRo: 'Ce este un „Bug” software și ce înseamnă procesul de „Debugging”?',
    questionEn: 'What is a software "Bug" and what does "Debugging" mean?',
    optionsRo: [
      'Un Bug este o eroare sau comportament greșit în program; Debugging-ul este procesul de găsire și reparare a ei',
      'Un Bug este o tastă lipsă pe laptop, iar Debugging este lipirea ei la loc',
      'Un Bug este un bonus secret pus intenționat pentru puncte extra',
      'Debugging înseamnă ștergerea întregului proiect și refacerea de la zero',
    ],
    optionsEn: [
      'A Bug is a flaw causing wrong behavior or crashes; Debugging is tracking down and fixing its root cause',
      'A Bug is a missing keycap and Debugging is gluing it back on',
      'A Bug is an intentional secret bonus level',
      'Debugging means deleting the entire project to start over',
    ],
    correctIndex: 0,
    simpleAnswerRo:
      'Numele vine din 1947, când pioniera informaticii Grace Hopper a găsit o molie adevărată („bug”) blocată într-un releu al calculatorului Harvard Mark II! Astăzi, Debugging înseamnă să folosești console logs și breakpoints pentru a găsi greșelile din cod.',
    simpleAnswerEn:
      'Named after a real moth ("bug") Grace Hopper taped into a 1947 logbook! Today, Debugging means inspecting logs and breakpoints to eliminate logic or syntax flaws.',
    realExampleRo:
      'Exemplu: Dacă personajul din joc trece prin perete în loc să se oprească, ai un bug de coliziune pe care îl repari prin debugging.',
    realExampleEn:
      'Example: When a game character walks straight through a solid wall, you have a collision bug waiting to be debugged.',
    arkyHintRo: 'Eroarea din cod se numește „gândac” (Bug), iar vânătoarea de erori este „De-bugging”!',
    arkyHintEn: 'A code glitch is a "bug", and hunting it down is "de-bugging"!',
    searchKeywordsRo: ['ce este un bug informatica', 'ce este debugging explicat'],
    searchKeywordsEn: ['what is a software bug', 'what is debugging in coding'],
  },
  {
    id: 'q_wifi_bluetooth',
    category: 'internet',
    tier: 2,
    termRo: 'Wi-Fi vs Bluetooth',
    termEn: 'Wi-Fi vs Bluetooth',
    questionRo: 'Care este diferența principală de utilizare între Wi-Fi și Bluetooth?',
    questionEn: 'What is the main practical difference between Wi-Fi and Bluetooth?',
    optionsRo: [
      'Wi-Fi conectează dispozitive la rețea și Internet cu viteză mare în toată casa; Bluetooth leagă periferice apropiate (căști, ceas) cu consum mic de baterie',
      'Bluetooth funcționează până la 50 de kilometri distanță',
      'Wi-Fi nu folosește unde radio deloc',
      'Bluetooth poate conecta doar imprimante cu cablu',
    ],
    optionsEn: [
      'Wi-Fi provides high-speed Internet and local networking across rooms; Bluetooth pairs nearby gadgets (earbuds, watches) with ultra-low power draw',
      'Bluetooth maintains strong connections up to 50 kilometers away',
      'Wi-Fi does not use radio waves at all',
      'Bluetooth only works over copper Ethernet cables',
    ],
    correctIndex: 0,
    simpleAnswerRo:
      'Deși ambele folosesc unde radio, au scopuri diferite: Wi-Fi-ul e construit pentru viteză mare (streaming 4K, gaming online) printr-un router, iar Bluetooth-ul e gândit pentru distanțe scurte (~10 m) fără să descarce rapid bateria căștilor.',
    simpleAnswerEn:
      'Both use radio waves, but Wi-Fi optimizes high-bandwidth Internet through a router, while Bluetooth optimizes short-range (~10 m) low-power device pairing.',
    realExampleRo:
      'Exemplu: Telefonul primește videoul de pe YouTube prin Wi-Fi și trimite sunetul către căștile fără fir prin Bluetooth!',
    realExampleEn:
      'Example: Your phone streams 4K video over Wi-Fi while simultaneously beaming audio to wireless earbuds over Bluetooth.',
    arkyHintRo: 'Una are nevoie de router pentru viteză mare în toată clădirea; cealaltă leagă direct căștile de telefon cu baterie mică.',
    arkyHintEn: 'One routes high-speed Internet across rooms; the other links earbuds directly at low battery draw.',
    searchKeywordsRo: ['diferenta wifi si bluetooth', 'cum functioneaza bluetooth'],
    searchKeywordsEn: ['wifi vs bluetooth difference', 'bluetooth vs wifi explained'],
  },
  {
    id: 'q_fiber_optic',
    category: 'internet',
    tier: 2,
    termRo: 'Fibră Optică',
    termEn: 'Fiber Optics',
    questionRo: 'Cum circulă datele prin cablurile de Fibră Optică care alimentează Internetul modern?',
    questionEn: 'How do data signals travel inside Fiber Optic cables powering the modern Internet?',
    optionsRo: [
      'Sub formă de impulsuri ultrarapide de lumină prin fire subțiri de sticlă sau plastic special',
      'Prin impulsuri electrice lente prin sârmă de fier',
      'Prin vibrații sonore în aer',
      'Prin unde gravitaționale',
    ],
    optionsEn: [
      'As ultra-fast pulses of laser or LED light bouncing inside hair-thin glass strands',
      'As slow electrical currents running through rusty iron wire',
      'As audible sound vibrations inside hollow tubes',
      'As gravitational waves',
    ],
    correctIndex: 0,
    simpleAnswerRo:
      'Spre deosebire de vechile cabluri de cupru (care trimit electricitate și pierd semnal pe distanțe mari), fibra optică folosește LUMINĂ! De aceea atinge viteze Gigabit (1.000+ Mbps) și leagă continentele pe fundul oceanelor.',
    simpleAnswerEn:
      'Unlike copper wires sending electricity, fiber optics beam pulses of LIGHT through pure glass—delivering Gigabit speeds across entire oceans with tiny signal loss.',
    realExampleRo:
      'Exemplu: Peste 95% din traficul global de Internet dintre Europa și America circulă prin cabluri submarine de fibră optică!',
    realExampleEn:
      'Example: Over 95% of intercontinental Internet traffic travels through undersea fiber-optic cables.',
    arkyHintRo: 'Cuvântul „Optică” îți dă indiciul suprem: lumină (fotoni), nu electricitate!',
    arkyHintEn: '"Optic" points right to the physics: beams of light instead of copper electricity!',
    searchKeywordsRo: ['ce este fibra optica', 'cum functioneaza internetul prin fibra optica'],
    searchKeywordsEn: ['what is fiber optic internet', 'how fiber optics work'],
  },
  {
    id: 'q_mac_address',
    category: 'internet',
    tier: 3,
    termRo: 'Adresă MAC',
    termEn: 'MAC Address',
    questionRo: 'Ce este o adresă MAC (Media Access Control) față de o adresă IP?',
    questionEn: 'What is a MAC (Media Access Control) address compared to an IP address?',
    optionsRo: [
      'Identificatorul fizic unic inscripționat din fabrică pe placa de rețea a dispozitivului, spre deosebire de IP-ul care se poate schimba după rețea',
      'Adresa magazinului de unde ai cumpărat un calculator Apple Mac',
      'Parola secretă a rețelei Wi-Fi de acasă',
      'Un format de fișier comprimat pe Linux',
    ],
    optionsEn: [
      'The permanent hardware identifier burned into a network card at the factory, whereas IP addresses change as you switch networks',
      'The street address of your nearest Apple Mac store',
      'Your home Wi-Fi WPA3 password',
      'A compressed archive format on Linux',
    ],
    correctIndex: 0,
    simpleAnswerRo:
      'Dacă adresa IP este „adresa unde locuiești acum” (se schimbă când pleci de acasă la școală), adresa MAC (`A4:83:E7:...`) este ca „CNP-ul fizic” al plăcii tale de rețea Wi-Fi/Ethernet!',
    simpleAnswerEn:
      'If an IP address is where you currently stay (home vs school), a MAC address (`A4:83:E7:...`) is the permanent hardware serial burned onto your network chip.',
    realExampleRo:
      'Exemplu: Administratorii școlii pot permite în router accesul doar anumitor plăci de rețea prin filtrarea adreselor MAC.',
    realExampleEn:
      'Example: School IT routers can allow or block specific hardware devices using MAC filtering.',
    arkyHintRo: 'Nu are legătură cu calculatoarele Apple! Este seria hardware permanentă a plăcii de rețea.',
    arkyHintEn: 'Nothing to do with Apple Macs—it is the permanent hardware ID on your network card.',
    searchKeywordsRo: ['ce este adresa mac', 'diferenta adresa ip si adresa mac'],
    searchKeywordsEn: ['what is a mac address', 'mac address vs ip address'],
  },
  {
    id: 'q_ascii_unicode',
    category: 'hardware',
    tier: 2,
    termRo: 'ASCII & Unicode (UTF-8)',
    termEn: 'ASCII & Unicode (UTF-8)',
    questionRo: 'Ce este standardul Unicode (UTF-8) în comparație cu vechiul tabel ASCII?',
    questionEn: 'What is Unicode (UTF-8) compared to the older ASCII text standard?',
    optionsRo: [
      'Un sistem universal care codifică aproape toate alfabetele lumii (inclusiv diacriticele ă, â, î, ș, ț și Emoji-urile), nu doar 128 de caractere englezești',
      'Un program care mărește fontul din Word automat',
      'Un sistem de numerotare exclusiv pentru plăci grafice',
      'O tastatură fizică cu 500 de taste',
    ],
    optionsEn: [
      'A universal character standard encoding every world script (including accents like ă, ș, ț and Emoji), unlike 128-character English-only ASCII',
      'An auto-zoom accessibility tool in Word',
      'A serial numbering system just for GPUs',
      'A gigantic physical keyboard with 500 keys',
    ],
    correctIndex: 0,
    simpleAnswerRo:
      'Vechiul ASCII (din anii ’60) avea loc doar pentru litere englezești și cifre. Unicode (implementat pe web ca UTF-8) oferă peste 149.000 de coduri unice — de aceea poți pune 🚀 și „Bună ziua!” pe același site!',
    simpleAnswerEn:
      '1960s ASCII only fit 128 English symbols. Unicode (stored as UTF-8 on the web) maps over 149,000 characters—supporting Romanian accents, Japanese kanji, and 🚀 Emoji seamlessly.',
    realExampleRo:
      'Exemplu: Când vezi pătrățele sau semne ciudate `Äƒ` în locul lui `ă` într-un fișier vechi, acela nu a fost salvat ca UTF-8!',
    realExampleEn:
      'Example: Ever see garbled `Ã£` symbols instead of accents? That file wasn’t decoded as UTF-8!',
    arkyHintRo: 'Gândește-te la „UNI-versal”: cuprinde toate limbile planetei plus toate emoji-urile!',
    arkyHintEn: '"UNI-versal" coding: it covers every human alphabet plus every Emoji!',
    searchKeywordsRo: ['ce este unicode utf8', 'diferenta ascii si unicode', 'cum vede pc literele'],
    searchKeywordsEn: ['what is unicode utf8', 'ascii vs unicode explained'],
  },
  {
    id: 'q_bandwidth_throughput',
    category: 'internet',
    tier: 3,
    termRo: 'Bandwidth (Lățime de bandă)',
    termEn: 'Bandwidth vs Throughput',
    questionRo: 'Ce reprezintă „Lățimea de bandă” (Bandwidth) a unei conexiuni la Internet?',
    questionEn: 'What does Internet "Bandwidth" represent?',
    optionsRo: [
      'Capacitatea maximă teoretică de date care poate trece prin conexiune în fiecare secundă (măsurată în Mbps sau Gbps)',
      'Lungimea fizică în metri a cablului până la stâlp',
      'Numărul maxim de tab-uri pe care le poți deschide în Chrome',
      'Puterea în Wați a încărcătorului de telefon',
    ],
    optionsEn: [
      'The maximum theoretical volume of data a connection can carry per second (measured in Mbps or Gbps)',
      'The physical length in meters of your outdoor cable',
      'The maximum browser tab count allowed in Chrome',
      'Electrical wattage of a phone wall charger',
    ],
    correctIndex: 0,
    simpleAnswerRo:
      'Gândește-te la o conductă de apă: lățimea de bandă (Bandwidth) este diametrul țevii — cu cât e mai largă (ex. 1.000 Mbps / 1 Gbps), cu atât mai multe persoane pot face streaming 4K simultan fără blocaje.',
    simpleAnswerEn:
      'Think of a water pipe: Bandwidth is how wide the pipe is—a 1 Gbps pipe lets an entire family stream 4K video and download games at once.',
    realExampleRo:
      'Exemplu: Dacă un abonament are 100 Mbps Bandwidth, iar pe rețea descarcă 5 oameni simultan, viteza reală primită de fiecare (Throughput) se împarte!',
    realExampleEn:
      'Example: On a shared 100 Mbps connection, five people downloading simultaneously split the available real throughput.',
    arkyHintRo: 'Nu e viteza unui singur pachet (Ping), ci cât de „lată” este autostrada de date pe secundă!',
    arkyHintEn: 'Not how fast one packet arrives (Ping), but how wide the data highway is per second!',
    searchKeywordsRo: ['ce este bandwidth', 'latime de banda explicata simplu'],
    searchKeywordsEn: ['what is bandwidth', 'bandwidth vs speed explained'],
  },
  {
    id: 'q_https_cert_mitm',
    category: 'security',
    tier: 2,
    termRo: 'Social Engineering',
    termEn: 'Social Engineering',
    questionRo: 'Ce este „Ingineria Socială” (Social Engineering) în securitatea cibernetică?',
    questionEn: 'What is "Social Engineering" in cybersecurity?',
    optionsRo: [
      'Manipularea psihologică a oamenilor (prin încredere, frică sau urgență falsă) ca să divulge parole sau acces, fără a sparge tehnic serverul',
      'Construirea de rețele sociale noi pentru școli',
      'O setare de confidențialitate din Instagram',
      'Repararea plăcii de bază cu letconul',
    ],
    optionsEn: [
      'Psychologically manipulating people—via fake trust, fear, or urgency—into handing over secrets or access instead of hacking code directly',
      'Building brand-new social media platforms for schools',
      'A privacy toggle inside Instagram settings',
      'Soldering damaged pins back onto a CPU',
    ],
    correctIndex: 0,
    simpleAnswerRo:
      'De ce să spargi o ușă blindată cu barosul dacă poți convinge paznicul să ți-o deschidă singur? Ingineria socială exploatează bunătatea, graba sau curiozitatea umană (telefoane false de la „suport tehnic”, stick-uri USB „pierdute”).',
    simpleAnswerEn:
      'Why smash a steel vault when you can trick the guard into opening it? Social engineering exploits human trust, fear, or curiosity rather than software bugs.',
    realExampleRo:
      'Exemplu: Cineva te sună pretinzând că este de la „Suportul bancar” și îți cere codul 2FA primit prin SMS — acesta este atac de inginerie socială (Vishing).',
    realExampleEn:
      'Example: A caller pretending to be "IT Support" asking you to read back your 2FA code is classic social engineering.',
    arkyHintRo: 'Nu atacă codul calculatorului, ci „hack-uiește” psihologia și încrederea omului din fața ecranului!',
    arkyHintEn: 'Instead of hacking software code, attackers hack human trust and urgency!',
    searchKeywordsRo: ['ce este ingineria sociala', 'social engineering securitate cyber'],
    searchKeywordsEn: ['what is social engineering', 'social engineering attacks explained'],
  },
  {
    id: 'q_password_manager',
    category: 'security',
    tier: 2,
    termRo: 'Password Manager',
    termEn: 'Password Manager',
    questionRo: 'Ce este un Password Manager (Manager de Parole) și de ce îl recomandă experții?',
    questionEn: 'What is a Password Manager and why do cybersecurity experts recommend one?',
    optionsRo: [
      'Un seif criptat care generează și memorează parole unice, lungi și complexe pentru fiecare site, astfel încât tu să reții o singură parolă principală',
      'O aplicație care îți postează parolele pe profil ca să nu le uiți',
      'Un program care pune parola „123456” pe toate conturile',
      'Un stick USB folosit doar pentru muzică MP3',
    ],
    optionsEn: [
      'An encrypted digital vault that generates and autofills unique, strong passwords for every site so you only memorize one master password',
      'An app that posts passwords publicly so you never forget',
      'A tool that sets every account to "123456"',
      'A flash drive strictly for MP3 playlists',
    ],
    correctIndex: 0,
    simpleAnswerRo:
      'Cea mai frecventă greșeală este să folosești aceeași parolă peste tot! Un Password Manager (ex. Bitwarden, 1Password) creează parole imposibil de ghicit (`k9#P!v2...`) diferite pentru fiecare cont și le completează doar pe domeniul real, ferindu-te și de phishing.',
    simpleAnswerEn:
      'Reusing one password everywhere is dangerous. A Password Manager creates unique 20-character passwords per site and won’t even autofill them on lookalike phishing URLs!',
    realExampleRo:
      'Exemplu: Dacă un forum mic de jocuri este spart, hackerii nu îți pot sparge e-mailul sau contul bancar pentru că acolo aveai parole complet diferite!',
    realExampleEn:
      'Example: If one random gaming forum suffers a breach, your email and bank stay safe because every site has a unique password.',
    arkyHintRo: 'Te ajută să ai parole diferite de 20 de caractere pe 100 de site-uri, reținând doar una singură!',
    arkyHintEn: 'Think of an encrypted master vault remembering 100 unique complex passwords for you.',
    searchKeywordsRo: ['ce este un password manager', 'cum iti protejezi parolele'],
    searchKeywordsEn: ['what is a password manager', 'why use a password manager'],
  },
  {
    id: 'q_docker_container',
    category: 'iot_data',
    tier: 3,
    termRo: 'Containerizare (Docker)',
    termEn: 'Containers (Docker)',
    questionRo: 'Ce problemă rezolvă un „Container” software (precum Docker) în Cloud?',
    questionEn: 'What classic software problem do "Containers" (like Docker) solve in the Cloud?',
    optionsRo: [
      'Împachetează aplicația împreună cu toate bibliotecile și setările ei într-o „cutie” izolată care rulează identic pe orice laptop sau server',
      'Transportă fizic serverele pe vapor peste ocean',
      'Șterge toate imaginile mai mari de 5 MB',
      'Transformă codul JavaScript în fișiere Word',
    ],
    optionsEn: [
      'It packages an app plus all its exact libraries and dependencies into an isolated box that runs identically on any laptop or cloud server',
      'It ships physical metal server racks across oceans',
      'It deletes images larger than 5 MB automatically',
      'It converts JavaScript files into Word documents',
    ],
    correctIndex: 0,
    simpleAnswerRo:
      'Sigur ai auzit scuza „La mine pe laptop mergea, nu știu de ce pe server dă eroare!”. Containerele izolează aplicația cu exact versiunile ei de Python/Node într-o capsulă portabilă ce pornește în milisecunde.',
    simpleAnswerEn:
      'Containers kill the classic "Works on my machine!" excuse by bundling code plus its exact runtime inside a lightweight portable capsule.',
    realExampleRo:
      'Exemplu: Aplicațiile Cloud moderne rulează mii de containere Docker în paralel, pornind instanțe noi automat când intră mulți elevi simultan!',
    realExampleEn:
      'Example: Modern cloud platforms spin up extra containers automatically whenever thousands of users log in at once.',
    arkyHintRo: 'Exact ca un container maritim standardizat: nu contează ce e înăuntru, se potrivește pe orice vapor sau camion!',
    arkyHintEn: 'Just like standard shipping containers—plug the identical software box onto any cloud server.',
    searchKeywordsRo: ['ce este docker container', 'containerizare explicata simplu'],
    searchKeywordsEn: ['what is docker containerization', 'containers vs virtual machines'],
  },
  {
    id: 'q_rag_ai',
    category: 'ai_future',
    tier: 3,
    termRo: 'RAG (Retrieval-Augmented Generation)',
    termEn: 'RAG (AI Retrieval)',
    questionRo: 'Ce este tehnica „RAG” (Retrieval-Augmented Generation) folosită la asistenții AI moderni?',
    questionEn: 'What is "RAG" (Retrieval-Augmented Generation) in modern AI systems?',
    optionsRo: [
      'Conectarea AI-ului la o bază de documente reale actualizate, astfel încât înainte să răspundă să caute faptele exacte și să nu inventeze',
      'O metodă de a face robotul să vorbească mai tare',
      'Un algoritm de compresie a fișierelor audio MP3',
      'Un tip de placă video de acum 15 ani',
    ],
    optionsEn: [
      'Connecting an AI to a live, verified knowledge base so it retrieves real facts before answering—dramatically cutting hallucinations',
      'Making a smart speaker play audio at maximum volume',
      'An MP3 audio compression technique',
      'A 15-year-old legacy graphics card series',
    ],
    correctIndex: 0,
    simpleAnswerRo:
      'Un examen „cu cartea pe masă” pentru AI! În loc să se bazeze doar pe ce a memorat acum un an, RAG caută întâi în manualele, fișierele `llms.txt` sau datele companiei și formulează răspunsul corect citând sursa.',
    simpleAnswerEn:
      'RAG is like giving an AI an "open-book exam": before answering, it searches verified up-to-date docs or manuals so answers stay accurate and grounded.',
    realExampleRo:
      'Exemplu: Un chatbot școlar cu RAG caută regulamentul exact al școlii înainte de a-ți spune la ce oră începe festivitatea!',
    realExampleEn:
      'Example: A school AI assistant using RAG looks up the current PDF handbook before answering exam dates.',
    arkyHintRo: 'Litera R vine de la „Retrieval” (căutare/extragere de informații reale înainte de generare)!',
    arkyHintEn: '"Retrieval-Augmented" means looking up real reference docs before generating the answer!',
    searchKeywordsRo: ['ce este rag ai', 'retrieval augmented generation explicat'],
    searchKeywordsEn: ['what is rag in ai', 'retrieval augmented generation explained'],
  },
  {
    id: 'q_binary_search',
    category: 'algoritmi',
    tier: 3,
    termRo: 'Căutare Binară (Binary Search)',
    termEn: 'Binary Search',
    questionRo: 'Care este condiția OBLIGATORIE ca să poți folosi algoritmul ultrarapid de Căutare Binară?',
    questionEn: 'What condition is STRICTLY REQUIRED before you can run Binary Search?',
    optionsRo: [
      'Lista de date trebuie să fie deja SORTATĂ (crescător sau descrescător)',
      'Lista trebuie să conțină exact 10 numere pare',
      'Numerele trebuie să fie obligatoriu negative',
      'Calculatorul trebuie să fie conectat la Wi-Fi',
    ],
    optionsEn: [
      'The dataset must already be SORTED in ascending or descending order',
      'The list must contain strictly 10 even numbers',
      'All stored numbers must be negative',
      'The computer must be connected to Wi-Fi',
    ],
    correctIndex: 0,
    simpleAnswerRo:
      'Căutarea Binară verifică mijlocul listei și aruncă instantaneu jumătatea în care nu se poate afla ținta. Dar acest truc magic funcționează DOAR dacă elementele sunt ordonate dinainte — exact ca paginile alfabetice dintr-un dicționar!',
    simpleAnswerEn:
      'Binary Search checks the middle item and eliminates half the remaining list every step—just like opening a dictionary—which ONLY works if data is already sorted!',
    realExampleRo:
      'Exemplu: Dacă ghicești un număr secret între 1 și 1.000 și primești indicii „prea mare / prea mic”, îl găsești sigur în maximum 10 încercări!',
    realExampleEn:
      'Example: Guessing a secret number between 1 and 1,000 using "higher/lower" clues always succeeds in at most 10 guesses.',
    arkyHintRo: 'Gândește-te la un dicționar: de ce poți sări direct la mijloc? Pentru că toate cuvintele sunt deja ordonate alfabetic!',
    arkyHintEn: 'Think of a dictionary: why can you jump straight to the middle? Because words are already sorted!',
    searchKeywordsRo: ['ce este cautarea binara', 'binary search explicat simplu'],
    searchKeywordsEn: ['what is binary search', 'binary search sorted requirement'],
  },
  {
    id: 'q_https_latency_cdn',
    category: 'iot_data',
    tier: 3,
    termRo: 'CDN (Content Delivery Network)',
    termEn: 'CDN (Content Delivery Network)',
    questionRo: 'Ce este un CDN (Content Delivery Network) folosit de site-urile globale precum YouTube, Netflix sau Roblox?',
    questionEn: 'What is a CDN (Content Delivery Network) used by global platforms like YouTube and Netflix?',
    optionsRo: [
      'O rețea globală de servere-oglindă care păstrează copii ale paginilor și clipurilor aproape de orașul tău pentru încărcare instantanee',
      'Un cablu de încărcare rapidă pentru telefoane',
      'Un program care șterge automat comentariile urâte',
      'Un limbaj folosit pentru baze de date locale',
    ],
    optionsEn: [
      'A global network of edge cache servers storing copies of pages and videos close to your city for near-instant loading',
      'A fast-charging braided USB-C cable',
      'An automated comment moderation bot',
      'A local offline database query language',
    ],
    correctIndex: 0,
    simpleAnswerRo:
      'Dacă serverul principal al unui site este în California, un clip video ar călători 10.000 km la fiecare click. Un CDN pune copii rapide în București, Frankfurt și Londra — tu descarci din cel mai apropiat oraș!',
    simpleAnswerEn:
      'If a site’s main server sits in California, European visitors would face slow round-trips. A CDN caches assets in local hubs worldwide so content loads from nearby!',
    realExampleRo:
      'Exemplu: Când pornești un film HD și pornește în sub 1 secundă fără întrerupere, îl primești de pe un server CDN din țara sau regiunea ta!',
    realExampleEn:
      'Example: Streaming HD video instantly without buffering happens because a regional CDN node sits near your ISP.',
    arkyHintRo: 'Nu mai trimiți tirul până în America pentru fiecare sticlă de apă — ai depozite locale în fiecare țară!',
    arkyHintEn: 'Instead of shipping every package across oceans, keep local regional warehouses nearby!',
    searchKeywordsRo: ['ce este un cdn', 'content delivery network explicat'],
    searchKeywordsEn: ['what is a cdn', 'content delivery network explained'],
  },
  {
    id: 'q_boolean_logic',
    category: 'algoritmi',
    tier: 2,
    termRo: 'Logică Booleană (AND / OR / NOT)',
    termEn: 'Boolean Logic (AND / OR / NOT)',
    questionRo: 'Ce este Algebra sau Logica Booleană (`AND`, `OR`, `NOT`) care stă la baza tuturor procesoarelor?',
    questionEn: 'What is Boolean Logic (`AND`, `OR`, `NOT`) at the heart of every computer chip?',
    optionsRo: [
      'Un sistem logic cu doar două valori — Adevărat (`true`) sau Fals (`false`) — combinat prin porți AND, OR și NOT',
      'Un sistem de calcul cu fracții și numere zecimale infinite',
      'Un stil de animație 2D folosit în desene animate',
      'Un tip de tastatură numerică',
    ],
    optionsEn: [
      'A branch of logic built strictly on two truth values—True or False—combined through AND, OR, and NOT operators',
      'Arithmetic operating solely on irrational fractions',
      'A frame-by-frame 2D cartoon animation style',
      'An external USB numeric keypad',
    ],
    correctIndex: 0,
    simpleAnswerRo:
      'Numită după matematicianul George Boole, logica booleană operează cu Adevărat (1) și Fals (0): `AND` cere ca ambele condiții să fie adevărate, `OR` se mulțumește cu cel puțin una, iar `NOT` inversează valoarea!',
    simpleAnswerEn:
      'Named after mathematician George Boole, Boolean logic combines True (1) and False (0): `AND` needs both true, `OR` needs at least one, and `NOT` flips the value!',
    realExampleRo:
      'Exemplu: `dacă (areBilet AND arePeste12Ani)` permite intrarea la film doar dacă AMBELE condiții sunt adevărate.',
    realExampleEn:
      'Example: `if (hasTicket && age >= 12)` only grants entry when BOTH conditions evaluate to true.',
    arkyHintRo: 'Poate avea doar două răspunsuri posibile: DA (True) sau NU (False)!',
    arkyHintEn: 'Every expression collapses strictly to one of two outcomes: TRUE or FALSE!',
    searchKeywordsRo: ['ce este logica booleana', 'porti logice and or not explicat'],
    searchKeywordsEn: ['what is boolean logic', 'boolean operators and or not explained'],
  },
];

export const MILLIONAIRE_ACHIEVEMENTS: MillionaireAchievement[] = [
  {
    id: 'first_safe_haven',
    icon: '🥉',
    titleRo: 'Prag Garantat: 1.000',
    titleEn: 'Safe Haven: 1,000',
    descRo: 'Treci cu succes de întrebarea 5 și securizează primul prag.',
    descEn: 'Clear question 5 to lock in your first safe milestone.',
  },
  {
    id: 'expert_tier',
    icon: '🥈',
    titleRo: 'Expert TIC: 32.000',
    titleEn: 'Tech Expert: 32,000',
    descRo: 'Atinge al doilea prag garantat (32.000 ByteCoins).',
    descEn: 'Reach the second safe haven at 32,000 ByteCoins.',
  },
  {
    id: 'millionaire_crown',
    icon: '👑',
    titleRo: 'Milionarul TIC',
    titleEn: 'Tech Millionaire',
    descRo: 'Răspunde corect la toate cele 15 întrebări și câștigă 1.000.000 ByteCoins.',
    descEn: 'Answer all 15 rungs correctly to win 1,000,000 ByteCoins.',
  },
  {
    id: 'purist_genius',
    icon: '⚡',
    titleRo: 'Fără Ajutoare',
    titleEn: 'No Lifelines Needed',
    descRo: 'Termină o cursă completă de 15 întrebări fără să folosești niciun ajutor.',
    descEn: 'Win a full 15-question Classic run without using a single lifeline.',
  },
  {
    id: 'speed_scholar',
    icon: '⏱️',
    titleRo: 'Reflex Instant',
    titleEn: 'Lightning Recall',
    descRo: 'Adună 15 răspunsuri corecte date în primele 8 secunde.',
    descEn: 'Score 15 fast correct answers within the first 8 seconds.',
  },
  {
    id: 'encyclopedia_master',
    icon: '📚',
    titleRo: 'Enciclopedia „Ce este X?”',
    titleEn: 'Encyclopedia Collector',
    descRo: 'Deblochează toate cele 63 de explicații din Enciclopedia Milionarului.',
    descEn: 'Unlock all 63 concept cards inside the Encyclopedia Vault.',
  },
];

export function createInitialMillionaireSave(): WhatIsMillionaireCloudSave {
  return {
    version: 1,
    bestTierReached: 0,
    bestPrizeMoney: 0,
    millionaireWins: 0,
    cleanNoLifelineRuns: 0,
    totalCorrect: 0,
    totalAnswered: 0,
    bestStreak: 0,
    fastAnswersCount: 0,
    seenQuestionIds: [],
    unlockedQuestionIds: [],
    unlockedAchievements: [],
    rankScore: 0,
    lastSavedAt: Date.now(),
  };
}

/**
 * Fair Leaderboard RankScore strictly capped at 6,000 (equals 3,000 XP max via normalizeXP).
 * Prevents runaway inflation from the thematic 1,000,000 ByteCoin TV ladder.
 */
export function computeMillionaireRankScore(save: WhatIsMillionaireCloudSave): number {
  const tierPts = Math.min(2700, Math.max(0, save.bestTierReached) * 180);
  const winsPts = Math.min(1200, Math.max(0, save.millionaireWins) * 400);
  const masteryPts = Math.min(
    1200,
    Math.round((Math.min(WHAT_IS_QUESTIONS.length, save.unlockedQuestionIds.length) / WHAT_IS_QUESTIONS.length) * 1200)
  );
  const precisionPts = Math.min(
    900,
    save.bestStreak * 35 + save.fastAnswersCount * 15 + save.cleanNoLifelineRuns * 150
  );
  return Math.min(6000, tierPts + winsPts + masteryPts + precisionPts);
}

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function prepareQuestionOptions(q: WhatIsQuestion): PreparedMillionaireQuestion {
  const indices: (0 | 1 | 2 | 3)[] = shuffleArray([0, 1, 2, 3]);
  const optionsRo: [string, string, string, string] = [
    q.optionsRo[indices[0]],
    q.optionsRo[indices[1]],
    q.optionsRo[indices[2]],
    q.optionsRo[indices[3]],
  ];
  const optionsEn: [string, string, string, string] = [
    q.optionsEn[indices[0]],
    q.optionsEn[indices[1]],
    q.optionsEn[indices[2]],
    q.optionsEn[indices[3]],
  ];
  const newCorrect = indices.indexOf(q.correctIndex) as 0 | 1 | 2 | 3;
  return {
    base: q,
    optionsRo,
    optionsEn,
    correctIndex: newCorrect,
  };
}

/**
 * Picks questions with anti-repeat priority (unseen questions first, then seen pool),
 * shuffling options so memorization of option letters A/B/C/D never works.
 */
export function pickProgressiveMillionaireRun(
  seenIds: string[],
  mode: MillionaireGameMode,
  categoryFilter?: MillionaireCategoryId
): PreparedMillionaireQuestion[] {
  const seenSet = new Set(seenIds);
  const rankPool = (pool: WhatIsQuestion[]): WhatIsQuestion[] => {
    const unseen = shuffleArray(pool.filter((q) => !seenSet.has(q.id)));
    const seen = shuffleArray(pool.filter((q) => seenSet.has(q.id)));
    return [...unseen, ...seen];
  };

  if (mode === 'topic' && categoryFilter) {
    const matching = WHAT_IS_QUESTIONS.filter((q) => q.category === categoryFilter);
    const tierSorted = [
      ...rankPool(matching.filter((q) => q.tier === 1)),
      ...rankPool(matching.filter((q) => q.tier === 2)),
      ...rankPool(matching.filter((q) => q.tier === 3)),
    ];
    const picked = new Set(tierSorted.map((q) => q.id));
    const fillers = rankPool(WHAT_IS_QUESTIONS.filter((q) => !picked.has(q.id)));
    const full15 = [...tierSorted, ...fillers].slice(0, 15);
    return full15.map(prepareQuestionOptions);
  }

  const tier1 = rankPool(WHAT_IS_QUESTIONS.filter((q) => q.tier === 1));
  const tier2 = rankPool(WHAT_IS_QUESTIONS.filter((q) => q.tier === 2));
  const tier3 = rankPool(WHAT_IS_QUESTIONS.filter((q) => q.tier === 3));

  if (mode === 'blitz') {
    const selected = [...tier1.slice(0, 3), ...tier2.slice(0, 4), ...tier3.slice(0, 3)];
    return selected.map(prepareQuestionOptions);
  }

  const selected = [...tier1.slice(0, 5), ...tier2.slice(0, 5), ...tier3.slice(0, 5)];
  return selected.map(prepareQuestionOptions);
}

export function pickSwapQuestion(
  excludeIds: string[],
  desiredTier: 1 | 2 | 3,
  seenIds: string[]
): PreparedMillionaireQuestion | null {
  const excluded = new Set(excludeIds);
  const seenSet = new Set(seenIds);
  const sameTierUnseen = shuffleArray(
    WHAT_IS_QUESTIONS.filter((q) => q.tier === desiredTier && !excluded.has(q.id) && !seenSet.has(q.id))
  );
  if (sameTierUnseen.length > 0) return prepareQuestionOptions(sameTierUnseen[0]);

  const sameTierAny = shuffleArray(WHAT_IS_QUESTIONS.filter((q) => q.tier === desiredTier && !excluded.has(q.id)));
  if (sameTierAny.length > 0) return prepareQuestionOptions(sameTierAny[0]);

  const anyAvailable = shuffleArray(WHAT_IS_QUESTIONS.filter((q) => !excluded.has(q.id)));
  return anyAvailable.length > 0 ? prepareQuestionOptions(anyAvailable[0]) : null;
}
