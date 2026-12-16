'use client';

import { usePathname, useRouter } from '@/i18n/navigation';
import {
  CERTIFICATES,
  EDUCATIONS,
  EXPERIENCES,
  PROJECTS,
  SKILL_GROUPS,
} from '@/data/resume';
import { useLocale, useTranslations } from 'next-intl';
import Image from 'next/image';
import { CV_PDF } from '@/data/site';
import { Fragment, useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { CodeIcon, SmallFileIcon } from './Win98Icons';
import { Win98Desktop } from './Win98Desktop';
import { Win98Window } from './Win98Window';

type TabId =
  | 'curriculum.md'
  | 'experience.md'
  | 'projects.md'
  | 'skills.md'
  | 'education.md'
  | 'contact.md';

const TABS: { id: TabId; color: string }[] = [
  { id: 'curriculum.md', color: '#000080' },
  { id: 'experience.md', color: '#008000' },
  { id: 'projects.md', color: '#800080' },
  { id: 'skills.md', color: '#cc6600' },
  { id: 'education.md', color: '#008080' },
  { id: 'contact.md', color: '#cc0000' },
];

type MenuKey = 'file' | 'language' | 'theme' | null;

function playWin98ErrorSound() {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const master = ctx.createGain();
    master.gain.setValueAtTime(0.05, now);
    master.connect(ctx.destination);

    // Classic low Win98-style error chord
    [196, 233.08, 293.66].forEach((freq) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.6, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
      osc.connect(gain);
      gain.connect(master);
      osc.start(now);
      osc.stop(now + 0.25);
    });
    window.setTimeout(() => ctx.close(), 350);
  } catch {
    // Ignore if browser blocks audio
  }
}

function subscribeTheme(callback: () => void) {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['class'],
  });
  return () => observer.disconnect();
}

function getThemeSnapshot() {
  return document.documentElement.classList.contains('dark');
}

function getServerThemeSnapshot() {
  return false;
}

function toggleThemeDom(nextDark: boolean) {
  const root = document.documentElement;
  if (nextDark) {
    root.classList.add('dark');
    root.style.colorScheme = 'dark';
    root.style.backgroundColor = '#132626';
    root.style.color = '#e0e0e0';
    localStorage.setItem('theme', 'dark');
  } else {
    root.classList.remove('dark');
    root.style.colorScheme = 'light';
    root.style.backgroundColor = '#008080';
    root.style.color = '#000000';
    localStorage.setItem('theme', 'light');
  }
}

