import { AllMissionId, Language } from '../types';

export type AppSeoView =
  | 'catalog'
  | 'lesson'
  | 'teacher'
  | 'arcade'
  | 'duel'
  | 'city'
  | 'superadmin'
  | 'blog'
  | 'glossary'
  | 'sandbox'
  | 'carnet'
  | 'evaluare'
  | 'livequiz'
  | 'fise'
  | 'leonida'
  | 'ailab'
  | 'algolab'
  | 'about';

const BASE_URL = 'https://www.arkyedu.com';

const MISSION_ID_MAP: Record<string, string> = {
  hardware: 'hardware',
  files: 'fisiere-so',
  internet1: 'internet-siguranta',
  internet2: 'internet-siguranta',
  text1: 'editoare-text',
  text2: 'editoare-text',
  algo1: 'algoritmi',
  algo2: 'algoritmi',
  scratch1: 'scratch',
  scratch2: 'scratch',
  g6_presentation1: 'prezentari-slides',
  g6_presentation2: 'prezentari-slides-2',
  g6_paint3d: 'paint-3d',
  g6_anim3d: 'animatie-vr-toontastic-cospaces',
  g6_malware: 'malware-securitate',
  g6_email: 'email-neticheta',
  g6_scratch1: 'algoritmi-bucle-scratch-1',
  g6_scratch2: 'algoritmi-contor-minecraft-scratch',
};

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  if (typeof document === 'undefined') return;
  let el = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel: string, href: string) {
  if (typeof document === 'undefined') return;
  let el = document.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export interface AlternateRouteUrls {
  roPath: string;
  enPath: string;
  hasPairedEnRoute: boolean;
}

type AlternateRouteListener = (routes: AlternateRouteUrls) => void;

let currentAlternateRoutes: AlternateRouteUrls = {
  roPath: '/',
  enPath: '/en/',
  hasPairedEnRoute: true,
};
const alternateRouteListeners = new Set<AlternateRouteListener>();

export function subscribeAlternateRoutes(listener: AlternateRouteListener): () => void {
  alternateRouteListeners.add(listener);
  listener(currentAlternateRoutes);
  return () => {
    alternateRouteListeners.delete(listener);
  };
}

function notifyAlternateRoutes(next: AlternateRouteUrls) {
  currentAlternateRoutes = next;
  for (const listener of alternateRouteListeners) {
    try {
      listener(next);
    } catch {
      // Ignore subscriber errors
    }
  }
}

function upsertHreflang(hreflang: 'ro' | 'en' | 'x-default', href: string | null) {
  if (typeof document === 'undefined') return;
  const existing = document.querySelector<HTMLLinkElement>(`link[rel="alternate"][hreflang="${hreflang}"]`);
  if (!href) {
    if (existing) existing.remove();
    return;
  }
  const el = existing || document.createElement('link');
  el.setAttribute('rel', 'alternate');
  el.setAttribute('hreflang', hreflang);
  el.setAttribute('href', href);
  if (!existing) {
    document.head.appendChild(el);
  }
}

function upsertJsonLd(id: string, data: Record<string, unknown> | null) {
  if (typeof document === 'undefined') return;
  const existing = document.getElementById(id);
  if (!data) {
    if (existing) existing.remove();
    return;
  }
  const script = existing instanceof HTMLScriptElement ? existing : document.createElement('script');
  script.id = id;
  script.type = 'application/ld+json';
  script.textContent = JSON.stringify(data);
  if (!existing) {
    document.head.appendChild(script);
  }
}

let activeSeoRequestToken = 0;

export async function updateDynamicSeo(
  view: AppSeoView,
  lang: Language,
  activeMission: AllMissionId | null,
  blogSlug: string | null = null,
  glossarySlug: string | null = null,
  arcadeGame: string | null = null,
  duelMode: string | null = null,
  worksheetSlug: string | null = null,
  sandboxTab: 'editor' | 'trace' | 'olympiad' | 'sql' | 'excel' = 'editor'
): Promise<void> {
  if (typeof document === 'undefined') return;

  const requestToken = ++activeSeoRequestToken;
  const isEn = lang === 'en';
  document.documentElement.lang = isEn ? 'en' : 'ro';

  let title = isEn
    ? 'ArkyEdu – Free Kids ICT, Coding & Arduino Education (Ages 10–15)'
    : 'ArkyEdu – Educație TIC, Coding & Robotică Copii (V–VIII)';

  let description = isEn
    ? '100% free interactive ICT, C++, Scratch, Excel & Arduino IoT learning platform for students aged 10-15, featuring 40 lessons, 34 arcade games & 21+ 1v1 duels.'
    : 'Platformă 100% gratuită de educație TIC, programare C++/Scratch, Excel și robotică Arduino pentru copii (clasele V–VIII), 34 jocuri arcade și 21+ dueluri 1v1.';

  let canonicalUrl = isEn ? `${BASE_URL}/en/` : `${BASE_URL}/`;
  let hreflangRoUrl: string | null = `${BASE_URL}/`;
  let hreflangEnUrl: string | null = `${BASE_URL}/en/`;
  let hreflangXDefaultUrl: string | null = `${BASE_URL}/`;
  let hasPairedEnRoute = view === 'catalog';
  let robotsContent = 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1';
  let dynamicJsonLd: Record<string, unknown> | null = null;
  let blogArticleSocialImage: string | null = null;

  if (view === 'superadmin') {
    title = isEn ? 'School Admin Panel | ArkyEdu' : 'Administrare Școli & Clase | ArkyEdu';
    robotsContent = 'noindex, nofollow';
    canonicalUrl = `${BASE_URL}/superadmin`;
    hreflangRoUrl = null;
    hreflangEnUrl = null;
    hreflangXDefaultUrl = null;
  } else if (view === 'about') {
    const { ABOUT_FAQS, ABOUT_SEO_META, FOUNDER_INFO } = await import('../data/aboutData');
    if (requestToken !== activeSeoRequestToken) return;
    const meta = isEn ? ABOUT_SEO_META.en : ABOUT_SEO_META.ro;
    title = meta.title;
    description = meta.description.slice(0, 158);
    hreflangRoUrl = `${BASE_URL}/despre/`;
    hreflangEnUrl = `${BASE_URL}/despre/en/`;
    hreflangXDefaultUrl = hreflangRoUrl;
    canonicalUrl = isEn ? hreflangEnUrl : hreflangRoUrl;
    hasPairedEnRoute = true;
    dynamicJsonLd = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'AboutPage',
          '@id': `${canonicalUrl}#aboutpage`,
          url: canonicalUrl,
          name: title,
          description,
          inLanguage: isEn ? 'en' : 'ro',
          mainEntity: { '@id': `${BASE_URL}/#organization` },
          author: { '@id': `${BASE_URL}/despre/#founder` },
          primaryImageOfPage: `${BASE_URL}/og-cover.png`,
        },
        {
          '@type': 'Person',
          '@id': `${BASE_URL}/despre/#founder`,
          name: FOUNDER_INFO.name,
          alternateName: [FOUNDER_INFO.legalName, 'Gigi'],
          jobTitle: isEn ? FOUNDER_INFO.roleEn : FOUNDER_INFO.roleRo,
          email: FOUNDER_INFO.email,
          url: canonicalUrl,
          worksFor: { '@id': `${BASE_URL}/#organization` },
          knowsAbout: ['ICT Education', 'C++', 'Scratch', 'Arduino IoT', 'SQL', 'Excel', 'AI Literacy', 'EdTech'],
        },
        {
          '@type': 'EducationalOrganization',
          '@id': `${BASE_URL}/#organization`,
          name: 'ArkyEdu',
          url: `${BASE_URL}/`,
          founder: { '@id': `${BASE_URL}/despre/#founder` },
          email: FOUNDER_INFO.email,
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: isEn ? 'Home' : 'Acasă', item: isEn ? `${BASE_URL}/en/` : `${BASE_URL}/` },
            { '@type': 'ListItem', position: 2, name: isEn ? 'About ArkyEdu & Gigi Bardan' : 'Despre ArkyEdu & Gigi Bardan', item: canonicalUrl },
          ],
        },
        {
          '@type': 'FAQPage',
          mainEntity: ABOUT_FAQS.map((f) => ({
            '@type': 'Question',
            name: isEn ? f.questionEn : f.questionRo,
            acceptedAnswer: { '@type': 'Answer', text: isEn ? f.answerEn : f.answerRo },
          })),
        },
      ],
    };
  } else if (view === 'teacher') {
    title = isEn
      ? 'ICT Teacher Portal: Digital Gradebook, Rubrics 1–10 & Auto-Grading | ArkyEdu'
      : 'Portal Profesor TIC: Catalog Digital & Bareme 1–10 | ArkyEdu';
    description = isEn
      ? 'Digital gradebook, curriculum sheets, automated scoring (1-10) and GDPR-compliant class management for ICT & Computer Science teachers.'
      : 'Instrument gratuit pentru profesorii de TIC: catalog digital, evaluare automată pe bareme 1–10, export condică și fișe conforme programei naționale.';
    hreflangRoUrl = `${BASE_URL}/profesor/`;
    hreflangEnUrl = `${BASE_URL}/profesor/en/`;
    hreflangXDefaultUrl = hreflangRoUrl;
    canonicalUrl = isEn ? hreflangEnUrl : hreflangRoUrl;
    hasPairedEnRoute = true;
  } else if (view === 'arcade') {
    if (arcadeGame === 'phish_shield_2027') {
      title = isEn
        ? 'PhishShield 2027: AI Phishing, Vishing & Deepfake Voice Game | ArkyEdu'
        : 'PhishShield 2027: Joc Phishing AI, Vishing & Deepfake Voce | ArkyEdu';
      description = isEn
        ? 'Interactive 24-case SOC simulator: inspect SPF/DKIM email headers, decode masked URLs, spot AI voice cloning vishing calls, QRishing stickers, and real legitimate alerts.'
        : 'Simulator interactiv cu 24 de scenarii inspirate de datele DNSC: emailuri AI, apeluri vishing cu voce clonată, SMS false, coduri QR și mesaje legitime. Antrenează-te gratuit!';
      hreflangRoUrl = `${BASE_URL}/arcade/phishing-ai-2027/`;
      hreflangEnUrl = `${BASE_URL}/arcade/phishing-ai-2027/en/`;
      hreflangXDefaultUrl = hreflangRoUrl;
      canonicalUrl = isEn ? hreflangEnUrl : hreflangRoUrl;
      hasPairedEnRoute = true;
      dynamicJsonLd = {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'VideoGame',
            '@id': `${canonicalUrl}#game`,
            name: isEn ? 'PhishShield 2027: AI Attacks, Vishing & Inbox' : 'PhishShield 2027: Atacuri AI, Vishing & Inbox',
            alternateName: [
              'Simulator phishing AI 2027',
              'Detector vishing deepfake voce',
              'Cum te protejezi de atacuri cibernetice',
            ],
            url: canonicalUrl,
            description,
            image: `${BASE_URL}/assets/og-phish-shield-2027.jpg`,
            genre: ['Educational', 'Simulation', 'Cybersecurity', 'Strategy'],
            playMode: 'SinglePlayer',
            gamePlatform: ['Web Browser', 'Desktop', 'Mobile'],
            applicationCategory: 'GameApplication',
            operatingSystem: 'All',
            isAccessibleForFree: true,
            inLanguage: ['ro', 'en'],
            author: { '@type': 'Person', name: 'Gigi Bardan' },
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'RON' },
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: isEn ? 'Home' : 'Acasă', item: isEn ? `${BASE_URL}/en/` : `${BASE_URL}/` },
              { '@type': 'ListItem', position: 2, name: isEn ? 'Arcade (41 Games)' : 'Arcade (41 Jocuri)', item: isEn ? `${BASE_URL}/arcade/en/` : `${BASE_URL}/arcade/` },
              { '@type': 'ListItem', position: 3, name: 'PhishShield 2027', item: canonicalUrl },
            ],
          },
        ],
      };
    } else if (arcadeGame === 'bac_oji_predictor') {
      title = isEn
        ? 'OJI / BAC 2027: C++ & Pseudocode Predictor — 30 Solved Exam Items | ArkyEdu'
        : 'OJI / BAC Info 2027: Predictor C++ & Pseudocod — Grile & Subiecte | ArkyEdu';
      description = isEn
        ? 'Practice 30 verified Romanian CS exam problems (BAC Sub. I & II, OJI) with dual Pseudocode/C++20 toggle, step-by-step variable trace tables & simulated 1.00–10.00 grade.'
        : 'Antrenează-te pe 30 de grile și algoritmi pseudocod / C++20 după tiparele BAC și OJI (2022–2026) și predicții 2027. Tabel de execuție pas cu pas, calendar oficial & notă simulată!';
      hreflangRoUrl = `${BASE_URL}/arcade/bac-oji-2027-predictor/`;
      hreflangEnUrl = `${BASE_URL}/arcade/bac-oji-2027-predictor/en/`;
      hreflangXDefaultUrl = hreflangRoUrl;
      canonicalUrl = isEn ? hreflangEnUrl : hreflangRoUrl;
      hasPairedEnRoute = true;
      dynamicJsonLd = {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'VideoGame',
            '@id': `${canonicalUrl}#game`,
            name: isEn ? 'OJI / BAC 2027: C++ & Pseudocode Predictor' : 'OJI / BAC Info 2027: Predictor C++ & Pseudocod',
            alternateName: [
              'Grile informatica BAC 2027',
              'Ce afiseaza algoritmul pseudocod',
              'Subiecte C++ pseudocod rezolvate',
            ],
            url: canonicalUrl,
            description,
            image: `${BASE_URL}/assets/og-bac-oji-2027-predictor.jpg`,
            genre: ['Educational', 'Quiz', 'Algorithm Simulation', 'Competitive Programming'],
            playMode: 'SinglePlayer',
            gamePlatform: ['Web Browser', 'Desktop', 'Mobile'],
            applicationCategory: 'GameApplication',
            operatingSystem: 'All',
            isAccessibleForFree: true,
            inLanguage: ['ro', 'en'],
            author: { '@type': 'Person', name: 'Gigi Bardan' },
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'RON' },
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: isEn ? 'Home' : 'Acasă', item: isEn ? `${BASE_URL}/en/` : `${BASE_URL}/` },
              { '@type': 'ListItem', position: 2, name: isEn ? 'Arcade (40 Games)' : 'Arcade (40 Jocuri)', item: isEn ? `${BASE_URL}/arcade/en/` : `${BASE_URL}/arcade/` },
              { '@type': 'ListItem', position: 3, name: isEn ? 'OJI / BAC 2027 Predictor' : 'OJI / BAC 2027 Predictor', item: canonicalUrl },
            ],
          },
        ],
      };
    } else if (arcadeGame === 'real_or_ai') {
      title = isEn
        ? 'Real or AI? Deepfake, C2PA & SynthID Lab | ArkyEdu'
        : 'Real sau AI? Detectiv Deepfake, C2PA & SynthID | ArkyEdu';
      description = isEn
        ? 'Play Real or AI? free! Audit 30 cases across images, LLM text, hallucinated code, voice spectrograms, phishing scams & EU AI Act Art. 50 rules with C2PA & SynthID tools.'
        : 'Joacă Real sau AI? gratuit! Investighează 30 de cazuri: imagini cu lupă 2×, text LLM, cod halucinat, spectrograme vocale, phishing și standarde C2PA, SynthID & EU AI Act.';
      hreflangRoUrl = `${BASE_URL}/arcade/real-sau-ai/`;
      hreflangEnUrl = `${BASE_URL}/arcade/real-sau-ai/en/`;
      hreflangXDefaultUrl = hreflangRoUrl;
      canonicalUrl = isEn ? hreflangEnUrl : hreflangRoUrl;
      hasPairedEnRoute = true;
      dynamicJsonLd = {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'VideoGame',
            '@id': `${canonicalUrl}#game`,
            name: isEn ? 'Real or AI? Forensic Media Lab' : 'Real sau AI? Laborator Forensic',
            alternateName: [
              'Joc Real sau AI Romania',
              'Deepfake detector game C2PA SynthID',
              'EU AI Act Article 50 quiz game',
            ],
            url: canonicalUrl,
            description,
            image: `${BASE_URL}/assets/og-real-or-ai.jpg`,
            genre: ['Educational', 'Quiz', 'Forensic Simulation', 'Arcade'],
            playMode: 'SinglePlayer',
            gamePlatform: ['Web Browser', 'Desktop', 'Mobile'],
            applicationCategory: 'GameApplication',
            operatingSystem: 'All',
            isAccessibleForFree: true,
            inLanguage: ['ro', 'en'],
            author: { '@type': 'Person', name: 'Gigi Bardan' },
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'RON' },
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: isEn ? 'Home' : 'Acasă', item: isEn ? `${BASE_URL}/en/` : `${BASE_URL}/` },
              { '@type': 'ListItem', position: 2, name: isEn ? 'Arcade (39 Games)' : 'Arcade (39 Jocuri)', item: isEn ? `${BASE_URL}/arcade/en/` : `${BASE_URL}/arcade/` },
              { '@type': 'ListItem', position: 3, name: isEn ? 'Real or AI? Forensic Lab' : 'Real sau AI? Laborator Forensic', item: canonicalUrl },
            ],
          },
        ],
      };
    } else if (arcadeGame === 'what_is_millionaire') {
      title = isEn
        ? 'Tech Millionaire: What Is X? — 63 CS Quiz Questions | ArkyEdu'
        : 'Milionarul TIC: Ce este X? — Quiz 63 Întrebări Explicate | ArkyEdu';
      description = isEn
        ? 'Play Tech Millionaire: What Is X? free! 63 searchable "What is an Algorithm / IP / IoT / LLM / DNS?" questions in Who Wants to Be a Millionaire format with live timer, 4 lifelines & simple explanations.'
        : 'Joacă gratuit Milionarul TIC: Ce este X?! Format Vreau să fiu Milionar cu 63 întrebări „Ce este un algoritm / IP / IoT / DNS / AI?”, cronometru jos, 4 ajutoare, Enciclopedie & explicație simplă!';
      hreflangRoUrl = `${BASE_URL}/arcade/ce-este-milionar-tic/`;
      hreflangEnUrl = `${BASE_URL}/arcade/ce-este-milionar-tic/en/`;
      hreflangXDefaultUrl = hreflangRoUrl;
      canonicalUrl = isEn ? hreflangEnUrl : hreflangRoUrl;
      hasPairedEnRoute = true;
      dynamicJsonLd = {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'VideoGame',
            '@id': `${canonicalUrl}#game`,
            name: isEn ? 'Tech Millionaire: What Is X? (CS & ICT TV Quiz)' : 'Milionarul TIC: Ce este X? (Show TV Educativ)',
            alternateName: [
              'Vreau sa fiu Milionar Informatica TIC ArkyEdu',
              'Ce este X explicat simplu joc quiz',
              'What is an Algorithm IP IoT Quiz Game',
            ],
            url: canonicalUrl,
            description,
            image: `${BASE_URL}/assets/og-what-is-millionaire.jpg`,
            genre: ['Quiz', 'Trivia', 'Educational', 'Arcade'],
            playMode: 'SinglePlayer',
            gamePlatform: ['Web Browser', 'Desktop', 'Mobile'],
            applicationCategory: 'GameApplication',
            operatingSystem: 'All',
            isAccessibleForFree: true,
            inLanguage: ['ro', 'en'],
            author: { '@type': 'Person', name: 'Gigi Bardan' },
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'RON' },
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: isEn ? 'Home' : 'Acasă', item: isEn ? `${BASE_URL}/en/` : `${BASE_URL}/` },
              { '@type': 'ListItem', position: 2, name: isEn ? 'Arcade (38 Games)' : 'Arcade (38 Jocuri)', item: isEn ? `${BASE_URL}/arcade/en/` : `${BASE_URL}/arcade/` },
              { '@type': 'ListItem', position: 3, name: isEn ? 'Tech Millionaire: What Is X?' : 'Milionarul TIC: Ce este X?', item: canonicalUrl },
            ],
          },
        ],
      };
    } else if (arcadeGame === 'battleworld_incursion') {
      title = isEn
        ? 'Avengers: Doomsday Game · Battleworld Incursion | ArkyEdu'
        : 'Joc Avengers: Doomsday · Battleworld Incursion | ArkyEdu';
      description = isEn
        ? 'Play Battleworld: Doomsday Incursion free! Avengers: Doomsday (Dec 2026) multiverse squad game: switch 3 heroes (Reed-828, Gambit-X, Sentinel-616), defeat Victor Prime & solve H.E.R.B.I.E. tech challenges.'
        : 'Joacă gratis Battleworld: Doomsday Incursion! Joc inspirat de Avengers: Doomsday (Dec 2026): echipă de 3 eroi (Reed-828, Gambit-X, Sentinel-616), 5 sectoare + Endless, boși Victor Prime & Cloud Save.';
      hreflangRoUrl = `${BASE_URL}/arcade/battleworld-incursion/`;
      hreflangEnUrl = `${BASE_URL}/arcade/battleworld-incursion/en/`;
      hreflangXDefaultUrl = hreflangRoUrl;
      canonicalUrl = isEn ? hreflangEnUrl : hreflangRoUrl;
      hasPairedEnRoute = true;
      dynamicJsonLd = {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'VideoGame',
            '@id': `${canonicalUrl}#game`,
            name: 'Battleworld: Doomsday Incursion (Avengers: Doomsday Tech Edition)',
            alternateName: [
              'Avengers Doomsday Browser Game Free',
              'Joc Avengers Doomsday Online Gratis',
              'Battleworld Incursion Doctor Doom Strategy Game',
            ],
            url: canonicalUrl,
            description,
            image: `${BASE_URL}/assets/og-battleworld-incursion.jpg`,
            genre: ['Action', 'Strategy', 'Sci-Fi', 'Educational', 'Arcade'],
            playMode: 'SinglePlayer',
            gamePlatform: ['Web Browser', 'Desktop', 'Mobile'],
            applicationCategory: 'GameApplication',
            operatingSystem: 'All',
            isAccessibleForFree: true,
            inLanguage: ['ro', 'en'],
            author: { '@type': 'Person', name: 'Gigi Bardan' },
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'RON' },
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: isEn ? 'Home' : 'Acasă', item: isEn ? `${BASE_URL}/en/` : `${BASE_URL}/` },
              { '@type': 'ListItem', position: 2, name: isEn ? 'Arcade (38 Games)' : 'Arcade (38 Jocuri)', item: isEn ? `${BASE_URL}/arcade/en/` : `${BASE_URL}/arcade/` },
              { '@type': 'ListItem', position: 3, name: 'Battleworld: Doomsday Incursion', item: canonicalUrl },
            ],
          },
        ],
      };
    } else if (arcadeGame === 'cyber_dash_beat_wave') {
      title = isEn
        ? 'Cyber Dash: Beat Wave — Geometry × Obby Rhythm | ArkyEdu'
        : 'Cyber Dash: Beat Wave — Joc Ritm & Obby | ArkyEdu';
      description = isEn
        ? 'Play Cyber Dash: Beat Wave free! Web Audio BPM rhythm platformer (Geometry Dash × Roblox Obby): 6 stages + Endless, Cube/Ship/Wave/Ball/UFO, Gravity Portals & Cloud Save.'
        : 'Joacă Cyber Dash: Beat Wave gratuit! Ritm Geometry Dash × Roblox Obby pe beat Web Audio: 6 nivele + Endless, 5 vehicule (Cub, Navă, Wave, Ball, UFO) & Cloud Save!';
      hreflangRoUrl = `${BASE_URL}/arcade/cyber-dash-beat-wave/`;
      hreflangEnUrl = `${BASE_URL}/arcade/cyber-dash-beat-wave/en/`;
      hreflangXDefaultUrl = hreflangRoUrl;
      canonicalUrl = isEn ? hreflangEnUrl : hreflangRoUrl;
      hasPairedEnRoute = true;
      dynamicJsonLd = {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'VideoGame',
            '@id': `${canonicalUrl}#game`,
            name: 'Cyber Dash: Beat Wave (Rhythm & Gravity Dash)',
            alternateName: [
              'Cyber Dash Beat Wave',
              'Geometry Dash Roblox Obby Educational Game',
              'Joc Ritm Web Audio Informatica ArkyEdu',
            ],
            url: canonicalUrl,
            description,
            image: `${BASE_URL}/assets/og-cyber-dash-beat-wave.jpg`,
            genre: ['Rhythm', 'Platformer', 'Educational', 'Arcade'],
            playMode: 'SinglePlayer',
            gamePlatform: ['Web Browser', 'Desktop', 'Mobile'],
            applicationCategory: 'GameApplication',
            operatingSystem: 'All',
            isAccessibleForFree: true,
            inLanguage: ['ro', 'en'],
            author: { '@type': 'Person', name: 'Gigi Bardan' },
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'RON' },
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: isEn ? 'Home' : 'Acasă', item: isEn ? `${BASE_URL}/en/` : `${BASE_URL}/` },
              { '@type': 'ListItem', position: 2, name: isEn ? 'Arcade (38 Games)' : 'Arcade (38 Jocuri)', item: isEn ? `${BASE_URL}/arcade/en/` : `${BASE_URL}/arcade/` },
              { '@type': 'ListItem', position: 3, name: 'Cyber Dash: Beat Wave', item: canonicalUrl },
            ],
          },
          {
            '@type': 'FAQPage',
            mainEntity: [
              {
                '@type': 'Question',
                name: isEn
                  ? 'How does Cyber Dash: Beat Wave combine Geometry Dash and Roblox Obby?'
                  : 'Cum combină Cyber Dash: Beat Wave mecanica Geometry Dash cu Roblox Obby?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: isEn
                    ? 'Cyber Dash: Beat Wave delivers one-tap BPM rhythm runs across Cube, Ship, 45° Wave, Gravity Ball, and UFO while weaving in Roblox Obby disappearing glitch tiles, sweeping lasers, stage checkpoint flags, and Practice Mode.'
                    : 'Cyber Dash: Beat Wave îmbină ritmul cu un singur tap din Geometry Dash (Cub, Navă, Wave 45°, Ball gravitațional și UFO) cu platformele glitch Roblox Obby, lasere oscilante, steaguri de checkpoint și Practice Mode.',
                },
              },
              {
                '@type': 'Question',
                name: isEn
                  ? 'Is leaderboard XP capped fairly with Cloud Save?'
                  : 'Este punctajul plafonat echitabil și salvat în Cloud?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: isEn
                    ? 'Yes. Stage completions, Star Coins, Endless meters, Beat Vault CS quizzes, and On-Beat combos sync to Firestore Cloud and cap cleanly at 3,000 XP max.'
                    : 'Da! Progresul pe cele 6 nivele, monedele Star, distanța Endless, quiz-urile TIC și combinațiile pe beat se salvează în Cloud Firestore și au plafon echitabil de 3.000 XP.',
                },
              },
            ],
          },
        ],
      };
    } else if (arcadeGame === 'cyber_pulse_dash') {
      title = isEn
        ? 'Cyber Pulse Dash: Geometry Rhythm & Logic Game | ArkyEdu'
        : 'Cyber Pulse Dash: Joc Ritm & Porți Boolene | ArkyEdu';
      description = isEn
        ? 'Play Cyber Pulse Dash free in browser! 5 BPM-synced rhythm levels + Endless Hyperdrive, 4 morphing vehicles (Cube, Ship, Wave, UFO), Boolean Gates & Cloud Save.'
        : 'Joacă gratuit Cyber Pulse Dash! 5 nivele sincronizate BPM + Endless, 4 vehicule (Cub, Navă, Wave 45°, UFO), Porți Boolene în zbor, Checkpoints & Cloud Save!';
      hreflangRoUrl = `${BASE_URL}/arcade/cyber-pulse-dash/`;
      hreflangEnUrl = `${BASE_URL}/arcade/cyber-pulse-dash/en/`;
      hreflangXDefaultUrl = hreflangRoUrl;
      canonicalUrl = isEn ? hreflangEnUrl : hreflangRoUrl;
      hasPairedEnRoute = true;
      dynamicJsonLd = {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'VideoGame',
            '@id': `${canonicalUrl}#game`,
            name: 'Cyber Pulse Dash: Rhythm & Boolean Logic Runner',
            alternateName: [
              'Cyber Pulse Dash',
              'Geometry Dash Educational Browser Game ArkyEdu',
              'Joc Ritm Informatica ArkyEdu',
            ],
            url: canonicalUrl,
            description,
            image: `${BASE_URL}/assets/og-cyber-pulse-dash.jpg`,
            genre: ['Rhythm', 'Platformer', 'Educational', 'Arcade'],
            playMode: 'SinglePlayer',
            gamePlatform: ['Web Browser', 'Desktop', 'Mobile'],
            applicationCategory: 'GameApplication',
            operatingSystem: 'All',
            isAccessibleForFree: true,
            inLanguage: ['ro', 'en'],
            author: { '@type': 'Person', name: 'Gigi Bardan' },
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'RON' },
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: isEn ? 'Home' : 'Acasă', item: isEn ? `${BASE_URL}/en/` : `${BASE_URL}/` },
              { '@type': 'ListItem', position: 2, name: isEn ? 'Arcade (36 Games)' : 'Arcade (36 Jocuri)', item: isEn ? `${BASE_URL}/arcade/en/` : `${BASE_URL}/arcade/` },
              { '@type': 'ListItem', position: 3, name: 'Cyber Pulse Dash', item: canonicalUrl },
            ],
          },
          {
            '@type': 'FAQPage',
            mainEntity: [
              {
                '@type': 'Question',
                name: isEn
                  ? 'How does Cyber Pulse Dash combine Geometry Dash rhythm play with Computer Science?'
                  : 'Cum combină Cyber Pulse Dash ritmul Geometry Dash cu Informatica și TIC?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: isEn
                    ? 'Students race across 5 BPM-synced levels and Endless Hyperdrive morphing between Cube, Anti-Gravity Ship, 45° Wave, and UFO while picking TRUE/FALSE lanes at live Boolean & Binary gates to earn Overclock Shields and bonus Bits.'
                    : 'Elevii parcurg 5 nivele sincronizate BPM plus Endless Hyperdrive schimbând între Cub, Navă anti-gravitație, Wave 45° și UFO, alegând în zbor porțile TRUE/FALSE (binar și porți logice AND/OR/XOR) pentru Scuturi Overclock și Bits.'
                },
              },
              {
                '@type': 'Question',
                name: isEn
                  ? 'How do Practice Checkpoints and the fair 3,000 XP leaderboard cap work?'
                  : 'Cum funcționează Checkpoints de antrenament și plafonul echitabil de 3.000 XP?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: isEn
                    ? 'Practice Mode lets players drop manual or automatic Emerald Checkpoints to master hard segments, while Normal Mode completions, 15 Secret Coins, Boolean Gates, and Endless distance sync to Firestore Cloud capped fairly at 3,000 XP.'
                    : 'Modul Antrenament permite plasarea de Checkpoints pentru exersarea secțiunilor grele, iar completările în Modul Normal, cele 15 Monede Secrete, Porțile Boolene și distanța Endless se salvează în Cloud Firestore într-un plafon echitabil de 3.000 XP.'
                },
              },
            ],
          },
        ],
      };
    } else if (arcadeGame === 'nexus_defense_td') {
      title = isEn
        ? 'Nexus Defense TD: Cyber Tower Defense Game | ArkyEdu'
        : 'Nexus Defense TD: Joc Tower Defense Cyber & TIC | ArkyEdu';
      description = isEn
        ? 'Play Nexus Defense TD free in browser! Build 5 cyber turrets (Firewall, Cryo, Sniper, Regex, Quantum), stop Trojan & DDoS Bosses across 3 maps & Endless!'
        : 'Joacă gratuit Nexus Defense TD! Construiește 5 turele cyber (Laser, Cryo, Sniper, Regex, Quantum), oprește Troieni & Boși DDoS pe 3 hărți și Endless!';
      hreflangRoUrl = `${BASE_URL}/arcade/nexus-defense-td/`;
      hreflangEnUrl = `${BASE_URL}/arcade/nexus-defense-td/en/`;
      hreflangXDefaultUrl = hreflangRoUrl;
      canonicalUrl = isEn ? hreflangEnUrl : hreflangRoUrl;
      hasPairedEnRoute = true;
      dynamicJsonLd = {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'VideoGame',
            '@id': `${canonicalUrl}#game`,
            name: 'Nexus Defense TD: Cyber Tower Defense',
            alternateName: [
              'Nexus Defense TD',
              'Cyber Tower Defense ArkyEdu',
              'Roblox TDS Educational Browser Tower Defense',
            ],
            url: canonicalUrl,
            description,
            image: `${BASE_URL}/assets/og-nexus-defense-td.jpg`,
            genre: ['Tower Defense', 'Strategy', 'Educational', 'Cyber Defense'],
            playMode: 'SinglePlayer',
            gamePlatform: ['Web Browser', 'Desktop', 'Mobile'],
            applicationCategory: 'GameApplication',
            operatingSystem: 'All',
            isAccessibleForFree: true,
            inLanguage: ['ro', 'en'],
            author: { '@type': 'Person', name: 'Gigi Bardan' },
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'RON' },
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: isEn ? 'Home' : 'Acasă', item: isEn ? `${BASE_URL}/en/` : `${BASE_URL}/` },
              { '@type': 'ListItem', position: 2, name: isEn ? 'Arcade (34 Games)' : 'Arcade (34 Jocuri)', item: isEn ? `${BASE_URL}/arcade/en/` : `${BASE_URL}/arcade/` },
              { '@type': 'ListItem', position: 3, name: 'Nexus Defense TD', item: canonicalUrl },
            ],
          },
          {
            '@type': 'FAQPage',
            mainEntity: [
              {
                '@type': 'Question',
                name: isEn
                  ? 'How does Nexus Defense TD teach cybersecurity and Computer Science?'
                  : 'Cum predă Nexus Defense TD securitatea cibernetică și informatica?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: isEn
                    ? 'Players deploy 5 upgradable turrets representing real CS defense layers (Firewall Laser TCP/IP filtering, Cryo Rate-Limiting & Stealth Reveal, Antivirus Heuristic Sniper, Regex Pattern Trap, and Post-Quantum Beam) against Worms, Trojans, Ransomware Tanks, and DDoS Bosses across 3 maps + Endless waves.'
                    : 'Elevii amplasează și modernizează 5 turele inspirate din securitatea rețelelor (Firewall Laser, Cryo-Cooler anti-flood și detecție Stealth, Antivirus Sniper, Regex Trap și Quantum Beam) împotriva Viermilor, Troienilor, Tancurilor Ransomware și Boșilor DDoS pe 3 hărți și mod Endless.'
                },
              },
              {
                '@type': 'Question',
                name: isEn
                  ? 'How does Cloud Save & the fair 3,000 XP cap work?'
                  : 'Cum funcționează salvarea Cloud și plafonul echitabil de 3.000 XP?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: isEn
                    ? 'Wave records, cleared maps, Endless waves, defeated Bosses, and Tactical Audit quizzes save automatically to Firestore when signed in, and Rank XP scales fairly across mastery milestones up to a 3,000 XP cap matching all 34 Arcade games.'
                    : 'Recordurile pe valuri, cele 3 hărți cucerite, valurile Endless, Boșii învinși și auditurile TIC se salvează în Firestore Cloud, iar scorul de clasament este echitabil și plafonat la 3.000 XP față de toate cele 34 jocuri Arcade.'
                },
              },
            ],
          },
        ],
      };
    } else if (arcadeGame === 'doomsday_protocol') {
      title = isEn
        ? 'Doomsday Protocol: Multiverse Compute Clicker | ArkyEdu'
        : 'Doomsday Protocol: Joc Clicker Multivers & Cyber | ArkyEdu';
      description = isEn
        ? 'Play Doomsday Protocol free in browser! Scale Quantum Compute FLOPS, patch Multiverse Firewall breaches, fight 60s Bosses via Linux commands & unlock Cloud Save.'
        : 'Joacă gratuit Doomsday Protocol! Crește puterea FLOPS, închide breșe Firewall, înfruntă Boși Doomsday cu comenzi Linux & puzzle Binar, cu Armură & Cloud Save!';
      hreflangRoUrl = `${BASE_URL}/arcade/doomsday-protocol/`;
      hreflangEnUrl = `${BASE_URL}/arcade/doomsday-protocol/en/`;
      hreflangXDefaultUrl = hreflangRoUrl;
      canonicalUrl = isEn ? hreflangEnUrl : hreflangRoUrl;
      hasPairedEnRoute = true;
      dynamicJsonLd = {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'VideoGame',
            '@id': `${canonicalUrl}#game`,
            name: 'Doomsday Protocol: Multiverse Core Clicker',
            alternateName: [
              'Doomsday Protocol Clicker',
              'Multiverse Compute & Cyber Defense Clicker ArkyEdu',
              'Avengers Doomsday Inspired CS Clicker',
            ],
            url: canonicalUrl,
            description,
            image: `${BASE_URL}/assets/og-doomsday-protocol.jpg`,
            genre: ['Clicker', 'Idle Strategy', 'Educational', 'Cyber Defense'],
            playMode: 'SinglePlayer',
            gamePlatform: ['Web Browser', 'Desktop', 'Mobile'],
            applicationCategory: 'GameApplication',
            operatingSystem: 'All',
            isAccessibleForFree: true,
            inLanguage: ['ro', 'en'],
            author: { '@type': 'Person', name: 'Gigi Bardan' },
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'RON' },
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: isEn ? 'Home' : 'Acasă', item: isEn ? `${BASE_URL}/en/` : `${BASE_URL}/` },
              { '@type': 'ListItem', position: 2, name: isEn ? 'Arcade (34 Games)' : 'Arcade (34 Jocuri)', item: isEn ? `${BASE_URL}/arcade/en/` : `${BASE_URL}/arcade/` },
              { '@type': 'ListItem', position: 3, name: 'Doomsday Protocol: Multiverse Core', item: canonicalUrl },
            ],
          },
          {
            '@type': 'FAQPage',
            mainEntity: [
              {
                '@type': 'Question',
                name: isEn
                  ? 'How does Doomsday Protocol combine clicker strategy with Computer Science?'
                  : 'Cum combină Doomsday Protocol jocul clicker cu informatica și TIC?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: isEn
                    ? 'Students scale Hardware, Autonomous Bots & 6G Cloud FLOPS, upgrade Armor via Sorting, Binary Search, Machine Learning & Cryptography, solve 4/5-bit Binary & Boolean Logic Overheats, and execute real Linux Terminal commands against 60s Bosses.'
                    : 'Elevii construiesc unități Hardware/Boți/Cloud, modernizează Armura prin Algoritmi de Sortare, Căutare Binară, Machine Learning și Criptografie, rezolvă puzzle-uri Binare & Porți Logice la Overheat și rulează comenzi Linux pe Boși.',
                },
              },
              {
                '@type': 'Question',
                name: isEn
                  ? 'Is Leaderboard XP fair compared to trillions of in-game FLOPS?'
                  : 'De ce este scorul pe clasament echitabil față de trilioanele de FLOPS din joc?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: isEn
                    ? 'In-game FLOPS grow rapidly into billions and trillions for exciting progression, while global Rank XP scales logarithmically across Sectors, Bosses, Logic Puzzles, Terminal Strikes, and Multiverse Resets up to a fair 3,000 XP cap.'
                    : 'Puterea FLOPS crește la miliarde și trilioane în interiorul jocului pentru adrenalină, însă punctajul din clasamentul ArkyEdu are plafon echitabil de 3.000 XP calculat din Sectoare, Boși, Puzzle-uri și Prestige.',
                },
              },
            ],
          },
        ],
      };
    } else if (arcadeGame === 'vice_leonida_clicker') {
      title = isEn
        ? 'Vice Leonida Clicker: GTA 6 Cyber Syndicate Game | ArkyEdu'
        : 'Vice Leonida Clicker: Joc GTA 6 Cyber Syndicate | ArkyEdu';
      description = isEn
        ? 'Play Vice Leonida: Cyber Syndicate Clicker free in browser! Conquer 12 GTA 6 districts with Lucia & Jason, GPU botnets, VCPD Heat, Prestige & fair Cloud Save.'
        : 'Joacă gratuit Vice Leonida: Cyber Syndicate Clicker! Cucerește 12 districte GTA 6 cu Lucia & Jason, botnet GPU, VCPD Heat, Prestige, Cloud Save & XP echitabil.';
      hreflangRoUrl = `${BASE_URL}/arcade/vice-leonida-clicker/`;
      hreflangEnUrl = `${BASE_URL}/arcade/vice-leonida-clicker/en/`;
      hreflangXDefaultUrl = hreflangRoUrl;
      canonicalUrl = isEn ? hreflangEnUrl : hreflangRoUrl;
      hasPairedEnRoute = true;
      dynamicJsonLd = {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'VideoGame',
            '@id': `${canonicalUrl}#game`,
            name: 'Vice Leonida: Cyber Syndicate Clicker',
            alternateName: [
              'Vice Leonida Clicker GTA 6',
              'GTA 6 Cyber Syndicate Clicker ArkyEdu',
              'Vice Leonida Idle Tech Tycoon',
            ],
            url: canonicalUrl,
            description,
            image: `${BASE_URL}/assets/og-vice-leonida-clicker.jpg`,
            genre: ['Clicker', 'Incremental Strategy', 'Educational', 'Cyberpunk Tycoon'],
            playMode: 'SinglePlayer',
            gamePlatform: ['Web Browser', 'Desktop', 'Mobile'],
            applicationCategory: 'GameApplication',
            operatingSystem: 'All',
            isAccessibleForFree: true,
            inLanguage: ['ro', 'en'],
            author: { '@type': 'Person', name: 'Gigi Bardan' },
            character: [
              { '@type': 'Person', name: 'Lucia Caminos' },
              { '@type': 'Person', name: 'Jason Duval' },
              { '@type': 'Person', name: 'Cal Hampton' },
              { '@type': 'Person', name: 'Boobie Ike' },
              { '@type': 'Person', name: "Dre'Quan Priest" },
              { '@type': 'Person', name: 'Raul Bautista' },
            ],
            gameLocation: {
              '@type': 'Place',
              name: 'State of Leonida (Ocean Beach, Vice Beach, Leonida Keys, Grassrivers, Port Gellhorn, Ambrosia, Mount Kalaga, Vice City, Leonida Quantum Citadel)',
            },
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'RON' },
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: isEn ? 'Home' : 'Acasă', item: isEn ? `${BASE_URL}/en/` : `${BASE_URL}/` },
              { '@type': 'ListItem', position: 2, name: isEn ? 'Arcade (34 Games)' : 'Arcade (34 Jocuri)', item: isEn ? `${BASE_URL}/arcade/en/` : `${BASE_URL}/arcade/` },
              { '@type': 'ListItem', position: 3, name: 'Vice Leonida: Cyber Syndicate Clicker', item: canonicalUrl },
            ],
          },
          {
            '@type': 'FAQPage',
            mainEntity: [
              {
                '@type': 'Question',
                name: isEn
                  ? 'How does Cloud Save work in Vice Leonida: Cyber Syndicate Clicker?'
                  : 'Cum funcționează salvarea în Cloud în Vice Leonida: Cyber Syndicate Clicker?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: isEn
                    ? 'When signed into a student account, your 12-district progress, botnet rigs, crew levels, vehicles, Prestige perks, and offline earnings sync automatically to Firestore Cloud every 18 seconds and on major purchases.'
                    : 'Dacă ești conectat cu contul de elev, progresul pe cele 12 districte, rig-urile Botnet, echipajul Lucia & Jason, vehiculele, perk-urile Prestige și câștigul offline se salvează automat în Firestore Cloud.',
                },
              },
              {
                '@type': 'Question',
                name: isEn
                  ? 'Why is the leaderboard XP capped fairly compared to in-game ViceCredits?'
                  : 'De ce este echitabil scorul din clasament față de milioanele de ViceCredits din joc?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: isEn
                    ? 'In-game ViceCredits scale into trillions for addictive clicker progression, while ArkyEdu Rank XP uses a balanced milestone score capped at 3,000 XP so clicker players compete fairly alongside all 34 Arcade games.'
                    : 'Creditele $V din joc urcă până la trilioane pentru o progresie captivantă, însă XP-ul oficial pentru clasament este calculat logaritmic din districte, boși, hack-uri ICT și Prestige (maxim 3.000 XP) ca să fie 100% echitabil.',
                },
              },
              {
                '@type': 'Question',
                name: isEn
                  ? 'What ICT and coding skills do students practice while playing?'
                  : 'Ce noțiuni de TIC și programare exersează elevii în timp ce se joacă?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: isEn
                    ? 'Breaking VCPD Cyber-Heat raids and Terminal Breaches teaches 4-bit binary conversion, XOR logic gates, HTTPS port 443, anti-phishing URL detection, C++ modulo & loops, SQL WHERE filters, Arduino pinMode, and RAM vs NVMe storage.'
                    : 'Evenimentele VCPD Counter-Hack și Terminal Breaches antrenează conversii binare pe 4 biți, porți logice XOR, portul HTTPS 443, detecția linkurilor phishing, C++ modulo/bucle, interogări SQL WHERE, Arduino și hardware RAM/SSD.',
                },
              },
            ],
          },
        ],
      };
    } else if (arcadeGame === 'vice_leonida') {
      title = isEn
        ? 'Vice Leonida VI: Cyber Runner – GTA 6 Tech Arcade Game | ArkyEdu'
        : 'Vice Leonida VI: Cyber Runner – Joc Arcade GTA 6 TIC | ArkyEdu';
      description = isEn
        ? 'Play Vice Leonida VI: Cyber Runner free in browser! Swap Lucia Caminos & Jason Duval across Vice Beach, Venetian Causeway, Port Gellhorn & Grassrivers Airboat.'
        : 'Joacă gratuit Vice Leonida VI: Cyber Runner, joc arcade inspirat din GTA 6 cu Lucia Caminos & Jason Duval, 4 sectoare din Leonida, Airboat și hack-uri binare TIC.';
      hreflangRoUrl = `${BASE_URL}/arcade/vice-leonida-gta6/`;
      hreflangEnUrl = `${BASE_URL}/arcade/vice-leonida-gta6/en/`;
      hreflangXDefaultUrl = hreflangRoUrl;
      canonicalUrl = isEn ? hreflangEnUrl : hreflangRoUrl;
      hasPairedEnRoute = true;
      dynamicJsonLd = {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'VideoGame',
            name: 'Vice Leonida VI: Cyber Runner',
            alternateName: ['Vice Leonida GTA 6 Tech Arcade', 'GTA 6 Leonida Educational Runner'],
            url: canonicalUrl,
            description,
            image: `${BASE_URL}/assets/leonida-hero.jpg`,
            genre: ['Arcade', 'Educational', 'Cyberpunk Racing'],
            gamePlatform: ['Web Browser', 'Desktop', 'Mobile'],
            applicationCategory: 'Game',
            operatingSystem: 'All',
            isAccessibleForFree: true,
            inLanguage: ['ro', 'en'],
            character: [
              { '@type': 'Person', name: 'Lucia Caminos' },
              { '@type': 'Person', name: 'Jason Duval' },
            ],
            gameLocation: {
              '@type': 'Place',
              name: 'State of Leonida (Vice Beach, Venetian Causeway, Port Gellhorn, Grassrivers)',
            },
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'RON' },
          },
          {
            '@type': 'FAQPage',
            mainEntity: [
              {
                '@type': 'Question',
                name: isEn ? 'How do you play Vice Leonida VI: Cyber Runner?' : 'Cum se joacă Vice Leonida VI: Cyber Runner (stil GTA 6)?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: isEn
                    ? 'Drive across 4 State of Leonida sectors, swap live between Lucia Caminos (Nitro & Data Shards) and Jason Duval (Steering & Kinetic Shield) with Q, trigger EMP with E, morph into a Cyber Airboat in Grassrivers, and solve 4-bit binary & ICT vault breaches.'
                    : 'Traversezi 4 sectoare din Leonida (Vice Beach, Venetian Causeway, Port Gellhorn, Grassrivers Airboat), schimbi live între Lucia Caminos și Jason Duval cu Q, folosești Nitro și EMP (E) și rezolvi hack-uri binare pe 4 biți și întrebări TIC.',
                },
              },
            ],
          },
        ],
      };
    } else {
      title = isEn
        ? 'ICT Educational Arcade: 38 Quiz, Doomsday, TD & Retro Games | ArkyEdu'
        : 'Arcade TIC: 38 Jocuri Milionarul, Doomsday, TD & Retro | ArkyEdu';
      description = isEn
        ? 'Play 38 free educational quiz, multiverse RPG, rhythm, tower defense & retro games: Tech Millionaire (What Is X?), Battleworld: Doomsday Incursion, Cyber Dash: Beat Wave, Nexus Defense TD & Pac-Man.'
        : '38 mini-jocuri arcade gratuite pentru educație digitală: Milionarul TIC (Ce este X?), Battleworld: Doomsday Incursion, Cyber Dash: Beat Wave, Nexus Defense TD, Doomsday Protocol & PC Builder.';
      hreflangRoUrl = `${BASE_URL}/arcade/`;
      hreflangEnUrl = `${BASE_URL}/arcade/en/`;
      hreflangXDefaultUrl = hreflangRoUrl;
      canonicalUrl = isEn ? hreflangEnUrl : hreflangRoUrl;
      hasPairedEnRoute = true;
      dynamicJsonLd = {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: title,
        description,
        url: canonicalUrl,
        image: `${BASE_URL}/assets/og-arcade-duel.jpg`,
        inLanguage: isEn ? 'en' : 'ro',
      };
    }
  } else if (view === 'duel') {
    if (duelMode === 'real_or_ai_duel') {
      title = isEn
        ? 'Real or AI? 1v1: Forensic Media Duel & Bot | ArkyEdu'
        : 'Real sau AI? 1v1: Duelul Forensic Live & Bot | ArkyEdu';
      description = isEn
        ? 'Play Real or AI? 1v1 free! Challenge classmates or Cyber-Bots on 10 shared cases with +75 First-Strike, EMP sabotages & C2PA checks.'
        : 'Joacă Real sau AI? 1v1 gratis! 10 probe comune live sau vs Cyber-Bot cu +75 First-Strike, sabotaje EMP, Firewall & scor echitabil.';
      hreflangRoUrl = `${BASE_URL}/duel/real-sau-ai-1v1/`;
      hreflangEnUrl = `${BASE_URL}/duel/real-sau-ai-1v1/en/`;
      hreflangXDefaultUrl = hreflangRoUrl;
      canonicalUrl = isEn ? hreflangEnUrl : hreflangRoUrl;
      hasPairedEnRoute = true;
      dynamicJsonLd = {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'VideoGame',
            name: isEn ? 'Real or AI? 1v1: Forensic Media Duel' : 'Real sau AI? 1v1: Duelul Forensic',
            url: canonicalUrl,
            description,
            image: `${BASE_URL}/assets/og-real-or-ai-duel.jpg`,
            genre: ['Multiplayer 1v1', 'Educational', 'Cybersecurity', 'Quiz'],
            playMode: ['MultiPlayer', 'SinglePlayer'],
            gamePlatform: ['Web Browser', 'Desktop', 'Mobile'],
            applicationCategory: 'Game',
            operatingSystem: 'All',
            isAccessibleForFree: true,
            inLanguage: ['ro', 'en'],
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'RON' },
          },
          {
            '@type': 'Quiz',
            name: isEn
              ? '10-Case Real or AI? 1v1 Forensic Verification Duel'
              : 'Duel Forensic 1v1 de 10 Probe Real sau AI?',
            about: ['Deepfake Detection', 'C2PA Content Credentials', 'SynthID', 'EU AI Act Article 50', 'Phishing Safety'],
            educationalLevel: 'Grades 5-8',
            inLanguage: ['ro', 'en'],
            isAccessibleForFree: true,
            numberOfQuestions: 10,
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: isEn ? 'Home' : 'Acasă', item: isEn ? `${BASE_URL}/en/` : `${BASE_URL}/` },
              { '@type': 'ListItem', position: 2, name: isEn ? 'Duel 1v1' : 'Duel 1v1', item: isEn ? `${BASE_URL}/duel/en/` : `${BASE_URL}/duel/` },
              { '@type': 'ListItem', position: 3, name: isEn ? 'Real or AI? 1v1' : 'Real sau AI? 1v1', item: canonicalUrl },
            ],
          },
          {
            '@type': 'FAQPage',
            mainEntity: [
              {
                '@type': 'Question',
                name: isEn
                  ? 'How does Real or AI? 1v1 ensure fair scoring against classmates or bots?'
                  : 'Cum garantează Real sau AI? 1v1 un punctaj echitabil contra colegilor sau Cyber-Botului?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: isEn
                    ? 'Both players receive the exact same 10-case forensic deck (4 Tier 1, 3 Tier 2, 3 Tier 3, at least 2 visual cases). Tie-breakers compare Score, Accuracy, and average response time, while leaderboard XP is capped at 1,000 XP per duel.'
                    : 'Ambii jucători primesc exact același set de 10 probe comune (4 Tier 1, 3 Tier 2, 3 Tier 3, minim 2 vizuale). Departajarea compară Scorul, Acuratețea și timpul mediu, iar XP-ul oficial este plafonat la 1.000 XP pe duel.',
                },
              },
            ],
          },
        ],
      };
    } else if (duelMode === 'what_is_millionaire_duel') {
      title = isEn
        ? 'Tech Millionaire 1v1: "What Is X?" Live Quiz Duel & AI Bot | ArkyEdu'
        : 'Milionarul TIC 1v1: Duelul Răspunsurilor „Ce este X?” Live & AI Bot | ArkyEdu';
      description = isEn
        ? 'Play Tech Millionaire 1v1 live! Compete head-to-head on 12 shared "What is an Algorithm / IP / DNS / IoT / LLM?" questions with First-Strike bonuses, Blitz -4s, Static Blur & clear explanations.'
        : 'Joacă Milionarul TIC 1v1 live! Duel 1v1 pe același set de 12 întrebări „Ce este un algoritm / IP / DNS / IoT / LLM?” cu bonus First-Strike, Blitz -4s, Static Blur & explicații simple!';
      hreflangRoUrl = `${BASE_URL}/duel/ce-este-milionar-tic-1v1/`;
      hreflangEnUrl = `${BASE_URL}/duel/ce-este-milionar-tic-1v1/en/`;
      hreflangXDefaultUrl = hreflangRoUrl;
      canonicalUrl = isEn ? hreflangEnUrl : hreflangRoUrl;
      hasPairedEnRoute = true;
      dynamicJsonLd = {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'VideoGame',
            name: isEn ? 'Tech Millionaire 1v1: Rapid Duel' : 'Milionarul TIC 1v1: Duelul Răspunsurilor',
            url: canonicalUrl,
            description,
            image: `${BASE_URL}/assets/og-what-is-millionaire-duel.jpg`,
            genre: ['Multiplayer 1v1', 'Quiz', 'Trivia', 'Educational'],
            playMode: ['MultiPlayer', 'SinglePlayer'],
            gamePlatform: ['Web Browser', 'Desktop', 'Mobile'],
            applicationCategory: 'Game',
            operatingSystem: 'All',
            isAccessibleForFree: true,
            inLanguage: ['ro', 'en'],
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'RON' },
          },
          {
            '@type': 'Quiz',
            name: isEn ? '12-Round "What Is X?" 1v1 Speed Quiz' : 'Duel 1v1 de 12 Runde „Ce este X?” în TIC și Informatică',
            about: ['Algorithms', 'IP Address & DNS', 'IoT', 'Cybersecurity', 'Artificial Intelligence'],
            educationalLevel: 'Grades 5-8',
            inLanguage: ['ro', 'en'],
            isAccessibleForFree: true,
            numberOfQuestions: 12,
          },
          {
            '@type': 'FAQPage',
            mainEntity: [
              {
                '@type': 'Question',
                name: isEn ? 'How does Tech Millionaire 1v1 work with friends or Cyber-Bot?' : 'Cum funcționează Milionarul TIC 1v1 contra unui coleg sau contra Cyber-Bot?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: isEn
                    ? 'Both players receive the exact same randomized 12-question deck (Tier 1 to Tier 3). Answer first to claim +50 First-Strike bonus, push the Tug-of-War meter, launch Blitz -4s, Static Blur, or Mix A–D sabotages, and review a clear explanation after every round.'
                    : 'Ambii jucători primesc exact același set aleatoriu de 12 întrebări „Ce este X?” (Tier 1–3). Răspunde primul pentru +50 First-Strike, trage bara Tug-of-War, lansează Blitz -4s, Static Blur sau Mix A–D și citește explicația simplă după fiecare rundă.',
                },
              },
            ],
          },
        ],
      };
    } else if (duelMode === 'vice_leonida_duel') {
      title = isEn
        ? 'Vice Leonida 1v1: GTA 6 Cyber-Heist Live Showdown | ArkyEdu'
        : 'Vice Leonida 1v1: Duel GTA 6 Cyber-Heist Live & AI Bot | ArkyEdu';
      description = isEn
        ? 'Compete 1v1 in Vice Leonida Cyber-Heist Showdown! Race to 2,500 Vault Points with Lucia & Jason, hit ICT Boost Gates, and launch live cyber sabotages.'
        : 'Duel multiplayer 1v1 inspirat din GTA 6! Întrece-te până la 2.500 puncte Vault în Vice Beach cu Boost Gates TIC și sabotaje live: Drone 3★, Glitch și Firewall Lock.';
      hreflangRoUrl = `${BASE_URL}/duel/vice-leonida-1v1/`;
      hreflangEnUrl = `${BASE_URL}/duel/vice-leonida-1v1/en/`;
      hreflangXDefaultUrl = hreflangRoUrl;
      canonicalUrl = isEn ? hreflangEnUrl : hreflangRoUrl;
      hasPairedEnRoute = true;
      dynamicJsonLd = {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'VideoGame',
            name: 'Vice Leonida 1v1: Cyber-Heist Showdown',
            url: canonicalUrl,
            description,
            image: `${BASE_URL}/assets/leonida-hero.jpg`,
            genre: ['Multiplayer 1v1', 'Arcade Racing', 'Educational'],
            playMode: ['MultiPlayer', 'SinglePlayer'],
            gamePlatform: ['Web Browser', 'Desktop', 'Mobile'],
            applicationCategory: 'Game',
            operatingSystem: 'All',
            isAccessibleForFree: true,
            inLanguage: ['ro', 'en'],
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'RON' },
          },
          {
            '@type': 'FAQPage',
            mainEntity: [
              {
                '@type': 'Question',
                name: isEn ? 'Can I play Vice Leonida 1v1 against friends or AI Bot?' : 'Pot juca Vice Leonida 1v1 contra unui coleg sau contra AI Bot?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: isEn
                    ? 'Yes! Create a 4-character live Firestore room to race a friend in real time, or select Cyber-Bot Leonida AI for instant solo 1v1 practice.'
                    : 'Da! Poți crea o cameră live cu cod din 4 caractere pentru duel în timp real cu un coleg sau poți alege antrenament instant contra Cyber-Bot Leonida AI.',
                },
              },
            ],
          },
        ],
      };
    } else {
      title = isEn
        ? '1v1 Live Tech & Coding Duels Arena (22+ Modes) | ArkyEdu'
        : 'Arena Dueluri TIC 1v1 Live: 22+ Competiții Coding | ArkyEdu';
      description = isEn
        ? 'Compete live 1v1 in Tech Millionaire 1v1 (What Is X?), Vice Leonida 1v1 (GTA 6), Cyber Battleship, File-Drop Attack Tetris, System Sabotage, C++ Code Racer & Binary Clash.'
        : 'Confruntări live 1v1 pentru elevi: Milionarul TIC 1v1 (Ce este X?), Vice Leonida 1v1 (GTA 6), Cyber Battleship, File-Drop Attack, System Sabotage, C++ Code Racer & Binary Clash.';
      hreflangRoUrl = `${BASE_URL}/duel/`;
      hreflangEnUrl = `${BASE_URL}/duel/en/`;
      hreflangXDefaultUrl = hreflangRoUrl;
      canonicalUrl = isEn ? hreflangEnUrl : hreflangRoUrl;
      hasPairedEnRoute = true;
      dynamicJsonLd = {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: title,
        description,
        url: canonicalUrl,
        image: `${BASE_URL}/assets/og-arcade-duel.jpg`,
        inLanguage: isEn ? 'en' : 'ro',
      };
    }
  } else if (view === 'city') {
    title = isEn
      ? 'ArkyEdu Smart City: Interactive Arduino IoT & Robotics Lab | ArkyEdu'
      : 'ArkyEdu Smart City: Laborator IoT & Robotică Arduino | ArkyEdu';
    description = isEn
      ? 'Interactive Smart City & IoT robotics lab: PWM smart lighting, ultrasonic barriers, MQ-2 gas alerts, and Arduino Uno sensors in your browser.'
      : 'Simulator interactiv Smart City IoT pentru gimnaziu: iluminat PWM, senzori ultrasonici HC-SR04, alarmă gaz MQ-2 și microcontroller Arduino Uno.';
    hreflangRoUrl = `${BASE_URL}/oras/`;
    hreflangEnUrl = `${BASE_URL}/oras/en/`;
    hreflangXDefaultUrl = hreflangRoUrl;
    canonicalUrl = isEn ? hreflangEnUrl : hreflangRoUrl;
    hasPairedEnRoute = true;
  } else if (view === 'blog') {
    const { findBlogArticleBySlug, getBlogCategoryOgImage } = await import('../data/blog');
    if (requestToken !== activeSeoRequestToken) return;
    const article = findBlogArticleBySlug(blogSlug);
    hasPairedEnRoute = true;
    if (article) {
      const content = isEn ? article.en : article.ro;
      title = content.metaTitle;
      description = content.metaDescription.slice(0, 158);
      hreflangRoUrl = `${BASE_URL}/blog/${article.ro.slug}/`;
      hreflangEnUrl = `${BASE_URL}/blog/en/${article.en.slug}/`;
      hreflangXDefaultUrl = hreflangRoUrl;
      canonicalUrl = isEn ? hreflangEnUrl : hreflangRoUrl;
      blogArticleSocialImage = article.ogImage
        ? `${BASE_URL}${article.ogImage.startsWith('/') ? article.ogImage : `/${article.ogImage}`}`
        : getBlogCategoryOgImage(article.category, true);
      dynamicJsonLd = {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'BlogPosting',
            '@id': `${canonicalUrl}#article`,
            headline: content.title,
            description: content.metaDescription,
            keywords: content.keywords,
            articleSection: content.categoryLabel,
            inLanguage: isEn ? 'en' : 'ro',
            datePublished: article.publishedAt,
            dateModified: article.updatedAt,
            isAccessibleForFree: true,
            mainEntityOfPage: canonicalUrl,
            image: {
              '@type': 'ImageObject',
              url: blogArticleSocialImage,
              width: 1376,
              height: 768,
            },
          },
          {
            '@type': 'FAQPage',
            mainEntity: content.faqs.map((f) => ({
              '@type': 'Question',
              name: f.question,
              acceptedAnswer: { '@type': 'Answer', text: f.answer },
            })),
          },
        ],
      };
    } else {
      title = isEn
        ? 'ICT, Coding & Tech Guides Blog (Grades 5–8) | ArkyEdu'
        : 'Blog & Ghiduri TIC Gimnaziu: C++, Excel, AI & Siguranță Online | ArkyEdu';
      description = isEn
        ? 'Practical bilingual guides for middle school students, parents, and ICT teachers: C++ troubleshooting, Excel formulas, AI study habits, and online safety.'
        : 'Articole și ghiduri practice de TIC pentru clasele V–VIII: rezolvare erori C++, formule Excel, AI & ChatGPT la școală și siguranță online pe Roblox, TikTok și Discord.';
      hreflangRoUrl = `${BASE_URL}/blog/`;
      hreflangEnUrl = `${BASE_URL}/blog/en/`;
      hreflangXDefaultUrl = hreflangRoUrl;
      canonicalUrl = isEn ? hreflangEnUrl : hreflangRoUrl;
    }
  } else if (view === 'glossary') {
    const { findGlossaryTermBySlug } = await import('../data/glossary');
    if (requestToken !== activeSeoRequestToken) return;
    const found = findGlossaryTermBySlug(glossarySlug).term;
    hasPairedEnRoute = true;
    if (found) {
      const c = isEn ? found.en : found.ro;
      title = isEn ? `${c.term} – Definition & Examples | ArkyEdu Glossary` : `${c.term} – Definiție, Exemplu & Teste | Glosar ArkyEdu`;
      description = c.shortAnswer.slice(0, 158);
      hreflangRoUrl = `${BASE_URL}/glosar/${found.ro.slug}/`;
      hreflangEnUrl = `${BASE_URL}/glosar/en/${found.en.slug}/`;
      hreflangXDefaultUrl = hreflangRoUrl;
      canonicalUrl = isEn ? hreflangEnUrl : hreflangRoUrl;
    } else {
      title = isEn
        ? 'Bilingual ICT & Computer Science Glossary (Grades 5–8) | ArkyEdu'
        : 'Glosar Bilingv Informatică & TIC (Clasele V–VIII) | ArkyEdu';
      description = isEn
        ? '44 essential middle-school CS & ICT terms explained clearly: CPU, RAM, C++ modulo %, Excel IF, Phishing 2FA, Arduino millis() & AI prompting.'
        : '44 de termeni esențiali de Informatică și TIC explicați clar pentru gimnaziu: CPU, RAM, modulo %, Excel IF, Phishing 2FA, Arduino millis() și AI.';
      hreflangRoUrl = `${BASE_URL}/glosar/`;
      hreflangEnUrl = `${BASE_URL}/glosar/en/`;
      hreflangXDefaultUrl = hreflangRoUrl;
      canonicalUrl = isEn ? hreflangEnUrl : hreflangRoUrl;
    }
  } else if (view === 'fise') {
    const { findWorksheetBySlug } = await import('../data/worksheets');
    if (requestToken !== activeSeoRequestToken) return;
    const foundWs = findWorksheetBySlug(worksheetSlug).worksheet;
    hasPairedEnRoute = true;
    if (foundWs) {
      const wLoc = isEn ? foundWs.en : foundWs.ro;
      title = wLoc.metaTitle;
      description = wLoc.metaDescription.slice(0, 158);
      hreflangRoUrl = `${BASE_URL}/fise/${foundWs.ro.slug}/`;
      hreflangEnUrl = `${BASE_URL}/fise/en/${foundWs.en.slug}/`;
      hreflangXDefaultUrl = hreflangRoUrl;
      canonicalUrl = isEn ? hreflangEnUrl : hreflangRoUrl;
      dynamicJsonLd = {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': ['LearningResource', 'Quiz'],
            name: wLoc.title,
            description: wLoc.directAnswerSummary,
            url: canonicalUrl,
            image: `${BASE_URL}/assets/og-worksheets.jpg`,
            inLanguage: isEn ? 'en' : 'ro',
            isAccessibleForFree: true,
            educationalLevel: isEn ? `Grade ${foundWs.grade}` : `Clasa a ${foundWs.grade}-a`,
            learningResourceType: foundWs.kind,
            timeRequired: `PT${foundWs.estimatedMinutes}M`,
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'RON' },
          },
          ...(foundWs.faqs.length > 0
            ? [
                {
                  '@type': 'FAQPage',
                  mainEntity: foundWs.faqs.map((f) => ({
                    '@type': 'Question',
                    name: isEn ? f.qEn : f.qRo,
                    acceptedAnswer: { '@type': 'Answer', text: isEn ? f.aEn : f.aRo },
                  })),
                },
              ]
            : []),
        ],
      };
    } else {
      title = isEn
        ? 'ICT Worksheets, Graded Exams (1–10) & C++ Olympiad Bank | ArkyEdu'
        : 'Fișe de Lucru, Teste cu Barem 1–10 & Subiecte OJI TIC (V–VIII) | ArkyEdu';
      description = isEn
        ? '16 printable A4 and interactive ICT & C++ worksheets, graded exams with 100-point rubrics, Scratch, Excel & Arduino IoT project sheets for Grades 5–8.'
        : '16 fișe de lucru și teste cu barem oficial 1–10 (100p) pentru clasele V–VIII: C++, Scratch, Excel, Word, HTML5, Securitate & Arduino Smart City. Tipărire A4 gratuită.';
      hreflangRoUrl = `${BASE_URL}/fise/`;
      hreflangEnUrl = `${BASE_URL}/fise/en/`;
      hreflangXDefaultUrl = hreflangRoUrl;
      canonicalUrl = isEn ? hreflangEnUrl : hreflangRoUrl;
      dynamicJsonLd = {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: title,
        description,
        url: canonicalUrl,
        image: `${BASE_URL}/assets/og-worksheets.jpg`,
        inLanguage: ['ro', 'en'],
      };
    }
  } else if (view === 'sandbox') {
    if (sandboxTab === 'sql') {
      title = isEn
        ? 'SQL Relational Database Playground & Pipeline Visualizer | ArkyEdu'
        : 'Simulator SQL & Baze de Date Relaționale cu Pipeline Vizual | ArkyEdu';
      description = isEn
        ? 'Free browser SQL playground with 2 relational schemas, ER PK/FK explorer, step-by-step execution pipeline (FROM -> JOIN -> WHERE -> GROUP BY -> SELECT) & 6 challenges.'
        : 'Laborator SQL gratuit în browser: 2 baze relaționale cu PK/FK, INNER/LEFT JOIN, GROUP BY, HAVING, Inspector Pipeline pas-cu-pas, alertă SQL Injection și 6 misiuni.';
      hreflangRoUrl = `${BASE_URL}/sandbox/sql/`;
      hreflangEnUrl = `${BASE_URL}/sandbox/sql/en/`;
      hreflangXDefaultUrl = hreflangRoUrl;
      canonicalUrl = isEn ? hreflangEnUrl : hreflangRoUrl;
      hasPairedEnRoute = true;
      dynamicJsonLd = {
        '@context': 'https://schema.org',
        '@type': ['SoftwareApplication', 'LearningResource'],
        name: isEn ? 'ArkyEdu SQL Database Playground' : 'Simulator Baze de Date SQL ArkyEdu',
        url: canonicalUrl,
        description,
        image: `${BASE_URL}/assets/og-sql-sandbox.jpg`,
        applicationCategory: 'EducationalApplication',
        operatingSystem: 'Web Browser',
        isAccessibleForFree: true,
        inLanguage: ['ro', 'en'],
        offers: { '@type': 'Offer', price: '0', priceCurrency: isEn ? 'USD' : 'RON' },
      };
    } else if (sandboxTab === 'excel') {
      title = isEn
        ? 'Excel Formula Sandbox, Dependency Tracer & Live Charts | ArkyEdu'
        : 'Simulator Excel Live cu Formule, F4 ($A$1), Trasor & Grafice | ArkyEdu';
      description = isEn
        ? 'Interactive browser spreadsheet simulator with 35+ Excel formulas (SUM, IF, COUNTIF, VLOOKUP, XLOOKUP), F4 $A$1 lock, Fill Down, error clinics & live SVG charts.'
        : 'Simulator interactiv Excel pentru gimnaziu: 35+ funcții (SUM, AVERAGE, IF, COUNTIF, VLOOKUP, XLOOKUP), blocare F4 ($A$1), Fill Down, ghid erori și grafice live.';
      hreflangRoUrl = `${BASE_URL}/sandbox/excel/`;
      hreflangEnUrl = `${BASE_URL}/sandbox/excel/en/`;
      hreflangXDefaultUrl = hreflangRoUrl;
      canonicalUrl = isEn ? hreflangEnUrl : hreflangRoUrl;
      hasPairedEnRoute = true;
      dynamicJsonLd = {
        '@context': 'https://schema.org',
        '@type': ['SoftwareApplication', 'LearningResource'],
        name: isEn ? 'ArkyEdu Excel Formula Simulator' : 'Simulator Formule Excel ArkyEdu',
        url: canonicalUrl,
        description,
        image: `${BASE_URL}/assets/og-excel-sandbox.jpg`,
        applicationCategory: 'EducationalApplication',
        operatingSystem: 'Web Browser',
        isAccessibleForFree: true,
        inLanguage: ['ro', 'en'],
        offers: { '@type': 'Offer', price: '0', priceCurrency: isEn ? 'USD' : 'RON' },
      };
    } else {
      title = isEn
        ? 'C++ Step Debugger, Code Sandbox & ICT Olympiad Arena | ArkyEdu'
        : 'Debug Vizual C++ Pas-cu-Pas, Sandbox & Olimpiada TIC | ArkyEdu';
      description = isEn
        ? 'Step-by-step C++ RAM & array trace debugger with breakpoints, 12-problem ICT Olympiad Arena, Python 3 & HTML5 live sandbox in your browser.'
        : 'Depanator vizual C++ pas-cu-pas cu memorie RAM și vectori, Arena Olimpiada TIC cu 12 probleme pe 5 teste, plus Python 3 și HTML5 direct în browser.';
      hreflangRoUrl = `${BASE_URL}/sandbox/`;
      hreflangEnUrl = `${BASE_URL}/sandbox/en/`;
      hreflangXDefaultUrl = hreflangRoUrl;
      canonicalUrl = isEn ? hreflangEnUrl : hreflangRoUrl;
      hasPairedEnRoute = true;
    }
  } else if (view === 'carnet') {
    title = isEn
      ? 'My Digital Portfolio: Grades, Diplomas & Streaks | ArkyEdu'
      : 'Carnetul Meu Digital: Note, Diplome & Progres TIC | ArkyEdu';
    description = isEn
      ? 'Personal ArkyEdu student portfolio with real curriculum grades, printable certificates, daily streaks, badges, and Arcade highscores.'
      : 'Carnetul digital personal ArkyEdu cu note pe clase, diplome imprimabile, serie zilnică, insigne și recorduri Arcade.';
    robotsContent = 'noindex, nofollow';
    canonicalUrl = `${BASE_URL}/carnet`;
    hreflangRoUrl = null;
    hreflangEnUrl = null;
    hreflangXDefaultUrl = null;
  } else if (view === 'evaluare') {
    title = isEn
      ? 'ICT & CS Timed Evaluation Simulator (Grades 5–8) | ArkyEdu'
      : 'Test Rapid & Simulare Evaluare TIC (Clasele V–VIII) | ArkyEdu';
    description = isEn
      ? 'Generate randomized timed ICT & coding tests across Grades 5–8 with automated 1–10 grading, detailed answer explanations, and Cloud progress tracking.'
      : 'Generează teste rapide cronometrate din programa TIC și Informatică V–VIII, cu notare automată 1–10 și explicații pas cu pas.';
    canonicalUrl = `${BASE_URL}/evaluare`;
    hreflangRoUrl = canonicalUrl;
    hreflangEnUrl = null;
    hreflangXDefaultUrl = canonicalUrl;
  } else if (view === 'livequiz') {
    title = isEn
      ? 'Live Classroom Quiz Arena (PIN Join) | ArkyEdu'
      : 'Quiz Live în Clasă (Intrare cu Cod PIN) | ArkyEdu';
    description = isEn
      ? 'Join your teacher live ICT classroom quiz using a 6-digit PIN from phone, tablet, or lab PC.'
      : 'Participă în timp real la concursul Quiz Live din ora de TIC introducând codul PIN de pe tablă.';
    robotsContent = 'noindex, nofollow';
    canonicalUrl = `${BASE_URL}/quiz-live`;
    hreflangRoUrl = null;
    hreflangEnUrl = null;
    hreflangXDefaultUrl = null;
  } else if (view === 'leonida') {
    const { LEONIDA_FAQS } = await import('../data/leonidaOpenWorldData');
    if (requestToken !== activeSeoRequestToken) return;
    title = isEn
      ? 'Vice Leonida: GTA 6 Open-World Game & State of Leonida Tech Hub | ArkyEdu'
      : 'Vice Leonida: Joc Open-World GTA 6 & Universul Leonida TIC | ArkyEdu';
    description = isEn
      ? 'Play Vice Leonida Open-World 2D free in browser! Explore 6 GTA 6 State of Leonida districts with Lucia Caminos & Jason Duval, drive 5 vehicles, evade 5-star VCPD chases & crack CS quests.'
      : 'Joacă gratuit Vice Leonida Open-World 2D direct în browser! Explorează toate cele 6 regiuni din GTA 6 Leonida cu Lucia Caminos & Jason Duval, condu 5 vehicule + Airboat și sparge misiuni TIC.';
    hreflangRoUrl = `${BASE_URL}/leonida/`;
    hreflangEnUrl = `${BASE_URL}/leonida/en/`;
    hreflangXDefaultUrl = hreflangRoUrl;
    canonicalUrl = isEn ? hreflangEnUrl : hreflangRoUrl;
    hasPairedEnRoute = true;
    dynamicJsonLd = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': ['VideoGame', 'SoftwareApplication', 'LearningResource'],
          name: 'Vice Leonida: Open-World Story & State of Leonida Hub',
          alternateName: ['Vice Leonida GTA 6 Open-World', 'GTA 6 Leonida Educational Game'],
          url: canonicalUrl,
          description,
          image: `${BASE_URL}/assets/leonida-hero.jpg`,
          genre: ['Open-World', 'Educational', 'Action Adventure', 'Computer Science'],
          gamePlatform: ['Web Browser', 'Desktop', 'Mobile'],
          applicationCategory: 'GameApplication',
          operatingSystem: 'All',
          isAccessibleForFree: true,
          inLanguage: ['ro', 'en'],
          character: [
            { '@type': 'Person', name: 'Lucia Caminos' },
            { '@type': 'Person', name: 'Jason Duval' },
          ],
          gameLocation: {
            '@type': 'Place',
            name: 'State of Leonida (Vice City, Leonida Keys, Port Gellhorn, Grassrivers, Mount Kalaga, Ambrosia)',
          },
          offers: { '@type': 'Offer', price: '0', priceCurrency: 'RON' },
        },
        {
          '@type': 'FAQPage',
          mainEntity: LEONIDA_FAQS.map((f) => ({
            '@type': 'Question',
            name: isEn ? f.qEn : f.qRo,
            acceptedAnswer: { '@type': 'Answer', text: isEn ? f.aEn : f.aRo },
          })),
        },
      ],
    };
  } else if (view === 'ailab') {
    const { AI_LAB_FAQS } = await import('../data/aiLabData');
    if (requestToken !== activeSeoRequestToken) return;
    title = isEn
      ? 'AI Literacy & Deepfake Detector Lab for Students (Ages 10–15) | ArkyEdu'
      : 'Laborator AI & Detector Deepfake pentru Elevi (Clasele V–VIII) | ArkyEdu';
    description = isEn
      ? 'Explore free interactive LLM tokenizers, Softmax Temperature & hallucinations, 6 Deepfake photo/voice forensics cases & C.R.I.F. Prompt Architect.'
      : 'Simulator gratuit pentru elevi: Tokenizator LLM, Temperatură & Halucinații AI, 6 cazuri de detecție Deepfake foto/audio/știri și Prompt Architect C.R.I.F.';
    hreflangRoUrl = `${BASE_URL}/laborator-ai/`;
    hreflangEnUrl = `${BASE_URL}/laborator-ai/en/`;
    hreflangXDefaultUrl = hreflangRoUrl;
    canonicalUrl = isEn ? hreflangEnUrl : hreflangRoUrl;
    hasPairedEnRoute = true;
    dynamicJsonLd = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': ['LearningResource', 'SoftwareApplication'],
          name: isEn ? 'ArkyEdu AI Literacy & Deepfake Forensics Lab' : 'Laboratorul AI & Detectorul de Deepfake ArkyEdu',
          url: canonicalUrl,
          description,
          image: `${BASE_URL}/assets/ai-lab-hero.jpg`,
          applicationCategory: 'EducationalApplication',
          operatingSystem: 'All',
          isAccessibleForFree: true,
          inLanguage: ['ro', 'en'],
          educationalLevel: isEn ? 'Middle School (Grades 5–8)' : 'Gimnaziu (Clasele V–VIII)',
          offers: { '@type': 'Offer', price: '0', priceCurrency: 'RON' },
        },
        {
          '@type': 'FAQPage',
          mainEntity: AI_LAB_FAQS.map((f) => ({
            '@type': 'Question',
            name: isEn ? f.qEn : f.qRo,
            acceptedAnswer: { '@type': 'Answer', text: isEn ? f.aEn : f.aRo },
          })),
        },
      ],
    };
  } else if (view === 'algolab') {
    const { ALGO_LAB_FAQS } = await import('../data/algoLabData');
    if (requestToken !== activeSeoRequestToken) return;
    title = isEn
      ? 'Visual Algorithms, Binary 8-Bit & Von Neumann CPU Lab | ArkyEdu'
      : 'Laborator Algoritmi Vizuali, Binar & CPU Von Neumann | ArkyEdu';
    description = isEn
      ? 'Animate Bubble Sort, Selection Sort, Insertion Sort & Binary Search live with C++, toggle 8-bit binary/RGB LEDs, step through a Von Neumann CPU and wire logic gates.'
      : 'Animație pas-cu-pas Bubble Sort, Căutare Binară și cod C++, registru binar 8-biți / RGB, simulator CPU Von Neumann Fetch-Decode-Execute și porți logice.';
    hreflangRoUrl = `${BASE_URL}/laborator-algoritmi/`;
    hreflangEnUrl = `${BASE_URL}/laborator-algoritmi/en/`;
    hreflangXDefaultUrl = hreflangRoUrl;
    canonicalUrl = isEn ? hreflangEnUrl : hreflangRoUrl;
    hasPairedEnRoute = true;
    dynamicJsonLd = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': ['LearningResource', 'SoftwareApplication'],
          name: isEn ? 'ArkyEdu Visual Algorithms, Binary & CPU Architecture Lab' : 'Laboratorul Vizual de Algoritmi, Binar & CPU ArkyEdu',
          url: canonicalUrl,
          description,
          image: `${BASE_URL}/assets/algo-lab-hero.jpg`,
          applicationCategory: 'EducationalApplication',
          operatingSystem: 'All',
          isAccessibleForFree: true,
          inLanguage: ['ro', 'en'],
          educationalLevel: isEn ? 'Middle School (Grades 5–8)' : 'Gimnaziu (Clasele V–VIII)',
          offers: { '@type': 'Offer', price: '0', priceCurrency: 'RON' },
        },
        {
          '@type': 'FAQPage',
          mainEntity: ALGO_LAB_FAQS.map((f) => ({
            '@type': 'Question',
            name: isEn ? f.qEn : f.qRo,
            acceptedAnswer: { '@type': 'Answer', text: isEn ? f.aEn : f.aRo },
          })),
        },
      ],
    };
  } else if (view === 'lesson' && activeMission) {
    const { CURRICULA_MODULES } = await import('../data/curriculaData');
    if (requestToken !== activeSeoRequestToken) return;
    const mappedId = MISSION_ID_MAP[activeMission] || activeMission;
    const mod = CURRICULA_MODULES.find((m) => m.id === mappedId || m.missionId === activeMission);
    if (mod) {
      title = isEn
        ? `${mod.shortTitle} – Interactive ICT Lab | ArkyEdu`
        : `${mod.shortTitle} – ${mod.grade} | ArkyEdu TIC`;
      description = mod.metaDescription.slice(0, 158);
      canonicalUrl = `${BASE_URL}/cursuri/${mod.id}/`;
      hreflangRoUrl = canonicalUrl;
      hreflangEnUrl = null;
      hreflangXDefaultUrl = canonicalUrl;
    }
  }

  const socialImage =
    view === 'duel' && duelMode === 'real_or_ai_duel'
      ? `${BASE_URL}/assets/og-real-or-ai-duel.jpg`
      : view === 'duel' && duelMode === 'what_is_millionaire_duel'
      ? `${BASE_URL}/assets/og-what-is-millionaire-duel.jpg`
      : view === 'arcade' && arcadeGame === 'phish_shield_2027'
      ? `${BASE_URL}/assets/og-phish-shield-2027.jpg`
      : view === 'arcade' && arcadeGame === 'bac_oji_predictor'
      ? `${BASE_URL}/assets/og-bac-oji-2027-predictor.jpg`
      : view === 'arcade' && arcadeGame === 'real_or_ai'
      ? `${BASE_URL}/assets/og-real-or-ai.jpg`
      : view === 'arcade' && arcadeGame === 'what_is_millionaire'
      ? `${BASE_URL}/assets/og-what-is-millionaire.jpg`
      : view === 'arcade' && arcadeGame === 'battleworld_incursion'
      ? `${BASE_URL}/assets/og-battleworld-incursion.jpg`
      : view === 'arcade' && arcadeGame === 'cyber_dash_beat_wave'
      ? `${BASE_URL}/assets/og-cyber-dash-beat-wave.jpg`
      : view === 'arcade' && arcadeGame === 'cyber_pulse_dash'
      ? `${BASE_URL}/assets/og-cyber-pulse-dash.jpg`
      : view === 'arcade' && arcadeGame === 'nexus_defense_td'
      ? `${BASE_URL}/assets/og-nexus-defense-td.jpg`
      : view === 'arcade' && arcadeGame === 'doomsday_protocol'
      ? `${BASE_URL}/assets/og-doomsday-protocol.jpg`
      : view === 'arcade' && arcadeGame === 'vice_leonida_clicker'
      ? `${BASE_URL}/assets/og-vice-leonida-clicker.jpg`
      : view === 'leonida' ||
        (view === 'arcade' && arcadeGame === 'vice_leonida') ||
        (view === 'duel' && duelMode === 'vice_leonida_duel')
      ? `${BASE_URL}/assets/leonida-hero.jpg`
      : view === 'ailab'
      ? `${BASE_URL}/assets/ai-lab-hero.jpg`
      : view === 'algolab'
      ? `${BASE_URL}/assets/algo-lab-hero.jpg`
      : view === 'blog'
      ? blogArticleSocialImage || `${BASE_URL}/assets/og-blog.jpg`
      : view === 'fise'
      ? `${BASE_URL}/assets/og-worksheets.jpg`
      : view === 'sandbox' && sandboxTab === 'sql'
      ? `${BASE_URL}/assets/og-sql-sandbox.jpg`
      : view === 'sandbox' && sandboxTab === 'excel'
      ? `${BASE_URL}/assets/og-excel-sandbox.jpg`
      : view === 'arcade' || view === 'duel'
      ? `${BASE_URL}/assets/og-arcade-duel.jpg`
      : `${BASE_URL}/og-cover.png`;

  document.title = title;
  upsertMeta('name', 'description', description);
  upsertMeta('name', 'robots', robotsContent);
  upsertMeta('property', 'og:title', title);
  upsertMeta('property', 'og:description', description);
  upsertMeta('property', 'og:url', canonicalUrl);
  upsertMeta('property', 'og:locale', isEn ? 'en_US' : 'ro_RO');
  upsertMeta('property', 'og:locale:alternate', isEn ? 'ro_RO' : 'en_US');
  upsertMeta('property', 'og:image', socialImage);
  upsertMeta('name', 'twitter:title', title);
  upsertMeta('name', 'twitter:description', description);
  upsertMeta('name', 'twitter:image', socialImage);
  upsertLink('canonical', canonicalUrl);
  upsertHreflang('ro', hreflangRoUrl);
  upsertHreflang('en', hreflangEnUrl);
  upsertHreflang('x-default', hreflangXDefaultUrl);
  upsertJsonLd('arky-dynamic-jsonld', dynamicJsonLd);

  const toPath = (fullUrl: string | null, fallback: string) => {
    if (!fullUrl) return fallback;
    return fullUrl.replace(BASE_URL, '') || '/';
  };
  notifyAlternateRoutes({
    roPath: hasPairedEnRoute ? toPath(hreflangRoUrl, '/') : '/',
    enPath: hasPairedEnRoute ? toPath(hreflangEnUrl, '/en/') : '/en/',
    hasPairedEnRoute,
  });
}
