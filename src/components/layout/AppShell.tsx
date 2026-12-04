import React from 'react';
import {
  Activity,
  BookOpen,
  Compass,
  Dna,
  Search,
  Stethoscope,
  Sun,
  Moon,
  Table2,
} from 'lucide-react';
import { ThemeMode } from '../../utils/theme';
import { ALL_MODULES, StudyProgress } from '../../utils/progress';

export type NavSection = 'overview' | 'ch71' | 'ch72' | 'labs' | 'tables' | 'cases';

interface AppShellProps {
  activeSection: NavSection;
  crumb: string;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onOpenSearch: () => void;
  progress: StudyProgress;
  children: React.ReactNode;
}

const NAV_ITEMS: {
  id: NavSection;
  href: string;
  full: string;
  short: string;
  icon: React.ComponentType<{ size?: number; strokeWidth?: number }>;
  isCh72?: boolean;
}[] = [
  { id: 'overview', href: '#/', full: 'Part 3 Overview', short: 'Home', icon: Compass },
  { id: 'ch71', href: '#/ch71/foundations', full: 'Ch. 71 · Pharmacology', short: 'Ch 71', icon: BookOpen },
  { id: 'ch72', href: '#/ch72/principles', full: 'Ch. 72 · Genomics', short: 'Ch 72', icon: Dna, isCh72: true },
  { id: 'labs', href: '#/labs', full: 'Interactive Labs', short: 'Labs', icon: Activity },
  { id: 'tables', href: '#/tables', full: 'Tables & Checker', short: 'Tables', icon: Table2 },
  { id: 'cases', href: '#/cases', full: 'Cases & Atlas', short: 'Cases', icon: Stethoscope },
];

export const AppShell: React.FC<AppShellProps> = ({
  activeSection,
  crumb,
  theme,
  onToggleTheme,
  onOpenSearch,
  progress,
  children,
}) => {
  const masteredCount = progress.masteredModules.length;
  const totalModules = ALL_MODULES.length;
  const pct = Math.round((masteredCount / totalModules) * 100);

  return (
    <div className="app-shell">
      <aside className="sidebar" aria-label="Primary navigation">
        <div className="brand">
          <span className="brand-eyebrow">Harrison&rsquo;s 22e · Part 3</span>
          <span className="brand-title">Pharmacology</span>
          <span className="brand-sub">Chapters 71 &amp; 72 · Dan Roden</span>
        </div>

        <nav className="sidebar-nav">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            const activeClass = isActive ? (item.isCh72 ? 'active-ch72' : 'active') : '';
            return (
              <a
                key={item.id}
                href={item.href}
                className={`nav-link ${activeClass}`}
                aria-current={isActive ? 'page' : undefined}
              >
                <Icon size={18} strokeWidth={2} aria-hidden="true" />
                <span className="nav-full">{item.full}</span>
                <span className="nav-short">{item.short}</span>
              </a>
            );
          })}
        </nav>

        <div className="sidebar-footer">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span>Module Mastery</span>
            <strong className="tabular-nums">
              {masteredCount}/{totalModules}
            </strong>
          </div>
          <div className="progress-mini-bar" aria-hidden="true">
            <div className="progress-mini-fill" style={{ width: `${pct}%` }} />
          </div>
          <div style={{ marginTop: 8, fontSize: 11.5 }}>
            Cases solved: <strong className="tabular-nums">{Object.keys(progress.solvedCases).length}/12</strong>
          </div>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div className="topbar-left">
            <span className="topbar-crumb">{crumb}</span>
          </div>
          <div className="topbar-actions">
            <button
              type="button"
              className="search-trigger"
              onClick={onOpenSearch}
              aria-label="Search drugs, genes, tables, and concepts"
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <Search size={15} aria-hidden="true" />
                <span>Search</span>
                <span className="search-label-long">drugs, genes…</span>
              </span>
              <span className="kbd search-kbd">Ctrl+K</span>
            </button>
            <button
              type="button"
              className="icon-btn"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            >
              {theme === 'dark' ? <Sun size={17} aria-hidden="true" /> : <Moon size={17} aria-hidden="true" />}
            </button>
          </div>
        </header>

        <div className="content">{children}</div>
      </main>
    </div>
  );
};
