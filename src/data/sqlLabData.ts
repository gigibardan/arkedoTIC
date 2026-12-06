import { SqlDatabaseSchema, SqlExecutionResult } from '../utils/sqlEngine';

export interface SqlKeywordGuide {
  keyword: string;
  badgeRo: string;
  badgeEn: string;
  syntax: string;
  descRo: string;
  descEn: string;
  example: string;
  pitfallRo: string;
  pitfallEn: string;
  snippet: string;
}

export interface SqlPreset {
  id: string;
  datasetId: 'school' | 'shop';
  titleRo: string;
  titleEn: string;
  descRo: string;
  descEn: string;
  sql: string;
  isSecurityDemo?: boolean;
}

export interface SqlChallenge {
  id: string;
  datasetId: 'school' | 'shop';
  order: number;
  rewardCoins: number;
  titleRo: string;
  titleEn: string;
  briefRo: string;
  briefEn: string;
  hintRo: string;
  hintEn: string;
  starterSql: string;
  validate: (result: SqlExecutionResult, rawSql: string) => { passed: boolean; feedbackRo: string; feedbackEn: string };
}

export const SQL_SCHEMAS: Record<'school' | 'shop', SqlDatabaseSchema> = {
  school: {
    id: 'school',
    nameRo: 'Catalog Școlar (Elevi, Note, Cursuri)',
    nameEn: 'School Gradebook (Students, Grades, Courses)',
    descriptionRo: 'Bază de date relațională cu 4 tabele interconectate prin Chei Primare (PK) și Chei Străine (FK).',
    descriptionEn: 'Relational database with 4 tables linked via Primary Keys (PK) and Foreign Keys (FK).',
    tables: [
      {
        name: 'elevi',
        labelRo: 'elevi',
        labelEn: 'elevi (students)',
        descriptionRo: 'Registrul elevilor din clasele VII–VIII.',
        descriptionEn: 'Middle school student roster (Grades 7–8).',
        columns: [
          { name: 'id', type: 'INT', isPrimaryKey: true, tooltipRo: 'Cheie Primară (PK) unică pentru fiecare elev.', tooltipEn: 'Unique Primary Key (PK) identifying each student.' },
          { name: 'nume', type: 'TEXT', tooltipRo: 'Numele complet al elevului.', tooltipEn: 'Full name of the student.' },
          { name: 'clasa', type: 'TEXT', tooltipRo: 'Clasa din care face parte (7A, 8A, 8B).', tooltipEn: 'Homeroom class (7A, 8A, 8B).' },
          { name: 'oras', type: 'TEXT', tooltipRo: 'Orașul de domiciliu.', tooltipEn: 'Home city.' },
          { name: 'puncte_arky', type: 'INT', tooltipRo: 'Puncte acumulate în misiunile ArkyEdu.', tooltipEn: 'XP points earned in ArkyEdu missions.' },
        ],
        rows: [
          { id: 1, nume: 'Ana Ionescu', clasa: '8A', oras: 'București', puncte_arky: 980 },
          { id: 2, nume: 'Vlad Popescu', clasa: '8A', oras: 'Cluj', puncte_arky: 850 },
          { id: 3, nume: 'Sofia Marin', clasa: '7B', oras: 'Brașov', puncte_arky: 920 },
          { id: 4, nume: 'Matei Radu', clasa: '8B', oras: 'Iași', puncte_arky: 740 },
          { id: 5, nume: 'Elena Dobre', clasa: '7A', oras: 'Timișoara', puncte_arky: 890 },
          { id: 6, nume: 'Alex Stoica', clasa: '8B', oras: 'București', puncte_arky: 610 },
          { id: 7, nume: 'Ioana Neagu', clasa: '7B', oras: 'Cluj', puncte_arky: 795 },
        ],
      },
      {
        name: 'cursuri',
        labelRo: 'cursuri',
        labelEn: 'cursuri (courses)',
        descriptionRo: 'Disciplinele TIC, C++, Excel și Robotică Arduino.',
        descriptionEn: 'ICT, C++, Excel & Arduino Robotics modules.',
        columns: [
          { name: 'id', type: 'INT', isPrimaryKey: true, tooltipRo: 'Cheie Primară (PK) a cursului.', tooltipEn: 'Course Primary Key (PK).' },
          { name: 'titlu', type: 'TEXT', tooltipRo: 'Denumirea modulului școlar.', tooltipEn: 'Module title.' },
          { name: 'domeniu', type: 'TEXT', tooltipRo: 'Categoria tehnologică (Coding, Date, IoT).', tooltipEn: 'Tech track (Coding, Data, IoT).' },
          { name: 'profesor_id', type: 'INT', foreignKey: { table: 'profesori', column: 'id' }, tooltipRo: 'Cheie Străină (FK) -> profesori.id.', tooltipEn: 'Foreign Key (FK) -> profesori.id.' },
        ],
        rows: [
          { id: 101, titlu: 'Algoritmi C++', domeniu: 'Coding', profesor_id: 1 },
          { id: 102, titlu: 'Calcul Tabelar Excel', domeniu: 'Date', profesor_id: 2 },
          { id: 103, titlu: 'Robotică Arduino Uno', domeniu: 'IoT', profesor_id: 1 },
          { id: 104, titlu: 'Baze de Date SQL', domeniu: 'Date', profesor_id: 3 },
        ],
      },
      {
        name: 'note',
        labelRo: 'note',
        labelEn: 'note (grades)',
        descriptionRo: 'Notele obținute de elevi la cursuri (observă că Alex Stoica id=6 nu are încă note!).',
        descriptionEn: 'Student grades per course (notice student id=6 has no grades yet for LEFT JOIN demos!).',
        columns: [
          { name: 'id', type: 'INT', isPrimaryKey: true, tooltipRo: 'Cheie Primară a notei.', tooltipEn: 'Grade record Primary Key.' },
          { name: 'elev_id', type: 'INT', foreignKey: { table: 'elevi', column: 'id' }, tooltipRo: 'Cheie Străină (FK) -> elevi.id.', tooltipEn: 'Foreign Key (FK) -> elevi.id.' },
          { name: 'curs_id', type: 'INT', foreignKey: { table: 'cursuri', column: 'id' }, tooltipRo: 'Cheie Străină (FK) -> cursuri.id.', tooltipEn: 'Foreign Key (FK) -> cursuri.id.' },
          { name: 'valoare', type: 'INT', tooltipRo: 'Nota obținută (1–10).', tooltipEn: 'Earned grade (1–10).' },
          { name: 'semestru', type: 'INT', tooltipRo: 'Modulul / semestrul evaluării (1 sau 2).', tooltipEn: 'Term number (1 or 2).' },
        ],
        rows: [
          { id: 1, elev_id: 1, curs_id: 101, valoare: 10, semestru: 1 },
          { id: 2, elev_id: 1, curs_id: 102, valoare: 9, semestru: 1 },
          { id: 3, elev_id: 1, curs_id: 104, valoare: 10, semestru: 2 },
          { id: 4, elev_id: 2, curs_id: 101, valoare: 9, semestru: 1 },
          { id: 5, elev_id: 2, curs_id: 103, valoare: 8, semestru: 2 },
          { id: 6, elev_id: 3, curs_id: 102, valoare: 10, semestru: 1 },
          { id: 7, elev_id: 3, curs_id: 104, valoare: 9, semestru: 2 },
          { id: 8, elev_id: 4, curs_id: 101, valoare: 7, semestru: 1 },
          { id: 9, elev_id: 5, curs_id: 103, valoare: 10, semestru: 2 },
          { id: 10, elev_id: 7, curs_id: 102, valoare: 8, semestru: 1 },
        ],
      },
      {
        name: 'profesori',
        labelRo: 'profesori',
        labelEn: 'profesori (teachers)',
        descriptionRo: 'Profesorii coordonatori pe fiecare catedră.',
        descriptionEn: 'Lead instructors for each department.',
        columns: [
          { name: 'id', type: 'INT', isPrimaryKey: true, tooltipRo: 'Cheie Primară (PK) profesor.', tooltipEn: 'Teacher Primary Key (PK).' },
          { name: 'nume', type: 'TEXT', tooltipRo: 'Numele profesorului.', tooltipEn: 'Instructor name.' },
          { name: 'catedra', type: 'TEXT', tooltipRo: 'Catedra de specialitate.', tooltipEn: 'Academic department.' },
        ],
        rows: [
          { id: 1, nume: 'Prof. Mihai Popa', catedra: 'Informatică & Robotică' },
          { id: 2, nume: 'Prof. Laura Vasile', catedra: 'TIC & Birotică' },
          { id: 3, nume: 'Prof. Dan Georgescu', catedra: 'Baze de Date' },
        ],
      },
    ],
  },
  shop: {
    id: 'shop',
    nameRo: 'Magazin Tech Arky (Clienți, Produse, Comenzi)',
    nameEn: 'Arky Tech Store (Customers, Products, Orders)',
    descriptionRo: 'Schemă e-commerce cu clienți, produse hardware, comenzi și linii de comandă.',
    descriptionEn: 'E-commerce database schema with customers, hardware catalog, orders, and line items.',
    tables: [
      {
        name: 'clienti',
        labelRo: 'clienti',
        labelEn: 'clienti (customers)',
        descriptionRo: 'Clienții înregistrați în magazinul educațional de kituri STEM.',
        descriptionEn: 'Registered customers for STEM robotics kits.',
        columns: [
          { name: 'id', type: 'INT', isPrimaryKey: true, tooltipRo: 'Cheie Primară client.', tooltipEn: 'Customer Primary Key.' },
          { name: 'nume', type: 'TEXT', tooltipRo: 'Numele clientului.', tooltipEn: 'Customer name.' },
          { name: 'oras', type: 'TEXT', tooltipRo: 'Orașul de livrare.', tooltipEn: 'Shipping city.' },
          { name: 'nivel', type: 'TEXT', tooltipRo: 'Plan loialitate (Standard, PRO, Club).', tooltipEn: 'Membership tier.' },
        ],
        rows: [
          { id: 1, nume: 'Școala Nr. 14', oras: 'București', nivel: 'Club' },
          { id: 2, nume: 'Atelier RoboCluj', oras: 'Cluj', nivel: 'PRO' },
          { id: 3, nume: 'Maria Enache', oras: 'Brașov', nivel: 'Standard' },
          { id: 4, nume: 'Clubul Coder Iași', oras: 'Iași', nivel: 'Club' },
          { id: 5, nume: 'Andrei Toma', oras: 'Sibiu', nivel: 'Standard' },
        ],
      },
      {
        name: 'produse',
        labelRo: 'produse',
        labelEn: 'produse (products)',
        descriptionRo: 'Catalogul de componente Arduino, senzori și periferice.',
        descriptionEn: 'Arduino kits, sensors & hardware catalog.',
        columns: [
          { name: 'id', type: 'INT', isPrimaryKey: true, tooltipRo: 'Cheie Primară produs.', tooltipEn: 'Product Primary Key.' },
          { name: 'nume', type: 'TEXT', tooltipRo: 'Denumirea produsului.', tooltipEn: 'Product name.' },
          { name: 'categorie', type: 'TEXT', tooltipRo: 'Categoria hardware.', tooltipEn: 'Hardware category.' },
          { name: 'pret', type: 'REAL', tooltipRo: 'Preț unitar în RON.', tooltipEn: 'Unit price in RON.' },
          { name: 'stoc', type: 'INT', tooltipRo: 'Bucăți disponibile în depozit.', tooltipEn: 'Units available in stock.' },
        ],
        rows: [
          { id: 10, nume: 'Arduino Uno R3 Kit', categorie: 'Robotică', pret: 145, stoc: 18 },
          { id: 11, nume: 'Senzor Ultrasonic HC-SR04', categorie: 'Senzori', pret: 18, stoc: 45 },
          { id: 12, nume: 'Placa ESP32 Wi-Fi', categorie: 'Robotică', pret: 55, stoc: 25 },
          { id: 13, nume: 'Ecran OLED 0.96 I2C', categorie: 'Display', pret: 32, stoc: 30 },
          { id: 14, nume: 'Senzor Gaz MQ-2', categorie: 'Senzori', pret: 22, stoc: 12 },
        ],
      },
      {
        name: 'comenzi',
        labelRo: 'comenzi',
        labelEn: 'comenzi (orders)',
        descriptionRo: 'Comenzile plasate (client_id=5 Andrei Toma nu a plasat încă nicio comandă).',
        descriptionEn: 'Placed orders (notice client_id=5 has 0 orders yet).',
        columns: [
          { name: 'id', type: 'INT', isPrimaryKey: true, tooltipRo: 'Cheie Primară comandă.', tooltipEn: 'Order Primary Key.' },
          { name: 'client_id', type: 'INT', foreignKey: { table: 'clienti', column: 'id' }, tooltipRo: 'Cheie Străină -> clienti.id.', tooltipEn: 'Foreign Key -> clienti.id.' },
          { name: 'data_comanda', type: 'TEXT', tooltipRo: 'Data plasării comenzii (ISO).', tooltipEn: 'Order date (ISO).' },
          { name: 'status', type: 'TEXT', tooltipRo: 'Stare livrare (Livrată, Procesare).', tooltipEn: 'Delivery status.' },
        ],
        rows: [
          { id: 501, client_id: 1, data_comanda: '2026-03-01', status: 'Livrată' },
          { id: 502, client_id: 2, data_comanda: '2026-03-04', status: 'Livrată' },
          { id: 503, client_id: 1, data_comanda: '2026-03-10', status: 'Procesare' },
          { id: 504, client_id: 3, data_comanda: '2026-03-12', status: 'Livrată' },
          { id: 505, client_id: 4, data_comanda: '2026-03-15', status: 'Livrată' },
        ],
      },
      {
        name: 'detalii_comenzi',
        labelRo: 'detalii_comenzi',
        labelEn: 'detalii_comenzi (order_items)',
        descriptionRo: 'Tabel de legătură N:M între comenzi și produse.',
        descriptionEn: 'Many-to-many junction table linking orders to products.',
        columns: [
          { name: 'id', type: 'INT', isPrimaryKey: true, tooltipRo: 'Cheie Primară linie.', tooltipEn: 'Line item Primary Key.' },
          { name: 'comanda_id', type: 'INT', foreignKey: { table: 'comenzi', column: 'id' }, tooltipRo: 'FK -> comenzi.id.', tooltipEn: 'FK -> comenzi.id.' },
          { name: 'produs_id', type: 'INT', foreignKey: { table: 'produse', column: 'id' }, tooltipRo: 'FK -> produse.id.', tooltipEn: 'FK -> produse.id.' },
          { name: 'cantitate', type: 'INT', tooltipRo: 'Număr bucăți comandate.', tooltipEn: 'Quantity ordered.' },
        ],
        rows: [
          { id: 1, comanda_id: 501, produs_id: 10, cantitate: 3 },
          { id: 2, comanda_id: 501, produs_id: 11, cantitate: 5 },
          { id: 3, comanda_id: 502, produs_id: 12, cantitate: 4 },
          { id: 4, comanda_id: 503, produs_id: 13, cantitate: 2 },
          { id: 5, comanda_id: 504, produs_id: 11, cantitate: 2 },
          { id: 6, comanda_id: 505, produs_id: 10, cantitate: 2 },
          { id: 7, comanda_id: 505, produs_id: 14, cantitate: 6 },
        ],
      },
    ],
  },
};

