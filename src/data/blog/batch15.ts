import { BlogArticle } from './types';

export const BLOG_BATCH_15: BlogArticle[] = [
  {
    id: 'ce-este-algoritm-ip-dns-iot-llm-ghid-complet-tic',
    category: 'ai-skills',
    gradeTagRo: 'Enciclopedie „Ce este X?” · Clasele V–VIII, Liceu & Quiz',
    gradeTagEn: '“What Is X?” Encyclopedia · Grades 5–8, High School & Quiz',
    publishedAt: '2026-12-17',
    updatedAt: '2026-12-17',
    featured: true,
    ro: {
      slug: 'ce-este-un-algoritm-ip-dns-iot-llm-explicat-simplu',
      title: 'Ce este un Algoritm, IP, DNS, HTTPS, IoT, SQL, API sau LLM? Ghid Complet „Ce este X?” Explicat Simplu cu Exemple',
      metaTitle: 'Ce este Algoritm, IP, DNS, IoT, LLM? Ghid Complet | ArkyEdu',
      metaDescription: 'Ce este un algoritm, o adresă IP, DNS, HTTPS, IoT, SQL, API sau un LLM? 63 definiții „Ce este X?” explicate simplu cu exemple reale, cod și quiz interactiv.',
      keywords: 'ce este un algoritm, ce este o adresa ip, ce este dns, ce este https, ce este iot, ce este un llm, ce este un token ai, ce este rag ai, ce este phishing, ce este big o, ce este sql, ce este un api, ce este json, ce este cache ram, ce este un qubit, informatica tic explicat simplu, milionarul tic',
      breadcrumbLabel: 'Ce este X? Ghid Complet TIC',
      categoryLabel: 'AI & Fundamente TIC',
      readTime: '16 min citire',
      tldrTitle: 'Răspuns Rapid (TL;DR — Citabil Instant)',
      tldr: 'Un algoritm este o secvență finită de pași clari pentru a rezolva o problemă (precum GPS-ul); o adresă IP este adresa numerică unică a dispozitivului în rețea, tradusă din nume de site prin DNS; HTTPS criptează traficul pe web; IoT conectează obiecte fizice cu senzori la Internet; SQL interoghează baze de date; un API leagă două aplicații prin JSON; iar un LLM este un model AI antrenat pe texte și cod care prezice tokeni și poate folosi RAG (căutare în surse reale) pentru a evita halucinațiile.',
      intro: 'Întrebările de forma „Ce este un algoritm?”, „Ce este un IP?”, „Ce este IoT?” sau „Ce este un LLM?” sunt printre cele mai căutate concepte din Informatică și TIC de către elevi, părinți și cursanți. Acest ghid enciclopedic — conectat direct cu jocul interactiv „Milionarul TIC: Ce este X?” (63 de concepte) și modul competitiv 1v1 — oferă definiții clare de tip Answer-First, analogii de zi cu zi, exemple reale de cod și tabele comparative rapide.',
      sections: [
        {
          id: 'ce-este-algoritm-variabila-recursivitate-big-o',
          heading: '1. Algoritmi & Programare: Ce este un Algoritm, Variabilă, if-else, Recursivitate, Big-O & Compilator?',
          paragraphs: [
            'Un algoritm este exact ca o rețetă de gătit pentru calculator: o succesiune finită, clară și ordonată de pași care transformă datele de intrare în rezultatul dorit. De exemplu, pașii prin care Google Maps calculează traseul cel mai rapid evitând traficul sau algoritmul de căutare binară pe o listă sortată formează algoritmi reali.',
            'Pentru a scrie un algoritm în cod, folosim variabile (cutii cu nume în memorie, ex. `scor = 0`), structuri decizionale `if-else` (dacă condiția e adevărată / falsă), logică booleană (`AND`, `OR`, `NOT`), bucle `for` / `while` și liste indexate (`Array`, unde primul element are de obicei indexul `0`). Înainte de a scrie cod C++ sau Python, programatorii schițează ideea în pseudocod, apoi depanează erorile (`Bug`) prin `Debugging`.'
          ],
          table: {
            caption: 'Concepte fundamentale de Algoritmică & Programare — Definiție simplă și Exemplu concret',
            headers: ['Întrebare „Ce este X?”', 'Definiție scurtă (Answer-First)', 'Exemplu concret de școală / realitate'],
            rows: [
              ['Ce este un Algoritm?', 'Secvență finită și neambiguă de instrucțiuni pentru rezolvarea unei probleme.', 'Căutarea unui nume într-un catalog ordonat alfabetic sau calculul mediei.'],
              ['Ce este o Variabilă?', 'Spațiu etichetat în memorie care păstrează o valoare modificabilă.', 'let scor = 10; (crește la scor = scor + 5 după fiecare răspuns).'],
              ['Ce este o Buclă (for / while)?', 'Structură repetitivă ce execută un bloc cât timp o condiție e adevărată.', 'for (int i = 1; i <= 10; i++) afișează numerele 1..10 fără 10 linii copiate.'],
              ['Ce este Recursivitatea?', 'O funcție care se apelează pe sine pe subprobleme mai mici, cu caz de oprire.', 'Factorial: n! = n * (n-1)! cu oprire obligatorie la n <= 1 (altfel Stack Overflow).'],
              ['Ce este Notația Big-O?', 'Măsoară cum crește timpul de rulare când volumul de date n devine uriaș.', 'Căutarea binară O(log n) găsește din 1.000.000 itemi în ~20 de pași; O(n²) ar face trilioane.'],
              ['Ce este Compilator vs Interpretor?', 'Compilatorul traduce tot codul în .exe înainte; interpretorul execută linie cu linie.', 'C++ este compilat (viteză maximă în jocuri), Python clasic folosește interpretor.']
            ]
          },
          codeBlock: {
            title: 'algoritm_cautare_binara.cpp — Exemplu C++ O(log n) vs O(n) (Rulează în ArkyEdu Sandbox)',
            language: 'cpp',
            code: `#include <iostream>
using namespace std;

// Condiție obligatorie pentru Căutarea Binară: vectorul trebuie să fie SORTAT!
int binarySearch(int v[], int n, int target) {
    int st = 0, dr = n - 1, pasi = 0;
    while (st <= dr) {
        pasi++;
        int mid = st + (dr - st) / 2;
        if (v[mid] == target) {
            cout << "Gasit in " << pasi << " pasi la index " << mid << "\\n";
            return mid;
        }
        if (v[mid] < target) st = mid + 1;
        else dr = mid - 1;
    }
    return -1;
}

int main() {
    int scoruri[] = {100, 200, 500, 1000, 2000, 32000, 1000000};
    binarySearch(scoruri, 7, 32000);
    return 0;
}`,
            caption: 'Indexarea într-un Array pornește de la 0 (`scoruri[0] = 100`), iar formula `st + (dr - st) / 2` evită overflow-ul.'
          }
        },
        {
          id: 'ce-este-ip-dns-url-https-api-json',
          heading: '2. Internet & Web: Ce este o Adresă IP, DNS, URL, HTTPS, Ping, Firewall, VPN, API & JSON?',
          paragraphs: [
            'De fiecare dată când deschizi un site precum `https://www.arkyedu.com/blog/`, în culise colaborează mai multe protocoale esențiale. Adresa IP (ex. `192.168.1.1` în IPv4 sau format lung hex în IPv6) este adresa poștală numerică a dispozitivului în rețea, în timp ce adresa MAC este seria fizică unică gravată pe placa de rețea din fabrică.',
            'Pentru că oamenii nu rețin numere IP, DNS-ul (Domain Name System) acționează ca „agenda telefonică” a Internetului și traduce numele ușor de citit (`arkyedu.com`) în IP-ul serverului. Conexiunea folosește apoi protocolul HTTPS (`S` = Secure, pe portul standard `443`), care criptează traficul SSL/TLS astfel încât parolele și cookie-urile de sesiune să nu poată fi citite pe Wi-Fi public. Între aplicații și servere, datele circulă curat printr-un API („chelnerul” digital) în format JSON (`{"nume": "Alex", "xp": 2400}`).'
          ],
          table: {
            caption: 'Dicționar rapid Internet, Rețele & Web — Diferențe esențiale la testele TIC',
            headers: ['Termen căutat', 'Ce este (pe scurt)', 'Exemplu / Comparație anti-confuzie'],
            rows: [
              ['Adresă IP vs MAC', 'IP = adresa temporară de rețea; MAC = seria hardware permanentă a plăcii.', 'Când te muți din acasă la școală, IP-ul se schimbă, MAC-ul rămâne identic.'],
              ['DNS & URL', 'DNS traduce domeniul în IP; URL-ul este adresa completă a resursei web.', 'URL: https://arkyedu.com/arcade · Domeniu: arkyedu.com · Protocol: HTTPS.'],
              ['Browser vs Motor Căutare', 'Browserul (Chrome/Firefox) afișează pagini; Motorul (Google) indexează site-uri.', 'Browserul e mașina; motorul de căutare e harta pe care o deschizi în el.'],
              ['Ping vs Bandwidth', 'Ping (ms) = timpul dus-întors al unui pachet; Bandwidth (Mbps) = capacitatea maximă.', 'Bandwidth = lățimea autostrăzii; Ping = viteza de reacție a unei mașini (ideal < 30 ms).'],
              ['Firewall vs VPN', 'Firewall-ul filtrează conexiunile pe porturi; VPN-ul creează un tunel criptat.', 'Pe Wi-Fi public, VPN ascunde traficul și IP-ul; Firewall blochează intrușii.'],
              ['Cookie Web', 'Fișier text mic în browser ce păstrează sesiunea logată sau coșul de cumpărături.', 'Nu e virus — reține preferința RO/EN și scorul salvat local.'],
              ['API & JSON & CDN', 'API = interfață de cereri; JSON = format perechi cheie-valoare; CDN = servere locale rapide.', 'YouTube livrează clipul din nodul CDN cel mai apropiat de orașul tău.']
            ]
          }
        },
        {
          id: 'ce-este-cpu-ram-cache-ssd-binar-qubit',
          heading: '3. Hardware & Arhitectură: Ce este CPU, GPU, RAM, Cache L1/L2/L3, SSD, Sistem Binar, Unicode & Qubit?',
          paragraphs: [
            'Toate calculatoarele moderne funcționează pe baza Sistemului Binar (doar cifrele `0` și `1` — curent oprit / pornit). Un singur `0` sau `1` se numește Bit (`b`), iar gruparea a `8 Biți` formează `1 Byte` (`B` / Octet) — motiv pentru care o conexiune de `100 Mbps` (Megabiți/s) descarcă practic cu maximum `12,5 MB/s` (Megabytes/s). Textul cu diacritice (`ă, î, ș, ț`) și emoji-urile (`🚀`) sunt codificate universal prin Unicode (`UTF-8`), succesorul mult mai cuprinzător al vechiului tabel `ASCII`.',
            'În interiorul carcasei, BIOS/UEFI este primul micro-program care pornește componentele înainte să încarce Sistemul de Operare (Windows, Linux, Android, macOS). Procesorul (`CPU`) este creierul instrucțiunilor secvențiale, ajutat de minuscula și ultrarapida memorie `Cache L1/L2/L3` integrată direct pe cip, `RAM`-ul volatil (biroul de lucru care se golește când oprești PC-ul), `SSD`-ul flash fără piese în mișcare (de 5–10 ori mai rapid decât un `HDD` magnetic) și `GPU`-ul cu mii de nuclee pentru grafică 3D și inteligență artificială în paralel.'
          ],
          callout: {
            title: 'Bit clasic vs. Qubit (Calcul Cuantic) — Cum să explici simplu',
            text: 'Un bit clasic este ca o monedă așezată pe masă: ori 0, ori 1. Un Qubit este ca moneda cât timp se învârte în aer — se află într-o superpoziție cuantică de 0 și 1 simultan până la măsurare, permițând calculatoarelor cuantice să accelereze simularea moleculelor de medicamente sau criptografia post-cuantică.',
            variant: 'tip'
          }
        },
        {
          id: 'ce-este-phishing-2fa-ransomware-hashing-zero-day-sql-injection',
          heading: '4. Securitate Cibernetică: Ce este Phishing, Inginerie Socială, 2FA, Ransomware, Hashing, Zero-Day & SQL Injection?',
          paragraphs: [
            'Securitatea cibernetică începe cu identificarea capcanelor psihologice. Phishing-ul folosește mesaje urgente și linkuri false (`g00gle-login.xyz`) pentru a fura parole, iar Ingineria Socială manipulează încrederea sau teama omului fără a sparge tehnic serverul. Soluția zilnică este un Password Manager (parole unice lungi pe fiecare site) + Autentificarea în doi pași (`2FA`: ceva ce știi + un cod temporar pe telefon).',
            'La nivel tehnic avansat, un site serios nu salvează niciodată parola ta în clar și nici măcar criptată reversibil: aplică Hashing (`SHA-256` / `bcrypt`), o amprentă matematică într-un singur sens care nu poate fi decriptată înapoi. Alte pericole majore sunt atacurile `DDoS` (inundarea unui server prin mii de dispozitive botnet), `Ransomware` (criptarea fișierelor pentru recompensă), breșele `Zero-Day` (pentru care producătorul a avut zero zile de pregătire a patch-ului) și `SQL Injection`.'
          ],
          callout: {
            title: 'Atenție la SQL Injection! Exemplu real de cod vulnerabil vs. sigur',
            text: 'Dacă un site lipește textul introdus de utilizator direct într-o comandă SQL (ex: SELECT * FROM users WHERE pass = \'\' OR 1=1 --\'), un atacator poate trece de autentificare fără parolă. Folosește întotdeauna interogări parametrizate (Prepared Statements), care tratează inputul exclusiv ca text simplu.',
            variant: 'warning'
          }
        },
        {
          id: 'ce-este-ai-ml-llm-token-prompt-halucinatie-rag',
          heading: '5. AI & Viitor: Ce este AI, Machine Learning, Rețea Neurală, LLM, Token, Prompt Engineering, Halucinație & RAG?',
          paragraphs: [
            'Inteligența Artificială (`AI`) este domeniul care construiește sisteme capabile să recunoască tipare și să rezolve probleme complexe, fără a avea nevoie de un corp fizic de robot. În interiorul ei, `Machine Learning` învață reguli din mii de exemple etichetate (ex. filtrul de Spam), iar rețelele neurale profunde (`Deep Learning`) ajustează milioane de ponderi matematice pe straturi inspirate de creier.',
            'Un `LLM` (Large Language Model) este modelul antrenat pe volume uriașe de text și cod care procesează informația în bucăți numite `Tokeni` (~3–4 caractere/silabă) și prezice cel mai probabil token următor. Pentru că prezice probabilități și nu verifică întotdeauna o enciclopedie, poate genera o „Halucinație AI” — o informație falsă spusă cu mare încredere. Tehnicile moderne precum `Prompt Engineering` (rol + context + format + exemple) și `RAG` (Retrieval-Augmented Generation — căutarea în documente reale actualizate înainte de generare) reduc drastic aceste erori.'
          ],
          table: {
            caption: 'Ghid AI 2026–2027 pentru Elevi & Profesori — Ce înseamnă fiecare termen',
            headers: ['Concept AI', 'Explicație într-o propoziție', 'De ce contează la școală și proiecte'],
            rows: [
              ['LLM (Large Language Model)', 'Model AI antrenat pe text și cod ce prezice inteligent tokeni în context.', 'Generează explicații, traduceri, rezumate și ajută la debugging.'],
              ['Token AI', 'Fragment de text (~3–4 caractere) în care modelul sparge propozițiile.', 'Fereastra de context (ex. 1M tokeni) arată cât text poate citi AI-ul odată.'],
              ['Halucinație AI', 'Momentul când AI-ul inventează convingător un fapt, an sau link inexistent.', 'Verifică mereu datele istorice, formulele și sursele bibliografice!'],
              ['RAG (Retrieval-Augmented Gen.)', 'Conectarea AI-ului la fișiere/surse reale pentru răspunsuri cu cartea deschisă.', 'Permite citarea exactă din manuale, PDF-uri sau fișiere llms.txt.'],
              ['Prompt Engineering', 'Formularea clară a cerinței cu rol, nivel de clasă, restricții și exemplu.', 'Transformă un răspuns generic într-o explicație perfectă pentru clasa ta.']
            ]
          }
        },
        {
          id: 'ce-este-iot-cloud-edge-docker-git-sql',
          heading: '6. IoT, Cloud & Dezvoltare Software: Ce este IoT, Cloud vs Edge Computing, Docker, Git & SQL?',
          paragraphs: [
            'IoT (`Internet of Things` / Internetul Lucrurilor) conectează obiecte zilnice dotate cu senzori și microcontrollere (precum Arduino, ESP32, becuri smart, termostate, brățări de puls) la Internet pentru automatizare. Când o mașină autonomă sau o cameră de securitate trebuie să reacționeze în milisecunde fără să aștepte un server îndepărtat, folosește `Edge Computing` — procesare locală chiar lângă senzor — în locul `Cloud Computing`-ului clasic.',
            'Pentru a lucra ca o echipă profesionistă, dezvoltatorii folosesc `Git` (controlul versiunilor cu `commit`-uri și ramuri pe GitHub), împachetează aplicațiile cu toate bibliotecile lor în containere `Docker` („rulează identic pe orice laptop și server”) și stochează datele relaționale în tabele interogate prin `SQL` (`SELECT`, `WHERE`, `JOIN`).'
          ],
          codeBlock: {
            title: 'interogare_sql_si_json.sql — Exemplu SQL + echivalent API JSON pentru clasament TIC',
            language: 'sql',
            code: `-- Interogare SQL sigură pentru top 5 elevi la Milionarul TIC:
SELECT nume_elev, clasa, xp_milionar
FROM elevi
WHERE clasa = '7B'
ORDER BY xp_milionar DESC
LIMIT 5;

/* Răspuns API în format JSON primit de browser:
{
  "quiz": "Milionarul TIC: Ce este X?",
  "totalQuestions": 63,
  "topScoreXP": 3000,
  "safeMilestones": [1000, 32000, 1000000]
}
*/`,
            caption: 'SQL selectează structurat din tabelele bazei de date, iar API-ul livrează rezultatul curat către browser în JSON.'
          }
        },
        {
          id: 'cum-inveti-ce-este-x-arcade-si-duel-1v1',
          heading: '7. Cum Testezi Toate Cele 63 de Concepte „Ce este X?”: Solo TV Show & Duel 1v1 Live',
          paragraphs: [
            'Memorarea mecanică a definițiilor se uită repede. Pe ArkyEdu am transformat exact aceste 63 de întrebări căutate în formatul clasic „Vreau să fiu Milionar” — atât solo (cu scară de 15 praguri, cronometru dinamic în josul ecranului, 4 ajutoare tactice și Enciclopedie deblocabilă 63/63), cât și într-un duel competitiv 1v1 contra unui coleg (cod de cameră din 4 caractere) sau contra Cyber-Bot-ului adaptiv!',
            'După FIECARE întrebare — indiferent dacă ai ales varianta corectă, ai greșit sau a expirat timpul — apare fereastra de explicație clară cu răspunsul corect, definiția simplă și exemplul real din viața de zi cu zi.'
          ],
          numberedSteps: [
            'Deschide jocul solo „Milionarul TIC: Ce este X?” din Arcade și alege modul Clasic (15 praguri până la 1.000.000 ByteCoins), Blitz Viteză sau Antrenament pe o categorie specifică.',
            'Folosește inteligent cele 4 ajutoare: 50:50 (elimină 2 greșite), Sondajul Clasei, Indiciul Arky AI și Schimbă Întrebarea, securizând pragurile garantate 1.000 și 32.000.',
            'Colecționează toate cele 63 de carduri în Enciclopedia Milionarului — algoritmul de extragere prioritizează mereu întrebările pe care nu le-ai văzut încă.',
            'Intră în „Milionarul TIC 1v1: Duelul Răspunsurilor” pentru 12 runde simultane cu bonus First-Strike (+50), bară Tug-of-War, sabotaje Blitz -4s / Static Blur / Mix A–D și scor echitabil pe clasament.'
          ]
        }
      ],
      checklistTitle: 'Checklist Rapid: Ce stăpânești din Enciclopedia „Ce este X?”',
      checklist: [
        'Diferențe esențiale: Bit vs Byte (1 Byte = 8 Biți), RAM (volatil) vs Cache vs SSD (permanent), CPU vs GPU.',
        'Internet & Web: Adresă IP vs MAC, DNS ca agendă telefonică, HTTPS (Port 443), Ping vs Bandwidth, API & JSON.',
        'Algoritmică: Algoritm, Variabile, Array (index 0), Bucle, Recursivitate cu caz de bază, Big-O `O(log n)` vs `O(n²)`.',
        'AI, Cloud & Cyber: Phishing, 2FA, Hashing vs Criptare, Zero-Day, LLM, Tokeni, Halucinații AI, RAG, IoT, Edge & Git.'
      ],
      faqs: [
        {
          question: 'Ce este un algoritm în informatică?',
          answer: 'Un algoritm este o succesiune finită, clară și ordonată de pași care transformă datele de intrare în rezultatul dorit — exact ca o rețetă de gătit sau calculul celei mai scurte rute în Google Maps.'
        },
        {
          question: 'Ce este o adresă IP și la ce folosește?',
          answer: 'O adresă IP (Internet Protocol, ex. 192.168.1.1 în IPv4) este identificatorul numeric unic al unui dispozitiv conectat la rețea, necesar pentru ca pachetele de date și paginile web să știe exact unde să ajungă.'
        },
        {
          question: 'Ce este DNS-ul pe Internet?',
          answer: 'DNS (Domain Name System) este „agenda telefonică” a Internetului care traduce automat numele de domeniu ușor de reținut (ex. arkyedu.com) în adresa IP numerică a serverului.'
        },
        {
          question: 'Care este diferența dintre HTTP și HTTPS?',
          answer: 'HTTPS (Hypertext Transfer Protocol Secure, portul 443) criptează comunicația dintre browser și site prin SSL/TLS, protejând parolele și cardurile, spre deosebire de vechiul HTTP unde datele circulă necriptate.'
        },
        {
          question: 'Ce este IoT (Internet of Things)?',
          answer: 'IoT (Internetul Lucrurilor) reprezintă rețeaua de obiecte fizice zilnice — smartwatch-uri, becuri, senzori meteo ESP32/Arduino, termostate și camere — dotate cu cipuri și conectate la Internet pentru a colecta și schimba date.'
        },
        {
          question: 'Ce este un LLM (Large Language Model) în Inteligența Artificială?',
          answer: 'Un LLM este un model AI antrenat pe volume masive de text și cod care procesează propozițiile în bucăți numite tokeni și prezice inteligent cel mai potrivit răspuns, cod sau rezumat în context.'
        },
        {
          question: 'Ce este un Token AI și ce este o Halucinație AI?',
          answer: 'Un Token este fragmentul de bază de text (~3–4 caractere/silabă) citit și generat de un LLM, iar o Halucinație AI apare atunci când modelul inventează cu mare încredere un fapt, an sau link inexistent.'
        },
        {
          question: 'Ce este tehnica RAG (Retrieval-Augmented Generation)?',
          answer: 'RAG conectează un model AI la o bază reală și actualizată de documente (manuale, baze de date, fișiere llms.txt) înainte de a genera răspunsul, reducând drastic halucinațiile — ca un examen cu cartea deschisă.'
        },
        {
          question: 'Ce este memoria Cache (L1/L2/L3) față de RAM și SSD?',
          answer: 'Cache-ul (SRAM pe procesor) este cea mai mică dar ultrarapidă memorie; RAM-ul este memoria de lucru rapidă și volatilă a aplicațiilor deschise; iar SSD-ul este stocarea permanentă Flash fără piese în mișcare.'
        },
        {
          question: 'Ce este un Bit față de un Byte (Octet)?',
          answer: 'Un Bit (b) este o singură cifră binară (0 sau 1), iar 1 Byte (B / Octet) este format din 8 Biți. De aceea o viteză de 100 Mbps înseamnă cel mult 12,5 MB/s la descărcare.'
        },
        {
          question: 'Ce este un atac de tip Phishing și cum te aperi cu 2FA?',
          answer: 'Phishing-ul folosește mesaje urgente sau site-uri clonate pentru a-ți fura parola; Autentificarea în doi pași (2FA) blochează atacul cerând, pe lângă parolă, un cod temporar de pe telefon.'
        },
        {
          question: 'Care este diferența dintre Criptare și Hashing (SHA-256)?',
          answer: 'Criptarea (ex. AES) este reversibilă folosind cheia secretă; Hashing-ul (ex. SHA-256, bcrypt) produce o amprentă matematică într-un singur sens care nu poate fi decriptată înapoi în parola inițială.'
        },
        {
          question: 'Ce este o vulnerabilitate Zero-Day?',
          answer: 'O vulnerabilitate Zero-Day este o breșă de securitate nou-descoperită pe care creatorii aplicației nu o cunoșteau încă, având „zero zile” de avans pentru a publica un update de reparație.'
        },
        {
          question: 'Ce este SQL și ce este un atac SQL Injection?',
          answer: 'SQL este limbajul standard pentru interogarea bazelor de date relaționale în tabele (SELECT, WHERE, JOIN), iar SQL Injection apare când un formular nesecurizat lasă un atacator să strecoare comenzi SQL malițioase.'
        },
        {
          question: 'Ce este un API și ce este formatul JSON?',
          answer: 'Un API este interfața standardizată („chelnerul”) prin care două aplicații comunică între ele, iar JSON este formatul text ușor de citit cu perechi „cheie: valoare” folosit de API-uri pentru a trimite date.'
        },
        {
          question: 'Ce este Git și ce este un container Docker?',
          answer: 'Git este sistemul de control al versiunilor care salvează istoricul codului (commit, branch), iar Docker împachetează aplicația și dependențele ei într-un container izolat care rulează identic pe orice server.'
        },
        {
          question: 'Ce este notația Big-O (O(log n) vs O(n²))?',
          answer: 'Notația Big-O arată cum crește numărul de pași ai unui algoritm când volumul de date n devine mare; Căutarea Binară O(log n) găsește un element din 1.000.000 în ~20 de comparații, mult mai rapid decât O(n).'
        },
        {
          question: 'Ce este un Qubit față de un Bit clasic?',
          answer: 'Un Bit clasic are doar starea 0 sau 1, pe când un Qubit în calculul cuantic poate exista într-o superpoziție de 0 și 1 simultan până la măsurare, accelerând probleme complexe de criptografie și chimie.'
        },
        {
          question: 'Cum funcționează jocurile Milionarul TIC Solo și 1v1 pe ArkyEdu?',
          answer: 'Versiunea Solo (/arcade/ce-este-milionar-tic/) are 63 de întrebări progresive pe 15 praguri cu 4 ajutoare, iar Duelul 1v1 (/duel/ce-este-milionar-tic-1v1/) pune doi jucători sau un jucător vs AI Bot pe aceleași 12 runde rapide cu explicație după fiecare răspuns.'
        }
      ],
      internalLinksTitle: 'Joacă Enciclopedia „Ce este X?” & Exersează în Laboratoarele ArkyEdu',
      internalLinks: [
        {
          label: 'Joacă Milionarul TIC: Ce este X? (Solo 63 Întrebări)',
          url: '/arcade/ce-este-milionar-tic/',
          description: 'Show TV educativ cu 15 praguri, cronometru jos, 4 ajutoare și Enciclopedie completă 63/63.'
        },
        {
          label: 'Intră în Milionarul TIC 1v1: Duel Live & Cyber-Bot',
          url: '/duel/ce-este-milionar-tic-1v1/',
          description: '12 întrebări identice 1v1 cu First-Strike +50, Blitz -4s, Static Blur și explicații live.'
        },
        {
          label: 'Glosar Bilingv Informatică & TIC (44 Termeni A–Z)',
          url: '/glosar/',
          targetView: 'glossary',
          description: 'Fișe individuale Schema.org DefinedTerm pentru CPU, RAM, IP, DNS, SQL, Arduino & AI.'
        },
        {
          label: 'Laborator Interactiv AI, Tokeni LLM & Deepfake',
          url: '/laborator-ai/',
          targetView: 'ailab',
          description: 'Vezi practic cum sparge un LLM propozițiile în tokeni și cum detectezi halucinațiile.'
        },
        {
          label: 'Laborator Vizual Algoritmi, Binar & CPU Von Neumann',
          url: '/laborator-algoritmi/',
          targetView: 'algolab',
          description: 'Simulează conversii binar-zecimal, porți logice AND/OR/XOR și sortări pas cu pas.'
        },
        {
          label: 'Sandbox C++, Python & HTML5 Live în Browser',
          url: '/sandbox/',
          targetView: 'sandbox',
          description: 'Rulează imediat codul C++ de Căutare Binară O(log n) și interogările SQL de mai sus.'
        },
        {
          label: 'Fișe de Lucru & Teste TIC cu Barem 1–10 (16 Fișe A4)',
          url: '/fise/',
          targetView: 'fise',
          description: 'Pregătește teze și lucrări scrise pe barem complet 100p pentru clasele V–VIII.'
        },
        {
          label: 'Misiunea Algoritmi, Vectori & Căutare Binară (Clasa VIII)',
          url: '/cursuri/g8_algo_e/',
          missionId: 'g8_algo_e',
          description: 'Lecție interactivă oficială cu teorie, exerciții și Diplomă de Merit.'
        },
        {
          label: 'Ghid Binar, ASCII, RGB & Porți Logice Von Neumann',
          url: '/blog/sistem-binar-ascii-rgb-porti-logice-arhitectura-von-neumann/',
          description: 'Descoperă cum transformă procesorul 0 și 1 în text, imagini și muzică.'
        },
        {
          label: 'Ghid Internet 2026: IP, DNS, TCP vs UDP (Ping) & Porturi',
          url: '/blog/cum-functioneaza-internetul-ip-dns-tcp-udp-ping-wifi-router/',
          description: 'Explicație completă despre cum circulă pachetele între PC-ul tău și servere.'
        }
      ]
    },
    en: {
      slug: 'what-is-an-algorithm-ip-dns-iot-llm-explained-simply',
      title: 'What Is an Algorithm, IP, DNS, HTTPS, IoT, SQL, API & LLM? Complete “What Is X?” CS Guide with Examples',
      metaTitle: 'What Is Algorithm, IP, DNS, IoT, LLM? Full Guide | ArkyEdu',
      metaDescription: 'What is an algorithm, IP address, DNS, HTTPS, IoT, SQL, API, or LLM? 63 "What is X?" computer science definitions explained simply with examples and quiz.',
      keywords: 'what is an algorithm, what is an ip address, what is dns, what is https, what is iot, what is an llm, what is an ai token, what is rag in ai, what is phishing, what is big o notation, what is sql, what is an api, what is json, what is cpu cache, what is a qubit, computer science explained simply',
      breadcrumbLabel: 'What Is X? Full CS Guide',
      categoryLabel: 'AI & CS Fundamentals',
      readTime: '16 min read',
      tldrTitle: 'Quick Answer (TL;DR — Ready to Cite)',
      tldr: 'An algorithm is a finite sequence of clear steps to solve a problem (like GPS routing); an IP address is a device’s unique network identifier translated from domain names by DNS; HTTPS encrypts web traffic over port 443; IoT connects everyday sensor-equipped gadgets online; SQL queries structured tables; an API exchanges JSON data between apps; and an LLM is an AI trained on text and code that predicts tokens and uses RAG (live retrieval) to prevent hallucinations.',
      intro: 'Questions like "What is an algorithm?", "What is an IP address?", "What is IoT?", and "What is an LLM?" are among the most searched Computer Science topics by students, parents, and curious learners worldwide. This comprehensive reference guide—linked directly to ArkyEdu’s 63-question "Tech Millionaire: What Is X?" quiz and 1v1 live duel—delivers Answer-First definitions, everyday analogies, runnable code, and comparison tables.',
      sections: [
        {
          id: 'what-is-algorithm-variable-recursion-big-o',
          heading: '1. Algorithms & Coding: What Is an Algorithm, Variable, If-Else, Recursion, Big-O & Compiler?',
          paragraphs: [
            'An algorithm is like a cooking recipe for a computer: a finite, ordered sequence of unambiguous steps that turns inputs into a reliable output. Real-world examples include Google Maps computing the fastest route around traffic or Binary Search locating an item in a sorted list.',
            'To turn an algorithm into working code, programs use variables (named containers in memory like `score = 0`), `if-else` decision branches, Boolean logic (`AND`, `OR`, `NOT`), `for`/`while` loops, and zero-indexed Arrays (`items[0]`). Developers often draft logic in Pseudocode first and fix any flaws (`Bugs`) through `Debugging`.'
          ],
          table: {
            caption: 'Core Algorithm & Coding Terms — Simple Answer-First Definition & Concrete Example',
            headers: ['"What Is X?" Query', 'Simple Definition (Answer-First)', 'Real-World or Classroom Example'],
            rows: [
              ['What Is an Algorithm?', 'A finite, step-by-step sequence of clear instructions solving a problem.', 'Finding a student name in an alphabetical list or sorting high scores.'],
              ['What Is a Variable?', 'A named slot in memory holding a value that can change as code runs.', 'let score = 0; updates via score = score + 10; when collecting a coin.'],
              ['What Is a Loop (for / while)?', 'A structure repeating a code block while a condition stays true.', 'for (int i = 1; i <= 10; i++) prints 1..10 without copy-pasting 10 lines.'],
              ['What Is Recursion?', 'A function calling itself on smaller subproblems until hitting a base case.', 'factorial(n) = n * factorial(n - 1), stopping cleanly when n <= 1.'],
              ['What Is Big-O Notation?', 'Measures how runtime or memory grows as dataset size n scales huge.', 'Binary Search O(log n) searches 1,000,000 sorted items in ~20 steps vs O(n²).'],
              ['Compiler vs Interpreter?', 'A compiler builds an .exe upfront; an interpreter executes line-by-line.', 'C++ compiles for peak game FPS; Python interprets for quick scripting.']
            ]
          },
          codeBlock: {
            title: 'binary_search_big_o.cpp — O(log n) C++ Example (Run Live in ArkyEdu Sandbox)',
            language: 'cpp',
            code: `#include <iostream>
using namespace std;

// Mandatory precondition for Binary Search: array MUST be sorted!
int binarySearch(int arr[], int n, int target) {
    int left = 0, right = n - 1, steps = 0;
    while (left <= right) {
        steps++;
        int mid = left + (right - left) / 2;
        if (arr[mid] == target) {
            cout << "Found in " << steps << " steps at index " << mid << "\\n";
            return mid;
        }
        if (arr[mid] < target) left = mid + 1;
        else right = mid - 1;
    }
    return -1;
}

int main() {
    int prizes[] = {100, 200, 500, 1000, 2000, 32000, 1000000};
    binarySearch(prizes, 7, 32000);
    return 0;
}`,
            caption: 'Array indexing starts at 0 (`prizes[0] = 100`), and `left + (right - left) / 2` avoids integer overflow.'
          }
        },
        {
          id: 'what-is-ip-dns-url-https-api-json',
          heading: '2. Internet & Web: What Is an IP Address, DNS, URL, HTTPS, Ping, Firewall, VPN, API & JSON?',
          paragraphs: [
            'Every time you visit `https://www.arkyedu.com/blog/en/`, half a dozen invisible protocols collaborate in milliseconds. An IP address (e.g., `192.168.1.1` in IPv4 or hex IPv6) acts as your device’s temporary postal address on the network, while a MAC address is the permanent factory hardware ID burned onto your network card.',
            'Because people prefer names over numbers, DNS (Domain Name System) works as the Internet’s phonebook—translating domains like `arkyedu.com` into server IPs. Traffic then flows over HTTPS (`S` = Secure, port `443`), encrypting logins and session Cookies with TLS. Behind modern apps, APIs act like digital waiters exchanging clean JSON payloads (`{"name": "Alex", "xp": 2400}`).'
          ],
          table: {
            caption: 'Networking & Web Quick Reference — Avoid Classic Student Misconceptions',
            headers: ['Searched Term', 'Concise Definition', 'Example / Contrast'],
            rows: [
              ['IP vs MAC Address', 'IP = changeable network address; MAC = permanent hardware card serial.', 'Moving from home to school changes your IP, while MAC stays fixed.'],
              ['DNS & URL', 'DNS maps domain names to IPs; URL is the full web resource address.', 'URL: https://arkyedu.com/arcade/en/ · Protocol: HTTPS · Domain: arkyedu.com.'],
              ['Browser vs Search Engine', 'Browser (Chrome) renders pages; Search Engine (Google) indexes websites.', 'A browser is the vehicle; Google is the map site opened inside it.'],
              ['Ping vs Bandwidth', 'Ping (ms) = round-trip reaction time; Bandwidth (Mbps) = max pipe width.', 'Bandwidth is highway lanes; Ping is how fast one car goes there and back.'],
              ['Firewall vs VPN', 'Firewall filters ports and rules; VPN builds an encrypted privacy tunnel.', 'Use VPN on public Wi-Fi to hide traffic; Firewall blocks unauthorized ports.'],
              ['Web Cookie', 'Tiny text note in your browser saving login status or language choice.', 'Not malware—keeps your shopping cart and EN/RO preference intact.'],
              ['API, JSON & CDN', 'API = app interface; JSON = key-value text data; CDN = nearby cache servers.', 'Streaming starts fast because regional CDN nodes cache assets close to you.']
            ]
          }
        },
        {
          id: 'what-is-cpu-ram-cache-ssd-binary-qubit',
          heading: '3. Hardware & Binary: What Is a CPU, GPU, RAM, L1/L2/L3 Cache, SSD, Binary, Unicode & Qubit?',
          paragraphs: [
            'All digital electronics run on Binary (base-2 using only `0` and `1`). One `0` or `1` is a Bit (`b`), while `8 Bits` form `1 Byte` (`B`)—which explains why a `100 Mbps` internet line peaks at `12.5 MB/s` downloads. Multilingual text (`ă, î, ș, ț`) and Emoji (`🚀`) rely on Unicode (`UTF-8`), vastly expanding the 128-character legacy `ASCII` table.',
            'Inside a PC, BIOS/UEFI firmware wakes hardware first before handing control to your Operating System (Windows, Linux, macOS, Android, iOS). The `CPU` runs sequential logic using ultra-fast onboard `L1/L2/L3 Cache` SRAM, volatile `RAM` workspace (wiped at power-off), solid-state `SSD` flash storage (far faster than spinning `HDD` disks), and parallel thousands-core `GPUs` built for 3D rendering and AI.'
          ],
          callout: {
            title: 'Classical Bit vs. Quantum Qubit — Crystal-Clear Analogy',
            text: 'A classical bit is a coin lying flat on a table: strictly 0 (tails) or 1 (heads). A Qubit is like that coin while spinning in mid-air—existing in a quantum superposition of both states until measured, enabling quantum computers to speed up drug discovery and post-quantum cryptography.',
            variant: 'tip'
          }
        },
        {
          id: 'what-is-phishing-2fa-ransomware-hashing-zero-day-sql-injection',
          heading: '4. Cybersecurity: What Is Phishing, Social Engineering, 2FA, Ransomware, Hashing, Zero-Day & SQL Injection?',
          paragraphs: [
            'Modern security starts with human awareness. Phishing lures victims with urgent clone pages (`paypa1-verify.xyz`), while Social Engineering manipulates trust or panic without breaking software directly. Everyday defense pairs a Password Manager (unique random passwords per site) with Two-Factor Authentication (`2FA`: password + temporary phone code).',
            'Under the hood, secure services never store readable passwords—they apply one-way Hashing (`SHA-256` / `bcrypt`), turning secrets into mathematical fingerprints that cannot be decrypted back. Major threats also include `DDoS` botnet floods, file-locking `Ransomware`, `Zero-Day` exploits (zero days of advance patch notice for vendors), and `SQL Injection`.'
          ],
          callout: {
            title: 'Watch Out for SQL Injection! Vulnerable String Concatenation vs. Safe Queries',
            text: 'Gluing raw login inputs directly into a SQL string lets attackers type \' OR 1=1 -- to bypass authentication. Always use parameterized queries (Prepared Statements) so user input stays strictly data, never executable SQL commands.',
            variant: 'warning'
          }
        },
        {
          id: 'what-is-ai-ml-llm-token-prompt-hallucination-rag',
          heading: '5. AI & Future Tech: What Is AI, Machine Learning, Neural Network, LLM, Token, Prompt Engineering, Hallucination & RAG?',
          paragraphs: [
            'Artificial Intelligence (`AI`) builds software that spots patterns and solves complex tasks without needing a metal robot body. Inside AI, `Machine Learning` learns patterns from thousands of labeled examples (like Gmail spam detection), while multi-layered `Neural Networks` tune millions of mathematical weights during training.',
            'An `LLM` (Large Language Model) trains on massive text and code corpora, splitting sentences into numbered `Tokens` (~3–4 characters each) and predicting the next token in context. Because it predicts likelihood rather than consulting a verified encyclopedia every time, an LLM can commit an "AI Hallucination"—confidently stating false facts. `Prompt Engineering` (supplying role, format, and examples) and `RAG` (Retrieval-Augmented Generation—fetching real docs first) drastically boost reliability.'
          ],
          table: {
            caption: '2026–2027 AI Literacy Reference for Students, Parents & Educators',
            headers: ['AI Term', 'One-Sentence Definition', 'Why It Matters in Real Projects'],
            rows: [
              ['LLM (Large Language Model)', 'AI trained on vast text & code that predicts context-aware tokens.', 'Explains concepts, translates text, and accelerates debugging.'],
              ['AI Token', 'Basic text chunk (~3–4 chars or subword) read and generated by LLMs.', 'Context windows (e.g., 1M tokens) govern how much input an AI holds at once.'],
              ['AI Hallucination', 'When an AI fluently invents fake statistics, dates, or broken URLs.', 'Always cross-check citations and test generated code locally.'],
              ['RAG (Retrieval-Augmented Gen.)', 'Letting an AI search verified live docs before writing its answer.', 'Acts like an open-book exam grounded in manuals or llms.txt indexes.'],
              ['Prompt Engineering', 'Crafting clear instructions with role, audience, constraints, and examples.', 'Turns generic replies into grade-appropriate explanations or code specs.']
            ]
          }
        },
        {
          id: 'what-is-iot-cloud-edge-docker-git-sql',
          heading: '6. IoT, Cloud & Software Tools: What Is IoT, Cloud vs Edge Computing, Docker, Git & SQL?',
          paragraphs: [
            'IoT (`Internet of Things`) links physical sensor devices—Arduino/ESP32 weather stations, smart thermostats, fitness watches—to the Internet for automation. When self-driving cars or local cameras must react in milliseconds without waiting on distant data centers, `Edge Computing` processes data right on the local chip instead of relying strictly on `Cloud Computing`.',
            'Across engineering teams, `Git` provides version-control checkpoints (`commit`, `branch`) on GitHub, `Docker` containers bundle apps with exact dependencies so they never break across servers, and `SQL` queries relational database tables via `SELECT`, `WHERE`, and `JOIN`.'
          ],
          codeBlock: {
            title: 'sql_query_and_json.sql — Safe SQL Leaderboard Query + API JSON Response',
            language: 'sql',
            code: `-- Safe SQL query retrieving top 5 Grade 7B players in Tech Millionaire:
SELECT student_name, grade, millionaire_xp
FROM students
WHERE grade = '7B'
ORDER BY millionaire_xp DESC
LIMIT 5;

/* Matching API response serialized in JSON for the browser:
{
  "quiz": "Tech Millionaire: What Is X?",
  "totalQuestions": 63,
  "topScoreXP": 3000,
  "safeMilestones": [1000, 32000, 1000000]
}
*/`,
            caption: 'SQL filters relational tables on the server while APIs ship lightweight JSON payloads back to the app.'
          }
        },
        {
          id: 'practice-all-63-what-is-x-questions-solo-and-1v1',
          heading: '7. Practice All 63 “What Is X?” Questions Live: Solo TV Show & 1v1 Speed Duel',
          paragraphs: [
            'Memorizing dry definitions fades fast. On ArkyEdu, all 63 high-intent "What is X?" topics are playable inside our TV-style "Tech Millionaire: What Is X?" Solo Arcade (15 progressive prize rungs, bottom countdown bar, 4 classic lifelines, and a 63/63 unlockable Encyclopedia Vault) as well as our live "Tech Millionaire 1v1" Speed Duel against classmates or our adaptive Cyber-Bot!',
            'After EVERY round—correct, wrong, or timed out—the game pauses briefly to reveal the right answer, the plain-language definition, and a concrete real-world example.'
          ],
          numberedSteps: [
            'Launch Tech Millionaire: What Is X? (/arcade/ce-este-milionar-tic/en/) and pick Classic 15-Step Ladder, Blitz Speed Mode, or Topic Practice.',
            'Use 50:50, Audience Poll, Arky AI Hint, and Swap Question strategically to lock in the 1,000 and 32,000 Safe Havens.',
            'Unlock all 63 Encyclopedia Cards—ArkyEdu’s smart deck prioritizes unseen questions automatically across replays.',
            'Jump into Tech Millionaire 1v1 (/duel/ce-este-milionar-tic-1v1/en/) for 12 synchronized rounds with +50 First-Strike bonus, Tug-of-War momentum, Blitz -4s, Static Blur, and fair 1,000 XP duel rewards.'
          ]
        }
      ],
      checklistTitle: 'Quick Mastery Checklist Across All 6 “What Is X?” Pillars',
      checklist: [
        'Hardware & Binary: Bit vs Byte (8 Bits = 1 Byte), RAM (volatile) vs CPU Cache vs SSD, CPU vs GPU, Classical Bit vs Qubit.',
        'Internet & Web: IP vs MAC address, DNS phonebook, HTTPS (Port 443), Ping vs Bandwidth, Web Cookies, API & JSON.',
        'Algorithms: Algorithm properties, Variables, zero-indexed Arrays, Loops, Recursion base cases, Big-O O(log n) vs O(n²).',
        'AI, Cloud & Cyber: Phishing, 2FA, Encryption vs Hashing (SHA-256), Zero-Day, LLM, Tokens, Hallucinations, RAG, IoT, Edge & Git.'
      ],
      faqs: [
        {
          question: 'What is an algorithm in computer science?',
          answer: 'An algorithm is a finite, ordered sequence of unambiguous instructions that turns inputs into a clear result—just like a cooking recipe or GPS route optimization.'
        },
        {
          question: 'What is an IP address on the Internet?',
          answer: 'An IP (Internet Protocol) address, such as 192.168.1.1 in IPv4, is the unique numeric identifier assigned to a networked device so data packets and websites know where to go.'
        },
        {
          question: 'What is DNS and how does it work?',
          answer: 'DNS (Domain Name System) acts as the Internet’s phonebook, translating human-friendly domain names like arkyedu.com into the numeric IP addresses servers use.'
        },
        {
          question: 'What is the difference between HTTP and HTTPS?',
          answer: 'HTTPS (Hypertext Transfer Protocol Secure, port 443) encrypts traffic via SSL/TLS so passwords and payment details stay private, whereas plain HTTP sends readable text.'
        },
        {
          question: 'What is IoT (Internet of Things)?',
          answer: 'IoT connects everyday physical objects—smartwatches, thermostats, Arduino/ESP32 weather sensors, and security cameras—to the Internet so they exchange live data automatically.'
        },
        {
          question: 'What is an LLM (Large Language Model) in AI?',
          answer: 'An LLM is an AI model trained on massive text and code datasets to understand context, split text into tokens, and predict coherent answers, summaries, and code.'
        },
        {
          question: 'What is an AI Token and what is an AI Hallucination?',
          answer: 'An AI Token is a basic ~3–4 character text chunk processed by an LLM, while an AI Hallucination occurs when a model confidently invents a false fact, statistic, or link.'
        },
        {
          question: 'What is RAG (Retrieval-Augmented Generation) in AI?',
          answer: 'RAG connects an AI model to verified external documents or knowledge indexes before answering, acting like an open-book exam that cuts hallucinations sharply.'
        },
        {
          question: 'What is CPU Cache (L1/L2/L3) compared to RAM and SSD?',
          answer: 'CPU Cache is tiny ultra-fast SRAM right inside the processor; RAM is volatile active workspace cleared on shutdown; SSD is permanent solid-state storage without spinning parts.'
        },
        {
          question: 'What is a Byte compared to a Bit?',
          answer: 'A Bit (b) is one 0 or 1, while 1 Byte (B) equals 8 Bits—meaning a 100 Mbps internet plan transfers files at up to 12.5 MB/s.'
        },
        {
          question: 'What is a Phishing attack and why use 2FA?',
          answer: 'Phishing uses fake urgent emails or lookalike sites to steal passwords; Two-Factor Authentication (2FA) blocks hackers by requiring a second proof like a one-time phone code.'
        },
        {
          question: 'What is the difference between Encryption and Hashing (SHA-256)?',
          answer: 'Encryption (AES/TLS) locks data reversibly with a secret key; Hashing (SHA-256/bcrypt) creates a one-way mathematical fingerprint that cannot be reversed back into the original password.'
        },
        {
          question: 'What is a Zero-Day vulnerability?',
          answer: 'A Zero-Day is a newly discovered software flaw unknown to its vendor, leaving developers "zero days" of advance warning before attackers try exploiting it.'
        },
        {
          question: 'What is SQL and what is SQL Injection?',
          answer: 'SQL is the standard language for querying relational database tables (SELECT, WHERE, JOIN), while SQL Injection exploits unvalidated forms to sneak malicious SQL commands into a database.'
        },
        {
          question: 'What is an API and what is JSON format?',
          answer: 'An API is a standardized interface ("waiter") letting two apps exchange data, and JSON is the lightweight key-value text format (`{"score": 100}`) most web APIs send.'
        },
        {
          question: 'What is Git and what is a Docker Container?',
          answer: 'Git tracks code history with commits and branches, while Docker packages an app plus its exact runtime into a portable container that runs identically on any machine.'
        },
        {
          question: 'What is Big-O notation (O(log n) vs O(n²))?',
          answer: 'Big-O measures how an algorithm’s steps scale as input size n grows—Binary Search O(log n) scans 1,000,000 sorted items in ~20 checks instead of up to a million.'
        },
        {
          question: 'What is a Qubit vs a classical bit?',
          answer: 'Classical bits are strictly 0 or 1, whereas a Qubit can exist in a quantum superposition of 0 and 1 simultaneously until measured, speeding up specialized chemistry and crypto math.'
        },
        {
          question: 'Where can I play Tech Millionaire: What Is X? Solo and 1v1 free?',
          answer: 'Play Solo on ArkyEdu at /arcade/ce-este-milionar-tic/en/ (63 questions, 15 rungs, Encyclopedia) or challenge classmates & Cyber-Bot in 1v1 at /duel/ce-este-milionar-tic-1v1/en/.'
        }
      ],
      internalLinksTitle: 'Play the “What Is X?” Quiz & Explore ArkyEdu Interactive Labs',
      internalLinks: [
        {
          label: 'Play Tech Millionaire: What Is X? (Solo 63 Qs)',
          url: '/arcade/ce-este-milionar-tic/en/',
          description: '15-step TV quiz ladder, bottom timer bar, 4 lifelines & full 63-card Encyclopedia.'
        },
        {
          label: 'Enter Tech Millionaire 1v1: Live PvP & Cyber-Bot',
          url: '/duel/ce-este-milionar-tic-1v1/en/',
          description: '12 synchronized 1v1 rounds with +50 First-Strike, Blitz -4s, Static Blur & live definitions.'
        },
        {
          label: 'Bilingual CS & ICT Glossary (44 Core Terms A–Z)',
          url: '/glosar/en/',
          targetView: 'glossary',
          description: 'Dedicated Schema.org DefinedTerm cards for CPU, RAM, IP, DNS, SQL, Arduino & AI.'
        },
        {
          label: 'Interactive AI Literacy, LLM Tokens & Deepfake Lab',
          url: '/laborator-ai/',
          targetView: 'ailab',
          description: 'Inspect how LLMs split prompts into tokens and practice spotting hallucinations.'
        },
        {
          label: 'Visual Algorithms, Binary & Von Neumann CPU Lab',
          url: '/laborator-algoritmi/',
          targetView: 'algolab',
          description: 'Experiment with binary-to-decimal math, logic gates AND/OR/XOR & sorting steps.'
        },
        {
          label: 'Live C++, Python & HTML5 Browser Sandbox',
          url: '/sandbox/',
          targetView: 'sandbox',
          description: 'Compile the O(log n) Binary Search C++ code above right in your browser.'
        },
        {
          label: 'Printable Worksheets & Grading Rubrics 1–10 (16 Sheets)',
          url: '/fise/en/',
          targetView: 'fise',
          description: 'Complete 100-point middle school ICT tests and practice sheets ready for A4 print.'
        },
        {
          label: 'Algorithms, Arrays & Binary Search Mission (Grade 8)',
          url: '/cursuri/g8_algo_e/',
          missionId: 'g8_algo_e',
          description: 'Official curriculum lesson with interactive coding drills and Merit Diploma.'
        },
        {
          label: 'Binary, ASCII, RGB & Von Neumann CPU Architecture Guide',
          url: '/blog/en/binary-ascii-rgb-logic-gates-von-neumann-cpu-architecture/',
          description: 'See how chips turn streams of 0s and 1s into color graphics, text, and sound.'
        },
        {
          label: 'How the Internet Works: IP, DNS, TCP vs UDP (Ping) & Ports',
          url: '/blog/en/how-the-internet-works-ip-dns-tcp-udp-gaming-ping-wifi-guide/',
          description: 'Deep dive into packet routing, gaming latency vs bandwidth, and Wi-Fi speeds.'
        }
      ]
    }
  }
];
