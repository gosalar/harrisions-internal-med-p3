export type Ch72ModuleId =
  | 'principles'
  | 'pk-genes'
  | 'pd-immune-oncology'
  | 'clinical-practice';

export interface Ch72ModuleMeta {
  id: Ch72ModuleId;
  shortTitle: string;
  title: string;
  pages: string;
  subtitle: string;
}

export const CH72_MODULES: Ch72ModuleMeta[] = [
  {
    id: 'principles',
    shortTitle: 'Principles & GWAS',
    title: 'Principles of Genetic Variation, Variant Types & GWAS',
    pages: 'pp. 491',
    subtitle: 'Pharmacogenetics vs pharmacogenomics, twin vs non-family designs, SNP/indel/CNV/HLA typing, candidate genes vs GWAS.',
  },
  {
    id: 'pk-genes',
    shortTitle: 'PK Genes',
    title: 'Pharmacokinetic Pharmacogenes & Phenocopying',
    pages: 'pp. 491–493',
    subtitle: 'PM/IM/EM/UM phenotypes, diplotypes, CYP3A4/5, CYP2D6, CYP2C19, CYP2C9, DPYD, TPMT/NUDT15, NAT1/2, UGT1A1, transporters.',
  },
  {
    id: 'pd-immune-oncology',
    shortTitle: 'PD, Immune & Cancer',
    title: 'Pharmacodynamics, Disease Pathways, HLA ADRs & Oncology',
    pages: 'pp. 493',
    subtitle: 'VKORC1 & β-receptors, porphyria/G6PD/RYR1/LQTS/ACKR1, SJS/TEN & DRESS HLA rules, tumor & pathogen genomes.',
  },
  {
    id: 'clinical-practice',
    shortTitle: 'Trials & R&D',
    title: 'Clinical Implementation, Evidence Trials & Drug Discovery',
    pages: 'pp. 493–495',
    subtitle: 'Point-of-care vs preemptive EHR/CDS, CPIC/DPWG, landmark RCTs, PCSK9/biobanks, polygenic risk, Summary & Further Reading.',
  },
];

