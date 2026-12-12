import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Code2,
  Compass,
  GraduationCap,
  Heart,
  Mail,
  ShieldCheck,
  Sparkles,
  User,
  HelpCircle,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { sounds } from '../utils/audio';
import {
  ABOUT_ECOSYSTEM_LINKS,
  ABOUT_FAQS,
  ABOUT_PILLARS,
  ABOUT_SEO_META,
  ABOUT_STATS,
  FOUNDER_INFO,
} from '../data/aboutData';
import type { AppView } from '../App';

interface AboutPageProps {
  onBackToCatalog: () => void;
  onOpenContact: () => void;
  onNavigateToView: (view: AppView) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({
  onBackToCatalog,
  onOpenContact,
  onNavigateToView,
}) => {
  const { lang } = useLanguage();
  const isEn = lang === 'en';
  const meta = isEn ? ABOUT_SEO_META.en : ABOUT_SEO_META.ro;

  const resolveViewForHref = (hrefRo: string): AppView => {
    if (hrefRo.startsWith('/sandbox')) return 'sandbox';
    if (hrefRo.startsWith('/fise')) return 'fise';
    if (hrefRo.startsWith('/laborator-ai')) return 'ailab';
    if (hrefRo.startsWith('/laborator-algoritmi')) return 'algolab';
    if (hrefRo.startsWith('/blog')) return 'blog';
    return 'catalog';
  };

  return (
    <article className="space-y-10 sm:space-y-14 pb-8">
      {/* Top Breadcrumb Navigation */}
      <nav aria-label="Breadcrumb" className="flex items-center justify-between gap-4 border-b border-slate-800/80 pb-4">
        <button
          type="button"
          onClick={() => {
            sounds.playClick();
            onBackToCatalog();
          }}
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-300 hover:text-teal-300 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{isEn ? 'Back to Courses' : 'Înapoi la Cursuri TIC'}</span>
        </button>
        <span className="text-xs font-mono text-slate-400">
          {isEn ? 'Home / About ArkyEdu' : 'Acasă / Despre & Poveste'}
        </span>
      </nav>

      {/* Editorial Hero */}
      <header className="space-y-6 max-w-4xl">
        <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-teal-400">
          <Sparkles className="w-4 h-4" />
          <span>{meta.eyebrow}</span>
        </div>

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-[1.12] font-['Fredoka']">
          {meta.h1}
        </h1>

        <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-3xl">
          {meta.lead}
        </p>

        <div className="grid grid-cols-1 xs:grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-4 pt-2">
          <button
            type="button"
            onClick={() => {
              sounds.playClick();
              onBackToCatalog();
            }}
            className="inline-flex items-center justify-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 min-h-[42px] rounded-xl bg-gradient-to-r from-teal-500 to-emerald-600 hover:from-teal-400 hover:to-emerald-500 text-white font-bold text-xs sm:text-base transition-all shadow-lg shadow-teal-500/20 cursor-pointer"
          >
            <BookOpen className="w-4 h-4 shrink-0" />
            <span>{isEn ? 'Explore Lessons & Labs' : 'Explorează Lecțiile & Lab'}</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </button>

          <button
            type="button"
            onClick={() => {
              sounds.playClick();
              onOpenContact();
            }}
            className="inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 sm:py-3 min-h-[42px] rounded-xl border border-slate-700 hover:border-teal-500/50 bg-slate-900/70 hover:bg-slate-800/80 text-slate-200 font-semibold text-xs sm:text-sm transition-colors cursor-pointer"
          >
            <Mail className="w-4 h-4 text-teal-400 shrink-0" />
            <span>{isEn ? 'Message Gigi Bardan' : 'Scrie-i lui Gigi Bardan'}</span>
          </button>
        </div>
      </header>

      {/* Editorial Metrics Strip */}
      <section aria-label={isEn ? 'Platform Impact' : 'Platforma în Cifre'} className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 border-y border-slate-800/80 py-7">
        {ABOUT_STATS.map((stat) => (
          <div key={stat.value + stat.labelEn} className="space-y-1">
            <div className="text-2xl sm:text-3xl font-black text-teal-300 font-['Fredoka'] tabular-nums">
              {stat.value}
            </div>
            <div className="text-xs sm:text-sm text-slate-400 leading-snug">
              {isEn ? stat.labelEn : stat.labelRo}
            </div>
          </div>
        ))}
      </section>

      {/* Founder & Story Spotlight */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-5 text-slate-300 text-sm sm:text-base leading-relaxed">
          <h2 className="text-2xl sm:text-3xl font-black text-white font-['Fredoka'] flex items-center gap-2.5">
            <Heart className="w-6 h-6 text-rose-400 shrink-0" />
            <span>
              {isEn ? 'Why Gigi Bardan Built ArkyEdu' : 'De Ce a Creat Gigi Bardan Platforma ArkyEdu'}
            </span>
          </h2>

          <p>
            {isEn ? (
              <>
                <strong>ArkyEdu</strong> started from a simple observation by{' '}
                <strong className="text-white">{FOUNDER_INFO.name}</strong>: middle-school computer science (ICT)
                should never feel like memorizing dry definitions from static printed pages. Technology is meant to
                be touched, tested, debugged, and enjoyed.
              </>
            ) : (
              <>
                <strong>ArkyEdu</strong> a pornit de la o observație simplă a lui{' '}
                <strong className="text-white">{FOUNDER_INFO.name}</strong>: orele de TIC și Informatică din
                gimnaziu nu ar trebui să se rezume la memorarea mecanică a unor definiții de pe hârtie. Tehnologia
                prinde viață atunci când elevii o pot atinge, testa, greși în siguranță și înțelege vizual.
              </>
            )}
          </p>

          <p>
            {isEn ? (
              <>
                Developed independently by <strong className="text-white">Gigi Bardan</strong>, ArkyEdu brings
                together the national curriculum for Grades 5 through 8 with hands-on browser simulators: C++
                memory tracing, live SQL and Excel engines, Arduino IoT smart-city circuits, AI literacy &amp;
                deepfake forensics, 16 printable A4 worksheets with official 1–10 rubrics, and 32 educational arcade
                games.
              </>
            ) : (
              <>
                Construit independent de <strong className="text-white">Gigi Bardan</strong>, proiectul îmbină
                integral programa școlară pentru clasele V–VIII cu simulatoare practice direct în browser: Debugger
                C++ cu memorie vizuală, motoare interactive SQL și Excel, circuite Arduino Smart City, laborator de
                alfabetizare AI și detecție Deepfake, 16 fișe tipăribile A4 cu barem 1–10 și 32 de jocuri educative.
              </>
            )}
          </p>

          <p>
            {isEn ? (
              <>
                Everything on ArkyEdu is bilingual (Romanian &amp; English), free of advertising, GDPR-safe for
                schools and minors, and works offline-ready as an installable web app across desktop, tablet, and
                mobile devices.
              </>
            ) : (
              <>
                Întregul ecosistem este complet bilingv (Română și Engleză), fără nicio reclamă sau taxă ascunsă,
                proiectat cu respect strict pentru confidențialitatea copiilor (GDPR) și pregătit inclusiv ca
                aplicație instalabilă (PWA) pe laptop, tabletă și telefon.
              </>
            )}
          </p>
        </div>

        {/* Founder Identity Card */}
        <aside className="lg:col-span-5 rounded-2xl bg-slate-950/80 border border-slate-800 p-4 sm:p-7 space-y-5">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-teal-500 to-emerald-400 flex items-center justify-center text-slate-950 font-black text-xl shrink-0 shadow-lg shadow-teal-500/20">
              GB
            </div>
            <div>
              <h3 className="text-lg font-black text-white">{FOUNDER_INFO.name}</h3>
              <p className="text-xs font-mono text-teal-300">
                {isEn ? FOUNDER_INFO.roleEn : FOUNDER_INFO.roleRo}
              </p>
            </div>
          </div>

          <p className="text-sm text-slate-300 leading-relaxed">
            {isEn ? FOUNDER_INFO.taglineEn : FOUNDER_INFO.taglineRo}
          </p>

          <dl className="space-y-2.5 text-xs border-t border-slate-800/80 pt-4">
            <div className="flex items-center justify-between gap-3">
              <dt className="text-slate-400 flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-teal-400" />
                <span>{isEn ? 'Creator' : 'Creator'}</span>
              </dt>
              <dd className="font-semibold text-white">{FOUNDER_INFO.name} ({FOUNDER_INFO.legalName})</dd>
            </div>
            <div className="flex items-center justify-between gap-3">
              <dt className="text-slate-400 flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5 text-cyan-400" />
                <span>{isEn ? 'Focus' : 'Domeniu'}</span>
              </dt>
              <dd className="font-semibold text-slate-200">{isEn ? 'ICT, CS & EdTech (Grades 5–8)' : 'TIC, Informatică & Robotică V–VIII'}</dd>
            </div>
            <div className="flex items-center justify-between gap-3">
              <dt className="text-slate-400 flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-emerald-400" />
                <span>{isEn ? 'Official Contact' : 'Contact Oficial'}</span>
              </dt>
              <dd>
                <a href={`mailto:${FOUNDER_INFO.email}`} className="font-mono font-bold text-teal-300 hover:text-teal-200">
                  {FOUNDER_INFO.email}
                </a>
              </dd>
            </div>
          </dl>

          <div className="pt-2">
            <button
              type="button"
              onClick={() => {
                sounds.playClick();
                onOpenContact();
              }}
              className="w-full py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <Mail className="w-3.5 h-3.5 text-teal-400" />
              <span>{isEn ? 'Send a message to Gigi Bardan' : 'Trimite un mesaj către Gigi Bardan'}</span>
            </button>
          </div>
        </aside>
      </section>

      {/* Core Pillars */}
      <section className="space-y-5">
        <h2 className="text-2xl sm:text-3xl font-black text-white font-['Fredoka']">
          {isEn ? 'Core Principles of ArkyEdu' : 'Principiile Pe Care Este Construit ArkyEdu'}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-5">
          {ABOUT_PILLARS.map((pillar) => (
            <div
              key={pillar.id}
              className="p-4 sm:p-6 rounded-2xl bg-slate-800/40 border border-slate-800 hover:border-teal-500/40 transition-colors space-y-2.5"
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl" aria-hidden="true">{pillar.icon}</span>
                <h3 className="text-base sm:text-lg font-bold text-white">
                  {isEn ? pillar.titleEn : pillar.titleRo}
                </h3>
              </div>
              <p className="text-sm text-slate-300 leading-relaxed">
                {isEn ? pillar.descEn : pillar.descRo}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Meet Arky Mascot */}
      <section className="p-4 sm:p-8 rounded-2xl bg-gradient-to-br from-slate-950 via-slate-900 to-teal-950/30 border border-teal-500/25 flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-teal-500 to-cyan-400 flex items-center justify-center shrink-0 text-3xl shadow-lg shadow-teal-500/20">
          🤖
        </div>
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-teal-400" />
            <h2 className="text-xl font-black text-white font-['Fredoka']">
              {isEn ? 'Who Is Arky, Our Learning Companion?' : 'Cine Este Arky, Mascota Platformei?'}
            </h2>
          </div>
          <p className="text-sm text-slate-300 leading-relaxed">
            {isEn
              ? 'Arky is our friendly companion robot who guides students step by step with pedagogical hints when a challenge gets tricky, celebrates every earned grade and diploma, and keeps curiosity alive.'
              : 'Arky este micul roboțel-ghid creat pentru a încuraja elevii la fiecare pas: oferă indicii pedagogice blânde atunci când un exercițiu pare dificil, celebrează fiecare notă de 10 și fiecare diplomă obținută și transformă tehnologia într-un prieten de nădejde.'}
          </p>
        </div>
      </section>

      {/* Ecosystem Direct Links */}
      <section className="space-y-5">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-2xl sm:text-3xl font-black text-white font-['Fredoka'] flex items-center gap-2.5">
            <Code2 className="w-6 h-6 text-emerald-400 shrink-0" />
            <span>{isEn ? 'Explore the ArkyEdu Ecosystem' : 'Explorează Întregul Ecosistem ArkyEdu'}</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {ABOUT_ECOSYSTEM_LINKS.map((item) => {
            const href = isEn ? item.hrefEn : item.hrefRo;
            return (
              <a
                key={item.hrefRo}
                href={href}
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                  e.preventDefault();
                  sounds.playClick();
                  onNavigateToView(resolveViewForHref(item.hrefRo));
                }}
                className="group p-4 sm:p-5 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-teal-400/50 transition-all flex flex-col justify-between gap-3"
              >
                <div className="space-y-2">
                  <div className="flex items-center gap-2.5">
                    <span className="text-xl" aria-hidden="true">{item.icon}</span>
                    <h3 className="text-sm sm:text-base font-bold text-white group-hover:text-teal-300 transition-colors">
                      {isEn ? item.titleEn : item.titleRo}
                    </h3>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {isEn ? item.descEn : item.descRo}
                  </p>
                </div>
                <span className="text-xs font-semibold text-teal-400 inline-flex items-center gap-1">
                  <span>{isEn ? 'Open section' : 'Deschide secțiunea'}</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </a>
            );
          })}
        </div>
      </section>

      {/* FAQ Section matching JSON-LD */}
      <section className="space-y-5">
        <h2 className="text-2xl sm:text-3xl font-black text-white font-['Fredoka'] flex items-center gap-2.5">
          <HelpCircle className="w-6 h-6 text-cyan-400 shrink-0" />
          <span>{isEn ? 'Frequently Asked Questions' : 'Întrebări Frecvente despre ArkyEdu & Gigi Bardan'}</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4">
          {ABOUT_FAQS.map((faq) => (
            <div key={faq.questionEn} className="p-4 sm:p-5 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-2">
              <h3 className="text-sm sm:text-base font-bold text-white">
                {isEn ? faq.questionEn : faq.questionRo}
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {isEn ? faq.answerEn : faq.answerRo}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Trust Footer Note */}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-800/80 text-xs text-slate-400">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>
            {isEn
              ? 'Safe, independent educational platform — Powered by Gigi Bardan'
              : 'Platformă educațională independentă, sigură pentru școli — Powered by Gigi Bardan'}
          </span>
        </div>
        <a
          href={`mailto:${FOUNDER_INFO.email}`}
          className="font-mono font-bold text-teal-300 hover:text-teal-200"
        >
          {FOUNDER_INFO.email}
        </a>
      </div>
    </article>
  );
};
