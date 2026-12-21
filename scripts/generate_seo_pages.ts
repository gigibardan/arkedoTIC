import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { CURRICULA_MODULES, CurriculaModule } from '../src/data/curriculaData';
import { BLOG_ARTICLES, BLOG_CATEGORIES, BlogArticle, getBlogCategoryOgImage, getRelatedBlogArticles } from '../src/data/blog/index';
import {
  GLOSSARY_TERMS,
  GLOSSARY_CATEGORIES,
  GlossaryTerm,
  getRelatedGlossaryTerms,
  getGlossaryTermsForModule
} from '../src/data/glossary/index';
import { SANDBOX_CHALLENGES } from '../src/data/sandboxChallenges';
import { OLYMPIAD_PROBLEMS } from '../src/data/olympiadProblems';
import {
  WORKSHEETS_BANK,
  WORKSHEET_GRADE_LABELS,
  WORKSHEET_KIND_LABELS,
  getRelatedWorksheets
} from '../src/data/worksheets/index';
import {
  GTA6_FACTS_2026,
  LEONIDA_REGIONS,
  LEONIDA_CAST,
  LEONIDA_VEHICLES,
  LEONIDA_STORY_CHALLENGES,
  LEONIDA_TECH_BRIDGES,
  LEONIDA_FAQS
} from '../src/data/leonidaOpenWorldData';
import {
  TOKENIZER_PRESETS,
  HALLUCINATION_STRESS_TESTS,
  DEEPFAKE_FORENSIC_CASES,
  PROMPT_ARCHITECT_CHALLENGES,
  AI_CURRICULUM_BRIDGES,
  AI_LAB_FAQS
} from '../src/data/aiLabData';
import {
  REAL_OR_AI_CASES,
  REAL_OR_AI_CATEGORIES,
  REAL_OR_AI_ACHIEVEMENTS
} from '../src/data/realOrAiData';
import {
  EXAM_2027_CALENDAR,
  PREDICTOR_PROBLEMS,
  PREDICTOR_TOPIC_META
} from '../src/data/bacOjiPredictorData';
import {
  DNSC_2027_FACTS,
  PHISH_CASES,
  PHISH_VECTOR_META
} from '../src/data/phishShield2027Data';
import {
  ALGO_DEFINITIONS,
  BINARY_PUZZLES,
  CPU_PROGRAM_PRESETS,
  LOGIC_TOPOLOGIES,
  ALGO_CURRICULUM_BRIDGES,
  ALGO_LAB_FAQS
} from '../src/data/algoLabData';
import {
  SQL_SCHEMAS,
  SQL_KEYWORD_GUIDES,
  SQL_PRESETS,
  SQL_CHALLENGES,
  SQL_LAB_FAQS
} from '../src/data/sqlLabData';
import {
  EXCEL_SCENARIOS,
  EXCEL_FUNCTION_GUIDES,
  EXCEL_ERROR_GUIDES,
  EXCEL_CHALLENGES,
  EXCEL_LAB_FAQS
} from '../src/data/excelLabData';
import {
  FOUNDER_INFO,
  ABOUT_SEO_META,
  ABOUT_STATS,
  ABOUT_PILLARS,
  ABOUT_ECOSYSTEM_LINKS,
  ABOUT_FAQS
} from '../src/data/aboutData';
import {
  SYNDICATE_DISTRICTS,
  BOTNET_RIGS,
  CLICK_TECH_UPGRADES,
  CREW_OPERATIVES,
  TECH_VEHICLES,
  PRESTIGE_PERKS,
  CLICKER_ACHIEVEMENTS,
  formatCompactNumber,
  formatViceCash
} from '../src/data/viceLeonidaClickerData';
import {
  COMPUTE_UNITS,
  ARMOR_SUBSYSTEMS,
  CS_TECH_NODES,
  MULTIVERSE_SECTORS,
  TERMINAL_STRIKE_CHALLENGES,
  PRESTIGE_PERKS as DOOMSDAY_PERKS,
  DOOMSDAY_ACHIEVEMENTS,
  formatFlops
} from '../src/data/doomsdayProtocolData';
import {
  TOWER_DEFS,
  ENEMY_DEFS,
  TD_MAPS,
  TACTICAL_AUDIT_QUESTIONS
} from '../src/data/nexusDefenseData';
import {
  DASH_LEVELS,
  DASH_SKINS,
  DASH_TRAILS,
  DASH_BOOL_CHALLENGES
} from '../src/data/cyberPulseDashData';
import {
  BEAT_WAVE_STAGES,
  BEAT_WAVE_CHASSIS,
  BEAT_WAVE_TRAILS,
  BEAT_WAVE_SYNTH_PACKS,
  BEAT_WAVE_QUIZ_PROMPTS
} from '../src/data/cyberDashBeatWaveData';
import {
  BATTLEWORLD_HEROES,
  SQUAD_SYNERGIES,
  BATTLEWORLD_SECTORS,
  BATTLEWORLD_TECH_CARDS,
  INCURSION_TECH_CHALLENGES,
  BATTLEWORLD_ACHIEVEMENTS
} from '../src/data/battleworldIncursionData';
import {
  WHAT_IS_QUESTIONS,
  MILLIONAIRE_CATEGORIES,
  MILLIONAIRE_TIERS,
  MILLIONAIRE_ACHIEVEMENTS
} from '../src/data/whatIsMillionaireData';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const publicDir = path.resolve(__dirname, '../public');

// Common modern responsive styles for all static SEO pages
const commonStyles = `
  :root {
    --bg-dark: #080c14;
    --bg-elevated: #0d1320;
    --card-bg: #101726;
    --card-border: rgba(148, 163, 184, 0.14);
    --card-border-hover: rgba(16, 185, 129, 0.42);
    --text-primary: #f8fafc;
    --text-secondary: #a3b2c6;
    --text-muted: #7c8ea6;
    --accent: #10b981;
    --accent-bright: #34d399;
    --accent-hover: #059669;
    --accent-ink: #021a12;
    --brand-cyan: #22d3ee;
    --brand-blue: #3b82f6;
    --brand-purple: #8b5cf6;
    --brand-amber: #f59e0b;
  }
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  html { -webkit-text-size-adjust: 100%; scroll-behavior: smooth; }
  body {
    background-color: var(--bg-dark);
    background-image: radial-gradient(ellipse 85% 420px at 50% -60px, rgba(16, 185, 129, 0.085), transparent 72%);
    background-repeat: no-repeat;
    color: var(--text-primary);
    font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    line-height: 1.62;
    overflow-x: clip;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    text-rendering: optimizeLegibility;
  }
  img { max-width: 100%; height: auto; }
  a:focus-visible, button:focus-visible {
    outline: 2px solid var(--accent-bright);
    outline-offset: 2px;
  }
  .container {
    width: 100%;
    max-width: 1180px;
    margin: 0 auto;
    padding: 0 1.5rem;
  }

  /* GLOBAL STICKY HEADER */
  header {
    background: rgba(8, 12, 20, 0.88);
    backdrop-filter: blur(18px);
    -webkit-backdrop-filter: blur(18px);
    border-bottom: 1px solid var(--card-border);
    position: sticky;
    top: 0;
    z-index: 50;
  }
  .header-content {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    min-height: 4.35rem;
    height: 4.35rem;
    min-width: 0;
  }
  .logo-box {
    display: flex;
    align-items: center;
    gap: 0.65rem;
    text-decoration: none;
    color: var(--text-primary);
    min-width: 0;
    flex: 0 1 auto;
    border-radius: 0.65rem;
  }
  .logo-box:hover .logo-icon {
    border-color: rgba(52, 211, 153, 0.55);
    transform: translateY(-1px);
  }
  .logo-icon {
    width: 2.35rem;
    height: 2.35rem;
    flex-shrink: 0;
    background: linear-gradient(145deg, rgba(16, 185, 129, 0.2), rgba(6, 182, 212, 0.1));
    border: 1px solid rgba(52, 211, 153, 0.34);
    border-radius: 0.7rem;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.15rem;
    line-height: 1;
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.1), 0 4px 12px rgba(0, 0, 0, 0.28);
    transition: transform 0.18s ease, border-color 0.18s ease;
  }
  .logo-text {
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 0.08rem;
    font-size: 0.98rem;
    font-weight: 800;
    line-height: 1.08;
    letter-spacing: -0.025em;
    color: #f8fafc;
    min-width: 0;
    white-space: nowrap;
  }
  .logo-text > span {
    display: block;
    font-size: 0.64rem;
    font-weight: 700;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    line-height: 1.18;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    max-width: 100%;
    opacity: 0.95;
  }
  .nav-links {
    display: flex;
    align-items: center;
    gap: 1.25rem;
    flex-shrink: 0;
  }
  .nav-links a {
    color: var(--text-secondary);
    text-decoration: none;
    font-size: 0.855rem;
    font-weight: 600;
    white-space: nowrap;
    transition: color 0.18s ease;
  }
  .nav-links a:hover {
    color: #f8fafc;
  }
  header .header-content > div {
    display: flex;
    align-items: center;
    gap: 0.5rem !important;
    flex-shrink: 0;
  }
  header .header-content > div a:not(.nav-cta),
  header .lang-pill {
    display: inline-flex !important;
    align-items: center;
    justify-content: center;
    min-width: 2.2rem;
    height: 2.25rem;
    padding: 0 0.6rem !important;
    border-radius: 0.6rem !important;
    background: rgba(30, 41, 59, 0.7) !important;
    border: 1px solid rgba(148, 163, 184, 0.22) !important;
    color: #e2e8f0 !important;
    font-size: 0.72rem !important;
    font-weight: 800 !important;
    letter-spacing: 0.04em;
    line-height: 1;
    text-decoration: none !important;
    white-space: nowrap;
    flex-shrink: 0;
    transition: background 0.18s ease, border-color 0.18s ease, color 0.18s ease;
  }
  header .header-content > div a:not(.nav-cta):hover,
  header .lang-pill:hover {
    background: rgba(51, 65, 85, 0.85) !important;
    border-color: rgba(52, 211, 153, 0.45) !important;
    color: #f8fafc !important;
  }
  .nav-cta {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.35rem;
    background: linear-gradient(180deg, #10b981 0%, #059669 100%);
    color: var(--accent-ink) !important;
    border: 1px solid rgba(110, 231, 183, 0.45);
    height: 2.25rem;
    padding: 0 1rem;
    border-radius: 0.65rem;
    font-size: 0.82rem;
    font-weight: 800;
    letter-spacing: -0.01em;
    line-height: 1;
    text-decoration: none !important;
    white-space: nowrap;
    flex-shrink: 0;
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.26), 0 1px 2px rgba(0, 0, 0, 0.32), 0 4px 12px rgba(16, 185, 129, 0.18);
    transition: transform 0.16s ease, filter 0.16s ease, box-shadow 0.16s ease;
  }
  .nav-cta span {
    display: block;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .nav-cta:hover {
    transform: translateY(-1px);
    filter: brightness(1.06);
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.32), 0 6px 16px rgba(16, 185, 129, 0.28);
  }
  .nav-cta:active {
    transform: translateY(0);
    filter: brightness(0.98);
  }

  /* HERO & MAIN */
  .hero-section {
    padding: 3rem 0 2.25rem;
    text-align: center;
  }
  .badge-bar {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 0.45rem;
    margin-bottom: 1.15rem;
  }
  .badge {
    padding: 0.28rem 0.68rem;
    border-radius: 0.5rem;
    font-size: 0.7rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    background: rgba(15, 23, 42, 0.85);
    color: var(--brand-cyan);
    border: 1px solid rgba(34, 211, 238, 0.24);
    line-height: 1.25;
  }
  .badge-green {
    background: rgba(16, 185, 129, 0.1);
    color: #34d399;
    border-color: rgba(16, 185, 129, 0.28);
  }
  .badge-free {
    background: rgba(245, 158, 11, 0.1);
    color: #fbbf24;
    border-color: rgba(245, 158, 11, 0.28);
  }
  h1 {
    font-size: clamp(1.65rem, 4.4vw, 2.9rem);
    font-weight: 900;
    line-height: 1.16;
    letter-spacing: -0.035em;
    margin: 0 auto 0.9rem;
    max-width: 920px;
    text-wrap: balance;
    background: linear-gradient(160deg, #ffffff 35%, #cbd5e1 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }
  .lead-text {
    font-size: 1.06rem;
    line-height: 1.62;
    color: var(--text-secondary);
    max-width: 760px;
    margin: 0 auto 1.75rem;
  }
  .cta-group {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 0.75rem;
    margin-bottom: 2rem;
  }
  .btn-primary {
    background: linear-gradient(180deg, #10b981 0%, #059669 100%);
    color: var(--accent-ink);
    border: 1px solid rgba(110, 231, 183, 0.45);
    text-decoration: none;
    font-weight: 800;
    font-size: 0.96rem;
    padding: 0.82rem 1.55rem;
    min-height: 46px;
    border-radius: 0.8rem;
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.26), 0 6px 20px rgba(16, 185, 129, 0.22);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.45rem;
    transition: transform 0.16s ease, filter 0.16s ease, box-shadow 0.16s ease;
  }
  .btn-primary:hover {
    transform: translateY(-1px);
    filter: brightness(1.06);
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.32), 0 10px 26px rgba(16, 185, 129, 0.3);
  }
  .btn-secondary {
    background: rgba(30, 41, 59, 0.72);
    color: #e2e8f0;
    text-decoration: none;
    font-weight: 700;
    font-size: 0.94rem;
    padding: 0.82rem 1.45rem;
    min-height: 46px;
    border-radius: 0.8rem;
    border: 1px solid rgba(148, 163, 184, 0.22);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.45rem;
    transition: background 0.18s ease, border-color 0.18s ease, transform 0.16s ease;
  }
  .btn-secondary:hover {
    background: rgba(51, 65, 85, 0.85);
    border-color: rgba(148, 163, 184, 0.36);
    transform: translateY(-1px);
  }

  /* CARDS GRID */
  .grid-2 {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr));
    gap: 1.15rem;
    margin-bottom: 2.5rem;
  }
  .grid-3 {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 260px), 1fr));
    gap: 1.15rem;
    margin-bottom: 2.5rem;
  }
  .grid-4 {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 220px), 1fr));
    gap: 1rem;
    margin-bottom: 2.5rem;
  }
  .card {
    background: var(--card-bg);
    border: 1px solid var(--card-border);
    border-radius: 1rem;
    padding: 1.45rem;
    font-variant-numeric: tabular-nums;
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.03);
    transition: transform 0.18s ease, border-color 0.18s ease, box-shadow 0.18s ease;
  }
  .card:hover {
    transform: translateY(-2px);
    border-color: var(--card-border-hover);
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.05), 0 10px 28px rgba(0, 0, 0, 0.32);
  }
  .card-icon {
    font-size: 1.75rem;
    margin-bottom: 0.75rem;
    display: inline-block;
    line-height: 1;
  }
  .card-title {
    font-size: 1.12rem;
    font-weight: 800;
    line-height: 1.3;
    letter-spacing: -0.015em;
    margin-bottom: 0.45rem;
    color: #f1f5f9;
  }
  .card-desc {
    font-size: 0.9rem;
    color: var(--text-secondary);
    line-height: 1.58;
    margin-bottom: 1rem;
  }
  .card-link {
    color: var(--accent-bright);
    font-weight: 700;
    font-size: 0.875rem;
    text-decoration: none;
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
  }
  .card-link:hover {
    text-decoration: underline;
  }

  /* COMPARISON TABLE */
  .table-wrapper {
    background: var(--card-bg);
    border: 1px solid var(--card-border);
    border-radius: 1rem;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
    margin: 1.75rem 0 2.5rem;
  }
  table.comp-table {
    width: 100%;
    border-collapse: collapse;
    text-align: left;
    font-size: 0.92rem;
    font-variant-numeric: tabular-nums;
  }
  table.comp-table th {
    padding: 0.95rem 1.15rem;
    background: var(--bg-elevated);
    font-weight: 800;
    font-size: 0.8rem;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    color: #cbd5e1;
    border-bottom: 1px solid var(--card-border);
    white-space: nowrap;
  }
  table.comp-table td {
    padding: 0.95rem 1.15rem;
    border-bottom: 1px solid rgba(148, 163, 184, 0.1);
    vertical-align: top;
  }
  table.comp-table tr:last-child td {
    border-bottom: none;
  }
  table.comp-table tr:hover td {
    background: rgba(255, 255, 255, 0.02);
  }
  .check-icon { color: #34d399; font-weight: 900; }
  .cross-icon { color: #f87171; font-weight: 900; }

  /* ACCORDION FAQ */
  .faq-block {
    margin-bottom: 0.95rem;
    background: var(--card-bg);
    border: 1px solid var(--card-border);
    border-radius: 0.95rem;
    padding: 1.15rem 1.35rem;
  }
  .faq-question {
    font-size: 1.02rem;
    font-weight: 800;
    color: #f8fafc;
    margin-bottom: 0.4rem;
    line-height: 1.35;
  }
  .faq-answer {
    font-size: 0.92rem;
    color: var(--text-secondary);
    line-height: 1.6;
  }

  /* FOOTER */
  footer {
    background: #060910;
    border-top: 1px solid var(--card-border);
    padding: 3rem 0 2rem;
    margin-top: 4rem;
  }
  .footer-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));
    gap: 1.75rem;
    margin-bottom: 2rem;
  }
  .footer-col h4 {
    color: #f1f5f9;
    font-size: 0.85rem;
    font-weight: 800;
    margin-bottom: 0.85rem;
    text-transform: uppercase;
    letter-spacing: 0.06em;
  }
  .footer-col ul { list-style: none; }
  .footer-col li { margin-bottom: 0.45rem; }
  .footer-col a {
    color: var(--text-muted);
    text-decoration: none;
    font-size: 0.85rem;
    transition: color 0.18s ease;
  }
  .footer-col a:hover { color: var(--accent-bright); }
  .footer-bottom {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    gap: 0.85rem;
    padding-top: 1.5rem;
    border-top: 1px solid rgba(148, 163, 184, 0.12);
    font-size: 0.8rem;
    color: var(--text-muted);
  }

  /* RESPONSIVE BREAKPOINTS */
  @media (max-width: 1023px) {
    .nav-links { display: none; }
    .logo-box { flex: 1 1 auto; }
  }
  @media (max-width: 768px) {
    .container { padding: 0 1rem; }
  }
  @media (max-width: 640px) {
    .container { padding: 0 0.7rem; }
    header .container { padding: 0 0.65rem; }
    .header-content {
      height: 3.75rem;
      min-height: 3.75rem;
      gap: 0.5rem;
    }
    .logo-box { gap: 0.5rem; }
    .logo-icon {
      width: 2.12rem;
      height: 2.12rem;
      border-radius: 0.6rem;
      font-size: 1.05rem;
    }
    .logo-text {
      font-size: 0.9rem;
      gap: 0.06rem;
    }
    .logo-text > span {
      font-size: 0.58rem;
      letter-spacing: 0.045em;
    }
    header .header-content > div {
      gap: 0.35rem !important;
    }
    header .header-content > div a:not(.nav-cta),
    header .lang-pill {
      min-width: 2rem;
      height: 2.05rem;
      padding: 0 0.46rem !important;
      font-size: 0.68rem !important;
      border-radius: 0.55rem !important;
    }
    .nav-cta {
      height: 2.05rem;
      padding: 0 0.72rem;
      font-size: 0.76rem;
      border-radius: 0.58rem;
      max-width: 46vw;
    }
    .hero-section {
      padding: 1.35rem 0 1.25rem;
    }
    .badge-bar {
      gap: 0.32rem;
      margin-bottom: 0.85rem;
    }
    .badge {
      font-size: 0.64rem;
      padding: 0.22rem 0.52rem;
      border-radius: 0.42rem;
      letter-spacing: 0.025em;
    }
    h1 {
      font-size: clamp(1.5rem, 6.2vw, 2rem);
      line-height: 1.15;
      margin-bottom: 0.7rem;
    }
    .lead-text {
      font-size: 0.93rem;
      line-height: 1.54;
      margin-bottom: 1.15rem;
    }
    .cta-group {
      flex-direction: column;
      align-items: stretch;
      gap: 0.55rem;
      margin-bottom: 1.25rem;
    }
    .btn-primary,
    .btn-secondary {
      width: 100%;
      padding: 0.76rem 1rem;
      font-size: 0.9rem;
      min-height: 46px;
      border-radius: 0.72rem;
    }
    .hero-cover {
      border-radius: 0.75rem !important;
      margin-top: 0.85rem !important;
      box-shadow: 0 12px 28px rgba(0, 0, 0, 0.4) !important;
    }
    main section {
      margin-bottom: 1.85rem !important;
    }
    main h2 {
      font-size: 1.28rem !important;
      line-height: 1.25 !important;
    }
    .grid-2, .grid-3, .grid-4 {
      grid-template-columns: 1fr;
      gap: 0.7rem;
      margin-bottom: 1.5rem;
    }
    .card {
      padding: 1rem 0.92rem;
      border-radius: 0.9rem;
    }
    .card-icon {
      font-size: 1.55rem;
      margin-bottom: 0.5rem;
    }
    .card-title {
      font-size: 1.05rem;
      margin-bottom: 0.35rem;
    }
    .card-desc {
      font-size: 0.88rem;
      margin-bottom: 0.75rem;
    }
    .content-box,
    main section[style*="padding: 2rem"],
    main section[style*="padding:2rem"],
    main section[style*="padding: 2.5rem"],
    main section[style*="padding:2.5rem"],
    main section[style*="padding: 1.75rem"],
    main div[style*="padding: 2rem"],
    main div[style*="padding: 2.5rem"] {
      padding: 1rem 0.88rem !important;
      border-radius: 0.9rem !important;
      margin-bottom: 1.35rem !important;
    }
    .table-wrapper {
      border-radius: 0.85rem;
      margin: 1rem 0 1.5rem;
    }
    table.comp-table th,
    table.comp-table td,
    table.spec-table th,
    table.spec-table td {
      padding: 0.55rem 0.58rem !important;
      font-size: 0.78rem !important;
    }
    .faq-block {
      padding: 0.9rem 0.95rem;
      border-radius: 0.85rem;
      margin-bottom: 0.7rem;
    }
    .faq-question { font-size: 0.96rem; }
    .faq-answer { font-size: 0.88rem; }
    footer {
      padding: 2rem 0 1.5rem;
      margin-top: 2.5rem;
    }
    .footer-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 1.25rem;
      margin-bottom: 1.5rem;
    }
    .footer-bottom {
      flex-direction: column;
      align-items: flex-start;
      gap: 0.5rem;
      padding-top: 1.25rem;
    }
  }
  @media (max-width: 380px) {
    .container { padding: 0 0.55rem; }
    header .container { padding: 0 0.55rem; }
    .logo-icon { width: 1.98rem; height: 1.98rem; font-size: 0.98rem; }
    .logo-text { font-size: 0.84rem; }
    .logo-text > span { font-size: 0.54rem; letter-spacing: 0.035em; }
    .nav-cta { padding: 0 0.6rem; font-size: 0.72rem; }
    header .header-content > div a:not(.nav-cta),
    header .lang-pill { min-width: 1.85rem; padding: 0 0.4rem !important; }
    .footer-grid { grid-template-columns: 1fr; }
  }
`;

function ensureDir(dirPath: string) {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
}

// 1. GENERATE STATIC PAGES FOR ALL 40 MODULES
function generateModulePages() {
  console.log(`Generating static pages for ${CURRICULA_MODULES.length} modules...`);

  CURRICULA_MODULES.forEach((mod) => {
    const modDir = path.join(publicDir, 'cursuri', mod.id);
    ensureDir(modDir);

    const canonicalUrl = `https://www.arkyedu.com/cursuri/${mod.id}/`;
    const appDeepLink = `https://www.arkyedu.com/?mission=${mod.id}`;

    // Normalize theory points
    const theorySections = (mod.theorySections || (mod as any).theory || []).map((sec: any) => {
      const heading = sec.title || sec.heading || '';
      const points = sec.content || sec.points || [];
      return { heading, points, tips: sec.tips };
    });

    // Normalize terms
    const terms = (mod.keyTerms || (mod as any).terms || []).map((t: any) => ({
      term: t.term || t.t || '',
      definition: t.definition || t.d || ''
    }));

    // Normalize FAQs
    const faqs = (mod.faqs || (mod as any).faq || []).map((f: any) => ({
      question: f.question || f.q || '',
      answer: f.answer || f.a || ''
    }));

    // Competencies
    const competencies = (mod.competencies || []).map((c: any) => ({
      code: c.code || '',
      description: c.description || c.desc || ''
    }));

    const jsonLd = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Course",
          "@id": `${canonicalUrl}#course`,
          "name": `${mod.title} — ${mod.grade}`,
          "description": mod.metaDescription,
          "provider": {
            "@type": "EducationalOrganization",
            "name": "ArkyEdu TIC",
            "url": "https://www.arkyedu.com/"
          },
          "educationalLevel": `${mod.grade} (Gimnaziu România)`,
          "inLanguage": "ro",
          "isAccessibleForFree": true,
          "offers": {
            "@type": "Offer",
            "price": "0",
            "priceCurrency": "RON"
          },
          "hasCourseInstance": {
            "@type": "CourseInstance",
            "courseMode": "online",
            "courseWorkload": "PT2H"
          }
        },
        {
          "@type": "LearningResource",
          "name": `Fișă Didactică & Sinteză Teoretică: ${mod.shortTitle}`,
          "description": mod.metaDescription,
          "learningResourceType": "Lesson Plan",
          "isAccessibleForFree": true,
          "educationalAlignment": competencies.map(c => ({
            "@type": "AlignmentObject",
            "alignmentType": "educationalSubject",
            "targetName": `Competența ${c.code}: ${c.description}`
          }))
        },
        {
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Acasă", "item": "https://www.arkyedu.com/" },
            { "@type": "ListItem", "position": 2, "name": mod.grade, "item": `https://www.arkyedu.com/clasa-${mod.grade.includes('V-a') && !mod.grade.includes('VI') && !mod.grade.includes('VII') && !mod.grade.includes('VIII') ? '5' : mod.grade.includes('VI-a') ? '6' : mod.grade.includes('VII-a') ? '7' : '8'}/` },
            { "@type": "ListItem", "position": 3, "name": mod.shortTitle, "item": canonicalUrl }
          ]
        },
        ...(faqs.length > 0 ? [{
          "@type": "FAQPage",
          "mainEntity": faqs.map(f => ({
            "@type": "Question",
            "name": f.question,
            "acceptedAnswer": {
              "@type": "Answer",
              "text": f.answer
            }
          }))
        }] : [])
      ]
    };

    const gradeModules = CURRICULA_MODULES.filter((m) => m.grade === mod.grade);
    const modIndex = gradeModules.findIndex((m) => m.id === mod.id);
    const prevMod = modIndex > 0 ? gradeModules[modIndex - 1] : null;
    const nextMod = modIndex >= 0 && modIndex < gradeModules.length - 1 ? gradeModules[modIndex + 1] : null;
    const gradeSlug = mod.grade.includes('V-a') && !mod.grade.includes('VI') && !mod.grade.includes('VII') && !mod.grade.includes('VIII') ? '5' : mod.grade.includes('VI-a') ? '6' : mod.grade.includes('VII-a') ? '7' : '8';
    const directBlogMatches = BLOG_ARTICLES.filter((art) =>
      art.ro.internalLinks.some((lnk) => lnk.url.includes(`/cursuri/${mod.id}/`))
    );
    const fallbackBlogMatches = BLOG_ARTICLES.filter(
      (art) => !directBlogMatches.some((d) => d.id === art.id)
    ).slice(0, Math.max(0, 3 - directBlogMatches.length));
    const relatedBlogGuides = [...directBlogMatches, ...fallbackBlogMatches].slice(0, 3);

    const htmlContent = `<!DOCTYPE html>
<html lang="ro">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${mod.title} — ${mod.grade} | ArkyEdu TIC</title>
  <meta name="description" content="${mod.metaDescription.replace(/"/g, '&quot;')}">
  <meta name="keywords" content="${Array.isArray(mod.keywords) ? mod.keywords.join(', ') : (mod.keywords || '')}">
  <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1">
  <link rel="canonical" href="${canonicalUrl}">
  <link rel="alternate" hreflang="ro" href="${canonicalUrl}">
  <link rel="alternate" hreflang="x-default" href="${canonicalUrl}">
  <link rel="help" type="text/markdown" href="/llms.txt">
  <link rel="sitemap" type="application/xml" href="/sitemap.xml">
  <link rel="alternate" type="application/rss+xml" title="ArkyEdu Blog &amp; Ghiduri TIC (RSS)" href="https://www.arkyedu.com/rss.xml">
  <meta name="theme-color" content="#090d16">
  <meta property="og:type" content="article">
  <meta property="og:title" content="${mod.title} — ${mod.grade}">
  <meta property="og:description" content="${mod.metaDescription.replace(/"/g, '&quot;')}">
  <meta property="og:url" content="${canonicalUrl}">
  <meta property="og:site_name" content="ArkyEdu TIC & Arcade">
  <meta property="og:locale" content="ro_RO">
  <meta property="og:locale:alternate" content="en_US">
  <meta property="og:image" content="https://www.arkyedu.com/og-cover.png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${mod.title} — ${mod.grade}">
  <meta name="twitter:description" content="${mod.metaDescription.replace(/"/g, '&quot;')}">
  <meta name="twitter:image" content="https://www.arkyedu.com/og-cover.png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700;800;900&display=swap" rel="stylesheet">
  <script type="application/ld+json">
${JSON.stringify(jsonLd, null, 2)}
  </script>
  <style>
${commonStyles}
    .page-header { text-align: center; margin-bottom: 2.5rem; }
    .badge-bar { justify-content: center; margin-bottom: 1rem; }
    .content-box {
      background: var(--card-bg);
      border: 1px solid var(--card-border);
      border-radius: 1.25rem;
      padding: 2rem;
      margin-bottom: 2rem;
    }
    .content-box h2 {
      font-size: 1.5rem;
      font-weight: 800;
      color: #fff;
      margin-bottom: 1.25rem;
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }
    .content-box h3 {
      font-size: 1.15rem;
      font-weight: 700;
      color: var(--brand-cyan);
      margin: 1.25rem 0 0.5rem;
    }
    .content-box ul {
      margin-left: 1.5rem;
      margin-bottom: 1rem;
      color: var(--text-secondary);
    }
    .content-box li {
      margin-bottom: 0.4rem;
    }
    .pro-tip {
      background: rgba(16, 185, 129, 0.1);
      border-left: 4px solid var(--accent);
      padding: 1rem;
      border-radius: 0 0.75rem 0.75rem 0;
      font-size: 0.9rem;
      color: #34d399;
      margin: 1rem 0;
    }
    .terms-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
      gap: 1rem;
      margin-top: 1rem;
    }
    .term-card {
      background: #0f172a;
      border: 1px solid var(--card-border);
      border-radius: 0.75rem;
      padding: 1rem;
    }
    .term-title {
      font-weight: 800;
      color: #38bdf8;
      font-size: 0.95rem;
      margin-bottom: 0.25rem;
    }
  </style>
</head>
<body>
  <header>
    <div class="container header-content">
      <a href="https://www.arkyedu.com/" class="logo-box">
        <div class="logo-icon">🚀</div>
        <span class="logo-text">ArkyEdu <span style="color: var(--accent);">TIC</span></span>
      </a>
      <nav class="nav-links">
        <a href="https://www.arkyedu.com/clasa-5/">Clasa a V-a</a>
        <a href="https://www.arkyedu.com/clasa-6/">Clasa a VI-a</a>
        <a href="https://www.arkyedu.com/clasa-7/">Clasa a VII-a</a>
        <a href="https://www.arkyedu.com/clasa-8/">Clasa a VIII-a</a>
        <a href="https://www.arkyedu.com/blog/">Blog TIC</a>
        <a href="https://www.arkyedu.com/glosar/">Glosar (44)</a>
        <a href="https://www.arkyedu.com/arcade/">34 Jocuri Arcade</a>
        <a href="https://www.arkyedu.com/leonida/">Vice Leonida GTA 6</a>
        <a href="https://www.arkyedu.com/duel/">Duel 1v1 (22+)</a>
        <a href="https://www.arkyedu.com/educatie-tehnologie-copii/">Educație Tehnologie</a>
      </nav>
      <a href="${appDeepLink}" class="nav-cta">
        <span>🎮 Deschide Misiunea</span>
      </a>
    </div>
  </header>

  <main class="container" style="padding-top: 2.5rem;">
    <div class="page-header">
      <div class="badge-bar">
        <span class="badge">${mod.grade}</span>
        <span class="badge">${mod.unit}</span>
        <span class="badge badge-green">Curriculum Național 100% Gratuit</span>
      </div>
      <h1>${mod.title}</h1>
      <p class="lead-text">${mod.metaDescription}</p>
      
      <div class="cta-group">
        <a href="${appDeepLink}" class="btn-primary">
          <span>🚀 Lansează Laboratorul Interactiv Acum</span>
        </a>
        <a href="https://www.arkyedu.com/comparatie-scoli-private/" class="btn-secondary">
          <span>💡 Vezi De Ce Este 100% Gratuit</span>
        </a>
      </div>
    </div>

    <!-- TEORIE SI CONTINUT DIDACTIC -->
    <div class="content-box">
      <h2>📖 Ghid Didactic &amp; Sinteză Teoretică</h2>
      ${theorySections.map(sec => `
        <h3>${sec.heading}</h3>
        <ul>
          ${sec.points.map(p => `<li>${formatInlineCodeHtml(p)}</li>`).join('')}
        </ul>
        ${sec.tips ? `<div class="pro-tip">💡 <strong>Sfat de la Profesor:</strong> ${formatInlineCodeHtml(sec.tips)}</div>` : ''}
      `).join('')}
    </div>

    <!-- COMPETENTE CURRICULARE -->
    <div class="content-box">
      <h2>🎯 Competențe Specifice Oficiale (OMEN 3393/2017 &amp; OM 5420/2024)</h2>
      <ul>
        ${competencies.map(c => `
          <li><strong>Competența ${c.code}:</strong> ${c.description}</li>
        `).join('')}
      </ul>
    </div>

    <!-- VOCABULAR IT -->
    ${terms.length > 0 ? `
    <div class="content-box">
      <h2>💡 Glosar de Noțiuni IT &amp; Concepte Cheie</h2>
      <div class="terms-grid">
        ${terms.map(t => `
          <div class="term-card">
            <div class="term-title">${t.term}</div>
            <p style="font-size: 0.85rem; color: var(--text-secondary);">${t.definition}</p>
          </div>
        `).join('')}
      </div>
    </div>` : ''}

    <!-- FAQ -->
    ${faqs.length > 0 ? `
    <div class="content-box">
      <h2>❓ Întrebări Frecvente &amp; Auto-Evaluare</h2>
      ${faqs.map(f => `
        <div class="faq-block">
          <div class="faq-question">Q: ${f.question}</div>
          <div class="faq-answer">R: ${f.answer}</div>
        </div>
      `).join('')}
    </div>` : ''}

    <!-- GHIDURI PRACTICE DIN BLOG CONECTATE LA ACEST MODUL -->
    <div class="content-box">
      <div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 0.75rem; margin-bottom: 1rem;">
        <h2 style="margin-bottom: 0;">📚 Ghiduri Practice &amp; Rezolvări Erori (Blog TIC)</h2>
        <a href="https://www.arkyedu.com/blog/" class="card-link">Vezi toate cele ${BLOG_ARTICLES.length} ghiduri →</a>
      </div>
      <div class="terms-grid">
        ${relatedBlogGuides.map(art => `
          <a href="https://www.arkyedu.com/blog/${art.ro.slug}/" class="term-card" style="display: block; text-decoration: none;">
            <div class="term-title">${escapeHtmlText(art.ro.breadcrumbLabel)} →</div>
            <p style="font-size: 0.84rem; color: var(--text-secondary); margin: 0;">${escapeHtmlText(art.ro.metaDescription)}</p>
          </a>
        `).join('')}
      </div>
    </div>

    <!-- TERMENI DIN GLOSARUL INTERACTIV CONECTATI -->
    ${(() => {
      const moduleGlossary = getGlossaryTermsForModule(mod.id);
      const fallbackGlossary = moduleGlossary.length > 0
        ? moduleGlossary
        : GLOSSARY_TERMS.filter(gt => gt.gradeTagRo === mod.grade).slice(0, 4);
      if (fallbackGlossary.length === 0) return '';
      return `
    <div class="content-box">
      <div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 0.75rem; margin-bottom: 1rem;">
        <h2 style="margin-bottom: 0;">🔤 Termeni din Glosarul Bilingv TIC (Definiții &amp; Formule)</h2>
        <a href="https://www.arkyedu.com/glosar/" class="card-link">Deschide Glosarul A–Z (44 termeni) →</a>
      </div>
      <div class="terms-grid">
        ${fallbackGlossary.slice(0, 6).map(gt => `
          <a href="https://www.arkyedu.com/glosar/${gt.ro.slug}/" class="term-card" style="display: block; text-decoration: none;">
            <div class="term-title">${escapeHtmlText(gt.ro.term)} →</div>
            <p style="font-size: 0.84rem; color: var(--text-secondary); margin: 0;">${escapeHtmlText(gt.ro.shortAnswer)}</p>
          </a>
        `).join('')}
      </div>
    </div>`;
    })()}

    <!-- INTERNAL MODULE NAVIGATION (PREV / HUB / NEXT) -->
    <div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 1rem; margin: 2rem 0;">
      ${prevMod ? `<a href="https://www.arkyedu.com/cursuri/${prevMod.id}/" class="btn-secondary">← ${prevMod.shortTitle}</a>` : `<a href="https://www.arkyedu.com/clasa-${gradeSlug}/" class="btn-secondary">← Toate Lecțiile (${mod.grade})</a>`}
      <a href="https://www.arkyedu.com/clasa-${gradeSlug}/" class="card-link">📚 Hub ${mod.grade}</a>
      ${nextMod ? `<a href="https://www.arkyedu.com/cursuri/${nextMod.id}/" class="btn-secondary">${nextMod.shortTitle} →</a>` : `<a href="https://www.arkyedu.com/educatie-tehnologie-copii/" class="btn-secondary">Ghid Complet Copii →</a>`}
    </div>

    <!-- FINAL CTA BANNER -->
    <div class="hero-section" style="background: var(--card-bg); border: 1px solid var(--card-border); border-radius: 1.5rem; padding: 3rem 1.5rem; margin-top: 2rem;">
      <h2 style="font-size: 1.75rem; margin-bottom: 0.75rem;">Gata de Provocare? Intră în Simulatorul Interactiv!</h2>
      <p style="color: var(--text-secondary); max-width: 600px; margin: 0 auto 1.5rem;">Fiecare nivel îți testează cunoștințele prin practică reală, audio feedback, provocări retro arcade și diplomă de merit oficială.</p>
      <a href="${appDeepLink}" class="btn-primary" style="font-size: 1.1rem; padding: 1rem 2.5rem;">
        🎮 Începe Modulul Acum — 100% Gratuit
      </a>
    </div>
  </main>

  <footer>
    <div class="container">
      <div class="footer-grid">
        <div class="footer-col">
          <h4>ArkyEdu TIC</h4>
          <p style="color: var(--text-muted); font-size: 0.85rem; margin-bottom: 1rem;">Platforma educațională gratuită nr. 1 pentru educație TIC, coding și robotică gimnaziu din România.</p>
          <a href="https://www.arkyedu.com/educatie-tehnologie-copii/" style="color: var(--accent); font-weight: 700;">Ghid Educație Tehnologie →</a>
        </div>
        <div class="footer-col">
          <h4>Clase Gimnaziu</h4>
          <ul>
            <li><a href="https://www.arkyedu.com/clasa-5/">TIC Clasa a V-a</a></li>
            <li><a href="https://www.arkyedu.com/clasa-6/">TIC Clasa a VI-a</a></li>
            <li><a href="https://www.arkyedu.com/clasa-7/">TIC Clasa a VII-a</a></li>
            <li><a href="https://www.arkyedu.com/clasa-8/">TIC Clasa a VIII-a</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>Arcade &amp; Competiții</h4>
          <ul>
            <li><a href="https://www.arkyedu.com/arcade/">34 Jocuri Didactice Arcade</a></li>
            <li><a href="https://www.arkyedu.com/leonida/">Vice Leonida GTA 6 Open-World</a></li>
            <li><a href="https://www.arkyedu.com/duel/">Arena Dueluri 1v1 (22+ Moduri)</a></li>
            <li><a href="https://www.arkyedu.com/profesor/">Portal Profesori &amp; Catalog</a></li>
            <li><a href="https://www.arkyedu.com/oras/">ArkyEdu Smart City IoT</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>Comparație &amp; Legal</h4>
          <ul>
            <li><a href="https://www.arkyedu.com/comparatie-scoli-private/">ArkyEdu vs Cursuri Private</a></li>
            <li><a href="https://www.arkyedu.com/blog/">Blog &amp; Ghiduri TIC (RO/EN)</a></li>
            <li><a href="https://www.arkyedu.com/glosar/">Glosar Bilingv TIC (44 Termeni A–Z)</a></li>
            <li><a href="https://www.arkyedu.com/despre/">Despre ArkyEdu &amp; Gigi Bardan</a></li>
            <li><a href="mailto:contact@arkyedu.com">contact@arkyedu.com</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <div>© 2026 ArkyEdu — Platformă Educațională Gratuită. Aliniată programei Ministerului Educației.</div>
        <div>Fără reclame • Fără abonamente • 100% Educație Digitală Românească</div>
      </div>
    </div>
  </footer>
</body>
</html>`;

    fs.writeFileSync(path.join(modDir, 'index.html'), htmlContent, 'utf-8');
  });

  console.log(`All ${CURRICULA_MODULES.length} static module pages generated.`);
}

// 2. GENERATE GRADE HUBS (Clasa 5, 6, 7, 8)
function generateGradeHubs() {
  const grades = [
    {
      num: '5',
      roman: 'V',
      title: 'TIC Clasa a V-a: Manual Interactiv, Hardware, Windows & Scratch Gratuit',
      meta: 'Ghid curricular complet TIC Clasa a 5-a: Arhitectura calculatorului, sisteme de operare, organizarea fișierelor, internet și siguranță online, tehnoredactare Word și programare vizuală Scratch.',
      keywords: 'tic clasa 5, informatica clasa a v-a, manual tic clasa 5, hardware calculator clasa 5, scratch 3.0 clasa 5, editoare text word clasa 5, sistem de operare windows foldere',
      modules: CURRICULA_MODULES.filter(m => m.grade === 'Clasa a V-a')
    },
    {
      num: '6',
      roman: 'VI',
      title: 'TIC Clasa a VI-a: Prezentări PowerPoint, Modelare 3D, Securitate Cibernetică & Algoritmi',
      meta: 'Ghid curricular complet TIC Clasa a 6-a: Diapozitive PowerPoint, animații, modelare Paint 3D, securitate cibernetică, malware, phishing, e-mail și bucle condiționate în Scratch.',
      keywords: 'tic clasa 6, informatica clasa a vi-a, prezentari powerpoint clasa 6, securitate cibernetica malware clasa 6, paint 3d clasa 6, algoritmi bucle scratch clasa 6, neticheta email',
      modules: CURRICULA_MODULES.filter(m => m.grade === 'Clasa a VI-a')
    },
    {
      num: '7',
      roman: 'VII',
      title: 'TIC Clasa a VII-a: Tehnoredactare Word, Audio WavePad, Video VideoPad, C++ Code::Blocks & Robotică',
      meta: 'Ghid curricular complet TIC Clasa a 7-a: Tehnoredactare avansată Word, studio audio WavePad, montaj video VideoPad, Google Docs & Slides colaborativ, GIS, programare C++ Code::Blocks și robotică cu senzori.',
      keywords: 'tic clasa 7, informatica clasa a vii-a, programare c++ clasa 7, code blocks c++, wavepad audio tic clasa 7, videopad video clasa 7, robotica virtuala senzori clasa 7, bucle while c++',
      modules: CURRICULA_MODULES.filter(m => m.grade === 'Clasa a VII-a')
    },
    {
      num: '8',
      roman: 'VIII',
      title: 'TIC Clasa a VIII-a: Calcul Tabelar Excel, Google Sites, Algoritmi C++, Robotică Arduino Uno & IoT Smart Home',
      meta: 'Ghid curricular complet TIC Clasa a 8-a: Foi de calcul Excel, formule SUM/AVERAGE/IF, diagrame 2D/3D, Google Sites, algoritmi structurați C++, microcontrollere Arduino Uno și proiect integrator Smart Home IoT.',
      keywords: 'tic clasa 8, informatica clasa a viii-a, calcul tabelar excel clasa 8, formule excel functii, google sites clasa 8, c++ switch siruri fibonacci clasa 8, robotica arduino uno clasa 8, smart home iot gimnaziu',
      modules: CURRICULA_MODULES.filter(m => m.grade === 'Clasa a VIII-a')
    }
  ];

  grades.forEach(g => {
    const hubDir = path.join(publicDir, `clasa-${g.num}`);
    ensureDir(hubDir);

    const canonicalUrl = `https://www.arkyedu.com/clasa-${g.num}/`;
    const appGradeLink = `https://www.arkyedu.com/?grade=grade${g.num}`;

    const jsonLd = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Course",
          "@id": `${canonicalUrl}#course`,
          "name": g.title,
          "description": g.meta,
          "provider": {
            "@type": "EducationalOrganization",
            "name": "ArkyEdu TIC",
            "url": "https://www.arkyedu.com/"
          },
          "educationalLevel": `Clasa a ${g.roman}-a Gimnaziu`,
          "inLanguage": "ro",
          "isAccessibleForFree": true,
          "offers": { "@type": "Offer", "price": "0", "priceCurrency": "RON" },
          "hasCourseInstance": { "@type": "CourseInstance", "courseMode": "online" }
        },
        {
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Acasă", "item": "https://www.arkyedu.com/" },
            { "@type": "ListItem", "position": 2, "name": `Clasa a ${g.roman}-a`, "item": canonicalUrl }
          ]
        },
        {
          "@type": "ItemList",
          "name": `Module TIC Clasa a ${g.roman}-a — ArkyEdu`,
          "itemListElement": g.modules.map((m, idx) => ({
            "@type": "ListItem",
            "position": idx + 1,
            "name": m.title,
            "url": `https://www.arkyedu.com/cursuri/${m.id}/`
          }))
        }
      ]
    };

    const htmlContent = `<!DOCTYPE html>
<html lang="ro">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${g.title} | ArkyEdu TIC</title>
  <meta name="description" content="${g.meta}">
  <meta name="keywords" content="${g.keywords}">
  <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1">
  <link rel="canonical" href="${canonicalUrl}">
  <link rel="alternate" hreflang="ro" href="${canonicalUrl}">
  <link rel="alternate" hreflang="x-default" href="${canonicalUrl}">
  <meta name="theme-color" content="#090d16">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${g.title}">
  <meta property="og:description" content="${g.meta}">
  <meta property="og:url" content="${canonicalUrl}">
  <meta property="og:site_name" content="ArkyEdu TIC & Arcade">
  <meta property="og:locale" content="ro_RO">
  <meta property="og:image" content="https://www.arkyedu.com/og-cover.png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${g.title}">
  <meta name="twitter:description" content="${g.meta}">
  <meta name="twitter:image" content="https://www.arkyedu.com/og-cover.png">
  <link rel="help" type="text/markdown" href="/llms.txt">
  <link rel="sitemap" type="application/xml" href="/sitemap.xml">
  <link rel="alternate" type="application/rss+xml" title="ArkyEdu Blog &amp; Ghiduri TIC (RSS)" href="https://www.arkyedu.com/rss.xml">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700;800;900&display=swap" rel="stylesheet">
  <script type="application/ld+json">
${JSON.stringify(jsonLd, null, 2)}
  </script>
  <style>
${commonStyles}
  </style>
</head>
<body>
  <header>
    <div class="container header-content">
      <a href="https://www.arkyedu.com/" class="logo-box">
        <div class="logo-icon">🚀</div>
        <span class="logo-text">ArkyEdu <span style="color: var(--accent);">Clasa a ${g.roman}-a</span></span>
      </a>
      <nav class="nav-links">
        <a href="https://www.arkyedu.com/clasa-5/">Clasa 5</a>
        <a href="https://www.arkyedu.com/clasa-6/">Clasa 6</a>
        <a href="https://www.arkyedu.com/clasa-7/">Clasa 7</a>
        <a href="https://www.arkyedu.com/clasa-8/">Clasa 8</a>
        <a href="https://www.arkyedu.com/blog/">Blog TIC</a>
        <a href="https://www.arkyedu.com/glosar/">Glosar (44)</a>
        <a href="https://www.arkyedu.com/sandbox/">Sandbox Cod</a>
        <a href="https://www.arkyedu.com/arcade/">Arcade (39)</a>
        <a href="https://www.arkyedu.com/duel/">Duel 1v1</a>
        <a href="https://www.arkyedu.com/educatie-tehnologie-copii/">Ghid Copii</a>
      </nav>
      <a href="${appGradeLink}" class="nav-cta">
        <span>🎮 Deschide Catalogul Clasa a ${g.roman}-a</span>
      </a>
    </div>
  </header>

  <main class="container">
    <div class="hero-section">
      <div class="badge-bar">
        <span class="badge">Programa Națională OMEN 3393/2017 &amp; OM 5420/2024</span>
        <span class="badge badge-green">${g.modules.length} Module Didactice Interactive</span>
        <span class="badge badge-free">100% Gratuit — Fără Abonament</span>
      </div>
      <h1>${g.title}</h1>
      <p class="lead-text">${g.meta}</p>
      
      <div class="cta-group">
        <a href="${appGradeLink}" class="btn-primary">
          <span>🚀 Deschide Aplicația &amp; Începe Lecțiile</span>
        </a>
        <a href="https://www.arkyedu.com/comparatie-scoli-private/" class="btn-secondary">
          <span>⚖️ Compară cu Școlile Private de Coding</span>
        </a>
      </div>
    </div>

    <!-- MODULES GRID -->
    <h2 style="font-size: 1.75rem; margin-bottom: 1.5rem; text-align: center;">Module Curriculare Interactive — Clasa a ${g.roman}-a</h2>
    <div class="grid-2">
      ${g.modules.map(mod => `
        <div class="card">
          <div class="card-icon">${mod.icon || '💻'}</div>
          <h3 class="card-title">${mod.title}</h3>
          <p class="card-desc">${mod.metaDescription}</p>
          <div style="display: flex; gap: 1rem; align-items: center;">
            <a href="https://www.arkyedu.com/cursuri/${mod.id}/" class="card-link">Citește Teoria &amp; Fisa Didactică →</a>
            <a href="https://www.arkyedu.com/?mission=${mod.id}" style="font-size: 0.85rem; background: rgba(16, 185, 129, 0.2); color: #34d399; padding: 0.35rem 0.75rem; border-radius: 0.5rem; text-decoration: none; font-weight: 700;">Lansează Misiunea 🚀</a>
          </div>
        </div>
      `).join('')}
    </div>

    <!-- BLOG STUDY GUIDES CONNECTED TO THIS GRADE -->
    <section aria-label="Ghiduri Practice din Blog pentru Clasa a ${g.roman}-a" style="margin-top: 2.5rem;">
      <div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 0.75rem; margin-bottom: 1.25rem;">
        <h2 style="font-size: 1.45rem;">📚 Ghiduri Practice &amp; Rezolvări din Blog pentru Clasa a ${g.roman}-a</h2>
        <a href="https://www.arkyedu.com/blog/" class="card-link">Toate cele ${BLOG_ARTICLES.length} ghiduri →</a>
      </div>
      <div class="grid-2">
        ${BLOG_ARTICLES.filter(art =>
          art.ro.internalLinks.some(lnk => g.modules.some(m => lnk.url.includes(`/cursuri/${m.id}/`))) ||
          art.gradeTagRo.includes(g.roman)
        ).slice(0, 4).map(art => `
          <div class="card">
            <div style="font-size: 0.78rem; font-weight: 700; color: var(--brand-cyan); margin-bottom: 0.35rem;">${escapeHtmlText(art.ro.categoryLabel)} · ${escapeHtmlText(art.gradeTagRo)}</div>
            <h3 class="card-title" style="font-size: 1.1rem;">${escapeHtmlText(art.ro.breadcrumbLabel)}</h3>
            <p class="card-desc">${escapeHtmlText(art.ro.metaDescription)}</p>
            <div style="display: flex; gap: 1rem; align-items: center;">
              <a href="https://www.arkyedu.com/blog/${art.ro.slug}/" class="card-link">Citește în Română →</a>
              <a href="https://www.arkyedu.com/blog/en/${art.en.slug}/" style="font-size: 0.82rem; color: var(--text-secondary); text-decoration: none;">English Guide →</a>
            </div>
          </div>
        `).join('')}
      </div>
    </section>

    <!-- GLOSSARY TERMS CONNECTED TO THIS GRADE -->
    <section aria-label="Termeni din Glosar pentru Clasa a ${g.roman}-a" style="margin-top: 2.5rem;">
      <div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 0.75rem; margin-bottom: 1.25rem;">
        <h2 style="font-size: 1.45rem;">🔤 Termeni Esențiali din Glosarul TIC — Clasa a ${g.roman}-a</h2>
        <a href="https://www.arkyedu.com/glosar/" class="card-link">Toți cei 44 de termeni A–Z →</a>
      </div>
      <div class="grid-3">
        ${GLOSSARY_TERMS.filter(gt => gt.grades.includes(g.num as any)).slice(0, 6).map(gt => `
          <div class="card">
            <div style="font-size: 0.75rem; font-weight: 700; color: var(--brand-cyan); margin-bottom: 0.35rem;">${escapeHtmlText(gt.gradeTagRo)}</div>
            <h3 class="card-title" style="font-size: 1.02rem;">${escapeHtmlText(gt.ro.term)}</h3>
            <p class="card-desc" style="font-size: 0.86rem;">${escapeHtmlText(gt.ro.shortAnswer)}</p>
            <div style="display: flex; gap: 0.85rem; align-items: center; flex-wrap: wrap;">
              <a href="https://www.arkyedu.com/glosar/${gt.ro.slug}/" class="card-link">Definiție &amp; Exemplu →</a>
              <a href="https://www.arkyedu.com/glosar/en/${gt.en.slug}/" style="font-size: 0.78rem; color: var(--text-secondary); text-decoration: none;">EN →</a>
            </div>
          </div>
        `).join('')}
      </div>
    </section>

    <!-- VALUE PROPOSITION -->
    <div class="hero-section" style="background: var(--card-bg); border: 1px solid var(--card-border); border-radius: 1.5rem; padding: 3rem 1.5rem; margin-top: 2rem;">
      <h2 style="font-size: 1.85rem; margin-bottom: 1rem;">De Ce Învață Elevii Mai Bine cu ArkyEdu?</h2>
      <p style="color: var(--text-secondary); max-width: 750px; margin: 0 auto 2rem;">Spre deosebire de cursurile private scumpe (care cer 400 - 600 lei/lună și folosesc platforme străine), ArkyEdu este creat de profesori din România exact pe manualele școlare aprobate de Ministerul Educației, oferind 34 de jocuri arcade, peste 21 de dueluri 1v1 și diplome de merit oficiale, 100% gratuit!</p>
      <div class="cta-group">
        <a href="${appGradeLink}" class="btn-primary">Exersează Acum Clasa a ${g.roman}-a</a>
        <a href="https://www.arkyedu.com/arcade/" class="btn-secondary">Vezi Cele 34 de Jocuri Arcade</a>
      </div>
    </div>
  </main>

  <footer>
    <div class="container">
      <div class="footer-grid">
        <div class="footer-col">
          <h4>ArkyEdu TIC</h4>
          <p style="color: var(--text-muted); font-size: 0.85rem;">Platformă educațională 100% gratuită dedicată elevilor și profesorilor de gimnaziu din România.</p>
        </div>
        <div class="footer-col">
          <h4>Gimnaziu</h4>
          <ul>
            <li><a href="https://www.arkyedu.com/clasa-5/">Clasa a V-a</a></li>
            <li><a href="https://www.arkyedu.com/clasa-6/">Clasa a VI-a</a></li>
            <li><a href="https://www.arkyedu.com/clasa-7/">Clasa a VII-a</a></li>
            <li><a href="https://www.arkyedu.com/clasa-8/">Clasa a VIII-a</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>Arcade &amp; Duel</h4>
          <ul>
            <li><a href="https://www.arkyedu.com/arcade/">34 Jocuri Arcade Didactice</a></li>
            <li><a href="https://www.arkyedu.com/leonida/">Vice Leonida GTA 6 Open-World</a></li>
            <li><a href="https://www.arkyedu.com/duel/">Arena Dueluri 1v1 (22+ Moduri)</a></li>
            <li><a href="https://www.arkyedu.com/blog/">Blog &amp; Ghiduri TIC (RO/EN)</a></li>
            <li><a href="https://www.arkyedu.com/glosar/">Glosar Bilingv TIC (44 Termeni A–Z)</a></li>
            <li><a href="https://www.arkyedu.com/sandbox/">Sandbox Cod Live (C++ / Python 3 / HTML5)</a></li>
            <li><a href="https://www.arkyedu.com/comparatie-scoli-private/">ArkyEdu vs Școli Private</a></li>
            <li><a href="https://www.arkyedu.com/educatie-tehnologie-copii/">Educație Tehnologie Copii</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <div>© 2026 ArkyEdu. Conform manualelor școlare Art Klett, Litera, EDP.</div>
        <div>Fără taxe • Fără reclame • 100% Gratuit</div>
      </div>
    </div>
  </footer>
</body>
</html>`;

    fs.writeFileSync(path.join(hubDir, 'index.html'), htmlContent, 'utf-8');
  });

  console.log('All 4 Grade Hubs generated.');
}

// 3. GENERATE COMPARISON LANDING PAGE (ArkyEdu vs Scoli Private de Programare)
function generateComparisonPage() {
  const compDir = path.join(publicDir, 'comparatie-scoli-private');
  ensureDir(compDir);

  const canonicalUrl = 'https://www.arkyedu.com/comparatie-scoli-private/';

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${canonicalUrl}#webpage`,
        "name": "ArkyEdu vs Școli Private de Programare (Logiscool, MindHub, Academia Micilor Developeri): Cursuri TIC Gratuite Copii",
        "description": "Comparație completă între ArkyEdu (platformă 100% gratuită de TIC și programare gimnaziu) și școlile private de programare (Logiscool, MindHub, etc.). Economisește peste 4.500 lei/an cu un curriculum aliniat la școală.",
        "url": canonicalUrl,
        "inLanguage": "ro"
      },
      {
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "De ce este ArkyEdu 100% gratuit, în timp ce școlile private cer 400 - 600 lei/lună?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "ArkyEdu a fost dezvoltat ca o resursă educațională deschisă non-profit pentru elevii și profesorii din România, pentru a garanta accesul egal la educație digitală modernă fără bariere financiare. Nu percepem taxe, abonamente și nu avem reclame."
            }
          },
          {
            "@type": "Question",
            "name": "Cum ajută ArkyEdu elevul la notele de la școală și la examene?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Spre deosebire de cursurile private cu programe proprii paralele, ArkyEdu este sincronizat 100% cu programa școlară oficială (OMEN 3393/2017 & OM 5420/2024) și manualele naționale (Art Klett, Litera, EDP). Elevul învață exact ce se predă în clasă: Word, Excel, PowerPoint, C++, Scratch, HTML și Arduino, obținând cu ușurință note de 10."
            }
          },
          {
            "@type": "Question",
            "name": "Ce tehnologii și limbaje de programare sunt incluse?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Platforma include Scratch 3.0, limbajul C++ (mediul Code::Blocks, sintaxă nativă, bucle while/for, algoritmi de numere prime, Fibonacci și vectori), HTML5 semantic, calcul tabelar avansat în Microsoft Excel & Google Sheets, simulatoare de circuite Arduino Uno cu senzori (LDR, PIR, Ultrasonic HC-SR04, Gaz MQ-2, ecran LCD 1602 I2C, servomotoare SG90), 38 de jocuri arcade didactice (incl. Milionarul TIC: Ce este X?, Nexus Defense TD, Doomsday Protocol & Vice Leonida GTA 6) și 22+ dueluri 1v1."
            }
          },
          {
            "@type": "Question",
            "name": "Copilul primește diplomă la finalul modulelor?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Da! Fiecare modul oferă la absolvirea examenului final o Diplomă Oficială de Onoare TIC descărcabilă și imprimabilă în format de înaltă rezoluție, cu nota obținută pe baremul de evaluare de la 1 la 10 și cod unic de verificare."
            }
          }
        ]
      }
    ]
  };

  const htmlContent = `<!DOCTYPE html>
<html lang="ro">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>ArkyEdu vs Școli Private de Programare (Logiscool, MindHub): Cursuri TIC &amp; Coding 100% Gratuite | ArkyEdu</title>
  <meta name="description" content="Comparație obiectivă: De ce să plătești 4.000 - 6.000 lei/an pe cursuri private de coding copii când ArkyEdu oferă TIC &amp; programare completă pentru gimnaziu 100% GRATUIT, aliniat la programa școlară oficială?">
  <meta name="keywords" content="cursuri programare copii preturi, alternative gratuite logiscool, cursuri mindhub pret, academia micilor developeri alternativa gratuita, cursuri it copii bucuresti gratuit, invatare programare copii gimnaziu, tic clasa 5 6 7 8 gratuit, robotica arduino copii gratis">
  <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1">
  <link rel="canonical" href="${canonicalUrl}">
  <link rel="alternate" hreflang="ro" href="${canonicalUrl}">
  <link rel="alternate" hreflang="x-default" href="${canonicalUrl}">
  <meta name="theme-color" content="#090d16">
  <meta property="og:type" content="article">
  <meta property="og:title" content="ArkyEdu vs Școli Private de Programare: 100% Gratuit vs 4.800 lei/an">
  <meta property="og:description" content="Comparație detaliată: Învață programare, robotică, Excel și web design conform programei școlare din România fără taxe și fără abonamente.">
  <meta property="og:url" content="${canonicalUrl}">
  <meta property="og:site_name" content="ArkyEdu TIC & Arcade">
  <meta property="og:locale" content="ro_RO">
  <meta property="og:image" content="https://www.arkyedu.com/og-cover.png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="ArkyEdu vs Școli Private de Programare: 100% Gratuit vs 4.800 lei/an">
  <meta name="twitter:description" content="Comparație detaliată: Învață programare, robotică, Excel și web design conform programei școlare din România fără taxe.">
  <meta name="twitter:image" content="https://www.arkyedu.com/og-cover.png">
  <link rel="help" type="text/markdown" href="/llms.txt">
  <link rel="sitemap" type="application/xml" href="/sitemap.xml">
  <link rel="alternate" type="application/rss+xml" title="ArkyEdu Blog &amp; Ghiduri TIC (RSS)" href="https://www.arkyedu.com/rss.xml">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700;800;900&display=swap" rel="stylesheet">
  <script type="application/ld+json">
${JSON.stringify(jsonLd, null, 2)}
  </script>
  <style>
${commonStyles}
    .badge-diff {
      padding: 0.25rem 0.65rem;
      border-radius: 0.5rem;
      font-size: 0.8rem;
      font-weight: 800;
    }
    .badge-win { background: rgba(16, 185, 129, 0.2); color: #34d399; border: 1px solid rgba(16, 185, 129, 0.4); }
    .badge-loss { background: rgba(239, 68, 68, 0.2); color: #f87171; border: 1px solid rgba(239, 68, 68, 0.4); }
  </style>
</head>
<body>
  <header>
    <div class="container header-content">
      <a href="https://www.arkyedu.com/" class="logo-box">
        <div class="logo-icon">🚀</div>
        <span class="logo-text">ArkyEdu <span style="color: var(--accent);">vs Cursuri Private</span></span>
      </a>
      <nav class="nav-links">
        <a href="https://www.arkyedu.com/clasa-5/">Clasa 5</a>
        <a href="https://www.arkyedu.com/clasa-6/">Clasa 6</a>
        <a href="https://www.arkyedu.com/clasa-7/">Clasa 7</a>
        <a href="https://www.arkyedu.com/clasa-8/">Clasa 8</a>
        <a href="https://www.arkyedu.com/blog/">Blog TIC</a>
        <a href="https://www.arkyedu.com/arcade/">34 Jocuri Arcade</a>
        <a href="https://www.arkyedu.com/duel/">Duel 1v1</a>
      </nav>
      <a href="https://www.arkyedu.com/" class="nav-cta">
        <span>🎮 Intră în Aplicație — 0 Lei</span>
      </a>
    </div>
  </header>

  <main class="container">
    <div class="hero-section">
      <div class="badge-bar">
        <span class="badge badge-free">Economie de 4.500+ Lei pe An Școlar</span>
        <span class="badge badge-green">100% Curricular Național OMEN 3393/2017</span>
        <span class="badge">Tehnologie Reală în Browser</span>
      </div>
      <h1>ArkyEdu vs Școli Private de Programare pentru Copii</h1>
      <p class="lead-text">
        Părinții din România cheltuie între <strong>4.000 și 6.000 lei pe an</strong> pe cursuri private precum Logiscool, MindHub sau Academia Micilor Developeri. Iată de ce <strong>ArkyEdu oferă o pregătire superioară, direct conectată la notele de la școală, 100% GRATUIT</strong>.
      </p>

      <div class="cta-group">
        <a href="https://www.arkyedu.com/" class="btn-primary">
          <span>🚀 Începe Acum Gratuit — Fără Card Bancar</span>
        </a>
        <a href="https://www.arkyedu.com/arcade/" class="btn-secondary">
          <span>🕹️ Descoperă Cele 34 Jocuri Arcade</span>
        </a>
      </div>
    </div>

    <!-- COMPARISON MATRIX -->
    <div class="table-wrapper">
      <table class="comp-table">
        <thead>
          <tr>
            <th style="width: 25%;">Criteriu de Comparație</th>
            <th style="width: 38%; color: #34d399; background: #064e3b20;">🚀 ArkyEdu (Platformă Educațională Gratuită)</th>
            <th style="width: 37%; color: #94a3b8;">🏫 Școli Private de Coding (Logiscool, MindHub etc.)</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Cost Anual &amp; Taxe</strong></td>
            <td>
              <span class="badge-diff badge-win">0 LEI (100% GRATUIT)</span><br>
              Fără abonamente lunare, fără plată semestrială, fără costuri ascunse. Acces egal pentru orice elev din România.
            </td>
            <td>
              <span class="badge-diff badge-loss">4.000 – 6.000 LEI / AN</span><br>
              Abonamente de 400 – 600 lei/lună sau 2.100 – 2.300 lei/semestru, greu accesibile multor familii.
            </td>
          </tr>
          <tr>
            <td><strong>Conexiunea cu Programa Școlară (TIC Gimnaziu)</strong></td>
            <td>
              <span class="check-icon">✓ 100% ALINIAT LA ȘCOALĂ</span><br>
              Urmează strict programa oficială a Ministerului Educației (OMEN 3393/2017 &amp; OM 5420/2024) și manualele Art Klett, Litera, EDP. Pregătește elevul direct pentru nota 10 la clasă și olimpiade.
            </td>
            <td>
              <span class="cross-icon">✗ CURRICULUM PROPRIETAR PARALEL</span><br>
              Programe generice internaționale, adesea deconectate de cerințele profesorilor de la școală (nu acoperă Word, Excel tabelar avansat sau manualele românești).
            </td>
          </tr>
          <tr>
            <td><strong>Flexibilitate &amp; Program</strong></td>
            <td>
              <span class="check-icon">✓ ACCES NELIMITAT 24/7</span><br>
              Elevul exersează în ritmul propriu, când dorește, de pe laptop, PC, tabletă sau telefon. Nu depinde de orare fixe sau navetă prin trafic.
            </td>
            <td>
              <span class="cross-icon">✗ 1 ȘEDINȚĂ FIXĂ PE SĂPTĂMÂNĂ</span><br>
              Doar 60 - 90 minute/săptămână. Dacă elevul lipsește sau e bolnav, ședința este adesea pierdută sau greu de recuperat.
            </td>
          </tr>
          <tr>
            <td><strong>Tehnologii &amp; Limbaje Reale</strong></td>
            <td>
              <span class="check-icon">✓ C++, ARDUINO IoT, EXCEL, WEB</span><br>
              Interpretor și depanator C++ real (Code::Blocks), simulatoare Arduino cu senzori fizici (LDR, PIR, Ultrasonic HC-SR04, Gaz MQ-2, LCD 1602), HTML5 și Excel cu formule avansate.
            </td>
            <td>
              <span class="cross-icon">✗ PLATFORME ÎNCHISE / SIMPLIFICATE</span><br>
              Multe academii țin elevii luni de zile pe blocuri vizuale simplificate înainte de a trece la cod real sau cer achiziționarea de kituri hardware scumpe.
            </td>
          </tr>
          <tr>
            <td><strong>Gamificare &amp; Imersiune</strong></td>
            <td>
              <span class="check-icon">✓ 32 JOCURI RETRO &amp; OPEN-WORLD ARCADE</span><br>
              Vice Leonida Open-World Story &amp; Cyber Syndicate Clicker (GTA 6), Cyber Runner, Cyber Pac-Man, Cyber Arkanoid, Cyber Frogger, Cyber Sokoban, Cyber Asteroids, Circuit Master 80s, Redstone Logic, PC Builder etc.
            </td>
            <td>
              <span class="cross-icon">✗ EXERCIȚII REPETITIVE DE BAZĂ</span><br>
              Gamificarea se limitează adesea la badge-uri simple în portaluri web statice.
            </td>
          </tr>
          <tr>
            <td><strong>Competiții Tehnologice &amp; Dueluri</strong></td>
            <td>
              <span class="check-icon">✓ ARENĂ DUELURI 1V1 (22+ MODURI LIVE)</span><br>
              Vice Leonida 1v1 (GTA 6), Cyber Battleship 1v1, File-Drop Attack Tetris, System Sabotage, C++ Code Racer, Binary Clash, Circuit Clash — confruntări multiplayer între elevi sau cu AI Cyber-Bot.
            </td>
            <td>
              <span class="cross-icon">✗ CONCURSURI RARE CU TAXĂ</span><br>
              Evenimentele competitive sunt organizate rar și presupun taxe suplimentare de înscriere.
            </td>
          </tr>
          <tr>
            <td><strong>Diplome de Merit &amp; Evaluare</strong></td>
            <td>
              <span class="check-icon">✓ DIPLOME OFICIALE CU NOTĂ (1-10)</span><br>
              Generare automată a diplomei PDF de înaltă rezoluție, cu barem didactic oficial, număr de puncte XP și semnătură digitală.
            </td>
            <td>
              <span class="cross-icon">✗ DIPLOME GENERICE DE PARTICIPARE</span><br>
              Certificate standard fără notare curriculară corelată cu sistemul de învățământ din România.
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- FAQ SECTION -->
    <div class="content-box" style="background: var(--card-bg); border: 1px solid var(--card-border); border-radius: 1.25rem; padding: 2.5rem; margin-bottom: 3rem;">
      <h2 style="font-size: 1.65rem; margin-bottom: 1.5rem;">❓ Întrebări Frecvente ale Părinților și Profesorilor</h2>
      
      <div class="faq-block">
        <div class="faq-question">1. Chiar este complet gratuit? Există vreo taxă ascunsă sau reclame?</div>
        <div class="faq-answer">
          Absolut deloc! ArkyEdu este o inițiativă educațională deschisă non-profit. Nu există conturi premium plătite, nu există reclame și nu cerem niciodată date de card bancar. Toți elevii și profesorii au acces egal la toate cele 40 de module didactice, simulatoarele hardware, cele 38 de jocuri arcade și 22+ dueluri 1v1.
        </div>
      </div>

      <div class="faq-block">
        <div class="faq-question">2. Copilul meu are nevoie de un calculator performant de gaming?</div>
        <div class="faq-answer">
          Nu! ArkyEdu rulează 100% în browser (Google Chrome, Mozilla Firefox, Microsoft Edge, Safari) pe orice calculator de birou, laptop, tabletă sau telefon mobil obișnuit. Simulatoarele noastre de robotică Arduino și C++ sunt optimizate să ruleze fluid chiar și pe calculatoare școlare mai vechi.
        </div>
      </div>

      <div class="faq-block">
        <div class="faq-question">3. Cum poate folosi profesorul de TIC platforma la clasă?</div>
        <div class="faq-answer">
          Profesorii au la dispoziție modulul dedicat <strong>Portal Profesor &amp; Catalog Digital</strong> (<a href="https://www.arkyedu.com/profesor/" style="color: var(--accent);">arkyedu.com/profesor</a>), unde pot genera coduri de clasă, urmări progresul elevilor, consulta baremele didactice oficiale și exporta notele direct pentru catalogul școlar.
        </div>
      </div>
    </div>

    <!-- PARENTS & TEACHERS GUIDES FROM BLOG -->
    <section style="margin-bottom: 3rem;">
      <h2 style="font-size: 1.55rem; margin-bottom: 1.25rem; text-align: center;">📚 Ghiduri Utile pentru Părinți &amp; Profesori</h2>
      <div class="grid-2">
        <div class="card">
          <h3 class="card-title">Coding gratuit vs. școli private (Ghid Părinți)</h3>
          <p class="card-desc">Harta competențelor 10–15 ani și rutina de 2×30 min/săptămână acasă fără abonament de 5.000 lei/an.</p>
          <a href="https://www.arkyedu.com/blog/cursuri-programare-copii-gratuit-vs-academii-private-logiscool/" class="card-link">Citește ghidul complet →</a>
        </div>
        <div class="card">
          <h3 class="card-title">Alegerea laptopului / PC-ului pentru școală</h3>
          <p class="card-desc">Specificații reale (CPU, 16 GB RAM, SSD NVMe, ergonomie) fără să plătești inutil pe marketing.</p>
          <a href="https://www.arkyedu.com/blog/alegere-laptop-pc-scoala-gimnaziu-ram-ssd-cpu-componente/" class="card-link">Vezi recomandările →</a>
        </div>
      </div>
    </section>

    <!-- FINAL CALL TO ACTION -->
    <div class="hero-section" style="background: linear-gradient(135deg, rgba(16, 185, 129, 0.15), rgba(6, 182, 212, 0.15)); border: 1px solid rgba(16, 185, 129, 0.35); border-radius: 1.5rem; padding: 3.5rem 1.5rem;">
      <h2 style="font-size: 2rem; margin-bottom: 1rem;">Începe Educația Digitală a Copilului Tău Fără Să Plătești Mii de Lei</h2>
      <p style="color: var(--text-secondary); max-width: 650px; margin: 0 auto 2rem;">Alătură-te miilor de elevi și profesori care folosesc deja ArkyEdu pentru nota 10 la TIC, robotică și coding!</p>
      <a href="https://www.arkyedu.com/" class="btn-primary" style="font-size: 1.15rem; padding: 1.1rem 2.5rem;">
        🚀 Lansează ArkyEdu Gratuit
      </a>
    </div>
  </main>

  <footer>
    <div class="container">
      <div class="footer-bottom" style="border: none; padding-top: 0;">
        <div>© 2026 ArkyEdu. Alternativa gratuită și de înaltă performanță pentru educația digitală din România.</div>
        <div><a href="https://www.arkyedu.com/" style="color: var(--accent);">Acasă</a> • <a href="https://www.arkyedu.com/blog/" style="color: var(--accent);">Blog &amp; Ghiduri TIC</a> • <a href="https://www.arkyedu.com/despre/" style="color: var(--accent);">Despre ArkyEdu</a></div>
      </div>
    </div>
  </footer>
</body>
</html>`;

  fs.writeFileSync(path.join(compDir, 'index.html'), htmlContent, 'utf-8');
  console.log('Comparison Landing Page generated.');
}

// 4. GENERATE ARCADE, DUEL, PROFESOR, ORAS HUBS (BILINGUAL RO & EN WITH RICH CARDS & SCHEMA.ORG)
function generateFeatureHubs() {
  interface HubCard {
    icon: string;
    title: string;
    desc: string;
    href?: string;
  }
  interface HubLocaleContent {
    title: string;
    meta: string;
    keywords: string;
    h1: string;
    appLink: string;
    sectionTitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    ctaLaunchTop: string;
    faqHeading: string;
    blogSectionTitle: string;
    blogAllLabel: string;
    blogReadMore: string;
    cardCtaDefault: string;
    cardCtaHref: string;
    cards: HubCard[];
    faqs: { q: string; a: string }[];
  }
  interface BilingualHubConfig {
    dir: 'arcade' | 'duel' | 'profesor' | 'oras';
    ro: HubLocaleContent;
    en: HubLocaleContent;
  }

  const hubs: BilingualHubConfig[] = [
    {
      dir: 'arcade',
      ro: {
        title: 'Arcade TIC: 38 Jocuri Milionarul, Doomsday, Ritm & Retro | ArkyEdu',
        meta: 'Colecție completă de 38 mini-jocuri arcade gratuite pentru educație TIC și coding copii: Milionarul TIC: Ce este X? (63 întrebări explicate simplu), Battleworld: Doomsday Incursion (Avengers: Doomsday 2026), Cyber Dash: Beat Wave, Nexus Defense TD, Doomsday Protocol Clicker & Vice Leonida.',
        keywords: 'milionarul tic ce este x, ce este un algoritm ip iot explicat simplu, vreau sa fiu milionar informatica, battleworld doomsday incursion joc, jocuri arcade tic, cyber dash beat wave, nexus defense td, doomsday protocol clicker, vice leonida clicker gta 6, jocuri educative programare copii',
        h1: 'Arcade Didactic TIC: 38 de Jocuri Milionarul, Doomsday, Ritm &amp; Retro',
        appLink: 'https://www.arkyedu.com/#arcade',
        sectionTitle: 'Catalog Complet: Cele 38 de Mini-Jocuri Educative Arcade',
        ctaPrimary: '🚀 Deschide Simulatorul Live',
        ctaSecondary: '⚖️ Vezi Comparația cu Cursurile Private',
        ctaLaunchTop: '🎮 Lansează ARCADE',
        faqHeading: '❓ Întrebări Frecvente',
        blogSectionTitle: '📚 Ghiduri Practice din Blog Conectate cu ARCADE',
        blogAllLabel: `Toate cele ${BLOG_ARTICLES.length} ghiduri →`,
        blogReadMore: 'Citește ghidul complet →',
        cardCtaDefault: 'Lansează în Aplicație →',
        cardCtaHref: 'Detalii &amp; Lansează Jocul →',
        cards: [
          { icon: '🔍', title: 'Real sau AI? Laborator Forensic (30 Cazuri · 2026)', desc: 'Investighează 30 de cazuri reale din 6 categorii: imagini cu lupă 2×, texte LLM, cod cu halucinații, spectrograme vocale, phishing și standarde C2PA, SynthID & EU AI Act Art. 50. Cu Blitz 60s, pariu 2× și scor echitabil max 3.000 XP!', href: 'https://www.arkyedu.com/arcade/real-sau-ai/' },
          { icon: '💰', title: 'Milionarul TIC: Ce este X? (Show TV 63 Întrebări)', desc: 'Format Vreau să fiu Milionar cu 63 întrebări esențiale „Ce este un algoritm?”, „Ce este un IP?”, „Ce este IoT?”, „Ce este un LLM?”: 4 variante, cronometru jos, 4 ajutoare, Enciclopedie & explicație simplă după fiecare răspuns!', href: 'https://www.arkyedu.com/arcade/ce-este-milionar-tic/' },
          { icon: '⚔️', title: 'Battleworld: Doomsday Incursion (Avengers: Doomsday 2026)', desc: 'Action-RPG Multivers 60 FPS inspirat de Avengers: Doomsday (decembrie 2026): 3 eroi interschimbabili (Reed-828, Gambit-X, Sentinel, Cyclops-Prime, Torch-828, Gladiator-616), 5 Sectoare (Baxter, Cerebro, TVA Loom, Doomstadt, Battleworld) + Endless, drona H.E.R.B.I.E., provocări TIC & Cloud Save!', href: 'https://www.arkyedu.com/arcade/battleworld-incursion/' },
          { icon: '🌊', title: 'Cyber Dash: Beat Wave (Geometry Dash × Roblox Obby)', desc: 'Gameplay ultra-rapid cu un singur buton sincronizat pe beat Web Audio: 6 nivele + Endless Obby, 5 vehicule (Cub, Navă, Wave 45°, Ball, UFO), portaluri de gravitație inversă, lasere Obby, Practice Mode & Cloud Save!', href: 'https://www.arkyedu.com/arcade/cyber-dash-beat-wave/' },
          { icon: '⚡', title: 'Cyber Pulse Dash: Rhythm & Boolean Gates (Geometry Dash Style)', desc: 'Platformer ritmic sincronizat BPM cu 5 nivele + Mod Endless Hyperdrive, 4 vehicule (Cub, Navă anti-gravitație, Wave 45°, UFO), Porți Boolene în zbor, Checkpoints de antrenament, Skinuri & Cloud Save!', href: 'https://www.arkyedu.com/arcade/cyber-pulse-dash/' },
          { icon: '🗼', title: 'Nexus Defense TD: Cyber Tower Defense (Roblox TDS Style)', desc: 'Așază și upgradează 5 turele tech (Firewall Laser, Cryo-Cooler, Antivirus Sniper, Regex Trap, Quantum Beam) pe 3 hărți și mod Endless (16+) contra Troieni, Ransomware & Boși DDoS, cu Audit TIC & Cloud Save!', href: 'https://www.arkyedu.com/arcade/nexus-defense-td/' },
          { icon: '🛡️', title: 'PhishShield 2027: Atacuri AI, Vishing & Inbox', desc: 'Simulator SOC cu 24 de cazuri inspirate de datele DNSC (42% vishing): emailuri AI cu verificare SPF/DKIM, clone vocale, SMS false, stickere QR și mesaje legitime. 4 moduri & plafon echitabil 3.000 XP.', href: 'https://www.arkyedu.com/arcade/phishing-ai-2027/' },
          { icon: '⚛️', title: 'Doomsday Protocol: Multiverse Core Clicker', desc: 'Clicker Cuantic & Cyber Defense pe 8 Sectoare: 10 unități Hardware/Boți/6G, breșe Firewall, Boși la 60s cu comenzi Terminal Linux, puzzle Binar/Porți Logice, Armură & Cloud Save!', href: 'https://www.arkyedu.com/arcade/doomsday-protocol/' },
          { icon: '💎', title: 'Vice Leonida: Cyber Syndicate Clicker (GTA 6 Strategy)', desc: 'Clicker strategic super complex pe 12 districte din Leonida cu Lucia & Jason, 10 rig-uri Botnet GPU, 4 abilități Q/W/E/R, alerte VCPD Counter-Hack, Prestige & salvare Cloud cu scor echitabil!', href: 'https://www.arkyedu.com/arcade/vice-leonida-clicker/' },
          { icon: '🤖', title: 'AI Swarm Survivors: Rogue Protocol (Action Roguelike)', desc: 'Bullet-heaven roguelike cu 3 agenți cibernetici, 3 arene, 6 arme automate cu evoluții, Dash cu invulnerabilitate, Terminale de Hack și Boși Zero-Day!', href: 'https://www.arkyedu.com/?game=ai_swarm_survivors' },
          { icon: '🗺️', title: 'Vice Leonida: Open-World Story (GTA 6 Sandbox 2D)', desc: 'Explorează liber toate cele 6 regiuni din Statul Leonida (Vice City, Leonida Keys, Port Gellhorn, Grassrivers, Mount Kalaga, Ambrosia) cu Lucia & Jason, 5 vehicule + Hydro-Airboat, poliție VCPD 1★–5★ și misiuni TIC!', href: 'https://www.arkyedu.com/leonida/' },
          { icon: '🌴', title: 'Vice Leonida VI: Cyber Runner (GTA 6 Tech)', desc: 'Traversează 4 sectoare din Statul Leonida (Vice Beach, Venetian Causeway, Port Gellhorn, Grassrivers Airboat) cu Lucia Caminos & Jason Duval, Nitro, EMP și hack-uri binare pe 4 biți.', href: 'https://www.arkyedu.com/arcade/vice-leonida-gta6/' },
          { icon: '🟡', title: 'Cyber Pac-Man: Labirintul Biților', desc: 'Colectează pachete de date pe placa de bază și activează scutul antivirus răspunzând fulger la întrebări TIC.' },
          { icon: '🧱', title: 'Cyber Arkanoid: Firewall Breaker', desc: 'Distrugere blocuri criptate cu lasere, capsule multi-ball și fizică 60 FPS pentru consolidarea logicii.' },
          { icon: '🐸', title: 'Cyber Frogger: Traversarea Rețelei', desc: 'Navighează pachetele IP prin benzi de trafic LAN/WAN și canale de fibră optică fără coliziuni malware.' },
          { icon: '🤖', title: 'Cyber Sokoban: Inginerul de Servere', desc: 'Puzzle algoritmic de optimizare și împingere servere/baterii pe rack-uri în Data Center.' },
          { icon: '☄️', title: 'Cyber Asteroids: Reactorul Vectorial', desc: 'Pilotaj vectorial cu inerție și distrugere de meteoriți binari și viruși în spațiul cibernetic.' },
          { icon: '🚀', title: 'Cyber Invaders: Galaxia Codului', desc: 'Shooter arcade retro împotriva valurilor de bug-uri de compilare și amenințări de rețea.' },
          { icon: '⚡', title: 'Circuit Master 80s (Arduino & Smart City)', desc: 'Cablare breadboard, Legea lui Ohm (V=I·R), multitasking millis() și grila Smart City IoT.' },
          { icon: '⛏️', title: 'Redstone Logic Lab & Voxel Architect', desc: 'Porți logice AND, OR, NOT, XOR și construcție 3D creativă în stil Minecraft pentru gimnaziu.' },
          { icon: '📐', title: 'OJI / BAC Info 2027: Predictor C++ & Pseudocod', desc: '30 de grile și algoritmi verificați matematic (2022–2026 & predicții 2027): vizualizare duală Pseudocod/C++20, tabel de urmărire pas cu pas, calendar oficial OJI/Simulare/BAC 2027 și notă simulată 1,00–10,00!', href: 'https://www.arkyedu.com/arcade/bac-oji-2027-predictor/' },
          { icon: '🔧', title: 'PC Builder, File-Drop & Virus Sweeper', desc: 'Asamblare PC pas cu pas (CPU, RAM, GPU, SSD), sortare extensii tip Tetris și detecție malware.' },
          { icon: '⌨️', title: 'Tastare Rapidă (WPM), Mouse Pro & Binary', desc: 'Antrenament tastare oarbă QWERTY cu diacritice românești, dexteritate periferice și conversii binare.' }
        ],
        faqs: [
          { q: 'Sunt cele 38 de jocuri arcade aliniate la materia școlară de TIC?', a: 'Da! Fiecare joc arcade consolidează noțiuni exacte din programa claselor V–VIII: definiții esențiale „Ce este un algoritm / IP / IoT / LLM?” în Milionarul TIC: Ce este X?, grafuri & criptografie în Battleworld: Doomsday Incursion, acustică digitală în Cyber Dash: Beat Wave, porți booleene în Cyber Pulse Dash, apărare cibernetică & Regex în Nexus Defense TD, conversii binare, comenzi Linux, AI și Arduino.' },
          { q: 'Se pot juca gratuit pe telefon, tabletă sau calculator școlar?', a: 'Da, toate cele 38 de jocuri rulează direct în browser (desktop & touch mobil) fără instalare și fără reclame, fiind bilingve (Română și Engleză).' }
        ]
      },
      en: {
        title: 'ICT Arcade: 38 Quiz, Doomsday, Rhythm, TD & Retro Games | ArkyEdu',
        meta: 'Play 38 free educational quiz, multiverse RPG, rhythm, tower defense, retro & clicker coding games: Tech Millionaire: What Is X? (45 explained Q&As), Battleworld: Doomsday Incursion (Avengers: Doomsday 2026), Cyber Dash: Beat Wave, Nexus Defense TD & PC Builder.',
        keywords: 'what is an algorithm ip iot quiz game, tech millionaire game, battleworld doomsday incursion game, kids coding arcade games free, cyber dash beat wave, nexus defense td tower defense, doomsday protocol clicker, ArkyEdu arcade',
        h1: 'Educational ICT Arcade: 38 Quiz, Doomsday, Rhythm &amp; Retro Games',
        appLink: 'https://www.arkyedu.com/en/#arcade',
        sectionTitle: 'Full Catalog: 38 Interactive Coding &amp; Tech Arcade Games',
        ctaPrimary: '🚀 Launch Live Arcade Lab',
        ctaSecondary: '📖 Open Live Code Sandbox',
        ctaLaunchTop: '🎮 Launch ARCADE',
        faqHeading: '❓ Frequently Asked Questions',
        blogSectionTitle: '📚 Study Guides Connected to ARCADE',
        blogAllLabel: `All ${BLOG_ARTICLES.length} English guides →`,
        blogReadMore: 'Read complete guide →',
        cardCtaDefault: 'Play in Web App →',
        cardCtaHref: 'Details &amp; Launch Game →',
        cards: [
          { icon: '🔍', title: 'Real or AI? Forensic Media Lab (30 Cases · 2026)', desc: 'Audit 30 cases across 6 forensic tracks: 2× zoom image simulations, LLM stylometry, hallucinated code, audio spectrograms, phishing scams & 2026 C2PA / SynthID / EU AI Act Article 50 standards. Includes Blitz 60s & fair 3,000 XP cap!', href: 'https://www.arkyedu.com/arcade/real-sau-ai/en/' },
          { icon: '💰', title: 'Tech Millionaire: What Is X? (63 CS Questions)', desc: 'Who Wants to Be a Millionaire format covering 63 searchable "What is an algorithm / IP / IoT / LLM / DNS?" concepts with a live bottom countdown bar, 4 lifelines, Encyclopedia vault & clear explanations after every answer!', href: 'https://www.arkyedu.com/arcade/ce-este-milionar-tic/en/' },
          { icon: '⚔️', title: 'Battleworld: Doomsday Incursion (Avengers: Doomsday 2026)', desc: '60 FPS Multiverse Squad Action-RPG inspired by Avengers: Doomsday (Dec 2026): 3 switchable heroes on field (Reed-828, Gambit-X, Sentinel Wing, Cyclops-Prime, Torch-828, Gladiator-616), 5 Sectors + Endless, H.E.R.B.I.E. drone, CS Overrides & Cloud Save!', href: 'https://www.arkyedu.com/arcade/battleworld-incursion/en/' },
          { icon: '🌊', title: 'Cyber Dash: Beat Wave (Geometry Dash × Roblox Obby)', desc: 'Ultra-fast one-tap rhythm & gravity runner synced to Web Audio beat synths: 6 progressive stages + Endless Obby, 5 morphing vehicles (Cube, Ship, Wave 45°, Ball, UFO), Obby lasers, Practice Mode & Cloud Save!', href: 'https://www.arkyedu.com/arcade/cyber-dash-beat-wave/en/' },
          { icon: '⚡', title: 'Cyber Pulse Dash: Rhythm & Boolean Gates (Geometry Dash Style)', desc: 'BPM-synced rhythm platformer with 5 tracks + Endless Hyperdrive, 4 vehicles (Cube, Ship, 45° Wave, UFO), live Boolean Logic forks, Practice Checkpoints, Skin Garage & Cloud Save!', href: 'https://www.arkyedu.com/arcade/cyber-pulse-dash/en/' },
          { icon: '🗼', title: 'Nexus Defense TD: Cyber Tower Defense (Roblox TDS Style)', desc: 'Deploy & upgrade 5 cyber turrets (Firewall Laser, Cryo-Cooler, Antivirus Sniper, Regex Trap, Quantum Beam) across 3 maps & Endless Mode (Waves 16+) vs Trojans, Ransomware & DDoS Bosses!', href: 'https://www.arkyedu.com/arcade/nexus-defense-td/en/' },
          { icon: '🛡️', title: 'PhishShield 2027: AI Attacks, Vishing & Inbox', desc: 'Interactive 24-case SOC simulator: inspect SPF/DKIM email headers, decode masked URLs, spot AI voice cloning vishing calls, QRishing stickers, and real legitimate checks. Fair 3,000 XP cap.', href: 'https://www.arkyedu.com/arcade/phishing-ai-2027/en/' },
          { icon: '⚛️', title: 'Doomsday Protocol: Multiverse Core Clicker', desc: 'Quantum Reactor Clicker & Cyber Defense across 8 Sectors: 10 Hardware/Bot/6G tiers, Firewall breaches, 60s Bosses via Linux commands, Binary/Logic puzzles, Hero Armor & Cloud Save!', href: 'https://www.arkyedu.com/arcade/doomsday-protocol/en/' },
          { icon: '💎', title: 'Vice Leonida: Cyber Syndicate Clicker (GTA 6 Strategy)', desc: 'Deep single-player GTA 6 Tech Clicker across 12 Leonida districts with Lucia & Jason crew, 10 GPU botnets, Q/W/E/R cyber skills, VCPD Counter-Hacks, Prestige & Cloud Save!', href: 'https://www.arkyedu.com/arcade/vice-leonida-clicker/en/' },
          { icon: '🤖', title: 'AI Swarm Survivors: Rogue Protocol (Action Roguelike)', desc: 'Bullet-heaven roguelike featuring 3 cyber agents, 3 arenas, 6 auto-firing weapons with evolutions, i-frame Dash, Hack Terminals & Zero-Day Bosses!', href: 'https://www.arkyedu.com/?game=ai_swarm_survivors&lang=en' },
          { icon: '🗺️', title: 'Vice Leonida: Open-World Story (GTA 6 2D Sandbox)', desc: 'Roam all 6 regions of the State of Leonida (Vice City, Leonida Keys, Port Gellhorn, Grassrivers, Mount Kalaga, Ambrosia) with Lucia & Jason, 5 vehicles + Hydro-Airboat, VCPD 1★–5★ chases & ICT missions!', href: 'https://www.arkyedu.com/leonida/en/' },
          { icon: '🌴', title: 'Vice Leonida VI: Cyber Runner (GTA 6 Tech)', desc: 'Dash across 4 Leonida sectors (Vice Beach, Venetian Causeway, Port Gellhorn, Grassrivers Airboat) with Lucia Caminos & Jason Duval, Nitro, EMP bursts and 4-bit binary hacks.', href: 'https://www.arkyedu.com/arcade/vice-leonida-gta6/en/' },
          { icon: '🟡', title: 'Cyber Pac-Man: Maze of Bits', desc: 'Collect data packets on the motherboard and activate your antivirus shield by answering quick-fire ICT & coding prompts.' },
          { icon: '🧱', title: 'Cyber Arkanoid: Firewall Breaker', desc: 'Smash encrypted firewall bricks with laser paddles, multi-ball capsules and 60 FPS arcade physics.' },
          { icon: '🐸', title: 'Cyber Frogger: Network Crossing', desc: 'Guide IP packets safely across busy LAN/WAN traffic lanes and fiber-optic streams while dodging malware.' },
          { icon: '🤖', title: 'Cyber Sokoban: Data Center Engineer', desc: 'Algorithmic path-planning puzzles pushing server racks and backup batteries onto power pads.' },
          { icon: '☄️', title: 'Cyber Asteroids: Vector Reactor', desc: 'Inertial vector flight blasting binary meteors and corrupted packets across cyberspace.' },
          { icon: '🚀', title: 'Cyber Invaders: Code Galaxy', desc: 'Classic retro space shooter defending your system against waves of compiler bugs and network threats.' },
          { icon: '⚡', title: 'Circuit Master 80s (Arduino & Smart City)', desc: 'Interactive breadboard wiring, Ohm’s Law (V=I·R), non-blocking millis() loops, and Smart City IoT grids.' },
          { icon: '⛏️', title: 'Redstone Logic Lab & Voxel Architect', desc: 'Master AND, OR, NOT, XOR logic gates and 3D creative voxel engineering tailored for grades 5–8.' },
          { icon: '📐', title: 'OJI / BAC 2027: C++ & Pseudocode Predictor', desc: '30 verified Romanian CS exam problems (BAC Sub. I & II, OJI): live Pseudocode/C++20 toggle, step-by-step trace tables, official 2027 calendar & simulated 1.00–10.00 grade.', href: 'https://www.arkyedu.com/arcade/bac-oji-2027-predictor/en/' },
          { icon: '🔧', title: 'PC Builder, File-Drop & Virus Sweeper', desc: 'Assemble a full PC (CPU, RAM, GPU, SSD), sort file extensions Tetris-style, and sweep malware.' },
          { icon: '⌨️', title: 'Speed Typing (WPM), Mouse Pro & Binary', desc: 'Touch-typing drills, pointer precision challenges, and rapid 4-bit / 8-bit binary conversions.' }
        ],
        faqs: [
          { q: 'Are all 38 arcade games aligned with middle school Computer Science & ICT?', a: 'Yes! Every game reinforces core topics for ages 10–15: fundamental "What is an Algorithm / IP / IoT / LLM?" Q&As in Tech Millionaire, graph traversal & cryptography inside Battleworld: Doomsday Incursion, digital audio BPM in Cyber Dash: Beat Wave, Boolean logic in Cyber Pulse Dash, Regex defense in Nexus Defense TD, binary math, Linux commands, C++ syntax, and Arduino IoT circuits.' },
          { q: 'Can students play free on phones, tablets, or school Chromebooks?', a: 'Yes, all 38 games run directly in the browser on desktop and mobile touchscreens with zero downloads, zero ads, and full bilingual English/Romanian support.' }
        ]
      }
    },
    {
      dir: 'duel',
      ro: {
        title: 'Arena Dueluri TIC 1v1: 22+ Competiții Live & Milionarul TIC 1v1 | ArkyEdu',
        meta: 'Confruntări live multiplayer 1v1 între elevi sau cu AI Cyber-Bot: Milionarul TIC 1v1 (Ce este X?), Vice Leonida 1v1 (GTA 6 Cyber-Heist), Cyber Battleship 1v1, File-Drop Attack Tetris Pro, System Sabotage, Cyber Clash Royale & C++ Code Racer.',
        keywords: 'milionarul tic 1v1, dueluri tic 1v1, ce este un algoritm duel, vice leonida 1v1 gta 6, competitii tehnologice scolare, cyber battleship 1v1, file drop attack tetris, system sabotage 1v1, binary clash 1v1, c++ code racer',
        h1: 'Arena Dueluri TIC 1v1: Peste 22 de Competiții Tehnologice Live',
        appLink: 'https://www.arkyedu.com/#duel',
        sectionTitle: 'Moduri Populare de Duel 1v1 (Live Cloud PvP & AI Cyber-Bot)',
        ctaPrimary: '🚀 Deschide Simulatorul Live',
        ctaSecondary: '⚖️ Vezi Comparația cu Cursurile Private',
        ctaLaunchTop: '⚔️ Lansează DUEL 1V1',
        faqHeading: '❓ Întrebări Frecvente',
        blogSectionTitle: '📚 Ghiduri Practice din Blog Conectate cu DUEL',
        blogAllLabel: `Toate cele ${BLOG_ARTICLES.length} ghiduri →`,
        blogReadMore: 'Citește ghidul complet →',
        cardCtaDefault: 'Lansează în Aplicație →',
        cardCtaHref: 'Detalii &amp; Lansează Duelul →',
        cards: [
          { icon: '🔍', title: 'Real sau AI? 1v1: Duelul Forensic (10 Probe Comune)', desc: 'Duel live Cloud PvP sau vs 3 Cyber-Boți pe 10 probe din 6 categorii (imagini 2×, audio, text LLM, cod, phishing & C2PA 2026), cu +75 First-Strike, pariu 1.8×, sabotaje EMP (Mască Redactată, Blitz -4s, Bruiaj C2PA), Firewall și scor echitabil max 1.000 XP!', href: 'https://www.arkyedu.com/duel/real-sau-ai-1v1/' },
          { icon: '💰', title: 'Milionarul TIC 1v1: Duelul Răspunsurilor „Ce este X?”', desc: '12 întrebări comune „Ce este un algoritm / IP / DNS / IoT / LLM?” în Cloud PvP sau vs Cyber-Bot, bonus First-Strike (+50), bară Tug-of-War, sabotaje Blitz -4s / Static Blur / Mix A–D & explicație simplă după fiecare rundă!', href: 'https://www.arkyedu.com/duel/ce-este-milionar-tic-1v1/' },
          { icon: '🌴', title: 'Vice Leonida 1v1: Cyber-Heist Showdown (GTA 6)', desc: 'Cursă competitivă până la 2.500 puncte Vault pe autostrada Vice Beach cu Lucia & Jason, Boost Gates TIC și 4 sabotaje live: Drone 3★, Glitch, Throttle și Firewall Lock.', href: 'https://www.arkyedu.com/duel/vice-leonida-1v1/' },
          { icon: '⚓', title: 'Cyber Battleship 1v1 (Bătălie Navală 10×10)', desc: '5 nave cibernetice + 2 Mine EMP, Railgun, Scanare Sonar 3×3, Bombă Cluster +, Torpile H/V și Nano-Reparație cu Scut.' },
          { icon: '🧱', title: 'File-Drop Attack 1v1 (Tetris Pro)', desc: 'SRS Wall-Kicks, T-Spin, Back-to-Back și atacuri live DDoS, Overclock x2.2, Scramble & Defrag Purge.' },
          { icon: '🛸', title: 'System Sabotage 1v1 (Stil Among Us)', desc: 'Repară 8 sisteme ale navei înaintea rivalului și declanșează sabotaje live: Stinge Lumina, Adware, Criogenare, Meltdown.' },
          { icon: '👑', title: 'Cyber Clash Royale 1v1', desc: 'Strategie în timp real pe 2 benzi cu turnuri defensive, energie tactică și unități de atac cibernetic.' },
          { icon: '💻', title: 'C++ Code Racer & Binary Clash 1v1', desc: 'Depanare algoritmi C++17 contra cronometru și conversii zecimal-binar pe 8 biți cu bonus de streak.' },
          { icon: '🔌', title: 'Circuit Clash & Network Packet Racer', desc: 'Cablare senzori Arduino Uno Smart City fără scurtcircuit și rutare pachete pe porturi HTTPS/DNS/SSH.' }
        ],
        faqs: [
          { q: 'Cum se pot duela elevii 1v1 de pe calculatoare diferite sau pe același ecran?', a: 'Fiecare duel permite crearea unei camere private cu cod unic din 4 caractere (sincronizată în timp real prin cloud) sau antrenament solo contra AI Cyber-Bot.' },
          { q: 'Contribuie duelurile 1v1 la punctajul elevului?', a: 'Da, victoriile sunt înregistrate în profilul elevului (puncte XP echitabile și trofee pe fiecare mod) și pot fi vizualizate în clasamentele școlare.' }
        ]
      },
      en: {
        title: '1v1 Live Coding & Tech Duels Arena (22+ Modes) | ArkyEdu',
        meta: 'Compete live 1v1 against classmates or AI Cyber-Bot: Tech Millionaire 1v1 ("What Is X?"), Vice Leonida 1v1 (GTA 6 Cyber-Heist), Cyber Battleship 1v1, File-Drop Attack Tetris Pro, System Sabotage, Cyber Clash Royale & C++ Code Racer.',
        keywords: 'tech millionaire 1v1 duel, 1v1 coding duels kids, what is an algorithm quiz duel, multiplayer tech classroom game, vice leonida 1v1 gta 6 duel, cyber battleship browser game, c++ code racer 1v1, binary clash game, ArkyEdu duel arena',
        h1: '1v1 Live Tech Duels Arena: 22+ Real-Time Coding Competitions',
        appLink: 'https://www.arkyedu.com/en/#duel',
        sectionTitle: 'Popular 1v1 Duel Modes (Live Cloud PvP &amp; AI Cyber-Bot)',
        ctaPrimary: '🚀 Enter Live 1v1 Arena',
        ctaSecondary: '🎮 Browse 38 Arcade Games',
        ctaLaunchTop: '⚔️ Enter DUEL ARENA',
        faqHeading: '❓ Frequently Asked Questions',
        blogSectionTitle: '📚 Study Guides Connected to DUEL ARENA',
        blogAllLabel: `All ${BLOG_ARTICLES.length} English guides →`,
        blogReadMore: 'Read complete guide →',
        cardCtaDefault: 'Play in Duel Arena →',
        cardCtaHref: 'Details &amp; Launch Duel →',
        cards: [
          { icon: '🔍', title: 'Real or AI? 1v1: Forensic Media Duel (10 Shared Cases)', desc: 'Live Cloud PvP or 3 adaptive Cyber-Bots across 6 tracks (2× zoom images, audio, LLM text, code, phishing & 2026 C2PA), with +75 First-Strike, 1.8× Confidence Stake, EMP sabotages, Firewall Shield & fair 1,000 XP cap.', href: 'https://www.arkyedu.com/duel/real-sau-ai-1v1/en/' },
          { icon: '💰', title: 'Tech Millionaire 1v1: "What Is X?" Rapid Duel', desc: 'Compete head-to-head on 12 shared "What is an Algorithm / IP / DNS / IoT / LLM?" rounds with +50 First-Strike bonus, Tug-of-War meter, Blitz -4s, Static Blur & clear post-round explanations.', href: 'https://www.arkyedu.com/duel/ce-este-milionar-tic-1v1/en/' },
          { icon: '🌴', title: 'Vice Leonida 1v1: Cyber-Heist Showdown (GTA 6)', desc: 'Competitive sprint to 2,500 Vault Points along Vice Beach Highway with Lucia & Jason, ICT Boost Gates, and 4 live sabotages: Drone 3★, Glitch, Throttle & Firewall Lock.', href: 'https://www.arkyedu.com/duel/vice-leonida-1v1/en/' },
          { icon: '⚓', title: 'Cyber Battleship 1v1 (10×10 Tactical Grid)', desc: '5 cyber warships + 2 EMP Mines, Railgun strikes, 3×3 Sonar Sweep, Cluster+ Bombs, H/V Torpedoes & Nano-Repair Shield.' },
          { icon: '🧱', title: 'File-Drop Attack 1v1 (Tetris Pro)', desc: 'SRS Wall-Kicks, T-Spins, Back-to-Back combos, and live DDoS, Overclock x2.2, Scramble & Defrag Purge attacks.' },
          { icon: '🛸', title: 'System Sabotage 1v1 (Among Us Inspired)', desc: 'Repair 8 critical ship systems faster than your rival while triggering Blackout, Adware, Cryo-Freeze, or Meltdown sabotages.' },
          { icon: '👑', title: 'Cyber Clash Royale 1v1', desc: 'Real-time 2-lane tactical duel with defensive firewall towers, energy management, and cyber unit deployments.' },
          { icon: '💻', title: 'C++ Code Racer & Binary Clash 1v1', desc: 'Timed C++17 algorithm debugging sprints and 8-bit decimal-to-binary conversion battles with streak multipliers.' },
          { icon: '🔌', title: 'Circuit Clash & Network Packet Racer', desc: 'Short-circuit-free Arduino Uno Smart City sensor wiring and live packet routing across HTTPS/DNS/SSH ports.' }
        ],
        faqs: [
          { q: 'How can students duel 1v1 from different computers or tablets?', a: 'Every mode lets you host a private real-time cloud room with a 4-character invite code, or practice immediately solo against an adaptive AI Cyber-Bot.' },
          { q: 'Do 1v1 duels award student XP and trophies?', a: 'Yes! Victories add fair XP and mode-specific trophies to the student profile and classroom leaderboards.' }
        ]
      }
    },
    {
      dir: 'profesor',
      ro: {
        title: 'Portal Profesor TIC: Catalog Digital, Bareme Oficiale & Notare Automată | ArkyEdu',
        meta: 'Instrument didactic gratuit pentru profesori de informatică și TIC: catalog digital, evaluare automată pe bareme 1–10, urmărire progres elevi, export PDF și conformitate OMEN 3393/2017 & OM 5420/2024.',
        keywords: 'catalog digital tic, portal profesor informatica, bareme didactice tic gimnaziu, fise de lucru tic clasa 5 6 7 8, omen 3393 2017 manual art klett, platforma gratuita profesori tic',
        h1: 'Portalul Profesorului de TIC: Resurse Didactice &amp; Catalog Digital',
        appLink: 'https://www.arkyedu.com/#profesor',
        sectionTitle: 'Funcționalități Dedicate Profesorilor de Informatică și TIC',
        ctaPrimary: '🚀 Deschide Simulatorul Live',
        ctaSecondary: '⚖️ Vezi Comparația cu Cursurile Private',
        ctaLaunchTop: '👩‍🏫 Lansează PROFESOR',
        faqHeading: '❓ Întrebări Frecvente',
        blogSectionTitle: '📚 Ghiduri Practice din Blog Conectate cu PROFESOR',
        blogAllLabel: `Toate cele ${BLOG_ARTICLES.length} ghiduri →`,
        blogReadMore: 'Citește ghidul complet →',
        cardCtaDefault: 'Lansează în Aplicație →',
        cardCtaHref: 'Detalii &amp; Lansează →',
        cards: [
          { icon: '📊', title: 'Catalog Digital & Evaluare 1–10', desc: 'Calcul automat al mediilor și notelor de la 1 la 10 pe baza baremelor oficiale pentru toate cele 40 de module.' },
          { icon: '🏫', title: 'Management Multi-Școală & GDPR', desc: 'Izolare sigură pe școli și clase, coduri rapide de acces pentru elevi și protecție totală a datelor minorilor.' },
          { icon: '📄', title: 'Export Condică & Diplome Oficiale', desc: 'Export rapid în format imprimabil PDF / foaie de calcul și verificare diplome de merit cu cod unic.' },
          { icon: '🎮', title: 'Control Laborator & Misiuni Arcade', desc: 'Posibilitate de activare sau blocare temporară a jocurilor arcade în timpul testelor și orelor de curs.' }
        ],
        faqs: [
          { q: 'Este Portalul Profesorului gratuit pentru școlile de stat și private?', a: 'Da, 100% gratuit pentru orice cadru didactic de Informatică și TIC din România și din străinătate, fără limită de elevi sau clase.' },
          { q: 'Cum se aliniează evaluările la programa Ministerului Educației?', a: 'Fiecare modul acoperă competențele specifice din OMEN 3393/2017 și OM 5420/2024, manualele Art Klett 2025, Litera și EDP.' }
        ]
      },
      en: {
        title: 'ICT Teacher Portal: Digital Gradebook, Rubrics 1–10 & Auto-Grading | ArkyEdu',
        meta: '100% free classroom management portal for Computer Science & ICT teachers: automated 1–10 rubric grading across 40 modules, GDPR-compliant class isolation, printable A4 worksheets, and CSV/PDF gradebook exports.',
        keywords: 'free ict teacher portal, digital gradebook coding class, automated grading rubrics 1-10, gdpr student classroom tracker, printable coding worksheets grades 5-8, ArkyEdu teacher dashboard',
        h1: 'ICT Teacher Portal: Digital Gradebook &amp; Classroom Lab Control',
        appLink: 'https://www.arkyedu.com/en/#profesor',
        sectionTitle: 'Built for Computer Science &amp; ICT Educators',
        ctaPrimary: '🚀 Open Teacher Portal',
        ctaSecondary: '📝 Browse 16 Printable Worksheets',
        ctaLaunchTop: '👩‍🏫 Open TEACHER PORTAL',
        faqHeading: '❓ Frequently Asked Questions',
        blogSectionTitle: '📚 Educator Guides Connected to TEACHER PORTAL',
        blogAllLabel: `All ${BLOG_ARTICLES.length} English guides →`,
        blogReadMore: 'Read complete guide →',
        cardCtaDefault: 'Open in Teacher Portal →',
        cardCtaHref: 'Details &amp; Launch →',
        cards: [
          { icon: '📊', title: 'Digital Gradebook & Automated 1–10 Rubrics', desc: 'Automatic calculation of averages and 1–10 grades using standardized 100-point rubrics across all 40 interactive modules.' },
          { icon: '🏫', title: 'Multi-School Isolation & GDPR Safety', desc: 'Secure per-school and per-class data isolation, 4-character quick join codes, and strict student privacy compliance.' },
          { icon: '📄', title: 'Gradebook Export & Verifiable Certificates', desc: 'One-click printable PDF / spreadsheet exports plus unique-code verification for earned student merit diplomas.' },
          { icon: '🎮', title: 'Classroom Lab & Arcade Lock Controls', desc: 'Temporarily enable or lock arcade games per class during live tests, evaluations, and guided lab sessions.' }
        ],
        faqs: [
          { q: 'Is the Teacher Portal free for both public and private schools?', a: 'Yes, 100% free for every Computer Science and ICT educator worldwide, with unlimited classes, students, and printable rubrics.' },
          { q: 'Can teachers print worksheets and run live quizzes in class?', a: 'Yes! Teachers have access to 16 A4-printable bilingual worksheets with 100-point grading rubrics plus live classroom quiz rooms.' }
        ]
      }
    },
    {
      dir: 'oras',
      ro: {
        title: 'ArkyEdu Smart City: Laborator Interactiv IoT, Robotică & Sisteme Inteligente | ArkyEdu',
        meta: 'Simulator interactiv de oraș inteligent (Smart City) pentru clasa a VIII-a: iluminat public LDR+PIR PWM, barieră parcare cu servomotor SG90, alertă gaze MQ-2, ecran LCD 1602 I2C și stație meteo Arduino IoT.',
        keywords: 'smart city tic clasa 8, simulator iot arduino, laborator robotica orase inteligente, proiect integrator clasa 8 art klett pag 99 108, arduino uno copii',
        h1: 'ArkyEdu Smart City: Laborator Interactiv IoT &amp; Robotică Urbană',
        appLink: 'https://www.arkyedu.com/#oras',
        sectionTitle: 'Subsisteme Smart City & Robotică Arduino Integrate',
        ctaPrimary: '🚀 Deschide Simulatorul Live',
        ctaSecondary: '⚖️ Vezi Comparația cu Cursurile Private',
        ctaLaunchTop: '🏙️ Lansează ORAS SMART',
        faqHeading: '❓ Întrebări Frecvente',
        blogSectionTitle: '📚 Ghiduri Practice din Blog Conectate cu ORAS',
        blogAllLabel: `Toate cele ${BLOG_ARTICLES.length} ghiduri →`,
        blogReadMore: 'Citește ghidul complet →',
        cardCtaDefault: 'Lansează în Aplicație →',
        cardCtaHref: 'Detalii &amp; Lansează →',
        cards: [
          { icon: '💡', title: 'Iluminat Stradal Inteligent (LDR + PIR + PWM)', desc: 'Aprindere automată la lăsarea serii și modulare PWM la detectarea mișcării pietonilor pentru economie de energie.' },
          { icon: '🚧', title: 'Barieră Parcare Automată (HC-SR04 + SG90)', desc: 'Măsurarea distanței cu senzor ultrasonic și acționarea precisă a servomotorului cu afișaj locuri libere.' },
          { icon: '🚨', title: 'Senzor Gaz MQ-2 & Ecran LCD 1602 I2C', desc: 'Monitorizare continuă a calității aerului cu praguri de alertă, buzzer piezo și mesaje de stare pe I2C.' },
          { icon: '🏙️', title: 'Orașul Digital al Elevului (ByteCoins & Upgrade)', desc: 'Elevii își construiesc propriul oraș tehnologic cu recompensele obținute din lecțiile de TIC.' }
        ],
        faqs: [
          { q: 'Este nevoie de kit fizic Arduino pentru a folosi ArkyEdu Smart City?', a: 'Nu! Toți senzorii, conexiunile și logica de control (inclusiv multitasking cu millis()) sunt simulate interactiv direct în browser.' }
        ]
      },
      en: {
        title: 'ArkyEdu Smart City: Interactive Arduino IoT & Robotics Lab | ArkyEdu',
        meta: 'Browser-based Smart City IoT & Arduino Uno simulator for students (ages 10–15): LDR + PIR PWM street lighting, HC-SR04 ultrasonic + SG90 servo parking gate, MQ-2 gas alarm, LCD 1602 I2C display & city builder.',
        keywords: 'smart city iot simulator kids, arduino uno online simulator free, hc-sr04 servo sg90 virtual lab, ldr pir pwm arduino lesson, robotics stem kids browser, ArkyEdu smart city',
        h1: 'ArkyEdu Smart City: Interactive Arduino IoT &amp; Robotics Lab',
        appLink: 'https://www.arkyedu.com/en/#oras',
        sectionTitle: 'Integrated Smart City IoT &amp; Arduino Uno Subsystems',
        ctaPrimary: '🚀 Launch Smart City Lab',
        ctaSecondary: '⚡ Open Visual CPU & Logic Lab',
        ctaLaunchTop: '🏙️ Launch SMART CITY',
        faqHeading: '❓ Frequently Asked Questions',
        blogSectionTitle: '📚 Robotics & IoT Guides Connected to SMART CITY',
        blogAllLabel: `All ${BLOG_ARTICLES.length} English guides →`,
        blogReadMore: 'Read complete guide →',
        cardCtaDefault: 'Launch in Smart City Lab →',
        cardCtaHref: 'Details &amp; Launch →',
        cards: [
          { icon: '💡', title: 'Smart Street Lighting (LDR + PIR + PWM)', desc: 'Automatic dusk activation combined with PWM dimming triggered by pedestrian motion sensors for urban energy efficiency.' },
          { icon: '🚧', title: 'Automated Parking Gate (HC-SR04 + SG90)', desc: 'Real-time ultrasonic distance measurement driving a precision SG90 servo gate and live free-slot counter.' },
          { icon: '🚨', title: 'MQ-2 Gas Sensor & LCD 1602 I2C Monitor', desc: 'Continuous air-quality telemetry with threshold alerts, piezo buzzer alarms, and live I2C status readouts.' },
          { icon: '🏙️', title: 'Student Cyber City Builder (ByteCoins & Upgrades)', desc: 'Students construct and upgrade their own high-tech city district using ByteCoins earned from ICT missions.' }
        ],
        faqs: [
          { q: 'Do students need a physical Arduino kit to use ArkyEdu Smart City?', a: 'No! Every sensor, wiring node, and control loop (including non-blocking millis() multitasking) runs interactively in the browser.' }
        ]
      }
    }
  ];

  hubs.forEach(h => {
    const roCanonicalUrl = `https://www.arkyedu.com/${h.dir}/`;
    const enCanonicalUrl = `https://www.arkyedu.com/${h.dir}/en/`;
    const hubOgImage = (h.dir === 'arcade' || h.dir === 'duel')
      ? 'https://www.arkyedu.com/assets/og-arcade-duel.jpg'
      : 'https://www.arkyedu.com/og-cover.png';

    const locales: Array<{ isEn: boolean; data: HubLocaleContent; outDir: string; canonicalUrl: string }> = [
      { isEn: false, data: h.ro, outDir: path.join(publicDir, h.dir), canonicalUrl: roCanonicalUrl },
      { isEn: true, data: h.en, outDir: path.join(publicDir, h.dir, 'en'), canonicalUrl: enCanonicalUrl },
    ];

    locales.forEach(({ isEn, data, outDir, canonicalUrl }) => {
      ensureDir(outDir);

      const jsonLd = {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "CollectionPage",
            "@id": `${canonicalUrl}#webpage`,
            "name": data.title,
            "description": data.meta,
            "url": canonicalUrl,
            "image": hubOgImage,
            "inLanguage": isEn ? "en" : "ro",
            "isPartOf": { "@id": isEn ? "https://www.arkyedu.com/en/#website" : "https://www.arkyedu.com/#website" }
          },
          {
            "@type": "ItemList",
            "name": data.sectionTitle.replace(/&amp;/g, '&'),
            "itemListElement": data.cards.map((c, idx) => ({
              "@type": "ListItem",
              "position": idx + 1,
              "name": c.title,
              "description": c.desc
            }))
          },
          {
            "@type": "BreadcrumbList",
            "itemListElement": [
              { "@type": "ListItem", "position": 1, "name": isEn ? "Home" : "Acasă", "item": isEn ? "https://www.arkyedu.com/en/" : "https://www.arkyedu.com/" },
              { "@type": "ListItem", "position": 2, "name": data.h1.replace(/&amp;/g, '&'), "item": canonicalUrl }
            ]
          },
          ...(data.faqs.length > 0 ? [{
            "@type": "FAQPage",
            "mainEntity": data.faqs.map(f => ({
              "@type": "Question",
              "name": f.q,
              "acceptedAnswer": { "@type": "Answer", "text": f.a }
            }))
          }] : [])
        ]
      };

      const secondaryHref = isEn
        ? (h.dir === 'duel' ? 'https://www.arkyedu.com/arcade/en/' : h.dir === 'profesor' ? 'https://www.arkyedu.com/fise/en/' : h.dir === 'oras' ? 'https://www.arkyedu.com/laborator-algoritmi/en/' : 'https://www.arkyedu.com/sandbox/en/')
        : 'https://www.arkyedu.com/comparatie-scoli-private/';

      const relatedArticles = (h.dir === 'profesor'
        ? BLOG_ARTICLES.filter(a => ['ghid-profesor-tic-catalog-digital-olimpiada-gimnaziu', 'inteligenta-artificiala-chatgpt-scoala-gimnaziu'].includes(a.id))
        : h.dir === 'oras'
        ? BLOG_ARTICLES.filter(a => ['proiect-arduino-smart-home-gimnaziu-senzori-millis', 'primul-site-web-clasa-8-html5-https-google-sites'].includes(a.id))
        : BLOG_ARTICLES.filter(a => ['erori-cpp-gimnaziu-if-while-algoritmi-cifre', 'siguranta-copii-tiktok-roblox-discord-phishing-2fa'].includes(a.id))
      );

      const htmlContent = `<!DOCTYPE html>
<html lang="${isEn ? 'en' : 'ro'}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${data.title}</title>
  <meta name="description" content="${data.meta}">
  <meta name="keywords" content="${data.keywords}">
  <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1">
  <link rel="canonical" href="${canonicalUrl}">
  <link rel="alternate" hreflang="ro" href="${roCanonicalUrl}">
  <link rel="alternate" hreflang="en" href="${enCanonicalUrl}">
  <link rel="alternate" hreflang="x-default" href="${roCanonicalUrl}">
  <meta name="theme-color" content="#090d16">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${data.title}">
  <meta property="og:description" content="${data.meta}">
  <meta property="og:url" content="${canonicalUrl}">
  <meta property="og:site_name" content="ArkyEdu TIC & Arcade">
  <meta property="og:locale" content="${isEn ? 'en_US' : 'ro_RO'}">
  <meta property="og:locale:alternate" content="${isEn ? 'ro_RO' : 'en_US'}">
  <meta property="og:image" content="${hubOgImage}">
  ${hubOgImage.endsWith('og-cover.png') ? '<meta property="og:image:width" content="1200">\n  <meta property="og:image:height" content="630">' : ''}
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${data.title}">
  <meta name="twitter:description" content="${data.meta}">
  <meta name="twitter:image" content="${hubOgImage}">
  <link rel="help" type="text/markdown" href="/llms.txt">
  <link rel="sitemap" type="application/xml" href="/sitemap.xml">
  <link rel="alternate" type="application/rss+xml" title="ArkyEdu Blog &amp; Ghiduri TIC (RSS)" href="https://www.arkyedu.com/rss.xml">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700;800;900&display=swap" rel="stylesheet">
  <script type="application/ld+json">
${JSON.stringify(jsonLd, null, 2)}
  </script>
  <style>
${commonStyles}
  </style>
</head>
<body>
  <header>
    <div class="container header-content">
      <a href="${isEn ? 'https://www.arkyedu.com/en/' : 'https://www.arkyedu.com/'}" class="logo-box">
        <div class="logo-icon">🚀</div>
        <span class="logo-text">ArkyEdu <span style="color: var(--accent);">${h.dir.toUpperCase()}</span></span>
      </a>
      <nav class="nav-links">
        ${isEn ? `
        <a href="https://www.arkyedu.com/en/">Home</a>
        <a href="https://www.arkyedu.com/blog/en/">Guides</a>
        <a href="https://www.arkyedu.com/fise/en/">Worksheets</a>
        <a href="https://www.arkyedu.com/sandbox/en/">Sandbox</a>
        <a href="https://www.arkyedu.com/arcade/en/">Arcade (34)</a>
        <a href="https://www.arkyedu.com/leonida/en/">Vice Leonida</a>
        <a href="https://www.arkyedu.com/duel/en/">Duel 1v1</a>
        <a href="https://www.arkyedu.com/oras/en/">Smart City</a>
        <a href="${roCanonicalUrl}" hreflang="ro" style="color: var(--accent); font-weight: 800;">RO</a>
        ` : `
        <a href="https://www.arkyedu.com/clasa-5/">Clasa 5</a>
        <a href="https://www.arkyedu.com/clasa-6/">Clasa 6</a>
        <a href="https://www.arkyedu.com/clasa-7/">Clasa 7</a>
        <a href="https://www.arkyedu.com/clasa-8/">Clasa 8</a>
        <a href="https://www.arkyedu.com/blog/">Blog TIC</a>
        <a href="https://www.arkyedu.com/sandbox/">Sandbox Cod</a>
        <a href="https://www.arkyedu.com/arcade/">Arcade (34)</a>
        <a href="https://www.arkyedu.com/leonida/">Vice Leonida GTA 6</a>
        <a href="https://www.arkyedu.com/duel/">Duel 1v1</a>
        <a href="${enCanonicalUrl}" hreflang="en" style="color: var(--accent); font-weight: 800;">EN</a>
        `}
      </nav>
      <a href="${data.appLink}" class="nav-cta">
        <span>${data.ctaLaunchTop}</span>
      </a>
    </div>
  </header>

  <main class="container">
    <div class="hero-section">
      <div class="badge-bar">
        <span class="badge badge-green">${isEn ? '100% Interactive in Browser' : '100% Interactiv în Browser'}</span>
        <span class="badge badge-free">${isEn ? '100% Free — No Sign-Up Required' : '0 Lei — Fără Înregistrare Obligatorie'}</span>
        <span class="badge">${isEn ? 'Bilingual EN / RO' : 'Bilingv RO / EN'}</span>
      </div>
      <h1>${data.h1}</h1>
      <p class="lead-text">${data.meta}</p>
      <div class="cta-group">
        <a href="${data.appLink}" class="btn-primary">
          <span>${data.ctaPrimary}</span>
        </a>
        <a href="${secondaryHref}" class="btn-secondary">
          <span>${data.ctaSecondary}</span>
        </a>
      </div>
    </div>

    <section aria-labelledby="hub-section-title">
      <h2 id="hub-section-title" style="font-size: 1.75rem; margin-bottom: 1.5rem; text-align: center;">${data.sectionTitle}</h2>
      <div class="grid-2">
        ${data.cards.map((c: HubCard) => `
          <div class="card">
            <div class="card-icon">${c.icon}</div>
            <h3 class="card-title">${c.title}</h3>
            <p class="card-desc">${c.desc}</p>
            <a href="${c.href || data.appLink}" class="card-link">${c.href ? data.cardCtaHref : data.cardCtaDefault}</a>
          </div>
        `).join('')}
      </div>
    </section>

    <section style="margin-bottom: 2.5rem;">
      <div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 0.75rem; margin-bottom: 1.25rem;">
        <h2 style="font-size: 1.4rem;">${data.blogSectionTitle}</h2>
        <a href="${isEn ? 'https://www.arkyedu.com/blog/en/' : 'https://www.arkyedu.com/blog/'}" class="card-link">${data.blogAllLabel}</a>
      </div>
      <div class="grid-2">
        ${relatedArticles.map(art => `
          <div class="card">
            <h3 class="card-title" style="font-size: 1.1rem;">${escapeHtmlText(isEn ? art.en.breadcrumbLabel : art.ro.breadcrumbLabel)}</h3>
            <p class="card-desc">${escapeHtmlText(isEn ? art.en.metaDescription : art.ro.metaDescription)}</p>
            <a href="${isEn ? `https://www.arkyedu.com/blog/en/${art.en.slug}/` : `https://www.arkyedu.com/blog/${art.ro.slug}/`}" class="card-link">${data.blogReadMore}</a>
          </div>
        `).join('')}
      </div>
    </section>

    ${data.faqs.length > 0 ? `
    <section style="background: var(--card-bg); border: 1px solid var(--card-border); border-radius: 1.25rem; padding: 2rem; margin-bottom: 3rem;">
      <h2 style="font-size: 1.5rem; margin-bottom: 1.25rem;">${data.faqHeading}</h2>
      ${data.faqs.map(f => `
        <div class="faq-block">
          <div class="faq-question">${f.q}</div>
          <div class="faq-answer">${f.a}</div>
        </div>
      `).join('')}
    </section>` : ''}
  </main>

  <footer>
    <div class="container">
      <div class="footer-bottom" style="border: none;">
        <div>${isEn ? '© 2026 ArkyEdu ICT. 100% Free for Digital & Coding Education.' : '© 2026 ArkyEdu TIC. 100% Gratuit pentru educație digitală.'}</div>
        <div>
          <a href="${isEn ? 'https://www.arkyedu.com/en/' : 'https://www.arkyedu.com/'}" style="color: var(--accent);">${isEn ? 'Home' : 'Acasă'}</a> •
          <a href="${isEn ? 'https://www.arkyedu.com/blog/en/' : 'https://www.arkyedu.com/blog/'}" style="color: var(--accent);">${isEn ? 'Guides & Blog' : 'Blog &amp; Ghiduri TIC'}</a> •
          <a href="${isEn ? 'https://www.arkyedu.com/despre/en/' : 'https://www.arkyedu.com/despre/'}" style="color: var(--accent);">${isEn ? 'About' : 'Despre'}</a> •
          <a href="${isEn ? roCanonicalUrl : enCanonicalUrl}" style="color: var(--accent);">${isEn ? 'Română' : 'English'}</a>
        </div>
      </div>
    </div>
  </footer>
</body>
</html>`;

      fs.writeFileSync(path.join(outDir, 'index.html'), htmlContent, 'utf-8');
    });
  });

  console.log('Bilingual Feature Hubs (arcade, duel, profesor, oras — RO & EN) generated with rich cards, hreflang & JSON-LD.');
}

// 5. GENERATE PILLAR LANDING PAGE (/educatie-tehnologie-copii/)
function generateTechEducationPillar() {
  const dirPath = path.join(publicDir, 'educatie-tehnologie-copii');
  ensureDir(dirPath);

  const canonicalUrl = 'https://www.arkyedu.com/educatie-tehnologie-copii/';
  const title = 'Educație TIC, Programare & Tehnologie pentru Copii (10–15 Ani) | ArkyEdu';
  const description = 'Ghid complet și gratuit de educație digitală, TIC, programare Scratch & C++, Excel, web design și robotică Arduino pentru copii (clasele V–VIII).';
  const keywords = 'educatie copii tehnologie, educatie tic gimnaziu, educatie digitala copii romania, cursuri programare copii gratuit, invatare tehnologie copii, coding copii 10 15 ani, robotica copii online, alternativa gratuita logiscool';

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${canonicalUrl}#article`,
        "headline": "Educație TIC, Programare și Tehnologie pentru Copii în România (Ghid Complet V–VIII)",
        "description": description,
        "author": { "@type": "Organization", "name": "ArkyEdu" },
        "publisher": {
          "@type": "EducationalOrganization",
          "name": "ArkyEdu",
          "logo": { "@type": "ImageObject", "url": "https://www.arkyedu.com/pwa-512x512.png" }
        },
        "inLanguage": ["ro", "en"],
        "mainEntityOfPage": canonicalUrl
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Acasă", "item": "https://www.arkyedu.com/" },
          { "@type": "ListItem", "position": 2, "name": "Educație Tehnologie Copii", "item": canonicalUrl }
        ]
      },
      {
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "La ce vârstă poate începe un copil educația TIC și programarea pe ArkyEdu?",
            "acceptedAnswer": { "@type": "Answer", "text": "Platforma este optimizată pentru copii între 10 și 15 ani (clasele V–VIII), începând de la noțiuni vizuale (hardware, fișiere, siguranță online, Scratch 3.0) și avansând progresiv spre C++, Excel, Web Design și robotică Arduino IoT." }
          },
          {
            "@type": "Question",
            "name": "Cum contribuie jocurile educative și duelurile 1v1 la educația tehnologică a copiilor?",
            "acceptedAnswer": { "@type": "Answer", "text": "Cele 34 de jocuri arcade (Nexus Defense TD, Doomsday Protocol Clicker, Vice Leonida Open-World Story, Cyber Syndicate Clicker & Cyber Runner GTA 6 Tech, Cyber Pac-Man, Cyber Arkanoid, Sokoban, Circuit Master 80s, Redstone Logic) și peste 21 de dueluri 1v1 transformă algoritmica, rețelele, securitatea cibernetică și electronica în provocări interactive cu feedback imediat." }
          }
        ]
      }
    ]
  };

  const htmlContent = `<!DOCTYPE html>
<html lang="ro">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title}</title>
  <meta name="description" content="${description}">
  <meta name="keywords" content="${keywords}">
  <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1">
  <link rel="canonical" href="${canonicalUrl}">
  <link rel="alternate" hreflang="ro" href="${canonicalUrl}">
  <link rel="alternate" hreflang="x-default" href="${canonicalUrl}">
  <meta name="theme-color" content="#090d16">
  <meta property="og:type" content="article">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${description}">
  <meta property="og:url" content="${canonicalUrl}">
  <meta property="og:site_name" content="ArkyEdu TIC & Arcade">
  <meta property="og:locale" content="ro_RO">
  <meta property="og:locale:alternate" content="en_US">
  <meta property="og:image" content="https://www.arkyedu.com/og-cover.png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${title}">
  <meta name="twitter:description" content="${description}">
  <meta name="twitter:image" content="https://www.arkyedu.com/og-cover.png">
  <link rel="help" type="text/markdown" href="/llms.txt">
  <link rel="sitemap" type="application/xml" href="/sitemap.xml">
  <link rel="alternate" type="application/rss+xml" title="ArkyEdu Blog &amp; Ghiduri TIC (RSS)" href="https://www.arkyedu.com/rss.xml">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700;800;900&display=swap" rel="stylesheet">
  <script type="application/ld+json">
${JSON.stringify(jsonLd, null, 2)}
  </script>
  <style>
${commonStyles}
  </style>
</head>
<body>
  <header>
    <div class="container header-content">
      <a href="https://www.arkyedu.com/" class="logo-box">
        <div class="logo-icon">🚀</div>
        <span class="logo-text">ArkyEdu <span style="color: var(--accent);">EDUCAȚIE DIGITALĂ</span></span>
      </a>
      <nav class="nav-links">
        <a href="https://www.arkyedu.com/clasa-5/">Clasa 5</a>
        <a href="https://www.arkyedu.com/clasa-6/">Clasa 6</a>
        <a href="https://www.arkyedu.com/clasa-7/">Clasa 7</a>
        <a href="https://www.arkyedu.com/clasa-8/">Clasa 8</a>
        <a href="https://www.arkyedu.com/blog/">Blog TIC</a>
        <a href="https://www.arkyedu.com/sandbox/">Sandbox Cod</a>
        <a href="https://www.arkyedu.com/arcade/">Arcade (34)</a>
        <a href="https://www.arkyedu.com/leonida/">Vice Leonida GTA 6</a>
        <a href="https://www.arkyedu.com/duel/">Duel 1v1</a>
      </nav>
      <a href="https://www.arkyedu.com/" class="nav-cta">
        <span>🎮 Intră în Platformă</span>
      </a>
    </div>
  </header>

  <main class="container">
    <div class="hero-section">
      <div class="badge-bar">
        <span class="badge badge-green">Educație Digitală &amp; TIC (10–15 Ani)</span>
        <span class="badge badge-free">100% Gratuit &amp; Fără Reclame</span>
        <span class="badge">Bilingv Română / Engleză</span>
      </div>
      <h1>Educație TIC, Programare &amp; Tehnologie pentru Copii</h1>
      <p class="lead-text">Traseu complet de alfabetizare digitală, gândire algoritmică, programare C++/Scratch, birotică modernă, securitate cibernetică și robotică Arduino — aliniat 100% programei școlare românești și manualelor aprobate.</p>
      <div class="cta-group">
        <a href="https://www.arkyedu.com/" class="btn-primary">🚀 Începe Gratuit în Browser</a>
        <a href="https://www.arkyedu.com/comparatie-scoli-private/" class="btn-secondary">⚖️ ArkyEdu vs Școli Private</a>
      </div>
    </div>

    <h2 style="font-size: 1.75rem; margin-bottom: 1.5rem; text-align: center;">Traseul Tehnologic pe Etape de Vârstă (Clasele V – VIII)</h2>
    <div class="grid-2">
      <div class="card">
        <div class="card-icon">🖥️</div>
        <h3 class="card-title">Clasa a V-a (10–11 ani): Fundamente &amp; Scratch 3.0</h3>
        <p class="card-desc">Arhitectura calculatorului, sisteme de operare, siguranță online, Word și primele jocuri algoritmice în Scratch 3.0.</p>
        <a href="https://www.arkyedu.com/clasa-5/" class="card-link">Vezi Cele 6 Module Clasa a V-a →</a>
      </div>
      <div class="card">
        <div class="card-icon">🛡️</div>
        <h3 class="card-title">Clasa a VI-a (11–12 ani): Multimedia, 3D &amp; Cyber Security</h3>
        <p class="card-desc">Prezentări PowerPoint, Paint 3D, animație VR, protecție împotriva malware și phishing, netichetă și bucle în Scratch.</p>
        <a href="https://www.arkyedu.com/clasa-6/" class="card-link">Vezi Cele 8 Module Clasa a VI-a →</a>
      </div>
      <div class="card">
        <div class="card-icon">⚙️</div>
        <h3 class="card-title">Clasa a VII-a (12–13 ani): Audio-Video, GIS &amp; C++</h3>
        <p class="card-desc">Tehnoredactare avansată Word, WavePad, VideoPad, hărți digitale GIS, inițiere în C++ (Code::Blocks) și roboți virtuali.</p>
        <a href="https://www.arkyedu.com/clasa-7/" class="card-link">Vezi Cele 12 Module Clasa a VII-a →</a>
      </div>
      <div class="card">
        <div class="card-icon">🤖</div>
        <h3 class="card-title">Clasa a VIII-a (13–15 ani): Excel, Web, C++ &amp; Arduino IoT</h3>
        <p class="card-desc">Calcul tabelar Excel, Web Design HTML5 &amp; Google Sites, algoritmi avansați C++ și proiect Smart Home IoT pe Arduino Uno.</p>
        <a href="https://www.arkyedu.com/clasa-8/" class="card-link">Vezi Cele 14 Module Clasa a VIII-a →</a>
      </div>
    </div>

    <div class="grid-3">
      <div class="card">
        <div class="card-icon">🕹️</div>
        <h3 class="card-title">34 Jocuri Arcade Retro, TD &amp; Clicker</h3>
        <p class="card-desc">Nexus Defense TD, Doomsday Protocol Clicker, Vice Leonida Syndicate Clicker &amp; VI Runner (GTA 6 Tech), Cyber Pac-Man, Cyber Arkanoid, Frogger, Sokoban, Circuit Master 80s și PC Builder.</p>
        <a href="https://www.arkyedu.com/arcade/" class="card-link">Explorează Arcade →</a>
      </div>
      <div class="card">
        <div class="card-icon">⚔️</div>
        <h3 class="card-title">Arena Dueluri 1v1 (22+ Moduri)</h3>
        <p class="card-desc">Vice Leonida 1v1 (GTA 6), Cyber Battleship, File-Drop Attack Tetris, System Sabotage, C++ Code Racer și Binary Clash live sau cu AI Bot.</p>
        <a href="https://www.arkyedu.com/duel/" class="card-link">Intră în Arenă →</a>
      </div>
      <div class="card">
        <div class="card-icon">🎓</div>
        <h3 class="card-title">Portal Profesori &amp; Diplome 1–10</h3>
        <p class="card-desc">Catalog digital GDPR multi-școală, notare automată pe bareme oficiale și diplome imprimabile pentru elevi.</p>
        <a href="https://www.arkyedu.com/profesor/" class="card-link">Vezi Portalul Profesorului →</a>
      </div>
    </div>

    <section style="margin-top: 2.5rem; margin-bottom: 2.5rem;">
      <div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 0.75rem; margin-bottom: 1.25rem;">
        <h2 style="font-size: 1.55rem;">📖 Ghiduri Esențiale din Blogul ArkyEdu (RO &amp; EN)</h2>
        <a href="https://www.arkyedu.com/blog/" class="card-link">Deschide toate cele ${BLOG_ARTICLES.length} ghiduri →</a>
      </div>
      <div class="grid-2">
        ${BLOG_ARTICLES.filter(a => a.featured).slice(-6).reverse().map(art => `
          <div class="card">
            <h3 class="card-title" style="font-size: 1.1rem;">${escapeHtmlText(art.ro.breadcrumbLabel)}</h3>
            <p class="card-desc">${escapeHtmlText(art.ro.metaDescription)}</p>
            <a href="https://www.arkyedu.com/blog/${art.ro.slug}/" class="card-link">Citește ghidul complet →</a>
          </div>
        `).join('')}
      </div>
    </section>

    <section style="margin-top: 2rem; margin-bottom: 2.5rem;">
      <div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 0.75rem; margin-bottom: 1rem;">
        <h2 style="font-size: 1.45rem;">🔤 Glosar Bilingv Informatică &amp; TIC (44 Termeni Esențiali V–VIII)</h2>
        <a href="https://www.arkyedu.com/glosar/" class="card-link">Deschide Glosarul A–Z →</a>
      </div>
      <div class="grid-3">
        ${GLOSSARY_TERMS.slice(0, 3).map(gt => `
          <div class="card">
            <h3 class="card-title" style="font-size: 1.05rem;">${escapeHtmlText(gt.ro.term)}</h3>
            <p class="card-desc">${escapeHtmlText(gt.ro.shortAnswer)}</p>
            <a href="https://www.arkyedu.com/glosar/${gt.ro.slug}/" class="card-link">Vezi definiția →</a>
          </div>
        `).join('')}
      </div>
    </section>
  </main>

  <footer>
    <div class="container">
      <div class="footer-bottom" style="border: none;">
        <div>© 2026 ArkyEdu — Platforma #1 Gratuită de Educație TIC &amp; Coding pentru Copii.</div>
        <div><a href="https://www.arkyedu.com/" style="color: var(--accent);">Acasă</a> • <a href="https://www.arkyedu.com/blog/" style="color: var(--accent);">Blog &amp; Ghiduri TIC</a> • <a href="https://www.arkyedu.com/glosar/" style="color: var(--accent);">Glosar TIC (44)</a> • <a href="https://www.arkyedu.com/despre/" style="color: var(--accent);">Despre ArkyEdu</a></div>
      </div>
    </div>
  </footer>
</body>
</html>`;

  fs.writeFileSync(path.join(dirPath, 'index.html'), htmlContent, 'utf-8');
  console.log('Pillar Landing Page (/educatie-tehnologie-copii/) generated.');
}

function escapeHtmlText(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function stripInlineMarkdown(str: string): string {
  return str
    .replace(/`([^`\n]+)`/g, '$1')
    .replace(/\*\*([^*\n]+)\*\*/g, '$1');
}

function formatInlineCodeHtml(str: string): string {
  return escapeHtmlText(str)
    .replace(
      /`([^`\n]+)`/g,
      '<code style="font-family:ui-monospace,SFMono-Regular,Menlo,monospace;background:rgba(15,23,42,0.85);border:1px solid rgba(56,189,248,0.28);color:#7dd3fc;padding:0.1em 0.35em;border-radius:0.32em;font-size:0.88em;">$1</code>'
    )
    .replace(/\*\*([^*\n]+)\*\*/g, '<strong>$1</strong>');
}

function safeJsonLdStringify(obj: unknown, indent = 2): string {
  return JSON.stringify(
    obj,
    (_key, value) => (typeof value === 'string' ? stripInlineMarkdown(value) : value),
    indent
  );
}

const MISSION_TO_COURSE_SLUG: Record<string, string> = {
  files: 'fisiere-so',
  internet1: 'internet-siguranta',
  internet2: 'internet-siguranta',
  text1: 'editoare-text',
  text2: 'editoare-text',
  algo1: 'algoritmi',
  algo2: 'algoritmi',
  scratch1: 'scratch',
  scratch2: 'scratch',
  g6_presentation1: 'prezentari-slides',
  g6_presentation2: 'prezentari-slides-2',
  g6_paint3d: 'paint-3d',
  g6_anim3d: 'animatie-vr-toontastic-cospaces',
  g6_malware: 'malware-securitate',
  g6_email: 'email-neticheta',
  g6_scratch1: 'algoritmi-bucle-scratch-1',
  g6_scratch2: 'algoritmi-contor-minecraft-scratch',
};

function resolveCourseSlug(id: string): string {
  return MISSION_TO_COURSE_SLUG[id] || id;
}

const blogBaseStyles = `
    .breadcrumb {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 0.45rem;
      font-size: 0.82rem;
      color: #cbd5e1;
      margin: 1.5rem 0 1.25rem;
    }
    .breadcrumb a { color: #5eead4; text-decoration: none; font-weight: 600; }
    .breadcrumb a:hover { text-decoration: underline; }
    .article-wrap { max-width: 860px; margin: 0 auto; padding-bottom: 3rem; }
    .meta-line { display: flex; flex-wrap: wrap; align-items: center; gap: 0.5rem; font-size: 0.85rem; color: #cbd5e1; margin-bottom: 0.85rem; }
    .meta-accent { color: #5eead4; font-weight: 700; }
    .article-h1 {
      font-size: 2rem;
      font-weight: 800;
      line-height: 1.2;
      color: #ffffff;
      background: none;
      -webkit-text-fill-color: #ffffff;
      text-align: left;
      margin-bottom: 1rem;
    }
    @media (min-width: 768px) { .article-h1 { font-size: 2.45rem; } }
    .article-intro { font-size: 1.08rem; color: #cbd5e1; line-height: 1.7; margin-bottom: 1.25rem; }
    .article-hero-cover { margin: 0 0 1.5rem; border-radius: 0.95rem; overflow: hidden; border: 1px solid rgba(51, 65, 85, 0.75); background: #020617; }
    .article-hero-cover img { display: block; width: 100%; max-height: 310px; aspect-ratio: 16 / 9; object-fit: cover; }
    .tldr-box {
      background: rgba(15, 23, 42, 0.9);
      border: 1px solid rgba(45, 212, 191, 0.4);
      border-radius: 0.9rem;
      padding: 1.35rem 1.5rem;
      margin-bottom: 1.75rem;
    }
    .tldr-title { font-size: 0.9rem; font-weight: 800; color: #5eead4; margin-bottom: 0.45rem; }
    .tldr-text { font-size: 0.98rem; color: #f1f5f9; line-height: 1.65; }
    .toc-box {
      background: var(--card-bg);
      border: 1px solid var(--card-border);
      border-radius: 0.9rem;
      padding: 1.25rem 1.5rem;
      margin-bottom: 2.25rem;
    }
    .toc-title { font-size: 0.95rem; font-weight: 700; color: #ffffff; margin-bottom: 0.75rem; }
    .toc-list { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 0.5rem 1.25rem; padding-left: 1.2rem; font-size: 0.9rem; }
    .toc-list a { color: #cbd5e1; text-decoration: none; }
    .toc-list a:hover { color: #5eead4; text-decoration: underline; }
    .art-section { margin-bottom: 2.5rem; scroll-margin-top: 5.5rem; }
    .art-section h2 { font-size: 1.45rem; font-weight: 800; color: #ffffff; margin-bottom: 0.85rem; line-height: 1.3; }
    .art-section p { font-size: 1rem; color: #e2e8f0; line-height: 1.72; margin-bottom: 0.85rem; }
    .art-section ul, .art-section ol { padding-left: 1.4rem; margin-bottom: 1rem; color: #e2e8f0; line-height: 1.7; }
    .art-section li { margin-bottom: 0.45rem; }
    .code-box {
      background: #020617;
      border: 1px solid #1e293b;
      border-radius: 0.85rem;
      overflow: hidden;
      margin: 1.15rem 0;
    }
    .code-head { padding: 0.65rem 1rem; background: #0f172a; border-bottom: 1px solid #1e293b; font-size: 0.82rem; font-weight: 700; color: #e2e8f0; display: flex; justify-content: space-between; align-items: center; gap: 0.5rem; }
    .code-box pre { padding: 1rem; overflow-x: auto; font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; font-size: 0.86rem; line-height: 1.6; color: #a7f3d0; }
    .code-cap { padding: 0.55rem 1rem; border-top: 1px solid #1e293b; font-size: 0.8rem; color: #cbd5e1; background: rgba(15, 23, 42, 0.5); }
    .table-wrap { overflow-x: auto; border: 1px solid #1e293b; border-radius: 0.85rem; margin: 1.15rem 0; background: #0f172a; }
    table.seo-tbl { width: 100%; border-collapse: collapse; text-align: left; font-size: 0.88rem; }
    table.seo-tbl caption { padding: 0.7rem 1rem; text-align: left; font-size: 0.8rem; font-weight: 700; color: #cbd5e1; border-bottom: 1px solid #1e293b; }
    table.seo-tbl th { padding: 0.75rem 1rem; font-weight: 700; color: #ffffff; background: rgba(2, 6, 23, 0.7); border-bottom: 1px solid #1e293b; }
    table.seo-tbl td { padding: 0.75rem 1rem; color: #e2e8f0; border-bottom: 1px solid rgba(30, 41, 59, 0.7); vertical-align: top; }
    .callout-tip, .callout-warn {
      border-radius: 0.85rem;
      padding: 1.1rem 1.25rem;
      margin: 1rem 0;
    }
    .callout-tip { background: rgba(15, 23, 42, 0.85); border: 1px solid rgba(45, 212, 191, 0.35); }
    .callout-warn { background: rgba(69, 26, 3, 0.25); border: 1px solid rgba(245, 158, 11, 0.4); }
    .callout-title { font-size: 0.9rem; font-weight: 700; margin-bottom: 0.35rem; }
    .callout-tip .callout-title { color: #5eead4; }
    .callout-warn .callout-title { color: #fcd34d; }
    .check-box, .links-box, .faq-wrap {
      background: var(--card-bg);
      border: 1px solid var(--card-border);
      border-radius: 1rem;
      padding: 1.4rem 1.5rem;
      margin-bottom: 2rem;
    }
    .links-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 0.85rem; margin-top: 1rem; }
    .link-card {
      display: block;
      text-decoration: none;
      background: rgba(15, 23, 42, 0.75);
      border: 1px solid #334155;
      border-radius: 0.75rem;
      padding: 1rem;
      transition: border-color 0.2s;
    }
    .link-card:hover { border-color: #2dd4bf; }
    .link-card-title { font-size: 0.95rem; font-weight: 700; color: #5eead4; margin-bottom: 0.3rem; }
    .link-card-desc { font-size: 0.84rem; color: #cbd5e1; line-height: 1.5; }
    .filter-bar { display: flex; flex-wrap: wrap; gap: 0.5rem; justify-content: center; margin-bottom: 2rem; }
    .filter-btn {
      background: #1e293b;
      color: #e2e8f0;
      border: 1px solid #334155;
      border-radius: 0.6rem;
      padding: 0.45rem 0.85rem;
      font-size: 0.82rem;
      font-weight: 600;
      cursor: pointer;
    }
    .filter-btn.active { background: #14b8a6; color: #020617; border-color: #14b8a6; font-weight: 800; }
    .lang-pill {
      color: #e2e8f0;
      text-decoration: none;
      font-size: 0.82rem;
      font-weight: 700;
      padding: 0.35rem 0.7rem;
      border-radius: 0.5rem;
      border: 1px solid #334155;
      background: #0f172a;
    }
    .lang-pill:hover { border-color: #5eead4; color: #5eead4; }
    .glos-search-wrap {
      max-width: 680px;
      margin: 0 auto 1.25rem;
      position: relative;
    }
    .glos-search-input {
      width: 100%;
      padding: 0.85rem 1.15rem;
      border-radius: 0.85rem;
      border: 1px solid #334155;
      background: #0f172a;
      color: #f8fafc;
      font-size: 0.96rem;
      font-family: inherit;
    }
    .glos-search-input:focus {
      outline: 2px solid #2dd4bf;
      border-color: #2dd4bf;
    }
    .alpha-bar {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 0.35rem;
      margin-bottom: 1.75rem;
    }
    .alpha-btn {
      min-width: 2rem;
      height: 2rem;
      padding: 0 0.45rem;
      border-radius: 0.45rem;
      border: 1px solid #334155;
      background: #0f172a;
      color: #cbd5e1;
      font-size: 0.78rem;
      font-weight: 700;
      cursor: pointer;
    }
    .alpha-btn.active {
      background: #06b6d4;
      color: #020617;
      border-color: #06b6d4;
    }
    .alpha-btn:disabled {
      opacity: 0.35;
      cursor: not-allowed;
    }
    .two-col-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 1rem;
      margin: 1.25rem 0;
    }
    .glos-panel {
      background: rgba(15, 23, 42, 0.85);
      border: 1px solid #334155;
      border-radius: 0.9rem;
      padding: 1.15rem 1.25rem;
    }
    .copy-code-btn {
      background: #1e293b;
      color: #e2e8f0;
      border: 1px solid #334155;
      border-radius: 0.45rem;
      padding: 0.25rem 0.65rem;
      font-size: 0.75rem;
      font-weight: 700;
      cursor: pointer;
    }
    .copy-code-btn:hover { border-color: #5eead4; color: #5eead4; }
`;

// 6. GENERATE BILINGUAL BLOG INDEX (/blog/ & /blog/en/) AND ARTICLE PAGES
function generateBlogPages() {

  const renderBlogIndex = (lang: 'ro' | 'en') => {
    const isEn = lang === 'en';
    const dirPath = isEn ? path.join(publicDir, 'blog', 'en') : path.join(publicDir, 'blog');
    ensureDir(dirPath);

    const canonicalUrl = isEn ? 'https://www.arkyedu.com/blog/en/' : 'https://www.arkyedu.com/blog/';
    const roIndexUrl = 'https://www.arkyedu.com/blog/';
    const enIndexUrl = 'https://www.arkyedu.com/blog/en/';

    const title = isEn
      ? `ICT, Coding, AI & Robotics Study Guides (${BLOG_ARTICLES.length} Bilingual Guides) | ArkyEdu`
      : `Index Blog & Ghiduri TIC Gimnaziu (${BLOG_ARTICLES.length} Articole Bilingve) | ArkyEdu`;
    const description = isEn
      ? `${BLOG_ARTICLES.length} comprehensive free ICT & Computer Science guides (Grades 5–8): C++ Olympiad & Sorting, Python vs C++, Excel XLOOKUP/IF, LLM Tokens & AI Agents, Deepfake Defense, Arduino/ESP32 IoT, Passkeys & Networking.`
      : `${BLOG_ARTICLES.length} ghiduri ample și gratuite de Informatică & TIC (V–VIII): C++ OJI & Sortări, Python vs C++, Excel XLOOKUP/IF, Tokeni LLM & Agenți AI, Deepfake, Arduino/ESP32 IoT, Passkeys & Rețele.`;
    const keywords = isEn
      ? 'middle school ict guides, c++ sorting binary search guide, python vs c++ for kids, advanced excel xlookup sumifs, how llm tokens work, deepfake detection guide, arduino vs esp32 pwm i2c, passkeys 3-2-1 backup, arkyedu blog'
      : 'ghiduri tic gimnaziu, pregatire oji admitere c++, python vs c++ copii, excel xlookup sumifs clasa 8, cum functioneaza tokenii chatgpt llm, detectare deepfake 2026, arduino uno vs esp32 pwm i2c, passkeys securitate retea, blog arkyedu';

    const usedCategories = BLOG_CATEGORIES.filter(
      (cat) => cat.id === 'all' || BLOG_ARTICLES.some((a) => a.category === cat.id)
    );

    const indexFaqs = isEn
      ? [
          {
            q: `How many ICT & coding study guides are included in the ArkyEdu Blog Index?`,
            a: `The index currently catalogs ${BLOG_ARTICLES.length} in-depth bilingual guides (${BLOG_ARTICLES.length * 2} static RO/EN pages), organized into 6 domains: AI & Literacy, C++ & Algorithms, Excel & Office, Cyber Safety & Networking, Robotics & IoT, and Parents & Teachers.`
          },
          {
            q: 'Are the guides connected to interactive simulators and grading rubrics?',
            a: 'Yes! Every guide links directly into ArkyEdu’s browser-based C++ Visual Trace Debugger (/sandbox/), Visual Sorting & CPU Lab (/laborator-algoritmi/), AI & Deepfake Lab (/laborator-ai/), ArkyEdu Smart City (/oras/), and 100-point A4 worksheets (/fise/).'
          },
          {
            q: 'Does ArkyEdu provide a clean Markdown RAG file for AI search engines (ChatGPT, Perplexity, Gemini)?',
            a: 'Yes! The complete structured Markdown digest of all blog guides—including TL;DR summaries, section outlines, and Q&A pairs—is published at https://www.arkyedu.com/blog-llm.txt and syndicated via RSS at /rss.xml.'
          }
        ]
      : [
          {
            q: `Câte ghiduri ample sunt indexate în Blogul Educațional ArkyEdu?`,
            a: `Indexul cuprinde ${BLOG_ARTICLES.length} ghiduri complete bilingve (${BLOG_ARTICLES.length * 2} pagini statice RO & EN), grupate în 6 domenii principale: AI & Competențe, C++ & Algoritmi, Excel & Birotică, Siguranță Online & Rețele, Robotică & IoT și Ghiduri pentru Părinți & Profesori.`
          },
          {
            q: 'Sunt articolele conectate la simulatoare practice și fișe cu barem 1–10?',
            a: 'Da! Fiecare ghid are trimiteri directe către Sandbox-ul C++/Python cu Debugger Visual Trace (/sandbox/), Laboratorul de Sortări & CPU Von Neumann (/laborator-algoritmi/), Laboratorul AI & Deepfake (/laborator-ai/), ArkyEdu Smart City (/oras/) și Fișele tipăribile A4 (/fise/).'
          },
          {
            q: 'Există un index dedicat pentru motoare AI și sisteme RAG (ChatGPT Search, Perplexity, Gemini)?',
            a: 'Da! Întregul catalog al blogului — cu rezumate Answer-First, structură pe capitole, cod și FAQ — este disponibil în format curat la https://www.arkyedu.com/blog-llm.txt și prin feed-ul RSS (/rss.xml).'
          }
        ];

    const jsonLd = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "CollectionPage",
          "@id": `${canonicalUrl}#collection`,
          "url": canonicalUrl,
          "name": title,
          "description": description,
          "inLanguage": isEn ? "en" : "ro",
          "isPartOf": { "@id": "https://www.arkyedu.com/#website" }
        },
        {
          "@type": "Blog",
          "@id": `${canonicalUrl}#blog`,
          "url": canonicalUrl,
          "name": isEn ? "ArkyEdu ICT & Coding Blog" : "Blogul de TIC & Programare ArkyEdu",
          "description": description,
          "inLanguage": isEn ? "en" : "ro",
          "publisher": { "@id": "https://www.arkyedu.com/#organization" },
          "blogPost": BLOG_ARTICLES.map((art) => {
            const c = isEn ? art.en : art.ro;
            const artUrl = isEn
              ? `https://www.arkyedu.com/blog/en/${art.en.slug}/`
              : `https://www.arkyedu.com/blog/${art.ro.slug}/`;
            return {
              "@type": "BlogPosting",
              "headline": c.title,
              "description": c.metaDescription,
              "url": artUrl,
              "datePublished": art.publishedAt,
              "dateModified": art.updatedAt,
              "inLanguage": isEn ? "en" : "ro"
            };
          })
        },
        {
          "@type": "ItemList",
          "@id": `${canonicalUrl}#itemlist`,
          "name": isEn ? `All ${BLOG_ARTICLES.length} ArkyEdu Study Guides` : `Toate cele ${BLOG_ARTICLES.length} Ghiduri ArkyEdu`,
          "numberOfItems": BLOG_ARTICLES.length,
          "itemListElement": BLOG_ARTICLES.map((art, idx) => {
            const c = isEn ? art.en : art.ro;
            const artUrl = isEn
              ? `https://www.arkyedu.com/blog/en/${art.en.slug}/`
              : `https://www.arkyedu.com/blog/${art.ro.slug}/`;
            return {
              "@type": "ListItem",
              "position": idx + 1,
              "name": c.title,
              "url": artUrl
            };
          })
        },
        {
          "@type": "FAQPage",
          "mainEntity": indexFaqs.map((f) => ({
            "@type": "Question",
            "name": f.q,
            "acceptedAnswer": { "@type": "Answer", "text": f.a }
          }))
        },
        {
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": isEn ? "Home" : "Acasă", "item": "https://www.arkyedu.com/" },
            { "@type": "ListItem", "position": 2, "name": isEn ? "ICT Blog & Guides" : "Blog & Ghiduri TIC", "item": canonicalUrl }
          ]
        }
      ]
    };

    const html = `<!DOCTYPE html>
<html lang="${isEn ? 'en' : 'ro'}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtmlText(title)}</title>
  <meta name="description" content="${escapeHtmlText(description)}">
  <meta name="keywords" content="${escapeHtmlText(keywords)}">
  <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1">
  <link rel="canonical" href="${canonicalUrl}">
  <link rel="alternate" hreflang="ro" href="${roIndexUrl}">
  <link rel="alternate" hreflang="en" href="${enIndexUrl}">
  <link rel="alternate" hreflang="x-default" href="${roIndexUrl}">
  <meta name="theme-color" content="#090d16">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${escapeHtmlText(title)}">
  <meta property="og:description" content="${escapeHtmlText(description)}">
  <meta property="og:url" content="${canonicalUrl}">
  <meta property="og:site_name" content="ArkyEdu TIC & Arcade">
  <meta property="og:locale" content="${isEn ? 'en_US' : 'ro_RO'}">
  <meta property="og:image" content="https://www.arkyedu.com/assets/og-blog.jpg">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHtmlText(title)}">
  <meta name="twitter:description" content="${escapeHtmlText(description)}">
  <meta name="twitter:image" content="https://www.arkyedu.com/assets/og-blog.jpg">
  <link rel="help" type="text/markdown" href="/llms.txt">
  <link rel="sitemap" type="application/xml" href="/sitemap.xml">
  <link rel="alternate" type="text/markdown" title="ArkyEdu Blog LLM Digest" href="https://www.arkyedu.com/blog-llm.txt">
  <link rel="alternate" type="application/rss+xml" title="ArkyEdu Blog &amp; Ghiduri TIC (RSS)" href="https://www.arkyedu.com/rss.xml">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700;800;900&display=swap" rel="stylesheet">
  <script type="application/ld+json">
${JSON.stringify(jsonLd, null, 2)}
  </script>
  <style>
${commonStyles}
${blogBaseStyles}
    .dir-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 1rem; margin: 1.5rem 0 2rem; }
    .dir-card { background: rgba(15, 23, 42, 0.85); border: 1px solid #1e293b; border-radius: 1rem; padding: 1.1rem 1.2rem; }
    .dir-head { display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #1e293b; padding-bottom: 0.55rem; margin-bottom: 0.65rem; font-weight: 800; color: #5eead4; font-size: 0.92rem; }
    .dir-list { list-style: none; padding: 0; margin: 0; font-size: 0.85rem; line-height: 1.65; }
    .dir-list a { color: #cbd5e1; text-decoration: none; }
    .dir-list a:hover { color: #ffffff; text-decoration: underline; }
    .search-box { width: 100%; max-width: 340px; padding: 0.6rem 0.95rem; border-radius: 0.65rem; border: 1px solid #334155; background: #0f172a; color: #f8fafc; font-size: 0.9rem; }
  </style>
</head>
<body>
  <header>
    <div class="container header-content">
      <a href="https://www.arkyedu.com/" class="logo-box">
        <div class="logo-icon">🚀</div>
        <span class="logo-text">ArkyEdu <span style="color: var(--accent);">BLOG TIC</span></span>
      </a>
      <nav class="nav-links" aria-label="${isEn ? 'Primary Navigation' : 'Navigare Principală'}">
        <a href="https://www.arkyedu.com/clasa-5/">${isEn ? 'Grade 5' : 'Clasa 5'}</a>
        <a href="https://www.arkyedu.com/clasa-6/">${isEn ? 'Grade 6' : 'Clasa 6'}</a>
        <a href="https://www.arkyedu.com/clasa-7/">${isEn ? 'Grade 7' : 'Clasa 7'}</a>
        <a href="https://www.arkyedu.com/clasa-8/">${isEn ? 'Grade 8' : 'Clasa 8'}</a>
        <a href="${isEn ? 'https://www.arkyedu.com/fise/en/' : 'https://www.arkyedu.com/fise/'}">${isEn ? 'Worksheets' : 'Fișe (16)'}</a>
        <a href="${isEn ? 'https://www.arkyedu.com/glosar/en/' : 'https://www.arkyedu.com/glosar/'}">${isEn ? 'Glossary (44)' : 'Glosar (44)'}</a>
        <a href="${isEn ? 'https://www.arkyedu.com/laborator-algoritmi/en/' : 'https://www.arkyedu.com/laborator-algoritmi/'}">${isEn ? 'Algo Lab' : 'Lab Algoritmi'}</a>
        <a href="${isEn ? 'https://www.arkyedu.com/laborator-ai/en/' : 'https://www.arkyedu.com/laborator-ai/'}">${isEn ? 'AI Lab' : 'Lab AI'}</a>
      </nav>
      <div style="display:flex;align-items:center;gap:0.6rem;">
        <a href="${isEn ? roIndexUrl : enIndexUrl}" class="lang-pill">${isEn ? 'RO' : 'EN'}</a>
        <a href="https://www.arkyedu.com/" class="nav-cta">${isEn ? 'Open App' : 'Intră în Platformă'}</a>
      </div>
    </div>
  </header>

  <main class="container">
    <nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="https://www.arkyedu.com/">${isEn ? 'Home' : 'Acasă'}</a>
      <span aria-hidden="true">/</span>
      <span aria-current="page">${isEn ? 'ICT Blog & Study Guides' : 'Index Blog & Ghiduri TIC'}</span>
    </nav>

    <div class="hero-section" style="padding-top:1.5rem;">
      <div class="badge-bar">
        <span class="badge badge-green">${BLOG_ARTICLES.length} ${isEn ? 'Comprehensive Guides' : 'Ghiduri Ample Documentate'}</span>
        <span class="badge">${BLOG_ARTICLES.length * 2} ${isEn ? 'Bilingual Pages (RO/EN)' : 'Pagini Bilingve (RO/EN)'}</span>
        <span class="badge badge-free">100% ${isEn ? 'Free · Zero Ads' : 'Gratuit · Fără Reclame'}</span>
      </div>
      <h1>${isEn ? `ICT, Coding, AI &amp; Robotics Study Guides Index (${BLOG_ARTICLES.length} Guides)` : `Index Complet Blog &amp; Ghiduri TIC (${BLOG_ARTICLES.length} Articole Bilingve)`}</h1>
      <p class="lead-text">${escapeHtmlText(description)}</p>
      <div class="cta-group">
        <a href="#topic-index" class="btn-primary">📚 ${isEn ? 'Browse Topic Index' : 'Vezi Indexul Tematic Rapid'}</a>
        <a href="https://www.arkyedu.com/blog-llm.txt" class="btn-secondary">🤖 ${isEn ? 'LLM / RAG Markdown Index (blog-llm.txt)' : 'Index RAG pentru AI (blog-llm.txt)'}</a>
      </div>
    </div>

    <!-- Answer-First Summary for Google & AI Search Engines -->
    <section class="tldr-box" aria-labelledby="hub-tldr-h">
      <div class="tldr-title" id="hub-tldr-h">${isEn ? 'Knowledge Hub Overview (Answer-First Index)' : 'Sinteză Rapidă (Index Documentat pentru Elevi, Părinți & Motoare AI)'}</div>
      <p class="tldr-text">${isEn
        ? `This master index catalogs all ${BLOG_ARTICLES.length} ArkyEdu study guides aligned with the national ICT & Computer Science curriculum (Grades 5–8) and modern 2026 tech skills: competitive C++ (O(√n), Sieve, Sorting, Binary Search), Python vs. C++, Binary/RGB/Von Neumann CPU, Excel XLOOKUP & SUMIFS, LLM Tokens/Softmax/Agents, Deepfake C.R.I.F. defense, Arduino vs. ESP32 IoT, Passkeys & Networking.`
        : `Acest index centralizează toate cele ${BLOG_ARTICLES.length} ghiduri ample ArkyEdu aliniate programei de Informatică și TIC (V–VIII) și competențelor digitale din 2026: C++ OJI & Sortări, Python vs. C++, Binar/RGB/Procesor Von Neumann, Excel XLOOKUP & SUMIFS, Tokeni LLM/Agenți/RAG, Deepfake C.R.I.F., Robotică Arduino/ESP32, Passkeys, Rețele TCP/UDP și Vice Leonida Gaming Educativ.`}</p>
    </section>

    <!-- Structured 6-Category Topic Index -->
    <section id="topic-index" aria-labelledby="topic-index-h" style="margin:2rem 0;">
      <h2 id="topic-index-h" style="font-size:1.35rem;color:#fff;margin-bottom:0.4rem;">📑 ${isEn ? 'Structured Directory by Subject Cluster' : 'Cuprins Tematic pe Domenii (Acces Direct)'}</h2>
      <p style="font-size:0.88rem;color:#94a3b8;margin-bottom:1rem;">${isEn ? 'Every guide includes tables, runnable code, checklists, FAQPage Schema, and direct ArkyEdu lab links.' : 'Fiecare articol include cuprins intern, tabele comparative, blocuri de cod, checklist, FAQ și legături către laboratoarele interactive.'}</p>
      <div class="dir-grid">
        ${BLOG_CATEGORIES.filter((cat) => cat.id !== 'all')
          .map((cat) => {
            const items = BLOG_ARTICLES.filter((a) => a.category === cat.id);
            if (items.length === 0) return '';
            return `<div class="dir-card">
              <div class="dir-head">
                <span>${escapeHtmlText(isEn ? cat.labelEn : cat.labelRo)}</span>
                <span style="font-size:0.75rem;color:#94a3b8;">${items.length}</span>
              </div>
              <ul class="dir-list">
                ${items
                  .map((art) => {
                    const c = isEn ? art.en : art.ro;
                    const artUrl = isEn ? `/blog/en/${art.en.slug}/` : `/blog/${art.ro.slug}/`;
                    return `<li><a href="${artUrl}">→ ${escapeHtmlText(c.breadcrumbLabel)}</a></li>`;
                  })
                  .join('\n                ')}
              </ul>
            </div>`;
          })
          .join('\n        ')}
      </div>
    </section>

    <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:1rem;margin-bottom:1.25rem;">
      <div class="filter-bar" role="group" aria-label="${isEn ? 'Filter articles by topic' : 'Filtrează articolele după subiect'}" style="margin:0;">
        ${usedCategories
          .map((cat, idx) => {
            const count = cat.id === 'all' ? BLOG_ARTICLES.length : BLOG_ARTICLES.filter((a) => a.category === cat.id).length;
            return `<button type="button" class="filter-btn${idx === 0 ? ' active' : ''}" data-cat="${cat.id}">${escapeHtmlText(isEn ? cat.labelEn : cat.labelRo)} (${count})</button>`;
          })
          .join('\n        ')}
      </div>
      <input type="search" id="blog-search" class="search-box" placeholder="${isEn ? 'Filter by keyword (C++, Excel, AI...)' : 'Caută în index (C++, Excel, AI...)'}" aria-label="${isEn ? 'Filter blog index by keyword' : 'Filtrează indexul blogului după cuvânt cheie'}">
    </div>

    <section class="grid-2" id="blog-grid" aria-label="${isEn ? 'Blog Articles' : 'Articole Blog'}">
      ${BLOG_ARTICLES.map((art) => {
        const c = isEn ? art.en : art.ro;
        const gradeTag = isEn ? art.gradeTagEn : art.gradeTagRo;
        const artUrl = isEn ? `/blog/en/${art.en.slug}/` : `/blog/${art.ro.slug}/`;
        const searchBlob = `${c.title} ${c.keywords} ${c.tldr} ${gradeTag}`.toLowerCase();
        return `
        <article class="card blog-card" data-cat="${art.category}" data-search="${escapeHtmlText(searchBlob)}" style="display:flex;flex-direction:column;justify-content:space-between;gap:1rem;">
          <div>
            <div class="meta-line">
              <span class="meta-accent">${escapeHtmlText(c.categoryLabel)}</span>
              <span aria-hidden="true">·</span>
              <span>${escapeHtmlText(gradeTag)}</span>
              <span aria-hidden="true">·</span>
              <span>${escapeHtmlText(c.readTime)}</span>
            </div>
            <h2 class="card-title" style="font-size:1.2rem;margin-bottom:0.6rem;">
              <a href="${artUrl}" style="color:#ffffff;text-decoration:none;">${escapeHtmlText(c.title)}</a>
            </h2>
            <p class="card-desc" style="color:#cbd5e1;">${escapeHtmlText(c.tldr)}</p>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;padding-top:0.75rem;border-top:1px solid #1e293b;">
            <span style="font-size:0.8rem;color:#94a3b8;">${c.sections.length} ${isEn ? 'sections' : 'capitole'} · ${c.faqs.length} FAQ · ${c.internalLinks.length} ${isEn ? 'Labs' : 'Laboratoare'}</span>
            <a href="${artUrl}" class="card-link">${isEn ? 'Read Full Guide →' : 'Citește ghidul complet →'}</a>
          </div>
        </article>`;
      }).join('\n')}
    </section>

    <section class="faq-wrap" id="faq-blog-index" style="margin-top:2.5rem;">
      <h2 style="font-size:1.35rem;margin-bottom:1.1rem;color:#fff;">❓ ${isEn ? 'Blog Index Frequently Asked Questions' : 'Întrebări frecvente despre Ghidurile & Indexul Blogului'}</h2>
      ${indexFaqs
        .map(
          (f) => `<div class="faq-block">
          <div class="faq-question">${escapeHtmlText(f.q)}</div>
          <div class="faq-answer">${escapeHtmlText(f.a)}</div>
        </div>`
        )
        .join('\n      ')}
    </section>
  </main>

  <footer>
    <div class="container">
      <div class="footer-bottom" style="border: none;">
        <div>© 2026 ArkyEdu (arkyedu.com) — ${isEn ? 'Free Bilingual ICT & Coding Platform.' : 'Platformă Gratuită de Educație TIC & Coding.'}</div>
        <div><a href="https://www.arkyedu.com/" style="color: var(--accent);">${isEn ? 'Home' : 'Acasă'}</a> • <a href="${isEn ? 'https://www.arkyedu.com/glosar/en/' : 'https://www.arkyedu.com/glosar/'}" style="color: var(--accent);">${isEn ? 'Glossary (44)' : 'Glosar TIC (44)'}</a> • <a href="${isEn ? 'https://www.arkyedu.com/fise/en/' : 'https://www.arkyedu.com/fise/'}" style="color: var(--accent);">${isEn ? 'Worksheets' : 'Fișe &amp; Teste'}</a> • <a href="${isEn ? 'https://www.arkyedu.com/despre/en/' : 'https://www.arkyedu.com/despre/'}" style="color: var(--accent);">${isEn ? 'About' : 'Despre'}</a></div>
      </div>
    </div>
  </footer>

  <script>
    (function() {
      var btns = document.querySelectorAll('.filter-btn');
      var cards = document.querySelectorAll('.blog-card');
      var searchInput = document.getElementById('blog-search');
      var activeCat = 'all';
      function applyFilters() {
        var q = searchInput ? searchInput.value.trim().toLowerCase() : '';
        cards.forEach(function(card) {
          var matchCat = (activeCat === 'all' || card.getAttribute('data-cat') === activeCat);
          var matchSearch = (!q || (card.getAttribute('data-search') || '').indexOf(q) !== -1);
          card.style.display = (matchCat && matchSearch) ? 'flex' : 'none';
        });
      }
      btns.forEach(function(btn) {
        btn.addEventListener('click', function() {
          activeCat = btn.getAttribute('data-cat') || 'all';
          btns.forEach(function(b) { b.classList.remove('active'); });
          btn.classList.add('active');
          applyFilters();
        });
      });
      if (searchInput) {
        searchInput.addEventListener('input', applyFilters);
      }
    })();
  </script>
</body>
</html>`;

    fs.writeFileSync(path.join(dirPath, 'index.html'), html, 'utf-8');
  };

  const renderArticlePage = (article: BlogArticle, lang: 'ro' | 'en') => {
    const isEn = lang === 'en';
    const c = isEn ? article.en : article.ro;
    const other = isEn ? article.ro : article.en;
    const gradeTag = isEn ? article.gradeTagEn : article.gradeTagRo;

    const roUrl = `https://www.arkyedu.com/blog/${article.ro.slug}/`;
    const enUrl = `https://www.arkyedu.com/blog/en/${article.en.slug}/`;
    const canonicalUrl = isEn ? enUrl : roUrl;
    const alternateLangUrl = isEn ? roUrl : enUrl;
    const indexUrl = isEn ? 'https://www.arkyedu.com/blog/en/' : 'https://www.arkyedu.com/blog/';
    const indexLabel = isEn ? 'ICT Blog & Guides' : 'Blog & Ghiduri TIC';

    const dirPath = isEn
      ? path.join(publicDir, 'blog', 'en', article.en.slug)
      : path.join(publicDir, 'blog', article.ro.slug);
    ensureDir(dirPath);

    const howToSteps = c.sections.flatMap((s) => s.numberedSteps || []);
    const related = getRelatedBlogArticles(article.id, 3);

    const ogImageUrl = article.ogImage
      ? `https://www.arkyedu.com${article.ogImage.startsWith('/') ? article.ogImage : `/${article.ogImage}`}`
      : getBlogCategoryOgImage(article.category, true);
    const ogImageRel = article.ogImage || getBlogCategoryOgImage(article.category, false);

    const jsonLd: Record<string, unknown> = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "BlogPosting",
          "@id": `${canonicalUrl}#article`,
          "headline": c.title,
          "description": c.metaDescription,
          "keywords": c.keywords,
          "articleSection": c.categoryLabel,
          "inLanguage": isEn ? "en" : "ro",
          "datePublished": article.publishedAt,
          "dateModified": article.updatedAt,
          "isAccessibleForFree": true,
          "mainEntityOfPage": canonicalUrl,
          "isPartOf": { "@id": `${indexUrl}#blog` },
          "author": {
            "@type": "Organization",
            "name": "ArkyEdu — Educație TIC & Coding România",
            "url": "https://www.arkyedu.com/"
          },
          "publisher": {
            "@type": "EducationalOrganization",
            "name": "ArkyEdu",
            "logo": { "@type": "ImageObject", "url": "https://www.arkyedu.com/pwa-512x512.png" }
          },
          "image": {
            "@type": "ImageObject",
            "url": ogImageUrl,
            "width": 1376,
            "height": 768
          }
        },
        {
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": isEn ? "Home" : "Acasă", "item": "https://www.arkyedu.com/" },
            { "@type": "ListItem", "position": 2, "name": indexLabel, "item": indexUrl },
            { "@type": "ListItem", "position": 3, "name": c.breadcrumbLabel, "item": canonicalUrl }
          ]
        },
        {
          "@type": "FAQPage",
          "mainEntity": c.faqs.map((f) => ({
            "@type": "Question",
            "name": f.question,
            "acceptedAnswer": { "@type": "Answer", "text": f.answer }
          }))
        },
        ...(howToSteps.length > 0
          ? [{
              "@type": "HowTo",
              "name": c.breadcrumbLabel,
              "description": c.tldr,
              "step": howToSteps.slice(0, 8).map((step, i) => ({
                "@type": "HowToStep",
                "position": i + 1,
                "text": step
              }))
            }]
          : [])
      ]
    };

    const html = `<!DOCTYPE html>
<html lang="${isEn ? 'en' : 'ro'}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtmlText(c.metaTitle)}</title>
  <meta name="description" content="${escapeHtmlText(stripInlineMarkdown(c.metaDescription))}">
  <meta name="keywords" content="${escapeHtmlText(c.keywords)}">
  <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1">
  <link rel="canonical" href="${canonicalUrl}">
  <link rel="alternate" hreflang="ro" href="${roUrl}">
  <link rel="alternate" hreflang="en" href="${enUrl}">
  <link rel="alternate" hreflang="x-default" href="${roUrl}">
  <meta name="theme-color" content="#090d16">
  <meta property="og:type" content="article">
  <meta property="article:published_time" content="${article.publishedAt}">
  <meta property="article:modified_time" content="${article.updatedAt}">
  <meta property="article:section" content="${escapeHtmlText(c.categoryLabel)}">
  <meta property="og:title" content="${escapeHtmlText(stripInlineMarkdown(c.metaTitle))}">
  <meta property="og:description" content="${escapeHtmlText(stripInlineMarkdown(c.metaDescription))}">
  <meta property="og:url" content="${canonicalUrl}">
  <meta property="og:site_name" content="ArkyEdu TIC & Arcade">
  <meta property="og:locale" content="${isEn ? 'en_US' : 'ro_RO'}">
  <meta property="og:locale:alternate" content="${isEn ? 'ro_RO' : 'en_US'}">
  <meta property="og:image" content="${ogImageUrl}">
  <meta property="og:image:width" content="1376">
  <meta property="og:image:height" content="768">
  <meta property="og:image:alt" content="${escapeHtmlText(`${c.categoryLabel} — ${c.breadcrumbLabel}`)}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHtmlText(stripInlineMarkdown(c.metaTitle))}">
  <meta name="twitter:description" content="${escapeHtmlText(stripInlineMarkdown(c.metaDescription))}">
  <meta name="twitter:image" content="${ogImageUrl}">
  <link rel="help" type="text/markdown" href="/llms.txt">
  <link rel="sitemap" type="application/xml" href="/sitemap.xml">
  <link rel="alternate" type="text/markdown" title="ArkyEdu Blog LLM Digest" href="https://www.arkyedu.com/blog-llm.txt">
  <link rel="alternate" type="application/rss+xml" title="ArkyEdu Blog &amp; Ghiduri TIC (RSS)" href="https://www.arkyedu.com/rss.xml">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700;800;900&display=swap" rel="stylesheet">
  <script type="application/ld+json">
${safeJsonLdStringify(jsonLd)}
  </script>
  <style>
${commonStyles}
${blogBaseStyles}
  </style>
</head>
<body>
  <header>
    <div class="container header-content">
      <a href="https://www.arkyedu.com/" class="logo-box">
        <div class="logo-icon">🚀</div>
        <span class="logo-text">ArkyEdu <span style="color: var(--accent);">BLOG TIC</span></span>
      </a>
      <nav class="nav-links" aria-label="${isEn ? 'Primary Navigation' : 'Navigare Principală'}">
        <a href="${indexUrl}">${indexLabel}</a>
        <a href="https://www.arkyedu.com/clasa-5/">${isEn ? 'Grade 5' : 'Clasa 5'}</a>
        <a href="https://www.arkyedu.com/clasa-6/">${isEn ? 'Grade 6' : 'Clasa 6'}</a>
        <a href="https://www.arkyedu.com/clasa-7/">${isEn ? 'Grade 7' : 'Clasa 7'}</a>
        <a href="https://www.arkyedu.com/clasa-8/">${isEn ? 'Grade 8' : 'Clasa 8'}</a>
        <a href="${isEn ? 'https://www.arkyedu.com/glosar/en/' : 'https://www.arkyedu.com/glosar/'}">${isEn ? 'Glossary (44)' : 'Glosar (44)'}</a>
        <a href="https://www.arkyedu.com/arcade/">Arcade (39)</a>
      </nav>
      <div style="display:flex;align-items:center;gap:0.6rem;">
        <a href="${alternateLangUrl}" class="lang-pill" title="${escapeHtmlText(other.title)}">${isEn ? 'RO' : 'EN'}</a>
        <a href="https://www.arkyedu.com/" class="nav-cta">${isEn ? 'Open App' : 'Intră în Platformă'}</a>
      </div>
    </div>
  </header>

  <main class="container">
    <div class="article-wrap">
      <!-- Breadcrumbs returning straight back to Blog Index & Home -->
      <nav class="breadcrumb" aria-label="Breadcrumb">
        <a href="https://www.arkyedu.com/">${isEn ? 'Home' : 'Acasă'}</a>
        <span aria-hidden="true">/</span>
        <a href="${indexUrl}">${indexLabel}</a>
        <span aria-hidden="true">/</span>
        <span>${escapeHtmlText(c.categoryLabel)}</span>
        <span aria-hidden="true">/</span>
        <span aria-current="page">${escapeHtmlText(c.breadcrumbLabel)}</span>
      </nav>

      <article itemscope itemtype="https://schema.org/BlogPosting">
        <div class="meta-line">
          <span class="meta-accent">${escapeHtmlText(c.categoryLabel)}</span>
          <span aria-hidden="true">·</span>
          <span>${escapeHtmlText(gradeTag)}</span>
          <span aria-hidden="true">·</span>
          <span>${escapeHtmlText(c.readTime)}</span>
          <span aria-hidden="true">·</span>
          <time datetime="${article.updatedAt}">${isEn ? `Updated ${article.updatedAt}` : `Actualizat ${article.updatedAt}`}</time>
        </div>

        <h1 class="article-h1" itemprop="headline">${formatInlineCodeHtml(c.title)}</h1>
        <p class="article-intro" itemprop="description">${formatInlineCodeHtml(c.intro)}</p>
        <figure class="article-hero-cover">
          <img src="${ogImageRel}" alt="${escapeHtmlText(`${c.categoryLabel} — ${c.breadcrumbLabel}`)}" width="1376" height="768" loading="eager" decoding="async">
        </figure>

        <!-- Compact Share Bar (WhatsApp & Copy Link) -->
        <div style="display:flex;flex-wrap:wrap;gap:0.6rem;align-items:center;margin-bottom:1.5rem;">
          <a href="https://wa.me/?text=${encodeURIComponent(`${c.title} — ${canonicalUrl}`)}" target="_blank" rel="noopener noreferrer" style="display:inline-flex;align-items:center;gap:0.4rem;padding:0.45rem 0.85rem;border-radius:0.55rem;background:rgba(16,185,129,0.16);border:1px solid rgba(16,185,129,0.4);color:#6ee7b7;font-size:0.82rem;font-weight:700;text-decoration:none;">💬 WhatsApp</a>
          <button type="button" id="copy-share-btn" data-url="${canonicalUrl}" style="display:inline-flex;align-items:center;gap:0.4rem;padding:0.45rem 0.85rem;border-radius:0.55rem;background:#1e293b;border:1px solid #334155;color:#e2e8f0;font-size:0.82rem;font-weight:600;cursor:pointer;">🔗 ${isEn ? 'Copy guide link' : 'Copiază link ghid'}</button>
          <a href="${indexUrl}" style="font-size:0.82rem;color:#5eead4;text-decoration:none;font-weight:600;margin-left:0.25rem;">← ${indexLabel}</a>
        </div>

        <!-- Answer-First TL;DR for Google Featured Snippets & AI Engines -->
        <section class="tldr-box" aria-labelledby="tldr-h">
          <div class="tldr-title" id="tldr-h">${escapeHtmlText(c.tldrTitle)}</div>
          <p class="tldr-text">${formatInlineCodeHtml(c.tldr)}</p>
        </section>

        <!-- Table of Contents -->
        <nav class="toc-box" aria-labelledby="toc-h">
          <div class="toc-title" id="toc-h">${isEn ? 'Table of Contents' : 'Cuprinsul articolului'}</div>
          <ol class="toc-list">
            ${c.sections.map((s) => `<li><a href="#${s.id}">${formatInlineCodeHtml(s.heading)}</a></li>`).join('\n            ')}
            <li><a href="#checklist-h">${escapeHtmlText(c.checklistTitle)}</a></li>
            <li><a href="#labs-h">${escapeHtmlText(c.internalLinksTitle)}</a></li>
            <li><a href="#faq-h">${isEn ? 'Frequently Asked Questions (FAQ)' : 'Întrebări frecvente (FAQ)'}</a></li>
          </ol>
        </nav>

        <div itemprop="articleBody">
          ${c.sections
            .map(
              (sec) => `
          <section class="art-section" id="${sec.id}">
            <h2>${formatInlineCodeHtml(sec.heading)}</h2>
            ${sec.paragraphs.map((p) => `<p>${formatInlineCodeHtml(p)}</p>`).join('\n            ')}
            ${
              sec.numberedSteps && sec.numberedSteps.length > 0
                ? `<ol>${sec.numberedSteps.map((st) => `<li>${formatInlineCodeHtml(st)}</li>`).join('')}</ol>`
                : ''
            }
            ${
              sec.bulletPoints && sec.bulletPoints.length > 0
                ? `<ul>${sec.bulletPoints.map((bp) => `<li>${formatInlineCodeHtml(bp)}</li>`).join('')}</ul>`
                : ''
            }
            ${
              sec.codeBlock
                ? `<div class="code-box">
                    <div class="code-head">${escapeHtmlText(sec.codeBlock.title)}</div>
                    <pre><code>${escapeHtmlText(sec.codeBlock.code)}</code></pre>
                    ${sec.codeBlock.caption ? `<div class="code-cap">${formatInlineCodeHtml(sec.codeBlock.caption)}</div>` : ''}
                  </div>`
                : ''
            }
            ${
              sec.table
                ? `<div class="table-wrap">
                    <table class="seo-tbl">
                      ${sec.table.caption ? `<caption>${formatInlineCodeHtml(sec.table.caption)}</caption>` : ''}
                      <thead><tr>${sec.table.headers.map((h) => `<th>${formatInlineCodeHtml(h)}</th>`).join('')}</tr></thead>
                      <tbody>${sec.table.rows
                        .map((r) => `<tr>${r.map((cell) => `<td>${formatInlineCodeHtml(cell)}</td>`).join('')}</tr>`)
                        .join('')}</tbody>
                    </table>
                  </div>`
                : ''
            }
            ${
              sec.callout
                ? `<div class="${sec.callout.variant === 'warning' ? 'callout-warn' : 'callout-tip'}">
                    <div class="callout-title">${formatInlineCodeHtml(sec.callout.title)}</div>
                    <p style="margin:0;">${formatInlineCodeHtml(sec.callout.text)}</p>
                  </div>`
                : ''
            }
          </section>`
            )
            .join('\n')}
        </div>

        <!-- Checklist -->
        <section class="check-box" id="checklist-h">
          <h2 style="font-size:1.2rem;margin-bottom:0.75rem;color:#fff;">✅ ${escapeHtmlText(c.checklistTitle)}</h2>
          <ul style="padding-left:1.35rem;color:#e2e8f0;line-height:1.7;">
            ${c.checklist.map((item) => `<li>${formatInlineCodeHtml(item)}</li>`).join('\n            ')}
          </ul>
        </section>

        <!-- Deep Internal Links into ArkyEdu Interactive Labs & Arcade -->
        <section class="links-box" id="labs-h">
          <h2 style="font-size:1.25rem;color:#fff;">${escapeHtmlText(c.internalLinksTitle)}</h2>
          <div class="links-grid">
            ${c.internalLinks
              .map(
                (l) => `<a href="https://www.arkyedu.com${l.url}" class="link-card">
                <div class="link-card-title">${escapeHtmlText(l.label)} →</div>
                <div class="link-card-desc">${escapeHtmlText(l.description)}</div>
              </a>`
              )
              .join('\n            ')}
          </div>
        </section>

        <!-- FAQ Section -->
        <section class="faq-wrap" id="faq-h">
          <h2 style="font-size:1.35rem;margin-bottom:1.1rem;color:#fff;">❓ ${isEn ? 'Frequently Asked Questions' : 'Întrebări frecvente (FAQ)'}</h2>
          ${c.faqs
            .map(
              (f) => `<div class="faq-block">
              <div class="faq-question">${formatInlineCodeHtml(f.question)}</div>
              <div class="faq-answer">${formatInlineCodeHtml(f.answer)}</div>
            </div>`
            )
            .join('\n          ')}
        </section>

        <!-- Glossary Terms Explained in This Guide -->
        ${(() => {
          const matchedTerms = GLOSSARY_TERMS.filter(gt => gt.relatedBlogIds.includes(article.id)).slice(0, 6);
          if (matchedTerms.length === 0) return '';
          const glosIndex = isEn ? 'https://www.arkyedu.com/glosar/en/' : 'https://www.arkyedu.com/glosar/';
          return `
        <section class="links-box">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0.75rem;">
            <h2 style="font-size:1.2rem;color:#fff;">🔤 ${isEn ? 'ICT Glossary Terms Used in This Guide' : 'Termeni din Glosarul TIC explicați în acest ghid'}</h2>
            <a href="${glosIndex}" class="card-link">${isEn ? 'All 44 Terms A–Z →' : 'Toți cei 44 termeni A–Z →'}</a>
          </div>
          <div class="links-grid">
            ${matchedTerms.map(gt => {
              const lc = isEn ? gt.en : gt.ro;
              const gHref = isEn ? `/glosar/en/${gt.en.slug}/` : `/glosar/${gt.ro.slug}/`;
              return `<a href="${gHref}" class="link-card">
                <div class="link-card-title">${escapeHtmlText(lc.term)} →</div>
                <div class="link-card-desc">${escapeHtmlText(lc.shortAnswer)}</div>
              </a>`;
            }).join('\n            ')}
          </div>
        </section>`;
        })()}

        <!-- Related Articles + Back to Blog Index Link -->
        <section style="border-top:1px solid #1e293b;padding-top:1.75rem;">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0.75rem;margin-bottom:1rem;">
            <h2 style="font-size:1.25rem;color:#fff;">${isEn ? 'More Study Guides' : 'Citește și alte ghiduri TIC'}</h2>
            <a href="${indexUrl}" class="card-link">${isEn ? '← Back to Blog Index' : '← Înapoi la Indexul Blogului'}</a>
          </div>
          <div class="links-grid">
            ${related
              .map((r) => {
                const rc = isEn ? r.en : r.ro;
                const rUrl = isEn ? `/blog/en/${r.en.slug}/` : `/blog/${r.ro.slug}/`;
                return `<a href="${rUrl}" class="link-card">
                  <div class="link-card-title">${escapeHtmlText(rc.breadcrumbLabel)} →</div>
                  <div class="link-card-desc">${escapeHtmlText(rc.metaDescription)}</div>
                </a>`;
              })
              .join('\n            ')}
          </div>
        </section>
      </article>
    </div>
  </main>

  <footer>
    <div class="container">
      <div class="footer-bottom" style="border: none;">
        <div>© 2026 ArkyEdu — ${isEn ? 'Free ICT & Coding Education.' : 'Educație TIC & Coding 100% Gratuită.'}</div>
        <div><a href="https://www.arkyedu.com/" style="color: var(--accent);">${isEn ? 'Home' : 'Acasă'}</a> • <a href="${indexUrl}" style="color: var(--accent);">${indexLabel}</a> • <a href="${isEn ? 'https://www.arkyedu.com/glosar/en/' : 'https://www.arkyedu.com/glosar/'}" style="color: var(--accent);">${isEn ? 'Glossary (44)' : 'Glosar TIC (44)'}</a> • <a href="${isEn ? 'https://www.arkyedu.com/despre/en/' : 'https://www.arkyedu.com/despre/'}" style="color: var(--accent);">${isEn ? 'About' : 'Despre'}</a></div>
      </div>
    </div>
  </footer>
  <script>
    (function() {
      var btn = document.getElementById('copy-share-btn');
      if (!btn || !navigator.clipboard) return;
      btn.addEventListener('click', function() {
        var u = btn.getAttribute('data-url') || window.location.href;
        navigator.clipboard.writeText(u).then(function() {
          var orig = btn.textContent;
          btn.textContent = '${isEn ? '✓ Copied!' : '✓ Link copiat!'}';
          setTimeout(function() { btn.textContent = orig; }, 2000);
        }).catch(function() {});
      });
    })();
  </script>
</body>
</html>`;

    fs.writeFileSync(path.join(dirPath, 'index.html'), html, 'utf-8');
  };

  renderBlogIndex('ro');
  renderBlogIndex('en');
  BLOG_ARTICLES.forEach((article) => {
    renderArticlePage(article, 'ro');
    renderArticlePage(article, 'en');
  });

  console.log(`Generated bilingual Blog Index (RO + EN) and ${BLOG_ARTICLES.length * 2} static article pages.`);
}

// 6B. GENERATE BILINGUAL ICT GLOSSARY INDEX (/glosar/ & /glosar/en/) + 88 TERM PAGES
function generateGlossaryPages() {
  const gradeMap: Record<'5' | '6' | '7' | '8', { roman: string; labelRo: string; labelEn: string }> = {
    '5': { roman: 'V', labelRo: 'Clasa a V-a', labelEn: 'Grade 5' },
    '6': { roman: 'VI', labelRo: 'Clasa a VI-a', labelEn: 'Grade 6' },
    '7': { roman: 'VII', labelRo: 'Clasa a VII-a', labelEn: 'Grade 7' },
    '8': { roman: 'VIII', labelRo: 'Clasa a VIII-a', labelEn: 'Grade 8' },
  };

  const renderGlossaryIndex = (lang: 'ro' | 'en') => {
    const isEn = lang === 'en';
    const dirPath = isEn ? path.join(publicDir, 'glosar', 'en') : path.join(publicDir, 'glosar');
    ensureDir(dirPath);

    const canonicalUrl = isEn ? 'https://www.arkyedu.com/glosar/en/' : 'https://www.arkyedu.com/glosar/';
    const roIndexUrl = 'https://www.arkyedu.com/glosar/';
    const enIndexUrl = 'https://www.arkyedu.com/glosar/en/';
    const blogUrl = isEn ? 'https://www.arkyedu.com/blog/en/' : 'https://www.arkyedu.com/blog/';

    const title = isEn
      ? `Bilingual ICT & Computer Science Glossary (${GLOSSARY_TERMS.length} Terms, Grades 5–8) | ArkyEdu`
      : `Glosar Bilingv Informatică & TIC (${GLOSSARY_TERMS.length} Termeni Esențiali V–VIII) | ArkyEdu`;
    const description = isEn
      ? `Complete A–Z middle school ICT & Computer Science glossary: CPU, RAM, C++ modulo & loops, Excel IF/COUNTIF, HTML5, HTTPS, phishing, Arduino millis(), and AI prompt engineering.`
      : `Dicționar complet A–Z de Informatică și TIC pentru gimnaziu (V–VIII): procesor CPU, RAM vs SSD, operatorul modulo %, bucle while/for C++, Excel IF/COUNTIF, HTML5, phishing, Arduino millis() și prompturi AI.`;

    const sortedTerms = [...GLOSSARY_TERMS].sort((a, b) => {
      const la = isEn ? a.en.term : a.ro.term;
      const lb = isEn ? b.en.term : b.ro.term;
      return la.localeCompare(lb, isEn ? 'en' : 'ro');
    });

    const letters = Array.from(
      new Set(sortedTerms.map((t) => (isEn ? t.en.term : t.ro.term).trim().charAt(0).toUpperCase()))
    ).sort();

    const jsonLd = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "CollectionPage",
          "@id": `${canonicalUrl}#collection`,
          "url": canonicalUrl,
          "name": title,
          "description": description,
          "inLanguage": isEn ? "en" : "ro",
          "isPartOf": { "@id": "https://www.arkyedu.com/#website" }
        },
        {
          "@type": "DefinedTermSet",
          "@id": `${canonicalUrl}#termset`,
          "name": isEn ? "ArkyEdu Middle School ICT & Coding Glossary" : "Glosar Bilingv Informatică & TIC ArkyEdu",
          "description": description,
          "url": canonicalUrl,
          "inLanguage": isEn ? "en" : "ro",
          "hasDefinedTerm": sortedTerms.map((t) => {
            const loc = isEn ? t.en : t.ro;
            const tUrl = isEn ? `https://www.arkyedu.com/glosar/en/${t.en.slug}/` : `https://www.arkyedu.com/glosar/${t.ro.slug}/`;
            return {
              "@type": "DefinedTerm",
              "name": loc.term,
              "description": loc.shortAnswer,
              "url": tUrl,
              "inDefinedTermSet": `${canonicalUrl}#termset`
            };
          })
        },
        {
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": isEn ? "Home" : "Acasă", "item": "https://www.arkyedu.com/" },
            { "@type": "ListItem", "position": 2, "name": isEn ? "ICT & CS Glossary" : "Glosar Informatică & TIC", "item": canonicalUrl }
          ]
        }
      ]
    };

    const html = `<!DOCTYPE html>
<html lang="${isEn ? 'en' : 'ro'}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtmlText(title)}</title>
  <meta name="description" content="${escapeHtmlText(description)}">
  <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1">
  <link rel="canonical" href="${canonicalUrl}">
  <link rel="alternate" hreflang="ro" href="${roIndexUrl}">
  <link rel="alternate" hreflang="en" href="${enIndexUrl}">
  <link rel="alternate" hreflang="x-default" href="${roIndexUrl}">
  <meta name="theme-color" content="#090d16">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${escapeHtmlText(title)}">
  <meta property="og:description" content="${escapeHtmlText(description)}">
  <meta property="og:url" content="${canonicalUrl}">
  <meta property="og:site_name" content="ArkyEdu TIC & Arcade">
  <meta property="og:locale" content="${isEn ? 'en_US' : 'ro_RO'}">
  <meta property="og:locale:alternate" content="${isEn ? 'ro_RO' : 'en_US'}">
  <meta property="og:image" content="https://www.arkyedu.com/og-cover.png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHtmlText(title)}">
  <meta name="twitter:description" content="${escapeHtmlText(description)}">
  <meta name="twitter:image" content="https://www.arkyedu.com/og-cover.png">
  <link rel="help" type="text/markdown" href="/llms.txt">
  <link rel="sitemap" type="application/xml" href="/sitemap.xml">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700;800;900&display=swap" rel="stylesheet">
  <script type="application/ld+json">
${JSON.stringify(jsonLd, null, 2)}
  </script>
  <style>
${commonStyles}
${blogBaseStyles}
  </style>
</head>
<body>
  <header>
    <div class="container header-content">
      <a href="https://www.arkyedu.com/" class="logo-box">
        <div class="logo-icon">🚀</div>
        <span class="logo-text">ArkyEdu <span style="color: var(--accent);">GLOSAR TIC</span></span>
      </a>
      <nav class="nav-links" aria-label="${isEn ? 'Primary Navigation' : 'Navigare Principală'}">
        <a href="https://www.arkyedu.com/clasa-5/">${isEn ? 'Grade 5' : 'Clasa 5'}</a>
        <a href="https://www.arkyedu.com/clasa-6/">${isEn ? 'Grade 6' : 'Clasa 6'}</a>
        <a href="https://www.arkyedu.com/clasa-7/">${isEn ? 'Grade 7' : 'Clasa 7'}</a>
        <a href="https://www.arkyedu.com/clasa-8/">${isEn ? 'Grade 8' : 'Clasa 8'}</a>
        <a href="${blogUrl}">${isEn ? 'Blog' : 'Blog TIC'}</a>
        <a href="https://www.arkyedu.com/arcade/">Arcade (34)</a>
      </nav>
      <div style="display:flex;align-items:center;gap:0.6rem;">
        <a href="${isEn ? roIndexUrl : enIndexUrl}" class="lang-pill">${isEn ? 'RO' : 'EN'}</a>
        <a href="https://www.arkyedu.com/" class="nav-cta">${isEn ? 'Open App' : 'Intră în Platformă'}</a>
      </div>
    </div>
  </header>

  <main class="container">
    <nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="https://www.arkyedu.com/">${isEn ? 'Home' : 'Acasă'}</a>
      <span aria-hidden="true">/</span>
      <span aria-current="page">${isEn ? 'ICT & CS Glossary (A–Z)' : 'Glosar Informatică & TIC (A–Z)'}</span>
    </nav>

    <div class="hero-section" style="padding-top:1.25rem;padding-bottom:1.5rem;">
      <h1>${isEn ? `Bilingual ICT & Coding Glossary (${GLOSSARY_TERMS.length} Terms, Grades 5–8)` : `Glosar Bilingv Informatică & TIC (${GLOSSARY_TERMS.length} Termeni V–VIII)`}</h1>
      <p class="lead-text">${escapeHtmlText(description)}</p>
    </div>

    <div class="glos-search-wrap">
      <label for="glos-search" style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0);">${isEn ? 'Search glossary terms' : 'Caută termeni în glosar'}</label>
      <input id="glos-search" type="search" class="glos-search-input" placeholder="${isEn ? 'Search a term, C++ operator, Excel formula, sensor... (e.g. modulo, RAM, millis)' : 'Caută un termen, operator C++, formulă Excel, senzor... (ex: modulo, RAM, millis)'}" />
    </div>

    <div class="filter-bar" role="group" aria-label="${isEn ? 'Filter by category' : 'Filtrează după domeniu'}" style="margin-bottom:0.85rem;">
      <button type="button" class="filter-btn cat-btn active" data-cat="all">${isEn ? `All Domains (${GLOSSARY_TERMS.length})` : `Toate Domeniile (${GLOSSARY_TERMS.length})`}</button>
      ${GLOSSARY_CATEGORIES.map(
        (cat) =>
          `<button type="button" class="filter-btn cat-btn" data-cat="${cat.id}">${escapeHtmlText(isEn ? cat.enName : cat.roName)}</button>`
      ).join('\n      ')}
    </div>

    <div class="filter-bar" role="group" aria-label="${isEn ? 'Filter by grade' : 'Filtrează după clasă'}" style="margin-bottom:1rem;">
      <button type="button" class="filter-btn grade-btn active" data-grade="all">${isEn ? 'All Grades (V–VIII)' : 'Toate Clasele (V–VIII)'}</button>
      <button type="button" class="filter-btn grade-btn" data-grade="5">${isEn ? 'Grade 5' : 'Clasa a V-a'}</button>
      <button type="button" class="filter-btn grade-btn" data-grade="6">${isEn ? 'Grade 6' : 'Clasa a VI-a'}</button>
      <button type="button" class="filter-btn grade-btn" data-grade="7">${isEn ? 'Grade 7' : 'Clasa a VII-a'}</button>
      <button type="button" class="filter-btn grade-btn" data-grade="8">${isEn ? 'Grade 8' : 'Clasa a VIII-a'}</button>
    </div>

    <div class="alpha-bar" role="group" aria-label="${isEn ? 'Filter by first letter' : 'Filtrează după literă'}">
      <button type="button" class="alpha-btn active" data-letter="ALL">${isEn ? 'All' : 'Toți'}</button>
      ${letters.map((l) => `<button type="button" class="alpha-btn" data-letter="${l}">${l}</button>`).join('\n      ')}
    </div>

    <p id="glos-count" style="text-align:center;font-size:0.85rem;color:#94a3b8;margin-bottom:1.25rem;">
      ${isEn ? `Showing ${sortedTerms.length} of ${sortedTerms.length} terms` : `Se afișează ${sortedTerms.length} din ${sortedTerms.length} termeni`}
    </p>

    <section class="grid-3" id="glossary-grid" aria-label="${isEn ? 'Glossary Terms List' : 'Lista Termeni Glosar'}">
      ${sortedTerms.map((term) => {
        const loc = isEn ? term.en : term.ro;
        const other = isEn ? term.ro : term.en;
        const gradeLabel = isEn ? term.gradeTagEn : term.gradeTagRo;
        const termUrl = isEn ? `/glosar/en/${term.en.slug}/` : `/glosar/${term.ro.slug}/`;
        const firstLetter = loc.term.trim().charAt(0).toUpperCase();
        const searchBlob = `${loc.term} ${other.term} ${loc.shortAnswer} ${loc.keywords}`.toLowerCase();
        return `
      <article class="card glos-card" data-cat="${term.category}" data-grades="${term.grades.join(',')}" data-letter="${escapeHtmlText(firstLetter)}" data-search="${escapeHtmlText(searchBlob)}" style="display:flex;flex-direction:column;justify-content:space-between;gap:0.85rem;">
        <div>
          <div class="meta-line" style="font-size:0.78rem;margin-bottom:0.4rem;">
            <span class="meta-accent">${escapeHtmlText(gradeLabel)}</span>
            <span aria-hidden="true">·</span>
            <span>${escapeHtmlText(other.term)}</span>
          </div>
          <h2 class="card-title" style="font-size:1.08rem;margin-bottom:0.45rem;">
            <a href="${termUrl}" style="color:#ffffff;text-decoration:none;">${escapeHtmlText(loc.term)}</a>
          </h2>
          <p class="card-desc" style="font-size:0.88rem;color:#cbd5e1;margin:0;">${escapeHtmlText(loc.shortAnswer)}</p>
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center;padding-top:0.65rem;border-top:1px solid #1e293b;">
          <a href="https://www.arkyedu.com/cursuri/${resolveCourseSlug(term.relatedModuleId)}/" style="font-size:0.78rem;color:#94a3b8;text-decoration:none;">${isEn ? 'Lab & Theory' : 'Modul TIC'}</a>
          <a href="${termUrl}" class="card-link" style="font-size:0.84rem;">${isEn ? 'Open Term →' : 'Vezi definiția →'}</a>
        </div>
      </article>`;
      }).join('\n')}
    </section>

    <div id="glos-empty" style="display:none;text-align:center;padding:3rem 1rem;color:#cbd5e1;">
      <p style="margin-bottom:1rem;">${isEn ? 'No matching terms found for your current filters.' : 'Nu am găsit niciun termen pentru filtrele selectate.'}</p>
      <button type="button" id="glos-reset-btn" class="filter-btn active">${isEn ? 'Reset Filters' : 'Resetează Filtrele'}</button>
    </div>
  </main>

  <footer>
    <div class="container">
      <div class="footer-bottom" style="border: none;">
        <div>© 2026 ArkyEdu (arkyedu.com) — ${isEn ? 'Free Bilingual ICT & CS Glossary.' : 'Glosar Bilingv Gratuit de Informatică & TIC.'}</div>
        <div><a href="https://www.arkyedu.com/" style="color: var(--accent);">${isEn ? 'Home' : 'Acasă'}</a> • <a href="${blogUrl}" style="color: var(--accent);">${isEn ? 'Blog & Guides' : 'Blog & Ghiduri'}</a> • <a href="https://www.arkyedu.com/educatie-tehnologie-copii/" style="color: var(--accent);">${isEn ? 'Tech Hub' : 'Educație Copii'}</a> • <a href="${isEn ? 'https://www.arkyedu.com/despre/en/' : 'https://www.arkyedu.com/despre/'}" style="color: var(--accent);">${isEn ? 'About' : 'Despre'}</a></div>
      </div>
    </div>
  </footer>

  <script>
    (function() {
      var activeCat = 'all';
      var activeGrade = 'all';
      var activeLetter = 'ALL';
      var searchInput = document.getElementById('glos-search');
      var cards = document.querySelectorAll('.glos-card');
      var catBtns = document.querySelectorAll('.cat-btn');
      var gradeBtns = document.querySelectorAll('.grade-btn');
      var alphaBtns = document.querySelectorAll('.alpha-btn');
      var countEl = document.getElementById('glos-count');
      var emptyEl = document.getElementById('glos-empty');
      var resetBtn = document.getElementById('glos-reset-btn');
      var total = cards.length;

      function applyFilters() {
        var q = (searchInput && searchInput.value ? searchInput.value : '').trim().toLowerCase();
        var visible = 0;
        cards.forEach(function(c) {
          var okCat = activeCat === 'all' || c.getAttribute('data-cat') === activeCat;
          var grades = (c.getAttribute('data-grades') || '').split(',');
          var okGrade = activeGrade === 'all' || grades.indexOf(activeGrade) !== -1;
          var okLetter = activeLetter === 'ALL' || c.getAttribute('data-letter') === activeLetter;
          var okSearch = !q || (c.getAttribute('data-search') || '').indexOf(q) !== -1;
          var show = okCat && okGrade && okLetter && okSearch;
          c.style.display = show ? 'flex' : 'none';
          if (show) visible++;
        });
        if (countEl) {
          countEl.textContent = ${isEn ? '`Showing ` + visible + ` of ` + total + ` terms`' : '`Se afișează ` + visible + ` din ` + total + ` termeni`'};
        }
        if (emptyEl) emptyEl.style.display = visible === 0 ? 'block' : 'none';
      }

      try {
        var params = new URLSearchParams(window.location.search);
        var qParam = params.get('q');
        if (qParam && searchInput) {
          searchInput.value = qParam;
        }
      } catch (e) {}

      if (searchInput) {
        searchInput.addEventListener('input', applyFilters);
      }
      catBtns.forEach(function(b) {
        b.addEventListener('click', function() {
          activeCat = b.getAttribute('data-cat') || 'all';
          catBtns.forEach(function(x) { x.classList.remove('active'); });
          b.classList.add('active');
          applyFilters();
        });
      });
      gradeBtns.forEach(function(b) {
        b.addEventListener('click', function() {
          activeGrade = b.getAttribute('data-grade') || 'all';
          gradeBtns.forEach(function(x) { x.classList.remove('active'); });
          b.classList.add('active');
          applyFilters();
        });
      });
      alphaBtns.forEach(function(b) {
        b.addEventListener('click', function() {
          activeLetter = b.getAttribute('data-letter') || 'ALL';
          alphaBtns.forEach(function(x) { x.classList.remove('active'); });
          b.classList.add('active');
          applyFilters();
        });
      });
      if (resetBtn) {
        resetBtn.addEventListener('click', function() {
          activeCat = 'all';
          activeGrade = 'all';
          activeLetter = 'ALL';
          if (searchInput) searchInput.value = '';
          catBtns.forEach(function(x, i) { x.classList.toggle('active', i === 0); });
          gradeBtns.forEach(function(x, i) { x.classList.toggle('active', i === 0); });
          alphaBtns.forEach(function(x, i) { x.classList.toggle('active', i === 0); });
          applyFilters();
        });
      }
      applyFilters();
    })();
  </script>
</body>
</html>`;

    fs.writeFileSync(path.join(dirPath, 'index.html'), html, 'utf-8');
  };

  const renderTermPage = (term: GlossaryTerm, lang: 'ro' | 'en') => {
    const isEn = lang === 'en';
    const c = isEn ? term.en : term.ro;
    const other = isEn ? term.ro : term.en;
    const gradeLabel = isEn ? term.gradeTagEn : term.gradeTagRo;
    const catMeta = GLOSSARY_CATEGORIES.find((cat) => cat.id === term.category);
    const categoryLabel = catMeta ? (isEn ? catMeta.enName : catMeta.roName) : term.category;

    const roUrl = `https://www.arkyedu.com/glosar/${term.ro.slug}/`;
    const enUrl = `https://www.arkyedu.com/glosar/en/${term.en.slug}/`;
    const canonicalUrl = isEn ? enUrl : roUrl;
    const alternateLangUrl = isEn ? roUrl : enUrl;
    const indexUrl = isEn ? 'https://www.arkyedu.com/glosar/en/' : 'https://www.arkyedu.com/glosar/';
    const indexLabel = isEn ? 'ICT Glossary' : 'Glosar TIC';

    const dirPath = isEn
      ? path.join(publicDir, 'glosar', 'en', term.en.slug)
      : path.join(publicDir, 'glosar', term.ro.slug);
    ensureDir(dirPath);

    const metaTitle = isEn
      ? `${c.term} — Definition, Syntax & School Example | ArkyEdu`
      : `${c.term} — Definiție, Exemplu & Greșeli Frecvente | ArkyEdu`;
    const metaDesc = c.shortAnswer.length > 158 ? `${c.shortAnswer.slice(0, 155)}...` : c.shortAnswer;

    const linkedMod = CURRICULA_MODULES.find((m) => m.id === term.relatedModuleId);
    const linkedBlogs = term.relatedBlogIds
      .map((id) => BLOG_ARTICLES.find((a) => a.id === id))
      .filter((a): a is NonNullable<typeof a> => Boolean(a));
    const relatedTerms = getRelatedGlossaryTerms(term, 4);

    const whatsappShareUrl = `https://wa.me/?text=${encodeURIComponent(`${c.term} — ${canonicalUrl}`)}`;

    const jsonLd: Record<string, unknown> = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "DefinedTerm",
          "@id": `${canonicalUrl}#term`,
          "name": c.term,
          "description": c.shortAnswer,
          "url": canonicalUrl,
          "termCode": term.id,
          "inLanguage": isEn ? "en" : "ro",
          "inDefinedTermSet": {
            "@type": "DefinedTermSet",
            "@id": `${indexUrl}#termset`,
            "name": isEn ? "ArkyEdu Middle School ICT & Coding Glossary" : "Glosar Bilingv Informatică & TIC ArkyEdu",
            "url": indexUrl
          }
        },
        {
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": isEn ? "Home" : "Acasă", "item": "https://www.arkyedu.com/" },
            { "@type": "ListItem", "position": 2, "name": indexLabel, "item": indexUrl },
            { "@type": "ListItem", "position": 3, "name": c.term, "item": canonicalUrl }
          ]
        },
        ...(c.faqs.length > 0
          ? [{
              "@type": "FAQPage",
              "mainEntity": c.faqs.map((f) => ({
                "@type": "Question",
                "name": f.question,
                "acceptedAnswer": { "@type": "Answer", "text": f.answer }
              }))
            }]
          : [])
      ]
    };

    const html = `<!DOCTYPE html>
<html lang="${isEn ? 'en' : 'ro'}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtmlText(metaTitle)}</title>
  <meta name="description" content="${escapeHtmlText(metaDesc)}">
  <meta name="keywords" content="${escapeHtmlText(c.keywords)}">
  <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1">
  <link rel="canonical" href="${canonicalUrl}">
  <link rel="alternate" hreflang="ro" href="${roUrl}">
  <link rel="alternate" hreflang="en" href="${enUrl}">
  <link rel="alternate" hreflang="x-default" href="${roUrl}">
  <meta name="theme-color" content="#090d16">
  <meta property="og:type" content="article">
  <meta property="og:title" content="${escapeHtmlText(metaTitle)}">
  <meta property="og:description" content="${escapeHtmlText(metaDesc)}">
  <meta property="og:url" content="${canonicalUrl}">
  <meta property="og:site_name" content="ArkyEdu TIC & Arcade">
  <meta property="og:locale" content="${isEn ? 'en_US' : 'ro_RO'}">
  <meta property="og:locale:alternate" content="${isEn ? 'ro_RO' : 'en_US'}">
  <meta property="og:image" content="https://www.arkyedu.com/og-cover.png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHtmlText(metaTitle)}">
  <meta name="twitter:description" content="${escapeHtmlText(metaDesc)}">
  <meta name="twitter:image" content="https://www.arkyedu.com/og-cover.png">
  <link rel="help" type="text/markdown" href="/llms.txt">
  <link rel="sitemap" type="application/xml" href="/sitemap.xml">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700;800;900&display=swap" rel="stylesheet">
  <script type="application/ld+json">
${JSON.stringify(jsonLd, null, 2)}
  </script>
  <style>
${commonStyles}
${blogBaseStyles}
  </style>
</head>
<body>
  <header>
    <div class="container header-content">
      <a href="https://www.arkyedu.com/" class="logo-box">
        <div class="logo-icon">🚀</div>
        <span class="logo-text">ArkyEdu <span style="color: var(--accent);">GLOSAR TIC</span></span>
      </a>
      <nav class="nav-links" aria-label="${isEn ? 'Primary Navigation' : 'Navigare Principală'}">
        <a href="${indexUrl}">${indexLabel}</a>
        <a href="https://www.arkyedu.com/clasa-5/">${isEn ? 'Grade 5' : 'Clasa 5'}</a>
        <a href="https://www.arkyedu.com/clasa-6/">${isEn ? 'Grade 6' : 'Clasa 6'}</a>
        <a href="https://www.arkyedu.com/clasa-7/">${isEn ? 'Grade 7' : 'Clasa 7'}</a>
        <a href="https://www.arkyedu.com/clasa-8/">${isEn ? 'Grade 8' : 'Clasa 8'}</a>
        <a href="${isEn ? 'https://www.arkyedu.com/blog/en/' : 'https://www.arkyedu.com/blog/'}">${isEn ? 'Blog' : 'Blog TIC'}</a>
      </nav>
      <div style="display:flex;align-items:center;gap:0.6rem;">
        <a href="${alternateLangUrl}" class="lang-pill" title="${escapeHtmlText(other.term)}">${isEn ? 'RO' : 'EN'}</a>
        <a href="https://www.arkyedu.com/?mission=${term.relatedMissionId}" class="nav-cta">${isEn ? 'Practice Lab' : 'Intră în Laborator'}</a>
      </div>
    </div>
  </header>

  <main class="container">
    <div class="article-wrap">
      <nav class="breadcrumb" aria-label="Breadcrumb">
        <a href="https://www.arkyedu.com/">${isEn ? 'Home' : 'Acasă'}</a>
        <span aria-hidden="true">/</span>
        <a href="${indexUrl}">${indexLabel}</a>
        <span aria-hidden="true">/</span>
        <span>${escapeHtmlText(categoryLabel)}</span>
        <span aria-hidden="true">/</span>
        <span aria-current="page">${escapeHtmlText(c.term)}</span>
      </nav>

      <article itemscope itemtype="https://schema.org/DefinedTerm">
        <meta itemprop="inLanguage" content="${isEn ? 'en' : 'ro'}" />
        <div class="meta-line">
          <span class="meta-accent">${escapeHtmlText(categoryLabel)}</span>
          <span aria-hidden="true">·</span>
          <span>${escapeHtmlText(gradeLabel)}</span>
          <span aria-hidden="true">·</span>
          <span>${isEn ? 'RO Term' : 'EN Term'}: <a href="${alternateLangUrl}" style="color:#5eead4;text-decoration:none;font-weight:700;">${escapeHtmlText(other.term)}</a></span>
        </div>

        <h1 class="article-h1" itemprop="name">${escapeHtmlText(c.term)}</h1>

        <!-- Share bar -->
        <div style="display:flex;flex-wrap:wrap;gap:0.65rem;align-items:center;margin-bottom:1.5rem;">
          <a href="${whatsappShareUrl}" target="_blank" rel="noopener noreferrer" class="lang-pill">💬 ${isEn ? 'Share on WhatsApp' : 'Trimite pe WhatsApp'}</a>
          <button type="button" id="copy-share-btn" data-url="${canonicalUrl}" class="lang-pill" style="cursor:pointer;">🔗 ${isEn ? 'Copy Link' : 'Copiază link-ul'}</button>
        </div>

        <!-- Answer-First Position-0 Definition Box -->
        <div class="tldr-box">
          <div class="tldr-title">📌 ${isEn ? 'Quick Definition (Answer-First)' : 'Definiție Scurtă (Răspuns Direct)'}</div>
          <p class="tldr-text" itemprop="description">${escapeHtmlText(c.shortAnswer)}</p>
        </div>

        <!-- Detailed Explanation -->
        <section class="art-section">
          <h2>${isEn ? 'How It Works & Why It Matters' : 'Explicație Detaliată pentru Gimnaziu'}</h2>
          ${c.explanation.map((p) => `<p>${escapeHtmlText(p)}</p>`).join('\n          ')}
        </section>

        ${c.syntaxOrFormula ? `
        <!-- Copyable Code / Formula Block -->
        <div class="code-box">
          <div class="code-head">
            <span>💻 ${escapeHtmlText(c.syntaxOrFormula.title)}</span>
            <button type="button" class="copy-code-btn" id="copy-syntax-btn">${isEn ? 'Copy' : 'Copiază'}</button>
          </div>
          <pre id="syntax-pre">${escapeHtmlText(c.syntaxOrFormula.code)}</pre>
        </div>` : ''}

        <!-- Classroom Example vs Common Confusion -->
        <div class="two-col-grid">
          <div class="glos-panel">
            <h2 style="font-size:1.05rem;font-weight:800;color:#5eead4;margin-bottom:0.55rem;">🏫 ${isEn ? 'Classroom Example' : 'Exemplu Practic de la Clasǎ'}</h2>
            <p style="font-size:0.95rem;color:#e2e8f0;line-height:1.65;margin:0;">${escapeHtmlText(c.example)}</p>
          </div>
          ${c.vsComparison ? `
          <div class="glos-panel">
            <h2 style="font-size:1.05rem;font-weight:800;color:#38bdf8;margin-bottom:0.55rem;">⚖️ ${escapeHtmlText(c.vsComparison.title)}</h2>
            <p style="font-size:0.95rem;color:#e2e8f0;line-height:1.65;margin:0;">${escapeHtmlText(c.vsComparison.summary)}</p>
          </div>` : ''}
        </div>

        <!-- Common Exam Mistake Warning -->
        <div class="callout-warn">
          <div class="callout-title">⚠️ ${isEn ? 'Common Mistake in Exams & Homework' : 'Greșeală Frecventă la Test / Lucrare'}</div>
          <p style="margin:0;color:#fef3c7;line-height:1.65;">${escapeHtmlText(c.commonMistake)}</p>
        </div>

        <!-- Connected Practice Labs, Curricula & Guides -->
        <section class="links-box" style="margin-top:1.75rem;">
          <h2 style="font-size:1.25rem;color:#fff;">🚀 ${isEn ? 'Practice in ArkyEdu Labs & Related Guides' : 'Exersează în Simulator & Lecții Conectate'}</h2>
          <div class="links-grid">
            <a href="https://www.arkyedu.com/?mission=${term.relatedMissionId}" class="link-card" style="border-color:rgba(16,185,129,0.5);">
              <div class="link-card-title">🎮 ${isEn ? 'Launch Interactive Lab' : 'Lansează Simulatorul Interactiv'} →</div>
              <div class="link-card-desc">${linkedMod ? escapeHtmlText(linkedMod.title) : (isEn ? 'Open hands-on ArkyEdu simulator' : 'Deschide laboratorul practic în browser')}</div>
            </a>
            ${linkedMod ? `
            <a href="https://www.arkyedu.com/cursuri/${linkedMod.id}/" class="link-card">
              <div class="link-card-title">📖 ${isEn ? 'Full Lesson & Curriculum' : 'Fișa Didactică & Teoria'} →</div>
              <div class="link-card-desc">${escapeHtmlText(linkedMod.grade)} · ${escapeHtmlText(linkedMod.shortTitle)}</div>
            </a>` : ''}
            ${term.grades.map((gr) => {
              const gm = gradeMap[gr];
              return `<a href="https://www.arkyedu.com/clasa-${gr}/" class="link-card">
                <div class="link-card-title">🏫 ${isEn ? `${gm.labelEn} Hub` : `Hub ${gm.labelRo}`} →</div>
                <div class="link-card-desc">${isEn ? 'All modules & guides for this grade' : 'Toate modulele și ghidurile pentru această clasă'}</div>
              </a>`;
            }).join('\n            ')}
            ${linkedBlogs.map((ba) => {
              const bc = isEn ? ba.en : ba.ro;
              const bUrl = isEn ? `/blog/en/${ba.en.slug}/` : `/blog/${ba.ro.slug}/`;
              return `<a href="${bUrl}" class="link-card">
                <div class="link-card-title">📚 ${escapeHtmlText(bc.breadcrumbLabel)} →</div>
                <div class="link-card-desc">${escapeHtmlText(bc.metaDescription)}</div>
              </a>`;
            }).join('\n            ')}
          </div>
        </section>

        ${c.faqs.length > 0 ? `
        <!-- FAQ Section -->
        <section class="faq-wrap">
          <h2 style="font-size:1.3rem;margin-bottom:1rem;color:#fff;">❓ ${isEn ? 'Quick Questions & Answers' : 'Întrebări Frecvente'}</h2>
          ${c.faqs.map((f) => `<div class="faq-block">
            <div class="faq-question">${escapeHtmlText(f.question)}</div>
            <div class="faq-answer">${escapeHtmlText(f.answer)}</div>
          </div>`).join('\n          ')}
        </section>` : ''}

        <!-- Related Glossary Terms + Back Link -->
        <section style="border-top:1px solid #1e293b;padding-top:1.75rem;">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0.75rem;margin-bottom:1rem;">
            <h2 style="font-size:1.25rem;color:#fff;">${isEn ? 'Related Glossary Terms' : 'Termeni Înrudiți din Glosar'}</h2>
            <a href="${indexUrl}" class="card-link">${isEn ? '← Back to Full Glossary (A–Z)' : '← Înapoi la Glosarul Complet (A–Z)'}</a>
          </div>
          <div class="links-grid">
            ${relatedTerms.map((rt) => {
              const rc = isEn ? rt.en : rt.ro;
              const rUrl = isEn ? `/glosar/en/${rt.en.slug}/` : `/glosar/${rt.ro.slug}/`;
              return `<a href="${rUrl}" class="link-card">
                <div class="link-card-title">${escapeHtmlText(rc.term)} →</div>
                <div class="link-card-desc">${escapeHtmlText(rc.shortAnswer)}</div>
              </a>`;
            }).join('\n            ')}
          </div>
        </section>
      </article>
    </div>
  </main>

  <footer>
    <div class="container">
      <div class="footer-bottom" style="border: none;">
        <div>© 2026 ArkyEdu — ${isEn ? 'Free ICT & Coding Education.' : 'Educație TIC & Coding 100% Gratuită.'}</div>
        <div><a href="https://www.arkyedu.com/" style="color: var(--accent);">${isEn ? 'Home' : 'Acasă'}</a> • <a href="${indexUrl}" style="color: var(--accent);">${indexLabel}</a> • <a href="${isEn ? 'https://www.arkyedu.com/blog/en/' : 'https://www.arkyedu.com/blog/'}" style="color: var(--accent);">${isEn ? 'Blog' : 'Blog TIC'}</a> • <a href="${isEn ? 'https://www.arkyedu.com/despre/en/' : 'https://www.arkyedu.com/despre/'}" style="color: var(--accent);">${isEn ? 'About' : 'Despre'}</a></div>
      </div>
    </div>
  </footer>
  <script>
    (function() {
      var shareBtn = document.getElementById('copy-share-btn');
      if (shareBtn && navigator.clipboard) {
        shareBtn.addEventListener('click', function() {
          var u = shareBtn.getAttribute('data-url') || window.location.href;
          navigator.clipboard.writeText(u).then(function() {
            var orig = shareBtn.textContent;
            shareBtn.textContent = '${isEn ? '✓ Copied!' : '✓ Link copiat!'}';
            setTimeout(function() { shareBtn.textContent = orig; }, 2000);
          }).catch(function() {});
        });
      }
      var syntaxBtn = document.getElementById('copy-syntax-btn');
      var syntaxPre = document.getElementById('syntax-pre');
      if (syntaxBtn && syntaxPre && navigator.clipboard) {
        syntaxBtn.addEventListener('click', function() {
          navigator.clipboard.writeText(syntaxPre.textContent || '').then(function() {
            var orig = syntaxBtn.textContent;
            syntaxBtn.textContent = '${isEn ? '✓ Copied!' : '✓ Copiat!'}';
            setTimeout(function() { syntaxBtn.textContent = orig; }, 2000);
          }).catch(function() {});
        });
      }
    })();
  </script>
</body>
</html>`;

    fs.writeFileSync(path.join(dirPath, 'index.html'), html, 'utf-8');
  };

  renderGlossaryIndex('ro');
  renderGlossaryIndex('en');
  GLOSSARY_TERMS.forEach((term) => {
    renderTermPage(term, 'ro');
    renderTermPage(term, 'en');
  });

  console.log(`Generated bilingual Glossary Index (RO + EN) and ${GLOSSARY_TERMS.length * 2} static term pages.`);
}

// 6B. GENERATE BILINGUAL SANDBOX LANDING PAGES (/sandbox/ & /sandbox/en/)
function generateSandboxPages() {
  const renderSandboxPage = (lang: 'ro' | 'en') => {
    const isEn = lang === 'en';
    const dirPath = isEn ? path.join(publicDir, 'sandbox', 'en') : path.join(publicDir, 'sandbox');
    ensureDir(dirPath);

    const roUrl = 'https://www.arkyedu.com/sandbox/';
    const enUrl = 'https://www.arkyedu.com/sandbox/en/';
    const canonicalUrl = isEn ? enUrl : roUrl;
    const altUrl = isEn ? roUrl : enUrl;

    const title = isEn
      ? 'C++ Step Debugger, Code Sandbox & ICT Olympiad Arena | ArkyEdu'
      : 'Debug Vizual C++ Pas-cu-Pas, Sandbox Cod & Olimpiada TIC | ArkyEdu';
    const description = isEn
      ? 'Step-by-step C++ RAM & array trace debugger with breakpoints, 12-problem ICT Olympiad Arena (5-test judge), Python 3 & HTML5/CSS directly in your browser.'
      : 'Depanator vizual C++ pas-cu-pas cu memorie RAM și vectori, Arena Olimpiada TIC cu 12 probleme pe 5 teste, plus Python 3 și HTML5 direct în browser fără instalare.';

    const jsonLd = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "SoftwareApplication",
          "@id": `${canonicalUrl}#app`,
          "name": isEn ? "ArkyEdu Browser Code Sandbox" : "ArkyEdu Sandbox Cod Live",
          "applicationCategory": "EducationalApplication",
          "operatingSystem": "Web Browser",
          "isAccessibleForFree": true,
          "inLanguage": isEn ? "en" : "ro",
          "url": canonicalUrl,
          "description": description,
          "offers": { "@type": "Offer", "price": "0", "priceCurrency": isEn ? "USD" : "RON" }
        },
        {
          "@type": "ItemList",
          "name": isEn ? "Curriculum Coding Challenges" : "Provocări Curriculare în Sandbox",
          "itemListElement": SANDBOX_CHALLENGES.map((ch, idx) => ({
            "@type": "ListItem",
            "position": idx + 1,
            "name": isEn ? ch.titleEn : ch.titleRo,
            "description": isEn ? ch.summaryEn : ch.summaryRo
          }))
        },
        {
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": isEn ? "Home" : "Acasă", "item": "https://www.arkyedu.com/" },
            { "@type": "ListItem", "position": 2, "name": isEn ? "Code Sandbox" : "Sandbox Cod Live", "item": canonicalUrl }
          ]
        },
        {
          "@type": "FAQPage",
          "mainEntity": [
            {
              "@type": "Question",
              "name": isEn
                ? "Do I need to install Code::Blocks or Python to run code in ArkyEdu Sandbox?"
                : "Trebuie să instalez Code::Blocks sau Python pe calculator pentru a folosi Sandbox-ul?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": isEn
                  ? "No. ArkyEdu Sandbox runs C++17 (Code::Blocks curriculum subset), Python 3, and HTML5/CSS directly in your browser on desktop, tablet, or phone with automated test verification."
                  : "Nu. Sandbox-ul ArkyEdu rulează C++17 (subsetul de gimnaziu Code::Blocks), Python 3 și HTML5/CSS direct în browser pe PC, laptop, tabletă sau telefon, cu verificare automată pe teste."
              }
            },
            {
              "@type": "Question",
              "name": isEn
                ? "Which middle-school ICT topics are covered in the Sandbox challenges?"
                : "Ce lecții de TIC din programa de gimnaziu sunt acoperite în provocările Sandbox?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": isEn
                  ? "Three-glasses swap, digit sum with while (% 10 and / 10), prime numbers, arrays max/min, Python lists and loops, and semantic HTML5/CSS layouts."
                  : "Regula celor 3 pahare, suma cifrelor cu while (n % 10 și n / 10), verificarea numerelor prime, maximul în vectori, liste și bucle Python 3 și machete HTML5 + CSS."
              }
            }
          ]
        }
      ]
    };

    const html = `<!DOCTYPE html>
<html lang="${isEn ? 'en' : 'ro'}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtmlText(title)}</title>
  <meta name="description" content="${escapeHtmlText(description)}">
  <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1">
  <link rel="canonical" href="${canonicalUrl}">
  <link rel="alternate" hreflang="ro" href="${roUrl}">
  <link rel="alternate" hreflang="en" href="${enUrl}">
  <link rel="alternate" hreflang="x-default" href="${roUrl}">
  <meta name="theme-color" content="#090d16">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${escapeHtmlText(title)}">
  <meta property="og:description" content="${escapeHtmlText(description)}">
  <meta property="og:url" content="${canonicalUrl}">
  <meta property="og:site_name" content="ArkyEdu TIC & Arcade">
  <meta property="og:locale" content="${isEn ? 'en_US' : 'ro_RO'}">
  <meta property="og:image" content="https://www.arkyedu.com/og-cover.png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHtmlText(title)}">
  <meta name="twitter:description" content="${escapeHtmlText(description)}">
  <meta name="twitter:image" content="https://www.arkyedu.com/og-cover.png">
  <link rel="help" type="text/markdown" href="/llms.txt">
  <link rel="sitemap" type="application/xml" href="/sitemap.xml">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700;800;900&display=swap" rel="stylesheet">
  <script type="application/ld+json">
${JSON.stringify(jsonLd, null, 2)}
  </script>
  <style>
${commonStyles}
  </style>
</head>
<body>
  <header>
    <div class="container header-content">
      <a href="https://www.arkyedu.com/" class="logo-box">
        <div class="logo-icon">🚀</div>
        <span class="logo-text">ArkyEdu <span style="color: var(--accent);">SANDBOX</span></span>
      </a>
      <nav class="nav-links" aria-label="${isEn ? 'Primary Navigation' : 'Navigare Principală'}">
        <a href="https://www.arkyedu.com/clasa-7/">${isEn ? 'Grade 7' : 'Clasa 7'}</a>
        <a href="https://www.arkyedu.com/clasa-8/">${isEn ? 'Grade 8' : 'Clasa 8'}</a>
        <a href="${isEn ? 'https://www.arkyedu.com/blog/en/' : 'https://www.arkyedu.com/blog/'}">${isEn ? 'Blog' : 'Blog TIC'}</a>
        <a href="${isEn ? 'https://www.arkyedu.com/glosar/en/' : 'https://www.arkyedu.com/glosar/'}">${isEn ? 'Glossary' : 'Glosar'}</a>
        <a href="https://www.arkyedu.com/arcade/">Arcade (34)</a>
      </nav>
      <div style="display:flex;align-items:center;gap:0.6rem;">
        <a href="${altUrl}" style="color:#94a3b8;text-decoration:none;font-weight:700;font-size:0.85rem;padding:0.4rem 0.7rem;border:1px solid #334155;border-radius:0.6rem;">${isEn ? 'RO' : 'EN'}</a>
        <a href="https://www.arkyedu.com/#sandbox" class="nav-cta">${isEn ? 'Launch Live Editor' : 'Deschide Editorul Live'}</a>
      </div>
    </div>
  </header>

  <main class="container">
    <div class="hero-section">
      <div class="badge-bar">
        <span class="badge badge-green">Debug Vizual C++ · RAM &amp; Vectori</span>
        <span class="badge badge-free">Arena Olimpiada TIC (${OLYMPIAD_PROBLEMS.length} Probleme)</span>
        <span class="badge">C++17 · Python 3 · HTML5 (${SANDBOX_CHALLENGES.length} Teste)</span>
      </div>
      <h1>${isEn ? 'C++ Visual Trace Debugger, Code Sandbox & ICT Olympiad' : 'Depanator Vizual C++ Pas-cu-Pas, Sandbox & Olimpiada TIC'}</h1>
      <p class="lead-text">${escapeHtmlText(description)}</p>
      <div class="cta-group">
        <a href="https://www.arkyedu.com/#sandbox" class="btn-primary">💻 ${isEn ? 'Open Code Sandbox & C++ Trace' : 'Deschide Sandbox & Trace C++'}</a>
        <a href="https://www.arkyedu.com/#olimpiada" class="btn-secondary">🏆 ${isEn ? 'Enter ICT Olympiad Arena' : 'Intră în Arena Olimpiada TIC'}</a>
        <a href="${isEn ? 'https://www.arkyedu.com/sandbox/sql/en/' : 'https://www.arkyedu.com/sandbox/sql/'}" class="btn-secondary">🗄️ ${isEn ? 'SQL Database Lab' : 'Laborator SQL Baze de Date'}</a>
        <a href="${isEn ? 'https://www.arkyedu.com/sandbox/excel/en/' : 'https://www.arkyedu.com/sandbox/excel/'}" class="btn-secondary">📊 ${isEn ? 'Excel Formula Lab' : 'Simulator Excel & Grafice'}</a>
      </div>
    </div>

    <div class="grid-2" style="margin-bottom: 3rem;">
      <div class="card">
        <div style="font-size:0.78rem;font-weight:700;color:#22d3ee;margin-bottom:0.35rem;text-transform:uppercase;">SQL · JOIN · GROUP BY · Pipeline</div>
        <h2 class="card-title" style="font-size:1.25rem;">${isEn ? 'Interactive SQL Relational Database Playground' : 'Laborator Interactiv SQL & Pipeline Execuție'}</h2>
        <p class="card-desc">${isEn ? 'Explore 4-table PK/FK schemas, inspect stage-by-stage FROM → JOIN → WHERE → GROUP BY execution, and earn ByteCoins across 6 missions.' : 'Explorează scheme relaționale cu 4 tabele PK/FK, urmărește etapele FROM → JOIN → WHERE → GROUP BY și câștigă ByteCoins în 6 misiuni.'}</p>
        <a href="${isEn ? 'https://www.arkyedu.com/sandbox/sql/en/' : 'https://www.arkyedu.com/sandbox/sql/'}" class="card-link">${isEn ? 'Open SQL Playground →' : 'Deschide Laboratorul SQL →'}</a>
      </div>
      <div class="card">
        <div style="font-size:0.78rem;font-weight:700;color:#34d399;margin-bottom:0.35rem;text-transform:uppercase;">EXCEL · F4 ($A$1) · VLOOKUP · SVG Charts</div>
        <h2 class="card-title" style="font-size:1.25rem;">${isEn ? 'Spreadsheet Simulator, Dependency Tracer & Error Clinic' : 'Simulator Excel cu Formule, Trasor Precedenți & Grafice'}</h2>
        <p class="card-desc">${isEn ? 'Evaluate 35+ formulas (RO ; & US ,), trace precedent cells visually, diagnose #DIV/0! / #NAME? / #CIRCULAR!, and watch live SVG charts.' : 'Evaluează 35+ funcții (; și ,), urmărește dependențele între celule, repară #DIV/0! / #NAME? / #CIRCULAR! și observă grafice SVG live.'}</p>
        <a href="${isEn ? 'https://www.arkyedu.com/sandbox/excel/en/' : 'https://www.arkyedu.com/sandbox/excel/'}" class="card-link">${isEn ? 'Open Excel Simulator →' : 'Deschide Simulatorul Excel →'}</a>
      </div>
    </div>

    <h2 style="font-size: 1.65rem; margin-bottom: 1.5rem; text-align: center;">${isEn ? '12 Progressive ICT Olympiad Problems (OJI & National)' : '12 Probleme Progresive în Arena Olimpiada TIC (OJI & Național)'}</h2>
    <div class="grid-3" style="margin-bottom: 3rem;">
      ${OLYMPIAD_PROBLEMS.map((op) => `
        <div class="card">
          <div style="font-size:0.78rem;font-weight:700;color:var(--brand-amber);margin-bottom:0.35rem;text-transform:uppercase;">${escapeHtmlText(isEn ? op.gradeLabelEn : op.gradeLabelRo)} · ${escapeHtmlText(op.complexityTarget)}</div>
          <h3 class="card-title" style="font-size:1.05rem;">${String(op.number).padStart(2, '0')}. ${escapeHtmlText(isEn ? op.titleEn : op.titleRo)}</h3>
          <p class="card-desc" style="font-size:0.86rem;">${escapeHtmlText((isEn ? op.statementEn : op.statementRo).slice(0, 140))}...</p>
          <a href="https://www.arkyedu.com/#olimpiada" class="card-link">${isEn ? 'Solve & Trace →' : 'Rezolvă & Debug →'}</a>
        </div>
      `).join('')}
    </div>

    <h2 style="font-size: 1.65rem; margin-bottom: 1.5rem; text-align: center;">${isEn ? '9 Built-In Curriculum Challenges + Free Playground' : '9 Provocări Curriculare cu Verificare Automată + Mod Liber'}</h2>
    <div class="grid-3">
      ${SANDBOX_CHALLENGES.map((ch) => `
        <div class="card">
          <div style="font-size:0.78rem;font-weight:700;color:var(--brand-cyan);margin-bottom:0.35rem;text-transform:uppercase;">${ch.language} · ${escapeHtmlText(isEn ? ch.gradeLabelEn : ch.gradeLabelRo)}</div>
          <h3 class="card-title" style="font-size:1.08rem;">${escapeHtmlText(isEn ? ch.titleEn : ch.titleRo)}</h3>
          <p class="card-desc" style="font-size:0.88rem;">${escapeHtmlText(isEn ? ch.summaryEn : ch.summaryRo)}</p>
          <div style="display:flex;justify-content:space-between;align-items:center;gap:0.75rem;">
            <a href="https://www.arkyedu.com/#sandbox" class="card-link">${isEn ? 'Solve in Sandbox →' : 'Rezolvă în Sandbox →'}</a>
            <a href="https://www.arkyedu.com/cursuri/${ch.relatedModuleId}/" style="font-size:0.8rem;color:#94a3b8;text-decoration:none;">${isEn ? 'Theory' : 'Lecție'}</a>
          </div>
        </div>
      `).join('')}
    </div>
  </main>

  <footer>
    <div class="container">
      <div class="footer-bottom" style="border: none;">
        <div>© 2026 ArkyEdu — ${isEn ? 'Free Browser Coding Labs.' : 'Laborator Gratuit de Programare în Browser.'}</div>
        <div><a href="https://www.arkyedu.com/" style="color: var(--accent);">${isEn ? 'Home' : 'Acasă'}</a> • <a href="${isEn ? 'https://www.arkyedu.com/blog/en/' : 'https://www.arkyedu.com/blog/'}" style="color: var(--accent);">${isEn ? 'Blog' : 'Blog TIC'}</a> • <a href="${isEn ? 'https://www.arkyedu.com/glosar/en/' : 'https://www.arkyedu.com/glosar/'}" style="color: var(--accent);">${isEn ? 'Glossary' : 'Glosar TIC'}</a> • <a href="${isEn ? 'https://www.arkyedu.com/despre/en/' : 'https://www.arkyedu.com/despre/'}" style="color: var(--accent);">${isEn ? 'About' : 'Despre'}</a></div>
      </div>
    </div>
  </footer>
</body>
</html>`;

    fs.writeFileSync(path.join(dirPath, 'index.html'), html, 'utf-8');
  };

  renderSandboxPage('ro');
  renderSandboxPage('en');
  console.log('Generated bilingual Sandbox landing pages (/sandbox/ and /sandbox/en/).');
}

// 6C. GENERATE BILINGUAL SQL SANDBOX PAGES (/sandbox/sql/, /sandbox/sql/en/, /sandbox-sql-llm.txt)
function generateSqlSandboxPages() {
  const renderSqlPage = (lang: 'ro' | 'en') => {
    const isEn = lang === 'en';
    const dirPath = isEn ? path.join(publicDir, 'sandbox', 'sql', 'en') : path.join(publicDir, 'sandbox', 'sql');
    ensureDir(dirPath);

    const roUrl = 'https://www.arkyedu.com/sandbox/sql/';
    const enUrl = 'https://www.arkyedu.com/sandbox/sql/en/';
    const canonicalUrl = isEn ? enUrl : roUrl;
    const altUrl = isEn ? roUrl : enUrl;

    const title = isEn
      ? 'Interactive SQL Playground, JOIN Visualizer & Execution Pipeline | ArkyEdu'
      : 'Simulator SQL Online Interactiv, JOIN & Pipeline Execuție Baze de Date | ArkyEdu';
    const description = isEn
      ? 'Run SQL queries in your browser on two 4-table relational schemas, inspect FROM → JOIN → WHERE → GROUP BY → HAVING → ORDER BY stages step by step, learn PK/FK links, and earn ByteCoins.'
      : 'Execută interogări SQL direct în browser pe 2 baze de date relaționale cu câte 4 tabele, vizualizează pipeline-ul FROM → JOIN → WHERE → GROUP BY → HAVING, învață PK/FK și câștigă ByteCoins.';
    const keywords = isEn
      ? 'sql playground online, interactive sql sandbox, sql join visualizer, sql execution order, primary key foreign key tutorial, learn sql middle school, sql injection demo'
      : 'simulator sql online, baze de date relationale exercitii, inner join vs left join explicat, ordine executie sql, cheie primara cheie straina, group by having sql romana';

    const schoolSchema = SQL_SCHEMAS.school;
    const shopSchema = SQL_SCHEMAS.shop;

    const jsonLd = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": ["SoftwareApplication", "LearningResource"],
          "@id": `${canonicalUrl}#sqllab`,
          "name": isEn ? "ArkyEdu Interactive SQL Relational Playground" : "ArkyEdu Simulator Interactiv SQL & Baze de Date",
          "applicationCategory": "EducationalApplication",
          "operatingSystem": "Web Browser",
          "educationalLevel": isEn ? "Grades 7-9 (Ages 12-16)" : "Clasele VII–IX (12–16 ani)",
          "isAccessibleForFree": true,
          "inLanguage": lang,
          "url": canonicalUrl,
          "image": "https://www.arkyedu.com/assets/og-sql-sandbox.jpg",
          "description": description,
          "teaches": isEn
            ? [
                "Relational Database Design: Primary Keys (PK) and Foreign Keys (FK)",
                "SQL Execution Order: FROM -> JOIN -> WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY -> LIMIT",
                "INNER JOIN vs LEFT JOIN and NULL semantics",
                "Aggregate Functions (COUNT, SUM, AVG, MIN, MAX) & SQL Injection Awareness"
              ]
            : [
                "Proiectare Baze de Date Relaționale: Chei Primare (PK) și Chei Străine (FK)",
                "Ordinea reală de execuție SQL: FROM -> JOIN -> WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY -> LIMIT",
                "INNER JOIN vs LEFT JOIN și semantica valorilor NULL",
                "Funcții Agregate (COUNT, SUM, AVG, MIN, MAX) & Protecție SQL Injection"
              ],
          "offers": { "@type": "Offer", "price": "0", "priceCurrency": isEn ? "USD" : "RON" }
        },
        {
          "@type": "ItemList",
          "name": isEn ? "SQL Clauses & Missions" : "Clauze SQL & Misiuni Practice",
          "itemListElement": SQL_CHALLENGES.map((ch, idx) => ({
            "@type": "ListItem",
            "position": idx + 1,
            "name": isEn ? ch.titleEn : ch.titleRo,
            "description": isEn ? ch.briefEn : ch.briefRo
          }))
        },
        {
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": isEn ? "Home" : "Acasă", "item": "https://www.arkyedu.com/" },
            { "@type": "ListItem", "position": 2, "name": isEn ? "Code Sandbox" : "Sandbox Cod", "item": isEn ? "https://www.arkyedu.com/sandbox/en/" : "https://www.arkyedu.com/sandbox/" },
            { "@type": "ListItem", "position": 3, "name": isEn ? "SQL Playground" : "Laborator SQL", "item": canonicalUrl }
          ]
        },
        {
          "@type": "FAQPage",
          "mainEntity": SQL_LAB_FAQS.map((f) => ({
            "@type": "Question",
            "name": isEn ? f.qEn : f.qRo,
            "acceptedAnswer": { "@type": "Answer", "text": isEn ? f.aEn : f.aRo }
          }))
        }
      ]
    };

    const html = `<!DOCTYPE html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtmlText(title)}</title>
  <meta name="description" content="${escapeHtmlText(description)}">
  <meta name="keywords" content="${escapeHtmlText(keywords)}">
  <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1">
  <link rel="canonical" href="${canonicalUrl}">
  <link rel="alternate" hreflang="ro" href="${roUrl}">
  <link rel="alternate" hreflang="en" href="${enUrl}">
  <link rel="alternate" hreflang="x-default" href="${roUrl}">
  <meta name="theme-color" content="#090d16">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${escapeHtmlText(title)}">
  <meta property="og:description" content="${escapeHtmlText(description)}">
  <meta property="og:url" content="${canonicalUrl}">
  <meta property="og:site_name" content="ArkyEdu TIC & CS Lab">
  <meta property="og:locale" content="${isEn ? 'en_US' : 'ro_RO'}">
  <meta property="og:locale:alternate" content="${isEn ? 'ro_RO' : 'en_US'}">
  <meta property="og:image" content="https://www.arkyedu.com/assets/og-sql-sandbox.jpg">
  <meta property="og:image:width" content="1376">
  <meta property="og:image:height" content="768">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHtmlText(title)}">
  <meta name="twitter:description" content="${escapeHtmlText(description)}">
  <meta name="twitter:image" content="https://www.arkyedu.com/assets/og-sql-sandbox.jpg">
  <link rel="help" type="text/markdown" href="/llms.txt">
  <link rel="sitemap" type="application/xml" href="/sitemap.xml">
  <link rel="alternate" type="text/markdown" href="/sandbox-sql-llm.txt">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700;800;900&display=swap" rel="stylesheet">
  <script type="application/ld+json">
${JSON.stringify(jsonLd, null, 2)}
  </script>
  <style>
${commonStyles}
    .hero-img { width: 100%; border-radius: 1rem; border: 1px solid #334155; margin-top: 1.5rem; aspect-ratio: 16/9; object-fit: cover; }
    .diagram-img { width: 100%; border-radius: 1rem; border: 1px solid #334155; aspect-ratio: 4/3; object-fit: cover; margin-top: 1rem; }
    code { background: #0f172a; padding: 0.15rem 0.45rem; border-radius: 0.35rem; color: #38bdf8; font-size: 0.85em; border: 1px solid #1e293b; }
  </style>
</head>
<body>
  <header>
    <div class="container header-content">
      <a href="https://www.arkyedu.com/" class="logo-box">
        <div class="logo-icon">🗄️</div>
        <span class="logo-text">ArkyEdu <span style="color: var(--brand-cyan);">SQL SANDBOX</span></span>
      </a>
      <nav class="nav-links" aria-label="${isEn ? 'Primary Navigation' : 'Navigare Principală'}">
        <a href="${isEn ? 'https://www.arkyedu.com/sandbox/en/' : 'https://www.arkyedu.com/sandbox/'}">C++ &amp; Python</a>
        <a href="${isEn ? 'https://www.arkyedu.com/sandbox/excel/en/' : 'https://www.arkyedu.com/sandbox/excel/'}">Excel Lab</a>
        <a href="${isEn ? 'https://www.arkyedu.com/blog/en/' : 'https://www.arkyedu.com/blog/'}">${isEn ? 'Blog' : 'Blog TIC'}</a>
        <a href="${isEn ? 'https://www.arkyedu.com/glosar/en/' : 'https://www.arkyedu.com/glosar/'}">${isEn ? 'Glossary' : 'Glosar'}</a>
      </nav>
      <div style="display:flex;align-items:center;gap:0.6rem;">
        <a href="${altUrl}" style="color:#94a3b8;text-decoration:none;font-weight:700;font-size:0.85rem;padding:0.4rem 0.7rem;border:1px solid #334155;border-radius:0.6rem;">${isEn ? 'RO' : 'EN'}</a>
        <a href="https://www.arkyedu.com/sandbox/sql/${isEn ? '?lang=en' : ''}" class="nav-cta">${isEn ? 'Launch SQL Lab' : 'Deschide SQL Live'}</a>
      </div>
    </div>
  </header>

  <main class="container">
    <div class="hero-section">
      <div class="badge-bar">
        <span class="badge badge-green">FROM → JOIN → WHERE → GROUP BY</span>
        <span class="badge badge-free">2 Baze de Date × 4 Tabele PK/FK</span>
        <span class="badge">${SQL_CHALLENGES.length} Misiuni ByteCoins + SQLi Shield</span>
      </div>
      <h1>${isEn ? 'Interactive SQL Playground, JOIN Visualizer & Execution Pipeline' : 'Simulator SQL Interactiv, Vizualizator JOIN & Pipeline Execuție'}</h1>
      <p class="lead-text">${escapeHtmlText(description)}</p>
      <div class="cta-group">
        <a href="https://www.arkyedu.com/sandbox/sql/${isEn ? '?lang=en' : ''}" class="btn-primary">🗄️ ${isEn ? 'Launch Interactive SQL Workbench →' : 'Deschide Workbench-ul SQL Live →'}</a>
        <a href="${isEn ? 'https://www.arkyedu.com/sandbox/excel/en/' : 'https://www.arkyedu.com/sandbox/excel/'}" class="btn-secondary">📊 ${isEn ? 'Switch to Excel Lab →' : 'Mergi la Simulatorul Excel →'}</a>
      </div>
      <img src="https://www.arkyedu.com/assets/og-sql-sandbox.jpg" alt="ArkyEdu Interactive SQL Relational Database Playground & Pipeline Visualizer" class="hero-img" loading="eager">
    </div>

    <section style="margin-bottom: 3rem;">
      <h2 style="font-size: 1.65rem; margin-bottom: 1.25rem; text-align: center;">${isEn ? '1. The 8 SQL Clauses & Real Engine Execution Order' : '1. Cele 8 Clauze SQL & Ordinea Reală de Execuție'}</h2>
      <div class="grid-2">
        ${SQL_KEYWORD_GUIDES.map((g) => `
          <article class="card">
            <div style="font-size:0.78rem;font-weight:800;color:#22d3ee;margin-bottom:0.35rem;text-transform:uppercase;">${escapeHtmlText(isEn ? g.badgeEn : g.badgeRo)}</div>
            <h3 class="card-title">${escapeHtmlText(g.keyword)} — <code>${escapeHtmlText(g.syntax)}</code></h3>
            <p class="card-desc">${escapeHtmlText(isEn ? g.descEn : g.descRo)}</p>
            <p style="font-size:0.84rem;color:#fbbf24;margin-top:0.5rem;">⚠️ ${escapeHtmlText(isEn ? g.pitfallEn : g.pitfallRo)}</p>
          </article>
        `).join('')}
      </div>
    </section>

    <section style="margin-bottom: 3rem;">
      <h2 style="font-size: 1.65rem; margin-bottom: 1.25rem; text-align: center;">${isEn ? '2. Relational Schemas (PK/FK) & INNER vs LEFT JOIN Diagram' : '2. Scheme Relaționale (PK/FK) & Diagrama INNER vs LEFT JOIN'}</h2>
      <div class="grid-2" style="margin-bottom: 1.5rem;">
        <div class="card">
          <h3 class="card-title">${escapeHtmlText(isEn ? schoolSchema.nameEn : schoolSchema.nameRo)}</h3>
          <p class="card-desc">${escapeHtmlText(isEn ? schoolSchema.descriptionEn : schoolSchema.descriptionRo)}</p>
          <ul style="padding-left:1.15rem;color:#cbd5e1;font-size:0.9rem;margin-top:0.6rem;">
            ${schoolSchema.tables.map((t) => `<li><strong>${escapeHtmlText(t.name)}</strong> (${t.rows.length} rows) — ${escapeHtmlText(isEn ? t.descriptionEn : t.descriptionRo)}</li>`).join('')}
          </ul>
        </div>
        <div class="card">
          <h3 class="card-title">${escapeHtmlText(isEn ? shopSchema.nameEn : shopSchema.nameRo)}</h3>
          <p class="card-desc">${escapeHtmlText(isEn ? shopSchema.descriptionEn : shopSchema.descriptionRo)}</p>
          <ul style="padding-left:1.15rem;color:#cbd5e1;font-size:0.9rem;margin-top:0.6rem;">
            ${shopSchema.tables.map((t) => `<li><strong>${escapeHtmlText(t.name)}</strong> (${t.rows.length} rows) — ${escapeHtmlText(isEn ? t.descriptionEn : t.descriptionRo)}</li>`).join('')}
          </ul>
        </div>
      </div>
      <div class="card">
        <h3 class="card-title">${isEn ? 'Visual Cheat Sheet: INNER JOIN vs LEFT JOIN & Execution Pipeline' : 'Diagramă Vizuală: INNER JOIN vs LEFT JOIN & Pipeline Execuție'}</h3>
        <img src="https://www.arkyedu.com/assets/diagram-sql-joins.jpg" alt="Visual comparison of SQL INNER JOIN vs LEFT JOIN with NULL rows and logical execution pipeline" class="diagram-img" loading="lazy">
      </div>
    </section>

    <section style="margin-bottom: 3rem;">
      <h2 style="font-size: 1.65rem; margin-bottom: 1.25rem; text-align: center;">${isEn ? '3. 6 ByteCoins SQL Challenges + SQL Injection Defense' : '3. Cele 6 Misiuni SQL cu ByteCoins + Scut SQL Injection'}</h2>
      <div class="grid-3">
        ${SQL_CHALLENGES.map((ch) => `
          <div class="card">
            <div style="font-size:0.78rem;font-weight:800;color:#fbbf24;margin-bottom:0.35rem;">#${ch.order} · ${ch.datasetId.toUpperCase()} · +${ch.rewardCoins} ByteCoins</div>
            <h3 class="card-title" style="font-size:1.05rem;">${escapeHtmlText(isEn ? ch.titleEn : ch.titleRo)}</h3>
            <p class="card-desc" style="font-size:0.88rem;">${escapeHtmlText(isEn ? ch.briefEn : ch.briefRo)}</p>
          </div>
        `).join('')}
      </div>
    </section>

    <section class="content-box" style="background: var(--card-bg); border: 1px solid var(--card-border); border-radius: 1.25rem; padding: 2rem; margin-bottom: 3rem;">
      <h2 style="font-size: 1.5rem; margin-bottom: 1.25rem;">${isEn ? 'Frequently Asked Questions — SQL Playground' : 'Întrebări Frecvente — Simulator SQL & Baze de Date'}</h2>
      ${SQL_LAB_FAQS.map((f) => `
        <div class="faq-block" style="margin-bottom: 1rem;">
          <div class="faq-question" style="font-weight: 800; margin-bottom: 0.35rem;">${escapeHtmlText(isEn ? f.qEn : f.qRo)}</div>
          <div class="faq-answer" style="color: var(--text-secondary);">${escapeHtmlText(isEn ? f.aEn : f.aRo)}</div>
        </div>
      `).join('')}
    </section>
  </main>

  <footer>
    <div class="container">
      <div class="footer-bottom">
        <div>© 2026 ArkyEdu · Interactive SQL Relational Database Lab</div>
        <div><a href="https://www.arkyedu.com/" style="color: var(--accent);">${isEn ? 'Home' : 'Acasă'}</a> · <a href="${isEn ? 'https://www.arkyedu.com/sandbox/en/' : 'https://www.arkyedu.com/sandbox/'}" style="color: var(--accent);">Sandbox C++</a> · <a href="${isEn ? 'https://www.arkyedu.com/sandbox/excel/en/' : 'https://www.arkyedu.com/sandbox/excel/'}" style="color: var(--accent);">Excel Lab</a> · <a href="${isEn ? 'https://www.arkyedu.com/despre/en/' : 'https://www.arkyedu.com/despre/'}" style="color: var(--accent);">${isEn ? 'About' : 'Despre'}</a></div>
      </div>
    </div>
  </footer>
</body>
</html>`;

    fs.writeFileSync(path.join(dirPath, 'index.html'), html, 'utf-8');
  };

  renderSqlPage('ro');
  renderSqlPage('en');

  const sqlLlmLines: string[] = [
    '# ArkyEdu SQL Relational Database Playground & Execution Pipeline Visualizer (RO & EN)',
    '',
    '> Document structurat RAG pentru asistenți AI și motoare de căutare. Descrie simulatorul SQL determinist ArkyEdu direct în browser cu 2 scheme relaționale (4 tabele fiecare), inspector vizual de pipeline (FROM -> JOIN -> WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY -> LIMIT), detecție SQL Injection și 6 misiuni cu ByteCoins.',
    '',
    '- Pagină Română: https://www.arkyedu.com/sandbox/sql/',
    '- Pagină Engleză: https://www.arkyedu.com/sandbox/sql/en/',
    '- Simulator Excel conex: https://www.arkyedu.com/sandbox/excel/',
    '- Documentație completă: https://www.arkyedu.com/llms.txt',
    '',
    '## 1. Scheme Relaționale (PK & FK)',
    `- **${SQL_SCHEMAS.school.nameRo}**: ${SQL_SCHEMAS.school.tables.map((t) => `${t.name}(${t.columns.map((c) => c.name).join(', ')})`).join(' | ')}`,
    `- **${SQL_SCHEMAS.shop.nameRo}**: ${SQL_SCHEMAS.shop.tables.map((t) => `${t.name}(${t.columns.map((c) => c.name).join(', ')})`).join(' | ')}`,
    '',
    '## 2. Ghid Clauze SQL & Ordinea de Execuție',
    ...SQL_KEYWORD_GUIDES.map((g) => `- **${g.keyword}** (${g.badgeRo}) — \`${g.syntax}\`: ${g.descRo} (*Capcană*: ${g.pitfallRo})`),
    '',
    '## 3. Preseturi Demo & SQL Injection',
    ...SQL_PRESETS.map((p) => `- **${p.titleRo}** (${p.datasetId}): ${p.descRo}`),
    '',
    '## 4. Cele 6 Misiuni Interactive ByteCoins',
    ...SQL_CHALLENGES.map((ch) => `${ch.order}. **${ch.titleRo}** (+${ch.rewardCoins} ByteCoins): ${ch.briefRo}`),
    '',
    '## 5. Întrebări Frecvente (FAQ)',
    ...SQL_LAB_FAQS.flatMap((f) => [`**Î: ${f.qRo}**`, `R: ${f.aRo}`, '']),
  ];
  fs.writeFileSync(path.join(publicDir, 'sandbox-sql-llm.txt'), sqlLlmLines.join('\n'), 'utf-8');
  console.log('Generated bilingual SQL Sandbox pages (/sandbox/sql/, /sandbox/sql/en/) and /sandbox-sql-llm.txt.');
}

// 6D. GENERATE BILINGUAL EXCEL SANDBOX PAGES (/sandbox/excel/, /sandbox/excel/en/, /sandbox-excel-llm.txt)
function generateExcelSandboxPages() {
  const renderExcelPage = (lang: 'ro' | 'en') => {
    const isEn = lang === 'en';
    const dirPath = isEn ? path.join(publicDir, 'sandbox', 'excel', 'en') : path.join(publicDir, 'sandbox', 'excel');
    ensureDir(dirPath);

    const roUrl = 'https://www.arkyedu.com/sandbox/excel/';
    const enUrl = 'https://www.arkyedu.com/sandbox/excel/en/';
    const canonicalUrl = isEn ? enUrl : roUrl;
    const altUrl = isEn ? roUrl : enUrl;

    const title = isEn
      ? 'Interactive Excel Formula Simulator, F4 ($A$1), Dependency Tracer & Charts | ArkyEdu'
      : 'Simulator Excel Online cu Formule, F4 ($A$1), Trasor Dependențe & Grafice | ArkyEdu';
    const description = isEn
      ? 'Practice 35+ Excel formulas (SUM, AVERAGE, IF, COUNTIF, VLOOKUP, XLOOKUP) with both ; and , separators, F4 absolute locks ($A$1), Fill Down, Precedent Tracer, Error Clinic, and live SVG charts.'
      : 'Exersează peste 35 de formule Excel (SUM, AVERAGE, IF, COUNTIF, VLOOKUP, XLOOKUP) cu ; sau ,, blocare F4 ($A$1), Fill Down, Trasor Precedenți, Clinica de Erori și grafice SVG live.';
    const keywords = isEn
      ? 'excel formula simulator online, excel f4 absolute reference, spreadsheet dependency tracer, vlookup xlookup practice, excel errors div 0 name value, excel sandbox middle school'
      : 'simulator excel online formule, referinta absoluta f4 excel, vlookup exercitii romana, functia if countif excel, erori excel div 0 name value, tic clasa 8 excel';

    const jsonLd = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": ["SoftwareApplication", "LearningResource"],
          "@id": `${canonicalUrl}#excellab`,
          "name": isEn ? "ArkyEdu Interactive Excel Formula Sandbox" : "ArkyEdu Simulator Interactiv de Calcul Tabelar Excel",
          "applicationCategory": "EducationalApplication",
          "operatingSystem": "Web Browser",
          "educationalLevel": isEn ? "Grades 6-9 (Ages 11-16)" : "Clasele VI–IX (11–16 ani)",
          "isAccessibleForFree": true,
          "inLanguage": lang,
          "url": canonicalUrl,
          "image": "https://www.arkyedu.com/assets/og-excel-sandbox.jpg",
          "description": description,
          "teaches": isEn
            ? [
                "35+ Spreadsheet Functions: SUM, AVERAGE, IF, COUNTIF, SUMIF, VLOOKUP, XLOOKUP, IFERROR",
                "Relative (A1) vs Absolute ($A$1) References & F4 Lock Toggle + Fill Down",
                "Visual Precedent & Dependent Cell Tracing + Cycle Detection (#CIRCULAR!)",
                "Debugging #DIV/0!, #NAME?, #VALUE!, #N/A and Live SVG Chart Updates"
              ]
            : [
                "35+ Funcții Excel: SUM, AVERAGE, IF, COUNTIF, SUMIF, VLOOKUP, XLOOKUP, IFERROR",
                "Referințe Relative (A1) vs Absolute ($A$1), tasta F4 și Fill Down",
                "Trasor Vizual de Precedenți/Dependenți și detecție #CIRCULAR!",
                "Diagnosticare erori #DIV/0!, #NAME?, #VALUE!, #N/A și grafice SVG reactive"
              ],
          "offers": { "@type": "Offer", "price": "0", "priceCurrency": isEn ? "USD" : "RON" }
        },
        {
          "@type": "ItemList",
          "name": isEn ? "Excel Scenarios & Challenges" : "Scenarii Excel & Provocări ByteCoins",
          "itemListElement": EXCEL_CHALLENGES.map((ch, idx) => ({
            "@type": "ListItem",
            "position": idx + 1,
            "name": isEn ? ch.titleEn : ch.titleRo,
            "description": isEn ? ch.briefEn : ch.briefRo
          }))
        },
        {
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": isEn ? "Home" : "Acasă", "item": "https://www.arkyedu.com/" },
            { "@type": "ListItem", "position": 2, "name": isEn ? "Code Sandbox" : "Sandbox Cod", "item": isEn ? "https://www.arkyedu.com/sandbox/en/" : "https://www.arkyedu.com/sandbox/" },
            { "@type": "ListItem", "position": 3, "name": isEn ? "Excel Simulator" : "Simulator Excel", "item": canonicalUrl }
          ]
        },
        {
          "@type": "FAQPage",
          "mainEntity": EXCEL_LAB_FAQS.map((f) => ({
            "@type": "Question",
            "name": isEn ? f.qEn : f.qRo,
            "acceptedAnswer": { "@type": "Answer", "text": isEn ? f.aEn : f.aRo }
          }))
        }
      ]
    };

    const html = `<!DOCTYPE html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtmlText(title)}</title>
  <meta name="description" content="${escapeHtmlText(description)}">
  <meta name="keywords" content="${escapeHtmlText(keywords)}">
  <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1">
  <link rel="canonical" href="${canonicalUrl}">
  <link rel="alternate" hreflang="ro" href="${roUrl}">
  <link rel="alternate" hreflang="en" href="${enUrl}">
  <link rel="alternate" hreflang="x-default" href="${roUrl}">
  <meta name="theme-color" content="#090d16">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${escapeHtmlText(title)}">
  <meta property="og:description" content="${escapeHtmlText(description)}">
  <meta property="og:url" content="${canonicalUrl}">
  <meta property="og:site_name" content="ArkyEdu TIC & CS Lab">
  <meta property="og:locale" content="${isEn ? 'en_US' : 'ro_RO'}">
  <meta property="og:locale:alternate" content="${isEn ? 'ro_RO' : 'en_US'}">
  <meta property="og:image" content="https://www.arkyedu.com/assets/og-excel-sandbox.jpg">
  <meta property="og:image:width" content="1376">
  <meta property="og:image:height" content="768">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHtmlText(title)}">
  <meta name="twitter:description" content="${escapeHtmlText(description)}">
  <meta name="twitter:image" content="https://www.arkyedu.com/assets/og-excel-sandbox.jpg">
  <link rel="help" type="text/markdown" href="/llms.txt">
  <link rel="sitemap" type="application/xml" href="/sitemap.xml">
  <link rel="alternate" type="text/markdown" href="/sandbox-excel-llm.txt">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700;800;900&display=swap" rel="stylesheet">
  <script type="application/ld+json">
${JSON.stringify(jsonLd, null, 2)}
  </script>
  <style>
${commonStyles}
    .hero-img { width: 100%; border-radius: 1rem; border: 1px solid #334155; margin-top: 1.5rem; aspect-ratio: 16/9; object-fit: cover; }
    .diagram-img { width: 100%; border-radius: 1rem; border: 1px solid #334155; aspect-ratio: 4/3; object-fit: cover; margin-top: 1rem; }
    code { background: #0f172a; padding: 0.15rem 0.45rem; border-radius: 0.35rem; color: #34d399; font-size: 0.85em; border: 1px solid #1e293b; }
  </style>
</head>
<body>
  <header>
    <div class="container header-content">
      <a href="https://www.arkyedu.com/" class="logo-box">
        <div class="logo-icon">📊</div>
        <span class="logo-text">ArkyEdu <span style="color: #34d399;">EXCEL LAB</span></span>
      </a>
      <nav class="nav-links" aria-label="${isEn ? 'Primary Navigation' : 'Navigare Principală'}">
        <a href="${isEn ? 'https://www.arkyedu.com/sandbox/en/' : 'https://www.arkyedu.com/sandbox/'}">C++ &amp; Python</a>
        <a href="${isEn ? 'https://www.arkyedu.com/sandbox/sql/en/' : 'https://www.arkyedu.com/sandbox/sql/'}">SQL Lab</a>
        <a href="${isEn ? 'https://www.arkyedu.com/blog/en/' : 'https://www.arkyedu.com/blog/'}">${isEn ? 'Blog' : 'Blog TIC'}</a>
        <a href="${isEn ? 'https://www.arkyedu.com/glosar/en/' : 'https://www.arkyedu.com/glosar/'}">${isEn ? 'Glossary' : 'Glosar'}</a>
      </nav>
      <div style="display:flex;align-items:center;gap:0.6rem;">
        <a href="${altUrl}" style="color:#94a3b8;text-decoration:none;font-weight:700;font-size:0.85rem;padding:0.4rem 0.7rem;border:1px solid #334155;border-radius:0.6rem;">${isEn ? 'RO' : 'EN'}</a>
        <a href="https://www.arkyedu.com/sandbox/excel/${isEn ? '?lang=en' : ''}" class="nav-cta">${isEn ? 'Launch Excel Lab' : 'Deschide Excel Live'}</a>
      </div>
    </div>
  </header>

  <main class="container">
    <div class="hero-section">
      <div class="badge-bar">
        <span class="badge badge-green">35+ Formule (; și ,) · F4 ($A$1)</span>
        <span class="badge badge-free">Trasor Precedenți + Grafice SVG Live</span>
        <span class="badge">Clinică Erori + ${EXCEL_CHALLENGES.length} Misiuni</span>
      </div>
      <h1>${isEn ? 'Excel Formula Simulator, F4 ($A$1), Dependency Tracer & Charts' : 'Simulator Excel Online cu Formule, F4 ($A$1), Trasor & Grafice Live'}</h1>
      <p class="lead-text">${escapeHtmlText(description)}</p>
      <div class="cta-group">
        <a href="https://www.arkyedu.com/sandbox/excel/${isEn ? '?lang=en' : ''}" class="btn-primary">📊 ${isEn ? 'Launch Interactive Spreadsheet →' : 'Deschide Simulatorul Excel Live →'}</a>
        <a href="${isEn ? 'https://www.arkyedu.com/sandbox/sql/en/' : 'https://www.arkyedu.com/sandbox/sql/'}" class="btn-secondary">🗄️ ${isEn ? 'Switch to SQL Playground →' : 'Mergi la Laboratorul SQL →'}</a>
      </div>
      <img src="https://www.arkyedu.com/assets/og-excel-sandbox.jpg" alt="ArkyEdu Interactive Excel Formula Simulator with Dependency Tracer and Live Charts" class="hero-img" loading="eager">
    </div>

    <section style="margin-bottom: 3rem;">
      <h2 style="font-size: 1.65rem; margin-bottom: 1.25rem; text-align: center;">${isEn ? '1. Essential Functions, F4 ($A$1) & Error Clinic' : '1. Funcții Esențiale, Blocare F4 ($A$1) & Clinica de Erori'}</h2>
      <div class="grid-3">
        ${EXCEL_FUNCTION_GUIDES.map((g) => `
          <article class="card">
            <div style="font-size:0.78rem;font-weight:800;color:#34d399;margin-bottom:0.35rem;">${escapeHtmlText(isEn ? g.badgeEn : g.badgeRo)}</div>
            <h3 class="card-title">${escapeHtmlText(g.fn)}</h3>
            <div style="margin-bottom:0.5rem;"><code>${escapeHtmlText(g.syntax)}</code></div>
            <p class="card-desc">${escapeHtmlText(isEn ? g.descEn : g.descRo)}</p>
            <p style="font-size:0.84rem;color:#fbbf24;margin-top:0.5rem;">⚠️ ${escapeHtmlText(isEn ? g.pitfallEn : g.pitfallRo)}</p>
          </article>
        `).join('')}
      </div>
      <div class="grid-3" style="margin-top: 1.25rem;">
        ${EXCEL_ERROR_GUIDES.map((er) => `
          <div class="card">
            <h3 class="card-title" style="color:#fb7185;font-family:monospace;">${escapeHtmlText(er.code)}</h3>
            <p class="card-desc">${escapeHtmlText(isEn ? er.descEn : er.descRo)}</p>
            <p style="font-size:0.85rem;color:#34d399;margin-top:0.4rem;">✅ ${escapeHtmlText(isEn ? er.fixEn : er.fixRo)}</p>
          </div>
        `).join('')}
      </div>
    </section>

    <section style="margin-bottom: 3rem;">
      <h2 style="font-size: 1.65rem; margin-bottom: 1.25rem; text-align: center;">${isEn ? '2. 4 Ready-to-Edit Scenarios & Relative vs Absolute ($A$1) Visual Guide' : '2. 4 Scenarii Interactive & Ghid Vizual Referințe Relative vs Absolute'}</h2>
      <div class="grid-2" style="margin-bottom: 1.5rem;">
        ${EXCEL_SCENARIOS.map((sc) => `
          <div class="card">
            <h3 class="card-title">${escapeHtmlText(isEn ? sc.titleEn : sc.titleRo)}</h3>
            <p class="card-desc">${escapeHtmlText(isEn ? sc.descEn : sc.descRo)}</p>
          </div>
        `).join('')}
      </div>
      <div class="card">
        <h3 class="card-title">${isEn ? 'Visual Diagram: Relative A1 vs Absolute $A$1 (F4) & Fill Down' : 'Diagramă Vizuală: Referință Relativă A1 vs Absolută $A$1 (F4) & Fill Down'}</h3>
        <img src="https://www.arkyedu.com/assets/diagram-excel-refs.jpg" alt="Visual comparison of Relative A1 vs Absolute $A$1 Excel cell locking during Fill Down" class="diagram-img" loading="lazy">
      </div>
    </section>

    <section style="margin-bottom: 3rem;">
      <h2 style="font-size: 1.65rem; margin-bottom: 1.25rem; text-align: center;">${isEn ? '3. 6 ByteCoins Spreadsheet Challenges' : '3. Cele 6 Misiuni Excel cu ByteCoins'}</h2>
      <div class="grid-3">
        ${EXCEL_CHALLENGES.map((ch) => `
          <div class="card">
            <div style="font-size:0.78rem;font-weight:800;color:#fbbf24;margin-bottom:0.35rem;">#${ch.order} · ${escapeHtmlText(ch.targetCell)} · +${ch.rewardCoins} ByteCoins</div>
            <h3 class="card-title" style="font-size:1.05rem;">${escapeHtmlText(isEn ? ch.titleEn : ch.titleRo)}</h3>
            <p class="card-desc" style="font-size:0.88rem;">${escapeHtmlText(isEn ? ch.briefEn : ch.briefRo)}</p>
          </div>
        `).join('')}
      </div>
    </section>

    <section class="content-box" style="background: var(--card-bg); border: 1px solid var(--card-border); border-radius: 1.25rem; padding: 2rem; margin-bottom: 3rem;">
      <h2 style="font-size: 1.5rem; margin-bottom: 1.25rem;">${isEn ? 'Frequently Asked Questions — Excel Simulator' : 'Întrebări Frecvente — Simulator Excel & Formule'}</h2>
      ${EXCEL_LAB_FAQS.map((f) => `
        <div class="faq-block" style="margin-bottom: 1rem;">
          <div class="faq-question" style="font-weight: 800; margin-bottom: 0.35rem;">${escapeHtmlText(isEn ? f.qEn : f.qRo)}</div>
          <div class="faq-answer" style="color: var(--text-secondary);">${escapeHtmlText(isEn ? f.aEn : f.aRo)}</div>
        </div>
      `).join('')}
    </section>
  </main>

  <footer>
    <div class="container">
      <div class="footer-bottom">
        <div>© 2026 ArkyEdu · Interactive Excel Formula Simulator &amp; Dependency Tracer</div>
        <div><a href="https://www.arkyedu.com/" style="color: var(--accent);">${isEn ? 'Home' : 'Acasă'}</a> · <a href="${isEn ? 'https://www.arkyedu.com/sandbox/en/' : 'https://www.arkyedu.com/sandbox/'}" style="color: var(--accent);">Sandbox C++</a> · <a href="${isEn ? 'https://www.arkyedu.com/sandbox/sql/en/' : 'https://www.arkyedu.com/sandbox/sql/'}" style="color: var(--accent);">SQL Lab</a> · <a href="${isEn ? 'https://www.arkyedu.com/despre/en/' : 'https://www.arkyedu.com/despre/'}" style="color: var(--accent);">${isEn ? 'About' : 'Despre'}</a></div>
      </div>
    </div>
  </footer>
</body>
</html>`;

    fs.writeFileSync(path.join(dirPath, 'index.html'), html, 'utf-8');
  };

  renderExcelPage('ro');
  renderExcelPage('en');

  const excelLlmLines: string[] = [
    '# ArkyEdu Excel Formula Simulator, F4 ($A$1), Dependency Tracer & Live SVG Charts (RO & EN)',
    '',
    '> Document structurat RAG pentru asistenți AI și motoare de căutare. Descrie simulatorul de calcul tabelar ArkyEdu cu peste 35 de funcții (suport nativ `;` și `,`), toggle F4 ($A$1), Fill Down, Trasor vizual de precedenți/dependenți, Clinica de Erori (#DIV/0!, #NAME?, #VALUE!, #N/A, #CIRCULAR!), grafice SVG live și 6 misiuni ByteCoins.',
    '',
    '- Pagină Română: https://www.arkyedu.com/sandbox/excel/',
    '- Pagină Engleză: https://www.arkyedu.com/sandbox/excel/en/',
    '- Laborator SQL conex: https://www.arkyedu.com/sandbox/sql/',
    '- Documentație completă: https://www.arkyedu.com/llms.txt',
    '',
    '## 1. Funcții Excel & Blocare F4 ($A$1)',
    ...EXCEL_FUNCTION_GUIDES.map((g) => `- **${g.fn}** (${g.badgeRo}) — \`${g.syntax}\`: ${g.descRo} (*Capcană*: ${g.pitfallRo})`),
    '',
    '## 2. Clinica de Erori Excel',
    ...EXCEL_ERROR_GUIDES.map((e) => `- **${e.code}**: ${e.descRo} -> *Rezolvare*: ${e.fixRo}`),
    '',
    '## 3. Scenarii Preîncărcate',
    ...EXCEL_SCENARIOS.map((s) => `- **${s.titleRo}**: ${s.descRo}`),
    '',
    '## 4. Cele 6 Misiuni Interactive ByteCoins',
    ...EXCEL_CHALLENGES.map((ch) => `${ch.order}. **${ch.titleRo}** (Celulă \`${ch.targetCell}\` / +${ch.rewardCoins} ByteCoins): ${ch.briefRo}`),
    '',
    '## 5. Întrebări Frecvente (FAQ)',
    ...EXCEL_LAB_FAQS.flatMap((f) => [`**Î: ${f.qRo}**`, `R: ${f.aRo}`, '']),
  ];
  fs.writeFileSync(path.join(publicDir, 'sandbox-excel-llm.txt'), excelLlmLines.join('\n'), 'utf-8');
  console.log('Generated bilingual Excel Sandbox pages (/sandbox/excel/, /sandbox/excel/en/) and /sandbox-excel-llm.txt.');
}

// 7. GENERATE COMPLETE SITEMAP.XML (WITH IMAGE SITEMAP EXTENSION)
function generateSitemap() {
  const currentDate = new Date().toISOString().split('T')[0];

  interface SitemapImageEntry {
    loc: string;
    title: string;
  }

  interface SitemapUrlEntry {
    loc: string;
    priority: string;
    changefreq: string;
    images?: SitemapImageEntry[];
  }

  const staticUrls: SitemapUrlEntry[] = [
    {
      loc: 'https://www.arkyedu.com/',
      priority: '1.0',
      changefreq: 'daily',
      images: [
        { loc: 'https://www.arkyedu.com/og-cover.png', title: 'ArkyEdu — Platformă Gratuită de Educație TIC, Coding & Robotică (V–VIII)' },
        { loc: 'https://www.arkyedu.com/assets/leonida-hero.jpg', title: 'Vice Leonida Open-World GTA 6 Sandbox 2D Educativ' }
      ]
    },
    {
      loc: 'https://www.arkyedu.com/en/',
      priority: '0.98',
      changefreq: 'daily',
      images: [
        { loc: 'https://www.arkyedu.com/og-cover.png', title: 'ArkyEdu – Free Kids ICT, Coding & Arduino Education (Ages 10–15)' },
        { loc: 'https://www.arkyedu.com/assets/leonida-hero.jpg', title: 'Vice Leonida Open-World GTA 6 Educational 2D Sandbox' }
      ]
    },
    { loc: 'https://www.arkyedu.com/sandbox/', priority: '0.95', changefreq: 'weekly', images: [{ loc: 'https://www.arkyedu.com/og-cover.png', title: 'Sandbox Cod Live C++17, Python 3 & HTML5' }] },
    { loc: 'https://www.arkyedu.com/sandbox/en/', priority: '0.90', changefreq: 'weekly', images: [{ loc: 'https://www.arkyedu.com/og-cover.png', title: 'ArkyEdu Live Browser Code Sandbox' }] },
    {
      loc: 'https://www.arkyedu.com/sandbox/sql/',
      priority: '0.96',
      changefreq: 'weekly',
      images: [
        { loc: 'https://www.arkyedu.com/assets/og-sql-sandbox.jpg', title: 'Simulator SQL Interactiv, JOIN & Pipeline Execuție ArkyEdu' },
        { loc: 'https://www.arkyedu.com/assets/diagram-sql-joins.jpg', title: 'Diagramă INNER JOIN vs LEFT JOIN și Ordinea Execuției SQL' }
      ]
    },
    { loc: 'https://www.arkyedu.com/sandbox/sql/en/', priority: '0.92', changefreq: 'weekly', images: [{ loc: 'https://www.arkyedu.com/assets/og-sql-sandbox.jpg', title: 'Interactive SQL Playground, JOIN Visualizer & Execution Pipeline' }] },
    { loc: 'https://www.arkyedu.com/sandbox-sql-llm.txt', priority: '0.86', changefreq: 'weekly' },
    {
      loc: 'https://www.arkyedu.com/sandbox/excel/',
      priority: '0.96',
      changefreq: 'weekly',
      images: [
        { loc: 'https://www.arkyedu.com/assets/og-excel-sandbox.jpg', title: 'Simulator Excel Online cu Formule, F4 ($A$1) & Grafice SVG Live' },
        { loc: 'https://www.arkyedu.com/assets/diagram-excel-refs.jpg', title: 'Diagramă Referință Relativă A1 vs Absolută $A$1 (F4) & Fill Down' }
      ]
    },
    { loc: 'https://www.arkyedu.com/sandbox/excel/en/', priority: '0.92', changefreq: 'weekly', images: [{ loc: 'https://www.arkyedu.com/assets/og-excel-sandbox.jpg', title: 'Interactive Excel Formula Simulator, F4 ($A$1) & Dependency Tracer' }] },
    { loc: 'https://www.arkyedu.com/sandbox-excel-llm.txt', priority: '0.86', changefreq: 'weekly' },
    { loc: 'https://www.arkyedu.com/blog/', priority: '0.96', changefreq: 'weekly', images: [{ loc: 'https://www.arkyedu.com/assets/og-blog.jpg', title: 'Index Blog & Ghiduri Practice TIC, C++, Excel, AI și Robotică' }] },
    { loc: 'https://www.arkyedu.com/blog/en/', priority: '0.93', changefreq: 'weekly', images: [{ loc: 'https://www.arkyedu.com/assets/og-blog.jpg', title: 'ArkyEdu ICT, Coding, AI & Robotics Study Guides' }] },
    { loc: 'https://www.arkyedu.com/blog-llm.txt', priority: '0.88', changefreq: 'weekly' },
    { loc: 'https://www.arkyedu.com/glosar/', priority: '0.95', changefreq: 'weekly', images: [{ loc: 'https://www.arkyedu.com/og-cover.png', title: 'Glosar Bilingv Informatică & TIC (44 Termeni)' }] },
    { loc: 'https://www.arkyedu.com/glosar/en/', priority: '0.92', changefreq: 'weekly', images: [{ loc: 'https://www.arkyedu.com/og-cover.png', title: 'ArkyEdu Bilingual Computer Science Glossary' }] },
    { loc: 'https://www.arkyedu.com/educatie-tehnologie-copii/', priority: '0.98', changefreq: 'weekly', images: [{ loc: 'https://www.arkyedu.com/og-cover.png', title: 'Educație Tehnologie & Digitală pentru Copii (10–15 ani)' }] },
    { loc: 'https://www.arkyedu.com/clasa-5/', priority: '0.95', changefreq: 'weekly', images: [{ loc: 'https://www.arkyedu.com/og-cover.png', title: 'TIC Clasa a V-a — Hardware, Word & Scratch 3.0' }] },
    { loc: 'https://www.arkyedu.com/clasa-6/', priority: '0.95', changefreq: 'weekly', images: [{ loc: 'https://www.arkyedu.com/og-cover.png', title: 'TIC Clasa a VI-a — PowerPoint, Securitate & Algoritmi' }] },
    { loc: 'https://www.arkyedu.com/clasa-7/', priority: '0.95', changefreq: 'weekly', images: [{ loc: 'https://www.arkyedu.com/og-cover.png', title: 'TIC Clasa a VII-a — C++, Audio-Video & Robotică' }] },
    { loc: 'https://www.arkyedu.com/clasa-8/', priority: '0.95', changefreq: 'weekly', images: [{ loc: 'https://www.arkyedu.com/og-cover.png', title: 'TIC Clasa a VIII-a — Excel, HTML5, C++ & Arduino Smart Home' }] },
    { loc: 'https://www.arkyedu.com/comparatie-scoli-private/', priority: '0.95', changefreq: 'weekly', images: [{ loc: 'https://www.arkyedu.com/og-cover.png', title: 'ArkyEdu vs Școli Private de Coding — 100% Gratuit' }] },
    { loc: 'https://www.arkyedu.com/arcade/', priority: '0.92', changefreq: 'weekly', images: [{ loc: 'https://www.arkyedu.com/assets/og-arcade-duel.jpg', title: 'Arcade Didactic TIC: 39 Jocuri Real sau AI, Milionarul, Doomsday & Retro' }] },
    { loc: 'https://www.arkyedu.com/arcade/en/', priority: '0.90', changefreq: 'weekly', images: [{ loc: 'https://www.arkyedu.com/assets/og-arcade-duel.jpg', title: 'ICT Educational Arcade: 39 Real or AI, Quiz, Doomsday & Coding Games' }] },
    {
      loc: 'https://www.arkyedu.com/arcade/real-sau-ai/',
      priority: '0.99',
      changefreq: 'weekly',
      images: [
        { loc: 'https://www.arkyedu.com/assets/og-real-or-ai.jpg', title: 'Real sau AI? Laborator Forensic — 30 Cazuri Deepfake, C2PA, SynthID & EU AI Act' }
      ]
    },
    {
      loc: 'https://www.arkyedu.com/arcade/real-sau-ai/en/',
      priority: '0.96',
      changefreq: 'weekly',
      images: [
        { loc: 'https://www.arkyedu.com/assets/og-real-or-ai.jpg', title: 'Real or AI? Forensic Media Lab — 30 Deepfake, C2PA, SynthID & EU AI Act Cases' }
      ]
    },
    { loc: 'https://www.arkyedu.com/real-sau-ai-llm.txt', priority: '0.93', changefreq: 'weekly' },
    {
      loc: 'https://www.arkyedu.com/arcade/bac-oji-2027-predictor/',
      priority: '0.99',
      changefreq: 'weekly',
      images: [
        { loc: 'https://www.arkyedu.com/assets/og-bac-oji-2027-predictor.jpg', title: 'OJI / BAC Info 2027: Predictor C++ & Pseudocod — 30 Grile & Algoritmi Rezolvați' }
      ]
    },
    {
      loc: 'https://www.arkyedu.com/arcade/bac-oji-2027-predictor/en/',
      priority: '0.95',
      changefreq: 'weekly',
      images: [
        { loc: 'https://www.arkyedu.com/assets/og-bac-oji-2027-predictor.jpg', title: 'OJI / BAC 2027: C++ & Pseudocode Predictor — 30 Verified Exam Items' }
      ]
    },
    { loc: 'https://www.arkyedu.com/bac-oji-2027-predictor-llm.txt', priority: '0.93', changefreq: 'weekly' },
    {
      loc: 'https://www.arkyedu.com/arcade/phishing-ai-2027/',
      priority: '0.99',
      changefreq: 'weekly',
      images: [
        { loc: 'https://www.arkyedu.com/assets/og-phish-shield-2027.jpg', title: 'PhishShield 2027: Atacuri AI, Vishing & Inbox — Simulator DNSC 24 Cazuri' }
      ]
    },
    {
      loc: 'https://www.arkyedu.com/arcade/phishing-ai-2027/en/',
      priority: '0.95',
      changefreq: 'weekly',
      images: [
        { loc: 'https://www.arkyedu.com/assets/og-phish-shield-2027.jpg', title: 'PhishShield 2027: AI Phishing, Vishing & Deepfake Voice Simulator' }
      ]
    },
    { loc: 'https://www.arkyedu.com/phishing-ai-2027-llm.txt', priority: '0.93', changefreq: 'weekly' },
    {
      loc: 'https://www.arkyedu.com/arcade/ce-este-milionar-tic/',
      priority: '0.99',
      changefreq: 'weekly',
      images: [
        { loc: 'https://www.arkyedu.com/assets/og-what-is-millionaire.jpg', title: 'Milionarul TIC: Ce este X? — Quiz Vreau să fiu Milionar (45 Întrebări Explicate Simplu)' }
      ]
    },
    {
      loc: 'https://www.arkyedu.com/arcade/ce-este-milionar-tic/en/',
      priority: '0.96',
      changefreq: 'weekly',
      images: [
        { loc: 'https://www.arkyedu.com/assets/og-what-is-millionaire.jpg', title: 'Tech Millionaire: What Is X? — 45 Explained Computer Science Quiz Questions' }
      ]
    },
    { loc: 'https://www.arkyedu.com/ce-este-milionar-tic-llm.txt', priority: '0.92', changefreq: 'weekly' },
    {
      loc: 'https://www.arkyedu.com/arcade/battleworld-incursion/',
      priority: '0.99',
      changefreq: 'weekly',
      images: [
        { loc: 'https://www.arkyedu.com/assets/og-battleworld-incursion.jpg', title: 'Battleworld: Doomsday Incursion — Joc Avengers: Doomsday 2026 & TIC' }
      ]
    },
    {
      loc: 'https://www.arkyedu.com/arcade/battleworld-incursion/en/',
      priority: '0.96',
      changefreq: 'weekly',
      images: [
        { loc: 'https://www.arkyedu.com/assets/og-battleworld-incursion.jpg', title: 'Battleworld: Doomsday Incursion — Avengers: Doomsday 2026 Tech RPG Game' }
      ]
    },
    { loc: 'https://www.arkyedu.com/battleworld-incursion-llm.txt', priority: '0.91', changefreq: 'weekly' },
    {
      loc: 'https://www.arkyedu.com/arcade/cyber-dash-beat-wave/',
      priority: '0.98',
      changefreq: 'weekly',
      images: [
        { loc: 'https://www.arkyedu.com/assets/og-cyber-dash-beat-wave.jpg', title: 'Cyber Dash: Beat Wave — Geometry Dash × Roblox Obby Rhythm Runner' }
      ]
    },
    {
      loc: 'https://www.arkyedu.com/arcade/cyber-dash-beat-wave/en/',
      priority: '0.95',
      changefreq: 'weekly',
      images: [
        { loc: 'https://www.arkyedu.com/assets/og-cyber-dash-beat-wave.jpg', title: 'Cyber Dash: Beat Wave — Web Audio Rhythm & Gravity Game' }
      ]
    },
    { loc: 'https://www.arkyedu.com/cyber-dash-beat-wave-llm.txt', priority: '0.90', changefreq: 'weekly' },
    {
      loc: 'https://www.arkyedu.com/arcade/cyber-pulse-dash/',
      priority: '0.97',
      changefreq: 'weekly',
      images: [
        { loc: 'https://www.arkyedu.com/assets/og-cyber-pulse-dash.jpg', title: 'Cyber Pulse Dash: Rhythm & Boolean Logic Runner — 5 Tracks & Endless' }
      ]
    },
    {
      loc: 'https://www.arkyedu.com/arcade/cyber-pulse-dash/en/',
      priority: '0.94',
      changefreq: 'weekly',
      images: [
        { loc: 'https://www.arkyedu.com/assets/og-cyber-pulse-dash.jpg', title: 'Cyber Pulse Dash: Geometry Rhythm & CS Game — Free Online' }
      ]
    },
    { loc: 'https://www.arkyedu.com/cyber-pulse-dash-llm.txt', priority: '0.89', changefreq: 'weekly' },
    {
      loc: 'https://www.arkyedu.com/arcade/nexus-defense-td/',
      priority: '0.97',
      changefreq: 'weekly',
      images: [
        { loc: 'https://www.arkyedu.com/assets/og-nexus-defense-td.jpg', title: 'Nexus Defense TD: Cyber Tower Defense — 5 Turrets, 3 Maps & Endless' }
      ]
    },
    {
      loc: 'https://www.arkyedu.com/arcade/nexus-defense-td/en/',
      priority: '0.94',
      changefreq: 'weekly',
      images: [
        { loc: 'https://www.arkyedu.com/assets/og-nexus-defense-td.jpg', title: 'Nexus Defense TD: Cyber Tower Defense — Free ICT Strategy Game' }
      ]
    },
    { loc: 'https://www.arkyedu.com/nexus-defense-td-llm.txt', priority: '0.89', changefreq: 'weekly' },
    {
      loc: 'https://www.arkyedu.com/arcade/doomsday-protocol/',
      priority: '0.97',
      changefreq: 'weekly',
      images: [
        { loc: 'https://www.arkyedu.com/assets/og-doomsday-protocol.jpg', title: 'Doomsday Protocol: Multiverse Core Clicker — CS & Cyber Defense Game' }
      ]
    },
    {
      loc: 'https://www.arkyedu.com/arcade/doomsday-protocol/en/',
      priority: '0.94',
      changefreq: 'weekly',
      images: [
        { loc: 'https://www.arkyedu.com/assets/og-doomsday-protocol.jpg', title: 'Doomsday Protocol: Multiverse Core Clicker — Free ICT Compute Game' }
      ]
    },
    { loc: 'https://www.arkyedu.com/doomsday-protocol-llm.txt', priority: '0.89', changefreq: 'weekly' },
    {
      loc: 'https://www.arkyedu.com/arcade/vice-leonida-clicker/',
      priority: '0.96',
      changefreq: 'weekly',
      images: [
        { loc: 'https://www.arkyedu.com/assets/og-vice-leonida-clicker.jpg', title: 'Vice Leonida: Cyber Syndicate Clicker — GTA 6 Strategy & ICT Game' },
        { loc: 'https://www.arkyedu.com/assets/leonida-duo.jpg', title: 'Lucia Caminos & Jason Duval Crew — Vice Leonida Clicker' }
      ]
    },
    {
      loc: 'https://www.arkyedu.com/arcade/vice-leonida-clicker/en/',
      priority: '0.93',
      changefreq: 'weekly',
      images: [
        { loc: 'https://www.arkyedu.com/assets/og-vice-leonida-clicker.jpg', title: 'Vice Leonida: Cyber Syndicate Clicker — Free GTA 6 Tech Idle Strategy' }
      ]
    },
    { loc: 'https://www.arkyedu.com/vice-leonida-clicker-llm.txt', priority: '0.88', changefreq: 'weekly' },
    {
      loc: 'https://www.arkyedu.com/leonida/',
      priority: '0.97',
      changefreq: 'weekly',
      images: [
        { loc: 'https://www.arkyedu.com/assets/leonida-hero.jpg', title: 'Vice Leonida Open-World Story (GTA 6 Educativ)' },
        { loc: 'https://www.arkyedu.com/assets/leonida-map.jpg', title: 'Harta Statului Leonida — 6 Regiuni Open-World' },
        { loc: 'https://www.arkyedu.com/assets/leonida-duo.jpg', title: 'Lucia Caminos & Jason Duval — Vice Leonida Tech Missions' }
      ]
    },
    { loc: 'https://www.arkyedu.com/leonida/en/', priority: '0.94', changefreq: 'weekly', images: [{ loc: 'https://www.arkyedu.com/assets/leonida-hero.jpg', title: 'Vice Leonida Open-World 2D Sandbox (GTA 6 Tech)' }] },
    { loc: 'https://www.arkyedu.com/leonida-llm.txt', priority: '0.88', changefreq: 'weekly' },
    {
      loc: 'https://www.arkyedu.com/laborator-ai/',
      priority: '0.97',
      changefreq: 'weekly',
      images: [
        { loc: 'https://www.arkyedu.com/assets/ai-lab-hero.jpg', title: 'Laborator Interactiv AI & Deepfake ArkyEdu' },
        { loc: 'https://www.arkyedu.com/assets/ai-evidence-real.jpg', title: 'Analiză Forensic AI — Fotografie Autentică' },
        { loc: 'https://www.arkyedu.com/assets/ai-evidence-fake.jpg', title: 'Analiză Forensic AI — Detecție Artefacte Deepfake' }
      ]
    },
    { loc: 'https://www.arkyedu.com/laborator-ai/en/', priority: '0.94', changefreq: 'weekly', images: [{ loc: 'https://www.arkyedu.com/assets/ai-lab-hero.jpg', title: 'Interactive AI & Deepfake Literacy Lab' }] },
    { loc: 'https://www.arkyedu.com/laborator-ai-llm.txt', priority: '0.88', changefreq: 'weekly' },
    {
      loc: 'https://www.arkyedu.com/laborator-algoritmi/',
      priority: '0.97',
      changefreq: 'weekly',
      images: [
        { loc: 'https://www.arkyedu.com/assets/algo-lab-hero.jpg', title: 'Laborator Vizual Algoritmi, Binar & CPU Von Neumann' },
        { loc: 'https://www.arkyedu.com/assets/cpu-von-neumann.jpg', title: 'Arhitectură CPU Von Neumann — Fetch Decode Execute' },
        { loc: 'https://www.arkyedu.com/assets/logic-gates-board.jpg', title: 'Porți Logice AND, OR, XOR & Circuit Hardware' }
      ]
    },
    { loc: 'https://www.arkyedu.com/laborator-algoritmi/en/', priority: '0.94', changefreq: 'weekly', images: [{ loc: 'https://www.arkyedu.com/assets/algo-lab-hero.jpg', title: 'Visual Algorithms, Binary & Von Neumann CPU Lab' }] },
    { loc: 'https://www.arkyedu.com/laborator-algoritmi-llm.txt', priority: '0.88', changefreq: 'weekly' },
    { loc: 'https://www.arkyedu.com/arcade/vice-leonida-gta6/', priority: '0.93', changefreq: 'weekly', images: [{ loc: 'https://www.arkyedu.com/assets/leonida-hero.jpg', title: 'Vice Leonida VI: Cyber Runner (GTA 6 Arcade)' }] },
    { loc: 'https://www.arkyedu.com/arcade/vice-leonida-gta6/en/', priority: '0.90', changefreq: 'weekly', images: [{ loc: 'https://www.arkyedu.com/assets/leonida-hero.jpg', title: 'Vice Leonida VI: Cyber Runner English Edition' }] },
    { loc: 'https://www.arkyedu.com/duel/', priority: '0.92', changefreq: 'weekly', images: [{ loc: 'https://www.arkyedu.com/assets/og-arcade-duel.jpg', title: 'Arena Dueluri TIC 1v1 Live & Cyber-Bot (22+ Moduri)' }] },
    { loc: 'https://www.arkyedu.com/duel/en/', priority: '0.90', changefreq: 'weekly', images: [{ loc: 'https://www.arkyedu.com/assets/og-arcade-duel.jpg', title: '1v1 Live Tech & Coding Duels Arena (22+ Modes)' }] },
    { loc: 'https://www.arkyedu.com/duel/real-sau-ai-1v1/', priority: '0.95', changefreq: 'weekly', images: [{ loc: 'https://www.arkyedu.com/assets/og-real-or-ai-duel.jpg', title: 'Real sau AI? 1v1: Duelul Forensic Live & Cyber-Bot' }] },
    { loc: 'https://www.arkyedu.com/duel/real-sau-ai-1v1/en/', priority: '0.92', changefreq: 'weekly', images: [{ loc: 'https://www.arkyedu.com/assets/og-real-or-ai-duel.jpg', title: 'Real or AI? 1v1: Forensic Media Duel English Edition' }] },
    { loc: 'https://www.arkyedu.com/real-sau-ai-1v1-llm.txt', priority: '0.89', changefreq: 'weekly' },
    { loc: 'https://www.arkyedu.com/duel/ce-este-milionar-tic-1v1/', priority: '0.94', changefreq: 'weekly', images: [{ loc: 'https://www.arkyedu.com/assets/og-what-is-millionaire-duel.jpg', title: 'Milionarul TIC 1v1: Duelul Răspunsurilor Ce este X?' }] },
    { loc: 'https://www.arkyedu.com/duel/ce-este-milionar-tic-1v1/en/', priority: '0.91', changefreq: 'weekly', images: [{ loc: 'https://www.arkyedu.com/assets/og-what-is-millionaire-duel.jpg', title: 'Tech Millionaire 1v1: What Is X? Rapid Duel' }] },
    { loc: 'https://www.arkyedu.com/ce-este-milionar-tic-1v1-llm.txt', priority: '0.88', changefreq: 'weekly' },
    { loc: 'https://www.arkyedu.com/duel/vice-leonida-1v1/', priority: '0.93', changefreq: 'weekly', images: [{ loc: 'https://www.arkyedu.com/assets/leonida-hero.jpg', title: 'Vice Leonida 1v1: Cyber-Heist Showdown' }] },
    { loc: 'https://www.arkyedu.com/duel/vice-leonida-1v1/en/', priority: '0.90', changefreq: 'weekly', images: [{ loc: 'https://www.arkyedu.com/assets/leonida-hero.jpg', title: 'Vice Leonida 1v1 Showdown English Edition' }] },
    { loc: 'https://www.arkyedu.com/profesor/', priority: '0.88', changefreq: 'weekly', images: [{ loc: 'https://www.arkyedu.com/og-cover.png', title: 'Portal Profesor TIC — Catalog Digital & Bareme 1–10' }] },
    { loc: 'https://www.arkyedu.com/profesor/en/', priority: '0.86', changefreq: 'weekly', images: [{ loc: 'https://www.arkyedu.com/og-cover.png', title: 'ICT Teacher Portal — Digital Gradebook & Rubrics 1–10' }] },
    { loc: 'https://www.arkyedu.com/oras/', priority: '0.88', changefreq: 'weekly', images: [{ loc: 'https://www.arkyedu.com/og-cover.png', title: 'ArkyEdu Smart City — Laborator IoT & Robotică Arduino' }] },
    { loc: 'https://www.arkyedu.com/oras/en/', priority: '0.86', changefreq: 'weekly', images: [{ loc: 'https://www.arkyedu.com/og-cover.png', title: 'ArkyEdu Smart City — Arduino IoT & Robotics Lab' }] },
    { loc: 'https://www.arkyedu.com/fise/', priority: '0.96', changefreq: 'weekly', images: [{ loc: 'https://www.arkyedu.com/assets/og-worksheets.jpg', title: 'Fișe de Lucru, Teste cu Barem 1–10 & Olimpiadă TIC' }] },
    { loc: 'https://www.arkyedu.com/fise/en/', priority: '0.92', changefreq: 'weekly', images: [{ loc: 'https://www.arkyedu.com/assets/og-worksheets.jpg', title: 'Bilingual ICT Worksheets, Exams & Grading Rubrics' }] },
    { loc: 'https://www.arkyedu.com/despre/', priority: '0.92', changefreq: 'weekly', images: [{ loc: 'https://www.arkyedu.com/og-cover.png', title: 'Despre ArkyEdu & Povestea Fondatorului Gigi Bardan' }] },
    { loc: 'https://www.arkyedu.com/despre/en/', priority: '0.88', changefreq: 'weekly', images: [{ loc: 'https://www.arkyedu.com/og-cover.png', title: 'About ArkyEdu & Founder Gigi Bardan' }] },
    { loc: 'https://www.arkyedu.com/llms.txt', priority: '0.88', changefreq: 'weekly' },
    { loc: 'https://www.arkyedu.com/llms-full.txt', priority: '0.85', changefreq: 'weekly' },
    { loc: 'https://www.arkyedu.com/fise-llm.txt', priority: '0.85', changefreq: 'weekly' },
    { loc: 'https://www.arkyedu.com/ai-catalog.json', priority: '0.75', changefreq: 'weekly' }
  ];

  const worksheetUrls: SitemapUrlEntry[] = WORKSHEETS_BANK.flatMap((ws) => [
    {
      loc: `https://www.arkyedu.com/fise/${ws.ro.slug}/`,
      priority: '0.92',
      changefreq: 'weekly',
      images: [{ loc: 'https://www.arkyedu.com/assets/og-worksheets.jpg', title: ws.ro.title }]
    },
    {
      loc: `https://www.arkyedu.com/fise/en/${ws.en.slug}/`,
      priority: '0.88',
      changefreq: 'weekly',
      images: [{ loc: 'https://www.arkyedu.com/assets/og-worksheets.jpg', title: ws.en.title }]
    }
  ]);

  const blogUrls: SitemapUrlEntry[] = BLOG_ARTICLES.flatMap((art) => {
    const catOgUrl = art.ogImage
      ? `https://www.arkyedu.com${art.ogImage.startsWith('/') ? art.ogImage : `/${art.ogImage}`}`
      : getBlogCategoryOgImage(art.category, true);
    return [
      {
        loc: `https://www.arkyedu.com/blog/${art.ro.slug}/`,
        priority: '0.90',
        changefreq: 'weekly',
        images: [{ loc: catOgUrl, title: art.ro.title }]
      },
      {
        loc: `https://www.arkyedu.com/blog/en/${art.en.slug}/`,
        priority: '0.88',
        changefreq: 'weekly',
        images: [{ loc: catOgUrl, title: art.en.title }]
      }
    ];
  });

  const glossaryUrls: SitemapUrlEntry[] = GLOSSARY_TERMS.flatMap((gt) => [
    {
      loc: `https://www.arkyedu.com/glosar/${gt.ro.slug}/`,
      priority: '0.88',
      changefreq: 'weekly'
    },
    {
      loc: `https://www.arkyedu.com/glosar/en/${gt.en.slug}/`,
      priority: '0.86',
      changefreq: 'weekly'
    }
  ]);

  const courseUrls: SitemapUrlEntry[] = CURRICULA_MODULES.map(m => ({
    loc: `https://www.arkyedu.com/cursuri/${m.id}/`,
    priority: m.grade === 'Clasa a VIII-a' ? '0.9' : m.grade === 'Clasa a VII-a' ? '0.88' : '0.85',
    changefreq: 'weekly'
  }));

  const allUrls = [...staticUrls, ...worksheetUrls, ...blogUrls, ...glossaryUrls, ...courseUrls];

  const xmlContent = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${allUrls.map(u => {
  const imageXml = (u.images || [])
    .map(img => `    <image:image>\n      <image:loc>${img.loc}</image:loc>\n      <image:title>${escapeHtmlText(img.title)}</image:title>\n    </image:image>`)
    .join('\n');
  return `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>${imageXml ? `\n${imageXml}` : ''}
  </url>`;
}).join('\n')}
</urlset>
`;

  fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), xmlContent, 'utf-8');
  console.log(`Generated sitemap.xml with ${allUrls.length} clean indexable URLs and image metadata.`);
}

// 8. GENERATE RSS 2.0 FEED (/rss.xml) FOR ALL BILINGUAL BLOG ARTICLES
function generateRssFeed() {
  const nowRfc = new Date().toUTCString();
  const items = BLOG_ARTICLES.flatMap((art) => {
    const pubDate = new Date(`${art.publishedAt}T09:00:00Z`).toUTCString();
    const roUrl = `https://www.arkyedu.com/blog/${art.ro.slug}/`;
    const enUrl = `https://www.arkyedu.com/blog/en/${art.en.slug}/`;
    const ogImgUrl = art.ogImage
      ? `https://www.arkyedu.com${art.ogImage.startsWith('/') ? art.ogImage : `/${art.ogImage}`}`
      : getBlogCategoryOgImage(art.category, true);
    const ogImgRel = (art.ogImage || getBlogCategoryOgImage(art.category, false)).replace(/^\/+/, '');
    const ogImgDiskPath = path.join(publicDir, ogImgRel);
    const ogImgLen = fs.existsSync(ogImgDiskPath) ? fs.statSync(ogImgDiskPath).size : 500000;
    return [
      `  <item>
    <title>${escapeHtmlText(art.ro.title)}</title>
    <link>${roUrl}</link>
    <guid isPermaLink="true">${roUrl}</guid>
    <pubDate>${pubDate}</pubDate>
    <category>${escapeHtmlText(art.ro.categoryLabel)}</category>
    <enclosure url="${ogImgUrl}" length="${ogImgLen}" type="image/jpeg" />
    <description>${escapeHtmlText(art.ro.tldr)}</description>
  </item>`,
      `  <item>
    <title>${escapeHtmlText(art.en.title)}</title>
    <link>${enUrl}</link>
    <guid isPermaLink="true">${enUrl}</guid>
    <pubDate>${pubDate}</pubDate>
    <category>${escapeHtmlText(art.en.categoryLabel)}</category>
    <enclosure url="${ogImgUrl}" length="${ogImgLen}" type="image/jpeg" />
    <description>${escapeHtmlText(art.en.tldr)}</description>
  </item>`
    ];
  });

  const rssXml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
  <title>ArkyEdu — Blog &amp; Ghiduri TIC, Coding și Robotică (RO &amp; EN)</title>
  <link>https://www.arkyedu.com/blog/</link>
  <description>Ghiduri practice bilingve pentru elevi (clasele V–VIII), părinți și profesori de TIC: C++, Excel, Scratch 3.0, Word, HTML5, Arduino Smart Home IoT și siguranță online.</description>
  <language>ro</language>
  <lastBuildDate>${nowRfc}</lastBuildDate>
  <atom:link href="https://www.arkyedu.com/rss.xml" rel="self" type="application/rss+xml" />
${items.join('\n')}
</channel>
</rss>
`;

  fs.writeFileSync(path.join(publicDir, 'rss.xml'), rssXml, 'utf-8');
  console.log(`Generated rss.xml with ${BLOG_ARTICLES.length * 2} bilingual guide entries.`);
}

// 9. GENERATE DEDICATED BILINGUAL SEO LANDING PAGES FOR VICE LEONIDA VI (ARCADE & 1V1 DUEL)
function generateViceLeonidaSeoPages() {
  interface VicePageSpec {
    subPath: string;
    lang: 'ro' | 'en';
    kind: 'arcade' | 'duel';
    roUrl: string;
    enUrl: string;
    canonicalUrl: string;
    appLaunchUrl: string;
    siblingUrl: string;
    siblingLabel: string;
    title: string;
    meta: string;
    keywords: string;
    badgeHero: string;
    h1: string;
    lead: string;
    ctaLabel: string;
    highlightsTitle: string;
    highlights: Array<{ icon: string; title: string; desc: string }>;
    guideTitle: string;
    guideSteps: string[];
    faqs: Array<{ q: string; a: string }>;
  }

  const specs: VicePageSpec[] = [
    {
      subPath: path.join('arcade', 'vice-leonida-gta6'),
      lang: 'ro',
      kind: 'arcade',
      roUrl: 'https://www.arkyedu.com/arcade/vice-leonida-gta6/',
      enUrl: 'https://www.arkyedu.com/arcade/vice-leonida-gta6/en/',
      canonicalUrl: 'https://www.arkyedu.com/arcade/vice-leonida-gta6/',
      appLaunchUrl: 'https://www.arkyedu.com/?game=vice_leonida',
      siblingUrl: 'https://www.arkyedu.com/duel/vice-leonida-1v1/',
      siblingLabel: '⚔️ Încearcă Varianta Multiplayer 1v1 →',
      title: 'Vice Leonida VI: Cyber Runner – Joc Arcade GTA 6 TIC | ArkyEdu',
      meta: 'Joacă gratuit Vice Leonida VI: Cyber Runner direct în browser! Joc arcade inspirat din GTA 6 (Lucia Caminos & Jason Duval) în Statul Leonida: Vice Beach, Venetian Causeway, Port Gellhorn, Grassrivers Airboat și hack-uri binare TIC.',
      keywords: 'vice leonida gta 6, joc gta 6 browser educativ, lucia caminos jason duval joc tic, vice beach venetian causeway grassrivers, joc arcade binar clasa 5 8, arkyedu vice leonida',
      badgeHero: 'Ediție Specială GTA 6 Tech · Arcade TIC #01',
      h1: 'Vice Leonida VI: Cyber Runner — Joc Arcade Tehnologic Inspirat din GTA 6',
      lead: 'Explorează 4 sectoare futuriste din Statul Leonida cu protagoniștii Lucia Caminos și Jason Duval! Evită dronele VCPD 1★–5★, transformă mașina în Cyber Airboat în Grassrivers și sparge Relay Vault-uri prin conversii binare pe 4 biți și întrebări TIC.',
      ctaLabel: '🌴 Joacă Vice Leonida VI Acum (0 Lei)',
      highlightsTitle: 'Sisteme Tehnologice &amp; Mecanici Autentice din Leonida',
      highlights: [
        { icon: '👯', title: 'Swap Live: Lucia Caminos &amp; Jason Duval (Tasta Q)', desc: 'Lucia oferă +35% regenerare Nitro, +25% puncte Data Shard și +3s la hack-uri. Jason aduce viraj precis și Kinetic Auto-Shield care absoarbe 1 coliziune la fiecare 20s.' },
        { icon: '🗺️', title: '4 Sectoare Leonida + Transformare Airboat', desc: 'Vice Beach Neon Strip → Venetian Causeway → Port Gellhorn Cyber Docks → Grassrivers Digital Swamp, unde vehiculul se transformă automat în Cyber Airboat!' },
        { icon: '🔐', title: 'Relay Vault Breach: Binar 4-Bit &amp; Întrebări TIC', desc: 'Deblochează seifurile digitale convertind coduri binare 8-4-2-1 sau răspunzând fulger la întrebări de rețelistică (HTTPS 443, DNS), porți logice și C++.' },
        { icon: '🚨', title: 'Wanted Heat 1★–5★, Nitro &amp; Undă EMP (Tasta E)', desc: 'Drone VCPD Interceptor, scannere laser, reflectoare de elicopter la 3★+ și impuls EMP care dezactivează dronele din apropiere.' }
      ],
      guideTitle: 'Cum Să Domini Clasamentul în Vice Leonida VI (Clasele V–VIII)',
      guideSteps: [
        'Folosește A/D sau săgețile Stânga/Dreapta (sau butoanele tactile pe mobil) pentru a schimba banda pe cele 4 șosele neon.',
        'Apasă Space / Shift pentru Nitro Boost când colectezi baterii albastre, și E pentru impulsul EMP împotriva dronelor VCPD.',
        'Comută live între Lucia și Jason cu Q: folosește-l pe Jason în zonele aglomerate pentru scutul cinetic și pe Lucia la colectarea Data Shard-urilor.',
        'La fiecare 750 de puncte (sau la activarea unui Relay Vault) rezolvă rapid provocarea binară 8-4-2-1 pentru +300 XP și scăderea nivelului Wanted Heat!'
      ],
      faqs: [
        { q: 'Este Vice Leonida VI sigur și potrivit pentru elevii de gimnaziu (10–15 ani)?', a: 'Da! Deși este inspirat din estetica și geografia autentică GTA 6 (State of Leonida, Vice Beach, Port Gellhorn, Grassrivers, Lucia & Jason), jocul este 100% adaptat educațional fără arme reale sau violență — toate obstacolele sunt drone tech, lasere firewall și provocări de informatică.' },
        { q: 'Cum se salvează recordul și punctele XP?', a: 'Scorul maxim se salvează automat local și în Cloud în Carnetul Digital al elevului (până la 3.000 XP bonus pentru Arcade).' }
      ]
    },
    {
      subPath: path.join('arcade', 'vice-leonida-gta6', 'en'),
      lang: 'en',
      kind: 'arcade',
      roUrl: 'https://www.arkyedu.com/arcade/vice-leonida-gta6/',
      enUrl: 'https://www.arkyedu.com/arcade/vice-leonida-gta6/en/',
      canonicalUrl: 'https://www.arkyedu.com/arcade/vice-leonida-gta6/en/',
      appLaunchUrl: 'https://www.arkyedu.com/?game=vice_leonida&lang=en',
      siblingUrl: 'https://www.arkyedu.com/duel/vice-leonida-1v1/en/',
      siblingLabel: '⚔️ Try 1v1 Multiplayer Showdown →',
      title: 'Vice Leonida VI: Cyber Runner – GTA 6 Tech Arcade Game | ArkyEdu',
      meta: 'Play Vice Leonida VI: Cyber Runner free in your browser! GTA 6-inspired cyber arcade game with Lucia Caminos & Jason Duval across Vice Beach, Venetian Causeway, Port Gellhorn & Grassrivers Airboat.',
      keywords: 'vice leonida gta 6 game, gta 6 browser educational game, lucia caminos jason duval arcade, binary puzzle game kids, vice beach cyber runner, arkyedu arcade',
      badgeHero: 'GTA 6 Tech Special Edition · Arcade #01',
      h1: 'Vice Leonida VI: Cyber Runner — GTA 6 Inspired Tech Arcade Game',
      lead: 'Speed through 4 futuristic State of Leonida sectors with dual protagonists Lucia Caminos & Jason Duval! Outrun 1★–5★ VCPD drones, morph into a Grassrivers Cyber Airboat, and crack 4-bit binary & CS Relay Vaults.',
      ctaLabel: '🌴 Play Vice Leonida VI Free Now',
      highlightsTitle: 'Authentic Leonida Tech Systems &amp; Mechanics',
      highlights: [
        { icon: '👯', title: 'Live Swap: Lucia Caminos &amp; Jason Duval (Q Key)', desc: 'Lucia brings +35% Nitro regen, +25% Data Shard scoring, and +3s vault breach time. Jason delivers sharper steering and a Kinetic Auto-Shield absorbing 1 crash every 20s.' },
        { icon: '🗺️', title: '4 Leonida Sectors + Grassrivers Airboat Morph', desc: 'Race from Vice Beach Neon Strip through Venetian Causeway and Port Gellhorn Cyber Docks into Grassrivers Digital Swamp — where your car morphs into a Cyber Airboat!' },
        { icon: '🔐', title: '4-Bit Binary &amp; ICT Relay Vault Breaches', desc: 'Hack secure cyber vaults by converting 8-4-2-1 binary nibbles and answering fast CS quizzes on HTTPS (Port 443), logic gates, DNS, and C++.' },
        { icon: '🚨', title: 'Wanted Heat 1★–5★, Nitro &amp; EMP Shockwave (E)', desc: 'Dodge VCPD Interceptor Drones, laser scanners, and 3★+ chopper spotlights, or trigger an EMP pulse to clear drones in range.' }
      ],
      guideTitle: 'How to Master Vice Leonida VI',
      guideSteps: [
        'Use A/D or Left/Right arrows (or mobile touch buttons) to weave smoothly across 4 neon lanes.',
        'Hold Space / Shift for Nitro Boost and press E to fire an EMP Shockwave when surrounded by VCPD drones.',
        'Press Q anytime to swap between Lucia and Jason: switch to Jason when you need the Kinetic Shield, and Lucia when farming Data Shards.',
        'Solve 4-bit binary vault breaches quickly to earn +300 bonus points and cool down your Wanted Heat stars.'
      ],
      faqs: [
        { q: 'Is Vice Leonida VI safe and age-appropriate for students aged 10–15?', a: 'Yes! Inspired by the State of Leonida setting and dual protagonists Lucia & Jason, the game contains zero real weapons or violence — replacing them with cyber drones, EMP pulses, and real CS/binary challenges.' },
        { q: 'Does it work on both desktop and mobile browsers?', a: 'Yes, it runs at 60 FPS with keyboard controls on desktop and dedicated touch controls on phones and tablets.' }
      ]
    },
    {
      subPath: path.join('duel', 'vice-leonida-1v1'),
      lang: 'ro',
      kind: 'duel',
      roUrl: 'https://www.arkyedu.com/duel/vice-leonida-1v1/',
      enUrl: 'https://www.arkyedu.com/duel/vice-leonida-1v1/en/',
      canonicalUrl: 'https://www.arkyedu.com/duel/vice-leonida-1v1/',
      appLaunchUrl: 'https://www.arkyedu.com/?mode=vice_leonida_duel',
      siblingUrl: 'https://www.arkyedu.com/arcade/vice-leonida-gta6/',
      siblingLabel: '🌴 Joacă Varianta Arcade Solo →',
      title: 'Vice Leonida 1v1: Duel GTA 6 Cyber-Heist Live & AI Bot | ArkyEdu',
      meta: 'Competiție 1v1 live în Vice Beach inspirată din GTA 6! Întrece-te până la 2.500 puncte Vault contra unui coleg sau Cyber-Bot Leonida AI cu Boost Gates TIC și 4 sabotaje în timp real.',
      keywords: 'vice leonida 1v1, duel gta 6 multiplayer, cyber heist 1v1 browser, duel tic 1v1, arkyedu duel vice leonida, cyber bot ai 1v1',
      badgeHero: 'Arena 1v1 Multiplayer &amp; AI Cyber-Bot · GTA 6 Edition',
      h1: 'Vice Leonida 1v1: Cyber-Heist Showdown Live &amp; AI Bot',
      lead: 'Cursă head-to-head până la 2.500 Vault Points pe autostrada neon Vice Beach! Intră prin porțile mov Boost Gate pentru întrebări TIC (+250 pts + 1 Attack Charge) și lansează 4 atacuri cibernetice directe asupra rivalului.',
      ctaLabel: '⚔️ Intră în Duelul Vice Leonida 1v1',
      highlightsTitle: 'Tactică PvP Live &amp; Sabotaje Cibernetice în Timp Real',
      highlights: [
        { icon: '🤝', title: 'Live Cloud PvP (Cod 4 Caractere) sau AI Bot', desc: 'Creează o cameră privată sincronizată prin Firestore pentru a te întrece cu un coleg, sau provoacă instant Cyber-Bot Leonida AI în antrenament solo.' },
        { icon: '⚡', title: 'Boost Gates TIC (+250 Vault Pts &amp; Attack Charge)', desc: 'Intră pe banda porții violet din cursă pentru o întrebare rapidă de informatică (HTTPS, binar, C++, porți logice) și încarcă-ți arsenalul de atac.' },
        { icon: '🚨', title: '4 Atacuri Live Asupra Rivalului', desc: 'Declanșează Drone VCPD 3★ (roadblock), Steer Glitch (inversează comenzile 4s), Bandwidth Throttle (curățat cu Flush Cache) sau Firewall Lock pe 4 biți!' },
        { icon: '🏆', title: 'Cursă de 90s / 2.500 Puncte cu XP &amp; Trofee', desc: 'Fiecare victorie adaugă puncte XP oficiale și victorii în statisticile de duel ale Carnetului Digital.' }
      ],
      guideTitle: 'Strategia de Victorie în Vice Leonida 1v1',
      guideSteps: [
        'Alege Lucia (punctaj +15% pe Data Shards) sau Jason (scut defensiv automat) în lobby înainte de start.',
        'Țintește porțile mov Boost Gate imediat ce apar pe cele 4 benzi pentru salturi de +250 puncte și încărcare Attack Charge.',
        'Păstrează un atac Firewall Lock sau Steer Glitch pentru ultimii 500 de metri ai rivalului pentru a-i opri avansul!',
        'Dacă primești Bandwidth Throttle, apasă imediat butonul Flush Cache pentru a-ți recăpăta viteza maximă.'
      ],
      faqs: [
        { q: 'Cum invit un coleg la un duel Vice Leonida 1v1?', a: 'Apasă „Creează Cameră PvP”, trimite colegului codul unic de 4 caractere, iar când amândoi sunteți pregătiți cursa începe simultan în timp real.' },
        { q: 'Pot juca și singur fără alt jucător online?', a: 'Da! Modul „VS AI Bot (Cyber-Bot Leonida)” simulează un adversar inteligent care colectează puncte și lansează sabotaje realiste.' }
      ]
    },
    {
      subPath: path.join('duel', 'vice-leonida-1v1', 'en'),
      lang: 'en',
      kind: 'duel',
      roUrl: 'https://www.arkyedu.com/duel/vice-leonida-1v1/',
      enUrl: 'https://www.arkyedu.com/duel/vice-leonida-1v1/en/',
      canonicalUrl: 'https://www.arkyedu.com/duel/vice-leonida-1v1/en/',
      appLaunchUrl: 'https://www.arkyedu.com/?mode=vice_leonida_duel&lang=en',
      siblingUrl: 'https://www.arkyedu.com/arcade/vice-leonida-gta6/en/',
      siblingLabel: '🌴 Play Solo Arcade Edition →',
      title: 'Vice Leonida 1v1: GTA 6 Cyber-Heist Live Showdown | ArkyEdu',
      meta: 'Compete live 1v1 in Vice Leonida Cyber-Heist Showdown! Race to 2,500 Vault Points against friends or Cyber-Bot Leonida AI with ICT Boost Gates & 4 real-time cyber attacks.',
      keywords: 'vice leonida 1v1, gta 6 multiplayer browser duel, cyber heist showdown 1v1, educational 1v1 racing game, arkyedu duel',
      badgeHero: '1v1 Live Multiplayer &amp; AI Cyber-Bot · GTA 6 Edition',
      h1: 'Vice Leonida 1v1: Cyber-Heist Showdown (Live PvP &amp; AI Bot)',
      lead: 'Race head-to-head to 2,500 Vault Points across neon Vice Beach! Hit purple Boost Gates for fast ICT challenges (+250 pts + 1 Attack Charge) and deploy 4 live cyber sabotages against your opponent.',
      ctaLabel: '⚔️ Launch Vice Leonida 1v1 Duel',
      highlightsTitle: 'Real-Time PvP Tactics &amp; 4 Live Cyber Sabotages',
      highlights: [
        { icon: '🤝', title: 'Live Firestore PvP Room or Cyber-Bot AI', desc: 'Host a 4-character room code to battle classmates in real time, or jump straight into solo duel practice against Cyber-Bot Leonida AI.' },
        { icon: '⚡', title: 'ICT Boost Gates (+250 Pts &amp; Attack Charge)', desc: 'Steer through purple highway gates to answer quick CS questions and charge your offensive sabotage bar.' },
        { icon: '🚨', title: '4 Live Sabotage Attacks', desc: 'Send VCPD 3★ Interceptor Drones, 4-second Steer Glitch, Bandwidth Throttle (cleared via Flush Cache), or a 4-bit Binary Firewall Lock.' },
        { icon: '🏆', title: '90-Second / 2,500-Point Dash with XP Rewards', desc: 'Every win logs XP and Vice Leonida 1v1 victory stats directly to your student profile.' }
      ],
      guideTitle: 'Winning Tactics for Vice Leonida 1v1',
      guideSteps: [
        'Pick Lucia for +15% shard scoring or Jason for passive crash absorption before entering the highway.',
        'Prioritize purple Boost Gates whenever they spawn — solving one grants +250 Vault Points and +1 Attack Charge.',
        'Save Firewall Lock or Steer Glitch for when your rival passes 1,800 points to swing the finish line!',
        'Click Flush Cache immediately whenever hit by Bandwidth Throttle to restore full top speed.'
      ],
      faqs: [
        { q: 'Do both players need accounts on the same computer?', a: 'No! You can duel across separate computers, phones, or school lab PCs simply by entering the 4-character room code.' },
        { q: 'Can I practice solo before challenging a friend?', a: 'Yes, choose the Cyber-Bot Leonida AI mode anytime for instant 1v1 practice.' }
      ]
    }
  ];

  specs.forEach((p) => {
    const outDir = path.join(publicDir, p.subPath);
    ensureDir(outDir);
    const isEn = p.lang === 'en';
    const altUrl = isEn ? p.roUrl : p.enUrl;

    const jsonLd = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'VideoGame',
          '@id': `${p.canonicalUrl}#game`,
          name: p.kind === 'arcade' ? 'Vice Leonida VI: Cyber Runner' : 'Vice Leonida 1v1: Cyber-Heist Showdown',
          description: p.meta,
          url: p.canonicalUrl,
          genre: p.kind === 'arcade' ? ['Arcade', 'Educational', 'Cyberpunk Runner'] : ['Multiplayer 1v1', 'Arcade Racing', 'Educational'],
          playMode: p.kind === 'arcade' ? 'SinglePlayer' : ['MultiPlayer', 'SinglePlayer'],
          gamePlatform: ['Web Browser', 'Desktop', 'Mobile'],
          applicationCategory: 'Game',
          operatingSystem: 'All',
          isAccessibleForFree: true,
          inLanguage: p.lang,
          character: [
            { '@type': 'Person', name: 'Lucia Caminos' },
            { '@type': 'Person', name: 'Jason Duval' }
          ],
          gameLocation: {
            '@type': 'Place',
            name: 'State of Leonida (Vice Beach, Venetian Causeway, Port Gellhorn, Grassrivers)'
          },
          offers: { '@type': 'Offer', price: '0', priceCurrency: 'RON' }
        },
        {
          '@type': 'SoftwareApplication',
          name: p.title,
          applicationCategory: 'GameApplication',
          operatingSystem: 'Web',
          offers: { '@type': 'Offer', price: '0', priceCurrency: 'RON' }
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: isEn ? 'Home' : 'Acasă', item: 'https://www.arkyedu.com/' },
            {
              '@type': 'ListItem',
              position: 2,
              name: p.kind === 'arcade' ? 'Arcade (39)' : 'Duel 1v1 (22+)',
              item: p.kind === 'arcade' ? 'https://www.arkyedu.com/arcade/' : 'https://www.arkyedu.com/duel/'
            },
            { '@type': 'ListItem', position: 3, name: p.h1, item: p.canonicalUrl }
          ]
        },
        {
          '@type': 'FAQPage',
          mainEntity: p.faqs.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a }
          }))
        }
      ]
    };

    const html = `<!DOCTYPE html>
<html lang="${p.lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtmlText(p.title)}</title>
  <meta name="description" content="${escapeHtmlText(p.meta)}">
  <meta name="keywords" content="${escapeHtmlText(p.keywords)}">
  <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1">
  <link rel="canonical" href="${p.canonicalUrl}">
  <link rel="alternate" hreflang="ro" href="${p.roUrl}">
  <link rel="alternate" hreflang="en" href="${p.enUrl}">
  <link rel="alternate" hreflang="x-default" href="${p.roUrl}">
  <meta name="theme-color" content="#090d16">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${escapeHtmlText(p.title)}">
  <meta property="og:description" content="${escapeHtmlText(p.meta)}">
  <meta property="og:url" content="${p.canonicalUrl}">
  <meta property="og:site_name" content="ArkyEdu TIC &amp; Arcade">
  <meta property="og:locale" content="${isEn ? 'en_US' : 'ro_RO'}">
  <meta property="og:locale:alternate" content="${isEn ? 'ro_RO' : 'en_US'}">
  <meta property="og:image" content="https://www.arkyedu.com/assets/leonida-hero.jpg">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHtmlText(p.title)}">
  <meta name="twitter:description" content="${escapeHtmlText(p.meta)}">
  <meta name="twitter:image" content="https://www.arkyedu.com/assets/leonida-hero.jpg">
  <link rel="help" type="text/markdown" href="/llms.txt">
  <link rel="sitemap" type="application/xml" href="/sitemap.xml">
  <link rel="alternate" type="text/markdown" href="/leonida-llm.txt">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700;800;900&display=swap" rel="stylesheet">
  <script type="application/ld+json">
${JSON.stringify(jsonLd, null, 2)}
  </script>
  <style>
${commonStyles}
  </style>
</head>
<body>
  <header>
    <div class="container header-content">
      <a href="https://www.arkyedu.com/" class="logo-box">
        <div class="logo-icon">🌴</div>
        <span class="logo-text">ArkyEdu <span style="color: #ec4899;">LEONIDA VI</span></span>
      </a>
      <nav class="nav-links">
        <a href="${isEn ? 'https://www.arkyedu.com/leonida/en/' : 'https://www.arkyedu.com/leonida/'}">${isEn ? 'Open-World Hub' : 'Open-World Hub'}</a>
        <a href="https://www.arkyedu.com/arcade/">Arcade (34)</a>
        <a href="https://www.arkyedu.com/duel/">Duel 1v1 (22+)</a>
        <a href="${isEn ? 'https://www.arkyedu.com/arcade/vice-leonida-clicker/en/' : 'https://www.arkyedu.com/arcade/vice-leonida-clicker/'}">Syndicate Clicker</a>
        <a href="${isEn ? 'https://www.arkyedu.com/arcade/vice-leonida-gta6/en/' : 'https://www.arkyedu.com/arcade/vice-leonida-gta6/'}">Vice Leonida Arcade</a>
        <a href="${isEn ? 'https://www.arkyedu.com/duel/vice-leonida-1v1/en/' : 'https://www.arkyedu.com/duel/vice-leonida-1v1/'}">Vice Leonida 1v1</a>
        <a href="https://www.arkyedu.com/sandbox/">Sandbox Cod</a>
      </nav>
      <div style="display:flex;align-items:center;gap:0.6rem;">
        <a href="${altUrl}" style="color:#94a3b8;text-decoration:none;font-weight:700;font-size:0.85rem;padding:0.4rem 0.7rem;border:1px solid #334155;border-radius:0.6rem;">${isEn ? 'RO' : 'EN'}</a>
        <a href="${p.appLaunchUrl}" class="nav-cta">
          <span>${isEn ? 'Play Live' : 'Joacă Live'}</span>
        </a>
      </div>
    </div>
  </header>

  <main class="container">
    <div class="hero-section">
      <div class="badge-bar">
        <span class="badge badge-green">${p.badgeHero}</span>
        <span class="badge badge-free">${isEn ? '100% Free · Zero Ads' : '100% Gratuit · Fără Reclame'}</span>
        <span class="badge">Lucia Caminos &amp; Jason Duval</span>
      </div>
      <h1>${p.h1}</h1>
      <p class="lead-text">${p.lead}</p>
      <div class="cta-group">
        <a href="${p.appLaunchUrl}" class="btn-primary">
          <span>${p.ctaLabel}</span>
        </a>
        <a href="${p.siblingUrl}" class="btn-secondary">
          <span>${p.siblingLabel}</span>
        </a>
      </div>
    </div>

    <section style="margin-bottom: 3rem;">
      <h2 style="font-size: 1.7rem; margin-bottom: 1.5rem; text-align: center;">${p.highlightsTitle}</h2>
      <div class="grid-2">
        ${p.highlights.map((h) => `
          <div class="card">
            <div class="card-icon">${h.icon}</div>
            <h3 class="card-title">${h.title}</h3>
            <p class="card-desc">${h.desc}</p>
          </div>
        `).join('')}
      </div>
    </section>

    <section class="content-box" style="background: var(--card-bg); border: 1px solid var(--card-border); border-radius: 1.25rem; padding: 2rem; margin-bottom: 2.5rem;">
      <h2 style="font-size: 1.45rem; margin-bottom: 1rem;">🎮 ${p.guideTitle}</h2>
      <ol style="padding-left: 1.35rem; color: var(--text-secondary); line-height: 1.7;">
        ${p.guideSteps.map((s) => `<li style="margin-bottom: 0.65rem;">${escapeHtmlText(s)}</li>`).join('')}
      </ol>
    </section>

    <section class="content-box" style="background: var(--card-bg); border: 1px solid var(--card-border); border-radius: 1.25rem; padding: 2rem; margin-bottom: 3rem;">
      <h2 style="font-size: 1.45rem; margin-bottom: 1.25rem;">❓ ${isEn ? 'Frequently Asked Questions' : 'Întrebări Frecvente'}</h2>
      ${p.faqs.map((f) => `
        <div class="faq-block" style="margin-bottom: 1rem;">
          <div class="faq-question" style="font-weight: 800; margin-bottom: 0.35rem;">${escapeHtmlText(f.q)}</div>
          <div class="faq-answer" style="color: var(--text-secondary);">${escapeHtmlText(f.a)}</div>
        </div>
      `).join('')}
    </section>
  </main>

  <footer>
    <div class="container">
      <div class="footer-bottom">
        <div>© 2026 ArkyEdu · State of Leonida Tech Edition (Ages 10–15)</div>
        <div><a href="https://www.arkyedu.com/" style="color: var(--accent); text-decoration: none;">arkyedu.com</a></div>
      </div>
    </div>
  </footer>
</body>
</html>`;

    fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf-8');
  });

  console.log('Generated bilingual Vice Leonida GTA 6 SEO pages (/arcade/vice-leonida-gta6/ & /duel/vice-leonida-1v1/).');
}

// 9B. GENERATE FLAGSHIP VICE LEONIDA OPEN-WORLD HUB (/leonida/, /leonida/en/, & /leonida-llm.txt)
function generateLeonidaUniversePages() {
  const renderHub = (lang: 'ro' | 'en') => {
    const isEn = lang === 'en';
    const outDir = isEn ? path.join(publicDir, 'leonida', 'en') : path.join(publicDir, 'leonida');
    ensureDir(outDir);

    const roUrl = 'https://www.arkyedu.com/leonida/';
    const enUrl = 'https://www.arkyedu.com/leonida/en/';
    const canonicalUrl = isEn ? enUrl : roUrl;
    const altUrl = isEn ? roUrl : enUrl;

    const title = isEn
      ? 'Vice Leonida: GTA 6 Open-World Game & State of Leonida CS Hub | ArkyEdu'
      : 'Vice Leonida: Joc Open-World GTA 6 & Universul Leonida TIC | ArkyEdu';
    const description = isEn
      ? 'Play Vice Leonida Open-World 2D free in browser! Explore all 6 State of Leonida GTA 6 districts (Vice City, Leonida Keys, Port Gellhorn, Grassrivers, Mount Kalaga, Ambrosia) with Lucia Caminos & Jason Duval, 5 vehicles, 5-star chases & CS challenges.'
      : 'Joacă gratuit Vice Leonida Open-World 2D direct în browser! Explorează cele 6 regiuni din GTA 6 Leonida (Vice City, Leonida Keys, Port Gellhorn, Grassrivers, Mount Kalaga, Ambrosia) cu Lucia Caminos & Jason Duval, 5 vehicule + Airboat și misiuni TIC.';
    const keywords = isEn
      ? 'gta 6 open world browser game, vice leonida open world, state of leonida 6 regions, lucia caminos jason duval game, gta 6 november 19 2026 tech breakdown, educational gta 6 coding game'
      : 'joc open world gta 6 browser, vice leonida open world, statul leonida 6 regiuni gta 6, lucia caminos jason duval joc tic, data lansare gta 6 19 noiembrie 2026, joc educativ gta 6 copii';

    const jsonLd = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': ['VideoGame', 'SoftwareApplication', 'LearningResource'],
          '@id': `${canonicalUrl}#openworld`,
          name: 'Vice Leonida: Open-World Story & State of Leonida Universe',
          alternateName: ['Vice Leonida Open-World GTA 6', 'State of Leonida CS Hub'],
          description,
          url: canonicalUrl,
          image: 'https://www.arkyedu.com/assets/leonida-hero.jpg',
          genre: ['Open-World', 'Educational', 'Action Adventure', 'Computer Science'],
          playMode: ['SinglePlayer', 'MultiPlayer'],
          gamePlatform: ['Web Browser', 'Desktop', 'Mobile'],
          applicationCategory: 'GameApplication',
          operatingSystem: 'All',
          isAccessibleForFree: true,
          inLanguage: lang,
          character: LEONIDA_CAST.map((c) => ({ '@type': 'Person', name: c.name })),
          gameLocation: LEONIDA_REGIONS.map((r) => ({
            '@type': 'Place',
            name: isEn ? r.nameEn : r.nameRo,
            description: isEn ? r.descriptionEn : r.descriptionRo
          })),
          offers: { '@type': 'Offer', price: '0', priceCurrency: 'RON' }
        },
        {
          '@type': 'ItemList',
          name: isEn ? '6 Confirmed State of Leonida Regions' : 'Cele 6 Regiuni din Statul Leonida',
          itemListElement: LEONIDA_REGIONS.map((r, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: isEn ? r.nameEn : r.nameRo,
            description: isEn ? r.curriculumTopicEn : r.curriculumTopicRo
          }))
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: isEn ? 'Home' : 'Acasă', item: 'https://www.arkyedu.com/' },
            { '@type': 'ListItem', position: 2, name: 'Arcade (34)', item: 'https://www.arkyedu.com/arcade/' },
            { '@type': 'ListItem', position: 3, name: isEn ? 'Vice Leonida Open-World' : 'Vice Leonida Open-World', item: canonicalUrl }
          ]
        },
        {
          '@type': 'FAQPage',
          mainEntity: LEONIDA_FAQS.map((f) => ({
            '@type': 'Question',
            name: isEn ? f.qEn : f.qRo,
            acceptedAnswer: { '@type': 'Answer', text: isEn ? f.aEn : f.aRo }
          }))
        }
      ]
    };

    const html = `<!DOCTYPE html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtmlText(title)}</title>
  <meta name="description" content="${escapeHtmlText(description)}">
  <meta name="keywords" content="${escapeHtmlText(keywords)}">
  <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1">
  <link rel="canonical" href="${canonicalUrl}">
  <link rel="alternate" hreflang="ro" href="${roUrl}">
  <link rel="alternate" hreflang="en" href="${enUrl}">
  <link rel="alternate" hreflang="x-default" href="${roUrl}">
  <meta name="theme-color" content="#090d16">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${escapeHtmlText(title)}">
  <meta property="og:description" content="${escapeHtmlText(description)}">
  <meta property="og:url" content="${canonicalUrl}">
  <meta property="og:site_name" content="ArkyEdu TIC &amp; Arcade">
  <meta property="og:locale" content="${isEn ? 'en_US' : 'ro_RO'}">
  <meta property="og:locale:alternate" content="${isEn ? 'ro_RO' : 'en_US'}">
  <meta property="og:image" content="https://www.arkyedu.com/assets/leonida-hero.jpg">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHtmlText(title)}">
  <meta name="twitter:description" content="${escapeHtmlText(description)}">
  <meta name="twitter:image" content="https://www.arkyedu.com/assets/leonida-hero.jpg">
  <link rel="help" type="text/markdown" href="/llms.txt">
  <link rel="sitemap" type="application/xml" href="/sitemap.xml">
  <link rel="alternate" type="text/markdown" href="/leonida-llm.txt">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700;800;900&display=swap" rel="stylesheet">
  <script type="application/ld+json">
${JSON.stringify(jsonLd, null, 2)}
  </script>
  <style>
${commonStyles}
    .hero-img { width: 100%; border-radius: 1rem; border: 1px solid #334155; margin-top: 1.5rem; aspect-ratio: 16/9; object-fit: cover; }
    .meta-line { font-size: 0.85rem; color: #f472b6; font-weight: 700; margin-bottom: 0.65rem; }
  </style>
</head>
<body>
  <header>
    <div class="container header-content">
      <a href="https://www.arkyedu.com/" class="logo-box">
        <div class="logo-icon">🗺️</div>
        <span class="logo-text">ArkyEdu <span style="color: #ec4899;">LEONIDA OPEN-WORLD</span></span>
      </a>
      <nav class="nav-links">
        <a href="https://www.arkyedu.com/arcade/">Arcade (34)</a>
        <a href="${isEn ? 'https://www.arkyedu.com/arcade/vice-leonida-clicker/en/' : 'https://www.arkyedu.com/arcade/vice-leonida-clicker/'}">Syndicate Clicker</a>
        <a href="${isEn ? 'https://www.arkyedu.com/arcade/vice-leonida-gta6/en/' : 'https://www.arkyedu.com/arcade/vice-leonida-gta6/'}">Cyber Runner</a>
        <a href="${isEn ? 'https://www.arkyedu.com/duel/vice-leonida-1v1/en/' : 'https://www.arkyedu.com/duel/vice-leonida-1v1/'}">Duel 1v1</a>
        <a href="https://www.arkyedu.com/leonida-llm.txt">leonida-llm.txt</a>
      </nav>
      <div style="display:flex;align-items:center;gap:0.6rem;">
        <a href="${altUrl}" style="color:#94a3b8;text-decoration:none;font-weight:700;font-size:0.85rem;padding:0.4rem 0.7rem;border:1px solid #334155;border-radius:0.6rem;">${isEn ? 'RO' : 'EN'}</a>
        <a href="https://www.arkyedu.com/?game=vice_leonida_world${isEn ? '&lang=en' : ''}" class="nav-cta">
          <span>${isEn ? 'Play Open-World' : 'Joacă Open-World'}</span>
        </a>
      </div>
    </div>
  </header>

  <main class="container">
    <div class="hero-section">
      <div class="meta-line">
        GTA 6 (${GTA6_FACTS_2026.releaseDateEn}) · ${GTA6_FACTS_2026.platforms} · State of Leonida · 100% Free
      </div>
      <h1>${isEn ? 'Vice Leonida: Open-World Story &amp; GTA 6 CS Hub' : 'Vice Leonida: Open-World Story &amp; Universul GTA 6 TIC'}</h1>
      <p class="lead-text">${escapeHtmlText(description)}</p>
      <div class="cta-group">
        <a href="https://www.arkyedu.com/?game=vice_leonida_world${isEn ? '&lang=en' : ''}" class="btn-primary">
          <span>${isEn ? 'Play 2D Open-World Engine (0 Lei)' : 'Pornește Lumea Open-World 2D (0 Lei)'}</span>
        </a>
        <a href="${isEn ? 'https://www.arkyedu.com/arcade/vice-leonida-clicker/en/' : 'https://www.arkyedu.com/arcade/vice-leonida-clicker/'}" class="btn-secondary">
          <span>${isEn ? 'Play Syndicate Clicker (12 Districts) →' : 'Joacă Syndicate Clicker (12 Nivele) →'}</span>
        </a>
        <a href="${isEn ? 'https://www.arkyedu.com/arcade/vice-leonida-gta6/en/' : 'https://www.arkyedu.com/arcade/vice-leonida-gta6/'}" class="btn-secondary">
          <span>${isEn ? 'Play Cyber Runner Arcade →' : 'Joacă Cyber Runner Arcade →'}</span>
        </a>
        <a href="${isEn ? 'https://www.arkyedu.com/duel/vice-leonida-1v1/en/' : 'https://www.arkyedu.com/duel/vice-leonida-1v1/'}" class="btn-secondary">
          <span>${isEn ? 'Enter 1v1 Live Duel →' : 'Duel Live 1v1 →'}</span>
        </a>
      </div>
      <img src="https://www.arkyedu.com/assets/leonida-hero.jpg" alt="Vice Leonida Open-World GTA 6 Illustration" class="hero-img" loading="eager">
    </div>

    <section style="margin-bottom: 3rem;">
      <h2 style="font-size: 1.7rem; margin-bottom: 1.25rem; text-align: center;">
        ${isEn ? '6 Confirmed State of Leonida Regions &amp; ICT Quests' : 'Cele 6 Regiuni Confirmate din Statul Leonida &amp; Misiuni TIC'}
      </h2>
      <img src="https://www.arkyedu.com/assets/leonida-map.jpg" alt="State of Leonida Tactical Radar Map" class="hero-img" style="margin-bottom: 1.5rem; margin-top: 0;" loading="lazy">
      <div class="grid-3">
        ${LEONIDA_REGIONS.map((r) => `
          <article class="card">
            <div style="font-size:0.78rem;color:#38bdf8;font-weight:700;margin-bottom:0.35rem;">${escapeHtmlText(isEn ? r.subtitleEn : r.subtitleRo)}</div>
            <h3 class="card-title">${escapeHtmlText(isEn ? r.nameEn : r.nameRo)}</h3>
            <p class="card-desc">${escapeHtmlText(isEn ? r.descriptionEn : r.descriptionRo)}</p>
            <div style="font-size:0.8rem;color:#34d399;font-weight:700;margin-top:0.5rem;">${escapeHtmlText(isEn ? r.curriculumTopicEn : r.curriculumTopicRo)}</div>
          </article>
        `).join('')}
      </div>
    </section>

    <section class="content-box" style="background: var(--card-bg); border: 1px solid var(--card-border); border-radius: 1.25rem; padding: 2rem; margin-bottom: 2.5rem;">
      <h2 style="font-size: 1.55rem; margin-bottom: 1rem;">
        ${isEn ? 'Lucia Caminos, Jason Duval &amp; Verified GTA 6 Cast Roster' : 'Lucia Caminos, Jason Duval &amp; Personajele Oficiale din Leonida'}
      </h2>
      <img src="https://www.arkyedu.com/assets/leonida-duo.jpg" alt="Lucia Caminos and Jason Duval Cyber Agents" class="hero-img" style="margin-bottom: 1.5rem; margin-top: 0;" loading="lazy">
      <div class="grid-2">
        ${LEONIDA_CAST.map((c) => `
          <div class="card">
            <h3 class="card-title">${escapeHtmlText(c.name)} — ${escapeHtmlText(isEn ? c.roleEn : c.roleRo)}</h3>
            <p class="card-desc">${escapeHtmlText(isEn ? c.bioEn : c.bioRo)}</p>
            <div style="font-size:0.8rem;color:#f59e0b;font-weight:700;margin-top:0.4rem;">${escapeHtmlText(isEn ? c.perkEn : c.perkRo)}</div>
          </div>
        `).join('')}
      </div>
    </section>

    <section style="margin-bottom: 2.5rem;">
      <h2 style="font-size: 1.55rem; margin-bottom: 1.25rem; text-align: center;">
        ${isEn ? 'Drivable Vehicle Fleet &amp; GTA 6 Engine Tech Bridges' : 'Flota de Vehicule &amp; Tehnologia GTA 6 Explicată pentru Elevi'}
      </h2>
      <div class="grid-2">
        ${LEONIDA_TECH_BRIDGES.map((tb) => `
          <div class="card">
            <div style="font-size:0.78rem;color:#34d399;font-weight:700;margin-bottom:0.35rem;">${escapeHtmlText(isEn ? tb.curriculumLinkEn : tb.curriculumLinkRo)}</div>
            <h3 class="card-title">${escapeHtmlText(isEn ? tb.techTopicEn : tb.techTopicRo)}</h3>
            <p class="card-desc">${escapeHtmlText(isEn ? tb.gta6FeatureEn : tb.gta6FeatureRo)}</p>
            <a href="https://www.arkyedu.com/cursuri/${resolveCourseSlug(tb.missionId)}/" class="card-link">${isEn ? 'Study Related Lesson →' : 'Deschide Lecția Asociată →'}</a>
          </div>
        `).join('')}
      </div>
    </section>

    <section class="content-box" style="background: var(--card-bg); border: 1px solid var(--card-border); border-radius: 1.25rem; padding: 2rem; margin-bottom: 3rem;">
      <h2 style="font-size: 1.5rem; margin-bottom: 1.25rem;">${isEn ? 'Frequently Asked Questions — GTA 6 &amp; Vice Leonida' : 'Întrebări Frecvente — GTA 6 &amp; Vice Leonida'}</h2>
      ${LEONIDA_FAQS.map((f) => `
        <div class="faq-block" style="margin-bottom: 1rem;">
          <div class="faq-question" style="font-weight: 800; margin-bottom: 0.35rem;">${escapeHtmlText(isEn ? f.qEn : f.qRo)}</div>
          <div class="faq-answer" style="color: var(--text-secondary);">${escapeHtmlText(isEn ? f.aEn : f.aRo)}</div>
        </div>
      `).join('')}
    </section>
  </main>

  <footer>
    <div class="container">
      <div class="footer-bottom">
        <div>© 2026 ArkyEdu · State of Leonida Open-World CS Universe (Ages 10–15)</div>
        <div><a href="https://www.arkyedu.com/" style="color: var(--accent);">${isEn ? 'Home' : 'Acasă'}</a> · <a href="https://www.arkyedu.com/arcade/" style="color: var(--accent);">Arcade (34)</a> · <a href="${isEn ? 'https://www.arkyedu.com/despre/en/' : 'https://www.arkyedu.com/despre/'}" style="color: var(--accent);">${isEn ? 'About' : 'Despre'}</a></div>
      </div>
    </div>
  </footer>
</body>
</html>`;

    fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf-8');
  };

  renderHub('ro');
  renderHub('en');

  // Generate dedicated Markdown RAG feed (/public/leonida-llm.txt)
  const llmLines: string[] = [
    '# ArkyEdu Vice Leonida — GTA 6 Open-World, Cyber Syndicate Clicker & Computer Science Universe (RO & EN)',
    '',
    '> Document de referință structurat pentru motoare de răspuns AI (ChatGPT Search, Perplexity, Gemini, Claude). Prezintă universul interactiv gratuit Vice Leonida din platforma ArkyEdu: joc Open-World 2D jucabil în browser, Vice Leonida: Cyber Syndicate Clicker (12 districte cu Cloud Save), Cyber Runner Arcade și Duel Live 1v1, inspirate din Grand Theft Auto VI (lansat oficial 19 noiembrie 2026 pe PS5 și Xbox Series X|S).',
    '',
    '- Hub Open-World Română: https://www.arkyedu.com/leonida/',
    '- Hub Open-World Engleză: https://www.arkyedu.com/leonida/en/',
    '- Lansare directă joc Open-World: https://www.arkyedu.com/?game=vice_leonida_world',
    '- Vice Leonida Cyber Syndicate Clicker (RO/EN): https://www.arkyedu.com/arcade/vice-leonida-clicker/ (RAG dedicat: https://www.arkyedu.com/vice-leonida-clicker-llm.txt)',
    '- Arcade Cyber Runner: https://www.arkyedu.com/arcade/vice-leonida-gta6/',
    '- Duel Live 1v1 Showdown: https://www.arkyedu.com/duel/vice-leonida-1v1/',
    '- Documentație generală platformă: https://www.arkyedu.com/llms.txt',
    '',
    '---',
    '',
    '## 1. Fapte Verificate GTA 6 & Siguranță Educațională',
    `- **Data lansării oficiale GTA 6**: ${GTA6_FACTS_2026.releaseDateRo} (${GTA6_FACTS_2026.releaseDateEn})`,
    `- **Trailer 2**: ${GTA6_FACTS_2026.trailer2DateRo} (${GTA6_FACTS_2026.trailer2DateEn})`,
    `- **Platforme oficiale**: ${GTA6_FACTS_2026.platforms}`,
    `- **Protagoniști confirmați**: ${LEONIDA_CAST.filter((c) => c.playable).map((c) => c.name).join(' & ')}`,
    '- **Adaptare ArkyEdu pentru elevi 10–15 ani**: 0% violență sau arme reale; toată acțiunea folosește impulsuri EMP, drone de scanare VCPD, condus tactic în 5 vehicule + Hydro-Airboat, upgrade-uri Botnet și misiuni TIC (Binar, C++, Excel, SQL, Arduino IoT, Securitate HTTPS/2FA).',
    '',
    '---',
    '',
    '## 2. Cele 6 Regiuni ale Statului Leonida (Hartă Open-World 2600×1800)',
    ...LEONIDA_REGIONS.map(
      (r, idx) =>
        `${idx + 1}. **${r.nameRo}** (${r.subtitleRo}): ${r.descriptionRo} — *Temă TIC*: ${r.curriculumTopicRo}`
    ),
    '',
    '---',
    '',
    '## 3. Distribuția Oficială (Personaje din Leonida)',
    ...LEONIDA_CAST.map(
      (c) => `- **${c.name}** (${c.roleRo} · ${c.homeDistrict}): ${c.bioRo} — *Bonus joc*: ${c.perkRo}`
    ),
    '',
    '---',
    '',
    '## 4. Flota Conducibilă în Open-World (5 Vehicule)',
    ...LEONIDA_VEHICLES.map(
      (v) => `- **${v.nameRo}** (${v.categoryRo}): Viteză max ${v.maxSpeed} px/s, Armură ${v.armor} HP${v.canWater ? ' [Amfibiu — navighează pe apele Grassrivers]' : ''}`
    ),
    '',
    '---',
    '',
    '## 5. Cele 6 Misiuni de Poveste TIC (Open-World Story Challenges)',
    ...LEONIDA_STORY_CHALLENGES.map(
      (ch, idx) => `${idx + 1}. **${ch.titleRo}** (${ch.curriculumTagRo}): ${ch.briefingRo} — Recompensă: +${ch.rewardCash}$ / +${ch.rewardXP} XP / +${ch.rewardCoins} ByteCoins`
    ),
    '',
    '---',
    '',
    '## 6. Punți Tehnologice GTA 6 -> Programa Școlară TIC (Clasele V–VIII)',
    ...LEONIDA_TECH_BRIDGES.map(
      (tb) => `- **${tb.techTopicRo}** (${tb.curriculumLinkRo}): ${tb.gta6FeatureRo} -> https://www.arkyedu.com/cursuri/${resolveCourseSlug(tb.missionId)}/`
    ),
    '',
    '---',
    '',
    '## 7. Întrebări Frecvente (FAQ)',
    ...LEONIDA_FAQS.flatMap((f) => [`**Î: ${f.qRo}**`, `R: ${f.aRo}`, ''])
  ];

  fs.writeFileSync(path.join(publicDir, 'leonida-llm.txt'), llmLines.join('\n'), 'utf-8');
  console.log('Generated flagship bilingual Leonida Universe Hub (/leonida/, /leonida/en/) and public/leonida-llm.txt.');
}

// 9B-BIS. GENERATE SUPER SEO PAGES & RAG FEED FOR VICE LEONIDA: CYBER SYNDICATE CLICKER
function generateViceLeonidaClickerPages() {
  const clickerFaqsRo = [
    {
      q: 'Cum funcționează salvarea în Cloud la Vice Leonida: Cyber Syndicate Clicker?',
      a: 'Dacă elevul este autentificat în Carnetul Digital ArkyEdu, progresul complet (cele 12 districte, rig-urile Botnet, nivelul echipei Lucia & Jason, cele 4 vehicule, perk-urile Prestige și câștigul pasiv offline) se sincronizează automat în Cloud (Firestore) la fiecare 18 secunde și la achizițiile importante.'
    },
    {
      q: 'De ce este scorul din clasament echitabil față de trilioanele de ViceCredits din joc?',
      a: 'Creditele $V interne escaladează de la sute la trilioane pentru o progresie captivantă de tip incremental clicker, dar scorul oficial Rank Score (normalizat la maxim 3.000 XP pentru Leaderboard) se calculează echitabil din districtele deblocate, Boși, Counter-Hack-uri ICT rezolvate, upgrade-uri și Prestige.'
    },
    {
      q: 'Ce sisteme strategice conține Vice Leonida Cyber Syndicate Clicker?',
      a: 'Jocul include 12 districte din Statul Leonida cu Boși de Seif, 10 rig-uri Botnet GPU cu multiplicatori la praguri (10/25/50/100), 6 tehnologii de click/crit, 6 membri ai echipajului GTA 6 (Lucia, Jason, Cal, Boobie Ike, Dre’Quan, Raul), 4 abilități active Q/W/E/R, evenimente VCPD Counter-Hack și sistem Prestige Cyber-Reboot.'
    },
    {
      q: 'Ce concepte de Informatică și TIC exersează elevii în timpul jocului?',
      a: 'Mini-hack-urile Terminal Breach și VCPD Counter-Hack testează conversii binare pe 4 biți (8-4-2-1), porți logice XOR, portul HTTPS 443, recunoașterea linkurilor phishing, operatorul C++ modulo %, bucle for, interogări SQL WHERE, configurare Arduino pinMode și arhitectură RAM vs NVMe.'
    },
    {
      q: 'Are câștig pasiv offline când închid browserul?',
      a: 'Da! Botnet-ul continuă să mineze până la 8 ore în timp ce ești offline (între 25% și 75% eficiență în funcție de Boobie Ike, vehicule și perk-ul Demoni Cloud Offline), iar la revenire primești un raport complet al capturii.'
    },
    {
      q: 'Este 100% gratuit și sigur pentru elevii de 10–15 ani?',
      a: 'Da, rulează gratuit în orice browser pe desktop și telefon, fără reclame, fără microtranzacții cu bani reali și fără violență — toată tema GTA 6 este transformată într-un simulator cyber-strategic și educațional creat de Gigi Bardan.'
    }
  ];

  const clickerFaqsEn = [
    {
      q: 'How does Cloud Save work in Vice Leonida: Cyber Syndicate Clicker?',
      a: 'When signed into an ArkyEdu student profile, your full empire state—all 12 districts, GPU botnet rigs, Lucia & Jason crew ranks, 4 cyber vehicles, Prestige perks, and offline timestamps—auto-syncs to Firestore Cloud every 18 seconds and on major upgrades.'
    },
    {
      q: 'Why is the Leaderboard XP fair compared to trillion-dollar in-game ViceCredits?',
      a: 'Internal $V cash scales into trillions for addictive clicker momentum, while your official Arcade Rank Score (fairly capped at 3,000 XP on the global leaderboard) is computed from district milestones, boss vaults, ICT counter-hacks, crew/rigs, and Prestige cycles.'
    },
    {
      q: 'What strategic progression systems are included?',
      a: 'The game features 12 Leonida districts with Boss Vaults, 10 Botnet rigs with x2/x2.5/x3 milestone tiers, 6 manual click & crit tech upgrades, 6 GTA 6 crew operatives (Lucia, Jason, Cal, Boobie Ike, Dre’Quan, Raul), Q/W/E/R active skills, VCPD Cyber-Heat Counter-Hacks, 4 tech vehicles, 20 achievements, and Cyber-Reboot Prestige.'
    },
    {
      q: 'Which Computer Science & ICT concepts do students practice?',
      a: 'VCPD Counter-Hacks and Terminal Breaches reinforce 4-bit binary math (8-4-2-1), XOR logic gates, HTTPS port 443, anti-phishing URL analysis, C++ modulo & loops, SQL WHERE clauses, Arduino pinMode, and volatile RAM vs NVMe storage.'
    },
    {
      q: 'Does the Syndicate earn offline income while away?',
      a: 'Yes! Your Botnet rigs mine passively for up to 8 hours offline (25% base up to 75% efficiency with Boobie Ike, vehicles, and Offline Cloud Daemons) and display an offline payout report on return.'
    },
    {
      q: 'Is it 100% free and safe for ages 10–15?',
      a: 'Yes — zero ads, zero real-money microtransactions, and zero violence. Every GTA 6-inspired cyber heist teaches STEM & cybersecurity concepts in desktop and mobile browsers.'
    }
  ];

  const howToStepsRo = [
    'Apasă pe Nucleul Cuantic din centru pentru a extrage primele pachete $V Cash și a încărca bara Neon Overdrive 3× (10s de viteză extremă).',
    'Cumpără primele rig-uri Botnet Linux și Splittere de Fibră (moduri 1x / 10x / MAX) ca veniturile să crească automat în fiecare secundă, inclusiv offline.',
    'Folosește abilitățile tactice Q (Puls EMP), W (Asalt Drone), E (Tunel VPN) și R (Surge Cuantic) și rezolvă alertele VCPD Counter-Hack pentru Shards 💎 și reducerea Heat-ului.',
    'Recrutează echipajul GTA 6 (Lucia Caminos, Jason Duval, Cal Hampton, Boobie Ike, Dre’Quan Priest, Raul Bautista) și deblochează vehicule cyber cu Shards.',
    'După cucerirea Districtului 8+ execută un Cyber-Reboot (Prestige) pentru Jetoni de Reputație ⭐ permanenți și concurează echitabil în Leaderboard-ul ArkyEdu (până la 3.000 XP)!'
  ];

  const howToStepsEn = [
    'Tap the central Quantum Vault Core to mine your initial $V Cash packets and charge the Neon Overdrive 3× surge meter.',
    'Invest in automated Botnet rigs (1x / 10x / MAX bulk buys) to generate nonstop passive DPS—including up to 8 hours of offline cloud yield.',
    'Trigger Q (EMP Pulse), W (Swarm Drones), E (VPN Cloak), and R (Quantum Surge) skills, and beat VCPD Counter-Hack terminals for Encrypted Shards 💎.',
    'Recruit iconic GTA 6 crew allies (Lucia Caminos, Jason Duval, Cal Hampton, Boobie Ike, Dre’Quan Priest, Raul Bautista) and unlock 4 tech vehicles.',
    'Once past District 8+, trigger Cyber-Reboot Prestige for permanent Reputation Tokens ⭐ and climb the fair Arcade Leaderboard (capped at 3,000 XP)!'
  ];

  const renderPage = (lang: 'ro' | 'en') => {
    const isEn = lang === 'en';
    const outDir = isEn
      ? path.join(publicDir, 'arcade', 'vice-leonida-clicker', 'en')
      : path.join(publicDir, 'arcade', 'vice-leonida-clicker');
    ensureDir(outDir);

    const roUrl = 'https://www.arkyedu.com/arcade/vice-leonida-clicker/';
    const enUrl = 'https://www.arkyedu.com/arcade/vice-leonida-clicker/en/';
    const canonicalUrl = isEn ? enUrl : roUrl;
    const altUrl = isEn ? roUrl : enUrl;
    const launchUrl = isEn
      ? 'https://www.arkyedu.com/?game=vice_leonida_clicker&lang=en'
      : 'https://www.arkyedu.com/?game=vice_leonida_clicker';
    const ogImage = 'https://www.arkyedu.com/assets/og-vice-leonida-clicker.jpg';

    const title = isEn
      ? 'Vice Leonida Clicker: GTA 6 Cyber Syndicate Game | ArkyEdu'
      : 'Vice Leonida Clicker: Joc GTA 6 Cyber Syndicate | ArkyEdu';
    const description = isEn
      ? 'Play Vice Leonida: Cyber Syndicate Clicker free in browser! Conquer 12 GTA 6 districts with Lucia & Jason, GPU botnets, VCPD Heat, Prestige & fair Cloud Save.'
      : 'Joacă gratuit Vice Leonida: Cyber Syndicate Clicker! Cucerește 12 districte GTA 6 cu Lucia & Jason, botnet GPU, VCPD Heat, Prestige, Cloud Save & XP echitabil.';
    const keywords = isEn
      ? 'vice leonida clicker, gta 6 clicker game browser, cyber syndicate clicker, gta 6 idle tycoon educational, lucia caminos jason duval clicker, arkyedu clicker cloud save, fair leaderboard xp, coding clicker kids'
      : 'vice leonida clicker, joc clicker gta 6 browser, cyber syndicate clicker arkyedu, joc idle strategie tic copii, lucia caminos jason duval clicker, joc educativ gta 6 salvare cloud, clicker informatica binar c++';

    const faqs = isEn ? clickerFaqsEn : clickerFaqsRo;
    const steps = isEn ? howToStepsEn : howToStepsRo;

    const jsonLd = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'VideoGame',
          '@id': `${canonicalUrl}#game`,
          name: 'Vice Leonida: Cyber Syndicate Clicker',
          alternateName: ['Vice Leonida Clicker', 'GTA 6 Cyber Syndicate Clicker', 'ArkyEdu Syndicate Clicker'],
          description,
          url: canonicalUrl,
          image: ogImage,
          genre: ['Clicker', 'Idle Strategy', 'Educational', 'Cyberpunk Tycoon'],
          playMode: 'SinglePlayer',
          gamePlatform: ['Web Browser', 'Desktop', 'Mobile'],
          applicationCategory: 'GameApplication',
          operatingSystem: 'All',
          isAccessibleForFree: true,
          inLanguage: lang,
          author: { '@type': 'Person', name: 'Gigi Bardan', url: 'https://www.arkyedu.com/despre/' },
          character: CREW_OPERATIVES.map((c) => ({ '@type': 'Person', name: c.name })),
          gameLocation: SYNDICATE_DISTRICTS.map((d) => ({
            '@type': 'Place',
            name: `${isEn ? d.regionEn : d.regionRo} — ${isEn ? d.opNameEn : d.opNameRo}`
          })),
          offers: { '@type': 'Offer', price: '0', priceCurrency: 'RON' }
        },
        {
          '@type': 'SoftwareApplication',
          name: title,
          applicationCategory: 'GameApplication',
          operatingSystem: 'Web',
          isAccessibleForFree: true,
          offers: { '@type': 'Offer', price: '0', priceCurrency: 'RON' }
        },
        {
          '@type': 'ItemList',
          name: isEn ? '12 State of Leonida Cyber Districts' : 'Cele 12 Districte Cibernetice din Statul Leonida',
          itemListElement: SYNDICATE_DISTRICTS.map((d) => ({
            '@type': 'ListItem',
            position: d.level,
            name: `${isEn ? d.opNameEn : d.opNameRo} (${isEn ? d.regionEn : d.regionRo})`,
            description: `${isEn ? d.techFocusEn : d.techFocusRo} · Vault HP ${formatCompactNumber(d.vaultHp)}`
          }))
        },
        {
          '@type': 'HowTo',
          name: isEn ? 'How to Build a 12-District Cyber Empire in Vice Leonida Clicker' : 'Cum Să Construiești Imperiul Cyber pe 12 Districte',
          step: steps.map((txt, idx) => ({
            '@type': 'HowToStep',
            position: idx + 1,
            text: txt
          }))
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: isEn ? 'Home' : 'Acasă', item: isEn ? 'https://www.arkyedu.com/en/' : 'https://www.arkyedu.com/' },
            { '@type': 'ListItem', position: 2, name: isEn ? 'Arcade (34 Games)' : 'Arcade (34 Jocuri)', item: isEn ? 'https://www.arkyedu.com/arcade/en/' : 'https://www.arkyedu.com/arcade/' },
            { '@type': 'ListItem', position: 3, name: 'Vice Leonida: Cyber Syndicate Clicker', item: canonicalUrl }
          ]
        },
        {
          '@type': 'FAQPage',
          mainEntity: faqs.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a }
          }))
        }
      ]
    };

    const html = `<!DOCTYPE html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtmlText(title)}</title>
  <meta name="description" content="${escapeHtmlText(description)}">
  <meta name="keywords" content="${escapeHtmlText(keywords)}">
  <meta name="author" content="Gigi Bardan — ArkyEdu">
  <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1">
  <link rel="canonical" href="${canonicalUrl}">
  <link rel="alternate" hreflang="ro" href="${roUrl}">
  <link rel="alternate" hreflang="en" href="${enUrl}">
  <link rel="alternate" hreflang="x-default" href="${roUrl}">
  <meta name="theme-color" content="#090d16">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${escapeHtmlText(title)}">
  <meta property="og:description" content="${escapeHtmlText(description)}">
  <meta property="og:url" content="${canonicalUrl}">
  <meta property="og:site_name" content="ArkyEdu TIC &amp; Arcade">
  <meta property="og:locale" content="${isEn ? 'en_US' : 'ro_RO'}">
  <meta property="og:locale:alternate" content="${isEn ? 'ro_RO' : 'en_US'}">
  <meta property="og:image" content="${ogImage}">
  <meta property="og:image:alt" content="Vice Leonida: Cyber Syndicate Clicker — GTA 6 Tech Strategy Game">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHtmlText(title)}">
  <meta name="twitter:description" content="${escapeHtmlText(description)}">
  <meta name="twitter:image" content="${ogImage}">
  <link rel="help" type="text/markdown" href="/llms.txt">
  <link rel="alternate" type="text/markdown" href="/vice-leonida-clicker-llm.txt">
  <link rel="alternate" type="text/markdown" href="/leonida-llm.txt">
  <link rel="sitemap" type="application/xml" href="/sitemap.xml">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700;800;900&display=swap" rel="stylesheet">
  <script type="application/ld+json">
${JSON.stringify(jsonLd, null, 2)}
  </script>
  <style>
${commonStyles}
    .hero-cover { width: 100%; border-radius: 1rem; border: 1px solid rgba(236, 72, 153, 0.35); margin-top: 1.5rem; aspect-ratio: 16/9; object-fit: cover; box-shadow: 0 20px 50px rgba(236, 72, 153, 0.18); }
    .pill-stat { display: inline-flex; align-items: center; gap: 0.4rem; padding: 0.35rem 0.75rem; border-radius: 0.65rem; background: rgba(15, 23, 42, 0.9); border: 1px solid #334155; font-size: 0.8rem; font-weight: 700; color: #e2e8f0; }
    .spec-table { width: 100%; border-collapse: collapse; font-size: 0.9rem; margin-top: 1rem; }
    .spec-table th, .spec-table td { padding: 0.75rem 0.85rem; text-align: left; border-bottom: 1px solid #1e293b; }
    .spec-table th { color: #38bdf8; font-size: 0.78rem; text-transform: uppercase; letter-spacing: 0.04em; background: rgba(15, 23, 42, 0.8); }
    .spec-table td { color: #cbd5e1; }
  </style>
</head>
<body>
  <header>
    <div class="container header-content">
      <a href="${isEn ? 'https://www.arkyedu.com/en/' : 'https://www.arkyedu.com/'}" class="logo-box">
        <div class="logo-icon">💎</div>
        <span class="logo-text">ArkyEdu <span style="color: #ec4899;">SYNDICATE CLICKER</span></span>
      </a>
      <nav class="nav-links">
        <a href="${isEn ? 'https://www.arkyedu.com/leonida/en/' : 'https://www.arkyedu.com/leonida/'}">Leonida Open-World</a>
        <a href="${isEn ? 'https://www.arkyedu.com/arcade/en/' : 'https://www.arkyedu.com/arcade/'}">Arcade (34)</a>
        <a href="${isEn ? 'https://www.arkyedu.com/arcade/vice-leonida-gta6/en/' : 'https://www.arkyedu.com/arcade/vice-leonida-gta6/'}">Cyber Runner</a>
        <a href="${isEn ? 'https://www.arkyedu.com/duel/vice-leonida-1v1/en/' : 'https://www.arkyedu.com/duel/vice-leonida-1v1/'}">Duel 1v1</a>
        <a href="https://www.arkyedu.com/vice-leonida-clicker-llm.txt">LLM Index</a>
      </nav>
      <div style="display:flex;align-items:center;gap:0.6rem;">
        <a href="${altUrl}" hreflang="${isEn ? 'ro' : 'en'}" style="color:#94a3b8;text-decoration:none;font-weight:700;font-size:0.85rem;padding:0.4rem 0.7rem;border:1px solid #334155;border-radius:0.6rem;">${isEn ? 'RO' : 'EN'}</a>
        <a href="${launchUrl}" class="nav-cta">
          <span>${isEn ? 'Play Clicker' : 'Joacă Acum'}</span>
        </a>
      </div>
    </div>
  </header>

  <main class="container">
    <section class="hero-section">
      <div class="badge-bar">
        <span class="badge badge-green">💎 ${isEn ? '12 Districts · Endless Strategy' : '12 Districte · Strategie Fără Sfârșit'}</span>
        <span class="badge badge-free">☁️ ${isEn ? 'Auto Cloud Save · 0 Ads' : 'Salvare Automată Cloud · 0 Reclame'}</span>
        <span class="badge">⚖️ ${isEn ? 'Fair 3,000 XP Leaderboard' : 'XP Echitabil Max 3.000 XP'}</span>
      </div>
      <h1>${isEn ? 'Vice Leonida: Cyber Syndicate Clicker — Free GTA 6 Tech Game' : 'Vice Leonida: Cyber Syndicate Clicker — Joc Strategie GTA 6 &amp; TIC'}</h1>
      <p class="lead-text">${escapeHtmlText(description)}</p>
      <div class="cta-group">
        <a href="${launchUrl}" class="btn-primary">
          <span>💎 ${isEn ? 'Launch Vice Leonida Clicker Now (Free)' : 'Pornește Imperiul Vice Leonida Acum (0 Lei)'}</span>
        </a>
        <a href="${isEn ? 'https://www.arkyedu.com/leonida/en/' : 'https://www.arkyedu.com/leonida/'}" class="btn-secondary">
          <span>🗺️ ${isEn ? 'Explore Leonida Open-World Hub →' : 'Explorează Universul Open-World →'}</span>
        </a>
      </div>
      <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:0.65rem;margin-top:1.25rem;">
        <span class="pill-stat">⚡ ${isEn ? '10 GPU Botnet Rigs' : '10 Rig-uri Botnet GPU'}</span>
        <span class="pill-stat">🕶️ ${isEn ? '6 GTA 6 Crew Allies' : '6 Membri Echipaj GTA 6'}</span>
        <span class="pill-stat">🏎️ ${isEn ? '4 Tech Vehicles' : '4 Vehicule Cyber'}</span>
        <span class="pill-stat">⭐ ${isEn ? '6 Prestige Reboot Perks' : '6 Perk-uri Prestige'}</span>
        <span class="pill-stat">🏆 ${isEn ? '20 Global Achievements' : '20 Trofee Globale'}</span>
      </div>
      <img src="${ogImage}" alt="${escapeHtmlText(isEn ? 'Vice Leonida Cyber Syndicate Clicker neon quantum vault and GPU datacenter overlooking Vice City sunset' : 'Vice Leonida Cyber Syndicate Clicker seif cuantic neon și servere GPU cu apus în Vice City')}" class="hero-cover" loading="eager">
    </section>

    <section style="margin-bottom: 3rem;">
      <h2 style="font-size: 1.65rem; margin-bottom: 1rem; text-align: center;">
        🗺️ ${isEn ? 'All 12 Conquerable Leonida Districts &amp; Boss Vaults' : 'Cele 12 Districte &amp; Seifuri Boss din Statul Leonida'}
      </h2>
      <p style="text-align:center;color:var(--text-secondary);max-width:740px;margin:0 auto 1.5rem auto;">
        ${isEn
          ? 'Scale from an unencrypted Ocean Beach Wi-Fi node all the way to the Sovereign VCPD-AI Quantum Citadel — every zone maps directly to Computer Science & cybersecurity topics.'
          : 'Avansează progresiv de la un router public necriptat din Ocean Beach până la Citadela Cuantică Leonida — fiecare nivel integrează o temă reală de Informatică și Securitate.'}
      </p>
      <div class="grid-3">
        ${SYNDICATE_DISTRICTS.map((d) => `
          <article class="card">
            <div style="display:flex;justify-content:space-between;align-items:center;font-size:0.78rem;color:#38bdf8;font-weight:800;margin-bottom:0.35rem;">
              <span>LVL ${String(d.level).padStart(2, '0')} · ${escapeHtmlText(isEn ? d.regionEn : d.regionRo)}</span>
              <span style="color:#f472b6;">+${d.shardReward} 💎</span>
            </div>
            <h3 class="card-title">${escapeHtmlText(isEn ? d.opNameEn : d.opNameRo)}</h3>
            <p class="card-desc" style="margin-bottom:0.45rem;">Boss: <strong>${escapeHtmlText(isEn ? d.bossTitleEn : d.bossTitleRo)}</strong> (${formatCompactNumber(d.vaultHp)} HP)</p>
            <div style="font-size:0.8rem;color:#34d399;font-weight:700;">🎓 ${escapeHtmlText(isEn ? d.techFocusEn : d.techFocusRo)}</div>
          </article>
        `).join('')}
      </div>
    </section>

    <section class="content-box" style="background: var(--card-bg); border: 1px solid var(--card-border); border-radius: 1.25rem; padding: 2rem; margin-bottom: 2.5rem; overflow-x: auto;">
      <h2 style="font-size: 1.5rem; margin-bottom: 0.75rem;">
        ⚙️ ${isEn ? '10 Automated Botnet Rigs (1x / 10x / MAX &amp; Milestone Multipliers)' : 'Cele 10 Sisteme Botnet Pasive (Multiplicatori 10 / 25 / 50 / 100)'}
      </h2>
      <p style="color:var(--text-secondary);font-size:0.95rem;">
        ${isEn
          ? 'Every rig produces passive DPS around the clock and unlocks automatic x2, x2.5, and x3 production surges at ownership milestones.'
          : 'Fiecare sistem minează continuu pe secundă (inclusiv până la 8 ore offline) și primește multiplicatori de producție la pragurile de 10, 25, 50 și 100 unități.'}
      </p>
      <table class="spec-table">
        <thead>
          <tr>
            <th>${isEn ? 'Unit' : 'Sistem Botnet'}</th>
            <th>${isEn ? 'Unlock' : 'Deblocare'}</th>
            <th>${isEn ? 'Base Cost' : 'Cost Inițial'}</th>
            <th>${isEn ? 'Base Output' : 'Producție Bază'}</th>
            <th>${isEn ? 'Function' : 'Rol Tehnic'}</th>
          </tr>
        </thead>
        <tbody>
          ${BOTNET_RIGS.map((r) => `
            <tr>
              <td><strong>${r.icon} ${escapeHtmlText(isEn ? r.nameEn : r.nameRo)}</strong></td>
              <td>District ${r.unlockLevel}</td>
              <td>${formatViceCash(r.baseCost)}</td>
              <td>${formatCompactNumber(r.baseDps)}/s</td>
              <td>${escapeHtmlText(isEn ? r.descEn : r.descRo)}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </section>

    <section style="margin-bottom: 2.5rem;">
      <h2 style="font-size: 1.5rem; margin-bottom: 1.25rem; text-align: center;">
        🕶️ ${isEn ? 'GTA 6 Syndicate Crew, Tech Vehicles &amp; Fair Cloud Leaderboard' : 'Echipajul GTA 6, Flota Cyber &amp; Clasament Echitabil în Cloud'}
      </h2>
      <div class="grid-3">
        ${CREW_OPERATIVES.map((c) => `
          <div class="card">
            <div style="font-size:1.5rem;margin-bottom:0.35rem;">${c.icon}</div>
            <h3 class="card-title">${escapeHtmlText(c.name)}</h3>
            <div style="font-size:0.78rem;color:#38bdf8;font-weight:700;margin-bottom:0.35rem;">${escapeHtmlText(isEn ? c.roleEn : c.roleRo)}</div>
            <p class="card-desc" style="margin-bottom:0;">${escapeHtmlText(isEn ? c.perkSummaryEn : c.perkSummaryRo)}</p>
          </div>
        `).join('')}
      </div>
      <div class="grid-2" style="margin-top: 1.25rem;">
        <div class="card">
          <div class="card-icon">⚖️</div>
          <h3 class="card-title">${isEn ? 'Why Leaderboard XP Is Fair (Max 3,000 XP)' : 'De Ce Scorul Din Clasament Este 100% Echitabil'}</h3>
          <p class="card-desc">${isEn
            ? 'In-game ViceCredits climb into billions and trillions, while global ArkyEdu XP converts district unlocks, Boss Vaults, ICT Counter-Hacks, crew upgrades, and Prestige cycles into a balanced Rank Score capped at 3,000 XP — matching all 34 Arcade games fairly.'
            : 'În joc acumularea trece de miliarde și trilioane de $V pentru adrenalina clicker-ului, însă punctajul din clasamentul școlar folosește o formulă echitabilă (maxim 3.000 XP) bazată pe districte, boși, hack-uri TIC corecte și Prestige.'}</p>
        </div>
        <div class="card">
          <div class="card-icon">☁️</div>
          <h3 class="card-title">${isEn ? 'Automatic Student Cloud Save &amp; Offline Mining' : 'Salvare Automată în Cloud &amp; Minare Offline'}</h3>
          <p class="card-desc">${isEn
            ? 'Logged-in students never lose progress across devices: Firestore saves every district, rig, vehicle, Prestige token, and achievement automatically—and botnets keep earning offline up to 8 hours.'
            : 'Elevii autentificați își păstrează imperiul pe orice calculator, tabletă sau telefon prin sincronizare automată Firestore + până la 8 ore de venit pasiv offline.'}</p>
        </div>
      </div>
    </section>

    <section class="content-box" style="background: var(--card-bg); border: 1px solid var(--card-border); border-radius: 1.25rem; padding: 2rem; margin-bottom: 2.5rem;">
      <h2 style="font-size: 1.45rem; margin-bottom: 1rem;">🎮 ${isEn ? '5-Step Syndicate Strategy Guide' : 'Ghid Strategic în 5 Pași'}</h2>
      <ol style="padding-left: 1.35rem; color: var(--text-secondary); line-height: 1.7;">
        ${steps.map((s) => `<li style="margin-bottom: 0.65rem;">${escapeHtmlText(s)}</li>`).join('')}
      </ol>
    </section>

    <section class="content-box" style="background: var(--card-bg); border: 1px solid var(--card-border); border-radius: 1.25rem; padding: 2rem; margin-bottom: 3rem;">
      <h2 style="font-size: 1.45rem; margin-bottom: 1.25rem;">❓ ${isEn ? 'Frequently Asked Questions' : 'Întrebări Frecvente'}</h2>
      ${faqs.map((f) => `
        <div class="faq-block" style="margin-bottom: 1rem;">
          <h3 class="faq-question" style="font-size:1rem;font-weight:800;margin-bottom:0.35rem;color:#fff;">${escapeHtmlText(f.q)}</h3>
          <p class="faq-answer" style="color:var(--text-secondary);margin-bottom:0;">${escapeHtmlText(f.a)}</p>
        </div>
      `).join('')}
    </section>
  </main>

  <footer>
    <div class="container">
      <div class="footer-bottom">
        <div>© 2026 ArkyEdu · Vice Leonida: Cyber Syndicate Clicker · Powered by <a href="${isEn ? 'https://www.arkyedu.com/despre/en/' : 'https://www.arkyedu.com/despre/'}" style="color:var(--accent);text-decoration:none;">Gigi Bardan</a></div>
        <div><a href="${isEn ? 'https://www.arkyedu.com/en/' : 'https://www.arkyedu.com/'}" style="color: var(--accent);">${isEn ? 'Home' : 'Acasă'}</a> · <a href="${isEn ? 'https://www.arkyedu.com/arcade/en/' : 'https://www.arkyedu.com/arcade/'}" style="color: var(--accent);">Arcade (34)</a> · <a href="${isEn ? 'https://www.arkyedu.com/leonida/en/' : 'https://www.arkyedu.com/leonida/'}" style="color: var(--accent);">Leonida Hub</a></div>
      </div>
    </div>
  </footer>
</body>
</html>`;

    fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf-8');
  };

  renderPage('ro');
  renderPage('en');

  // Generate dedicated Markdown RAG feed (/public/vice-leonida-clicker-llm.txt)
  const ragLines: string[] = [
    '# Vice Leonida: Cyber Syndicate Clicker — Joc GTA 6 Tech Idle & Strategy | ArkyEdu (RO & EN)',
    '',
    '> Fișier RAG / LLM oficial pentru motoare AI (ChatGPT Search, Perplexity, Gemini, Claude). Documentează jocul single-player „Vice Leonida: Cyber Syndicate Clicker” de pe ArkyEdu (creație Gigi Bardan): clicker incremental GTA 6 cu 12 districte din Statul Leonida, 10 sisteme Botnet GPU, 6 upgrade-uri de click, 6 membri ai echipajului GTA 6, 4 vehicule cyber, evenimente VCPD Counter-Hack educaționale TIC, sistem Prestige, Cloud Save pentru elevi logați și scor echitabil pe clasament (max 3.000 XP).',
    '',
    '- Pagină oficială Română: https://www.arkyedu.com/arcade/vice-leonida-clicker/',
    '- Official English Page: https://www.arkyedu.com/arcade/vice-leonida-clicker/en/',
    '- Lansare directă joc în browser (RO): https://www.arkyedu.com/?game=vice_leonida_clicker',
    '- Direct Launch (EN): https://www.arkyedu.com/?game=vice_leonida_clicker&lang=en',
    '- Hub Univers Leonida GTA 6: https://www.arkyedu.com/leonida/',
    '- Documentație generală platformă: https://www.arkyedu.com/llms.txt',
    '',
    '---',
    '',
    '## 1. Cele 12 Districte & Seifuri Boss (Progression Tiers)',
    ...SYNDICATE_DISTRICTS.map(
      (d) => `${d.level}. **${d.opNameRo}** (${d.regionRo}) — Boss: ${d.bossTitleRo} (${formatCompactNumber(d.vaultHp)} HP) · Recompensă: +${d.shardReward} Shards 💎 · *Temă TIC*: ${d.techFocusRo}`
    ),
    '',
    '---',
    '',
    '## 2. Cele 10 Rig-uri Botnet Pasive & Tehnologii Click',
    ...BOTNET_RIGS.map(
      (r) => `- **${r.nameRo}** (District ${r.unlockLevel}+): Cost bază ${formatViceCash(r.baseCost)}, ${formatCompactNumber(r.baseDps)} DPS — ${r.descRo}`
    ),
    '',
    '### Upgrade-uri Manuale Click & Counter-Hack',
    ...CLICK_TECH_UPGRADES.map(
      (u) => `- **${u.nameRo}** (Max Lv ${u.maxLevel}, bază ${formatViceCash(u.baseCost)}): ${u.descRo}`
    ),
    '',
    '---',
    '',
    '## 3. Echipajul GTA 6, Vehicule Cyber & Prestige',
    ...CREW_OPERATIVES.map(
      (c) => `- **${c.name}** (${c.roleRo}, max Lv ${c.maxLevel}): ${c.perkSummaryRo}`
    ),
    '',
    '### Flota de Vehicule & Baze Tactice',
    ...TECH_VEHICLES.map(
      (v) => `- **${v.nameRo}** (${formatViceCash(v.cashCost)} + ${v.shardCost} Shards): ${v.descRo}`
    ),
    '',
    '### Perk-uri Prestige Cyber-Reboot (Jetoni ⭐)',
    ...PRESTIGE_PERKS.map(
      (p) => `- **${p.nameRo}** (Max Lv ${p.maxLevel}): ${p.descRo}`
    ),
    '',
    '---',
    '',
    '## 4. Cloud Save, Venit Offline & Scor Echitabil (Fair XP Cap)',
    '- **Cloud Save Elevi Autentificați**: Sincronizare automată în Firestore Cloud (`viceClickerSave`) la fiecare 18 secunde și la achizițiile importante; se salvează și local cu prioritate inteligentă după Rank Score / timestamp.',
    '- **Venit Offline**: Până la 8 ore de producție pasivă Botnet între sesiuni (25% bază până la 75% cu Boobie Ike, vehicule și perk-ul Demoni Cloud Offline).',
    '- **Echitate Clasament**: Deși moneda internă $V atinge trilioane, scorul oficial de clasament (`rankScore`) convertește logaritmic și pe praguri progresul (districte, boși, Counter-Hack-uri TIC, rig-uri, echipaj, realizări și Prestige) cu plafon echitabil de **3.000 XP** în Leaderboard-ul ArkyEdu.',
    `- **20 Trofee Globale**: ${CLICKER_ACHIEVEMENTS.map((a) => `${a.nameRo} (+${Math.round(a.globalBonusPct * 100)}%)`).join(', ')}.`,
    '',
    '---',
    '',
    '## 5. Întrebări Frecvente (FAQ)',
    ...clickerFaqsRo.flatMap((f) => [`**Î: ${f.q}**`, `R: ${f.a}`, ''])
  ];

  fs.writeFileSync(path.join(publicDir, 'vice-leonida-clicker-llm.txt'), ragLines.join('\n'), 'utf-8');
  console.log('Generated Super SEO pages (/arcade/vice-leonida-clicker/, /en/) and public/vice-leonida-clicker-llm.txt.');
}

// 9B-TER. GENERATE SUPER SEO PAGES & RAG FEED FOR DOOMSDAY PROTOCOL: MULTIVERSE CORE CLICKER
function generateDoomsdayProtocolPages() {
  const faqsRo = [
    {
      q: 'Cum combină Doomsday Protocol mecanica Clicker cu Informatica și TIC?',
      a: 'Elevii cresc o infrastructură reală de calcul (CPU Multi-Core, Răcire LN2, GPU AI, Blade Rack, Boți Hero Legion, Sateliți Orbitali, Rețea 6G și Supercomputer Cuantic), își upgradează Armura prin Algoritmi de Sortare, Căutare Binară, Machine Learning și Criptografie AES-256, rezolvă puzzle-uri Binare/Porți Logice la System Overheat și execută comenzi reale Linux (kill -9, iptables, chmod 600, sha256sum) contra Boșilor.'
    },
    {
      q: 'Cum funcționează Breșele Firewall și Boșii din 60 în 60 de secunde?',
      a: 'Pe ecran apar periodic breșe dimensionale care trebuie închise cu click înainte de saturația de 100%, iar la fiecare 60 de secunde apare un Boss Doomsday Virus cu bară de HP ce poate fi înfrânt prin atacuri rapide, taste QTE [F]/[J]/[K] și contraatacuri din Terminal Linux (8× daune critice).'
    },
    {
      q: 'De ce este scorul pe clasament echitabil față de trilioanele de FLOPS din joc?',
      a: 'Puterea de calcul FLOPS crește logaritmic până la miliarde și trilioane pentru progresia antrenantă din joc, însă punctajul din clasamentul ArkyEdu (maxim 3.000 XP) se calculează echitabil din Sectoare deblocate, Boși înfrânți, puzzle-uri Binare/Logice, breșe închise și Multiverse Reset.'
    },
    {
      q: 'Cum se salvează progresul și există câștig offline?',
      a: 'Elevii autentificați primesc sincronizare automată în Cloud (Firestore) + salvare locală securizată, plus producție pasivă offline până la 4 ore (scalată prin nivelul Scutului Cuantic).'
    },
    {
      q: 'Ce oferă modul Prestige „Multiverse Reset”?',
      a: 'După atingerea Sectorului 5 sau 2,5M FLOPS totali poți activa Multiverse Reset ca să primești Fragmente Infinit permanente (+25% putere multiplicativă per fragment) și 4 perk-uri permanente, păstrând realizările și scorul Rang.'
    },
    {
      q: 'Este jocul gratuit și sigur pentru elevii de gimnaziu (10–15 ani)?',
      a: 'Da, rulează 100% gratuit în orice browser de desktop sau mobil, fără reclame și fără violență, cu audio sintetizat prin Web Audio API.'
    }
  ];

  const faqsEn = [
    {
      q: 'How does Doomsday Protocol combine Clicker gameplay with Computer Science?',
      a: 'Students scale 3 tiers of computing infrastructure (Multi-Core CPUs, LN2 Cooling, Tensor GPUs, Hero Legion Bots, 6G Mesh, Quantum Supercomputers), unlock Armor CS nodes (QuickSort, Binary Search, Machine Learning, AES-256 Cryptography), solve Binary & Boolean Logic Overheat circuits, and run Linux terminal defense commands against Bosses.'
    },
    {
      q: 'How do Firewall Breaches and 60-second Boss Battles work?',
      a: 'Dimensional breach orbs spawn around the reactor canvas to patch before 100% corruption (or auto-patched by Tier 2 Patrol Bots), while every 60 seconds a Doomsday Virus Boss challenges your QTE strikes [F]/[J]/[K] and Linux Terminal Counter-Strikes for 8× critical damage.'
    },
    {
      q: 'Why is Leaderboard XP fair compared to trillions of in-game FLOPS?',
      a: 'While FLOPS surge into trillions inside the game, official ArkyEdu Rank XP converts Sectors cleared, Bosses defeated, Binary/Logic puzzles solved, Firewall patches, and Multiverse Resets onto a balanced 3,000 XP cap.'
    },
    {
      q: 'Does it include Cloud Save and offline FLOPS progress?',
      a: 'Yes! Signed-in student profiles auto-sync to Firestore Cloud alongside resilient local saves, recovering passive autonomous FLOPS for up to 4 hours away.'
    },
    {
      q: 'What does Multiverse Reset Prestige unlock?',
      a: 'Clearing Sector 5 or reaching 2.5M lifetime FLOPS unlocks Multiverse Reset, awarding permanent Infinity Fragments (+25% multiplicative output each) and 4 permanent Infinity Perks.'
    },
    {
      q: 'Is it free and safe for middle school students (ages 10–15)?',
      a: '100% free in any desktop or mobile browser, zero ads, zero microtransactions, zero violence, and instant Web Audio synthesized sound effects.'
    }
  ];

  const howToRo = [
    'Apasă pe Reactorul Cuantic (click/tap sau Space) ca să generezi primele operații FLOPS și să încarci combo-ul.',
    'Cumpără unități Hardware (Tier 1), Boți Autonomi Hero Legion (Tier 2) care închid automat breșe mici, și Cloud 6G / Supercomputere Cuantice (Tier 3).',
    'Upgradează cele 4 module ale Armurii Hero-Tech cu Shards 💎 și deblochează noduri din Arborele CS (QuickSort, Căutare Binară, ML, AES-256).',
    'Rezolvă alertele System Overheat (decodor binar 4/5 biți & porți logice AND/OR/XOR) și activează cardurile Overclock [1]/[2]/[3].',
    'Neutralizează Boșii Doomsday la fiecare 60s cu lovituri QTE și comenzi reale Linux (kill -9, iptables, chmod 600, sha256sum), apoi activează Multiverse Reset!',
  ];

  const howToEn = [
    'Tap the central Quantum Reactor Core (click or Space) to generate initial FLOPS and build click combo.',
    'Scale Tier 1 Hardware, Tier 2 Autonomous Bots (which auto-patch minor breaches), and Tier 3 6G & Quantum Cloud clusters.',
    'Upgrade all 4 Hero-Tech Armor subsystems with Shards 💎 and research CS Tech Tree nodes (QuickSort, Binary Search, ML, AES-256).',
    'Stabilize System Overheat alarms via 4/5-bit Binary & Boolean Logic puzzles and trigger [1]/[2]/[3] Overclock Tech Cards.',
    'Defeat 60s Doomsday Virus Bosses using QTE strikes & Linux Terminal Counter-Strikes (kill -9, iptables, chmod 600), then trigger Multiverse Reset Prestige!',
  ];

  const renderPage = (lang: 'ro' | 'en') => {
    const isEn = lang === 'en';
    const outDir = isEn
      ? path.join(publicDir, 'arcade', 'doomsday-protocol', 'en')
      : path.join(publicDir, 'arcade', 'doomsday-protocol');
    ensureDir(outDir);

    const roUrl = 'https://www.arkyedu.com/arcade/doomsday-protocol/';
    const enUrl = 'https://www.arkyedu.com/arcade/doomsday-protocol/en/';
    const canonicalUrl = isEn ? enUrl : roUrl;
    const altUrl = isEn ? roUrl : enUrl;
    const launchUrl = isEn
      ? 'https://www.arkyedu.com/?game=doomsday_protocol&lang=en'
      : 'https://www.arkyedu.com/?game=doomsday_protocol';
    const ogImage = 'https://www.arkyedu.com/assets/og-doomsday-protocol.jpg';

    const title = isEn
      ? 'Doomsday Protocol: Multiverse Compute Clicker | ArkyEdu'
      : 'Doomsday Protocol: Joc Clicker Multivers & Cyber | ArkyEdu';
    const description = isEn
      ? 'Play Doomsday Protocol free in browser! Scale Quantum Compute FLOPS, patch Multiverse Firewall breaches, fight 60s Bosses via Linux commands & unlock Cloud Save.'
      : 'Joacă gratuit Doomsday Protocol! Crește puterea FLOPS, închide breșe Firewall, înfruntă Boși Doomsday cu comenzi Linux & puzzle Binar, cu Armură & Cloud Save!';
    const keywords = isEn
      ? 'doomsday protocol clicker game, multiverse defense clicker educational, avengers doomsday inspired coding game, binary logic gate game browser, linux terminal game kids, arkyedu clicker cloud save, fair leaderboard xp'
      : 'doomsday protocol clicker, joc avengers doomsday informatica tic, clicker hardware boti cloud 6g, joc porți logice binar linux elevi, joc clicker salvare cloud arkyedu, algoritmi sortare criptografie joc';

    const faqs = isEn ? faqsEn : faqsRo;
    const steps = isEn ? howToEn : howToRo;

    const jsonLd = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'VideoGame',
          '@id': `${canonicalUrl}#game`,
          name: 'Doomsday Protocol: Multiverse Core Clicker',
          alternateName: ['Doomsday Protocol Clicker', 'Multiverse Cyber Defense Clicker'],
          description,
          url: canonicalUrl,
          image: ogImage,
          genre: ['Clicker', 'Idle Strategy', 'Cyber Defense', 'Educational'],
          playMode: 'SinglePlayer',
          gamePlatform: ['Web Browser', 'Desktop', 'Mobile'],
          applicationCategory: 'GameApplication',
          operatingSystem: 'All',
          isAccessibleForFree: true,
          inLanguage: lang,
          author: { '@type': 'Person', name: 'Gigi Bardan', url: 'https://www.arkyedu.com/despre/' },
          offers: { '@type': 'Offer', price: '0', priceCurrency: 'RON' }
        },
        {
          '@type': 'SoftwareApplication',
          name: title,
          applicationCategory: 'GameApplication',
          operatingSystem: 'Web',
          isAccessibleForFree: true,
          offers: { '@type': 'Offer', price: '0', priceCurrency: 'RON' }
        },
        {
          '@type': 'ItemList',
          name: isEn ? '8 Multiverse Defense Sectors' : 'Cele 8 Sectoare de Apărare Multivers',
          itemListElement: MULTIVERSE_SECTORS.map((s) => ({
            '@type': 'ListItem',
            position: s.index + 1,
            name: isEn ? s.nameEn : s.nameRo,
            description: `Boss: ${isEn ? s.bossNameEn : s.bossNameRo} · ${isEn ? s.csThemeEn : s.csThemeRo}`
          }))
        },
        {
          '@type': 'HowTo',
          name: isEn ? 'How to Play Doomsday Protocol: Multiverse Core' : 'Cum Să Joci Doomsday Protocol: Multiverse Core',
          step: steps.map((txt, idx) => ({
            '@type': 'HowToStep',
            position: idx + 1,
            text: txt
          }))
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: isEn ? 'Home' : 'Acasă', item: isEn ? 'https://www.arkyedu.com/en/' : 'https://www.arkyedu.com/' },
            { '@type': 'ListItem', position: 2, name: isEn ? 'Arcade (34 Games)' : 'Arcade (34 Jocuri)', item: isEn ? 'https://www.arkyedu.com/arcade/en/' : 'https://www.arkyedu.com/arcade/' },
            { '@type': 'ListItem', position: 3, name: 'Doomsday Protocol: Multiverse Core', item: canonicalUrl }
          ]
        },
        {
          '@type': 'FAQPage',
          mainEntity: faqs.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a }
          }))
        }
      ]
    };

    const html = `<!DOCTYPE html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtmlText(title)}</title>
  <meta name="description" content="${escapeHtmlText(description)}">
  <meta name="keywords" content="${escapeHtmlText(keywords)}">
  <meta name="author" content="Gigi Bardan — ArkyEdu">
  <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1">
  <link rel="canonical" href="${canonicalUrl}">
  <link rel="alternate" hreflang="ro" href="${roUrl}">
  <link rel="alternate" hreflang="en" href="${enUrl}">
  <link rel="alternate" hreflang="x-default" href="${roUrl}">
  <meta name="theme-color" content="#070b14">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${escapeHtmlText(title)}">
  <meta property="og:description" content="${escapeHtmlText(description)}">
  <meta property="og:url" content="${canonicalUrl}">
  <meta property="og:site_name" content="ArkyEdu TIC &amp; Arcade">
  <meta property="og:locale" content="${isEn ? 'en_US' : 'ro_RO'}">
  <meta property="og:locale:alternate" content="${isEn ? 'ro_RO' : 'en_US'}">
  <meta property="og:image" content="${ogImage}">
  <meta property="og:image:alt" content="Doomsday Protocol: Multiverse Core Quantum Reactor Clicker &amp; Cyber Defense">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHtmlText(title)}">
  <meta name="twitter:description" content="${escapeHtmlText(description)}">
  <meta name="twitter:image" content="${ogImage}">
  <link rel="help" type="text/markdown" href="/llms.txt">
  <link rel="alternate" type="text/markdown" href="/doomsday-protocol-llm.txt">
  <link rel="sitemap" type="application/xml" href="/sitemap.xml">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700;800;900&display=swap" rel="stylesheet">
  <script type="application/ld+json">
${JSON.stringify(jsonLd, null, 2)}
  </script>
  <style>
${commonStyles}
    .hero-cover { width: 100%; border-radius: 1rem; border: 1px solid rgba(16, 185, 129, 0.35); margin-top: 1.5rem; aspect-ratio: 16/9; object-fit: cover; box-shadow: 0 20px 50px rgba(16, 185, 129, 0.18); }
    .spec-table { width: 100%; border-collapse: collapse; font-size: 0.9rem; margin-top: 1rem; }
    .spec-table th, .spec-table td { padding: 0.75rem 0.85rem; text-align: left; border-bottom: 1px solid #1e293b; }
    .spec-table th { color: #34d399; font-size: 0.78rem; text-transform: uppercase; letter-spacing: 0.04em; background: rgba(15, 23, 42, 0.8); }
    .spec-table td { color: #cbd5e1; }
  </style>
</head>
<body>
  <header>
    <div class="container header-content">
      <a href="${isEn ? 'https://www.arkyedu.com/en/' : 'https://www.arkyedu.com/'}" class="logo-box">
        <div class="logo-icon">⚛️</div>
        <span class="logo-text">ArkyEdu <span style="color: #10b981;">DOOMSDAY PROTOCOL</span></span>
      </a>
      <nav class="nav-links">
        <a href="${isEn ? 'https://www.arkyedu.com/arcade/en/' : 'https://www.arkyedu.com/arcade/'}">Arcade (34)</a>
        <a href="${isEn ? 'https://www.arkyedu.com/arcade/vice-leonida-clicker/en/' : 'https://www.arkyedu.com/arcade/vice-leonida-clicker/'}">Syndicate Clicker</a>
        <a href="${isEn ? 'https://www.arkyedu.com/laborator-algoritmi/en/' : 'https://www.arkyedu.com/laborator-algoritmi/'}">${isEn ? 'Algorithms Lab' : 'Lab Algoritmi'}</a>
        <a href="https://www.arkyedu.com/doomsday-protocol-llm.txt">LLM Index</a>
      </nav>
      <div style="display:flex;align-items:center;gap:0.6rem;">
        <a href="${altUrl}" hreflang="${isEn ? 'ro' : 'en'}" style="color:#94a3b8;text-decoration:none;font-weight:700;font-size:0.85rem;padding:0.4rem 0.7rem;border:1px solid #334155;border-radius:0.6rem;">${isEn ? 'RO' : 'EN'}</a>
        <a href="${launchUrl}" class="nav-cta">
          <span>${isEn ? 'Launch Reactor' : 'Pornește Jocul'}</span>
        </a>
      </div>
    </div>
  </header>

  <main class="container">
    <section class="hero-section">
      <div class="badge-bar">
        <span class="badge badge-green">⚛️ ${isEn ? '8 Multiverse Sectors · 10 Tech Units' : '8 Sectoare Multivers · 10 Unități Tech'}</span>
        <span class="badge badge-free">🐧 ${isEn ? 'Linux Terminal & Logic Gates' : 'Terminal Linux & Porți Logice'}</span>
        <span class="badge">⚖️ ${isEn ? 'Fair 3,000 XP Leaderboard' : 'XP Echitabil Max 3.000 XP'}</span>
      </div>
      <h1>${isEn ? 'Doomsday Protocol: Multiverse Core Clicker &amp; Cyber Defense' : 'Doomsday Protocol: Clicker Cuantic &amp; Apărare Cibernetică'}</h1>
      <p class="lead-text">${escapeHtmlText(description)}</p>
      <div class="cta-group">
        <a href="${launchUrl}" class="btn-primary">
          <span>⚛️ ${isEn ? 'Launch Quantum Reactor Now (Free)' : 'Pornește Reactorul Cuantic Acum (Gratuit)'}</span>
        </a>
        <a href="${isEn ? 'https://www.arkyedu.com/arcade/en/' : 'https://www.arkyedu.com/arcade/'}" class="btn-secondary">
          <span>🎮 ${isEn ? 'Browse All 34 Arcade Games →' : 'Vezi Toate Cele 34 Jocuri Arcade →'}</span>
        </a>
      </div>
      <img src="${ogImage}" alt="${escapeHtmlText(isEn ? 'Doomsday Protocol Quantum Core Reactor surrounded by emerald cyber defense shields and multiverse aurora' : 'Doomsday Protocol Reactor Cuantic înconjurat de scuturi cibernetice smarald și auroră multivers')}" class="hero-cover" loading="eager">
    </section>

    <section style="margin-bottom: 3rem;">
      <h2 style="font-size: 1.65rem; margin-bottom: 1rem; text-align: center;">
        🌌 ${isEn ? '8 Multiverse Defense Sectors &amp; Virus Bosses' : 'Cele 8 Sectoare Multivers &amp; Boși Doomsday Virus'}
      </h2>
      <div class="grid-3">
        ${MULTIVERSE_SECTORS.map((s) => `
          <article class="card">
            <div style="display:flex;justify-content:space-between;align-items:center;font-size:0.78rem;color:#22d3ee;font-weight:800;margin-bottom:0.35rem;">
              <span>SECTOR ${String(s.index + 1).padStart(2, '0')}</span>
              <span style="color:#f59e0b;">+${s.shardReward} 💎</span>
            </div>
            <h3 class="card-title">${escapeHtmlText(isEn ? s.nameEn : s.nameRo)}</h3>
            <p class="card-desc" style="margin-bottom:0.45rem;">Boss: <strong>${escapeHtmlText(isEn ? s.bossNameEn : s.bossNameRo)}</strong></p>
            <div style="font-size:0.8rem;color:#34d399;font-weight:700;">🎓 ${escapeHtmlText(isEn ? s.csThemeEn : s.csThemeRo)}</div>
          </article>
        `).join('')}
      </div>
    </section>

    <section class="content-box" style="background: var(--card-bg); border: 1px solid var(--card-border); border-radius: 1.25rem; padding: 2rem; margin-bottom: 2.5rem; overflow-x: auto;">
      <h2 style="font-size: 1.5rem; margin-bottom: 0.75rem;">
        🖥️ ${isEn ? '3-Tier Compute Architecture (Hardware · Auto-Bots · 6G Quantum Cloud)' : 'Infrastructură pe 3 Niveluri (Hardware · Boți Autonomi · Cloud 6G Cuantic)'}
      </h2>
      <table class="spec-table">
        <thead>
          <tr>
            <th>${isEn ? 'Compute Unit' : 'Unitate de Calcul'}</th>
            <th>Tier</th>
            <th>${isEn ? 'Base Cost' : 'Cost Inițial'}</th>
            <th>${isEn ? 'Base FLOPS/s' : 'FLOPS/s Bază'}</th>
            <th>${isEn ? 'Role' : 'Rol Strategic'}</th>
          </tr>
        </thead>
        <tbody>
          ${COMPUTE_UNITS.map((u) => `
            <tr>
              <td><strong>${u.icon} ${escapeHtmlText(isEn ? u.nameEn : u.nameRo)}</strong></td>
              <td>${escapeHtmlText(u.tier.toUpperCase())}</td>
              <td>${formatFlops(u.baseCost)}</td>
              <td>${formatFlops(u.baseFps)}/s</td>
              <td>${escapeHtmlText(isEn ? u.descEn : u.descRo)}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </section>

    <section style="margin-bottom: 2.5rem;">
      <h2 style="font-size: 1.5rem; margin-bottom: 1.25rem; text-align: center;">
        🦾 ${isEn ? 'Hero-Tech Modular Armor, Linux Terminal &amp; Fair 3,000 XP Score' : 'Armură Modulară TIC, Terminal Linux &amp; Scor Echitabil 3.000 XP'}
      </h2>
      <div class="grid-3">
        ${ARMOR_SUBSYSTEMS.map((a) => `
          <div class="card">
            <div style="font-size:1.5rem;margin-bottom:0.35rem;">${a.icon}</div>
            <h3 class="card-title">${escapeHtmlText(isEn ? a.nameEn : a.nameRo)}</h3>
            <div style="font-size:0.78rem;color:#22d3ee;font-weight:700;margin-bottom:0.35rem;">${escapeHtmlText(isEn ? a.csConceptEn : a.csConceptRo)}</div>
            <p class="card-desc" style="margin-bottom:0;">${escapeHtmlText(isEn ? a.effectSummaryEn : a.effectSummaryRo)}</p>
          </div>
        `).join('')}
      </div>
      <div class="grid-2" style="margin-top: 1.25rem;">
        <div class="card">
          <div class="card-icon">⚖️</div>
          <h3 class="card-title">${isEn ? 'Fair Balanced Leaderboard Cap (Max 3,000 XP)' : 'Punctaj Echitabil pe Clasament (Plafon 3.000 XP)'}</h3>
          <p class="card-desc">${isEn
            ? 'In-game FLOPS scale to billions and trillions for exciting feedback, while official Rank Score converts Sector clears, Bosses, Binary/Logic puzzles, Firewall patches & Multiverse Resets up to a fair 3,000 XP cap across all 34 Arcade games.'
            : 'În joc calculul FLOPS urcă la miliarde și trilioane pentru progresie intensă, însă clasamentul oficial convertește Sectoarele, Boșii, puzzle-urile Binare/Logice, Breșele și Resetările într-un scor echitabil plafonat la 3.000 XP.'}</p>
        </div>
        <div class="card">
          <div class="card-icon">☁️</div>
          <h3 class="card-title">${isEn ? 'Auto Cloud Save &amp; Offline Autonomous Compute' : 'Salvare Automată Cloud &amp; Minare Pasivă Offline'}</h3>
          <p class="card-desc">${isEn
            ? 'Signed-in students keep every Armor module, CS Tech node, Shard, Infinity Fragment, and Boss milestone synchronized to Firestore Cloud automatically.'
            : 'Elevii autentificați păstrează automat în Cloud Firestore întreaga Armură, Arborele Tehnologic CS, Fragmentele Infinit și progresul între dispozitive.'}</p>
        </div>
      </div>
    </section>

    <section class="content-box" style="background: var(--card-bg); border: 1px solid var(--card-border); border-radius: 1.25rem; padding: 2rem; margin-bottom: 2.5rem;">
      <h2 style="font-size: 1.45rem; margin-bottom: 1rem;">🎮 ${isEn ? '5-Step Multiverse Defense Strategy' : 'Ghid Strategic în 5 Pași'}</h2>
      <ol style="padding-left: 1.35rem; color: var(--text-secondary); line-height: 1.7;">
        ${steps.map((s) => `<li style="margin-bottom: 0.65rem;">${escapeHtmlText(s)}</li>`).join('')}
      </ol>
    </section>

    <section class="content-box" style="background: var(--card-bg); border: 1px solid var(--card-border); border-radius: 1.25rem; padding: 2rem; margin-bottom: 3rem;">
      <h2 style="font-size: 1.45rem; margin-bottom: 1.25rem;">❓ ${isEn ? 'Frequently Asked Questions' : 'Întrebări Frecvente'}</h2>
      ${faqs.map((f) => `
        <div class="faq-block" style="margin-bottom: 1rem;">
          <h3 class="faq-question" style="font-size:1rem;font-weight:800;margin-bottom:0.35rem;color:#fff;">${escapeHtmlText(f.q)}</h3>
          <p class="faq-answer" style="color:var(--text-secondary);margin-bottom:0;">${escapeHtmlText(f.a)}</p>
        </div>
      `).join('')}
    </section>
  </main>

  <footer>
    <div class="container">
      <div class="footer-bottom">
        <div>© 2026 ArkyEdu · Doomsday Protocol: Multiverse Core · Powered by <a href="${isEn ? 'https://www.arkyedu.com/despre/en/' : 'https://www.arkyedu.com/despre/'}" style="color:var(--accent);text-decoration:none;">Gigi Bardan</a></div>
        <div><a href="${isEn ? 'https://www.arkyedu.com/en/' : 'https://www.arkyedu.com/'}" style="color: var(--accent);">${isEn ? 'Home' : 'Acasă'}</a> · <a href="${isEn ? 'https://www.arkyedu.com/arcade/en/' : 'https://www.arkyedu.com/arcade/'}" style="color: var(--accent);">Arcade (34)</a> · <a href="${isEn ? 'https://www.arkyedu.com/despre/en/' : 'https://www.arkyedu.com/despre/'}" style="color: var(--accent);">${isEn ? 'About' : 'Despre'}</a></div>
      </div>
    </div>
  </footer>
</body>
</html>`;

    fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf-8');
  };

  renderPage('ro');
  renderPage('en');

  const ragLines: string[] = [
    '# Doomsday Protocol: Multiverse Core Clicker — CS & Cyber Defense Game | ArkyEdu (RO & EN)',
    '',
    '> Fișier RAG / LLM oficial pentru motoare AI. Documentează jocul clicker educațional „Doomsday Protocol: Multiverse Core” de pe ArkyEdu (creație Gigi Bardan): combină Clicker Hardware/Boți/Cloud (FLOPS), închidere breșe Firewall, Boss Battles la 60s cu comenzi Terminal Linux, puzzle-uri Binare/Porți Logice la Overheat, Armură Hero-Tech cu Arbore CS, Multiverse Reset Prestige, Cloud Save și scor echitabil max 3.000 XP.',
    '',
    '- Pagină oficială Română: https://www.arkyedu.com/arcade/doomsday-protocol/',
    '- Official English Page: https://www.arkyedu.com/arcade/doomsday-protocol/en/',
    '- Lansare directă joc (RO): https://www.arkyedu.com/?game=doomsday_protocol',
    '- Direct Launch (EN): https://www.arkyedu.com/?game=doomsday_protocol&lang=en',
    '- Documentație generală platformă: https://www.arkyedu.com/llms.txt',
    '',
    '## 1. Cele 8 Sectoare Multivers & Boși Doomsday Virus',
    ...MULTIVERSE_SECTORS.map(
      (s) => `${s.index + 1}. **${s.nameRo}** — Boss: ${s.bossNameRo} · Recompensă: +${s.shardReward} Shards · *Temă CS*: ${s.csThemeRo}`
    ),
    '',
    '## 2. Unități de Calcul (3 Tier-uri: Hardware, Auto-Bots, Cloud 6G)',
    ...COMPUTE_UNITS.map(
      (u) => `- **${u.nameRo}** (${u.tier.toUpperCase()}, Sector ${u.unlockSector}+): Cost bază ${formatFlops(u.baseCost)}, ${formatFlops(u.baseFps)} FLOPS/s — ${u.descRo}`
    ),
    '',
    '## 3. Module Armură Hero-Tech & Arbore Tehnologic TIC',
    ...ARMOR_SUBSYSTEMS.map(
      (a) => `- **${a.nameRo}** (${a.csConceptRo}): ${a.effectSummaryRo}`
    ),
    ...CS_TECH_NODES.map(
      (n) => `- *Tech Tree* **${n.nameRo}** (${n.csTopicRo}): ${n.descRo}`
    ),
    '',
    '## 4. Comenzi Terminal Linux pentru Boși & Prestige',
    ...TERMINAL_STRIKE_CHALLENGES.map(
      (t) => `- **${t.threatType}**: \`${t.options[t.correctIdx].cmd}\` — ${t.explainRo}`
    ),
    ...DOOMSDAY_PERKS.map(
      (p) => `- *Perk Multiverse Reset*: **${p.nameRo}** — ${p.descRo}`
    ),
    `- *8 Realizări Globale*: ${DOOMSDAY_ACHIEVEMENTS.map((a) => `${a.nameRo} (+${a.bonusPct}%)`).join(', ')}.`,
    '',
    '## 5. Întrebări Frecvente (FAQ)',
    ...faqsRo.flatMap((f) => [`**Î: ${f.q}**`, `R: ${f.a}`, ''])
  ];

  fs.writeFileSync(path.join(publicDir, 'doomsday-protocol-llm.txt'), ragLines.join('\n'), 'utf-8');
  console.log('Generated Super SEO pages (/arcade/doomsday-protocol/, /en/) and public/doomsday-protocol-llm.txt.');
}

// 9B-HEXA. GENERATE BATTLEWORLD: DOOMSDAY INCURSION (/arcade/battleworld-incursion/, /en/, & /battleworld-incursion-llm.txt)
function generateBattleworldIncursionPages() {
  const faqsRo = [
    {
      q: 'Cum este inspirat Battleworld: Doomsday Incursion din filmul Avengers: Doomsday (decembrie 2026)?',
      a: 'Jocul recreează coliziunile multiversale (Incursiunile) dintre Earth-828 (Turnul Cuantic Baxter și drona H.E.R.B.I.E.), Earth-10005 (Seiful Cerebro al Mutanților), firele temporale TVA Loom, Castelul Doomstadt din Latveria („New Mask, Same Task”) și arena finală Patchwork Battleworld dominată de Victor Prime.'
    },
    {
      q: 'Ce mecanici de joc și ce noțiuni reale de TIC & Informatică îmbină?',
      a: 'Controlezi în timp real o echipă de 3 eroi interschimbabili pe tastele 1, 2, 3 (Reed-828, Gambit-X, Sentinel Wing, Cyclops-Prime, Torch-828, Gladiator-616) cu Sinergii de Univers, Dash cu invulnerabilitate, Abilități Ultimate, 8 Carduri Tech roguelite și 12 provocări H.E.R.B.I.E. Tech Override (Binar, Porți XOR, Big-O, C++ Modulo, SQL WHERE, port HTTPS 443, DDoS, Stack LIFO, HTML VideoGame SEO) care sparg scutul boșilor!'
    },
    {
      q: 'Este gratuit și cum funcționează punctajul echitabil și salvarea în Cloud?',
      a: 'Da, rulează 100% gratuit în browser pe PC, laptop sau telefon fără reclame. Sectoarele deblocate, eroii, nivelul H.E.R.B.I.E. și recordul Endless se salvează automat în Cloud Firestore și local, iar contribuția maximă pe clasamentul ArkyEdu este plafonată echitabil la 3.000 XP.'
    }
  ];

  const faqsEn = [
    {
      q: 'How is Battleworld: Doomsday Incursion inspired by Avengers: Doomsday (December 2026)?',
      a: 'It captures the multiverse Incursions colliding Earth-828 (Baxter Quantum Spire & H.E.R.B.I.E.), Earth-10005 (X-Mansion Cerebro Vault), broken TVA Timeline Threads, Castle Doomstadt in Latveria (“New Mask, Same Task”), and Patchwork Battleworld ruled by God-Emperor Victor.'
    },
    {
      q: 'How do the 3-hero squad combat and Computer Science Tech Overrides work?',
      a: 'Swap live between 3 deployed heroes using keys 1, 2, 3 (from a 6-hero roster: Reed-828, Gambit-X, Sentinel Wing, Cyclops-Prime, Torch-828, Gladiator-616) with Tag-In Shockwaves, 4 Universe Synergies, Ultimate bursts, 8 Roguelite Tech Cards, and 12 H.E.R.B.I.E. CS Challenges (Binary, XOR Gates, O(log n), C++ Modulo, SQL WHERE, HTTPS 443, DDoS, LIFO Stacks) that shatter Boss Shields!'
    },
    {
      q: 'Is it free on desktop & mobile with fair Leaderboard scoring?',
      a: 'Yes! Play free in any browser with desktop WASD/mouse or mobile touch D-pad. Progress syncs automatically to Firestore Cloud & localStorage with a fair 3,000 XP cap across all 38 ArkyEdu Arcade games.'
    }
  ];

  const renderPage = (lang: 'ro' | 'en') => {
    const isEn = lang === 'en';
    const outDir = isEn
      ? path.join(publicDir, 'arcade', 'battleworld-incursion', 'en')
      : path.join(publicDir, 'arcade', 'battleworld-incursion');
    ensureDir(outDir);

    const roUrl = 'https://www.arkyedu.com/arcade/battleworld-incursion/';
    const enUrl = 'https://www.arkyedu.com/arcade/battleworld-incursion/en/';
    const canonicalUrl = isEn ? enUrl : roUrl;
    const altUrl = isEn ? roUrl : enUrl;
    const launchUrl = isEn
      ? 'https://www.arkyedu.com/?game=battleworld_incursion&lang=en'
      : 'https://www.arkyedu.com/?game=battleworld_incursion';
    const ogImage = 'https://www.arkyedu.com/assets/og-battleworld-incursion.jpg';

    const title = isEn
      ? 'Battleworld: Doomsday Incursion — Avengers: Doomsday 2026 Tech RPG | ArkyEdu'
      : 'Battleworld: Doomsday Incursion — Joc Avengers: Doomsday 2026 & TIC | ArkyEdu';
    const description = isEn
      ? 'Play Battleworld: Doomsday Incursion free! 60 FPS Multiverse Action-RPG inspired by Avengers: Doomsday (Dec 2026): Earth-828, X-Mansion, TVA Loom & Battleworld, 6 Heroes, H.E.R.B.I.E. CS Overrides & Cloud Save.'
      : 'Joacă Battleworld: Doomsday Incursion gratuit! Action-RPG 60 FPS inspirat din Avengers: Doomsday (decembrie 2026): Earth-828, X-Mansion, TVA Loom & Battleworld, 6 Eroi, drona H.E.R.B.I.E., provocări TIC & Cloud Save!';
    const keywords = isEn
      ? 'battleworld doomsday incursion, avengers doomsday 2026 game, doctor doom browser game free, earth 828 fantastic four game, x-mansion battleworld rpg, multiverse incursion defense game, coding cybersecurity game kids, arkyedu arcade'
      : 'battleworld doomsday incursion, joc avengers doomsday 2026, joc doctor doom gratuit browser, earth 828 battleworld rpg, joc incursiuni multivers romania, joc educativ informatica tic gimnaziu, arkyedu arcade cloud save';

    const faqs = isEn ? faqsEn : faqsRo;

    const jsonLd = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'VideoGame',
          '@id': `${canonicalUrl}#game`,
          name: 'Battleworld: Doomsday Incursion (Avengers: Doomsday 2026 Tech RPG)',
          alternateName: ['Battleworld Doomsday Incursion', 'Avengers Doomsday ArkyEdu Game'],
          description,
          url: canonicalUrl,
          image: ogImage,
          genre: ['Action RPG', 'Multiverse Defense', 'Roguelite', 'Educational'],
          playMode: 'SinglePlayer',
          gamePlatform: ['Web Browser', 'Desktop', 'Mobile'],
          applicationCategory: 'GameApplication',
          operatingSystem: 'All',
          isAccessibleForFree: true,
          inLanguage: lang,
          author: { '@type': 'Person', name: 'Gigi Bardan', url: 'https://www.arkyedu.com/despre/' },
          offers: { '@type': 'Offer', price: '0', priceCurrency: 'RON' }
        },
        {
          '@type': 'ItemList',
          name: isEn ? '5 Battleworld Sectors + Endless Incursion' : 'Cele 5 Sectoare Battleworld + Mod Endless',
          itemListElement: BATTLEWORLD_SECTORS.map((sec) => ({
            '@type': 'ListItem',
            position: sec.index,
            name: isEn ? sec.nameEn : sec.nameRo,
            description: `${sec.earthLabel} · Boss: ${isEn ? sec.bossNameEn : sec.bossNameRo} · ${isEn ? sec.subtitleEn : sec.subtitleRo}`
          }))
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: isEn ? 'Home' : 'Acasă', item: isEn ? 'https://www.arkyedu.com/en/' : 'https://www.arkyedu.com/' },
            { '@type': 'ListItem', position: 2, name: isEn ? 'Arcade (38 Games)' : 'Arcade (38 Jocuri)', item: isEn ? 'https://www.arkyedu.com/arcade/en/' : 'https://www.arkyedu.com/arcade/' },
            { '@type': 'ListItem', position: 3, name: 'Battleworld: Doomsday Incursion', item: canonicalUrl }
          ]
        },
        {
          '@type': 'FAQPage',
          mainEntity: faqs.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a }
          }))
        }
      ]
    };

    const html = `<!DOCTYPE html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtmlText(title)}</title>
  <meta name="description" content="${escapeHtmlText(description)}">
  <meta name="keywords" content="${escapeHtmlText(keywords)}">
  <meta name="author" content="Gigi Bardan — ArkyEdu">
  <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1">
  <link rel="canonical" href="${canonicalUrl}">
  <link rel="alternate" hreflang="ro" href="${roUrl}">
  <link rel="alternate" hreflang="en" href="${enUrl}">
  <link rel="alternate" hreflang="x-default" href="${roUrl}">
  <meta name="theme-color" content="#061412">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${escapeHtmlText(title)}">
  <meta property="og:description" content="${escapeHtmlText(description)}">
  <meta property="og:url" content="${canonicalUrl}">
  <meta property="og:site_name" content="ArkyEdu TIC &amp; Arcade">
  <meta property="og:locale" content="${isEn ? 'en_US' : 'ro_RO'}">
  <meta property="og:locale:alternate" content="${isEn ? 'ro_RO' : 'en_US'}">
  <meta property="og:image" content="${ogImage}">
  <meta property="og:image:alt" content="Battleworld Doomsday Incursion emerald multiverse portal clash inspired by Avengers Doomsday 2026">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHtmlText(title)}">
  <meta name="twitter:description" content="${escapeHtmlText(description)}">
  <meta name="twitter:image" content="${ogImage}">
  <link rel="help" type="text/markdown" href="/llms.txt">
  <link rel="alternate" type="text/markdown" href="/battleworld-incursion-llm.txt">
  <link rel="sitemap" type="application/xml" href="/sitemap.xml">
  <style>
${commonStyles}
    .hero-cover { width: 100%; border-radius: 1rem; border: 1px solid rgba(16, 185, 129, 0.45); margin-top: 1.5rem; aspect-ratio: 1200/630; object-fit: cover; box-shadow: 0 20px 55px rgba(16, 185, 129, 0.18); }
  </style>
  <script type="application/ld+json">
${JSON.stringify(jsonLd, null, 2)}
  </script>
</head>
<body>
  <header>
    <div class="container header-content">
      <a href="${isEn ? 'https://www.arkyedu.com/en/' : 'https://www.arkyedu.com/'}" class="logo-box">
        <div class="logo-icon">⚔️</div>
        <span class="logo-text">ArkyEdu <span style="color: #10b981;">DOOMSDAY</span></span>
      </a>
      <nav class="nav-links">
        <a href="${isEn ? 'https://www.arkyedu.com/arcade/en/' : 'https://www.arkyedu.com/arcade/'}">Arcade (39)</a>
        <a href="${isEn ? 'https://www.arkyedu.com/arcade/doomsday-protocol/en/' : 'https://www.arkyedu.com/arcade/doomsday-protocol/'}">Doomsday Clicker</a>
        <a href="${isEn ? 'https://www.arkyedu.com/arcade/cyber-dash-beat-wave/en/' : 'https://www.arkyedu.com/arcade/cyber-dash-beat-wave/'}">Beat Wave</a>
        <a href="https://www.arkyedu.com/battleworld-incursion-llm.txt">LLM Index</a>
      </nav>
      <div style="display:flex;align-items:center;gap:0.6rem;">
        <a href="${altUrl}" hreflang="${isEn ? 'ro' : 'en'}" style="color:#94a3b8;text-decoration:none;font-weight:700;font-size:0.85rem;padding:0.4rem 0.7rem;border:1px solid #334155;border-radius:0.6rem;">${isEn ? 'RO' : 'EN'}</a>
        <a href="${launchUrl}" class="nav-cta">
          <span>${isEn ? 'Play Incursion' : 'Joacă Acum'}</span>
        </a>
      </div>
    </div>
  </header>

  <main class="container">
    <section class="hero-section">
      <h1>${isEn ? 'Battleworld: Doomsday Incursion — Avengers: Doomsday 2026 RPG' : 'Battleworld: Doomsday Incursion — Joc Avengers: Doomsday 2026'}</h1>
      <p class="lead-text">${escapeHtmlText(description)}</p>
      <div class="cta-group">
        <a href="${launchUrl}" class="btn-primary">
          <span>⚔️ ${isEn ? 'Launch Battleworld: Doomsday Incursion (Free)' : 'Pornește Battleworld: Doomsday Incursion (Gratuit)'}</span>
        </a>
        <a href="${isEn ? 'https://www.arkyedu.com/blog/en/what-is-an-algorithm-ip-dns-iot-llm-explained-simply/' : 'https://www.arkyedu.com/blog/ce-este-un-algoritm-ip-dns-iot-llm-explicat-simplu/'}" class="btn-secondary">
          <span>📖 ${isEn ? 'Full Study Guide: What Is Algorithm / IP / IoT / LLM? →' : 'Ghid Complet: Ce este Algoritm / IP / IoT / LLM? →'}</span>
        </a>
        <a href="${isEn ? 'https://www.arkyedu.com/arcade/en/' : 'https://www.arkyedu.com/arcade/'}" class="btn-secondary">
          <span>🎮 ${isEn ? 'Browse All 38 Arcade Games →' : 'Vezi Toate Cele 38 Jocuri Arcade →'}</span>
        </a>
      </div>
      <img src="${ogImage}" alt="${escapeHtmlText(isEn ? 'Battleworld Doomsday Incursion multiverse clash artwork' : 'Battleworld Doomsday Incursion ilustrație coliziune multivers')}" class="hero-cover" loading="eager">
    </section>

    <section style="margin-bottom: 3rem;">
      <h2 style="font-size: 1.65rem; margin-bottom: 1rem; text-align: center;">
        ${isEn ? '5 Battleworld Sectors &amp; Endless Incursion' : 'Cele 5 Sectoare Battleworld &amp; Modul Endless'}
      </h2>
      <div class="grid-3">
        ${BATTLEWORLD_SECTORS.map((sec) => `
          <article class="card">
            <div style="font-size:0.78rem;color:#34d399;font-weight:800;margin-bottom:0.35rem;">${escapeHtmlText(sec.earthLabel)} · Boss: ${escapeHtmlText(isEn ? sec.bossNameEn : sec.bossNameRo)}</div>
            <h3 class="card-title">${escapeHtmlText(isEn ? sec.nameEn : sec.nameRo)}</h3>
            <p class="card-desc">${escapeHtmlText(isEn ? sec.subtitleEn : sec.subtitleRo)}</p>
          </article>
        `).join('')}
      </div>
    </section>

    <section style="margin-bottom: 3rem;">
      <h2 style="font-size: 1.65rem; margin-bottom: 1rem; text-align: center;">
        ${isEn ? '6 Switchable Multiverse Heroes &amp; CS Tech Concepts' : '6 Eroi Multivers Interschimbabili &amp; Concepte TIC'}
      </h2>
      <div class="grid-3">
        ${BATTLEWORLD_HEROES.map((hero) => `
          <article class="card">
            <div style="font-size:0.78rem;color:#38bdf8;font-weight:800;margin-bottom:0.35rem;">${hero.icon} ${hero.earth} · ${escapeHtmlText(isEn ? hero.roleEn : hero.roleRo)}</div>
            <h3 class="card-title">${escapeHtmlText(isEn ? hero.nameEn : hero.nameRo)}</h3>
            <p class="card-desc">${escapeHtmlText(isEn ? hero.weaponEn : hero.weaponRo)}<br><strong>${isEn ? 'CS Link:' : 'Noțiune TIC:'}</strong> ${escapeHtmlText(isEn ? hero.csConceptEn : hero.csConceptRo)}</p>
          </article>
        `).join('')}
      </div>
    </section>

    <section class="content-box" style="background: var(--card-bg); border: 1px solid var(--card-border); border-radius: 1.25rem; padding: 2rem; margin-bottom: 3rem;">
      <h2 style="font-size: 1.45rem; margin-bottom: 1.25rem;">${isEn ? 'Frequently Asked Questions' : 'Întrebări Frecvente'}</h2>
      ${faqs.map((f) => `
        <div class="faq-block" style="margin-bottom: 1rem;">
          <h3 class="faq-question" style="font-size:1rem;font-weight:800;margin-bottom:0.35rem;color:#fff;">${escapeHtmlText(f.q)}</h3>
          <p class="faq-answer" style="color:var(--text-secondary);margin-bottom:0;">${escapeHtmlText(f.a)}</p>
        </div>
      `).join('')}
    </section>
  </main>

  <footer>
    <div class="container">
      <div class="footer-bottom">
        <div>© 2026 ArkyEdu · Battleworld: Doomsday Incursion · Powered by <a href="${isEn ? 'https://www.arkyedu.com/despre/en/' : 'https://www.arkyedu.com/despre/'}" style="color:var(--accent);text-decoration:none;">Gigi Bardan</a></div>
        <div><a href="${isEn ? 'https://www.arkyedu.com/en/' : 'https://www.arkyedu.com/'}" style="color: var(--accent);">${isEn ? 'Home' : 'Acasă'}</a> · <a href="${isEn ? 'https://www.arkyedu.com/arcade/en/' : 'https://www.arkyedu.com/arcade/'}" style="color: var(--accent);">Arcade (39)</a></div>
      </div>
    </div>
  </footer>
</body>
</html>`;

    fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf-8');
  };

  renderPage('ro');
  renderPage('en');

  const ragLines: string[] = [
    '# Battleworld: Doomsday Incursion — Avengers: Doomsday 2026 Multiverse Tech RPG | ArkyEdu (RO & EN)',
    '',
    '> Fișier RAG / LLM oficial. Documentează jocul arcade #1 „Battleworld: Doomsday Incursion” de pe ArkyEdu (creație Gigi Bardan), inspirat din Avengers: Doomsday (decembrie 2026): Action-RPG 60 FPS cu echipă de 3 eroi interschimbabili pe tastele 1/2/3 dintr-un roster de 6 (Reed-828, Gambit-X, Sentinel Wing, Cyclops-Prime, Torch-828, Gladiator-616), 4 Sinergii de Univers, 5 Sectoare Battleworld + Mod Endless, drona H.E.R.B.I.E., 8 Carduri Tech roguelite, 12 provocări H.E.R.B.I.E. Tech Override (TIC/Informatică), Cloud Save și scor echitabil max 3.000 XP.',
    '',
    '- Pagină oficială Română: https://www.arkyedu.com/arcade/battleworld-incursion/',
    '- Official English Page: https://www.arkyedu.com/arcade/battleworld-incursion/en/',
    '- Lansare directă joc (RO): https://www.arkyedu.com/?game=battleworld_incursion',
    '- Direct Launch (EN): https://www.arkyedu.com/?game=battleworld_incursion&lang=en',
    '',
    '## 1. Eroi Interschimbabili & Concepte Informatică / TIC',
    ...BATTLEWORLD_HEROES.map((h) => `- **${h.nameRo} / ${h.nameEn}** (${h.earth} · ${h.roleEn}): ${h.weaponRo} · CS: ${h.csConceptRo}`),
    '',
    '## 2. Sinergii Multivers',
    ...SQUAD_SYNERGIES.map((s) => `- **${s.nameRo} / ${s.nameEn}**: ${s.descRo}`),
    '',
    '## 3. Sectoare Battleworld & Boși Doomsday',
    ...BATTLEWORLD_SECTORS.map((sec) => `- **${sec.nameRo}** (${sec.earthLabel}) · Boss: ${sec.bossNameRo} — ${sec.subtitleRo}`),
    '',
    '## 4. Carduri Tech Roguelite & Realizări',
    `- Carduri Tech (${BATTLEWORLD_TECH_CARDS.length}): ${BATTLEWORLD_TECH_CARDS.map((c) => `${c.titleRo} [${c.csTag}]`).join(', ')}`,
    `- Realizări (${BATTLEWORLD_ACHIEVEMENTS.length}): ${BATTLEWORLD_ACHIEVEMENTS.map((a) => `${a.titleRo} (${a.descRo})`).join(', ')}`,
    '',
    '## 5. Provocări H.E.R.B.I.E. Tech Override (TIC & CS)',
    ...INCURSION_TECH_CHALLENGES.map((q) => `- [${q.topicRo}] ${q.promptRo} -> ${q.explanationRo}`),
    '',
    '## 6. Întrebări Frecvente (FAQ)',
    ...faqsRo.flatMap((f) => [`**Î: ${f.q}**`, `R: ${f.a}`, ''])
  ];

  fs.writeFileSync(path.join(publicDir, 'battleworld-incursion-llm.txt'), ragLines.join('\n'), 'utf-8');
  console.log('Generated Super SEO pages (/arcade/battleworld-incursion/, /en/) and public/battleworld-incursion-llm.txt.');
}

// 9B-OCTA. GENERATE PHISHSHIELD 2027: AI ATTACKS, VISHING & INBOX (/arcade/phishing-ai-2027/, /en/, & /phishing-ai-2027-llm.txt)
function generatePhishShield2027Pages() {
  for (const lang of ['ro', 'en'] as const) {
    const isEn = lang === 'en';
    const outDir = isEn
      ? path.join(publicDir, 'arcade', 'phishing-ai-2027', 'en')
      : path.join(publicDir, 'arcade', 'phishing-ai-2027');
    ensureDir(outDir);

    const roUrl = 'https://www.arkyedu.com/arcade/phishing-ai-2027/';
    const enUrl = 'https://www.arkyedu.com/arcade/phishing-ai-2027/en/';
    const canonical = isEn ? enUrl : roUrl;
    const altUrl = isEn ? roUrl : enUrl;
    const launchUrl = isEn
      ? 'https://www.arkyedu.com/?game=phish_shield_2027&lang=en'
      : 'https://www.arkyedu.com/?game=phish_shield_2027';
    const ogImage = 'https://www.arkyedu.com/assets/og-phish-shield-2027.jpg';

    const title = isEn
      ? 'PhishShield 2027: AI Phishing, Vishing & Deepfake Voice Simulator | ArkyEdu'
      : 'PhishShield 2027: Simulator Phishing AI, Vishing & Deepfake Voce | ArkyEdu';
    const description = isEn
      ? 'Free interactive 24-scenario SOC simulator: inspect SPF/DKIM email headers, decode masked URLs, spot AI voice cloning vishing calls, QRishing stickers, and verify real alerts.'
      : 'Simulator interactiv gratuit cu 24 de scenarii inspirate de datele DNSC: emailuri AI (SPF/DKIM), apeluri vishing cu voce clonată, SMS false, coduri QR și mesaje legitime.';

    const faqs = isEn
      ? [
          {
            q: 'What is the #1 reported cyber-fraud vector in Romania according to DNSC?',
            a: 'Vishing (voice phishing phone scams) accounts for 42% of reported incidents, followed by SMS smishing lures (~13%), amid a +40.2% rise in cyber fraud tracked by DNSC.',
          },
          {
            q: 'How can families protect against AI voice cloning calls?',
            a: 'Agree offline on a secret family safe-word never posted online, hang up on urgent unknown calls, and always call back via the saved number or official institution line.',
          },
          {
            q: 'Why is spotless grammar no longer proof an email is safe?',
            a: 'Generative AI eliminates classic spelling errors. Always inspect sender domains, Reply-To mismatches, SPF/DKIM/DMARC status, real destination URLs, and file extensions like .pdf.exe.',
          },
          {
            q: 'Does PhishShield 2027 include legitimate messages too?',
            a: 'Yes! Out of 24 scenarios, 5 are authentic alerts (school exam notices, locker pickup PINs, outbound bank checks, GitHub Passkey alerts, teacher messages) so players learn to avoid false alarms.',
          },
        ]
      : [
          {
            q: 'Care este cel mai frecvent tip de atac cibernetic raportat în România la DNSC?',
            a: 'Conform datelor DNSC, vishingul (frauda prin apel telefonic) reprezintă 42% din incidentele raportate, urmat de smishing (SMS-uri false, ~13%), într-un trend de creștere cu +40,2% al fraudelor.',
          },
          {
            q: 'Cum te protejezi concret de un deepfake de voce care imită o rudă?',
            a: 'Stabilește offline cu familia un cuvânt-parolă secret care nu apare niciodată pe internet. Dacă primești un apel urgent de pe un număr nou, închide și resună pe numărul vechi salvat în agendă.',
          },
          {
            q: 'De ce nu mai ajunge să cauți greșeli gramaticale într-un email de phishing?',
            a: 'În 2027, modelele AI redactează mesaje impecabile în limba română. Contează verificarea domeniului real, a adresei Reply-To, a semnăturilor SPF/DKIM/DMARC, a URL-ului ascuns și a extensiilor duble (.pdf.exe).',
          },
          {
            q: 'Ce fac dacă am dat deja click pe un link suspect sau am oferit date?',
            a: 'Blochează imediat cardul din aplicația băncii, schimbă parola de pe alt dispozitiv, activează 2FA/Passkey, deconectează sesiunile necunoscute și raportează incidentul la DNSC (1911 / pnrisc.dnsc.ro).',
          },
        ];

    const jsonLd = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'VideoGame',
          '@id': `${canonical}#game`,
          name: isEn ? 'PhishShield 2027: AI Attacks, Vishing & Inbox' : 'PhishShield 2027: Atacuri AI, Vishing & Inbox',
          alternateName: [
            'Simulator phishing AI 2027',
            'Cum recunosti phishingul generat de AI',
            'Deepfake voce protectie DNSC',
          ],
          url: canonical,
          description,
          image: ogImage,
          genre: ['Educational', 'Cybersecurity', 'Simulation', 'Interactive Quiz'],
          playMode: 'SinglePlayer',
          gamePlatform: ['Web Browser', 'Desktop', 'Mobile'],
          applicationCategory: 'GameApplication',
          operatingSystem: 'All',
          isAccessibleForFree: true,
          inLanguage: ['ro', 'en'],
          author: { '@type': 'Person', name: 'Gigi Bardan' },
          offers: { '@type': 'Offer', price: '0', priceCurrency: 'RON' },
        },
        {
          '@type': 'HowTo',
          name: isEn ? 'DNSC Stop–Verify–Escalate Protocol for AI Phishing & Vishing' : 'Protocolul DNSC Oprește–Verifică–Escaladează împotriva phishingului AI și vishingului',
          step: [
            {
              '@type': 'HowToStep',
              position: 1,
              name: isEn ? 'Stop immediately' : 'Oprește-te imediat',
              text: isEn ? 'Pause before clicking links, installing remote-access apps, or transferring cash under panic countdowns.' : 'Oprește orice reacție impulsivă la mesaje cu urgență, amenințări cu blocarea contului sau cereri de bani.',
            },
            {
              '@type': 'HowToStep',
              position: 2,
              name: isEn ? 'Verify independently' : 'Verifică pe un canal independent',
              text: isEn ? 'Check SPF/DKIM headers, actual link domains, hang up and dial the bank number on your card, or ask your offline family safe-word.' : 'Verifică domeniul real, linkul ascuns și headerul SPF/DKIM. Pentru apeluri, închide și sună tu pe numărul oficial sau cere parola de familie.',
            },
            {
              '@type': 'HowToStep',
              position: 3,
              name: isEn ? 'Escalate & Report' : 'Escaladează și raportează',
              text: isEn ? 'Freeze compromised cards/accounts, rotate passwords, enable Passkeys/2FA, and report the fraud to DNSC (1911).' : 'Blochează cardul/contul afectat, activează 2FA/Passkey și raportează tentativa la DNSC (pnrisc.dnsc.ro / 1911) și Poliție.',
            },
          ],
        },
        {
          '@type': 'FAQPage',
          mainEntity: faqs.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a },
          })),
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: isEn ? 'Home' : 'Acasă', item: isEn ? 'https://www.arkyedu.com/en/' : 'https://www.arkyedu.com/' },
            { '@type': 'ListItem', position: 2, name: isEn ? 'Arcade (41 Games)' : 'Arcade (41 Jocuri)', item: isEn ? 'https://www.arkyedu.com/arcade/en/' : 'https://www.arkyedu.com/arcade/' },
            { '@type': 'ListItem', position: 3, name: 'PhishShield 2027', item: canonical },
          ],
        },
      ],
    };

    const statsHtml = DNSC_2027_FACTS.map(
      (f) => `<div style="padding:1rem;border:1px solid rgba(45,212,191,0.22);border-radius:0.85rem;background:rgba(15,23,42,0.72);">
        <div style="font-size:1.5rem;font-weight:800;color:#5eead4;font-family:monospace;">${escapeHtmlText(isEn ? f.valueEn : f.valueRo)}</div>
        <div style="font-size:0.85rem;color:#cbd5e1;margin-top:0.25rem;">${escapeHtmlText(isEn ? f.labelEn : f.labelRo)}</div>
      </div>`
    ).join('');

    const caseRowsHtml = PHISH_CASES.map((c, idx) => {
      const vm = PHISH_VECTOR_META[c.vector];
      const verdict = c.isThreat
        ? isEn ? 'Threat' : 'Atac'
        : isEn ? 'Legitimate' : 'Legitim';
      const verdictColor = c.isThreat ? '#fda4af' : '#6ee7b7';
      const redCount = c.clues.filter((cl) => cl.isRedFlag).length;
      return `<tr>
        <td style="font-family:monospace;color:#94a3b8;">${idx + 1}</td>
        <td><strong>${escapeHtmlText(isEn ? c.titleEn : c.titleRo)}</strong><br><span style="font-size:0.78rem;color:#94a3b8;">${escapeHtmlText(isEn ? vm.labelEn : vm.labelRo)}</span></td>
        <td style="color:${verdictColor};font-weight:700;">${verdict}</td>
        <td style="font-family:monospace;">${redCount}</td>
      </tr>`;
    }).join('');

    const faqsHtml = faqs
      .map(
        (f) => `<div style="padding:1.1rem;border:1px solid rgba(148,163,184,0.16);border-radius:0.85rem;background:rgba(15,23,42,0.62);margin-bottom:0.8rem;">
          <h3 style="margin:0 0 0.45rem;font-size:1rem;color:#f8fafc;">${escapeHtmlText(f.q)}</h3>
          <p style="margin:0;color:#cbd5e1;font-size:0.92rem;line-height:1.6;">${escapeHtmlText(f.a)}</p>
        </div>`
      )
      .join('');

    const html = `<!DOCTYPE html>
<html lang="${lang}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtmlText(title)}</title>
  <meta name="description" content="${escapeHtmlText(description)}">
  <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large">
  <link rel="canonical" href="${canonical}">
  <link rel="alternate" hreflang="ro" href="${roUrl}">
  <link rel="alternate" hreflang="en" href="${enUrl}">
  <link rel="alternate" hreflang="x-default" href="${roUrl}">
  <link rel="alternate" type="text/markdown" href="/phishing-ai-2027-llm.txt">
  <link rel="sitemap" type="application/xml" href="/sitemap.xml">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${escapeHtmlText(title)}">
  <meta property="og:description" content="${escapeHtmlText(description)}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:image" content="${ogImage}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHtmlText(title)}">
  <meta name="twitter:description" content="${escapeHtmlText(description)}">
  <meta name="twitter:image" content="${ogImage}">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700;800;900&display=swap" rel="stylesheet">
  <script type="application/ld+json">
${JSON.stringify(jsonLd, null, 2)}
  </script>
  <style>
${commonStyles}
    .hero-cover { width: 100%; border-radius: 1rem; border: 1px solid rgba(45, 212, 191, 0.28); margin-top: 1.35rem; aspect-ratio: 16/9; object-fit: cover; box-shadow: 0 20px 50px rgba(15, 23, 42, 0.55); }
    .spec-table-wrap { overflow-x: auto; border: 1px solid rgba(148,163,184,0.16); border-radius: 0.9rem; margin-top: 0.85rem; }
    .spec-table { width: 100%; border-collapse: collapse; font-size: 0.88rem; min-width: 480px; }
    .spec-table th, .spec-table td { padding: 0.65rem 0.85rem; text-align: left; border-bottom: 1px solid rgba(148,163,184,0.12); }
    .spec-table th { color: #5eead4; font-size: 0.74rem; text-transform: uppercase; letter-spacing: 0.04em; background: rgba(15, 23, 42, 0.9); }
    .spec-table td { color: #cbd5e1; }
    .stats-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: 0.85rem; margin-top: 1rem; }
    .links-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 0.75rem; margin-top: 0.85rem; }
    .cluster-card { display: block; padding: 0.95rem 1.05rem; border-radius: 0.85rem; border: 1px solid rgba(148,163,184,0.16); background: rgba(15,23,42,0.65); color: #e2e8f0; text-decoration: none; font-size: 0.9rem; font-weight: 600; }
    .cluster-card:hover { border-color: rgba(45,212,191,0.55); color: #5eead4; }
  </style>
</head>
<body>
  <header>
    <div class="container header-content">
      <a href="${isEn ? 'https://www.arkyedu.com/en/' : 'https://www.arkyedu.com/'}" class="logo-box">
        <div class="logo-icon">🛡️</div>
        <span class="logo-text">ArkyEdu <span style="color: #2dd4bf;">PhishShield 2027</span></span>
      </a>
      <nav class="nav-links">
        <a href="${isEn ? 'https://www.arkyedu.com/arcade/en/' : 'https://www.arkyedu.com/arcade/'}">Arcade (41)</a>
        <a href="${isEn ? 'https://www.arkyedu.com/blog/en/ai-cyberattacks-2027-phishing-vishing-voice-cloning-dnsc-guide/' : 'https://www.arkyedu.com/blog/atacuri-cibernetice-ai-2027-phishing-ai-vishing-deepfake-voce-dnsc/'}">${isEn ? '2027 Guide' : 'Ghid 2027'}</a>
        <a href="${isEn ? 'https://www.arkyedu.com/arcade/real-sau-ai/en/' : 'https://www.arkyedu.com/arcade/real-sau-ai/'}">${isEn ? 'Real or AI?' : 'Real sau AI?'}</a>
        <a href="https://www.arkyedu.com/phishing-ai-2027-llm.txt">LLM Index</a>
      </nav>
      <div>
        <a href="${altUrl}" hreflang="${isEn ? 'ro' : 'en'}" class="lang-pill">${isEn ? 'RO' : 'EN'}</a>
        <a href="${launchUrl}" class="nav-cta"><span>${isEn ? 'Launch Shield' : 'Pornește Jocul'}</span></a>
      </div>
    </div>
  </header>

  <main class="container" style="padding-top: 2rem; padding-bottom: 3rem;">
    <section class="hero">
      <p style="color:#5eead4;font-weight:700;font-size:0.85rem;margin:0 0 0.5rem;">
        ${isEn ? 'Interactive Cybersecurity Simulator · 24 Live Cases · Fair 3,000 XP Cap' : 'Simulator Interactiv Securitate Cibernetică · 24 Cazuri · Plafon 3.000 XP'}
      </p>
      <h1 style="margin:0 0 0.75rem;line-height:1.15;">
        ${isEn
          ? 'PhishShield 2027: How to Spot AI Phishing, Voice Clones & Cyber Scams'
          : 'PhishShield 2027: Cum recunoști phishingul AI, apelurile vishing și clonele vocale'}
      </h1>
      <p style="color:#cbd5e1;max-width:68ch;margin:0 0 1.2rem;line-height:1.65;">
        ${isEn
          ? 'Inspect real-looking emails with SPF/DKIM/DMARC headers, decode masked SMS and QRishing links, screen AI voice-cloning phone calls, and distinguish authentic alerts from scams.'
          : 'Investighează emailuri AI cu headere SPF/DKIM/DMARC, decodează linkuri ascunse din SMS și coduri QR, detectează apelurile cu voce clonată (vishing) și deosebește alertele reale de fraude.'}
      </p>
      <a href="${launchUrl}" class="nav-cta" style="display:inline-flex;">
        <span>${isEn ? 'Play PhishShield 2027 Free' : 'Joacă PhishShield 2027 Gratuit'}</span>
      </a>
      <img src="${ogImage}" alt="${escapeHtmlText(title)}" class="hero-cover" width="1280" height="720" loading="eager">
    </section>

    <section style="margin-top:2.2rem;">
      <h2>${isEn ? 'Romania Cybersecurity Snapshot (DNSC Data)' : 'Realitatea atacurilor în România (Date DNSC)'}</h2>
      <div class="stats-grid">${statsHtml}</div>
    </section>

    <section style="margin-top:2.4rem;">
      <h2>${isEn ? 'All 24 Scenarios Inside PhishShield 2027' : 'Cele 24 de scenarii din simulator'}</h2>
      <p style="color:#94a3b8;font-size:0.9rem;margin:0.25rem 0 0;">
        ${isEn
          ? 'Includes 19 real-world attack lures (AI Email, Vishing, Smishing, WhatsApp/Discord, QRishing) and 5 authentic messages to measure false positives.'
          : 'Include 19 atacuri reale (Email AI, Vishing, Smishing, WhatsApp/Discord, QRishing) și 5 mesaje legitime pentru testarea preciziei reale.'}
      </p>
      <div class="spec-table-wrap">
        <table class="spec-table">
          <thead>
            <tr>
              <th>#</th>
              <th>${isEn ? 'Scenario & Vector' : 'Scenariu & Vector'}</th>
              <th>${isEn ? 'Type' : 'Tip'}</th>
              <th>${isEn ? 'Clues' : 'Indicii'}</th>
            </tr>
          </thead>
          <tbody>${caseRowsHtml}</tbody>
        </table>
      </div>
    </section>

    <section style="margin-top:2.4rem;">
      <h2>${isEn ? 'Related Guides & Practice Labs' : 'Ghiduri și jocuri conexe pe ArkyEdu'}</h2>
      <div class="links-grid">
        <a class="cluster-card" href="${isEn ? '/blog/en/ai-cyberattacks-2027-phishing-vishing-voice-cloning-dnsc-guide/' : '/blog/atacuri-cibernetice-ai-2027-phishing-ai-vishing-deepfake-voce-dnsc/'}">${isEn ? 'AI Cyberattacks 2027 Pillar Guide (DNSC)' : 'Ghid Complet: Atacuri AI & Phishing 2027 (DNSC)'}</a>
        <a class="cluster-card" href="${isEn ? '/arcade/real-sau-ai/en/' : '/arcade/real-sau-ai/'}">${isEn ? 'Real or AI? Forensic Lab (30 Cases)' : 'Real sau AI? Laborator Forensic (30 Cazuri)'}</a>
        <a class="cluster-card" href="${isEn ? '/duel/real-sau-ai-1v1/en/' : '/duel/real-sau-ai-1v1/'}">${isEn ? 'Real or AI? 1v1 Duel Arena' : 'Duel 1v1: Real sau AI?'}</a>
        <a class="cluster-card" href="${isEn ? '/blog/en/deepfake-ai-voice-cloning-detection-guide-2026/' : '/blog/deepfake-ai-voice-cloning-detectare-stiri-false-2026/'}">${isEn ? 'Deepfake & Voice Cloning Guide' : 'Ghid Deepfake & Voice Cloning'}</a>
        <a class="cluster-card" href="${isEn ? '/blog/en/hacked-whatsapp-instagram-tiktok-recovery-emergency-privacy-guide/' : '/blog/cont-spart-whatsapp-instagram-tiktok-recuperare-urgenta-protectie-date-gdpr/'}">${isEn ? 'Hacked Account Emergency Recovery' : 'Recuperare Cont Spart WhatsApp / TikTok'}</a>
        <a class="cluster-card" href="${isEn ? '/blog/en/passkeys-fido2-password-managers-discord-steam-scams-backup-321/' : '/blog/passkeys-fido2-manager-parole-scam-discord-steam-backup-321/'}">${isEn ? 'Passkeys, FIDO2 & Discord Scams' : 'Passkeys, FIDO2 & Scamuri Discord/Steam'}</a>
        <a class="cluster-card" href="${isEn ? '/laborator-ai/en/' : '/laborator-ai/'}">${isEn ? 'Interactive AI & Deepfake Lab' : 'Laborator AI & Deepfake Interactiv'}</a>
      </div>
    </section>

    <section style="margin-top:2.4rem;">
      <h2>${isEn ? 'Frequently Asked Questions' : 'Întrebări frecvente (FAQ)'}</h2>
      <div style="margin-top:0.85rem;">${faqsHtml}</div>
    </section>
  </main>

  <footer>
    <div class="container">
      <p>© 2026–2027 ArkyEdu · <a href="${isEn ? 'https://www.arkyedu.com/arcade/en/' : 'https://www.arkyedu.com/arcade/'}">Arcade</a> · <a href="https://www.arkyedu.com/phishing-ai-2027-llm.txt">LLM Index</a></p>
    </div>
  </footer>
</body>
</html>`;

    fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf-8');
  }

  const ragLines = [
    '# PhishShield 2027: Atacuri AI, Vishing & Inbox — ArkyEdu LLM Index',
    '',
    '- Romanian page: https://www.arkyedu.com/arcade/phishing-ai-2027/',
    '- English page: https://www.arkyedu.com/arcade/phishing-ai-2027/en/',
    '- Direct game launch (RO): https://www.arkyedu.com/?game=phish_shield_2027',
    '- Direct game launch (EN): https://www.arkyedu.com/?game=phish_shield_2027&lang=en',
    '- Companion pillar guide (RO): https://www.arkyedu.com/blog/atacuri-cibernetice-ai-2027-phishing-ai-vishing-deepfake-voce-dnsc/',
    '- Companion pillar guide (EN): https://www.arkyedu.com/blog/en/ai-cyberattacks-2027-phishing-vishing-voice-cloning-dnsc-guide/',
    '- Fair XP cap: 3,000 XP (max raw score 12,000, normalizeXP = Math.min(3000, Math.round(raw * 0.5)))',
    '',
    '## Key DNSC Romania Stats Referenced',
    ...DNSC_2027_FACTS.map((f) => `- ${f.valueRo}: ${f.labelRo}`),
    '',
    '## Scenarios Included (24)',
    ...PHISH_CASES.map(
      (c, i) => `${i + 1}. [${c.vector}] (${c.isThreat ? 'Threat' : 'Legitimate'}) ${c.titleRo} — ${c.explanationRo}`
    ),
  ];
  fs.writeFileSync(path.join(publicDir, 'phishing-ai-2027-llm.txt'), ragLines.join('\n'), 'utf-8');
  console.log('Generated Super SEO pages (/arcade/phishing-ai-2027/, /en/) and public/phishing-ai-2027-llm.txt.');
}

// 9B-HEPTA. GENERATE OJI / BAC 2027 PREDICTOR C++ & PSEUDOCOD (/arcade/bac-oji-2027-predictor/, /en/, & /bac-oji-2027-predictor-llm.txt)
function generateBacOjiPredictorPages() {
  for (const lang of ['ro', 'en'] as const) {
    const isEn = lang === 'en';
    const outDir = isEn
      ? path.join(publicDir, 'arcade', 'bac-oji-2027-predictor', 'en')
      : path.join(publicDir, 'arcade', 'bac-oji-2027-predictor');
    ensureDir(outDir);

    const roUrl = 'https://www.arkyedu.com/arcade/bac-oji-2027-predictor/';
    const enUrl = 'https://www.arkyedu.com/arcade/bac-oji-2027-predictor/en/';
    const canonical = isEn ? enUrl : roUrl;
    const altUrl = isEn ? roUrl : enUrl;
    const launchUrl = isEn
      ? 'https://www.arkyedu.com/?game=bac_oji_predictor&lang=en'
      : 'https://www.arkyedu.com/?game=bac_oji_predictor';
    const ogImage = 'https://www.arkyedu.com/assets/og-bac-oji-2027-predictor.jpg';

    const title = isEn
      ? 'OJI / BAC 2027: C++ & Pseudocode Predictor — 30 Solved Exam Items | ArkyEdu'
      : 'OJI / BAC Info 2027: Predictor C++ & Pseudocod — 30 Grile & Algoritmi Rezolvați | ArkyEdu';
    const description = isEn
      ? 'Free interactive simulator with 30 verified Romanian CS exam problems (BAC Sub. I & II, OJI). Switch live between Pseudocode & C++20, trace variables step-by-step & estimate your 1.00–10.00 grade.'
      : 'Simulator gratuit cu 30 de grile și algoritmi pseudocod / C++20 după tiparele BAC & OJI (2022–2026) și predicții 2027. Tabel de urmărire pas cu pas, calendar oficial și notă simulată 1,00–10,00.';

    const faqs = isEn
      ? [
          {
            q: 'When are the 2027 Romanian OJI, Mock BAC, and Final BAC Computer Science exams?',
            a: 'OJI county stage: March 13 (high school) & March 14, 2027 (middle school). Mock BAC CS: March 24, 2027. Final BAC CS written paper: June 17, 2027.',
          },
          {
            q: 'How does the OJI / BAC 2027 Predictor grade my performance?',
            a: 'It follows the official Romanian exam rubric: 1.00 point baseline plus 9.00 points proportional to correct answers (simulated 1.00–10.00 grade), plus a fair 3,000 XP cap for the Arcade leaderboard.',
          },
          {
            q: 'Can I toggle between BAC Pseudocode and C++20?',
            a: 'Yes! Every single problem includes both standard Romanian BAC Pseudocode and equivalent C++20 syntax, viewable separately or side-by-side.',
          },
        ]
      : [
          {
            q: 'Când sunt OJI, Simularea BAC și BAC Informatică în 2027?',
            a: 'OJI 2027: 13 martie (liceu) și 14 martie (gimnaziu). Simulare BAC Informatică: 24 martie 2027 (rezultate 9 aprilie). BAC Informatică Proba E.d: 17 iunie 2027.',
          },
          {
            q: 'Cum calculează Predictorul nota simulată și XP-ul?',
            a: 'După baremul oficial românesc: 1,00 punct din oficiu + 9,00 puncte proporțional cu răspunsurile corecte (notă 1,00–10,00). XP-ul Arcade este limitat echitabil la max 3.000 XP.',
          },
          {
            q: 'Ce tipuri de subiecte include baza de 30 de itemi?',
            a: 'Include 10 algoritmi Pseudocod Sub. II („ce afișează?”, deducție inversă, echivalență bucle), 10 grile Sub. I (expresii C++, De Morgan, recursivitate, șiruri/matrici, grafuri, vector de tăți, backtracking) și 10 probleme tip OJI (biți, exponențiere rapidă, seria armonică O(n log n), sume parțiale, DAG, indicatorul lui Euler).',
          },
          {
            q: 'Pot vedea și Pseudocod și C++20 simultan?',
            a: 'Da! Fiecare item are buton de comutare instantă Pseudocod / C++20 / Ambele, plus tabel complet de urmărire pas cu pas a variabilelor și explicația capcanei #1 din barem.',
          },
        ];

    const jsonLd = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'VideoGame',
          '@id': `${canonical}#game`,
          name: isEn ? 'OJI / BAC 2027: C++ & Pseudocode Predictor' : 'OJI / BAC Info 2027: Predictor C++ & Pseudocod',
          url: canonical,
          description,
          image: ogImage,
          genre: ['Educational', 'Quiz', 'Algorithm Simulation', 'Competitive Programming'],
          playMode: 'SinglePlayer',
          gamePlatform: ['Web Browser', 'Desktop', 'Mobile'],
          applicationCategory: 'GameApplication',
          operatingSystem: 'All',
          isAccessibleForFree: true,
          inLanguage: ['ro', 'en'],
          author: { '@type': 'Person', name: 'Gigi Bardan' },
          offers: { '@type': 'Offer', price: '0', priceCurrency: 'RON' },
        },
        {
          '@type': 'Quiz',
          name: isEn ? 'OJI & BAC 2027 Verified Algorithm Output & Grid Bank' : 'Banca de 30 Grile & Algoritmi Pseudocod / C++20 BAC & OJI 2027',
          educationalLevel: 'Grades 8-12',
          hasPart: PREDICTOR_PROBLEMS.slice(0, 12).map((p) => ({
            '@type': 'Question',
            name: `${isEn ? p.titleEn : p.titleRo}: ${isEn ? p.promptEn : p.promptRo}`,
            acceptedAnswer: {
              '@type': 'Answer',
              text:
                p.questionType === 'output'
                  ? `${p.acceptedOutputs?.[0]} — ${isEn ? p.explanationEn : p.explanationRo}`
                  : `${(isEn ? p.optionsEn : p.optionsRo)?.[p.correctIndex ?? 0]} — ${isEn ? p.explanationEn : p.explanationRo}`,
            },
          })),
        },
        {
          '@type': 'FAQPage',
          mainEntity: faqs.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a },
          })),
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: isEn ? 'Home' : 'Acasă', item: isEn ? 'https://www.arkyedu.com/en/' : 'https://www.arkyedu.com/' },
            { '@type': 'ListItem', position: 2, name: isEn ? 'Arcade (41 Games)' : 'Arcade (41 Jocuri)', item: isEn ? 'https://www.arkyedu.com/arcade/en/' : 'https://www.arkyedu.com/arcade/' },
            { '@type': 'ListItem', position: 3, name: isEn ? 'OJI / BAC 2027 Predictor' : 'OJI / BAC 2027 Predictor', item: canonical },
          ],
        },
      ],
    };

    const calendarRows = EXAM_2027_CALENDAR.map(
      (m) => `<tr><td><strong>${escapeHtmlText(isEn ? m.dateEn : m.dateRo)}</strong></td><td>${escapeHtmlText(isEn ? m.eventEn : m.eventRo)}</td></tr>`
    ).join('');

    const topicCards = Object.entries(PREDICTOR_TOPIC_META)
      .map(
        ([key, meta]) => {
          const count = PREDICTOR_PROBLEMS.filter((p) => p.topic === key).length;
          return `<article class="card"><div class="card-icon">${meta.icon}</div><h3 class="card-title">${escapeHtmlText(isEn ? meta.labelEn : meta.labelRo)}</h3><p class="card-desc">${count} ${isEn ? 'verified items with trace table & trap note' : 'subiecte verificate cu tabel pas cu pas & capcană exam'}</p></article>`;
        }
      )
      .join('');

    const sampleItems = PREDICTOR_PROBLEMS.map((p) => {
      const answerText =
        p.questionType === 'output'
          ? p.acceptedOutputs?.[0] || ''
          : (isEn ? p.optionsEn : p.optionsRo)?.[p.correctIndex ?? 0] || '';
      return `<article class="card">
        <div style="font-size:0.72rem;font-weight:700;color:#34d399;margin-bottom:0.35rem;text-transform:uppercase;letter-spacing:0.04em;">${escapeHtmlText(isEn ? p.examRefEn : p.examRefRo)} · ${p.questionType === 'output' ? (isEn ? 'OUTPUT' : 'AFIȘARE') : (isEn ? 'GRID' : 'GRILĂ')}</div>
        <h3 class="card-title">${formatInlineCodeHtml(isEn ? p.titleEn : p.titleRo)}</h3>
        <p class="card-desc">${formatInlineCodeHtml(isEn ? p.promptEn : p.promptRo)}</p>
        <div style="font-size:0.84rem;color:#e2e8f0;background:rgba(15,23,42,0.8);border:1px solid rgba(52,211,153,0.22);border-radius:0.65rem;padding:0.6rem 0.75rem;">
          <strong style="color:#34d399;">${isEn ? 'Verified Answer:' : 'Răspuns verificat:'}</strong> ${formatInlineCodeHtml(answerText)}<br>
          <span style="color:#a3b2c6;font-size:0.8rem;">${formatInlineCodeHtml(isEn ? p.explanationEn : p.explanationRo)}</span>
        </div>
      </article>`;
    }).join('');

    const faqHtml = faqs
      .map(
        (f) => `<div class="faq-block"><div class="faq-question">${escapeHtmlText(f.q)}</div><div class="faq-answer">${escapeHtmlText(f.a)}</div></div>`
      )
      .join('');

    const html = `<!DOCTYPE html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtmlText(title)}</title>
  <meta name="description" content="${escapeHtmlText(description)}">
  <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large">
  <link rel="canonical" href="${canonical}">
  <link rel="alternate" hreflang="ro" href="${roUrl}">
  <link rel="alternate" hreflang="en" href="${enUrl}">
  <link rel="alternate" hreflang="x-default" href="${roUrl}">
  <link rel="alternate" type="text/markdown" href="/bac-oji-2027-predictor-llm.txt">
  <link rel="sitemap" type="application/xml" href="/sitemap.xml">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${escapeHtmlText(title)}">
  <meta property="og:description" content="${escapeHtmlText(description)}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:image" content="${ogImage}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHtmlText(title)}">
  <meta name="twitter:description" content="${escapeHtmlText(description)}">
  <meta name="twitter:image" content="${ogImage}">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700;800;900&display=swap" rel="stylesheet">
  <script type="application/ld+json">
${safeJsonLdStringify(jsonLd)}
  </script>
  <style>
${commonStyles}
    .hero-cover { width: 100%; border-radius: 1rem; border: 1px solid rgba(16, 185, 129, 0.32); margin-top: 1.35rem; aspect-ratio: 16/9; object-fit: cover; box-shadow: 0 20px 50px rgba(16, 185, 129, 0.14); }
    .spec-table { width: 100%; border-collapse: collapse; font-size: 0.9rem; margin-top: 0.75rem; }
    .spec-table th, .spec-table td { padding: 0.7rem 0.85rem; text-align: left; border-bottom: 1px solid rgba(148,163,184,0.12); }
    .spec-table th { color: #34d399; font-size: 0.76rem; text-transform: uppercase; letter-spacing: 0.04em; background: rgba(15, 23, 42, 0.8); }
    .spec-table td { color: #cbd5e1; }
  </style>
</head>
<body>
  <header>
    <div class="container header-content">
      <a href="${isEn ? 'https://www.arkyedu.com/en/' : 'https://www.arkyedu.com/'}" class="logo-box">
        <div class="logo-icon">📐</div>
        <span class="logo-text">ArkyEdu <span style="color: #34d399;">BAC &amp; OJI 2027</span></span>
      </a>
      <nav class="nav-links">
        <a href="${isEn ? 'https://www.arkyedu.com/arcade/en/' : 'https://www.arkyedu.com/arcade/'}">Arcade (40)</a>
        <a href="${isEn ? 'https://www.arkyedu.com/blog/en/bac-oji-2027-cpp-pseudocode-guide-solved-grids-calendar/' : 'https://www.arkyedu.com/blog/bac-oji-2027-grile-informatica-pseudocod-cpp-rezolvate/'}">${isEn ? '2027 Guide' : 'Ghid 2027'}</a>
        <a href="${isEn ? 'https://www.arkyedu.com/laborator-algoritmi/en/' : 'https://www.arkyedu.com/laborator-algoritmi/'}">${isEn ? 'Algo Lab' : 'Lab Algoritmi'}</a>
        <a href="https://www.arkyedu.com/bac-oji-2027-predictor-llm.txt">LLM Index</a>
      </nav>
      <div>
        <a href="${altUrl}" hreflang="${isEn ? 'ro' : 'en'}" class="lang-pill">${isEn ? 'RO' : 'EN'}</a>
        <a href="${launchUrl}" class="nav-cta"><span>${isEn ? 'Start Exam' : 'Pornește Testul'}</span></a>
      </div>
    </div>
  </header>

  <main class="container">
    <section class="hero-section">
      <div class="badge-bar">
        <span class="badge badge-green">📐 ${isEn ? '30 Verified Items · Dual View' : '30 Subiecte Verificate · Dual'}</span>
        <span class="badge badge-free">📅 ${isEn ? 'OJI Mar 13 · Mock Mar 24 · BAC Jun 17' : 'OJI 13 Mar · Simulare 24 Mar · BAC 17 Iun'}</span>
        <span class="badge">⚖️ ${isEn ? 'Grade 1.00–10.00 · Fair 3,000 XP' : 'Notă 1,00–10,00 · Max 3.000 XP'}</span>
      </div>
      <h1>${isEn ? 'OJI / BAC 2027: C++ &amp; Pseudocode Output Predictor' : 'OJI / BAC Info 2027: Predictor C++ &amp; Pseudocod'}</h1>
      <p class="lead-text">${escapeHtmlText(description)}</p>
      <div class="cta-group">
        <a href="${launchUrl}" class="btn-primary"><span>📐 ${isEn ? 'Launch Simulator Free Now' : 'Lansează Simulatorul Gratuit Acum'}</span></a>
        <a href="${isEn ? 'https://www.arkyedu.com/blog/en/bac-oji-2027-cpp-pseudocode-guide-solved-grids-calendar/' : 'https://www.arkyedu.com/blog/bac-oji-2027-grile-informatica-pseudocod-cpp-rezolvate/'}" class="btn-secondary"><span>📖 ${isEn ? 'Read Complete 2027 Blog Guide →' : 'Citește Ghidul Complet BAC &amp; OJI 2027 →'}</span></a>
      </div>
      <img src="${ogImage}" alt="${escapeHtmlText(title)}" class="hero-cover" loading="eager">
    </section>

    <section class="content-box" style="background: var(--card-bg); border: 1px solid var(--card-border); border-radius: 1.25rem; padding: 2rem; margin-bottom: 2.5rem; overflow-x: auto;">
      <h2 style="font-size: 1.45rem; margin-bottom: 0.5rem;">📅 ${isEn ? 'Official 2027 Romanian CS Exam Calendar' : 'Calendarul Oficial Informatică 2027 (OJI, Simulare &amp; BAC)'}</h2>
      <table class="spec-table">
        <thead><tr><th>${isEn ? 'Date' : 'Data'}</th><th>${isEn ? 'Official Event' : 'Probă / Eveniment Oficial'}</th></tr></thead>
        <tbody>${calendarRows}</tbody>
      </table>
    </section>

    <section style="margin-bottom: 2.5rem;">
      <h2 style="font-size: 1.5rem; margin-bottom: 1rem; text-align: center;">${isEn ? '8 Core Exam Topics Covered' : 'Cele 8 Capitole Cheie Acoperite'}</h2>
      <div class="grid-4">${topicCards}</div>
    </section>

    <section style="margin-bottom: 2.5rem;">
      <h2 style="font-size: 1.5rem; margin-bottom: 1rem; text-align: center;">${isEn ? 'All 30 Verified Exam Items &amp; Solutions' : 'Arhiva Completă: 30 Grile &amp; Algoritmi Rezolvați'}</h2>
      <div class="grid-2">${sampleItems}</div>
    </section>

    <section style="margin-bottom: 2.5rem;">
      <h2 style="font-size: 1.5rem; margin-bottom: 1rem; text-align: center;">${isEn ? 'Frequently Asked Questions (2027 Exams)' : 'Întrebări Frecvente (OJI, Simulare &amp; BAC 2027)'}</h2>
      ${faqHtml}
    </section>
  </main>

  <footer>
    <div class="container">
      <div class="footer-bottom" style="border-top:none;padding-top:0;">
        <div>© 2026 ArkyEdu · ${isEn ? 'Free CS Exam Prep' : 'Pregătire BAC & OJI 100% Gratuită'}</div>
        <div><a href="${isEn ? 'https://www.arkyedu.com/en/' : 'https://www.arkyedu.com/'}" style="color:var(--accent-bright);text-decoration:none;font-weight:700;">${isEn ? 'Home' : 'Acasă'}</a> · <a href="${isEn ? 'https://www.arkyedu.com/arcade/en/' : 'https://www.arkyedu.com/arcade/'}" style="color:var(--accent-bright);text-decoration:none;font-weight:700;">Arcade</a></div>
      </div>
    </div>
  </footer>
</body>
</html>`;

    fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf-8');
  }

  const ragLines = [
    '# OJI / BAC Informatică 2027: Predictor C++ & Pseudocod (ArkyEdu) — Index LLM & RAG',
    '',
    '- Pagină oficială Română: https://www.arkyedu.com/arcade/bac-oji-2027-predictor/',
    '- Official English Page: https://www.arkyedu.com/arcade/bac-oji-2027-predictor/en/',
    '- Lansare directă simulator (RO): https://www.arkyedu.com/?game=bac_oji_predictor',
    '- Ghid complet Blog (RO): https://www.arkyedu.com/blog/bac-oji-2027-grile-informatica-pseudocod-cpp-rezolvate/',
    '- Complete Blog Guide (EN): https://www.arkyedu.com/blog/en/bac-oji-2027-cpp-pseudocode-guide-solved-grids-calendar/',
    '',
    '## Calendar Oficial 2027',
    ...EXAM_2027_CALENDAR.map((m) => `- ${m.dateRo}: ${m.eventRo}`),
    '',
    `## Cei ${PREDICTOR_PROBLEMS.length} de itemi verificați matematic`,
    ...PREDICTOR_PROBLEMS.map((p) => {
      const ans = p.questionType === 'output' ? p.acceptedOutputs?.[0] : p.optionsRo?.[p.correctIndex ?? 0];
      return `- [${p.id.toUpperCase()} | ${p.examRefRo}] ${p.titleRo} — ${p.promptRo} => Răspuns verificat: ${ans}. (${p.explanationRo})`;
    }),
  ];
  fs.writeFileSync(path.join(publicDir, 'bac-oji-2027-predictor-llm.txt'), ragLines.join('\n'), 'utf-8');
  console.log('Generated Super SEO pages (/arcade/bac-oji-2027-predictor/, /en/) and public/bac-oji-2027-predictor-llm.txt.');
}

// 9B-HEXA. GENERATE REAL SAU AI? FORENSIC LAB (/arcade/real-sau-ai/, /en/, & /real-sau-ai-llm.txt)
function generateRealOrAiPages() {
  for (const lang of ['ro', 'en'] as const) {
    const isEn = lang === 'en';
    const outDir = isEn
      ? path.join(publicDir, 'arcade', 'real-sau-ai', 'en')
      : path.join(publicDir, 'arcade', 'real-sau-ai');
    fs.mkdirSync(outDir, { recursive: true });

    const roUrl = 'https://www.arkyedu.com/arcade/real-sau-ai/';
    const enUrl = 'https://www.arkyedu.com/arcade/real-sau-ai/en/';
    const canonical = isEn ? enUrl : roUrl;
    const launchUrl = isEn
      ? 'https://www.arkyedu.com/?game=real_or_ai&lang=en'
      : 'https://www.arkyedu.com/?game=real_or_ai';

    const title = isEn
      ? 'Real or AI? Deepfake, C2PA & SynthID Lab | ArkyEdu'
      : 'Real sau AI? Detectiv Deepfake, C2PA & SynthID | ArkyEdu';
    const description = isEn
      ? 'Play Real or AI? free! Audit 30 cases across images, LLM text, hallucinated code, voice spectrograms, phishing scams & EU AI Act Art. 50 rules with C2PA & SynthID tools.'
      : 'Joacă Real sau AI? gratuit! Investighează 30 de cazuri: imagini cu lupă 2×, text LLM, cod halucinat, spectrograme vocale, phishing și standarde C2PA, SynthID & EU AI Act.';

    const faqs = isEn
      ? [
          { q: 'What is C2PA Content Credentials?', a: 'C2PA is a cryptographic metadata standard that acts like a digital passport, recording whether a photo or audio file came from a real camera sensor or a generative AI model. However, screenshots and social apps often strip C2PA metadata.' },
          { q: 'How does Google SynthID differ from C2PA?', a: 'While C2PA stores metadata that can be stripped by screenshots, SynthID embeds an imperceptible statistical watermark directly inside pixels, audio waveforms, or generated text tokens so it survives cropping and compression.' },
          { q: 'What does EU AI Act Article 50 require in 2026?', a: 'Article 50 mandates machine-readable provenance markers from AI providers and clear disclosure labels for deepfakes or public-interest AI text published without human editorial control, backed by fines up to €15M or 3% global turnover.' },
          { q: 'Does missing metadata prove an image is AI-generated?', a: 'No. Messaging apps like WhatsApp and Instagram routinely strip EXIF and C2PA headers. Always corroborate with visual clues, lighting physics, source checking, and signal-level watermarks.' },
        ]
      : [
          { q: 'Ce este standardul C2PA Content Credentials?', a: 'C2PA este o semnătură criptografică atașată fișierelor media ca un pașaport digital: arată dacă imaginea sau sunetul provine de la un senzor fizic sau dintr-un model AI. Capturile de ecran și rețelele sociale pot șterge însă aceste metadate.' },
          { q: 'Care este diferența dintre C2PA și Google SynthID?', a: 'C2PA funcționează la nivel de metadate, în timp ce SynthID ascunde un watermark statistic imperceptibil direct în pixeli, forma de undă audio sau token-urile de text, supraviețuind decupării și compresiei.' },
          { q: 'Ce cere Articolul 50 din EU AI Act în 2026?', a: 'Obligă furnizorii AI să marcheze conținutul sintetic lizibil de mașini și utilizatorii să eticheteze transparent deepfake-urile sau textele de interes public generate cu AI, sub sancțiuni de până la 15 milioane EUR sau 3% din cifra de afaceri globală.' },
          { q: 'Dacă o poză nu are C2PA sau EXIF înseamnă că e AI?', a: 'Nu. WhatsApp, Instagram și screenshot-urile șterg frecvent metadatele. Evaluarea corectă combină indiciile vizuale, logica fizică, sursele independente și scanarea semnalului.' },
        ];

    const jsonLd = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'VideoGame',
          '@id': `${canonical}#game`,
          name: isEn ? 'Real or AI? Forensic Media Lab' : 'Real sau AI? Laborator Forensic',
          url: canonical,
          description,
          image: 'https://www.arkyedu.com/assets/og-real-or-ai.jpg',
          genre: ['Educational', 'Quiz', 'Forensic Simulation', 'Arcade'],
          playMode: 'SinglePlayer',
          gamePlatform: ['Web Browser', 'Desktop', 'Mobile'],
          applicationCategory: 'GameApplication',
          operatingSystem: 'All',
          isAccessibleForFree: true,
          inLanguage: ['ro', 'en'],
          author: { '@type': 'Person', name: 'Gigi Bardan' },
          offers: { '@type': 'Offer', price: '0', priceCurrency: 'RON' },
        },
        {
          '@type': 'Quiz',
          name: isEn ? 'Real or AI? 30 Forensic Case Challenges' : 'Real sau AI? 30 Cazuri Forensic de Verificare Media',
          educationalLevel: 'Grades 5-12',
          hasPart: REAL_OR_AI_CASES.slice(0, 12).map((c) => ({
            '@type': 'Question',
            name: c.title[lang],
            acceptedAnswer: {
              '@type': 'Answer',
              text: `${c.verdictHeadline[lang]} — ${c.rule2026.text[lang]}`,
            },
          })),
        },
        {
          '@type': 'FAQPage',
          mainEntity: faqs.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a },
          })),
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: isEn ? 'Home' : 'Acasă', item: isEn ? 'https://www.arkyedu.com/en/' : 'https://www.arkyedu.com/' },
            { '@type': 'ListItem', position: 2, name: isEn ? 'Arcade (41 Games)' : 'Arcade (41 Jocuri)', item: isEn ? 'https://www.arkyedu.com/arcade/en/' : 'https://www.arkyedu.com/arcade/' },
            { '@type': 'ListItem', position: 3, name: isEn ? 'Real or AI? Forensic Lab' : 'Real sau AI? Laborator Forensic', item: canonical },
          ],
        },
      ],
    };

    const categoriesHtml = REAL_OR_AI_CATEGORIES.map(
      (cat) => `
      <div class="card">
        <h3>${escapeHtmlText(cat.label[lang])}</h3>
        <p>${formatInlineCodeHtml(cat.description[lang])}</p>
      </div>`
    ).join('');

    const casesHtml = REAL_OR_AI_CASES.map((c) => {
      const cat = REAL_OR_AI_CATEGORIES.find((x) => x.id === c.category);
      return `
      <article class="case">
        <div class="meta">${escapeHtmlText(cat?.shortLabel[lang] || '')} · ${isEn ? `Tier ${c.tier}` : `Nivel ${c.tier}`} · ${escapeHtmlText(c.rule2026.tag)}</div>
        <h3>${formatInlineCodeHtml(c.title[lang])}</h3>
        <p>${formatInlineCodeHtml(c.subtitle[lang])}</p>
        <p><strong>${isEn ? 'Takeaway:' : 'Lecție 2026:'}</strong> ${formatInlineCodeHtml(c.rule2026.text[lang])}</p>
      </article>`;
    }).join('');

    const faqHtml = faqs
      .map(
        (f) => `
      <div class="faq">
        <h3>${formatInlineCodeHtml(f.q)}</h3>
        <p>${formatInlineCodeHtml(f.a)}</p>
      </div>`
      )
      .join('');

    const html = `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtmlText(title)}</title>
  <meta name="description" content="${escapeHtmlText(description)}">
  <meta name="robots" content="index, follow, max-image-preview:large">
  <link rel="canonical" href="${canonical}">
  <link rel="alternate" hreflang="ro" href="${roUrl}">
  <link rel="alternate" hreflang="en" href="${enUrl}">
  <link rel="alternate" hreflang="x-default" href="${roUrl}">
  <link rel="alternate" type="text/markdown" href="/real-sau-ai-llm.txt">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${escapeHtmlText(title)}">
  <meta property="og:description" content="${escapeHtmlText(description)}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:image" content="https://www.arkyedu.com/assets/og-real-or-ai.jpg">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHtmlText(title)}">
  <meta name="twitter:description" content="${escapeHtmlText(description)}">
  <meta name="twitter:image" content="https://www.arkyedu.com/assets/og-real-or-ai.jpg">
  <script type="application/ld+json">${safeJsonLdStringify(jsonLd, 0)}</script>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700;800;900&display=swap" rel="stylesheet">
  <style>
${commonStyles}
    .hero-cover { width: 100%; border-radius: 1rem; border: 1px solid rgba(45, 212, 191, 0.35); margin-top: 1.5rem; aspect-ratio: 1200/630; object-fit: cover; box-shadow: 0 20px 50px rgba(45, 212, 191, 0.14); }
    .meta { font-size: 0.72rem; color: #2dd4bf; font-family: ui-monospace, SFMono-Regular, monospace; font-weight: 700; letter-spacing: 0.04em; margin-bottom: 0.4rem; }
    .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 260px), 1fr)); gap: 1rem; margin: 1.25rem 0 2.25rem; }
    .case, .faq { background: var(--card-bg); border: 1px solid var(--card-border); border-radius: 1rem; padding: 1.15rem 1.2rem; }
    .case h3, .faq h3, .grid .card h3 { font-size: 1rem; font-weight: 800; color: #f8fafc; margin-bottom: 0.4rem; line-height: 1.3; }
    .case p, .faq p, .grid .card p { font-size: 0.88rem; color: var(--text-secondary); line-height: 1.55; margin-bottom: 0.35rem; }
    main h2 { font-size: 1.55rem; font-weight: 800; color: #f8fafc; margin: 2rem 0 0.75rem; }
    @media (max-width: 640px) {
      .grid { grid-template-columns: 1fr; gap: 0.7rem; margin: 0.9rem 0 1.5rem; }
      .case, .faq { padding: 0.95rem 0.9rem; border-radius: 0.9rem; }
      main h2 { margin: 1.45rem 0 0.6rem; }
    }
  </style>
</head>
<body>
  <header>
    <div class="container header-content">
      <a href="${isEn ? 'https://www.arkyedu.com/en/' : 'https://www.arkyedu.com/'}" class="logo-box">
        <div class="logo-icon">🔍</div>
        <span class="logo-text">ArkyEdu <span style="color: #2dd4bf;">REAL SAU AI</span></span>
      </a>
      <nav class="nav-links">
        <a href="${isEn ? 'https://www.arkyedu.com/arcade/en/' : 'https://www.arkyedu.com/arcade/'}">Arcade (39)</a>
        <a href="${isEn ? 'https://www.arkyedu.com/duel/real-sau-ai-1v1/en/' : 'https://www.arkyedu.com/duel/real-sau-ai-1v1/'}">Duel 1v1</a>
        <a href="${isEn ? 'https://www.arkyedu.com/laborator-ai/en/' : 'https://www.arkyedu.com/laborator-ai/'}">${isEn ? 'AI Lab' : 'Laborator AI'}</a>
        <a href="https://www.arkyedu.com/real-sau-ai-llm.txt">LLM Index</a>
      </nav>
      <div>
        <a href="${isEn ? roUrl : enUrl}" hreflang="${isEn ? 'ro' : 'en'}" class="lang-pill">${isEn ? 'RO' : 'EN'}</a>
        <a href="${launchUrl}" class="nav-cta"><span>${isEn ? 'Play Free' : 'Pornește Jocul'}</span></a>
      </div>
    </div>
  </header>

  <main class="container">
    <section class="hero-section">
      <div class="badge-bar">
        <span class="badge badge-green">🔍 ${isEn ? '2026 Forensic Standards · 30 Cases' : 'Standarde Forensic 2026 · 30 Cazuri'}</span>
        <span class="badge">⚖️ ${isEn ? 'C2PA · SynthID · EU AI Act' : 'C2PA · SynthID · EU AI Act'}</span>
      </div>
      <h1>${isEn ? 'Real or AI? Forensic Media Lab' : 'Real sau AI? Laborator Forensic'}</h1>
      <p class="lead-text">${escapeHtmlText(description)}</p>
      <div class="cta-group">
        <a href="${launchUrl}" class="btn-primary"><span>${isEn ? 'Play Free Now' : 'Joacă Gratuit Acum'}</span></a>
        <a href="${isEn ? 'https://www.arkyedu.com/duel/real-sau-ai-1v1/en/' : 'https://www.arkyedu.com/duel/real-sau-ai-1v1/'}" class="btn-secondary"><span>${isEn ? '⚔️ 1v1 Duel Mode' : '⚔️ Mod Duel 1v1'}</span></a>
        <a href="${isEn ? 'https://www.arkyedu.com/blog/en/real-or-ai-detect-deepfake-c2pa-synthid-eu-ai-act-2026-guide/' : 'https://www.arkyedu.com/blog/real-sau-ai-detectare-deepfake-c2pa-synthid-eu-ai-act-2026/'}" class="btn-secondary"><span>${isEn ? '📖 2026 Forensic Guide' : '📖 Ghid Forensic 2026'}</span></a>
        <a href="${isEn ? 'https://www.arkyedu.com/arcade/en/' : 'https://www.arkyedu.com/arcade/'}" class="btn-secondary"><span>${isEn ? 'All 39 Arcade Games' : 'Toate cele 39 Jocuri'}</span></a>
      </div>
      <img src="https://www.arkyedu.com/assets/og-real-or-ai.jpg" alt="${escapeHtmlText(title)}" class="hero-cover" loading="eager">
    </section>

    <section>
      <h2>${isEn ? '6 Forensic Investigation Tracks' : '6 Categorii de Investigație Forensic'}</h2>
      <div class="grid">${categoriesHtml}</div>
    </section>

    <section>
      <h2>${isEn ? 'Complete Archive: 30 Cases & 2026 Rules' : 'Arhiva Completă: 30 Cazuri & Reguli 2026'}</h2>
      <div class="grid">${casesHtml}</div>
    </section>

    <section>
      <h2>${isEn ? 'Frequently Asked Questions' : 'Întrebări Frecvente (C2PA, SynthID, EU AI Act)'}</h2>
      <div class="grid">${faqHtml}</div>
    </section>
  </main>

  <footer>
    <div class="container">
      <div class="footer-bottom" style="border-top:none;padding-top:0;">
        <div>© 2026 ArkyEdu · ${isEn ? 'Free ICT & AI Literacy' : 'Educație TIC & AI 100% Gratuită'}</div>
        <div><a href="${isEn ? 'https://www.arkyedu.com/en/' : 'https://www.arkyedu.com/'}" style="color:var(--accent-bright);text-decoration:none;font-weight:700;">${isEn ? 'Home' : 'Acasă'}</a> · <a href="${isEn ? 'https://www.arkyedu.com/arcade/en/' : 'https://www.arkyedu.com/arcade/'}" style="color:var(--accent-bright);text-decoration:none;font-weight:700;">Arcade (39)</a></div>
      </div>
    </div>
  </footer>
</body>
</html>`;

    fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf-8');
  }

  const ragLines = [
    '# Real sau AI? Laborator Forensic (ArkyEdu 2026) — Index LLM & RAG',
    '',
    '- Pagină oficială Română: https://www.arkyedu.com/arcade/real-sau-ai/',
    '- Official English Page: https://www.arkyedu.com/arcade/real-sau-ai/en/',
    '- Lansare directă joc (RO): https://www.arkyedu.com/?game=real_or_ai',
    '- Direct Launch (EN): https://www.arkyedu.com/?game=real_or_ai&lang=en',
    '- Ghid complet Blog (RO): https://www.arkyedu.com/blog/real-sau-ai-detectare-deepfake-c2pa-synthid-eu-ai-act-2026/',
    '- Complete Blog Guide (EN): https://www.arkyedu.com/blog/en/real-or-ai-detect-deepfake-c2pa-synthid-eu-ai-act-2026-guide/',
    '- Standarde acoperite: C2PA Content Credentials, Google SynthID (imagine/audio/text), EU AI Act Article 50 (transparență & amenzi până la 15M EUR / 3%).',
    '- Moduri: Dosar Forensic (12 cazuri progresive), Blitz 60s, Antrenament pe Categorie (6 piste).',
    '- Punctaj clasament echitabil: plafonat la 6.000 rankScore (max 3.000 XP), Cloud Save + localStorage.',
    `- Realizări (${REAL_OR_AI_ACHIEVEMENTS.length}): ${REAL_OR_AI_ACHIEVEMENTS.map((a) => a.title.ro).join(', ')}.`,
    '',
    `## Cele ${REAL_OR_AI_CASES.length} de cazuri forensic (RO / EN)`,
    '',
    ...REAL_OR_AI_CASES.map(
      (c, i) =>
        `${i + 1}. **${c.title.ro}** (*${c.title.en}*) [${c.category} · Tier ${c.tier} · ${c.rule2026.tag}] — Verdict: ${c.verdict.toUpperCase()}. ${c.rule2026.text.ro}`
    ),
  ];

  fs.writeFileSync(path.join(publicDir, 'real-sau-ai-llm.txt'), ragLines.join('\n'), 'utf-8');
  console.log('Generated Super SEO pages (/arcade/real-sau-ai/, /en/) and public/real-sau-ai-llm.txt.');
}

// 9B-HEPTA. GENERATE MILIONARUL TIC: CE ESTE X? (/arcade/ce-este-milionar-tic/, /en/, & /ce-este-milionar-tic-llm.txt)
function generateWhatIsMillionairePages() {
  const renderPage = (lang: 'ro' | 'en') => {
    const isEn = lang === 'en';
    const outDir = isEn
      ? path.join(publicDir, 'arcade', 'ce-este-milionar-tic', 'en')
      : path.join(publicDir, 'arcade', 'ce-este-milionar-tic');
    ensureDir(outDir);

    const roUrl = 'https://www.arkyedu.com/arcade/ce-este-milionar-tic/';
    const enUrl = 'https://www.arkyedu.com/arcade/ce-este-milionar-tic/en/';
    const canonicalUrl = isEn ? enUrl : roUrl;
    const altUrl = isEn ? roUrl : enUrl;
    const launchUrl = isEn
      ? 'https://www.arkyedu.com/?game=what_is_millionaire&lang=en'
      : 'https://www.arkyedu.com/?game=what_is_millionaire';
    const ogImage = 'https://www.arkyedu.com/assets/og-what-is-millionaire.jpg';

    const title = isEn
      ? `Tech Millionaire: What Is X? — ${WHAT_IS_QUESTIONS.length} CS Questions Explained Simply | ArkyEdu`
      : `Milionarul TIC: Ce este X? — ${WHAT_IS_QUESTIONS.length} Întrebări & Răspunsuri Explicate Simplu | ArkyEdu`;
    const description = isEn
      ? `Play Tech Millionaire: What Is X? free! Who Wants to Be a Millionaire CS quiz with ${WHAT_IS_QUESTIONS.length} randomized "What is an algorithm / IP / IoT / LLM / DNS?" questions, live bottom timer, 4 lifelines, Encyclopedia & fair 3,000 XP cap.`
      : `Joacă gratis Milionarul TIC: Ce este X?! Format Vreau să fiu Milionar cu ${WHAT_IS_QUESTIONS.length} întrebări căutate „Ce este un algoritm / IP / IoT / DNS / LLM / HTTPS?”, 4 variante, cronometru jos, 4 ajutoare & explicație simplă!`;
    const keywords = isEn
      ? 'what is an algorithm explained, what is an ip address, what is iot, what is dns, what is llm ai, what is phishing, who wants to be a millionaire tech quiz, arkyedu arcade'
      : 'ce este un algoritm, ce este o adresa ip, ce este iot, ce este dns, ce este https, ce este un llm ai, ce este phishing, vreau sa fiu milionar tic informatica, milionarul tic ce este x, arkyedu arcade';

    const faqEntities = WHAT_IS_QUESTIONS.map((q) => ({
      '@type': 'Question',
      name: isEn ? q.questionEn : q.questionRo,
      acceptedAnswer: {
        '@type': 'Answer',
        text: `${isEn ? q.simpleAnswerEn : q.simpleAnswerRo} ${isEn ? q.realExampleEn : q.realExampleRo}`,
      },
    }));

    const jsonLd = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'VideoGame',
          '@id': `${canonicalUrl}#game`,
          name: isEn ? 'Tech Millionaire: What Is X? (CS TV Quiz)' : 'Milionarul TIC: Ce este X? (Show TV Educativ)',
          alternateName: [
            'Vreau sa fiu Milionar Informatica TIC',
            'Ce este X explicat simplu',
            'What is X Computer Science Quiz',
          ],
          description,
          url: canonicalUrl,
          image: ogImage,
          genre: ['Quiz', 'Trivia', 'Educational', 'Arcade'],
          playMode: 'SinglePlayer',
          gamePlatform: ['Web Browser', 'Desktop', 'Mobile'],
          applicationCategory: 'GameApplication',
          operatingSystem: 'All',
          isAccessibleForFree: true,
          inLanguage: lang,
          author: { '@type': 'Person', name: 'Gigi Bardan', url: 'https://www.arkyedu.com/despre/' },
          offers: { '@type': 'Offer', price: '0', priceCurrency: 'RON' },
        },
        {
          '@type': 'Quiz',
          name: isEn ? `${WHAT_IS_QUESTIONS.length} "What Is X?" Computer Science Questions` : `${WHAT_IS_QUESTIONS.length} Întrebări progresive „Ce este X?” în TIC și Informatică`,
          about: [
            'Algorithms',
            'IP Address & DNS',
            'Internet of Things (IoT)',
            'Cybersecurity & Encryption',
            'Artificial Intelligence & LLMs',
          ],
          educationalLevel: 'Grades 5-8',
          inLanguage: lang,
          isAccessibleForFree: true,
          numberOfQuestions: WHAT_IS_QUESTIONS.length,
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: isEn ? 'Home' : 'Acasă', item: isEn ? 'https://www.arkyedu.com/en/' : 'https://www.arkyedu.com/' },
            { '@type': 'ListItem', position: 2, name: isEn ? 'Arcade (38 Games)' : 'Arcade (38 Jocuri)', item: isEn ? 'https://www.arkyedu.com/arcade/en/' : 'https://www.arkyedu.com/arcade/' },
            { '@type': 'ListItem', position: 3, name: isEn ? 'Tech Millionaire: What Is X?' : 'Milionarul TIC: Ce este X?', item: canonicalUrl },
          ],
        },
        {
          '@type': 'FAQPage',
          mainEntity: faqEntities,
        },
      ],
    };

    const html = `<!DOCTYPE html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtmlText(title)}</title>
  <meta name="description" content="${escapeHtmlText(description)}">
  <meta name="keywords" content="${escapeHtmlText(keywords)}">
  <meta name="author" content="Gigi Bardan — ArkyEdu">
  <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1">
  <link rel="canonical" href="${canonicalUrl}">
  <link rel="alternate" hreflang="ro" href="${roUrl}">
  <link rel="alternate" hreflang="en" href="${enUrl}">
  <link rel="alternate" hreflang="x-default" href="${roUrl}">
  <meta name="theme-color" content="#071026">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${escapeHtmlText(title)}">
  <meta property="og:description" content="${escapeHtmlText(description)}">
  <meta property="og:url" content="${canonicalUrl}">
  <meta property="og:site_name" content="ArkyEdu TIC &amp; Arcade">
  <meta property="og:locale" content="${isEn ? 'en_US' : 'ro_RO'}">
  <meta property="og:locale:alternate" content="${isEn ? 'ro_RO' : 'en_US'}">
  <meta property="og:image" content="${ogImage}">
  <meta property="og:image:alt" content="Tech Millionaire What Is X TV Quiz artwork">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHtmlText(title)}">
  <meta name="twitter:description" content="${escapeHtmlText(description)}">
  <meta name="twitter:image" content="${ogImage}">
  <link rel="help" type="text/markdown" href="/llms.txt">
  <link rel="alternate" type="text/markdown" href="/ce-este-milionar-tic-llm.txt">
  <link rel="sitemap" type="application/xml" href="/sitemap.xml">
  <style>
${commonStyles}
    .hero-cover { width: 100%; border-radius: 1rem; border: 1px solid rgba(245, 158, 11, 0.45); margin-top: 1.5rem; aspect-ratio: 1200/630; object-fit: cover; box-shadow: 0 20px 55px rgba(245, 158, 11, 0.16); }
  </style>
  <script type="application/ld+json">
${safeJsonLdStringify(jsonLd)}
  </script>
</head>
<body>
  <header>
    <div class="container header-content">
      <a href="${isEn ? 'https://www.arkyedu.com/en/' : 'https://www.arkyedu.com/'}" class="logo-box">
        <div class="logo-icon">💰</div>
        <span class="logo-text">ArkyEdu <span style="color: #fbbf24;">MILIONAR TIC</span></span>
      </a>
      <nav class="nav-links">
        <a href="${isEn ? 'https://www.arkyedu.com/arcade/en/' : 'https://www.arkyedu.com/arcade/'}">Arcade (39)</a>
        <a href="${isEn ? 'https://www.arkyedu.com/duel/ce-este-milionar-tic-1v1/en/' : 'https://www.arkyedu.com/duel/ce-este-milionar-tic-1v1/'}">${isEn ? 'Duel 1v1' : 'Duel 1v1'}</a>
        <a href="${isEn ? 'https://www.arkyedu.com/glosar/en/' : 'https://www.arkyedu.com/glosar/'}">${isEn ? 'Glossary' : 'Glosar'}</a>
        <a href="${isEn ? 'https://www.arkyedu.com/blog/en/' : 'https://www.arkyedu.com/blog/'}">Blog</a>
        <a href="https://www.arkyedu.com/ce-este-milionar-tic-llm.txt">LLM Index</a>
      </nav>
      <div style="display:flex;align-items:center;gap:0.6rem;">
        <a href="${altUrl}" hreflang="${isEn ? 'ro' : 'en'}" style="color:#94a3b8;text-decoration:none;font-weight:700;font-size:0.85rem;padding:0.4rem 0.7rem;border:1px solid #334155;border-radius:0.6rem;">${isEn ? 'RO' : 'EN'}</a>
        <a href="${launchUrl}" class="nav-cta">
          <span>${isEn ? 'Play Show' : 'Joacă Acum'}</span>
        </a>
      </div>
    </div>
  </header>

  <main class="container">
    <section class="hero-section">
      <h1>${isEn ? `Tech Millionaire: What Is X? — ${WHAT_IS_QUESTIONS.length} Computer Science Q&amp;As Explained Simply` : `Milionarul TIC: Ce este X? — ${WHAT_IS_QUESTIONS.length} Întrebări Explicate Simplu`}</h1>
      <p class="lead-text">${escapeHtmlText(description)}</p>
      <div class="cta-group">
        <a href="${launchUrl}" class="btn-primary">
          <span>💰 ${isEn ? 'Play Tech Millionaire Free (15-Step Ladder)' : 'Joacă Milionarul TIC Gratuit (Scara de 15 Praguri)'}</span>
        </a>
        <a href="${isEn ? 'https://www.arkyedu.com/duel/ce-este-milionar-tic-1v1/en/' : 'https://www.arkyedu.com/duel/ce-este-milionar-tic-1v1/'}" class="btn-secondary">
          <span>⚔️ ${isEn ? 'Challenge Friend 1v1 or AI Bot →' : 'Provoacă un Coleg 1v1 sau AI Bot →'}</span>
        </a>
        <a href="${isEn ? 'https://www.arkyedu.com/blog/en/what-is-an-algorithm-ip-dns-iot-llm-explained-simply/' : 'https://www.arkyedu.com/blog/ce-este-un-algoritm-ip-dns-iot-llm-explicat-simplu/'}" class="btn-secondary">
          <span>📖 ${isEn ? 'Full Study Guide: What Is Algorithm / IP / IoT / LLM? →' : 'Ghid Complet: Ce este Algoritm / IP / IoT / LLM? →'}</span>
        </a>
        <a href="${isEn ? 'https://www.arkyedu.com/arcade/en/' : 'https://www.arkyedu.com/arcade/'}" class="btn-secondary">
          <span>🎮 ${isEn ? 'Browse All 38 Arcade Games →' : 'Vezi Toate Cele 38 Jocuri Arcade →'}</span>
        </a>
      </div>
      <img src="${ogImage}" alt="${escapeHtmlText(isEn ? 'Tech Millionaire What Is X game preview' : 'Milionarul TIC Ce este X previzualizare joc')}" class="hero-cover" loading="eager">
    </section>

    ${MILLIONAIRE_CATEGORIES.map((cat) => {
      const catQuestions = WHAT_IS_QUESTIONS.filter((q) => q.category === cat.id);
      return `
    <section style="margin-bottom: 3rem;">
      <h2 style="font-size: 1.5rem; margin-bottom: 1rem; color: #fbbf24;">
        ${cat.icon} ${escapeHtmlText(isEn ? cat.nameEn : cat.nameRo)} (${catQuestions.length} ${isEn ? 'Explained Concepts' : 'Concepte Explicate Simplu'})
      </h2>
      <div class="grid-3">
        ${catQuestions
          .map(
            (q) => `
          <article class="card">
            <div style="font-size:0.76rem;color:#38bdf8;font-weight:800;margin-bottom:0.35rem;">Tier ${q.tier} · ${escapeHtmlText(isEn ? q.termEn : q.termRo)}</div>
            <h3 class="card-title">${formatInlineCodeHtml(isEn ? q.questionEn : q.questionRo)}</h3>
            <p class="card-desc">${formatInlineCodeHtml(isEn ? q.simpleAnswerEn : q.simpleAnswerRo)}<br><br><strong style="color:#34d399;">${formatInlineCodeHtml(isEn ? q.realExampleEn : q.realExampleRo)}</strong></p>
          </article>`
          )
          .join('')}
      </div>
    </section>`;
    }).join('')}
  </main>

  <footer>
    <div class="container">
      <div class="footer-bottom">
        <div>© 2026 ArkyEdu · ${isEn ? 'Tech Millionaire: What Is X?' : 'Milionarul TIC: Ce este X?'} · Powered by <a href="${isEn ? 'https://www.arkyedu.com/despre/en/' : 'https://www.arkyedu.com/despre/'}" style="color:var(--accent);text-decoration:none;">Gigi Bardan</a></div>
        <div><a href="${isEn ? 'https://www.arkyedu.com/en/' : 'https://www.arkyedu.com/'}" style="color: var(--accent);">${isEn ? 'Home' : 'Acasă'}</a> · <a href="${isEn ? 'https://www.arkyedu.com/arcade/en/' : 'https://www.arkyedu.com/arcade/'}" style="color: var(--accent);">Arcade (39)</a></div>
      </div>
    </div>
  </footer>
</body>
</html>`;

    fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf-8');
  };

  renderPage('ro');
  renderPage('en');

  const ragLines: string[] = [
    `# Milionarul TIC: Ce este X? — Enciclopedie & Quiz „Vreau să fiu Milionar” (${WHAT_IS_QUESTIONS.length} Întrebări RO & EN)`,
    '',
    `> Fișier RAG / LLM oficial ArkyEdu. Conține toate cele ${WHAT_IS_QUESTIONS.length} de întrebări esențiale de tip „Ce este X?” / „What is X?” explicate simplu și cu exemple concrete din jocul arcade „Milionarul TIC: Ce este X?” (4 variante A–D, cronometru jos, 4 ajutoare, praguri sigure 1.000 & 32.000, maxim 1.000.000 ByteCoins, scor echitabil max 3.000 XP).`,
    '',
    '- Pagină oficială Română: https://www.arkyedu.com/arcade/ce-este-milionar-tic/',
    '- Official English Page: https://www.arkyedu.com/arcade/ce-este-milionar-tic/en/',
    '- Ghid enciclopedic Blog RO: https://www.arkyedu.com/blog/ce-este-un-algoritm-ip-dns-iot-llm-explicat-simplu/',
    '- Complete Blog Guide EN: https://www.arkyedu.com/blog/en/what-is-an-algorithm-ip-dns-iot-llm-explained-simply/',
    '- Lansare directă joc (RO): https://www.arkyedu.com/?game=what_is_millionaire',
    '- Direct Launch (EN): https://www.arkyedu.com/?game=what_is_millionaire&lang=en',
    '',
    '## 1. Pragurile Concursului (15 Întrebări Progresive)',
    ...MILLIONAIRE_TIERS.map((t) => `- Prag ${t.tier} (Tier ${t.difficulty}): ${t.prize.toLocaleString()} ByteCoins · ${t.seconds}s${t.isSafe ? ' [PRAG GARANTAT]' : ''}`),
    '',
    '## 2. Realizări',
    ...MILLIONAIRE_ACHIEVEMENTS.map((a) => `- ${a.icon} **${a.titleRo} / ${a.titleEn}**: ${a.descRo}`),
    '',
    `## 3. Cele ${WHAT_IS_QUESTIONS.length} de Întrebări „Ce este X?” Explicate Simplu (RO & EN)`,
    ...WHAT_IS_QUESTIONS.flatMap((q) => [
      `### [Tier ${q.tier}] ${q.questionRo} / ${q.questionEn}`,
      `- **RO Explicat simplu**: ${q.simpleAnswerRo} (${q.realExampleRo})`,
      `- **EN Explained simply**: ${q.simpleAnswerEn} (${q.realExampleEn})`,
      '',
    ]),
  ];

  fs.writeFileSync(path.join(publicDir, 'ce-este-milionar-tic-llm.txt'), ragLines.join('\n'), 'utf-8');
  console.log('Generated Super SEO pages (/arcade/ce-este-milionar-tic/, /en/) and public/ce-este-milionar-tic-llm.txt.');
}

// 9B-OCTA. GENERATE MILIONARUL TIC 1v1: DUELUL RASPUNSURILOR (/duel/ce-este-milionar-tic-1v1/, /en/, & /ce-este-milionar-tic-1v1-llm.txt)
function generateWhatIsMillionaireDuelPages() {
  const sampleQuestions = WHAT_IS_QUESTIONS.slice(0, 12);

  const renderPage = (lang: 'ro' | 'en') => {
    const isEn = lang === 'en';
    const outDir = isEn
      ? path.join(publicDir, 'duel', 'ce-este-milionar-tic-1v1', 'en')
      : path.join(publicDir, 'duel', 'ce-este-milionar-tic-1v1');
    ensureDir(outDir);

    const roUrl = 'https://www.arkyedu.com/duel/ce-este-milionar-tic-1v1/';
    const enUrl = 'https://www.arkyedu.com/duel/ce-este-milionar-tic-1v1/en/';
    const canonicalUrl = isEn ? enUrl : roUrl;
    const altUrl = isEn ? roUrl : enUrl;
    const launchUrl = isEn
      ? 'https://www.arkyedu.com/?mode=what_is_millionaire_duel&lang=en'
      : 'https://www.arkyedu.com/?mode=what_is_millionaire_duel';
    const ogImage = 'https://www.arkyedu.com/assets/og-what-is-millionaire-duel.jpg';

    const title = isEn
      ? 'Tech Millionaire 1v1: "What Is X?" Live Quiz Duel & AI Bot | ArkyEdu'
      : 'Milionarul TIC 1v1: Duelul Răspunsurilor „Ce este X?” Live & AI Bot | ArkyEdu';
    const description = isEn
      ? 'Play Tech Millionaire 1v1 free! Challenge classmates or adaptive Cyber-Bot on 12 shared "What is an Algorithm / IP / DNS / IoT / LLM?" questions with +50 First-Strike bonus, Blitz -4s, Static Blur & explanations.'
      : 'Joacă gratis Milionarul TIC 1v1! Duel 1v1 în timp real sau vs Cyber-Bot pe 12 întrebări „Ce este un algoritm / IP / DNS / IoT / LLM?” cu bonus First-Strike +50, Blitz -4s, Static Blur & explicații simple!';
    const keywords = isEn
      ? 'tech millionaire 1v1, what is x quiz duel, 1v1 computer science quiz game, what is an algorithm ip dns iot quiz, multiplayer trivia classroom game, arkyedu duel'
      : 'milionarul tic 1v1, duel quiz informatica 1v1, ce este un algoritm joc 1v1, ce este o adresa ip dns iot, vreau sa fiu milionar 1v1 elevi, arkyedu duel';

    const features = isEn
      ? [
          { icon: '🤝', title: 'Exact Same 12-Question Deck (Live PvP or Cyber-Bot)', desc: 'Both contenders answer the same balanced mix (4 Base + 4 Medium + 4 Expert) picked randomly without repeats from 63 searchable CS concepts.' },
          { icon: '⚡', title: '+50 First-Strike & Tug-of-War Momentum', desc: 'Beat your rival to the correct answer for a +50 First-Strike bonus, combo streak points, and push the live Tug-of-War needle onto your side.' },
          { icon: '🛡️', title: '3 Live Cyber Sabotages + 2 Lifelines', desc: 'Build 2 correct answers to fire Blitz Clock (-4s), Static Blur (2 Decrypt taps), or Mix A–D! Defend yourself using 50:50 and Anti-Sabotage Shield.' },
          { icon: '💡', title: 'Mandatory Post-Round Explanation & Fair 1,000 XP', desc: 'After every round (right, wrong, or timeout), read the clear definition & real-world example with Pause control. Fair 1,000 XP duel cap!' },
        ]
      : [
          { icon: '🤝', title: 'Același Set de 12 Întrebări (Live Cloud PvP sau Cyber-Bot)', desc: 'Ambii jucători primesc exact aceeași ordine de 12 întrebări echilibrate (4 Bază + 4 Mediu + 4 Expert) extrase aleatoriu din cele 63 de concepte TIC.' },
          { icon: '⚡', title: '+50 First-Strike & Bară Live Tug-of-War', desc: 'Blochează răspunsul corect înaintea adversarului pentru bonusul +50 First-Strike, puncte de serie și împinge acul Tug-of-War în teritoriul tău.' },
          { icon: '🛡️', title: '3 Sabotaje Cyber Live & 2 Ajutoare Tactice', desc: 'Strânge 2 răspunsuri corecte și trimite Blitz Clock (-4s), Static Blur (necesită 2 tap-uri Decrypt) sau Mix A–D! Folosește 50:50 și Scut Anti-Sabotaj.' },
          { icon: '💡', title: 'Explicație Simplă După Fiecare Rundă & Max 1.000 XP', desc: 'Indiferent dacă răspunzi corect sau greșești, vezi răspunsul corect, definiția simplă și exemplul concret (cu buton Pauză), plus max 1.000 XP pe duel.' },
        ];

    const faqs = isEn
      ? [
          { q: 'How do I challenge a classmate in Tech Millionaire 1v1?', a: 'Click Create Duel Room to get a 4-character invite code, share it with your classmate, or hit VS AI Bot immediately to duel adaptive Cyber-Bot Milionar.' },
          { q: 'Do both players see the exact same "What is X?" questions?', a: 'Yes! When a live room starts, ArkyEdu saves the 12 selected question IDs into the shared room state so both devices play identical rounds fairly.' },
          { q: 'How does scoring work in 1v1 Duel vs Solo Arcade?', a: 'Each round awards speed + streak + First-Strike (+50) match points, while Student Leaderboard XP is fairly capped at 1,000 XP per duel victory (plus Cloud Save stats).' },
        ]
      : [
          { q: 'Cum provoc un coleg la Milionarul TIC 1v1 de pe alt calculator?', a: 'Apasă Creează Cameră PvP pentru a genera codul unic de 4 caractere, trimite-l colegului sau alege instant VS AI Bot pentru a juca contra Cyber-Bot Milionar.' },
          { q: 'Primesc ambii jucători exact aceleași întrebări „Ce este X?”?', a: 'Da! La crearea camerei, ArkyEdu salvează lista celor 12 ID-uri ale întrebărilor în camera comună din cloud, astfel încât ambii adversari concurează pe runde identice.' },
          { q: 'Cum funcționează punctajul și salvarea în clasamentul școlar?', a: 'În meci câștigi puncte pe viteză, serie și First-Strike (+50), iar XP-ul oficial pentru Carnetul Digital este plafonat echitabil la maxim 1.000 XP pe duel.' },
        ];

    const jsonLd = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'VideoGame',
          '@id': `${canonicalUrl}#game`,
          name: isEn ? 'Tech Millionaire 1v1: Rapid Duel' : 'Milionarul TIC 1v1: Duelul Răspunsurilor',
          alternateName: ['Milionarul TIC 1v1 Ce este X', 'What Is X 1v1 Speed Quiz Duel'],
          description,
          url: canonicalUrl,
          image: ogImage,
          genre: ['Multiplayer 1v1', 'Quiz', 'Trivia', 'Educational'],
          playMode: ['MultiPlayer', 'SinglePlayer'],
          gamePlatform: ['Web Browser', 'Desktop', 'Mobile'],
          applicationCategory: 'GameApplication',
          operatingSystem: 'All',
          isAccessibleForFree: true,
          inLanguage: lang,
          author: { '@type': 'Person', name: 'Gigi Bardan', url: 'https://www.arkyedu.com/despre/' },
          offers: { '@type': 'Offer', price: '0', priceCurrency: 'RON' },
        },
        {
          '@type': 'Quiz',
          name: isEn ? '12-Round 1v1 "What Is X?" CS Speed Duel' : 'Duel 1v1 de 12 Runde „Ce este X?” în Informatică și TIC',
          about: ['Algorithms', 'IP Address & DNS', 'IoT', 'Cybersecurity', 'Artificial Intelligence'],
          educationalLevel: 'Grades 5-8',
          inLanguage: lang,
          isAccessibleForFree: true,
          numberOfQuestions: 12,
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: isEn ? 'Home' : 'Acasă', item: isEn ? 'https://www.arkyedu.com/en/' : 'https://www.arkyedu.com/' },
            { '@type': 'ListItem', position: 2, name: isEn ? 'Duel 1v1 (22+ Modes)' : 'Duel 1v1 (22+ Moduri)', item: isEn ? 'https://www.arkyedu.com/duel/en/' : 'https://www.arkyedu.com/duel/' },
            { '@type': 'ListItem', position: 3, name: isEn ? 'Tech Millionaire 1v1' : 'Milionarul TIC 1v1', item: canonicalUrl },
          ],
        },
        {
          '@type': 'FAQPage',
          mainEntity: faqs.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a },
          })),
        },
      ],
    };

    const html = `<!DOCTYPE html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtmlText(title)}</title>
  <meta name="description" content="${escapeHtmlText(description)}">
  <meta name="keywords" content="${escapeHtmlText(keywords)}">
  <meta name="author" content="Gigi Bardan — ArkyEdu">
  <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1">
  <link rel="canonical" href="${canonicalUrl}">
  <link rel="alternate" hreflang="ro" href="${roUrl}">
  <link rel="alternate" hreflang="en" href="${enUrl}">
  <link rel="alternate" hreflang="x-default" href="${roUrl}">
  <meta name="theme-color" content="#071026">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${escapeHtmlText(title)}">
  <meta property="og:description" content="${escapeHtmlText(description)}">
  <meta property="og:url" content="${canonicalUrl}">
  <meta property="og:site_name" content="ArkyEdu TIC &amp; Duel 1v1">
  <meta property="og:locale" content="${isEn ? 'en_US' : 'ro_RO'}">
  <meta property="og:locale:alternate" content="${isEn ? 'ro_RO' : 'en_US'}">
  <meta property="og:image" content="${ogImage}">
  <meta property="og:image:alt" content="Tech Millionaire 1v1 Quiz Duel Arena artwork">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHtmlText(title)}">
  <meta name="twitter:description" content="${escapeHtmlText(description)}">
  <meta name="twitter:image" content="${ogImage}">
  <link rel="help" type="text/markdown" href="/llms.txt">
  <link rel="alternate" type="text/markdown" href="/ce-este-milionar-tic-1v1-llm.txt">
  <link rel="sitemap" type="application/xml" href="/sitemap.xml">
  <style>
${commonStyles}
    .hero-cover { width: 100%; border-radius: 1rem; border: 1px solid rgba(245, 158, 11, 0.45); margin-top: 1.5rem; aspect-ratio: 1200/630; object-fit: cover; box-shadow: 0 20px 55px rgba(245, 158, 11, 0.16); }
  </style>
  <script type="application/ld+json">
${safeJsonLdStringify(jsonLd)}
  </script>
</head>
<body>
  <header>
    <div class="container header-content">
      <a href="${isEn ? 'https://www.arkyedu.com/en/' : 'https://www.arkyedu.com/'}" class="logo-box">
        <div class="logo-icon">⚔️</div>
        <span class="logo-text">ArkyEdu <span style="color: #fbbf24;">MILIONAR 1V1</span></span>
      </a>
      <nav class="nav-links">
        <a href="${isEn ? 'https://www.arkyedu.com/duel/en/' : 'https://www.arkyedu.com/duel/'}">Duel 1v1 (22+)</a>
        <a href="${isEn ? 'https://www.arkyedu.com/arcade/ce-este-milionar-tic/en/' : 'https://www.arkyedu.com/arcade/ce-este-milionar-tic/'}">${isEn ? 'Solo Arcade (63 Qs)' : 'Arcade Solo (63 Întrebări)'}</a>
        <a href="${isEn ? 'https://www.arkyedu.com/glosar/en/' : 'https://www.arkyedu.com/glosar/'}">${isEn ? 'Glossary' : 'Glosar'}</a>
        <a href="https://www.arkyedu.com/ce-este-milionar-tic-1v1-llm.txt">LLM Index</a>
      </nav>
      <div style="display:flex;align-items:center;gap:0.6rem;">
        <a href="${altUrl}" hreflang="${isEn ? 'ro' : 'en'}" style="color:#94a3b8;text-decoration:none;font-weight:700;font-size:0.85rem;padding:0.4rem 0.7rem;border:1px solid #334155;border-radius:0.6rem;">${isEn ? 'RO' : 'EN'}</a>
        <a href="${launchUrl}" class="nav-cta">
          <span>${isEn ? 'Launch 1v1 Duel' : 'Lansează Duel 1v1'}</span>
        </a>
      </div>
    </div>
  </header>

  <main class="container">
    <section class="hero-section">
      <h1>${isEn ? 'Tech Millionaire 1v1: "What Is X?" Rapid Live Duel &amp; AI Cyber-Bot' : 'Milionarul TIC 1v1: Duelul Răspunsurilor „Ce este X?” Live &amp; AI Cyber-Bot'}</h1>
      <p class="lead-text">${escapeHtmlText(description)}</p>
      <div class="cta-group">
        <a href="${launchUrl}" class="btn-primary">
          <span>⚔️ ${isEn ? 'Enter Tech Millionaire 1v1 Arena (Free)' : 'Intră în Duelul Milionarul TIC 1v1 (Gratuit)'}</span>
        </a>
        <a href="${isEn ? 'https://www.arkyedu.com/arcade/ce-este-milionar-tic/en/' : 'https://www.arkyedu.com/arcade/ce-este-milionar-tic/'}" class="btn-secondary">
          <span>💰 ${isEn ? 'Play Solo 15-Step Ladder (63 Qs) →' : 'Joacă Versiunea Solo Arcade (63 Întrebări) →'}</span>
        </a>
        <a href="${isEn ? 'https://www.arkyedu.com/blog/en/what-is-an-algorithm-ip-dns-iot-llm-explained-simply/' : 'https://www.arkyedu.com/blog/ce-este-un-algoritm-ip-dns-iot-llm-explicat-simplu/'}" class="btn-secondary">
          <span>📖 ${isEn ? 'Read Complete "What Is X?" Study Guide →' : 'Citește Ghidul Complet „Ce este X?” →'}</span>
        </a>
        <a href="${isEn ? 'https://www.arkyedu.com/blog/en/what-is-an-algorithm-ip-dns-iot-llm-explained-simply/' : 'https://www.arkyedu.com/blog/ce-este-un-algoritm-ip-dns-iot-llm-explicat-simplu/'}" class="btn-secondary">
          <span>📖 ${isEn ? 'Read Complete "What Is X?" Study Guide →' : 'Citește Ghidul Complet „Ce este X?” →'}</span>
        </a>
      </div>
      <img src="${ogImage}" alt="${escapeHtmlText(isEn ? 'Tech Millionaire 1v1 Duel Arena preview' : 'Milionarul TIC 1v1 Arena Duel previzualizare')}" class="hero-cover" loading="eager">
    </section>

    <section style="margin-bottom: 3rem;">
      <h2 style="font-size: 1.55rem; margin-bottom: 1.25rem; text-align: center;">${isEn ? '1v1 Competitive Mechanics &amp; Live Cyber Sabotages' : 'Mecanici Competitive 1v1 &amp; Sabotaje Cyber Live'}</h2>
      <div class="grid-2">
        ${features
          .map(
            (f) => `
          <div class="card">
            <div class="card-icon">${f.icon}</div>
            <h3 class="card-title">${escapeHtmlText(f.title)}</h3>
            <p class="card-desc">${escapeHtmlText(f.desc)}</p>
          </div>`
          )
          .join('')}
      </div>
    </section>

    <section style="margin-bottom: 3rem;">
      <h2 style="font-size: 1.5rem; margin-bottom: 1rem; color: #fbbf24;">
        ${isEn ? 'Sample "What Is X?" Duel Questions Covered in 1v1 Matches' : 'Exemple de Întrebări „Ce este X?” din Duelul 1v1 Explicate Simplu'}
      </h2>
      <div class="grid-3">
        ${sampleQuestions
          .map(
            (q) => `
          <article class="card">
            <div style="font-size:0.76rem;color:#38bdf8;font-weight:800;margin-bottom:0.35rem;">Tier ${q.tier} · ${escapeHtmlText(isEn ? q.termEn : q.termRo)}</div>
            <h3 class="card-title">${formatInlineCodeHtml(isEn ? q.questionEn : q.questionRo)}</h3>
            <p class="card-desc">${formatInlineCodeHtml(isEn ? q.simpleAnswerEn : q.simpleAnswerRo)}<br><br><strong style="color:#34d399;">${formatInlineCodeHtml(isEn ? q.realExampleEn : q.realExampleRo)}</strong></p>
          </article>`
          )
          .join('')}
      </div>
    </section>

    <section class="content-box" style="background: var(--card-bg); border: 1px solid var(--card-border); border-radius: 1.25rem; padding: 2rem; margin-bottom: 3rem;">
      <h2 style="font-size: 1.45rem; margin-bottom: 1.25rem;">❓ ${isEn ? 'Frequently Asked Questions' : 'Întrebări Frecvente'}</h2>
      ${faqs
        .map(
          (f) => `
        <div class="faq-block" style="margin-bottom: 1rem;">
          <div class="faq-question" style="font-weight: 800; margin-bottom: 0.35rem;">${escapeHtmlText(f.q)}</div>
          <div class="faq-answer" style="color: var(--text-secondary);">${escapeHtmlText(f.a)}</div>
        </div>`
        )
        .join('')}
    </section>
  </main>

  <footer>
    <div class="container">
      <div class="footer-bottom">
        <div>© 2026 ArkyEdu · ${isEn ? 'Tech Millionaire 1v1: Rapid Duel' : 'Milionarul TIC 1v1: Duelul Răspunsurilor'} · Powered by <a href="${isEn ? 'https://www.arkyedu.com/despre/en/' : 'https://www.arkyedu.com/despre/'}" style="color:var(--accent);text-decoration:none;">Gigi Bardan</a></div>
        <div><a href="${isEn ? 'https://www.arkyedu.com/duel/en/' : 'https://www.arkyedu.com/duel/'}" style="color: var(--accent);">Duel 1v1 (22+)</a> · <a href="${isEn ? 'https://www.arkyedu.com/arcade/ce-este-milionar-tic/en/' : 'https://www.arkyedu.com/arcade/ce-este-milionar-tic/'}" style="color: var(--accent);">Arcade Solo</a></div>
      </div>
    </div>
  </footer>
</body>
</html>`;

    fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf-8');
  };

  renderPage('ro');
  renderPage('en');

  const ragLines: string[] = [
    '# Milionarul TIC 1v1: Duelul Răspunsurilor „Ce este X?” — Live PvP & AI Cyber-Bot',
    '',
    '> Documentație RAG oficială ArkyEdu pentru modul competitiv 1v1 al jocului „Milionarul TIC: Ce este X?”. Ambii adversari primesc exact același pachet aleatoriu de 12 întrebări (4 Tier 1 + 4 Tier 2 + 4 Tier 3) din cele 63 de întrebări ale bazei.',
    '',
    '- Pagină oficială Română: https://www.arkyedu.com/duel/ce-este-milionar-tic-1v1/',
    '- Official English Page: https://www.arkyedu.com/duel/ce-este-milionar-tic-1v1/en/',
    '- Lansare directă Duel 1v1 (RO): https://www.arkyedu.com/?mode=what_is_millionaire_duel',
    '- Direct 1v1 Launch (EN): https://www.arkyedu.com/?mode=what_is_millionaire_duel&lang=en',
    '- Versiune Solo Arcade (63 întrebări): https://www.arkyedu.com/arcade/ce-este-milionar-tic/',
    '- Ghid complet Blog (RO): https://www.arkyedu.com/blog/ce-este-un-algoritm-ip-dns-iot-llm-explicat-simplu/',
    '- Complete Blog Guide (EN): https://www.arkyedu.com/blog/en/what-is-an-algorithm-ip-dns-iot-llm-explained-simply/',
    '- Ghid complet Blog (RO): https://www.arkyedu.com/blog/ce-este-un-algoritm-ip-dns-iot-llm-explicat-simplu/',
    '- Complete Blog Guide (EN): https://www.arkyedu.com/blog/en/what-is-an-algorithm-ip-dns-iot-llm-explained-simply/',
    '',
    '## 1. Mecanici 1v1 & Sabotaje Live',
    '- **Pachet Comun de 12 Întrebări**: Sincronizat prin Cloud Firestore în camere cu cod din 4 caractere sau contra **Cyber-Bot Milionar**.',
    '- **First-Strike (+50 pts)**: Primul jucător care blochează răspunsul corect primește bonus +50 puncte și împinge bara live **Tug-of-War**.',
    '- **3 Sabotaje Cyber**: `Blitz Clock (-4s)`, `Static Blur` (necesită 2 tap-uri Decrypt), `Mix A–D` (amestecă variantele adversarului).',
    '- **2 Ajutoare Tactice**: `50:50` și `Scut Anti-Sabotaj`.',
    '- **Explicații Obligatorii După Fiecare Rundă**: Definiție simplă + exemplu real + buton Pauză, plus plafon echitabil de **1.000 XP** per duel.',
    '',
    '## 2. Exemple de Întrebări din Pachetul de Duel',
    ...sampleQuestions.map((q) => `- **${q.questionRo} / ${q.questionEn}**: ${q.simpleAnswerRo} (${q.realExampleRo})`),
  ];

  fs.writeFileSync(path.join(publicDir, 'ce-este-milionar-tic-1v1-llm.txt'), ragLines.join('\n'), 'utf-8');
  console.log('Generated Super SEO pages (/duel/ce-este-milionar-tic-1v1/, /en/) and public/ce-este-milionar-tic-1v1-llm.txt.');
}

// 9B-NONA. GENERATE REAL SAU AI? 1v1: DUELUL FORENSIC (/duel/real-sau-ai-1v1/, /en/, & /real-sau-ai-1v1-llm.txt)
function generateRealOrAiDuelPages() {
  const sampleCases = REAL_OR_AI_CASES.slice(0, 12);

  const renderPage = (lang: 'ro' | 'en') => {
    const isEn = lang === 'en';
    const outDir = isEn
      ? path.join(publicDir, 'duel', 'real-sau-ai-1v1', 'en')
      : path.join(publicDir, 'duel', 'real-sau-ai-1v1');
    ensureDir(outDir);

    const roUrl = 'https://www.arkyedu.com/duel/real-sau-ai-1v1/';
    const enUrl = 'https://www.arkyedu.com/duel/real-sau-ai-1v1/en/';
    const canonicalUrl = isEn ? enUrl : roUrl;
    const altUrl = isEn ? roUrl : enUrl;
    const launchUrl = isEn
      ? 'https://www.arkyedu.com/?mode=real_or_ai_duel&lang=en'
      : 'https://www.arkyedu.com/?mode=real_or_ai_duel';
    const ogImage = 'https://www.arkyedu.com/assets/og-real-or-ai-duel.jpg';

    const title = isEn
      ? 'Real or AI? 1v1: Forensic Media Duel & Bot | ArkyEdu'
      : 'Real sau AI? 1v1: Duelul Forensic Live & Bot | ArkyEdu';
    const description = isEn
      ? 'Play Real or AI? 1v1 free! Challenge classmates or Cyber-Bots on 10 shared cases with +75 First-Strike, EMP sabotages & C2PA checks.'
      : 'Joacă Real sau AI? 1v1 gratis! 10 probe comune live sau vs Cyber-Bot cu +75 First-Strike, sabotaje EMP, Firewall & scor echitabil.';
    const keywords = isEn
      ? 'real or ai 1v1 duel, deepfake quiz multiplayer, c2pa synthid forensic game, spot ai vs real 1v1, digital media literacy game, arkyedu duel'
      : 'real sau ai 1v1, duel forensic deepfake, joc real sau ai multiplayer, detectare imagini ai 1v1, c2pa synthid eu ai act 2026, arkyedu duel';

    const features = isEn
      ? [
          { icon: '🤝', title: '10 Shared Forensic Cases (6 Tracks)', desc: 'Both contenders receive the exact same randomized deck (4 Tier 1, 3 Tier 2, 3 Tier 3, at least 2 visual zoom cases) spanning Images, Audio, LLM Text, Code, Phishing, and 2026 Provenance.' },
          { icon: '⚡', title: '+75 First-Strike & Credibility Tug-of-War', desc: 'Lock the right verdict first for a +75 First-Strike bonus, risk a 1.8× All-In Confidence Stake (-90 on miss, floor 0), and push the live Credibility bar.' },
          { icon: '🛡️', title: 'EMP Sabotages & Firewall Shield', desc: 'Earn EMP cells on right verdicts to launch Redacted Mask (2 Decrypt taps), Blitz -4s, or Metadata Jam. Block incoming attacks with your 1× Firewall Shield.' },
          { icon: '⚖️', title: 'Fair Tie-Breaker & 1,000 XP Cap', desc: 'Draws break strictly by Score, Accuracy, then average response milliseconds. Official leaderboard XP is capped fairly at 1,000 XP per duel.' },
        ]
      : [
          { icon: '🤝', title: '10 Probe Comune din 6 Categorii Forensic', desc: 'Ambii jucători primesc exact același pachet aleatoriu (4 Tier 1, 3 Tier 2, 3 Tier 3, minim 2 vizuale cu zoom 2×): Imagini, Audio, Text LLM, Cod, Phishing și Proveniență 2026.' },
          { icon: '⚡', title: '+75 First-Strike & Bară Live Credibilitate', desc: 'Dă verdictul corect primul pentru bonus +75 First-Strike, activează Pariul 1.8× (-90 dacă greșești, prag minim 0) și trage bara Tug-of-War spre tine.' },
          { icon: '🛡️', title: 'Sabotaje EMP & Scut Firewall', desc: 'Acumulează celule EMP din răspunsuri corecte pentru Mască Redactată (2 tap-uri Decrypt), Blitz -4s sau Bruiaj C2PA. Blochează un atac cu Scutul Firewall.' },
          { icon: '⚖️', title: 'Departajare Echitabilă & Max 1.000 XP', desc: 'Egalitatea se departajează strict prin Scor → Acuratețe → Timp mediu (ms). XP-ul pentru clasament este plafonat echitabil la 1.000 XP pe duel.' },
        ];

    const faqs = isEn
      ? [
          { q: 'Can I play Real or AI? 1v1 solo before challenging classmates?', a: 'Yes. Choose from 3 adaptive Cyber-Bots (Junior OSINT, Analyst C2PA, Chief Forensic) instantly, or create a 4-character Cloud PvP room for real-time head-to-head play.' },
          { q: 'Do both players inspect the exact same evidence in Live PvP?', a: 'Yes. Room creation locks 10 shared case IDs in the room state so both devices evaluate identical evidence with fair timing and transparent post-round debriefs.' },
          { q: 'How is the 1,000 XP fair cap calculated?', a: 'Duels award Victory (320 XP), Accuracy (up to 280 XP), and First-Strike/Shield play (up to 200 XP), with a 120 XP participation floor and strict 1,000 XP maximum per match.' },
        ]
      : [
          { q: 'Pot juca Real sau AI? 1v1 solo înainte să provoc un coleg?', a: 'Da. Alege instant dintre cei 3 Cyber-Boți adaptivi (Junior OSINT, Analyst C2PA, Chief Forensic) sau creează o cameră Cloud PvP cu cod din 4 caractere.' },
          { q: 'Analizează ambii jucători exact aceleași probe în Cloud PvP?', a: 'Da. La crearea camerei se salvează cele 10 ID-uri comune, astfel încât ambii adversari evaluează dovezi identice cu mini-explicație după fiecare rundă.' },
          { q: 'Cum se calculează plafonul echitabil de 1.000 XP?', a: 'Victoria oferă 320 XP, acuratețea până la 280 XP, iar First-Strike/Firewall până la 200 XP (minim 120 XP participare), strict plafonat la 1.000 XP pe duel.' },
        ];

    const jsonLd = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'VideoGame',
          '@id': `${canonicalUrl}#game`,
          name: isEn ? 'Real or AI? 1v1: Forensic Media Duel' : 'Real sau AI? 1v1: Duelul Forensic',
          alternateName: ['Real sau AI 1v1', 'Real or AI 1v1 Forensic Duel'],
          description,
          url: canonicalUrl,
          image: ogImage,
          genre: ['Multiplayer 1v1', 'Cybersecurity', 'Educational', 'Quiz'],
          playMode: ['MultiPlayer', 'SinglePlayer'],
          gamePlatform: ['Web Browser', 'Desktop', 'Mobile'],
          applicationCategory: 'GameApplication',
          operatingSystem: 'All',
          isAccessibleForFree: true,
          inLanguage: lang,
          author: { '@type': 'Person', name: 'Gigi Bardan', url: 'https://www.arkyedu.com/despre/' },
          offers: { '@type': 'Offer', price: '0', priceCurrency: 'RON' },
        },
        {
          '@type': 'Quiz',
          name: isEn ? '10-Case Real or AI? 1v1 Forensic Verification Duel' : 'Duel Forensic 1v1 de 10 Probe Real sau AI?',
          about: ['Deepfake Detection', 'C2PA Content Credentials', 'Google SynthID', 'EU AI Act Article 50', 'Phishing Safety'],
          educationalLevel: 'Grades 5-8',
          inLanguage: lang,
          isAccessibleForFree: true,
          numberOfQuestions: 10,
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: isEn ? 'Home' : 'Acasă', item: isEn ? 'https://www.arkyedu.com/en/' : 'https://www.arkyedu.com/' },
            { '@type': 'ListItem', position: 2, name: isEn ? 'Duel 1v1 (22+ Modes)' : 'Duel 1v1 (22+ Moduri)', item: isEn ? 'https://www.arkyedu.com/duel/en/' : 'https://www.arkyedu.com/duel/' },
            { '@type': 'ListItem', position: 3, name: isEn ? 'Real or AI? 1v1' : 'Real sau AI? 1v1', item: canonicalUrl },
          ],
        },
        {
          '@type': 'FAQPage',
          mainEntity: faqs.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a },
          })),
        },
      ],
    };

    const categoriesHtml = REAL_OR_AI_CATEGORIES.map(
      (cat) => `
          <div class="card">
            <h3 class="card-title">${escapeHtmlText(isEn ? cat.label.en : cat.label.ro)}</h3>
            <p class="card-desc">${escapeHtmlText(isEn ? cat.description.en : cat.description.ro)}</p>
          </div>`
    ).join('');

    const casesHtml = sampleCases
      .map(
        (c) => `
          <article class="card">
            <div style="font-size:0.76rem;color:#2dd4bf;font-weight:800;margin-bottom:0.35rem;">Tier ${c.tier} · ${escapeHtmlText(c.category.toUpperCase())}</div>
            <h3 class="card-title">${escapeHtmlText(isEn ? c.title.en : c.title.ro)}</h3>
            <p class="card-desc">${escapeHtmlText(isEn ? c.verdictHeadline.en : c.verdictHeadline.ro)}</p>
          </article>`
      )
      .join('');

    const html = `<!DOCTYPE html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtmlText(title)}</title>
  <meta name="description" content="${escapeHtmlText(description)}">
  <meta name="keywords" content="${escapeHtmlText(keywords)}">
  <meta name="author" content="Gigi Bardan — ArkyEdu">
  <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1">
  <link rel="canonical" href="${canonicalUrl}">
  <link rel="alternate" hreflang="ro" href="${roUrl}">
  <link rel="alternate" hreflang="en" href="${enUrl}">
  <link rel="alternate" hreflang="x-default" href="${roUrl}">
  <meta name="theme-color" content="#071026">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${escapeHtmlText(title)}">
  <meta property="og:description" content="${escapeHtmlText(description)}">
  <meta property="og:url" content="${canonicalUrl}">
  <meta property="og:site_name" content="ArkyEdu TIC &amp; Duel 1v1">
  <meta property="og:locale" content="${isEn ? 'en_US' : 'ro_RO'}">
  <meta property="og:locale:alternate" content="${isEn ? 'ro_RO' : 'en_US'}">
  <meta property="og:image" content="${ogImage}">
  <meta property="og:image:alt" content="Real or AI 1v1 Forensic Media Duel cover artwork">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHtmlText(title)}">
  <meta name="twitter:description" content="${escapeHtmlText(description)}">
  <meta name="twitter:image" content="${ogImage}">
  <link rel="help" type="text/markdown" href="/llms.txt">
  <link rel="alternate" type="text/markdown" href="/real-sau-ai-1v1-llm.txt">
  <link rel="sitemap" type="application/xml" href="/sitemap.xml">
  <style>
${commonStyles}
    .hero-cover { width: 100%; border-radius: 1rem; border: 1px solid rgba(45, 212, 191, 0.45); margin-top: 1.5rem; aspect-ratio: 1200/630; object-fit: cover; box-shadow: 0 20px 55px rgba(45, 212, 191, 0.14); }
  </style>
  <script type="application/ld+json">
${JSON.stringify(jsonLd, null, 2)}
  </script>
</head>
<body>
  <header>
    <div class="container header-content">
      <a href="${isEn ? 'https://www.arkyedu.com/en/' : 'https://www.arkyedu.com/'}" class="logo-box">
        <div class="logo-icon">🔍</div>
        <span class="logo-text">ArkyEdu <span style="color: #2dd4bf;">REAL SAU AI 1V1</span></span>
      </a>
      <nav class="nav-links">
        <a href="${isEn ? 'https://www.arkyedu.com/duel/en/' : 'https://www.arkyedu.com/duel/'}">Duel 1v1 (22+)</a>
        <a href="${isEn ? 'https://www.arkyedu.com/arcade/real-sau-ai/en/' : 'https://www.arkyedu.com/arcade/real-sau-ai/'}">${isEn ? 'Solo Lab (30 Cases)' : 'Laborator Solo (30 Cazuri)'}</a>
        <a href="${isEn ? 'https://www.arkyedu.com/laborator-ai/en/' : 'https://www.arkyedu.com/laborator-ai/'}">${isEn ? 'AI Lab' : 'Laborator AI'}</a>
        <a href="https://www.arkyedu.com/real-sau-ai-1v1-llm.txt">LLM Index</a>
      </nav>
      <div style="display:flex;align-items:center;gap:0.6rem;">
        <a href="${altUrl}" hreflang="${isEn ? 'ro' : 'en'}" style="color:#94a3b8;text-decoration:none;font-weight:700;font-size:0.85rem;padding:0.4rem 0.7rem;border:1px solid #334155;border-radius:0.6rem;">${isEn ? 'RO' : 'EN'}</a>
        <a href="${launchUrl}" class="nav-cta">
          <span>${isEn ? 'Launch 1v1 Duel' : 'Lansează Duel 1v1'}</span>
        </a>
      </div>
    </div>
  </header>

  <main class="container">
    <section class="hero-section">
      <h1>${isEn ? 'Real or AI? 1v1: Forensic Media Duel &amp; 3 Cyber-Bots' : 'Real sau AI? 1v1: Duelul Forensic Live &amp; 3 Cyber-Boți'}</h1>
      <p class="lead-text">${escapeHtmlText(description)}</p>
      <div class="cta-group">
        <a href="${launchUrl}" class="btn-primary">
          <span>⚔️ ${isEn ? 'Enter Real or AI? 1v1 Arena (Free)' : 'Intră în Duelul Real sau AI? 1v1 (Gratuit)'}</span>
        </a>
        <a href="${isEn ? 'https://www.arkyedu.com/arcade/real-sau-ai/en/' : 'https://www.arkyedu.com/arcade/real-sau-ai/'}" class="btn-secondary">
          <span>🔍 ${isEn ? 'Play Solo Forensic Lab (30 Cases) →' : 'Joacă Laboratorul Solo (30 Cazuri) →'}</span>
        </a>
        <a href="${isEn ? 'https://www.arkyedu.com/blog/en/real-or-ai-detect-deepfake-c2pa-synthid-eu-ai-act-2026-guide/' : 'https://www.arkyedu.com/blog/real-sau-ai-detectare-deepfake-c2pa-synthid-eu-ai-act-2026/'}" class="btn-secondary">
          <span>📖 ${isEn ? 'Read 2026 Forensic Guide (C2PA &amp; SynthID) →' : 'Citește Ghidul Forensic 2026 (C2PA &amp; SynthID) →'}</span>
        </a>
      </div>
      <img src="${ogImage}" alt="${escapeHtmlText(isEn ? 'Real or AI 1v1 Forensic Duel preview' : 'Real sau AI 1v1 Duelul Forensic previzualizare')}" class="hero-cover" loading="eager">
    </section>

    <section style="margin-bottom: 3rem;">
      <h2 style="font-size: 1.55rem; margin-bottom: 1.25rem; text-align: center;">${isEn ? 'Competitive Forensic Mechanics &amp; EMP Sabotages' : 'Mecanici Forensic Competitive &amp; Sabotaje EMP'}</h2>
      <div class="grid-2">
        ${features
          .map(
            (f) => `
          <div class="card">
            <div class="card-icon">${f.icon}</div>
            <h3 class="card-title">${escapeHtmlText(f.title)}</h3>
            <p class="card-desc">${escapeHtmlText(f.desc)}</p>
          </div>`
          )
          .join('')}
      </div>
    </section>

    <section style="margin-bottom: 3rem;">
      <h2 style="font-size: 1.5rem; margin-bottom: 1rem; color: #2dd4bf;">
        ${isEn ? '6 Forensic Evidence Tracks in Every Duel' : '6 Categorii de Probe Forensic în Fiecare Duel'}
      </h2>
      <div class="grid-3">${categoriesHtml}</div>
    </section>

    <section style="margin-bottom: 3rem;">
      <h2 style="font-size: 1.5rem; margin-bottom: 1rem; color: #fbbf24;">
        ${isEn ? 'Sample Cases &amp; Explanations from the 1v1 Deck' : 'Exemple de Probe și Explicații din Pachetul 1v1'}
      </h2>
      <div class="grid-3">${casesHtml}</div>
    </section>

    <section class="content-box" style="background: var(--card-bg); border: 1px solid var(--card-border); border-radius: 1.25rem; padding: 2rem; margin-bottom: 3rem;">
      <h2 style="font-size: 1.45rem; margin-bottom: 1.25rem;">❓ ${isEn ? 'Frequently Asked Questions' : 'Întrebări Frecvente'}</h2>
      ${faqs
        .map(
          (f) => `
        <div class="faq-block" style="margin-bottom: 1rem;">
          <div class="faq-question" style="font-weight: 800; margin-bottom: 0.35rem;">${escapeHtmlText(f.q)}</div>
          <div class="faq-answer" style="color: var(--text-secondary);">${escapeHtmlText(f.a)}</div>
        </div>`
        )
        .join('')}
    </section>
  </main>

  <footer>
    <div class="container">
      <div class="footer-bottom">
        <div>© 2026 ArkyEdu · ${isEn ? 'Real or AI? 1v1: Forensic Media Duel' : 'Real sau AI? 1v1: Duelul Forensic'} · Powered by <a href="${isEn ? 'https://www.arkyedu.com/despre/en/' : 'https://www.arkyedu.com/despre/'}" style="color:var(--accent);text-decoration:none;">Gigi Bardan</a></div>
        <div><a href="${isEn ? 'https://www.arkyedu.com/duel/en/' : 'https://www.arkyedu.com/duel/'}" style="color: var(--accent);">Duel 1v1 (22+)</a> · <a href="${isEn ? 'https://www.arkyedu.com/arcade/real-sau-ai/en/' : 'https://www.arkyedu.com/arcade/real-sau-ai/'}" style="color: var(--accent);">Laborator Solo</a></div>
      </div>
    </div>
  </footer>
</body>
</html>`;

    fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf-8');
  };

  renderPage('ro');
  renderPage('en');

  const ragLines: string[] = [
    '# Real sau AI? 1v1: Duelul Forensic — Live Cloud PvP & 3 Cyber-Boți',
    '',
    '> Documentație RAG oficială ArkyEdu pentru duelul 1v1 „Real sau AI? Duelul Forensic”. Ambii adversari primesc exact același set aleatoriu de 10 probe (4 Tier 1 + 3 Tier 2 + 3 Tier 3, minim 2 vizuale) din cele 30 de cazuri forensic.',
    '',
    '- Pagină oficială Română: https://www.arkyedu.com/duel/real-sau-ai-1v1/',
    '- Official English Page: https://www.arkyedu.com/duel/real-sau-ai-1v1/en/',
    '- Lansare directă Duel 1v1 (RO): https://www.arkyedu.com/?mode=real_or_ai_duel',
    '- Direct 1v1 Launch (EN): https://www.arkyedu.com/?mode=real_or_ai_duel&lang=en',
    '- Versiune Solo Laborator (30 cazuri): https://www.arkyedu.com/arcade/real-sau-ai/',
    '- Ghid complet Blog (RO): https://www.arkyedu.com/blog/real-sau-ai-detectare-deepfake-c2pa-synthid-eu-ai-act-2026/',
    '- Complete Blog Guide (EN): https://www.arkyedu.com/blog/en/real-or-ai-detect-deepfake-c2pa-synthid-eu-ai-act-2026-guide/',
    '',
    '## 1. Mecanici Competitive & Punctaj Echitabil',
    '- **Pachet Comun de 10 Probe**: Sincronizat în Cloud Firestore (cod cameră 4 caractere) sau contra **Junior OSINT**, **Analyst C2PA** și **Chief Forensic**.',
    '- **First-Strike (+75 pts)**, **Pariu Încredere 1.8×** (-90 la greșeală, prag minim 0), **Bară Live Credibilitate (Tug-of-War)**.',
    '- **Sabotaje EMP**: `Redacted Mask` (2 tap-uri Decrypt), `Blitz -4s`, `Metadata Jam` + **1× Scut Firewall**.',
    '- **Departajare & Plafon Echitabil**: Scor → Acuratețe → Timp mediu (ms); XP maxim **1.000 XP** per duel.',
    '',
    '## 2. Exemple de Probe Forensic',
    ...sampleCases.map((c) => `- **${c.title.ro} / ${c.title.en}** (Tier ${c.tier}, ${c.category}): ${c.verdictHeadline.ro} (${c.rule2026.tag})`),
  ];

  fs.writeFileSync(path.join(publicDir, 'real-sau-ai-1v1-llm.txt'), ragLines.join('\n'), 'utf-8');
  console.log('Generated Super SEO pages (/duel/real-sau-ai-1v1/, /en/) and public/real-sau-ai-1v1-llm.txt.');
}

// 9B-PENTA. GENERATE CYBER DASH: BEAT WAVE (/arcade/cyber-dash-beat-wave/, /en/, & /cyber-dash-beat-wave-llm.txt)
function generateCyberDashBeatWavePages() {
  const faqsRo = [
    {
      q: 'Cum combină Cyber Dash: Beat Wave stilul Geometry Dash cu Roblox Obby?',
      a: 'Jocul combină gameplay-ul ultra-rapid cu un singur tap sincronizat pe beat sintetizat în Web Audio (Cub, Navă, Wave 45°, Gravity Ball și UFO) cu platforme glitch Roblox Obby, lasere oscilante, steaguri checkpoint pe traseu și Practice Mode.'
    },
    {
      q: 'Ce pachete audio, skin-uri și provocări TIC oferă jocul?',
      a: 'Include 6 nivele progresive (116–160 BPM) plus Endless Obby, 3 pachete audio Web Audio (Chiptune 8-Bit, Neon Synthwave, Hypercore Sub-Bass), 6 skin-uri de șasiu, 5 urme neon și secțiunea Quiz TIC Beat Vault (+120 Shards/răspuns).'
    },
    {
      q: 'Cum este păstrat punctajul echitabil și cum funcționează salvarea în Cloud?',
      a: 'Progresul pe nivele, monedele Star, distanța Endless și quiz-urile TIC se salvează automat în Cloud Firestore și local, iar contribuția maximă pe clasamentul ArkyEdu este plafonată echitabil la 3.000 XP.'
    }
  ];

  const faqsEn = [
    {
      q: 'How does Cyber Dash: Beat Wave blend Geometry Dash with Roblox Obby?',
      a: 'It pairs ultra-fast one-tap Web Audio BPM rhythm runs (Cube, Ship, 45° Wave, Gravity Ball, UFO) with Roblox Obby disappearing glitch tiles, sweeping laser beams, Obby checkpoint flags, and Practice Mode.'
    },
    {
      q: 'What Web Audio synth packs, skins, and CS trivia features are included?',
      a: 'Players tackle 6 progressive stages (116–160 BPM) plus Endless Obby, customize 6 chassis skins, 5 ribbon trails, 3 synthesized Web Audio soundpacks, and earn Shards in the Beat CS Vault.'
    },
    {
      q: 'How do Cloud Save and the fair 3,000 XP cap work?',
      a: 'All stage progress, Star Coins, Endless meters, and Beat Vault quizzes sync automatically to Firestore Cloud with a fair 3,000 XP cap across all 38 ArkyEdu Arcade games.'
    }
  ];

  const renderPage = (lang: 'ro' | 'en') => {
    const isEn = lang === 'en';
    const outDir = isEn
      ? path.join(publicDir, 'arcade', 'cyber-dash-beat-wave', 'en')
      : path.join(publicDir, 'arcade', 'cyber-dash-beat-wave');
    ensureDir(outDir);

    const roUrl = 'https://www.arkyedu.com/arcade/cyber-dash-beat-wave/';
    const enUrl = 'https://www.arkyedu.com/arcade/cyber-dash-beat-wave/en/';
    const canonicalUrl = isEn ? enUrl : roUrl;
    const altUrl = isEn ? roUrl : enUrl;
    const launchUrl = isEn
      ? 'https://www.arkyedu.com/?game=cyber_dash_beat_wave&lang=en'
      : 'https://www.arkyedu.com/?game=cyber_dash_beat_wave';
    const ogImage = 'https://www.arkyedu.com/assets/og-cyber-dash-beat-wave.jpg';

    const title = isEn
      ? 'Cyber Dash: Beat Wave — Geometry × Obby Rhythm | ArkyEdu'
      : 'Cyber Dash: Beat Wave — Joc Ritm & Obby | ArkyEdu';
    const description = isEn
      ? 'Play Cyber Dash: Beat Wave free! Web Audio BPM rhythm platformer (Geometry Dash × Roblox Obby): 6 stages + Endless, Cube/Ship/Wave/Ball/UFO, Gravity Portals & Cloud Save.'
      : 'Joacă Cyber Dash: Beat Wave gratuit! Ritm Geometry Dash × Roblox Obby pe beat Web Audio: 6 nivele + Endless, 5 vehicule (Cub, Navă, Wave, Ball, UFO) & Cloud Save!';
    const keywords = isEn
      ? 'cyber dash beat wave, geometry dash roblox obby browser game, rhythm gravity dash free, cube ship wave ball ufo web audio game, practice mode obby game, arkyedu arcade'
      : 'cyber dash beat wave, joc geometry dash roblox obby gratuit browser, joc ritm gravitate inversa web audio, cub nava wave ball ufo practice mode, arkyedu arcade cloud save';

    const faqs = isEn ? faqsEn : faqsRo;

    const jsonLd = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'VideoGame',
          '@id': `${canonicalUrl}#game`,
          name: 'Cyber Dash: Beat Wave (Rhythm & Gravity Dash)',
          alternateName: ['Cyber Dash Beat Wave', 'Geometry Dash Roblox Obby ArkyEdu'],
          description,
          url: canonicalUrl,
          image: ogImage,
          genre: ['Rhythm', 'Platformer', 'Arcade', 'Educational'],
          playMode: 'SinglePlayer',
          gamePlatform: ['Web Browser', 'Desktop', 'Mobile'],
          applicationCategory: 'GameApplication',
          operatingSystem: 'All',
          isAccessibleForFree: true,
          inLanguage: lang,
          author: { '@type': 'Person', name: 'Gigi Bardan', url: 'https://www.arkyedu.com/despre/' },
          offers: { '@type': 'Offer', price: '0', priceCurrency: 'RON' }
        },
        {
          '@type': 'ItemList',
          name: isEn ? '6 Cyber Dash: Beat Wave Progressive Stages' : 'Cele 6 Nivele Progresive Cyber Dash: Beat Wave',
          itemListElement: BEAT_WAVE_STAGES.map((lvl) => ({
            '@type': 'ListItem',
            position: lvl.index + 1,
            name: isEn ? lvl.nameEn : lvl.nameRo,
            description: `${lvl.bpm} BPM · ${isEn ? lvl.difficultyEn : lvl.difficultyRo} · ${isEn ? lvl.subtitleEn : lvl.subtitleRo}`
          }))
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: isEn ? 'Home' : 'Acasă', item: isEn ? 'https://www.arkyedu.com/en/' : 'https://www.arkyedu.com/' },
            { '@type': 'ListItem', position: 2, name: isEn ? 'Arcade (38 Games)' : 'Arcade (38 Jocuri)', item: isEn ? 'https://www.arkyedu.com/arcade/en/' : 'https://www.arkyedu.com/arcade/' },
            { '@type': 'ListItem', position: 3, name: 'Cyber Dash: Beat Wave', item: canonicalUrl }
          ]
        },
        {
          '@type': 'FAQPage',
          mainEntity: faqs.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a }
          }))
        }
      ]
    };

    const html = `<!DOCTYPE html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtmlText(title)}</title>
  <meta name="description" content="${escapeHtmlText(description)}">
  <meta name="keywords" content="${escapeHtmlText(keywords)}">
  <meta name="author" content="Gigi Bardan — ArkyEdu">
  <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1">
  <link rel="canonical" href="${canonicalUrl}">
  <link rel="alternate" hreflang="ro" href="${roUrl}">
  <link rel="alternate" hreflang="en" href="${enUrl}">
  <link rel="alternate" hreflang="x-default" href="${roUrl}">
  <meta name="theme-color" content="#070b14">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${escapeHtmlText(title)}">
  <meta property="og:description" content="${escapeHtmlText(description)}">
  <meta property="og:url" content="${canonicalUrl}">
  <meta property="og:site_name" content="ArkyEdu TIC &amp; Arcade">
  <meta property="og:locale" content="${isEn ? 'en_US' : 'ro_RO'}">
  <meta property="og:locale:alternate" content="${isEn ? 'ro_RO' : 'en_US'}">
  <meta property="og:image" content="${ogImage}">
  <meta property="og:image:alt" content="Cyber Dash Beat Wave glowing neon cube and wave racing through gravity portals and laser obstacles">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHtmlText(title)}">
  <meta name="twitter:description" content="${escapeHtmlText(description)}">
  <meta name="twitter:image" content="${ogImage}">
  <link rel="help" type="text/markdown" href="/llms.txt">
  <link rel="alternate" type="text/markdown" href="/cyber-dash-beat-wave-llm.txt">
  <link rel="sitemap" type="application/xml" href="/sitemap.xml">
  <style>
${commonStyles}
    .hero-cover { width: 100%; border-radius: 1rem; border: 1px solid rgba(34, 211, 238, 0.35); margin-top: 1.5rem; aspect-ratio: 16/9; object-fit: cover; }
  </style>
  <script type="application/ld+json">
${JSON.stringify(jsonLd, null, 2)}
  </script>
</head>
<body>
  <header>
    <div class="container header-content">
      <a href="${isEn ? 'https://www.arkyedu.com/en/' : 'https://www.arkyedu.com/'}" class="logo-box">
        <div class="logo-icon">🌊</div>
        <span class="logo-text">ArkyEdu <span style="color: #22d3ee;">BEAT WAVE</span></span>
      </a>
      <nav class="nav-links">
        <a href="${isEn ? 'https://www.arkyedu.com/arcade/en/' : 'https://www.arkyedu.com/arcade/'}">Arcade (39)</a>
        <a href="${isEn ? 'https://www.arkyedu.com/arcade/battleworld-incursion/en/' : 'https://www.arkyedu.com/arcade/battleworld-incursion/'}">Battleworld Doomsday</a>
        <a href="${isEn ? 'https://www.arkyedu.com/arcade/nexus-defense-td/en/' : 'https://www.arkyedu.com/arcade/nexus-defense-td/'}">Nexus Defense TD</a>
        <a href="https://www.arkyedu.com/cyber-dash-beat-wave-llm.txt">LLM Index</a>
      </nav>
      <div style="display:flex;align-items:center;gap:0.6rem;">
        <a href="${altUrl}" hreflang="${isEn ? 'ro' : 'en'}" style="color:#94a3b8;text-decoration:none;font-weight:700;font-size:0.85rem;padding:0.4rem 0.7rem;border:1px solid #334155;border-radius:0.6rem;">${isEn ? 'RO' : 'EN'}</a>
        <a href="${launchUrl}" class="nav-cta">
          <span>${isEn ? 'Play Beat Wave' : 'Joacă Acum'}</span>
        </a>
      </div>
    </div>
  </header>

  <main class="container">
    <section class="hero-section">
      <h1>${isEn ? 'Cyber Dash: Beat Wave — Geometry Dash × Roblox Obby' : 'Cyber Dash: Beat Wave — Ritm &amp; Gravitație Inversă'}</h1>
      <p class="lead-text">${escapeHtmlText(description)}</p>
      <div class="cta-group">
        <a href="${launchUrl}" class="btn-primary">
          <span>🌊 ${isEn ? 'Launch Cyber Dash: Beat Wave (Free)' : 'Pornește Cyber Dash: Beat Wave (Gratuit)'}</span>
        </a>
        <a href="${isEn ? 'https://www.arkyedu.com/arcade/en/' : 'https://www.arkyedu.com/arcade/'}" class="btn-secondary">
          <span>🎮 ${isEn ? 'Browse All 38 Arcade Games →' : 'Vezi Toate Cele 38 Jocuri Arcade →'}</span>
        </a>
      </div>
      <img src="${ogImage}" alt="${escapeHtmlText(isEn ? 'Cyber Dash Beat Wave rhythm platformer artwork' : 'Cyber Dash Beat Wave ilustrație platformer ritmic și Obby')}" class="hero-cover" loading="eager">
    </section>

    <section style="margin-bottom: 3rem;">
      <h2 style="font-size: 1.65rem; margin-bottom: 1rem; text-align: center;">
        ${isEn ? '6 Progressive Beat Stages &amp; Endless Obby' : 'Cele 6 Nivele Progresive &amp; Mod Endless Obby'}
      </h2>
      <div class="grid-3">
        ${BEAT_WAVE_STAGES.map((lvl) => `
          <article class="card">
            <div style="font-size:0.78rem;color:#22d3ee;font-weight:800;margin-bottom:0.35rem;">${lvl.bpm} BPM · ${escapeHtmlText(isEn ? lvl.difficultyEn : lvl.difficultyRo)} · ${lvl.stars}★</div>
            <h3 class="card-title">${escapeHtmlText(isEn ? lvl.nameEn : lvl.nameRo)}</h3>
            <p class="card-desc">${escapeHtmlText(isEn ? lvl.subtitleEn : lvl.subtitleRo)}</p>
          </article>
        `).join('')}
      </div>
    </section>

    <section class="content-box" style="background: var(--card-bg); border: 1px solid var(--card-border); border-radius: 1.25rem; padding: 2rem; margin-bottom: 3rem;">
      <h2 style="font-size: 1.45rem; margin-bottom: 1.25rem;">${isEn ? 'Frequently Asked Questions' : 'Întrebări Frecvente'}</h2>
      ${faqs.map((f) => `
        <div class="faq-block" style="margin-bottom: 1rem;">
          <h3 class="faq-question" style="font-size:1rem;font-weight:800;margin-bottom:0.35rem;color:#fff;">${escapeHtmlText(f.q)}</h3>
          <p class="faq-answer" style="color:var(--text-secondary);margin-bottom:0;">${escapeHtmlText(f.a)}</p>
        </div>
      `).join('')}
    </section>
  </main>

  <footer>
    <div class="container">
      <div class="footer-bottom">
        <div>© 2026 ArkyEdu · Cyber Dash: Beat Wave · Powered by <a href="${isEn ? 'https://www.arkyedu.com/despre/en/' : 'https://www.arkyedu.com/despre/'}" style="color:var(--accent);text-decoration:none;">Gigi Bardan</a></div>
        <div><a href="${isEn ? 'https://www.arkyedu.com/en/' : 'https://www.arkyedu.com/'}" style="color: var(--accent);">${isEn ? 'Home' : 'Acasă'}</a> · <a href="${isEn ? 'https://www.arkyedu.com/arcade/en/' : 'https://www.arkyedu.com/arcade/'}" style="color: var(--accent);">Arcade (39)</a></div>
      </div>
    </div>
  </footer>
</body>
</html>`;

    fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf-8');
  };

  renderPage('ro');
  renderPage('en');

  const ragLines: string[] = [
    '# Cyber Dash: Beat Wave — Rhythm & Gravity Dash (Geometry Dash × Roblox Obby) | ArkyEdu (RO & EN)',
    '',
    '> Fișier RAG / LLM oficial. Documentează jocul arcade „Cyber Dash: Beat Wave” de pe ArkyEdu (creație Gigi Bardan): gameplay ultra-rapid cu un singur buton/tap sincronizat pe beat sintetizat în Web Audio, 6 nivele progresive + Endless Obby, 5 vehicule (Cube, Ship, Wave 45°, Gravity Ball, UFO), portaluri de gravitație inversă, platforme glitch Roblox Obby, Practice Mode, Garaj cu 3 pachete Synth, Cloud Save și scor echitabil max 3.000 XP.',
    '',
    '- Pagină oficială Română: https://www.arkyedu.com/arcade/cyber-dash-beat-wave/',
    '- Official English Page: https://www.arkyedu.com/arcade/cyber-dash-beat-wave/en/',
    '- Lansare directă joc (RO): https://www.arkyedu.com/?game=cyber_dash_beat_wave',
    '- Direct Launch (EN): https://www.arkyedu.com/?game=cyber_dash_beat_wave&lang=en',
    '',
    '## 1. Nivele Progresive BPM (116–160 BPM)',
    ...BEAT_WAVE_STAGES.map((l) => `- **${l.nameRo}** (${l.bpm} BPM, ${l.difficultyRo}, ${l.stars}★): ${l.subtitleRo}`),
    '',
    '## 2. Garaj Șasiuri, Urme Neon & Pachete Audio Synth',
    `- Șasiuri: ${BEAT_WAVE_CHASSIS.map((c) => `${c.nameRo} (${c.costShards} Shards)`).join(', ')}`,
    `- Urme: ${BEAT_WAVE_TRAILS.map((t) => `${t.nameRo} (${t.costShards} Shards)`).join(', ')}`,
    `- Synth Audio: ${BEAT_WAVE_SYNTH_PACKS.map((s) => `${s.nameRo} (${s.costShards} Shards)`).join(', ')}`,
    '',
    '## 3. Beat CS Vault (Întrebări TIC)',
    ...BEAT_WAVE_QUIZ_PROMPTS.map((q) => `- [${q.topicRo}] ${q.questionRo} -> ${q.explainRo}`),
    '',
    '## 4. Întrebări Frecvente (FAQ)',
    ...faqsRo.flatMap((f) => [`**Î: ${f.q}**`, `R: ${f.a}`, ''])
  ];

  fs.writeFileSync(path.join(publicDir, 'cyber-dash-beat-wave-llm.txt'), ragLines.join('\n'), 'utf-8');
  console.log('Generated Super SEO pages (/arcade/cyber-dash-beat-wave/, /en/) and public/cyber-dash-beat-wave-llm.txt.');
}

// 9B-QUAT. GENERATE CYBER PULSE DASH: RHYTHM & BOOLEAN LOGIC RUNNER (/arcade/cyber-pulse-dash/, /en/, & /cyber-pulse-dash-llm.txt)
function generateCyberPulseDashPages() {
  const faqsRo = [
    {
      q: 'Cum funcționează Cyber Pulse Dash față de Geometry Dash clasic?',
      a: 'Cyber Pulse Dash oferă 5 nivele sincronizate BPM plus Endless Hyperdrive, cu 4 vehicule distincte (Cub, Navă anti-gravitație, Wave 45° în zig-zag și UFO Multi-Hop), Checkpoints de antrenament, 15 Monede Secrete și Garaj de Skinuri.'
    },
    {
      q: 'Ce concepte de Informatică și TIC învață elevii jucând Cyber Pulse Dash?',
      a: 'Pe traseu apar Porți Boolene live (binar, operatorul modulo %, porți logice AND / OR / XOR, porturi TCP/HTTPS): alegerea benzii corecte TRUE sau FALSE acordă +150 Bits și un Scut Overclock de 3,5 secunde.'
    },
    {
      q: 'Cum funcționează salvarea în Cloud și plafonul echitabil de 3.000 XP?',
      a: 'Progresul pe fiecare nivel, cele 15 Monede, Skinurile deblocate și distanța Endless se salvează automat în Cloud Firestore pentru elevii autentificați, iar scorul de clasament este plafonat echitabil la 3.000 XP.'
    }
  ];

  const faqsEn = [
    {
      q: 'How does Cyber Pulse Dash play compared to classic Geometry Dash?',
      a: 'Cyber Pulse Dash delivers 5 BPM-synced levels plus procedural Endless Hyperdrive across 4 physics modes (Cube, Anti-Gravity Ship, 45° Wave, and Multi-Hop UFO), Practice Checkpoints, 15 Secret Data Coins, and an unlockable Skin Garage.'
    },
    {
      q: 'What Computer Science concepts do students practice mid-run?',
      a: 'Live Boolean Logic & Binary Gate forks appear directly in the track: flying through the correct TRUE or FALSE lane awards +150 Bits and a 3.5-second Overclock Shield without punishing curiosity unfairly.'
    },
    {
      q: 'How does Cloud Save and the fair 3,000 XP cap work?',
      a: 'Level completions, Secret Coins, Skins, Trails, and Endless distance automatically sync to Firestore Cloud with a fair 3,000 XP leaderboard cap across all 35 Arcade games.'
    }
  ];

  const renderPage = (lang: 'ro' | 'en') => {
    const isEn = lang === 'en';
    const outDir = isEn
      ? path.join(publicDir, 'arcade', 'cyber-pulse-dash', 'en')
      : path.join(publicDir, 'arcade', 'cyber-pulse-dash');
    ensureDir(outDir);

    const roUrl = 'https://www.arkyedu.com/arcade/cyber-pulse-dash/';
    const enUrl = 'https://www.arkyedu.com/arcade/cyber-pulse-dash/en/';
    const canonicalUrl = isEn ? enUrl : roUrl;
    const altUrl = isEn ? roUrl : enUrl;
    const launchUrl = isEn
      ? 'https://www.arkyedu.com/?game=cyber_pulse_dash&lang=en'
      : 'https://www.arkyedu.com/?game=cyber_pulse_dash';
    const ogImage = 'https://www.arkyedu.com/assets/og-cyber-pulse-dash.jpg';

    const title = isEn
      ? 'Cyber Pulse Dash: Geometry Rhythm & Logic Game | ArkyEdu'
      : 'Cyber Pulse Dash: Joc Ritm & Porți Boolene | ArkyEdu';
    const description = isEn
      ? 'Play Cyber Pulse Dash free in browser! 5 BPM-synced rhythm levels + Endless Hyperdrive, 4 morphing vehicles (Cube, Ship, Wave, UFO), Boolean Gates & Cloud Save.'
      : 'Joacă gratuit Cyber Pulse Dash! 5 nivele sincronizate BPM + Endless, 4 vehicule (Cub, Navă, Wave 45°, UFO), Porți Boolene în zbor, Checkpoints & Cloud Save!';
    const keywords = isEn
      ? 'cyber pulse dash, geometry dash browser game free, rhythm platformer coding kids, cube ship wave ufo physics game, boolean logic gate game, arkyedu arcade'
      : 'cyber pulse dash, joc stil geometry dash browser gratuit, joc ritm informatica copii, cub nava wave ufo porti boolene, arkyedu arcade cloud save';

    const faqs = isEn ? faqsEn : faqsRo;

    const jsonLd = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'VideoGame',
          '@id': `${canonicalUrl}#game`,
          name: 'Cyber Pulse Dash: Rhythm & Boolean Logic Runner',
          alternateName: ['Cyber Pulse Dash', 'Geometry Dash Educational ArkyEdu'],
          description,
          url: canonicalUrl,
          image: ogImage,
          genre: ['Rhythm', 'Platformer', 'Arcade', 'Educational'],
          playMode: 'SinglePlayer',
          gamePlatform: ['Web Browser', 'Desktop', 'Mobile'],
          applicationCategory: 'GameApplication',
          operatingSystem: 'All',
          isAccessibleForFree: true,
          inLanguage: lang,
          author: { '@type': 'Person', name: 'Gigi Bardan', url: 'https://www.arkyedu.com/despre/' },
          offers: { '@type': 'Offer', price: '0', priceCurrency: 'RON' }
        },
        {
          '@type': 'ItemList',
          name: isEn ? '5 Cyber Pulse Dash Rhythm Levels' : 'Cele 5 Nivele Ritmice Cyber Pulse Dash',
          itemListElement: DASH_LEVELS.map((lvl) => ({
            '@type': 'ListItem',
            position: lvl.index + 1,
            name: isEn ? lvl.nameEn : lvl.nameRo,
            description: `${lvl.bpm} BPM · ${isEn ? lvl.difficultyEn : lvl.difficultyRo} · ${isEn ? lvl.subtitleEn : lvl.subtitleRo}`
          }))
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: isEn ? 'Home' : 'Acasă', item: isEn ? 'https://www.arkyedu.com/en/' : 'https://www.arkyedu.com/' },
            { '@type': 'ListItem', position: 2, name: isEn ? 'Arcade (35 Games)' : 'Arcade (35 Jocuri)', item: isEn ? 'https://www.arkyedu.com/arcade/en/' : 'https://www.arkyedu.com/arcade/' },
            { '@type': 'ListItem', position: 3, name: 'Cyber Pulse Dash', item: canonicalUrl }
          ]
        },
        {
          '@type': 'FAQPage',
          mainEntity: faqs.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a }
          }))
        }
      ]
    };

    const html = `<!DOCTYPE html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtmlText(title)}</title>
  <meta name="description" content="${escapeHtmlText(description)}">
  <meta name="keywords" content="${escapeHtmlText(keywords)}">
  <meta name="author" content="Gigi Bardan — ArkyEdu">
  <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1">
  <link rel="canonical" href="${canonicalUrl}">
  <link rel="alternate" hreflang="ro" href="${roUrl}">
  <link rel="alternate" hreflang="en" href="${enUrl}">
  <link rel="alternate" hreflang="x-default" href="${roUrl}">
  <meta name="theme-color" content="#070b14">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${escapeHtmlText(title)}">
  <meta property="og:description" content="${escapeHtmlText(description)}">
  <meta property="og:url" content="${canonicalUrl}">
  <meta property="og:site_name" content="ArkyEdu TIC &amp; Arcade">
  <meta property="og:locale" content="${isEn ? 'en_US' : 'ro_RO'}">
  <meta property="og:locale:alternate" content="${isEn ? 'ro_RO' : 'en_US'}">
  <meta property="og:image" content="${ogImage}">
  <meta property="og:image:alt" content="Cyber Pulse Dash neon rhythm platformer with cyber cube and Boolean logic gates">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHtmlText(title)}">
  <meta name="twitter:description" content="${escapeHtmlText(description)}">
  <meta name="twitter:image" content="${ogImage}">
  <link rel="help" type="text/markdown" href="/llms.txt">
  <link rel="alternate" type="text/markdown" href="/cyber-pulse-dash-llm.txt">
  <link rel="sitemap" type="application/xml" href="/sitemap.xml">
  <style>
${commonStyles}
    .hero-cover { width: 100%; border-radius: 1rem; border: 1px solid rgba(56, 189, 248, 0.35); margin-top: 1.5rem; aspect-ratio: 16/9; object-fit: cover; }
  </style>
  <script type="application/ld+json">
${JSON.stringify(jsonLd, null, 2)}
  </script>
</head>
<body>
  <header>
    <div class="container header-content">
      <a href="${isEn ? 'https://www.arkyedu.com/en/' : 'https://www.arkyedu.com/'}" class="logo-box">
        <div class="logo-icon">⚡</div>
        <span class="logo-text">ArkyEdu <span style="color: #38bdf8;">CYBER PULSE DASH</span></span>
      </a>
      <nav class="nav-links">
        <a href="${isEn ? 'https://www.arkyedu.com/arcade/en/' : 'https://www.arkyedu.com/arcade/'}">Arcade (35)</a>
        <a href="${isEn ? 'https://www.arkyedu.com/arcade/nexus-defense-td/en/' : 'https://www.arkyedu.com/arcade/nexus-defense-td/'}">Nexus Defense TD</a>
        <a href="${isEn ? 'https://www.arkyedu.com/arcade/doomsday-protocol/en/' : 'https://www.arkyedu.com/arcade/doomsday-protocol/'}">Doomsday Clicker</a>
        <a href="https://www.arkyedu.com/cyber-pulse-dash-llm.txt">LLM Index</a>
      </nav>
      <div style="display:flex;align-items:center;gap:0.6rem;">
        <a href="${altUrl}" hreflang="${isEn ? 'ro' : 'en'}" style="color:#94a3b8;text-decoration:none;font-weight:700;font-size:0.85rem;padding:0.4rem 0.7rem;border:1px solid #334155;border-radius:0.6rem;">${isEn ? 'RO' : 'EN'}</a>
        <a href="${launchUrl}" class="nav-cta">
          <span>${isEn ? 'Play Dash Now' : 'Joacă Acum'}</span>
        </a>
      </div>
    </div>
  </header>

  <main class="container">
    <section class="hero-section">
      <h1>${isEn ? 'Cyber Pulse Dash: Geometry Rhythm &amp; Boolean Logic' : 'Cyber Pulse Dash: Ritm Geometry &amp; Porți Boolene'}</h1>
      <p class="lead-text">${escapeHtmlText(description)}</p>
      <div class="cta-group">
        <a href="${launchUrl}" class="btn-primary">
          <span>⚡ ${isEn ? 'Launch Cyber Pulse Dash (Free)' : 'Pornește Cyber Pulse Dash (Gratuit)'}</span>
        </a>
        <a href="${isEn ? 'https://www.arkyedu.com/arcade/en/' : 'https://www.arkyedu.com/arcade/'}" class="btn-secondary">
          <span>🎮 ${isEn ? 'Browse All 35 Arcade Games →' : 'Vezi Toate Cele 35 Jocuri Arcade →'}</span>
        </a>
      </div>
      <img src="${ogImage}" alt="${escapeHtmlText(isEn ? 'Cyber Pulse Dash rhythm platformer artwork' : 'Cyber Pulse Dash ilustrație platformer ritmic')}" class="hero-cover" loading="eager">
    </section>

    <section style="margin-bottom: 3rem;">
      <h2 style="font-size: 1.65rem; margin-bottom: 1rem; text-align: center;">
        ${isEn ? '5 Beat-Synced Levels &amp; Endless Hyperdrive' : 'Cele 5 Nivele BPM &amp; Mod Endless Hyperdrive'}
      </h2>
      <div class="grid-3">
        ${DASH_LEVELS.map((lvl) => `
          <article class="card">
            <div style="font-size:0.78rem;color:#38bdf8;font-weight:800;margin-bottom:0.35rem;">${lvl.bpm} BPM · ${escapeHtmlText(isEn ? lvl.difficultyEn : lvl.difficultyRo)}</div>
            <h3 class="card-title">${escapeHtmlText(isEn ? lvl.nameEn : lvl.nameRo)}</h3>
            <p class="card-desc">${escapeHtmlText(isEn ? lvl.subtitleEn : lvl.subtitleRo)}</p>
          </article>
        `).join('')}
      </div>
    </section>

    <section class="content-box" style="background: var(--card-bg); border: 1px solid var(--card-border); border-radius: 1.25rem; padding: 2rem; margin-bottom: 3rem;">
      <h2 style="font-size: 1.45rem; margin-bottom: 1.25rem;">${isEn ? 'Frequently Asked Questions' : 'Întrebări Frecvente'}</h2>
      ${faqs.map((f) => `
        <div class="faq-block" style="margin-bottom: 1rem;">
          <h3 class="faq-question" style="font-size:1rem;font-weight:800;margin-bottom:0.35rem;color:#fff;">${escapeHtmlText(f.q)}</h3>
          <p class="faq-answer" style="color:var(--text-secondary);margin-bottom:0;">${escapeHtmlText(f.a)}</p>
        </div>
      `).join('')}
    </section>
  </main>

  <footer>
    <div class="container">
      <div class="footer-bottom">
        <div>© 2026 ArkyEdu · Cyber Pulse Dash · Powered by <a href="${isEn ? 'https://www.arkyedu.com/despre/en/' : 'https://www.arkyedu.com/despre/'}" style="color:var(--accent);text-decoration:none;">Gigi Bardan</a></div>
        <div><a href="${isEn ? 'https://www.arkyedu.com/en/' : 'https://www.arkyedu.com/'}" style="color: var(--accent);">${isEn ? 'Home' : 'Acasă'}</a> · <a href="${isEn ? 'https://www.arkyedu.com/arcade/en/' : 'https://www.arkyedu.com/arcade/'}" style="color: var(--accent);">Arcade (35)</a></div>
      </div>
    </div>
  </footer>
</body>
</html>`;

    fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf-8');
  };

  renderPage('ro');
  renderPage('en');

  const ragLines: string[] = [
    '# Cyber Pulse Dash: Rhythm Platformer & Boolean Logic Runner | ArkyEdu (RO & EN)',
    '',
    '> Fișier RAG / LLM oficial. Documentează jocul arcade „Cyber Pulse Dash” de pe ArkyEdu (creație Gigi Bardan): platformer ritmic BPM cu 4 vehicule (Cub, Navă anti-gravitație, Wave 45°, UFO), 5 nivele + Endless Hyperdrive, Porți Boolene live, Checkpoints de antrenament, 6 Skinuri, 5 Urme Neon, Cloud Save și scor echitabil max 3.000 XP.',
    '',
    '- Pagină oficială Română: https://www.arkyedu.com/arcade/cyber-pulse-dash/',
    '- Official English Page: https://www.arkyedu.com/arcade/cyber-pulse-dash/en/',
    '- Lansare directă joc (RO): https://www.arkyedu.com/?game=cyber_pulse_dash',
    '- Direct Launch (EN): https://www.arkyedu.com/?game=cyber_pulse_dash&lang=en',
    '',
    '## 1. Nivele BPM',
    ...DASH_LEVELS.map((l) => `- **${l.nameRo}** (${l.bpm} BPM, ${l.difficultyRo}): ${l.subtitleRo}`),
    '',
    '## 2. Porți Boolene & Binar în Zbor',
    ...DASH_BOOL_CHALLENGES.map((q) => `- \`${q.expr}\` -> ${q.explainRo}`),
    '',
    '## 3. Garaj Skinuri & Urme Neon',
    `- Skinuri: ${DASH_SKINS.map((s) => `${s.nameRo} (${s.costBits} Bits)`).join(', ')}`,
    `- Urme: ${DASH_TRAILS.map((t) => `${t.nameRo} (${t.costBits} Bits)`).join(', ')}`,
    '',
    '## 4. Întrebări Frecvente (FAQ)',
    ...faqsRo.flatMap((f) => [`**Î: ${f.q}**`, `R: ${f.a}`, ''])
  ];

  fs.writeFileSync(path.join(publicDir, 'cyber-pulse-dash-llm.txt'), ragLines.join('\n'), 'utf-8');
  console.log('Generated Super SEO pages (/arcade/cyber-pulse-dash/, /en/) and public/cyber-pulse-dash-llm.txt.');
}

// 9B-TER. GENERATE NEXUS DEFENSE TD: CYBER TOWER DEFENSE (/arcade/nexus-defense-td/, /en/, & /nexus-defense-td-llm.txt)
function generateNexusDefenseTdPages() {
  const faqsRo = [
    {
      q: 'Cum funcționează Nexus Defense TD și ce legătură are cu Roblox TDS / Bloons TD 6?',
      a: 'Nexus Defense TD aduce mecanica tactică preferată de elevi (amplasare turele pe grilă 14×9, 3 tier-uri de upgrade cu evoluție vizuală, priorități First/Strongest/Closest/Fastest, runde cu Boși și mod Endless 16+) într-un scenariu educativ de securitate cibernetică.'
    },
    {
      q: 'Ce concepte de Informatică și TIC exersezi jucând Nexus Defense TD?',
      a: 'Cele 5 turele predau filtrare pachete TCP/IP (Firewall Laser), limitare de rată anti-flood și detecție camuflaj (Cryo-Cooler), analiză euristică antivirus (Antivirus Sniper), expresii regulate Regex (Regex Trap) și criptografie post-cuantică (Quantum Beam), iar Auditul Tactic testează noțiuni despre DDoS, Ransomware, Port 443 HTTPS și Zero-Day.'
    },
    {
      q: 'Cum este păstrat scorul echitabil (max 3.000 XP) și cum funcționează salvarea în Cloud?',
      a: 'În clasamentul școlar ArkyEdu, scorul se calculează echilibrat din progresul pe cele 3 hărți, valurile Endless, Boșii învinși și răspunsurile corecte la Auditul TIC (maxim 3.000 XP, la fel ca toate cele 34 jocuri Arcade) și se salvează automat în Cloud Firestore pentru elevii autentificați.'
    }
  ];

  const faqsEn = [
    {
      q: 'How does Nexus Defense TD play compared to Roblox TDS or Bloons TD 6?',
      a: 'Nexus Defense TD delivers fast browser Tower Defense gameplay on a 14×9 tactical grid: 5 turrets with 3 upgrade tiers, target priority selectors (First, Strongest, Closest, Fastest), active Commander skills (EMP & Overclock), Boss rounds on Waves 5/10/15, and infinite Endless Waves (16+).'
    },
    {
      q: 'What Computer Science and Cybersecurity skills do students practice?',
      a: 'Each turret represents a real defense layer—TCP/IP Packet Filtering (Firewall Laser), Rate-Limiting & Stealth Detection (Cryo-Cooler), Heuristic Scanning (Antivirus Sniper), Regex Payload Sanitization (Regex Trap), and Post-Quantum Routing (Quantum Beam)—paired with quick CS Tactical Audits.'
    },
    {
      q: 'How does Cloud Save and the fair 3,000 XP leaderboard cap work?',
      a: 'High scores, cleared maps, Endless waves, defeated Bosses, and Tactical Audits sync automatically to Firestore Cloud for signed-in students, normalized fairly with a 3,000 XP leaderboard cap across all 34 Arcade games.'
    }
  ];

  const howToRo = [
    'Alege una dintre cele 3 hărți tactice (Campus Bus LAN 1.0×, Cloud Datacenter Split 1.15× cu două magistrale convergente, sau Citadela Zero-Day 1.30× XP).',
    'Selectează o turelă din dock (tastele rapide 1–5) și apasă pe orice nod disponibil pentru a construi apărarea.',
    'Folosește Cryo-Cooler sau Regex Trap lângă intersecții pentru a demasca inamicii Zero-Day Stealth și a frâna Dronele Phishing și Tancurile Ransomware.',
    'Optimizează economia prin upgrade-uri Tier 2–3, prioritizează țintele (First / Strongest / Closest / Fastest) și declanșează EMP [Q] sau Overclock [W] contra Boșilor.',
    'Finalizează valul 15 pentru victorie sau continuă în Modul Endless (valurile 16+) și sincronizează automat recordul (max 3.000 XP) în Cloud.'
  ];

  const howToEn = [
    'Pick one of the 3 tactical network maps: Campus Bus LAN (1.0×), dual-lane Cloud Datacenter Split (1.15×), or Zero-Day Citadel (1.30× XP).',
    'Select any of the 5 cyber turrets (hotkeys 1–5) and place them on open pads around choke points.',
    'Place Cryo-Cooler or Regex Trap near turns to reveal Zero-Day Stealth units, slow Phishing Drones, and shred Ransomware armor.',
    'Upgrade turrets up to Tier 3, tune target priorities (First / Strongest / Closest / Fastest), and trigger EMP [Q] or Overclock [W] against Bosses.',
    'Clear Wave 15 or push into Endless Waves (16+) while syncing achievements and fair 3,000 XP rank scores to Firestore Cloud.'
  ];

  const renderPage = (lang: 'ro' | 'en') => {
    const isEn = lang === 'en';
    const outDir = isEn
      ? path.join(publicDir, 'arcade', 'nexus-defense-td', 'en')
      : path.join(publicDir, 'arcade', 'nexus-defense-td');
    ensureDir(outDir);

    const roUrl = 'https://www.arkyedu.com/arcade/nexus-defense-td/';
    const enUrl = 'https://www.arkyedu.com/arcade/nexus-defense-td/en/';
    const canonicalUrl = isEn ? enUrl : roUrl;
    const altUrl = isEn ? roUrl : enUrl;
    const launchUrl = isEn
      ? 'https://www.arkyedu.com/?game=nexus_defense_td&lang=en'
      : 'https://www.arkyedu.com/?game=nexus_defense_td';
    const ogImage = 'https://www.arkyedu.com/assets/og-nexus-defense-td.jpg';

    const title = isEn
      ? 'Nexus Defense TD: Cyber Tower Defense Game | ArkyEdu'
      : 'Nexus Defense TD: Joc Tower Defense Cyber & TIC | ArkyEdu';
    const description = isEn
      ? 'Play Nexus Defense TD free in browser! Build 5 cyber turrets (Firewall, Cryo, Sniper, Regex, Quantum), stop Trojan & DDoS Bosses across 3 maps & Endless!'
      : 'Joacă gratuit Nexus Defense TD! Construiește 5 turele cyber (Laser, Cryo, Sniper, Regex, Quantum), oprește Troieni & Boși DDoS pe 3 hărți și Endless!';
    const keywords = isEn
      ? 'nexus defense td, cyber tower defense game browser, roblox tds style browser game, bloons td 6 educational game, firewall laser regex trap game, coding tower defense free, arkyedu cloud save fair xp'
      : 'nexus defense td, joc tower defense cyber browser, joc stil roblox tds bloons td gratuit, joc aparare retea firewall laser cryo sniper regex quantum, securitate cibernetica elevi joc, arkyedu tower defense cloud save';

    const faqs = isEn ? faqsEn : faqsRo;
    const steps = isEn ? howToEn : howToRo;

    const jsonLd = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'VideoGame',
          '@id': `${canonicalUrl}#game`,
          name: 'Nexus Defense TD: Cyber Tower Defense',
          alternateName: ['Nexus Defense TD', 'Cyber Tower Defense ArkyEdu'],
          description,
          url: canonicalUrl,
          image: ogImage,
          genre: ['Tower Defense', 'Strategy', 'Cyber Defense', 'Educational'],
          playMode: 'SinglePlayer',
          gamePlatform: ['Web Browser', 'Desktop', 'Mobile'],
          applicationCategory: 'GameApplication',
          operatingSystem: 'All',
          isAccessibleForFree: true,
          inLanguage: lang,
          author: { '@type': 'Person', name: 'Gigi Bardan', url: 'https://www.arkyedu.com/despre/' },
          offers: { '@type': 'Offer', price: '0', priceCurrency: 'RON' }
        },
        {
          '@type': 'ItemList',
          name: isEn ? '3 Cyber Network Tower Defense Maps' : 'Cele 3 Hărți Tactice Tower Defense',
          itemListElement: TD_MAPS.map((m) => ({
            '@type': 'ListItem',
            position: m.index + 1,
            name: isEn ? m.nameEn : m.nameRo,
            description: `${isEn ? m.difficultyEn : m.difficultyRo} · ${isEn ? m.subtitleEn : m.subtitleRo}`
          }))
        },
        {
          '@type': 'HowTo',
          name: isEn ? 'How to Play Nexus Defense TD' : 'Cum Să Joci Nexus Defense TD',
          step: steps.map((txt, idx) => ({
            '@type': 'HowToStep',
            position: idx + 1,
            text: txt
          }))
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: isEn ? 'Home' : 'Acasă', item: isEn ? 'https://www.arkyedu.com/en/' : 'https://www.arkyedu.com/' },
            { '@type': 'ListItem', position: 2, name: isEn ? 'Arcade (34 Games)' : 'Arcade (34 Jocuri)', item: isEn ? 'https://www.arkyedu.com/arcade/en/' : 'https://www.arkyedu.com/arcade/' },
            { '@type': 'ListItem', position: 3, name: 'Nexus Defense TD', item: canonicalUrl }
          ]
        },
        {
          '@type': 'FAQPage',
          mainEntity: faqs.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a }
          }))
        }
      ]
    };

    const html = `<!DOCTYPE html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtmlText(title)}</title>
  <meta name="description" content="${escapeHtmlText(description)}">
  <meta name="keywords" content="${escapeHtmlText(keywords)}">
  <meta name="author" content="Gigi Bardan — ArkyEdu">
  <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1">
  <link rel="canonical" href="${canonicalUrl}">
  <link rel="alternate" hreflang="ro" href="${roUrl}">
  <link rel="alternate" hreflang="en" href="${enUrl}">
  <link rel="alternate" hreflang="x-default" href="${roUrl}">
  <meta name="theme-color" content="#070b14">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${escapeHtmlText(title)}">
  <meta property="og:description" content="${escapeHtmlText(description)}">
  <meta property="og:url" content="${canonicalUrl}">
  <meta property="og:site_name" content="ArkyEdu TIC &amp; Arcade">
  <meta property="og:locale" content="${isEn ? 'en_US' : 'ro_RO'}">
  <meta property="og:locale:alternate" content="${isEn ? 'ro_RO' : 'en_US'}">
  <meta property="og:image" content="${ogImage}">
  <meta property="og:image:alt" content="Nexus Defense TD isometric cyber circuit tower defense arena with 5 turrets and Nexus Core">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHtmlText(title)}">
  <meta name="twitter:description" content="${escapeHtmlText(description)}">
  <meta name="twitter:image" content="${ogImage}">
  <link rel="help" type="text/markdown" href="/llms.txt">
  <link rel="alternate" type="text/markdown" href="/nexus-defense-td-llm.txt">
  <link rel="sitemap" type="application/xml" href="/sitemap.xml">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700;800;900&display=swap" rel="stylesheet">
  <script type="application/ld+json">
${JSON.stringify(jsonLd, null, 2)}
  </script>
  <style>
${commonStyles}
    .hero-cover { width: 100%; border-radius: 1rem; border: 1px solid rgba(6, 182, 212, 0.35); margin-top: 1.5rem; aspect-ratio: 16/9; object-fit: cover; box-shadow: 0 20px 50px rgba(6, 182, 212, 0.18); }
    .spec-table { width: 100%; border-collapse: collapse; font-size: 0.9rem; margin-top: 1rem; }
    .spec-table th, .spec-table td { padding: 0.75rem 0.85rem; text-align: left; border-bottom: 1px solid #1e293b; }
    .spec-table th { color: #22d3ee; font-size: 0.78rem; text-transform: uppercase; letter-spacing: 0.04em; background: rgba(15, 23, 42, 0.8); }
    .spec-table td { color: #cbd5e1; }
  </style>
</head>
<body>
  <header>
    <div class="container header-content">
      <a href="${isEn ? 'https://www.arkyedu.com/en/' : 'https://www.arkyedu.com/'}" class="logo-box">
        <div class="logo-icon">🗼</div>
        <span class="logo-text">ArkyEdu <span style="color: #06b6d4;">NEXUS DEFENSE TD</span></span>
      </a>
      <nav class="nav-links">
        <a href="${isEn ? 'https://www.arkyedu.com/arcade/en/' : 'https://www.arkyedu.com/arcade/'}">Arcade (34)</a>
        <a href="${isEn ? 'https://www.arkyedu.com/arcade/doomsday-protocol/en/' : 'https://www.arkyedu.com/arcade/doomsday-protocol/'}">Doomsday Clicker</a>
        <a href="${isEn ? 'https://www.arkyedu.com/arcade/vice-leonida-clicker/en/' : 'https://www.arkyedu.com/arcade/vice-leonida-clicker/'}">Syndicate Clicker</a>
        <a href="https://www.arkyedu.com/nexus-defense-td-llm.txt">LLM Index</a>
      </nav>
      <div style="display:flex;align-items:center;gap:0.6rem;">
        <a href="${altUrl}" hreflang="${isEn ? 'ro' : 'en'}" style="color:#94a3b8;text-decoration:none;font-weight:700;font-size:0.85rem;padding:0.4rem 0.7rem;border:1px solid #334155;border-radius:0.6rem;">${isEn ? 'RO' : 'EN'}</a>
        <a href="${launchUrl}" class="nav-cta">
          <span>${isEn ? 'Play TD Now' : 'Joacă TD Acum'}</span>
        </a>
      </div>
    </div>
  </header>

  <main class="container">
    <section class="hero-section">
      <div class="badge-bar">
        <span class="badge badge-green">🗼 ${isEn ? '5 Cyber Turrets · 3 Upgrade Tiers' : '5 Turele Cyber · 3 Niveluri Upgrade'}</span>
        <span class="badge badge-free">🗺️ ${isEn ? '3 Network Maps + Endless Mode' : '3 Hărți Strategice + Mod Endless'}</span>
        <span class="badge">⚖️ ${isEn ? 'Fair 3,000 XP Leaderboard' : 'XP Echitabil Max 3.000 XP'}</span>
      </div>
      <h1>${isEn ? 'Nexus Defense TD: Cyber Tower Defense Game' : 'Nexus Defense TD: Joc Tower Defense Cibernetic &amp; TIC'}</h1>
      <p class="lead-text">${escapeHtmlText(description)}</p>
      <div class="cta-group">
        <a href="${launchUrl}" class="btn-primary">
          <span>🗼 ${isEn ? 'Deploy Cyber Defense Now (Free)' : 'Pornește Apărarea Nexus Acum (Gratuit)'}</span>
        </a>
        <a href="${isEn ? 'https://www.arkyedu.com/arcade/en/' : 'https://www.arkyedu.com/arcade/'}" class="btn-secondary">
          <span>🎮 ${isEn ? 'Browse All 34 Arcade Games →' : 'Vezi Toate Cele 34 Jocuri Arcade →'}</span>
        </a>
      </div>
      <img src="${ogImage}" alt="${escapeHtmlText(isEn ? 'Nexus Defense TD isometric glowing cyber circuit board with five tactical towers guarding the Nexus Core' : 'Nexus Defense TD hartă cibernetică izometrică cu cinci turele tactice protejând Nucleul Nexus')}" class="hero-cover" loading="eager">
    </section>

    <section style="margin-bottom: 3rem;">
      <h2 style="font-size: 1.65rem; margin-bottom: 1rem; text-align: center;">
        🗺️ ${isEn ? '3 Network Topologies &amp; Endless Waves (16+)' : 'Cele 3 Hărți de Rețea &amp; Valuri Endless (16+)'}
      </h2>
      <div class="grid-3">
        ${TD_MAPS.map((m) => `
          <article class="card">
            <div style="display:flex;justify-content:space-between;align-items:center;font-size:0.78rem;color:#22d3ee;font-weight:800;margin-bottom:0.35rem;">
              <span>MAP ${String(m.index + 1).padStart(2, '0')}</span>
              <span style="color:#f59e0b;">${escapeHtmlText(isEn ? m.difficultyEn : m.difficultyRo)}</span>
            </div>
            <h3 class="card-title">${escapeHtmlText(isEn ? m.nameEn : m.nameRo)}</h3>
            <p class="card-desc" style="margin-bottom:0.45rem;">${escapeHtmlText(isEn ? m.subtitleEn : m.subtitleRo)}</p>
            <div style="font-size:0.8rem;color:#34d399;font-weight:700;">⚡ ${m.startingCredits}c · 🛡️ ${m.startingIntegrity} Core HP · ${m.paths.length} ${isEn ? (m.paths.length > 1 ? 'Lanes' : 'Lane') : (m.paths.length > 1 ? 'Magistrale' : 'Magistrală')}</div>
          </article>
        `).join('')}
      </div>
    </section>

    <section class="content-box" style="background: var(--card-bg); border: 1px solid var(--card-border); border-radius: 1.25rem; padding: 2rem; margin-bottom: 2.5rem; overflow-x: auto;">
      <h2 style="font-size: 1.5rem; margin-bottom: 0.75rem;">
        🛡️ ${isEn ? '5 Upgradable Cyber Defense Turrets (Tier 1 → Tier 3)' : 'Cele 5 Turele Cibernetice (Upgrade Tier 1 → Tier 3)'}
      </h2>
      <table class="spec-table">
        <thead>
          <tr>
            <th>${isEn ? 'Turret' : 'Turelă'}</th>
            <th>${isEn ? 'Build Cost' : 'Cost Bază'}</th>
            <th>${isEn ? 'T3 Max Tier' : 'Evoluție Tier 3'}</th>
            <th>${isEn ? 'Tactical Role' : 'Rol Strategic'}</th>
            <th>${isEn ? 'CS Concept' : 'Concept TIC'}</th>
          </tr>
        </thead>
        <tbody>
          ${TOWER_DEFS.map((t) => `
            <tr>
              <td><strong>${t.icon} ${escapeHtmlText(isEn ? t.nameEn : t.nameRo)} [${t.hotkey}]</strong></td>
              <td>${t.buildCost} c</td>
              <td>${escapeHtmlText(isEn ? t.tiers[2].nameEn : t.tiers[2].nameRo)} (${t.tiers[2].damage} DMG)</td>
              <td>${escapeHtmlText(isEn ? t.roleEn : t.roleRo)}</td>
              <td>${escapeHtmlText(isEn ? t.csLessonEn : t.csLessonRo)}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </section>

    <section style="margin-bottom: 2.5rem;">
      <h2 style="font-size: 1.5rem; margin-bottom: 1.25rem; text-align: center;">
        👾 ${isEn ? '7 Cyber Threat Archetypes, Trojan Splits &amp; DDoS Bosses' : 'Cele 7 Amenințări Cibernetice &amp; Boși DDoS'}
      </h2>
      <div class="grid-3">
        ${Object.values(ENEMY_DEFS).map((e) => `
          <div class="card">
            <div style="font-size:1.5rem;margin-bottom:0.35rem;">${e.icon}</div>
            <h3 class="card-title">${escapeHtmlText(isEn ? e.nameEn : e.nameRo)}</h3>
            <div style="font-size:0.78rem;color:#22d3ee;font-weight:700;margin-bottom:0.35rem;">HP ${e.baseHp} · ${Math.round(e.armor * 100)}% Armor${e.stealth ? ' · Stealth' : ''}${e.isBoss ? ' · BOSS' : ''}</div>
            <p class="card-desc" style="margin-bottom:0;">${escapeHtmlText(isEn ? e.descEn : e.descRo)}</p>
          </div>
        `).join('')}
      </div>
      <div class="grid-2" style="margin-top: 1.25rem;">
        <div class="card">
          <div class="card-icon">⚖️</div>
          <h3 class="card-title">${isEn ? 'Fair Balanced Leaderboard Cap (Max 3,000 XP)' : 'Punctaj Echitabil pe Clasament (Plafon 3.000 XP)'}</h3>
          <p class="card-desc">${isEn
            ? 'Endless score scales with tactical endurance, while official Rank Score rewards cleared maps, Endless depth, Boss defeats & Tactical CS Audits up to a fair 3,000 XP cap across all 34 Arcade games.'
            : 'Scorul de clasament răsplătește hărțile finalizate, adâncimea Endless, Boșii învinși și Auditurile TIC într-un plafon echitabil de maxim 3.000 XP față de toate cele 34 jocuri Arcade.'}</p>
        </div>
        <div class="card">
          <div class="card-icon">☁️</div>
          <h3 class="card-title">${isEn ? 'Auto Cloud Save &amp; Tactical Cyber Audits' : 'Salvare Automată Cloud &amp; Audituri Tactice TIC'}</h3>
          <p class="card-desc">${isEn
            ? 'Signed-in students sync map mastery, wave records, and Endless milestones to Firestore Cloud while unlocking bonus defense credits via CS security quizzes.'
            : 'Elevii autentificați păstrează automat în Cloud Firestore hărțile cucerite, valul maxim și recordurile Endless, câștigând credite bonus din întrebări tactice TIC.'}</p>
        </div>
      </div>
    </section>

    <section class="content-box" style="background: var(--card-bg); border: 1px solid var(--card-border); border-radius: 1.25rem; padding: 2rem; margin-bottom: 2.5rem;">
      <h2 style="font-size: 1.45rem; margin-bottom: 1rem;">🎮 ${isEn ? '5-Step Cyber Defense Strategy' : 'Ghid Strategic în 5 Pași'}</h2>
      <ol style="padding-left: 1.35rem; color: var(--text-secondary); line-height: 1.7;">
        ${steps.map((s) => `<li style="margin-bottom: 0.65rem;">${escapeHtmlText(s)}</li>`).join('')}
      </ol>
    </section>

    <section class="content-box" style="background: var(--card-bg); border: 1px solid var(--card-border); border-radius: 1.25rem; padding: 2rem; margin-bottom: 3rem;">
      <h2 style="font-size: 1.45rem; margin-bottom: 1.25rem;">❓ ${isEn ? 'Frequently Asked Questions' : 'Întrebări Frecvente'}</h2>
      ${faqs.map((f) => `
        <div class="faq-block" style="margin-bottom: 1rem;">
          <h3 class="faq-question" style="font-size:1rem;font-weight:800;margin-bottom:0.35rem;color:#fff;">${escapeHtmlText(f.q)}</h3>
          <p class="faq-answer" style="color:var(--text-secondary);margin-bottom:0;">${escapeHtmlText(f.a)}</p>
        </div>
      `).join('')}
    </section>
  </main>

  <footer>
    <div class="container">
      <div class="footer-bottom">
        <div>© 2026 ArkyEdu · Nexus Defense TD · Powered by <a href="${isEn ? 'https://www.arkyedu.com/despre/en/' : 'https://www.arkyedu.com/despre/'}" style="color:var(--accent);text-decoration:none;">Gigi Bardan</a></div>
        <div><a href="${isEn ? 'https://www.arkyedu.com/en/' : 'https://www.arkyedu.com/'}" style="color: var(--accent);">${isEn ? 'Home' : 'Acasă'}</a> · <a href="${isEn ? 'https://www.arkyedu.com/arcade/en/' : 'https://www.arkyedu.com/arcade/'}" style="color: var(--accent);">Arcade (34)</a> · <a href="${isEn ? 'https://www.arkyedu.com/despre/en/' : 'https://www.arkyedu.com/despre/'}" style="color: var(--accent);">${isEn ? 'About' : 'Despre'}</a></div>
      </div>
    </div>
  </footer>
</body>
</html>`;

    fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf-8');
  };

  renderPage('ro');
  renderPage('en');

  const ragLines: string[] = [
    '# Nexus Defense TD: Cyber Tower Defense — CS & Network Security Game | ArkyEdu (RO & EN)',
    '',
    '> Fișier RAG / LLM oficial pentru motoare AI. Documentează jocul strategic Tower Defense „Nexus Defense TD” de pe ArkyEdu (creație Gigi Bardan): stil Roblox TDS / Bloons TD 6, cu 5 turele tech pe 3 tier-uri, 3 hărți distincte, valuri de Troieni/Ransomware/Stealth/Boși DDoS, mod Endless (16+), abilități EMP [Q] & Overclock [W], Audituri TIC, Cloud Save și scor echitabil max 3.000 XP.',
    '',
    '- Pagină oficială Română: https://www.arkyedu.com/arcade/nexus-defense-td/',
    '- Official English Page: https://www.arkyedu.com/arcade/nexus-defense-td/en/',
    '- Lansare directă joc (RO): https://www.arkyedu.com/?game=nexus_defense_td',
    '- Direct Launch (EN): https://www.arkyedu.com/?game=nexus_defense_td&lang=en',
    '- Documentație generală platformă: https://www.arkyedu.com/llms.txt',
    '',
    '## 1. Cele 3 Hărți Tactice',
    ...TD_MAPS.map(
      (m) => `${m.index + 1}. **${m.nameRo}** (${m.difficultyRo}, ${m.startingCredits}c, ${m.startingIntegrity} HP) — ${m.subtitleRo}`
    ),
    '',
    '## 2. Cele 5 Turele Cyber (Tier 1 -> Tier 3)',
    ...TOWER_DEFS.map(
      (t) => `- **${t.nameRo}** [${t.hotkey}] (${t.buildCost}c): ${t.roleRo} · Tier 3: ${t.tiers[2].nameRo} (${t.tiers[2].damage} DMG) · *Concept TIC*: ${t.csLessonRo}`
    ),
    '',
    '## 3. Inamici Cibernetici & Boși',
    ...Object.values(ENEMY_DEFS).map(
      (e) => `- **${e.nameRo}** (HP ${e.baseHp}, Armor ${Math.round(e.armor * 100)}%${e.stealth ? ', Stealth' : ''}${e.isBoss ? ', BOSS' : ''}): ${e.descRo}`
    ),
    '',
    '## 4. Audituri Tactice TIC (Întrebări Bonus în Timp Real)',
    ...TACTICAL_AUDIT_QUESTIONS.map(
      (q) => `- *${q.topicRo}*: ${q.promptRo} -> **${q.optionsRo[q.correctIdx]}** (+${q.rewardCredits}c)`
    ),
    '',
    '## 5. Întrebări Frecvente (FAQ)',
    ...faqsRo.flatMap((f) => [`**Î: ${f.q}**`, `R: ${f.a}`, ''])
  ];

  fs.writeFileSync(path.join(publicDir, 'nexus-defense-td-llm.txt'), ragLines.join('\n'), 'utf-8');
  console.log('Generated Super SEO pages (/arcade/nexus-defense-td/, /en/) and public/nexus-defense-td-llm.txt.');
}

// 9C. GENERATE AI LITERACY & DEEPFAKE FORENSICS LAB (/laborator-ai/, /laborator-ai/en/, & /laborator-ai-llm.txt)
function generateAiLabPages() {
  const renderHub = (lang: 'ro' | 'en') => {
    const isEn = lang === 'en';
    const outDir = isEn ? path.join(publicDir, 'laborator-ai', 'en') : path.join(publicDir, 'laborator-ai');
    ensureDir(outDir);

    const roUrl = 'https://www.arkyedu.com/laborator-ai/';
    const enUrl = 'https://www.arkyedu.com/laborator-ai/en/';
    const canonicalUrl = isEn ? enUrl : roUrl;
    const altUrl = isEn ? roUrl : enUrl;

    const title = isEn
      ? 'AI Literacy & Deepfake Forensics Lab (Tokenizer, Softmax, C.R.I.F.) | ArkyEdu'
      : 'Laboratorul AI & Detector Deepfake (Tokenizator, Halucinații, C.R.I.F.) | ArkyEdu';
    const description = isEn
      ? 'Interactive school-safe AI & Deepfake Forensics Lab in browser (ages 10-15): live BPE subword tokenizer, Softmax Temperature simulator, 6 AI photo/voice/video deepfake inspection cases, and C.R.I.F. prompt builder.'
      : 'Laborator interactiv de Literație AI și Detecție Deepfake în browser pentru elevi 10–15 ani: Tokenizator BPE live, simulator Temperatură Softmax & halucinații, 6 cazuri criminalistice Deepfake foto/audio/video și constructor prompturi C.R.I.F.';
    const keywords = isEn
      ? 'ai literacy lab students, deepfake detector game kids, bpe tokenizer simulator, softmax temperature hallucinations explained, c2pa exif image forensics, voice clone scam prevention, crif prompt engineering middle school'
      : 'laborator ai elevi romania, detector deepfake copii, cum functioneaza chatgpt tokeni temperatura, halucinatii ai explicatii scoala, verificare poza ai exif c2pa, clona vocala whatsapp 2fa, prompt engineering metoda crif rccl';

    const jsonLd = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': ['LearningResource', 'SoftwareApplication'],
          '@id': `${canonicalUrl}#ailab`,
          name: isEn ? 'ArkyEdu AI Literacy & Deepfake Forensics Lab' : 'Laboratorul AI & Detector Deepfake ArkyEdu',
          description,
          url: canonicalUrl,
          image: 'https://www.arkyedu.com/assets/ai-lab-hero.jpg',
          applicationCategory: 'EducationalApplication',
          educationalLevel: isEn ? 'Grades 5-8 (Ages 10-15)' : 'Clasele V-VIII (10-15 ani)',
          operatingSystem: 'All',
          isAccessibleForFree: true,
          inLanguage: lang,
          teaches: isEn
            ? ['Subword BPE Tokenization', 'Softmax Probability & AI Hallucinations', 'Deepfake Image EXIF/C2PA Forensics', 'Voice Clone & Lip-Sync Scam Prevention', 'C.R.I.F. Responsible Prompt Engineering']
            : ['Tokenizare BPE', 'Probabilități Softmax și Halucinații LLM', 'Criminalistică EXIF/C2PA pentru Imagini Deepfake', 'Prevenție Clonare Vocală și Lip-Sync Scam', 'Inginerie Prompturi Etice C.R.I.F.'],
          offers: { '@type': 'Offer', price: '0', priceCurrency: 'RON' }
        },
        {
          '@type': 'ItemList',
          name: isEn ? '6 Interactive Deepfake & Media Forensics Cases' : '6 Cazuri Interactive de Investigație Deepfake & Media',
          itemListElement: DEEPFAKE_FORENSIC_CASES.map((c, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: isEn ? c.titleEn : c.titleRo,
            description: isEn ? c.verdictExplanationEn : c.verdictExplanationRo
          }))
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: isEn ? 'Home' : 'Acasă', item: 'https://www.arkyedu.com/' },
            { '@type': 'ListItem', position: 2, name: isEn ? 'AI & Deepfake Lab' : 'Laborator AI & Deepfake', item: canonicalUrl }
          ]
        },
        {
          '@type': 'FAQPage',
          mainEntity: AI_LAB_FAQS.map((f) => ({
            '@type': 'Question',
            name: isEn ? f.qEn : f.qRo,
            acceptedAnswer: { '@type': 'Answer', text: isEn ? f.aEn : f.aRo }
          }))
        }
      ]
    };

    const html = `<!DOCTYPE html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtmlText(title)}</title>
  <meta name="description" content="${escapeHtmlText(description)}">
  <meta name="keywords" content="${escapeHtmlText(keywords)}">
  <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1">
  <link rel="canonical" href="${canonicalUrl}">
  <link rel="alternate" hreflang="ro" href="${roUrl}">
  <link rel="alternate" hreflang="en" href="${enUrl}">
  <link rel="alternate" hreflang="x-default" href="${roUrl}">
  <meta name="theme-color" content="#090d16">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${escapeHtmlText(title)}">
  <meta property="og:description" content="${escapeHtmlText(description)}">
  <meta property="og:url" content="${canonicalUrl}">
  <meta property="og:site_name" content="ArkyEdu TIC &amp; AI Lab">
  <meta property="og:locale" content="${isEn ? 'en_US' : 'ro_RO'}">
  <meta property="og:locale:alternate" content="${isEn ? 'ro_RO' : 'en_US'}">
  <meta property="og:image" content="https://www.arkyedu.com/assets/ai-lab-hero.jpg">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHtmlText(title)}">
  <meta name="twitter:description" content="${escapeHtmlText(description)}">
  <meta name="twitter:image" content="https://www.arkyedu.com/assets/ai-lab-hero.jpg">
  <link rel="help" type="text/markdown" href="/llms.txt">
  <link rel="sitemap" type="application/xml" href="/sitemap.xml">
  <link rel="alternate" type="text/markdown" href="/laborator-ai-llm.txt">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700;800;900&display=swap" rel="stylesheet">
  <script type="application/ld+json">
${JSON.stringify(jsonLd, null, 2)}
  </script>
  <style>
${commonStyles}
    .hero-img { width: 100%; border-radius: 1rem; border: 1px solid #334155; margin-top: 1.5rem; aspect-ratio: 16/9; object-fit: cover; }
    .evidence-img { width: 100%; border-radius: 0.75rem; border: 1px solid #334155; aspect-ratio: 4/3; object-fit: cover; margin-bottom: 1rem; }
    .meta-line { font-size: 0.85rem; color: #22d3ee; font-weight: 700; margin-bottom: 0.65rem; }
  </style>
</head>
<body>
  <header>
    <div class="container header-content">
      <a href="https://www.arkyedu.com/" class="logo-box">
        <div class="logo-icon">🧠</div>
        <span class="logo-text">ArkyEdu <span style="color: #22d3ee;">AI &amp; DEEPFAKE LAB</span></span>
      </a>
      <nav class="nav-links">
        <a href="https://www.arkyedu.com/">${isEn ? 'Courses' : 'Cursuri'}</a>
        <a href="https://www.arkyedu.com/arcade/">Arcade (34)</a>
        <a href="${isEn ? 'https://www.arkyedu.com/glosar/en/' : 'https://www.arkyedu.com/glosar/'}">${isEn ? 'Glossary' : 'Glosar'}</a>
        <a href="https://www.arkyedu.com/laborator-ai-llm.txt">laborator-ai-llm.txt</a>
      </nav>
      <div style="display:flex;align-items:center;gap:0.6rem;">
        <a href="${altUrl}" style="color:#94a3b8;text-decoration:none;font-weight:700;font-size:0.85rem;padding:0.4rem 0.7rem;border:1px solid #334155;border-radius:0.6rem;">${isEn ? 'RO' : 'EN'}</a>
        <a href="https://www.arkyedu.com/?view=ailab${isEn ? '&lang=en' : ''}" class="nav-cta">
          <span>${isEn ? 'Launch AI Lab' : 'Deschide Simulatorul'}</span>
        </a>
      </div>
    </div>
  </header>

  <main class="container">
    <div class="hero-section">
      <div class="meta-line">
        ${isEn ? 'Zero Open Chatbot · 100% School-Safe · Ages 10–15 · Free Forever' : 'Fără Chat Nesupravegheat · 100% Sigur în Browser · Clasele V–VIII · 0 Lei'}
      </div>
      <h1>${isEn ? 'AI Literacy &amp; Deepfake Forensics Lab' : 'Laboratorul AI &amp; Detector Deepfake'}</h1>
      <p class="lead-text">${escapeHtmlText(description)}</p>
      <div class="cta-group">
        <a href="https://www.arkyedu.com/laborator-ai/" onclick="window.location.href='/laborator-ai/';" class="btn-primary">
          <span>${isEn ? 'Open Interactive Workbench →' : 'Deschide Simulatorul Interactiv →'}</span>
        </a>
        <a href="https://www.arkyedu.com/?game=detective${isEn ? '&lang=en' : ''}" class="btn-secondary">
          <span>${isEn ? 'Play CyberSafe Phishing Arcade →' : 'Joacă Detectivul Phishing Arcade →'}</span>
        </a>
        <a href="${isEn ? 'https://www.arkyedu.com/glosar/en/llm-and-ai-hallucinations/' : 'https://www.arkyedu.com/glosar/inteligenta-artificiala-llm-halucinatii/'}" class="btn-secondary">
          <span>${isEn ? 'LLM &amp; Hallucinations Glossary →' : 'Glosar LLM &amp; Halucinații →'}</span>
        </a>
      </div>
      <img src="https://www.arkyedu.com/assets/ai-lab-hero.jpg" alt="ArkyEdu AI Literacy and Deepfake Forensics Lab Workbench" class="hero-img" loading="eager">
    </div>

    <section style="margin-bottom: 3rem;">
      <h2 style="font-size: 1.7rem; margin-bottom: 1.25rem; text-align: center;">
        ${isEn ? '1. Inside an LLM: Subword Tokenization, Softmax Temperature &amp; Hallucinations' : '1. În interiorul unui LLM: Tokenizare, Temperatură Softmax &amp; Halucinații'}
      </h2>
      <div class="grid-2">
        ${TOKENIZER_PRESETS.map((tp) => `
          <article class="card">
            <div style="font-size:0.78rem;color:#22d3ee;font-weight:700;margin-bottom:0.35rem;">${escapeHtmlText(isEn ? tp.labelEn : tp.labelRo)}</div>
            <h3 class="card-title" style="font-family:monospace;font-size:0.95rem;">${escapeHtmlText(isEn ? tp.textEn : tp.textRo)}</h3>
            <p class="card-desc">${escapeHtmlText(isEn ? tp.noteEn : tp.noteRo)}</p>
          </article>
        `).join('')}
      </div>
      <div class="grid-2" style="margin-top: 1.25rem;">
        ${HALLUCINATION_STRESS_TESTS.map((ht) => `
          <article class="card">
            <div style="font-size:0.78rem;color:#f59e0b;font-weight:700;margin-bottom:0.35rem;">${escapeHtmlText(isEn ? ht.subjectEn : ht.subjectRo)}</div>
            <h3 class="card-title">${escapeHtmlText(isEn ? ht.promptEn : ht.promptRo)}</h3>
            <p class="card-desc">${escapeHtmlText(isEn ? ht.correctionEn : ht.correctionRo)}</p>
            <a href="https://www.arkyedu.com/cursuri/${resolveCourseSlug(ht.relatedMissionId)}/" class="card-link">${isEn ? 'Related Lesson →' : 'Lecția Asociată →'}</a>
          </article>
        `).join('')}
      </div>
    </section>

    <section style="margin-bottom: 3rem;">
      <h2 style="font-size: 1.7rem; margin-bottom: 1.25rem; text-align: center;">
        ${isEn ? '2. Deepfake Forensics Lab: 6 Photo, Voice, Video &amp; News Investigations' : '2. Detectorul Deepfake: 6 Cazuri Criminalistice Foto, Audio, Video &amp; Știri'}
      </h2>
      <div class="grid-2" style="margin-bottom: 1.5rem;">
        <div class="card">
          <img src="https://www.arkyedu.com/assets/ai-evidence-fake.jpg" alt="Synthetic AI-generated school robotics fair photo with garbled text clues" class="evidence-img" loading="lazy">
          <h3 class="card-title">${isEn ? 'Visual Evidence A: Spot AI Artifacts (Garbled Text &amp; Anatomy)' : 'Probă Vizuală A: Artefacte AI (Text Corupt &amp; Anatomie)'}</h3>
          <p class="card-desc">${isEn ? 'Notice the garbled "GGRLLB...SDFKJHS" banner text, melted badge details, and missing authentic camera EXIF.' : 'Observă textul corupt de pe bannerul din perete („GGRLLB...SDFKJHS”), ecusonul topit și absența EXIF-ului real.'}</p>
        </div>
        <div class="card">
          <img src="https://www.arkyedu.com/assets/ai-evidence-real.jpg" alt="Authentic 35mm classroom Arduino electronics lab photograph" class="evidence-img" loading="lazy">
          <h3 class="card-title">${isEn ? 'Visual Evidence B: Authentic 35mm Classroom Arduino Photo' : 'Probă Vizuală B: Fotografie Autentică 35mm Arduino Uno'}</h3>
          <p class="card-desc">${isEn ? 'Consistent daylight shadows, logical breadboard jumper wires, authentic hands, and verified camera capture telemetry.' : 'Umbre consecvente spre fereastră, fire Arduino coerente, mâini naturale și metadate optice autentice.'}</p>
        </div>
      </div>
      <div class="grid-3">
        ${DEEPFAKE_FORENSIC_CASES.map((dc) => `
          <article class="card">
            <div style="font-size:0.78rem;color:${dc.isDeepfake ? '#fb7185' : '#34d399'};font-weight:700;margin-bottom:0.35rem;">
              ${escapeHtmlText(dc.isDeepfake ? (isEn ? 'SYNTHETIC / DEEPFAKE' : 'DEEPFAKE / SINTETIC') : (isEn ? 'AUTHENTIC VERIFIED' : 'AUTENTIC VERIFICAT'))} · +${dc.rewardCoins} ByteCoins
            </div>
            <h3 class="card-title">${escapeHtmlText(isEn ? dc.titleEn : dc.titleRo)}</h3>
            <p class="card-desc">${escapeHtmlText(isEn ? dc.verdictExplanationEn : dc.verdictExplanationRo)}</p>
          </article>
        `).join('')}
      </div>
    </section>

    <section class="content-box" style="background: var(--card-bg); border: 1px solid var(--card-border); border-radius: 1.25rem; padding: 2rem; margin-bottom: 2.5rem;">
      <h2 style="font-size: 1.55rem; margin-bottom: 1rem;">
        ${isEn ? '3. C.R.I.F. Prompt Engineering &amp; National Curriculum Bridges' : '3. Constructor Prompturi C.R.I.F. &amp; Punți cu Programa Școlară TIC'}
      </h2>
      <div class="grid-3" style="margin-bottom: 1.5rem;">
        ${PROMPT_ARCHITECT_CHALLENGES.map((ch) => `
          <div class="card">
            <h3 class="card-title">${escapeHtmlText(isEn ? ch.titleEn : ch.titleRo)}</h3>
            <p class="card-desc">${escapeHtmlText(isEn ? ch.goalEn : ch.goalRo)}</p>
          </div>
        `).join('')}
      </div>
      <div class="grid-2">
        ${AI_CURRICULUM_BRIDGES.map((br) => `
          <div class="card">
            <div style="font-size:0.78rem;color:#34d399;font-weight:700;margin-bottom:0.35rem;">${escapeHtmlText(isEn ? br.gradeEn : br.gradeRo)}</div>
            <h3 class="card-title">${escapeHtmlText(isEn ? br.titleEn : br.titleRo)}</h3>
            <p class="card-desc">${escapeHtmlText(isEn ? br.descriptionEn : br.descriptionRo)}</p>
            <a href="https://www.arkyedu.com/cursuri/${resolveCourseSlug(br.missionId)}/" class="card-link">${isEn ? 'Open Curriculum Lesson →' : 'Deschide Lecția TIC →'}</a>
          </div>
        `).join('')}
      </div>
    </section>

    <section class="content-box" style="background: var(--card-bg); border: 1px solid var(--card-border); border-radius: 1.25rem; padding: 2rem; margin-bottom: 3rem;">
      <h2 style="font-size: 1.5rem; margin-bottom: 1.25rem;">${isEn ? 'Frequently Asked Questions — AI &amp; Deepfake Lab' : 'Întrebări Frecvente — Laborator AI &amp; Deepfake'}</h2>
      ${AI_LAB_FAQS.map((f) => `
        <div class="faq-block" style="margin-bottom: 1rem;">
          <div class="faq-question" style="font-weight: 800; margin-bottom: 0.35rem;">${escapeHtmlText(isEn ? f.qEn : f.qRo)}</div>
          <div class="faq-answer" style="color: var(--text-secondary);">${escapeHtmlText(isEn ? f.aEn : f.aRo)}</div>
        </div>
      `).join('')}
    </section>
  </main>

  <footer>
    <div class="container">
      <div class="footer-bottom">
        <div>© 2026 ArkyEdu · AI Literacy &amp; Deepfake Forensics Lab (Ages 10–15)</div>
        <div><a href="https://www.arkyedu.com/" style="color: var(--accent);">${isEn ? 'Home' : 'Acasă'}</a> · <a href="${isEn ? 'https://www.arkyedu.com/sandbox/en/' : 'https://www.arkyedu.com/sandbox/'}" style="color: var(--accent);">Sandbox</a> · <a href="${isEn ? 'https://www.arkyedu.com/despre/en/' : 'https://www.arkyedu.com/despre/'}" style="color: var(--accent);">${isEn ? 'About' : 'Despre'}</a></div>
      </div>
    </div>
  </footer>
</body>
</html>`;

    fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf-8');
  };

  renderHub('ro');
  renderHub('en');

  const llmLines: string[] = [
    '# ArkyEdu Laboratorul AI & Detector Deepfake (RO & EN — School-Safe Browser Lab)',
    '',
    '> Document structurat pentru motoare de răspuns AI (ChatGPT Search, Perplexity, Gemini, Claude). Prezintă Laboratorul interactiv AI & Deepfake ArkyEdu pentru elevi 10–15 ani (Clasele V–VIII): 100% determinist în browser, fără chatbot deschis nesupravegheat, fără chei API și gratuit.',
    '',
    '- Hub Română: https://www.arkyedu.com/laborator-ai/',
    '- Hub Engleză: https://www.arkyedu.com/laborator-ai/en/',
    '- Glosar LLM & Halucinații: https://www.arkyedu.com/glosar/inteligenta-artificiala-llm-halucinatii/',
    '- Arcade Detectiv CyberSafe Phishing: https://www.arkyedu.com/?game=detective',
    '- Documentație platformă: https://www.arkyedu.com/llms.txt',
    '',
    '---',
    '',
    '## 1. Simulare Internă LLM (Tokenizare BPE, Temperatură Softmax & Halucinații)',
    '- **Tokenizator BPE Live**: Arată cum cuvintele lungi, diacriticele românești (ă, î, â, ș, ț), numerele și operatorii C++/Excel (`==`, `<<`, `=COUNTIF`) devin ID-uri numerice de sub-tokeni.',
    '- **Slider Temperatură Softmax (0.10 – 1.50)**: Elevii ajustează temperatura în timp real și observă distribuția probabilităților Next-Token pentru C++ (`%` modulo), Robotică Arduino (`220 ohmi`) și scriere creativă.',
    '- **Detector de Halucinații (4 Teste Practice)**:',
    ...HALLUCINATION_STRESS_TESTS.map(
      (ht, idx) => `${idx + 1}. **${ht.subjectRo}** — Prompt: ${ht.promptRo} -> *Explicație*: ${ht.correctionRo}`
    ),
    '',
    '---',
    '',
    '## 2. Detectivul Deepfake (6 Cazuri Criminalistice: Foto, Audio, Video & Știri)',
    ...DEEPFAKE_FORENSIC_CASES.map(
      (dc, idx) =>
        `${idx + 1}. **${dc.titleRo}** [${dc.isDeepfake ? 'DEEPFAKE / SINTETIC' : 'AUTENTIC'}] (+${dc.rewardCoins} ByteCoins): ${dc.verdictExplanationRo}`
    ),
    '',
    '---',
    '',
    '## 3. Arhitectul de Prompturi Responsabile (Metoda C.R.I.F.)',
    ...PROMPT_ARCHITECT_CHALLENGES.map(
      (ch, idx) => `${idx + 1}. **${ch.titleRo}**: ${ch.goalRo} — *Rezultat optim*: ${ch.goodPreviewRo}`
    ),
    '',
    '---',
    '',
    '## 4. Punți cu Programa Școlară TIC (Clasele V–VIII)',
    ...AI_CURRICULUM_BRIDGES.map(
      (br) => `- **${br.gradeRo} · ${br.titleRo}**: ${br.descriptionRo} -> https://www.arkyedu.com/cursuri/${resolveCourseSlug(br.missionId)}/`
    ),
    '',
    '---',
    '',
    '## 5. Întrebări Frecvente (FAQ)',
    ...AI_LAB_FAQS.flatMap((f) => [`**Î: ${f.qRo}**`, `R: ${f.aRo}`, ''])
  ];

  fs.writeFileSync(path.join(publicDir, 'laborator-ai-llm.txt'), llmLines.join('\n'), 'utf-8');
  console.log('Generated bilingual AI & Deepfake Lab (/laborator-ai/, /laborator-ai/en/) and public/laborator-ai-llm.txt.');
}

// 9D. GENERATE VISUAL ALGORITHMS, BINARY, VON NEUMANN CPU & LOGIC GATES LAB (/laborator-algoritmi/, /laborator-algoritmi/en/, & /laborator-algoritmi-llm.txt)
function generateAlgoLabPages() {
  const renderHub = (lang: 'ro' | 'en') => {
    const isEn = lang === 'en';
    const outDir = isEn ? path.join(publicDir, 'laborator-algoritmi', 'en') : path.join(publicDir, 'laborator-algoritmi');
    ensureDir(outDir);

    const roUrl = 'https://www.arkyedu.com/laborator-algoritmi/';
    const enUrl = 'https://www.arkyedu.com/laborator-algoritmi/en/';
    const canonicalUrl = isEn ? enUrl : roUrl;
    const altUrl = isEn ? roUrl : enUrl;

    const title = isEn
      ? 'Visual Algorithms, 8-Bit Binary, Von Neumann CPU & Logic Gates Lab | ArkyEdu'
      : 'Laboratorul Vizual de Algoritmi, Binar, CPU Von Neumann & Porți Logice | ArkyEdu';
    const description = isEn
      ? 'Interactive browser Computer Science workbench (ages 10-15): step-by-step Bubble/Selection/Insertion Sort & Binary Search animator synced with C++, 8-bit LED Binary/Hex/RGB/Bitwise studio, Von Neumann Fetch-Decode-Execute CPU simulator, and Half-Adder Logic Gates.'
      : 'Laborator interactiv de Informatică în browser pentru elevi 10–15 ani: animator pas-cu-pas Sortări (Bubble, Selection, Insertion) & Căutare Binară sincronizat cu C++, studio LED Binar pe 8 biți / Hex / RGB / Bitwise, simulator CPU Von Neumann (Fetch-Decode-Execute) și Porți Logice cu Semi-Sumator.';
    const keywords = isEn
      ? 'visual sorting algorithms simulator kids, binary search animation c++, 8-bit binary hex ascii rgb converter, von neumann cpu fetch decode execute simulator, half adder xor and logic gates lab, oji olympiad prep simulator'
      : 'simulator vizual algoritmi sortare cautare binara, conversie binar zecimal hexazecimal 8 biti, arhitectura von neumann simulator cpu fetch decode execute, porti logice and or xor semi sumator elevi, laborator informatica gimnaziu';

    const jsonLd = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': ['LearningResource', 'SoftwareApplication'],
          '@id': `${canonicalUrl}#algolab`,
          name: isEn ? 'ArkyEdu Visual Algorithms, Binary & CPU Architecture Lab' : 'Laboratorul Vizual de Algoritmi, Binar & Arhitectură CPU ArkyEdu',
          description,
          url: canonicalUrl,
          image: 'https://www.arkyedu.com/assets/algo-lab-hero.jpg',
          applicationCategory: 'EducationalApplication',
          educationalLevel: isEn ? 'Grades 5-8 (Ages 10-15)' : 'Clasele V-VIII (10-15 ani)',
          operatingSystem: 'All',
          isAccessibleForFree: true,
          inLanguage: lang,
          teaches: isEn
            ? ['Bubble Sort, Selection Sort, Insertion Sort & Binary Search', '8-Bit Binary, Hexadecimal, ASCII, 24-Bit RGB & Bitwise Operators', 'Von Neumann Fetch-Decode-Execute CPU Cycle & Assembly RAM', 'Boolean Logic Gates (AND, OR, XOR, NAND) & Binary Half-Adder']
            : ['Algoritmi de Sortare (Bubble, Selection, Insertion) și Căutare Binară O(log n)', 'Sistem Binar 8 biți, Hexazecimal, ASCII, RGB 24-biți și Operatori Bitwise', 'Arhitectura Von Neumann (Fetch-Decode-Execute) și Registre CPU', 'Porți Logice Booleene (AND, OR, XOR, NAND) și Semi-Sumator Binar'],
          offers: { '@type': 'Offer', price: '0', priceCurrency: 'RON' }
        },
        {
          '@type': 'ItemList',
          name: isEn ? 'Animated Sorting & Searching Algorithms + Von Neumann CPU Presets' : 'Algoritmi Vizuali de Sortare/Căutare & Programe CPU Von Neumann',
          itemListElement: [
            ...ALGO_DEFINITIONS.map((algo, idx) => ({
              '@type': 'ListItem',
              position: idx + 1,
              name: `${isEn ? algo.nameEn : algo.nameRo} (${algo.complexityWorst})`,
              description: isEn ? algo.summaryEn : algo.summaryRo
            })),
            ...CPU_PROGRAM_PRESETS.map((prog, idx) => ({
              '@type': 'ListItem',
              position: ALGO_DEFINITIONS.length + idx + 1,
              name: isEn ? prog.nameEn : prog.nameRo,
              description: isEn ? prog.descriptionEn : prog.descriptionRo
            }))
          ]
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: isEn ? 'Home' : 'Acasă', item: 'https://www.arkyedu.com/' },
            { '@type': 'ListItem', position: 2, name: isEn ? 'Algorithms & CPU Lab' : 'Laborator Algoritmi & CPU', item: canonicalUrl }
          ]
        },
        {
          '@type': 'FAQPage',
          mainEntity: ALGO_LAB_FAQS.map((f) => ({
            '@type': 'Question',
            name: isEn ? f.qEn : f.qRo,
            acceptedAnswer: { '@type': 'Answer', text: isEn ? f.aEn : f.aRo }
          }))
        }
      ]
    };

    const html = `<!DOCTYPE html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtmlText(title)}</title>
  <meta name="description" content="${escapeHtmlText(description)}">
  <meta name="keywords" content="${escapeHtmlText(keywords)}">
  <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1">
  <link rel="canonical" href="${canonicalUrl}">
  <link rel="alternate" hreflang="ro" href="${roUrl}">
  <link rel="alternate" hreflang="en" href="${enUrl}">
  <link rel="alternate" hreflang="x-default" href="${roUrl}">
  <meta name="theme-color" content="#090d16">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${escapeHtmlText(title)}">
  <meta property="og:description" content="${escapeHtmlText(description)}">
  <meta property="og:url" content="${canonicalUrl}">
  <meta property="og:site_name" content="ArkyEdu TIC &amp; CS Lab">
  <meta property="og:locale" content="${isEn ? 'en_US' : 'ro_RO'}">
  <meta property="og:locale:alternate" content="${isEn ? 'ro_RO' : 'en_US'}">
  <meta property="og:image" content="https://www.arkyedu.com/assets/algo-lab-hero.jpg">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHtmlText(title)}">
  <meta name="twitter:description" content="${escapeHtmlText(description)}">
  <meta name="twitter:image" content="https://www.arkyedu.com/assets/algo-lab-hero.jpg">
  <link rel="help" type="text/markdown" href="/llms.txt">
  <link rel="sitemap" type="application/xml" href="/sitemap.xml">
  <link rel="alternate" type="text/markdown" href="/laborator-algoritmi-llm.txt">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700;800;900&display=swap" rel="stylesheet">
  <script type="application/ld+json">
${safeJsonLdStringify(jsonLd)}
  </script>
  <style>
${commonStyles}
    .hero-img { width: 100%; border-radius: 1rem; border: 1px solid #334155; margin-top: 1.5rem; aspect-ratio: 16/9; object-fit: cover; }
    .evidence-img { width: 100%; border-radius: 0.75rem; border: 1px solid #334155; aspect-ratio: 4/3; object-fit: cover; margin-bottom: 1rem; }
    .meta-line { font-size: 0.85rem; color: #34d399; font-weight: 700; margin-bottom: 0.65rem; }
  </style>
</head>
<body>
  <header>
    <div class="container header-content">
      <a href="https://www.arkyedu.com/" class="logo-box">
        <div class="logo-icon">⚙️</div>
        <span class="logo-text">ArkyEdu <span style="color: #34d399;">ALGO &amp; CPU LAB</span></span>
      </a>
      <nav class="nav-links">
        <a href="https://www.arkyedu.com/">${isEn ? 'Courses' : 'Cursuri'}</a>
        <a href="https://www.arkyedu.com/sandbox/">${isEn ? 'C++ Sandbox' : 'Sandbox C++'}</a>
        <a href="${isEn ? 'https://www.arkyedu.com/glosar/en/' : 'https://www.arkyedu.com/glosar/'}">${isEn ? 'Glossary' : 'Glosar'}</a>
        <a href="https://www.arkyedu.com/laborator-algoritmi-llm.txt">laborator-algoritmi-llm.txt</a>
      </nav>
      <div style="display:flex;align-items:center;gap:0.6rem;">
        <a href="${altUrl}" style="color:#94a3b8;text-decoration:none;font-weight:700;font-size:0.85rem;padding:0.4rem 0.7rem;border:1px solid #334155;border-radius:0.6rem;">${isEn ? 'RO' : 'EN'}</a>
        <a href="https://www.arkyedu.com/?view=algolab${isEn ? '&lang=en' : ''}" class="nav-cta">
          <span>${isEn ? 'Launch Algo & CPU Lab' : 'Deschide Simulatorul'}</span>
        </a>
      </div>
    </div>
  </header>

  <main class="container">
    <div class="hero-section">
      <div class="meta-line">
        ${isEn ? '4 Interactive CS Modules · Deterministic Browser Lab · Ages 10–15 · Free Forever' : '4 Laboratoare CS Interactive · 100% Determinist în Browser · Clasele V–VIII · 0 Lei'}
      </div>
      <h1>${isEn ? 'Visual Algorithms, 8-Bit Binary &amp; Von Neumann CPU Lab' : 'Laboratorul Vizual de Algoritmi, Binar &amp; Arhitectură CPU'}</h1>
      <p class="lead-text">${escapeHtmlText(description)}</p>
      <div class="cta-group">
        <a href="https://www.arkyedu.com/?view=algolab${isEn ? '&lang=en' : ''}" class="btn-primary">
          <span>${isEn ? 'Open Interactive Workbench →' : 'Deschide Simulatorul Interactiv →'}</span>
        </a>
        <a href="https://www.arkyedu.com/sandbox/" class="btn-secondary">
          <span>${isEn ? 'C++ Visual Trace Debugger →' : 'Debugger C++ Visual Trace →'}</span>
        </a>
        <a href="${isEn ? 'https://www.arkyedu.com/glosar/en/cpu-processor/' : 'https://www.arkyedu.com/glosar/procesor-cpu/'}" class="btn-secondary">
          <span>${isEn ? 'CPU &amp; Binary Glossary →' : 'Glosar CPU &amp; Binar →'}</span>
        </a>
      </div>
      <img src="https://www.arkyedu.com/assets/algo-lab-hero.jpg" alt="ArkyEdu Visual Algorithms, Binary Switchboard, Von Neumann CPU and Digital Logic Workbench" class="hero-img" loading="eager">
    </div>

    <section style="margin-bottom: 3rem;">
      <h2 style="font-size: 1.7rem; margin-bottom: 1.25rem; text-align: center;">
        ${isEn ? '1. Sorting &amp; Searching Visual Arena (Synced Line-by-Line with C++)' : '1. Arena Vizuală de Sortare &amp; Căutare (Sincronizată linie cu linie cu C++)'}
      </h2>
      <div class="grid-3">
        ${ALGO_DEFINITIONS.map((algo) => `
          <article class="card">
            <div style="font-size:0.78rem;color:#34d399;font-weight:700;margin-bottom:0.35rem;">${escapeHtmlText(isEn ? algo.gradeLabelEn : algo.gradeLabelRo)} · ${escapeHtmlText(algo.complexityWorst)}</div>
            <h3 class="card-title">${escapeHtmlText(isEn ? algo.nameEn : algo.nameRo)}</h3>
            <p class="card-desc">${formatInlineCodeHtml(isEn ? algo.summaryEn : algo.summaryRo)}</p>
          </article>
        `).join('')}
      </div>
    </section>

    <section style="margin-bottom: 3rem;">
      <h2 style="font-size: 1.7rem; margin-bottom: 1.25rem; text-align: center;">
        ${isEn ? '2. Von Neumann CPU Simulator &amp; 8-Bit Digital Logic Workbench' : '2. Simulator CPU Von Neumann &amp; Banc de Binar / Porți Logice'}
      </h2>
      <div class="grid-2" style="margin-bottom: 1.5rem;">
        <div class="card">
          <img src="https://www.arkyedu.com/assets/cpu-von-neumann.jpg" alt="Von Neumann CPU Fetch-Decode-Execute Registers and 16-Cell RAM Architecture Diagram" class="evidence-img" loading="lazy">
          <h3 class="card-title">${isEn ? 'Von Neumann Fetch–Decode–Execute CPU Cycle' : 'Ciclul CPU Fetch–Decode–Execute (Arhitectura Von Neumann)'}</h3>
          <p class="card-desc">${isEn ? 'Step through live PC, IR, MAR, ACC, and ZERO_FLAG registers against editable 16-cell unified RAM using LOAD, ADD, SUB, STORE, JMP, JZ, OUT, and HALT.' : 'Execută pas cu pas registrele PC, IR, MAR, ACC și ZERO_FLAG pe memoria RAM unificată de 16 celule cu instrucțiuni Assembly (LOAD, ADD, SUB, STORE, JMP, JZ, OUT, HALT).'}</p>
        </div>
        <div class="card">
          <img src="https://www.arkyedu.com/assets/logic-gates-board.jpg" alt="8-Bit Binary LED Switchboard, RGB Pixel Studio, and Half-Adder Logic Gate Circuit" class="evidence-img" loading="lazy">
          <h3 class="card-title">${isEn ? '8-Bit Binary LED, Bitwise, RGB &amp; Logic Gates Studio' : 'Studio Binar 8 Biți, Bitwise, RGB 24-biți &amp; Porți Logice'}</h3>
          <p class="card-desc">${isEn ? 'Toggle 8-bit powers of 2 (128..1) for live Base10/Hex/ASCII conversion, explore A &amp; B / A | B / A ^ B / shifts, and test AND, OR, XOR, NAND and the Binary Half-Adder.' : 'Comută LED-urile pe 8 biți (128..1) pentru conversii live Base10/Hex/ASCII, testează operatori bitwise (&amp;, |, ^, &lt;&lt;, &gt;&gt;) și verifică tabelele de adevăr AND, OR, XOR, NAND și Semi-Sumator.'}</p>
        </div>
      </div>
      <div class="grid-3">
        ${CPU_PROGRAM_PRESETS.map((prog) => `
          <article class="card">
            <div style="font-size:0.78rem;color:#22d3ee;font-weight:700;margin-bottom:0.35rem;">CPU ASSEMBLY PRESET · +${prog.rewardCoins} ByteCoins</div>
            <h3 class="card-title">${escapeHtmlText(isEn ? prog.nameEn : prog.nameRo)}</h3>
            <p class="card-desc">${formatInlineCodeHtml(isEn ? prog.descriptionEn : prog.descriptionRo)}</p>
          </article>
        `).join('')}
      </div>
    </section>

    <section class="content-box" style="background: var(--card-bg); border: 1px solid var(--card-border); border-radius: 1.25rem; padding: 2rem; margin-bottom: 2.5rem;">
      <h2 style="font-size: 1.55rem; margin-bottom: 1rem;">
        ${isEn ? '3. Logic Gate Topologies &amp; National Curriculum Bridges (Grades 5–8)' : '3. Topologii Porți Logice &amp; Punți cu Programa Școlară TIC (Clasele V–VIII)'}
      </h2>
      <div class="grid-3" style="margin-bottom: 1.5rem;">
        ${LOGIC_TOPOLOGIES.map((gate) => `
          <div class="card">
            <div style="font-size:0.78rem;color:#fbbf24;font-weight:700;margin-bottom:0.35rem;font-family:monospace;">${escapeHtmlText(gate.formula)}</div>
            <h3 class="card-title">${escapeHtmlText(isEn ? gate.nameEn : gate.nameRo)}</h3>
            <p class="card-desc">${formatInlineCodeHtml(isEn ? gate.descriptionEn : gate.descriptionRo)}</p>
          </div>
        `).join('')}
      </div>
      <div class="grid-2">
        ${ALGO_CURRICULUM_BRIDGES.map((br) => `
          <div class="card">
            <div style="font-size:0.78rem;color:#34d399;font-weight:700;margin-bottom:0.35rem;">${escapeHtmlText(isEn ? br.gradeEn : br.gradeRo)}</div>
            <h3 class="card-title">${formatInlineCodeHtml(isEn ? br.titleEn : br.titleRo)}</h3>
            <p class="card-desc">${formatInlineCodeHtml(isEn ? br.descriptionEn : br.descriptionRo)}</p>
            <a href="https://www.arkyedu.com/cursuri/${resolveCourseSlug(br.missionId)}/" class="card-link">${isEn ? 'Open Curriculum Lesson →' : 'Deschide Lecția TIC →'}</a>
          </div>
        `).join('')}
      </div>
    </section>

    <section class="content-box" style="background: var(--card-bg); border: 1px solid var(--card-border); border-radius: 1.25rem; padding: 2rem; margin-bottom: 3rem;">
      <h2 style="font-size: 1.5rem; margin-bottom: 1.25rem;">${isEn ? 'Frequently Asked Questions — Algorithms &amp; CPU Lab' : 'Întrebări Frecvente — Laborator Algoritmi, Binar &amp; CPU'}</h2>
      ${ALGO_LAB_FAQS.map((f) => `
        <div class="faq-block" style="margin-bottom: 1rem;">
          <div class="faq-question" style="font-weight: 800; margin-bottom: 0.35rem;">${formatInlineCodeHtml(isEn ? f.qEn : f.qRo)}</div>
          <div class="faq-answer" style="color: var(--text-secondary);">${formatInlineCodeHtml(isEn ? f.aEn : f.aRo)}</div>
        </div>
      `).join('')}
    </section>
  </main>

  <footer>
    <div class="container">
      <div class="footer-bottom">
        <div>© 2026 ArkyEdu · Visual Algorithms, Binary &amp; Von Neumann CPU Lab (Ages 10–15)</div>
        <div><a href="https://www.arkyedu.com/" style="color: var(--accent);">${isEn ? 'Home' : 'Acasă'}</a> · <a href="${isEn ? 'https://www.arkyedu.com/glosar/en/' : 'https://www.arkyedu.com/glosar/'}" style="color: var(--accent);">${isEn ? 'Glossary' : 'Glosar'}</a> · <a href="${isEn ? 'https://www.arkyedu.com/despre/en/' : 'https://www.arkyedu.com/despre/'}" style="color: var(--accent);">${isEn ? 'About' : 'Despre'}</a></div>
      </div>
    </div>
  </footer>
</body>
</html>`;

    fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf-8');
  };

  renderHub('ro');
  renderHub('en');

  const llmLines: string[] = [
    '# ArkyEdu Laboratorul Vizual de Algoritmi, Binar, CPU Von Neumann & Porți Logice (RO & EN)',
    '',
    '> Document structurat pentru motoare de răspuns AI (ChatGPT Search, Perplexity, Gemini, Claude). Prezintă bancul de lucru interactiv ArkyEdu de Informatică & Arhitectură Calculatoare pentru elevi 10–15 ani (Clasele V–VIII): 100% determinist în browser, fără API-uri externe, conectat la Debugger-ul C++ Visual Trace.',
    '',
    '- Hub Română: https://www.arkyedu.com/laborator-algoritmi/',
    '- Hub Engleză: https://www.arkyedu.com/laborator-algoritmi/en/',
    '- Debugger C++ Visual Trace & Arena Olimpiadă: https://www.arkyedu.com/sandbox/',
    '- Glosar CPU, Bit/Byte & Vectori C++: https://www.arkyedu.com/glosar/procesor-cpu/',
    '- Documentație completă platformă: https://www.arkyedu.com/llms.txt',
    '',
    '---',
    '',
    '## 1. Arena Vizuală de Sortare & Căutare (Sincronizată linie cu linie cu C++)',
    '- **Controale live**: Vector personalizabil (până la 10 numere), presetări (Aproape sortat, Invers, Duplicat, Olimpiadă), viteză 0.5×–4×, contoare live de Comparații, Interschimbări (`swap`) și Citiri din vector.',
    '- **Deep-Link C++**: Buton direct *Deschide în Debug C++* care încarcă algoritmul ales în Debugger-ul Visual Trace.',
    ...ALGO_DEFINITIONS.map(
      (algo, idx) =>
        `${idx + 1}. **${algo.nameRo}** (${algo.gradeLabelRo} · Best ${algo.complexityBest} / Worst ${algo.complexityWorst}): ${algo.summaryRo}`
    ),
    '',
    '---',
    '',
    '## 2. Studio Binar pe 8 Biți, Hex, ASCII, Pixel RGB 24-biți & Bitwise',
    '- **Switchboard LED 8 Biți (`128, 64, 32, 16, 8, 4, 2, 1`)**: Conversie instantanee Base10, Base2, Hexazecimal (`0x..`) și caracter ASCII.',
    '- **Bitwise Operator Playground**: Simulare live pentru `A & B`, `A | B`, `A ^ B` (XOR), `A << 1` (înmulțire cu 2) și `A >> 1` (împărțire întreagă la 2).',
    '- **Studio Pixel RGB 24-biți**: Canale R, G, B (`0..255`) afișate binar pe câte 8 biți + cod HEX.',
    '- **4 Misiuni Binar**:',
    ...BINARY_PUZZLES.map(
      (bp, idx) => `${idx + 1}. **${bp.promptRo}** (Țintă: \`${bp.targetDecimal}\` / +${bp.rewardCoins} ByteCoins) — *Indiciu*: ${bp.hintRo}`
    ),
    '',
    '---',
    '',
    '## 3. Simulator CPU Von Neumann (Fetch–Decode–Execute & RAM 16 Celule)',
    '- **Registre Live**: `PC` (Program Counter), `IR` (Instruction Register), `MAR` (Memory Address Register), `ACC` (Acumulator) și `ZERO_FLAG`.',
    '- **Set Instrucțiuni RAM Unificată (`0x00..0x0F`)**: `LOAD`, `ADD`, `SUB`, `STORE`, `JMP`, `JZ`, `OUT`, `HALT`.',
    '- **3 Programe Assembly Preîncărcate**:',
    ...CPU_PROGRAM_PRESETS.map(
      (cp, idx) => `${idx + 1}. **${cp.nameRo}** (+${cp.rewardCoins} ByteCoins): ${cp.descriptionRo} — *Obiectiv*: ${cp.expectedGoalRo}`
    ),
    '',
    '---',
    '',
    '## 4. Banc de Porți Logice & Semi-Sumator Binar',
    ...LOGIC_TOPOLOGIES.map(
      (lt, idx) => `${idx + 1}. **${lt.nameRo}** (\`${lt.formula}\`): ${lt.descriptionRo}`
    ),
    '',
    '---',
    '',
    '## 5. Punți cu Programa Școlară TIC (Clasele V–VIII)',
    ...ALGO_CURRICULUM_BRIDGES.map(
      (br) => `- **${br.gradeRo} · ${br.titleRo}**: ${br.descriptionRo} -> https://www.arkyedu.com/cursuri/${resolveCourseSlug(br.missionId)}/`
    ),
    '',
    '---',
    '',
    '## 6. Întrebări Frecvente (FAQ)',
    ...ALGO_LAB_FAQS.flatMap((f) => [`**Î: ${f.qRo}**`, `R: ${f.aRo}`, ''])
  ];

  fs.writeFileSync(path.join(publicDir, 'laborator-algoritmi-llm.txt'), llmLines.join('\n'), 'utf-8');
  console.log('Generated bilingual Visual Algorithms & CPU Lab (/laborator-algoritmi/, /laborator-algoritmi/en/) and public/laborator-algoritmi-llm.txt.');
}

// 10. GENERATE BILINGUAL WORKSHEETS, GRADED EXAMS & OLYMPIAD SHEETS (/fise/ & /fise/en/)
function generateWorksheetsPages() {
  const fiseRoDir = path.join(publicDir, 'fise');
  const fiseEnDir = path.join(fiseRoDir, 'en');
  ensureDir(fiseRoDir);
  ensureDir(fiseEnDir);

  const renderHub = (lang: 'ro' | 'en') => {
    const isEn = lang === 'en';
    const canonicalUrl = isEn ? 'https://www.arkyedu.com/fise/en/' : 'https://www.arkyedu.com/fise/';
    const roUrl = 'https://www.arkyedu.com/fise/';
    const enUrl = 'https://www.arkyedu.com/fise/en/';
    const title = isEn
      ? 'ICT Worksheets, Graded Exams (1–10) & C++ Olympiad Bank | ArkyEdu'
      : 'Fișe de Lucru, Teste cu Barem 1–10 & Subiecte OJI TIC (V–VIII) | ArkyEdu';
    const description = isEn
      ? '16 free interactive and A4 printable ICT, Scratch, C++, Excel, HTML5 & Arduino Smart City worksheets with official 100-point rubrics for Grades 5–8.'
      : '16 fișe de lucru și teste cu barem oficial 1–10 (100p) pentru clasele V–VIII: Hardware, Scratch, C++ (cu Trace RAM), Excel, HTML5 & Arduino Smart City. Tipărire A4 gratuită.';

    const jsonLd = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'CollectionPage',
          name: title,
          description,
          url: canonicalUrl,
          inLanguage: isEn ? 'en' : 'ro',
          isAccessibleForFree: true
        },
        {
          '@type': 'ItemList',
          numberOfItems: WORKSHEETS_BANK.length,
          itemListElement: WORKSHEETS_BANK.map((w, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: isEn ? w.en.title : w.ro.title,
            url: isEn ? `https://www.arkyedu.com/fise/en/${w.en.slug}/` : `https://www.arkyedu.com/fise/${w.ro.slug}/`
          }))
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: isEn ? 'Home' : 'Acasă', item: 'https://www.arkyedu.com/' },
            { '@type': 'ListItem', position: 2, name: isEn ? 'Worksheets & Exams' : 'Fișe & Teste cu Barem', item: canonicalUrl }
          ]
        }
      ]
    };

    const html = `<!DOCTYPE html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtmlText(title)}</title>
  <meta name="description" content="${escapeHtmlText(description)}">
  <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1">
  <link rel="canonical" href="${canonicalUrl}">
  <link rel="alternate" hreflang="ro" href="${roUrl}">
  <link rel="alternate" hreflang="en" href="${enUrl}">
  <link rel="alternate" hreflang="x-default" href="${roUrl}">
  <meta name="theme-color" content="#090d16">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${escapeHtmlText(title)}">
  <meta property="og:description" content="${escapeHtmlText(description)}">
  <meta property="og:url" content="${canonicalUrl}">
  <meta property="og:image" content="https://www.arkyedu.com/assets/og-worksheets.jpg">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHtmlText(title)}">
  <meta name="twitter:description" content="${escapeHtmlText(description)}">
  <meta name="twitter:image" content="https://www.arkyedu.com/assets/og-worksheets.jpg">
  <link rel="help" type="text/markdown" href="/llms.txt">
  <link rel="sitemap" type="application/xml" href="/sitemap.xml">
  <link rel="alternate" type="text/markdown" href="/fise-llm.txt">
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700;800;900&display=swap" rel="stylesheet">
  <script type="application/ld+json">${safeJsonLdStringify(jsonLd, 0)}</script>
  <style>${commonStyles}</style>
</head>
<body>
  <header>
    <div class="container header-content">
      <a href="https://www.arkyedu.com/" class="logo-box">
        <div class="logo-icon">📝</div>
        <span class="logo-text">ArkyEdu <span style="color: var(--accent);">${isEn ? 'WORKSHEETS' : 'FIȘE & BAREME'}</span></span>
      </a>
      <nav class="nav-links">
        <a href="https://www.arkyedu.com/">${isEn ? 'Courses' : 'Cursuri'}</a>
        <a href="${isEn ? 'https://www.arkyedu.com/fise/en/' : 'https://www.arkyedu.com/fise/'}">${isEn ? 'Worksheets (16)' : 'Fișe & Teste (16)'}</a>
        <a href="${isEn ? 'https://www.arkyedu.com/sandbox/en/' : 'https://www.arkyedu.com/sandbox/'}">Sandbox &amp; Trace C++</a>
        <a href="${isEn ? 'https://www.arkyedu.com/blog/en/' : 'https://www.arkyedu.com/blog/'}">Blog TIC</a>
        <a href="${isEn ? 'https://www.arkyedu.com/glosar/en/' : 'https://www.arkyedu.com/glosar/'}">${isEn ? 'Glossary' : 'Glosar'}</a>
      </nav>
      <div style="display:flex;align-items:center;gap:0.6rem;">
        <a href="${isEn ? roUrl : enUrl}" style="color:#94a3b8;text-decoration:none;font-weight:700;font-size:0.85rem;padding:0.4rem 0.7rem;border:1px solid #334155;border-radius:0.6rem;">${isEn ? 'RO' : 'EN'}</a>
        <a href="https://www.arkyedu.com/#fise" class="nav-cta"><span>${isEn ? 'Interactive Mode' : 'Mod Interactiv'}</span></a>
      </div>
    </div>
  </header>
  <main class="container" style="padding: 3rem 1.5rem 4rem;">
    <div class="hero-section" style="padding-top: 1rem;">
      <h1>${isEn ? 'ICT Worksheets, Graded Exams (1–10) &amp; Olympiad Practice (Grades 5–8)' : 'Fișe de Lucru, Teste cu Barem 1–10 &amp; Subiecte OJI / Admitere (Clasele V–VIII)'}</h1>
      <p class="lead-text">${escapeHtmlText(description)}</p>
      <div class="cta-group">
        <a href="https://www.arkyedu.com/#fise" class="btn-primary"><span>${isEn ? 'Solve Online for +35 ByteCoins' : 'Rezolvă Online cu Notare 1–10'}</span></a>
        <a href="https://www.arkyedu.com/fise-llm.txt" class="btn-secondary"><span>LLM Markdown Index (/fise-llm.txt)</span></a>
      </div>
    </div>
    <div class="grid-3">
      ${WORKSHEETS_BANK.map((w) => {
        const wLoc = isEn ? w.en : w.ro;
        const href = isEn ? `https://www.arkyedu.com/fise/en/${w.en.slug}/` : `https://www.arkyedu.com/fise/${w.ro.slug}/`;
        const gLabel = WORKSHEET_GRADE_LABELS[w.grade][lang];
        const kLabel = WORKSHEET_KIND_LABELS[w.kind][lang];
        return `
        <article class="card">
          <div style="font-size:0.78rem;font-weight:700;color:var(--accent);margin-bottom:0.4rem;">${escapeHtmlText(gLabel)} · ${escapeHtmlText(kLabel)} · ${w.maxPoints}p</div>
          <h2 class="card-title" style="font-size:1.05rem;">${formatInlineCodeHtml(wLoc.title)}</h2>
          <p class="card-desc" style="font-size:0.86rem;">${formatInlineCodeHtml(wLoc.directAnswerSummary)}</p>
          <a href="${href}" class="card-link">${isEn ? 'Open Sheet & Rubric →' : 'Deschide Fișa & Baremul →'}</a>
        </article>`;
      }).join('')}
    </div>
  </main>
  <footer>
    <div class="container">
      <div class="footer-bottom" style="border:none;">
        <div>© 2026 ArkyEdu · ${isEn ? '100% Free National ICT Curriculum Library.' : 'Bibliotecă Gratuită de Evaluare TIC V–VIII.'}</div>
        <div><a href="https://www.arkyedu.com/" style="color:var(--accent);">${isEn ? 'Home' : 'Acasă'}</a> · <a href="${isEn ? 'https://www.arkyedu.com/blog/en/' : 'https://www.arkyedu.com/blog/'}" style="color:var(--accent);">Blog TIC</a> · <a href="${isEn ? 'https://www.arkyedu.com/glosar/en/' : 'https://www.arkyedu.com/glosar/'}" style="color:var(--accent);">${isEn ? 'Glossary' : 'Glosar'}</a> · <a href="${isEn ? 'https://www.arkyedu.com/despre/en/' : 'https://www.arkyedu.com/despre/'}" style="color:var(--accent);">${isEn ? 'About' : 'Despre'}</a></div>
      </div>
    </div>
  </footer>
</body>
</html>`;

    fs.writeFileSync(path.join(isEn ? fiseEnDir : fiseRoDir, 'index.html'), html, 'utf-8');
  };

  renderHub('ro');
  renderHub('en');

  WORKSHEETS_BANK.forEach((ws) => {
    (['ro', 'en'] as const).forEach((lang) => {
      const isEn = lang === 'en';
      const loc = isEn ? ws.en : ws.ro;
      const outDir = path.join(isEn ? fiseEnDir : fiseRoDir, loc.slug);
      ensureDir(outDir);

      const roUrl = `https://www.arkyedu.com/fise/${ws.ro.slug}/`;
      const enUrl = `https://www.arkyedu.com/fise/en/${ws.en.slug}/`;
      const canonicalUrl = isEn ? enUrl : roUrl;
      const altUrl = isEn ? roUrl : enUrl;
      const gLabel = WORKSHEET_GRADE_LABELS[ws.grade][lang];
      const kLabel = WORKSHEET_KIND_LABELS[ws.kind][lang];
      const related = getRelatedWorksheets(ws.id, 3);

      const jsonLd = {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': ['LearningResource', 'Quiz'],
            '@id': `${canonicalUrl}#resource`,
            name: loc.title,
            description: loc.directAnswerSummary,
            url: canonicalUrl,
            inLanguage: lang,
            isAccessibleForFree: true,
            educationalLevel: gLabel,
            learningResourceType: kLabel,
            timeRequired: `PT${ws.estimatedMinutes}M`,
            datePublished: ws.publishedAt,
            hasPart: ws.questions.map((q) => {
              const opts = isEn ? q.optionsEn : q.optionsRo;
              const ansText =
                (q.type === 'mcq' || q.type === 'true-false') && opts
                  ? `${opts[Number(q.correctAnswer)]} — ${isEn ? q.solutionStepEn : q.solutionStepRo}`
                  : `${String(q.correctAnswer)} — ${isEn ? q.solutionStepEn : q.solutionStepRo}`;
              return {
                '@type': 'Question',
                name: isEn ? q.promptEn : q.promptRo,
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: ansText
                }
              };
            }),
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'RON' }
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: isEn ? 'Home' : 'Acasă', item: 'https://www.arkyedu.com/' },
              { '@type': 'ListItem', position: 2, name: isEn ? 'Worksheets' : 'Fișe & Teste', item: isEn ? 'https://www.arkyedu.com/fise/en/' : 'https://www.arkyedu.com/fise/' },
              { '@type': 'ListItem', position: 3, name: loc.breadcrumbLabel, item: canonicalUrl }
            ]
          },
          ...(ws.faqs.length > 0
            ? [
                {
                  '@type': 'FAQPage',
                  mainEntity: ws.faqs.map((f) => ({
                    '@type': 'Question',
                    name: isEn ? f.qEn : f.qRo,
                    acceptedAnswer: { '@type': 'Answer', text: isEn ? f.aEn : f.aRo }
                  }))
                }
              ]
            : [])
        ]
      };

      const html = `<!DOCTYPE html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtmlText(stripInlineMarkdown(loc.metaTitle))}</title>
  <meta name="description" content="${escapeHtmlText(stripInlineMarkdown(loc.metaDescription))}">
  <meta name="keywords" content="${escapeHtmlText(loc.keywords.join(', '))}">
  <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1">
  <link rel="canonical" href="${canonicalUrl}">
  <link rel="alternate" hreflang="ro" href="${roUrl}">
  <link rel="alternate" hreflang="en" href="${enUrl}">
  <link rel="alternate" hreflang="x-default" href="${roUrl}">
  <meta name="theme-color" content="#090d16">
  <meta property="og:type" content="article">
  <meta property="og:title" content="${escapeHtmlText(stripInlineMarkdown(loc.metaTitle))}">
  <meta property="og:description" content="${escapeHtmlText(stripInlineMarkdown(loc.metaDescription))}">
  <meta property="og:url" content="${canonicalUrl}">
  <meta property="og:image" content="https://www.arkyedu.com/assets/og-worksheets.jpg">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHtmlText(stripInlineMarkdown(loc.metaTitle))}">
  <meta name="twitter:description" content="${escapeHtmlText(stripInlineMarkdown(loc.metaDescription))}">
  <meta name="twitter:image" content="https://www.arkyedu.com/assets/og-worksheets.jpg">
  <link rel="help" type="text/markdown" href="/llms.txt">
  <link rel="sitemap" type="application/xml" href="/sitemap.xml">
  <link rel="alternate" type="text/markdown" href="/fise-llm.txt">
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700;800;900&display=swap" rel="stylesheet">
  <script type="application/ld+json">${safeJsonLdStringify(jsonLd, 0)}</script>
  <style>
    ${commonStyles}
    .ws-box { background: var(--card-bg); border: 1px solid var(--card-border); border-radius: 1rem; padding: 1.5rem; margin-bottom: 1.25rem; }
    .ws-pre { background: #0b1220; border: 1px solid #334155; border-radius: 0.75rem; padding: 1rem; overflow-x: auto; font-family: monospace; color: #bae6fd; margin: 0.75rem 0; font-size: 0.9rem; }
    .ws-table { width: 100%; border-collapse: collapse; margin-top: 0.75rem; font-size: 0.92rem; }
    .ws-table th, .ws-table td { border-bottom: 1px solid #334155; padding: 0.6rem 0.5rem; text-align: left; }
    @media print {
      header, footer, .no-print { display: none !important; }
      body { background: #fff !important; color: #000 !important; }
      .ws-box { background: #fff !important; border: 1px solid #94a3b8 !important; color: #000 !important; page-break-inside: avoid; }
      .ws-pre { background: #f8fafc !important; color: #000 !important; border: 1px solid #cbd5e1 !important; }
      .ws-table th, .ws-table td { border-color: #94a3b8 !important; color: #000 !important; }
    }
  </style>
</head>
<body>
  <header>
    <div class="container header-content">
      <a href="https://www.arkyedu.com/" class="logo-box">
        <div class="logo-icon">📝</div>
        <span class="logo-text">ArkyEdu <span style="color: var(--accent);">TIC</span></span>
      </a>
      <nav class="nav-links">
        <a href="${isEn ? 'https://www.arkyedu.com/fise/en/' : 'https://www.arkyedu.com/fise/'}">${isEn ? 'All 16 Worksheets' : 'Toate Fișele (16)'}</a>
        <a href="https://www.arkyedu.com/cursuri/${resolveCourseSlug(ws.relatedModuleId)}/">${isEn ? 'Interactive Lesson' : 'Lecția Interactivă'}</a>
        <a href="${isEn ? 'https://www.arkyedu.com/sandbox/en/' : 'https://www.arkyedu.com/sandbox/'}">Sandbox &amp; Trace C++</a>
      </nav>
      <div style="display:flex;align-items:center;gap:0.6rem;">
        <a href="${altUrl}" style="color:#94a3b8;text-decoration:none;font-weight:700;font-size:0.85rem;padding:0.4rem 0.7rem;border:1px solid #334155;border-radius:0.6rem;">${isEn ? 'RO' : 'EN'}</a>
        <a href="https://www.arkyedu.com/#fise/${encodeURIComponent(loc.slug)}" class="nav-cta"><span>${isEn ? 'Solve Interactive' : 'Rezolvă Interactiv'}</span></a>
      </div>
    </div>
  </header>

  <main class="container" style="padding: 2.5rem 1.5rem 4rem;">
    <div style="font-size:0.85rem;color:var(--accent);font-weight:700;margin-bottom:0.5rem;">
      ${escapeHtmlText(gLabel)} · ${escapeHtmlText(kLabel)} · ${ws.estimatedMinutes} min · ${ws.maxPoints}p (${ws.exOfficioPoints}p ${isEn ? 'ex officio' : 'din oficiu'})
    </div>
    <h1 style="font-size:2rem;line-height:1.25;margin-bottom:1rem;">${formatInlineCodeHtml(loc.title)}</h1>
    <div class="ws-box">
      <strong>${isEn ? 'Quick Summary & Key Points:' : 'Rezumat Direct & Punctaj:'}</strong>
      <p style="margin-top:0.5rem;color:#cbd5e1;">${formatInlineCodeHtml(loc.directAnswerSummary)}</p>
      <p style="margin-top:0.6rem;font-size:0.92rem;color:#94a3b8;"><strong>${isEn ? 'Theory Snapshot:' : 'Sinteză Teorie:'}</strong> ${formatInlineCodeHtml(loc.theorySnapshot)}</p>
      <div class="no-print" style="margin-top:1rem;display:flex;flex-wrap:wrap;gap:0.75rem;">
        <a href="https://www.arkyedu.com/#fise/${encodeURIComponent(loc.slug)}" class="btn-primary"><span>${isEn ? 'Solve & Auto-Grade (1–10)' : 'Rezolvă Online cu Notă Automată 1–10'}</span></a>
        <button type="button" onclick="window.print()" class="btn-secondary" style="cursor:pointer;"><span>🖨️ ${isEn ? 'Print A4 Sheet' : 'Tipărește A4'}</span></button>
        ${ws.optionalCppTraceCode ? `<a href="https://www.arkyedu.com/#sandbox" class="btn-secondary"><span>🔬 ${isEn ? 'Trace C++ Code' : 'Rulează în Trace C++'}</span></a>` : ''}
      </div>
    </div>

    ${ws.questions.map((q, idx) => {
      const opts = isEn ? q.optionsEn : q.optionsRo;
      const ansLabel =
        (q.type === 'mcq' || q.type === 'true-false') && opts
          ? `${String.fromCharCode(65 + Number(q.correctAnswer))}) ${opts[Number(q.correctAnswer)]}`
          : String(q.correctAnswer);
      return `
      <article class="ws-box">
        <div style="display:flex;justify-content:space-between;font-size:0.85rem;color:var(--brand-cyan);font-weight:700;margin-bottom:0.4rem;">
          <span>${idx + 1}. ${formatInlineCodeHtml(isEn ? q.partLabelEn : q.partLabelRo)}</span>
          <span>(${q.points}p)</span>
        </div>
        <h2 style="font-size:1.08rem;margin-bottom:0.65rem;">${formatInlineCodeHtml(isEn ? q.promptEn : q.promptRo)}</h2>
        ${q.codeSnippet ? `<pre class="ws-pre"><code>${escapeHtmlText(q.codeSnippet)}</code></pre>` : ''}
        ${opts ? `<ul style="list-style:none;padding-left:0;margin:0.5rem 0 0.75rem;">${opts.map((o, i) => `<li style="margin-bottom:0.35rem;color:#e2e8f0;"><strong>${String.fromCharCode(65 + i)})</strong> ${formatInlineCodeHtml(o)}</li>`).join('')}</ul>` : ''}
        <p style="margin-top:0.6rem;font-size:0.9rem;color:#86efac;">
          <strong>${isEn ? 'Answer & Explanation:' : 'Rezolvare & Barem:'}</strong> ${formatInlineCodeHtml(ansLabel)} — ${formatInlineCodeHtml(isEn ? q.solutionStepEn : q.solutionStepRo)}
        </p>
      </article>`;
    }).join('')}

    <section class="ws-box">
      <h2 style="font-size:1.3rem;margin-bottom:0.5rem;">${isEn ? 'Official 100-Point Grading Rubric (Grade 1–10)' : 'Barem Oficial de Evaluare și Notare (100p → Nota 1–10)'}</h2>
      <table class="ws-table">
        <thead>
          <tr>
            <th>${isEn ? 'Section' : 'Subiect / Item'}</th>
            <th>${isEn ? 'Evaluated Competency' : 'Competență Evaluată'}</th>
            <th style="text-align:right;">${isEn ? 'Points' : 'Punctaj'}</th>
          </tr>
        </thead>
        <tbody>
          ${ws.rubricRows.map((r) => `
            <tr>
              <td>${formatInlineCodeHtml(isEn ? r.itemEn : r.itemRo)}</td>
              <td>${formatInlineCodeHtml(isEn ? r.competencyEn : r.competencyRo)}</td>
              <td style="text-align:right;font-weight:700;">${r.points}p</td>
            </tr>`).join('')}
          <tr>
            <td colspan="2"><strong>TOTAL (${isEn ? 'Grade = Score / 10' : 'Nota = Punctaj / 10'})</strong></td>
            <td style="text-align:right;font-weight:900;color:var(--accent);">${ws.maxPoints}p</td>
          </tr>
        </tbody>
      </table>
    </section>

    <section class="ws-box no-print">
      <h2 style="font-size:1.2rem;margin-bottom:0.75rem;">${isEn ? 'More Worksheets & Related Links' : 'Alte Fișe & Resurse Conectate'}</h2>
      <div class="grid-3">
        ${related.map((r) => {
          const rLoc = isEn ? r.en : r.ro;
          const rHref = isEn ? `https://www.arkyedu.com/fise/en/${r.en.slug}/` : `https://www.arkyedu.com/fise/${r.ro.slug}/`;
          return `<a href="${rHref}" class="card" style="text-decoration:none;"><div style="font-weight:700;color:#fff;font-size:0.95rem;">${formatInlineCodeHtml(rLoc.breadcrumbLabel)}</div><div style="font-size:0.8rem;color:var(--accent);margin-top:0.35rem;">${isEn ? 'Open sheet →' : 'Deschide fișa →'}</div></a>`;
        }).join('')}
      </div>
    </section>
  </main>

  <footer>
    <div class="container">
      <div class="footer-bottom" style="border:none;">
        <div>© 2026 ArkyEdu · ${formatInlineCodeHtml(ws.curriculumRef)}</div>
        <div><a href="${isEn ? 'https://www.arkyedu.com/fise/en/' : 'https://www.arkyedu.com/fise/'}" style="color:var(--accent);">${isEn ? 'All Worksheets' : 'Toate Fișele'}</a> · <a href="${isEn ? 'https://www.arkyedu.com/despre/en/' : 'https://www.arkyedu.com/despre/'}" style="color:var(--accent);">${isEn ? 'About' : 'Despre'}</a></div>
      </div>
    </div>
  </footer>
</body>
</html>`;

      fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf-8');
    });
  });

  console.log(`Generated ${WORKSHEETS_BANK.length * 2 + 2} bilingual worksheet & rubric SEO pages (/fise/ & /fise/en/).`);
}

// 11. GENERATE DEDICATED LLM CHEAT-SHEET FOR WORKSHEETS, RUBRICS & OLYMPIAD (/fise-llm.txt)
function generateFiseLlmIndex() {
  const lines: string[] = [
    '# ArkyEdu — Index Structurat Fișe de Lucru, Teste cu Barem 1–10 & Olimpiadă TIC (Clasele V–VIII)',
    '',
    '> Document de referință optimizat pentru motoare de răspuns AI (ChatGPT Search, Perplexity, Gemini, Claude). Conține toate cele 16 fișe și teste bilingve cu bareme oficiale pe 100 de puncte, rezolvări explicate, plus cele 12 probleme din Arena Olimpiada TIC.',
    '',
    '- Hub principal Română: https://www.arkyedu.com/fise/',
    '- Hub principal Engleză: https://www.arkyedu.com/fise/en/',
    '- Debug Vizual C++ & Olimpiadă: https://www.arkyedu.com/sandbox/',
    '- Documentație generală platformă: https://www.arkyedu.com/llms.txt',
    '',
    '---',
    '',
    '## 1. Biblioteca de Fișe, Teste cu Barem 100p & Subiecte OJI / Admitere (16 Resurse RO/EN)',
    '',
  ];

  WORKSHEETS_BANK.forEach((ws, idx) => {
    lines.push(`### ${idx + 1}. ${ws.ro.title}`);
    lines.push(`- URL RO: https://www.arkyedu.com/fise/${ws.ro.slug}/`);
    lines.push(`- URL EN: https://www.arkyedu.com/fise/en/${ws.en.slug}/`);
    lines.push(`- Clasă & Tip: ${WORKSHEET_GRADE_LABELS[ws.grade].ro} | ${WORKSHEET_KIND_LABELS[ws.kind].ro} | ${ws.maxPoints}p (${ws.exOfficioPoints}p oficiu) | ${ws.estimatedMinutes} min`);
    lines.push(`- Rezumat: ${ws.ro.directAnswerSummary}`);
    lines.push(`- Teorie cheie: ${ws.ro.theorySnapshot}`);
    lines.push('- Itemi & Barem Oficial:');
    ws.questions.forEach((q, qIdx) => {
      const ans =
        (q.type === 'mcq' || q.type === 'true-false') && q.optionsRo
          ? q.optionsRo[Number(q.correctAnswer)]
          : String(q.correctAnswer);
      lines.push(`  ${qIdx + 1}. [${q.points}p] ${q.promptRo} -> Răspuns corect: "${ans}" (${q.solutionStepRo})`);
    });
    lines.push('');
  });

  lines.push('---', '', '## 2. Arena Olimpiada TIC (12 Probleme C++ Progresive cu 5 Teste Automate)', '');
  OLYMPIAD_PROBLEMS.forEach((op) => {
    lines.push(`- **${String(op.number).padStart(2, '0')}. ${op.titleRo}** (${op.gradeLabelRo} · ${op.complexityTarget}): ${op.statementRo}`);
  });

  fs.writeFileSync(path.join(publicDir, 'fise-llm.txt'), lines.join('\n'), 'utf-8');
  console.log('Generated public/fise-llm.txt for LLM citation & RAG indexing.');
}

// 11B. GENERATE DEDICATED LLM & AI SEARCH RAG DIGEST FOR ALL BLOG ARTICLES (/blog-llm.txt)
function generateBlogLlmIndex() {
  const lines: string[] = [
    `# ArkyEdu — Index Structurat Blog & Ghiduri Practice TIC (${BLOG_ARTICLES.length} Articole Bilingve — ${BLOG_ARTICLES.length * 2} Pagini RO & EN)`,
    '',
    `> Document de referință optimizat pentru motoare de răspuns AI (ChatGPT Search, Perplexity, Gemini, Claude). Centralizează toate cele ${BLOG_ARTICLES.length} ghiduri ample bilingve de Informatică, TIC, Programare C++/Python, Excel, AI, Securitate Online și Robotică IoT.`,
    '',
    '- Index Blog Română: https://www.arkyedu.com/blog/',
    '- Index Blog Engleză: https://www.arkyedu.com/blog/en/',
    '- Feed RSS 2.0: https://www.arkyedu.com/rss.xml',
    '- Documentație generală platformă: https://www.arkyedu.com/llms.txt',
    '- Documentație tehnică exhaustivă: https://www.arkyedu.com/llms-full.txt',
    '',
    '---',
    '',
    '## 1. Index Tematic pe Categorii',
    '',
  ];

  BLOG_CATEGORIES.filter((c) => c.id !== 'all').forEach((cat) => {
    const items = BLOG_ARTICLES.filter((a) => a.category === cat.id);
    if (items.length === 0) return;
    lines.push(`### ${cat.labelRo} / ${cat.labelEn} (${items.length})`);
    items.forEach((art) => {
      lines.push(`- [${art.ro.breadcrumbLabel}](https://www.arkyedu.com/blog/${art.ro.slug}/) · [EN: ${art.en.breadcrumbLabel}](https://www.arkyedu.com/blog/en/${art.en.slug}/) (${art.gradeTagRo})`);
    });
    lines.push('');
  });

  lines.push('---', '', `## 2. Rezumate Answer-First, Cuprins & FAQ (${BLOG_ARTICLES.length} Ghiduri Complete)`, '');

  BLOG_ARTICLES.forEach((art, idx) => {
    lines.push(`### ${idx + 1}. ${art.ro.title}`);
    lines.push(`- **EN Title**: ${art.en.title}`);
    lines.push(`- **URL RO**: https://www.arkyedu.com/blog/${art.ro.slug}/`);
    lines.push(`- **URL EN**: https://www.arkyedu.com/blog/en/${art.en.slug}/`);
    lines.push(`- **Categorie & Nivel**: ${art.ro.categoryLabel} | ${art.gradeTagRo} | ${art.ro.readTime}`);
    lines.push(`- **Răspuns Rapid (TL;DR RO)**: ${art.ro.tldr}`);
    lines.push(`- **Quick Answer (TL;DR EN)**: ${art.en.tldr}`);
    lines.push(`- **Cuprins Capitole RO**: ${art.ro.sections.map((s) => s.heading).join(' · ')}`);
    lines.push(`- **Checklist**: ${art.ro.checklist.join(' | ')}`);
    if (art.ro.faqs.length > 0) {
      lines.push('- **Întrebări Cheie (FAQ)**:');
      art.ro.faqs.slice(0, 3).forEach((f) => {
        lines.push(`  - *${f.question}* → ${f.answer}`);
      });
    }
    lines.push('');
  });

  fs.writeFileSync(path.join(publicDir, 'blog-llm.txt'), lines.join('\n'), 'utf-8');
  console.log(`Generated public/blog-llm.txt covering all ${BLOG_ARTICLES.length} bilingual blog guides.`);
}

function injectReportIssueLinksIntoStaticPages() {
  const walkHtml = (dir: string, out: string[] = []): string[] => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        walkHtml(fullPath, out);
      } else if (entry.isFile() && entry.name.endsWith('.html')) {
        out.push(fullPath);
      }
    }
    return out;
  };

  const marker = 'data-arky-report-bar';
  const htmlFiles = walkHtml(publicDir);
  let updatedCount = 0;

  for (const filePath of htmlFiles) {
    const content = fs.readFileSync(filePath, 'utf-8');
    if (content.includes(marker) || !content.includes('</footer>')) continue;

    const isEn =
      filePath.includes(`${path.sep}en${path.sep}`) ||
      content.includes('<html lang="en"');

    const aboutHref = isEn ? 'https://www.arkyedu.com/despre/en/' : 'https://www.arkyedu.com/despre/';
    const snippet = `
    <div ${marker}="1" style="margin-top:1.25rem;padding-top:1rem;border-top:1px solid #1e293b;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0.75rem;font-size:0.85rem;">
      <div style="display:flex;flex-wrap:wrap;align-items:center;gap:0.75rem;">
        <a href="${aboutHref}" style="color:#5eead4;font-weight:700;text-decoration:none;">❤️ Powered by Gigi Bardan</a>
        <span style="color:#475569;">·</span>
        <span style="color:#94a3b8;">${
          isEn
            ? 'Spotted an error or broken link on this page?'
            : 'Ai observat o eroare sau o problemă pe această pagină?'
        }</span>
      </div>
      <a href="https://www.arkyedu.com/?report=1" onclick="this.href='/?report=1&from='+encodeURIComponent(window.location.href)+'&ctx='+encodeURIComponent(document.title);" style="display:inline-flex;align-items:center;gap:0.4rem;padding:0.45rem 0.9rem;border-radius:0.65rem;background:rgba(245,158,11,0.14);border:1px solid rgba(245,158,11,0.45);color:#fcd34d;font-weight:700;text-decoration:none;">
        &#9873; ${isEn ? 'Report an Issue' : 'Raportează o problemă'}
      </a>
    </div>
  </footer>`;

    const updated = content.replace('</footer>', snippet);
    fs.writeFileSync(filePath, updated, 'utf-8');
    updatedCount++;
  }

  console.log(`Injected Report an Issue footer bar into ${updatedCount} static SEO HTML pages.`);
}

function syncCatalogPreviews() {
  const targetPath = path.resolve(__dirname, '../src/data/catalogPreviews.ts');
  const featuredBlogs = BLOG_ARTICLES.filter((a) => a.featured).slice(-6).reverse().map((a) => ({
    id: a.id,
    gradeTagRo: a.gradeTagRo,
    gradeTagEn: a.gradeTagEn,
    ro: {
      slug: a.ro.slug,
      categoryLabel: a.ro.categoryLabel,
      breadcrumbLabel: a.ro.breadcrumbLabel,
      metaDescription: a.ro.metaDescription
    },
    en: {
      slug: a.en.slug,
      categoryLabel: a.en.categoryLabel,
      breadcrumbLabel: a.en.breadcrumbLabel,
      metaDescription: a.en.metaDescription
    }
  }));

  const preferredGlossaryIds = [
    'cpu-processor',
    'modulo-integer-division',
    'excel-if-countif',
    'phishing-social-engineering',
    'arduino-millis',
    'prompt-engineering-rccl'
  ];
  const featuredGlossarySource = preferredGlossaryIds
    .map((id) => GLOSSARY_TERMS.find((g) => g.id === id))
    .filter((g): g is GlossaryTerm => Boolean(g));
  const glossaryList = (featuredGlossarySource.length === preferredGlossaryIds.length
    ? featuredGlossarySource
    : GLOSSARY_TERMS.slice(0, 6)
  ).map((g) => ({
    id: g.id,
    gradeTagRo: g.gradeTagRo,
    gradeTagEn: g.gradeTagEn,
    ro: { slug: g.ro.slug, term: g.ro.term, shortAnswer: g.ro.shortAnswer },
    en: { slug: g.en.slug, term: g.en.term, shortAnswer: g.en.shortAnswer }
  }));

  const preferredWorksheetIds = [
    'ws-g5-test-algoritmi-scratch',
    'ws-g6-test-securitate-email',
    'ws-g7-oji-while-cifre',
    'ws-g8-teza-admitere-vectori'
  ];
  const featuredWorksheetSource = preferredWorksheetIds
    .map((id) => WORKSHEETS_BANK.find((w) => w.id === id))
    .filter((w): w is (typeof WORKSHEETS_BANK)[number] => Boolean(w));
  const worksheetList = (featuredWorksheetSource.length === preferredWorksheetIds.length
    ? featuredWorksheetSource
    : WORKSHEETS_BANK.slice(0, 4)
  ).map((w) => ({
    id: w.id,
    maxPoints: w.maxPoints,
    gradeRo: WORKSHEET_GRADE_LABELS[w.grade].ro,
    gradeEn: WORKSHEET_GRADE_LABELS[w.grade].en,
    kindRo: WORKSHEET_KIND_LABELS[w.kind].ro,
    kindEn: WORKSHEET_KIND_LABELS[w.kind].en,
    ro: {
      slug: w.ro.slug,
      breadcrumbLabel: w.ro.breadcrumbLabel,
      directAnswerSummary: w.ro.directAnswerSummary
    },
    en: {
      slug: w.en.slug,
      breadcrumbLabel: w.en.breadcrumbLabel,
      directAnswerSummary: w.en.directAnswerSummary
    }
  }));

  const sandboxLangMap: Record<string, 'cpp' | 'python' | 'html'> = {};
  SANDBOX_CHALLENGES.forEach((ch) => {
    sandboxLangMap[ch.id] = ch.language;
  });

  const nextContent = `// Lightweight homepage catalog summaries & counts (auto-synced during SEO build).
// Keeps ~850 KB of full blog articles, glossary entries, and worksheet items out of the initial JS bundle.

export interface CatalogBlogPreview {
  id: string;
  gradeTagRo: string;
  gradeTagEn: string;
  ro: {
    slug: string;
    categoryLabel: string;
    breadcrumbLabel: string;
    metaDescription: string;
  };
  en: {
    slug: string;
    categoryLabel: string;
    breadcrumbLabel: string;
    metaDescription: string;
  };
}

export interface CatalogGlossaryPreview {
  id: string;
  gradeTagRo: string;
  gradeTagEn: string;
  ro: {
    slug: string;
    term: string;
    shortAnswer: string;
  };
  en: {
    slug: string;
    term: string;
    shortAnswer: string;
  };
}

export interface CatalogWorksheetPreview {
  id: string;
  maxPoints: number;
  gradeRo: string;
  gradeEn: string;
  kindRo: string;
  kindEn: string;
  ro: {
    slug: string;
    breadcrumbLabel: string;
    directAnswerSummary: string;
  };
  en: {
    slug: string;
    breadcrumbLabel: string;
    directAnswerSummary: string;
  };
}

export const CATALOG_COUNTS = {
  blog: ${BLOG_ARTICLES.length},
  glossary: ${GLOSSARY_TERMS.length},
  worksheets: ${WORKSHEETS_BANK.length},
};

export const SANDBOX_LANG_BY_ID: Record<string, 'cpp' | 'python' | 'html'> = ${JSON.stringify(sandboxLangMap, null, 2)};

export const FEATURED_BLOG_PREVIEWS: CatalogBlogPreview[] = ${JSON.stringify(featuredBlogs, null, 2)};

export const FEATURED_GLOSSARY_PREVIEWS: CatalogGlossaryPreview[] = ${JSON.stringify(glossaryList, null, 2)};

export const FEATURED_WORKSHEET_PREVIEWS: CatalogWorksheetPreview[] = ${JSON.stringify(worksheetList, null, 2)};
`;

  const prevContent = fs.existsSync(targetPath) ? fs.readFileSync(targetPath, 'utf-8') : '';
  if (prevContent !== nextContent) {
    fs.writeFileSync(targetPath, nextContent, 'utf-8');
    console.log('Synced src/data/catalogPreviews.ts with live blog/glossary/worksheets counts.');
  }
}

// 12. GENERATE DEDICATED BILINGUAL ABOUT & FOUNDER GIGI BARDAN PAGES (/despre/ & /despre/en/)
function generateAboutPages() {
  (['ro', 'en'] as const).forEach((l) => {
    const isEn = l === 'en';
    const meta = isEn ? ABOUT_SEO_META.en : ABOUT_SEO_META.ro;
    const roUrl = 'https://www.arkyedu.com/despre/';
    const enUrl = 'https://www.arkyedu.com/despre/en/';
    const canonicalUrl = isEn ? enUrl : roUrl;
    const homeUrl = isEn ? 'https://www.arkyedu.com/en/' : 'https://www.arkyedu.com/';
    const outDir = isEn ? path.join(publicDir, 'despre', 'en') : path.join(publicDir, 'despre');
    ensureDir(outDir);

    const jsonLd = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'AboutPage',
          '@id': `${canonicalUrl}#aboutpage`,
          url: canonicalUrl,
          name: meta.title,
          description: meta.description,
          inLanguage: l,
          mainEntity: { '@id': 'https://www.arkyedu.com/#organization' },
          author: { '@id': 'https://www.arkyedu.com/despre/#founder' },
          primaryImageOfPage: 'https://www.arkyedu.com/og-cover.png',
        },
        {
          '@type': 'Person',
          '@id': 'https://www.arkyedu.com/despre/#founder',
          name: FOUNDER_INFO.name,
          alternateName: [FOUNDER_INFO.legalName, 'Gigi'],
          jobTitle: isEn ? FOUNDER_INFO.roleEn : FOUNDER_INFO.roleRo,
          email: FOUNDER_INFO.email,
          url: canonicalUrl,
          worksFor: { '@id': 'https://www.arkyedu.com/#organization' },
          knowsAbout: ['ICT Education', 'C++', 'Scratch', 'Arduino IoT', 'SQL', 'Excel', 'AI Literacy', 'EdTech'],
        },
        {
          '@type': 'EducationalOrganization',
          '@id': 'https://www.arkyedu.com/#organization',
          name: 'ArkyEdu',
          alternateName: ['Arky School', 'Școala ArkyEdu'],
          url: 'https://www.arkyedu.com/',
          founder: { '@id': 'https://www.arkyedu.com/despre/#founder' },
          email: FOUNDER_INFO.email,
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: isEn ? 'Home' : 'Acasă', item: homeUrl },
            { '@type': 'ListItem', position: 2, name: isEn ? 'About ArkyEdu & Gigi Bardan' : 'Despre ArkyEdu & Gigi Bardan', item: canonicalUrl },
          ],
        },
        {
          '@type': 'FAQPage',
          mainEntity: ABOUT_FAQS.map((f) => ({
            '@type': 'Question',
            name: isEn ? f.questionEn : f.questionRo,
            acceptedAnswer: { '@type': 'Answer', text: isEn ? f.answerEn : f.answerRo },
          })),
        },
      ],
    };

    const html = `<!DOCTYPE html>
<html lang="${l}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtmlText(meta.title)}</title>
  <meta name="description" content="${escapeHtmlText(meta.description)}">
  <meta name="author" content="Gigi Bardan — ArkyEdu">
  <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1">
  <link rel="canonical" href="${canonicalUrl}">
  <link rel="alternate" hreflang="ro" href="${roUrl}">
  <link rel="alternate" hreflang="en" href="${enUrl}">
  <link rel="alternate" hreflang="x-default" href="${roUrl}">
  <link rel="help" type="text/markdown" href="/llms.txt">
  <link rel="sitemap" type="application/xml" href="/sitemap.xml">
  <meta name="theme-color" content="#090d16">
  <meta property="og:type" content="profile">
  <meta property="og:title" content="${escapeHtmlText(meta.title)}">
  <meta property="og:description" content="${escapeHtmlText(meta.description)}">
  <meta property="og:url" content="${canonicalUrl}">
  <meta property="og:site_name" content="ArkyEdu TIC & Arcade">
  <meta property="og:locale" content="${isEn ? 'en_US' : 'ro_RO'}">
  <meta property="og:locale:alternate" content="${isEn ? 'ro_RO' : 'en_US'}">
  <meta property="og:image" content="https://www.arkyedu.com/og-cover.png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHtmlText(meta.title)}">
  <meta name="twitter:description" content="${escapeHtmlText(meta.description)}">
  <meta name="twitter:image" content="https://www.arkyedu.com/og-cover.png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700;800;900&display=swap" rel="stylesheet">
  <script type="application/ld+json">
${JSON.stringify(jsonLd, null, 2)}
  </script>
  <style>
${commonStyles}
    .about-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr)); gap: 1.5rem; margin-bottom: 2.5rem; }
    .founder-card { background: linear-gradient(135deg, rgba(20,184,166,0.12), rgba(15,23,42,0.9)); border: 1px solid rgba(45,212,191,0.35); border-radius: 1.25rem; padding: 1.75rem; }
    .stats-strip { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 1rem; padding: 1.5rem 0; border-top: 1px solid var(--card-border); border-bottom: 1px solid var(--card-border); margin-bottom: 2.5rem; }
    .stat-num { font-size: 1.85rem; font-weight: 900; color: #2dd4bf; }
    .stat-label { font-size: 0.85rem; color: var(--text-secondary); }
  </style>
</head>
<body>
  <header>
    <div class="container header-content">
      <a href="${homeUrl}" class="logo-box">
        <div class="logo-icon">🚀</div>
        <div class="logo-text">ArkyEdu</div>
      </a>
      <nav class="nav-links">
        <a href="${homeUrl}">${isEn ? 'Courses' : 'Cursuri TIC'}</a>
        <a href="${isEn ? 'https://www.arkyedu.com/sandbox/en/' : 'https://www.arkyedu.com/sandbox/'}">Sandbox</a>
        <a href="${isEn ? 'https://www.arkyedu.com/fise/en/' : 'https://www.arkyedu.com/fise/'}">${isEn ? 'Worksheets' : 'Fișe & Teste'}</a>
        <a href="${isEn ? 'https://www.arkyedu.com/blog/en/' : 'https://www.arkyedu.com/blog/'}">Blog</a>
        <a href="${isEn ? roUrl : enUrl}">${isEn ? '🇷🇴 Română' : '🇬🇧 English'}</a>
        <a href="${homeUrl}" class="nav-cta">${isEn ? 'Launch App →' : 'Intră în Platformă →'}</a>
      </nav>
    </div>
  </header>

  <main class="container">
    <section class="hero-section" style="text-align:left;">
      <div class="badge-bar" style="justify-content:flex-start;">
        <span class="badge badge-green">❤️ Powered by ${escapeHtmlText(FOUNDER_INFO.name)}</span>
        <span class="badge">${escapeHtmlText(meta.eyebrow)}</span>
      </div>
      <h1>${escapeHtmlText(meta.h1)}</h1>
      <p class="lead-text" style="margin:0 0 1.75rem 0;">${escapeHtmlText(meta.lead)}</p>
      <div class="cta-group" style="justify-content:flex-start; margin-bottom:1.5rem;">
        <a href="${homeUrl}" class="btn-primary">${isEn ? 'Explore Interactive Courses →' : 'Explorează Lecțiile & Laboratoarele →'}</a>
        <a href="${isEn ? 'https://www.arkyedu.com/?view=about#contact' : 'https://www.arkyedu.com/#contact'}" class="btn-secondary">${isEn ? 'Contact Gigi Bardan' : 'Scrie-i lui Gigi Bardan'}</a>
      </div>
    </section>

    <section class="stats-strip" aria-label="${isEn ? 'Platform Impact' : 'Platforma în Cifre'}">
      ${ABOUT_STATS.map((s) => `
      <div>
        <div class="stat-num">${escapeHtmlText(s.value)}</div>
        <div class="stat-label">${escapeHtmlText(isEn ? s.labelEn : s.labelRo)}</div>
      </div>`).join('')}
    </section>

    <section class="about-grid">
      <div class="card">
        <h2 class="card-title" style="font-size:1.4rem;">${isEn ? 'Why Gigi Bardan Built ArkyEdu' : 'De Ce a Creat Gigi Bardan Platforma ArkyEdu'}</h2>
        <p class="card-desc">${
          isEn
            ? 'ArkyEdu started from a simple observation by Gigi Bardan: middle-school computer science (ICT) should never feel like memorizing dry definitions from static printed pages. Technology comes alive when students can touch, test, debug, and experiment safely.'
            : 'ArkyEdu a pornit de la o observație simplă a lui Gigi Bardan: orele de TIC și Informatică din gimnaziu nu ar trebui să se rezume la memorarea mecanică a unor definiții de pe hârtie. Tehnologia prinde viață atunci când elevii o pot atinge, testa și înțelege vizual.'
        }</p>
        <p class="card-desc" style="margin-bottom:0;">${
          isEn
            ? 'Built independently by Gigi Bardan, ArkyEdu unites the official Grades 5–8 curriculum with live browser C++, SQL and Excel sandboxes, Arduino IoT smart-city labs, AI literacy & deepfake forensics, 16 printable A4 worksheets with 1–10 rubrics, and 34 educational games.'
            : 'Construit independent de Gigi Bardan, proiectul îmbină programa școlară pentru clasele V–VIII cu simulatoare live C++, SQL și Excel, robotică Arduino IoT, laborator AI & detector Deepfake, 16 fișe tipăribile A4 cu barem 1–10 și 34 de jocuri educaționale.'
        }</p>
      </div>

      <aside class="founder-card">
        <h2 class="card-title" style="font-size:1.3rem;">${escapeHtmlText(FOUNDER_INFO.name)} (${escapeHtmlText(FOUNDER_INFO.legalName)})</h2>
        <p style="color:#2dd4bf;font-weight:700;font-size:0.85rem;margin-bottom:0.85rem;">${escapeHtmlText(isEn ? FOUNDER_INFO.roleEn : FOUNDER_INFO.roleRo)}</p>
        <p class="card-desc">${escapeHtmlText(isEn ? FOUNDER_INFO.taglineEn : FOUNDER_INFO.taglineRo)}</p>
        <p style="font-size:0.875rem;color:#cbd5e1;">
          <strong>${isEn ? 'Official Email:' : 'Contact Oficial:'}</strong>
          <a href="mailto:${FOUNDER_INFO.email}" style="color:#2dd4bf;text-decoration:none;font-weight:700;"> ${FOUNDER_INFO.email}</a>
        </p>
      </aside>
    </section>

    <section style="margin-bottom:2.5rem;">
      <h2 style="font-size:1.5rem;font-weight:800;margin-bottom:1.25rem;color:#fff;">${isEn ? 'Core Principles of ArkyEdu' : 'Principiile Pe Care Este Construit ArkyEdu'}</h2>
      <div class="grid-2" style="margin-bottom:0;">
        ${ABOUT_PILLARS.map((p) => `
        <div class="card">
          <div class="card-icon">${p.icon}</div>
          <h3 class="card-title">${escapeHtmlText(isEn ? p.titleEn : p.titleRo)}</h3>
          <p class="card-desc" style="margin-bottom:0;">${escapeHtmlText(isEn ? p.descEn : p.descRo)}</p>
        </div>`).join('')}
      </div>
    </section>

    <section style="margin-bottom:2.5rem;">
      <h2 style="font-size:1.5rem;font-weight:800;margin-bottom:1.25rem;color:#fff;">${isEn ? 'Explore the ArkyEdu Ecosystem' : 'Explorează Întregul Ecosistem ArkyEdu'}</h2>
      <div class="grid-3" style="margin-bottom:0;">
        ${ABOUT_ECOSYSTEM_LINKS.map((lnk) => `
        <a href="https://www.arkyedu.com${isEn ? lnk.hrefEn : lnk.hrefRo}" class="card" style="text-decoration:none;display:block;">
          <div class="card-icon">${lnk.icon}</div>
          <h3 class="card-title">${escapeHtmlText(isEn ? lnk.titleEn : lnk.titleRo)}</h3>
          <p class="card-desc" style="margin-bottom:0;">${escapeHtmlText(isEn ? lnk.descEn : lnk.descRo)}</p>
        </a>`).join('')}
      </div>
    </section>

    <section>
      <h2 style="font-size:1.5rem;font-weight:800;margin-bottom:1.25rem;color:#fff;">${isEn ? 'Frequently Asked Questions' : 'Întrebări Frecvente despre ArkyEdu & Gigi Bardan'}</h2>
      ${ABOUT_FAQS.map((faq) => `
      <div class="faq-block">
        <h3 class="faq-question">${escapeHtmlText(isEn ? faq.questionEn : faq.questionRo)}</h3>
        <p class="faq-answer">${escapeHtmlText(isEn ? faq.answerEn : faq.answerRo)}</p>
      </div>`).join('')}
    </section>
  </main>

  <footer>
    <div class="container">
      <div class="footer-bottom" style="border:none;">
        <div>© 2026 ArkyEdu (arkyedu.com) · Powered by ${escapeHtmlText(FOUNDER_INFO.name)}</div>
        <div><a href="${homeUrl}" style="color:var(--accent);">${isEn ? 'Home' : 'Acasă'}</a> · <a href="${isEn ? 'https://www.arkyedu.com/blog/en/' : 'https://www.arkyedu.com/blog/'}" style="color:var(--accent);">Blog</a> · <a href="mailto:${FOUNDER_INFO.email}" style="color:var(--accent);">${FOUNDER_INFO.email}</a></div>
      </div>
    </div>
  </footer>
</body>
</html>`;

    fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf-8');
  });

  console.log('Generated bilingual About & Founder Gigi Bardan SEO pages (/despre/ & /despre/en/).');
}

// EXECUTE ALL GENERATORS
console.log('--- STARTING SEO PAGES GENERATION ---');
syncCatalogPreviews();
generateModulePages();
generateGradeHubs();
generateComparisonPage();
generateFeatureHubs();
generateViceLeonidaSeoPages();
generateLeonidaUniversePages();
generateBacOjiPredictorPages();
generatePhishShield2027Pages();
generateRealOrAiPages();
generateWhatIsMillionairePages();
generateWhatIsMillionaireDuelPages();
generateRealOrAiDuelPages();
generateBattleworldIncursionPages();
generateCyberDashBeatWavePages();
generateCyberPulseDashPages();
generateNexusDefenseTdPages();
generateDoomsdayProtocolPages();
generateViceLeonidaClickerPages();
generateAiLabPages();
generateAlgoLabPages();
generateTechEducationPillar();
generateBlogPages();
generateBlogLlmIndex();
generateGlossaryPages();
generateSandboxPages();
generateSqlSandboxPages();
generateExcelSandboxPages();
generateWorksheetsPages();
generateFiseLlmIndex();
generateAboutPages();
injectReportIssueLinksIntoStaticPages();
generateSitemap();
generateRssFeed();
console.log('--- ALL SEO ASSETS GENERATED SUCCESSFULLY ---');
