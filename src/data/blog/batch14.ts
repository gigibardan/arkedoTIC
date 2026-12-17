import { BlogArticle } from './types';

export const BLOG_BATCH_14: BlogArticle[] = [
  {
    id: 'avengers-doomsday-2026-battleworld-grafuri-criptografie-gaming-educativ',
    category: 'ai-skills',
    gradeTagRo: 'Clasele VI–VIII & Liceu · Grafuri, Criptografie & Gaming',
    gradeTagEn: 'Grades 6–8 & High School · Graphs, Crypto & Gaming',
    publishedAt: '2026-12-17',
    updatedAt: '2026-12-17',
    featured: true,
    ro: {
      slug: 'avengers-doomsday-2026-battleworld-grafuri-criptografie-gaming-educativ',
      title: 'Avengers: Doomsday (2026), Incursiunile Battleworld & Informatica: Grafuri, Raycasting 2D, Criptografie și Securitate Cibernetică',
      metaTitle: 'Avengers: Doomsday & IT: Grafuri, Criptografie, AI | ArkyEdu',
      metaDescription: 'Cum explică Avengers: Doomsday (decembrie 2026) și Battleworld concepte reale de Informatică: grafuri BFS/O(log n), raycasting 2D, portul 443, AES-256 și DDoS.',
      keywords: 'avengers doomsday 2026 informatica, battleworld doomsday incursion joc, grafuri cautare binara o log n, raycasting 2d jocuri, port 443 https aes 256, ddos securitate cibernetica elevi, doctor doom earth 828 joc educativ, arkyedu arcade',
      breadcrumbLabel: 'Avengers: Doomsday & CS',
      categoryLabel: 'AI, Grafuri & Cyber',
      readTime: '12 min citire',
      tldrTitle: 'Răspuns Rapid (TL;DR)',
      tldr: 'În spatele conceptelor SF din Avengers: Doomsday (decembrie 2026) și al arenei Battleworld stau exact algoritmii și protocoalele din Informatica de gimnaziu și liceu: coliziunile dintre Earth-828, Earth-10005 și Earth-616 se modelează prin Grafuri (BFS/DFS) și Căutare Binară O(log n) (~20 de pași pentru 1.000.000 de universuri), ramurile temporale TVA funcționează ca o Stivă (Stack LIFO), laserele folosesc Raycasting 2D pe vectori, iar scuturile cibernetice folosesc binar, porți XOR, criptare AES-256, portul HTTPS 443 și filtrare DDoS.',
      intro: 'Lansarea Avengers: Doomsday readuce în centrul atenției globale ideea de Multivers, Incursiuni între Earth-828, Earth-10005 (X-Mansion) și Battleworld, plus duelul tehnologic cu Victor Prime („New Mask, Same Task”). Pentru elevii pasionați de tehnologie, fiecare mecanică din acest univers — de la orientarea în rețeaua de universuri până la spargerea firewall-urilor lui Doom — se traduce direct în structuri de date, algoritmi C++ și securitate cibernetică.',
      sections: [
        {
          id: 'multivers-grafuri-cautare-binara-stiva',
          heading: '1. Incursiunile Multivers ca Grafuri, Căutare Binară O(log n) & Stive LIFO',
          paragraphs: [
            'Cum calculezi traseul optim între Earth-828 (Turnul Cuantic Baxter), Seiful Cerebro din Earth-10005 și Castelul Doomstadt? În Informatică, universurile sunt noduri (vârfuri), iar portalurile dintre ele sunt muchii într-un Graf. Algoritmul BFS (Breadth-First Search — parcurgerea în lățime) găsește drumul cu cele mai puține salturi prin portaluri fără să te rătăcești într-o buclă infinită.',
            'Iar când trebuie să localizezi un singur univers dintr-un catalog sortat de 1.000.000 de realități paralele, o căutare liniară O(n) ar face până la un milion de verificări, în timp ce Căutarea Binară O(log n) înjumătățește spațiul la fiecare pas și îl găsește în cel mult 20 de comparații (2²⁰ = 1.048.576)!'
          ],
          table: {
            caption: 'Harta paralelă: Universul Battleworld / Avengers: Doomsday ↔ Programa de Informatică & TIC',
            headers: ['Element din Universul Doomsday', 'Mecanica în Jocul Battleworld', 'Conceptul real de Informatică / TIC'],
            rows: [
              ['Earth-828 · Reed-828 & H.E.R.B.I.E.', 'Puls elastic ce leagă 2 ținte și colectează fragmente automat', 'Algoritmi pe Grafuri (BFS/DFS), Arbori de Acoperire & AI Companion'],
              ['Earth-10005 · Gambit-X & Cyclops-Prime', 'Evantai de cărți cinetice + Rază Optică Rubin cu knockback', 'Vectori 1D (Arrays), Entropie Criptografică & Raycasting 2D pe vectori'],
              ['TVA Loom · Chrono-Warden', 'Restaurare ramuri temporale în ordinea inversă ruperii', 'Stiva (Stack LIFO — Last In, First Out) & Cozi asincrone (Async Queue)'],
              ['Earth-616 · Sentinel Wing & Torch-828', 'Scut Vibranium cu 3 ricoșeuri + Overclock termic', 'Rutare pachete LAN/WAN, Firewall AES-256 & Procesare Paralelă (Threads)'],
              ['Castelul Doomstadt · Victor Prime', 'Scut cuantic invulnerabil dezactivat prin H.E.R.B.I.E. Override', 'Conversie Binar→Zecimal, Porți Logice XOR, Port HTTPS 443, SQL WHERE & DDoS']
            ]
          }
        },
        {
          id: 'algoritm-cpp-multivers-o-log-n-si-stack',
          heading: '2. Simulează în C++ Căutarea Binară pe 1.000.000 de Universuri & Stiva TVA',
          paragraphs: [
            'Codul de mai jos poate fi copiat și rulat direct în Sandbox-ul C++ de pe ArkyEdu sau în Code::Blocks. El demonstrează de ce un algoritm O(log n) este de zeci de mii de ori mai rapid decât parcurgerea naivă și cum gestionează TVA-ul ultimele coordonate temporale într-o stivă LIFO:'
          ],
          codeBlock: {
            title: 'battleworld_radar.cpp — Căutare Binară O(log n) & Stivă LIFO (Code::Blocks / ArkyEdu Sandbox)',
            language: 'cpp',
            code: `#include <iostream>
#include <stack>
using namespace std;

// Localizează un cod de univers în vector sortat în O(log n)
int binarySearchUniverse(int targetId, int totalWorlds) {
    int st = 1, dr = totalWorlds, steps = 0;
    while (st <= dr) {
        steps++;
        int mid = st + (dr - st) / 2; // Evită overflow față de (st + dr) / 2
        if (mid == targetId) return steps;
        if (mid < targetId) st = mid + 1;
        else dr = mid - 1;
    }
    return -1;
}

int main() {
    cout << "Pasi pentru Earth-828 din 1.000.000 lumi: "
         << binarySearchUniverse(828, 1000000) << "\\n";

    stack<int> tvaBranches;
    tvaBranches.push(616);
    tvaBranches.push(10005);
    tvaBranches.push(828);

    // LIFO: ultimul univers intrat (828) iese primul!
    cout << "Ultima ramura reparata de TVA (LIFO): Earth-" << tvaBranches.top() << "\\n";
    return 0;
}`,
            caption: 'Formula mid = st + (dr - st) / 2 previne depășirea limitei lui int la numere mari — detaliu esențial la Olimpiada OJI.'
          }
        },
        {
          id: 'spargere-scut-victor-prime-criptografie-securitate',
          heading: '3. Cum Spargi Scutul lui Victor Prime cu Binar, Porți XOR, SQL & Apărare DDoS',
          paragraphs: [
            'În jocul Battleworld: Doomsday Incursion de pe ArkyEdu, boșii din sectoare își ridică periodic un Scut Cuantic aproape impenetrabil. În locul click-urilor haotice, drona H.E.R.B.I.E. lansează un „Tech Override” bazat pe noțiuni reale de TIC pe care trebuie să le rezolvi în câteva secunde pentru a aplica daune critice:',
            'De exemplu, dacă cheia scutului este binarul 10110₂, transformi rapid puterile lui 2 (16 + 0 + 4 + 2 + 0 = 22); dacă semnalul portalului cere (1 XOR 1) OR (0 AND 1), evaluezi 0 OR 0 = 0; iar dacă mii de Doombot-uri inundă simultan același server al Turnului Baxter, identifici imediat un atac DDoS (Distributed Denial of Service) și îl oprești pe portul securizat HTTPS 443.'
          ],
          numberedSteps: [
            'Alege o echipă de 3 eroi din 3 universuri distincte (ex: Reed-828 + Gambit-X + Sentinel Wing) pentru a activa sinergia „Convergență Triplă” (+16% viteză de atac și încărcare Ultimată).',
            'Folosește tastele 1, 2, 3 în luptă pentru a declanșa Tag-In Shockwave la fiecare schimbare de erou și închide breșele de Incursiune înainte să scadă Stabilitatea Universului.',
            'Când Boss-ul activează Scutul Cuantic, apasă [H] (H.E.R.B.I.E. Tech Override) și rezolvă provocarea de Binar, Hexazecimal (#FF = 255), Big-O, SQL WHERE sau C++ Modulo (%) pentru a-i sparge scutul instantaneu.',
            'Colectează fragmente pentru carduri roguelite (Packet Multishot, 4.2 GHz Overclock, Recursive Ricochet) și urcă pe modul Endless până la pragul echitabil de 3.000 XP în clasament.'
          ],
          callout: {
            title: 'De la cinema direct în laboratorul interactiv de jocuri',
            text: 'Poți testa toate aceste mecanici gratuit chiar acum în browser în cel mai nou joc din ArkyEdu Arcade — Battleworld: Doomsday Incursion (3 eroi pe teren, 5 sectoare Battleworld + Endless, fără reclame și cu salvare automată în Cloud).',
            variant: 'example'
          }
        }
      ],
      checklistTitle: 'Ce stăpânești după ce termini toate cele 5 Sectoare Battleworld',
      checklist: [
        'Diferența practică dintre căutarea liniară O(n) și Căutarea Binară O(log n) pe date sortate.',
        'Conversii fulger între Binar (10110₂), Zecimal (22) și Hexazecimal (#FF = 255) pentru grafică RGB.',
        'Evaluarea porților logice (AND, OR, XOR), funcționarea Stivei (LIFO) și clauza SQL WHERE.',
        'Recunoașterea atacurilor DDoS și rolul portului standard HTTPS 443 în criptarea traficului.'
      ],
      faqs: [
        {
          question: 'Unde pot juca gratuit jocul inspirat din Avengers: Doomsday în browser?',
          answer: 'Direct pe ArkyEdu la adresa /arcade/battleworld-incursion/ — jocul rulează la 60 FPS pe PC, laptop sau telefon, fără instalare, cu 6 eroi interschimbabili, 5 sectoare Battleworld și modul Endless.'
        },
        {
          question: 'De ce este Battleworld: Doomsday Incursion util pentru elevii de gimnaziu la TIC?',
          answer: 'Fiecare erou, card de upgrade și provocare H.E.R.B.I.E. exersează noțiuni reale din programa de Informatică și TIC (clasele V–VIII și pregătire liceu): binar, hexazecimal, porți logice, complexitate O(log n), operatori C++ (%), SQL WHERE și securitate de rețea.'
        },
        {
          question: 'Ce legătură are Earth-828 și TVA Loom cu structurile de date?',
          answer: 'Harta portalurilor dintre universuri formează un Graf (rezolvat optim cu BFS), căutarea rapidă a unui univers folosește Căutare Binară O(log n), iar ordinea de reparare a ramurilor temporale TVA ilustrează exact principiul LIFO al unei Stive (Stack).'
        },
        {
          question: 'Care este diferența dintre Doomsday Protocol Clicker și Battleworld: Doomsday Incursion?',
          answer: 'Doomsday Protocol (/arcade/doomsday-protocol/) este un joc strategic de tip Idle/Clicker cu resurse hardware (FLOPS, Boți, Rețele 6G, Terminal Linux), pe când Battleworld: Doomsday Incursion (/arcade/battleworld-incursion/) este un Action-RPG în timp real 60 FPS cu echipă de 3 eroi și lupte contra boșilor.'
        }
      ],
      internalLinksTitle: 'Joacă Battleworld & Exersează Algoritmii pe ArkyEdu',
      internalLinks: [
        {
          label: 'Joacă Battleworld: Doomsday Incursion (NOU 2026)',
          url: '/arcade/battleworld-incursion/',
          description: 'Action-RPG Multivers 60 FPS cu 6 eroi, 5 sectoare, drona H.E.R.B.I.E. și Cloud Save.'
        },
        {
          label: 'Joacă Doomsday Protocol: Multiverse Core Clicker',
          url: '/arcade/doomsday-protocol/',
          description: 'Construiește infrastructura FLOPS, închide breșe Firewall și folosește comenzi Linux.'
        },
        {
          label: 'Laboratorul Vizual de Algoritmi, Binar & CPU',
          url: '/laborator-algoritmi/',
          targetView: 'algolab',
          description: 'Vizualizează pas cu pas sortări, sistemul binar, RGB și porți logice.'
        },
        {
          label: 'Sandbox C++ Live în Browser (Rulează codul de mai sus!)',
          url: '/sandbox/',
          targetView: 'sandbox',
          description: 'Compilează și testează Căutarea Binară O(log n) fără să instalezi Code::Blocks.'
        },
        {
          label: 'Misiunea Căutare Binară & Complexitate (Clasa VIII)',
          url: '/cursuri/g8_algo_e/',
          missionId: 'g8_algo_e',
          description: 'Lecție interactivă oficială cu Vectori, Sortare și Căutare Binară.'
        },
        {
          label: 'Misiunea Securitate Cibernetică & DDoS (Clasa VI)',
          url: '/cursuri/malware-securitate/',
          missionId: 'g6_malware',
          description: 'Apără serverele de atacuri cibernetice, viruși și phishing.'
        },
        {
          label: 'Ghid Binar, ASCII, RGB & Porți Logice Von Neumann',
          url: '/blog/sistem-binar-ascii-rgb-porti-logice-arhitectura-von-neumann/',
          description: 'Înțelege rapid cum transformă procesorul 0 și 1 în grafică și jocuri.'
        },
        {
          label: 'Glosar Bilingv Informatică & TIC (44 Termeni A–Z)',
          url: '/glosar/',
          targetView: 'glossary',
          description: 'Definiții rapide pentru algoritmi, variabile, porturi HTTPS și erori frecvente.'
        }
      ]
    },
    en: {
      slug: 'avengers-doomsday-2026-battleworld-graphs-cryptography-educational-gaming',
      title: 'Avengers: Doomsday (2026), Battleworld Incursions & Computer Science: Graphs, 2D Raycasting, AES-256 & Big-O',
      metaTitle: 'Avengers: Doomsday & CS: Graphs, Raycasting & AI | ArkyEdu',
      metaDescription: 'Explore how Avengers: Doomsday (Dec 2026) & Battleworld connect to real Computer Science: O(log n) Binary Search, 2D Raycasting, HTTPS 443, XOR & DDoS defense.',
      keywords: 'avengers doomsday 2026 computer science, battleworld doomsday incursion game, graph traversal binary search o log n, 2d raycasting collision matrices, aes 256 port 443 cybersecurity kids, ddos attack defense middle school, earth 828 battleworld rpg',
      breadcrumbLabel: 'Avengers: Doomsday & CS',
      categoryLabel: 'AI, Graphs & Cyber',
      readTime: '12 min read',
      tldrTitle: 'Quick Answer (TL;DR)',
      tldr: 'Behind the multiverse clashes of Avengers: Doomsday (December 2026) and Battleworld sit core Computer Science fundamentals: portal hops across Earth-828, Earth-10005, and Earth-616 model Graph Traversal (BFS) and O(log n) Binary Search (~20 steps for 1,000,000 worlds), TVA timeline branches operate like a LIFO Stack, optic beams run on 2D Raycasting, and Victor Prime’s defenses rely on Binary math, XOR logic, AES-256 encryption, HTTPS port 443, and DDoS mitigation.',
      intro: 'With Avengers: Doomsday putting Earth-828, the X-Mansion Cerebro Vault on Earth-10005, TVA timelines, and Patchwork Battleworld in the global spotlight, sci-fi game mechanics become an incredible gateway into real Computer Science. Every hero ability and boss shield maps directly onto algorithms, collision math, and network security concepts taught in middle and high school.',
      sections: [
        {
          id: 'multiverse-graphs-binary-search-stack',
          heading: '1. Multiverse Incursions as Graphs, O(log n) Binary Search & LIFO Stacks',
          paragraphs: [
            'How do you compute the shortest hop path from Earth-828 (Baxter Quantum Spire) to Earth-10005 and Castle Doomstadt? In Computer Science, universes act as nodes (vertices) and dimensional rifts act as edges in a Graph. Running Breadth-First Search (BFS) guarantees the minimum number of portal jumps without getting trapped in infinite loops.',
            'And when scanning a sorted index of 1,000,000 parallel Earths, linear search O(n) could require a million checks, whereas Binary Search O(log n) cuts the search space in half each step—finding any target Earth in at most 20 comparisons!'
          ],
          table: {
            caption: 'Mapping Avengers: Doomsday & Battleworld Mechanics to Real CS Concepts',
            headers: ['Battleworld Universe Element', 'In-Game Mechanic', 'Real Computer Science Concept'],
            rows: [
              ['Earth-828 · Reed-828 & H.E.R.B.I.E.', 'Elastic tether chaining targets + automated shard drone', 'Graph Traversal (BFS/DFS), Spanning Trees & AI Companion Loops'],
              ['Earth-10005 · Gambit-X & Cyclops-Prime', '3-card kinetic spread + Ruby optic beam knockback', '1D Arrays, Cryptographic Entropy & 2D Raycasting Matrices'],
              ['TVA Loom · Chrono-Warden', 'Sealing broken timeline snapshots in reverse break order', 'Stack Data Structure (LIFO) & Asynchronous Event Queues'],
              ['Earth-616 · Sentinel Wing & Torch-828', 'Ricochet Vibranium disc + Thermal plasma overdrive', 'Packet Routing, AES-256 Firewall & CPU Multithreading'],
              ['Castle Doomstadt · Victor Prime', 'Invulnerable Quantum Shield broken via H.E.R.B.I.E. Override', 'Binary-to-Decimal Keys, XOR Gates, Port 443, SQL WHERE & DDoS']
            ]
          }
        },
        {
          id: 'cpp-binary-search-tva-stack-code',
          heading: '2. Simulating O(log n) World Lookup & TVA LIFO Stacks in C++',
          paragraphs: [
            'Copy and run this compact C++ program inside the ArkyEdu Browser Sandbox to verify how O(log n) binary search locates Earth-828 out of 1,000,000 universes in seconds and how a Stack pops the latest timeline branch first:'
          ],
          codeBlock: {
            title: 'battleworld_radar.cpp — O(log n) Binary Search & LIFO Stack',
            language: 'cpp',
            code: `#include <iostream>
#include <stack>
using namespace std;

int binarySearchUniverse(int targetId, int totalWorlds) {
    int left = 1, right = totalWorlds, steps = 0;
    while (left <= right) {
        steps++;
        int mid = left + (right - left) / 2; // Overflow-safe midpoint
        if (mid == targetId) return steps;
        if (mid < targetId) left = mid + 1;
        else right = mid - 1;
    }
    return -1;
}

int main() {
    cout << "Steps to find Earth-828 out of 1,000,000 worlds: "
         << binarySearchUniverse(828, 1000000) << "\\n";

    stack<int> tvaBranches;
    tvaBranches.push(616);
    tvaBranches.push(10005);
    tvaBranches.push(828);

    // LIFO: Last branch pushed (828) is popped first
    cout << "Top TVA timeline restored first: Earth-" << tvaBranches.top() << "\\n";
    return 0;
}`,
            caption: 'Using left + (right - left) / 2 prevents integer overflow on large arrays—a classic competitive programming detail.'
          }
        },
        {
          id: 'breaking-victor-shield-crypto-security',
          heading: '3. Shattering Victor Prime’s Shield Using Binary, XOR Gates, SQL & DDoS Defense',
          paragraphs: [
            'Inside ArkyEdu’s Battleworld: Doomsday Incursion RPG, sector bosses periodically raise an unbreakable Quantum Firewall. Instead of blind button mashing, your companion drone H.E.R.B.I.E. opens a Computer Science Tech Override that shatters the shield on a correct answer.',
            'From converting binary 10110₂ into 22 and evaluating (1 XOR 1) OR (0 AND 1) = 0, to recognizing #FF00FF hex color bytes (FF₁₆ = 255), SQL WHERE filtering, port 443 HTTPS, and spotting a botnet DDoS flood—every wave reinforces practical CS literacy.'
          ],
          numberedSteps: [
            'Draft 3 heroes from 3 different Earths (e.g., Reed-828 + Gambit-X + Sentinel Wing) to unlock Triple Universe Convergence (+16% fire rate & faster Ultimate charge).',
            'Swap live with keys 1, 2, 3 to unleash a Tag-In Shockwave and close Incursion Rifts before Universe Stability drops.',
            'Press [H] during a Boss Quantum Shield phase to solve H.E.R.B.I.E.’s CS prompt (Binary, XOR, Big-O, C++ Modulo, or SQL) and expose the boss to critical damage.',
            'Pick Roguelite Tech Cards on level-up and test your synergy build in Endless Battleworld up to the fair 3,000 XP Leaderboard cap.'
          ],
          callout: {
            title: 'Jump Straight Into Battleworld: Doomsday Incursion',
            text: 'Play our new 60 FPS Multiverse Action-RPG free in any browser at /arcade/battleworld-incursion/en/—featuring 6 switchable heroes, 5 Battleworld sectors + Endless mode, Web Audio synth SFX, and Cloud Save.',
            variant: 'example'
          }
        }
      ],
      checklistTitle: 'Computer Science Skills Mastered Across All 5 Battleworld Sectors',
      checklist: [
        'Why O(log n) Binary Search takes ~20 steps across 1,000,000 sorted nodes versus O(n) linear scans.',
        'Fast Binary (10110₂ = 22) and Hexadecimal (#FF = 255) conversions used in RGB and encryption keys.',
        'Evaluating Boolean logic gates (AND, OR, XOR), LIFO Stack behavior, and SQL WHERE filters.',
        'Identifying DDoS botnet attacks and why HTTPS traffic runs on encrypted port 443.'
      ],
      faqs: [
        {
          question: 'Where can I play the Avengers: Doomsday inspired game free online?',
          answer: 'Launch Battleworld: Doomsday Incursion right in your browser at /arcade/battleworld-incursion/en/—no downloads or ads, playable on desktop WASD/mouse or mobile touchscreens.'
        },
        {
          question: 'How does Battleworld: Doomsday Incursion teach real coding and cybersecurity?',
          answer: 'Every hero models CS concepts (Graph traversal, 2D Raycasting, AES-256 routing, Multithreading) and boss Quantum Shields are broken via 12 timed H.E.R.B.I.E. Tech Overrides covering Binary, XOR gates, Big-O, C++ %, SQL WHERE, and DDoS defense.'
        },
        {
          question: 'Why does the TVA Loom compare to a Stack instead of a Queue?',
          answer: 'A Stack uses LIFO (Last In, First Out) so the most recent timeline branch snapshot pushed onto memory is popped and repaired first, whereas a Queue processes items in FIFO arrival order.'
        },
        {
          question: 'How is this different from ArkyEdu’s Doomsday Protocol game?',
          answer: 'Doomsday Protocol (/arcade/doomsday-protocol/en/) is an incremental hardware & Linux Terminal Clicker, while Battleworld: Doomsday Incursion (/arcade/battleworld-incursion/en/) is a real-time 60 FPS 3-hero squad Action-RPG.'
        }
      ],
      internalLinksTitle: 'Launch Battleworld & Practice Computer Science on ArkyEdu',
      internalLinks: [
        {
          label: 'Play Battleworld: Doomsday Incursion (NEW 2026)',
          url: '/arcade/battleworld-incursion/en/',
          description: '60 FPS Multiverse Action-RPG with 6 heroes, 5 sectors, H.E.R.B.I.E. drone & Cloud Save.'
        },
        {
          label: 'Play Doomsday Protocol: Multiverse Core Clicker',
          url: '/arcade/doomsday-protocol/en/',
          description: 'Scale FLOPS hardware tiers, seal Firewall breaches, and fire Linux Terminal counters.'
        },
        {
          label: 'Visual Algorithms, Binary & Von Neumann CPU Lab',
          url: '/laborator-algoritmi/',
          targetView: 'algolab',
          description: 'Interactive step-by-step visualizer for sorting, binary, RGB & logic gates.'
        },
        {
          label: 'Live Browser C++ Sandbox (Run the code above!)',
          url: '/sandbox/',
          targetView: 'sandbox',
          description: 'Test O(log n) Binary Search and Stacks directly in your browser.'
        },
        {
          label: 'Binary Search & Complexity Mission (Grade 8)',
          url: '/cursuri/g8_algo_e/',
          missionId: 'g8_algo_e',
          description: 'Hands-on middle-school CS module covering arrays, sorting, and binary search.'
        },
        {
          label: 'Cybersecurity & DDoS Defense Mission (Grade 6)',
          url: '/cursuri/malware-securitate/',
          missionId: 'g6_malware',
          description: 'Defend networks against malware, phishing links, and botnet floods.'
        },
        {
          label: 'Binary, ASCII, RGB & Logic Gates Guide',
          url: '/blog/en/binary-ascii-rgb-logic-gates-von-neumann-cpu-architecture/',
          description: 'How CPUs turn 0s and 1s into graphics, RGB colors, and fast game logic.'
        },
        {
          label: 'Bilingual CS & ICT Glossary (44 Core Terms A–Z)',
          url: '/glosar/en/',
          targetView: 'glossary',
          description: 'Clear Answer-First definitions for algorithms, HTTPS ports, and common pitfalls.'
        }
      ]
    }
  },
  {
    id: 'vibe-coding-roblox-obby-geometry-dash-creare-jocuri-ai-60fps-web-audio',
    category: 'cpp-algorithms',
    gradeTagRo: 'Clasele VI–VIII & Creatori · Vibe Coding & Game Dev 60 FPS',
    gradeTagEn: 'Grades 6–8 & Creators · Vibe Coding & 60 FPS Game Dev',
    publishedAt: '2026-12-17',
    updatedAt: '2026-12-17',
    featured: true,
    ro: {
      slug: 'vibe-coding-roblox-obby-geometry-dash-creare-jocuri-ai-60fps-web-audio',
      title: 'Vibe Coding, Roblox Obby & Geometry Dash în 2026–2027: Cum Creezi Propriul Joc 2D cu AI, Delta Time (60 FPS) și Web Audio',
      metaTitle: 'Vibe Coding & Jocuri 2D: Obby, 60 FPS, Web Audio | ArkyEdu',
      metaDescription: 'Ce este Vibe Coding și cum creezi un joc tip Geometry Dash sau Roblox Obby cu AI: bucla 60 FPS cu Delta Time, coliziuni AABB, sintetizator Web Audio BPM și Regex.',
      keywords: 'ce este vibe coding romania, cum creezi un joc cu ai 2026 2027, roblox obby programare elevi, geometry dash fizica 60 fps delta time, web audio api bpm sintetizator browser, tower defense algoritm distanta euclidiana, curs programare jocuri copii gratuit',
      breadcrumbLabel: 'Vibe Coding & Jocuri 60 FPS',
      categoryLabel: 'Game Dev & Algoritmi',
      readTime: '13 min citire',
      tldrTitle: 'Răspuns Rapid (TL;DR)',
      tldr: '„Vibe Coding” înseamnă să construiești aplicații și jocuri descriind clar mecanicile către un asistent AI, dar un joc cu adevărat fluid (tip Geometry Dash, Roblox Obby sau Tower Defense) pică imediat testul dacă nu verifici 3 reguli de aur din Informatică: (1) bucla de randare requestAnimationFrame cu Delta Time (dt) limitat la max 0.05s ca personajul să nu sară diferit pe monitoare de 60 Hz vs 144 Hz; (2) detecția coliziunilor AABB (dreptunghi pe dreptunghi) cu toleranță iertătoare pe hitbox; (3) sunete sintetizate instant cu Web Audio API fără fișiere .mp3 grele.',
      intro: 'În 2026–2027, tot mai mulți elevi de gimnaziu își doresc să își creeze propriile jocuri tip Roblox Obby, runner-e ritmice în stil Geometry Dash sau jocuri Tower Defense folosind AI („Vibe Coding”). Diferența dintre un prototip care se blochează după 10 secunde și un joc arcade profesionist care merge impecabil la 60–120 FPS stă în câteva formule matematice simple și în structura buclei de joc.',
      sections: [
        {
          id: 'ce-este-vibe-coding-reguli-inginerie',
          heading: '1. Ce este „Vibe Coding” & De ce AI-ul are nevoie de Baze Solide de Algoritmi',
          paragraphs: [
            'Termenul „Vibe Coding” descrie fluxul modern în care tu ești arhitectul de produs — explici în limbaj natural regulile jocului, culorile și condițiile de victorie, iar AI-ul generează scheletul de cod JavaScript/TypeScript sau Roblox Luau. Problema apare când ceri vag „fă un joc să sară cubul”: fără specificații tehnice, AI-ul pune adesea un setInterval(fn, 16) care își pierde ritmul sau leagă viteza direct de framerate!',
            'Când cunoști conceptele de bază din școală — coordonate X/Y, gravitație ca accelerație verticală, distanța dintre două puncte în plan (Teorema lui Pitagora!) și verificări anti-bug — știi exact ce să îi ceri AI-ului și poți repara orice eroare în 30 de secunde.'
          ],
          table: {
            caption: 'Mecanică de Joc Viral ↔ Formula exactă de Informatică / Matematică din spate',
            headers: ['Genul de Joc Căutat', 'Ce vede jucătorul pe ecran', 'Formula / Algoritmul real din cod'],
            rows: [
              ['Geometry Dash / Rhythm Runner', 'Săritura cubului, portaluri de gravitație inversă, Wave la 45°', 'vy += gravity * gravDir * dt; flip: gravDir *= -1; sincronizare 60 / BPM'],
              ['Roblox Obby / Platformer', 'Platforme care dispar, lasere oscilante, Checkpoints', 'Coliziune AABB (x1 < x2+w2 && x1+w1 > x2), state timer, respawn la ultimul checkpoint'],
              ['Tower Defense (Roblox TDS / Nexus TD)', 'Turela urmărește și trage în inamicul cel mai aproape de bază', 'Distanța Euclidiana: dx*dx + dy*dy <= range*range (fără Math.sqrt costisitor!)'],
              ['Web Audio Synth Zero-Latency', 'Beat electronic perfect sincronizat fără fișiere .mp3', 'AudioContext.createOscillator() + gain.exponentialRampToValueAtTime()']
            ]
          }
        },
        {
          id: 'bucla-60fps-delta-time-gravitate-inversa',
          heading: '2. Motorul de Fizică 60 FPS cu Delta Time (`dt`) & Portal de Gravitație Inversă',
          paragraphs: [
            'De ce sar unele jocuri de două ori mai sus pe un laptop de gaming cu ecran de 144 Hz decât pe un Chromebook de 60 Hz? Pentru că programatorul a scris `y += vy` fără să înmulțească cu `dt` (timpul scurs între două cadre, în secunde)! Mai jos ai șablonul curat pe care îl poți testa direct în Sandbox-ul HTML5/JS de pe ArkyEdu:'
          ],
          codeBlock: {
            title: 'game_loop_delta_time.js — Buclă 60/144 Hz independentă de monitor + Gravitație Inversă',
            language: 'javascript',
            code: `let lastTime = performance.now();
const cube = { x: 120, y: 380, w: 34, h: 34, vy: 0, gravDir: 1, grounded: false };

function updatePhysics(now) {
  // Clamp la 0.05s: dacă elevul schimbă tab-ul, cubul nu "explodează" prin podea!
  const dt = Math.min(0.05, (now - lastTime) / 1000);
  lastTime = now;

  const GRAVITY = 2400; // px / s^2
  cube.vy += GRAVITY * cube.gravDir * dt;
  cube.y += cube.vy * dt;

  // Podea (y=420) sau Tavan (y=60) când portalul inversează gravitația (gravDir = -1)
  if (cube.gravDir === 1 && cube.y + cube.h >= 420) {
    cube.y = 420 - cube.h; cube.vy = 0; cube.grounded = true;
  } else if (cube.gravDir === -1 && cube.y <= 60) {
    cube.y = 60; cube.vy = 0; cube.grounded = true;
  }

  requestAnimationFrame(updatePhysics);
}
requestAnimationFrame(updatePhysics);`,
            caption: 'Limitarea dt <= 0.05 secunde (clamping) previne fenomenul de „tunneling” când utilizatorul revine din alt tab al browserului.'
          }
        },
        {
          id: 'web-audio-bpm-si-publicare-joc',
          heading: '3. Sunete Web Audio Sync pe Beat (BPM) & Cum Publici Primul Tău Joc Online',
          paragraphs: [
            'Jocurile moderne din browser precum Cyber Dash: Beat Wave sau Cyber Pulse Dash nu încarcă zeci de fișiere MP3 lente: ele generează tobe kick, snare și note synth matematic în Web Audio API pe baza tempo-ului BPM (`beatIntervalSec = 60 / bpm`). Astfel, fiecare obstacol și pulsație neon este sincronizată exact cu muzica, indiferent de conexiunea la internet.'
          ],
          numberedSteps: [
            'Definește clar într-un singur paragraf regula de bază a jocului (ex: „Runner 2D cu 5 forme — Cub, Navă, Wave 45°, Ball, UFO — controlat cu Space/Click, 6 nivele + Practice Mode”).',
            'Cere AI-ului să folosească exclusiv requestAnimationFrame cu Delta Time `dt` limitat la 0.05s și coliziuni AABB cu hitbox mai mic cu 20% decât sprite-ul vizual (face jocul mult mai corect și plăcut!).',
            'Adaugă scor echitabil plafonat și salvare în `localStorage` + un mini-sistem educațional integrat (ex: porți logice Boolean în zbor sau expresii Regex pe turele în Tower Defense).',
            'Publică proiectul gratuit online urcând fișierele pe GitHub și activând GitHub Pages în 2 minute.'
          ],
          callout: {
            title: 'Greșeală clasică în Vibe Coding: Hitbox-ul nedrept și bug-ul de spawn',
            text: 'Dacă pui coliziunea exact pe dimensiunea vizuală a unui țep ascuțit (triunghi), jucătorii vor simți că au murit „în aer” lângă colțul transparent. Micșorează hitbox-ul letal cu ~6–8 px pe fiecare latură și nu refolosi niciodată același cod fără să testezi resetarea timerelor la Restart!',
            variant: 'warning'
          }
        }
      ],
      checklistTitle: 'Checklist Tehnic înainte să publici un joc creat prin Vibe Coding',
      checklist: [
        'Fizica folosește Delta Time (dt) limitat la <= 0.05s în requestAnimationFrame (nu frame-counting brut).',
        'Jocul se resetează curat la apăsarea Restart (scor, poziție, particule și timere curate).',
        'Funcționează și pe desktop (Space / Tastatură / Mouse), și pe telefon (Touch fără scroll accidental).',
        'Scorul maxim are protecție anti-cheat echitabilă și se salvează automat în localStorage / Cloud.'
      ],
      faqs: [
        {
          question: 'Ce jocuri de pe ArkyEdu folosesc exact aceste tehnici de ritm, Obby și Tower Defense?',
          answer: 'Poți testa practic toate aceste mecanici în Cyber Dash: Beat Wave (/arcade/cyber-dash-beat-wave/ — Geometry Dash × Roblox Obby la 116–160 BPM), Cyber Pulse Dash (/arcade/cyber-pulse-dash/ — Porți Boolene în zbor) și Nexus Defense TD (/arcade/nexus-defense-td/ — Tower Defense cu Regex și 5 turele).'
        },
        {
          question: 'Mai are rost să învăț C++, JavaScript sau Scratch dacă AI-ul scrie cod prin Vibe Coding?',
          answer: 'Da, mai mult ca oricând! AI-ul greșește subtil la fizica cadrelor, la bucle infinite sau la optimizări O(n²) vs O(n). Elevii care înțeleg variabilele, vectorii, coliziunile și complexitatea devin „regizorii tehnici” care pot repara și lansa orice joc în câteva minute.'
        },
        {
          question: 'De ce folosesc jocurile Tower Defense formula dx*dx + dy*dy <= R*R în loc de Math.sqrt()?',
          answer: 'Calcularea radicalului (Math.sqrt) pentru zeci de turele și sute de inamici de 60 de ori pe secundă consumă inutil procesorul. Comparând pătratul distanței cu pătratul razei obții exact același rezultat geometric mult mai rapid!'
        },
        {
          question: 'Cum generez sunete retro și beat-uri fără să descarc fișiere MP3?',
          answer: 'Cu Web Audio API din browser: creezi un AudioContext, legi un OscillatorNode (sine, square sau sawtooth) de un GainNode și aplici o scădere exponențială a volumului pe 80–150 milisecunde.'
        }
      ],
      internalLinksTitle: 'Testează Jocurile 60 FPS & Scrie Cod Live pe ArkyEdu',
      internalLinks: [
        {
          label: 'Joacă Cyber Dash: Beat Wave (Geometry × Roblox Obby)',
          url: '/arcade/cyber-dash-beat-wave/',
          description: '5 vehicule (Cub, Navă, Wave, Ball, UFO), gravitație inversă & Web Audio BPM.'
        },
        {
          label: 'Joacă Cyber Pulse Dash (Ritm & Porți Boolene)',
          url: '/arcade/cyber-pulse-dash/',
          description: 'Alege banda TRUE / FALSE din zbor pe 5 track-uri synth + Endless Hyperdrive.'
        },
        {
          label: 'Joacă Nexus Defense TD (Roblox TDS Style)',
          url: '/arcade/nexus-defense-td/',
          description: 'Tower Defense cu 5 turele tech, 3 hărți, Regex Traps și Boși DDoS.'
        },
        {
          label: 'Sandbox HTML5, JavaScript & C++ Live în Browser',
          url: '/sandbox/',
          targetView: 'sandbox',
          description: 'Testează imediat bucla Delta Time 60 FPS de mai sus fără instalări.'
        },
        {
          label: 'Ghid JavaScript de la Zero: DOM & Primul Mini-Joc',
          url: '/blog/javascript-de-la-zero-elevi-dom-evenimente-mini-joc-browser/',
          description: 'Învață variabilele let/const, evenimentele și salvarea în localStorage.'
        },
        {
          label: 'Ghid Prompt Engineering: Cum scrii prompturi bune pentru cod',
          url: '/blog/prompt-engineering-avansat-elevi-profesor-chatgpt-gemini-exemple-teme/',
          description: '12 șabloane testate pentru elevi și profesori în ChatGPT & Gemini.'
        },
        {
          label: 'Misiunea Scratch 3.0 & Primul Joc (Clasele V–VI)',
          url: '/cursuri/scratch-algoritmi/',
          missionId: 'g6_scratch1',
          description: 'Bazele coordonatelor X/Y, buclelor și detecției coliziunilor în Scratch.'
        },
        {
          label: 'Ghid Git & GitHub Pages: Publică-ți jocul gratuit online',
          url: '/blog/git-github-de-la-zero-elevi-repository-commit-portofoliu-github-pages/',
          description: 'Urcă proiectul HTML/JS pe GitHub și obține link live în 2 minute.'
        }
      ]
    },
    en: {
      slug: 'vibe-coding-roblox-obby-geometry-dash-ai-game-dev-60fps-web-audio',
      title: 'Vibe Coding, Roblox Obby & Geometry Dash: Build Your Own 2D Browser Game with AI, 60 FPS Delta Time & Web Audio',
      metaTitle: 'Vibe Coding & 2D Games: Obby Physics, 60 FPS & AI | ArkyEdu',
      metaDescription: 'Learn what Vibe Coding is and how to build a Geometry Dash or Roblox Obby game with AI: 60 FPS Delta Time physics, AABB collision, Web Audio BPM & Tower Defense math.',
      keywords: 'what is vibe coding for students, build 2d game with ai 2026 2027, roblox obby coding tutorial physics, geometry dash delta time 60 fps loop, web audio api synthesizer bpm, tower defense euclidean distance javascript',
      breadcrumbLabel: 'Vibe Coding & 60 FPS Games',
      categoryLabel: 'Game Dev & Algorithms',
      readTime: '13 min read',
      tldrTitle: 'Quick Answer (TL;DR)',
      tldr: '"Vibe Coding" lets you design games by guiding an AI assistant in plain language—but a silky-smooth browser game (like Geometry Dash, Roblox Obby, or Tower Defense) still hinges on 3 Computer Science fundamentals: (1) a requestAnimationFrame loop scaled by clamped Delta Time (dt <= 0.05s) so 60 Hz and 144 Hz screens feel identical; (2) fair AABB collision boxes slightly smaller than the visual sprite; (3) zero-latency Web Audio API synthesis synced to BPM.',
      intro: 'More middle-schoolers than ever are prototyping Roblox Obby challenges, one-tap rhythm runners like Geometry Dash, and cyber Tower Defense arenas with AI ("Vibe Coding"). What separates a glitchy AI prototype from an addictive 60 FPS arcade release comes down to three simple game-engineering equations every student can master.',
      sections: [
        {
          id: 'what-is-vibe-coding-why-cs-matters',
          heading: '1. What Is Vibe Coding & Why AI Still Needs Computer Science Fundamentals',
          paragraphs: [
            'In Vibe Coding, you act as the game director—specifying rules, pacing, win conditions, and feel while AI writes TypeScript, JavaScript, or Roblox Luau boilerplate. However, vague prompts lead AI into classic traps: raw frame-counting movement, un-clamped tab-switch physics spikes, or unfair pixel-edge collisions.',
            'Knowing coordinates, acceleration, Euclidean distance (Pythagorean theorem!), and clean state resets lets you prompt accurately and debug AI output in 30 seconds.'
          ],
          table: {
            caption: 'Trending Game Genre ↔ Underlying Computer Science Formula',
            headers: ['Trending Game Genre', 'What Players Experience', 'Actual Formula / Algorithm in Code'],
            rows: [
              ['Geometry Dash / Beat Runner', 'One-tap jumps, upside-down gravity portals, 45° Wave', 'vy += gravity * gravDir * dt; flip: gravDir *= -1; beatSec = 60 / bpm'],
              ['Roblox Obby / Platformer', 'Vanishing glitch tiles, sweeping lasers, checkpoints', 'AABB overlap checks, timed tile state machines, checkpoint respawn'],
              ['Tower Defense (TDS / Nexus TD)', 'Turrets lock onto enemies closest to the exit', 'Squared Euclidean distance: dx*dx + dy*dy <= range*range (no slow sqrt!)'],
              ['Web Audio Zero-Latency Synth', 'Punchy beat synced without downloading MP3 files', 'AudioContext OscillatorNode + exponential gain envelope']
            ]
          }
        },
        {
          id: 'delta-time-60fps-gravity-flip-loop',
          heading: '2. Clean 60/144 Hz Physics Loop with Clamped Delta Time & Gravity Flip',
          paragraphs: [
            'Why do naive games run twice as fast on a 144 Hz monitor compared to a 60 Hz Chromebook? Because position updates forgot to multiply velocity by dt (elapsed seconds since the previous frame). Run this clean pattern in ArkyEdu’s HTML5/JS Sandbox:'
          ],
          codeBlock: {
            title: 'game_loop_delta_time.js — Monitor-Independent Physics + Gravity Portals',
            language: 'javascript',
            code: `let lastTime = performance.now();
const cube = { x: 120, y: 380, w: 34, h: 34, vy: 0, gravDir: 1, grounded: false };

function updatePhysics(now) {
  // Clamp dt to 0.05s so switching browser tabs never teleports the player through floors
  const dt = Math.min(0.05, (now - lastTime) / 1000);
  lastTime = now;

  const GRAVITY = 2400; // px / s^2
  cube.vy += GRAVITY * cube.gravDir * dt;
  cube.y += cube.vy * dt;

  // Floor (y=420) or Ceiling (y=60) when gravity portal flips gravDir to -1
  if (cube.gravDir === 1 && cube.y + cube.h >= 420) {
    cube.y = 420 - cube.h; cube.vy = 0; cube.grounded = true;
  } else if (cube.gravDir === -1 && cube.y <= 60) {
    cube.y = 60; cube.vy = 0; cube.grounded = true;
  }

  requestAnimationFrame(updatePhysics);
}
requestAnimationFrame(updatePhysics);`,
            caption: 'Clamping dt <= 0.05 prevents collision tunneling if a player tabs away and returns mid-run.'
          }
        },
        {
          id: 'web-audio-bpm-and-shipping-live',
          heading: '3. Web Audio BPM Beat Synthesis & 4 Steps to Ship Your Browser Game',
          paragraphs: [
            'Games like Cyber Dash: Beat Wave and Cyber Pulse Dash skip heavy MP3 assets completely by synthesizing drums and synth leads mathematically inside the browser’s Web Audio API using exact BPM timing (beatInterval = 60 / bpm).'
          ],
          numberedSteps: [
            'Write one crisp design spec before prompting AI (vehicles, controls, level lengths, Practice Mode checkpoints, fair score caps).',
            'Require requestAnimationFrame with clamped dt <= 0.05s and forgiving AABB hitboxes shrunk by ~20% vs. spike graphics.',
            'Add localStorage persistence plus a CS twist (live Boolean gates, binary switches, or Regex target locks) so the game rewards sharp thinking.',
            'Push your build to GitHub and deploy free on GitHub Pages in two minutes.'
          ],
          callout: {
            title: 'Common Vibe Coding Bug: Unforgiving Hitboxes & Dirty Restarts',
            text: 'If a spike’s lethal collision box matches its full bounding square, players feel cheated clipping invisible air corners. Shrink spike hitboxes by 6–8 px per side and verify that Restart resets every timer, projectile array, and gravity flag.',
            variant: 'warning'
          }
        }
      ],
      checklistTitle: 'Pre-Launch Checklist for Your Vibe-Coded 2D Game',
      checklist: [
        'All movement and gravity use clamped Delta Time (dt <= 0.05s) inside requestAnimationFrame.',
        'Restart resets player coordinates, velocity, timers, active enemies, and particle pools cleanly.',
        'Supports both desktop (Space / Keyboard / Mouse) and mobile touchscreen controls without scrolling.',
        'Scores save reliably in localStorage or Cloud with fair anti-cheat limits.'
      ],
      faqs: [
        {
          question: 'Which ArkyEdu Arcade games use these Rhythm, Obby & Tower Defense mechanics?',
          answer: 'Play all three free in your browser: Cyber Dash: Beat Wave (/arcade/cyber-dash-beat-wave/en/ — Geometry Dash × Roblox Obby), Cyber Pulse Dash (/arcade/cyber-pulse-dash/en/ — mid-air Boolean logic gates), and Nexus Defense TD (/arcade/nexus-defense-td/en/ — Cyber Tower Defense).'
        },
        {
          question: 'Should students still learn C++, JavaScript, and algorithms in the age of Vibe Coding?',
          answer: 'Yes—understanding loops, coordinate math, Delta Time, and Big-O optimization lets you steer AI accurately and fix subtle physics or performance bugs in minutes instead of getting stuck.'
        },
        {
          question: 'Why do Tower Defense games check dx*dx + dy*dy <= range*range instead of Math.sqrt?',
          answer: 'Square roots are computationally expensive when checked across dozens of turrets and hundreds of enemies 60 times per second. Comparing squared distances gives the exact same range circle much faster.'
        },
        {
          question: 'How does Web Audio API create music without MP3 downloads?',
          answer: 'By chaining OscillatorNode waveforms (sine, square, sawtooth) into GainNode volume envelopes triggered on exact beat timestamps computed from 60 / BPM.'
        }
      ],
      internalLinksTitle: 'Play 60 FPS Arcade Releases & Test Code Live on ArkyEdu',
      internalLinks: [
        {
          label: 'Play Cyber Dash: Beat Wave (Geometry × Roblox Obby)',
          url: '/arcade/cyber-dash-beat-wave/en/',
          description: '5 morphing forms (Cube, Ship, Wave, Ball, UFO), gravity portals & Web Audio BPM.'
        },
        {
          label: 'Play Cyber Pulse Dash (Rhythm & Boolean Gates)',
          url: '/arcade/cyber-pulse-dash/en/',
          description: 'Pick TRUE / FALSE lanes mid-flight across 5 synth stages + Endless mode.'
        },
        {
          label: 'Play Nexus Defense TD (Cyber Tower Defense)',
          url: '/arcade/nexus-defense-td/en/',
          description: 'Deploy 5 cyber turrets across 3 maps & Endless waves against DDoS bosses.'
        },
        {
          label: 'Live Browser HTML5, JavaScript & C++ Sandbox',
          url: '/sandbox/',
          targetView: 'sandbox',
          description: 'Test the 60 FPS Delta Time loop above directly in your browser.'
        },
        {
          label: 'JavaScript from Scratch: DOM Events & First Browser Game',
          url: '/blog/en/javascript-for-kids-dom-events-first-browser-game-guide/',
          description: 'Master let/const, event listeners, timers, and localStorage persistence.'
        },
        {
          label: 'Prompt Engineering Guide for Students & Teachers',
          url: '/blog/en/prompt-engineering-for-students-few-shot-study-prompts-guide/',
          description: '12 tested prompt templates for coding, debugging, and study reviews.'
        },
        {
          label: 'Scratch 3.0 & Decision Structures Mission (Grade 6)',
          url: '/cursuri/scratch-algoritmi/',
          missionId: 'g6_scratch1',
          description: 'Master X/Y coordinates, loops, and collision checks visually.'
        },
        {
          label: 'Git & GitHub Pages Guide: Publish Your Game Free',
          url: '/blog/en/git-github-for-students-commits-branches-github-pages-guide/',
          description: 'Host your HTML5/JS browser game live online in two minutes.'
        }
      ]
    }
  }
];