export function NotepadResume() {
  const t = useTranslations('HomePage');
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const isPt = locale === 'pt';

  const isDark = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getServerThemeSnapshot
  );

  const [activeTab, setActiveTab] = useState<TabId>('curriculum.md');
  const [isMaximized, setIsMaximized] = useState(false);
  const [openMenu, setOpenMenu] = useState<MenuKey>(null);
  const [statusNote, setStatusNote] = useState<string | null>(null);
  const [isShaking, setIsShaking] = useState(false);
  const [lineCount, setLineCount] = useState(40);

  const menuBarRef = useRef<HTMLDivElement>(null);
  const editorContentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = editorContentRef.current;
    if (!el) return;
    const LINE_HEIGHT_PX = 19.2;
    const updateLines = () => {
      const needed = Math.max(24, Math.ceil((el.scrollHeight - 24) / LINE_HEIGHT_PX));
      setLineCount(needed);
    };
    updateLines();
    const observer = new ResizeObserver(updateLines);
    observer.observe(el);
    return () => observer.disconnect();
  }, [activeTab, isMaximized]);

  useEffect(() => {
    if (!openMenu) return;
    const handleOutside = (e: MouseEvent) => {
      if (menuBarRef.current && !menuBarRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [openMenu]);

  const waitTimerRef = useRef<number | null>(null);

  const triggerWaitCursor = (durationMs = 450) => {
    const root = document.documentElement;
    root.classList.add('win98-wait');
    if (waitTimerRef.current) {
      window.clearTimeout(waitTimerRef.current);
    }
    waitTimerRef.current = window.setTimeout(() => {
      root.classList.remove('win98-wait');
      waitTimerRef.current = null;
    }, durationMs);
  };

  useEffect(() => {
    triggerWaitCursor(1000);
    return () => {
      if (waitTimerRef.current) {
        window.clearTimeout(waitTimerRef.current);
      }
      document.documentElement.classList.remove('win98-wait');
    };
  }, []);

  const handleCopyEmail = async () => {
    triggerWaitCursor(250);
    try {
      await navigator.clipboard.writeText('marcorrditoro@gmail.com');
      setStatusNote(isPt ? 'Email copiado!' : 'Email copied to clipboard!');
      window.setTimeout(() => setStatusNote(null), 2500);
    } catch {
      setStatusNote('marcorrditoro@gmail.com');
    }
    setOpenMenu(null);
  };

  const handleSwitchLocale = (nextLocale: string) => {
    setOpenMenu(null);
    if (nextLocale !== locale) {
      triggerWaitCursor(650);
      router.replace(pathname, { locale: nextLocale, scroll: false });
    }
  };

  const handleToggleTheme = (nextDark: boolean) => {
    triggerWaitCursor(320);
    toggleThemeDom(nextDark);
  };

  const handleSelectTab = (id: TabId) => {
    if (id !== activeTab) {
      triggerWaitCursor(180);
      setActiveTab(id);
    }
  };

  const handleCloseError = () => {
    playWin98ErrorSound();
    setIsShaking(false);
    requestAnimationFrame(() => setIsShaking(true));
    setStatusNote(
      isPt ? 'Erro: Não é possível fechar o currículo!' : 'Error: Cannot close curriculum!'
    );
    window.setTimeout(() => {
      setIsShaking(false);
      setStatusNote(null);
    }, 1800);
  };

  const statusText = `UTF-8  |  Windows (CR LF)  |  ${activeTab}  |  ${
    statusNote ?? (isPt ? 'Pronto' : 'Ready')
  }`;

  return (
    <div
      className={`min-h-screen pb-6 pt-3 px-2 sm:px-4 md:px-6 pointer-events-none ${
        isMaximized ? '' : 'lg:pl-48 lg:pr-[clamp(1.5rem,100%-76rem,12rem)]'
      }`}
    >
      {/* Fixed Win98 Desktop with Snap-to-Grid Icons & Marquee Selection */}
      <Win98Desktop
        isPt={isPt}
        locale={locale}
        isDark={isDark}
        onSwitchLocale={handleSwitchLocale}
        onToggleTheme={handleToggleTheme}
      />

      {/* Main Notepad++ / Win98 Window */}
      <div
        id="win98-main-window"
        className={`relative z-10 pointer-events-auto w-full ${
          isMaximized ? 'max-w-none' : 'max-w-5xl mx-auto'
        } ${isShaking ? 'animate-win98-shake' : ''}`}
      >
        <Win98Window
          title={`${activeTab} - Notepad++ [Win98 Edition]`}
          statusText={statusText}
          isMaximized={isMaximized}
          onMinimize={() => {}}
          onMaximize={() => setIsMaximized((v) => !v)}
          onClose={handleCloseError}
        >
            {/* Menu Bar */}
            <div
              ref={menuBarRef}
              className="no-print relative flex flex-wrap items-center gap-0.5 px-1 py-0.5 text-xs font-win98 border-b border-[var(--win-border-dark)] select-none"
            >
              {/* File */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setOpenMenu(openMenu === 'file' ? null : 'file')}
                  className={`px-2 py-0.5 cursor-pointer ${
                    openMenu === 'file'
                      ? 'bg-[#000080] text-white'
                      : 'hover:bg-[#000080] hover:text-white'
                  }`}
                >
                  {isPt ? 'Arquivo' : 'File'}
                </button>
                {openMenu === 'file' && (
                  <div className="win98-outset absolute left-0 top-full mt-0.5 w-60 py-1 z-40 shadow-md">
                    {cvPdfLinks(isPt).map((cv) => (
                      <a
                        key={cv.lang}
                        href={cv.href}
                        hrefLang={cv.hrefLang}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => setOpenMenu(null)}
                        className="block px-3 py-1 hover:bg-[#000080] hover:text-white"
                      >
                        {isPt ? 'Abrir CV em ' : 'Open CV in '}
                        {cv.name} (PDF)...
                      </a>
                    ))}
                    <button
                      type="button"
                      onClick={() => {
                        setOpenMenu(null);
                        window.print();
                      }}
                      className="w-full text-left px-3 py-1 hover:bg-[#000080] hover:text-white cursor-pointer"
                    >
                      {isPt ? 'Imprimir...' : 'Print...'}
                    </button>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="w-full text-left px-3 py-1 hover:bg-[#000080] hover:text-white cursor-pointer"
                    >
                      {isPt ? 'Copiar Email' : 'Copy Email'}
                    </button>
                  </div>
                )}
              </div>

              {/* Language */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() =>
                    setOpenMenu(openMenu === 'language' ? null : 'language')
                  }
                  className={`px-2 py-0.5 cursor-pointer ${
                    openMenu === 'language'
                      ? 'bg-[#000080] text-white'
                      : 'hover:bg-[#000080] hover:text-white'
                  }`}
                >
                  {isPt ? 'Idioma' : 'Language'}
                </button>
                {openMenu === 'language' && (
                  <div className="win98-outset absolute left-0 top-full mt-0.5 w-40 py-1 z-40 shadow-md">
                    <button
                      type="button"
                      onClick={() => handleSwitchLocale('pt')}
                      className="w-full text-left px-3 py-1 hover:bg-[#000080] hover:text-white cursor-pointer"
                    >
                      {isPt ? '✓ ' : '   '}Português (PT)
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSwitchLocale('en')}
                      className="w-full text-left px-3 py-1 hover:bg-[#000080] hover:text-white cursor-pointer"
                    >
                      {!isPt ? '✓ ' : '   '}English (EN)
                    </button>
                  </div>
                )}
              </div>

              {/* Theme */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setOpenMenu(openMenu === 'theme' ? null : 'theme')}
                  className={`px-2 py-0.5 cursor-pointer ${
                    openMenu === 'theme'
                      ? 'bg-[#000080] text-white'
                      : 'hover:bg-[#000080] hover:text-white'
                  }`}
                >
                  {isPt ? 'Tema' : 'Theme'}
                </button>
                {openMenu === 'theme' && (
                  <div className="win98-outset absolute left-0 top-full mt-0.5 w-40 py-1 z-40 shadow-md">
                    <button
                      type="button"
                      onClick={() => {
                        setOpenMenu(null);
                        handleToggleTheme(false);
                      }}
                      className="w-full text-left px-3 py-1 hover:bg-[#000080] hover:text-white cursor-pointer"
                    >
                      {!isDark ? '✓ ' : '   '}{isPt ? 'Claro' : 'Light'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setOpenMenu(null);
                        handleToggleTheme(true);
                      }}
                      className="w-full text-left px-3 py-1 hover:bg-[#000080] hover:text-white cursor-pointer"
                    >
                      {isDark ? '✓ ' : '   '}{isPt ? 'Escuro' : 'Dark'}
                    </button>
                  </div>
                )}
              </div>

              {/* Mobile/Tablet quick Language & Theme buttons (desktop uses desktop icons) */}
              <div className="ml-auto flex items-center gap-1 lg:hidden text-[11px]">
                <button
                  type="button"
                  onClick={() => handleSwitchLocale(isPt ? 'en' : 'pt')}
                  className="win98-btn px-2 py-0.5 font-npp font-bold"
                >
                  {locale.toUpperCase()}
                </button>
                <button
                  type="button"
                  onClick={() => handleToggleTheme(!isDark)}
                  className="win98-btn px-2 py-0.5"
                  aria-label="Toggle theme"
                >
                  {isDark ? '☀️' : '🌙'}
                </button>
              </div>
            </div>

            {/* Notepad++ Document Tabs */}
            <div
              role="tablist"
              aria-label="Resume sections"
              className="no-print flex items-end gap-0.5 px-1.5 pt-1.5 overflow-x-auto border-b-2 border-[var(--win-border-dark)] select-none"
            >
              {TABS.map(({ id, color }) => {
                const isActive = activeTab === id;
                return (
                  <button
                    key={id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleSelectTab(id)}
                    className={`flex items-center gap-1.5 px-2.5 py-1 text-xs font-win98 whitespace-nowrap ${
                      isActive ? 'npp-tab-active' : 'npp-tab'
                    }`}
                  >
                    <SmallFileIcon color={color} />
                    <span>{id}</span>
                  </button>
                );
              })}
            </div>

            {/* Editor Surface */}
            <div className="win98-inset m-1 flex min-h-[540px] overflow-x-auto">
              {/* Notepad++ Line Number Gutter */}
              <div
                aria-hidden="true"
                className="no-print hidden sm:flex flex-col items-end px-2 py-3 select-none font-npp text-xs leading-[1.6] border-r border-[var(--win-border-dark)] bg-[var(--win-gutter)] text-[var(--win-gutter-text)] shrink-0"
              >
                {Array.from({ length: lineCount }, (_, idx) => (
                  <span key={idx + 1}>{idx + 1}</span>
                ))}
              </div>

              {/* Active Tab Document Content */}
              <div
                ref={editorContentRef}
                // self-start: esticado, mediria a altura da própria numeração e ela nunca encolheria
                className="flex-1 self-start p-3 sm:p-5 text-sm font-win98 space-y-5 min-w-0"
              >
                {activeTab === 'curriculum.md' && (
                  <FullCurriculumView t={t} isPt={isPt} />
                )}

                {activeTab === 'experience.md' && (
                  <ExperienceTabView t={t} />
                )}

                {activeTab === 'projects.md' && (
                  <ProjectsTabView t={t} isPt={isPt} />
                )}

                {activeTab === 'skills.md' && (
                  <SkillsTabView t={t} />
                )}

                {activeTab === 'education.md' && (
                  <EducationTabView t={t} />
                )}

                {activeTab === 'contact.md' && (
                  <ContactTabView t={t} onCopyEmail={handleCopyEmail} isPt={isPt} />
                )}
              </div>
            </div>
          </Win98Window>
      </div>

    </div>
  );
}

