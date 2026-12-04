export interface ClinicalCase {
  id: string;
  number: number;
  chapter: '71' | '72';
  title: string;
  vignette: string;
  question: string;
  options: { id: string; label: string }[];
  correctOptionId: string;
  explanation: string;
  pearl: string;
  sourceRoute: string;
  sourceLabel: string;
}

export const CLINICAL_CASES: ClinicalCase[] = [
  {
    id: 'case-01',
    number: 1,
    chapter: '72',
    title: 'Post-Tonsillectomy Respiratory Depression',
    vignette:
      'A child undergoes routine tonsillectomy and is prescribed codeine for postoperative analgesia. Hours later, the child develops severe somnolence and life-threatening respiratory depression with unexpectedly high serum morphine concentrations.',
    question: 'Which pharmacogenomic mechanism explains this fatal adverse drug reaction?',
    options: [
      { id: 'a', label: 'CYP2D6 poor metabolizer (two loss-of-function alleles) causing parent codeine accumulation' },
      { id: 'b', label: 'CYP2D6 ultrarapid metabolizer (gene duplication, >2 functional copies) rapidly converting prodrug codeine to morphine' },
      { id: 'c', label: 'CYP2C19 extensive metabolizer status accelerating hepatic glucuronidation' },
      { id: 'd', label: 'SLCO1B1 loss-of-function preventing hepatic uptake of codeine' },
    ],
    correctOptionId: 'b',
    explanation:
      'Codeine is a prodrug biotransformed by CYP2D6 into its potent active metabolite morphine. Ultrarapid metabolizers (UMs) with multiple functional copies of CYP2D6 generate exaggerated morphine exposure, causing respiratory depression and deaths in children after tonsillectomy. Consequently, the FDA added a prominent "black box" warning and forbade codeine use in children under 12 years old.',
    pearl: 'Remember both extremes of CYP2D6: PMs get no analgesia from codeine, whereas UMs risk lethal morphine toxicity.',
    sourceRoute: '#/ch72/pk-genes',
    sourceLabel: 'Ch. 72 — CYP2D6 & Fig. 72-1',
  },
  {
    id: 'case-02',
    number: 2,
    chapter: '71',
    title: 'CNS Excitation on Analgesics in Renal Failure',
    vignette:
      'A 64-year-old man with stage 4 chronic kidney disease receives repeated doses of meperidine for severe pain. Over 48 hours he develops irritability, multifocal twitching, and generalized seizures despite meperidine plasma concentrations remaining near expected levels.',
    question: 'Why did this patient develop severe CNS excitation despite hepatic metabolism of meperidine?',
    options: [
      { id: 'a', label: 'Renal failure decreases hepatic CYP3A activity, causing parent meperidine accumulation' },
      { id: 'b', label: 'His active metabolite normeperidine undergoes renal excretion and accumulated in renal failure' },
      { id: 'c', label: 'Uremia increases plasma protein binding of meperidine, trapping it in the brain' },
      { id: 'd', label: 'Meperidine is a prodrug requiring renal tubular activation' },
    ],
    correctOptionId: 'b',
    explanation:
      'Although parent meperidine undergoes extensive hepatic metabolism (so renal failure minimally changes parent plasma levels), its metabolite normeperidine undergoes renal excretion. In renal disease, normeperidine accumulates during multiple-dose therapy and causes CNS excitation: irritability, twitching, and seizures.',
    pearl: 'Always check whether an active or toxic metabolite—not just the parent drug—depends on renal clearance.',
    sourceRoute: '#/ch71/populations-interactions',
    sourceLabel: 'Ch. 71 — Renal Disease',
  },
  {
    id: 'case-03',
    number: 3,
    chapter: '71',
    title: 'Sudden Bleeding on Stable Chronic Warfarin',
    vignette:
      'A 70-year-old man maintained on a chronic stable dose of warfarin for atrial fibrillation presents with gastrointestinal bleeding 2 weeks after starting oral amiodarone for arrhythmia control.',
    question: 'What is the most accurate interpretation of this event?',
    options: [
      { id: 'a', label: 'A Type B idiosyncratic reaction directly triggered by amiodarone' },
      { id: 'b', label: 'Inhibition of CYP-mediated warfarin metabolism (and P-gp) by amiodarone, elevating warfarin effect' },
      { id: 'c', label: 'Induction of warfarin metabolism by amiodarone causing rebound hypercoagulability' },
      { id: 'd', label: 'Amiodarone displacement of vitamin K from albumin' },
    ],
    correctOptionId: 'b',
    explanation:
      'Harrison’s explicitly uses warfarin + amiodarone as the classic example of a drug interaction masquerading as an ADR: bleeding does not reflect a direct reaction to amiodarone, but rather amiodarone’s inhibition of warfarin metabolism (many CYPs, including CYP2C9/CYP3A, plus P-glycoprotein).',
    pearl: 'When a suspected ADR appears after adding a new drug, evaluate both direct toxicity and inhibition/induction of existing medications’ clearance.',
    sourceRoute: '#/ch71/adrs-development',
    sourceLabel: 'Ch. 71 — Diagnosis of ADRs & Table 71-2',
  },
  {
    id: 'case-04',
    number: 4,
    chapter: '72',
    title: 'Phenocopying During Breast Cancer Endocrine Therapy',
    vignette:
      'A woman with estrogen receptor–positive breast cancer who is an extensive metabolizer (EM) by CYP2D6 genotyping takes tamoxifen and develops troublesome hot flashes. Her clinician prescribes paroxetine to treat the hot flashes.',
    question: 'What pharmacokinetic pitfall does adding paroxetine introduce?',
    options: [
      { id: 'a', label: 'Paroxetine induces CYP3A4, rapidly clearing active tamoxifen metabolites' },
      { id: 'b', label: 'Paroxetine inhibits CYP2D6, phenocopying a poor metabolizer state and potentially reducing bioactivation of tamoxifen' },
      { id: 'c', label: 'Paroxetine inhibits UGT1A1, causing benign hyperbilirubinemia' },
      { id: 'd', label: 'Paroxetine blocks P-glycoprotein at the blood-brain barrier' },
    ],
    correctOptionId: 'b',
    explanation:
      'Tamoxifen is a prodrug requiring CYP2D6-mediated biotransformation to active metabolites. Many SSRIs—notably fluoxetine and paroxetine—are potent CYP2D6 inhibitors (Table 71-1), causing EM individuals to behave like PM patients ("phenocopying") and potentially reducing tamoxifen’s efficacy.',
    pearl: 'Genotype alone does not define phenotype if a patient is co-prescribed a pathway inhibitor (phenocopying).',
    sourceRoute: '#/ch72/pk-genes',
    sourceLabel: 'Ch. 72 — Phenocopying & CYP2D6',
  },
  {
    id: 'case-05',
    number: 5,
    chapter: '72',
    title: 'Stent Thrombosis After Percutaneous Coronary Intervention',
    vignette:
      'A patient of East Asian ancestry receives a coronary stent and is discharged on standard-dose clopidogrel plus omeprazole. One month later, the patient suffers an acute myocardial infarction due to stent thrombosis.',
    question: 'Which two converging factors from Chapters 71 and 72 explain reduced clopidogrel efficacy here?',
    options: [
      { id: 'a', label: 'High prevalence (~20%) of CYP2C19 PM phenotype in Asians plus CYP2C19 inhibition by omeprazole, impairing clopidogrel bioactivation' },
      { id: 'b', label: 'CYP3A5 splicing variant in Asians accelerating clopidogrel renal excretion' },
      { id: 'c', label: 'NAT2 slow acetylator status blocking P2Y12 receptor binding' },
      { id: 'd', label: 'Gastric acid suppression reducing clopidogrel solubility as a weak base' },
    ],
    correctOptionId: 'a',
    explanation:
      'Clopidogrel is a prodrug bioactivated by CYP2C19 (a high-risk single-pathway PK dependency). CYP2C19 PMs are common (~20%) among Asians (and >50% in Oceania vs 2–3% in others) and experience higher rates of post-stent MI, stroke, or TIA on clopidogrel. Furthermore, omeprazole inhibits CYP2C19 and phenocopies this reduced bioactivation.',
    pearl: 'When CYP2C19 variants are absent, trials show standard clopidogrel is effective; reserve costlier ticagrelor/prasugrel for variant carriers.',
    sourceRoute: '#/ch72/clinical-practice',
    sourceLabel: 'Ch. 72 — CYP2C19 & ACS Trials',
  },
  {
    id: 'case-06',
    number: 6,
    chapter: '72',
    title: 'Systemic Toxicity From Ophthalmic Drops',
    vignette:
      'A 68-year-old man starts timolol eye drops for glaucoma and develops severe bradycardia and wheezing/bronchospasm. He takes no oral cardiovascular drugs.',
    question: 'Why can ophthalmic timolol produce systemic beta-blockade in susceptible individuals?',
    options: [
      { id: 'a', label: 'Ophthalmic timolol bypasses first-pass metabolism and, in CYP2D6 poor metabolizers, accumulates to cause exaggerated beta-blockade' },
      { id: 'b', label: 'Timolol activates RYR1 calcium channels in bronchial smooth muscle' },
      { id: 'c', label: 'Ophthalmic drops inhibit P-glycoprotein in the pulmonary vasculature' },
      { id: 'd', label: 'Timolol is converted to morphine by CYP2D6' },
    ],
    correctOptionId: 'a',
    explanation:
      'Chapter 71 emphasizes including topical agents such as eye drops in every meticulous drug history, and Chapter 72 specifically highlights that greater signs of beta blockade (bronchospasm, bradycardia) occur in CYP2D6 PMs not only with oral metoprolol and carvedilol, but also with ophthalmic timolol and propafenone.',
    pearl: 'Never omit OTC meds, herbal supplements, or topical agents like eye drops from a medication reconciliation.',
    sourceRoute: '#/ch72/pk-genes',
    sourceLabel: 'Ch. 72 — CYP2D6 & Ch. 71 Drug History',
  },
  {
    id: 'case-07',
    number: 7,
    chapter: '71',
    title: 'Oral Sedation Sensitivity in Cirrhosis',
    vignette:
      'A patient with compensated cirrhosis has completely normal serum transaminases and bilirubin ("standard liver function tests"). She is prescribed the usual adult oral dose of midazolam (or morphine) and develops profound oversedation.',
    question: 'What pharmacokinetic principle explains this exaggerated response despite normal standard LFTs?',
    options: [
      { id: 'a', label: 'Standard LFTs are useful for linear dose adjustment, so this must be an immune ADR' },
      { id: 'b', label: 'Decreased first-pass metabolism and portacaval shunting nearly double the oral bioavailability of high first-pass drugs in cirrhosis' },
      { id: 'c', label: 'Cirrhosis induces hepatic CYP3A, doubling active metabolite formation' },
      { id: 'd', label: 'Cirrhosis increases P-glycoprotein efflux across the enterocyte' },
    ],
    correctOptionId: 'b',
    explanation:
      'Harrison’s notes explicitly that standard tests of liver function are NOT useful in adjusting doses in hepatitis or cirrhosis. Disrupted hepatocyte function, altered liver architecture, and portacaval shunts reduce presystemic extraction, nearly doubling the oral bioavailability of high first-pass drugs (morphine, meperidine, midazolam, nifedipine). Oral doses should be reduced.',
    pearl: 'High first-pass extraction drugs (morphine, meperidine, midazolam, nifedipine) have ~2× oral bioavailability in cirrhosis.',
    sourceRoute: '#/ch71/populations-interactions',
    sourceLabel: 'Ch. 71 — Liver Disease',
  },
  {
    id: 'case-08',
    number: 8,
    chapter: '71',
    title: 'Severe Pancytopenia on Immunosuppression + Gout Therapy',
    vignette:
      'A patient with inflammatory bowel disease taking azathioprine is started on allopurinol for hyperuricemia. Three weeks later, complete blood count shows profound pancytopenia.',
    question: 'Which mechanism and genetic susceptibility are directly relevant to thiopurine toxicity?',
    options: [
      { id: 'a', label: 'Allopurinol inhibits xanthine oxidase (an alternate elimination pathway for azathioprine/6-MP), while TPMT or NUDT15 LoF variants also cause myelosuppression' },
      { id: 'b', label: 'Allopurinol induces CYP2C9, converting azathioprine into normeperidine' },
      { id: 'c', label: 'Allopurinol inhibits renal tubular transport of methotrexate' },
      { id: 'd', label: 'Azathioprine induces HLA-B*57:01-mediated hemolytic anemia' },
    ],
    correctOptionId: 'a',
    explanation:
      'Azathioprine is converted to 6-mercaptopurine (6-MP), which is bioinactivated by TPMT (homozygotes 1/300 suffer fatal pancytopenia on standard doses; NUDT15 LoF variants also impair thiopurine metabolite degradation). Clinically, allopurinol (a xanthine oxidase inhibitor) blocks the alternate elimination pathway for 6-MP/azathioprine, causing toxic metabolite accumulation (Table 71-2).',
    pearl: 'Both genetic deficiency (TPMT / NUDT15) and pharmacologic blockade of the alternate pathway (allopurinol) precipitate thiopurine marrow aplasia.',
    sourceRoute: '#/ch71/populations-interactions',
    sourceLabel: 'Table 71-2 & Ch. 72 Transferases',
  },
  {
    id: 'case-09',
    number: 9,
    chapter: '71',
    title: 'Free Phenytoin Toxicity in Uremia',
    vignette:
      'A patient with end-stage renal disease receiving phenytoin exhibits nystagmus and ataxia despite a total plasma phenytoin level within the usual reference range.',
    question: 'Which pharmacokinetic change explains toxicity at a "normal" total plasma concentration?',
    options: [
      { id: 'a', label: 'Decreased protein binding in uremia (e.g., from 99% to 98%) doubles the unbound active free drug fraction (from 1% to 2%)' },
      { id: 'b', label: 'Uremia shifts phenytoin from zero-order to first-order kinetics' },
      { id: 'c', label: 'Acute phase reactants increase phenytoin binding, raising free drug' },
      { id: 'd', label: 'Phenytoin is excreted 100% unchanged in the urine' },
    ],
    correctOptionId: 'a',
    explanation:
      'Only unbound (free) drug distributes to sites of pharmacologic action. In chronic kidney or liver disease (uremia), protein binding decreases. For highly protein-bound drugs like phenytoin, a small drop from 99% to 98% binding doubles the free fraction from 1% to 2%, making free rather than total phenytoin measurement useful.',
    pearl: 'Remember the 99% → 98% rule: a 1% absolute drop in protein binding doubles free active drug concentration!',
    sourceRoute: '#/ch71/pharmacokinetics',
    sourceLabel: 'Ch. 71 — Altered Protein Binding',
  },
  {
    id: 'case-10',
    number: 10,
    chapter: '71',
    title: 'Therapeutic Drug Monitoring & Receptor Rebound',
    vignette:
      'A hospitalized patient on steady-state oral sotalol and IV vancomycin needs safety monitoring. Meanwhile, another patient abruptly stops chronic propranolol and develops severe rebound tachycardia and hypertension.',
    question: 'What is the correct monitoring timing for sotalol vs vancomycin, and why did abrupt beta-blocker cessation cause rebound?',
    options: [
      { id: 'a', label: 'Measure ECG QT at peak (1–2 h postdose at steady state) for sotalol and trough (predose) for vancomycin; chronic beta-blockade upregulates beta-receptor density' },
      { id: 'b', label: 'Measure trough ECG for sotalol and peak levels for vancomycin; beta-blockers downregulate beta receptors' },
      { id: 'c', label: 'Measure both drugs immediately after the first dose before steady state' },
      { id: 'd', label: 'Neither drug correlates with plasma concentration because of BBB P-gp' },
    ],
    correctOptionId: 'a',
    explanation:
      'For sotalol or dofetilide, ECG QT prolongation correlates with peak plasma concentration (1–2 h postdose at steady state). For vancomycin nephrotoxicity (or anticonvulsant efficacy), trough (predose at steady state) concentrations guide dosing. Chronic β-blockers upregulate β-receptor density, causing severe agonist-mediated rebound hypertension or tachycardia if abruptly withdrawn.',
    pearl: 'Match monitoring time to clinical risk: Peak (1–2 h postdose) for sotalol/dofetilide QT; Trough (predose) for vancomycin nephrotoxicity and anticonvulsants.',
    sourceRoute: '#/ch71/pharmacodynamics',
    sourceLabel: 'Ch. 71 — Pharmacodynamics & TDM',
  },
  {
    id: 'case-11',
    number: 11,
    chapter: '72',
    title: 'HLA Screening Mandates & Unintended Substitution',
    vignette:
      'An RCT proved HLA-B*57:01 screening eliminates abacavir-induced SJS/TEN. Following this model, several Southeast Asian jurisdictions mandated HLA-B*15:02 testing prior to carbamazepine initiation, yet overall SJS/TEN incidence remained unchanged.',
    question: 'Why did the Southeast Asian HLA-B*15:02 mandate fail to reduce overall SJS/TEN incidence?',
    options: [
      { id: 'a', label: 'HLA-B*15:02 is unrelated to carbamazepine SJS/TEN' },
      { id: 'b', label: 'Prescribers bypassed testing by abandoning carbamazepine and substituting phenytoin, which also causes SJS/TEN' },
      { id: 'c', label: 'SNP microarrays always fail to detect HLA-B*15:02' },
      { id: 'd', label: 'HLA-B*15:02 screening was only done in European populations' },
    ],
    correctOptionId: 'b',
    explanation:
      'As Chapter 72 documents, in some Southeast Asian jurisdictions where HLA-B*15:02 testing was mandated before carbamazepine, prescribers stopped prescribing carbamazepine and substituted phenytoin—another antiseizure drug associated with SJS/TEN—leaving severe ADR incidence unchanged. Also note that HLA risk alleles are necessary but not sufficient (e.g., 55% react to abacavir vs 1/10,000 to flucloxacillin with HLA-B*57:01).',
    pearl: 'Mandatory PGx testing only improves outcomes when safe, effective clinical alternatives and EHR decision support exist.',
    sourceRoute: '#/ch72/clinical-practice',
    sourceLabel: 'Ch. 72 — Clinical Trials & Implementation',
  },
  {
    id: 'case-12',
    number: 12,
    chapter: '71',
    title: 'Paradoxical Thrombosis & Acetaminophen Glutathione Depletion',
    vignette:
      'Patient A develops thrombocytopenia and new deep-vein thrombosis 8 days after starting heparin. Patient B, with chronic alcohol use and phenytoin therapy, develops severe transaminitis after an acetaminophen overdose.',
    question: 'What are the respective mechanisms and treatments described in Chapter 71?',
    options: [
      { id: 'a', label: 'Patient A: antibodies to PF4–heparin complexes activate platelets (treat with thrombin inhibitors); Patient B: glutathione exhaustion + CYP induction allows reactive metabolite binding (treat with N-acetylcysteine)' },
      { id: 'b', label: 'Patient A: IgE-mediated mast cell release (treat with epinephrine); Patient B: Type A exaggerated analgesia' },
      { id: 'c', label: 'Patient A: bystander complement lysis (treat with platelet transfusion); Patient B: UGT1A1 promoter deficit' },
      { id: 'd', label: 'Both are non-immunologic zero-order elimination toxicities' },
    ],
    correctOptionId: 'a',
    explanation:
      'Heparin-induced thrombocytopenia (HIT) arises from antibodies against PF4–heparin complexes that activate platelets, producing thrombocytopenia with paradoxical thrombosis treated with thrombin inhibitors. In acetaminophen overdose, CYP-generated reactive metabolites deplete hepatic glutathione (worsened by ethanol exhausting glutathione and phenobarbital/phenytoin inducing CYPs) and covalently bind hepatic proteins, attenuated by N-acetylcysteine.',
    pearl: 'Remember all 9 immunologic ADR mechanisms in Ch. 71—especially HIT’s paradoxical thrombosis vs quinine/quinidine bystander complement lysis.',
    sourceRoute: '#/ch71/adrs-development',
    sourceLabel: 'Ch. 71 — Acetaminophen & Immunologic ADRs',
  },
];