export const SQL_KEYWORD_GUIDES: SqlKeywordGuide[] = [
  {
    keyword: 'SELECT',
    badgeRo: 'Etapa 6 (Proiecție)',
    badgeEn: 'Stage 6 (Projection)',
    syntax: 'SELECT col1, COUNT(*) AS total',
    descRo: 'Alege ce coloane sau calcule (SUM, AVG, COUNT) apar în tabelul final. Atenție: deși o scrii prima, baza de date o execută aproape la final!',
    descEn: 'Selects which columns or aggregate calculations appear in the final output. Even though you write it first, SQL evaluates it near the end!',
    example: 'SELECT nume, clasa FROM elevi;',
    pitfallRo: 'Evită SELECT * în aplicațiile mari dacă ai nevoie doar de 2 coloane — consumă memorie inutil.',
    pitfallEn: 'Avoid SELECT * in large apps if you only need 2 columns—it wastes bandwidth.',
    snippet: 'SELECT nume, clasa ',
  },
  {
    keyword: 'FROM',
    badgeRo: 'Etapa 1 (Sursa)',
    badgeEn: 'Stage 1 (Source)',
    syntax: 'FROM tabel [alias]',
    descRo: 'Prima etapă executată de motorul SQL! Încarcă tabelul de bază de pe disc în memorie înainte de orice filtru sau sortare.',
    descEn: 'First clause executed by the SQL engine! Loads the base table before any filter, grouping, or sorting.',
    example: 'FROM elevi e',
    pitfallRo: 'Dacă folosești alias (ex: e), folosește-l consecvent în tot query-ul.',
    pitfallEn: 'If you assign a table alias (e.g. e), use it consistently across SELECT, ON, and WHERE.',
    snippet: 'FROM elevi ',
  },
  {
    keyword: 'JOIN',
    badgeRo: 'Etapa 2 (Legătură FK)',
    badgeEn: 'Stage 2 (FK Link)',
    syntax: 'INNER JOIN t2 ON t1.id = t2.fk_id',
    descRo: 'Unește două tabele pe baza unei Chei Primare (PK) și a unei Chei Străine (FK). INNER păstrează potrivirile; LEFT păstrează tot tabelul stâng (cu NULL unde lipsesc).',
    descEn: 'Combines two tables via a Primary Key & Foreign Key match. INNER keeps matches only; LEFT keeps every left row (filling unmatched columns with NULL).',
    example: 'FROM elevi e LEFT JOIN note n ON e.id = n.elev_id',
    pitfallRo: 'Nu uita clauza ON! Fără ea obții produs cartezian (fiecare rând × fiecare rând).',
    pitfallEn: 'Never forget the ON condition—omitting it causes a huge Cartesian cross join.',
    snippet: 'INNER JOIN note ON elevi.id = note.elev_id ',
  },
  {
    keyword: 'WHERE',
    badgeRo: 'Etapa 3 (Filtrare rânduri)',
    badgeEn: 'Stage 3 (Row Filter)',
    syntax: 'WHERE conditie AND / OR ...',
    descRo: 'Filtrează rândurile individuale ÎNAINTE de gruparea GROUP BY. Suportă =, >, <, LIKE, IN, BETWEEN și IS NULL.',
    descEn: 'Filters individual rows BEFORE grouping. Supports =, >, <, LIKE, IN, BETWEEN, and IS NULL.',
    example: "WHERE clasa = '8A' AND puncte_arky >= 800",
    pitfallRo: 'Nu poți pune funcții agregate (SUM, COUNT) în WHERE — pentru ele folosești HAVING! Iar NULL se verifică cu IS NULL, nu = NULL.',
    pitfallEn: 'Aggregates like COUNT/SUM cannot go in WHERE—use HAVING for groups, and use IS NULL instead of = NULL.',
    snippet: "WHERE clasa = '8A' ",
  },
  {
    keyword: 'GROUP BY',
    badgeRo: 'Etapa 4 (Grupare)',
    badgeEn: 'Stage 4 (Grouping)',
    syntax: 'GROUP BY col1, col2',
    descRo: 'Strânge rândurile cu aceeași valoare într-un singur „pachet” (ex: pe clase sau pe elev) ca să poți aplica COUNT, AVG, SUM, MAX.',
    descEn: 'Buckets rows sharing identical values into summary groups so COUNT, AVG, SUM, or MAX can evaluate per bucket.',
    example: 'SELECT clasa, COUNT(*) AS nr FROM elevi GROUP BY clasa;',
    pitfallRo: 'Orice coloană neagregată din SELECT trebuie să apară în GROUP BY.',
    pitfallEn: 'Any non-aggregated column in SELECT must be listed in GROUP BY.',
    snippet: 'GROUP BY clasa ',
  },
  {
    keyword: 'HAVING',
    badgeRo: 'Etapa 5 (Filtrare grupuri)',
    badgeEn: 'Stage 5 (Group Filter)',
    syntax: 'HAVING COUNT(*) >= 2',
    descRo: 'Filtrează grupurile create de GROUP BY DUPĂ calcularea agregatelor (spre deosebire de WHERE care filtrează rânduri individuale).',
    descEn: 'Filters already-grouped buckets AFTER aggregates are computed (unlike WHERE which filters individual rows earlier).',
    example: 'GROUP BY elev_id HAVING AVG(valoare) >= 9',
    pitfallRo: 'Folosește WHERE pentru condiții simple pe rânduri și HAVING doar pentru condiții pe grupuri agregate.',
    pitfallEn: 'Use WHERE for row-level predicates and save HAVING for aggregate group conditions.',
    snippet: 'HAVING COUNT(*) >= 2 ',
  },
  {
    keyword: 'ORDER BY',
    badgeRo: 'Etapa 7 (Sortare)',
    badgeEn: 'Stage 7 (Sorting)',
    syntax: 'ORDER BY col DESC, col2 ASC',
    descRo: 'Ordonează tabelul rezultat crescător (ASC, implicit) sau descrescător (DESC). Se execută după SELECT.',
    descEn: 'Sorts the projected result ascending (ASC, default) or descending (DESC) after SELECT.',
    example: 'ORDER BY puncte_arky DESC',
    pitfallRo: 'ORDER BY fără LIMIT sortează tot setul de date; adaugă DESC explicit pentru top-uri.',
    pitfallEn: 'Always specify DESC explicitly when building leaderboards.',
    snippet: 'ORDER BY puncte_arky DESC ',
  },
  {
    keyword: 'LIMIT',
    badgeRo: 'Etapa 8 (Trunchiere)',
    badgeEn: 'Stage 8 (Cap rows)',
    syntax: 'LIMIT 3',
    descRo: 'Păstrează doar primele N rânduri după sortare — esențial pentru clasamente Top 3 / Top 5 și paginare.',
    descEn: 'Caps output to the first N rows after sorting—essential for Top-N leaderboards and pagination.',
    example: 'ORDER BY puncte_arky DESC LIMIT 3;',
    pitfallRo: 'LIMIT fără ORDER BY returnează rânduri într-o ordine arbitrară!',
    pitfallEn: 'Using LIMIT without ORDER BY returns arbitrary rows!',
    snippet: 'LIMIT 3;',
  },
];