type TFunc = ReturnType<typeof useTranslations<'HomePage'>>;

// Os dois PDFs do currículo, com o do idioma atual primeiro.
function cvPdfLinks(isPt: boolean) {
  const pt = {
    lang: 'pt',
    hrefLang: 'pt-BR',
    href: CV_PDF.pt,
    name: isPt ? 'Português' : 'Portuguese',
  };
  const en = {
    lang: 'en',
    hrefLang: 'en',
    href: CV_PDF.en,
    name: isPt ? 'Inglês' : 'English',
  };
  return isPt ? [pt, en] : [en, pt];
}

function FullCurriculumView({ t, isPt }: { t: TFunc; isPt: boolean }) {
  return (
    <div className="space-y-5">
      {/* Header Banner */}
      <div className="win98-fieldset flex flex-col sm:flex-row items-center sm:items-start gap-4">
        <div className="win98-inset p-1 shrink-0 bg-white">
          <Image
            src="/profile_picture.jpg"
            alt={t('profilePictureAlt')}
            width={96}
            height={96}
            className="w-24 h-24 object-cover"
            priority
          />
        </div>
        <div className="text-center sm:text-left space-y-1.5 min-w-0">
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight">
            {t('title')}
          </h1>
          <p className="text-xs sm:text-sm font-bold">{t('subtitle')}</p>
          <p className="text-[13px] font-npp font-bold">{t('subtitle2')}</p>
          <p className="text-xs">{t('citizenship')}</p>
          <div className="flex flex-wrap justify-center sm:justify-start gap-x-4 gap-y-1 pt-1 text-xs">
            <a href="mailto:marcorrditoro@gmail.com" className="win98-link">
              marcorrditoro@gmail.com
            </a>
            <a
              href="https://github.com/Frombull"
              target="_blank"
              rel="noopener noreferrer"
              className="win98-link"
            >
              github.com/Frombull
            </a>
            <a
              href="https://linkedin.com/in/marcoditoro/"
              target="_blank"
              rel="noopener noreferrer"
              className="win98-link"
            >
              linkedin.com/in/marcoditoro
            </a>
          </div>
        </div>
      </div>

      {/* About Me */}
      <fieldset id="about" className="win98-fieldset space-y-2">
        <legend className="px-1.5 font-bold text-xs uppercase tracking-wide">
          {t('aboutMe')}
        </legend>
        <p className="leading-relaxed text-xs sm:text-sm">{t('aboutMeP1')}</p>
        <p className="leading-relaxed text-xs sm:text-sm">{t('aboutMeP2')}</p>
      </fieldset>

      {/* Professional Experience */}
      <fieldset id="experience" className="win98-fieldset space-y-4">
        <legend className="px-1.5 font-bold text-xs uppercase tracking-wide">
          {t('professionalExperience')}
        </legend>
        <ExperienceList t={t} />
      </fieldset>

      {/* Projects */}
      <fieldset id="projects" className="win98-fieldset space-y-4">
        <legend className="px-1.5 font-bold text-xs uppercase tracking-wide">
          {t('projects')}
        </legend>
        <ProjectsList t={t} isPt={isPt} />
      </fieldset>

      {/* Skills */}
      <fieldset id="skills" className="win98-fieldset space-y-3">
        <legend className="px-1.5 font-bold text-xs uppercase tracking-wide">
          {t('interestsAndSkills')}
        </legend>
        <SkillsList t={t} />
      </fieldset>

      {/* Education & Certificates */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <fieldset id="education" className="win98-fieldset space-y-3">
          <legend className="px-1.5 font-bold text-xs uppercase tracking-wide">
            {t('education')}
          </legend>
          <EducationList t={t} />
        </fieldset>

        <fieldset id="certificates" className="win98-fieldset space-y-3">
          <legend className="px-1.5 font-bold text-xs uppercase tracking-wide">
            {t('certificates')}
          </legend>
          <CertificatesList t={t} />
        </fieldset>
      </div>

      {/* Languages & Contact / QR */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <fieldset id="languages" className="win98-fieldset flex flex-col justify-center">
          <legend className="px-1.5 font-bold text-xs uppercase tracking-wide">
            {t('languages')}
          </legend>
          <LanguagesList t={t} />
        </fieldset>

        <fieldset id="contact" className="win98-fieldset flex flex-col sm:flex-row items-center justify-between gap-4">
          <legend className="px-1.5 font-bold text-xs uppercase tracking-wide">
            {t('contactSection.downloadTitle')}
          </legend>
          <div className="space-y-2 text-center sm:text-left">
            <a
              href="https://linkedin.com/in/marcoditoro"
              target="_blank"
              rel="noopener noreferrer"
              className="win98-btn inline-block px-3 py-1.5 text-xs font-bold mr-2 sm:mr-0 sm:block sm:w-fit"
            >
              🔗 {t('linkedinQRCodeTitle')}
            </a>
            <div className="flex flex-wrap justify-center sm:justify-start gap-2">
              {cvPdfLinks(isPt).map((cv) => (
                <a
                  key={cv.lang}
                  href={cv.href}
                  hrefLang={cv.hrefLang}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="win98-btn inline-block px-3 py-1.5 text-xs font-bold"
                >
                  📄 {t('contactSection.downloadButton')} ({cv.name})
                </a>
              ))}
            </div>
          </div>
          <QrCodeZoom t={t} size={111} />
        </fieldset>
      </div>
    </div>
  );
}

function QrCodeZoom({ t, size }: { t: TFunc; size: number }) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button
        type="button"
        onClick={() => dialogRef.current?.showModal()}
        title={t('linkedinQRCodeZoom')}
        aria-label={t('linkedinQRCodeZoom')}
        className="win98-inset p-1 bg-white shrink-0 cursor-zoom-in"
      >
        <Image
          src="/qrcode/qr-code.svg"
          alt={t('linkedinQRCodeAlt')}
          width={size}
          height={size}
          style={{ width: size, height: size }}
        />
      </button>

      {/* dialog nativo: Esc e foco de graça; o clique em qualquer ponto fecha */}
      <dialog
        ref={dialogRef}
        onClick={() => dialogRef.current?.close()}
        aria-label={t('linkedinQRCodeAlt')}
        className="win98-outset m-auto p-1 backdrop:bg-black/60 cursor-zoom-out"
      >
        <div className="win98-titlebar flex items-center justify-between gap-2 px-1.5 py-1">
          <span className="text-xs font-bold">LinkedIn</span>
          <button
            type="button"
            aria-label={t('linkedinQRCodeClose')}
            className="win98-btn w-5 h-5 flex items-center justify-center text-xs font-bold"
          >
            ✕
          </button>
        </div>
        <div className="win98-inset bg-white p-3 mt-1">
          <Image
            src="/qrcode/qr-code.svg"
            alt={t('linkedinQRCodeAlt')}
            width={360}
            height={360}
            className="w-[min(360px,75vw,65vh)] h-auto"
          />
        </div>
      </dialog>
    </>
  );
}

