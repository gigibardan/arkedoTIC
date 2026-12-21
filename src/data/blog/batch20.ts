import { BlogArticle } from './types';

export const BLOG_BATCH_20: BlogArticle[] = [
  {
    id: 'criptografia-post-cuantica-2027-2035-viitorul-internetului-nist-fips-rona-qci',
    category: 'cyber-safety',
    gradeTagRo: 'Criptografie Post-Cuantică · Ghid de Referință 2027–2035',
    gradeTagEn: 'Post-Quantum Cryptography · 2027–2035 Reference Guide',
    publishedAt: '2026-12-20',
    updatedAt: '2026-12-20',
    featured: true,
    ogImage: '/assets/og-blog-pqc-quantum-2027.jpg',
    ro: {
      slug: 'criptografia-post-cuantica-2027-2035-viitorul-internetului-nist-fips-rona-qci',
      title: 'Criptografia post-cuantică (2027–2035): Ghidul complet de referință — De ce contează pentru viitorul internetului, standarde NIST, RoNaQCI, PQC vs. QKD & Bitcoin',
      metaTitle: 'Criptografia post-cuantică (2027–2035): Ghid complet | ArkyEdu',
      metaDescription: 'Ghid complet de referință despre criptografia post-cuantică (PQC): algoritmii Shor și Grover, atacul Harvest Now Decrypt Later, standardele NIST FIPS 203/204/205, HQC, calendarul UE/DNSC 2026–2035, rețeaua RoNaQCI, Cloudflare 71–73%, OpenSSL 3.5, OpenSSH 10, Signal SPQR, Apple PQ3 și Bitcoin BIP-360.',
      keywords: 'criptografia post-cuantica, criptografie post cuantica romania, criptografie cuantica viitorul internetului, algoritmul lui shor explicat, algoritmul lui grover aes 256, harvest now decrypt later, teorema lui mosca, nist fips 203 ml-kem, nist fips 204 ml-dsa, nist fips 205 slh-dsa, hqc fn-dsa fips 206, nist ir 8547, cnsa 2.0, dnsc criptografie post cuantica, ronaqci romania qkd, pqc vs qkd, x25519mlkem768 cloudflare, signal pqxdh spqr, apple pq3 imessage, openssl 3.5 openssh 10 pqc, bitcoin bip-360 cuantic, q-day rsa 2048',
      breadcrumbLabel: 'Criptografia Post-Cuantică',
      categoryLabel: 'Siguranță Online',
      readTime: '24 min citire',
      tldrTitle: 'Sinteză Executivă (TL;DR — Citabil Instant)',
      tldr: 'Criptografia post-cuantică (PQC) înlocuiește algoritmii clasici cu cheie publică (RSA, Diffie-Hellman, ECC) — care pot fi sparți exponențial de rapid de un viitor calculator cuantic tolerant la erori (CRQC) folosind algoritmul lui Shor (1994) — cu probleme matematice noi (latice/rețele LWE, funcții hash, coduri corectoare) ce rămân sigure atât față de calculatoarele clasice, cât și față de cele cuantice. Criptarea simetrică nu pică la fel: algoritmul lui Grover reduce securitatea efectivă la jumătate, deci AES-128 scade la ~64 biți (de evitat pe termen lung), în timp ce AES-256 păstrează ~128 biți și rămâne sigur. Pericolul este deja actual prin atacul „Harvest Now, Decrypt Later” (HNDL): date interceptate azi pot fi decriptate peste ani. Între 2024 și 2026 tranziția a devenit realitate: NIST a finalizat FIPS 203 (ML-KEM), FIPS 204 (ML-DSA) și FIPS 205 (SLH-DSA), a ales HQC ca rezervă în 2025 și a publicat NIST IR 8547 (oct. 2026: depreciere RSA/ECC după 2030, interzicere după 2035); UE cere CBOM până la finalul lui 2026 și migrare critică până în 2030; România operează rețeaua cuantică RoNaQCI (36 legături, >1.500 km, peste 20% din infrastructura terestră QKD a UE); iar peste 71–73% din traficul HTTPS uman măsurat de Cloudflare folosește deja schimbul hibrid X25519MLKEM768.',
      intro: 'De fiecare dată când deschizi o pagină HTTPS, plătești cu cardul, te conectezi prin SSH la un server sau trimiți un mesaj pe Signal și iMessage, siguranța ta depinde de câteva probleme matematice inventate în anii ’70. Dar apariția calculatoarelor cuantice cu corecție de erori va face ca aceste lacăte invizibile să devină transparente. Acest ghid de referință adună la un loc — verificat din surse oficiale (NIST, ENISA, BSI, ANSSI, NSA CNSA 2.0, DNSC România, RoNaQCI, Google Quantum AI, IBM, Cloudflare, Signal, Apple, OpenSSL, OpenSSH și propunerea Bitcoin BIP-360) — tot ce trebuie să știe un elev, student, profesor, părinte sau inginer IT despre criptografia post-cuantică între 2027 și 2035.',
      sections: [
        {
          id: 'de-ce-cade-lacatul-internetului-shor-grover',
          heading: '1. De ce este în pericol lacătul internetului: RSA (1977), Diffie-Hellman (1976), Shor (1994) și Grover (1996)',
          paragraphs: [
            'Internetul modern nu criptează întregul film sau mesaj direct cu RSA — ar fi mult prea lent. Folosește criptografie hibridă în doi pași: (1) un algoritm asimetric (cu cheie publică) precum Diffie-Hellman, ECDH/X25519 sau RSA pentru a negocia o cheie secretă temporară și a verifica identitatea serverului prin certificate digitale (ECDSA/RSA), urmat de (2) un algoritm simetric ultra-rapid precum AES-256 sau ChaCha20-Poly1305 care protejează efectiv datele.',
            'Marea vulnerabilitate stă în primul pas. RSA (Rivest, Shamir, Adleman, 1977) se bazează pe dificultatea factorizării unui număr uriaș în două numere prime, iar Diffie-Hellman (1976) și curbele eliptice (ECC) se bazează pe logaritmul discret. Pentru un calculator clasic, spargerea lui RSA-2048 ar dura milioane sau miliarde de ani.',
            'În 1994, matematicianul Peter Shor (Bell Labs) a demonstrat însă că un calculator cuantic suficient de mare poate găsi periodicitatea ascunsă a acestor funcții și poate sparge atât factorizarea numerelor prime, cât și logaritmul discret exponențial de rapid. În schimb, algoritmul lui Grover (1996) oferă doar o accelerare pătratică (O(√N)) la căutarea brută — ceea ce înseamnă că înjumătățește numărul efectiv de biți de securitate ai algoritmilor simetrici și ai funcțiilor hash, fără a-i „rupe” catastrofal.'
          ],
          table: {
            caption: 'Impactul real al algoritmilor cuantici (Shor vs. Grover) asupra criptografiei actuale',
            headers: ['Algoritm / Familie', 'Rol pe internet', 'Atac cuantic', 'Securitate clasică', 'Securitate post-cuantică', 'Verdict 2027–2035'],
            rows: [
              ['RSA-2048 / RSA-3072', 'Schimb chei, TLS, certificate, semnături', 'Algoritmul lui Shor', '~112–128 biți', 'SPART (0 biți practici)', 'Înlocuire obligatorie (ML-KEM / ML-DSA)'],
              ['DH / ECDH / X25519', 'Negociere chei TLS, VPN, SSH, E2EE', 'Algoritmul lui Shor', '~128 biți', 'SPART (0 biți practici)', 'Tranziție la hibrid X25519MLKEM768'],
              ['ECDSA / Ed25519', 'Semnături digitale, Bitcoin, autentificare', 'Algoritmul lui Shor', '~128 biți', 'SPART (0 biți practici)', 'Înlocuire cu ML-DSA / SLH-DSA / FN-DSA'],
              ['AES-128', 'Criptare simetrică rapidă a datelor', 'Algoritmul lui Grover', '128 biți', '~64 biți (prea slab)', 'Upgrade recomandat la AES-256'],
              ['AES-256', 'Criptare simetrică fișiere, discuri, trafic', 'Algoritmul lui Grover', '256 biți', '~128 biți', 'SIGUR (standard CNSA 2.0)'],
              ['SHA-256 / SHA-3-256', 'Hash parole, integritate, blockchain', 'Algoritmul lui Grover', '128–256 biți', '~128 biți coliziune', 'SIGUR (SHA-384/512 pentru secret maxim)'],
              ['SHA-384 / SHA-512', 'Hash-uri pentru sisteme critice', 'Algoritmul lui Grover', '192–256 biți', '~192–256 biți', 'SIGUR pe termen foarte lung']
            ]
          },
          callout: {
            title: 'De reținut pentru elevi și părinți: parolele și pozele NU devin „publice” mâine',
            text: 'Chiar și în viitor, criptarea simetrică puternică (AES-256), funcțiile hash (SHA-256/384/512) și managerii moderni de parole nu sunt distruse de calculatoarele cuantice. Adevărata urgență este schimbarea modului în care browserul, serverele și aplicațiile negociază cheile de sesiune și semnează certificatele digitale.',
            variant: 'tip'
          }
        },
        {
          id: 'q-day-cursa-hardware-google-willow-ibm-gidney',
          heading: '2. Cât de aproape este „Q-Day”? Estimările Gidney (20M → <1M qubiți), Google Willow & foaia de parcurs IBM',
          paragraphs: [
            '„Q-Day” desemnează momentul ipotetic în care va exista primul calculator cuantic relevant criptografic (CRQC — Cryptographically Relevant Quantum Computer), capabil să ruleze algoritmul lui Shor pe chei reale precum RSA-2048 sau ECC P-256. Important: niciun calculator cuantic existent astăzi nu poate sparge RSA-2048.',
            'Ceea ce a schimbat radical urgența în 2025–2026 nu este un „atac secret” deja reușit, ci prăbușirea dramatică a numărului estimat de qubiți necesari și demonstrațiile de corecție de erori sub pragul critic (fault-tolerance threshold).',
            'În studiul de referință din 2019, Craig Gidney (Google Quantum AI) și Martin Ekerå estimau că factorizarea unei chei RSA-2048 ar necesita aproximativ 20 de milioane de qubiți fizici zgomotoși timp de ~8 ore. În 2025/2026, optimizări algoritmice publicate de Gidney (valorificând reduceri ale numărului de porți Toffoli inspirate de lucrări recente) au coborât drastic estimarea: sub 1 milion de qubiți fizici (echivalentul a circa 1.400 de qubiți logici corectați) ar putea factoriza RSA-2048 în mai puțin de o săptămână.'
          ],
          bulletPoints: [
            'Google Quantum AI (Willow): arhitectura Willow a demonstrat corecție cuantică de erori sub pragul critic — pe măsură ce mărești codul de corecție, rata de eroare logică scade exponențial, un pas esențial pe drumul către sisteme de ordinul milioanelor de qubiți fizici.',
            'IBM Quantum (Condor → Nighthawk → Starling): după procesorul monolitic Condor de 1.121 de qubiți (2023), IBM a trecut la arhitecturi modulare cu cipuri interconectate — familia Nighthawk (module de 120 de qubiți axate pe adâncimea circuitelor) și obiectivul Starling (țintit pentru ~2029, cu ~200 de qubiți logici și 100 de milioane de porți), ca etapă intermediară către sisteme masive în anii 2030 (precum Blue Jay).',
            'De ce contează distincția qubit fizic vs. qubit logic: qubiții reali sunt fragili și pierd coerența din cauza zgomotului termic sau electromagnetic. Un singur qubit logic stabil poate necesita sute până la mii de qubiți fizici dedicați doar corectării erorilor.',
            'Estimare realistă: sistemele actuale operează la nivel de sute până la puțin peste o mie de qubiți fizici zgomotoși — suntem încă la câteva ordine de mărime distanță de un CRQC. Totuși, fereastra de migrare a internetului global durează 5–10 ani, motiv pentru care instituțiile acționează acum.'
          ]
        },
        {
          id: 'harvest-now-decrypt-later-teorema-mosca',
          heading: '3. Amenințarea care se întâmplă deja azi: „Harvest Now, Decrypt Later” (HNDL) & Teorema lui Mosca (X + Y > Z)',
          paragraphs: [
            'Dacă un CRQC apare abia peste 10 ani, de ce trebuie să migrăm traficul HTTPS și arhivele chiar acum? Răspunsul se numește Harvest Now, Decrypt Later (HNDL — „culege acum, decriptează mai târziu”). Un atacator cu resurse mari poate înregistra și stoca pasiv trafic criptat astăzi — fără să fie detectat — și îl poate decripta retroactiv imediat ce va avea acces la un calculator cuantic.',
            'Pentru a decide matematic dacă o organizație este deja în întârziere, cercetătorul Michele Mosca a formulat celebra inegalitate cunoscută ca Teorema lui Mosca: X + Y > Z.'
          ],
          codeBlock: {
            title: 'teorema_mosca.txt — Formula riscului cuantic',
            language: 'text',
            code: `X = cati ani trebuie sa ramana secrete datele tale (durata de confidentialitate)
Y = cati ani dureaza migrarea completa a sistemelor tale la PQC (inventar, testare, HSM, TLS)
Z = cati ani mai dureaza pana apare un calculator cuantic capabil sa sparga RSA/ECC (Q-Day)

REGULA:
Daca (X + Y) > Z  =>  ESTI DEJA IN INTARZIERE (datele transmise azi pot fi compromise inainte sa expire secretul lor!)

Exemplu concret (Spital / Dosare medicale):
  X = 25 de ani (dosar medical al unui elev/pacient)
  Y =  4 ani (migrare retea spital + arhiva + furnizori)
  X + Y = 29 de ani  >>  Z (indiferent daca Z este 10, 15 sau 20 de ani!)`,
            caption: 'Teorema lui Mosca explică de ce datele medicale, secretele de stat și arhivele bancare au prioritate imediată.'
          },
          table: {
            caption: 'Cine este expus la HNDL chiar din 2026–2027 (exemple concrete)',
            headers: ['Tip de date / sistem', 'Durată secret (X)', 'Timp migrare (Y)', 'Expus la HNDL?', 'Acțiune corectă'],
            rows: [
              ['Dosar medical / date genetice', '30–80 ani', '3–5 ani', 'DA — Critic', 'Criptare hibridă PQC + AES-256 imediat'],
              ['Secrete guvernamentale & apărare', '25–50+ ani', '5–10 ani', 'DA — Critic', 'CNSA 2.0 / standarde naționale + QKD unde e cazul'],
              ['Proprietate intelectuală & R&D', '10–20 ani', '2–4 ani', 'DA — Ridicat', 'TLS hibrid end-to-end (client + origine)'],
              ['Contracte bancare & tranzacții financiare', '7–15 ani', '3–6 ani', 'DA — Ridicat', 'CBOM + migrare HSM conform DORA/NIS2'],
              ['Mesaje private (Signal / iMessage)', '5–30 ani', '1–2 ani', 'Mitigat deja', 'Folosește Signal (PQXDH+SPQR) sau Apple PQ3'],
              ['Firmware / Root CA de lungă durată', '10–20 ani', '3–5 ani', 'Risc de falsificare', 'Semnături SLH-DSA / ML-DSA pentru boot și update']
            ]
          }
        },
        {
          id: 'standarde-nist-fips-203-204-205-hqc-fn-dsa',
          heading: '4. Noii campioni ai matematicii: Latice (LWE), standardele NIST FIPS 203/204/205, HQC, FN-DSA & dimensiuni exacte în bytes',
          paragraphs: [
            'După o competiție internațională deschisă demarată în 2016, NIST (National Institute of Standards and Technology, SUA) a publicat în august 2024 primele trei standarde finale de criptografie post-cuantică: FIPS 203 (ML-KEM), FIPS 204 (ML-DSA) și FIPS 205 (SLH-DSA). Pentru a evita un punct unic de eșec (dacă vreodată s-ar găsi un atac surprinzător asupra laticelor), NIST a selectat în martie 2025 algoritmul HQC (NIST IR 8545) ca rezervă bazată pe coduri corectoare și pregătește FIPS 206 (FN-DSA / Falcon) pentru semnături compacte.',
            'Cum funcționează pe înțelesul tuturor laticele și LWE (Learning With Errors)? Imaginează-ți un sistem uriaș de ecuații liniare în sute de dimensiuni în care adaugi intenționat un mic „zgomot” (eroare aleatorie) la fiecare rezultat. Dacă ai cheia privată (baza scurtă a grilei geometrice), elimini ușor zgomotul și găsești secretul exact. Fără cheie, încercarea de a separa semnalul de zgomot într-o grilă cu 500–1.000 de dimensiuni este imposibilă chiar și pentru algoritmul lui Shor.',
            'Totuși, criptografia post-cuantică vine cu un cost tehnic real: cheile și semnăturile sunt de 10× până la peste 50× mai mari decât în RSA sau curbele eliptice X25519/Ed25519. Aceasta provoacă fragmentarea pachetelor TLS ClientHello peste pragul MTU (~1.500 bytes), necesitând actualizări de firewall-uri, proxy-uri și certificate X.509.'
          ],
          table: {
            caption: 'Tabel de referință: Dimensiunile reale (în bytes) ale algoritmilor post-cuantici NIST vs. clasici',
            headers: ['Algoritm', 'Standard / Statut', 'Tip / Familie matematică', 'Nivel securitate NIST', 'Cheie publică (B)', 'Text cifrat (B)', 'Semnătură (B)'],
            rows: [
              ['X25519 (clasic)', 'RFC 7748', 'Curbe eliptice (KEM)', '~128 biți (vulnerabil Q)', '32', '32', '—'],
              ['Ed25519 (clasic)', 'RFC 8032', 'Curbe eliptice (Sig)', '~128 biți (vulnerabil Q)', '32', '—', '64'],
              ['RSA-2048 (clasic)', 'RFC 8017', 'Factorizare (Legacy)', '~112 biți (vulnerabil Q)', '256', '256', '256'],
              ['ML-KEM-512', 'FIPS 203 (Final 2024)', 'Latice modulare (KEM)', 'Cat 1 (~AES-128)', '800', '768', '—'],
              ['ML-KEM-768 ⭐', 'FIPS 203 (Final 2024)', 'Latice modulare (KEM)', 'Cat 3 (~AES-192)', '1.184', '1.088', '—'],
              ['ML-KEM-1024', 'FIPS 203 (Final 2024)', 'Latice modulare (KEM)', 'Cat 5 (~AES-256)', '1.568', '1.568', '—'],
              ['HQC-128', 'Selectat NIST 2025 (IR 8545)', 'Coduri corectoare (KEM)', 'Cat 1 (~AES-128)', '2.241', '4.433', '—'],
              ['HQC-192', 'Selectat NIST 2025 (IR 8545)', 'Coduri corectoare (KEM)', 'Cat 3 (~AES-192)', '4.514', '8.978', '—'],
              ['HQC-256', 'Selectat NIST 2025 (IR 8545)', 'Coduri corectoare (KEM)', 'Cat 5 (~AES-256)', '7.237', '14.421', '—'],
              ['ML-DSA-44', 'FIPS 204 (Final 2024)', 'Latice modulare (Sig)', 'Cat 2 (~AES-128+)', '1.312', '—', '2.420'],
              ['ML-DSA-65 ⭐', 'FIPS 204 (Final 2024)', 'Latice modulare (Sig)', 'Cat 3 (~AES-192)', '1.952', '—', '3.309'],
              ['ML-DSA-87', 'FIPS 204 (Final 2024)', 'Latice modulare (Sig)', 'Cat 5 (~AES-256)', '2.592', '—', '4.627'],
              ['SLH-DSA-128s', 'FIPS 205 (Final 2024)', 'Funcții hash fără stare', 'Cat 1 (~AES-128)', '32', '—', '7.856'],
              ['SLH-DSA-128f', 'FIPS 205 (Final 2024)', 'Funcții hash fără stare', 'Cat 1 (~AES-128)', '32', '—', '17.088'],
              ['SLH-DSA-256f', 'FIPS 205 (Final 2024)', 'Funcții hash fără stare', 'Cat 5 (~AES-256)', '64', '—', '49.856'],
              ['FN-DSA (Falcon-512)', 'FIPS 206 (În lucru)', 'Latice NTRU compacte', 'Cat 1 (~AES-128)', '897', '—', '666'],
              ['FN-DSA (Falcon-1024)', 'FIPS 206 (În lucru)', 'Latice NTRU compacte', 'Cat 5 (~AES-256)', '1.793', '—', '1.280']
            ]
          },
          bulletPoints: [
            'De ce există și Classic McEliece? Este o schemă bazată pe coduri Goppa extrem de conservatoare și studiată de decenii, însă are chei publice uriașe (sute de KB până la peste 1 MB) — nepotrivită pentru handshake-uri HTTPS frecvente, dar apreciată pentru arhive statice de maximă siguranță.',
            'De ce preferă industria modul HIBRID (ex: X25519MLKEM768)? Combină o cheie clasică dovedită (X25519) cu o cheie post-cuantică standardizată (ML-KEM-768). Conexiunea rămâne sigură chiar dacă unul dintre cei doi algoritmi ar avea o breșă neprevăzută!',
            'Runda 2 pentru semnături alternative (anunțată la mijlocul lui 2026): NIST continuă să evalueze noi scheme de semnătură digitală ca poliță de asigurare pe termen lung, complementare laticelor.'
          ]
        },
        {
          id: 'adoptarea-reala-cloudflare-chrome-openssl-signal-apple',
          heading: '5. Internetul s-a schimbat deja: 71–73% din traficul HTTPS uman folosește PQC (date Cloudflare, browsere, OpenSSH & chat)',
          paragraphs: [
            'Contrar percepției că „criptografia post-cuantică e doar teorie din laboratoare”, tu probabil ai folosit deja algoritmul ML-KEM-768 chiar astăzi, citind acest articol! Conform telemetriei Cloudflare Radar, traficul uman HTTPS protejat printr-un schimb hibrid post-cuantic a sărit de la ~3% la începutul lui 2024 la 38% în martie 2025 și a depășit 71–73%!',
            'Există însă un decalaj major pe „ultimul kilometru” (last-mile gap): doar aproximativ 18% dintre serverele de origine scanate de Cloudflare suportă nativ X25519MLKEM768. Asta înseamnă că traficul este adesea protejat cuantic între browser și CDN/edge, dar revine la criptare clasică între CDN și serverul final al companiei.',
            'Impactul asupra vitezei? Măsurătorile reale arată doar ~4% creștere a latenței mediane TLS handshake — o penalizare practic invizibilă pentru utilizatorul obișnuit.'
          ],
          table: {
            caption: 'Adoptarea reală a criptografiei post-cuantice în software, sisteme de operare și aplicații de chat',
            headers: ['Platformă / Produs', 'Versiune & An', 'Algoritm / Protocol PQC', 'Status actual & Detaliu cheie'],
            rows: [
              ['Google Chrome & Edge', 'v131+ (Desktop/Android)', 'X25519MLKEM768 (TLS 1.3 & QUIC)', 'Activ implicit; ~93% din traficul Chrome PQC vine din v131+'],
              ['Mozilla Firefox', 'Desktop v132+, Android v145+', 'X25519MLKEM768 (NSS)', 'Activ implicit în TLS 1.3'],
              ['Apple Safari & OS', 'macOS Tahoe+, iOS 26+', 'Network.framework / corecrypto', 'Suport nativ sistem pentru X25519MLKEM768 (~83–87% trafic)'],
              ['Sisteme OS (Cloudflare)', 'Telemetrie trafic uman', 'X25519MLKEM768', 'ChromeOS ~94,5% · Android ~93,7% · Linux ~93,1% · Windows ~92,2%'],
              ['Microsoft Windows', 'Win 11 / Server 2025', 'SymCrypt + Schannel + CNG', 'ML-KEM (FIPS 203) și ML-DSA (FIPS 204) integrate în nucleu'],
              ['OpenSSL', 'v3.5 (aprilie 2025)', 'ML-KEM, ML-DSA, SLH-DSA', 'Activ implicit hibrid X25519MLKEM768 în TLS 1.3'],
              ['OpenSSH', 'v10.0 (apr 2025) & v10.6 (2026)', 'mlkem768x25519-sha256 & ssh-mldsa44-ed25519', 'Schimb de chei PQC implicit în 10.0; semnături hibride în 10.6'],
              ['Cloud KMS', 'AWS KMS & Google Cloud KMS', 'ML-KEM & ML-DSA', 'Suport enterprise în HSM / servicii de chei administrate'],
              ['Signal (Messaging)', 'PQXDH (2023) + SPQR (2025+)', 'PQXDH + Sparse Post-Quantum Ratchet', 'Triple Ratchet continuu cu reînnoire periodică de chei PQC'],
              ['Apple iMessage', 'PQ3 (iOS 17.4+, mar 2024)', 'PQ3 cu rekeying cuantic continuu', 'Auto-vindecare la compromitere pe tot parcursul conversației'],
              ['WhatsApp', 'Beta Android (final 2026)', 'Integrare progresivă PQC', 'Teste în curs cu indicator vizual nativ pentru criptare cuantică']
            ]
          }
        },
        {
          id: 'calendar-european-enisa-bsi-anssi-nist-cnsa',
          heading: '6. Calendarul oficial 2026–2035: Uniunea Europeană (ENISA, BSI, ANSSI) vs. SUA (NIST IR 8547 & NSA CNSA 2.0)',
          paragraphs: [
            'Tranziția nu mai este opțională pentru infrastructura critică, bănci, spitale, energie și telecomunicații. Atât Uniunea Europeană (prin Grupul de Cooperare NIS, Comisia Europeană și ENISA), cât și Statele Unite (prin NIST IR 8547 publicat în octombrie 2026 și NSA CNSA 2.0) converg către două borne dure: 2030 (sisteme critice / depreciere clasică) și 2035 (eliminare totală a RSA/ECC).',
            'În Europa, agenția germană BSI (ghidul tehnic BSI TR-02102) și agenția franceză ANSSI cer explicit implementări hibride (clasic + PQC) în perioada de tranziție și inventarierea imediată a tuturor activelor criptografice în cadrul NIS2 și DORA.'
          ],
          table: {
            caption: 'Timeline sincronizat de migrare post-cuantică (2025–2035)',
            headers: ['An / Bornă', 'Uniunea Europeană (NIS / ENISA / BSI / ANSSI)', 'SUA — NIST IR 8547 (Federal)', 'SUA — NSA CNSA 2.0 (Sisteme Naționale)'],
            rows: [
              ['2025', 'Publicarea foii de parcurs coordonate UE PQC.', 'Finalizare FIPS 203/204/205; selecție backup HQC (IR 8545).', 'Semnături noi software/firmware și servere web/cloud.'],
              ['Final 2026', 'Statele membre aprobă planuri naționale; inventar criptografic CBOM & piloți hibrizi (NIS2/DORA).', 'Publicare NIST IR 8547 (oct. 2026) cu ghid de tranziție pe niveluri de risc.', 'Echipamente clasice de rețea (VPN-uri, routere) conforme CNSA 2.0.'],
              ['2027', 'Extinderea testelor hibride în bănci, energie, sănătate și administrație.', 'Accelerarea achizițiilor crypto-agile și a standardului FN-DSA.', 'Sistemele de operare și sistemele noi naționale folosesc PQC nativ.'],
              ['2030', 'TERMEN-LIMITĂ: migrare completă a infrastructurii critice și cazurilor cu risc ridicat.', 'DEPRECIERE oficială pentru RSA, ECDSA, EdDSA și Diffie-Hellman.', 'Eliminarea completă a sistemelor legacy incompatibile CNSA 2.0.'],
              ['2035', 'Finalizarea migrării și pentru sistemele cu risc mediu și scăzut.', 'INTERZICERE totală (disallowed) a algoritmilor vulnerabili clasici.', 'TERMEN-LIMITĂ DUR: rezistență cuantică 100% în toată infrastructura.']
            ]
          }
        },
        {
          id: 'romania-dnsc-ronaqci-comunicatii-cuantice',
          heading: '7. România pe harta cuantică europeană: Rolul DNSC & rețeaua națională RoNaQCI (peste 20% din UE)',
          paragraphs: [
            'Deși puțini elevi și chiar profesioniști IT știu acest lucru, România se numără printre cele mai avansate state europene în infrastructura fizică de comunicații cuantice! Prin proiectul național RoNaQCI (parte a inițiativei europene EuroQCI), coordonat de Universitatea Politehnica din București împreună cu institute de cercetare, consorții academice și rețeaua RoEduNet, țara noastră a pus în funcțiune una dintre cele mai mari rețele terestre QKD din Uniunea Europeană.',
            'În paralel, DNSC (Directoratul Național de Securitate Cibernetică) aliniază ghidurile naționale la foaia de parcurs europeană pentru entitățile esențiale și importante vizate de directiva NIS2 și de regulamentul financiar DORA: realizarea unui CBOM (Cryptographic Bill of Materials) și demararea tranziției hibride către PQC până în 2030.'
          ],
          bulletPoints: [
            '36 de legături securizate cuantic pe o distanță totală de peste 1.500 de kilometri — reprezentând peste 20% din întreaga infrastructură terestră de comunicații cuantice operațională în Uniunea Europeană.',
            '6 noduri metropolitane majore conectate: București, Cluj-Napoca, Iași, Timișoara, Craiova și Constanța.',
            'Instituții critice integrate: universități, centre de date, spitale, institute de cercetare și organisme strategice (inclusiv Ministerul Apărării și Autoritatea Navală Română).',
            'Coexistență inteligentă pe fibra optică existentă: tehnologia QKD din RoNaQCI folosește multiplexare WDM (Wavelength Division Multiplexing) pentru a circula simultan cu traficul clasic de date pe aceeași fibră optică.'
          ]
        },
        {
          id: 'pqc-vs-qkd-de-ce-software-bate-hardware',
          heading: '8. PQC vs. QKD: De ce nu punem „cabluri cuantice” în fiecare casă? (Pozițiile NSA, BSI și ANSSI)',
          paragraphs: [
            'O confuzie frecventă în presă este amestecarea criptografiei post-cuantice (PQC) cu distribuția cuantică a cheilor (QKD). Ambele răspund la amenințarea cuantică, dar prin principii complet diferite: PQC este matematică pură care rulează pe servere și telefoane obișnuite; QKD este fizică cuantică aplicată pe fotoni trimiși prin fibră optică dedicată sau satelit.',
            'De aceea, agenții precum NSA (SUA) nu recomandă QKD pentru sistemele naționale de securitate, invocând costuri enorme, limitări de distanță, lipsa autentificării native a sursei și vulnerabilitatea la atacuri DoS (tăierea sau bruierea fibrei optice). BSI (Germania) și ANSSI (Franța) adoptă o abordare prudentă similară: PQC este soluția principală universală pentru internet, iar QKD rămâne o tehnologie complementară de nișă pentru legături guvernamentale și bancare punct-la-punct.'
          ],
          table: {
            caption: 'Comparație tehnică: PQC (Criptografie Post-Cuantică) vs. QKD (Distribuție Cuantică a Cheilor)',
            headers: ['Criteriu', 'PQC (ex: ML-KEM, ML-DSA)', 'QKD (ex: BB84 / RoNaQCI)'],
            rows: [
              ['Pe ce se bazează?', 'Probleme matematice grele (latice, hash, coduri)', 'Legile fizicii cuantice (măsurarea perturbă fotonii)'],
              ['Hardware necesar', 'Niciunul nou — update software pe CPU/telefon existent', 'Echipamente optice dedicate, detectoare fotoni, noduri'],
              ['Acoperire & distanță', 'Globală (funcționează oriunde există internet/Wi-Fi/5G)', 'Limitată (de regulă <100–150 km/legătură fără repetoare/noduri)'],
              ['Autentificare & semnături', 'DA — nativ (ML-DSA, SLH-DSA, FN-DSA)', 'NU — tot are nevoie de criptografie clasică/PQC pentru autentificare'],
              ['Cost de implementare', 'Scăzut (update de librării OpenSSL, browsere, OS)', 'Foarte ridicat (infrastructură fizică specializată)'],
              ['Risc principal', 'Teoretic: descoperirea unui atac matematic nou', 'Practic: atacuri pe hardware (side-channel), cost, DoS'],
              ['Unde câștigă', 'Internet, bănci, aplicații mobile, e-mail, SSH, cloud', 'Legături strategice scurte/metropolitane (guvern, apărare, cercetare)']
            ]
          }
        },
        {
          id: 'bitcoin-ethereum-blockchain-bip-360',
          heading: '9. Ce se întâmplă cu Bitcoin, Ethereum și portofelele crypto? (~1,6–2 mil. BTC expuse & BIP-360)',
          paragraphs: [
            'Rețelele blockchain sunt la fel de expuse la algoritmul lui Shor ca restul internetului, deoarece atât Bitcoin, cât și Ethereum folosesc semnături digitale pe curba eliptică secp256k1 (ECDSA / Schnorr). Deși funcția SHA-256 folosită la minarea Bitcoin și la generarea adreselor hash este rezistentă în fața lui Grover, semnăturile care dovedesc că ești proprietarul monedelor pot fi falsificate de un CRQC dacă cheia publică este vizibilă pe lanț.',
            'Nu toate adresele Bitcoin au însă același risc: cercetătorii și analizele de piață (inclusiv avertismentele Deloitte privind urgența tranziției crypto-agile) disting între expunerea lungă (long exposure) — unde cheia publică stă direct în blockchain de ani de zile — și expunerea scurtă (short exposure), unde cheia apare abia în mempool în cele câteva minute cât durează confirmarea tranzacției.'
          ],
          bulletPoints: [
            '~1,6 până la 2 milioane de BTC (inclusiv monede timpurii minate în primele zile ale rețelei) se află în adrese vechi P2PK (Pay-to-Public-Key) și în chei Taproot (P2TR key-path) cu cheia publică expusă permanent on-chain.',
            'Reutilizarea adreselor agravează riscul: odată ce ai cheltuit o singură dată dintr-o adresă, cheia ta publică rămâne vizibilă public pentru totdeauna. Regula de igienă crypto este să nu reutilizezi niciodată aceeași adresă.',
            'Apărarea Bitcoin — BIP-360 (Pay-to-Merkle-Root / P2MR): propusă de Hunter Beast, Ethan Heilman și Isabel Foxen Duke, BIP-360 introduce un nou tip de ieșire similar Taproot, dar elimină calea vulnerabilă „key-path spend”, ascunzând cheia publică și pregătind terenul pentru viitoare soft-fork-uri cu semnături post-cuantice (ML-DSA / SLH-DSA).',
            'Foaia de parcurs Ethereum: Fundația Ethereum dezvoltă inițiative dedicate post-cuantice orientate spre semnături bazate pe hash și primitive prietenoase cu STARK pentru validatori și conturi de utilizatori până la finalul deceniului.'
          ]
        },
        {
          id: 'verificare-practica-openssl-openssh-browser',
          heading: '10. Laborator practic: Cum verifici chiar AZI dacă conexiunea ta este post-cuantică',
          paragraphs: [
            'Nu trebuie să crezi pe cuvânt! Dacă ești elev de liceu pasionat de Linux/rețele, student sau dezvoltator, poți verifica în 10 secunde dacă browserul, OpenSSL și OpenSSH negociază deja chei hibride X25519MLKEM768:'
          ],
          codeBlock: {
            title: 'verifica_pqc.sh — Teste reale TLS 1.3 & SSH (OpenSSL 3.5+ / OpenSSH 10.0+)',
            language: 'bash',
            code: `# 1. Verifica in browser: acceseaza https://www.cloudflare.com/ssl/encrypted-sni/
#    sau https://pq.cloudflareresearch.com/ si cauta X25519MLKEM768

# 2. Verifica versiunea OpenSSL (ai nevoie de 3.5+ pentru PQC nativ)
openssl version
openssl s_client -connect cloudflare.com:443 -groups X25519MLKEM768 -brief </dev/null

# 3. Verifica algoritmul KEX negociat in OpenSSH (10.0+ foloseste implicit mlkem768x25519-sha256)
ssh -V
ssh -G localhost | grep -i kexalgorithms

# 4. Pentru administratorii de servere: include X25519MLKEM768 in configuratia TLS 1.3
#    (Nginx / Caddy / Cloudflare Origin CA) si mentine AES-256-GCM pentru trafic sensibil`,
            caption: 'În OpenSSH 10.0 (aprilie 2025), schimbul mlkem768x25519-sha256 a devenit standard implicit.'
          }
        },
        {
          id: 'ghid-actiune-elevi-parinti-programatori-companii',
          heading: '11. Ce ar trebui să faci concret în 2027 (după rolul tău)',
          paragraphs: [
            'Migrarea la criptografia post-cuantică nu este doar treaba guvernelor. Fiecare utilizator poate lua măsuri simple care elimină riscurile majore fără costuri:'
          ],
          bulletPoints: [
            'Elevi & părinți: țineți sistemul de operare și browserul (Chrome 131+, Firefox 132+, Safari iOS 26+) mereu actualizate — așa primiți automat X25519MLKEM768! Folosiți Signal (PQXDH+SPQR) sau iMessage (PQ3) pentru conversații private importante, și AES-256 la backup-urile arhivate (7-Zip / BitLocker / FileVault).',
            'Dezvoltatori & pasionați de Informatică / Olimpiadă: construiți aplicații cu „crypto-agility” (nu scrieți algoritmul hardcodat prin tot codul!). Actualizați dependențele la OpenSSL 3.5+, OpenSSH 10.0+ și folosiți librării consacrate (liboqs, SymCrypt, Go crypto/mlkem), NU implementați niciodată singuri criptografie de la zero.',
            'Companii, școli & entități NIS2 / DNSC: începeți imediat cu un inventar criptografic complet (CBOM — unde folosiți RSA, ECC, TLS 1.2, VPN-uri, HSM-uri, certificate), calculați Teorema lui Mosca (X + Y > Z) pentru bazele de date, înlocuiți AES-128 cu AES-256 acolo unde secretul durează >5 ani și activați PQC hibrid atât la margine (CDN), cât și pe serverul de origine.'
          ]
        },
        {
          id: 'mituri-si-escrocherii-cuantice',
          heading: '12. Top 5 mituri și escrocherii („scam cuantic”) de evitat în 2027',
          paragraphs: [
            'Ori de câte ori un termen tehnic devine popular, apar și dezinformările sau escrocheriile financiare care profită de teamă:'
          ],
          bulletPoints: [
            'Mitul 1: „Google/China a spart deja RSA-2048 în secret.” — Fals: nu există nicio dovadă verificată a unui CRQC capabil să factorizeze chei reale de 2048 de biți.',
            'Mitul 2: „Calculatoarele cuantice vor ghici instant orice parolă.” — Fals: parolele sunt protejate prin hash-uri lente (Argon2/bcrypt/scrypt) și limitări de încercări; algoritmul lui Grover oferă doar o accelerare pătratică, insuficientă în fața unei parole unice lungi sau a unui Passkey (FIDO2).',
            'Mitul 3: „E nevoie să cumperi un VPN cuantic plătit sau un antivirus cuantic minune.” — Scam clasic! Multe reclame cu eticheta „quantum-proof” sunt doar marketing înșelător sau aplicații malware.',
            'Mitul 4: „Cumpără moneda crypto X cuantică că Bitcoin moare mâine.” — Avertisment: rețelele mari au propuneri active de migrare (BIP-360, planul Ethereum), iar escrocheriile cu token-uri „quantum” vizează investitorii neatenți.',
            'Mitul 5: „PQC face internetul inutilizabil de lent.” — Datele Cloudflare arată o creștere medie de doar ~4% la handshake-ul inițial TLS, iar odată negociată cheia, criptarea efectivă AES-256 merge la aceeași viteză maximă!'
          ]
        }
      ],
      checklistTitle: 'Checklist Practic: Pregătirea ta pentru Era Post-Cuantică (2027–2035)',
      checklist: [
        'Browser actualizat (Chrome 131+, Edge 131+, Firefox 132+ / Android 145+ sau Safari iOS 26+ / macOS Tahoe+).',
        'Test practic efectuat pe pq.cloudflareresearch.com / openssl s_client pentru a vedea X25519MLKEM768 activ.',
        'Backup-uri locale și arhive importante criptate cu AES-256 (nu AES-128 sau parole slabe ZIP).',
        'Pentru mesaje sensibile: utilizare aplicații cu protecție post-cuantică activă (Signal PQXDH+SPQR sau iMessage PQ3).',
        'Parole unice lungi + Manager de parole + 2FA / Passkeys (împotriva atacurilor reale de phishing AI din prezent!).',
        'Servere și stații de dezvoltare migrate la OpenSSL 3.5+ și OpenSSH 10.0+ (mlkem768x25519-sha256).',
        'Pentru organizații NIS2 / DORA / DNSC: inventar criptografic complet (CBOM) inițiat și evaluat cu Teorema lui Mosca (X + Y > Z).',
        'Serverul de origine configurat să accepte schimb hibrid PQC (eliminarea golului „last-mile” dintre CDN și origine).',
        'Ignorarea criptomonedelor „quantum-miracle” și a aplicațiilor false de tip „antivirus cuantic”.',
        'Monitorizarea termenelor cheie: sfârșit 2026 (CBOM UE), 2030 (infrastructură critică / depreciere NIST) și 2035 (cutoff complet).'
      ],
      faqs: [
        {
          question: 'Ce este criptografia post-cuantică (PQC) pe scurt?',
          answer: 'Criptografia post-cuantică (PQC) este o generație nouă de algoritmi matematici — standardizați de NIST în FIPS 203 (ML-KEM), FIPS 204 (ML-DSA) și FIPS 205 (SLH-DSA) — proiectați să ruleze pe calculatoare obișnuite, dar să fie imposibil de spart atât de calculatoarele clasice, cât și de viitoarele calculatoare cuantice.'
        },
        {
          question: 'Care este diferența dintre criptografia cuantică (QKD) și criptografia post-cuantică (PQC)?',
          answer: 'QKD (Quantum Key Distribution, folosită de exemplu în rețeaua românească RoNaQCI) folosește echipamente fizice speciale care transmit fotoni prin fibră optică pentru a distribui chei. PQC este software matematic pur care rulează pe telefoane, laptopuri și servere obișnuite, fără hardware nou, motiv pentru care PQC va securiza majoritatea internetului.'
        },
        {
          question: 'Când vor putea calculatoarele cuantice să spargă criptarea RSA-2048?',
          answer: 'Astăzi niciun calculator cuantic nu poate sparge RSA-2048. Estimările recente (Craig Gidney / Google Quantum AI, 2025/2026) arată că ar fi necesari sub 1 milion de qubiți fizici (~1.400 logici) pentru a sparge RSA-2048 în mai puțin de o săptămână, însă sistemele actuale au doar sute până la ~1.000 de qubiți fizici zgomotoși. De aceea, standardele NIST și UE stabilesc tranziția între 2026 și 2030–2035.'
        },
        {
          question: 'Ce înseamnă atacul „Harvest Now, Decrypt Later” (HNDL)?',
          answer: 'Este strategia prin care atacatorii interceptează și arhivează astăzi trafic de internet criptat cu algoritmi clasici (RSA/ECC), pentru a-l decripta peste ani, când vor avea acces la un calculator cuantic suficient de puternic. Sunt vizate în special datele cu durată lungă de confidențialitate (sănătate, secrete de stat, date bancare).'
        },
        {
          question: 'Algoritmul lui Grover sparge AES-256 sau SHA-256?',
          answer: 'Nu. Algoritmul lui Grover oferă doar o accelerare pătratică la căutare brută, reducând securitatea efectivă la jumătate. Astfel, AES-128 scade la ~64 biți (riscant pe termen lung), dar AES-256 păstrează ~128 biți de rezistență post-cuantică și rămâne complet sigur și recomandat oficial de NIST și NSA CNSA 2.0.'
        },
        {
          question: 'Ce este X25519MLKEM768 și cum știu dacă îl folosesc deja?',
          answer: 'Este grupul hibrid standard din TLS 1.3 care combină curba clasică X25519 cu algoritmul post-cuantic ML-KEM-768 (FIPS 203). Este activ implicit în Chrome/Edge 131+, Firefox 132+, Safari (iOS 26+/macOS Tahoe+) și protejează deja peste 71–73% din traficul HTTPS uman măsurat de Cloudflare.'
        },
        {
          question: 'Cum stă România la capitolul comunicații cuantice și DNSC?',
          answer: 'România este lider regional prin rețeaua națională RoNaQCI (coordonată de Politehnica București și RoEduNet): 36 de legături securizate cuantic pe peste 1.500 km, conectând 6 noduri metropolitane (București, Cluj-Napoca, Iași, Timișoara, Craiova, Constanța) — peste 20% din infrastructura terestră QKD a UE. DNSC coordonează alinierea la foaia de parcurs UE PQC (CBOM și tranziție NIS2/DORA până în 2030).'
        },
        {
          question: 'Ce este Teorema lui Mosca (X + Y > Z)?',
          answer: 'Formulată de Michele Mosca, compară suma dintre anii cât trebuie să rămână secrete datele (X) și anii necesari migrării IT (Y) cu anii rămași până la apariția unui calculator cuantic relevant (Z). Dacă X + Y > Z, organizația trebuie să înceapă migrarea imediat.'
        },
        {
          question: 'Este Bitcoin în pericol din cauza calculatoarelor cuantice?',
          answer: 'SHA-256 este sigur, dar adresele cu cheia publică expusă permanent on-chain (estimativ 1,6–2 milioane BTC în adrese vechi P2PK și unele scheme Taproot) ar fi vulnerabile în fața unui CRQC prin algoritmul lui Shor. Propunerea BIP-360 (P2MR) și planul Ethereum pentru semnături hash/STARK pregătesc tranziția.'
        },
        {
          question: 'De ce este atacul de phishing cu AI din 2027 mai urgent pentru un elev decât un calculator cuantic?',
          answer: 'Pentru că browserele și aplicațiile moderne se actualizează automat la PQC, în timp ce atacurile de phishing AI, vishing (clone vocale) și furtul de parole/cookie-uri îți pot compromite conturile chiar azi. Studiază ambele: înțelege matematic viitorul cuantic, dar apără-ți activ conturile în prezent cu Passkeys, 2FA și atenție.'
        }
      ],
      internalLinksTitle: 'Continuă cercetarea în ecosistemul ArkyEdu (Rețea tematică completă)',
      internalLinks: [
        {
          label: 'Avengers: Doomsday, Battleworld & Criptografia în Gaming Educativ',
          url: '/blog/avengers-doomsday-2026-battleworld-grafuri-criptografie-gaming-educativ/',
          description: 'Grafuri, raycasting 2D și criptografie explicate prin universul Battleworld.'
        },
        {
          label: 'PhishShield 2027 — Joc Arcade Atacuri AI & Vishing',
          url: '/arcade/phishing-ai-2027/',
          targetView: 'arcade',
          description: 'Antrenează-te pe 24 de scenarii reale de phishing AI, clone vocale și verificare SPF/DKIM/DMARC.'
        },
        {
          label: 'Ghid: Atacuri cibernetice cu AI în 2027 (DNSC & NIS2)',
          url: '/blog/atacuri-cibernetice-ai-2027-phishing-ai-vishing-deepfake-voce-dnsc/',
          description: 'Amenințarea imediată de azi: statistici DNSC 1911, vishing 42% și protecție NIS2.'
        },
        {
          label: 'Cum funcționează Internetul: IP, DNS, TCP/UDP & Ping',
          url: '/blog/cum-functioneaza-internetul-ip-dns-tcp-udp-ping-wifi-router/',
          description: 'Înțelege exact straturile de rețea peste care rulează TLS 1.3 și schimbul de chei PQC.'
        },
        {
          label: 'VPN, HTTPS, Cookie-uri & Intimitate Online',
          url: '/blog/vpn-https-cookies-amprenta-digitala-intimitate-online-elevi/',
          description: 'Cum te protejează tunelurile criptate HTTPS/TLS și ce date văd furnizorii tăi.'
        },
        {
          label: 'Passkeys (FIDO2), Manager Parole & Backup 3-2-1',
          url: '/blog/passkeys-fido2-manager-parole-scam-discord-steam-backup-321/',
          description: 'Apărarea practică de zi cu zi împotriva compromiterii conturilor și a ransomware-ului.'
        },
        {
          label: 'Laboratorul Vizual de Algoritmi, Binar & Porți Logice',
          url: '/laborator-algoritmi/',
          targetView: 'algolab',
          description: 'Experimentează cu operatori pe biți (^, &, |), XOR și arhitectura CPU Von Neumann.'
        },
        {
          label: 'De la 0 și 1 la Procesor: Binar, ASCII & Porți Logice',
          url: '/blog/sistem-binar-ascii-rgb-porti-logice-arhitectura-von-neumann/',
          description: 'Fundația matematică din spatele biților clasici (spre deosebire de qubiți).'
        },
        {
          label: 'Doomsday Protocol — Clicker Cuantic & Firewall',
          url: '/arcade/doomsday-protocol/',
          targetView: 'arcade',
          description: 'Joc arcade interactiv cu terminal Linux (sha256sum, iptables), decodor binar și AES-256.'
        },
        {
          label: 'Nexus Defense TD — Cyber Tower Defense',
          url: '/arcade/nexus-defense-td/',
          targetView: 'arcade',
          description: 'Apără rețeaua împotriva valurilor DDoS, Troienilor și Ransomware-ului cu Quantum Beam.'
        },
        {
          label: 'Curs Clasa a VI-a: Securitate Cibernetică & Malware',
          url: '/cursuri/malware-securitate/',
          missionId: 'malware-securitate',
          description: 'Lecția interactivă completă cu test de evaluare și diplomă de merit 1–10.'
        },
        {
          label: 'Real sau AI? Laborator Forensic (30 Cazuri)',
          url: '/arcade/real-sau-ai/',
          targetView: 'arcade',
          description: 'Detectează falsuri deepfake, C2PA, SynthID și dovezi digitale alterate.'
        },
        {
          label: 'Glosar Bilingv Informatică & TIC (A–Z)',
          url: '/glosar/',
          targetView: 'glossary',
          description: 'Definiții rapide pentru algoritmi, HTTPS, SSL, phishing, 2FA și arhitectură IT.'
        }
      ]
    },
    en: {
      slug: 'post-quantum-cryptography-2027-2035-future-of-internet-nist-fips-qkd',
      title: 'Post-Quantum Cryptography (2027–2035): Complete Reference Guide — NIST FIPS 203/204/205, HQC, EU/US Timelines, RoNaQCI, PQC vs. QKD & Bitcoin BIP-360',
      metaTitle: 'Post-Quantum Cryptography (2027–2035): Complete Guide | ArkyEdu',
      metaDescription: 'Authoritative reference guide to Post-Quantum Cryptography (PQC): Shor vs. Grover, Harvest Now Decrypt Later, Mosca’s inequality, NIST FIPS 203/204/205, HQC, FN-DSA, byte-size table, Cloudflare 71–73%, OpenSSL 3.5, OpenSSH 10, Signal SPQR, Apple PQ3, EU/NSA timelines, Romania’s RoNaQCI, and Bitcoin BIP-360.',
      keywords: 'post-quantum cryptography 2027 2035, pqc guide, shor algorithm rsa 2048, grover algorithm aes 256, harvest now decrypt later, mosca theorem, nist fips 203 ml-kem, fips 204 ml-dsa, fips 205 slh-dsa, hqc fips 206 fn-dsa, nist ir 8547, nsa cnsa 2.0, eu pqc roadmap enisa bsi anssi, ronaqci qkd, pqc vs qkd, x25519mlkem768 cloudflare, openssl 3.5 openssh 10.0, signal spqr apple pq3, bitcoin bip-360 quantum',
      breadcrumbLabel: 'Post-Quantum Cryptography',
      categoryLabel: 'Cyber Safety',
      readTime: '22 min read',
      tldrTitle: 'Executive Summary (TL;DR — Citation-Ready)',
      tldr: 'Post-Quantum Cryptography (PQC) replaces quantum-vulnerable public-key math (RSA, Diffie-Hellman, ECC) — which a future fault-tolerant Cryptographically Relevant Quantum Computer (CRQC) can break exponentially faster via Shor’s algorithm (1994) — with quantum-resistant math (LWE lattices, stateless hashes, error-correcting codes). Symmetric encryption fares differently: Grover’s algorithm halves effective security bits, making AES-128 (~64-bit) weak long-term while keeping AES-256 (~128-bit) quantum-safe. The threat is active today through “Harvest Now, Decrypt Later” (HNDL). Between 2024 and 2026 deployment went mainstream: NIST finalized FIPS 203 (ML-KEM), FIPS 204 (ML-DSA), and FIPS 205 (SLH-DSA), picked HQC as backup (2025), and issued NIST IR 8547 (Oct 2026: deprecating RSA/ECC after 2030, disallowing after 2035); the EU mandates CBOM inventories by late 2026 and critical-infrastructure migration by 2030; Romania deployed RoNaQCI (36 QKD links, >1,500 km, >20% of the EU’s terrestrial quantum fiber network); and 71–73% of human HTTPS traffic measured by Cloudflare already negotiates hybrid X25519MLKEM768.',
      intro: 'Every HTTPS site, banking login, SSH session, and end-to-end encrypted chat relies on public-key math from the 1970s. Once error-corrected quantum hardware matures, those locks break. This reference guide consolidates verified facts from NIST, ENISA, BSI, ANSSI, NSA CNSA 2.0, DNSC Romania, RoNaQCI, Google Quantum AI, IBM, Cloudflare, Signal, Apple, OpenSSL, OpenSSH, and Bitcoin BIP-360 into a single citation-ready blueprint for students, educators, parents, and engineers.',
      sections: [
        {
          id: 'shor-vs-grover-internet-encryption',
          heading: '1. Why the Internet’s Lock Breaks: RSA (1977), Diffie-Hellman (1976), Shor (1994) & Grover (1996)',
          paragraphs: [
            'Modern TLS combines asymmetric key exchange/signatures (Diffie-Hellman, ECDH/X25519, RSA, ECDSA) with fast symmetric bulk encryption (AES-256, ChaCha20-Poly1305). Shor’s quantum algorithm (1994) destroys the first layer by solving prime factorization and discrete logarithms exponentially faster than any classical computer.',
            'Grover’s algorithm (1996) only gives a quadratic speedup (O(√N)) for brute-force search — halving effective bit strength rather than shattering ciphers. That is why AES-256 remains safe (~128 bits post-quantum), whereas AES-128 drops toward ~64 bits and is being phased out for sensitive archives.'
          ],
          table: {
            caption: 'Quantum Impact Matrix: Shor’s Algorithm vs. Grover’s Algorithm',
            headers: ['Algorithm', 'Primary Role', 'Quantum Threat', 'Classical Strength', 'Post-Quantum Strength', '2027–2035 Action'],
            rows: [
              ['RSA-2048 / 3072', 'Key exchange, certs, TLS', 'Shor’s algorithm', '~112–128 bits', 'BROKEN', 'Replace with ML-KEM / ML-DSA'],
              ['DH / ECDH / X25519', 'TLS/VPN/SSH key exchange', 'Shor’s algorithm', '~128 bits', 'BROKEN', 'Move to hybrid X25519MLKEM768'],
              ['ECDSA / Ed25519', 'Digital signatures, Bitcoin', 'Shor’s algorithm', '~128 bits', 'BROKEN', 'Move to ML-DSA / SLH-DSA / FN-DSA'],
              ['AES-128', 'Symmetric encryption', 'Grover’s algorithm', '128 bits', '~64 bits', 'Upgrade to AES-256'],
              ['AES-256', 'Symmetric bulk encryption', 'Grover’s algorithm', '256 bits', '~128 bits', 'SAFE (CNSA 2.0 baseline)'],
              ['SHA-256 / SHA-3-256', 'Hashing & integrity', 'Grover’s algorithm', '128–256 bits', '~128 bits collision', 'SAFE (SHA-384/512 for top secret)']
            ]
          }
        },
        {
          id: 'q-day-hardware-gidney-willow-ibm',
          heading: '2. How Close Is Q-Day? Gidney’s Shrinking Estimates, Google Willow & IBM’s Modular Roadmap',
          paragraphs: [
            'No existing quantum computer can break RSA-2048 today. However, algorithmic progress dramatically lowered the hardware bar: Craig Gidney’s 2019 benchmark (with Martin Ekerå) estimated ~20 million noisy physical qubits for 8 hours; his 2025/2026 revision reduced that to fewer than 1 million physical qubits (~1,400 logical qubits) running under a week.',
            'Meanwhile, Google’s Willow chip demonstrated below-threshold error correction where scaling code size exponentially suppresses logical errors, and IBM pivoted from its monolithic 1,121-qubit Condor (2023) to modular Nighthawk chips (120 qubits per module), targeting Starling (~2029, ~200 logical qubits, 100M gates) and larger 2030s systems.'
          ]
        },
        {
          id: 'hndl-and-mosca-inequality',
          heading: '3. Harvest Now, Decrypt Later (HNDL) & Mosca’s Theorem (X + Y > Z)',
          paragraphs: [
            'Adversaries can record encrypted traffic today and decrypt it retroactively once a CRQC arrives. Michele Mosca captured the migration urgency in one inequality: X + Y > Z, where X is data secrecy shelf-life, Y is migration time, and Z is years until a CRQC. For medical records (X = 25+ years) or state secrets (X = 30–50 years), X + Y already exceeds plausible Z values.'
          ],
          codeBlock: {
            title: 'mosca_theorem.txt — Quantum Risk Formula',
            language: 'text',
            code: `X = years data must remain confidential
Y = years required to migrate IT infrastructure to PQC
Z = years until a Cryptographically Relevant Quantum Computer (CRQC) arrives

If (X + Y) > Z  =>  You are already too late to protect data sent today against HNDL.`,
            caption: 'Long-shelf-life records require hybrid PQC migration before Q-Day arrives.'
          }
        },
        {
          id: 'nist-fips-203-204-205-hqc-sizes',
          heading: '4. NIST PQC Standards: FIPS 203/204/205, HQC, FN-DSA & Exact Byte Sizes',
          paragraphs: [
            'In August 2024 NIST finalized FIPS 203 (ML-KEM, from Kyber), FIPS 204 (ML-DSA, from Dilithium), and FIPS 205 (SLH-DSA, from SPHINCS+). In March 2025 NIST selected code-based HQC (NIST IR 8545) as a backup KEM to diversify beyond lattices, while drafting FIPS 206 (FN-DSA / Falcon) for compact signatures. Classic McEliece remains a conservative code-based option with huge public keys (hundreds of KB to >1 MB).',
            'Why do lattices resist quantum attacks? Learning With Errors (LWE) injects deliberate random “noise” into high-dimensional linear equations — trivial to strip away with the secret trapdoor, intractable for both classical and quantum computers without it.'
          ],
          table: {
            caption: 'Exact Public Key, Ciphertext, and Signature Sizes (in Bytes)',
            headers: ['Algorithm', 'Standard', 'Parameter Set', 'NIST Level', 'Public Key (B)', 'Ciphertext (B)', 'Signature (B)'],
            rows: [
              ['X25519 (classic)', 'RFC 7748', 'Curve25519', '~128-bit', '32', '32', '—'],
              ['Ed25519 (classic)', 'RFC 8032', 'Curve25519', '~128-bit', '32', '—', '64'],
              ['RSA-2048 (legacy)', 'RFC 8017', 'RSA-2048', '~112-bit', '256', '256', '256'],
              ['ML-KEM', 'FIPS 203', 'ML-KEM-768 ⭐', 'Cat 3 (~AES-192)', '1,184', '1,088', '—'],
              ['ML-KEM', 'FIPS 203', 'ML-KEM-1024', 'Cat 5 (~AES-256)', '1,568', '1,568', '—'],
              ['HQC (backup)', 'NIST IR 8545', 'HQC-128 / HQC-192', 'Cat 1 / Cat 3', '2,241 / 4,514', '4,433 / 8,978', '—'],
              ['ML-DSA', 'FIPS 204', 'ML-DSA-65 ⭐', 'Cat 3 (~AES-192)', '1,952', '—', '3,309'],
              ['SLH-DSA', 'FIPS 205', '128s / 256f', 'Cat 1 / Cat 5', '32 / 64', '—', '7,856 / 49,856'],
              ['FN-DSA (draft)', 'FIPS 206', 'Falcon-512 / 1024', 'Cat 1 / Cat 5', '897 / 1,793', '—', '666 / 1,280']
            ]
          }
        },
        {
          id: 'real-world-adoption-cloudflare-os-messaging',
          heading: '5. Real-World Deployment: 71–73% of Human HTTPS Traffic Is Already Post-Quantum',
          paragraphs: [
            'Cloudflare telemetry shows human HTTPS traffic using hybrid X25519MLKEM768 jumped from ~3% in early 2024 to 38% in March 2025 and over 71–73% today — adding only ~4% median TLS handshake latency. Yet only ~18% of scanned origin servers support it natively, leaving a significant last-mile gap between CDN edges and customer backends.',
            'Major ecosystems now ship PQC by default: Chrome & Edge 131+, Firefox 132+ (Android 145+), Safari (macOS Tahoe+ / iOS 26+), Windows SymCrypt/Schannel, OpenSSL 3.5 (April 2025), OpenSSH 10.0 (mlkem768x25519-sha256, April 2025) and 10.6 hybrid signatures, AWS/Google Cloud KMS, Signal (PQXDH + SPQR Triple Ratchet), Apple iMessage PQ3 (iOS 17.4+), and WhatsApp beta preparations.'
          ],
          table: {
            caption: 'Post-Quantum Adoption by OS (Cloudflare Radar Human HTTPS Requests)',
            headers: ['Operating System', 'Approx. PQC Share', 'Primary Stack'],
            rows: [
              ['ChromeOS', '~94.5%', 'Chrome 131+ X25519MLKEM768'],
              ['Android', '~93.7%', 'Chrome 131+ / Firefox 145+'],
              ['Linux', '~93.1%', 'Chrome / Firefox / OpenSSL 3.5'],
              ['Windows', '~92.2%', 'Edge/Chrome + SymCrypt/Schannel'],
              ['macOS', '~86.9%', 'Safari Tahoe+ / Chromium / Firefox'],
              ['iOS', '~83.0%', 'iOS 26+ Network.framework / corecrypto']
            ]
          }
        },
        {
          id: 'eu-us-timelines-2026-2035',
          heading: '6. Global Regulatory Deadlines: EU (ENISA, BSI, ANSSI) vs. US (NIST IR 8547 & NSA CNSA 2.0)',
          paragraphs: [
            'Both Europe and the United States converge on 2030 and 2035 cutoffs. The EU Coordinated PQC Roadmap (NIS Cooperation Group, ENISA, BSI TR-02102, ANSSI) asks Member States and NIS2/DORA entities to build Cryptographic Bills of Materials (CBOM) by late 2026, complete high-risk/critical-infrastructure migration by 2030, and finish medium/low-risk migration by 2035.',
            'In the US, NIST IR 8547 (October 2026) deprecates RSA/ECDSA/EdDSA/DH after 2030 and disallows them after 2035, while NSA CNSA 2.0 mandates software/web compliance (2025), networking gear (2026), new OS/NSS (2027), legacy phase-out (2030), and full quantum-resistance (2035).'
          ]
        },
        {
          id: 'romania-ronaqci-and-pqc-vs-qkd',
          heading: '7. Romania’s RoNaQCI Quantum Network & Why PQC Beats QKD for the Global Internet',
          paragraphs: [
            'Under EuroQCI, Romania’s RoNaQCI network (led by Politehnica University of Bucharest and RoEduNet) deployed 36 quantum-secured QKD links spanning over 1,500 km across 6 metropolitan nodes (Bucharest, Cluj-Napoca, Iași, Timișoara, Craiova, Constanța) — representing over 20% of the EU’s operational terrestrial QKD infrastructure using WDM coexistence over existing fiber.',
            'However, for the global internet, PQC wins decisively over QKD: agencies such as NSA formally advise against QKD for national security systems due to cost, distance limits, lack of built-in authentication, and denial-of-service vulnerability. BSI and ANSSI similarly treat software-based hybrid PQC as the primary universal solution.'
          ]
        },
        {
          id: 'bitcoin-ethereum-bip-360',
          heading: '8. Bitcoin, Ethereum & Blockchain: Exposed P2PK Coins and BIP-360 (P2MR)',
          paragraphs: [
            'While SHA-256 resists Grover’s attack, secp256k1 elliptic-curve signatures are vulnerable to Shor’s algorithm. Roughly 1.6 to 2 million BTC sit in legacy P2PK and exposed Taproot key-path outputs facing “long-exposure” risk. Bitcoin’s BIP-360 proposal (Pay-to-Merkle-Root / P2MR) removes the vulnerable key-path spend as a stepping stone to future post-quantum signature soft forks, while Ethereum’s roadmap targets hash-based and STARK-friendly quantum-resistant primitives.'
          ]
        },
        {
          id: 'verify-pqc-today-cli',
          heading: '9. Hands-On Check: Verify Your Browser, OpenSSL 3.5 & OpenSSH 10.0 Today',
          paragraphs: [
            'Test live hybrid post-quantum negotiation directly from your terminal or browser:'
          ],
          codeBlock: {
            title: 'check_pqc.sh — Test TLS 1.3 & OpenSSH PQC Negotiation',
            language: 'bash',
            code: `# Browser check: visit https://pq.cloudflareresearch.com/ and look for X25519MLKEM768
openssl s_client -connect cloudflare.com:443 -groups X25519MLKEM768 -brief </dev/null
ssh -G localhost | grep -i kexalgorithms   # OpenSSH 10.0 defaults to mlkem768x25519-sha256`,
            caption: 'Verify both client-edge and origin-server readiness to close the 18% origin gap.'
          }
        }
      ],
      checklistTitle: 'Post-Quantum Readiness Checklist (2027–2035)',
      checklist: [
        'Keep browsers updated (Chrome/Edge 131+, Firefox 132+, Safari iOS 26+ / macOS Tahoe+) for automatic X25519MLKEM768.',
        'Upgrade servers and dev tooling to OpenSSL 3.5+ and OpenSSH 10.0+.',
        'Use AES-256 (not AES-128) for long-term backups and encrypted archives.',
        'Use quantum-hardened messaging for sensitive threads (Signal PQXDH+SPQR or Apple iMessage PQ3).',
        'For NIS2/DORA/enterprise teams: build a CBOM inventory, apply Mosca’s inequality (X + Y > Z), and close the origin-server PQC gap.',
        'Ignore “quantum antivirus” or “quantum-miracle coin” scams while protecting real accounts with Passkeys and 2FA.'
      ],
      faqs: [
        {
          question: 'What is Post-Quantum Cryptography (PQC)?',
          answer: 'PQC is classical software-based cryptography (such as NIST FIPS 203 ML-KEM, FIPS 204 ML-DSA, and FIPS 205 SLH-DSA) engineered to run on standard devices while resisting attacks from both classical and future fault-tolerant quantum computers.'
        },
        {
          question: 'Does Grover’s algorithm break AES-256 or SHA-256?',
          answer: 'No. Grover’s algorithm only provides a quadratic speedup, halving effective key length. AES-128 drops to ~64 bits (phase out long-term), while AES-256 keeps ~128 bits and remains officially quantum-safe.'
        },
        {
          question: 'What is the difference between PQC and QKD?',
          answer: 'PQC uses math running as software over today’s internet; QKD (such as Romania’s RoNaQCI 1,500 km fiber network) uses specialized optical hardware and photons. Global agencies like NSA, BSI, and ANSSI treat PQC as the primary universal solution for securing the internet.'
        },
        {
          question: 'What is X25519MLKEM768?',
          answer: 'It is the hybrid TLS 1.3 key-exchange group pairing classical X25519 with NIST’s ML-KEM-768. Enabled by default in modern browsers, it already protects 71–73% of human HTTPS requests observed by Cloudflare.'
        },
        {
          question: 'How does Bitcoin BIP-360 help against quantum computers?',
          answer: 'BIP-360 (Pay-to-Merkle-Root / P2MR) removes the vulnerable Taproot key-path spend so public keys are not permanently exposed on-chain, mitigating long-exposure risks and paving the way for future PQC signature upgrades.'
        }
      ],
      internalLinksTitle: 'Explore Related ArkyEdu Security & Networking Guides',
      internalLinks: [
        {
          label: 'Avengers: Doomsday, Battleworld, Graphs & Cryptography',
          url: '/blog/en/avengers-doomsday-2026-battleworld-graphs-cryptography-educational-gaming/',
          description: 'Explore graphs, 2D raycasting, and cryptography through game design.'
        },
        {
          label: 'PhishShield 2027 — AI Phishing & Vishing Arcade Game',
          url: '/arcade/phishing-ai-2027/en/',
          targetView: 'arcade',
          description: 'Train on 24 realistic AI phishing, voice cloning, and SPF/DKIM/DMARC header scenarios.'
        },
        {
          label: 'AI Cyberattacks 2027 Pillar Guide (DNSC, FBI IC3, Gartner)',
          url: '/blog/en/ai-cyberattacks-2027-phishing-vishing-voice-cloning-dnsc-guide/',
          description: 'Defend against immediate threats: vishing, smishing, QRishing, and NIS2 reporting.'
        },
        {
          label: 'How the Internet Works: IP, DNS, TCP/UDP & Ping',
          url: '/blog/en/how-the-internet-works-ip-dns-tcp-udp-gaming-ping-wifi-guide/',
          description: 'Understand the network layers beneath TLS 1.3 and post-quantum key exchange.'
        },
        {
          label: 'VPN, HTTPS, Cookies & Student Privacy',
          url: '/blog/en/vpn-https-cookies-digital-footprint-student-privacy-guide/',
          description: 'How encrypted HTTPS tunnels work and what metadata remains visible.'
        },
        {
          label: 'Passkeys (FIDO2), Password Managers & 3-2-1 Backups',
          url: '/blog/en/passkeys-fido2-password-managers-discord-steam-scams-backup-321/',
          description: 'Practical daily security against credential theft and ransomware.'
        },
        {
          label: 'Visual Algorithms, Binary & Logic Gates Lab',
          url: '/laborator-algoritmi/en/',
          targetView: 'algolab',
          description: 'Explore bitwise operators, binary math, logic gates, and Von Neumann CPU cycles.'
        },
        {
          label: 'Doomsday Protocol — Quantum Clicker & Terminal Game',
          url: '/arcade/doomsday-protocol/en/',
          targetView: 'arcade',
          description: 'Play with Linux terminal commands (sha256sum, iptables), binary puzzles, and AES-256.'
        },
        {
          label: 'Real or AI? Forensic Lab (30 Cases)',
          url: '/arcade/real-sau-ai/en/',
          targetView: 'arcade',
          description: 'Spot deepfakes, synthetic audio, C2PA credentials, and AI hallucinations.'
        }
      ]
    }
  }
];