export const SQL_PRESETS: SqlPreset[] = [
  {
    id: 'preset_top_students',
    datasetId: 'school',
    titleRo: '1. Top 3 Elevi (WHERE + ORDER BY + LIMIT)',
    titleEn: '1. Top 3 Students (WHERE + ORDER BY + LIMIT)',
    descRo: 'Filtrează elevii cu peste 750 puncte Arky și îi sortează descrescător.',
    descEn: 'Filters students above 750 Arky points and ranks top 3 descending.',
    sql: `SELECT nume, clasa, oras, puncte_arky
FROM elevi
WHERE puncte_arky >= 750
ORDER BY puncte_arky DESC
LIMIT 3;`,
  },
  {
    id: 'preset_inner_join',
    datasetId: 'school',
    titleRo: '2. INNER JOIN pe 3 Tabele (Elevi + Note + Cursuri)',
    titleEn: '2. 3-Table INNER JOIN (Students + Grades + Courses)',
    descRo: 'Conectează elevii cu notele și numele cursurilor folosind cheile străine.',
    descEn: 'Joins students, grades, and course titles via foreign keys.',
    sql: `SELECT e.nume, c.titlu AS curs, n.valoare AS nota
FROM elevi e
INNER JOIN note n ON e.id = n.elev_id
INNER JOIN cursuri c ON n.curs_id = c.id
WHERE n.valoare >= 9
ORDER BY n.valoare DESC;`,
  },
  {
    id: 'preset_left_join_null',
    datasetId: 'school',
    titleRo: '3. LEFT JOIN & Detectare NULL (Cine n-are note?)',
    titleEn: '3. LEFT JOIN & NULL Detection (Unassessed Students)',
    descRo: 'Observă cum LEFT JOIN păstrează elevii fără note, completând cu NULL!',
    descEn: 'See how LEFT JOIN preserves students without grades by filling NULL!',
    sql: `SELECT e.nume, e.clasa, n.valoare AS nota
FROM elevi e
LEFT JOIN note n ON e.id = n.elev_id
ORDER BY e.id ASC;`,
  },
  {
    id: 'preset_group_having',
    datasetId: 'school',
    titleRo: '4. Medii cu GROUP BY + HAVING',
    titleEn: '4. Student Averages with GROUP BY + HAVING',
    descRo: 'Calculează media și numărul de note per elev, păstrând mediile >= 9.',
    descEn: 'Aggregates grade count & average per student, filtering groups with AVG >= 9.',
    sql: `SELECT e.nume, COUNT(*) AS nr_note, AVG(n.valoare) AS media
FROM elevi e
INNER JOIN note n ON e.id = n.elev_id
GROUP BY e.nume
HAVING AVG(n.valoare) >= 9
ORDER BY media DESC;`,
  },
  {
    id: 'preset_shop_revenue',
    datasetId: 'shop',
    titleRo: '5. Magazin Tech: Valoare Comandă (JOIN + Calcul)',
    titleEn: '5. Tech Store: Order Revenue (Multi-Join)',
    descRo: 'Calculează valoarea pe produs = cantitate * pret pentru fiecare comandă.',
    descEn: 'Calculates quantity * price line revenue across customers and orders.',
    sql: `SELECT cl.nume AS client, p.nume AS produs, d.cantitate, p.pret, d.cantitate * p.pret AS total_ron
FROM clienti cl
INNER JOIN comenzi co ON cl.id = co.client_id
INNER JOIN detalii_comenzi d ON co.id = d.comanda_id
INNER JOIN produse p ON d.produs_id = p.id
ORDER BY total_ron DESC;`,
  },
  {
    id: 'preset_sqli_demo',
    datasetId: 'school',
    titleRo: '6. Demo Securitate: Cum arată SQL Injection?',
    titleEn: '6. Security Demo: Spotting SQL Injection (OR 1=1)',
    descRo: 'Simulează un atac clasic OR 1=1 ca să vezi alerta de securitate și de ce folosim Prepared Statements.',
    descEn: 'Simulate an OR 1=1 tautology to inspect why parameterized queries prevent data leaks.',
    isSecurityDemo: true,
    sql: `SELECT id, nume, clasa, puncte_arky
FROM elevi
WHERE clasa = '9Z' OR 1=1;`,
  },
];