function ExperienceList({ t }: { t: TFunc }) {
  return (
    <div className="space-y-3">
      {EXPERIENCES.map(({ key, logo, logoDark }, i) => (
        <Fragment key={key}>
          {i > 0 && <hr className="border-[var(--win-border-dark)]" />}
          <div className="flex items-start gap-3">
            <div className="win98-inset p-0.5 bg-white shrink-0 w-12 h-12 flex items-center justify-center">
              {logo ? (
                <>
                  <Image
                    src={logo}
                    alt={t(`${key}.company`)}
                    width={40}
                    height={40}
                    className={`w-10 h-10 object-contain ${logoDark ? 'dark:hidden dark:print:block' : ''}`}
                  />
                  {/* no papel o fundo sai branco, então a impressão volta para o logo original */}
                  {logoDark && (
                    <Image
                      src={logoDark}
                      alt={t(`${key}.company`)}
                      width={40}
                      height={40}
                      className="w-10 h-10 object-contain hidden dark:block dark:print:hidden"
                    />
                  )}
                </>
              ) : (
                <CodeIcon className="w-10 h-10" />
              )}
            </div>
            <div className="space-y-1 min-w-0">
              <div className="flex flex-wrap items-baseline justify-between gap-x-2">
                <h3 className="font-bold text-sm">{t(`${key}.role`)}</h3>
                <span className="font-npp text-[13px] font-bold">
                  [{t(`${key}.duration`)}]
                </span>
              </div>
              <p className="text-xs font-bold">{t(`${key}.company`)}</p>
              <p className="text-[13px] leading-relaxed">{t(`${key}.description`)}</p>
            </div>
          </div>
        </Fragment>
      ))}
    </div>
  );
}

