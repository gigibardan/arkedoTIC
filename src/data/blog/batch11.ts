import { BlogArticle } from './types';

export const BLOG_BATCH_11: BlogArticle[] = [
  {
    id: 'git-github-de-la-zero-elevi-repository-commit-portofoliu-github-pages',
    category: 'ai-skills',
    gradeTagRo: 'Clasele VII–VIII · Git & GitHub',
    gradeTagEn: 'Grades 7–8 · Git & GitHub',
    publishedAt: '2026-12-01',
    updatedAt: '2026-12-01',
    featured: true,
    ro: {
      slug: 'git-github-de-la-zero-elevi-repository-commit-portofoliu-github-pages',
      title: 'Git & GitHub de la Zero pentru Elevi: Repository, Commit-uri & Site Gratuit cu GitHub Pages',
      metaTitle: 'Git & GitHub pentru Elevi: Commit, Push & GitHub Pages | ArkyEdu',
      metaDescription: 'Scapă de fișierele proiect_final_v4.zip! Ghid practic Git & GitHub pentru gimnaziu și liceu: init, add, commit, push, .gitignore, README.md și găzduire gratuită HTTPS cu GitHub Pages.',
      keywords: 'git si github pentru incepatori romana, ce este un commit github, cum urc un proiect pe github, github pages site gratuit https, portofoliu programare elevi liceu, comenzi git esentiale',
      breadcrumbLabel: 'Git & GitHub + GitHub Pages',
      categoryLabel: 'Competențe & Portofoliu',
      readTime: '12 min citire',
      tldrTitle: 'Răspuns Rapid (TL;DR)',
      tldr: 'Git este o „mașină a timpului” gratuită care salvează istoricul exact al codului tău (C++, Python, HTML/CSS), iar GitHub este cloud-ul unde păstrezi proiectele în siguranță și le publici gratuit cu HTTPS prin GitHub Pages (numele-tau.github.io). Cele 4 comenzi esențiale: git status, git add ., git commit -m "mesaj clar" și git push. Nu urca niciodată parole sau chei API pe GitHub!',
      intro: 'Toți am avut la un moment dat un folder plin de copii haotice: site_v1, site_bun, site_final_FINAL2.zip. Programatorii profesioniști și elevii care își construiesc portofolii pentru liceu sau concursuri folosesc Git și GitHub ca să nu piardă niciodată o linie de cod și să poată lucra în echipă fără conflicte.',
      sections: [
        {
          id: 'git-vs-github-si-cele-5-comenzi',
          heading: '1. Git vs. GitHub & Cele 5 Comenzi pe care le vei folosi zilnic',
          paragraphs: [
            'Diferența simplă: Git este programul local de pe calculatorul tău care urmărește modificările liniilor de cod, iar GitHub este platforma online unde îți sincronizezi repository-urile (proiectele) și colaborezi cu alți colegi.',
            'Gândește-te la un Commit ca la un punct de salvare (Checkpoint) dintr-un joc video: dacă strici ceva peste două ore, te poți întoarce la orice commit anterior cu o singură comandă.'
          ],
          table: {
            caption: 'Fișa rapidă de comenzi Git pentru începători',
            headers: ['Comandă Git', 'Ce face concret', 'Când o rulezi'],
            rows: [
              ['git init', 'Inițializează urmărirea Git în folderul curent', 'O singură dată, la începutul unui proiect nou'],
              ['git status', 'Arată ce fișiere ai modificat sau adăugat', 'Ori de câte ori vrei să verifici starea înainte de salvare'],
              ['git add .', 'Pregătește (stage) toate modificările pentru salvare', 'Înainte de commit'],
              ['git commit -m "Adauga meniu mobil"', 'Creează checkpoint-ul permanent în istoric', 'După fiecare funcționalitate mică terminată'],
              ['git push', 'Trimite commit-urile locale pe serverul GitHub', 'Când vrei backup în cloud sau publicare live']
            ]
          }
        },
        {
          id: 'gitignore-readme-si-securitate-chei',
          heading: '2. Fișierul .gitignore, README.md & Regula de Aur a Secretelor',
          paragraphs: [
            'Un repository profesionist include întotdeauna două fișiere cheie: README.md (cartea de vizită a proiectului scrisă în Markdown, cu descriere, capturi de ecran și instrucțiuni de rulare) și .gitignore (lista folderelor ignorate automat, cum ar fi .exe-urile compilate local, node_modules/ sau fișierele .env cu parole!).'
          ],
          callout: {
            title: 'NU urca niciodată parole sau chei API pe GitHub!',
            text: 'Chiar dacă ștergi ulterior un fișier cu o cheie secretă, ea rămâne în istoricul commit-urilor dacă repository-ul este Public. Pune mereu .env în .gitignore și verifică git status înainte de commit.',
            variant: 'warning'
          }
        },
        {
          id: 'publicare-gratuita-github-pages',
          heading: '3. Publică-ți gratuit site-ul HTML5/CSS/JS cu GitHub Pages (HTTPS inclus)',
          paragraphs: [
            'Ai terminat primul tău portofoliu HTML5 + CSS Grid + JavaScript? Îl poți pune live pe internet gratuit în 2 minute:'
          ],
          numberedSteps: [
            'Creează un repository public pe GitHub și încarcă fișierele (asigură-te că pagina principală se numește exact index.html).',
            'Intră în Settings → Pages din meniul repository-ului.',
            'La „Build and deployment → Branch”, alege main și folderul / (root), apoi apasă Save.',
            'După ~60 de secunde primești automat linkul tău securizat https://username.github.io/nume-proiect/!'
          ],
          codeBlock: {
            title: 'Flux complet de pornire în Terminal (Git Bash / VS Code)',
            language: 'bash',
            code: `# 1. Configurare initiala (o singura data pe PC)
git config --global user.name "Numele Tau"
git config --global user.email "email@exemplu.ro"

# 2. Creare .gitignore rapid pentru proiecte C++ / Web
echo "*.exe" >> .gitignore
echo ".env" >> .gitignore

# 3. Primul commit si trimitere pe GitHub
git init
git add .
git commit -m "Primul commit: portofoliu HTML5 si solutii C++"
git branch -M main
git remote add origin https://github.com/utilizator/portofoliu.git
git push -u origin main`,
            caption: 'Adăugarea *.exe și .env în .gitignore păstrează repository-ul curat și sigur.'
          }
        }
      ],
      checklistTitle: 'Checklist înainte de primul git push',
      checklist: [
        'Am verificat cu git status că nu trimit fișiere binare .exe inutile sau parole (.env).',
        'Am scris un mesaj clar de commit (ex: "Fix calcul medie Excel" în loc de "asdf").',
        'Am adăugat un fișier README.md scurt care explică ce face proiectul.',
        'Pentru site-uri statice, fișierul principal se numește exact index.html (cu litere mici).'
      ],
      faqs: [
        {
          question: 'De la ce vârstă își poate face un elev cont pe GitHub?',
          answer: 'Vârsta minimă legală pentru cont personal GitHub este 13 ani. Elevii mai mici pot învăța comenzile Git local pe calculator sau cu acordul și supravegherea părintelui/profesorului.'
        },
        {
          question: 'Care este diferența dintre un repository Public și unul Private?',
          answer: 'Un repository Public poate fi văzut de oricine (ideal pentru portofoliu și GitHub Pages gratuit), în timp ce un repository Private este vizibil doar ție și colegilor invitați de tine.'
        },
        {
          question: 'Ce este un Branch (ramură) în Git?',
          answer: 'Un Branch este o copie paralelă sigură a codului (de ex: git checkout -b functie-noua) unde testezi idei noi fără să strici versiunea stabilă de pe ramura principală main.'
        },
        {
          question: 'De ce este valoros GitHub-ul la admitere sau concursuri?',
          answer: 'Un portofoliu GitHub cu 3–5 proiecte curate (algoritmi C++, mini-joc JS, stație IoT) demonstrează concret ce știi să construiești — mult mai convingător decât o simplă listă de diplome.'
        }
      ],
      internalLinksTitle: 'Construiește-ți Portofoliul Tehnic pe ArkyEdu',
      internalLinks: [
        {
          label: 'Competențe Digitale, Agenți AI & Portofoliu Elevi (2026–2030)',
          url: '/blog/competente-digitale-agenti-ai-rag-cariere-viitor-elevi-2026/',
          description: 'Ce proiecte reale caută liceele și companiile tech până în clasa a VIII-a.'
        },
        {
          label: 'CSS Flexbox, Grid & Design Responsive (Pregătește index.html)',
          url: '/blog/css-flexbox-grid-design-responsive-primul-site-web-elevi/',
          description: 'Construiește site-ul de portofoliu gata de publicat pe GitHub Pages.'
        },
        {
          label: 'Sandbox Cod Live (C++, Python 3 & HTML5)',
          url: '/sandbox/',
          targetView: 'sandbox',
          description: 'Scrie și testează programele înainte de a le urca în repository.'
        },
        {
          label: 'Publicare & Găzduire Site Web (Clasa VIII)',
          url: '/cursuri/g8_web_c/',
          missionId: 'g8_web_c',
          description: 'Misiune interactivă despre domenii, HTTPS și publicare.'
        }
      ]
    },
    en: {
      slug: 'git-github-for-students-commits-branches-github-pages-guide',
      title: 'Git & GitHub for Students from Scratch: Commits, Branches & Free GitHub Pages Hosting',
      metaTitle: 'Git & GitHub for Students: Commits & GitHub Pages | ArkyEdu',
      metaDescription: 'Stop naming folders project_final_v4.zip! Student guide to Git & GitHub: init, add, commit, push, .gitignore, README.md, and publishing static sites free with HTTPS on GitHub Pages.',
      keywords: 'git and github for students beginners, what is a git commit, publish html website free github pages, student coding portfolio github, essential git commands cheat sheet',
      breadcrumbLabel: 'Git & GitHub + Pages Hosting',
      categoryLabel: 'Future Skills & Portfolio',
      readTime: '12 min read',
      tldrTitle: 'Quick Answer (TL;DR)',
      tldr: 'Git is a free local time machine tracking every line change in your code (C++, Python, HTML/CSS), while GitHub hosts your repositories online and publishes static sites free with HTTPS via GitHub Pages (username.github.io). Master 4 commands—git status, git add ., git commit -m "message", and git push—and never commit passwords or .env keys.',
      intro: 'Every student has saved messy folders like project_final_v3.zip. Professional engineers and high school CS applicants use Git and GitHub so they never lose working code, collaborate cleanly, and showcase live projects online.',
      sections: [
        {
          id: 'git-vs-github-commands',
          heading: '1. Git vs. GitHub & The 5 Commands You Use Every Day',
          paragraphs: [
            'Git runs locally on your computer tracking code history; GitHub is the cloud platform storing remote repositories and collaboration pull requests.',
            'Think of every Commit as a named video-game save checkpoint: you can roll back to any working state at any time.'
          ],
          table: {
            caption: 'Student Git Command Cheat Sheet',
            headers: ['Git Command', 'What It Does', 'When to Run'],
            rows: [
              ['git init', 'Turns current folder into a Git repo', 'Once at project start'],
              ['git status', 'Lists changed and staged files', 'Before every add/commit'],
              ['git add .', 'Stages all updates for snapshot', 'Right before committing'],
              ['git commit -m "Add navbar"', 'Saves permanent checkpoint', 'After finishing each small feature'],
              ['git push', 'Uploads commits to GitHub', 'To back up or deploy live']
            ]
          }
        },
        {
          id: 'gitignore-readme-secrets',
          heading: '2. .gitignore, README.md & Protecting Secrets',
          paragraphs: [
            'Include README.md (project summary, screenshots, run steps) and .gitignore (telling Git to ignore compiled binaries like *.exe, node_modules/, and private .env files).'
          ],
          callout: {
            title: 'Never Commit Passwords or API Keys',
            text: 'Even if you delete a key in a later commit, it remains visible inside public Git history. Always list .env inside .gitignore before your first commit.',
            variant: 'warning'
          }
        },
        {
          id: 'deploy-free-github-pages',
          heading: '3. Host Your Website Free with HTTPS on GitHub Pages',
          paragraphs: [
            'Publish any HTML5 + CSS + JS project live in two minutes:'
          ],
          numberedSteps: [
            'Push your code to a public repository with your entry file named index.html.',
            'Open Repository Settings → Pages.',
            'Under Branch, pick main and / (root), then click Save.',
            'Within ~60 seconds your site goes live at https://username.github.io/repo-name/!'
          ],
          codeBlock: {
            title: 'Quick Terminal Setup (Git Bash / VS Code)',
            language: 'bash',
            code: `git config --global user.name "Your Name"
git config --global user.email "you@example.com"

echo "*.exe" >> .gitignore
echo ".env" >> .gitignore

git init
git add .
git commit -m "Initial commit: portfolio website and C++ solutions"
git branch -M main
git remote add origin https://github.com/username/portfolio.git
git push -u origin main`,
            caption: 'Ignoring *.exe and .env keeps your student repository lightweight and secure.'
          }
        }
      ],
      checklistTitle: 'Pre-Push Student Checklist',
      checklist: [
        'Checked git status so no .exe binaries or .env secrets are staged.',
        'Wrote a descriptive commit message explaining what changed.',
        'Included a clear README.md overview.',
        'Named the homepage index.html (lowercase) for GitHub Pages.'
      ],
      faqs: [
        {
          question: 'What is the minimum age to create a GitHub account?',
          answer: 'Users must be at least 13 years old to create an individual GitHub account; younger learners can practice Git locally with parent or teacher guidance.'
        },
        {
          question: 'Public vs. Private repository—which should students choose?',
          answer: 'Use Public for open portfolio showcases and free GitHub Pages hosting; use Private for school drafts or private team work.'
        },
        {
          question: 'What is a Git Branch?',
          answer: 'A branch creates an isolated workspace (git checkout -b new-feature) so you can test changes safely without breaking your working main branch.'
        },
        {
          question: 'Why does a GitHub portfolio help students stand out?',
          answer: 'Three to five well-documented repositories prove hands-on coding skill far better than static PDF certificates alone.'
        }
      ],
      internalLinksTitle: 'Build Portfolio Projects on ArkyEdu',
      internalLinks: [
        {
          label: 'Digital Skills, AI Agents & Student Portfolios (2026–2030)',
          url: '/blog/en/digital-skills-ai-agents-rag-future-tech-careers-students-2026/',
          description: 'See what real projects build lasting technical portfolios.'
        },
        {
          label: 'CSS Flexbox, Grid & Responsive Web Design',
          url: '/blog/en/css-flexbox-grid-responsive-web-design-student-guide/',
          description: 'Build a responsive portfolio page ready for GitHub Pages.'
        },
        {
          label: 'Live Browser Sandbox (C++, Python 3 & HTML5)',
          url: '/sandbox/en/',
          targetView: 'sandbox',
          description: 'Test code snippets live before pushing to your repository.'
        },
        {
          label: 'JavaScript DOM & Browser Mini-Game Guide',
          url: '/blog/en/javascript-for-kids-dom-events-first-browser-game-guide/',
          description: 'Add interactive JavaScript games to your GitHub Pages portfolio.'
        }
      ]
    }
  },
  {
    id: 'esp32-wifi-mqtt-statie-meteo-iot-dht22-oled-dashboard-web',
    category: 'robotics-iot',
    gradeTagRo: 'Clasa a VIII-a · IoT Wi-Fi',
    gradeTagEn: 'Grade 8 · ESP32 Wi-Fi IoT',
    publishedAt: '2026-12-01',
    updatedAt: '2026-12-01',
    featured: false,
    ro: {
      slug: 'esp32-wifi-mqtt-statie-meteo-iot-dht22-oled-dashboard-web',
      title: 'ESP32 Wi-Fi, MQTT & Stație Meteo IoT: Senzor DHT22, Ecran OLED I2C & Server Web Local',
      metaTitle: 'ESP32 Wi-Fi, MQTT & Stație Meteo IoT cu DHT22 & OLED | ArkyEdu',
      metaDescription: 'Treci de la circuite offline la Internet of Things real cu ESP32: siguranță logică 3.3V, citire temperatură/umiditate DHT22, afișaj OLED SSD1306 I2C (0x3C), MQTT și cod Wi-Fi Web Server.',
      keywords: 'esp32 proiect statie meteo iot, senzor dht22 esp32 cod arduino, ecran oled ssd1306 i2c 0x3c esp32, ce este protocolul mqtt iot, esp32 3.3v vs 5v pini gpio, web server wifi esp32 json',
      breadcrumbLabel: 'ESP32 Wi-Fi, MQTT & Stație IoT',
      categoryLabel: 'Robotică & IoT',
      readTime: '13 min citire',
      tldrTitle: 'Răspuns Rapid (TL;DR)',
      tldr: 'ESP32 aduce Wi-Fi și Bluetooth integrate la preț de Arduino, transformând un circuit local într-un dispozitiv IoT adevărat. Regula critică: pinii GPIO ai ESP32 funcționează strict la 3.3V (NU aplica 5V pe intrări!), comunicația I2C pentru ecrane OLED SSD1306 folosește doar 2 fire (SDA = GPIO 21, SCL = GPIO 22, adresa 0x3C), iar pentru date live către telefon folosești fie un mini-server HTTP JSON pe ESP32, fie protocolul ușor MQTT (Publish/Subscribe).',
      intro: 'După ce ai stăpânit LED-urile și senzorii pe Arduino Uno prin cablu USB, următorul salt spectaculos la clubul de robotică este ca senzorii tăi să trimită temperatura, umiditatea sau alertele de gaz direct pe telefon prin Wi-Fi. Aici strălucește placa ESP32.',
      sections: [
        {
          id: 'regula-3v3-si-pinout-esp32',
          heading: '1. Siguranță Hardware ESP32: 3.3V pe GPIO, Pini Strapping & I2C (0x3C)',
          paragraphs: [
            'Spre deosebire de Arduino Uno (care lucrează la 5V), cipul ESP32 este proiectat la 3.3V! Alimentarea plăcii se poate face prin USB (5V către regulatorul de pe placă), dar orice semnal de intrare pe pinii GPIO (de la senzori de 5V sau divizoare) trebuie limitat la 3.3V.',
            'Pe magistrala I2C implicită a plăcilor ESP32 DevKit (30/38 pini), SDA este GPIO 21 și SCL este GPIO 22. Cu doar aceste două fire + alimentare 3.3V/GND controlezi simultan un ecran OLED SSD1306 (0x3C) și un senzor atmosferic BMP280 (0x76)!'
          ],
          table: {
            caption: 'Tabel de cablare Stație Meteo IoT pe ESP32 DevKit',
            headers: ['Componentă', 'Pin Componentă', 'Pin ESP32', 'Notă tehnică'],
            rows: [
              ['Senzor DHT22 / AM2302', 'VCC / DATA / GND', '3.3V / GPIO 4 / GND', 'Pune rezistor pull-up 10 kΩ între DATA și 3.3V (dacă nu e pe modul PCB)'],
              ['Ecran OLED 0.96" SSD1306', 'VCC / GND / SCL / SDA', '3.3V / GND / GPIO 22 / GPIO 21', 'Adresa I2C uzuală: 0x3C'],
              ['Wi-Fi & ADC Atenție', 'GPIO 32–39 (ADC1)', 'Folosește ADC1 când Wi-Fi e pornit!', 'ADC2 (GPIO 0, 2, 4, 12–15, 25–27) NU merge simultan cu Wi-Fi!']
            ]
          }
        },
        {
          id: 'http-server-local-vs-mqtt-iot',
          heading: '2. Cum trimiți datele pe telefon: Mini Web Server HTTP vs. Protocol MQTT',
          paragraphs: [
            'Ai două metode principale în IoT: 1) Server Web local pe ESP32 (accesibil în rețeaua de acasă la IP-ul plăcii, de ex. http://192.168.1.45/api — returnează JSON curat) sau 2) MQTT, un protocol extrem de ușor bazat pe un Broker central unde ESP32 publică mesaje pe un topic (Publish: casa/camera/temp) iar aplicația ta de telefon se abonează la acel topic (Subscribe).'
          ],
          bulletPoints: [
            'HTTP Web Server / JSON: zero servere externe necesare, ideal pentru demonstrații rapide la școală pe același router Wi-Fi.',
            'MQTT (QoS 0/1): consum minuscul de baterie și rețea, standardul industrial pentru sute de senzori Smart Home (Home Assistant).',
            'Nu uita: dacă pui parola Wi-Fi (SSID/PASS) în cod, nu o publica pe GitHub — folosește un fișier separat secrets.h trecut în .gitignore!'
          ]
        },
        {
          id: 'cod-esp32-statie-meteo-wifi-json',
          heading: '3. Cod Complet Arduino IDE pentru ESP32: Citire DHT22 + Server Web JSON',
          paragraphs: [
            'Acest sketch Arduino IDE conectează ESP32 la Wi-Fi și servește instantaneu temperatura și umiditatea în format JSON (plus pagină HTML auto-actualizabilă) fără delay-uri blocante:'
          ],
          codeBlock: {
            title: 'ESP32 Stație Meteo Wi-Fi & Endpoint JSON (/api)',
            language: 'cpp',
            code: `#include <WiFi.h>
#include <WebServer.h>
#include <DHT.h>

const char* SSID = "Nume_WiFi";
const char* PASS = "Parola_WiFi"; // Pastreaza in secrets.h!

#define DHTPIN 4
#define DHTTYPE DHT22
DHT dht(DHTPIN, DHTTYPE);
WebServer server(80);

float ultimaTemp = 0.0, ultimaUmid = 0.0;
unsigned long ultimulCitit = 0;

void handleJson() {
  String json = "{\\"tempC\\":" + String(ultimaTemp, 1) +
                ",\\"humidity\\":" + String(ultimaUmid, 1) + "}";
  server.send(200, "application/json", json);
}

void setup() {
  Serial.begin(115200);
  dht.begin();
  WiFi.begin(SSID, PASS);
  while (WiFi.status() != WL_CONNECTED) { delay(300); }
  Serial.println(WiFi.localIP());
  server.on("/api", handleJson);
  server.begin();
}

void loop() {
  server.handleClient();
  if (millis() - ultimulCitit >= 2500) { // Non-blocking la 2.5 secunde!
    ultimulCitit = millis();
    float t = dht.readTemperature();
    float h = dht.readHumidity();
    if (!isnan(t) && !isnan(h)) { ultimaTemp = t; ultimaUmid = h; }
  }
}`,
            caption: 'Folosirea millis() păstrează serverul Web receptiv non-stop în timp ce senzorul DHT22 se citește la 2.5 secunde.'
          },
          callout: {
            title: 'Capcana Pinilor ADC2 când folosești Wi-Fi pe ESP32',
            text: 'Dacă adaugi un senzor analogic (LDR sau MQ-2) pe un ESP32 cu Wi-Fi activ, leagă-l exclusiv pe pinii ADC1 (GPIO 32, 33, 34, 35, 36, 39). Citirea analogRead() pe pinii ADC2 eșuează cât timp modulul Wi-Fi este pornit!',
            variant: 'warning'
          }
        }
      ],
      checklistTitle: 'Checklist Stație Meteo IoT ESP32',
      checklist: [
        'Toți senzorii legați la pinii GPIO ai ESP32 funcționează la 3.3V (niciodată 5V direct pe GPIO!).',
        'Ecranul OLED I2C este cablat pe GPIO 21 (SDA) și GPIO 22 (SCL) la adresa 0x3C.',
        'Senzorii analogici cu Wi-Fi activ folosesc exclusiv pini ADC1 (GPIO 32–39).',
        'Citirea senzorului folosește millis(), nu delay(2500), ca serverul Wi-Fi să răspundă instant.'
      ],
      faqs: [
        {
          question: 'De ce nu pot folosi delay(2000) într-un Web Server ESP32?',
          answer: 'delay(2000) îngheață procesorul timp de 2 secunde și blochează server.handleClient(), făcând pagina web sau API-ul JSON să răspundă greu ori să dea timeout. Folosește millis().'
        },
        {
          question: 'Ce este un Broker MQTT și cum funcționează Publish/Subscribe?',
          answer: 'Brokerul (ex: Mosquitto sau HiveMQ) este un oficiu poștal central: ESP32 publică temperatura pe un canal („topic”) numit acasa/birou/temp, iar orice telefon abonat la acel canal primește automat valoarea nouă.'
        },
        {
          question: 'Cum aflu adresa I2C exactă a ecranului meu OLED dacă 0x3C nu merge?',
          answer: 'Rulezi un sketch simplu „I2C Scanner” care testează adresele 1..127 în câteva milisecunde și afișează în Serial Monitor adresa găsită (uzual 0x3C sau 0x3D).'
        },
        {
          question: 'Ce înseamnă mesajul „isnan(t)” în codul pentru senzorul DHT22?',
          answer: 'isnan() verifică „Is Not A Number” — adică dacă senzorul a returnat o eroare de citire (fir slăbit sau citire prea rapidă sub 2 secunde), ignorăm valoarea coruptă în loc să stricăm datele JSON.'
        }
      ],
      internalLinksTitle: 'Exersează IoT & Smart City pe ArkyEdu',
      internalLinks: [
        {
          label: 'ArkyEdu Smart City: Simulator IoT în Browser',
          url: '/oras/',
          targetView: 'city',
          description: 'Simulează senzori, alarme și automatizări Smart City live.'
        },
        {
          label: 'Arduino Uno vs. ESP32 vs. Micro:bit + 7 Greșeli Breadboard',
          url: '/blog/robotica-iot-arduino-uno-vs-esp32-microbit-pwm-i2c-proiecte/',
          description: 'Comparație detaliată între plăcile de robotică.'
        },
        {
          label: 'Proiect Integrator Smart Home IoT (Clasa VIII)',
          url: '/cursuri/g8_robot_b/',
          missionId: 'g8_robot_b',
          description: 'Lecția finală cu senzori, actuatori și logică de automatizare.'
        },
        {
          label: 'Fișă Proiect Arduino Smart City & millis() (100p)',
          url: '/fise/fisa-proiect-clasa-8-arduino-uno-smart-city-senzori-ohm-millis/',
          targetView: 'fise',
          description: 'Pregătește documentația și schema electrică după barem.'
        }
      ]
    },
    en: {
      slug: 'esp32-wifi-mqtt-iot-weather-station-dht22-oled-guide',
      title: 'ESP32 Wi-Fi, MQTT & IoT Weather Station: DHT22 Sensor, I2C OLED & Local JSON Server',
      metaTitle: 'ESP32 Wi-Fi, MQTT & IoT Weather Station Guide | ArkyEdu',
      metaDescription: 'Move from offline circuits to real Wi-Fi IoT with ESP32: 3.3V GPIO safety, DHT22 sensor wiring, SSD1306 I2C OLED (0x3C), ADC1 vs ADC2 Wi-Fi trap, MQTT, and non-blocking JSON server code.',
      keywords: 'esp32 wifi weather station dht22 tutorial, esp32 oled ssd1306 i2c 0x3c, what is mqtt publish subscribe iot, esp32 adc2 wifi conflict, esp32 3.3v gpio safety, esp32 json web server millis',
      breadcrumbLabel: 'ESP32 Wi-Fi, MQTT & Weather IoT',
      categoryLabel: 'Robotics & IoT',
      readTime: '13 min read',
      tldrTitle: 'Quick Answer (TL;DR)',
      tldr: 'ESP32 adds built-in Wi-Fi and Bluetooth onto an Arduino-compatible microcontroller. Follow three rules: keep GPIO inputs strictly at 3.3V (never feed 5V!), wire I2C OLED displays to SDA = GPIO 21 / SCL = GPIO 22 (address 0x3C), and put analog sensors on ADC1 pins (GPIO 32–39) because ADC2 fails whenever Wi-Fi is active. Serve data via non-blocking millis() HTTP JSON or lightweight MQTT pub/sub.',
      intro: 'Once blinking LEDs and ultrasonic bots click on Arduino Uno, sending live temperature and humidity to your phone over Wi-Fi is the next milestone. Here is how to build an ESP32 IoT station cleanly without frying pins or hitting Wi-Fi/ADC conflicts.',
      sections: [
        {
          id: 'esp32-3v3-i2c-adc1-rules',
          heading: '1. Hardware Rules: 3.3V Logic, I2C OLED (0x3C) & The ADC1/Wi-Fi Trap',
          paragraphs: [
            'Unlike 5V Arduino Uno boards, ESP32 GPIO pins run strictly at 3.3V. USB powers the onboard voltage regulator, yet external 5V signals must be stepped down before reaching GPIO pins.',
            'Default I2C pins on standard ESP32 DevKit boards are GPIO 21 (SDA) and GPIO 22 (SCL)—enough to drive an SSD1306 OLED (0x3C) and atmospheric sensors on the same two wires.'
          ],
          table: {
            caption: 'ESP32 Weather Station Wiring Reference',
            headers: ['Component', 'Module Pins', 'ESP32 Pins', 'Key Note'],
            rows: [
              ['DHT22 / AM2302 Sensor', 'VCC / DATA / GND', '3.3V / GPIO 4 / GND', 'Needs 10 kΩ pull-up if using bare 4-pin sensor'],
              ['0.96" OLED SSD1306', 'VCC / GND / SCL / SDA', '3.3V / GND / GPIO 22 / GPIO 21', 'Standard I2C address: 0x3C'],
              ['Analog Sensors + Wi-Fi', 'Signal Out', 'ADC1 Only (GPIO 32–39)', 'ADC2 pins stop reading once Wi-Fi starts!']
            ]
          }
        },
        {
          id: 'http-json-vs-mqtt',
          heading: '2. HTTP Local JSON Server vs. MQTT Publish/Subscribe',
          paragraphs: [
            'Expose local readings directly at http://<esp-ip>/api in JSON format for classroom demos, or publish readings to an MQTT Broker topic like home/room/temp so phones and Home Assistant dashboards subscribe efficiently over minimal bandwidth.'
          ],
          bulletPoints: [
            'HTTP JSON Server: zero external cloud setup on the same local Wi-Fi.',
            'MQTT Pub/Sub: ultra-lightweight standard for battery-powered smart home sensors.',
            'Never push Wi-Fi SSIDs/passwords to public GitHub—isolate them inside an ignored secrets.h file.'
          ]
        },
        {
          id: 'esp32-dht22-webserver-code',
          heading: '3. Non-Blocking ESP32 Code: DHT22 + Local JSON API',
          paragraphs: [
            'Using millis() instead of delay(2500) keeps the HTTP server responsive while sampling the DHT22 cleanly every 2.5 seconds:'
          ],
          codeBlock: {
            title: 'ESP32 Wi-Fi Weather Station & JSON Endpoint (/api)',
            language: 'cpp',
            code: `#include <WiFi.h>
#include <WebServer.h>
#include <DHT.h>

const char* SSID = "Your_WiFi";
const char* PASS = "Your_Password"; // Keep in secrets.h!

#define DHTPIN 4
#define DHTTYPE DHT22
DHT dht(DHTPIN, DHTTYPE);
WebServer server(80);

float lastTemp = 0.0, lastHum = 0.0;
unsigned long lastRead = 0;

void handleJson() {
  String json = "{\\"tempC\\":" + String(lastTemp, 1) +
                ",\\"humidity\\":" + String(lastHum, 1) + "}";
  server.send(200, "application/json", json);
}

void setup() {
  Serial.begin(115200);
  dht.begin();
  WiFi.begin(SSID, PASS);
  while (WiFi.status() != WL_CONNECTED) { delay(300); }
  Serial.println(WiFi.localIP());
  server.on("/api", handleJson);
  server.begin();
}

void loop() {
  server.handleClient();
  if (millis() - lastRead >= 2500) { // Non-blocking 2.5s interval
    lastRead = millis();
    float t = dht.readTemperature();
    float h = dht.readHumidity();
    if (!isnan(t) && !isnan(h)) { lastTemp = t; lastHum = h; }
  }
}`,
            caption: 'isnan() guards against occasional bad sensor frames without breaking valid JSON responses.'
          },
          callout: {
            title: 'Avoid ADC2 Pins Whenever Wi-Fi Is On',
            text: 'Wire analog gas, light, or soil sensors strictly to ADC1 pins (GPIO 32–39) on ESP32—ADC2 shares hardware with the Wi-Fi radio!',
            variant: 'warning'
          }
        }
      ],
      checklistTitle: 'ESP32 IoT Safety & Wiring Checklist',
      checklist: [
        'All sensor logic signals connected to ESP32 GPIO stay at 3.3V max.',
        'I2C OLED wired to GPIO 21 (SDA) and GPIO 22 (SCL) using address 0x3C.',
        'Analog inputs assigned solely to ADC1 pins (GPIO 32–39) alongside Wi-Fi.',
        'Sensor polling driven by millis() so web/MQTT handlers never freeze.'
      ],
      faqs: [
        {
          question: 'Why shouldn’t I put delay(2500) inside an ESP32 web server loop?',
          answer: 'delay() halts incoming network packet handling via server.handleClient(), causing browser timeouts. millis() samples asynchronously without blocking.'
        },
        {
          question: 'How does an MQTT Broker work in plain English?',
          answer: 'An MQTT Broker acts like a live post office: your ESP32 publishes temperature values to a topic channel, and any subscribed phone or dashboard receives updates instantly.'
        },
        {
          question: 'How do I verify my I2C OLED address if 0x3C doesn’t respond?',
          answer: 'Run a 15-line I2C Scanner sketch that pings addresses 1–127 and prints the active address (usually 0x3C or 0x3D) to Serial Monitor.'
        },
        {
          question: 'Why check !isnan(t) on DHT22 readings?',
          answer: 'isnan stands for "Is Not A Number"—discarding occasional sensor read glitches instead of corrupting your JSON output.'
        }
      ],
      internalLinksTitle: 'Explore IoT & Smart City on ArkyEdu',
      internalLinks: [
        {
          label: 'ArkyEdu Smart City: Browser IoT Simulator',
          url: '/oras/en/',
          targetView: 'city',
          description: 'Simulate ultrasonic, gas, and PWM lighting sensors live.'
        },
        {
          label: 'Arduino Uno vs. ESP32 vs. Micro:bit Guide',
          url: '/blog/en/robotics-iot-arduino-uno-vs-esp32-microbit-pwm-i2c-projects/',
          description: 'Compare microcontrollers and avoid 7 common breadboard errors.'
        },
        {
          label: 'Smart City Arduino Project Worksheet (100pt Rubric)',
          url: '/fise/en/grade-8-arduino-uno-smart-city-iot-sensors-ohms-millis-project/',
          targetView: 'fise',
          description: 'Printable IoT project challenge with Ohm’s Law and millis() rubric.'
        },
        {
          label: 'Git & GitHub Student Guide',
          url: '/blog/en/git-github-for-students-commits-branches-github-pages-guide/',
          description: 'Version-control your IoT firmware safely with .gitignore.'
        }
      ]
    }
  },
  {
    id: 'ghid-admitere-liceu-informatica-olimpiada-oji-tic-plan-pregatire-gimnaziu',
    category: 'parents-teachers',
    gradeTagRo: 'Clasele V–VIII · OJI & Admitere',
    gradeTagEn: 'Grades 5–8 · Olympiad Roadmap',
    publishedAt: '2026-12-01',
    updatedAt: '2026-12-01',
    featured: true,
    ro: {
      slug: 'ghid-admitere-liceu-informatica-olimpiada-oji-tic-plan-pregatire-gimnaziu',
      title: 'Ghid Admitere Liceu Mate-Info, Olimpiada OJI & Olimpiada TIC (Clasele V–VIII): Plan de Pregătire pe Luni',
      metaTitle: 'Admitere Liceu Informatică, OJI & Olimpiada TIC (Plan V–VIII) | ArkyEdu',
      metaDescription: 'Cum pregătești eficient Olimpiada de Informatică (OJI), Olimpiada TIC și admiterea la liceu Matematică-Informatică din clasa a V-a până în a VIII-a: diferența OJI vs OTIC, rutină săptămânală și resurse 0 lei.',
      keywords: 'pregatire olimpiada informatica gimnaziu oji, diferenta olimpiada tic vs oji, admitere liceu mate info informatica, plan pregatire informatica clasa 7 8, pbinfo vs arkyedu algoritmi, programa oji gimnaziu c++',
      breadcrumbLabel: 'Plan Admitere Mate-Info & OJI / TIC',
      categoryLabel: 'Ghid Părinți & Profesori',
      readTime: '13 min citire',
      tldrTitle: 'Răspuns Rapid (TL;DR)',
      tldr: 'Admiterea la liceele de top de Matematică-Informatică se face pe baza Evaluării Naționale (Română + Matematică), iar performanța la Informatică îți oferă un avantaj uriaș pentru clasele intensive/Olimpiadă și bacalaureat: 1) Olimpiada de Informatică (OJI) testează strict algoritmică în C++ (cifre, vectori, matrici, căutare binară), în timp ce 2) Olimpiada de TIC testează practic Microsoft Word, Excel, PowerPoint și HTML/CSS. Cu 3 ore/săptămână structurate corect pe ArkyEdu + Sandbox C++, orice elev motivat din V–VIII progresează fără meditații scumpe.',
      intro: 'Mulți părinți și elevi confundă Olimpiada de TIC cu Olimpiada de Informatică (OJI) sau cred că admiterea la un liceu de Matematică-Informatică are probă de programare obligatorie în toată țara. Hai să clarificăm exact regulile sistemului românesc și să construim un plan realist de pregătire din clasa a V-a până în clasa a VIII-a.',
      sections: [
        {
          id: 'diferenta-oji-vs-olimpiada-tic-vs-admitere',
          heading: '1. OJI (Informatică) vs. Olimpiada de TIC vs. Admitere Liceu Mate-Info',
          paragraphs: [
            'Înțelegerea diferenței dintre cele trei trasee te scutește de luni întregi de pregătire greșită:'
          ],
          table: {
            caption: 'Cele 3 direcții majore în Informatică & TIC la Gimnaziu',
            headers: ['Competiție / Etapă', 'Ce se evaluează concret', 'Limbaj / Unelte oficiale', 'Clase eligibile'],
            rows: [
              ['Evaluare Națională & Admitere Liceu', 'Notele la Română & Matematică (plus probă intensivă acolo unde școala organizează teste de departajare/transfer)', 'Matematică logică + baze TIC / C++ pentru testele de nivel liceu intensiv', 'Clasa a VIII-a'],
              ['Olimpiada de Informatică (OJI / ONI)', '2–3 probleme pure de algoritmică cu testare automată pe cazuri limită', 'Strict C / C++ (Code::Blocks / GCC)', 'Clasele V, VI, VII, VIII'],
              ['Olimpiada Națională de TIC (OTIC)', 'Probe practice cronometrate pe calculator (tehnoredactare, foi de calcul, prezentări, web)', 'MS Word, Excel, PowerPoint, HTML5/CSS', 'Clasele V–VIII (secțiuni gimnaziu/liceu)']
            ]
          }
        },
        {
          id: 'plan-pregatire-pe-clase-si-luni',
          heading: '2. Planul Săptămânal Realist (3 Ore / Săptămână fără Burnout)',
          paragraphs: [
            'Nu ai nevoie de 4 ore pe zi ca să ajungi la etapa județeană sau să intri pregătit în clasa a IX-a Mate-Info. Secretul este consecvența săptămânală de 3×60 minute:'
          ],
          numberedSteps: [
            'Clasele V–VI (Fundația Logică): 1 oră Scratch/algoritmi logici + 1 oră birotică practică (Word cu diacritice, PowerPoint 6×6, sistem binar) + 1 oră Arena Arcade & Fișe ArkyEdu.',
            'Clasa a VII-a (Start C++ Serios): Octombrie–Decembrie: operatori (/, %), if/else, bucle while/for și algoritmi pe cifre; Ianuarie–Martie: fișe OJI + depanare pas cu pas în Visual Trace + primalitate O(√n) și Fibonacci.',
            'Clasa a VIII-a (Performanță & Echilibru Evaluare Națională): Septembrie–Februarie: vectori 1D, vectori de frecvență, sortări și căutare binară O(log n) + matrici 2D + Excel/HTML5 pentru școală; Martie–Iunie: scazi treptat volumul de algoritmică la 1 oră/săptămână pentru menținere și prioritizezi Evaluarea Națională la Matematică & Română!'
          ]
        },
        {
          id: 'strategia-de-concurs-in-sala',
          heading: '3. Tactica de 100 de Puncte în Ziua Concursului OJI / OTIC',
          paragraphs: [
            'Mulți elevi buni pierd puncte nu pentru că nu știu problema, ci din greșeli tactice în sala de concurs:'
          ],
          bulletPoints: [
            'Citește restricțiile N și valorile din enunț ÎNAINTE de a declara tipul variabilelor: dacă rezultatul trece de 2 miliarde (2×10^9), folosește obligatoriu long long în loc de int!',
            'Ia întâi punctele parțiale garantate (30–40p): dacă nu găsești imediat soluția optimă O(N log N), scrie o soluție curată O(N²) pentru cazurile mici înainte să încerci optimizarea.',
            'Testează cazurile de margine (N = 0, N = 1, toate numerele egale, numere negative) și verifică numele fișierelor de intrare/ieșire (ex: problema.in / problema.out vs cin/cout).'
          ],
          callout: {
            title: 'Echilibrul Nr. 1 pentru Clasa a VIII-a',
            text: 'În România, media de intrare la liceele de informatică se bazează pe Evaluarea Națională (Română și Matematică). Folosește algoritmica C++ ca antrenament al gândirii matematice până în februarie, apoi păstrează timpul optim pentru simulările de Evaluare Națională.',
            variant: 'tip'
          }
        }
      ],
      checklistTitle: 'Checklist Pregătire OJI, OTIC & Liceu Mate-Info',
      checklist: [
        'Am verificat diferența între OJI (algoritmică C++) și OTIC (Word/Excel/PPT/HTML).',
        'Exersez regulat în Arena Olimpiadă (12 probleme) și cu Debugger-ul Visual Trace pe ArkyEdu.',
        'Verific întotdeauna restricțiile de memorie, timp și tipul long long înainte de submisie.',
        'Păstrez un program echilibrat cu Evaluarea Națională în clasa a VIII-a.'
      ],
      faqs: [
        {
          question: 'Se dă examen de Informatică la admiterea la liceu Mate-Info în clasa a IX-a?',
          answer: 'Admiterea națională la liceu se face computerizat pe baza mediei de la Evaluarea Națională (Limba Română și Matematică). Totuși, pregătirea solidă în C++, Excel și HTML5 din clasele VII–VIII te poziționează în top încă din prima zi de liceu și la concursurile/olimpiadele de profil.'
        },
        {
          question: 'Ce limbaj de programare este acceptat la Olimpiada de Informatică (OJI) în România?',
          answer: 'Pentru clasele V–XII în România, limbajul oficial de concurs la OJI/ONI este C++ (sau C). Scratch, Python și pseudocodul nu sunt acceptate pe evaluatoarele oficiale OJI.'
        },
        {
          question: 'Cum combină ArkyEdu pregătirea gratuită pentru OJI cu materia de la clasă?',
          answer: 'ArkyEdu oferă toate cele 40 de module ale programei V–VIII, Sandbox C++17 în browser cu Visual Trace pas-cu-pas, Arena Olimpiadă cu 12 probleme cu teste ascunse și 16 fișe tipăribile cu barem 100p — complet gratuit.'
        },
        {
          question: 'Este târziu dacă un elev începe serios C++ abia în clasa a VII-a?',
          answer: 'Deloc! Clasa a VII-a este exact momentul în care programa națională introduce limbajul C++. Cu 2–3 ore constante pe săptămână, elevul poate stăpâni complet materia de gimnaziu până la finalul clasei a VIII-a.'
        }
      ],
      internalLinksTitle: 'Resurse Gratuite OJI, OTIC & Admitere pe ArkyEdu',
      internalLinks: [
        {
          label: 'Arena Olimpiadă C++ (12 Probleme cu Evaluator Automat)',
          url: '/sandbox/?tab=olympiad',
          targetView: 'sandbox',
          description: 'Rezolvă probleme de concurs direct în browser fără instalare.'
        },
        {
          label: 'Laborator Vizual Algoritmi & Sortări C++',
          url: '/laborator-algoritmi/',
          targetView: 'algolab',
          description: 'Vizualizează sortările, căutarea binară și arhitectura CPU.'
        },
        {
          label: 'Teză Admitere Mate-Info C++: Vectori, Sortare & Căutare Binară',
          url: '/fise/subiect-teza-admitere-mate-info-cpp-clasa-8-vectori-sortare-cautare-binara/',
          targetView: 'fise',
          description: 'Subiect complet cu barem oficial de 100 puncte.'
        },
        {
          label: 'Fișă OJI Clasa VII: Bucle while, Oglindit, Palindrom & Prim',
          url: '/fise/fisa-oji-clasa-7-cpp-bucle-while-oglindit-palindrom-numar-prim/',
          targetView: 'fise',
          description: 'Antrenează algoritmii clasici de olimpiadă cu Visual Trace.'
        }
      ]
    },
    en: {
      slug: 'middle-school-cs-olympiad-high-school-admissions-study-roadmap',
      title: 'Middle School CS Olympiad (OJI / OTIC) & High School Math-CS Prep: Month-by-Month Roadmap',
      metaTitle: 'Middle School CS Olympiad & High School Prep Roadmap | ArkyEdu',
      metaDescription: 'Structured study plan for Grades 5–8 coding olympiads and top CS high school tracks: competitive C++ vs practical ICT olympiad, 3-hour weekly routine, contest strategy, and free browser labs.',
      keywords: 'middle school coding olympiad prep roadmap, competitive programming c++ grades 5-8, ict vs computer science olympiad, study plan coding teens without burnout, free c++ contest simulator',
      breadcrumbLabel: 'CS Olympiad & HS Prep Roadmap',
      categoryLabel: 'Parents & Teachers',
      readTime: '13 min read',
      tldrTitle: 'Quick Answer (TL;DR)',
      tldr: 'Don’t confuse the two main middle-school competitions: Algorithmic Olympiads (OJI) test strict C++ problem solving (loops, arrays, 2D grids, binary search), while Practical ICT Olympiads (OTIC) test Word, Excel, PowerPoint, and HTML/CSS. A focused 3 hours/week routine on ArkyEdu’s Sandbox, Visual Trace, and 100-pt worksheets builds steady mastery without burning out before national Grade 8 exams.',
      intro: 'Students and parents often scramble in Grade 8 trying to learn competitive C++ overnight—or confuse office-skills ICT contests with pure algorithms. Here is a calm, realistic roadmap from Grade 5 through Grade 8.',
      sections: [
        {
          id: 'three-middle-school-tracks',
          heading: '1. Understanding the 3 Middle-School CS & ICT Tracks',
          paragraphs: [
            'Clarity prevents wasted effort:'
          ],
          table: {
            caption: 'Middle School Tech Tracks Compared',
            headers: ['Track', 'Core Assessment', 'Primary Tools / Languages', 'Grades'],
            rows: [
              ['National HS Admissions', 'Math & Language exam scores (plus optional intensive CS placement in select schools)', 'Strong math logic + foundational C++/ICT', 'Grade 8'],
              ['Coding Olympiad (OJI / USACO style)', '2–3 timed algorithmic tasks graded on hidden test suites', 'Strict C / C++', 'Grades 5–8'],
              ['Practical ICT Olympiad (OTIC)', 'Hands-on timed document, spreadsheet, deck & web build', 'Word, Excel, PowerPoint, HTML5/CSS', 'Grades 5–8']
            ]
          }
        },
        {
          id: 'weekly-3-hour-study-plan',
          heading: '2. The Sustainable 3-Hour Weekly Routine (Grades 5–8)',
          paragraphs: [
            'Consistency beats cramming:'
          ],
          numberedSteps: [
            'Grades 5–6 (Logic Foundation): 1 hr Scratch coordinates/loops + 1 hr clean Office/Binary fundamentals + 1 hr Arcade & printable quizzes.',
            'Grade 7 (C++ Transition): Fall: modulo/integer division, if/else, while/for digit loops; Spring: Visual Trace debugging, O(√n) primes, and Grade 7 olympiad sheets.',
            'Grade 8 (Peak & Exam Balance): Sep–Feb: 1D frequency arrays, sorting, binary search O(log n), 2D grids, and Excel/HTML; Mar–Jun: drop coding volume to 1 hr/week maintenance while prioritizing core Grade 8 graduation exams.'
          ]
        },
        {
          id: 'contest-day-100pt-tactics',
          heading: '3. Contest-Day Tactics That Save 30+ Points',
          paragraphs: [
            'Technical mistakes lose more medals than missing ideas:'
          ],
          bulletPoints: [
            'Read input bounds N first: whenever values or products exceed 2×10^9, switch immediately from int to long long.',
            'Lock in partial subtasks (30–40 pts) with a clean brute-force loop before attempting tricky optimizations.',
            'Test edge cases (N = 0, N = 1, duplicates, max constraints) and double-check file I/O names if required.'
          ],
          callout: {
            title: 'Protect Core School Exam Time in Grade 8',
            text: 'Maintain balance in spring of Grade 8: early fall/winter algorithmic practice sharpens math speed, leaving spring free for final national exam mock tests.',
            variant: 'tip'
          }
        }
      ],
      checklistTitle: 'Olympiad & High School Prep Checklist',
      checklist: [
        'Matched practice tools to goal (C++ for algorithmic contests vs Office/HTML for ICT contests).',
        'Completed all 12 browser Olympiad Arena problems with hidden test checks.',
        'Checked int vs long long integer overflow limits on every problem.',
        'Scheduled balanced weekly breaks alongside core Grade 8 math study.'
      ],
      faqs: [
        {
          question: 'Which programming language do middle school algorithmic olympiads use?',
          answer: 'National Romanian olympiads (OJI/ONI) require C++ (or C). Python and Scratch are wonderful for learning fundamentals and international events, though C++ remains mandatory for local competitive tracks.'
        },
        {
          question: 'Is Grade 7 too late to start learning C++ seriously?',
          answer: 'Not at all! Grade 7 is literally when the national curriculum introduces C++. With 2–3 focused hours a week, students catch up completely before high school.'
        },
        {
          question: 'How does ArkyEdu support Olympiad and ICT exam prep for free?',
          answer: 'ArkyEdu combines 40 curriculum modules, a browser C++17 Sandbox with step-by-step Visual Trace, a 12-problem Olympiad Arena, and 16 printable 100-point rubric worksheets—all 100% free.'
        },
        {
          question: 'What math topics help most in middle school coding contests?',
          answer: 'Divisibility, prime factorization, modulo arithmetic, coordinate geometry, combinatorics, and inequalities directly unlock C++ loops and binary search.'
        }
      ],
      internalLinksTitle: 'Train Free for Olympiads & High School on ArkyEdu',
      internalLinks: [
        {
          label: 'Olympiad Coding Arena (12 Automated Problems)',
          url: '/sandbox/en/?tab=olympiad',
          targetView: 'sandbox',
          description: 'Test C++ solutions on timed hidden test cases right in your browser.'
        },
        {
          label: 'Visual Algorithms & Von Neumann CPU Lab',
          url: '/laborator-algoritmi/en/',
          targetView: 'algolab',
          description: 'See sorting algorithms and binary search step by step.'
        },
        {
          label: 'Grade 8 C++ Arrays, Sorting & Binary Search Exam',
          url: '/fise/en/grade-8-cpp-high-school-prep-arrays-sorting-binary-search-exam/',
          targetView: 'fise',
          description: 'Full mock exam with printable 100-point grading rubric.'
        },
        {
          label: 'C++ Strings, 2D Matrices & Recursion Guide',
          url: '/blog/en/cpp-strings-2d-matrices-recursion-middle-school-guide/',
          description: 'Master diagonals, direction arrays, and fast exponentiation.'
        }
      ]
    }
  }
];
