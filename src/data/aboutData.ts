export interface AboutFaqItem {
  questionRo: string;
  questionEn: string;
  answerRo: string;
  answerEn: string;
}

export interface AboutPillar {
  id: string;
  icon: string;
  titleRo: string;
  titleEn: string;
  descRo: string;
  descEn: string;
}

export interface AboutStat {
  value: string;
  labelRo: string;
  labelEn: string;
}

export interface AboutEcosystemLink {
  hrefRo: string;
  hrefEn: string;
  titleRo: string;
  titleEn: string;
  descRo: string;
  descEn: string;
  icon: string;
}

export const FOUNDER_INFO = {
  name: 'Gigi Bardan',
  legalName: 'Gheorghe Bardan',
  email: 'contact@arkyedu.com',
  roleRo: 'Fondator, Arhitect Software & Inițiator ArkyEdu',
  roleEn: 'Founder, Software Architect & Creator of ArkyEdu',
  locationRo: 'România',
  locationEn: 'Romania',
  taglineRo: 'Creat din pasiune sinceră pentru educația digitală a copiilor — 100% gratuit, fără reclame și fără abonamente.',
  taglineEn: 'Built out of genuine passion for children’s digital education — 100% free, ad-free, and subscription-free.',
};

export const ABOUT_SEO_META = {
  ro: {
    title: 'Despre ArkyEdu & Povestea Fondatorului Gigi Bardan | ArkyEdu',
    description:
      'Povestea ArkyEdu și a creatorului Gigi Bardan: platforma 100% gratuită de educație TIC, coding C++, Scratch, Excel, AI și robotică Arduino pentru clasele V–VIII.',
    h1: 'Povestea ArkyEdu — Educație TIC și Programare Gratuită Creată de Gigi Bardan',
    eyebrow: 'Despre Proiect, Misiune & Fondator',
    lead: 'ArkyEdu s-a născut din convingerea lui Gigi Bardan că fiecare copil din România merită acces gratuit la laboratoare interactive de Informatică, TIC, programare și robotică — fără manuale aride, fără reclame și fără taxe de mii de lei pe an.',
  },
  en: {
    title: 'About ArkyEdu & Founder Gigi Bardan – Free ICT Education | ArkyEdu',
    description:
      'Discover the story behind ArkyEdu and founder Gigi Bardan: a 100% free, ad-free platform for middle-school ICT, C++, Scratch, Excel, SQL, AI & Arduino robotics.',
    h1: 'The Story Behind ArkyEdu — Free ICT & Coding Education Created by Gigi Bardan',
    eyebrow: 'About Project, Mission & Founder',
    lead: 'ArkyEdu was created by Gigi Bardan around a clear belief: every middle-school student deserves free, hands-on interactive Computer Science, coding, AI literacy, and robotics labs — with zero ads and zero paywalls.',
  },
};

export const ABOUT_STATS: AboutStat[] = [
  { value: '40+', labelRo: 'Module curriculare V–VIII', labelEn: 'Curriculum modules (Grades 5–8)' },
  { value: '42', labelRo: 'Ghiduri bilingve RO & EN', labelEn: 'Bilingual RO & EN study guides' },
  { value: '16', labelRo: 'Fișe & teste cu barem 1–10', labelEn: 'Graded worksheets & rubrics' },
  { value: '30', labelRo: 'Jocuri arcade & 21+ dueluri 1v1', labelEn: 'Arcade games & 21+ 1v1 duels' },
  { value: '0 Lei', labelRo: 'Gratuit pentru elevi și școli', labelEn: 'Forever free for students & schools' },
];

