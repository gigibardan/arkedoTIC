import { BlogArticle } from './types';

export const BLOG_BATCH_19: BlogArticle[] = [
  {
    id: 'claude-pentru-elevi-scoala-learning-mode-artifacts-comparatie-chatgpt-gemini',
    category: 'ai-skills',
    gradeTagRo: 'AI la Școală · Claude Learning Mode, Artifacts & Ghid Etic',
    gradeTagEn: 'AI for Study · Claude Learning Mode, Artifacts & Ethics',
    publishedAt: '2026-12-20',
    updatedAt: '2026-12-20',
    featured: true,
    ogImage: '/assets/og-blog-claude-students-2027.jpg',
    ro: {
      slug: 'claude-pentru-elevi-scoala-learning-mode-artifacts-comparatie-chatgpt-gemini',
      title: 'Claude pentru elevi și studenți (2027): Cum îl folosești corect la școală — Learning Mode, Artifacts, Projects & Claude vs. ChatGPT vs. Gemini',
      metaTitle: 'Claude pentru elevi (2027): Ghid complet & comparație | ArkyEdu',
      metaDescription: 'Cum folosești Claude corect la școală fără să copiezi: Learning Mode socratic, Artifacts interactive, Projects + RAG, fereastra de 200K tokeni, vârsta minimă (18+ vs. supravegheat) și comparație cu ChatGPT și Gemini.',
      keywords: 'claude pentru elevi, claude la scoala, claude vs chatgpt teme, claude vs gemini elevi, cum folosesti claude corect, claude learning mode socratic, claude artifacts educatie, claude projects pdf rezumat, prompturi claude pentru informatica bac romana matematica, ai la scoala fara copiat, varsta minima claude 18 ani, claude for education anthropic',
      breadcrumbLabel: 'Claude pentru Elevi',
      categoryLabel: 'AI & Competențe',
      readTime: '16 min citire',
      tldrTitle: 'Răspuns Rapid (TL;DR — Citabil Instant)',
      tldr: 'Claude (dezvoltat de Anthropic) este unul dintre cele mai eficiente instrumente AI pentru învățare profundă, eseuri structurate, sinteză de PDF-uri lungi și explicarea pas cu pas a codului, datorită ferestrei native de context de 200K tokeni (~500 pagini), funcției Learning Mode (tutor socratic care pune întrebări în loc să dea tema gata făcută), ferestrei laterale Artifacts (scheme, simulări HTML/SVG, quizuri interactive) și spațiilor Projects (cu RAG automat peste notițe). Detaliu esențial de conformitate: termenii Anthropic impun vârsta de 18+ ani pentru conturi individuale Claude, deci elevii de gimnaziu și liceu îl pot folosi corect doar asistat de părinte/profesor sau prin programe educaționale oficiale (Claude for Teachers / Education), spre deosebire de ChatGPT (13+ cu acord parental) și Gemini (integrat în conturi școlare Google Workspace).',
      intro: 'Pe măsură ce tot mai mulți elevi, părinți și profesori caută „Claude pentru elevi”, „Claude vs. ChatGPT la teme” și „cum folosești AI la școală fără să copiezi”, diferența dintre un elev care trișează și unul care învață de 3× mai repede stă în metodă. Acest ghid complet adună tot ce contează în 2026–2027: funcțiile unice Claude pentru studiu (Learning Mode, Artifacts, Projects, 200K context), comparația onestă Claude vs. ChatGPT vs. Gemini, regula legală a vârstei minime și a datelor GDPR, 6 prompturi socratice gata de copiat (Informatică/BAC, Matematică, Română, Istorie, Limbi Străine, anti-halucinație) și linkuri directe către laboratoarele interactive ArkyEdu.',
      sections: [
        {
          id: 'ce-este-claude-learning-mode-artifacts-projects',
          heading: '1. Cele 4 funcții Claude care îl diferențiază real pentru studiu',
          paragraphs: [
            'Spre deosebire de un chatbot obișnuit care aruncă un răspuns lung și greu de urmărit, ecosistemul Claude este gândit pentru lucru structurat pe documente și raționament pas cu pas.'
          ],
          bulletPoints: [
            'Learning Mode (Modul de Învățare Socratic): în cadrul Claude for Education, asistentul nu îți scrie tema direct — îți pune întrebări ghidate, îți descoperă exact unde ai o lacună și te conduce pas cu pas până rezolvi singur problema.',
            'Artifacts (Fereastra laterală interactivă): când ceri un rezumat vizual, o axă cronologică la Istorie, o simulare de fizică/matematică sau un quiz cu feedback, Claude le randează separat în HTML/SVG/React chiar lângă conversație, gata de testat și exportat.',
            'Projects (Spații dedicate pe materii + RAG): poți crea câte un proiect pentru „Informatică BAC 2027”, „Limba Română” sau „Proiect Biologie”, în care încarci programa, PDF-urile și instrucțiuni permanente („nu îmi da răspunsul final, dă-mi doar un indiciu”). Când fișierele cresc, Claude activează automat căutare RAG pentru a păstra acuratețea.',
            'Context Window de 200K tokeni (~500 de pagini): permite analizarea simultană a mai multor capitole, a unei opere literare cu fișe critice sau a unui proiect complet C++/Python fără să piardă firul explicației.'
          ],
          callout: {
            title: 'ATENȚIE PENTRU PĂRINȚI ȘI PROFESORI: REGULA VÂRSTEI MINIME (18+)',
            text: 'Conform termenilor de utilizare Anthropic, conturile individuale Claude sunt destinate utilizatorilor cu vârsta de cel puțin 18 ani. Elevii de gimnaziu și liceu nu ar trebui să își creeze conturi pe ascuns cu date false — utilizarea corectă se face împreună cu un părinte/profesor (pe contul adultului, fără date personale ale elevului în prompturi) sau prin licențe educaționale instituționale (Claude for Teachers / Education). Pentru elevi sub 18 ani, alternativele oficiale sunt ChatGPT (13+ cu acord parental) și Gemini prin Google Workspace for Education.',
            variant: 'warning'
          }
        },
        {
          id: 'comparatie-claude-vs-chatgpt-vs-gemini-scoala',
          heading: '2. Claude vs. ChatGPT vs. Gemini pentru elevi și profesori (Comparație onestă 2027)',
          paragraphs: [
            'Nu există „un singur AI cel mai bun la toate”. Un elev organizat știe exact la ce excelează fiecare model — și unde trebuie verificat dublu cu manualul.'
          ],
          table: {
            caption: 'Comparație practică pentru studiu, teme și pregătire examene',
            headers: ['Criteriu / Materie', 'Claude (Anthropic)', 'ChatGPT (OpenAI)', 'Gemini (Google)'],
            rows: [
              ['Cel mai bun pentru', 'Eseuri, analiză literară, structură clară, sinteză PDF & Artifacts interactive.', 'Matematică, fizică, codare pas cu pas, mod voce & quizuri rapide.', 'Căutare web la zi, diagrame/poze și integrare Google Classroom/Docs.'],
              ['Stilul de scriere', 'Cel mai natural și nuanțat — ideal pentru feedback pe argumentație.', 'Bun, dar tinde să devină rigid/șablon fără promptare clară.', 'Curat, concis și orientat pe fapte/surse rapide.'],
              ['Context & Documente', '200K tokeni nativ + Projects cu RAG automat pe PDF-uri și cod.', 'Foarte bun pentru fișiere, analiză date și tabele.', 'Excelent pentru fișiere din Google Drive și documente multimedia.'],
              ['Matematică & Logică', 'Foarte bun la explicații conceptuale și cod comentat.', 'Top pe seturi grele de algebră, analiză și algoritmică.', 'Solid la explicații științifice cu verificare web; mai slab la demonstrații lungi.'],
              ['Vârstă minimă oficială', '18+ (individual) · supravegheat / plan educațional.', '13+ (cu acord parental sub 18 ani).', 'Cont personal sau cont școlar administrat (Google Workspace).'],
              ['Plan gratuit', 'Util pentru sesiuni scurte, dar cu limite stricte pe modelele de top.', 'Limite zilnice generoase pe text standard.', 'Foarte accesibil și integrat direct în ecosistemul Google.']
            ]
          }
        },
        {
          id: 'regula-3-pasi-fara-copiat',
          heading: '3. Regula 3-Pași ca să înveți de 3× mai repede (fără să copiezi și fără plagiat)',
          paragraphs: [
            'Dacă pui AI-ul să îți scrie eseul sau problema C++, îți antrenezi doar butonul de Copy-Paste — la simulare și la BAC rămâi fără AI pe bancă. Folosește fluxul „Ciornă → Critic → Test”:'
          ],
          bulletPoints: [
            'Pasul 1 (Ciorna ta): încearcă măcar 5–10 minute singur pe caiet sau în IDE. Scrie chiar și o idee incompletă sau cod cu erori — asta îți activează memoria.',
            'Pasul 2 (Critică socratică, nu soluție finală): cere-i lui Claude să îți indice unde greșești în logică și să îți pună o întrebare care să te ajute să repari singur.',
            'Pasul 3 (Auto-testare fără ecran): închide tab-ul și cere-i 3 exerciții similare, dar cu date schimbate. Dacă le rezolvi singur pe foaie, abia atunci ai învățat conceptul.'
          ]
        },
        {
          id: '6-prompturi-socratice-pentru-elevi',
          heading: '4. 6 Prompturi Socratice gata de copiat (Informatică, Matematică, Română & Anti-Halucinație)',
          paragraphs: [
            'Copiază aceste șabloane și adaptează-le lecției tale — observă că fiecare prompt interzice expres darea răspunsului final înainte de încercarea elevului:'
          ],
          codeBlock: {
            title: 'prompt_socratic_informatica_bac.txt — Exemplu pentru C++ & Pseudocod',
            language: 'text',
            code: `Esti un profesor rabdator de informatica pentru pregatirea BAC/OJI 2027.
Reguli stricte:
1. NU imi da codul final rezolvat si NU imi arata raspunsul direct.
2. Cere-mi mai intai sa iti explic ideea mea sau sa iti trimit incercarea mea.
3. Analizeaza unde am o eroare de logica (ex: indexare 0 vs 1, long long, cazul n=0).
4. Pune-mi cate O singura intrebare ghidata la fiecare mesaj.
5. La final, genereaza un tabel scurt de urmarire a variabilelor (dry-run) cu 3 cazuri limita.`,
            caption: 'Aceeași structură poate fi salvată ca „Project Instructions” în orice proiect educațional.'
          },
          bulletPoints: [
            'Matematică: „Iată rezolvarea mea până la pasul 3: [lipește]. Spune-mi doar prima linie în care raționamentul nu mai e valid și oferă un indiciu, nu demonstrația întreagă.”',
            'Limba Română (Eseu argumentativ): „Nu rescrie eseul în locul meu. Evaluează strict teza, cele 2 argumente și conectorii pe o grilă 1–10. Indică 2 fraze vagi și sugerează cum le pot face mai clare.”',
            'Istorie / Geografie (Artifact interactiv): „Transformă notițele mele de mai jos într-un Artifact HTML cu o axă cronologică interactivă și un quiz de 6 întrebări cu explicație la fiecare răspuns.”',
            'Limbi străine (Engleză / Franceză): „Poartă o conversație la nivel B1 despre tehnologie. Corectează-mi greșelile abia la finalul fiecărui schimb, cu o explicație de 1 rând și varianta mai naturală.”',
            'Verificare anti-halucinație: „Enumeră afirmațiile din răspunsul anterior care sunt fapte exacte (date, formule, citate) și marchează explicit unde nu ești 100% sigur sau unde trebuie să verific în manual.”'
          ]
        },
        {
          id: 'confidentialitate-gdpr-si-verificare-surse',
          heading: '5. Siguranță, GDPR & Capcanele pe care trebuie să le eviți cu orice AI',
          paragraphs: [
            'Modelele de limbaj nu „știu” adevărul în sens uman — ele prezic cel mai probabil următor token. Cunoașterea limitelor face diferența dintre un utilizator matur și unul păcălit de halucinații sau fraude.'
          ],
          bulletPoints: [
            'Nu încărca niciodată date personale: nume complet, CNP, adresa școlii, număr de telefon, parole sau notele colegilor.',
            'Verifică citatele literare și datele istorice: AI-ul poate inventa citate verosimile („halucinații”) din autori români sau ani istorici greșiți. Verifică întotdeauna cu manualul sau sursa primară.',
            'Ferește-te de scamurile „Claude Pro Gratis pe viață”: în 2027, una dintre cele mai periculoase fraude vizează elevii cu extensii browser pirat care fură cookie-urile de sesiune și trec chiar și peste 2FA! Vezi și ghidul nostru despre atacurile AI din 2027.',
            'Respectă transparența academică (EU AI Act Art. 50): dacă ai folosit AI pentru brainstorming sau structură la un proiect, menționează asta profesorului — profesorii apreciază onestitatea metodologică, nu textul generat mecanic.'
          ]
        }
      ],
      checklistTitle: 'Checklist: Folosești Claude (sau orice AI) corect la școală?',
      checklist: [
        'Respect regula vârstei (cont individual Claude 18+ / supravegheat de părinte sau profesor sub 18 ani).',
        'Nu introduc niciodată date personale (CNP, telefon, parole, adrese sau poze cu colegi).',
        'Pornesc întotdeauna de la propria ciornă înainte de a cere indicii AI.',
        'Folosesc prompturi socratice („nu îmi da răspunsul final, pune-mi o întrebare ghidată”).',
        'Verific datele exacte, citatele literare și formulele în manual sau surse oficiale.',
        'Nu instalez extensii neoficiale de tip „AI Pro Gratis” care pot fura sesiuni din browser.'
      ],
      faqs: [
        {
          question: 'Pot folosi elevii de gimnaziu sau liceu Claude direct pe cont propriu?',
          answer: 'Conform termenilor Anthropic, conturile individuale Claude necesită vârsta de cel puțin 18 ani. Elevii sub 18 ani ar trebui să îl folosească doar supravegheat de un părinte/profesor (pe contul adultului, fără date personale) sau prin planuri educaționale instituționale. Alternative oficiale pentru adolescenți sunt ChatGPT (13+ cu acord parental) și Gemini prin contul școlar Google Workspace.'
        },
        {
          question: 'Ce este Claude Learning Mode și de ce e mai bun decât un chatbot obișnuit?',
          answer: 'Learning Mode este un mod pedagogic din Claude for Education care acționează ca un profesor socratic: în loc să livreze direct răspunsul final la temă, pune întrebări ghidate, verifică pas cu pas înțelegerea și ajută elevul să descopere singur soluția.'
        },
        {
          question: 'Ce sunt Claude Artifacts și cum ajută la teme sau proiecte?',
          answer: 'Artifacts este fereastra laterală interactivă în care Claude afișează cod HTML/SVG/React, quizuri interactive, scheme conceptuale sau axe cronologice separate de textul conversației — utile pentru a vizualiza concepte la Informatică, Istorie, Biologie sau Fizică.'
        },
        {
          question: 'Câte pagini încape într-un chat sau proiect Claude?',
          answer: 'Claude dispune nativ de o fereastră de context de 200K tokeni (aproximativ 500 de pagini de text sau zeci de mii de linii de cod), iar funcția Projects adaugă căutare automată RAG pentru a lucra pe colecții și mai mari de PDF-uri și notițe.'
        },
        {
          question: 'Este mai bun Claude sau ChatGPT pentru pregătirea la BAC?',
          answer: 'Depinde de probă: Claude excelează la eseuri (Limba Română), structurarea argumentelor, sinteze lungi din PDF-uri și explicarea clară a codului; ChatGPT are un avantaj ușor la probleme complexe de matematică pură, quizuri vocale și rezolvări pas cu pas STEM; Gemini e excelent pentru documentare web actuală și integrare Google Classroom.'
        },
        {
          question: 'Poate Claude să inventeze citate sau formule greșite (halucinații)?',
          answer: 'Da — ca orice model LLM, poate genera informații plauzibile dar inexacte, mai ales la citate literare românești exacte sau ani obscuri. Verifică întotdeauna cu manualul școlar și folosește promptul anti-halucinație pentru a separa faptele sigure de estimări.'
        },
        {
          question: 'Sunt sigure ofertele online de tip „Claude Pro gratis cu extensie Chrome”?',
          answer: 'Nu! Sunt fraude cibernetice frecvente în 2026–2027. Extensiile neoficiale fură cookie-urile active din browser și pot prelua conturile tale chiar dacă ai activat 2FA. Folosește doar site-ul oficial claude.ai.'
        },
        {
          question: 'Unde pot exersa gândirea critică cu AI pe ArkyEdu?',
          answer: 'Pe ArkyEdu poți exersa gratuit detectarea halucinațiilor și deepfake-urilor în Real sau AI? (/arcade/real-sau-ai/), te poți feri de fraudele cu AI în PhishShield 2027 (/arcade/phishing-ai-2027/) și poți simula subiecte C++/pseudocod în Predictorul BAC/OJI 2027 (/arcade/bac-oji-2027-predictor/).'
        }
      ],
      internalLinksTitle: 'Continuă să înveți inteligent cu AI pe ArkyEdu (100% Gratuit)',
      internalLinks: [
        {
          label: 'Ghid Prompt Engineering pentru Elevi & Profesori (ChatGPT & Gemini)',
          url: '/blog/prompt-engineering-avansat-elevi-profesor-chatgpt-gemini-exemple-teme/',
          description: 'Structuri avansate de prompturi și exemple concrete pe materii pentru școală.'
        },
        {
          label: 'Cum funcționează un LLM: Tokeni, Softmax & Halucinații AI',
          url: '/blog/cum-functioneaza-llm-tokeni-softmax-halucinatii-ai-scoala/',
          description: 'Înțelege simplu de ce modelele AI pot greși cu încredere și cum le verifici.'
        },
        {
          label: 'OJI / BAC 2027: Predictor C++ & Pseudocod',
          url: '/arcade/bac-oji-2027-predictor/',
          targetView: 'arcade',
          description: '30 de grile și algoritmi cu tabel pas cu pas și notă simulată 1,00–10,00.'
        },
        {
          label: 'Real sau AI? Laborator Forensic (30 Cazuri)',
          url: '/arcade/real-sau-ai/',
          targetView: 'arcade',
          description: 'Învață să detectezi codul cu halucinații, textul AI și deepfake-urile.'
        },
        {
          label: 'PhishShield 2027: Atacuri AI, Vishing & Extensii False',
          url: '/arcade/phishing-ai-2027/',
          targetView: 'arcade',
          description: 'Testează-te contra momelilor „AI Pro Gratis”, emailurilor AI și clone vocale.'
        },
        {
          label: 'Laborator AI & Deepfake Interactiv',
          url: '/laborator-ai/',
          targetView: 'ailab',
          description: 'Experimente vizuale directe despre inteligența artificială.'
        }
      ]
    },
    en: {
      slug: 'claude-for-students-study-guide-learning-mode-artifacts-vs-chatgpt-gemini',
      title: 'Claude for Students (2027 Guide): Learning Mode, Artifacts, Projects, Age Rules & Claude vs. ChatGPT vs. Gemini',
      metaTitle: 'Claude for Students (2027): Study Guide & Comparison | ArkyEdu',
      metaDescription: 'Learn how to use Claude ethically for school: Socratic Learning Mode, interactive Artifacts, Projects with RAG, 200K context window, 18+ age terms & ChatGPT/Gemini comparison.',
      keywords: 'claude for students, claude learning mode socratic tutor, claude vs chatgpt vs gemini homework, claude artifacts education, claude projects rag study, anthropic age requirement 18+, ai study prompts without cheating',
      breadcrumbLabel: 'Claude for Students',
      categoryLabel: 'AI & Literacy',
      readTime: '14 min read',
      tldrTitle: 'Quick Answer (TL;DR — Citation Ready)',
      tldr: 'Claude (by Anthropic) shines for deep reading, nuanced essay critique, long PDF synthesis (200K token native context window — ~500 pages), Socratic tutoring via Learning Mode, interactive side-by-side Artifacts, and subject workspaces via Projects (with automatic RAG). Important compliance detail: Anthropic’s consumer Terms of Service require standalone account holders to be 18+, so students under 18 should use Claude only under parent/teacher supervision or through official institutional programs (Claude for Education / Teachers) — unlike ChatGPT (13+ with parental consent) and Gemini (personal or school Google Workspace accounts).',
      intro: 'Students searching for the best AI study companion often ask whether Claude beats ChatGPT and Gemini — and how to use AI effectively without undermining real learning. This complete 2027 guide breaks down Claude’s standout education features, honest trade-offs against ChatGPT and Gemini, age/privacy compliance, and copy-paste Socratic prompts that build actual mastery.',
      sections: [
        {
          id: 'four-claude-study-features',
          heading: '1. Four Claude Features Built for Deeper Studying',
          paragraphs: [
            'Claude stands out by emphasizing structured thinking, long-document accuracy, and interactive output alongside prose:'
          ],
          bulletPoints: [
            'Learning Mode (Socratic Tutor): inside Claude for Education, it guides reasoning step by step with probing questions instead of dumping finished homework.',
            'Artifacts (Side-by-Side Interactive Panel): diagrams, timelines, runnable HTML/SVG simulations, flashcards, and quizzes render in a live preview pane beside your chat.',
            'Projects (Subject Workspaces + RAG): store syllabi, class notes, and custom rules ("never give the final answer first"); built-in RAG scales seamlessly when document sets grow.',
            '200K Token Context Window (~500 pages): analyze full literature packets, research papers, or multi-file coding repositories in one coherent session.'
          ]
        },
        {
          id: 'claude-chatgpt-gemini-table',
          heading: '2. Claude vs. ChatGPT vs. Gemini for Homework & Exams',
          paragraphs: [
            'No single assistant dominates every school subject. Here is how they compare honestly in 2026–2027:'
          ],
          table: {
            caption: 'Student comparison matrix (2026–2027)',
            headers: ['Category', 'Claude (Anthropic)', 'ChatGPT (OpenAI)', 'Gemini (Google)'],
            rows: [
              ['Best Strength', 'Essays, nuanced feedback, long PDFs, interactive Artifacts.', 'STEM problem sets, coding, interactive study mode & voice.', 'Live web research, multimedia & Google Workspace schools.'],
              ['Writing Tone', 'Most natural and analytical prose.', 'Solid, can feel formulaic without careful prompting.', 'Clear, concise, research-oriented.'],
              ['Math & Logic', 'Strong conceptual walkthroughs & commented code.', 'Top-tier on multi-step algebra/calculus.', 'Good for science explanations with web grounding.'],
              ['Official Age Rule', '18+ standalone (supervised or edu plan otherwise).', '13+ (with parental permission under 18).', 'Personal or school-provisioned Google account.'],
              ['Free Tier', 'Helpful for short sessions; tighter limits on top models.', 'Generous everyday text limits.', 'Broadly accessible inside Google ecosystem.']
            ]
          }
        },
        {
          id: 'socratic-study-prompts',
          heading: '3. Copy-Paste Socratic Prompt Templates',
          paragraphs: [
            'Never ask AI to complete homework cold. Start with your own draft and enforce rules that coach your reasoning:'
          ],
          codeBlock: {
            title: 'socratic_cs_tutor.txt',
            language: 'text',
            code: `Act as a patient computer science tutor.
1. Do NOT write the final solution right away.
2. First ask me to explain my approach or paste my attempt.
3. Highlight the FIRST logic mistake (0-vs-1 indexing, edge cases, overflow).
4. Ask only ONE guiding question per reply.`,
            caption: 'Save this inside a dedicated Project for exams or programming labs.'
          }
        },
        {
          id: 'safety-privacy-anti-scam',
          heading: '4. Privacy, Hallucinations & "Free AI Pro" Scams',
          paragraphs: [
            'Always keep personal info (full name, school ID, passwords, friends’ data) out of prompts, verify exact historical dates and literary quotes against your textbook, and NEVER install rogue browser extensions promising "Free Lifetime Claude/ChatGPT Pro" — they steal live session cookies and bypass 2FA.'
          ]
        }
      ],
      checklistTitle: 'Ethical AI Study Checklist',
      checklist: [
        'Respect age rules (18+ for standalone Claude accounts; supervised/edu access otherwise).',
        'Keep all personal identifiers, passwords, and classmates’ data out of prompts.',
        'Attempt a 5–10 minute draft on paper before asking for hints.',
        'Prompt Socratically so the model questions your logic instead of doing the work.',
        'Double-check exact dates, quotes, and formulas against primary textbooks.',
        'Avoid unofficial "Free AI Pro" browser extensions.'
      ],
      faqs: [
        {
          question: 'What is the minimum age to hold a standalone Claude account?',
          answer: 'Anthropic’s Terms of Service require individual Claude account holders to be 18 or older. Younger students should only use it supervised by a parent/teacher or via official institutional education programs.'
        },
        {
          question: 'How does Claude Learning Mode work?',
          answer: 'Learning Mode acts as a Socratic tutor, asking step-by-step guiding questions and helping students spot gaps instead of immediately handing out completed answers.'
        },
        {
          question: 'Is Claude better than ChatGPT for school?',
          answer: 'Claude leads in essay tone, long-document synthesis (200K context), and interactive Artifacts; ChatGPT excels in heavy STEM/math problem sets and voice study sessions; Gemini shines in live web research and Google Workspace schools.'
        },
        {
          question: 'Are "Free Lifetime Claude Pro" extensions safe?',
          answer: 'No — they are common 2026–2027 malware/phishing lures designed to hijack browser session cookies and bypass 2FA. Only use official vendor domains.'
        }
      ],
      internalLinksTitle: 'Keep Practicing on ArkyEdu (100% Free)',
      internalLinks: [
        {
          label: 'Advanced Prompt Engineering Guide (ChatGPT & Gemini)',
          url: '/blog/en/prompt-engineering-for-students-few-shot-study-prompts-guide/',
          description: 'Actionable prompt patterns across school subjects.'
        },
        {
          label: 'How LLMs Work: Tokens, Softmax & Hallucinations',
          url: '/blog/en/how-llms-work-tokens-softmax-ai-hallucinations-school-guide/',
          description: 'Understand why AI can sound confident while getting facts wrong.'
        },
        {
          label: 'PhishShield 2027: AI Attacks & Fake Extensions',
          url: '/arcade/phishing-ai-2027/en/',
          targetView: 'arcade',
          description: 'Spot "Free AI Pro" cookie-stealing lures and AI phishing live.'
        },
        {
          label: 'Real or AI? Forensic Lab',
          url: '/arcade/real-sau-ai/en/',
          targetView: 'arcade',
          description: 'Practice identifying synthetic text, hallucinated code, and deepfakes.'
        }
      ]
    }
  }
];