export const CH72_DATA = {
  chapterNumber: '72',
  title: 'Pharmacogenomics',
  author: 'Dan Roden',
  pages: 'pp. 491–495',

  principles: {
    intro: [
      'Initial studies identified unusual drug responses caused by single genetic variants in individual subjects, defining pharmacogenetics. A broader population view extending across multiple genetic variants defines pharmacogenomics.',
      'Four core goals: (1) improve use of current drugs, (2) avoid drug use in patients at elevated risk for ADRs, (3) guide new drug development, and (4) use variable drug responses as a lens into disease mechanisms.',
    ],
    onlineTablesNote:
      'Harrison’s 22nd edition note: Tables e72-1 and e72-2 are online-only supplemental tables at accessmedicine.com/harrisons and are not printed inside Part 3 PDF pages 491–495. Every genetic variant, ancestry frequency, drug pair, and clinical consequence cited in Chapter 72 prose is captured below.',
    studyDesigns: [
      'Mendelian kindreds rarely capture drug-response phenotypes across multiple relatives (Chap. 480); twin studies (e.g., urinary drug excretion after a fixed test dose) have shown higher monozygotic than dizygotic concordance.',
      'In practice, non-family candidate gene and genome-wide studies are used—and like all genomic findings, require independent replication before acceptance.',
    ],
    variantTypes: [
      {
        type: 'Nonsynonymous SNPs',
        mechanism: 'Alter primary amino acid sequence of pharmacogenes; the most common cause of variant pharmacogene function.',
        assayCaveat: 'Standard SNP assays detect common alleles well, but rare variants require sequencing.',
      },
      {
        type: 'Small Insertions & Deletions (Indels)',
        mechanism: 'Disrupt protein coding sequence or create functionally important splice variation.',
        assayCaveat: 'Targeted panels only capture pre-specified indels.',
      },
      {
        type: 'Synonymous Coding Variants',
        mechanism: 'Alter pharmacogene function without changing amino acids, postulated via altered RNA translation rate/nascent protein folding or altered splicing.',
        assayCaveat: 'Not all functional variants alter primary amino acid sequence.',
      },
      {
        type: 'Promoter & Noncoding Variants',
        mechanism: 'Alter transcriptional activity (e.g., UGT1A1 Gilbert’s promoter, VKORC1 promoter, SLCO1B1 noncoding SNP).',
        assayCaveat: 'Regulatory regions must be included in assay design.',
      },
      {
        type: 'Copy Number Variants (CNVs)',
        mechanism: 'Whole-gene deletions (loss of activity) or multiple functional gene copies (e.g., 2–12 copies of CYP2D6 → UM).',
        assayCaveat: 'Standard SNP assays may FAIL to detect large gene duplications.',
      },
      {
        type: 'Highly Polymorphic Regions (MHC / HLA on Chr 6)',
        mechanism: 'Immune-mediated ADRs (SJS/TEN, DILI, DRESS) strongly depend on specific HLA alleles whose frequencies vary strikingly by ancestry.',
        assayCaveat: 'Best evaluated by DNA sequencing rather than simple SNP genotyping.',
      },
    ],
    candidateVsGwas: {
      candidate: [
        'Uses known pharmacology/molecular mechanisms to test candidate genes (drug metabolism/elimination when plasma levels vary >10-fold or non-unimodally as in Fig. 72-1, or drug target/disease-pathogenesis genes).',
      ],
      gwas: [
        'Unbiased genome-wide scanning (Chap. 479) that validates candidate findings and discovers unexpected high-risk toxicity loci:',
        'HLA variants associated with carbamazepine severe skin rashes and flucloxacillin hepatotoxicity (an antibiotic never marketed in the US).',
        'Single noncoding SNP in SLCO1B1 (OATP1B1 hepatic uptake transporter) accounting for 60% of simvastatin-associated myopathy risk.',
        'CYP2C9 and VKORC1 variants accounting for up to 50% of variable warfarin dose effects (helping explain higher dose requirements in African-American patients).',
      ],
    },
  },

  pkGenes: {
    phenotypesIntro: [
      'A multimodal population distribution of drug disposition (Fig. 72-1) indicates a predominant single-gene effect. Each individual’s diplotype (assigning variants to the same vs. opposite alleles—cis vs. trans) and partial loss-of-function alleles complicate clinical interpretation.',
      'Four canonical metabolizer classes: Poor Metabolizers (PMs, two nonfunctional alleles), Intermediate Metabolizers (IMs, one functional or multiple reduced-function alleles—may overlap with EMs), Normal / Extensive Metabolizers (EMs, two functional alleles), and Ultrarapid Metabolizers (UMs, specific gain-of-function SNPs or gene duplication).',
      'Phenocopying: EM patients receiving potent pathway inhibitors (Table 71-1) clinically mimic PM patients.',
    ],
    geneSections: [
      {
        gene: 'CYP3A (CYP3A4, CYP3A5)',
        highlights: [
          'Metabolizes the greatest number of therapeutic drugs; CYP3A4 varies up to 10-fold among individuals via regulatory variation (nonsynonymous coding variants are rare).',
          'Most European and Asian individuals carry a splicing disruption in CYP3A5 (low activity), whereas African-origin subjects often retain intact splicing (“expressers”).',
          'Clinical impact: decreased tacrolimus efficacy (faster CYP3A5 clearance) and lower risk of vincristine-associated neuropathy in CYP3A5 expressers.',
        ],
      },
      {
        gene: 'CYP2D6',
        highlights: [
          'Second only to CYP3A4 in number of drugs metabolized. 5–10% of European- and African-derived populations (few Asians) are PMs (two LoF alleles); UMs with 2–12 functional copies occur especially in East Africa, the Middle East, and Oceania.',
          'PMs have slower clearance, higher steady-state levels, and longer time to steady state (Fig. 72-1B); UMs have ultra-low parent drug levels and rapid time to steady state.',
          'Codeine (prodrug → morphine): blunted analgesia in PMs; exaggerated morphine toxicity and deaths from respiratory depression in children after tonsillectomy with UM trait → FDA black box warning & contraindicated in children <12 years.',
          'Beta-blockade toxicity in PMs: bronchospasm and bradycardia with oral metoprolol, carvedilol, ophthalmic timolol, and propafenone.',
          'Tricyclic antidepressants (nortriptyline): UMs may require very high dosages for efficacy.',
          'Tamoxifen: requires CYP2D6 bioactivation; SSRIs used for tamoxifen hot flashes—especially fluoxetine and paroxetine—inhibit CYP2D6 and may blunt tamoxifen efficacy.',
        ],
      },
      {
        gene: 'CYP2C19',
        highlights: [
          'PM phenotype: 20% of Asians, 2–3% of other populations, and >50% in Oceania.',
          'Omeprazole: ulcer cure rates with “standard” doses were 29% in EMs vs. 100% in PMs.',
          'Clopidogrel: bioactivated by CYP2C19; 1–2 LoF alleles increase post-coronary stent MI, stroke, and TIA. Omeprazole/PPIs can phenocopy this effect by inhibiting CYP2C19.',
        ],
      },
      {
        gene: 'CYP2C9',
        highlights: [
          'Common LoF alleles increase phenytoin neurologic toxicity, glipizide hypoglycemia, and reduce warfarin dose requirements (homozygotes may need very low doses).',
          'Together with VKORC1 promoter variants (and minor CYP4F2 contribution), explains up to 50% of steady-state warfarin dose variability.',
          'Losartan is a prodrug bioactivated by CYP2C9 → blunted antihypertensive response in PMs or with CYP2C9 inhibitors.',
        ],
      },
      {
        gene: 'DPYD',
        highlights: [
          'Encodes dihydropyrimidine dehydrogenase; homozygotes for LoF alleles face severe toxicity from 5-fluorouracil (5-FU), capecitabine, and tegafur (which convert to 5-FU). Dose reductions are recommended in intermediate metabolizers.',
        ],
      },
      {
        gene: 'Transferases: TPMT, NUDT15, NAT1/NAT2, UGT1A1',
        highlights: [
          'TPMT: bioinactivates 6-MP (active metabolite of azathioprine). Inactive homozygotes (1/300) predictably suffer severe/fatal pancytopenia on standard doses; WT homozygotes may show reduced anti-inflammatory/antileukemic efficacy.',
          'NUDT15: GWAS-identified LoF variants reduce thiopurine metabolite degradation, also raising myelosuppression risk.',
          'NAT1 / NAT2: hepatic N-acetyltransferases; NAT2 defines rapid vs. slow acetylators (~50% of Europeans/Africans, less East Asians). Slow acetylators suffer higher rates of procainamide/hydralazine lupus and isoniazid hepatitis.',
          'UGT1A1: homozygous promoter polymorphism causes benign unconjugated hyperbilirubinemia (Gilbert’s syndrome, Chap. 348) and increases diarrhea and bone marrow depression with irinotecan. Atazanavir inhibits UGT1A1, raising bilirubin (benign, but can mimic hepatic injury).',
        ],
      },
      {
        gene: 'Drug Transporters: SLCO1B1, MDR1, MATE1/MATE2',
        highlights: [
          'SLCO1B1 (OATP1B1): increased myotoxicity risk with simvastatin and possibly other statins (60% of simvastatin myopathy risk).',
          'MDR1 (ABCB1 / P-glycoprotein): variants may increase digoxin toxicity.',
          'MATE1 and MATE2 (renal/hepatic uptake transporters): reported to modulate metformin’s glucose-lowering activity.',
        ],
      },
    ],
  },

  pdImmuneOncology: {
    pdVariants: [
      'VKORC1 promoter variant (especially common in Asian subjects): reduces transcription → less vitamin K epoxide reductase → lower warfarin dose requirement.',
      'β2-adrenergic receptor polymorphisms: linked to drug response in asthma and CHF and responsiveness to inhaled β2-agonists.',
      'β1-adrenergic receptor polymorphisms: associated with variability in heart-rate slowing and blood-pressure lowering.',
    ],
    diseasePathways: [
      {
        condition: 'Porphyrias (Chap. 428)',
        trigger: 'CYP inducers',
        effect: 'Upregulate enzymes proximal to the deficient heme enzyme, exacerbating or triggering acute attacks.',
      },
      {
        condition: 'G6PD Deficiency (African, Mediterranean, South Asian descent)',
        trigger: 'Primaquine (Chap. 105), Rasburicase',
        effect: 'Triggers hemolytic anemia; rasburicase does not cause hemolysis when G6PD activity is normal.',
      },
      {
        condition: 'RYR1 (Type 1 Ryanodine Receptor)',
        trigger: 'Certain general anesthetics',
        effect: 'Asymptomatic carriers develop malignant hyperthermia upon anesthetic exposure.',
      },
      {
        condition: 'Congenital Long QT Syndrome (Chap. 253)',
        trigger: 'QT-prolonging antiarrhythmics & other drugs',
        effect: 'Unmasks subclinical disease, causing marked QT prolongation and torsades de pointes.',
      },
      {
        condition: 'ACKR1 (“Benign Ethnic Neutropenia”)',
        trigger: 'Chemotherapy & baseline CBC interpretation',
        effect: 'Common in African ancestry; lowers baseline WBC without disease, leading to unnecessary (almost always normal) bone marrow biopsies and higher chemotherapy withdrawal rates.',
      },
    ],
    immunologicAdrs:
      'SJS/TEN, drug-induced hepatotoxicity, and DRESS are linked to ancestry-dependent HLA alleles. Critically, HLA alleles appear NECESSARY but NOT SUFFICIENT: HLA-B*57:01 confers risk for both abacavir SJS/TEN and flucloxacillin hepatotoxicity, yet 55% of HLA-B*57:01 abacavir-exposed subjects react versus only 1 in 10,000 exposed to flucloxacillin—pointing to an unidentified third factor.',
    tumorAndPathogen: [
      { drug: 'Trastuzumab', target: 'HER2 (Herceptin receptor)', note: 'Ineffective in HER2-negative breast cancer; potentiates anthracycline cardiotoxicity (Chap. 76).' },
      { drug: 'Imatinib', target: 'BCR-Abl1 (CML) & c-kit (GIST)', note: 'Targets Philadelphia chromosome translocation kinase in CML and c-kit in gastrointestinal stromal tumors.' },
      { drug: 'Vemurafenib', target: 'BRAF V600E', note: 'Does not inhibit wild-type BRAF; active specifically against V600E mutant kinase.' },
      { drug: 'Crizotinib', target: 'ALK mutations', note: 'Highly effective in non-small-cell lung cancers harboring anaplastic lymphoma kinase (ALK) mutations.' },
    ],
  },

  clinicalPractice: {
    implementationCriteria: [
      'FDA now incorporates pharmacogenetic data into package inserts. Adoption depends on: (1) magnitude and clinical importance of the genetic effect, (2) strength of evidence (anecdote vs. post hoc analysis vs. RCT) reinforced by physiologic mechanism, and (3) cost vs. expected benefit.',
    ],
    pocVsPreemptive: {
      poc: {
        title: 'Point-of-Care (Reactive) Approach',
        steps: [
          'Clinician prescribes a pharmacogenetically sensitive drug.',
          'Variant-specific assay is ordered at prescription time.',
          'Rapid turnaround (often within 1–2 hours) guides drug/dose choice for that single drug.',
        ],
      },
      preemptive: {
        title: 'Preemptive EHR + CDS Approach',
        steps: [
          'Broad multi-variant pharmacogenetic panel is performed PRIOR to prescribing any drug.',
          'Genotypes reside permanently in the Electronic Health Record (EHR).',
          'At prescription time, real-time Clinical Decision Support (CDS) automatically alerts providers to select an alternate drug or adjusted dose.',
        ],
      },
    },
    challenges: [
      'Assay validity and reproducibility (improving, though rare variants uncovered by large-scale sequencing remain largely unexplored).',
      'Guidelines from the Clinical Pharmacogenetics Implementation Consortium (CPIC) and the Dutch Pharmacogenetics Working Group specify HOW to adjust doses once genotype is known, but do not settle WHEN or HOW to test.',
    ],
    trialEvidence: [
      {
        title: 'RCT Necessity Debate',
        outcome: 'Ongoing Debate',
        detail:
          'Proponents compare PGx to renal dose adjustment (accepted in FDA labels without RCTs); skeptics note many variants have modest effects amidst large nongenetic variability.',
      },
      {
        title: 'Abacavir + HLA-B*57:01 RCT',
        outcome: 'Definitive Elimination',
        detail: 'Prospective RCT proved pre-prescription HLA-B*57:01 screening eliminates abacavir-induced SJS/TEN.',
      },
      {
        title: 'Southeast Asia Carbamazepine + HLA-B*15:02 Mandate',
        outcome: 'Unintended Substitution Failure',
        detail:
          'Mandated testing led prescribers in some jurisdictions to switch directly to phenytoin (which also causes SJS/TEN), leaving overall severe ADR incidence unchanged.',
      },
      {
        title: 'Warfarin Pharmacogenetic RCTs',
        outcome: 'No or Modest Benefit',
        detail: 'RCTs of genotype-guided warfarin initiation showed either no effect or only modest clinical benefit.',
      },
      {
        title: 'ACS CYP2C19 Clopidogrel vs. Ticagrelor/Prasugrel',
        outcome: 'Supports Selective Use',
        detail:
          'Two large ACS trials randomized patients lacking CYP2C19 variants to clopidogrel vs. newer P2Y12 inhibitors (clopidogrel superior in one, positive trend in second); meta-analysis showed improved efficacy and less minor bleeding—allowing costlier agents to be reserved for variant carriers.',
      },
      {
        title: '2023 European 12-Gene Preemptive Trial (Swen et al.)',
        outcome: '30% Fewer Serious ADRs',
        detail:
          '6,944-patient trial across 7 European countries testing 50 variants in 12 genes reduced serious ADRs (across 42 drugs) by 30% compared with standard care, supporting preemptive screening despite cross-country heterogeneity.',
      },
    ],
    drugDevelopment: {
      intro:
        'Drug programs supported by human genetic target validation and low PK toxicity risk have higher probability of success; EHR-linked phenotypes also drive drug “repurposing.”',
      protectiveAlleles: [
        { gene: 'PCSK9', story: 'Rare GoF mutations cause familial hypercholesterolemia; LoF SNPs (2.5% of African Americans) lower LDL-C and CAD without organ toxicity → PCSK9 mAbs marketed <10 years after initial population studies.' },
        { gene: 'HSD17B13', story: 'Implicated via population genetics for prevention of chronic liver disease.' },
        { gene: 'ANGPTL3', story: 'Implicated for hyperlipidemia therapeutics. Discovering rare protective alleles requires >100,000-subject biobanks (U.S. All of Us cohort, UK Biobank).' },
      ],
      cancerAndSystems: [
        'Tumor sequencing reveals driver kinases (e.g., BRAF V600E in ~40% of melanomas), where vemurafenib gives dramatic initial remission followed by rapid resistance—improved by combination with MEK pathway inhibitors.',
        'Immune checkpoint inhibitors (Chap. 78) reverse immune “brakes” for durable remissions, but cause unpredictable severe ADRs (colitis, pneumonitis, myocarditis) whose mechanisms remain a major research challenge.',
        'Multi-data integration: RA GWAS risk loci overlap existing cancer drug targets (repurposing); polygenic risk scores (dozens to millions of common variants) and systems pharmacology (genomic, transcriptomic, proteomic datasets) expand precision therapeutics.',
      ],
    },
  },

  summary: [
    'Genetic variants with an important effect on drug actions can be common, and their frequencies often vary by ancestry.',
    'One common mechanism is modulation of drug concentrations.',
    'No practitioner can be expected to remember all variants important for all drugs. Electronic data systems can now be accessed to describe this information. Ultimately, this information will be used by linking individual pharmacogenetic data to smart EHR systems.',
    'Incorporating genetic approaches into drug development projects holds the promise of more rapid development of targeted, safe, and effective therapies.',
  ],

  furtherReading: [
    'Diogo D et al: Phenome-wide association studies across large population cohorts support drug target validation. Nat Commun 9:4285, 2018.',
    'Galli M et al: Comparative effects of guided vs. potent P2Y12 inhibitor therapy in acute coronary syndrome: A network meta-analysis of 61 898 patients from 15 randomized trials. Eur Heart J 43:959, 2022.',
    'Osanlou O et al: Pharmacogenetics of adverse drug reactions. Adv Pharmacol 83:155, 2018.',
    'Roden DM et al: Pharmacogenomics. Lancet 394:521, 2019.',
    'Swen JJ et al: A 12-gene pharmacogenetic panel to prevent adverse drug reactions: An open-label, multicentre, controlled, cluster-randomised crossover implementation study. Lancet 401:10374, 2023.',
  ],
};