export const SQL_CHALLENGES: SqlChallenge[] = [
  {
    id: 'sql_c1_clasa_8',
    datasetId: 'school',
    order: 1,
    rewardCoins: 30,
    titleRo: 'Elevii din clasa 8A sau 8B cu minim 800 puncte',
    titleEn: 'Grade 8 Students with >= 800 Points',
    briefRo: 'Afișează coloanele nume și puncte_arky pentru elevii care au clasa IN (\'8A\', \'8B\') și puncte_arky >= 800.',
    briefEn: 'Select nume and puncte_arky for students where clasa IN (\'8A\', \'8B\') AND puncte_arky >= 800.',
    hintRo: "Folosește: SELECT nume, puncte_arky FROM elevi WHERE clasa IN ('8A', '8B') AND puncte_arky >= 800;",
    hintEn: "Try: SELECT nume, puncte_arky FROM elevi WHERE clasa IN ('8A', '8B') AND puncte_arky >= 800;",
    starterSql: `SELECT nume, puncte_arky
FROM elevi
WHERE clasa = '8A';`,
    validate: (res) => {
      if (!res.success) return { passed: false, feedbackRo: 'Corectează sintaxa interogării.', feedbackEn: 'Fix the SQL syntax error first.' };
      const names = res.rows.map((r) => String(r.nume || '')).sort();
      const expected = ['Ana Ionescu', 'Vlad Popescu'].sort();
      const passed = JSON.stringify(names) === JSON.stringify(expected) && res.columns.includes('nume') && res.columns.includes('puncte_arky');
      return {
        passed,
        feedbackRo: passed ? 'Exact! Doar Ana Ionescu (980) și Vlad Popescu (850) respectă ambele condiții.' : `Așteptam 2 elevi (Ana Ionescu, Vlad Popescu) cu coloanele nume și puncte_arky; am primit ${res.rows.length} rânduri.`,
        feedbackEn: passed ? 'Spot on! Only Ana Ionescu (980) and Vlad Popescu (850) match both criteria.' : `Expected 2 students (Ana Ionescu, Vlad Popescu) with nume & puncte_arky; got ${res.rows.length} rows.`,
      };
    },
  },
  {
    id: 'sql_c2_join_grades',
    datasetId: 'school',
    order: 2,
    rewardCoins: 40,
    titleRo: 'Notele de 10 cu Nume Elev & Titlu Curs (JOIN)',
    titleEn: 'Perfect 10 Grades with Student & Course (JOIN)',
    briefRo: 'Folosește INNER JOIN între elevi, note și cursuri ca să afișezi nume, titlu și valoare pentru toate notele egale cu 10.',
    briefEn: 'Use INNER JOIN across elevi, note, and cursuri to list nume, titlu, and valoare where valoare = 10.',
    hintRo: 'Unește elevi.id = note.elev_id și note.curs_id = cursuri.id, apoi filtrează WHERE n.valoare = 10.',
    hintEn: 'Join elevi.id = note.elev_id and note.curs_id = cursuri.id, then filter WHERE n.valoare = 10.',
    starterSql: `SELECT e.nume, c.titlu, n.valoare
FROM elevi e
INNER JOIN note n ON e.id = n.elev_id
INNER JOIN cursuri c ON n.curs_id = c.id;`,
    validate: (res) => {
      if (!res.success) return { passed: false, feedbackRo: 'Verifică clauza JOIN.', feedbackEn: 'Check your JOIN syntax.' };
      const allTen = res.rows.length === 4 && res.rows.every((r) => Number(r.valoare) === 10 && r.nume && r.titlu);
      return {
        passed: allTen,
        feedbackRo: allTen ? 'Bravo! Ai găsit toate cele 4 note de 10 cu relațiile PK/FK corecte.' : `Sunt exact 4 note de 10 în catalog. Ai obținut ${res.rows.length} rânduri.`,
        feedbackEn: allTen ? 'Great job! All 4 grades of 10 matched cleanly across 3 tables.' : `There are exactly 4 grades of 10 in the gradebook. You returned ${res.rows.length} rows.`,
      };
    },
  },
  {
    id: 'sql_c3_left_join_null',
    datasetId: 'school',
    order: 3,
    rewardCoins: 45,
    titleRo: 'Găsește elevul fără nicio notă (LEFT JOIN + IS NULL)',
    titleEn: 'Find the Unassessed Student (LEFT JOIN + IS NULL)',
    briefRo: 'Folosește LEFT JOIN între elevi și note și filtrează cu WHERE n.id IS NULL ca să îl găsești pe elevul care nu are încă nicio notă!',
    briefEn: 'Use LEFT JOIN from elevi to note and filter WHERE n.id IS NULL to find the student without any grades!',
    hintRo: 'SELECT e.nume, e.clasa FROM elevi e LEFT JOIN note n ON e.id = n.elev_id WHERE n.id IS NULL;',
    hintEn: 'SELECT e.nume, e.clasa FROM elevi e LEFT JOIN note n ON e.id = n.elev_id WHERE n.id IS NULL;',
    starterSql: `SELECT e.nume, e.clasa
FROM elevi e
LEFT JOIN note n ON e.id = n.elev_id;`,
    validate: (res, raw) => {
      if (!res.success) return { passed: false, feedbackRo: 'Eroare SQL.', feedbackEn: 'SQL syntax error.' };
      const passed = res.rows.length === 1 && res.rows[0].nume === 'Alex Stoica' && /LEFT\s+(OUTER\s+)?JOIN/i.test(raw) && /IS\s+NULL/i.test(raw);
      return {
        passed,
        feedbackRo: passed ? 'Excelent! LEFT JOIN + IS NULL este tehnica clasică de găsire a înregistrărilor fără corespondent.' : 'Trebuie să obții exact 1 rând (Alex Stoica) folosind LEFT JOIN și IS NULL.',
        feedbackEn: passed ? 'Awesome! LEFT JOIN + IS NULL is the canonical anti-join pattern.' : 'Return exactly 1 row (Alex Stoica) using LEFT JOIN and IS NULL.',
      };
    },
  },
  {
    id: 'sql_c4_group_by_count',
    datasetId: 'school',
    order: 4,
    rewardCoins: 45,
    titleRo: 'Numărul de elevi pe fiecare clasă (GROUP BY)',
    titleEn: 'Count Students per Class (GROUP BY)',
    briefRo: 'Grupează tabelul elevi după coloana clasa și afișează clasa și COUNT(*) AS total_elevi, ordonat descrescător după total_elevi.',
    briefEn: 'Group elevi by clasa and return clasa alongside COUNT(*) AS total_elevi, sorted descending by total_elevi.',
    hintRo: 'SELECT clasa, COUNT(*) AS total_elevi FROM elevi GROUP BY clasa ORDER BY total_elevi DESC;',
    hintEn: 'SELECT clasa, COUNT(*) AS total_elevi FROM elevi GROUP BY clasa ORDER BY total_elevi DESC;',
    starterSql: `SELECT clasa
FROM elevi;`,
    validate: (res) => {
      if (!res.success) return { passed: false, feedbackRo: 'Verifică GROUP BY.', feedbackEn: 'Check GROUP BY clause.' };
      const passed =
        res.rows.length === 4 &&
        res.rows[0].clasa !== undefined &&
        res.rows.some((r) => String(r.clasa) === '8A' && Number(r.total_elevi ?? Object.values(r)[1]) === 2);
      return {
        passed,
        feedbackRo: passed ? 'Perfect! 4 clase distincte agregate curat cu GROUP BY.' : 'Așteptam 4 clase (8A: 2, 7B: 2, 8B: 2, 7A: 1) cu COUNT(*).',
        feedbackEn: passed ? 'Perfect! 4 classes aggregated cleanly via GROUP BY.' : 'Expected 4 classes (8A: 2, 7B: 2, 8B: 2, 7A: 1) using COUNT(*).',
      };
    },
  },
  {
    id: 'sql_c5_shop_top_product',
    datasetId: 'shop',
    order: 5,
    rewardCoins: 50,
    titleRo: 'Magazin Tech: Top 2 Cele mai scumpe produse de Robotică/Senzori',
    titleEn: 'Tech Store: Top 2 Most Expensive Products >= 30 RON',
    briefRo: 'Din tabelul produse, afișează nume, categorie și pret pentru produsele cu pret >= 30, ordonate descrescător după pret, LIMIT 2.',
    briefEn: 'From produse, return nume, categorie, and pret where pret >= 30, ordered descending by pret with LIMIT 2.',
    hintRo: 'SELECT nume, categorie, pret FROM produse WHERE pret >= 30 ORDER BY pret DESC LIMIT 2;',
    hintEn: 'SELECT nume, categorie, pret FROM produse WHERE pret >= 30 ORDER BY pret DESC LIMIT 2;',
    starterSql: `SELECT nume, categorie, pret
FROM produse;`,
    validate: (res) => {
      if (!res.success) return { passed: false, feedbackRo: 'Verifică sintaxa.', feedbackEn: 'Check syntax.' };
      const passed =
        res.rows.length === 2 &&
        res.rows[0].nume === 'Arduino Uno R3 Kit' &&
        res.rows[1].nume === 'Placa ESP32 Wi-Fi';
      return {
        passed,
        feedbackRo: passed ? 'Corect! Arduino Uno R3 Kit (145 RON) și Placa ESP32 Wi-Fi (55 RON).' : 'Verifică filtrul WHERE pret >= 30, sortarea DESC și LIMIT 2.',
        feedbackEn: passed ? 'Correct! Arduino Uno R3 Kit (145 RON) and ESP32 Wi-Fi (55 RON).' : 'Ensure WHERE pret >= 30, ORDER BY pret DESC, and LIMIT 2.',
      };
    },
  },
  {
    id: 'sql_c6_shop_client_orders',
    datasetId: 'shop',
    order: 6,
    rewardCoins: 60,
    titleRo: 'Magazin Tech: Total Bucăți Comandate per Produs (JOIN + SUM + HAVING)',
    titleEn: 'Tech Store: Units Sold per Product (JOIN + SUM + HAVING)',
    briefRo: 'Unește produse cu detalii_comenzi și afișează p.nume, SUM(d.cantitate) AS bucati pentru produsele care au minim 5 bucăți comandate (HAVING SUM(d.cantitate) >= 5).',
    briefEn: 'Join produse with detalii_comenzi, returning p.nume and SUM(d.cantitate) AS bucati where HAVING SUM(d.cantitate) >= 5.',
    hintRo: 'SELECT p.nume, SUM(d.cantitate) AS bucati FROM produse p INNER JOIN detalii_comenzi d ON p.id = d.produs_id GROUP BY p.nume HAVING SUM(d.cantitate) >= 5;',
    hintEn: 'SELECT p.nume, SUM(d.cantitate) AS bucati FROM produse p INNER JOIN detalii_comenzi d ON p.id = d.produs_id GROUP BY p.nume HAVING SUM(d.cantitate) >= 5;',
    starterSql: `SELECT p.nume, SUM(d.cantitate) AS bucati
FROM produse p
INNER JOIN detalii_comenzi d ON p.id = d.produs_id
GROUP BY p.nume;`,
    validate: (res) => {
      if (!res.success) return { passed: false, feedbackRo: 'Verifică GROUP BY și HAVING.', feedbackEn: 'Check GROUP BY and HAVING.' };
      const names = res.rows.map((r) => String(r.nume || '')).sort();
      const expected = ['Arduino Uno R3 Kit', 'Senzor Gaz MQ-2', 'Senzor Ultrasonic HC-SR04'].sort();
      const passed = JSON.stringify(names) === JSON.stringify(expected);
      return {
        passed,
        feedbackRo: passed ? 'Maestru SQL! Ai combinat JOIN + GROUP BY + SUM + HAVING fără greșeală.' : 'Așteptam cele 3 produse cu >= 5 bucăți vândute (Senzor Ultrasonic: 7, Senzor Gaz: 6, Arduino Kit: 5).',
        feedbackEn: passed ? 'SQL Master! You combined JOIN + GROUP BY + SUM + HAVING cleanly.' : 'Expected the 3 products with >= 5 total units sold.',
      };
    },
  },
];

