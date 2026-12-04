export type Ch71ModuleId =
  | 'foundations'
  | 'pharmacokinetics'
  | 'pharmacodynamics'
  | 'populations-interactions'
  | 'adrs-development';

export interface Ch71ModuleMeta {
  id: Ch71ModuleId;
  shortTitle: string;
  title: string;
  pages: string;
  subtitle: string;
}

export const CH71_MODULES: Ch71ModuleMeta[] = [
  {
    id: 'foundations',
    shortTitle: 'Foundations',
    title: 'Foundations, Systems Biology & Therapeutic Ratio',
    pages: 'pp. 483',
    subtitle: 'PK vs PD dual framework, systems biology view, global adherence, risk vs benefit, and therapeutic index.',
  },
  {
    id: 'pharmacokinetics',
    shortTitle: 'Pharmacokinetics',
    title: 'Principles of Pharmacokinetics & Drug Disposition',
    pages: 'pp. 484–486',
    subtitle: 'ADME, bioavailability, first-pass extraction, P-gp transport, CYP/Phase II metabolism, t½, steady state, and high-risk PK.',
  },
  {
    id: 'pharmacodynamics',
    shortTitle: 'Pharmacodynamics',
    title: 'Pharmacodynamics, Dose Selection & TDM',
    pages: 'pp. 486–487',
    subtitle: 'Time course of action, disease-specific milieu, receptor regulation, 4 dosing principles, failure of efficacy, and plasma TDM.',
  },
  {
    id: 'populations-interactions',
    shortTitle: 'Populations & DDIs',
    title: 'Disease Effects, Special Populations & Drug Interactions',
    pages: 'pp. 488–489',
    subtitle: 'Renal, hepatic, heart failure/shock, elderly, pediatric dosing, plus PK and PD drug interaction mechanisms.',
  },
  {
    id: 'adrs-development',
    shortTitle: 'ADRs & R&D',
    title: 'Adverse Drug Reactions & Drug Development',
    pages: 'pp. 488–491',
    subtitle: 'Type A vs B ADRs, epidemiology, acetaminophen & 9 immunologic mechanisms, ADR management, R&D pipeline, Summary & Further Reading.',
  },
];

