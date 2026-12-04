export interface StudyProgress {
  masteredModules: string[];
  solvedCases: Record<string, string>;
}

const PROGRESS_KEY = 'harrisons-p3-v1:progress';

export const ALL_MODULES = [
  'ch71/foundations',
  'ch71/pharmacokinetics',
  'ch71/pharmacodynamics',
  'ch71/populations-interactions',
  'ch71/adrs-development',
  'ch72/principles',
  'ch72/pk-genes',
  'ch72/pd-immune-oncology',
  'ch72/clinical-practice',
] as const;

export function loadProgress(): StudyProgress {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    if (!raw) return { masteredModules: [], solvedCases: {} };
    const parsed = JSON.parse(raw) as Partial<StudyProgress>;
    return {
      masteredModules: Array.isArray(parsed.masteredModules) ? parsed.masteredModules : [],
      solvedCases: parsed.solvedCases && typeof parsed.solvedCases === 'object' ? parsed.solvedCases : {},
    };
  } catch {
    return { masteredModules: [], solvedCases: {} };
  }
}

export function saveProgress(progress: StudyProgress): void {
  try {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
  } catch {
    // ignore storage errors
  }
}