export const SQL_LAB_FAQS = [
  {
    qRo: 'Care este ordinea reală în care se execută un query SQL față de ordinea în care îl scriem?',
    qEn: 'What is the real SQL execution order vs the written clause order?',
    aRo: 'Deși scriem SELECT primul, motorul bazei de date execută în ordine: 1) FROM, 2) JOIN, 3) WHERE, 4) GROUP BY, 5) HAVING, 6) SELECT, 7) ORDER BY și 8) LIMIT. De aceea Inspectorul de Pipeline din ArkyEdu îți arată exact ce rânduri rămân după fiecare etapă.',
    aEn: 'Even though SELECT is written first, SQL engines evaluate clauses in logical order: 1) FROM, 2) JOIN, 3) WHERE, 4) GROUP BY, 5) HAVING, 6) SELECT, 7) ORDER BY, and 8) LIMIT.',
  },
  {
    qRo: 'Care este diferența dintre INNER JOIN și LEFT JOIN în bazele de date relaționale?',
    qEn: 'What is the difference between INNER JOIN and LEFT JOIN?',
    aRo: 'INNER JOIN păstrează doar rândurile care au corespondent în ambele tabele (intersecția). LEFT JOIN păstrează toate rândurile din tabelul din stânga chiar dacă nu există potrivire în dreapta, completând coloanele lipsă cu NULL (ideal pentru a găsi elevii fără note sau clienții fără comenzi).',
    aEn: 'INNER JOIN keeps only matching rows across both tables. LEFT JOIN keeps every row from the left table and fills unmatched right-side columns with NULL—great for finding missing links.',
  },
  {
    qRo: 'De ce nu pot folosi COUNT(*) sau AVG() în clauza WHERE?',
    qEn: 'Why cannot aggregates like COUNT(*) or AVG() be used inside WHERE?',
    aRo: 'Pentru că WHERE filtrează rândurile individuale ÎNAINTE ca GROUP BY să formeze grupurile și înainte să fie calculate mediile sau totalurile. Filtrarea după rezultate agregate se face întotdeauna cu clauza HAVING după GROUP BY.',
    aEn: 'Because WHERE filters individual rows BEFORE GROUP BY forms buckets. Any filter on COUNT, SUM, AVG, MIN, or MAX belongs in the HAVING clause.',
  },
  {
    qRo: 'Ce este o Cheie Primară (PK) și o Cheie Străină (FK)?',
    qEn: 'What are Primary Keys (PK) and Foreign Keys (FK)?',
    aRo: 'Cheia Primară (PK) identifică unic fiecare rând dintr-un tabel (ex: elevi.id). Cheia Străină (FK) dintr-un alt tabel (ex: note.elev_id) face trimitere către acel id, legând tabelele fără a duplica datele.',
    aEn: 'A Primary Key (PK) uniquely identifies each row in a table (e.g., elevi.id). A Foreign Key (FK) in a child table (e.g., note.elev_id) points to that PK to connect tables without duplicating data.',
  },
];
