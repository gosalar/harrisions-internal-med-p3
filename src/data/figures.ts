export interface FigureMeta {
  id: string;
  number: string;
  chapter: '71' | '72';
  title: string;
  caption: string;
  credit?: string;
  page: number;
  aspectRatio: string;
  chapterRoute: string;
  labId: string;
  labTitle: string;
}

const base = import.meta.env.BASE_URL ?? './';

export function getFigureSrc(id: string, scale: '1x' | '2x' | '3x' = '2x'): string {
  return `${base}figures/${id}@${scale}.png`;
}

export function getFigureSrcSet(id: string): string {
  return `${getFigureSrc(id, '1x')} 480w, ${getFigureSrc(id, '2x')} 960w, ${getFigureSrc(id, '3x')} 1440w`;
}

export const FIGURES: FigureMeta[] = [
  {
    id: 'fig-71-1',
    number: 'FIGURE 71-1',
    chapter: '71',
    title: 'The concept of a therapeutic ratio',
    caption:
      'The concept of a therapeutic ratio. Each panel illustrates the relationship between increasing dose and cumulative probability of a desired or adverse drug effect. Top. A drug with a wide therapeutic ratio, that is, a wide separation of the two curves. Bottom. A drug with a narrow therapeutic ratio; here, the likelihood of adverse effects at therapeutic doses is increased because the curves are not well separated. Further, a steep dose-response curve for adverse effects is especially undesirable, as it implies that even small dosage increments may sharply increase the likelihood of toxicity. When there is a definable relationship between drug concentration (usually measured in plasma) and desirable and adverse effect curves, concentration may be substituted on the abscissa. Note that not all patients necessarily demonstrate a therapeutic response (or adverse effect) at any dose and that some effects (notably some adverse effects) may occur in a dose-independent fashion.',
    page: 483,
    aspectRatio: '16 / 10',
    chapterRoute: '#/ch71/foundations',
    labId: 'therapeutic-index',
    labTitle: 'Therapeutic Ratio & Safety Window Simulator',
  },
  {
    id: 'fig-71-2',
    number: 'FIGURE 71-2',
    chapter: '71',
    title: 'Idealized time-plasma concentration curves after a single dose of drug',
    caption:
      'Idealized time-plasma concentration curves after a single dose of drug. A. The time course of drug concentration after an instantaneous intravenous (IV) bolus or an oral dose in the one-compartment model shown. The area under the time-concentration curve is clearly less with the oral drug than the IV drug, indicating incomplete bioavailability. Note that despite this incomplete bioavailability, concentration after the oral dose can be higher than after the IV dose at some time points. The inset shows that the decline of concentrations over time is linear on a log-linear plot, characteristic of first-order elimination, and that oral and IV drugs have the same elimination (parallel) time course. B. The decline of central compartment concentration when drug is distributed both to and from a peripheral compartment and eliminated from the central compartment. The rapid initial decline of concentration reflects not drug elimination but distribution.',
    page: 484,
    aspectRatio: '1 / 1',
    chapterRoute: '#/ch71/pharmacokinetics',
    labId: 'single-dose-pk',
    labTitle: 'Single-Dose 1- & 2-Compartment PK Simulator',
  },
  {
    id: 'fig-71-3',
    number: 'FIGURE 71-3',
    chapter: '71',
    title: 'Mechanism of presystemic elimination',
    caption:
      'Mechanism of presystemic elimination. After drug enters the enterocyte, it can undergo metabolism, excretion into the intestinal lumen, or transport into the portal vein. Similarly, the hepatocyte may accomplish metabolism and biliary excretion prior to the entry of drug and metabolites to the systemic circulation.',
    credit:
      'Reproduced with permission from DM Roden, in DP Zipes, J Jalife (eds): Cardiac Electrophysiology: From Cell to Bedside, 4th ed. Philadelphia, Saunders, 2003.',
    page: 484,
    aspectRatio: '4 / 5',
    chapterRoute: '#/ch71/pharmacokinetics',
    labId: 'first-pass',
    labTitle: 'Presystemic Extraction & First-Pass Explorer',
  },
  {
    id: 'fig-71-4',
    number: 'FIGURE 71-4',
    chapter: '71',
    title: 'Drug accumulation to steady state',
    caption:
      'Drug accumulation to steady state. In this simulation, drug was administered (arrows) at intervals = 50% of the elimination half-life. Steady state is achieved during initiation of therapy after ~5 elimination half-lives, or 10 doses. A loading dose did not alter the eventual steady state achieved. A doubling of the dose resulted in a doubling of the steady state but the same time course of accumulation. Once steady state is achieved, a change in dose (increase, decrease, or drug discontinuation) results in a new steady state in ~5 elimination half-lives.',
    credit:
      'Reproduced with permission from DM Roden, in DP Zipes, J Jalife (eds): Cardiac Electrophysiology: From Cell to Bedside, 4th ed. Philadelphia, Saunders, 2003.',
    page: 485,
    aspectRatio: '10 / 9',
    chapterRoute: '#/ch71/pharmacokinetics',
    labId: 'steady-state',
    labTitle: 'Steady-State Accumulation & Loading Simulator',
  },
  {
    id: 'fig-71-5',
    number: 'FIGURE 71-5',
    chapter: '71',
    title: 'Drug concentrations in specific tissues may not always parallel those in plasma',
    caption:
      'Drug concentrations in specific tissues may not always parallel those in plasma. For example, the efflux pump P-glycoprotein excludes drugs from the endothelium of capillaries in the brain and so constitutes a key element of the blood-brain barrier. Reduced P-glycoprotein function (e.g., due to drug interactions) can thus increase penetration of substrate drugs into the brain, even when plasma concentrations are unchanged.',
    page: 487,
    aspectRatio: '7 / 6',
    chapterRoute: '#/ch71/pharmacodynamics',
    labId: 'bbb-pgp',
    labTitle: 'BBB P-Glycoprotein & Protein Binding Lab',
  },
  {
    id: 'fig-72-1',
    number: 'FIGURE 72-1',
    chapter: '72',
    title: 'Distribution of CYP2D6 metabolic activity and genotype-driven disposition',
    caption:
      'A. Distribution of CYP2D6 metabolic activity across a population. The heavy arrow indicates an antimode, separating poor metabolizer subjects (PMs, black), with two loss-of-function CYP2D6 alleles (black), indicated by the intron-exon structures below the chart. Individuals with one or two functional alleles are grouped together as extensive metabolizers (EMs, blue). Also shown are ultra-rapid metabolizers (UMs, red), with 2–12 functional copies of the gene, displaying the greatest enzyme activity. (Adapted from M-L Dahl et al: J Pharmacol Exp Ther 274:516, 1995.) B. These simulations show the predicted effects of CYP2D6 genotype on disposition of a substrate drug. With a single dose (left), there is an inverse "gene-dose" relationship between the number of active alleles and the areas under the time-concentration curves (smallest in UM subjects; highest in PM subjects); this indicates that clearance is greatest in UM subjects. In addition, elimination half-life is longest in PM subjects. The right panel shows that these single-dose differences are exaggerated during chronic therapy: steady-state concentration is much higher in PM subjects (decreased clearance), as is the time required to achieve steady state (longer elimination half-life).',
    page: 492,
    aspectRatio: '5 / 4',
    chapterRoute: '#/ch72/pk-genes',
    labId: 'cyp2d6-pgx',
    labTitle: 'CYP2D6 Population & Phenocopying Simulator',
  },
];

export const FIGURE_MAP: Record<string, FigureMeta> = Object.fromEntries(
  FIGURES.map((fig) => [fig.id, fig]),
);
