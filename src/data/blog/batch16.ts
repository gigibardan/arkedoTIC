import { BlogArticle } from './types';

export const BLOG_BATCH_16: BlogArticle[] = [
  {
    id: 'real-sau-ai-c2pa-synthid-eu-ai-act-2026-ghid-complet',
    category: 'ai-skills',
    gradeTagRo: 'Ghid Forensic 2026 · Deepfake, C2PA, SynthID & EU AI Act',
    gradeTagEn: '2026 Forensic Guide · Deepfakes, C2PA, SynthID & EU AI Act',
    publishedAt: '2026-12-18',
    updatedAt: '2026-12-18',
    featured: true,
    ogImage: '/assets/og-blog-real-or-ai.jpg',
    ro: {
      slug: 'real-sau-ai-detectare-deepfake-c2pa-synthid-eu-ai-act-2026',
      title: 'Real sau AI în 2026? Ghid Complet Forensic: Deepfake, C2PA, SynthID, EU AI Act Art. 50 & Protocol de Verificare',
      metaTitle: 'Real sau AI în 2026: C2PA, SynthID & EU AI Act | ArkyEdu',
      metaDescription: 'Cum distingi realul de AI în 2026: poze, deepfake audio, text LLM, cod, phishing, C2PA, SynthID și EU AI Act Art. 50. Ghid practic, întrebări & simulator.',
      keywords: 'real sau ai 2026, cum detectezi poze ai, detectare deepfake 2026, ce este c2pa content credentials, ce este google synthid, eu ai act articolul 50 2026, voce clonata ai whatsapp, detectoare text ai gresesc, slopsquatting cod ai, phishing ai romania, metoda sift citire laterala, dnsc 1911, arkyedu real sau ai',
      breadcrumbLabel: 'Real sau AI? Ghid Forensic 2026',
      categoryLabel: 'AI & Verificare Media',
      readTime: '18 min citire',
      tldrTitle: 'Răspuns Rapid (TL;DR — Citabil Instant)',
      tldr: 'În 2026 nu există un singur detector infailibil care să decidă „Real sau AI”. Verificarea corectă combină 4 straturi: (1) semnale de proveniență (semnătura criptografică C2PA / Content Credentials, watermark-ul Google SynthID și etichetele cerute de EU AI Act Articolul 50, aplicabil din 2 august 2026), (2) analiza fizică și contextuală (umbre, reflexii oculare, linii de perspectivă, artefacte audio, pachete de cod inexistente), (3) citirea laterală din surse independente (metoda SIFT) și (4) regula de aur: absența metadatelor C2PA sau EXIF nu dovedește că o imagine este AI, pentru că rețelele sociale și capturile de ecran le șterg frecvent.',
      intro: 'Întrebările de tip „Este poza asta reală sau făcută cu AI?”, „Cum recunoști un apel cu voce clonată?”, „Ce este C2PA?” sau „Ce prevede EU AI Act Articolul 50 din 2026?” au devenit esențiale pentru elevi, părinți, profesori și utilizatori de Internet. Acest ghid forensic complet — sincronizat direct cu laboratorul interactiv „Real sau AI?” (30 de cazuri unice) și arena competitivă „Real sau AI? 1v1” — explică clar, pe baza standardelor reale din 2026, cum verifici imagini, videoclipuri, texte LLM, cod sursă, voci și mesaje de phishing fără să cazi în capcana detectoarelor false.',
      sections: [
        {
          id: 'standarde-provenienta-2026-c2pa-synthid-exif-eu-ai-act',
          heading: '1. Standardele de Proveniență în 2026: C2PA, Google SynthID, EXIF & EU AI Act Art. 50',
          paragraphs: [
            'Până în 2024, multe verificări online se bazau exclusiv pe ochiul liber („numără degetele”) sau pe metadate EXIF simple. În 2026, modelele generative produc frecvent mâini anatomice corecte și iluminare cinematografică, iar lupta pentru autenticitate s-a mutat spre proveniența criptografică și marcarea invizibilă a conținutului sintetic.',
            'Regulamentul european privind inteligența artificială (EU AI Act, intrat în vigoare la 1 august 2024) introduce prin Articolul 50 obligații explicite de transparență aplicabile de la 2 august 2026: furnizorii de sisteme AI generative trebuie să se asigure că ieșirile sintetice (audio, imagine, video, text) sunt marcate într-un format care poate fi citit de mașini și detectabil, iar cei care publică deepfake-uri sau texte generate de AI pe teme de interes public trebuie să le eticheteze clar (cu excepții punctuale, precum lucrări artistice/satirice semnalate proporțional sau aplicarea legii).',
            'În practică, două standarde tehnice susțin acest ecosistem: C2PA (Coalition for Content Provenance and Authenticity / „Content Credentials”, marcat adesea cu simbolul CR) și Google SynthID. Ele nu funcționează la fel și niciunul nu este invincibil — motiv pentru care trebuie citite împreună cu contextul.'
          ],
          table: {
            caption: 'Comparație tehnică 2026: C2PA vs. SynthID vs. EXIF vs. Detectoare AI automate',
            headers: ['Semnal / Standard', 'Cum funcționează', 'Ce poate dovedi', 'Limitare critică (Important!)'],
            rows: [
              ['C2PA (Content Credentials)', 'Manifest criptografic semnat, atașat fișierului de cameră sau editor (Adobe, Google, Sony, Leica, OpenAI etc.).', 'Când manifestul e valid, confirmă cine a creat fișierul și ce editări au avut loc.', 'Rețelele sociale, WhatsApp și capturile de ecran elimină frecvent manifestul. Lipsa C2PA ≠ AI.'],
              ['Google SynthID', 'Watermark invizibil integrat direct în pixeli (imagine), spectre audio sau distribuția de probabilitate a tokenilor (text).', 'Poate indica cu probabilitate statistică faptul că materialul a fost generat cu un model compatibil SynthID.', 'Este un semnal probabilistic; parafraze puternice, re-encodare agresivă sau alte modele AI îi pot reduce vizibilitatea.'],
              ['Metadate EXIF / XMP', 'Etichete text simple (model aparat, dată, focală, GPS, software).', 'Indiciu util dacă fișierul provine direct din aparatul foto original.', 'Ușor de șters și trivial de falsificat în câteva secunde. Nu folosi EXIF drept dovadă unică.'],
              ['EU AI Act Art. 50 (2026)', 'Cadru legal UE de transparență și marcare machine-readable pentru conținut generativ și deepfake-uri publice.', 'Impune responsabilitate legală platformelor, dezvoltatorilor și editorilor din UE.', 'Nu acoperă instant orice fișier viral redistribuit anonim din afara platformelor conforme.'],
              ['Detectoare „Real vs AI” online', 'Modele clasificator care estimează scoruri procentuale (ex. „78% AI”).', 'Poate semnala anomalii ca pas secundar de triaj.', 'Rată ridicată de fals pozitive pe texte școlare îngrijite, traduceri și eseuri scrise de non-nativi.']
            ]
          },
          callout: {
            title: 'Regula de aur pentru elevi, părinți și profesori',
            text: 'Absența unei semnături C2PA NU este dovadă că o fotografie este falsă, iar prezența textului „Camera Canon” în EXIF NU este dovadă că este reală. Autenticitatea se verifică combinând cel puțin două surse independente.',
            variant: 'warning'
          }
        },
        {
          id: 'detectare-imagini-video-deepfake-2026',
          heading: '2. Imagini & Video Deepfake în 2026: Ce să cauți dincolo de „numără degetele”',
          paragraphs: [
            'Deși modelele de difuzie și flow-matching din 2026 desenează rar șase degete, ele încă fac greșeli de coerență fizică globală: nu înțeleg lumea tridimensională prin legi optice reale, ci reproduc corelații statistice între pixeli.',
            'Pentru o inspecție vizuală rapidă (inclusiv cu lupă 2× în laboratorul nostru forensic), concentrează-te pe detaliile care cer geometrie 3D consistentă și iluminare unică pe întreaga scenă.'
          ],
          bulletPoints: [
            'Direcția umbrelor și sursele de lumină: verifică dacă umbrele oamenilor, stâlpilor și mașinilor converg spre aceeași sursă solară sau lampă; iluminarea „studio” pe o față într-un cadru exterior înnorat este un steag roșu.',
            'Reflexii oculare (catchlights) și ochelari: în fotografii reale, ambele pupile reflectă aceeași formă de fereastră sau soare. La imaginile sintetice, reflexia din ochiul stâng o contrazice adesea pe cea din dreptul.',
            'Text secundar și panouri din fundal: sigle comerciale, numere de înmatriculare, ceasuri cu cifre romane și etichete mici de pe rafturi se transformă frecvent în simboluri hibride ilizibile.',
            'Geometria obiectelor rigide: ramele de ochelari asimetrice, bicicletele cu lanțuri întrerupte, balustradele care nu se mai aliniază după ce trec prin spatele unui stâlp sau șirurile de cărămizi ondulate.',
            'Macro-textura pielii și a hainelor: piele excesiv de uniformă („plastic wax”), șuvițe de păr care dispar brusc în aer sau se topesc în guler, pliuri textile fără greutate fizică.',
            'La video deepfake (lip-sync și schimb de față): caută pâlpâire ușoară pe conturul maxilarului când persoana se întoarce lateral, decalaj de milisecunde între consoanele bilabiale (P, B, M) și buze, clipit neobișnuit de rar sau fundal perfect nemișcat.'
          ]
        },
        {
          id: 'text-llm-stilometrie-si-limite-detectoare',
          heading: '3. Text Generat de AI (LLM), Stilometrie & De ce detectoarele automate greșesc',
          paragraphs: [
            'Un model de limbaj mare (LLM) precum ChatGPT, Gemini sau Claude construiește răspunsul prezicând cel mai probabil următor token. Acest mecanism produce un stil recognoscibil în absența editării umane: propoziții foarte regulate (burstiness scăzut), ton neutru „de broșură corporativă” și generalități elegante care evită detalii verificabile.',
            'Atenție majoră pentru școli și universități: niciun detector automat de text AI nu are acuratețe de 100%. Studiile și cazurile reale au arătat că detectoarele dau frecvent rezultate fals pozitive pe compunerile bine structurate ale elevilor, pe textele traduse sau pe eseurile scrise în engleză ca limbă străină. De aceea, un procent precum „84% AI” nu ar trebui folosit niciodată ca unică dovadă de plagiat.'
          ],
          table: {
            caption: 'Indiciu real vs. fals pozitiv în evaluarea textelor suspecte de AI',
            headers: ['Criteriu stilistic', 'Tipic AI ne-editat', 'Cum verifici corect (uman)'],
            rows: [
              ['Vocabular și clișee', 'Expresii repetitive: „este esențial să reținem”, „în concluzie”, „un rol crucial”, „delve / tapestry / testament”.', 'Caută dacă autorul aduce observații personale, exemple locale reale sau note de clasă.'],
              ['Variația propozițiilor (Burstiness)', 'Propoziții de lungime aproape identică, ritm metronomic, liste cu exact 3–5 puncte simetrice.', 'Citește cu voce tare: un om alternează propoziții scurte directe cu explicații lungi.'],
              ['Surse, citate și linkuri', 'Cărți plauzibile dar inexistente, linkuri 404, articole cu DOI inventat sau date legale greșite (halucinații).', 'Deschide fiecare sursă într-un tab nou și caută titlul exact + autorul.'],
              ['Verificarea procesului', 'Text impecabil predat instant, fără ciorne și fără capacitatea de a explica ideile.', 'Folosește istoricul de versiuni (Google Docs / Word) și o scurtă întrebare orală pe marginea textului.']
            ]
          },
          callout: {
            title: 'Exemplu de verificare transparentă la teme (Fără acuzații false)',
            text: 'În loc de un detector procentual opac, cere elevului să păstreze istoricul versiunilor documentului, să indice sursele reale deschise și să explice în 60 de secunde de ce a ales exemplul folosit.',
            variant: 'tip'
          }
        },
        {
          id: 'cod-generat-ai-halucinatii-slopsquatting',
          heading: '4. Cod Generat de AI: Halucinații, Bug-uri Subtile & Riscul „Slopsquatting”',
          paragraphs: [
            'Asistenții AI de programare accelerează munca, dar introduc un risc specific de securitate numit halucinație de pachet (exploatat prin atacuri de tip „slopsquatting”): modelul inventează un nume extrem de plauzibil de bibliotecă npm sau PyPI care nu exista inițial, iar atacatorii înregistrează exact acel nume fals încărcând cod malițios.',
            'În afara dependențelor inventate, codul AI poate ascunde funcții depreciate, verificări lipsă de tip/lungime, vulnerabilități SQL Injection prin concatenare de șiruri sau blocuri catch goale care maschează erorile reale în producție.'
          ],
          codeBlock: {
            title: 'audit_cod_ai.py — Exemplu real de cod halucinat vs. cod verificat sigur',
            language: 'python',
            code: `# ❌ RAU (generat fara verificare): pachet inventat (risc slopsquatting) + SQL Injection
import fast_sqlite_safe_helper  # <- Verifica mereu daca exista oficial pe PyPI!

def get_user(conn, username):
    # Concatenarea directa permite ' OR '1'='1
    return conn.execute(f"SELECT id, name FROM users WHERE name = '{username}'").fetchall()

# ✅ BUN: doar biblioteci standard/verificate + interogare parametrizata
import sqlite3

def get_user_safe(conn: sqlite3.Connection, username: str) -> list[tuple]:
    cur = conn.execute(
        "SELECT id, name FROM users WHERE name = ?",
        (username.strip(),),
    )
    return cur.fetchall()`,
            caption: 'Înainte de a rula `pip install` sau `npm install` pentru un pachet sugerat de AI, verifică pagina oficială, autorul, numărul de descărcări și data ultimului update.'
          }
        },
        {
          id: 'audio-deepfake-clonare-vocala-scam-telefon',
          heading: '5. Audio Deepfake, Clonare Vocală & Escrocherii Telefonice / WhatsApp',
          paragraphs: [
            'Doar 10–30 de secunde de voce curată din clipuri TikTok, Instagram sau mesaje vocale pot fi suficiente pentru a genera un clon vocal convingător. Infractorii combină vocea falsă cu urgența emoțională („am făcut accident”, „am nevoie rapid de bani”, „trimite-mi codul de 6 cifre”) pentru a bloca gândirea critică.',
            'La nivel acustic (simulăm aceste modele vizuale prin spectrogramă în jocul „Real sau AI?”), vocile sintetice trădează frecvent lipsa respirațiilor organice, un prag de zgomot de cameră nefiresc de plat (tăcere digitală bruscă între propoziții), ritm metronomic și dificultăți pe emoții intense sau întreruperi naturale.'
          ],
          bulletPoints: [
            'Semnul #1 nu este timbrul vocii, ci scenariul: urgență extremă + secret („nu spune nimănui”) + transfer instant (IBAN, card, voucher, crypto) sau cod 2FA.',
            'Închide imediat apelul suspect și sună TU înapoi pe numărul salvat anterior în agendă — nu pe numărul care te-a apelat.',
            'Stabilește în familie o parolă verbală secretă (cuvânt-cheie cunoscut doar de voi, care nu apare niciodată online).',
            'Dacă ai fost ținta unei tentative de fraudă sau ai transferat date/bani în România: apelează DNSC la 1911 pentru incidente cibernetice, 112 pentru urgențe reale sau 119 pentru protecția copilului și cazuri de abuz online.'
          ]
        },
        {
          id: 'phishing-mesaje-virale-inginerie-sociala-ai',
          heading: '6. Phishing & Mesaje Virale Asistate de AI (Email, SMS, Discord & Social Media)',
          paragraphs: [
            'În trecut, mesajele de phishing erau ușor de recunoscut după greșelile gramaticale și traducerile stângace. În 2026, LLM-urile redactează emailuri și SMS-uri în limba română impecabilă, imitând stilul băncilor, serviciilor de curierat, platformelor școlare sau prietenilor din listă.',
            'Verificarea tehnică rămâne aceeași, dar devine obligatorie: nu judeca după aspectul logo-ului sau corectitudinea textului, ci după domeniul real al expeditorului, adresa exactă a linkului și cererea concretă.'
          ],
          bulletPoints: [
            'Domenii „omografe” / asemănătoare: `curier-urgent-ro.xyz` sau `banca-verificare.top` nu aparțin companiei reale. Citește domeniul principal de la dreapta la stânga (partea de dinaintea primei bare `/`).',
            'Mesaje de tip „vot pentru copilul meu la concurs” pe WhatsApp sau „Nitro / Robux gratis” pe Discord: sunt campanii masive de preluare de conturi (Account Takeover).',
            'QRishing (coduri QR false în parcări sau postări virale): scanează cu o aplicație care arată URL-ul complet înainte de a deschide pagina.',
            'Nicio bancă, școală, curier sau prieten legitim nu îți cere niciodată parola, PIN-ul cardului sau codul SMS/2FA.'
          ]
        },
        {
          id: 'protocol-forensic-7-pasi-citire-laterala',
          heading: '7. Protocolul Forensic în 7 Pași (Metoda SIFT & Verificare 2026)',
          paragraphs: [
            'Inspirat din metoda „Citirii Laterale” (Stanford / SIFT: Stop, Investigate the source, Find better coverage, Trace claims), acest protocol poate fi parcurs în sub 90 de secunde de orice elev, părinte sau profesor înainte să distribuie o imagine, o știre sau un mesaj.'
          ],
          numberedSteps: [
            'STOP — Pune emoția pe pauză: conținutul care te înfurie, te sperie sau pare „prea incredibil ca să fie adevărat” este creat frecvent exact pentru a opri verificarea.',
            'Inspectează proveniența (C2PA / SynthID / Sursă): verifică dacă fișierul are Content Credentials (CR), etichetă de divulgare conform EU AI Act Art. 50 sau declarație clară a autorului. Nu trage concluzii doar din lipsa metadatelor.',
            'Caută sursa inițială (Citire Laterală): deschide un tab nou și caută numele autorului, site-ul sau citația. Cine sunt ei și ce spun cel puțin două surse independente credibile?',
            'Căutare inversă a imaginii (Reverse Image Search): urcă poza pentru a verifica dacă a apărut cu ani în urmă într-un alt context (reciclare de fotografii reale în știri false).',
            'Audit tehnic pe dovadă: mărește la 2× pentru reflexii/umbre/text (foto), ascultă respirațiile și zgomotul de fond (audio), verifică citatele/DOI-urile (text) sau pachetele npm/PyPI (cod).',
            'Testează cererea de acțiune: îți cere bani, click urgent, instalare de aplicație sau cod 2FA? Dacă da, oprește interacțiunea și verifică pe canalul oficial separat.',
            'Decide proporțional & raportează: dacă nu poți confirma sursa, NU redistribui; pentru fraude cibernetice în România raportează la DNSC (1911) sau blochează/raportează în platformă.'
          ]
        },
        {
          id: 'practica-interactiva-scoala-arkyedu',
          heading: '8. Cum exersezi gratuit la școală sau acasă (Solo & Duel 1v1)',
          paragraphs: [
            'Teoria singură nu antrenează reflexul de verificare: diferența dintre un elev ușor de păcălit și un investigator digital sigur vine din expunerea repetată la exemple reale și sintetice cu explicație imediată.',
            'Pe ArkyEdu poți exersa 100% gratuit, fără reclame și în ambele limbi (română și engleză): începe cu modul Solo „Real sau AI?” (30 de cazuri unice pe 6 categorii, lupă 2×, spectrograme audio Canvas 2D și trusă C2PA/SynthID), apoi provoacă-ți colegii sau unul dintre cei 3 Cyber-Boți în „Real sau AI? 1v1: Duelul Forensic” (10 probe comune, bonus First-Strike +75, sabotaje EMP și scor echitabil plafonat la 1.000 XP).'
          ],
          callout: {
            title: 'Activitate recomandată pentru 1 oră de TIC (50 minute)',
            text: '10 min recapitulare C2PA & EU AI Act Art. 50 → 20 min Dosar Solo „Real sau AI?” (elevii notează câte un indiciu la 3 cazuri greșite) → 15 min Duel 1v1 în perechi pe același set de 10 probe → 5 min dezbatere liberă pe cele mai surprinzătoare dovezi.',
            variant: 'example'
          }
        }
      ],
      checklistTitle: 'Checklist rapid „Real sau AI?” — Verifică înainte să distribui',
      checklist: [
        'Am verificat cine a publicat inițial materialul într-un tab separat (citire laterală)?',
        'Am ținut cont că lipsa C2PA sau EXIF pe rețele sociale NU dovedește automat că e AI?',
        'La imagini/video am verificat umbrele, reflexiile oculare, perspectivele și textul mic din fundal?',
        'La texte suspecte am verificat manual citatele, datele, linkurile și cifrele (fără să mă bazez doar pe un detector procentual)?',
        'La cod sugerat de AI am confirmat că fiecare bibliotecă există oficial (risc slopsquatting) și am rulat teste?',
        'La apeluri sau mesaje urgente cu voce familiară am închis și am sunat înapoi pe numărul salvat?',
        'Am ignorat linkurile scurte/suspecte și nu am trimis niciodată parole sau coduri 2FA?',
        'Dacă ceva nu poate fi confirmat din două surse credibile, am ales să NU redistribui?'
      ],
      faqs: [
        {
          question: 'Cum îți dai seama dacă o poză este făcută cu AI în 2026?',
          answer: 'Nu te mai baza doar pe numărul de degete. Combină verificarea provenienței (C2PA / SynthID / sursă originală) cu analiza fizică: direcția umbrelor, reflexiile identice din ambele pupile, liniile de perspectivă ale clădirilor, textul mic din fundal și textura pielii sau a părului. Fă și o căutare inversă pentru a vedea contextul original.'
        },
        {
          question: 'Ce este C2PA (Content Credentials) și de ce lipsește uneori de pe Instagram sau TikTok?',
          answer: 'C2PA este un standard tehnic deschis care atașează o semnătură criptografică fișierelor foto/video/audio, indicând originea și editările. Multe rețele sociale, aplicații de chat (WhatsApp) și capturile de ecran șterg aceste metadate la compresie. Prin urmare, absența C2PA nu dovedește că o imagine este generată cu AI.'
        },
        {
          question: 'Ce prevede EU AI Act Articolul 50 aplicabil din 2 august 2026?',
          answer: 'Articolul 50 stabilește obligații de transparență în Uniunea Europeană: furnizorii de AI generativ trebuie să marcheze ieșirile sintetice (audio, imagine, video, text) într-un format citibil de mașini și detectabil, iar utilizatorii care publică deepfake-uri sau texte AI de interes public trebuie să indice clar originea artificială, cu excepții legale specifice.'
        },
        {
          question: 'Ce este Google SynthID și poate fi eliminat?',
          answer: 'SynthID este un watermark digital invizibil integrat direct în pixeli, spectre audio sau probabilitățile cuvintelor generate de AI, creat să reziste mai bine decât metadatele EXIF la redimensionare sau compresie. Este un semnal probabilistic util, dar nu este infailibil: editări agresive sau modele ale altor furnizori nu îl conțin neapărat.'
        },
        {
          question: 'Sunt de încredere detectoarele automate de text AI pentru școală?',
          answer: 'Nu ca dovadă unică. Detectoarele bazate pe probabilitate produc adesea fals pozitive pe texte școlare îngrijite, eseuri bine structurate sau traduceri. Evaluarea corectă folosește istoricul de versiuni, verificarea surselor reale citate și o scurtă discuție orală cu autorul.'
        },
        {
          question: 'Ce este „slopsquatting” în codul generat de AI?',
          answer: 'Slopsquatting este un risc de securitate în care un asistent AI inventează (halucinează) numele unui pachet software inexistent, iar atacatorii înregistrează ulterior exact acel nume pe npm sau PyPI cu cod malițios. Verifică întotdeauna manual fiecare pachet sugerat de AI înainte de instalare.'
        },
        {
          question: 'Cum recunoști o voce clonată cu AI pe WhatsApp sau la telefon?',
          answer: 'Ascultă lipsa respirațiilor naturale, tăcerea digitală prea uniformă între fraze și tonul metronomic, dar fii atent mai ales la scenariu: urgență financiară, secret („nu spune nimănui”) sau cererea unui cod 2FA. Închide și sună înapoi pe numărul salvat în agendă folosind o parolă de familie.'
        },
        {
          question: 'De ce nu mai ajunge să numeri degetele într-o poză AI?',
          answer: 'Generatoarele moderne de imagine (2025–2026) au rezolvat în mare parte anatomia mâinilor. De aceea, investigația vizuală trebuie să verifice coerența globală: lumini, umbre, reflexii în ochelari/ochi, fundal, perspective și contexte reale.'
        },
        {
          question: 'Cum verifici rapid un mesaj de phishing sau o știre virală?',
          answer: 'Aplică metoda SIFT: oprește-te înainte să dai click, verifică domeniul exact al expeditorului (de la dreapta la stânga înainte de `/`), caută subiectul într-un tab separat în surse credibile și nu introduce niciodată parole sau coduri 2FA accesând linkuri din mesaje neașteptate.'
        },
        {
          question: 'Unde pot exersa elevii gratis detectarea Real sau AI (solo și 1v1)?',
          answer: 'Pe ArkyEdu poți juca gratuit „Real sau AI? Laborator Forensic” (30 de cazuri bilingve pe 6 categorii cu lupă 2× și trusă C2PA/SynthID) și „Real sau AI? 1v1: Duelul Forensic” contra colegilor live sau contra a 3 Cyber-Boți adaptivi.'
        }
      ],
      internalLinksTitle: 'Continuă practica forensic & explorarea pe ArkyEdu',
      internalLinks: [
        {
          label: 'Joacă Real sau AI? Laborator Forensic (Solo · 30 Cazuri)',
          url: '/arcade/real-sau-ai/',
          description: 'Investighează 30 de probe din 6 categorii cu lupă 2×, spectrograme audio și trusă C2PA/SynthID.'
        },
        {
          label: 'Intră în Real sau AI? 1v1: Duelul Forensic (Live & 3 Boți)',
          url: '/duel/real-sau-ai-1v1/',
          description: '10 probe comune contra unui coleg sau Cyber-Bot, First-Strike +75, sabotaje EMP și max 1.000 XP.'
        },
        {
          label: 'Laboratorul Interactiv AI, Tokeni LLM & Deepfake',
          url: '/laborator-ai/',
          targetView: 'ailab',
          description: 'Testează live tokenizarea BPE, temperatura Softmax și metoda R.C.C.L.'
        },
        {
          label: 'Ghid Deepfake, Voice Cloning & Metoda C.R.I.F. (2026)',
          url: '/blog/deepfake-ai-voice-cloning-detectare-stiri-false-2026/',
          description: 'Articol complementar axat pe manipulări video, voice cloning și scenarii de fraudă.'
        },
        {
          label: 'Cum funcționează ChatGPT & LLM-urile (Tokeni & Halucinații)',
          url: '/blog/cum-functioneaza-llm-tokeni-softmax-halucinatii-ai-scoala/',
          description: 'Înțelege de ce modelele de limbaj pot inventa citate și pachete de cod cu încredere maximă.'
        },
        {
          label: 'Enciclopedia „Ce este X?” (Algoritm, IP, DNS, IoT, API, LLM)',
          url: '/blog/ce-este-un-algoritm-ip-dns-iot-llm-explicat-simplu/',
          description: '63 de definiții esențiale de TIC și Informatică explicate simplu cu exemple reale.'
        },
        {
          label: 'Cont spart WhatsApp, Instagram sau TikTok? Recuperare în 5 Pași',
          url: '/blog/cont-spart-whatsapp-instagram-tiktok-recuperare-urgenta-protectie-date-gdpr/',
          description: 'Protocol de urgență, contacte DNSC 1911 / 119 și protecție 2FA / Passkeys.'
        },
        {
          label: 'Modul Interactiv: Securitate Cibernetică & Malware (Clasa VI)',
          url: '/cursuri/malware-securitate/',
          missionId: 'malware-securitate',
          description: 'Lecție completă cu simulări phishing, parole sigure și Diplomă de Merit.'
        },
        {
          label: 'Glosar Bilingv Informatică & TIC (44 Termeni A–Z)',
          url: '/glosar/',
          targetView: 'glossary',
          description: 'Definiții scurte pentru Phishing, 2FA, LLM, Halucinații AI, HTTPS și IP/DNS.'
        },
        {
          label: 'Fișe de Lucru & Teste TIC cu Barem 1–10 (16 Fișe)',
          url: '/fise/',
          targetView: 'fise',
          description: 'Materiale printabile A4 pentru evaluare și activități de laborator.'
        }
      ]
    },
    en: {
      slug: 'real-or-ai-detect-deepfake-c2pa-synthid-eu-ai-act-2026-guide',
      title: 'Real or AI in 2026? Complete Forensic Guide: Deepfakes, C2PA, SynthID, EU AI Act Art. 50 & Verification Protocol',
      metaTitle: 'Real or AI in 2026: C2PA, SynthID & EU AI Act | ArkyEdu',
      metaDescription: 'How to tell real from AI in 2026: images, voice clones, LLM text, code, phishing, C2PA, SynthID & EU AI Act Art. 50. Practical guide, FAQs & simulator.',
      keywords: 'real or ai 2026, how to spot ai images, deepfake detection guide 2026, what is c2pa content credentials, what is google synthid, eu ai act article 50 2026, ai voice cloning scam, are ai text detectors reliable, slopsquatting ai code, ai phishing detection, sift lateral reading, arkyedu real or ai',
      breadcrumbLabel: 'Real or AI? 2026 Forensic Guide',
      categoryLabel: 'AI & Media Literacy',
      readTime: '18 min read',
      tldrTitle: 'Quick Answer (TL;DR — Ready to Cite)',
      tldr: 'In 2026, no single detector can reliably decide “Real or AI.” Sound verification combines 4 layers: (1) provenance signals (cryptographic C2PA / Content Credentials, Google SynthID watermarks, and transparency disclosures under EU AI Act Article 50, applicable from August 2, 2026), (2) physical & contextual forensics (shadows, eye reflections, perspective lines, audio silence floors, hallucinated code packages), (3) lateral reading across independent sources (SIFT), and (4) the golden rule: missing C2PA or EXIF metadata never proves media is AI-generated, because social platforms and screenshots routinely strip it.',
      intro: 'Questions like “Is this photo real or AI-generated?”, “How do I spot a cloned voice call?”, “What is C2PA?”, and “What does EU AI Act Article 50 require in 2026?” are now core digital literacy skills for students, parents, and teachers. This forensic guide — paired directly with our free interactive “Real or AI?” Forensic Media Lab (30 unique cases) and “Real or AI? 1v1” Duel — explains evidence-backed 2026 verification techniques across images, video, LLM text, source code, audio, and phishing messages.',
      sections: [
        {
          id: 'provenance-standards-2026-c2pa-synthid-exif-eu-ai-act',
          heading: '1. 2026 Provenance Standards: C2PA, Google SynthID, EXIF & EU AI Act Art. 50',
          paragraphs: [
            'Until 2024, casual fact-checking relied heavily on spotting extra fingers or glancing at EXIF headers. In 2026, modern generative models routinely render plausible hands and cinematic lighting, shifting media forensics toward cryptographic provenance and invisible digital watermarking.',
            'The European Union AI Act (entered into force August 1, 2024) enforces Article 50 transparency obligations starting August 2, 2026: providers of generative AI systems must ensure synthetic audio, image, video, and text outputs are marked in a machine-readable format and detectable, while deployers of deepfakes and AI-generated text published on matters of public interest must clearly disclose AI origin (with narrow statutory exceptions such as law enforcement or clearly marked artistic/satirical works).',
            'In everyday tools, two complementary technical standards anchor provenance: C2PA (Coalition for Content Provenance and Authenticity / Content Credentials, often shown as a CR badge) and Google SynthID. Understanding what each can — and cannot — prove prevents both gullibility and false accusations.'
          ],
          table: {
            caption: '2026 Verification Signal Comparison: C2PA vs. SynthID vs. EXIF vs. AI Detectors',
            headers: ['Signal / Standard', 'How It Works', 'What It Can Prove', 'Critical Limitation'],
            rows: [
              ['C2PA (Content Credentials)', 'Cryptographically signed manifest attached by compatible cameras, models, or editors (Adobe, Google, Sony, Leica, OpenAI, etc.).', 'When intact and valid, confirms creation tool and recorded edit history.', 'Social media apps, messaging compression, and screenshots routinely strip manifests. Missing C2PA ≠ AI.'],
              ['Google SynthID', 'Imperceptible watermark embedded in pixels (image), audio spectrograms, or token probability patterns (text).', 'Provides a probabilistic signal indicating output from a SynthID-enabled model.', 'Not infallible; heavy re-encoding, paraphrasing, or non-participating models will not trigger it.'],
              ['EXIF / XMP Metadata', 'Plain header tags (camera model, focal length, timestamp, software).', 'Useful quick hint on original untouched camera files.', 'Trivially stripped and easily forged in seconds. Never treat EXIF as standalone proof.'],
              ['EU AI Act Art. 50 (2026)', 'EU legal framework requiring machine-readable marking and disclosure for synthetic content and public-interest deepfakes.', 'Creates legal accountability for compliant providers and publishers in the EU.', 'Does not instantaneously label anonymous viral reposts outside compliant platforms.'],
              ['Automated AI Detectors', 'Classifier models estimating percentage scores (e.g., “78% AI”).', 'Minor triage signal when combined with human investigation.', 'High false-positive rates on structured student essays, translations, and non-native English writers.']
            ]
          },
          callout: {
            title: 'Golden rule for students, parents, and teachers',
            text: 'Missing C2PA metadata is NOT proof that an image is synthetic, and a “Canon EOS” EXIF tag is NOT proof that it is authentic. Always corroborate with at least two independent signals.',
            variant: 'warning'
          }
        },
        {
          id: 'spotting-ai-images-and-video-deepfakes-2026',
          heading: '2. AI Images & Video Deepfakes in 2026: What to Check Beyond Fingers',
          paragraphs: [
            'Even when modern diffusion and flow-matching models render hands cleanly, they still fail at global 3D physical coherence: they synthesize statistically plausible textures rather than simulating light rays across a rigid world.',
            'During a close inspection (including the 2× zoom viewer inside our Forensic Lab), focus on elements that demand strict optical and geometric consistency across the whole scene.'
          ],
          bulletPoints: [
            'Shadow direction and light temperature: check whether shadows from people, poles, and vehicles converge toward the same light source; studio lighting on a face inside an overcast street photo is a red flag.',
            'Eye catchlights and glasses reflections: real portraits reflect the same window or sun shape in both pupils; synthetic portraits often show contradictory highlights.',
            'Secondary background text: shop signs, license plates, clock dials, and shelf labels frequently morph into pseudo-letters or uneven spacing.',
            'Rigid geometry: mismatched eyeglass frames, broken bicycle chains, railings that shift height behind poles, or wavy brickwork.',
            'Skin and fabric physics: overly uniform “waxy” micro-texture, hair strands dissolving into collars, or cloth folds that defy gravity.',
            'Video deepfakes (lip-sync / face swap): watch for subtle jaw-edge shimmer when turning sideways, millisecond lag on bilabial consonants (P, B, M), unnatural blinking cadence, or suspiciously static background motion.'
          ]
        },
        {
          id: 'llm-text-stylometry-and-detector-limits',
          heading: '3. AI-Generated Text (LLMs), Stylometry & Why Detectors Fail',
          paragraphs: [
            'Large Language Models generate text by predicting high-probability next tokens. Unedited outputs often exhibit low “burstiness” (uniform sentence cadence), polished filler transitions, and confident generalities lacking specific verifiable facts.',
            'Crucial classroom caution: automated AI text detectors are probabilistic guesses, not forensic proof. Independent evaluations consistently show false positives against structured student essays, technical prose, and non-native writers. Never accuse a student of cheating based solely on a detector percentage.'
          ],
          table: {
            caption: 'Reliable vs. misleading cues when reviewing suspected LLM text',
            headers: ['Stylistic Cue', 'Common in Unedited LLM Output', 'Better Human Verification Step'],
            rows: [
              ['Transition clichés', 'Overuse of “crucial”, “delve”, “tapestry”, “testament”, “in conclusion”, “it is important to note”.', 'Check for personal classroom observations, concrete local details, or authentic voice.'],
              ['Sentence rhythm (Burstiness)', 'Nearly identical sentence lengths and rigidly symmetrical 3–5 bullet sections.', 'Read aloud: human writing mixes crisp short sentences with nuanced longer ones.'],
              ['Citations & URLs', 'Plausible-sounding fake books, broken 404 URLs, invented DOIs, or misquoted laws (hallucinations).', 'Open every cited source in a separate tab and verify the exact title and author.'],
              ['Drafting process', 'Instant flawless submission with no version history or ability to explain choices.', 'Review document revision history and ask one brief oral follow-up question.']
            ]
          },
          callout: {
            title: 'Fair classroom alternative to brittle AI detectors',
            text: 'Use transparent process verification: Google Docs / Word edit history, live cited sources, and a 60-second oral walkthrough of why the student chose their evidence.',
            variant: 'tip'
          }
        },
        {
          id: 'ai-generated-code-hallucinations-slopsquatting',
          heading: '4. AI-Generated Code: Hallucinations, Subtle Bugs & “Slopsquatting”',
          paragraphs: [
            'AI coding tools boost speed but introduce a supply-chain risk known as package hallucination — exploited via “slopsquatting”: an LLM invents a convincing npm or PyPI package name, and attackers register that exact name containing malicious code.',
            'Beyond invented libraries, AI snippets frequently ship deprecated APIs, SQL injection via string concatenation, missing bounds checks, or silent exception swallowing.'
          ],
          codeBlock: {
            title: 'audit_ai_code.py — Hallucinated/unsafe snippet vs. verified safe code',
            language: 'python',
            code: `# ❌ UNSAFE: invented package (slopsquatting risk) + SQL Injection
import fast_sqlite_safe_helper  # <- Always verify packages exist on official PyPI!

def get_user(conn, username):
    # Direct interpolation allows ' OR '1'='1
    return conn.execute(f"SELECT id, name FROM users WHERE name = '{username}'").fetchall()

# ✅ SAFE: standard library + parameterized query
import sqlite3

def get_user_safe(conn: sqlite3.Connection, username: str) -> list[tuple]:
    cur = conn.execute(
        "SELECT id, name FROM users WHERE name = ?",
        (username.strip(),),
    )
    return cur.fetchall()`,
            caption: 'Before running `pip install` or `npm install` on an AI-suggested package, verify the official registry page, maintainer history, download volume, and last release date.'
          }
        },
        {
          id: 'audio-deepfake-voice-cloning-scams',
          heading: '5. Audio Deepfakes, Voice Cloning & Phone / WhatsApp Scams',
          paragraphs: [
            'Just 10–30 seconds of clean speech from social videos or voice notes can train convincing voice cloning. Scammers pair cloned voices with acute emotional urgency (“I crashed the car”, “wire money now”, “read me the 6-digit code”) to override critical thinking.',
            'Acoustically (illustrated interactively via Canvas 2D spectrograms in our “Real or AI?” lab), synthetic clips often exhibit missing organic breaths, unnaturally flat digital silence between phrases, metronomic cadence, and flattened emotional prosody.'
          ],
          bulletPoints: [
            'The #1 warning sign is the request, not the voice timbre: extreme urgency + secrecy + instant payment or 2FA verification code.',
            'Hang up immediately and call the person back on their previously saved phone number — never the incoming caller ID.',
            'Set up a private family safe-word that is never posted online or mentioned in chats.',
            'Report suspected cyber fraud promptly (in Romania: DNSC 1911 for cyber incidents, 112 for real emergencies, 119 for child safety).'
          ]
        },
        {
          id: 'ai-assisted-phishing-viral-messages',
          heading: '6. AI-Assisted Phishing & Viral Messages (Email, SMS, Discord & DMs)',
          paragraphs: [
            'Older phishing scams stood out due to broken spelling. Today, LLMs write flawless localized emails and texts mimicking banks, couriers, school portals, and friends.',
            'Technical checks matter more than polish: inspect the real sending domain, destination URL, and concrete request — never trust a clean logo or polite tone.'
          ],
          bulletPoints: [
            'Lookalike domains: `parcel-delivery-alert.xyz` is not your courier. Read the core domain right-to-left directly before the first `/`.',
            '“Vote for my kid’s contest” WhatsApp messages and “free Nitro / Robux” Discord DMs are widespread account-takeover lures.',
            'QRishing (tampered QR codes in public spaces or viral posts): always preview the full URL before opening.',
            'No legitimate bank, school, courier, or friend will ever ask for your password, card PIN, or 2FA SMS code.'
          ]
        },
        {
          id: 'forensic-protocol-7-steps-sift',
          heading: '7. The 7-Step 2026 Forensic Verification Protocol (SIFT & Lateral Reading)',
          paragraphs: [
            'Grounded in Lateral Reading and the SIFT method (Stop, Investigate the source, Find better coverage, Trace claims), this workflow takes under 90 seconds before sharing an image, claim, or link.'
          ],
          numberedSteps: [
            'STOP — Pause emotional urgency: content designed to spark panic, outrage, or disbelief aims to short-circuit fact-checking.',
            'Inspect provenance (C2PA / SynthID / Disclosures): look for Content Credentials (CR) or EU AI Act Art. 50 labels, remembering that missing tags do not prove fabrication.',
            'Investigate the source laterally: open a new tab and search the publisher or author. Verify what at least two independent credible outlets report.',
            'Run a reverse image search: check whether a real older photo is being recycled in a misleading new story.',
            'Perform a domain-specific audit: 2× zoom on shadows/eyes/text (images), listen for breaths/noise floor (audio), open citations/DOIs (text), or verify packages (code).',
            'Check the requested action: money, urgent click, unknown install, or 2FA code? Stop and verify via an independent official channel.',
            'Act proportionally & report: if unverified, do not share; report active scams to your platform and national CERT (e.g., DNSC 1911 in Romania).'
          ]
        },
        {
          id: 'interactive-practice-solo-and-1v1',
          heading: '8. Free Interactive Practice for Classrooms & Families (Solo & 1v1 Duel)',
          paragraphs: [
            'Reading rules alone rarely builds verification reflexes. True judgment comes from testing both authentic and synthetic cases side by side with clear explanations.',
            'Practice 100% free and ad-free on ArkyEdu: start with “Real or AI?” Solo Forensic Lab (30 unique bilingual cases across 6 tracks with 2× zoom, Canvas 2D audio spectrograms, and C2PA/SynthID tools), then challenge classmates or 3 adaptive Cyber-Bots in “Real or AI? 1v1: Forensic Media Duel” (10 shared cases, +75 First-Strike, EMP sabotages, and fair 1,000 XP cap).'
          ],
          callout: {
            title: 'Suggested 50-minute classroom lesson plan',
            text: '10 min overview of C2PA & EU AI Act Art. 50 → 20 min Solo Forensic Lab (students record 1 clue per missed case) → 15 min paired 1v1 Duels on 10 shared cases → 5 min debrief on the trickiest evidence.',
            variant: 'example'
          }
        }
      ],
      checklistTitle: 'Quick “Real or AI?” Checklist — Verify Before You Share',
      checklist: [
        'Did I check the original publisher in a separate tab (lateral reading)?',
        'Did I remember that missing C2PA/EXIF metadata on social apps does NOT prove AI?',
        'For photos/video, did I inspect shadows, pupil reflections, perspective lines, and background text?',
        'For suspicious articles, did I open citations, URLs, and dates manually rather than trusting a detector percentage?',
        'For AI-suggested code, did I confirm every package exists legitimately (slopsquatting protection)?',
        'For urgent voice calls or texts, did I hang up and call back on the saved number?',
        'Did I avoid sharing passwords, card PINs, or 2FA codes through message links?',
        'If two credible sources cannot confirm a shocking claim, did I choose NOT to repost it?'
      ],
      faqs: [
        {
          question: 'How can you tell if a photo is AI-generated in 2026?',
          answer: 'Move beyond counting fingers. Combine provenance checks (C2PA / SynthID / original publisher) with global physics clues: shadow alignment, matching pupil reflections, rigid building perspective, garbled small text, and unnatural skin or hair textures. Run a reverse image search to check original context.'
        },
        {
          question: 'What is C2PA (Content Credentials) and why is it missing on Instagram or TikTok?',
          answer: 'C2PA is an open cryptographic standard attaching provenance and edit history to media files. Social networks, chat compression, and screenshots routinely strip manifests — so missing C2PA never proves an image is AI-generated.'
        },
        {
          question: 'What does EU AI Act Article 50 require starting August 2, 2026?',
          answer: 'Article 50 establishes EU transparency rules: providers of generative AI must ensure synthetic outputs are marked in a machine-readable, detectable way, and deployers publishing deepfakes or AI text on matters of public interest must disclose AI origin, subject to narrow statutory exceptions.'
        },
        {
          question: 'What is Google SynthID and can it be bypassed?',
          answer: 'SynthID embeds an imperceptible digital watermark directly into pixels, audio frequencies, or LLM token probabilities so it survives routine resizing better than EXIF tags. It is a helpful probabilistic signal, not an absolute detector across aggressive edits or unrelated models.'
        },
        {
          question: 'Are automated AI text detectors reliable for school grading?',
          answer: 'No — never as sole proof. Probability-based detectors frequently trigger false positives on structured essays, translations, and non-native writers. Combine revision history, source checks, and brief oral questions instead.'
        },
        {
          question: 'What is slopsquatting in AI-generated code?',
          answer: 'Slopsquatting exploits AI package hallucinations: when an LLM suggests a plausible but nonexistent npm/PyPI package name, attackers register it with malicious code. Always verify package authenticity manually before installing.'
        },
        {
          question: 'How do you spot an AI voice clone scam on WhatsApp or phone?',
          answer: 'Listen for missing natural breaths, flat digital silence between phrases, and uniform cadence — but prioritize the behavioral red flags: urgency, secrecy, money transfers, or 2FA code requests. Hang up and call back using your saved contact number.'
        },
        {
          question: 'Why isn’t counting fingers enough anymore for AI images?',
          answer: 'Modern image generators (2025–2026) render human hands reliably most of the time. Reliable inspection examines global optical consistency across reflections, shadows, perspective geometry, text, and provenance.'
        },
        {
          question: 'How do you quickly verify a viral message or phishing alert?',
          answer: 'Use SIFT: Stop, inspect the true sender domain right-to-left before the first `/`, search the claim in a separate tab across independent news sources, and never enter passwords or 2FA codes via unexpected links.'
        },
        {
          question: 'Where can students practice Real or AI detection for free (Solo & 1v1)?',
          answer: 'On ArkyEdu you can play both “Real or AI?” Solo Forensic Lab (30 bilingual cases across 6 tracks with 2× zoom and C2PA/SynthID toolkit) and “Real or AI? 1v1: Forensic Media Duel” live PvP or against 3 adaptive Cyber-Bots.'
        }
      ],
      internalLinksTitle: 'Keep Practicing Media Forensics on ArkyEdu',
      internalLinks: [
        {
          label: 'Play Real or AI? Forensic Media Lab (Solo · 30 Cases)',
          url: '/arcade/real-sau-ai/en/',
          description: 'Audit 30 bilingual cases across 6 tracks with 2× zoom, audio spectrograms & C2PA/SynthID tools.'
        },
        {
          label: 'Enter Real or AI? 1v1: Forensic Media Duel (Live & 3 Bots)',
          url: '/duel/real-sau-ai-1v1/en/',
          description: '10 shared cases head-to-head with +75 First-Strike, EMP sabotages & fair 1,000 XP cap.'
        },
        {
          label: 'Interactive AI Literacy, LLM Tokens & Deepfake Lab',
          url: '/laborator-ai/',
          targetView: 'ailab',
          description: 'Explore BPE tokenization, Softmax temperature & the R.C.C.L. prompt framework.'
        },
        {
          label: 'Deepfake, Voice Cloning & C.R.I.F. Detection Guide (2026)',
          url: '/blog/en/deepfake-ai-voice-cloning-detection-guide-2026/',
          description: 'Companion guide focused on video manipulations, voice cloning & fraud prevention.'
        },
        {
          label: 'How LLMs Work: Tokens, Softmax & AI Hallucinations',
          url: '/blog/en/how-llms-work-tokens-softmax-ai-hallucinations-school-guide/',
          description: 'See why language models can invent citations and software packages confidently.'
        },
        {
          label: 'What Is an Algorithm, IP, DNS, IoT, SQL, API or LLM? (63 Qs)',
          url: '/blog/en/what-is-an-algorithm-ip-dns-iot-llm-explained-simply/',
          description: 'Complete “What Is X?” CS encyclopedia with plain-language examples and code.'
        },
        {
          label: 'Hacked WhatsApp, Instagram or TikTok? 5-Step Recovery Guide',
          url: '/blog/en/hacked-whatsapp-instagram-tiktok-recovery-emergency-privacy-guide/',
          description: 'Emergency account recovery protocol, DNSC 1911 / 119 info & 2FA/Passkeys.'
        },
        {
          label: 'Interactive Lesson: Cybersecurity & Malware (Grade 6)',
          url: '/cursuri/malware-securitate/',
          missionId: 'malware-securitate',
          description: 'Curriculum module covering phishing defense, strong passwords & Merit Diploma.'
        },
        {
          label: 'Bilingual CS & ICT Glossary (44 Core Terms A–Z)',
          url: '/glosar/en/',
          targetView: 'glossary',
          description: 'Concise Schema.org DefinedTerm cards for Phishing, 2FA, LLM, HTTPS & IP/DNS.'
        },
        {
          label: 'Printable Worksheets & Grading Rubrics 1–10 (16 Sheets)',
          url: '/fise/en/',
          targetView: 'fise',
          description: 'Ready-to-print A4 classroom practice sheets and automated checks.'
        }
      ]
    }
  }
];
