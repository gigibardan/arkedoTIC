import { BlogArticle } from './types';

export const BLOG_BATCH_8: BlogArticle[] = [
  {
    id: 'siruri-caractere-matrici-recursivitate-cpp-oji-gimnaziu',
    category: 'cpp-algorithms',
    gradeTagRo: 'Clasele VII–VIII · OJI',
    gradeTagEn: 'Grades 7–8 · Contest Prep',
    publishedAt: '2026-11-28',
    updatedAt: '2026-11-28',
    featured: true,
    ro: {
      slug: 'siruri-caractere-matrici-recursivitate-cpp-oji-gimnaziu',
      title: 'Șiruri de Caractere, Matrici 2D și Recursivitate în C++ (Clasele VII–VIII & OJI)',
      metaTitle: 'Șiruri de Caractere, Matrici 2D & Recursivitate C++ (OJI) | ArkyEdu',
      metaDescription: 'Ghid complet C++ pentru gimnaziu și OJI: cin.getline vs cin, char vs std::string, diagonale și vecini în matrici 2D, plus recursivitate fără Stack Overflow.',
      keywords: 'siruri de caractere c++ clasa 8, cin getline c++, matrici 2d diagonala principala secundara c++, vecini matrice c++, recursivitate c++ gimnaziu oji, probleme pbinfo siruri matrici',
      breadcrumbLabel: 'C++: Șiruri, Matrici 2D & Recursivitate',
      categoryLabel: 'C++ & Algoritmi',
      readTime: '14 min citire',
      tldrTitle: 'Răspuns Rapid (TL;DR)',
      tldr: 'În C++ de gimnaziu și OJI, cele 3 praguri majore după vectori sunt șirurile de caractere (atenție la bufferul rămas după cin >> n înainte de cin.getline!), matricile 2D (indexate de la 0 cu diagonala principală i == j și secundară i + j == n - 1, sau de la 1 cu i + j == n + 1) și recursivitatea (unde lipsa cazului de bază produce Stack Overflow instantaneu).',
      intro: 'După ce ai stăpânit buclele și vectorii unidimensionali, adevăratele subiecte de olimpiadă, admitere la liceu de informatică și evaluări avansate combină texte (șiruri de caractere), tabele bidimensionale (matrici) și funcții care se apelează singure (recursivitate). Acest ghid îți arată exact formulele și capcanele care scad punctele în concursuri.',
      sections: [
        {
          id: 'siruri-caractere-cin-getline-vs-string',
          heading: '1. Șiruri de caractere (char s[] vs std::string) și capcana cin.getline()',
          paragraphs: [
            'Operatorul cin >> s se oprește la primul spațiu! Dacă trebuie să citești o propoziție întreagă (de exemplu "Ana are mere"), ai nevoie de cin.getline(s, 256) pentru tablouri char sau getline(cin, str) pentru std::string.',
            'Capcana clasică de nota 4: dacă înainte de cin.getline() ai citit un număr cu cin >> n;, tasta Enter (\\n) rămâne în buffer și cin.getline() citește un șir gol! Soluția obligatorie este cin.ignore(); (sau cin.get();) imediat după citirea numărului.'
          ],
          table: {
            caption: 'Operații esențiale pe șiruri de caractere în C++ (char vs std::string)',
            headers: ['Operație', 'Pe char s[256] (<cstring>)', 'Pe std::string (<string>)', 'Observație importantă'],
            rows: [
              ['Citire linie cu spații', 'cin.getline(s, 256);', 'getline(cin, s);', 'Folosește cin.ignore() după cin >> n'],
              ['Lungime șir', 'strlen(s)', 's.length() sau s.size()', 'Nu pune strlen(s) în condiția for (este O(N) la fiecare pas!)'],
              ['Comparare alfabetică', 'strcmp(a, b) == 0', 'a == b / a < b', 'Nu compara char a[] == b[] cu == (compară adrese!)'],
              ['Copiere & Concatenare', 'strcpy(a, b); strcat(a, b);', 'a = b; a += b;', 'std::string previne depășirea memoriei (buffer overflow)']
            ]
          }
        },
        {
          id: 'matrici-2d-diagonale-si-vecini',
          heading: '2. Matrici 2D (a[i][j]): Diagonale, Zone și Vectori de Direcție',
          paragraphs: [
            'O matrice pătratică de dimensiune n × n are două diagonale fundamentale. Atenție maximă la indexare: la școală și pe PbInfo se folosește des indexarea de la 1 (1..n), pe când în C++ standard și la concursuri internaționale se folosește indexarea de la 0 (0..n-1).',
            'Pentru parcurgerea celor 4 vecini ai celulei (i, j) (Nord, Est, Sud, Vest) în algoritmi tip Lee / Fill pe matrice, nu scrie 4 blocuri if repetate: folosește vectorii de direcție di[] = {-1, 0, 1, 0} și dj[] = {0, 1, 0, -1}!'
          ],
          table: {
            caption: 'Formule de aur pentru matrici pătratice (indexare 0..n-1 vs 1..n)',
            headers: ['Zonă în matricea n × n', 'Indexare de la 0 (0..n-1)', 'Indexare de la 1 (1..n)'],
            rows: [
              ['Diagonala principală', 'i == j', 'i == j'],
              ['Deasupra diagonalei principale', 'i < j', 'i < j'],
              ['Sub diagonala principală', 'i > j', 'i > j'],
              ['Diagonala secundară', 'i + j == n - 1', 'i + j == n + 1'],
              ['Deasupra diagonalei secundare', 'i + j < n - 1', 'i + j < n + 1'],
              ['Sub diagonala secundară', 'i + j > n - 1', 'i + j > n + 1']
            ]
          }
        },
        {
          id: 'recursivitate-si-cod-cpp-complet',
          heading: '3. Recursivitate fără Stack Overflow: Cazul de bază și Exponențierea Rapidă',
          paragraphs: [
            'O funcție recursivă este ca un set de păpuși rusești (Matrioșka): fiecare apel rezolvă o versiune mai mică a aceleiași probleme până atinge cazul de bază (condiția de oprire). Fără un if de oprire corect, stiva de apeluri (Call Stack) se umple în câteva milisecunde și programul se prăbușește cu Stack Overflow.',
            'Mai jos ai un program complet și testabil care combină verificarea palindromului pe șir, suma marginii unei matrice și exponențierea rapidă recursivă în O(log b):'
          ],
          codeBlock: {
            title: 'Exemplu complet C++17: Palindrom, Matrice 2D & Putere Rapidă Recursivă',
            language: 'cpp',
            code: `#include <iostream>
#include <string>
using namespace std;

// 1. Recursivitate: ridicare la putere rapida a^b in O(log b)
long long putere(long long a, long long b) {
    if (b == 0) return 1;            // Cazul de baza obligatoriu!
    long long half = putere(a, b / 2);
    if (b % 2 == 0) return half * half;
    return a * half * half;
}

// 2. Verificare palindrom pe std::string
bool estePalindrom(const string& s) {
    int st = 0, dr = (int)s.size() - 1;
    while (st < dr) {
        if (s[st] != s[dr]) return false;
        st++; dr--;
    }
    return true;
}

int main() {
    cout << "2^10 = " << putere(2, 10) << "\\n";
    string cuvant = "capac";
    cout << cuvant << " palindrom? " << (estePalindrom(cuvant) ? "DA" : "NU") << "\\n";

    // 3. Matrice 3x3 (indexare 0..2): suma pe diagonala secundara (i + j == n - 1)
    int n = 3;
    int a[3][3] = {{1, 2, 10}, {4, 20, 6}, {30, 8, 9}};
    int sumaSec = 0;
    for (int i = 0; i < n; i++) {
        sumaSec += a[i][n - 1 - i]; // O(N) in loc de O(N^2)!
    }
    cout << "Suma diag secundara: " << sumaSec << "\\n";
    return 0;
}`,
            caption: 'Truc OJI: parcurgerea diagonalei cu un singur for (a[i][n-1-i]) reduce complexitatea de la O(N²) la O(N)!'
          },
          callout: {
            title: 'De ce nu se face Fibonacci recursiv naiv?',
            text: 'Apelul naiv fib(n) = fib(n-1) + fib(n-2) recalculează aceleași valori de milioane de ori (complexitate O(2^n)) și ia Time Limit Exceeded chiar și la n = 45! Folosește varianta iterativă O(n) sau memoizarea.',
            variant: 'warning'
          }
        }
      ],
      checklistTitle: 'Checklist C++ înainte de a trimite soluția la test sau OJI',
      checklist: [
        'Am pus cin.ignore() după citirea unui număr dacă urmează cin.getline() / getline()?',
        'Am scos strlen(s) din condiția buclei for (ex: int len = strlen(s);) ca să evit O(N²)?',
        'Am verificat dacă problema indexează matricea de la 0 (n - 1) sau de la 1 (n + 1)?',
        'Funcția mea recursivă are un caz de bază (if de oprire) atins garantat la fiecare apel?',
        'Am testat programul pas cu pas în Sandbox C++ și Visual Trace pe ArkyEdu?'
      ],
      faqs: [
        {
          question: 'De ce sare programul meu peste cin.getline() după ce citesc un număr?',
          answer: 'Pentru că operatorul cin >> n citește doar cifrele numărului și lasă caracterul newline (Enter / \\n) în buffer. cin.getline() vede acel Enter și crede că ai introdus o linie goală. Adaugă cin.ignore(); între ele.'
        },
        {
          question: 'Cum parcurg doar diagonala secundară a unei matrice n × n fără două bucle?',
          answer: 'Dacă indexarea este de la 0 (0..n-1), folosești un singur for: for(int i = 0; i < n; i++) accesezi a[i][n - 1 - i]. Dacă indexarea este de la 1 (1..n), accesezi a[i][n + 1 - i].'
        },
        {
          question: 'Când aleg char s[] și când std::string?',
          answer: 'În problemele clasice școlare din clasa a VIII-a / IX-a cu funcții C (strtok, strchr), se predă char s[]. Pentru proiecte moderne, concursuri și siguranță a memoriei, std::string este mai rapid de scris și mai sigur.'
        },
        {
          question: 'Ce cauzează eroarea Stack Overflow într-o funcție recursivă?',
          answer: 'Lipsa unui caz de bază valid sau apeluri recursive care nu micșorează argumentul spre cazul de bază (de exemplu apelând f(n) din interiorul lui f(n)), umplând memoria stivei.'
        }
      ],
      internalLinksTitle: 'Exersează C++ Live & Visual Trace pe ArkyEdu',
      internalLinks: [
        {
          label: 'Sandbox C++17 & Visual Trace Debugger',
          url: '/sandbox/',
          targetView: 'sandbox',
          description: 'Rulează cod C++ în browser și urmărește stiva de apeluri pas cu pas.'
        },
        {
          label: 'Arena Olimpiadă: 12 Probleme OJI cu Evaluator Live',
          url: '/sandbox/?tab=olympiad',
          targetView: 'sandbox',
          description: 'Antrenează-te pe probleme cronometrate cu teste automate.'
        },
        {
          label: 'Fișă Pregătire OJI: Vectori, Frecvență & Căutare Binară',
          url: '/fise/subiect-teza-admitere-mate-info-cpp-clasa-8-vectori-sortare-cautare-binara/',
          targetView: 'fise',
          description: 'Exerciții cu barem 100p pentru concursuri și admitere.'
        },
        {
          label: 'Algoritmi Iterativi, Funcții & Vectori (Clasa VIII)',
          url: '/cursuri/g8_algo_b/',
          missionId: 'g8_algo_b',
          description: 'Lecție interactivă cu diagrame și simulări.'
        }
      ]
    },
    en: {
      slug: 'cpp-strings-2d-matrices-recursion-middle-school-guide',
      title: 'C++ Strings, 2D Matrices & Recursion for Middle School & Coding Contests',
      metaTitle: 'C++ Strings, 2D Matrices & Recursion Guide | ArkyEdu',
      metaDescription: 'Complete C++ guide for students: cin.getline buffer traps, char arrays vs std::string, 2D matrix diagonals and neighbor direction arrays, plus recursion without stack overflow.',
      keywords: 'c++ strings cin getline buffer, 2d matrix diagonals c++, neighbor direction array lee bfs, recursion base case stack overflow c++, middle school competitive programming c++',
      breadcrumbLabel: 'C++: Strings, 2D Arrays & Recursion',
      categoryLabel: 'C++ & Algorithms',
      readTime: '14 min read',
      tldrTitle: 'Quick Answer (TL;DR)',
      tldr: 'Three essential C++ milestones after 1D arrays are string input (always call cin.ignore() after cin >> n before getline!), 2D matrices (using 0-based diagonal rules i == j and i + j == n - 1 plus 4-neighbor direction arrays di[]/dj[]), and recursion (always write a guaranteed base case first to prevent Stack Overflow).',
      intro: 'Once loops and 1D arrays click, real programming problems and coding olympiads combine text manipulation, 2D grids (matrices), and self-calling recursive functions. Here are the exact patterns and common pitfalls that save hours of debugging.',
      sections: [
        {
          id: 'cpp-strings-getline-pitfall',
          heading: '1. C-Strings vs. std::string and the cin.getline() Newline Trap',
          paragraphs: [
            'Using cin >> s stops reading at the very first space. Whenever an input line contains spaces, you must read the whole line using getline(cin, str) for std::string or cin.getline(s, 256) for char arrays.',
            'Classic beginner trap: if you read an integer first with cin >> n;, the leftover Enter key (\\n) remains in the input stream and the next getline() reads an empty string! Fix it by placing cin.ignore(); right before getline().'
          ],
          table: {
            caption: 'C-Strings (char[]) vs. Modern std::string Cheat Sheet',
            headers: ['Operation', 'char s[256] (<cstring>)', 'std::string (<string>)', 'Contest Tip'],
            rows: [
              ['Read full line', 'cin.getline(s, 256);', 'getline(cin, s);', 'Call cin.ignore() after cin >> n'],
              ['Length', 'strlen(s)', 's.size()', 'Cache strlen(s) outside for-loops to avoid O(N^2)!'],
              ['Compare', 'strcmp(a, b) == 0', 'a == b / a < b', 'Never use == on raw char arrays (compares pointers)'],
              ['Copy & Append', 'strcpy(a, b); strcat(a, b);', 'a = b; a += b;', 'std::string automatically grows and prevents overflows']
            ]
          }
        },
        {
          id: 'matrix-2d-diagonals-neighbors',
          heading: '2. 2D Matrices (a[i][j]): Diagonals & 4-Neighbor Direction Arrays',
          paragraphs: [
            'In any n × n square matrix (0-indexed from 0 to n - 1), the main diagonal satisfies i == j and the secondary diagonal satisfies i + j == n - 1.',
            'When checking the 4 orthogonal neighbors (North, East, South, West) in grid searches or maze puzzles, replace 4 repetitive if blocks with direction arrays di[] = {-1, 0, 1, 0} and dj[] = {0, 1, 0, -1}.'
          ],
          table: {
            caption: 'Square Matrix Diagonal Rules (0-Based Indexing: 0 .. n-1)',
            headers: ['Matrix Region', 'Condition', '1-Loop Fast Traversal'],
            rows: [
              ['Main Diagonal', 'i == j', 'a[i][i]'],
              ['Above Main Diagonal', 'i < j', 'for j = i+1 .. n-1'],
              ['Secondary Diagonal', 'i + j == n - 1', 'a[i][n - 1 - i]'],
              ['Above Secondary Diagonal', 'i + j < n - 1', 'Inner elements top-left of anti-diagonal']
            ]
          }
        },
        {
          id: 'recursion-fast-power-code',
          heading: '3. Bug-Free Recursion: Base Case & Fast Exponentiation O(log b)',
          paragraphs: [
            'Every recursive function needs a base case that stops the call chain and a recursive step that moves strictly closer to that base case. Here is a clean, runnable C++17 example combining recursive fast power, string palindrome checking, and O(N) anti-diagonal summing:'
          ],
          codeBlock: {
            title: 'Complete C++17 Example: Strings, 2D Matrix & Recursive Fast Power',
            language: 'cpp',
            code: `#include <iostream>
#include <string>
using namespace std;

// 1. Recursive Fast Exponentiation a^b in O(log b)
long long fastPow(long long a, long long b) {
    if (b == 0) return 1; // Mandatory base case!
    long long half = fastPow(a, b / 2);
    if (b % 2 == 0) return half * half;
    return a * half * half;
}

// 2. Palindrome check using two pointers
bool isPalindrome(const string& s) {
    int left = 0, right = (int)s.size() - 1;
    while (left < right) {
        if (s[left] != s[right]) return false;
        left++; right--;
    }
    return true;
}

int main() {
    cout << "2^10 = " << fastPow(2, 10) << "\\n";
    string word = "level";
    cout << word << " palindrome? " << (isPalindrome(word) ? "YES" : "NO") << "\\n";

    int n = 3;
    int grid[3][3] = {{1, 2, 10}, {4, 20, 6}, {30, 8, 9}};
    int antiDiagSum = 0;
    for (int i = 0; i < n; i++) {
        antiDiagSum += grid[i][n - 1 - i]; // O(N) instead of O(N^2)!
    }
    cout << "Secondary diagonal sum: " << antiDiagSum << "\\n";
    return 0;
}`,
            caption: 'Contest optimization: traversing a diagonal in one loop cuts complexity from O(N²) down to O(N)!'
          },
          callout: {
            title: 'Never Write Naive Recursive Fibonacci',
            text: 'Calling fib(n-1) + fib(n-2) without caching recomputes values exponentially in O(2^n) and times out around n = 45. Always use an iterative loop or memoization.',
            variant: 'warning'
          }
        }
      ],
      checklistTitle: 'Pre-Submission C++ Contest Checklist',
      checklist: [
        'Did I call cin.ignore() between cin >> n and getline()?',
        'Did I avoid calling strlen(s) inside a loop header?',
        'Are my matrix boundary checks (0 <= ni && ni < n) safe before indexing grid[ni][nj]?',
        'Does every recursive path strictly reach a base case without Stack Overflow?'
      ],
      faqs: [
        {
          question: 'Why does getline() skip input right after cin >> n in C++?',
          answer: 'cin >> n leaves the trailing newline character (\\n) in the input buffer, which getline() immediately reads as an empty line. Adding cin.ignore() discards that leftover newline.'
        },
        {
          question: 'How do I loop over the secondary diagonal of a 2D array in O(N)?',
          answer: 'For 0-based indexing, loop i from 0 to n - 1 and access grid[i][n - 1 - i].'
        },
        {
          question: 'Should beginners use char arrays or std::string?',
          answer: 'Use std::string whenever possible—it handles resizing automatically, supports == comparison, and prevents buffer-overflow crashes.'
        },
        {
          question: 'What causes Stack Overflow in recursive C++ functions?',
          answer: 'Missing base cases, infinite mutual recursion, or allocating huge local arrays inside recursive stack frames.'
        }
      ],
      internalLinksTitle: 'Run C++ & Visual Trace Live on ArkyEdu',
      internalLinks: [
        {
          label: 'Live C++17 Sandbox & Visual Trace Debugger',
          url: '/sandbox/en/',
          targetView: 'sandbox',
          description: 'Compile C++ in your browser and inspect variables step by step.'
        },
        {
          label: 'Olympiad Coding Arena (12 Contest Problems)',
          url: '/sandbox/en/?tab=olympiad',
          targetView: 'sandbox',
          description: 'Practice timed algorithmic problems with automated test cases.'
        },
        {
          label: 'Bilingual OJI C++ Practice Sheet (100pt Rubric)',
          url: '/fise/en/grade-8-cpp-high-school-prep-arrays-sorting-binary-search-exam/',
          targetView: 'fise',
          description: 'Printable algorithmic exercises with full grading rubrics.'
        },
        {
          label: 'CS & ICT Glossary (44 Bilingual Terms)',
          url: '/glosar/en/',
          targetView: 'glossary',
          description: 'Review recursion, arrays, time complexity, and memory concepts.'
        }
      ]
    }
  },
  {
    id: 'python-de-la-zero-copii-liste-dictionare-bucle-mini-jocuri',
    category: 'ai-skills',
    gradeTagRo: 'Clasele V–VIII · Python 3',
    gradeTagEn: 'Grades 5–8 · Python 3',
    publishedAt: '2026-11-28',
    updatedAt: '2026-11-28',
    featured: true,
    ro: {
      slug: 'python-de-la-zero-copii-liste-dictionare-bucle-mini-jocuri',
      title: 'Python de la Zero pentru Copii (10–15 Ani): Variabile, Liste, Bucle & 2 Mini-Proiecte',
      metaTitle: 'Python pentru Copii de la Zero: Liste, Bucle & Mini-Proiecte | ArkyEdu',
      metaDescription: 'Învață Python 3 practic în browser fără instalare: variabile, f-strings, liste, dicționare, bucle for/while, funcții def plus 2 mini-proiecte (Quiz Scorer & Cifrul Cezar).',
      keywords: 'python pentru copii incepatori, invata python de la zero romana, liste si bucle for python, dictionare python explicat simplu, mini proiecte python copii, python in browser gratuit',
      breadcrumbLabel: 'Python de la Zero: Liste, Bucle & Proiecte',
      categoryLabel: 'Programare & AI',
      readTime: '13 min citire',
      tldrTitle: 'Răspuns Rapid (TL;DR)',
      tldr: 'Python 3 este cel mai prietenos limbaj text pentru copiii de 10–15 ani care trec de la Scratch spre programarea reală și Inteligența Artificială: nu are acolade {} sau punct-și-virgulă ;, folosește indentare curată cu 4 spații și îți permite să construiești liste, dicționare și mini-jocuri în doar 15–20 de linii de cod — testabile direct în Sandbox-ul ArkyEdu.',
      intro: 'Dacă știi deja Scratch sau vrei să construiești jocuri text, scripturi de automatizare ori proiecte de AI, Python este pasul natural. În acest ghid parcurgi conceptele esențiale ale limbajului Python 3 cu exemple scurte pe care le poți rula imediat în browser.',
      sections: [
        {
          id: 'variabile-tipuri-fstrings-python',
          heading: '1. Variabile, tipuri de date și f-strings fără bătăi de cap',
          paragraphs: [
            'Spre deosebire de C++, în Python nu trebuie să declari tipul variabilei dinainte (int, string, float): scrii direct nume = "Alex" sau nivel = 5, iar Python deduce automat tipul.',
            'Pentru a combina text cu numere fără erori de tip (TypeError), folosește f-string-uri: pune litera f înaintea ghilimelelor și variabilele între acolade, de exemplu print(f"Salut, {nume}! Ai {puncte} XP.").'
          ],
          table: {
            caption: 'Cele 5 tipuri fundamentale de date în Python 3',
            headers: ['Tip Python', 'Exemplu concret', 'La ce îl folosești'],
            rows: [
              ['int', 'scor = 150', 'Numere întregi (vieți, scor, contoare în bucle)'],
              ['float', 'media = 9.75', 'Numere zecimale (medii școlare, viteze, coordonate)'],
              ['str', 'oras = "Vice Leonida"', 'Texte, nume de jucători, mesaje și parole'],
              ['bool', 'are_scut = True', 'Stări logice adevărat/fals (True / False cu majusculă!)'],
              ['list / dict', 'inventar = ["Laser", "Scut"]', 'Colecții ordonate (liste) sau perechi cheie:valoare (dicționare)']
            ]
          }
        },
        {
          id: 'liste-dictionare-bucle-range',
          heading: '2. Liste, Dicționare și Bucle for / range() explicate vizual',
          paragraphs: [
            'O listă stochează mai multe elemente în ordine (indexate de la 0): poți adăuga cu .append(), poți afla lungimea cu len(lista) și o poți parcurge direct cu for element in lista:.',
            'Un dicționar ({ "CPU": 95, "GPU": 90 }) caută instantaneu o valoare după cheie, exact ca o agendă telefonică sau profilul unui jucător RPG!'
          ],
          bulletPoints: [
            'range(5) generează numerele 0, 1, 2, 3, 4 (se oprește ÎNAINTE de 5!).',
            'range(1, 11) generează exact 1, 2, ..., 10.',
            'range(10, 0, -2) numără descrescător din 2 în 2: 10, 8, 6, 4, 2.',
            'Indentarea (4 spații după caracterul :) decide ce instrucțiuni aparțin buclei sau funcției!'
          ]
        },
        {
          id: 'mini-proiecte-python-runnable',
          heading: '3. Două mini-proiecte complete: Scorer Quiz & Cifrul Cezar',
          paragraphs: [
            'Copiază codul de mai jos în Sandbox-ul Python ArkyEdu (/sandbox/) și rulează-l ca să vezi cum funcționează dicționarele, buclele și criptarea textelor cu codurile ASCII (ord și chr):'
          ],
          codeBlock: {
            title: 'Python 3: Mini-Quiz + Criptare cu Cifrul Cezar (rulabil în Sandbox)',
            language: 'python',
            code: `# Proiect 1: Catalog scoruri jucatori cu dictionar
scoruri = {"Lucia": 95, "Jason": 88, "Arky": 100}
for jucator, xp in scoruri.items():
    status = "CAMPION" if xp >= 95 else "EXPLORATOR"
    print(f"{jucator}: {xp} XP -> {status}")

# Proiect 2: Criptare mesaj secret (Cifrul Cezar, deplasament +3)
def cripteaza_cezar(text, cheie):
    rezultat = ""
    for ch in text.upper():
        if "A" <= ch <= "Z":
            cod = (ord(ch) - ord("A") + cheie) % 26 + ord("A")
            rezultat += chr(cod)
        else:
            rezultat += ch
    return rezultat

mesaj = "SALUT ARKYEDU"
secret = cripteaza_cezar(mesaj, 3)
print(f"Original: {mesaj} -> Criptat (+3): {secret}")`,
            caption: 'Funcțiile ord() și chr() transformă orice literă în codul ei ASCII și înapoi — exact ca în lecția de reprezentare binară!'
          },
          callout: {
            title: 'Top 3 erori la început în Python',
            text: '1) IndentationError: ai amestecat Tab cu Spații (folosește mereu 4 spații). 2) Uitarea celor două puncte (:) la finalul lui if, for, while și def. 3) Lipirea unui int de str cu + în loc de f-string.',
            variant: 'tip'
          }
        }
      ],
      checklistTitle: 'Checklist pentru primele tale scripturi în Python',
      checklist: [
        'Am folosit 4 spații constante după fiecare : (if, for, while, def).',
        'Am folosit f-string-uri (f"...") când am afișat numere și texte împreună.',
        'Am verificat că range(a, b) se oprește la b - 1, fără să includă capătul b.',
        'Am testat proiectul direct în browser în Sandbox-ul Python 3 ArkyEdu.'
      ],
      faqs: [
        {
          question: 'De la ce vârstă poate învăța un copil Python?',
          answer: 'De la 9–10 ani (după ce a înțeles buclele și condițiile din Scratch), fiind unul dintre cele mai ușor de citit limbaje de programare reale.'
        },
        {
          question: 'Este Python suficient pentru Olimpiada de Informatică (OJI) în România?',
          answer: 'Nu pentru OJI/ONI din România, unde limbajul oficial acceptat la gimnaziu și liceu este C++ (sau C). În schimb, Python este excelent pentru AI, Robotică, proiecte web și competiții internaționale.'
        },
        {
          question: 'Ce face mai exact modulo % 26 în Cifrul Cezar?',
          answer: 'Asigură rotirea circulară a alfabetului: dacă litera Z (poziția 25) primește +3, 28 % 26 devine 2 (litera C), fără să iasă din alfabet.'
        },
        {
          question: 'Unde pot rula Python fără să instalez nimic pe calculator?',
          answer: 'Direct pe ArkyEdu în Sandbox Cod Live (/sandbox/) selectând tab-ul Python 3.'
        }
      ],
      internalLinksTitle: 'Rulează Python & Compară cu C++ pe ArkyEdu',
      internalLinks: [
        {
          label: 'Sandbox Python 3 Live în Browser',
          url: '/sandbox/',
          targetView: 'sandbox',
          description: 'Scrie și rulează instantaneu scripturi Python 3 fără instalare.'
        },
        {
          label: 'Comparație: Python vs. C++ pentru Copii (V–VIII)',
          url: '/blog/python-vs-cpp-pentru-copii-gimnaziu-comparatie-primul-program/',
          description: 'Află când să folosești Python și când este obligatoriu C++.'
        },
        {
          label: 'Laborator AI & Tokeni (Vino în lumea LLM)',
          url: '/laborator-ai/',
          targetView: 'ailab',
          description: 'Vezi cum folosesc modelele AI limbajul Python, tokeni și probabilități.'
        },
        {
          label: 'Scratch 3.0 pentru Începători: Tranziția spre Cod',
          url: '/blog/scratch-3-incepatori-coordonate-bucle-variabile-primul-joc/',
          description: 'Recapitulează buclele și variabilele vizuale înainte de Python.'
        }
      ]
    },
    en: {
      slug: 'python-from-scratch-kids-lists-loops-mini-projects',
      title: 'Python for Kids from Scratch: Variables, Lists, Loops & 2 Mini-Projects',
      metaTitle: 'Python for Kids from Scratch: Lists, Loops & Projects | ArkyEdu',
      metaDescription: 'Learn Python 3 in your browser with zero setup: variables, f-strings, lists, dictionaries, for/while loops, functions, and 2 fun mini-projects (Quiz Scorer & Caesar Cipher).',
      keywords: 'python for kids beginners, learn python lists and loops kids, python dictionaries explained simply, fun python mini projects ages 10-15, run python in browser free',
      breadcrumbLabel: 'Python for Kids: Lists & Projects',
      categoryLabel: 'Coding & AI',
      readTime: '13 min read',
      tldrTitle: 'Quick Answer (TL;DR)',
      tldr: 'Python 3 is the most readable text programming language for students aged 10–15 moving past Scratch: zero curly braces or semicolons, clean 4-space indentation, and built-in lists and dictionaries that let kids build quizzes and ciphers in 15 lines—runnable right inside ArkyEdu’s browser Sandbox.',
      intro: 'Whether you are leveling up from Scratch blocks, building text adventures, or getting ready for AI and data science, Python is the ideal first text language. Let’s build real intuition with interactive examples you can test immediately.',
      sections: [
        {
          id: 'variables-types-fstrings',
          heading: '1. Variables, Core Types & Clean f-Strings',
          paragraphs: [
            'In Python, you don’t need type declarations before variable names: write player = "Lucia" or level = 5 and Python infers the type automatically.',
            'To combine text and numbers safely without TypeError crashes, use f-strings: place an f right before the quotes and wrap variables in curly braces like print(f"Hello {player}, XP: {xp}").'
          ],
          table: {
            caption: '5 Essential Python 3 Data Types',
            headers: ['Type', 'Example', 'Common Use Case'],
            rows: [
              ['int', 'score = 150', 'Whole numbers (lives, loop counters, coins)'],
              ['float', 'gpa = 9.75', 'Decimals (averages, physics speeds, coordinates)'],
              ['str', 'city = "Vice Leonida"', 'Text strings, player names, messages'],
              ['bool', 'shield = True', 'True/False flags (capitalized True / False!)'],
              ['list / dict', 'bag = ["Laser", "Key"]', 'Ordered lists or key:value lookup dictionaries']
            ]
          }
        },
        {
          id: 'lists-dicts-loops-range',
          heading: '2. Lists, Dictionaries & How range() Loops Work',
          paragraphs: [
            'A Python list stores ordered items starting at index 0 (.append() adds items, len() returns length). A dictionary ({ "Lucia": 95 }) looks up values instantly by key—just like a game inventory or high-score table.'
          ],
          bulletPoints: [
            'range(5) generates 0, 1, 2, 3, 4 (stops BEFORE 5!).',
            'range(1, 11) generates 1 through 10 inclusive.',
            'range(10, 0, -2) counts backward by 2: 10, 8, 6, 4, 2.',
            'Consistent 4-space indentation after every colon (:) defines what sits inside a loop or function.'
          ]
        },
        {
          id: 'python-two-mini-projects',
          heading: '3. Two Runnable Mini-Projects: High-Score Tracker & Caesar Cipher',
          paragraphs: [
            'Paste this code into ArkyEdu’s Live Code Sandbox (/sandbox/en/) under Python 3 to see dictionaries, loops, and ASCII character encryption (ord and chr) in action:'
          ],
          codeBlock: {
            title: 'Python 3: High-Score Tracker + Caesar Cipher Encryptor',
            language: 'python',
            code: `# Project 1: Player XP Dictionary Lookup
scores = {"Lucia": 95, "Jason": 88, "Arky": 100}
for player, xp in scores.items():
    rank = "CHAMPION" if xp >= 95 else "EXPLORER"
    print(f"{player}: {xp} XP -> {rank}")

# Project 2: Secret Message Encryptor (Caesar Cipher +3)
def caesar_encrypt(text, shift):
    result = ""
    for ch in text.upper():
        if "A" <= ch <= "Z":
            code = (ord(ch) - ord("A") + shift) % 26 + ord("A")
            result += chr(code)
        else:
            result += ch
    return result

msg = "HELLO ARKYEDU"
secret = caesar_encrypt(msg, 3)
print(f"Original: {msg} -> Encrypted (+3): {secret}")`,
            caption: 'ord() and chr() convert characters to ASCII numbers and back—connecting directly to binary encoding!'
          },
          callout: {
            title: 'Top 3 Beginner Python Mistakes',
            text: '1) IndentationError from mixing tabs and spaces. 2) Forgetting the colon (:) at the end of if, for, while, and def. 3) Concatenating strings and numbers with + instead of f-strings.',
            variant: 'tip'
          }
        }
      ],
      checklistTitle: 'Python Beginner Checklist',
      checklist: [
        'Use consistent 4-space indentation after every colon (:).',
        'Use f-strings (f"...") when formatting mixed text and numbers.',
        'Remember range(start, stop) never includes stop.',
        'Test scripts live in ArkyEdu’s browser Python 3 Sandbox.'
      ],
      faqs: [
        {
          question: 'What is the best age for kids to start Python?',
          answer: 'Ages 9–10+ after learning basic loops and conditionals in Scratch, making Python the smoothest transition into real text coding.'
        },
        {
          question: 'Should kids learn Python or C++ first?',
          answer: 'Start with Python for quick confidence, games, and AI experiments—or C++ if preparing specifically for school algorithms contests that require C++.'
        },
        {
          question: 'Why does the Caesar cipher use % 26?',
          answer: 'Modulo 26 wraps letters past Z cleanly back around to A so shifting Z by +3 produces C.'
        },
        {
          question: 'Can I run Python in the browser without installing anything?',
          answer: 'Yes! Open ArkyEdu’s Live Code Sandbox (/sandbox/en/) and choose the Python 3 tab.'
        }
      ],
      internalLinksTitle: 'Practice Python Live on ArkyEdu',
      internalLinks: [
        {
          label: 'Live Python 3 Browser Sandbox',
          url: '/sandbox/en/',
          targetView: 'sandbox',
          description: 'Write and execute Python 3 scripts right inside your browser.'
        },
        {
          label: 'Python vs. C++ for Students Guide',
          url: '/blog/en/python-vs-cpp-for-kids-middle-school-comparison-first-language/',
          description: 'Compare syntax, speed, and school/AI paths side by side.'
        },
        {
          label: 'Interactive AI & Token Lab',
          url: '/laborator-ai/en/',
          targetView: 'ailab',
          description: 'Discover how Python powers AI tokens, softmax, and deepfake checks.'
        },
        {
          label: 'Scratch 3.0 Basics: Bridging Blocks to Code',
          url: '/blog/en/scratch-3-beginners-coordinates-loops-variables-first-game/',
          description: 'Review loops and variables visually before jumping into Python.'
        }
      ]
    }
  },
  {
    id: 'vpn-https-cookies-amprenta-digitala-intimitate-online-elevi',
    category: 'cyber-safety',
    gradeTagRo: 'Clasele V–VIII · Intimitate',
    gradeTagEn: 'Grades 5–8 · Online Privacy',
    publishedAt: '2026-11-28',
    updatedAt: '2026-11-28',
    featured: false,
    ro: {
      slug: 'vpn-https-cookies-amprenta-digitala-intimitate-online-elevi',
      title: 'VPN, HTTPS, Cookie-uri și Amprenta Digitală: Cum Funcționează Intimitatea pe Internet',
      metaTitle: 'VPN, HTTPS, Cookie-uri & Amprenta Digitală (Ghid Elevi) | ArkyEdu',
      metaDescription: 'Explicat simplu pentru elevi și părinți: ce criptează HTTPS vs ce vede un router Wi-Fi public, când ajută un VPN (și capcana VPN-urilor gratuite), cookie-uri vs trackere și curățarea amprentei digitale.',
      keywords: 'ce este un vpn explicat pentru copii, diferenta http vs https lacat browser, ce sunt cookie urile pe internet, amprenta digitala elevi, siguranta wifi public telefon, intimitate online copii',
      breadcrumbLabel: 'VPN, HTTPS, Cookie-uri & Intimitate',
      categoryLabel: 'Siguranță Online',
      readTime: '11 min citire',
      tldrTitle: 'Răspuns Rapid (TL;DR)',
      tldr: 'Lacătul HTTPS criptează conținutul paginilor și parolele tale între dispozitiv și server, dar administratorul rețelei Wi-Fi tot poate vedea ce domenii vizitezi (DNS/SNI). Un VPN creează un tunel criptat până la un server intermediar (util pe Wi-Fi public gratuit, dar evită VPN-urile „gratuite” dubioase care vând date!). Între timp, cookie-urile de sesiune te țin logat, iar trackerele third-party construiesc profiluri de reclame.',
      intro: 'De fiecare dată când accepți „Toate cookie-urile” sau te conectezi la rețeaua Wi-Fi dintr-un mall ori aeroport, lași urme tehnice în urma ta. Înțelegerea modului în care funcționează HTTPS, VPN-urile, cookie-urile și amprenta digitală îți oferă control real asupra datelor tale fără mituri de marketing.',
      sections: [
        {
          id: 'ce-vede-fiecare-http-https-vpn',
          heading: '1. Cine ce vede: HTTP vs. HTTPS vs. VPN pe Wi-Fi public',
          paragraphs: [
            'Mulți elevi cred că modul Incognito sau lacătul HTTPS îi face complet invizibili. În realitate, modul Incognito șterge doar istoricul local din calculatorul tău după ce închizi fereastra — nu ascunde traficul față de routerul școlii, furnizorul de internet (ISP) sau site-urile în care te loghezi!'
          ],
          table: {
            caption: 'Ce informații sunt vizibile pe traseul conexiunii tale',
            headers: ['Tip conexiune', 'Router Wi-Fi local / ISP vede...', 'Site-ul destinație vede...'],
            rows: [
              ['HTTP (necriptat)', 'TOT: domeniu, pagină, parole, mesaje în text clar!', 'IP-ul tău real și cererile HTTP'],
              ['HTTPS (lacăt verde/gri)', 'Domeniul vizitat (ex: youtube.com), NU parola sau mesajul', 'IP-ul tău real + datele criptate TLS'],
              ['HTTPS + VPN de încredere', 'Doar trafic criptat spre serverul VPN (nu vede domeniile)', 'IP-ul serverului VPN (dar dacă te loghezi în cont, știe cine ești!)']
            ]
          },
          callout: {
            title: 'Capcana VPN-urilor „100% Gratuite”',
            text: 'Un server VPN rapid costă bani. Dacă un VPN din magazinul de aplicații este complet gratuit și necunoscut, riști să îți înregistreze traficul și să îl vândă firmelor de publicitate — mutând încrederea de la operatorul tău de internet către un necunoscut.',
            variant: 'warning'
          }
        },
        {
          id: 'cookies-sesiune-vs-tracking-amprenta',
          heading: '2. Cookie-uri utile vs. Cookie-uri de urmărire și Browser Fingerprinting',
          paragraphs: [
            'Nu toate cookie-urile sunt rele! Un cookie „esential / first-party” este ca o brățară de festival: îi amintește site-ului ArkyEdu sau Gmail că ești deja autentificat și ce limbă ai ales (RO/EN).',
            'Problema apare la cookie-urile third-party (de terță parte) și la Browser Fingerprinting — tehnica prin care site-urile identifică dispozitivul tău unic combinând rezoluția ecranului, fonturile instalate, placa video și fusul orar, chiar și fără cookie-uri!'
          ],
          bulletPoints: [
            'First-Party Cookies (Esentiale): păstrează coșul de cumpărături, tema Dark Mode și sesiunea activă.',
            'Third-Party Trackers: scripturi de analiză/reclame inserate pe mii de site-uri diferite ca să îți urmărească interesele.',
            'Regula click-ului inteligent: pe bannerele GDPR alege „Doar esențiale / Reject Non-Essential” în loc de „Accept All”.'
          ]
        },
        {
          id: 'amprenta-digitala-audit-5-pasi',
          heading: '3. Auditul Amprentei Digitale (Active vs. Pasive) înainte de Liceu',
          paragraphs: [
            'Tot ce postezi public (comentarii, poze, nick-uri vechi refolosite pe 10 platforme) formează amprenta digitală activă. Când vei aplica la un liceu, concurs sau prim job tech, numele tău poate fi căutat în motoare de căutare și baze de date publice.'
          ],
          numberedSteps: [
            'Caută-ți numele complet și pseudonimul principal între ghilimele ("Nume Prenume") într-o fereastră Incognito.',
            'Verifică setările de confidențialitate pe TikTok, Instagram și Discord: trece conturile personale pe Privat și dezactivează localizarea (GPS/EXIF) pe poze.',
            'Nu refolosi același username unic peste tot dacă vrei să separi profilul de gaming de portofoliul școlar.',
            'Dezinstalează extensiile de browser vechi sau nefolosite (multe cer permisiunea „Citește și modifică datele de pe toate site-urile”).',
            'Activează blocarea trackerelor third-party în browser (Firefox Enhanced Tracking Protection / Chrome Privacy Sandbox).'
          ]
        }
      ],
      checklistTitle: 'Checklist de Intimitate Online în 2 Minute',
      checklist: [
        'Verific existența https:// înainte de a introduce orice parolă sau dată personală.',
        'Pe bannerele de cookie-uri apăs „Refuz neesențialele” în loc de „Acceptă tot”.',
        'Nu folosesc mod Incognito crezând că ascunde traficul de rețeaua școlii sau Wi-Fi.',
        'Evit să intru în conturi bancare/principale pe Wi-Fi public nesecurizat fără hotspot mobil sau VPN sigur.'
      ],
      faqs: [
        {
          question: 'Modul Incognito mă face anonim pe internet?',
          answer: 'Nu! Modul Incognito împiedică doar salvarea istoricului și a cookie-urilor pe calculatorul tău după ce închizi fereastra. Furnizorul de internet, administratorul rețelei Wi-Fi și site-urile pe care te conectezi tot văd conexiunea.'
        },
        {
          question: 'Când are sens real să folosești un VPN?',
          answer: 'Când trebuie să te conectezi la un Wi-Fi public nesecurizat (hotel, cafenea, aeroport) și vrei să criptezi tot traficul local între dispozitivul tău și serverul VPN.'
        },
        {
          question: 'Ar trebui să șterg toate cookie-urile în fiecare zi?',
          answer: 'Nu este necesar să ștergi cookie-urile esențiale (altfel va trebui să te reloghezi mereu). Este suficient să blochezi cookie-urile de terță parte (third-party trackers) din setările browserului.'
        },
        {
          question: 'Cum scap de metadatele GPS dintr-o fotografie înainte s-o postez?',
          answer: 'Majoritatea rețelelor mari le șterg automat la upload, dar pe forumuri, email sau site-uri mici poți salva o copie fără date EXIF din aplicația Galerie/Photos sau printr-un editor local.'
        }
      ],
      internalLinksTitle: 'Antrenează-ți Instinctul Cyber pe ArkyEdu',
      internalLinks: [
        {
          label: 'Securitate Web, Browser & Phishing (Clasa V)',
          url: '/cursuri/internet-siguranta/',
          missionId: 'internet2',
          description: 'Lecție interactivă despre HTTPS, parole și pericole web.'
        },
        {
          label: 'Ghid Passkeys FIDO2, Scam Discord & Backup 3-2-1',
          url: '/blog/passkeys-fido2-manager-parole-scam-discord-steam-backup-321/',
          description: 'Următorul nivel de securitate a conturilor personale.'
        },
        {
          label: 'Arcade: Apărare Firewall & Detectiv Amenințări',
          url: '/arcade/',
          targetView: 'arcade',
          description: 'Filtrează pachete suspecte și prinde atacurile de phishing în joc.'
        },
        {
          label: 'Glosar Cyber: HTTPS, DNS, Cookie, Phishing',
          url: '/glosar/',
          targetView: 'glossary',
          description: 'Definiții scurte și clare pentru evaluări și teste TIC.'
        }
      ]
    },
    en: {
      slug: 'vpn-https-cookies-digital-footprint-student-privacy-guide',
      title: 'VPN, HTTPS, Cookies & Digital Footprint: Student Online Privacy Explained',
      metaTitle: 'VPN, HTTPS, Cookies & Digital Footprint Guide | ArkyEdu',
      metaDescription: 'Clear student guide to online privacy: what HTTPS encrypts vs what public Wi-Fi sees, when a VPN helps (and free VPN traps), tracking cookies vs session cookies, and digital footprint cleanup.',
      keywords: 'what is a vpn explained for kids, http vs https padlock browser, tracking cookies vs session cookies, student digital footprint cleanup, incognito mode myth school wifi, online privacy teens',
      breadcrumbLabel: 'VPN, HTTPS, Cookies & Privacy',
      categoryLabel: 'Cyber Safety',
      readTime: '11 min read',
      tldrTitle: 'Quick Answer (TL;DR)',
      tldr: 'The HTTPS padlock encrypts passwords and page contents between your device and the server, yet the Wi-Fi router or ISP can still see which domains you visit. A trusted VPN wraps all traffic inside an encrypted tunnel (great on public Wi-Fi, whereas sketchy "free" VPNs often sell user data). Meanwhile, first-party cookies keep you logged in, while third-party trackers build ad profiles.',
      intro: 'Every time you tap "Accept All Cookies" or join free café Wi-Fi, you leave technical traces. Understanding HTTPS, VPNs, cookies, and browser fingerprinting lets you protect your privacy with real engineering facts instead of guesswork.',
      sections: [
        {
          id: 'who-sees-what-http-https-vpn',
          heading: '1. Who Sees What: HTTP vs. HTTPS vs. VPN on Public Wi-Fi',
          paragraphs: [
            'Incognito / Private Browsing mode only prevents your browser from saving history and cookies locally after you close the window. It does NOT hide your traffic from school Wi-Fi administrators, your ISP, or websites you sign into!'
          ],
          table: {
            caption: 'Visibility Across the Network Path',
            headers: ['Connection Type', 'Local Wi-Fi / ISP Sees...', 'Destination Website Sees...'],
            rows: [
              ['HTTP (unencrypted)', 'EVERYTHING: URLs, passwords, messages in plain text!', 'Your real IP + plain HTTP requests'],
              ['HTTPS (padlock)', 'Domain name visited (e.g., youtube.com), NOT passwords', 'Your real IP + TLS-encrypted traffic'],
              ['HTTPS + Trusted VPN', 'Only encrypted tunnel data to the VPN server', 'The VPN server IP (unless you log into an account!)']
            ]
          },
          callout: {
            title: 'Beware of Shady "100% Free" VPN Apps',
            text: 'Running high-speed VPN servers costs real money. Unknown "completely free" VPN apps often log and monetize your browsing traffic—handing your data straight to a third party.',
            variant: 'warning'
          }
        },
        {
          id: 'cookies-vs-trackers-fingerprinting',
          heading: '2. Helpful Session Cookies vs. Tracking & Fingerprinting',
          paragraphs: [
            'First-party essential cookies act like a wristband remembering your login session or RO/EN language choice. Third-party tracking cookies and browser fingerprinting (combining screen size, fonts, GPU, and timezone) follow users across thousands of unrelated sites.'
          ],
          bulletPoints: [
            'First-Party Cookies: keep you signed in and remember accessibility or theme settings.',
            'Third-Party Trackers: embedded ad scripts profiling interests across websites.',
            'Smart Habit: tap "Reject Non-Essential" on cookie popups instead of "Accept All".'
          ]
        },
        {
          id: 'digital-footprint-cleanup-steps',
          heading: '3. 5-Step Student Digital Footprint Audit',
          paragraphs: [
            'Public comments, photos, and reused usernames form a long-lived active digital footprint. Clean up yours before applying for high schools, coding camps, or internships:'
          ],
          numberedSteps: [
            'Search your full name and primary gamertag in quotes inside a private window.',
            'Switch personal social profiles to Private and disable location tagging on camera uploads.',
            'Separate casual gaming handles from your academic/coding portfolio username.',
            'Remove unused browser extensions—especially any requesting permission to read all sites.',
            'Enable third-party tracker blocking in your browser privacy settings.'
          ]
        }
      ],
      checklistTitle: '2-Minute Privacy Checklist',
      checklist: [
        'Confirm https:// before entering any password or form info.',
        'Choose "Essential Only" on cookie banners.',
        'Never rely on Incognito mode to hide traffic on school or public Wi-Fi.',
        'Prefer mobile hotspot over untrusted public Wi-Fi for sensitive accounts.'
      ],
      faqs: [
        {
          question: 'Does Incognito mode make me anonymous online?',
          answer: 'No. Incognito only stops your own device from keeping history and cookies after closing the tab—your router, ISP, and visited servers still log the connection.'
        },
        {
          question: 'When should students actually use a VPN?',
          answer: 'Primarily when connecting over untrusted public Wi-Fi (airports, hotels, cafés) to encrypt local network traffic against snooping.'
        },
        {
          question: 'Should I delete all cookies daily?',
          answer: 'No—deleting first-party cookies just logs you out of school portals. Blocking third-party tracking cookies in browser settings is much cleaner.'
        },
        {
          question: 'Why do ads still follow me even with cookies blocked?',
          answer: 'Cross-site tracking also uses browser fingerprinting (screen resolution, fonts, WebGL GPU signature) and shared ad IDs.'
        }
      ],
      internalLinksTitle: 'Practice Cyber Defense on ArkyEdu',
      internalLinks: [
        {
          label: 'ICT Educational Arcade: Firewall Defender & Detective',
          url: '/arcade/en/',
          targetView: 'arcade',
          description: 'Filter suspicious packets and spot phishing traps in browser games.'
        },
        {
          label: 'Passkeys, Password Managers & 3-2-1 Backups Guide',
          url: '/blog/en/passkeys-fido2-password-managers-discord-steam-scams-backup-321/',
          description: 'Lock down accounts with phishing-resistant FIDO2 passkeys.'
        },
        {
          label: 'Bilingual Cyber Security Glossary',
          url: '/glosar/en/',
          targetView: 'glossary',
          description: 'Quick reference definitions for HTTPS, DNS, Phishing, and Encryption.'
        },
        {
          label: 'Free Interactive ICT Worksheets (Grades 5–8)',
          url: '/fise/en/',
          targetView: 'fise',
          description: 'Printable safety and networking quizzes with 100-point rubrics.'
        }
      ]
    }
  }
];