function ProjectsList({ t, isPt }: { t: TFunc; isPt: boolean }) {
  return (
    <div className="space-y-3">
      {PROJECTS.map(({ key, logo, githubUrl, demoUrl }, i) => (
        <Fragment key={key}>
          {i > 0 && <hr className="border-[var(--win-border-dark)]" />}
          <div className="flex items-start gap-3">
            <div className="win98-inset p-0.5 bg-white shrink-0 w-12 h-12 flex items-center justify-center">
              <Image
                src={logo}
                alt={t(`${key}.title`)}
                width={40}
                height={40}
                className="w-10 h-10 object-contain"
              />
            </div>
            <div className="space-y-1 min-w-0 flex-1">
              <h3 className="font-bold text-sm">{t(`${key}.title`)}</h3>
              <p className="text-[13px] leading-relaxed">{t(`${key}.description`)}</p>
              <div className="flex flex-wrap gap-2 pt-1">
                {githubUrl && (
                  <a
                    href={githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="win98-btn px-2 py-0.5 text-[11px]"
                  >
                    GitHub
                  </a>
                )}
                {demoUrl && (
                  <a
                    href={demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="win98-btn px-2 py-0.5 text-[11px] font-bold"
                  >
                    {isPt ? 'Site ↗' : 'Live Demo ↗'}
                  </a>
                )}
              </div>
            </div>
          </div>
        </Fragment>
      ))}
    </div>
  );
}

function SkillsList({ t }: { t: TFunc }) {
  return (
    <div className="space-y-3">
      {SKILL_GROUPS.map(({ key, items }) => (
        <div key={key} className="space-y-1">
          <h4 className="font-npp text-xs font-bold">
            &gt; {t(`skills.${key}`)}:
          </h4>
          <div className="flex flex-wrap gap-1.5">
            {items.map(({ label, translationKey }) => {
              const text = translationKey ? t(translationKey) : label ?? '';
              return (
                <span
                  key={text}
                  className="inline-flex items-center justify-center border border-black bg-[#ffffe1] px-2 py-1 text-xs leading-none dark:border-[var(--win-border-light)] dark:bg-[var(--win-gutter)]"
                >
                  {text}
                </span>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}

function EducationList({ t }: { t: TFunc }) {
  return (
    <div className="space-y-2.5">
      {EDUCATIONS.map((edu, i) => (
        <Fragment key={edu}>
          {i > 0 && <hr className="border-[var(--win-border-dark)]" />}
          <div>
            <h3 className="font-bold text-xs sm:text-sm">{t(`${edu}.degree`)}</h3>
            <p className="text-xs">{t(`${edu}.institution`)}</p>
            <p className="font-npp text-xs font-bold">{t(`${edu}.period`)}</p>
          </div>
        </Fragment>
      ))}
    </div>
  );
}

function CertificatesList({ t }: { t: TFunc }) {
  return (
    <div className="space-y-2.5">
      {CERTIFICATES.map((cert, i) => {
        const url = t(`${cert}.credentialUrl`);
        return (
          <Fragment key={cert}>
            {i > 0 && <hr className="border-[var(--win-border-dark)]" />}
            <div className="flex items-start gap-2.5">
              <div className="win98-inset p-0.5 bg-white shrink-0 w-12 h-12 flex items-center justify-center">
                <Image
                  src="/logos/MICROSOFT_LOGO.png"
                  alt="Microsoft"
                  width={40}
                  height={40}
                  className="w-10 h-10 object-contain"
                />
              </div>
              <div className="min-w-0">
                {url?.length > 0 ? (
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="win98-link font-bold text-xs sm:text-sm"
                  >
                    {t(`${cert}.title`)}
                  </a>
                ) : (
                  <h3 className="font-bold text-xs sm:text-sm">{t(`${cert}.title`)}</h3>
                )}
                <p className="text-xs">{t(`${cert}.issuer`)}</p>
                <p className="font-npp text-xs font-bold">{t(`${cert}.date`)}</p>
              </div>
            </div>
          </Fragment>
        );
      })}
    </div>
  );
}

function LanguagesList({ t }: { t: TFunc }) {
  return (
    <div className="grid grid-cols-2 gap-3">
      <div className="flex flex-col items-center gap-2 text-center">
        <Image
          src="/flags/flag_br.svg"
          alt="Brazil"
          width={64}
          height={48}
          className="w-16 h-auto border border-black/30"
        />
        <span className="text-xs sm:text-sm">{t('languagesSection.pt')}</span>
      </div>
      <div className="flex flex-col items-center gap-2 text-center">
        <Image
          src="/flags/flag_us.svg"
          alt="United States"
          width={64}
          height={48}
          className="w-16 h-auto border border-black/30"
        />
        <span className="text-xs sm:text-sm">{t('languagesSection.en')}</span>
      </div>
    </div>
  );
}

function ExperienceTabView({ t }: { t: TFunc }) {
  return (
    <div className="space-y-4">
      <div className="font-npp text-xs text-[#008000] dark:text-[#6a9955]">
        # {t('professionalExperience')} — Marco Di Toro
      </div>
      <ExperienceList t={t} />
    </div>
  );
}

function ProjectsTabView({ t, isPt }: { t: TFunc; isPt: boolean }) {
  return (
    <div className="space-y-4">
      <div className="font-npp text-xs text-[#008000] dark:text-[#6a9955]">
        {'// '}{t('projects')} — github.com/Frombull
      </div>
      <ProjectsList t={t} isPt={isPt} />
    </div>
  );
}

function SkillsTabView({ t }: { t: TFunc }) {
  return (
    <div className="space-y-3 font-npp text-xs">
      <div className="text-[#008000] dark:text-[#6a9955]">
        {'// '}{t('interestsAndSkills')}
      </div>
      <div>{'{'}</div>
      <div className="pl-4 space-y-3">
        {SKILL_GROUPS.map(({ key, items }, idx) => (
          <div key={key}>
            <span className="text-[#800000] dark:text-[#9cdcfe] font-bold">
              &quot;{t(`skills.${key}`)}&quot;
            </span>
            : [
            <div className="pl-4 flex flex-wrap gap-1.5 py-1">
              {items.map(({ label, translationKey }) => {
                const text = translationKey ? t(translationKey) : label ?? '';
                return (
                  <span
                    key={text}
                    className="win98-inset-gray inline-flex items-center justify-center px-1.5 py-1 leading-none font-bold text-[#0000ff] dark:text-[#ce9178]"
                  >
                    &quot;{text}&quot;
                  </span>
                );
              })}
            </div>
            ]{idx < SKILL_GROUPS.length - 1 ? ',' : ''}
          </div>
        ))}
      </div>
      <div>{'}'}</div>
    </div>
  );
}

function EducationTabView({ t }: { t: TFunc }) {
  return (
    <div className="space-y-5">
      <fieldset className="win98-fieldset space-y-3">
        <legend className="px-1.5 font-bold text-xs uppercase">
          {t('education')}
        </legend>
        <EducationList t={t} />
      </fieldset>
      <fieldset className="win98-fieldset space-y-3">
        <legend className="px-1.5 font-bold text-xs uppercase">
          {t('certificates')}
        </legend>
        <CertificatesList t={t} />
      </fieldset>
      <fieldset className="win98-fieldset space-y-2">
        <legend className="px-1.5 font-bold text-xs uppercase">
          {t('languages')}
        </legend>
        <LanguagesList t={t} />
      </fieldset>
    </div>
  );
}

function ContactTabView({
  t,
  onCopyEmail,
  isPt,
}: {
  t: TFunc;
  onCopyEmail: () => void;
  isPt: boolean;
}) {
  return (
    <div className="space-y-4">
      <fieldset className="win98-fieldset space-y-3">
        <legend className="px-1.5 font-bold text-xs uppercase">
          {t('contactSection.title')}
        </legend>
        <p className="text-xs sm:text-sm font-bold">{t('contactSection.subtitle')}</p>
        <p className="text-xs sm:text-sm">{t('contactSection.description')}</p>
        <div className="flex flex-wrap gap-2 pt-1">
          <button
            type="button"
            onClick={onCopyEmail}
            className="win98-btn px-3 py-1.5 text-xs font-bold"
          >
            📋 {isPt ? 'Copiar Email' : 'Copy Email'} (marcorrditoro@gmail.com)
          </button>
          {cvPdfLinks(isPt).map((cv) => (
            <a
              key={cv.lang}
              href={cv.href}
              hrefLang={cv.hrefLang}
              target="_blank"
              rel="noopener noreferrer"
              className="win98-btn px-3 py-1.5 text-xs font-bold"
            >
              📄 {t('contactSection.downloadButton')} ({cv.name})
            </a>
          ))}
        </div>
      </fieldset>

      <fieldset className="win98-fieldset flex flex-col items-center gap-3">
        <legend className="px-1.5 font-bold text-xs uppercase">
          {t('linkedin')}
        </legend>
        <QrCodeZoom t={t} size={148} />
        <a
          href="https://linkedin.com/in/marcoditoro"
          target="_blank"
          rel="noopener noreferrer"
          className="win98-link text-xs"
        >
          https://linkedin.com/in/marcoditoro
        </a>
      </fieldset>
    </div>
  );
}