export const CH71_DATA = {
  chapterNumber: '71',
  title: 'Principles of Clinical Pharmacology',
  author: 'Dan Roden',
  pages: 'pp. 483–491',

  foundations: {
    introParagraphs: [
      'Drugs are the cornerstone of modern therapeutics. Nevertheless, the outcome of drug therapy varies widely among individuals—historically perceived as unpredictable and inevitable, which is not the case.',
      'Drugs interact with specific target molecules to produce both beneficial and adverse effects. The chain of events from drug administration to biologic effect divides into two components, each contributing to variability:',
    ],
    pkVsPd: [
      {
        term: 'Pharmacokinetics (PK)',
        equation: 'Concentration vs. Time',
        definition:
          'Processes that determine drug delivery to, and removal from, molecular targets (absorption, distribution, metabolism, excretion).',
      },
      {
        term: 'Pharmacodynamics (PD)',
        equation: 'Effect vs. Concentration',
        definition:
          'Processes that determine variability in drug actions independent of variability in drug delivery to effector drug sites.',
      },
    ],
    twoGoals: [
      'Provide a description of conditions under which drug actions vary among human subjects.',
      'Determine mechanisms underlying this variability, to improve therapy with available drugs and point to mechanisms whose targeting by new drugs may effectively treat human disease.',
    ],
    unifyingFramework:
      'Early empirical observations (influence of disease on drug actions, unusual familial ADR sensitivities) are being replaced by molecular mechanisms. One useful unifying framework considers that the effects of disease, drug coadministration, or familial factors reflect variability in expression or function of specific genes whose products determine pharmacokinetics and pharmacodynamics—the foundation of pharmacogenomic science (Chap. 72).',
    systemsBiology: {
      title: 'A Systems Biology View',
      points: [
        'Traditional clinical pharmacology rests on a relatively linear approximation between drug administration and effect.',
        'In reality, disease processes evolve over time, and drugs often exert multiple—and occasionally counterregulatory—effects.',
        'Complex computational models refined with gene editing and multi-omic measurements (transcriptomics, metabolomics, proteomics) now enable understanding of disease mechanisms and variable drug responses at a far finer, more precise scale—pointing to the future of clinical pharmacology and new drug development.',
      ],
    },
    globalConsiderations: {
      title: 'Global Considerations',
      points: [
        'Across all cultures and diseases, adherence, genetic variants affecting PK or PD (which vary by ancestry), and drug interactions govern drug response.',
        '“Adherence” is preferred over the older term “compliance” because it removes the implication that the patient is at fault.',
        'Cost issues and cultural factors influence whether specific drugs, drug combinations, or over-the-counter (OTC) remedies are prescribed or used.',
      ],
    },
    riskVsBenefit: {
      title: 'Indications for Drug Therapy: Risk Versus Benefit',
      threeBenefits: [
        'Alleviation of symptoms',
        'Prevention of disease progression or complications',
        'Prolonged life',
      ],
      nuances: [
        'Clinical settings often differ from tightly controlled clinical trials because real-world patients have comorbidities that were trial exclusion criteria.',
        'In serious, highly symptomatic diseases such as heart failure or cancer, therapies that provide symptomatic benefits even at the cost of shortened life may still be entertained.',
      ],
      adverseEffects:
        'Common adverse effects are recognized very early in clinical use, whereas rare serious ADRs may escape detection for years after widespread adoption. Detecting rare ADRs relies on molecular/genetic mechanistic insights and expanded postmarketing surveillance.',
      therapeuticIndex:
        'Beneficial and adverse reactions follow dose-response relationships (Fig. 71-1). Well-tolerated drugs have a wide separation—the therapeutic ratio, therapeutic index, or therapeutic window—between doses producing desired effects and those producing toxicity. A narrow therapeutic ratio or a steep adverse dose-response curve is especially hazardous because small dose increments sharply raise toxicity. Where plasma concentration correlates with effect, therapeutic drug monitoring keeps levels above minimum efficacy and below toxicity. Note: not all patients achieve response or toxicity at any dose, and some ADRs occur in a dose-independent fashion.',
    },
  },

  pharmacokinetics: {
    lead: 'The processes of absorption, distribution, metabolism, and excretion—collectively termed drug disposition—determine the concentration of drug delivered to target effector molecules.',
    absorption: {
      title: 'Absorption & Bioavailability',
      summary:
        'When given orally, subcutaneously, intramuscularly, rectally, sublingually, or directly to target sites, the fraction of drug reaching the systemic circulation compared with IV administration is termed bioavailability (F). Compared to an identical IV dose, non-IV routes yield a lower and later peak plasma concentration (Fig. 71-2).',
      twoCausesOfIncompleteF: [
        'Incomplete absorption (incomplete release from dosage form, destruction at site of administration, or poor physicochemical solubility).',
        'Metabolism or elimination prior to entering the systemic circulation (presystemic / first-pass extraction).',
      ],
      formulationNote:
        'Slow absorption rates are deliberately engineered into “slow-release” or “sustained-release” formulations to minimize plasma concentration fluctuations across dosing intervals.',
      firstPass:
        'An oral drug must traverse the intestinal epithelium, portal venous system, and liver before reaching the systemic circulation (Fig. 71-3). Within the enterocyte it can be metabolized, transported into the portal vein, or effluxed back into the intestinal lumen. Once past the enterocyte, hepatocyte uptake can further limit bioavailability via metabolism or biliary excretion—collectively termed presystemic elimination, presystemic extraction, or first-pass elimination.',
    },
    drugTransport: {
      title: 'Drug Transport',
      details: [
        'Transmembrane movement across any cell (including enterocytes and hepatocytes) combines passive diffusion and active transport mediated by specific uptake and efflux molecules.',
        'P-glycoprotein (product of the ABCB1 or MDR1 gene) is an efflux pump expressed on the apical surface of the enterocyte and the canalicular aspect of the hepatocyte (Fig. 71-3), limiting systemic drug entry.',
        'P-glycoprotein–mediated efflux from cerebral capillary endothelium limits brain penetration and forms a critical component of the blood-brain barrier (Fig. 71-5).',
        'Other transporters mediate active cellular uptake of drugs as well as endogenous substrates such as vitamins and nutrients (e.g., SLCO1B1).',
      ],
    },
    drugMetabolism: {
      title: 'Drug Metabolism',
      details: [
        'Converts drugs into compounds that are usually more polar and more readily excreted; occurs predominantly in the liver, but also kidney, intestinal epithelium, lung, and plasma.',
        'Phase I metabolism: chemical modification, most often oxidation by the cytochrome P450 (CYP) monooxygenase superfamily (Table 71-1); a single drug may be a substrate for one or more enzymes.',
        'Phase II metabolism: conjugation of endogenous molecules to parent drugs or metabolites via glucuronyl-, acetyl-, sulfo-, and methyltransferases.',
        'Drug metabolites themselves may exert important pharmacologic or toxic activity.',
        'Therapeutic antibodies are eliminated very slowly (enabling infrequent dosing such as monthly injections), probably via lysosomal uptake and degradation.',
      ],
    },
    reducedBioavailabilityCases: [
      {
        drug: 'Nitroglycerin',
        mechanism: 'Near-complete presystemic metabolism precludes oral use.',
        clinicalAction: 'Administered sublingually, transdermally, or intravascularly to bypass first-pass extraction.',
      },
      {
        drug: 'Verapamil',
        mechanism: 'Extensive presystemic metabolism still permits oral use at much higher doses.',
        clinicalAction: 'Typical IV dose 1–5 mg vs. usual single oral dose 40–120 mg.',
      },
      {
        drug: 'Low-dose Aspirin',
        mechanism: 'Exposes platelet cyclooxygenase in the portal vein to aspirin while hepatic first-pass deacylation spares the systemic circulation.',
        clinicalAction: 'Classic example of presystemic metabolism exploited for therapeutic advantage.',
      },
    ],
    halfLife: {
      title: 'Plasma Half-Life & Compartmental Kinetics',
      points: [
        'Most PK processes are first-order (rate proportional to amount of drug present). Occasionally elimination is zero-order (fixed amount eliminated per unit time—clinically critical in dose titration, e.g., aspirin and fluoxetine).',
        'Half-life (t½) is the time required for 50% of a first-order process to complete: 50% after 1 t½, 75% after 2 t½, 87.5% after 3 t½—near-complete after 4 to 5 half-lives.',
        'One-compartment vs. two-compartment bolus (Fig. 71-2A vs. 71-2B): after an IV bolus in a two-compartment drug, the rapid initial drop reflects distribution into/out of peripheral tissues (also first-order), whereas the slower phase reflects elimination. Once distribution completes (4–5 distribution half-lives), plasma and tissue levels decline in parallel.',
        'Clinical rule of steady state (Fig. 71-4): elimination half-life is the SOLE determinant of the time (~4–5 t½) needed to reach steady state after initiation, dose increase, dose decrease, interval change, or discontinuation.',
        'At steady state (rate in = rate out), continuous IV infusion produces flat plasma concentrations, whereas chronic oral dosing fluctuates during each dosing interval with a stable inter-dose profile.',
      ],
    },
    distribution: {
      title: 'Drug Distribution, Loading Doses & Protein Binding',
      loadingDose:
        'When urgent therapeutic concentrations are required sooner than 4–5 elimination half-lives, a loading dose rapidly elevates plasma concentration (Fig. 71-4)—yet true steady state is still governed strictly by the elimination half-life.',
      ivRate: [
        'Single rapid IV boluses are usually avoided because transiently high concentrations cause toxicity; oral or slower IV infusions are preferred.',
        'Midazolam (IV sedation): leverages rapid brain uptake during the distribution phase for quick sedation, followed by egress from brain during redistribution.',
        'Adenosine (reentrant SVT, Chap. 253): MUST be given as a rapid IV bolus to outpace ultra-rapid elimination (t½ of seconds) via uptake into erythrocytes and endothelial cells before reaching its target, the AV node.',
      ],
      proteinBinding:
        'Only unbound (free) drug distributes to effector sites. Binding falls in chronic kidney or liver disease (increasing drug effect) and rises transiently with acute-phase reactants (myocardial infarction, infection, surgery—decreasing efficacy). This matters most for highly protein-bound drugs: a drop from 99% to 98% bound doubles the free fraction from 1% to 2%. For drugs like phenytoin, measuring free rather than total plasma concentrations can be useful.',
    },
    eliminationAndProdrugs: {
      title: 'Drug Elimination, Clearance & Prodrugs',
      clearance:
        'Clearance quantifies elimination as the volume of the body cleared of drug per unit time (volume/time). Reduced enzyme/excretory activity lowers clearance (requiring downward dose adjustment to prevent toxicity); increased clearance requires higher doses.',
      prodrugs: [
        'Many ACE inhibitors',
        'Losartan (angiotensin receptor blocker; CYP2C9)',
        'Irinotecan (antineoplastic; UGT1A1 detoxifies active metabolite)',
        'Tamoxifen (antiestrogen; CYP2D6)',
        'Codeine (analgesic → active morphine via CYP2D6)',
        'Clopidogrel (antiplatelet; CYP2C19)',
      ],
      reactiveNote:
        'Metabolism can also bioactivate procarcinogens and generate reactive metabolites mediating ADRs.',
    },
    highRiskPk: {
      title: 'The Concept of High-Risk Pharmacokinetics',
      summary:
        'Whenever active drug exposure depends exclusively on a single metabolic pathway, any disease, genetic variant, or drug interaction inhibiting that pathway produces dramatic variability in concentrations and drug effects. Multi-pathway elimination buffers against loss of any single route.',
      scenarios: [
        {
          label: 'Scenario 1: Single-Pathway Prodrug Bioactivation',
          detail:
            'Inhibition or genetic loss of the single activating enzyme abolishes therapeutic effect (e.g., ↓ CYP2D6 prevents codeine analgesia; ↓ CYP2C19 reduces clopidogrel antiplatelet protection).',
        },
        {
          label: 'Scenario 2: Single-Pathway Elimination of an Active Narrow-TI Drug',
          detail:
            'Genetic variants or inhibitor drugs blocking the sole elimination route cause steep plasma accumulation and high risk of dose-related toxicity.',
        },
      ],
    },
  },

  pharmacodynamics: {
    timeCourse: [
      'PK parameters (t½, clearance) describe concentration over time, whereas understanding drug action over time (PD) requires knowing the mechanism of action and downstream cascade.',
      'Urgent indications (vascular thrombosis, shock, status epilepticus) require immediate drug-target interaction and clinical response.',
      'Non-urgent indications tolerate delay caused by slow PK accumulation, slow tissue uptake, slow active metabolite accumulation, or downstream biology (platelet inhibition, antidepressant response, blood pressure control).',
      'Classic dissociation: clopidogrel plasma elimination half-life is ~6 h, yet irreversible binding to platelet P2Y12 receptors sustains antiplatelet effect for the 7–10 day lifespan of the platelet.',
    ],
    diseaseAndMilieu: [
      'Disease-specific responses & confounding: a drug may act differently in disease vs. health. Increasing dyspnea in a patient with chronic lung disease on amiodarone could reflect drug pulmonary toxicity, underlying lung disease, or intercurrent cardiopulmonary illness—favoring alternative antiarrhythmics.',
      'Dynamic biologic milieu: steady plasma concentrations do not guarantee invariant effects. Ion channel blockade (anticonvulsant/antiarrhythmic) depends on membrane potential, extracellular K⁺, and local ischemia.',
      'Receptor up-/downregulation: chronic β-adrenergic blockers upregulate β-receptor density; this rarely causes therapeutic resistance while on therapy, but abrupt withdrawal can trigger severe agonist-mediated rebound hypertension or tachycardia.',
      'Targeted molecular therapeutics: mutant cancer kinases, HMG-CoA reductase inhibitors (statins), and PCSK9 inhibitors reflect mechanism-guided drug action.',
    ],
    fourPrinciples: [
      {
        num: 1,
        title: 'Define the Target Drug Effect at Initiation',
        body: 'In cancer or psychiatry, efficacy may be delayed weeks to months or hard to measure objectively. For symptoms (pain, palpitations), the patient reports efficacy; for anticoagulation or hypertension, simple clinical/lab tests provide objective tracking.',
      },
      {
        num: 2,
        title: 'Let Anticipated Toxicity Dictate Starting Dose',
        body: 'If side effects are minor, starting high for efficacy and down-titrating if needed may be acceptable. If anticipated toxicity is serious or life-threatening, initiate at the lowest potentially effective dose (conversely, cancer chemotherapy commonly uses maximally tolerated doses).',
      },
      {
        num: 3,
        title: 'Recognize Non-Dose-Related Effects',
        body: 'The dose–effect rules above do not apply when dose–response relationships cannot be defined—especially relevant for dose-independent ADRs.',
      },
      {
        num: 4,
        title: 'Escalate Only When Safe',
        body: 'If a dose fails to achieve its desired effect, a dosage increase is justified ONLY if toxicity is absent and the likelihood of serious toxicity is small.',
      },
    ],
    failureOfEfficacy: {
      causes: [
        'Absence of universal response (especially antihypertensives and antidepressants—up to half of treated patients fail target goals).',
        'Drug-drug interactions.',
        'Decreased adherence (frequent in chronic diseases like hypertension and HIV, especially with multidrug, multiple-times-daily regimens).',
        'Administration of expired or degraded drug (where plasma concentration testing helps).',
      ],
      monitoringTiming: [
        {
          drugClass: 'Sotalol & Dofetilide (ECG QT interval)',
          timing: 'Peak (1–2 h postdose at steady state)',
          rationale: 'Detects maximum QT prolongation heralding serious arrhythmias.',
        },
        {
          drugClass: 'Vancomycin (nephrotoxicity risk)',
          timing: 'Trough (predose at steady state)',
          rationale: 'Sustained elevated minimum concentrations drive renal toxicity.',
        },
        {
          drugClass: 'Anticonvulsants (seizure prevention)',
          timing: 'Trough (just prior to next dose at steady state)',
          rationale: 'Confirms therapeutic concentrations are maintained across the entire dosing interval.',
        },
      ],
    },
    plasmaAsGuide: {
      usefulIn: ['Many anticonvulsants', 'Antirejection agents', 'Antiarrhythmics', 'Antibiotics'],
      failsWhen:
        'Access to extravascular target sites is highly variable—for example, BBB P-glycoprotein efflux (Fig. 71-5) causes brain drug concentrations to diverge sharply from unchanged plasma levels.',
      linearVsZeroOrder:
        'Under first-order elimination, average, peak, and trough steady-state concentrations scale linearly with dosing rate (New Dose = Current Dose × [Desired / Measured]). Under zero-order kinetics (e.g., aspirin, fluoxetine), small dosage increases cause disproportionate spikes in plasma concentration.',
      doseVsInterval:
        'To raise exposure, increasing the dose while keeping the interval constant (e.g., 200 mg q8h instead of 100 mg q8h) is usually preferred; shortening the interval avoids high peaks but harms adherence.',
    },
  },

  specialPopulations: [
    {
      id: 'renal',
      title: 'Renal Disease',
      badge: 'High-Risk PK',
      keyRules: [
        'Reduce doses of renally excreted narrow-TI drugs: digoxin, dofetilide, and sotalol (risk of QT prolongation and arrhythmias if unadjusted).',
        'Edoxaban at approved doses appears somewhat more effective in mild renal dysfunction, possibly reflecting higher drug levels.',
        'Active/toxic metabolite trap: meperidine undergoes extensive hepatic metabolism (parent levels barely change in renal failure), but its metabolite normeperidine is renally excreted, accumulates, and causes CNS excitation (irritability, twitching, seizures) on repeated dosing.',
        'Uremia alters plasma protein binding of drugs such as phenytoin—measure free drug concentration.',
        'Use CrCl-based published dosing adjustments as a first approximation, then refine with plasma levels (if available) and clinical observation.',
      ],
    },
    {
      id: 'liver',
      title: 'Liver Disease',
      badge: 'Standard LFTs Fail',
      keyRules: [
        'Standard liver function tests are NOT useful for guiding dose adjustments in hepatitis or cirrhosis.',
        'Disrupted hepatocyte function, altered hepatic architecture, and portacaval shunts reduce first-pass metabolism and increase oral bioavailability.',
        'Oral bioavailability of high first-pass drugs—morphine, meperidine, midazolam, and nifedipine—is almost doubled in cirrhosis; reduce the oral dose accordingly.',
      ],
    },
    {
      id: 'hf-shock',
      title: 'Heart Failure & Shock',
      badge: 'Perfusion Shift',
      keyRules: [
        'Cardiac output redistributes to preserve heart and brain perfusion at the expense of other tissues (Chap. 264).',
        'Drugs distribute into a smaller volume of distribution → higher plasma concentrations and heightened brain/heart exposure (↑ CNS and cardiac effects).',
        'Decreased renal and hepatic perfusion impairs drug clearance.',
        'Decreased gut perfusion in severe heart failure reduces oral drug absorption, blunting or abolishing oral therapy effects.',
      ],
    },
    {
      id: 'elderly',
      title: 'Drug Use in the Elderly',
      badge: 'Start Low, Go Slow',
      keyRules: [
        'Multiple pathologies and polypharmacy drive higher rates of DDIs and ADRs, compounded by age-related changes in drug disposition organs.',
        'Start below usual adult dosages and titrate slowly; keep total medication count and daily dose frequency as low as possible.',
        'Long half-life benzodiazepines are linked to hip fractures in elderly patients via both increased sedation/falls and coexisting osteoporosis.',
      ],
    },
    {
      id: 'children',
      title: 'Drug Use in Children',
      badge: 'Developmental PK',
      keyRules: [
        'Drug metabolism and response pathways mature at different postnatal rates while body compartment proportions and organ function evolve.',
        'Few robust pediatric dosing studies exist; unless age-specific data exist, doses are approximated by body weight or body surface area (BSA).',
      ],
    },
  ],

  interactionsProse: {
    principles: [
      'Drug interactions alter drug action either via changes in drug disposition (PK) or changes in drug response without altering plasma levels (PD) (Table 71-2).',
      'Always include DDIs in the differential diagnosis of any unusual response during therapy.',
      'Patients often carry a legacy of medications from multiple prescribers; obtain a meticulous drug history including OTC drugs, health food supplements, and topical agents such as eye drops.',
      'Certain pathway modifiers consistently trigger interactions when started OR stopped: CYP2D6, CYP3A, and P-gp inhibitors (Table 71-1), and CYP3A/P-gp inducers (Table 71-2).',
    ],
  },

  adrs: {
    overview: [
      'ADRs can involve any organ system and mimic underlying disease. In chronic psychiatric disease or hypertension, up to half of patients fail to achieve desired targets—making failure of efficacy arguably the most common “adverse” drug effect.',
      'Pre-approval clinical trials enroll relatively small, selected populations who are less sick and have fewer comorbidities than real-world patients; rare serious ADRs are rarely detected before approval (or prevent approval if seen), requiring vigilance with new drugs.',
      'Exploiting “adverse” effects has created new indications: minoxidil-induced hair growth in severe hypertension led to alopecia therapy; sildenafil’s effect on erectile dysfunction uncovered penile PDE-5 physiology.',
    ],
    typeA: {
      label: 'Type A Reactions',
      mechanism: 'Exaggeration of an intended pharmacologic action (e.g., bleeding with anticoagulants, bone marrow suppression with antineoplastics).',
      profile: 'Predictable & typically dose-dependent.',
    },
    typeB: {
      label: 'Type B Reactions',
      mechanism: 'Toxic effects unrelated to intended pharmacologic actions; often unanticipated (especially with new drugs), frequently severe, and often immunologic or previously undescribed.',
      profile: 'Often dose-independent; can occur at low doses.',
    },
    surveillance: [
      { name: 'FDA MedWatch (US)', url: 'https://www.fda.gov/safety/medwatch-fda-safety-information-and-adverse-event-reporting-program' },
      { name: 'Committee on Safety of Medicines (Great Britain)', url: '' },
    ],
    epidemiology: {
      ukAdmissions: '6.5% of all UK hospital admissions are due to ADRs; 2.3% of admitted ADR patients (0.15% overall) died.',
      topCulprits: ['Aspirin', 'NSAIDs', 'Diuretics', 'Warfarin', 'ACE inhibitors', 'Antidepressants', 'Opiates', 'Digoxin', 'Steroids', 'Clopidogrel'],
      usDeaths: '>100,000 in-hospital deaths/year in the US (4th–6th leading cause of in-hospital death, unchanged 10 years later).',
      herbalOtcFatalities: [
        'Kava-associated hepatotoxicity',
        'L-tryptophan–associated eosinophilia-myalgia',
        'Phenylpropanolamine-associated stroke',
      ],
    },
    acetaminophen:
      'CYP-generated reactive metabolites covalently bind tissue macromolecules (proteins, DNA), typically near the liver. In acetaminophen overdosage (Chap. 351), reactive metabolites are normally detoxified by hepatic glutathione; once glutathione is depleted, metabolites bind hepatic proteins causing hepatocyte necrosis. N-acetylcysteine prevents/attenuates necrosis by reducing electrophilic binding. Risk increases with CYP inducers (phenobarbital, phenytoin) or glutathione-exhausting ethanol.',
    immunologicMechanisms: [
      { name: 'Drug-hapten cell destruction', detail: 'Antibody attacks drug covalently attached to cell membrane → penicillin-induced hemolytic anemia.' },
      { name: 'Bystander complement lysis', detail: 'Antibody–drug–antigen complexes passively adsorb to bystander cells → quinine- and quinidine-induced thrombocytopenia.' },
      { name: 'PF4–heparin platelet activation (HIT)', detail: 'Antibodies against platelet factor 4–heparin complexes activate platelets → thrombocytopenia with paradoxical thrombosis (treat with thrombin inhibitors).' },
      { name: 'Drug-induced autoantibodies', detail: 'Drug/reactive metabolite alters host tissue into an antigen → hydralazine- or procainamide-induced lupus erythematosus.' },
      { name: 'Pure red cell aplasia', detail: 'Immune-based drug destruction of erythroid precursors (Chap. 107).' },
      { name: 'Serum sickness', detail: 'Deposition of circulating drug–antibody complexes on endothelial surfaces (Chap. 363).' },
      { name: 'IgE-mediated anaphylaxis', detail: 'Mast-cell IgE cross-linking (antimicrobials, ACE inhibitors, aspirin) releases mediators causing urticaria, wheezing, flushing, rhinorrhea, and hypotension.' },
      { name: 'Cell-mediated SJS/TEN & DRESS', detail: 'T-cell–mediated massive skin sloughing in SJS/TEN; chronic relapsing DRESS (often antiseizure drugs, possibly herpesvirus reactivation). Specific HLA variants are necessary but not sufficient (Chap. 72).' },
      { name: 'Immune checkpoint inhibitor ADRs', detail: 'Unpredictable immune-related ADRs: colitis or thyroiditis (often self-limited/manageable) vs. rarer, rapidly fatal myocarditis.' },
    ],
    diagnosisAndTreatment: [
      'Distinguish direct toxicity from drug interactions (e.g., warfarin bleeding after starting amiodarone).',
      'Specific ADRs (insulin hypoglycemia, anticoagulant bleeding) are easier to link than nonspecific symptoms (rash, drug fever). Exhaustive ADR lists lack frequency/severity perspective.',
      'Diagnostic testing: G6PD deficiency, serum pseudocholinesterase level, or pharmacogenetic genotyping (Chap. 72).',
      'Dechallenge (resolution on stopping suspect drug) gives presumptive evidence; rechallenge confirms ONLY if the drug is critical to care—avoid rechallenge when the reaction is immunologic.',
      'Severe immunologic ADRs: high-dose steroids; variable success with rituximab, infliximab, abatacept, mycophenolate mofetil, or plasmapheresis.',
      'Polypharmacy: identify both direct culprits and clearance inhibitors; stop all drugs at once or sequentially starting with the likeliest suspect. Washout speed depends on initial blood level and elimination t½ (long-t½ or non-concentration-dependent ADRs resolve slowly).',
    ],
  },

  drugDevelopment: {
    steps: [
      {
        stage: '1. Biological Target Discovery',
        detail:
          'Evolved from empiric plant extracts to Paul Ehrlich’s “magic bullet” (syphilis) to modern biologic targets like HMG-CoA reductase or BRAF V600E. Vemurafenib relapse showed single-target limits, driving systems-biology combination therapy (HTN, TB, HIV, cancer).',
      },
      {
        stage: '2. High-Throughput Screening (HTS)',
        detail: 'Screens chemical libraries to identify “lead” compounds modulating target activity.',
      },
      {
        stage: '3. Medicinal Chemistry Optimization',
        detail:
          'Refines leads for target specificity, minimal off-target effects, and human-suitable PK (consistent bioavailability, long t½, no high-risk PK).',
      },
      {
        stage: '4. Clinical Trials (Phases 1 → 2 → 3)',
        detail:
          'Phase 1 (initial safety & tolerance) → Phase 2 (dose finding) → Phase 3 (large efficacy trials). Very costly with high lead attrition.',
      },
      {
        stage: '5. Genomic Profiling & Repurposing',
        detail:
          'Identifies new targets, matches disease subsets for drug repurposing, and leverages human genetic support—which lowers drug development failure rates (Chap. 72).',
      },
    ],
  },

  summary: {
    mantra: 'No drug response should ever be termed idiosyncratic; all responses have a mechanism whose understanding will help guide further therapy with that drug.',
    principles: [
      'The benefits of drug therapy, however defined, should outweigh the risk.',
      'The smallest dosage necessary to produce the desired effect should be used.',
      'The number of medications and doses per day should be minimized.',
      'Although the literature is rapidly expanding, accessing it is becoming easier; electronic tools to search databases of literature and unbiased opinion will become increasingly commonplace.',
      'Genetics play a role in determining variability in drug response and is becoming a part of clinical practice (Chap. 72).',
      'Electronic health records and pharmacy systems will increasingly incorporate prescribing advice, such as indicated medications not used; unindicated medications being prescribed; and potential dosing errors, drug interactions, or genetically determined drug responses.',
      'Prescribers should be particularly wary when adding or stopping specific drugs that are especially liable to provoke interactions and adverse drug reactions.',
      'Prescribers should use only a limited number of drugs, with which they are thoroughly familiar.',
    ],
  },

  furtherReading: [
    'Chothe PP et al: Drug transporters in drug disposition: The year 2022 in review. Drug Metab Rev 55:343, 2023.',
    'Holford N: Pharmacodynamic principles and the time course of immediate drug effects. Transl Clin Pharmacol 25:157, 2017.',
    'Levy RH, Isabelle Ragueneau-Majlessi I: Past, present, and future of drug-drug interactions. Clin Pharmacol Ther 105:1286, 2019.',
    'McColl ER et al: The age of omics-driven precision medicine. Clin Pharmacol Ther 106:477, 2019.',
    'Sultana J et al: Clinical and economic burden of adverse drug reactions. J Pharmacol Pharmacother 4:S73, 2013.',
    'Wang RS et al: Multiomics network medicine approaches to precision medicine and therapeutics in cardiovascular diseases. Arterioscler Thromb Vasc Biol 43:493, 2023.',
  ],
};
