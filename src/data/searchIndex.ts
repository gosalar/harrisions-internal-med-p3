import { FIGURES } from './figures';
import { TABLE_71_1_ROWS, TABLE_71_2_ROWS, PHARMACOGENE_COMPENDIUM, INTERACTION_PAIRS } from './tables';
import { CH71_MODULES } from './chapter71';
import { CH72_MODULES } from './chapter72';
import { CLINICAL_CASES } from './cases';

export interface SearchEntry {
  id: string;
  title: string;
  subtitle: string;
  category: 'Ch. 71' | 'Ch. 72' | 'Simulator' | 'Table 71-1' | 'Table 71-2' | 'Interaction' | 'Gene' | 'Case' | 'Figure';
  route: string;
  keywords: string;
}

export const SEARCH_INDEX: SearchEntry[] = [
  ...CH71_MODULES.map((m) => ({
    id: `m71-${m.id}`,
    title: `Ch. 71 · ${m.shortTitle}: ${m.title}`,
    subtitle: `${m.pages} — ${m.subtitle}`,
    category: 'Ch. 71' as const,
    route: `#/ch71/${m.id}`,
    keywords: `${m.title} ${m.subtitle} clinical pharmacology`,
  })),
  ...CH72_MODULES.map((m) => ({
    id: `m72-${m.id}`,
    title: `Ch. 72 · ${m.shortTitle}: ${m.title}`,
    subtitle: `${m.pages} — ${m.subtitle}`,
    category: 'Ch. 72' as const,
    route: `#/ch72/${m.id}`,
    keywords: `${m.title} ${m.subtitle} pharmacogenomics`,
  })),
  ...FIGURES.map((f) => ({
    id: `fig-${f.id}`,
    title: `${f.number}: ${f.title}`,
    subtitle: `p. ${f.page} · Interactive Lab: ${f.labTitle}`,
    category: 'Figure' as const,
    route: `#/labs?lab=${f.labId}`,
    keywords: `${f.number} ${f.title} ${f.caption} ${f.labTitle}`,
  })),
  ...TABLE_71_1_ROWS.map((r) => ({
    id: `t1-${r.id}`,
    title: `${r.pathway} (Table 71-1 ${r.category})`,
    subtitle: `Substrates: ${r.substrates.slice(0, 3).join(', ')}`,
    category: 'Table 71-1' as const,
    route: `#/tables?tab=t71-1&q=${encodeURIComponent(r.pathway)}`,
    keywords: `${r.pathway} ${r.substrates.join(' ')} ${r.inhibitors.join(' ')} ${r.ch72Note ?? ''}`,
  })),
  ...TABLE_71_2_ROWS.map((r) => ({
    id: `t2-${r.id}`,
    title: r.mechanism,
    subtitle: `${r.categoryShort} — ${r.examples[0]}`,
    category: 'Table 71-2' as const,
    route: `#/tables?tab=t71-2`,
    keywords: `${r.category} ${r.mechanism} ${r.examples.join(' ')}`,
  })),
  ...INTERACTION_PAIRS.map((p) => ({
    id: `int-${p.id}`,
    title: `${p.agentA} + ${p.agentB}`,
    subtitle: `${p.kind} · ${p.pathway}`,
    category: 'Interaction' as const,
    route: `#/tables?tab=checker&pair=${p.id}`,
    keywords: `${p.agentA} ${p.agentB} ${p.pathway} ${p.mechanism} ${p.clinicalConsequence}`,
  })),
  ...PHARMACOGENE_COMPENDIUM.map((g) => ({
    id: `gene-${g.id}`,
    title: `${g.gene} — ${g.product}`,
    subtitle: `${g.domain} · Drugs: ${g.drugsAffected.join(', ')}`,
    category: 'Gene' as const,
    route: g.route,
    keywords: `${g.gene} ${g.product} ${g.variantType} ${g.ancestryNote} ${g.drugsAffected.join(' ')} ${g.clinicalImpact}`,
  })),
  ...CLINICAL_CASES.map((c) => ({
    id: `case-${c.id}`,
    title: `Case ${c.number}: ${c.title}`,
    subtitle: `Ch. ${c.chapter} Clinical Reasoning · ${c.sourceLabel}`,
    category: 'Case' as const,
    route: `#/cases?case=${c.id}`,
    keywords: `${c.title} ${c.vignette} ${c.explanation} ${c.pearl}`,
  })),
  {
    id: 'extra-acetaminophen',
    title: 'Acetaminophen Hepatotoxicity & N-Acetylcysteine',
    subtitle: 'Ch. 71 · Glutathione depletion, ethanol & phenobarbital/phenytoin risk',
    category: 'Ch. 71',
    route: '#/ch71/adrs-development',
    keywords: 'acetaminophen NAC N-acetylcysteine glutathione phenobarbital phenytoin ethanol necrosis',
  },
  {
    id: 'extra-adenosine',
    title: 'Adenosine Rapid IV Bolus & Midazolam Distribution',
    subtitle: 'Ch. 71 · Rate of IV Administration (t½ of seconds via RBC/endothelial uptake)',
    category: 'Ch. 71',
    route: '#/ch71/pharmacokinetics',
    keywords: 'adenosine SVT rapid bolus midazolam redistribution loading dose',
  },
  {
    id: 'extra-high-risk-pk',
    title: 'High-Risk Pharmacokinetics (Single-Pathway Rule)',
    subtitle: 'Ch. 71 · Prodrug bioactivation & narrow-TI single elimination pathway',
    category: 'Ch. 71',
    route: '#/ch71/pharmacokinetics',
    keywords: 'high-risk pharmacokinetics codeine clopidogrel single pathway',
  },
  {
    id: 'extra-renal-normeperidine',
    title: 'Meperidine → Normeperidine Seizures in Renal Disease',
    subtitle: 'Ch. 71 · Active toxic metabolite accumulation + uremic free phenytoin',
    category: 'Ch. 71',
    route: '#/ch71/populations-interactions',
    keywords: 'meperidine normeperidine digoxin dofetilide sotalol edoxaban phenytoin renal',
  },
  {
    id: 'extra-cirrhosis',
    title: 'Cirrhosis: ~2× Oral Bioavailability of High First-Pass Drugs',
    subtitle: 'Ch. 71 · Morphine, meperidine, midazolam, nifedipine (LFTs not useful)',
    category: 'Ch. 71',
    route: '#/ch71/populations-interactions',
    keywords: 'cirrhosis liver disease morphine meperidine midazolam nifedipine portacaval shunt',
  },
  {
    id: 'extra-hit',
    title: 'Heparin-Induced Thrombocytopenia (HIT) & 9 Immune ADR Mechanisms',
    subtitle: 'Ch. 71 · PF4-heparin antibodies, paradoxical thrombosis, thrombin inhibitors',
    category: 'Ch. 71',
    route: '#/ch71/adrs-development',
    keywords: 'HIT heparin PF4 thrombosis penicillin quinine quinidine hydralazine procainamide SJS TEN DRESS anaphylaxis checkpoint myocarditis',
  },
];

export function searchPart3(query: string): SearchEntry[] {
  const q = query.trim().toLowerCase();
  if (!q) return SEARCH_INDEX.slice(0, 10);
  const terms = q.split(/\s+/).filter(Boolean);
  return SEARCH_INDEX.filter((entry) => {
    const hay = `${entry.title} ${entry.subtitle} ${entry.keywords}`.toLowerCase();
    return terms.every((t) => hay.includes(t));
  }).slice(0, 20);
}
