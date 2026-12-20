import { BlogArticle } from './types';

export const BLOG_BATCH_12: BlogArticle[] = [
  {
    id: 'sql-baze-de-date-de-la-zero-elevi-select-where-join-exemple',
    category: 'cpp-algorithms',
    gradeTagRo: 'Clasele VII–VIII & Liceu · SQL',
    gradeTagEn: 'Grades 7–8 & High School · SQL',
    publishedAt: '2026-12-01',
    updatedAt: '2026-12-01',
    featured: true,
    ro: {
      slug: 'sql-baze-de-date-de-la-zero-elevi-select-where-join-exemple',
      title: 'SQL & Baze de Date Relaționale de la Zero: SELECT, WHERE, JOIN, GROUP BY & Siguranță',
      metaTitle: 'SQL pentru Începători: SELECT, WHERE, JOIN | ArkyEdu',
      metaDescription: 'Învață SQL de la zero cu exemple școlare clare: tabele, Primary Key vs Foreign Key, SELECT, WHERE, ORDER BY, COUNT/AVG, INNER JOIN și prevenirea SQL Injection.',
      keywords: 'sql pentru incepatori romana, comenzi sql select where join exemple, ce este o baza de date relationala, primary key vs foreign key explicat, sql injection pe intelesul elevilor, baze de date gimnaziu liceu',
      breadcrumbLabel: 'SQL & Baze de Date Relaționale',
      categoryLabel: 'Programare & Date',
      readTime: '13 min citire',
      tldrTitle: 'Răspuns Rapid (TL;DR)',
      tldr: 'SQL (Structured Query Language) este limbajul universal prin care ceri date din bazele de date relaționale (SQLite, PostgreSQL, MySQL). Spre deosebire de un fișier Excel unic, o bază de date împarte informația în tabele curate legate prin chei unice (PRIMARY KEY → FOREIGN KEY). Cele 4 comenzi fundamentale sunt SELECT (citește), INSERT (adaugă), UPDATE (modifică) și DELETE (șterge) — și orice interogare din aplicații reale trebuie să folosească parametri securizați ($1 / ?) pentru a bloca SQL Injection.',
      intro: 'Ori de câte ori cauți un profil pe TikTok, verifici notele din catalogul digital sau îți salvezi scorul într-un joc multiplayer, în spate rulează o bază de date SQL. Dacă ai înțeles deja tabelele din Excel (coloane + rânduri) și funcțiile SUM/AVERAGE/COUNTIF, trecerea la SQL este pasul firesc spre aplicații web și backend reale.',
      sections: [
        {
          id: 'excel-vs-sql-chei-primare',
          heading: '1. De ce nu ținem toate datele în Excel? Tabele, Primary Key & Foreign Key',
          paragraphs: [
            'Imaginează-ți un catalog școlar în Excel unde scrii numele elevului, clasa, e-mailul părintelui și adresa la fiecare notă nouă. Dacă elevul își schimbă clasa sau e-mailul, trebuie să modifici în 40 de locuri! În bazele de date relaționale eliminăm duplicarea împărțind datele în două tabele legate:',
            'Tabelul elevi (coloane: id_elev, nume, clasa) are o Cheie Primară (PRIMARY KEY = id_elev, unică pentru fiecare elev). Tabelul note (coloane: id_nota, id_elev, materie, valoare) folosește o Cheie Externă (FOREIGN KEY = id_elev) ca să arate exact cărui elev îi aparține nota.'
          ],
          table: {
            caption: 'Comparație rapidă: Calcul Tabelar (Excel) vs. Bază de Date SQL',
            headers: ['Criteriu', 'Excel / Google Sheets', 'Bază de Date SQL (PostgreSQL / SQLite)'],
            rows: [
              ['Volum confortabil de date', 'Mii – zeci de mii de rânduri', 'Milioane – miliarde de rânduri în milisecunde'],
              ['Acces simultan', 'Limitări la editare concurentă masivă', 'Mii de utilizatori simultan cu tranzacții sigure'],
              ['Legături între tabele', 'VLOOKUP / XLOOKUP manuale', 'Relații stricte FOREIGN KEY + INNER JOIN'],
              ['Filtrare & Agregare', 'Filtre vizuale + SUMIFS / COUNTIF', 'SELECT ... WHERE ... GROUP BY ... HAVING']
            ]
          }
        },
        {
          id: 'comenzi-select-where-join',
          heading: '2. Cele 6 Clauze SQL Esențiale + Exemplu Complet Catalog Școlar',
          paragraphs: [
            'Ordinea în care SCRII o interogare SQL este întotdeauna: SELECT (ce coloane vrei) → FROM (din ce tabel) → JOIN (cu ce alt tabel îl legi) → WHERE (filtru pe rânduri) → GROUP BY (grupare pentru statistici) → ORDER BY (sortare) → LIMIT (câte rezultate maxim).'
          ],
          codeBlock: {
            title: 'SQL Standard (SQLite / PostgreSQL): Tabele, Date, JOIN și Statistici',
            language: 'sql',
            code: `-- 1. Crearea tabelelor cu chei relaționale
CREATE TABLE elevi (
  id_elev INTEGER PRIMARY KEY,
  nume TEXT NOT NULL,
  clasa TEXT NOT NULL
);

CREATE TABLE note (
  id_nota INTEGER PRIMARY KEY,
  id_elev INTEGER NOT NULL,
  materie TEXT NOT NULL,
  valoare INTEGER CHECK (valoare BETWEEN 1 AND 10),
  FOREIGN KEY (id_elev) REFERENCES elevi(id_elev)
);

-- 2. Inserarea datelor de test
INSERT INTO elevi VALUES (1, 'Andrei Popescu', '8A'), (2, 'Maria Ionescu', '8B');
INSERT INTO note VALUES (101, 1, 'Informatica', 10), (102, 1, 'Matematica', 9), (103, 2, 'Informatica', 10);

-- 3. Filtrare și sortare: Notele de 9 și 10 la Informatica, alfabetic
SELECT e.nume, e.clasa, n.valoare
FROM elevi e
INNER JOIN note n ON e.id_elev = n.id_elev
WHERE n.materie = 'Informatica' AND n.valoare >= 9
ORDER BY e.nume ASC;

-- 4. Agregare: Media notelor pe fiecare elev
SELECT e.nume, COUNT(n.id_nota) AS nr_note, ROUND(AVG(n.valoare), 2) AS media
FROM elevi e
LEFT JOIN note n ON e.id_elev = n.id_elev
GROUP BY e.id_elev, e.nume
HAVING COUNT(n.id_nota) >= 1;`,
            caption: 'Observă diferența între INNER JOIN (doar elevii care au note) și LEFT JOIN (toți elevii, chiar dacă încă nu au nicio notă).'
          }
        },
        {
          id: 'regula-where-delete-si-sql-injection',
          heading: '3. Două Capcane Fatale în SQL: DELETE fără WHERE și SQL Injection',
          paragraphs: [
            'Prima greșeală clasică a începătorilor: rulează UPDATE elevi SET clasa = "8A"; sau DELETE FROM note; uitând clauza WHERE! Fără WHERE, comanda modifică sau șterge TOATE rândurile din întregul tabel. Rulează întotdeauna un SELECT cu același WHERE înainte de UPDATE/DELETE.',
            'A doua vulnerabilitate celebră este SQL Injection: dacă un site lipește direct ce tastează utilizatorul într-un text SQL ("SELECT * FROM useri WHERE nume = \'" + input + "\'"), un atacator poate scrie \' OR 1=1 -- și păcălește baza de date. Aplicațiile sigure folosesc interogări parametrizate (Prepared Statements cu ? sau $1).'
          ],
          callout: {
            title: 'Regula de Aur a Programatorului de Baze de Date',
            text: 'Nu lipi niciodată input-ul utilizatorului prin concatenare de șiruri (+) în SQL! Folosește mereu parametri legați (WHERE nume = ?), iar înainte de orice DELETE/UPDATE execută întâi un SELECT de verificare.',
            variant: 'warning'
          }
        }
      ],
      checklistTitle: 'Checklist de verificare rapidă SQL',
      checklist: [
        'Fiecare tabel are o coloană PRIMARY KEY unică (id) și relațiile folosesc FOREIGN KEY.',
        'Am verificat condiția WHERE printr-un SELECT înainte de a executa UPDATE sau DELETE.',
        'La funcțiile de agregare (COUNT, SUM, AVG), coloanele nenumerice din SELECT sunt incluse în GROUP BY.',
        'În codul aplicației (Node/Python/PHP) folosesc exclusiv interogări parametrizate contra SQL Injection.'
      ],
      faqs: [
        {
          question: 'Care este diferența dintre SQL, MySQL, PostgreSQL și SQLite?',
          answer: 'SQL este limbajul standard de interogare. SQLite (într-un singur fișier local), PostgreSQL și MySQL sunt programele concrete (SGBD — Sisteme de Gestiune a Bazelor de Date) care stochează datele și execută comenzile SQL.'
        },
        {
          question: 'Când folosesc WHERE și când folosesc HAVING în SQL?',
          answer: 'WHERE filtrează rândurile individuale ÎNAINTE de grupare (ex: WHERE valoare >= 5), în timp ce HAVING filtrează grupurile DUPĂ aplicarea lui GROUP BY și a funcțiilor ca AVG() sau COUNT() (ex: HAVING AVG(valoare) >= 8.5).'
        },
        {
          question: 'Ce este o bază de date NoSQL (cum e Firebase Firestore) față de SQL?',
          answer: 'Bazele SQL organizează datele strict în tabele și rânduri cu schemă fixă și JOIN-uri puternice; bazele NoSQL (ca Firestore sau MongoDB) stochează documente flexibile de tip JSON, excelente pentru sincronizare live și structuri variabile.'
        },
        {
          question: 'De la ce clasă merită să învăț SQL dacă știu deja Excel și puțin C++/Python?',
          answer: 'Chiar din clasele VII–VIII! Dacă înțelegi condițiile logice (AND, OR) și funcțiile Excel IF/COUNTIF, poți învăța bazele SQL în 2–3 ore și le poți combina imediat cu Python (sqlite3) sau JavaScript.'
        }
      ],
      internalLinksTitle: 'Continuă cu Date, Tabele & Cod pe ArkyEdu',
      internalLinks: [
        {
          label: 'Formule & Funcții Excel/Sheets (Clasa VIII)',
          url: '/cursuri/g8_calc_c/',
          missionId: 'g8_calc_c',
          description: 'Exersează SUM, AVERAGE, IF și COUNTIF — fundația gândirii tabelare.'
        },
        {
          label: 'Fișă de Lucru Excel & Erori (Clasa VIII)',
          url: '/fise/fisa-de-lucru-clasa-8-excel-sum-average-if-countif-referinta-absoluta-erori/',
          description: 'Test interactiv cu barem pe 100p pentru calcul tabelar.'
        },
        {
          label: 'Ghid Excel Avansat: XLOOKUP, SUMIFS & Pivot',
          url: '/blog/excel-avansat-vlookup-xlookup-sumifs-pivot-grafice-proiecte/',
          description: 'Cum legi două tabele în Excel înainte de a trece la SQL JOIN.'
        },
        {
          label: 'Sandbox Cod Live (Python 3, C++ & HTML5)',
          url: '/sandbox/',
          targetView: 'sandbox',
          description: 'Testează logica algoritmilor și structurile de date direct în browser.'
        }
      ]
    },
    en: {
      slug: 'sql-databases-for-students-select-where-join-guide',
      title: 'SQL & Relational Databases from Scratch: SELECT, WHERE, JOIN, GROUP BY & Security',
      metaTitle: 'SQL for Beginners: SELECT, WHERE, JOIN Guide | ArkyEdu',
      metaDescription: 'Learn SQL step by step with school database examples: tables, Primary vs Foreign Keys, SELECT, WHERE, ORDER BY, COUNT/AVG, INNER JOIN, and preventing SQL Injection.',
      keywords: 'sql tutorial for beginners students, select where inner join explained, primary key vs foreign key example, sql injection prevention explained simply, relational database vs excel',
      breadcrumbLabel: 'SQL & Relational Databases',
      categoryLabel: 'Coding & Data',
      readTime: '13 min read',
      tldrTitle: 'Quick Answer (TL;DR)',
      tldr: 'SQL (Structured Query Language) is the universal language for querying relational databases (SQLite, PostgreSQL, MySQL). Instead of repeating info in one messy spreadsheet, SQL splits data into linked tables via unique keys (PRIMARY KEY → FOREIGN KEY). The 4 core operations are SELECT (read), INSERT (create), UPDATE (modify), and DELETE (remove)—always using parameterized queries (?, $1) in real apps to block SQL Injection.',
      intro: 'Every time you search a username, load multiplayer high scores, or check a digital gradebook, an SQL database is running behind the scenes. Once you understand spreadsheet rows, columns, and COUNTIF/VLOOKUP, learning SQL unlocks real web and backend engineering.',
      sections: [
        {
          id: 'spreadsheets-vs-sql-keys',
          heading: '1. Why Move Beyond One Spreadsheet? Tables, Primary Keys & Foreign Keys',
          paragraphs: [
            'If you store student names, homeroom class, and parent emails on every single grade row in a spreadsheet, changing one email requires editing 40 rows. Relational databases eliminate duplication by splitting data into clean linked tables:',
            'A students table has a unique PRIMARY KEY (student_id), while a grades table stores a FOREIGN KEY (student_id) pointing back to the exact student.'
          ],
          table: {
            caption: 'Quick Comparison: Spreadsheets (Excel/Sheets) vs. SQL Databases',
            headers: ['Feature', 'Excel / Google Sheets', 'SQL Database (PostgreSQL / SQLite)'],
            rows: [
              ['Comfortable scale', 'Thousands of rows', 'Millions to billions of rows in milliseconds'],
              ['Concurrent edits', 'Limited under heavy traffic', 'Thousands of simultaneous safe transactions'],
              ['Linking tables', 'Manual VLOOKUP / XLOOKUP', 'Enforced FOREIGN KEY + INNER / LEFT JOIN'],
              ['Filtering & Stats', 'Visual filters + SUMIFS / COUNTIF', 'SELECT ... WHERE ... GROUP BY ... HAVING']
            ]
          }
        },
        {
          id: 'core-sql-clauses-example',
          heading: '2. The 6 Essential SQL Clauses + Complete Gradebook Example',
          paragraphs: [
            'Standard query writing order: SELECT (columns) → FROM (table) → JOIN (linked table) → WHERE (row filter) → GROUP BY (summary buckets) → ORDER BY (sorting) → LIMIT (max rows).'
          ],
          codeBlock: {
            title: 'Standard SQL (SQLite / PostgreSQL): Schema, JOIN & Aggregates',
            language: 'sql',
            code: `CREATE TABLE students (
  student_id INTEGER PRIMARY KEY,
  full_name TEXT NOT NULL,
  grade_level TEXT NOT NULL
);

CREATE TABLE grades (
  grade_id INTEGER PRIMARY KEY,
  student_id INTEGER NOT NULL,
  subject TEXT NOT NULL,
  score INTEGER CHECK (score BETWEEN 1 AND 10),
  FOREIGN KEY (student_id) REFERENCES students(student_id)
);

INSERT INTO students VALUES (1, 'Alex Pop', '8A'), (2, 'Maya Lin', '8B');
INSERT INTO grades VALUES (101, 1, 'Computer Science', 10), (102, 1, 'Math', 9), (103, 2, 'Computer Science', 10);

-- Filter & sort: Students with 9+ in Computer Science
SELECT s.full_name, s.grade_level, g.score
FROM students s
INNER JOIN grades g ON s.student_id = g.student_id
WHERE g.subject = 'Computer Science' AND g.score >= 9
ORDER BY s.full_name ASC;

-- Aggregate: Grade count and average per student
SELECT s.full_name, COUNT(g.grade_id) AS total_grades, ROUND(AVG(g.score), 2) AS avg_score
FROM students s
LEFT JOIN grades g ON s.student_id = g.student_id
GROUP BY s.student_id, s.full_name
HAVING COUNT(g.grade_id) >= 1;`,
            caption: 'INNER JOIN returns only students with grades; LEFT JOIN keeps all students even if they have zero grades yet.'
          }
        },
        {
          id: 'delete-where-and-sql-injection',
          heading: '3. Two Fatal SQL Mistakes: Missing WHERE and SQL Injection',
          paragraphs: [
            'Classic beginner disaster: running DELETE FROM grades; without a WHERE clause—instantly wiping the entire table! Always test your WHERE condition with a SELECT query first before running UPDATE or DELETE.',
            'In web apps, never concatenate raw user input into SQL strings ("WHERE user = \'" + input + "\'"). Attackers type \' OR 1=1 -- to bypass logins or dump tables. Always use parameterized queries (Prepared Statements with ? or $1).'
          ],
          callout: {
            title: 'Golden Database Safety Rule',
            text: 'Never concatenate user input directly into SQL commands. Use parameterized queries (WHERE name = ?) everywhere, and run a preview SELECT before any DELETE or UPDATE.',
            variant: 'warning'
          }
        }
      ],
      checklistTitle: 'SQL Readiness Checklist',
      checklist: [
        'Every table defines a unique PRIMARY KEY and links cleanly via FOREIGN KEY.',
        'I always preview WHERE filters with SELECT before executing UPDATE or DELETE.',
        'With COUNT/SUM/AVG, every non-aggregated column appears in GROUP BY.',
        'All application database calls use parameterized queries to prevent SQL Injection.'
      ],
      faqs: [
        {
          question: 'What is the difference between SQL, SQLite, PostgreSQL, and MySQL?',
          answer: 'SQL is the query language itself. SQLite (single-file embedded database), PostgreSQL, and MySQL are database management systems (DBMS) that store files and execute SQL queries.'
        },
        {
          question: 'When should I use WHERE vs. HAVING?',
          answer: 'WHERE filters individual rows BEFORE grouping (e.g., WHERE score >= 5), whereas HAVING filters summary groups AFTER GROUP BY and aggregate functions like AVG() or COUNT() (e.g., HAVING AVG(score) >= 8.5).'
        },
        {
          question: 'How is NoSQL (like Firebase Firestore) different from SQL?',
          answer: 'SQL enforces structured tables, columns, and multi-table JOINs; NoSQL databases store flexible JSON-like documents ideal for real-time sync and evolving schemas.'
        },
        {
          question: 'Can middle school students start learning SQL easily?',
          answer: 'Yes! If you already understand Excel IF/COUNTIF logic and boolean AND/OR conditions, you can grasp core SQL SELECT/JOIN queries in a single afternoon.'
        }
      ],
      internalLinksTitle: 'Practice Data Logic & Spreadsheets on ArkyEdu',
      internalLinks: [
        {
          label: 'Excel Formulas & Functions Lab (Grade 8)',
          url: '/cursuri/g8_calc_c/',
          missionId: 'g8_calc_c',
          description: 'Master SUM, AVERAGE, IF, and COUNTIF before stepping up to SQL.'
        },
        {
          label: 'Grade 8 Excel & Error Fixing Worksheet',
          url: '/fise/en/grade-8-excel-formulas-sum-average-if-countif-absolute-errors-worksheet/',
          description: 'Printable 100-point rubric exam on spreadsheet logic.'
        },
        {
          label: 'Advanced Excel: XLOOKUP, SUMIFS & Pivot Tables',
          url: '/blog/en/advanced-excel-vlookup-xlookup-sumifs-pivot-tables-charts-guide/',
          description: 'See how spreadsheet lookups compare to relational database JOINs.'
        },
        {
          label: 'Live Code Sandbox (Python 3, C++ & HTML5)',
          url: '/sandbox/en/',
          targetView: 'sandbox',
          description: 'Test programming logic directly in your browser.'
        }
      ]
    }
  },
  {
    id: 'prompt-engineering-avansat-elevi-profesor-chatgpt-gemini-exemple-teme',
    category: 'ai-skills',
    gradeTagRo: 'Clasele V–VIII & Profesori · Prompting AI',
    gradeTagEn: 'Grades 5–8 & Teachers · AI Prompting',
    publishedAt: '2026-12-01',
    updatedAt: '2026-12-01',
    featured: true,
    ro: {
      slug: 'prompt-engineering-avansat-elevi-profesor-chatgpt-gemini-exemple-teme',
      title: 'Prompt Engineering pentru Școală: 12 Prompturi Testate pentru C++, Excel, Engleză & Profesori',
      metaTitle: 'Prompt Engineering Școală: Exemple ChatGPT & Gemini | ArkyEdu',
      metaDescription: 'Cum scrii prompturi avansate în ChatGPT, Gemini sau Claude fără halucinații: Zero-Shot vs Few-Shot, Chain-of-Thought, debugging C++ cu indicii și generare teste pentru profesori.',
      keywords: 'prompt engineering exemple romana, cum sa scrii prompturi chatgpt bune, prompturi utile pentru elevi si profesori, chatgpt pentru matematica si c++ fara greseli, few shot prompting explicat simplu, verificare halucinatii ai',
      breadcrumbLabel: 'Prompt Engineering pentru Școală',
      categoryLabel: 'AI & Competențe Digitale',
      readTime: '12 min citire',
      tldrTitle: 'Răspuns Rapid (TL;DR)',
      tldr: 'Diferența dintre un răspuns slab/greșit de la AI și unul excelent stă în structura promptului. Folosește trei tehnici esențiale: (1) Few-Shot Prompting (dă-i 1–2 exemple exacte ale formatului dorit), (2) Socratic Tutor Mode („NU îmi da codul final; arată-mi doar unde greșește logica și dă-mi un indiciu”), și (3) Verificarea Încrucișată („Listează ce presupuneri ai făcut și unde ar putea exista cazuri limită n = 0”).',
      intro: 'Majoritatea elevilor scriu în ChatGPT sau Gemini propoziții vagi de 5 cuvinte („fă-mi problema asta în C++” sau „explică Excel”) și obțin fie cod copiat pe care nu îl pot explica la tablă, fie formule cu virgulă care dau eroare în România. Iată manualul practic cu șabloane de prompturi copy-paste testate pentru școală.',
      sections: [
        {
          id: 'tehnici-prompt-engineering',
          heading: '1. Zero-Shot, Few-Shot & Chain-of-Thought pe Înțelesul Tuturor',
          paragraphs: [
            'Un model LLM nu „ghicește” gândurile tale: el completează cel mai probabil text pornind de la contextul pe care îl scrii tu. Cu cât constrângerile sunt mai clare, cu atât scad halucinațiile și crește calitatea răspunsului.'
          ],
          table: {
            caption: 'Cele 4 tehnici de Prompt Engineering și când le folosești la teme sau ore',
            headers: ['Tehnică', 'Cum arată în practică', 'De ce funcționează excelent'],
            rows: [
              ['Zero-Shot + Rol', '„Ești profesor de TIC clasa a VII-a. Explică modulo % folosind felii de pizza.”', 'Setează nivelul exact de vocabular (fără termeni universitari)'],
              ['Few-Shot (cu exemple)', '„Generează 3 exerciții exact ca modelul: Input 247 -> Output 7+4+2=13.”', 'AI-ul copiază structura, dificultatea și formatul fără abateri'],
              ['Tutor Socratic', '„Uite codul meu C++. Nu îl rescrie! Spune-mi doar ce se întâmplă pentru n = 0.”', 'Înveți cu adevărat să depanezi și treci orice întrebare orală'],
              ['Format Strict + Localizare', '„Scrie formula pentru Excel România cu separator punct și virgulă (;).”', 'Previne erorile clasice de sintaxă regională (, vs ;)']
            ]
          }
        },
        {
          id: 'sabloane-prompturi-materii',
          heading: '2. Șabloane Copy-Paste pentru Elevi & Profesori (C++, Excel, Engleză, Teste)',
          paragraphs: [
            'Salvează aceste șabloane și adaptează textul dintre parantezele pătrate [ ]. Observă că fiecare prompt cere verificare, limită de nivel și interzice rezolvarea oarbă:'
          ],
          codeBlock: {
            title: 'Prompturi structurate gata de folosit (Elevi V–VIII & Profesori)',
            language: 'text',
            code: `=== 1. DEBUGGER SOCRATIC C++ (fără copiere) ===
Sunt elev în clasa a [VII-a / VIII-a] și lucrez în Code::Blocks.
Nu îmi scrie programul corectat! Citește codul meu de mai jos, fă o urmă (trace) pas cu pas pentru intrarea [n = 104] și spune-mi la ce linie se abate de la cerința: [cerința problemei].
Codul meu:
[lipește codul aici]

=== 2. EXCEL ROMÂNIA (cu ; și fără erori) ===
Folosesc Microsoft Excel cu setări regionale în română (separator de argumente: punct și virgulă ;).
În coloana B (B2:B30) am notele, iar în F1 am nota minimă de trecere (5).
Scrie formula cu referință absolută ($F$1) și explică în 2 propoziții cum o testez pe o celulă goală.

=== 3. PARTENER DE ENGLEZĂ / FLASHCARDS ===
Fii partenerul meu de conversație în engleză la nivel [A2 / B1] timp de 5 replici despre [călătorii / jocuri / tehnologie].
Pune-mi câte o singură întrebare odată, iar la final corectează-mi blând top 3 greșeli gramaticale.

=== 4. PROFESORI: GENERATOR TEST CU BAREM 100p ===
Creează o fișă de evaluare la TIC pentru clasa a [VI-a], tema [Securitate & Phishing], cu 4 itemi grilă (40p), 2 itemi Adevărat/Fals (20p), 1 scenariu practic (30p) + 10p din oficiu. Include baremul separat la final.`,
            caption: 'Adaugă mereu clasa, mediul exact (Code::Blocks / Excel RO) și regula „nu îmi da soluția completă” când exersezi.'
          }
        },
        {
          id: 'verificare-halucinatii-si-limita',
          heading: '3. Cum Prinzi Halucinațiile AI în 30 de Secunde',
          paragraphs: [
            'Chiar și cele mai bune modele pot inventa funcții inexistente în Excel, date istorice false sau formule matematice greșite atunci când sunt forțate să răspundă repede. Nu lua niciodată de bun primul răspuns la calcule sau citate!',
            'Cere-i modelului explicit: „Verifică dacă toate funcțiile folosite există în C++17 standard și testează mental formula pe un exemplu numeric mic” — și verifică codul direct într-un compilator real ca Sandbox-ul ArkyEdu.'
          ],
          callout: {
            title: 'Testează cum „gândește” un LLM în Laboratorul AI ArkyEdu',
            text: 'În /laborator-ai/ poți vedea în timp real cum sparge un model propozițiile în tokeni, cum alege cuvintele cu probabilitate Softmax și cum apar halucinațiile când crești temperatura.',
            variant: 'tip'
          }
        }
      ],
      checklistTitle: 'Checklist pentru un prompt de nota 10',
      checklist: [
        'Am specificat nivelul exact (ex: clasa a VII-a, Code::Blocks, Excel RO cu ;).',
        'Am cerut indicii, trace sau exemple (Few-Shot), nu temă făcută gata de copiat.',
        'Am verificat orice cod în compilator/Sandbox și orice informație cu manualul.',
        'Nu am introdus niciun nume real, parolă, adresă, CNP sau poză personală.'
      ],
      faqs: [
        {
          question: 'Ce înseamnă Temperature într-un model AI precum ChatGPT?',
          answer: 'Temperature controlează cât de creativ sau strict este modelul la alegerea următorului token: o valoare mică (0.1–0.2) e ideală pentru C++, Excel și matematică (răspunsuri exacte), iar o valoare mai mare (0.7–0.9) e bună pentru brainstorming de idei.'
        },
        {
          question: 'De ce greșește uneori AI-ul la calcule matematice sau numărat litere?',
          answer: 'LLM-urile citesc textul în bucăți numite tokeni (nu literă cu literă) și prezic cuvinte statistice, nu rulează un calculator intern — decât dacă activează un instrument de rulare Python în spate.'
        },
        {
          question: 'Este bine să cer AI-ului să îmi rezume toată cartea pentru școală?',
          answer: 'Poți folosi rezumatul pentru recapitulare, dar pentru teme sau eseuri AI-ul inventează uneori scene sau citate care nu sunt în carte (halucinații). Citește pasajele reale și folosește AI-ul doar să îți pună întrebări de verificare.'
        },
        {
          question: 'Cum folosesc AI-ul ca profesor pentru a economisi timp fără riscuri?',
          answer: 'Poți genera rapid variante paralele de teste (Rând A / Rând B), rubrici de evaluare, exemple diferențiate pe 3 niveluri de dificultate și scenarii de laborator, apoi le revizuiești conform programei înainte de printare.'
        }
      ],
      internalLinksTitle: 'Experimentează AI & Cod Live pe ArkyEdu',
      internalLinks: [
        {
          label: 'Laborator Interactiv AI & Detector Deepfake',
          url: '/laborator-ai/',
          targetView: 'ailab',
          description: 'Joacă-te live cu tokenizarea LLM, temperatura Softmax și detectarea halucinațiilor.'
        },
        {
          label: 'Cum funcționează ChatGPT & LLM-urile (Tokeni & Softmax)',
          url: '/blog/cum-functioneaza-llm-tokeni-softmax-halucinatii-ai-scoala/',
          description: 'Înțelege mecanismul tehnic din spatele fiecărui răspuns AI.'
        },
        {
          label: 'AI & ChatGPT la Școală fără Plagiat (Metoda R.C.C.L.)',
          url: '/blog/inteligenta-artificiala-chatgpt-scoala-gimnaziu/',
          description: 'Regulile de etică, confidențialitate și învățare activă.'
        },
        {
          label: 'Sandbox Cod Live (Testează Codul Generat!)',
          url: '/sandbox/',
          targetView: 'sandbox',
          description: 'Rulează C++, Python 3 sau HTML5 ca să verifici dacă un cod funcționează real.'
        }
      ]
    },
    en: {
      slug: 'prompt-engineering-for-students-few-shot-study-prompts-guide',
      title: 'Prompt Engineering for School: 12 Tested Study Prompts for C++, Excel, English & Teachers',
      metaTitle: 'Prompt Engineering for Students & Teachers | ArkyEdu',
      metaDescription: 'Write high-precision AI prompts in ChatGPT, Gemini, or Claude without hallucinations: Zero-Shot vs Few-Shot, Socratic C++ debugging, Excel prompts, and teacher rubrics.',
      keywords: 'prompt engineering for students examples, few shot vs zero shot prompting kids, socratic tutor ai prompt coding, how to stop ai hallucinations homework, teacher rubric generator prompts',
      breadcrumbLabel: 'Prompt Engineering for School',
      categoryLabel: 'AI & Literacy',
      readTime: '12 min read',
      tldrTitle: 'Quick Answer (TL;DR)',
      tldr: 'Great AI answers come from structured prompts, not magic tools. Rely on three core techniques: (1) Few-Shot Prompting (show 1–2 exact examples of the format you want), (2) Socratic Tutor Mode ("Do NOT give me the final code; only trace where my loop breaks and give one hint"), and (3) Edge-Case Verification ("List your assumptions and check n = 0").',
      intro: 'Most students type 5-word requests like "solve this C++ problem" and get either copied code they cannot explain in class or generic essays packed with made-up facts. Here is a practical, copy-paste prompt playbook built for real studying and teaching.',
      sections: [
        {
          id: 'prompting-techniques-table',
          heading: '1. Zero-Shot, Few-Shot & Socratic Prompting Made Simple',
          paragraphs: [
            'Large Language Models predict the next token based on the exact context and constraints you give them. Clear boundaries cut down hallucinations dramatically.'
          ],
          table: {
            caption: 'Core Prompt Engineering Techniques for School & Classroom Use',
            headers: ['Technique', 'Practical Example', 'Why It Works'],
            rows: [
              ['Role + Audience', '"Act as a Grade 7 CS teacher. Explain modulo % using pizza slices."', 'Locks vocabulary to your exact grade level'],
              ['Few-Shot Examples', '"Generate 3 drills matching this style: Input 247 -> Output 7+4+2=13."', 'Forces consistent format and difficulty'],
              ['Socratic Tutor', '"Here is my C++ code. Do NOT rewrite it! Tell me what happens when n = 0."', 'Builds genuine debugging skill without copying'],
              ['Locale & Tool Constraints', '"Write a standard Excel formula using comma separators and $A$1 locking."', 'Prevents mismatched regional or version syntax']
            ]
          }
        },
        {
          id: 'copy-paste-study-prompts',
          heading: '2. Copy-Paste Study & Teacher Prompt Templates',
          paragraphs: [
            'Replace the bracketed [ ] parts below before running your prompt in any AI assistant:'
          ],
          codeBlock: {
            title: 'Tested Prompt Templates (Students Grades 5–8 & Teachers)',
            language: 'text',
            code: `=== 1. SOCRATIC C++ DEBUGGER (Zero Copying) ===
I am a Grade [7 / 8] student learning C++17.
Do NOT write the fixed program for me! Trace my code step by step for input [n = 104] and tell me which line breaks the requirement: [problem statement].
My code:
[paste code here]

=== 2. SPREADSHEET FORMULA HELPER ===
In Google Sheets / Excel, column B (B2:B30) holds test scores and F1 holds the passing threshold (5).
Write the formula using an absolute reference ($F$1) to show "Pass"/"Fail" and explain how to test an empty row safely.

=== 3. LANGUAGE PRACTICE PARTNER ===
Be my English conversation coach at level [A2 / B1] for 5 turns about [robotics / gaming / travel].
Ask only one short question at a time, then gently fix my top 3 grammar mistakes at the end.

=== 4. TEACHERS: 100-POINT RUBRIC QUIZ GENERATOR ===
Create a Grade [6] ICT quiz on [Cybersecurity & Phishing] with 4 multiple-choice questions (40 pts), 2 True/False (20 pts), 1 practical scenario (30 pts) + 10 base points, plus a separate answer key.`,
            caption: 'Always specify your grade level, exact software environment, and ask for traces or hints instead of raw solutions.'
          }
        },
        {
          id: 'catching-hallucinations-fast',
          heading: '3. Catching AI Hallucinations in 30 Seconds',
          paragraphs: [
            'Even top AI models invent nonexistent spreadsheet flags, fake quotes, or buggy edge cases when rushing an answer. Always test generated code in a real compiler like the ArkyEdu Code Sandbox and verify factual claims against class notes.'
          ],
          callout: {
            title: 'Inspect Tokens & Temperature Live in ArkyEdu AI Lab',
            text: 'Visit /laborator-ai/en/ to experiment with token splitting, Softmax probabilities, and how high Temperature settings trigger AI hallucinations.',
            variant: 'tip'
          }
        }
      ],
      checklistTitle: 'High-Precision Prompt Checklist',
      checklist: [
        'I specified my grade level and exact tool (C++17, Python 3, Excel/Sheets).',
        'I asked for hints, traces, or Few-Shot examples rather than copy-paste answers.',
        'I verified generated code in a real compiler/sandbox and checked facts.',
        'Zero real names, passwords, addresses, or private photos were shared.'
      ],
      faqs: [
        {
          question: 'What does Temperature mean in an AI model?',
          answer: 'Temperature controls randomness when picking the next token: low values (0.1–0.2) work best for coding, math, and Excel formulas, while higher values (0.7–0.9) help creative brainstorming.'
        },
        {
          question: 'Why can chatbots still fail simple letter-counting or math problems?',
          answer: 'LLMs read text as sub-word tokens rather than individual characters and predict probable words statistically unless they invoke an external Python/calculator tool.'
        },
        {
          question: 'Should students ask AI to summarize entire assigned books?',
          answer: 'Use summaries only to review after reading—models occasionally invent characters or plot twists (hallucinations), which teachers spot immediately.'
        },
        {
          question: 'How can teachers safely speed up prep with AI?',
          answer: 'Generate parallel Form A/Form B quiz versions, tiered practice exercises, and grading rubrics, then review every item against curriculum standards before printing.'
        }
      ],
      internalLinksTitle: 'Experiment with AI & Live Code on ArkyEdu',
      internalLinks: [
        {
          label: 'Interactive AI Literacy & Deepfake Detector Lab',
          url: '/laborator-ai/en/',
          targetView: 'ailab',
          description: 'Test live LLM tokenization, Softmax temperature, and deepfake forensics.'
        },
        {
          label: 'How ChatGPT & LLMs Work (Tokens & Hallucinations)',
          url: '/blog/en/how-llms-work-tokens-softmax-ai-hallucinations-school-guide/',
          description: 'See the exact math and architecture powering modern AI assistants.'
        },
        {
          label: 'AI & ChatGPT at School Without Plagiarism',
          url: '/blog/en/ai-chatgpt-middle-school-homework-guide/',
          description: 'Master the R.C.C.L. study method and privacy rules.'
        },
        {
          label: 'Live Browser Code Sandbox',
          url: '/sandbox/en/',
          targetView: 'sandbox',
          description: 'Verify every C++, Python, or HTML snippet instantly.'
        }
      ]
    }
  },
  {
    id: 'laptop-pc-lent-optimizare-windows-task-manager-ssd-curatare-sigura',
    category: 'parents-teachers',
    gradeTagRo: 'Clasele V–VIII & Părinți · Windows & Hardware',
    gradeTagEn: 'Grades 5–8 & Parents · Windows & Hardware',
    publishedAt: '2026-12-01',
    updatedAt: '2026-12-01',
    featured: false,
    ro: {
      slug: 'laptop-pc-lent-optimizare-windows-task-manager-ssd-curatare-sigura',
      title: 'De ce merge greu laptopul sau PC-ul? 7 Pași Siguri de Optimizare Windows (Task Manager, Startup & SSD)',
      metaTitle: 'Laptop Lent Windows? Optimizare Sigură Task Manager & SSD | ArkyEdu',
      metaDescription: 'Cum repari un laptop sau PC lent fără programe dubioase „PC Booster”: diagnostic în Task Manager (Ctrl+Shift+Esc), dezactivare Startup, disc 100%, spațiu SSD, praf și upgrade RAM.',
      keywords: 'laptop lent windows 11 ce fac, optimizare pc fara programe periculoase, task manager disk 100 rezolvare, dezactivare programe startup windows, upgrade hdd la ssd diferenta, curatare praf laptop temperaturi',
      breadcrumbLabel: 'Optimizare Laptop & PC Lent',
      categoryLabel: 'Hardware & Părinți',
      readTime: '11 min citire',
      tldrTitle: 'Răspuns Rapid (TL;DR)',
      tldr: 'În 90% din cazuri, un laptop sau PC lent nu are nevoie de „programe miraculoase de curățat RAM-ul” (care adesea sunt adware!), ci de 4 verificări gratuite în Windows: (1) deschide Task Manager (Ctrl+Shift+Esc) și vezi ce consumă CPU, Memory sau Disk 100%; (2) dezactivează aplicațiile inutile din tab-ul Startup Apps; (3) păstrează mereu minim 15–20% spațiu liber pe SSD (C:); (4) dacă încă are HDD mecanic sau doar 4 GB RAM, niciun software nu îl va face rapid — un upgrade la SSD face diferența de 5×–10×.',
      intro: 'Când browserul se blochează în timpul orei de informatică sau laptopul pornește în 4 minute, primul impuls al multor elevi și părinți este să caute pe Google „free PC speed booster”. Din păcate, majoritatea acelor programe instalează reclame sau chiar malware. Poți diagnostica și accelera Windows-ul complet sigur folosind exclusiv uneltele integrate.',
      sections: [
        {
          id: 'diagnostic-task-manager',
          heading: '1. Diagnostic în 60 de Secunde cu Task Manager (Ctrl + Shift + Esc)',
          paragraphs: [
            'Apasă simultan tastele Ctrl + Shift + Esc (mai rapid decât Ctrl+Alt+Del) și dă click pe tab-ul Performance (Performanță), apoi pe Processes (Procese). Vei vedea exact care dintre cele 3 resurse gâtuiește sistemul:'
          ],
          table: {
            caption: 'Tabel de diagnostic rapid în Windows Task Manager',
            headers: ['Ce vezi la 95%–100%', 'Cauza reală cea mai probabilă', 'Soluția sigură'],
            rows: [
              ['Disk: 100% (HDD)', 'Windows rulează pe hard disk mecanic vechi (5400 RPM)', 'Oprește programele din Startup; pe termen mediu înlocuiește HDD cu SSD'],
              ['Memory (RAM): 90%+', 'Prea multe tab-uri Chrome/Edge + aplicații în fundal pe 4–8 GB RAM', 'Închide aplicațiile nefolosite din Processes; activează Sleeping Tabs în browser'],
              ['CPU: 100% constant', 'Update Windows în curs, antivirus scanând sau laptop supraîncălzit (Throttling)', 'Lasă Windows Update să termine + verifică dacă ventilatorul nu e blocat de praf'],
              ['GPU / Wi-Fi la 0%, dar lag', 'Rețea slabă sau cablu/router departe', 'Apropie-te de router pe banda de 5 GHz sau folosește cablu Ethernet']
            ]
          }
        },
        {
          id: 'pasi-siguri-curatare-startup',
          heading: '2. 5 Pași Curați în Windows (Fără Programe de pe Internet)',
          paragraphs: [
            'După ce ai văzut ce resursă este încărcată, aplică acești 5 pași folosiți de tehnicienii IT, direct din setările oficiale ale sistemului Windows:'
          ],
          numberedSteps: [
            'Dezactivează aplicațiile de la pornire: în Task Manager → Startup Apps, dă click dreapta → Disable pe programele care nu îți trebuie imediat când pornești PC-ul (Spotify, Steam, Epic Games, Discord, Teams — NU dezactiva Windows Security sau driverele audio/touchpad!).',
            'Eliberează discul C: corect: intră în Settings → System → Storage → Cleanup recommendations (sau caută Disk Cleanup în Start) și șterge Temporary files + Recycle Bin. Un SSD umplut peste 90% își pierde drastic viteza.',
            'Dezinstalează bloatware-ul și „cleanerele” dubioase din Settings → Apps → Installed apps (McAfee expirat, „Driver Updater”, bare de browser necunoscute).',
            'Activează Sleeping Tabs în Microsoft Edge / Chrome (Settings → Performance → Memory Saver) ca tab-urile deschise acum 2 ore să nu mai consume RAM.',
            'Verifică ventilația și temperaturile: nu ține laptopul pe pătură sau pernă! Dacă ventilatorul urlă și carcasa arde, praful blocat pe radiator scade frecvența procesorului (Thermal Throttling).'
          ],
          callout: {
            title: 'Atenție la capcana „Driver Updater” și „RAM Cleaner”',
            text: 'Windows 11/10 descarcă automat driverele oficiale prin Windows Update → Optional Updates sau de pe site-ul producătorului laptopului (Lenovo, ASUS, HP, Dell). Programele gratuite de „actualizat drivere” sunt una dintre cele mai frecvente surse de adware și fișiere stricate.',
            variant: 'warning'
          }
        },
        {
          id: 'cand-ai-nevoie-de-upgrade-hardware',
          heading: '3. Când nu mai ajută setările: Upgrade SSD & RAM vs. Laptop Nou',
          paragraphs: [
            'Software-ul nu poate compensa un bottleneck fizic. Dacă laptopul are un procesor decent (Intel Core i3/i5 gen. 8+ sau Ryzen 3/5), dar încă are 4 GB RAM și un HDD clasic, un upgrade de ~150–250 lei (un SSD SATA/NVMe + o plăcuță de 8 GB RAM) îl transformă într-un calculator rapid pentru școală încă 3–4 ani.'
          ]
        }
      ],
      checklistTitle: 'Checklist lunar de întreținere sigură a PC-ului',
      checklist: [
        'Am verificat Task Manager → Startup Apps și am oprit lansatoarele de jocuri la pornire.',
        'Am păstrat cel puțin 20 GB (sau 15–20%) spațiu liber pe partiția C:.',
        'Am verificat Windows Update + Windows Security (Quick Scan) fără programe terțe suspecte.',
        'Laptopul stă pe birou tare (nu pe pat/pătură) pentru ca fantele de aerisire să respire.'
      ],
      faqs: [
        {
          question: 'Programele de tip „RAM Booster” chiar accelerează calculatorul?',
          answer: 'Nu! Ele doar golesc memoria cache pe care Windows-ul o pregătise inteligent pentru programele tale dese, forțând sistemul să recitească totul de pe disc și făcând laptopul mai lent imediat după aceea.'
        },
        {
          question: 'Cât spațiu liber trebuie să las pe SSD ca Windows să nu încetinească?',
          answer: 'Ideal păstrează cel puțin 15%–20% din capacitatea totală a SSD-ului liberă (minim 20–30 GB pe un SSD de 256 GB) pentru fișierele temporare, update-uri și algoritmul de wear-leveling al controlerului SSD.'
        },
        {
          question: 'De ce merge laptopul foarte bine la priză, dar sacadează pe baterie?',
          answer: 'Pe baterie, Windows activează modul Power Saver care limitează frecvența procesorului (CPU) pentru autonomie. Pentru proiecte grele sau compilări, verifică Settings → System → Power & battery → Power mode.'
        },
        {
          question: 'Când merită o reinstalare curată de Windows (Reset this PC)?',
          answer: 'Doar dacă sistemul a acumulat erori grave, infecții malware sau nu a fost curățat de 3–5 ani — și întotdeauna DUPĂ ce ai făcut backup 3-2-1 documentelor importante pe un stick/SSD extern sau în cloud.'
        }
      ],
      internalLinksTitle: 'Aprofundează Hardware & Sisteme de Operare pe ArkyEdu',
      internalLinks: [
        {
          label: 'Misiunea Hardware & Ergonomie (Clasa V)',
          url: '/cursuri/hardware/',
          missionId: 'hardware',
          description: 'Înțelege rolul CPU, RAM, ROM și SSD/HDD într-un calculator.'
        },
        {
          label: 'Sisteme de Operare & Arbore Fișiere (Clasa V)',
          url: '/cursuri/fisiere-so/',
          missionId: 'files',
          description: 'Cum organizezi curat folderele și extensiile fără să încarci discul C:.'
        },
        {
          label: 'Ghid Alegere Laptop sau PC pentru Școală (V–VIII)',
          url: '/blog/alegere-laptop-pc-scoala-gimnaziu-ram-ssd-cpu-componente/',
          description: 'Specificații reale (16 GB RAM, SSD NVMe, ecran IPS) ca să nu cumperi capcane.'
        },
        {
          label: 'Fișă de Lucru Hardware & Unități de Măsură',
          url: '/fise/fisa-de-lucru-clasa-5-hardware-ram-rom-unitati-masura/',
          description: 'Testează-ți cunoștințele hardware cu barem 1–10.'
        }
      ]
    },
    en: {
      slug: 'fix-slow-windows-laptop-task-manager-startup-ssd-optimization-guide',
      title: 'Why Is My Laptop So Slow? 7 Safe Ways to Speed Up Windows (Task Manager, Startup & SSD)',
      metaTitle: 'Fix a Slow Windows Laptop Safely: Task Manager & SSD | ArkyEdu',
      metaDescription: 'Speed up a sluggish school laptop without shady "PC Booster" apps: diagnose 100% Disk or RAM in Task Manager (Ctrl+Shift+Esc), disable Startup bloat, free SSD space, and check cooling.',
      keywords: 'fix slow windows 11 laptop safely, task manager disk 100 percent fix, disable startup apps windows safely, do ram boosters work, ssd low space slows down windows, laptop overheating throttling fix',
      breadcrumbLabel: 'Speed Up Slow Laptop & PC',
      categoryLabel: 'Hardware & Parents',
      readTime: '11 min read',
      tldrTitle: 'Quick Answer (TL;DR)',
      tldr: 'In 90% of cases, a sluggish laptop does NOT need shady "PC Cleaner / RAM Booster" apps (which are often adware!). Instead, use 4 safe built-in Windows fixes: (1) press Ctrl+Shift+Esc to open Task Manager and spot whether CPU, Memory, or Disk is hitting 100%; (2) disable heavy Startup Apps like game launchers; (3) keep at least 15–20% free space on your SSD (C:); and (4) replace any spinning HDD with an SSD for an instant 5×–10× speedup.',
      intro: 'When Chrome freezes during homework or Windows takes four minutes to boot, many students search for "free PC speed booster"—and accidentally install adware or fake driver updaters. You can diagnose and speed up any Windows laptop safely using only built-in tools.',
      sections: [
        {
          id: 'task-manager-diagnosis',
          heading: '1. 60-Second Bottleneck Diagnosis in Task Manager (Ctrl + Shift + Esc)',
          paragraphs: [
            'Press Ctrl + Shift + Esc to open Task Manager, then click Performance and Processes. Spot which of the core components is pinned near 100%:'
          ],
          table: {
            caption: 'Windows Task Manager Bottleneck Troubleshooting Guide',
            headers: ['What Hits 95%–100%', 'Most Likely Cause', 'Safe Fix'],
            rows: [
              ['Disk: 100% (HDD)', 'Windows running off a slow mechanical hard drive', 'Trim Startup apps; plan an affordable SATA/NVMe SSD upgrade'],
              ['Memory (RAM): 90%+', 'Too many open browser tabs + background apps on 4–8 GB RAM', 'Close idle apps; enable Memory Saver / Sleeping Tabs in browser'],
              ['CPU: 100% stuck', 'Windows Update running, antivirus scan, or dust thermal throttling', 'Let updates finish; keep cooling vents clear on a hard desk'],
              ['CPU/Disk fine, pages slow', 'Weak Wi-Fi signal or crowded 2.4 GHz band', 'Switch to 5 GHz Wi-Fi or plug in an Ethernet cable']
            ]
          }
        },
        {
          id: 'five-safe-windows-fixes',
          heading: '2. Five Safe Windows Cleanup Steps (Zero Third-Party Bloatware)',
          paragraphs: [
            'Once you spot which resource is maxed out, follow these five safe cleanup actions built directly into Windows 10 and 11:'
          ],
          numberedSteps: [
            'Trim Startup Apps: In Task Manager → Startup Apps, right-click → Disable heavy launchers you only open occasionally (Steam, Epic, Spotify, Discord). Never disable Windows Security or audio/touchpad drivers.',
            'Free up drive C: properly: Go to Settings → System → Storage → Cleanup recommendations (or Disk Cleanup) and empty Temporary files + Recycle Bin. Keeping 15–20% of an SSD free prevents drastic write slowdowns.',
            'Uninstall leftover bloatware in Settings → Apps → Installed apps (expired trial antivirus suites, fake "Driver Updaters", unknown toolbars).',
            'Enable Memory Saver / Sleeping Tabs inside Chrome or Edge (Settings → Performance) so background tabs stop hoarding RAM.',
            'Prevent thermal throttling: Never rest a laptop on blankets or pillows! Blocked vents make the CPU overheat and drop speed automatically.'
          ],
          callout: {
            title: 'Beware of "Driver Updater" & "RAM Cleaner" Traps',
            text: 'Windows 10/11 already fetches verified drivers via Windows Update → Optional Updates or your laptop maker’s official support site. Random "Driver Booster" installers are a top source of adware.',
            variant: 'warning'
          }
        },
        {
          id: 'when-hardware-upgrade-wins',
          heading: '3. When Software Tweaks Aren’t Enough: SSD & RAM Upgrades',
          paragraphs: [
            'Software cannot fix an outdated bottleneck. Adding an affordable SSD and upgrading from 4 GB to 8–16 GB RAM on an otherwise solid Intel Core / Ryzen laptop delivers far more real-world speed than any software tweak.'
          ]
        }
      ],
      checklistTitle: 'Monthly Safe PC Maintenance Checklist',
      checklist: [
        'Checked Task Manager → Startup Apps and disabled unnecessary launchers.',
        'Kept at least 20 GB (or 15–20%) of free space on drive C:.',
        'Updated via official Windows Update and ran a quick Windows Security check.',
        'Laptop sits on a hard desk with clear air vents—never on soft bedding.'
      ],
      faqs: [
        {
          question: 'Do third-party "RAM Booster" apps actually make Windows faster?',
          answer: 'No! They flush useful Windows memory cache, forcing your computer to reload apps slowly from storage right afterward.'
        },
        {
          question: 'How much free space should an SSD always keep?',
          answer: 'Keep at least 15%–20% free (minimum 20–30 GB on a 256 GB SSD) for Windows updates, page files, and healthy SSD wear-leveling.'
        },
        {
          question: 'Why does a laptop feel fast plugged in but stutter on battery?',
          answer: 'Battery mode throttles CPU clock speed to stretch battery life. Check Settings → System → Power & battery → Power mode if you need brief Balanced performance.'
        },
        {
          question: 'When is a clean "Reset this PC" worth doing?',
          answer: 'Only after years of OS clutter or stubborn malware—and strictly AFTER backing up your documents using the 3-2-1 backup rule.'
        }
      ],
      internalLinksTitle: 'Learn Hardware & OS Fundamentals on ArkyEdu',
      internalLinks: [
        {
          label: 'Hardware & Ergonomics Mission (Grade 5)',
          url: '/cursuri/hardware/',
          missionId: 'hardware',
          description: 'See how CPU, RAM, ROM, and SSD/HDD work together inside your computer.'
        },
        {
          label: 'Operating Systems & File Trees (Grade 5)',
          url: '/cursuri/fisiere-so/',
          missionId: 'files',
          description: 'Keep folders organized and avoid filling drive C: with mystery downloads.'
        },
        {
          label: 'Student Laptop & PC Buying Guide',
          url: '/blog/en/choosing-student-laptop-pc-middle-school-cpu-ram-ssd-guide/',
          description: 'Minimum specs (16 GB RAM, NVMe SSD, IPS screen) that stay fast for years.'
        },
        {
          label: 'Hardware & Storage Units Worksheet',
          url: '/fise/en/grade-5-hardware-ram-rom-storage-units-worksheet/',
          description: 'Practice hardware knowledge with a 100-point rubric quiz.'
        }
      ]
    }
  }
];