export const ABOUT_PILLARS: AboutPillar[] = [
  {
    id: 'free',
    icon: '💎',
    titleRo: '100% Gratuit, Fără Bariere Financiare',
    titleEn: '100% Free, Zero Financial Barriers',
    descRo:
      'În timp ce cursurile private de programare ajung la 4.000–6.000 lei pe an, Gigi Bardan a construit ArkyEdu ca o alternativă deschisă, disponibilă oricând din browser sau ca aplicație PWA, cu 0 lei cost pentru elevi, părinți și școli.',
    descEn:
      'While private coding academies often cost thousands of lei per year, Gigi Bardan built ArkyEdu as an open alternative accessible 24/7 in any browser or as an installable PWA — completely free for students, parents, and schools.',
  },
  {
    id: 'curriculum',
    icon: '📘',
    titleRo: 'Aliniată Programei Naționale OMEN 3393/2017',
    titleEn: 'Aligned to National Curriculum OMEN 3393/2017',
    descRo:
      'Toate lecțiile urmăresc integral programa de Informatică și TIC pentru clasele V–VIII (OMEN 3393/2017 & OM 5420/2024) și cadrul european DigComp: Hardware, Windows, Word, PowerPoint, Scratch 3.0, C++, Excel, HTML5 și Arduino IoT.',
    descEn:
      'All lessons follow the official middle-school ICT & Computer Science curriculum (Grades 5–8) and the European DigComp framework: Hardware, OS, Word, Presentations, Scratch 3.0, C++, Excel, HTML5, and Arduino IoT.',
  },
  {
    id: 'safety',
    icon: '🛡️',
    titleRo: 'Fără Reclame & Sigur pentru Copii (GDPR)',
    titleEn: 'Ad-Free & Child-Safe by Design (GDPR)',
    descRo:
      'Niciun banner publicitar, niciun tracker comercial și nicio vânzare de date. Elevii învață într-un mediu curat, iar profesorii beneficiază de catalog digital și bareme 1–10 cu izolare pe școală.',
    descEn:
      'Zero advertising banners, zero commercial trackers, and zero data monetization. Students explore in a distraction-free workspace, while teachers get clean GDPR-isolated digital gradebooks.',
  },
  {
    id: 'interactive',
    icon: '⚡',
    titleRo: 'Laboratoare Reale Direct în Browser',
    titleEn: 'Real Interactive Labs Directly in Browser',
    descRo:
      'De la Debugger-ul C++ Visual Trace cu inspectare RAM, la Simulatorul SQL, Excel cu trasor de formule, Laboratorul AI & Detector Deepfake, CPU Von Neumann și Universul Open-World Vice Leonida — totul rulează fără instalări complicate.',
    descEn:
      'From the C++ Visual Trace RAM debugger to the SQL & Excel simulators, AI & Deepfake forensics lab, Von Neumann CPU simulator, and Vice Leonida Open-World — everything runs smoothly with zero setup.',
  },
];

export const ABOUT_ECOSYSTEM_LINKS: AboutEcosystemLink[] = [
  {
    hrefRo: '/',
    hrefEn: '/en/',
    icon: '📚',
    titleRo: 'Catalog Lecții TIC (V–VIII)',
    titleEn: 'ICT Courses Catalog (Grades 5–8)',
    descRo: '40 de module interactive cu notare automată și diplome oficiale.',
    descEn: '40 interactive modules with automated grading and merit diplomas.',
  },
  {
    hrefRo: '/sandbox/',
    hrefEn: '/sandbox/en/',
    icon: '💻',
    titleRo: 'Code Sandbox, SQL & Excel Live',
    titleEn: 'Code Sandbox, SQL & Excel Labs',
    descRo: 'Debug pas-cu-pas C++ Visual Trace, SQL PLAYGROUND, Excel și Arena OJI.',
    descEn: 'Step-by-step C++ Visual Trace, SQL Playground, Excel formulas & Olympiad.',
  },
  {
    hrefRo: '/fise/',
    hrefEn: '/fise/en/',
    icon: '📝',
    titleRo: '16 Fișe de Lucru & Teste cu Barem',
    titleEn: '16 Worksheets & Grading Rubrics',
    descRo: 'Subiecte printabile A4 și barem complet pe 100 de puncte (Nota 1–10).',
    descEn: 'Printable A4 sheets and complete 100-point rubrics (Grades 5–8).',
  },
  {
    hrefRo: '/laborator-ai/',
    hrefEn: '/laborator-ai/en/',
    icon: '🧠',
    titleRo: 'Laborator AI & Detector Deepfake',
    titleEn: 'AI Literacy & Deepfake Lab',
    descRo: 'Tokenizator LLM, Temperatură Softmax, analiză EXIF și metoda C.R.I.F.',
    descEn: 'LLM tokenizer, Softmax temperature, EXIF forensics & C.R.I.F. prompting.',
  },
  {
    hrefRo: '/laborator-algoritmi/',
    hrefEn: '/laborator-algoritmi/en/',
    icon: '⚙️',
    titleRo: 'Laborator Algoritmi & CPU Von Neumann',
    titleEn: 'Visual Algorithms & CPU Lab',
    descRo: 'Sortări animate, registru binar 8 biți, porți logice și simulare CPU.',
    descEn: 'Animated sorting, 8-bit binary switchboard, logic gates & CPU cycle.',
  },
  {
    hrefRo: '/blog/',
    hrefEn: '/blog/en/',
    icon: '📖',
    titleRo: 'Blog & Ghiduri TIC (42 Articole)',
    titleEn: 'ICT & Coding Blog (42 Guides)',
    descRo: 'Articole bilingve detaliate pentru elevi, părinți și profesori.',
    descEn: 'In-depth bilingual guides for students, parents, and teachers.',
  },
];

