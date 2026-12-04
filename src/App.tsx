import React, { useCallback, useEffect, useState } from 'react';
import { AppShell, NavSection } from './components/layout/AppShell';
import { SearchModal } from './components/common/SearchModal';
import { FigureLightbox } from './components/common/FigureCard';
import { OverviewPage } from './pages/OverviewPage';
import { Chapter71Page } from './pages/Chapter71Page';
import { Chapter72Page } from './pages/Chapter72Page';
import { LabsPage } from './pages/LabsPage';
import { TablesPage, TablesTab } from './pages/TablesPage';
import { CasesAndAtlasPage } from './pages/CasesAndAtlasPage';
import { Ch71ModuleId, CH71_MODULES } from './data/chapter71';
import { Ch72ModuleId, CH72_MODULES } from './data/chapter72';
import { FigureMeta } from './data/figures';
import { applyTheme, getInitialTheme, syncThemeColor, ThemeMode } from './utils/theme';
import { loadProgress, saveProgress, StudyProgress } from './utils/progress';

interface ParsedRoute {
  section: NavSection;
  sub: string;
  params: URLSearchParams;
}

function parseHash(): ParsedRoute {
  const raw = window.location.hash.replace(/^#/, '') || '/';
  const [pathPart, queryPart] = raw.split('?');
  const params = new URLSearchParams(queryPart ?? '');
  const parts = pathPart.split('/').filter(Boolean);

  if (parts.length === 0) return { section: 'overview', sub: '', params };
  if (parts[0] === 'ch71') return { section: 'ch71', sub: parts[1] || 'foundations', params };
  if (parts[0] === 'ch72') return { section: 'ch72', sub: parts[1] || 'principles', params };
  if (parts[0] === 'labs') return { section: 'labs', sub: params.get('lab') || 'therapeutic-index', params };
  if (parts[0] === 'tables') return { section: 'tables', sub: params.get('tab') || 't71-1', params };
  if (parts[0] === 'cases') return { section: 'cases', sub: '', params };
  return { section: 'overview', sub: '', params };
}

export const App: React.FC = () => {
  const [route, setRoute] = useState<ParsedRoute>(() => parseHash());
  const [theme, setTheme] = useState<ThemeMode>(() => getInitialTheme());
  const [searchOpen, setSearchOpen] = useState(false);
  const [zoomFigure, setZoomFigure] = useState<FigureMeta | null>(null);
  const [progress, setProgress] = useState<StudyProgress>(() => loadProgress());

  useEffect(() => {
    applyTheme(theme);
    syncThemeColor();
  }, [theme]);

  useEffect(() => {
    const onHash = () => {
      setRoute(parseHash());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const navigate = useCallback((hashRoute: string) => {
    const normalized = hashRoute.startsWith('#') ? hashRoute : `#${hashRoute}`;
    if (window.location.hash === normalized) {
      setRoute(parseHash());
    } else {
      window.location.hash = normalized;
    }
  }, []);

  const toggleMastered = useCallback((moduleKey: string) => {
    setProgress((prev) => {
      const exists = prev.masteredModules.includes(moduleKey);
      const next: StudyProgress = {
        ...prev,
        masteredModules: exists
          ? prev.masteredModules.filter((k) => k !== moduleKey)
          : [...prev.masteredModules, moduleKey],
      };
      saveProgress(next);
      return next;
    });
  }, []);

  const answerCase = useCallback((caseId: string, optionId: string) => {
    setProgress((prev) => {
      const next: StudyProgress = {
        ...prev,
        solvedCases: { ...prev.solvedCases, [caseId]: optionId },
      };
      saveProgress(next);
      return next;
    });
  }, []);

  const resetCases = useCallback(() => {
    setProgress((prev) => {
      const next: StudyProgress = { ...prev, solvedCases: {} };
      saveProgress(next);
      return next;
    });
  }, []);

  const crumbMap: Record<NavSection, string> = {
    overview: 'Part 3 · Pharmacology Overview',
    ch71: `Ch. 71 · ${CH71_MODULES.find((m) => m.id === route.sub)?.shortTitle ?? 'Foundations'}`,
    ch72: `Ch. 72 · ${CH72_MODULES.find((m) => m.id === route.sub)?.shortTitle ?? 'Principles & GWAS'}`,
    labs: 'Interactive Quantitative Labs',
    tables: 'Tables 71-1, 71-2 & DDI Checker',
    cases: 'Clinical Cases & Figure Atlas',
  };

  return (
    <AppShell
      activeSection={route.section}
      crumb={crumbMap[route.section]}
      theme={theme}
      onToggleTheme={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
      onOpenSearch={() => setSearchOpen(true)}
      progress={progress}
    >
      {route.section === 'overview' && <OverviewPage progress={progress} onNavigate={navigate} />}

      {route.section === 'ch71' && (
        <Chapter71Page
          moduleId={(CH71_MODULES.some((m) => m.id === route.sub) ? route.sub : 'foundations') as Ch71ModuleId}
          masteredModules={progress.masteredModules}
          onToggleMastered={toggleMastered}
          onZoomFigure={setZoomFigure}
        />
      )}

      {route.section === 'ch72' && (
        <Chapter72Page
          moduleId={(CH72_MODULES.some((m) => m.id === route.sub) ? route.sub : 'principles') as Ch72ModuleId}
          masteredModules={progress.masteredModules}
          onToggleMastered={toggleMastered}
          onZoomFigure={setZoomFigure}
        />
      )}

      {route.section === 'labs' && (
        <LabsPage
          activeLabId={route.sub || 'therapeutic-index'}
          onSelectLab={(labId) => navigate(`#/labs?lab=${labId}`)}
          onZoomFigure={setZoomFigure}
        />
      )}

      {route.section === 'tables' && (
        <TablesPage
          activeTab={(['t71-1', 't71-2', 'checker', 'genes'].includes(route.sub) ? route.sub : 't71-1') as TablesTab}
          initialQuery={route.params.get('q') ?? ''}
          initialPairId={route.params.get('pair') ?? ''}
          onChangeTab={(tab) => navigate(`#/tables?tab=${tab}`)}
        />
      )}

      {route.section === 'cases' && (
        <CasesAndAtlasPage
          solvedCases={progress.solvedCases}
          onAnswerCase={answerCase}
          onResetCases={resetCases}
          onZoomFigure={setZoomFigure}
        />
      )}

      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} onNavigate={navigate} />
      <FigureLightbox figure={zoomFigure} onClose={() => setZoomFigure(null)} />
    </AppShell>
  );
};
