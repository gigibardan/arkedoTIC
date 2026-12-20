import { BlogArticle } from './types';

export const BLOG_BATCH_18: BlogArticle[] = [
  {
    id: 'atacuri-cibernetice-ai-2027-phishing-ai-vishing-deepfake-voce-dnsc',
    category: 'cyber-safety',
    gradeTagRo: 'Securitate 2027 · Phishing AI, Vishing & Ghid DNSC',
    gradeTagEn: 'Cyber Safety 2027 · AI Phishing, Vishing & Voice Clones',
    publishedAt: '2026-12-20',
    updatedAt: '2026-12-20',
    featured: true,
    ogImage: '/assets/og-phish-vishing-2027.jpg',
    ro: {
      slug: 'atacuri-cibernetice-ai-2027-phishing-ai-vishing-deepfake-voce-dnsc',
      title: 'Atacuri cibernetice cu AI în 2027: Cum recunoști phishingul AI, vishingul și clonele vocale (+ Ghid DNSC & 1911)',
      metaTitle: 'Atacuri cibernetice cu AI în 2027: Phishing AI & Vishing | ArkyEdu',
      metaDescription: 'Ghid complet bazat pe datele DNSC (vishing 42%, +40,2% fraude), FBI IC3 și Gartner: cum recunoști phishingul AI, deepfake voce, SMS false, QRishing și cum te protejezi în 5 minute.',
      keywords: 'phishing ai 2027, atacuri cibernetice cu ai, deepfake voce romania, vishing dnsc 42%, cum te protejezi de atacuri cibernetice, smishing sms fals curier, qrishing cod qr fals, raportare dnsc 1911 pnrisc, spf dkim dmarc verificare email, nis2 raportare 24h 72h, simulator phishing ai arkyedu, phishshield 2027',
      breadcrumbLabel: 'Atacuri AI & Phishing 2027',
      categoryLabel: 'Siguranță Online',
      readTime: '17 min citire',
      tldrTitle: 'Răspuns Rapid (TL;DR — Citabil Instant)',
      tldr: 'În 2026–2027, cele mai frecvente atacuri cibernetice din România combină inteligența artificială cu ingineria socială: conform datelor DNSC, vishingul (frauda prin apel telefonic) reprezintă 42% din incidentele raportate, smishingul (SMS) ~13%, iar fraudele online per total au crescut cu +40,2%. Pentru a recunoaște phishingul generat de AI, nu mai căuta greșeli gramaticale — verifică domeniul real, adresa Reply-To, semnăturile SPF/DKIM/DMARC, extensiile duble (.pdf.exe) și linkul ascuns al codurilor QR. Împotriva clonării vocale (~3 secunde audio necesare), folosește un cuvânt-parolă secret de familie și protocolul DNSC „Oprește – Verifică – Escaladează” (raportare gratuită non-stop la 1911 / pnrisc.dnsc.ro). Exersează gratuit pe simulatorul interactiv PhishShield 2027 (/arcade/phishing-ai-2027/).',
      intro: 'Până acum câțiva ani, orice ghid de siguranță online spunea același lucru: „dacă mesajul are greșeli gramaticale sau sună tradus prost, e phishing”. În 2027, această regulă nu mai funcționează. Peste 82% dintre campaniile de phishing la volum mare folosesc AI generativ pentru texte impecabile în limba română, iar modelele de clonare vocală și traducere live permit apeluri convingătoare care imită bănci, instituții publice sau chiar vocea unui membru al familiei. Acest ghid-umbrelă reunește cifrele oficiale actualizate (DNSC, FBI IC3, Gartner, ENISA), diferențele tehnice dintre fiecare vector de atac, protocolul de urgență în 5 minute și linkuri directe către simulatoarele interactive ArkyEdu.',
      sections: [
        {
          id: 'statistici-dnsc-fbi-gartner-2026-2027',
          heading: '1. Realitatea în cifre: DNSC România, FBI IC3, Gartner & ENISA (2026–2027)',
          paragraphs: [
            'Atacatorii nu mai inventează doar viruși complecși — cel mai profitabil vector rămâne manipularea umană scalată cu inteligență artificială. Rapoartele oficiale din România și la nivel internațional arată aceeași tendință accelerată.'
          ],
          table: {
            caption: 'Indicatori cheie despre phishing AI, vishing și fraude cibernetice',
            headers: ['Sursă oficială', 'Indicator / Metric', 'Ce înseamnă concret pentru utilizatori'],
            rows: [
              ['DNSC România', 'Vishing: 42% din incidentele raportate', 'Apelurile telefonice false (bănci, poliție, ANRE) au depășit emailul clasic ca principal canal de fraudă.'],
              ['DNSC România', 'Smishing: ~13% · Fraude +40,2%', 'SMS-urile cu taxe mici de curierat (4,50 lei) și investiții false rămân top metode de furt de card.'],
              ['DNSC România', 'Phishing +70% · Conturi compromise +350%', 'Creștere masivă a furtului de sesiuni WhatsApp, Discord, Steam și conturi școlare Google/Microsoft.'],
              ['FBI IC3', '22.364 plângeri AI · 893,3 mil. USD pierderi', 'Peste 632 mil. USD provin doar din fraude de investiții cu reclame și voci deepfake.'],
              ['Gartner (sondaj CISO)', '62% atacuri deepfake în 12 luni', '41% dintre liderii IT au întâlnit atacuri audio deepfake și 36% pe apeluri video live.'],
              ['ENISA / Telecom', '~3 secunde de voce · >82% email AI', 'O mostră scurtă de pe TikTok/Instagram ajunge pentru clonare; gramatica perfectă nu mai garantează autenticitatea.']
            ]
          },
          callout: {
            title: 'LINIA UNICĂ DE URGENȚĂ ÎN ROMÂNIA: 1911 & PNRISC',
            text: 'Dacă suspectezi o fraudă, ai primit un SMS suspect sau ai căzut victimă unui apel vishing, poți apela gratuit și non-stop numărul scurt DNSC 1911 sau poți raporta incidentul pe portalul pnrisc.dnsc.ro (unde există și lista publică Blacklist cu domenii malițioase confirmate).',
            variant: 'warning'
          }
        },
        {
          id: 'phishing-clasic-vs-phishing-ai-vs-vishing',
          heading: '2. Phishing clasic vs. Phishing AI vs. Vishing / Deepfake Voce vs. QRishing',
          paragraphs: [
            'Ca să oprești atacul în primele secunde, ajută să știi exact ce se schimbă în 2027 față de fraudele vechi de acum câțiva ani.'
          ],
          table: {
            caption: 'Comparație tehnică între vectorii de atac 2027',
            headers: ['Vector de atac', 'Cum arată în 2027', 'Semnalul care îl dă de gol'],
            rows: [
              ['Phishing clasic', 'Email generic cu greșeli și fonturi ciudate.', 'Expresii traduse mot-a-mot, domeniu evident fals.'],
              ['Phishing generat de AI', 'Text fluent în română, personalizat cu numele școlii, băncii sau firmei.', 'From ≠ Reply-To, SPF/DKIM/DMARC FAIL, extensie dublă .pdf.exe, arhivă ZIP cu parola în email.'],
              ['Vishing & Deepfake Voce', 'Apel cu Caller ID falsificat (+40 21...), traducere vocală live sau voce clonată.', 'Cerere de AnyDesk/TeamViewer, „cont sigur al BNR”, latență audio >600ms, lipsa parolei de familie.'],
              ['Smishing (SMS)', 'Taxă de 4,50 lei colet blocat, alertă PSD2 sau aplicație RO-ALERT (.apk).', 'Expeditor mobil străin, domeniu .top/.info/.xyz, cerere de instalare APK din „surse necunoscute”.'],
              ['QRishing (cod QR fals)', 'Sticker fizic lipit peste afișul oficial de parcare sau taxă locală.', 'HTTP nesecurizat, adresă ciudată în previzualizarea camerei, amenințare cu amendă în 10 minute.'],
              ['Social (WhatsApp / Discord)', '„Votează copilul la concurs” sau „turneu Steam cu skin gratuit”.', 'Cere cod SMS de 6 cifre, oprirea Steam Guard sau link lookalike (steamcornmunity.com).']
            ]
          }
        },
        {
          id: '10-semnale-alarma-phishing-ai-2027',
          heading: '3. Cele 10 semnale de alarmă care demască aproape orice atac AI în 2027',
          paragraphs: [
            'Indiferent cât de convingător este mesajul redactat de un model AI, atacatorul are nevoie de o acțiune concretă din partea ta (click, cod OTP, instalare, bani). Verifică această listă de 10 puncte înainte de orice acțiune:'
          ],
          bulletPoints: [
            '1. Urgență artificială și cronometru: „contul se șterge în 24h”, „rambursarea expiră la 18:00” sau „amendă automată în 10 minute”.',
            '2. Interdicția de a verifica cu alții: „nu închide apelul”, „nu spune familiei”, „nu anunța casierul de la bancă” — semnal absolut de vishing.',
            '3. Cereri de control la distanță: instalarea AnyDesk, TeamViewer sau rularea de comenzi prin Windows + R (atacul ClickFix).',
            '4. Trucuri vizuale în URL (typosquatting / homoglyph): „rn” în loc de „m” (steamcornmunity.com), cifra „0” în loc de „o” (login-micros0ft-edu.co) sau terminații .top, .cfd, .xyz, .shop.',
            '5. Autentificări email eșuate (SPF / DKIM / DMARC = FAIL) sau adresă Reply-To diferită de expeditorul vizibil.',
            '6. Atașamente periculoase: extensii duble (.pdf.exe), scripturi (.js, .vbs, .bat), pachete Android (.apk) sau arhive ZIP cu parola scrisă chiar în email (ca să ocolească antivirusul).',
            '7. Cerere de coduri SMS de 6 cifre (OTP / WhatsApp Linked Devices) sau cerere de dezactivare a protecției 2FA / Steam Guard.',
            '8. Concepte inventate: „contul sigur al BNR/Poliției”, plăți prin vouchere cadou sau „garanții VIP” pentru joburi de 15 minute/zi (Task Scam).',
            '9. Anomalii audio la apeluri AI: latență mare înainte de cifre (>800ms), zgomot de fundal care dispare brusc între propoziții sau respirație absentă.',
            '10. Extensii browser pirat („AI Pro Gratis pe viață”): fură cookie-urile de sesiune și trec chiar și peste parola și codul 2FA!'
          ]
        },
        {
          id: 'protocol-tehnic-spf-dkim-dmarc-headers',
          heading: '4. Cum verifici tehnic un email în 15 secunde: From, Reply-To, SPF, DKIM și DMARC',
          paragraphs: [
            'Pentru elevii de gimnaziu și liceu (și pentru orice profesor sau părinte), citirea antetului tehnic („Show original / Afișează originalul”) transformă suspiciunea în certitudine obiectivă. Iată ce trebuie să cauți:'
          ],
          codeBlock: {
            title: 'header_phishing_exemplu.eml — Cum arată un email falsificat cu AI',
            language: 'text',
            code: `From: "Portal ANAF - Rambursari" <notificari@anaf-portal-ro.info>
Reply-To: collect-tax-99@protonmail-secure.top
Authentication-Results: mx.google.com;
  spf=fail (sender IP not authorized for anaf-portal-ro.info)
  dkim=fail (no valid cryptographic signature)
  dmarc=fail (p=REJECT policy violated)
Attachment: Decizie_Rambursare_ANAF.pdf.exe (application/x-msdownload)`,
            caption: 'Exact acest tip de antet îl poți inspecta interactiv în jocul PhishShield 2027 (butonul „Inspectează”).'
          },
          bulletPoints: [
            'SPF (Sender Policy Framework): verifică dacă serverul care a trimis emailul are voie să trimită în numele domeniului.',
            'DKIM (DomainKeys Identified Mail): semnătură criptografică care garantează că mesajul nu a fost modificat pe traseu.',
            'DMARC: îi spune serverului tău de mail ce să facă atunci când SPF și DKIM eșuează (monitorizare, carantină sau respingere).'
          ]
        },
        {
          id: 'protocol-dnsc-si-nis2-2026-2027',
          heading: '5. Protocolul „Oprește – Verifică – Escaladează” & ce schimbă Directiva NIS2',
          paragraphs: [
            'Recomandarea centrală a specialiștilor DNSC pentru publicul larg este simplă și funcționează în 99% din cazuri: nu lua niciodată decizii financiare sau de securitate sub presiune și pe același canal prin care ai primit alarma.',
            'Pentru școli, spitale, firme și instituții reglementate din România (>4.000 de entități vizate de transpunerea Directivei europene NIS2 prin OUG 155/2024), incidentele cibernetice majore au termene legale stricte de raportare către DNSC: 24 de ore (notificare timpurie), 72 de ore (notificare detaliată) și 1 lună (raport final). Din acest motiv, instruirea continuă a oamenilor împotriva phishingului AI și vishingului nu mai este opțională.'
          ]
        },
        {
          id: 'plan-urgenta-5-minute-daca-ai-dat-click',
          heading: '6. Plan de urgență în 5 minute: Ce faci dacă ai dat click, ai instalat AnyDesk sau ai trimis codul',
          paragraphs: [
            'Panica prelungește paguba. Dacă suspectezi că ai fost compromis, execută acești pași în ordine:'
          ],
          bulletPoints: [
            'Minutul 1 — Deconectează și blochează: închide apelul, oprește Wi-Fi/datele mobile dacă ai rulat un fișier `.exe`/`.apk`, dezinstalează AnyDesk/TeamViewer și îngheață cardul din aplicația băncii.',
            'Minutul 2 — Izolează sesiunile: de pe un alt dispozitiv curat, intră în conturile critice (Google, email, WhatsApp „Dispozitive asociate”, Steam API key) și deconectează toate sesiunile necunoscute.',
            'Minutul 3 — Rotește parolele & activează Passkeys: schimbă parola compromisă (folosește parole unice!) și activează 2FA prin aplicație autentificator sau Passkey FIDO2 (rezistent criptografic la pagini false).',
            'Minutul 4 — Verifică extensiile browserului: deschide `chrome://extensions` sau `edge://extensions` și șterge orice extensie dubioasă („AI Pro Gratis”, convertoare necunoscute).',
            'Minutul 5 — Raportează: sună banca pe numărul de pe card, apoi raportează numărul/linkul/incidentul la DNSC (telefon gratuit 1911 sau pnrisc.dnsc.ro) și păstrează capturile de ecran pentru Poliție.'
          ]
        },
        {
          id: 'checklist-familie-si-scoala-2027',
          heading: '7. Checklist practic pentru familie și clasă (de salvat și aplicat azi)',
          paragraphs: [
            'Tipărește sau discută aceste 5 obiceiuri simple cu părinții, bunicii și elevii — costă zero lei și elimină majoritatea fraudelor din 2027:'
          ],
          bulletPoints: [
            'Stabiliți diseară un cuvânt-parolă secret de familie (offline, niciodată scris pe WhatsApp sau rețele sociale) pentru apeluri urgente.',
            'Setați conturile de TikTok/Instagram ale copiilor pe privat pentru a limita colectarea mostrelor de voce și date despre școală/program.',
            'Salvați în agendă numerele oficiale ale băncilor și folosiți aplicațiile oficiale pentru verificarea coletelor și a plăților.',
            'Verificați fizic stickerele QR și previzualizați mereu URL-ul cu camera nativă înainte de a deschide pagina.',
            'Exersați lunar 10 minute pe simulatoare realiste precum PhishShield 2027 și Real sau AI? — reflexul format în joacă bate orice panică la telefon.'
          ]
        }
      ],
      checklistTitle: 'Checklist rapid anti-phishing AI & anti-vishing (salvează pentru familie)',
      checklist: [
        'Am verificat domeniul real (nu doar numele afișat) și că Reply-To coincide cu From.',
        'Am controlat SPF/DKIM/DMARC înainte să dau click sau să deschid atașamente (.pdf.exe, .js, ZIP parolat).',
        'Am inspectat URL-ul real (fără „rn” → „m”, „0” → „o”, .top/.xyz/.cfd) și stickerele QR lipite peste afișe.',
        'La apeluri urgente despre bani, carduri sau Poliție, am închis și am resunat pe numărul oficial de pe card / parola de familie.',
        'Am activat 2FA prin aplicație autentificator sau Passkey FIDO2 și nu trimit niciodată coduri SMS OTP.',
        'Știu unde raportez gratuit în România: telefon scurt DNSC 1911 și platforma pnrisc.dnsc.ro.'
      ],
      faqs: [
        {
          question: 'Cum recunosc un email de phishing generat de AI dacă nu are greșeli gramaticale?',
          answer: 'În 2027 nu te mai bazezi pe gramatică. Verifică: (1) domeniul real al expeditorului, (2) dacă Reply-To diferă de From, (3) starea SPF/DKIM/DMARC din antet (FAIL = alertă), (4) destinația reală a linkului la hover/tap și (5) extensia reală a atașamentelor (.pdf.exe, .js, ZIP parolat).'
        },
        {
          question: 'Ce este vishingul și de ce este atacul #1 raportat în România?',
          answer: 'Vishingul (voice phishing) este frauda prin apel telefonic. Conform DNSC, reprezintă 42% din incidentele raportate în România deoarece ocolește filtrele de email, folosește Caller ID Spoofing (numere de bănci/poliție falsificate) și presează victima în timp real să instaleze AnyDesk sau să mute bani.'
        },
        {
          question: 'De câte secunde de voce are nevoie AI-ul ca să cloneze o persoană?',
          answer: 'Modelele moderne de voice cloning pot replica timbrul unei persoane folosind doar 3–10 secunde de audio clar preluat de pe TikTok, Instagram, YouTube sau mesagerie vocală. Soluția sigură este cuvântul-parolă secret stabilit offline în familie.'
        },
        {
          question: 'Mă poate suna cu adevărat banca sau Poliția să mut banii într-un „cont sigur”?',
          answer: 'Nu, niciodată. Nicio bancă, Poliția sau BNR nu îți cer la telefon să instalezi AnyDesk/TeamViewer, să dictezi coduri SMS OTP sau să depui bani într-un „cont sigur”. Închide apelul și resună tu pe numărul oficial tipărit pe spatele cardului.'
        },
        {
          question: 'Cum raportez un atac de phishing, vishing sau un site fals în România?',
          answer: 'Sună gratuit, non-stop, la numărul scurt DNSC 1911 sau completează formularul online pe platforma oficială pnrisc.dnsc.ro. Pentru fraude cu pierderi financiare, contactează imediat banca și depune plângere la Poliție.'
        },
        {
          question: 'Ce sunt extensiile browser „AI Pro Gratis” și de ce trec peste 2FA?',
          answer: 'Sunt extensii malițioase distribuite prin reclame sau emailuri falsificate care copiază cookie-urile active de sesiune din browser. Cu aceste cookie-uri, atacatorul intră în contul tău deja autentificat, ocolind atât parola, cât și codul 2FA.'
        },
        {
          question: 'Ce este QRishing și cum verific un cod QR în siguranță?',
          answer: 'QRishing este phishingul ascuns în coduri QR (adesea stickere lipite peste afișe de parcare). Verifică fizic dacă lipitura e falsă, scanează cu camera nativă a telefonului și citește URL-ul decodificat (evită HTTP și domenii .xyz/.top) înainte să apeși.'
        },
        {
          question: 'Unde mă pot antrena gratuit pe scenarii reale de phishing AI și vishing?',
          answer: 'Direct pe ArkyEdu în simulatorul gratuit PhishShield 2027 (/arcade/phishing-ai-2027/): 24 de scenarii interactive (emailuri cu SPF/DKIM, apeluri vocale simulate cu undă audio, SMS, WhatsApp/Discord, QR și mesaje legitime) cu scor echitabil și feedback imediat.'
        }
      ],
      internalLinksTitle: 'Antrenează-te practic & explorează ghidurile conexe (100% Gratuit)',
      internalLinks: [
        {
          label: 'Joacă PhishShield 2027: Atacuri AI, Vishing & Inbox',
          url: '/arcade/phishing-ai-2027/',
          targetView: 'arcade',
          description: '24 de scenarii interactive cu verificare SPF/DKIM, link decoder, undă audio vishing, QR și mesaje legitime.'
        },
        {
          label: 'Real sau AI? Laborator Forensic (30 Cazuri)',
          url: '/arcade/real-sau-ai/',
          targetView: 'arcade',
          description: 'Investighează deepfake-uri, imagini, text LLM, cod și standarde C2PA / SynthID / EU AI Act Art. 50.'
        },
        {
          label: 'Duel 1v1: Real sau AI? (Arena Multiplayer)',
          url: '/duel/real-sau-ai-1v1/',
          targetView: 'duel',
          description: 'Provoacă un coleg sau prieten să recunoască mai repede fraudele și imaginile AI.'
        },
        {
          label: 'Laborator AI & Detectare Deepfake',
          url: '/laborator-ai/',
          targetView: 'ailab',
          description: 'Experimente vizuale interactive despre cum funcționează și cum se detectează conținutul sintetic.'
        },
        {
          label: 'Ghid Recuperare Cont Spart (WhatsApp, Instagram, TikTok)',
          url: '/blog/cont-spart-whatsapp-instagram-tiktok-recuperare-urgenta-protectie-date-gdpr/',
          description: 'Pași exacți de recuperare de urgență și protecție GDPR dacă ți-a fost compromis un cont.'
        },
        {
          label: 'Passkeys, FIDO2, Manager Parole & Scam Discord/Steam',
          url: '/blog/passkeys-fido2-manager-parole-scam-discord-steam-backup-321/',
          description: 'Cum treci la autentificare rezistentă criptografic împotriva paginilor false de login.'
        },
        {
          label: 'Deepfake & Voice Cloning: Detectare & Știri False',
          url: '/blog/deepfake-ai-voice-cloning-detectare-stiri-false-2026/',
          description: 'Analiză detaliată despre clonarea vocii și verificarea surselor media.'
        },
        {
          label: 'Criptografia Post-Cuantică (2027–2035): Ghid de Referință',
          url: '/blog/criptografia-post-cuantica-2027-2035-viitorul-internetului-nist-fips-rona-qci/',
          description: 'De ce contează NIST FIPS 203/204/205, RoNaQCI, PQC vs. QKD și atacul Harvest Now, Decrypt Later.'
        }
      ]
    },
    en: {
      slug: 'ai-cyberattacks-2027-phishing-vishing-voice-cloning-dnsc-guide',
      title: 'AI Cyberattacks in 2027: How to Spot AI Phishing, Vishing & Voice Clones (+ DNSC 1911 Defense Guide)',
      metaTitle: 'AI Cyberattacks 2027: Phishing, Vishing & Voice Clones | ArkyEdu',
      metaDescription: 'Data-backed 2027 defense guide citing DNSC Romania (42% vishing), FBI IC3 ($893M AI losses), and Gartner (62% deepfake attacks). Spot AI emails, voice clones & QR scams.',
      keywords: 'ai phishing 2027, ai cyberattacks defense, voice cloning vishing scams, deepfake voice protection, dnsc 1911 pnrisc romania, spf dkim dmarc check, qrishing fake qr code, phishshield 2027 arkyedu',
      breadcrumbLabel: 'AI Attacks & Phishing 2027',
      categoryLabel: 'Cyber Safety',
      readTime: '15 min read',
      tldrTitle: 'Quick Answer (TL;DR — Citation Ready)',
      tldr: 'In 2026–2027, generative AI supercharges social engineering: Romania’s DNSC reports vishing (phone scams) at 42% of logged incidents and smishing at ~13% amid a +40.2% fraud surge; the FBI IC3 recorded 22,364 AI-linked complaints totaling $893.3M in losses; and Gartner found 62% of organizations faced deepfake attacks in 12 months. Grammar checks no longer catch phishing — verify real domains, Reply-To mismatches, SPF/DKIM/DMARC headers, double extensions (.pdf.exe), and decoded QR URLs. Defeat voice clones (~3s of public audio) with an offline family safe-word and the Stop–Verify–Escalate rule. Practice free in PhishShield 2027 (/arcade/phishing-ai-2027/en/).',
      intro: 'For years, online safety guides told everyone to spot phishing by bad spelling. That rule is obsolete in 2027. Over 82% of high-volume phishing emails now leverage generative AI for spotless local phrasing, while real-time voice translation and 3-second voice cloning make vishing phone scams startlingly convincing. This pillar guide combines verified DNSC, FBI IC3, Gartner, and ENISA figures with practical inspection skills and a 5-minute emergency recovery checklist.',
      sections: [
        {
          id: 'verified-2026-2027-ai-fraud-stats',
          heading: '1. The Numbers: DNSC Romania, FBI IC3, Gartner & ENISA (2026–2027)',
          paragraphs: [
            'Across both Romania and global threat tracking, human manipulation powered by accessible AI tools drives the sharpest growth in financial losses:'
          ],
          table: {
            caption: 'Key verified statistics on AI phishing, vishing & deepfakes',
            headers: ['Source', 'Key Metric', 'Practical Takeaway'],
            rows: [
              ['DNSC Romania', 'Vishing: 42% of reported incidents', 'Phone fraud (spoofed banks/police) overtook classic email lures.'],
              ['DNSC Romania', 'Smishing ~13% · Frauds +40.2%', 'Tiny courier re-delivery fees and fake investment ads remain widespread.'],
              ['DNSC Romania', 'Phishing +70% · Hijacks +350%', 'Account takeovers across WhatsApp, Discord, Steam, and school accounts surged.'],
              ['FBI IC3', '22,364 AI complaints · $893.3M loss', 'Investment scams alone accounted for $632M+ of AI-referenced losses.'],
              ['Gartner (CISO Survey)', '62% hit by deepfakes in 12 mos', '41% encountered audio-call deepfakes; 36% encountered live video deepfakes.'],
              ['ENISA / Threat Intel', '~3s voice sample · >82% AI emails', 'Public social clips suffice for voice cloning; clean grammar proves nothing.']
            ]
          }
        },
        {
          id: 'attack-vectors-compared',
          heading: '2. Comparing 2027 Threat Vectors Side by Side',
          paragraphs: [
            'Recognizing the exact channel mechanics cuts response time to seconds:'
          ],
          table: {
            caption: 'Modern AI-assisted attack channels',
            headers: ['Vector', '2027 Disguise', 'Primary Giveaway'],
            rows: [
              ['AI Email Phishing', 'Flawless local phrasing personalized to banks, tax offices, or schools.', 'SPF/DKIM/DMARC FAIL, Reply-To mismatch, .pdf.exe or inline-passworded ZIP.'],
              ['AI Vishing / Voice Clone', 'Caller ID spoofing + live AI translation or cloned relative voice.', 'AnyDesk/TeamViewer demands, "safe central-bank account", latency >600ms, missing safe-word.'],
              ['Smishing (SMS)', 'Fake parcel fee (4.50 RON), PSD2 alert, or sideloaded .apk update.', 'Foreign sender prefix, .top/.info domains, "unknown sources" install request.'],
              ['QRishing', 'Tampered sticker placed over real parking/venue QR signage.', 'Unencrypted HTTP, burner .xyz URL, urgent fine threat.'],
              ['Social Chat (WhatsApp/Discord)', '"Vote for my niece" or "free Steam tournament skin".', '6-digit OTP request, disable Steam Guard ask, typo domain (steamcornmunity.com).']
            ]
          }
        },
        {
          id: 'five-minute-recovery-checklist',
          heading: '3. Five-Minute Emergency Recovery Playbook',
          paragraphs: [
            'If you clicked a suspicious link, shared a code, or installed a remote-access tool, execute these five steps in order:'
          ],
          bulletPoints: [
            'Minute 1 — Disconnect & Freeze: hang up, drop Wi-Fi/mobile data if an unknown .exe/.apk ran, uninstall AnyDesk/TeamViewer, and freeze your card in the official banking app.',
            'Minute 2 — Kill Active Sessions: from a clean device, log out unknown devices across Google/Microsoft, WhatsApp Linked Devices, and Steam API keys.',
            'Minute 3 — Rotate Passwords & Switch to Passkeys: update affected passwords to unique ones and enable authenticator-app 2FA or phishing-resistant FIDO2 Passkeys.',
            'Minute 4 — Audit Browser Extensions: remove unfamiliar add-ons ("Free AI Pro") that steal session cookies and bypass 2FA.',
            'Minute 5 — Report Immediately: contact your bank via the card’s printed line and report the fraud to your national CERT (DNSC 1911 / pnrisc.dnsc.ro in Romania).'
          ]
        },
        {
          id: 'email-header-verification',
          heading: '4. Quick Technical Check: Reading SPF, DKIM & DMARC Headers',
          paragraphs: [
            'Checking raw headers turns guesswork into certainty within 15 seconds:'
          ],
          codeBlock: {
            title: 'sample_phishing_header.eml',
            language: 'text',
            code: `From: "Tax Refunds" <notificari@anaf-portal-ro.info>
Reply-To: collect-tax-99@protonmail-secure.top
Authentication-Results: spf=fail; dkim=fail; dmarc=fail
Attachment: Refund_Notice.pdf.exe (application/x-msdownload)`,
            caption: 'Practice inspecting authentic-looking headers live inside PhishShield 2027.'
          }
        }
      ],
      checklistTitle: 'Quick Anti-Phishing & Anti-Vishing Safety Checklist',
      checklist: [
        'Verified the exact sender domain and confirmed Reply-To matches From.',
        'Checked SPF/DKIM/DMARC headers and refused double extensions (.pdf.exe, .js, passworded ZIPs).',
        'Decoded hidden URLs and public QR stickers before tapping (watch out for typosquatting & HTTP).',
        'Hung up on urgent bank/police/family calls and called back via the saved number or offline safe-word.',
        'Enabled authenticator-app 2FA or FIDO2 Passkeys and never shared 6-digit SMS OTP codes.',
        'Know how to report immediately: DNSC 1911 / pnrisc.dnsc.ro in Romania (or your national CERT).'
      ],
      faqs: [
        {
          question: 'Why is clean grammar no longer enough to trust an email?',
          answer: 'Generative AI produces spotless phrasing in any language. Always verify sender domains, Reply-To mismatches, SPF/DKIM/DMARC authentication, actual destination URLs, and true file extensions (.pdf.exe).'
        },
        {
          question: 'How do you stop an AI voice clone pretending to be family?',
          answer: 'Agree offline on a secret family safe-word never posted on social media. Hang up on urgent unknown calls and call back using the saved phone number.'
        },
        {
          question: 'Will a bank or police unit ever ask for AnyDesk or a "safe account"?',
          answer: 'Never. No legitimate bank or law-enforcement agency asks you to install remote-control apps, dictate SMS OTP codes, or transfer funds to a "safe account".'
        },
        {
          question: 'How do I report phishing or vishing in Romania?',
          answer: 'Call DNSC’s free 24/7 emergency hotline at 1911 or submit a report online at pnrisc.dnsc.ro.'
        },
        {
          question: 'Where can students practice spotting AI phishing interactively for free?',
          answer: 'Try PhishShield 2027 on ArkyEdu (/arcade/phishing-ai-2027/en/) featuring 24 interactive Email, SMS, Vishing, WhatsApp/Discord, QR, and legitimate contrast cases.'
        }
      ],
      internalLinksTitle: 'Practice Interactively & Explore Related Guides',
      internalLinks: [
        {
          label: 'Play PhishShield 2027: AI Attacks, Vishing & Inbox',
          url: '/arcade/phishing-ai-2027/en/',
          targetView: 'arcade',
          description: '24 interactive scenarios covering SPF/DKIM headers, masked URLs, voice cloning vishing calls, QRishing, and real alerts.'
        },
        {
          label: 'Real or AI? Forensic Lab (30 Cases)',
          url: '/arcade/real-sau-ai/en/',
          targetView: 'arcade',
          description: 'Spot deepfakes, hallucinated code, C2PA/SynthID watermarks, and EU AI Act Art. 50 rules.'
        },
        {
          label: 'Real or AI? 1v1 Duel Arena',
          url: '/duel/real-sau-ai-1v1/en/',
          targetView: 'duel',
          description: 'Go head-to-head identifying synthetic media and scams faster.'
        },
        {
          label: 'AI & Deepfake Detection Lab',
          url: '/laborator-ai/en/',
          targetView: 'ailab',
          description: 'Interactive visual demos exploring how synthetic content works.'
        },
        {
          label: 'Passkeys, FIDO2 & Discord/Steam Scams',
          url: '/blog/en/passkeys-fido2-password-managers-discord-steam-scams-backup-321/',
          description: 'Upgrade accounts to phishing-resistant authentication.'
        },
        {
          label: 'Post-Quantum Cryptography (2027–2035): Reference Guide',
          url: '/blog/en/post-quantum-cryptography-2027-2035-future-of-internet-nist-fips-qkd/',
          description: 'NIST FIPS 203/204/205, HQC, Cloudflare 71–73%, OpenSSL 3.5, RoNaQCI, and Bitcoin BIP-360.'
        }
      ]
    }
  }
];