export const ABOUT_FAQS: AboutFaqItem[] = [
  {
    questionRo: 'Cine a creat platforma ArkyEdu?',
    questionEn: 'Who created the ArkyEdu platform?',
    answerRo:
      'ArkyEdu este fondată și dezvoltată de Gigi Bardan (Gheorghe Bardan) în România, ca proiect educațional independent și non-profit dedicat elevilor de gimnaziu (clasele V–VIII), profesorilor de TIC și părinților.',
    answerEn:
      'ArkyEdu was founded and built by Gigi Bardan (Gheorghe Bardan) in Romania as an independent, non-profit educational project dedicated to middle-school students (Grades 5–8), ICT teachers, and parents.',
  },
  {
    questionRo: 'De ce este ArkyEdu 100% gratuită și fără reclame?',
    questionEn: 'Why is ArkyEdu 100% free and ad-free?',
    answerRo:
      'Misiunea lui Gigi Bardan este egalitatea de șanse în educația digitală: niciun copil nu ar trebui să plătească mii de lei anual pentru a învăța algoritmică C++, Excel, siguranță online, inteligență artificială sau robotică Arduino.',
    answerEn:
      'Gigi Bardan’s core mission is equal opportunity in digital education: no student should face steep paywalls just to learn C++ algorithms, spreadsheets, cyber safety, AI literacy, or Arduino robotics.',
  },
  {
    questionRo: 'Cum iau legătura cu Gigi Bardan sau echipa ArkyEdu pentru școli și sugestii?',
    questionEn: 'How can teachers, parents, or schools contact Gigi Bardan and ArkyEdu?',
    answerRo:
      'Poți scrie oricând direct la adresa oficială contact@arkyedu.com sau folosi formularul de Contact și butonul „Raportează o problemă” disponibile în platformă.',
    answerEn:
      'You can reach Gigi Bardan anytime at the official email contact@arkyedu.com or via the built-in Contact form and Report an Issue button inside the app.',
  },
  {
    questionRo: 'Este ArkyEdu aliniată cu programa oficială a Ministerului Educației?',
    questionEn: 'Is ArkyEdu aligned with the official school curriculum?',
    answerRo:
      'Da. Cele 40 de module interactive și cele 16 fișe cu barem 1–10 respectă programa națională de Informatică și TIC pentru clasele V–VIII (OMEN 3393/2017 & OM 5420/2024) și manualele școlare aprobate (Art Klett, Litera, EDP).',
    answerEn:
      'Yes. Its 40 interactive modules and 16 graded worksheets follow the Romanian Ministry of Education ICT & Computer Science curriculum (Grades 5–8) and the European DigComp competency framework.',
  },
];
