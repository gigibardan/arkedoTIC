import { BlogArticle } from './types';

export const BLOG_BATCH_13: BlogArticle[] = [
  {
    id: 'google-drive-docs-sheets-forms-colaborare-elevi-profesori-permisiuni-ghid',
    category: 'excel-office',
    gradeTagRo: 'Clasele V–VIII & Profesori · Cloud',
    gradeTagEn: 'Grades 5–8 & Teachers · Cloud',
    publishedAt: '2026-12-01',
    updatedAt: '2026-12-01',
    featured: false,
    ro: {
      slug: 'google-drive-docs-sheets-forms-colaborare-elevi-profesori-permisiuni-ghid',
      title: 'Google Drive, Docs, Forms & Sheets la Școală: Permisiuni Corecte, Teste Auto-Corectate & Istoric Versiuni',
      metaTitle: 'Google Drive, Forms & Sheets Școală: Permisiuni & Teste | ArkyEdu',
      metaDescription: 'Ghid practic Google Workspace pentru elevi și profesori: partajare Drive fără ștergeri accidentale (Viewer vs Editor), Istoric Versiuni, chestionare Google Forms auto-corectate și conectare în Sheets.',
      keywords: 'partajare google drive permisiuni editor viewer, cum faci un test in google forms cu note automat, google forms legat la google sheets, istoric versiuni google docs recuperare text sters, colaborare cloud clasa 7 tic',
      breadcrumbLabel: 'Google Drive, Forms & Colaborare',
      categoryLabel: 'Cloud & Birotică',
      readTime: '11 min citire',
      tldrTitle: 'Răspuns Rapid (TL;DR)',
      tldr: 'Când trimiți o temă sau un proiect pe Google Drive, NU da tuturor „Anyone with the link → Editor”, altfel oricine îl poate șterge sau modifica fără urmă: folosește Viewer (doar citire) pentru predare, Commenter (sugestii) pentru feedback și Editor strict colegilor nominalizați pe e-mail. Dacă un coleg șterge din greșeală o pagină în Docs/Slides, o recuperezi în 5 secunde cu Ctrl+Alt+Shift+H (Version History). În Google Forms, activând „Make this a quiz”, testul se corectează automat și exportă notele direct în Google Sheets.',
      intro: 'Colaborarea în cloud (programa oficială TIC de clasa a VII-a și folosită zilnic în toate proiectele școlare) elimină stick-urile USB pierdute și versiunile trimise de zece ori pe WhatsApp. Dar două greșeli apar mereu la școală: linkuri partajate cu permisiuni greșite („Access Denied!” sau proiect șters de altcineva) și formulare Google Forms configurate fără cheie de notare.',
      sections: [
        {
          id: 'permisiuni-google-drive-si-linkuri',
          heading: '1. Viewer vs. Commenter vs. Editor: Cum Partajezi Corect în Google Drive',
          paragraphs: [
            'De fiecare dată când apeși butonul albastru Share (Partajează), trebuie să verifici două lucruri separate: CINE are acces (Restricted doar pentru anumite e-mailuri vs. Anyone with the link) și CE ROL are (Viewer, Commenter sau Editor).'
          ],
          table: {
            caption: 'Matricea permisiunilor corecte pentru teme și proiecte în echipă',
            headers: ['Situația de la școală', 'Cine are acces', 'Rol recomandat', 'De ce?'],
            rows: [
              ['Prezinți proiectul în fața clasei / îl trimiți profesorului', 'Anyone with the link (sau e-mailul profesorului)', 'Viewer (Cititor)', 'Nimeni nu poate modifica din greșeală textul sau imaginile'],
              ['Profesorul sau un coleg îți corectează eseul', 'E-mailul profesorului', 'Commenter (Comentator)', 'Sugestiile apar pe margine cu Accept/Reject fără să strice originalul'],
              ['Lucrezi împreună cu 2 colegi la același Slides', 'Doar cele 2 adrese de e-mail nominal', 'Editor', 'Editare simultană în timp real cu păstrarea numelui autorului în istoric'],
              ['Vrei ca elevii să își facă propria copie a unei fișe', 'Anyone with the link → Viewer', 'Viewer + truc /copy', 'Înlocuiește /edit de la finalul URL-ului cu /copy']
            ]
          }
        },
        {
          id: 'recuperare-versiuni-si-google-forms',
          heading: '2. Istoricul Versiunilor (Version History) & Testul Auto-Corectat în Google Forms',
          paragraphs: [
            'Dacă cineva a șters din greșeală trei slide-uri sau a stricat tabelul în Google Sheets, nu intra în panică: mergi în File → Version history → See version history (Ctrl+Alt+Shift+H). Poți vedea cine a modificat fiecare linie, la ce oră, și poți da Restore this version.',
            'Pentru profesori sau lideri de proiect: în Google Forms → Settings, activează „Make this a quiz” și setează punctajul fiecărei întrebări din Answer key. Apoi mergi în tab-ul Responses → Link to Sheets ca toate răspunsurile și punctajele să intre automat într-un tabel Google Sheets.'
          ],
          numberedSteps: [
            'Deschide Google Forms și activează Settings → Make this a quiz (pentru auto-corectare și feedback imediat).',
            'Adaugă câmpul obligatoriu „Nume și Prenume” + „Clasa” cu opțiunea Dropdown (evită greșelile de tastare „7B” vs „VII B”!).',
            'Apasă Answer key pe fiecare întrebare grilă, bifează varianta corectă și alocă punctajul (total 90p + 10p oficiu = 100p).',
            'În tab-ul Responses, apasă „Link to Sheets” și folosește =AVERAGEIF() / =COUNTIF() pe coloanele rezultate pentru analiza rapidă a clasei.'
          ],
          callout: {
            title: 'Truc rapid pentru profesori: Forțează o copie curată (/copy)',
            text: 'Când distribui un șablon Google Docs sau Slides elevilor, setează accesul pe Viewer (Cititor) și schimbă finalul linkului din /edit?usp=sharing în /copy. Fiecare elev va primi butonul „Make a copy” direct în Drive-ul propriu, fără să modifice șablonul tău!',
            variant: 'tip'
          }
        },
        {
          id: 'spatiu-gratuit-google-drive-15gb',
          heading: '3. Ai rămas fără cei 15 GB gratuiți? Unde se ascunde spațiul ocupat',
          paragraphs: [
            'Cei 15 GB gratuiți ai unui cont Google sunt împărțiți între Google Drive, Gmail (atașamente mari!) și Google Photos. Dacă primești alerta „Storage full”, verifică în drive.google.com/drive/quota fișierele video vechi și golește neapărat coșul de gunoi (Trash / Bin), pentru că fișierele șterse continuă să ocupe spațiu 30 de zile până la golirea manuală.'
          ]
        }
      ],
      checklistTitle: 'Checklist înainte să dai Share pe Google Drive',
      checklist: [
        'Am verificat că NU am lăsat „Anyone with the link → Editor” pe un document public.',
        'Pentru predare temă am selectat cel puțin Viewer sau Commenter (nu Restricted dacă profesorul nu e adăugat nominal).',
        'În Google Forms am pus „Clasa” ca Dropdown și am testat linkul în Incognito înainte de trimitere.',
        'Am organizat folderul de școală pe ani și materii (ex: Clasa_7 / Informatica / Proiecte).'
      ],
      faqs: [
        {
          question: 'De ce primește profesorul mesajul „You need access” când deschide tema mea?',
          answer: 'Ai copiat linkul din bara de sus lăsând permisiunea pe „Restricted” fără să adaugi adresa profesorului sau fără să schimbi pe „Anyone with the link → Viewer”.'
        },
        {
          question: 'Documentele create nativ în Google Docs/Sheets ocupă mult din cei 15 GB?',
          answer: 'Fișierele text Google Docs/Sheets sunt foarte ușoare (câțiva KB–MB), în timp ce fișierele video MP4, arhivele ZIP mari, pozele din Google Photos și atașamentele PDF grele din Gmail consumă 95% din spațiu.'
        },
        {
          question: 'Pot lucra în Google Docs sau Slides și când pică internetul?',
          answer: 'Da! În Google Drive → Settings → Offline poți bifa „Create, open and edit your recent Google Docs, Sheets, and Slides files on this device while offline” (funcționează în Chrome/Edge și sincronizează automat când revine conexiunea).'
        },
        {
          question: 'Cum trimit un link pe Drive fără ca elevii să vadă răspunsurile altor colegi?',
          answer: 'Într-un Google Form, elevii nu văd răspunsurile altora dacă în Settings → Responses → View results summary este dezactivat, iar tabelul Google Sheets rezultat îl păstrezi pe Restricted doar pentru tine.'
        }
      ],
      internalLinksTitle: 'Exersează Colaborarea Cloud & Birotica pe ArkyEdu',
      internalLinks: [
        {
          label: 'Misiunea Colaborare Cloud în Echipă (Clasa VII)',
          url: '/cursuri/g7_cloud_a/',
          missionId: 'g7_cloud_a',
          description: 'Simulare practică de lucru colaborativ, comentarii și permisiuni.'
        },
        {
          label: 'Google Sites & Integrare Forms/Docs (Clasa VIII)',
          url: '/cursuri/g8_web_b/',
          missionId: 'g8_web_b',
          description: 'Integrează formulare și hărți direct în site-ul clasei.'
        },
        {
          label: 'Fișă Practică Tehnoredactare, Audio & Cloud (Clasa VII)',
          url: '/fise/fisa-practica-clasa-7-tehnoredactare-word-audio-wavepad-gis/',
          description: 'Exerciții și barem complet pe 100p.'
        },
        {
          label: 'Ghid Formule Excel & Google Sheets (SUM, IF, COUNTIF)',
          url: '/blog/formule-excel-gimnaziu-sum-average-if-countif-erori/',
          description: 'Analizează rapid rezultatele exportate din Google Forms în Sheets.'
        }
      ]
    },
    en: {
      slug: 'google-workspace-for-students-teachers-drive-forms-sheets-permissions-guide',
      title: 'Google Drive, Docs, Forms & Sheets for School: Smart Permissions, Auto-Graded Quizzes & Version History',
      metaTitle: 'Google Drive, Forms & Sheets School Guide | ArkyEdu',
      metaDescription: 'Practical Google Workspace guide for students and teachers: Viewer vs Editor Drive sharing, recovering deleted work via Version History, auto-graded Google Forms quizzes, and Sheets formulas.',
      keywords: 'google drive sharing permissions viewer vs editor, how to make self grading quiz google forms, link google forms to google sheets, google docs version history recover deleted text, google drive /copy trick teachers',
      breadcrumbLabel: 'Google Drive, Forms & Cloud',
      categoryLabel: 'Cloud & Office Tech',
      readTime: '11 min read',
      tldrTitle: 'Quick Answer (TL;DR)',
      tldr: 'Never set a school Drive document to "Anyone with the link → Editor" unless you want strangers deleting your work: use Viewer for final submissions, Commenter for teacher feedback, and Editor strictly for teammates invited by email. Accidentally deleted paragraphs? Recover them in seconds with Version History (Ctrl+Alt+Shift+H). In Google Forms, enable "Make this a quiz" to auto-grade answers and stream results directly into Google Sheets.',
      intro: 'Cloud collaboration saves students from lost USB drives and endless "project_v7_final.docx" emails. Yet two problems happen every week at school: broken sharing links ("You need access!") or teammates accidentally wiping half a slideshow—both solved in 30 seconds once you master permissions and Version History.',
      sections: [
        {
          id: 'drive-permissions-matrix',
          heading: '1. Viewer vs. Commenter vs. Editor: Choosing the Right Sharing Mode',
          paragraphs: [
            'Every time you click Share in Google Drive, double-check two independent settings: WHO has access (Restricted emails vs. Anyone with the link) and WHAT ROLE they get (Viewer, Commenter, or Editor).'
          ],
          table: {
            caption: 'Google Drive Sharing Permissions Matrix for School Workflows',
            headers: ['School Scenario', 'Access Setting', 'Recommended Role', 'Why'],
            rows: [
              ['Turning in homework / class presentation', 'Anyone with the link (or teacher email)', 'Viewer', 'Prevents accidental edits to your text or formatting'],
              ['Getting peer or teacher review', 'Specific reviewer email', 'Commenter', 'Shows Accept/Reject suggestions without altering your original'],
              ['Co-building a slide deck with 2 classmates', 'Strictly those 2 student emails', 'Editor', 'Real-time co-editing with full author attribution'],
              ['Distributing a worksheet template to 30 students', 'Anyone with the link → Viewer', 'Viewer + /copy URL trick', 'Forces each student to make their own clean copy']
            ]
          }
        },
        {
          id: 'version-history-and-forms-quiz',
          heading: '2. Undoing Disasters with Version History & Auto-Grading Quizzes in Google Forms',
          paragraphs: [
            'If a teammate deletes three slides or breaks a spreadsheet formula, open File → Version history → See version history (Ctrl+Alt+Shift+H). You can inspect every timestamped edit, see who made it, and click Restore this version.',
            'For teachers and team leads: open Google Forms → Settings → toggle "Make this a quiz", assign points in Answer key, then click Responses → Link to Sheets so every score populates a live Google Sheet automatically.'
          ],
          numberedSteps: [
            'Enable Settings → Make this a quiz in Google Forms for instant auto-grading.',
            'Make "Full Name" and "Class / Section" required—use a Dropdown for Class so students don’t type inconsistent formats.',
            'Set Answer key choices and point values (e.g., 90 item points + 10 base points = 100).',
            'Click Link to Sheets under Responses and run =AVERAGEIF() / =COUNTIF() to summarize class scores in seconds.'
          ],
          callout: {
            title: 'Teacher Pro Tip: Force a Clean Copy with /copy',
            text: 'Share your template link as Viewer, then replace /edit?usp=sharing at the end of the URL with /copy. Every student sees a "Make a copy" button straight into their own Drive without touching your master file.',
            variant: 'tip'
          }
        },
        {
          id: 'freeing-15gb-storage',
          heading: '3. Running Out of Free 15 GB Google Storage? Check These 3 Spots',
          paragraphs: [
            'Google shares your 15 GB free quota across Drive, Gmail (large attachments!), and Google Photos. Visit drive.google.com/drive/quota to find old heavy videos and empty your Trash/Bin—deleted items still count toward storage for 30 days until emptied manually.'
          ]
        }
      ],
      checklistTitle: 'Google Drive Pre-Share Checklist',
      checklist: [
        'Confirmed I never left "Anyone with the link → Editor" on a public school link.',
        'Selected Viewer or Commenter when submitting finished work (or tested in Incognito).',
        'Set Class/Grade fields to Dropdown in Google Forms for clean Sheets filtering.',
        'Organized school folders cleanly by Grade / Subject / Project.'
      ],
      faqs: [
        {
          question: 'Why does my teacher see "You need access" when opening my Drive link?',
          answer: 'You copied the browser URL while sharing stayed set to Restricted without adding your teacher’s email or switching general access to Viewer.'
        },
        {
          question: 'Can I edit Google Docs or Slides offline when Wi-Fi drops?',
          answer: 'Yes! Turn on Offline sync in Google Drive Settings inside Chrome/Edge—your edits save locally and sync automatically once Wi-Fi returns.'
        },
        {
          question: 'Do native Google Docs files eat up my 15 GB storage?',
          answer: 'Docs and Sheets are tiny; 95% of storage gets consumed by uploaded MP4 videos, ZIP archives, Google Photos, and large Gmail attachments.'
        },
        {
          question: 'How do I keep quiz responses private from other students?',
          answer: 'Keep "View results summary" turned OFF in Google Forms Settings → Responses, and leave the linked Google Sheet set to Restricted (only you).'
        }
      ],
      internalLinksTitle: 'Practice Cloud Collaboration & Sheets on ArkyEdu',
      internalLinks: [
        {
          label: 'Cloud Collaboration Mission (Grade 7)',
          url: '/cursuri/g7_cloud_a/',
          missionId: 'g7_cloud_a',
          description: 'Interactive lab on real-time shared editing, comments, and Drive permissions.'
        },
        {
          label: 'Google Sites & Embedded Forms (Grade 8)',
          url: '/cursuri/g8_web_b/',
          missionId: 'g8_web_b',
          description: 'Publish student sites with embedded Forms and Docs.'
        },
        {
          label: 'Grade 7 Word, Audio & Cloud Practical Sheet',
          url: '/fise/en/grade-7-practical-sheet-word-typography-wavepad-audio-gis-maps/',
          description: 'Printable worksheet and 100-point rubric.'
        },
        {
          label: 'Excel & Sheets Formulas Guide (SUM, IF, COUNTIF)',
          url: '/blog/en/excel-formulas-middle-school-sum-if-countif-errors/',
          description: 'Analyze exported Google Forms responses quickly in spreadsheets.'
        }
      ]
    }
  },
  {
    id: 'cont-spart-whatsapp-instagram-tiktok-recuperare-urgenta-protectie-date-gdpr',
    category: 'cyber-safety',
    gradeTagRo: 'Clasele V–VIII & Părinți · Recuperare Cont',
    gradeTagEn: 'Grades 5–8 & Parents · Account Recovery',
    publishedAt: '2026-12-01',
    updatedAt: '2026-12-01',
    featured: true,
    ro: {
      slug: 'cont-spart-whatsapp-instagram-tiktok-recuperare-urgenta-protectie-date-gdpr',
      title: 'Mi s-a spart contul de WhatsApp, Instagram sau TikTok! Protocol de Recuperare în 5 Pași & Oprire Șantaj Online',
      metaTitle: 'Cont Spart WhatsApp, Instagram, TikTok: Recuperare Rapidă | ArkyEdu',
      metaDescription: 'Ghid de urgență pas cu pas dacă ți-au spart contul de WhatsApp („Votează pentru nepoata mea”), Instagram sau TikTok: deconectare dispozitive asociate, SIM/PIN, DNSC 1911 & 119.',
      keywords: 'mi s-a spart contul de whatsapp ce fac, scam voteaza nepoata mea whatsapp, cum recuperez cont instagram spart, cont tiktok spart recuperare, santaj online copii 119 dnsc 1911, dispozitive asociate whatsapp web',
      breadcrumbLabel: 'Recuperare Cont Spart & Urgențe',
      categoryLabel: 'Siguranță Cibernetică',
      readTime: '11 min citire',
      tldrTitle: 'Răspuns Rapid (TL;DR)',
      tldr: 'Dacă ai dat click pe un link („Votează pentru Maria” / „Uite cine e în poză”) și ai introdus un cod din 6 sau 8 caractere, atacatorul a legat contul tău pe telefonul lui ca Dispozitiv Asociat (Linked Device) sau a schimbat parola! Acționează în primele 3 minute: (1) pe WhatsApp intră în Setări → Dispozitive asociate (Linked Devices) și dă Log Out tuturor sesiunilor necunoscute; (2) schimbă parola de la E-MAIL-ul principal primul; (3) activează Two-Step Verification (PIN 6 cifre) pe WhatsApp și 2FA pe Instagram/TikTok; (4) în caz de șantaj sau furt financiar, NU plăti niciodată — salvează capturi de ecran și sună la 119 / DNSC 1911.',
      intro: 'În ultimul an, mii de elevi și părinți din România au căzut victimă valului de mesaje WhatsApp venite chiar de la prieteni sau profesori („Bună! O votezi pe nepoata mea la concurs?”). Mesajul vine de pe un cont real, deja spart! Știind exact ce butoane să apeși în primele 5 minute, poți da afară atacatorul înainte să trimită mesaje întregii agende sau să ceară bani.',
      sections: [
        {
          id: 'cum-functioneaza-scam-ul-whatsapp',
          heading: '1. De ce nu primești alertă clasică? Trucul „Dispozitive Asociate” (Linked Devices)',
          paragraphs: [
            'Atacatorii nu mai încearcă doar să îți fure cartela SIM. Site-ul fals de „votare” îți cere numărul de telefon și îți arată un cod de 8 caractere (ex: A4B2-K9P1) cerându-ți să îl introduci în WhatsApp. De fapt, acel cod autorizează browserul atacatorului ca „Linked Device” (exact ca WhatsApp Web)!',
            'Astfel, tu poți încă folosi WhatsApp-ul normal pe telefon și nici măcar nu observi că, în același timp, altcineva citește mesajele și trimite cereri de bani de pe laptopul lui tuturor contactelor tale.'
          ],
          table: {
            caption: 'Plan de intervenție rapidă pe fiecare platformă',
            headers: ['Platformă', 'Unde verifici cine e logat în contul tău', 'Acțiunea de urgență în primele 3 minute'],
            rows: [
              ['WhatsApp', 'Setări (⋮) → Dispozitive asociate (Linked Devices)', 'Deconectează (Log out) orice browser/dispozitiv necunoscut + activează PIN 2-step'],
              ['Google / Gmail', 'myaccount.google.com → Security → Your devices', 'Sign out pe device-urile necunoscute + schimbă parola + verifică Forwarding'],
              ['Instagram / Facebook', 'Accounts Center → Password and security → Where you’re logged in', 'Log out all devices + schimbă parola + activează 2FA pe Authenticator'],
              ['TikTok', 'Settings → Security → Manage devices', 'Șterge dispozitivele străine + activează 2-step verification (Authenticator)']
            ]
          }
        },
        {
          id: 'protocol-recuperare-5-pasi',
          heading: '2. Protocolul de Urgență în 5 Pași (Dacă ai pierdut deja accesul)',
          paragraphs: [
            'Dacă atacatorul a schimbat deja parola sau nu mai poți intra pe cont, acționează în ordinea exactă de mai jos:'
          ],
          numberedSteps: [
            'Securizează ÎNTÂI adresa de E-mail (Gmail / Yahoo / iCloud): oricine controlează e-mailul poate reseta toate celelalte parole. Schimbă parola e-mailului, deconectează sesiunile vechi și verifică să nu existe reguli ascunse de redirecționare (Forwarding).',
            'Pe WhatsApp, dacă atacatorul ți-a activat PIN-ul lui sau te-a delogat: cere imediat un nou cod SMS pe numărul tău de telefon. Când îl introduci, sesiunea atacatorului este deconectată automat! (Dacă a pus Two-Step PIN necunoscut, așteaptă cele 7 zile de resetare fără ca nimeni să poată intra).',
            'Anunță imediat 3–5 apropiați sau grupul clasei printr-un apel vocal/alt canal: „Mi-a fost spart contul, NU dați click pe linkuri și NU trimiteți bani nimănui în numele meu!”',
            'Folosește paginile oficiale de recuperare (instagram.com/hacked, support.tiktok.com, support@whatsapp.com) — NU plăti NICIODATĂ așa-ziși „hackeri recuperatori de conturi” de pe Instagram/Telegram, sunt escroci secundari!',
            'Dacă există șantaj online (sextortion / amenințări cu poze reale sau deepfake): oprește orice răspuns, blochează profilul, salvează capturi de ecran cu URL-ul/ID-ul, nu plăti niciun ban și cere ajutor imediat unui adult, la 119 (pentru minori) sau la DNSC (1911 / pnrisc.dnsc.ro).'
          ],
          callout: {
            title: 'Activează acum „Two-Step Verification” pe WhatsApp (Durează 20 secunde)',
            text: 'WhatsApp → Setări → Cont (Account) → Verificare în doi pași (Two-step verification) → Pornire: alege un PIN de 6 cifre pe care îl știi doar tu + adaugă e-mailul tău de recuperare. Fără acest PIN, nimeni nu îți poate prelua contul nici măcar dacă îți interceptează SMS-ul.',
            variant: 'tip'
          }
        },
        {
          id: 'drepturile-tale-gdpr-stergere',
          heading: '3. Ce faci dacă apar poze sau date cu tine fără acord (GDPR & Dreptul la Ștergere)',
          paragraphs: [
            'Conform legislației europene GDPR și regulilor platformelor, publicarea fotografiilor, numerelor de telefon sau filmărilor cu un minor fără acordul părinților este ilegală. Folosește formularul „Report → Privacy / Harassment / Impersonation” pe platforma respectivă și păstrează dovezile înainte de blocare.'
          ]
        }
      ],
      checklistTitle: 'Checklist de protecție preventivă (Verifică azi pe telefon!)',
      checklist: [
        'Am verificat WhatsApp → Dispozitive asociate și am confirmat că apar doar dispozitivele mele.',
        'Am activat PIN-ul Two-Step Verification pe WhatsApp și 2FA (cu aplicație Authenticator) pe Instagram/TikTok.',
        'Nu introduc niciodată coduri primite pe SMS/WhatsApp pe site-uri de „votare”, „premii” sau „verificare”.',
        'Știu numerele oficiale de ajutor gratuit în România: 119 (protecția copilului / cyberbullying) și 1911 (DNSC incidente cibernetice).'
      ],
      faqs: [
        {
          question: 'Am dat click pe linkul „Votează pentru nepoata mea”, dar nu am introdus niciun cod. Sunt în pericol?',
          answer: 'De obicei simplul click fără introducerea numărului de telefon sau a codului de 6–8 caractere și fără descărcarea unui fișier .apk/.exe nu compromite contul. Verifică totuși Dispozitive asociate din WhatsApp ca să fii 100% liniștit.'
        },
        {
          question: 'De ce nu trebuie să plătești niciodată în caz de șantaj online (sextortion)?',
          answer: 'Plata confirmă atacatorului că are de unde stoarce bani și duce imediat la cereri mai mari, nu la ștergerea fișierelor. Întrerupe contactul, salvează dovezile, blochează contul și cere imediat ajutorul părinților, al Poliției sau al liniei 119.'
        },
        {
          question: 'De ce e mai sigur Google Authenticator decât codul prin SMS pentru 2FA?',
          answer: 'Codurile SMS pot fi interceptate prin phishing sau clonare SIM (SIM swapping), în timp ce aplicațiile Authenticator generează coduri offline din 30 în 30 de secunde exclusiv pe telefonul tău fizic.'
        },
        {
          question: 'Ce este numărul 1911 în România?',
          answer: '1911 este numărul unic național operat de Directoratul Național de Securitate Cibernetică (DNSC), unde cetățenii și școlile pot raporta gratuit incidente cibernetice, phishing, ransomware sau conturi compromise.'
        }
      ],
      internalLinksTitle: 'Aprofundează Securitatea Cibernetică pe ArkyEdu',
      internalLinks: [
        {
          label: 'Misiunea Securitate Cibernetică & Malware (Clasa VI)',
          url: '/cursuri/malware-securitate/',
          missionId: 'g6_malware',
          description: 'Învață practic cum blochezi ingineria socială, phishing-ul și parolele slabe.'
        },
        {
          label: 'Misiunea E-mail, Netichetă & Cyberbullying (Clasa VI)',
          url: '/cursuri/email-neticheta/',
          missionId: 'g6_email',
          description: 'Reguli de siguranță și raportare în comunicarea online.'
        },
        {
          label: 'Test cu Barem 1–10 Securitate & Phishing (Clasa VI)',
          url: '/fise/test-cu-barem-clasa-6-securitate-cibernetica-phishing-2fa-email-bcc/',
          description: 'Testează-ți instinctele de apărare împotriva linkurilor false.'
        },
        {
          label: 'Ghid Passkeys (FIDO2), Scam Discord/Steam & Backup 3-2-1',
          url: '/blog/passkeys-fido2-manager-parole-scam-discord-steam-backup-321/',
          description: 'Treci de la parole clasice la Passkeys imune la phishing.'
        }
      ]
    },
    en: {
      slug: 'hacked-whatsapp-instagram-tiktok-recovery-emergency-privacy-guide',
      title: 'Hacked WhatsApp, Instagram or TikTok? 5-Step Emergency Recovery & Anti-Extortion Playbook',
      metaTitle: 'Hacked WhatsApp, Instagram or TikTok Recovery Guide | ArkyEdu',
      metaDescription: 'Step-by-step emergency playbook if your WhatsApp ("Vote for my niece" scam), Instagram, or TikTok gets hacked: kick out Linked Devices, reclaim email first, enable 2FA, and stop online blackmail.',
      keywords: 'whatsapp hacked vote scam recovery, how to remove linked devices whatsapp, hacked instagram tiktok recovery steps, online sextortion student emergency steps, authenticator app vs sms 2fa',
      breadcrumbLabel: 'Hacked Account Recovery',
      categoryLabel: 'Cyber Safety',
      readTime: '11 min read',
      tldrTitle: 'Quick Answer (TL;DR)',
      tldr: 'If you clicked a friend’s "Vote for me" link and typed an 6- or 8-character code, attackers linked your WhatsApp to their laptop via Linked Devices or stole your session! Act in the first 3 minutes: (1) open WhatsApp → Settings → Linked Devices and log out any unknown browsers; (2) change your primary EMAIL password first; (3) enable WhatsApp Two-Step Verification PIN + Authenticator 2FA on Instagram/TikTok; (4) if facing online blackmail, NEVER pay—screenshot evidence, block, and tell a trusted adult or helpline immediately.',
      intro: 'One of the fastest-spreading scams targets students and families right from real friends’ hacked accounts ("Hey! Can you vote in this contest?"). Knowing the exact buttons to press in the first five minutes stops attackers before they hijack your contacts or demand money.',
      sections: [
        {
          id: 'linked-devices-scam-anatomy',
          heading: '1. Why You Didn’t Get Signed Out: The "Linked Devices" Trick',
          paragraphs: [
            'Instead of locking you out right away, modern fake voting pages ask for your phone number and display an 8-character pairing code. Entering it quietly authorizes the attacker’s laptop browser as a WhatsApp Linked Device—so they can message all your contacts behind your back while your phone still looks normal.'
          ],
          table: {
            caption: 'Emergency Session Audit Across Major Platforms',
            headers: ['Platform', 'Where to Check Active Sessions', 'First 3-Minute Action'],
            rows: [
              ['WhatsApp', 'Settings → Linked Devices', 'Log out every unknown device + turn on 6-digit Two-Step PIN'],
              ['Google / Gmail', 'myaccount.google.com → Security → Your devices', 'Sign out unknown devices + change password + check Forwarding'],
              ['Instagram / Meta', 'Accounts Center → Password and security → Where you’re logged in', 'Log out unrecognized sessions + enable Authenticator app 2FA'],
              ['TikTok', 'Settings → Security → Manage devices', 'Remove unknown phones/browsers + turn on 2-step verification']
            ]
          }
        },
        {
          id: 'five-step-recovery-protocol',
          heading: '2. The 5-Step Emergency Recovery Protocol',
          paragraphs: [
            'If the attacker already locked you out or changed your password, follow these steps in strict order:'
          ],
          numberedSteps: [
            'Lock down your primary EMAIL first (Gmail/Outlook/iCloud): anyone holding your inbox can reset every other account. Change the password, sign out old devices, and check for hidden email forwarding rules.',
            'Reclaim WhatsApp: if logged out, request a fresh SMS verification code to your phone number—typing it immediately disconnects the attacker’s session.',
            'Warn close friends and class chats via voice call or another app: "My account was hacked—do NOT click any links or send money!"',
            'Use official recovery portals only (instagram.com/hacked, support.tiktok.com)—NEVER pay "account recovery hackers" on Telegram or comments; they are second-wave scammers.',
            'Against online blackmail/sextortion: stop replying immediately, NEVER pay a cent, capture screenshots (URL/username), block the account, and contact a trusted adult, school counselor, or national child/cyber helpline.'
          ],
          callout: {
            title: 'Enable WhatsApp Two-Step PIN Today (20 Seconds)',
            text: 'Go to WhatsApp → Settings → Account → Two-step verification → Turn on. Pick a private 6-digit PIN and attach your recovery email. No one can hijack your account even with an SMS code.',
            variant: 'tip'
          }
        },
        {
          id: 'reporting-privacy-violations',
          heading: '3. Stopping Unauthorized Photos or Impersonation (GDPR & Platform Reports)',
          paragraphs: [
            'Posting minors’ photos, phone numbers, or fake impersonation profiles violates platform rules and privacy laws (such as GDPR). Save screenshots first as evidence, then report directly via Impersonation / Privacy / Harassment forms.'
          ]
        }
      ],
      checklistTitle: 'Preventive Phone Security Checklist',
      checklist: [
        'Checked WhatsApp → Linked Devices and confirmed zero unknown browsers.',
        'Turned on WhatsApp Two-Step PIN and app-based 2FA on Instagram/TikTok.',
        'Never enter SMS or pairing codes onto "voting", "free prize", or giveaway links.',
        'Saved trusted emergency contacts and official reporting portals.'
      ],
      faqs: [
        {
          question: 'I tapped a "Vote for me" link, closed the tab, and typed nothing. Am I hacked?',
          answer: 'Simply opening a link without entering your phone number, pairing code, or downloading an installer rarely compromises an account—still check Linked Devices to be 100% sure.'
        },
        {
          question: 'Why should you NEVER pay online blackmailers?',
          answer: 'Paying proves you are a profitable target and triggers larger demands rather than deleting anything. Stop contact, save screenshots, block, and get help from a parent, police, or helpline immediately.'
        },
        {
          question: 'Why is an Authenticator app safer than SMS 2FA?',
          answer: 'SMS texts can be phished or SIM-swapped; Authenticator apps generate 30-second offline codes locked strictly to your physical phone.'
        },
        {
          question: 'Can "account recovery experts" on social media get my hacked account back?',
          answer: 'No! Every person claiming they can hack back an account for a fee is running a recovery scam. Only use official platform support flows.'
        }
      ],
      internalLinksTitle: 'Strengthen Your Cyber Defense on ArkyEdu',
      internalLinks: [
        {
          label: 'Malware & Cybersecurity Mission (Grade 6)',
          url: '/cursuri/malware-securitate/',
          missionId: 'g6_malware',
          description: 'Learn how social engineering, phishing traps, and 2FA work.'
        },
        {
          label: 'Email, Netiquette & Anti-Cyberbullying (Grade 6)',
          url: '/cursuri/email-neticheta/',
          missionId: 'g6_email',
          description: 'Safe communication habits and reporting online harassment.'
        },
        {
          label: 'Grade 6 Cybersecurity & Phishing Exam',
          url: '/fise/en/grade-6-cybersecurity-phishing-2fa-email-bcc-exam/',
          description: 'Test your ability to spot scam links and protect accounts.'
        },
        {
          label: 'Passkeys (FIDO2), Discord/Steam Scams & 3-2-1 Backups',
          url: '/blog/en/passkeys-fido2-password-managers-discord-steam-scams-backup-321/',
          description: 'Upgrade to phishing-proof Passkeys and password managers.'
        }
      ]
    }
  },
  {
    id: 'imprimare-3d-tinkercad-stl-slicer-infill-ghid-proiecte-scolare-elevi',
    category: 'robotics-iot',
    gradeTagRo: 'Clasele VI–VIII · Modelare & Printare 3D',
    gradeTagEn: 'Grades 6–8 · 3D Modeling & Printing',
    publishedAt: '2026-12-01',
    updatedAt: '2026-12-01',
    featured: false,
    ro: {
      slug: 'imprimare-3d-tinkercad-stl-slicer-infill-ghid-proiecte-scolare-elevi',
      title: 'Modelare & Imprimare 3D pentru Școală: Tinkercad, Export .STL, Slicer (Infill, Supports) & Carcase Arduino',
      metaTitle: 'Imprimare 3D & Tinkercad pentru Elevi: STL, Infill & PLA | ArkyEdu',
      metaDescription: 'Cum treci de la Paint 3D la imprimarea 3D reală în Tinkercad: operații booleene (Solid + Hole), toleranță de 0.3 mm, setări Slicer (Layer Height, Infill, Supports) și filament PLA vs PETG.',
      keywords: 'tinkercad tutorial romana incepatori, cum pregatesc fisier stl imprimanta 3d, ce este infill si layer height slicer, pla vs petg pentru proiecte scolare, carcasa arduino imprimata 3d toleranta, modelare 3d clasa 6',
      breadcrumbLabel: 'Tinkercad & Imprimare 3D',
      categoryLabel: 'Robotică & Maker Lab',
      readTime: '12 min citire',
      tldrTitle: 'Răspuns Rapid (TL;DR)',
      tldr: 'Drumul de la idee la obiect real în 3D are 3 etape clare: (1) Modelare CAD în browser gratuit cu Tinkercad (combinând forme Solid și decupaje Hole cu Group Ctrl+G); (2) Export ca fișier .STL (sau .3MF); (3) Slicing în Bambu Studio / PrusaSlicer / Cura pentru a genera codul .GCODE al imprimantei. Pentru proiecte școlare și carcase de senzori Arduino, alege filament PLA (fără miros toxic), Layer Height 0.20 mm, Infill 15–20% (Gyroid/Grid) și lasă o toleranță de +0.3 mm ca piesele să intre una în alta!',
      intro: 'În clasa a VI-a elevii fac primii pași în modelarea tridimensională (Paint 3D), iar în clasele VII–VIII construiesc roboți și stații Smart Home Arduino. Puntea care leagă aceste două lumi este imprimarea 3D: poți proiecta gratuit în browser propriile suporturi pentru senzorul HC-SR04, roți pentru robot sau brelocuri personalizate, apoi le printezi la cercul de robotică al școlii.',
      sections: [
        {
          id: 'tinkercad-solid-hole-toleranta',
          heading: '1. Tinkercad în 10 Minute: Operații Booleene (Solid + Hole) & Regula Toleranței de 0.3 mm',
          paragraphs: [
            'Spre deosebire de sculptarea artistică din Paint 3D, programele CAD (Computer-Aided Design) precum Tinkercad folosesc dimensiuni exacte în milimetri. Orice piesă complexă — o carcasă de senzor sau un suport — se construiește din forme simple (Box, Cylinder) combinate prin două moduri: Solid (adaugă material) și Hole (scade / găurește materialul când apeși Group / Ctrl+G).',
            'Greșeala Nr. 1 a începătorilor: dacă un senzor HC-SR04 are lățimea exactă de 45.0 mm și tu faci gaura în 3D de exact 45.0 mm, piesa reală NU va încăpea din cauza dilatării plasticului topit! Adaugă mereu o toleranță (clearance) de 0.3–0.4 mm (deci 45.4 mm) pentru potrivire fixă sau 0.6 mm pentru piese mobile.'
          ],
          table: {
            caption: 'Setările cheie în Slicer (Cura / PrusaSlicer / Bambu Studio) pentru elevi',
            headers: ['Parametru Slicer', 'Valoare recomandată școală', 'Ce influențează concret'],
            rows: [
              ['Layer Height (Înălțime strat)', '0.20 mm (0.12 mm pt detalii)', 'Netezimea verticală vs. timpul total de printare'],
              ['Infill (Umplere internă)', '15% – 20% (Gyroid / Grid)', 'Rezistența piesei; peste 40% doar la piese mecanice supuse la forță'],
              ['Wall Loops / Perimeters', '2 – 3 pereți', 'Pereții dau 80% din rezistența reală a unei carcase, nu infill-ul!'],
              ['Supports (Suporturi)', 'Tree / Organic (doar > 45°)', 'Susține zonele suspendate în aer; orientează piesa plat ca să le eviți'],
              ['Adhesion (Brim)', 'Brim doar la piese înalte/subțiri', 'Împiedică dezlipirea colțurilor de pe masa încălzită (Warping)']
            ]
          }
        },
        {
          id: 'pla-vs-petg-si-siguranta',
          heading: '2. Filament PLA vs. PETG & Cele 4 Reguli de Siguranță în Laborator',
          paragraphs: [
            'Pentru 90% din proiectele școlare și interioare, alege PLA (acid polilactic, derivat din amidon de porumb): se printează ușor la ~200–215 °C, nu se deformează ușor pe masă (60 °C) și nu emană mirosuri iritante puternice. Dacă printezi o carcasă pentru stația meteo afară în soare (unde vara se ating 60 °C), folosește PETG (PLA se înmoaie și se lasă în soare direct!).'
          ],
          numberedSteps: [
            'Nu atinge niciodată duza (Nozzle ~215 °C) sau patul încălzit (~60–80 °C) în timpul printării sau imediat după oprire.',
            'Aerisește camera/laboratorul și nu lăsa imprimanta 3D nesupravegheată cu materiale inflamabile lângă ea.',
            'Verifică în Preview-ul Slicer-ului primul strat (Layer 1): dacă o parte a piesei plutește în aer la 0.5 mm deasupra mesei, toată printarea va deveni „spaghete de plastic”.',
            'Printează întotdeauna cu picioarele plate pe masă: rotește o literă „T” cu capul în jos ca să nu ai nevoie de suporturi inutile.'
          ],
          callout: {
            title: 'De la 3D la Smart City pe ArkyEdu',
            text: 'În proiectele Arduino din /oras/ (ArkyEdu Smart City), poți combina cunoștințele de modelare 3D cu senzorii reali: carcasă pentru senzorul de distanță HC-SR04 (găuri Ø 16.4 mm la distanță de 26 mm centru-la-centru) și braț ușor pentru servomotorul SG90.',
            variant: 'example'
          }
        },
        {
          id: 'workflow-stl-to-gcode',
          heading: '3. Checklist de Export înainte de a trimite fișierul la imprimantă',
          paragraphs: [
            'Înainte să urci fișierul pe cardul SD sau prin Wi-Fi la imprimantă, verifică în Slicer timpul estimat și gramajul de filament — o piesă mică de robot de 8×5 cm durează de obicei 35–75 de minute și consumă doar ~15–25 grame de PLA (sub 2 lei cost material!).'
          ]
        }
      ],
      checklistTitle: 'Checklist înainte de Printarea 3D',
      checklist: [
        'Am verificat dimensiunile în milimetri și am adăugat toleranță de +0.3–0.4 mm pentru îmbinări/senzori.',
        'Piesa este așezată perfect plat pe planul de lucru (Z = 0) fără părți suspendate inutile.',
        'Am exportat .STL / .3MF și am inspectat primele 5 straturi în Preview-ul Slicer-ului.',
        'Am ales PLA pentru proiecte de birou/clasă sau PETG dacă piesa stă în soare/căldură.'
      ],
      faqs: [
        {
          question: 'Ce este diferența dintre un fișier .STL și un fișier .GCODE?',
          answer: '.STL descrie forma geometrică 3D a obiectului (o plasă de triunghiuri), în timp ce .GCODE este lista de instrucțiuni exacte (coordonate X/Y/Z, temperaturi și viteze) generată de Slicer pentru o anumită imprimantă 3D.'
        },
        {
          question: 'De ce se desprinde piesa de pe masa imprimantei la jumătatea printării?',
          answer: 'Cele mai frecvente cauze sunt grăsimea de pe degete pe placa de printare (curăță cu alcool izopropilic sau apă caldă cu detergent), temperatura prea mică a patului sau lipsa unui Brim pe o bază foarte îngustă.'
        },
        {
          question: 'Este Tinkercad complet gratuit pentru elevi și profesori?',
          answer: 'Da! Tinkercad (creat de Autodesk) rulează 100% gratuit direct în browser fără instalare și oferă inclusiv un simulator de circuite Arduino Uno + cod C++/Blocks.'
        },
        {
          question: 'Ce diametru au găurile standard pentru șuruburi M3 la proiectele de robotică?',
          answer: 'Pentru ca un șurub M3 să treacă liber fără filet folosești o gaură de 3.3–3.4 mm, iar dacă vrei să muște plasticul direct (self-tapping) faci gaura de 2.7–2.8 mm.'
        }
      ],
      internalLinksTitle: 'Conectează Designul 3D cu Robotica pe ArkyEdu',
      internalLinks: [
        {
          label: 'Misiunea Modelare 3D în Paint 3D (Clasa VI)',
          url: '/cursuri/paint-3d/',
          missionId: 'g6_paint3d',
          description: 'Primii pași în spațiul tridimensional și formele geometrice 3D.'
        },
        {
          label: 'Misiunea Arduino Uno & Senzori (Clasa VIII)',
          url: '/cursuri/g8_robot_a/',
          missionId: 'g8_robot_a',
          description: 'Cunoaște dimensiunile și pinii senzorilor HC-SR04, PIR și SG90.'
        },
        {
          label: 'ArkyEdu Smart City: Laborator IoT & Robotică',
          url: '/oras/',
          targetView: 'city',
          description: 'Proiecte Smart Home & Robot Mobil gata de integrat în carcase 3D.'
        },
        {
          label: 'Ghid Robot Mobil Arduino (L298N & Line Follower)',
          url: '/blog/robot-mobil-arduino-motoare-dc-punte-h-l298n-line-follower/',
          description: 'Construiește șasiul complet al robotului cu senzori IR și HC-SR04.'
        }
      ]
    },
    en: {
      slug: '3d-printing-tinkercad-stl-slicer-infill-student-projects-guide',
      title: '3D Modeling & 3D Printing for Students: Tinkercad, .STL Export, Slicer Settings & Arduino Cases',
      metaTitle: '3D Printing & Tinkercad for Students: STL & Infill | ArkyEdu',
      metaDescription: 'Go from 3D shapes to real prints in Tinkercad: Solid + Hole boolean modeling, 0.3 mm fit tolerances, Slicer settings (Layer Height, Infill, Supports), PLA vs PETG, and Arduino sensor mounts.',
      keywords: 'tinkercad 3d printing tutorial students, stl vs gcode explained, best slicer settings infill layer height walls, pla vs petg school projects, 3d print tolerance 0.3mm arduino case, 3d modeling grades 6-8',
      breadcrumbLabel: 'Tinkercad & 3D Printing',
      categoryLabel: 'Robotics & Maker Lab',
      readTime: '12 min read',
      tldrTitle: 'Quick Answer (TL;DR)',
      tldr: 'Turning an idea into a real 3D-printed part takes 3 steps: (1) CAD modeling free in your browser with Tinkercad (combining Solid shapes and Hole cutouts via Group Ctrl+G); (2) Exporting as .STL or .3MF; (3) Slicing in Bambu Studio / PrusaSlicer / Cura into printer .GCODE. For school and Arduino enclosures, print with PLA (low odor, crisp edges), 0.20 mm Layer Height, 15–20% Infill, 3 walls, and always add +0.3 mm tolerance so real components fit snugly.',
      intro: 'Students start 3D graphics in Grade 6 and wire Arduino sensors or mobile robots in Grades 7–8. 3D printing connects both skills: design your own HC-SR04 ultrasonic sensor bracket or robot chassis in millimeters inside a browser, then watch a school maker-lab printer bring it to life.',
      sections: [
        {
          id: 'tinkercad-solid-hole-tolerance',
          heading: '1. Tinkercad in 10 Minutes: Solid + Hole Booleans & The 0.3 mm Tolerance Rule',
          paragraphs: [
            'Unlike freehand 3D painting, CAD tools like Tinkercad work in exact millimeters. You build complex enclosures from primitive shapes (Boxes, Cylinders) using Solid mode to add plastic and Hole mode to carve cutouts when grouped (Ctrl+G).',
            'No. 1 beginner mistake: if an HC-SR04 sensor measures 45.0 mm wide and you cut an exact 45.0 mm slot, melted plastic expansion will make it too tight! Always add 0.3–0.4 mm clearance (45.4 mm) for snug fits or 0.6 mm for sliding lids.'
          ],
          table: {
            caption: 'Student Slicer Cheat Sheet (Cura / PrusaSlicer / Bambu Studio)',
            headers: ['Slicer Setting', 'Recommended School Default', 'What It Controls'],
            rows: [
              ['Layer Height', '0.20 mm (0.12 mm for fine text)', 'Vertical smoothness vs. total print time'],
              ['Infill Density', '15% – 20% (Gyroid / Grid)', 'Internal structure; above 40% is rarely needed for student parts'],
              ['Wall Loops / Perimeters', '2 – 3 walls', 'Shell thickness gives 80% of real part strength'],
              ['Supports', 'Tree / Organic (only > 45° overhang)', 'Holds mid-air overhangs; rotate parts flat to avoid them'],
              ['Bed Adhesion (Brim)', 'Brim on tall or thin parts only', 'Stops narrow corners from peeling off the heated bed']
            ]
          }
        },
        {
          id: 'pla-vs-petg-lab-safety',
          heading: '2. PLA vs. PETG Filament & 4 Essential Maker-Lab Safety Rules',
          paragraphs: [
            'For 90% of classroom projects, pick PLA filament (cornstarch-based): it prints cleanly around 200–215 °C with minimal warping and low odor. Only switch to PETG if your 3D-printed weather station case will sit outdoors in direct summer sunlight (PLA softens above ~55 °C).'
          ],
          numberedSteps: [
            'Never touch the hot nozzle (~215 °C) or heated print bed (~60–80 °C) while printing or cooling.',
            'Keep the room ventilated and keep paper or loose sleeves away from moving belts and gantries.',
            'Always inspect Layer 1 in Slicer Preview: if one leg hovers 0.5 mm above the bed, the print will turn into plastic spaghetti.',
            'Rotate parts flat on the build plate (flip a T-shape upside down) so gravity works with you instead of wasting support material.'
          ],
          callout: {
            title: 'From 3D Parts to Arduino Smart City on ArkyEdu',
            text: 'Use /oras/en/ to plan real Arduino enclosures: drill two Ø 16.4 mm holes spaced 26 mm center-to-center for an HC-SR04 ultrasonic sensor or design a neat housing for your SG90 servo gate.',
            variant: 'example'
          }
        },
        {
          id: 'pre-print-export-check',
          heading: '3. Checking Time & Filament Cost Before Printing',
          paragraphs: [
            'Check Slicer estimates before sending files to the printer: a typical 8×5 cm robot bracket prints in 35–75 minutes and uses roughly 15–25 grams of PLA (under $0.50 in material).'
          ]
        }
      ],
      checklistTitle: 'Pre-Print 3D Slicing Checklist',
      checklist: [
        'Checked dimensions in millimeters and added +0.3–0.4 mm tolerance for sensor slots or lids.',
        'Part rests completely flat on the build plate (Z = 0) with overhangs minimized.',
        'Exported .STL / .3MF and inspected Layer 1 + overhangs in Slicer Preview.',
        'Picked PLA for indoor desk/robot parts or PETG for hot outdoor enclosures.'
      ],
      faqs: [
        {
          question: 'What is the difference between an .STL file and a .GCODE file?',
          answer: '.STL stores the 3D triangle mesh geometry of your object, while .GCODE contains the machine-specific X/Y/Z toolpaths, temperatures, and speeds generated by your Slicer.'
        },
        {
          question: 'Why did my 3D print detach halfway through?',
          answer: 'Usually skin oils on the build plate (wash with warm dish soap or isopropyl alcohol), too little bed heat, or printing a narrow base without a Brim.'
        },
        {
          question: 'Is Tinkercad free for students and classrooms?',
          answer: 'Yes! Autodesk Tinkercad runs 100% free in the browser with no install required and even includes an Arduino Uno circuit + code simulator.'
        },
        {
          question: 'What hole size fits standard M3 robotics screws?',
          answer: 'Use 3.3–3.4 mm for a loose clearance hole where the bolt slides through, or 2.7–2.8 mm if you want an M3 screw to self-thread directly into the plastic.'
        }
      ],
      internalLinksTitle: 'Connect 3D Design with Robotics on ArkyEdu',
      internalLinks: [
        {
          label: '3D Modeling in Paint 3D Mission (Grade 6)',
          url: '/cursuri/paint-3d/',
          missionId: 'g6_paint3d',
          description: 'Build foundational 3D spatial intuition with primitive shapes.'
        },
        {
          label: 'Arduino Uno & Sensors Mission (Grade 8)',
          url: '/cursuri/g8_robot_a/',
          missionId: 'g8_robot_a',
          description: 'Learn exact HC-SR04, PIR, and SG90 servo pinouts and use cases.'
        },
        {
          label: 'ArkyEdu Smart City: Arduino IoT Lab',
          url: '/oras/en/',
          targetView: 'city',
          description: 'Test Smart Home & robot circuits ready for custom 3D cases.'
        },
        {
          label: 'Arduino Mobile Robot Guide (L298N & Line Follower)',
          url: '/blog/en/arduino-mobile-robot-dc-motors-l298n-line-follower-guide/',
          description: 'Wire the complete robot drivetrain to mount inside your 3D chassis.'
        }
      ]
    }
  }
];
