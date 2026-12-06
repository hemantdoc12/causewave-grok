/**
 * Sunday weeklies: AI-prepared newspaper reviews, distinct from authored insight series.
 * The PDF is the artefact. Issue pages carry a dek, disclaimer, embed, and download.
 */

export type WeeklyTitleId = 'impact-weekly' | 'ai-health-weekly';

export type WeeklyTitle = {
  id: WeeklyTitleId;
  name: string;
  tagline: string;
  description: string;
  masthead: string;
  path: string;
  cardTone: string;
  ogImage: string;
  ogImageAlt: string;
};

export type WeeklyIssue = {
  titleId: WeeklyTitleId;
  date: string;
  dateLabel: string;
  path: string;
  volume: string;
  number: string;
  headline: string;
  dek: string;
  excerpt: string;
  description: string;
  pdfPath: string;
  pageCount: number;
  linkedInUrl: string;
  highlights: string[];
  quote: { text: string; attribution: string };
  nextIssueLabel: string;
};

export const WEEKLY_AUTHOR = {
  name: 'Dr. Hemant L. Patel',
  jobTitle: 'Founder, Causewave Innovations LLP',
} as const;

export const WEEKLY_AI_DISCLAIMER =
  'Prepared end to end by AI. The editorial is Dr. Hemant L. Patel.';

export const WEEKLY_TITLES: WeeklyTitle[] = [
  {
    id: 'impact-weekly',
    name: 'Impact Weekly',
    tagline: 'The Sunday knowledge review',
    masthead: 'A Sunday synthesis of India’s CSR week — context, connections, and what the week’s moves mean.',
    description:
      'Sunday synthesis of India’s CSR week: courts, policy, enforcement, unspent funds, and social-stock windows — with offers recorded as offers.',
    path: 'weekly/impact-weekly/',
    cardTone: 'from-sky-500 to-sky-700',
    ogImage: 'images/og/weekly-impact.jpg',
    ogImageAlt: 'Sunday newspaper and CSR filings on a desk',
  },
  {
    id: 'ai-health-weekly',
    name: 'AI Health Weekly',
    tagline: 'The Sunday evidence review',
    masthead: 'What the week’s evidence supports, and what it does not.',
    description:
      'Sunday evidence review of AI in health: regulators, journals, and hospitals — graded by study type, with company claims labelled as such.',
    path: 'weekly/ai-health-weekly/',
    cardTone: 'from-teal-500 to-teal-700',
    ogImage: 'images/og/weekly-ai-health.jpg',
    ogImageAlt: 'Clinical evidence desk with a journal, stethoscope, and tablet',
  },
];

export const WEEKLY_ISSUES: WeeklyIssue[] = [
  {
    titleId: 'impact-weekly',
    date: '2026-10-11',
    dateLabel: 'Sunday, 11 Oct 2026',
    path: 'weekly/impact-weekly/2026-10-11/',
    volume: 'Vol. I',
    number: 'No. 1',
    headline: 'The week CSR took stock of itself',
    dek: 'NCCSR 2026 asked Indian CSR to move from compliance to commitment. The week’s own evidence showed how large that gap still is.',
    excerpt:
      'Courts left 80G standing on delay, a ₹10 crore trigger awaits winter, unspent CSR showed up in audits, and two ZCZP issues ran thin. Offers are not outcomes.',
    description:
      'Impact Weekly Vol. I No. 1 — the week CSR took stock of itself. NCCSR 2026, 80G Castrol, unspent CSR, ZCZP. Sunday review, prepared end to end by AI.',
    pdfPath: 'weekly/impact-weekly-2026-10-11.pdf',
    pageCount: 2,
    linkedInUrl:
      'https://www.linkedin.com/posts/dr-hemant-patel-b842a5143_impact-weekly-ugcPost-7514945413603311616-2wJQ/',
    highlights: [
      'Courts: the Supreme Court left the Bombay HC Castrol ruling on 80G for CSR donations standing — on delay, not on merits.',
      'Policy: a bill to double the CSR profit trigger to ₹10 crore awaits the Winter Session.',
      'Enforcement: an ED probe into alleged ₹200 crore routing through trusts. Still an allegation.',
      'Compliance: budgeted money left unspent.',
      'Markets: two ZCZP issues on the social stock exchanges, one already extended for thin demand.',
      'Editorial: commitment needs plumbing, not slogans.',
    ],
    quote: {
      text: 'Judge CSR by the difference it makes to lives, not the quantum it spends.',
      attribution: 'Ajit Seth at NCCSR 2026',
    },
    nextIssueLabel: 'Sunday, 18 October 2026',
  },
  {
    titleId: 'ai-health-weekly',
    date: '2026-10-11',
    dateLabel: 'Sunday, 11 Oct 2026',
    path: 'weekly/ai-health-weekly/2026-10-11/',
    volume: 'Vol. I',
    number: 'No. 1',
    headline: 'The week AI in health got audited',
    dek: 'Not launches. Checks.',
    excerpt:
      'The UK accepted 44 of 44 commission recommendations. A clinic chatbot was a safety signal, not proof of better care. A cleared hospital model was uneven by patient group.',
    description:
      'AI Health Weekly Vol. I No. 1 — the week AI in health got audited. UK 44/44, Airlock, AMIE, Epic K260008. Sunday review, prepared end to end by AI.',
    pdfPath: 'weekly/ai-health-weekly-2026-10-11.pdf',
    pageCount: 5,
    linkedInUrl:
      'https://www.linkedin.com/posts/dr-hemant-patel-b842a5143_aihealthweekly-ugcPost-7514946396509061120-3W2v/',
    highlights: [
      'The UK accepted all 44 recommendations of its AI healthcare commission and opened post-market monitoring.',
      'A patient-facing chatbot was tested in clinic — one hallucination, single-centre, single-arm. A safety signal, not proof of better care.',
      'An already-cleared hospital model showed uneven results by patient group.',
      'Note assistants wrote fuller notes that were less factual.',
      'Funding rounds were many, and mostly company-reported.',
      'India: NMC and device-rule notices were press-reported; the notices themselves were not seen.',
    ],
    quote: {
      text: "There's no finish line for what is good enough.",
      attribution: 'Rebecca Soskin Hicks, OpenAI',
    },
    nextIssueLabel: 'Sunday, 18 October 2026',
  },
  {
    titleId: 'impact-weekly',
    date: '2026-10-18',
    dateLabel: 'Sunday, 18 Oct 2026',
    path: 'weekly/impact-weekly/2026-10-18/',
    volume: 'Vol. I',
    number: 'No. 2',
    headline: 'The week the evidence caught up with the cheques',
    dek: 'Big long-horizon commitments landed in the same week as the strongest outcome data the sector has published all year.',
    excerpt:
      'Average monthly farm income rose 75% across 100+ CSR impact assessments in FY2024-25 (SoulAce). The week’s large cheques arrived without published baselines. Offers are not outcomes.',
    description:
      'Impact Weekly Vol. I No. 2 — the week the evidence caught up with the cheques. SoulAce +75% farm income, HSBC ₹200 crore. Prepared end to end by AI.',
    pdfPath: 'weekly/impact-weekly-2026-10-18.pdf',
    pageCount: 2,
    linkedInUrl:
      'https://www.linkedin.com/posts/dr-hemant-patel-b842a5143_impact-weekly-vol-i-no-2-18-october-activity-7517518295307198464-GnE0',
    highlights: [
      'SoulAce FY25: average monthly farm income up 75% across 100+ company-commissioned impact assessments.',
      'Women’s participation in livelihood activity rose from 18% to over 60% in the same studies.',
      'HSBC committed ₹200 crore to financial literacy, 2026–2030, with no targets or partner list yet.',
      'NCL’s Singrauli mining-college commitment crossed ₹107 crore; first students arrive in 2027.',
      'Tata Steel’s Kalinganagar watershed lifted beneficiary incomes 33.13% on baseline and won a CII national award.',
      'Editorial: offers are not outcomes. The measurements are the news.',
    ],
    quote: {
      text: 'Funds should translate into measurable outcomes rather than merely being spent.',
      attribution: 'Palghar Collector, 15 Oct',
    },
    nextIssueLabel: 'Sunday, 25 October 2026',
  },
  {
    titleId: 'ai-health-weekly',
    date: '2026-10-18',
    dateLabel: 'Sunday, 18 Oct 2026',
    path: 'weekly/ai-health-weekly/2026-10-18/',
    volume: 'Vol. I',
    number: 'No. 2',
    headline: 'The week patients met the model directly',
    dek: 'The front door of medicine has moved. The rulebook has not.',
    excerpt:
      'A chatbot now reads the records of millions who ask it for medical advice. The first patient-facing language model won clearance. The FDA’s comment window closes 19 October.',
    description:
      'AI Health Weekly Vol. I No. 2 — the week patients met the model directly. FDA comments, ChatGPT Health, 230 million weekly questions. Prepared end to end by AI.',
    pdfPath: 'weekly/ai-health-weekly-2026-10-18.pdf',
    pageCount: 5,
    linkedInUrl:
      'https://www.linkedin.com/posts/dr-hemant-patel-b842a5143_ai-health-weekly-vol-i-no-2-18-october-activity-7517517869367271424-Pzog',
    highlights: [
      'FDA comments on its first generative-AI device framework close 19 October; a same-day petition asks whether these tools are the agency’s business at all.',
      'ChatGPT Health now reads provider and Apple Health records; the company says 230 million people ask health questions weekly.',
      'SimBioSys TumorSight Risk: first AI breast-MRI recurrence score cleared on a 2,129-patient retrospective validation — figures company-reported.',
      'Stanford MediSyn: open synthetic medical images matched task-specific models across six specialties and ten modalities.',
      'The AMA set a four-question test for clinical AI agents: what it does, what evidence it works, what it may do, and who is accountable.',
      'India: AI MedTech still runs on CDSCO guidance, not a dedicated statute.',
    ],
    quote: {
      text: 'A clearance is a starting line. A discussion paper is a map of questions. Neither is a finish line.',
      attribution: 'Editorial, AI Health Weekly',
    },
    nextIssueLabel: 'Sunday, 25 October 2026',
  },
  {
    titleId: 'impact-weekly',
    date: '2026-10-25',
    dateLabel: 'Sunday, 25 Oct 2026',
    path: 'weekly/impact-weekly/2026-10-25/',
    volume: 'Vol. I',
    number: 'No. 3',
    headline: 'The week outcomes stopped being a report and became the deal',
    dek: 'The WHO documented a CSR-backed eye-care programme as a national model, a state tranche releases only when 600 rural youth land jobs, and a skilling centre announced offers at its inauguration.',
    excerpt:
      'Measurement moved from the annual report into the structure of the work. WHO documented Asha Kirana. NSDC’s first SSE instrument pays on verified placement. 100 job offers landed at a ribbon-cutting. Offers are not outcomes.',
    description:
      'Impact Weekly Vol. I No. 3 — the week outcomes became the deal. WHO Asha Kirana, NSDC ZCZP, 100 job offers. Prepared end to end by AI.',
    pdfPath: 'weekly/impact-weekly-2026-10-25.pdf',
    pageCount: 2,
    linkedInUrl:
      'https://www.linkedin.com/posts/dr-hemant-patel-b842a5143_impact-weekly-no-3-19-24-october-2026-activity-7519981372267237376-BoO-',
    highlights: [
      'WHO documented Karnataka’s Asha Kirana: 14 million eye screenings, 393 permanent vision centres inside government hospitals.',
      'NSDC’s first social-stock-exchange instrument: Madhya Pradesh’s ₹5.60 crore releases only when 600 rural youth verifiably start work abroad.',
      'Disability programmes, elderly care, climate resilience and sports may join Schedule VII; MCA takes the final call after Niti Aayog’s blueprint.',
      'Primus Partners argues 10% of the annual CSR pool — about ₹4,000 crore a year — for frontier-tech R&D. Still a proposal.',
      'Hyderabad’s Green Skills & Applied AI CoE opened with 100 job offers at the ribbon-cutting.',
      'Grace Cancer’s ₹1-crore ZCZP closed at a reported 0.07x. Editorial: offers are not outcomes.',
    ],
    quote: {
      text: 'Every outcome, every rupee.',
      attribution: 'Ashishkumar Chauhan, NSE MD & CEO, at the NSDC ZCZP listing, 22 Oct',
    },
    nextIssueLabel: 'Sunday, 1 November 2026',
  },
  {
    titleId: 'ai-health-weekly',
    date: '2026-10-25',
    dateLabel: 'Sunday, 25 Oct 2026',
    path: 'weekly/ai-health-weekly/2026-10-25/',
    volume: 'Vol. I',
    number: 'No. 3',
    headline: 'The week the evidence asked harder questions',
    dek: 'A diagnostic model beat doctors on paper, a meta-analysis showed humans rarely correct a wrong machine, and the FDA’s first generative-AI docket closed under a pile of letters.',
    excerpt:
      'The strongest items this week cut in opposite directions. A generalist diagnostic AI posted its best benchmark yet. The week’s best oversight evidence found the odds of a correct clinical decision about ten times higher when automated advice was correct than when it was wrong.',
    description:
      'AI Health Weekly Vol. I No. 3 — the week the evidence asked harder questions. MAI-DxO 83% vs 36%, FDA 500 comments. Prepared end to end by AI.',
    pdfPath: 'weekly/ai-health-weekly-2026-10-25.pdf',
    pageCount: 5,
    linkedInUrl:
      'https://www.linkedin.com/posts/dr-hemant-patel-b842a5143_ai-health-weekly-no-3-25-october-2026-activity-7519981781287153664-HMxX',
    highlights: [
      'Microsoft’s MAI-DxO, in Science: 83% of NEJM clinicopathological cases against 36% for experienced physicians — written puzzles, not patients.',
      'npj Digital Medicine: odds of a correct clinician decision about ten times higher with correct than incorrect automated advice (OR 10.19); 26.6% of erroneous ECG interpretations never corrected.',
      'FDA generative-AI device docket closed 19 October with more than 500 comments; draft guidance promised within months.',
      'Google’s AI-guided gestational-age assessment from novice “blind sweep” ultrasounds held up across new cohorts (JAMA Network Open).',
      'Johns Hopkins Bayview alerted 3,182 patients after a staffer entered their data into an AI tool outside governance.',
      'India: a public register of AI health systems is still a proposal; ICMR picked seven institutions with ₹105 crore for indigenous devices.',
    ],
    quote: {
      text: 'The safeguard we cite most is the one we measure least.',
      attribution: 'Editorial, AI Health Weekly',
    },
    nextIssueLabel: 'Sunday, 1 November 2026',
  },
  {
    titleId: 'impact-weekly',
    date: '2026-11-01',
    dateLabel: 'Sunday, 1 Nov 2026',
    path: 'weekly/impact-weekly/2026-11-01/',
    volume: 'Vol. I',
    number: 'No. 4',
    headline: 'The bell rang; the ministry has not counted what it rings in',
    dek: 'Lighthouse Communities Foundation completed the exchange route this paper tracked all month, the Centre confirmed it has no assessment of what that route brings in, and the week’s firmest outcome numbers came from five- and thirteen-year retrospectives.',
    excerpt:
      'Eighteen days after first tracking Lighthouse, the livelihoods non-profit rang the bell at the BSE Social Stock Exchange on 29 Oct — the first ZCZP this paper followed end to end. MCA said no assessment of institutional capital. The week’s outcome numbers came from looking backwards.',
    description:
      'Impact Weekly Vol. I No. 4 — the bell rang; the ministry has not counted. Lighthouse ZCZP listing, MCA USQ 3559. Prepared end to end by AI.',
    pdfPath: 'weekly/impact-weekly-2026-11-01.pdf',
    pageCount: 2,
    linkedInUrl:
      'https://www.linkedin.com/posts/dr-hemant-patel-b842a5143_impact-weekly-no-4-26-31-october-2026-activity-7522506884654993408-OABn',
    highlights: [
      'Lighthouse Communities Foundation listed on the BSE Social Stock Exchange on 29 Oct — 500 Pune youth, 77% one-year retention, 51 centres across six states.',
      'MCA told Parliament (USQ 3559) it has no assessment of institutional capital through the ZCZP CSR route; Schedule VII (xiii) since 27 May, 10% cap.',
      'Maruti’s OSCOE Foundation filed as a Section 8 company with ₹1 lakh initial capital; ROC approval still pending.',
      'MCA extended FY26 filing: financial statements to 31 December, returns to 31 January.',
      'IIT Kharagpur’s Physical AI school drew ₹22.5 crore in alumni giving — philanthropy, not CSR.',
      'Tata Capital’s five-year retrospective: 5.5 lakh lives in Maharashtra, 37 lakh nationwide (CM Fadnavis).',
    ],
    quote: {
      text: 'We look forward to transforming a million youth, nationally - helping them choose and build the careers they aspire to.',
      attribution: 'Dr. Ganesh Natarajan, Co-Founder & Chairman, LCF, at the BSE SSE listing, 29 Oct',
    },
    nextIssueLabel: 'Sunday, 8 November 2026',
  },
  {
    titleId: 'ai-health-weekly',
    date: '2026-11-01',
    dateLabel: 'Sunday, 1 Nov 2026',
    path: 'weekly/ai-health-weekly/2026-11-01/',
    volume: 'Vol. I',
    number: 'No. 4',
    headline: 'The week the rules diverged',
    dek: 'Washington erased the AI label from health-record certification; the WHO answered with a roadmap and a partnership; Medicare’s AI gatekeeper posted first outcomes.',
    excerpt:
      'The US removed mandatory AI disclosure from EHR certification in the same days Medicare’s pilot published first numbers on AI gatekeeping; WHO, Europe and India moved the other way. The week’s divergence is in force, with dates attached.',
    description:
      'AI Health Weekly Vol. I No. 4 — the week the rules diverged. HTI-5, WHO roadmap, Medicare WISeR 15–20%. Prepared end to end by AI.',
    pdfPath: 'weekly/ai-health-weekly-2026-11-01.pdf',
    pageCount: 5,
    linkedInUrl:
      'https://www.linkedin.com/posts/dr-hemant-patel-b842a5143_ai-health-weekly-no-4-1-november-2026-activity-7522507145200902144-AaLj',
    highlights: [
      'HTI-5 deletes the DSS source-attribute / model-card requirement, drops 14 of 60 certification criteria, and cites HHS’s own $1.55 billion figure; effective 28 December.',
      'WHO Europe: 53 states adopted a unanimous AI-in-health roadmap to 2033. WHO SEARO signed an evaluation partnership with Wadhwani for India’s public-health AI.',
      'Medicare’s WISeR AI prior-auth pilot (JAMA): 15–20% drop in targeted services, the decline fading; the unit is services, not patients.',
      'Nature Health: five models, 177,000 outputs each; the leading product took 97.5% of first choices.',
      'Sixty percent of Americans are uncomfortable with AI in their own diagnosis.',
      'India’s public path this week is WHO evaluation plus a parliamentary demand for an AI-health law — not yet a bill.',
    ],
    quote: {
      text: 'The distance that still needs closing is not between Washington and Geneva. It is between the test set, the prior-auth log, and the patient.',
      attribution: 'Editorial, AI Health Weekly',
    },
    nextIssueLabel: 'Sunday, 8 November 2026',
  },
  {
    titleId: 'impact-weekly',
    date: '2026-11-08',
    dateLabel: 'Sunday, 8 Nov 2026',
    path: 'weekly/impact-weekly/2026-11-08/',
    volume: 'Vol. I',
    number: 'No. 5',
    headline: 'Three levels of government built CSR pipes this week; the first pushback arrived within a day',
    dek: 'A national school meet, Karnataka’s adoption programme and Wayanad’s district platform all moved to organise CSR demand — while the week’s biggest cheques went around the CSR system entirely, and its firmest numbers were outcome counts.',
    excerpt:
      'Three levels of government built CSR pipes this week; the first pushback arrived within a day. Vidyanjali, Karnataka’s 1,000-school adoption, and Wayanad’s Bhoomi matching platform organised demand. The week’s biggest cheques went around CSR entirely; its firmest numbers were outcome counts.',
    description:
      'Impact Weekly Vol. I No. 5 — three levels of government built CSR pipes; pushback in a day. Karnataka, Bhoomi. Prepared end to end by AI.',
    pdfPath: 'weekly/impact-weekly-2026-11-08.pdf',
    pageCount: 2,
    linkedInUrl:
      'https://www.linkedin.com/posts/dr-hemant-patel-b842a5143_impact-weekly-no-5-2-7-november-2026-activity-7525040142101839872-SIEM',
    highlights: [
      'Education Ministry’s National CSR Meet (31 Oct) routed corporate support through Vidyanjali to needs government schools have already flagged.',
      'Karnataka launched Namma Shaale Namma Javabdari: 1,000 rural schools first, 2,000 in the broader plan. Resistance arrived within a day.',
      'Wayanad’s Bhoomi matching platform — it collects no money itself — has supported 451 students, 254 of them directly affected by the July 2024 landslides.',
      'Star Health’s 32 free Arogya Seva Kendra clinics, with Piramal Swasthya across nine states, recorded 1.83 lakh beneficiary visits in year one — company-reported.',
      'Nita Ambani announced Anant Ashray, a 100-acre not-for-profit township at Karjat for over 5,000 — philanthropy, not CSR.',
      'Joy Alukkas committed ₹100 crore to philanthropy, launched by Kerala’s Chief Minister. Also not billed as CSR.',
    ],
    quote: {
      text: 'Above all, we hope Nita Mukesh Ambani Anant Ashray gives every person, at every age, the chance to live with dignity and look forward to each new day with hope.',
      attribution: 'Nita Ambani, Founder & Chairperson, Reliance Foundation, at the Karjat groundbreaking, 1 Nov',
    },
    nextIssueLabel: 'Sunday, 15 November 2026',
  },
  {
    titleId: 'ai-health-weekly',
    date: '2026-11-08',
    dateLabel: 'Sunday, 8 Nov 2026',
    path: 'weekly/ai-health-weekly/2026-11-08/',
    volume: 'Vol. I',
    number: 'No. 5',
    headline: 'The week AI got measured',
    dek: 'A randomised trial cut an autoimmune diagnostic odyssey by two-thirds; an audit of 163 cleared devices found most updates reporting no benefit data; two studies showed trust outrunning accuracy.',
    excerpt:
      'This week produced the rarest thing in health AI: numbers with denominators. A randomised alert inside the record shortened diagnosis; an audit of 163 cleared devices found most updates reporting no benefit data. People trusted wrong AI anyway.',
    description:
      'AI Health Weekly Vol. I No. 5 — the week AI got measured. AURA 43 vs 138 days, 163-device audit, trust study. Prepared end to end by AI.',
    pdfPath: 'weekly/ai-health-weekly-2026-11-08.pdf',
    pageCount: 5,
    linkedInUrl:
      'https://www.linkedin.com/posts/dr-hemant-patel-b842a5143_ai-health-weekly-no-5-8-november-2026-activity-7525040603240407040-ha5a',
    highlights: [
      'AURA (NEJM AI): 2,385 patients randomised; among those diagnosed, median wait fell from 138 to 43 days (HR 1.9, 95% CI 1.3–2.7). Single academic system.',
      'JAMA Network Open: of 163 AI devices cleared via 510(k), 56 (34.4%) were updated after clearance; 48 of those 56 reported no clinical or organisational benefit in any update entry.',
      'A 300-participant NEJM AI study found people trusted AI medical advice even when the system was wrong; disclaimers did not correct it.',
      'Senator Cassidy circulated a PATIENT AI Act discussion draft: a Medicare payment path for autonomous AI. A draft for comment, not a bill.',
      'FDA: PulseAI ECG algorithm cleared (510(k)); Cleo Skin received breakthrough-device designation — a faster review lane, not an authorisation.',
      'India’s SAHI roadmap entered final drafting after the fourth committee meeting; IIT Jodhpur and ICMR founded a rural-AI centre with a “doctor final” rule.',
    ],
    quote: {
      text: 'Trust is not a deployment strategy, and an update without benefit data is not a safety case.',
      attribution: 'Editorial, AI Health Weekly',
    },
    nextIssueLabel: 'Sunday, 15 November 2026',
  },
  {
    titleId: 'impact-weekly',
    date: '2026-11-15',
    dateLabel: 'Sunday, 15 Nov 2026',
    path: 'weekly/impact-weekly/2026-11-15/',
    volume: 'Vol. I',
    number: 'No. 6',
    headline: 'Karnataka took its CSR schools ask to the Centre; the week’s real answers arrived as counts',
    dek: 'The 1,000-school push met organised opposition at home and an appeal to Delhi inside four days — while a Mysuru launch, a coal-belt coaching pipeline and a renamed Marico programme put numbers, not promises, on the table.',
    excerpt:
      'Karnataka took its 1,000-school CSR ask to the Centre days after school committees drew a boundary around private adoption. Bharat Vann launched with a three-year maintenance commitment. The week’s firmest numbers were pipelines that publish counts.',
    description:
      'Impact Weekly Vol. I No. 6 — Karnataka took its CSR schools ask to the Centre; the week’s real answers arrived as counts. Prepared end to end by AI.',
    pdfPath: 'weekly/impact-weekly-2026-11-15.pdf',
    pageCount: 2,
    linkedInUrl:
      'https://www.linkedin.com/posts/dr-hemant-patel-b842a5143_impact-weekly-no-6-9-14-november-2026-activity-7527568196166512640-FCV4',
    highlights: [
      'Bharat Vann launched in Mysuru on 13 Nov: two lakh native saplings, SBI and SBI Foundation under CSR, three-year maintenance in writing.',
      'Karnataka’s school committees opposed private adoption of government schools; three days later the CM asked MCA to align CSR with the 1,000-school plan.',
      'SECL’s Sushrut free residential NEET coaching records 100+ results in two to three years — company-reported, attributed to its PRO.',
      'NHRC asked the WCD Ministry to examine Meta’s reported UNICEF funding — an examination request, not a finding.',
      'Marico renamed Nihar Shanti and led with its ledger: 1.26 lakh teachers trained, about 12.69 lakh students benefited.',
      'TCS completed its first 50 Tech Days: 23,000+ students, 912 faculty, 27 cities. Editorial: a count you can revisit beats a commitment you can only applaud.',
    ],
    quote: {
      text: 'With the renewed identity, Nihar Shanti Mazbooti Ki Paathshala moves beyond creating moments of fun and engagement to creating meaningful, long-term impact.',
      attribution: 'Amit Bhasin, Chief Legal Officer & Group Counsel, Marico, on the Nihar Shanti rebrand, 13 Nov',
    },
    nextIssueLabel: 'Sunday, 22 November 2026',
  },
  {
    titleId: 'ai-health-weekly',
    date: '2026-11-15',
    dateLabel: 'Sunday, 15 Nov 2026',
    path: 'weekly/ai-health-weekly/2026-11-15/',
    volume: 'Vol. I',
    number: 'No. 6',
    headline: 'The week AI sat down with the patient',
    dek: 'Patients can now query their own records through a general chatbot; hospitals were offered a governed agent layer; and a controlled study measured how a single drug ad steers an AI’s answer.',
    excerpt:
      'The patient interface, long hypothetical, became product this week: one of the largest US EHR vendors opened patient-permitted record access to Claude, and Google shipped an agent layer wired read-only into Epic and Oracle Health. The evidence ran both ways.',
    description:
      'AI Health Weekly Vol. I No. 6 — the week AI sat down with the patient. Claude records, Gemini healthcare, echo RCT. Prepared end to end by AI.',
    pdfPath: 'weekly/ai-health-weekly-2026-11-15.pdf',
    pageCount: 5,
    linkedInUrl:
      'https://www.linkedin.com/posts/dr-hemant-patel-b842a5143_ai-health-weekly-no6-15november2026-activity-7527568489927286784-FLTr',
    highlights: [
      'First randomised trial of AI-written echo reports: 1,200 scans, 21 Kaiser Permanente sites; substantial edits 50.6% AI vs 49.7% human; reading time 8.5 to 4.6 minutes. Conference abstract; reports, not patient outcomes.',
      'Mount Sinai / Lancet Digital Health: labelled drug ad before cases across 12 models, 258,559 responses; advertised drug selected 47.6% with ad vs 35% without; ad acknowledged 29.9% of the time.',
      'Google Gemini for healthcare US preview: governed agent layer, read-only into Epic and Oracle Health — no write-back.',
      'athenahealth MCP server lets patients query their own records through Claude, across 160,000-plus US physicians.',
      'AMA adopted policy that AI cannot receive physician licensure or titles; vendors, not physicians, liable for defective products. KFF: eight states limit solely automated insurance denials this year.',
      'India: 61% of 976 surveyed consumers prefer instant AI or online answers to waiting for a professional (BCG). Editorial: an answer that looks clinically reasonable can still raise the question of who it is working for.',
    ],
    quote: {
      text: 'An answer can be clinically reasonable and still raise an important question about why the AI arrived at that answer.',
      attribution: 'Girish Nadkarni, Mount Sinai, on the ad-influence study',
    },
    nextIssueLabel: 'Sunday, 22 November 2026',
  },
  {
    titleId: 'impact-weekly',
    date: '2026-11-22',
    dateLabel: 'Sunday, 22 Nov 2026',
    path: 'weekly/impact-weekly/2026-11-22/',
    volume: 'Vol. I',
    number: 'No. 7',
    headline: 'A wider CSR menu, a weaker test of results?',
    dek: 'The MCA draft would make impact assessment voluntary. The same week offered a useful counterweight: income, ownership and school-return counts that can be revisited.',
    excerpt:
      'The MCA draft of 11 November would widen eligible CSR and make impact assessment voluntary. BAIF reported a baseline-to-endline income gain; ITC counted children returning to school. Neither settles causation. Both expose a claim to a later check.',
    description:
      'Impact Weekly Vol. I No. 7 — a wider CSR menu, a weaker test of results? MCA draft, BAIF income, ITC school return. Prepared end to end by AI.',
    pdfPath: 'weekly/impact-weekly-2026-11-22.pdf',
    pageCount: 2,
    linkedInUrl:
      'https://www.linkedin.com/posts/dr-hemant-patel-b842a5143_impact-weekly-no-7-16-21-november-2026-activity-7530124510835126272-2-Gh',
    highlights: [
      'MCA draft dated 11 Nov: impact assessment would become voluntary; comments until 11 Dec. Proposed rules, not operative law.',
      'BAIF Krushi Sankalp: officer-reported household income ₹75,760 to ₹1 lakh (35%), women’s FPO shareholding 8.6% to 55.4%. Baseline-endline, not a comparison group.',
      'ITC told BW Businessworld that 125 Supplementary Learning Centres helped mainstream 4,030 out-of-school children in FY2025-26 — company-reported.',
      'Supreme Court asked NHAI to consider CSR-backed cattle shelters near toll plazas; NHAI’s ₹5,000 crore is an estimate, not an allocation. Listed for January.',
      'PNB Housing Finance contributed ₹10 crore to PM CARES — company-reported actual contribution, unlike NHAI’s contested estimate.',
      'J&K Bank’s HRIDHAAN identified 34 Baramulla children for cardiac care; Muthoot announced ₹30 lakh of medicines for 100 Kerala liver patients. Pathways, not recoveries.',
    ],
    quote: {
      text: 'The phase 2 will concentrate on institutional strengthening, productivity enhancement, enterprise development, value addition and improved access to markets and services across Maharashtra and Karnataka.',
      attribution: 'Bharat Kakade, BAIF President; The Times of India, 14 Nov',
    },
    nextIssueLabel: 'Sunday, 29 November 2026',
  },
  {
    titleId: 'ai-health-weekly',
    date: '2026-11-22',
    dateLabel: 'Sunday, 22 Nov 2026',
    path: 'weekly/ai-health-weekly/2026-11-22/',
    volume: 'Vol. I',
    number: 'No. 7',
    headline: 'The week measurement became the bottleneck',
    dek: 'Washington promised to pay for AI by results; an experiment showed supervisors cannot see a failing model; and a French scientist told Bengaluru that hospitals cannot tell whether their AI works at all.',
    excerpt:
      'Washington now proposes to pay for AI by results, and a randomised experiment says the watchers cannot watch. The scarce resource in clinical AI is no longer the model. It is the measurement.',
    description:
      'AI Health Weekly Vol. I No. 7 — the week measurement became the bottleneck. Silent-failure experiment, outcomes pay. Prepared end to end by AI.',
    pdfPath: 'weekly/ai-health-weekly-2026-11-22.pdf',
    pageCount: 5,
    linkedInUrl:
      'https://www.linkedin.com/posts/dr-hemant-patel-b842a5143_ai-health-weekly-no-7-16-21-november-2026-activity-7530126363672932352-Q-FI',
    highlights: [
      'npj Digital Medicine: 48 physicians supervised a cardiac-auscultation AI stepped from 90% reliability to zero; accuracy fell 81% to 58%, below their unassisted baseline; one in eight spontaneously noticed.',
      'US federal clinical-AI roadmap: a “better than today” standard, staged autonomy, outcomes-based payment via ACCESS. Intent, not rulemaking.',
      'npj Digital Medicine: 1,574 adults in mainland China, 5×2 factorial AI disclosure; high-severity conditions amplified negative responses to therapeutic AI. Stated intentions, not clinic behaviour.',
      'OpenAI says computer-use agents now draft orders and prior authorisations at CVS Health and Cigna; Apollo’s Microsoft-built agent assembles 600 safety cases a month across 55 hospitals. Company-reported.',
      'AMA-FSMB accountability proceedings: workgroup draft due December, vote April 2027. A meeting record, not policy.',
      'India: Kolhapur’s Maha-Pulse wired 104 facilities into one AI command centre (state-reported); Khushi TB chatbot launched in 12 languages. Editorial: buy the instrument with the tool.',
    ],
    quote: {
      text: 'AI will be judged by whether it makes medicines faster, cheaper and better — and if it does not, we have failed the AI revolution.',
      attribution: 'Siddhartha Mukherjee, Hindustan Times Leadership Summit, 14 November',
    },
    nextIssueLabel: 'Sunday, 29 November 2026',
  },
  {
    titleId: 'impact-weekly',
    date: '2026-11-29',
    dateLabel: 'Sunday, 29 Nov 2026',
    path: 'weekly/impact-weekly/2026-11-29/',
    volume: 'Vol. I',
    number: 'No. 8',
    headline: 'A week of meals, listings and one completed count',
    dek: 'Singareni put ₹61.44 crore behind school breakfast kitchens and Maharashtra’s relief fund joined the Social Stock Exchange. The week’s only complete measured chain was smaller: 567 children screened, 115 prescribed spectacles, 57 referred.',
    excerpt:
      'The week’s largest commitment was food: nine kitchens and four lakh students. Maharashtra’s CM Relief Fund registered on the Social Stock Exchange. The only complete measured chain was smaller — 567 screened, 115 prescribed, 57 referred — and can be checked at each link.',
    description:
      'Impact Weekly Vol. I No. 8 — a week of meals, listings and one completed count. Singareni kitchens, SSE listing, eye-camp chain. Prepared end to end by AI.',
    pdfPath: 'weekly/impact-weekly-2026-11-29.pdf',
    pageCount: 2,
    linkedInUrl:
      'https://www.linkedin.com/posts/dr-hemant-patel-b842a5143_impact-weekly-no-8-23-28-november-2026-activity-7532660449797128192-EfWH',
    highlights: [
      'SCCL’s ₹61.44 crore funds nine centralised breakfast kitchens under the Telangana Breakfast Scheme; four operational, five more expected. Coverage, not attendance or learning.',
      'Maharashtra CM Relief Fund registered on the Social Stock Exchange to raise ZCZP money for expensive treatment. Registration, not funds raised.',
      'Mars Shubh Samriddhi: USD 22.4 million for 26,500 UP mint-farming households and 400 women’s SHGs. Company supply-chain programme, not billed as CSR.',
      'MCA draft lists eight grounds to cancel a CSR-1 agency, including fraud and diversion; comments close 11 Dec. Draft, not operative law.',
      'L&T and Sankar Foundation screened 567 Visakhapatnam students, prescribed spectacles for 115, referred 57. Screening and referral, not restored vision.',
      'NSE suspended the Matoshri trust’s matured ZCZP security from 20 Nov — ordinary instrument retirement, not a performance finding.',
    ],
    quote: {
      text: 'The fundamental principle of CSR should be to give back to society many times over what businesses receive from it.',
      attribution: 'Karnataka Governor Sudha Yadav, quoting J R D Tata; Lok Bhavan statement via PTI/ThePrint, 27 Nov',
    },
    nextIssueLabel: 'Sunday, 6 December 2026',
  },
  {
    titleId: 'ai-health-weekly',
    date: '2026-11-29',
    dateLabel: 'Sunday, 29 Nov 2026',
    path: 'weekly/ai-health-weekly/2026-11-29/',
    volume: 'Vol. I',
    number: 'No. 8',
    headline: 'The week the examiners arrived',
    dek: 'The NHS began the largest trial yet of AI as a mammogram reader; Australia moved from teaching scribe makers the rules to enforcing them; Korea prepared its first verdicts on medical AI evidence; and OpenAI showed how quietly a privacy pledge can be revised.',
    excerpt:
      'Evaluation was the week’s connective tissue: a national trial, a compliance sweep, a formal assessment and a codified classification. The strongest answers arrived with criteria published in advance; the weakest were made up or revised behind closed doors.',
    description:
      'AI Health Weekly Vol. I No. 8 — the week the examiners arrived. EDITH trial, TGA scribes, Korea rubric unpublished. Prepared end to end by AI.',
    pdfPath: 'weekly/ai-health-weekly-2026-11-29.pdf',
    pageCount: 5,
    linkedInUrl:
      'https://www.linkedin.com/posts/dr-hemant-patel-b842a5143_ai-health-weekly-no-8-29-november-2026-activity-7532656296081362944-KxS5',
    highlights: [
      'NHS EDITH trial: recruitment begun at Cambridge, first of 30 UK sites; nearly 700,000 women over three years, AI as one of two mammogram reads. Prospective; detection without over-diagnosis is the bar.',
      'OpenAI 19 Nov Health Privacy Notice lets connected-health ChatGPT conversations train models unless the user finds the opt-out, reversing a July never-train pledge. Vendor policy, not law.',
      'TGA review: eight of 12 digital scribes judged likely medical devices; none then registered. Education phase over; compliance begins. Digital mental health consultation closes 7 Dec.',
      'Korea NECA assessing 11 moratorium-era technologies; companies say the rubric is unpublished; verdicts delayed from November. One firm has already sued over a prior assessment.',
      'FDA wrote capsule-endoscopy AI into 21 CFR 876.1540 with named special controls published in advance. Public inspection 27 Nov.',
      'India: CATCH 2.0 opened cancer-AI grants (up to ₹50 lakh, scale-up ₹1 crore); AIIMS Delhi took BHASHINI voice prescriptions institute-wide. Announcement-level / rollout, not outcomes.',
    ],
    quote: {
      text: 'Innovation is not a nice-to-have. It is the key to alleviating the burden on the NHS and making it fit for the future.',
      attribution: 'Lord Mair, Chair, Lords Science and Technology Committee, 26 November',
    },
    nextIssueLabel: 'Sunday, 6 December 2026',
  },
  {
    titleId: 'impact-weekly',
    date: '2026-12-06',
    dateLabel: 'Sunday, 6 Dec 2026',
    path: 'weekly/impact-weekly/2026-12-06/',
    volume: 'Vol. I',
    number: 'No. 9',
    headline: 'The week the exchange answered back',
    dek: 'FUEL asked the Social Stock Exchange for ₹50 lakh and was offered ₹15 crore. ICICI Foundation committed ₹500 crore to cancer care and research. The week’s firmest evidence came in smaller, checkable counts: 33,400 animals, each with a digital identity.',
    excerpt:
      'FUEL’s second Zero Coupon Zero Principal issue closed about 30 times oversubscribed. That is demand, not delivery: admissions and completions still have to be counted. The week’s most checkable figure was smaller — more than 33,400 street animals, each with a digital identity.',
    description:
      'Impact Weekly Vol. I No. 9 — the week the exchange answered back. FUEL 30× oversubscribed, ICICI ₹500 crore, BSES 33,400. Prepared end to end by AI.',
    pdfPath: 'weekly/impact-weekly-2026-12-06.pdf',
    pageCount: 2,
    linkedInUrl:
      'https://www.linkedin.com/posts/dr-hemant-patel-b842a5143_impact-weekly-no-9-30-november-5-december-activity-7535216257223168000-WmAk',
    highlights: [
      'FUEL’s second SSE ZCZP issue: about ₹15 crore subscribed against a ₹50 lakh target for 25 MBA places; 80% corporate. First issue ₹98.29 lakh, 40 women, no dropouts. Demand, not completions.',
      'ICICI Foundation committed ₹500 crore to IISc for cancer care and research — 70,000 sq ft at the upcoming hospital plus an Advanced Oncology Research Centre. Buildings and equipment are delivery.',
      'BSES Sparsh: more than 33,400 Delhi street dogs and cats sterilised, vaccinated and microchipped since February 2025. Identities that can be re-checked; population and rabies outcomes are not yet reported.',
      'Steel Ministry asked CPSEs to work as long-term, outcome-oriented partners around plants and mines. Framing, not new audited results; SAIL meals and NMDC school remain delivery counts.',
      'Axis Bank committed multi-year CSR grants to the Manipal Hospice & Respite Centre in Udupi (600+ patients in year one); no total figure disclosed.',
      'MCA draft CSR amendments still open for comment until 11 December. Draft, not operative law. Bokaro Steel Plant CSR old-age-home EOI closes 7 December.',
    ],
    quote: {
      text: 'We were able to raise the ₹50 lakh, and it got oversubscribed.',
      attribution: 'Dr Ketan Deshpande, founder and chairman, FUEL, to CNBC-TV18, 1 Dec',
    },
    nextIssueLabel: 'Sunday, 13 December 2026',
  },
  {
    titleId: 'ai-health-weekly',
    date: '2026-12-06',
    dateLabel: 'Sunday, 6 Dec 2026',
    path: 'weekly/ai-health-weekly/2026-12-06/',
    volume: 'Vol. I',
    number: 'No. 9',
    headline: 'The week approval grew a second half',
    dek: 'A UK government test found an AI that spots medication problems but proposes the right fix under half the time in complex cases; the FDA hired a safety nonprofit to watch cleared devices in hospitals; and a Cambridge model found every confirmed kidney cancer in a screening trial of 3,999 people.',
    excerpt:
      'Clearance was the starting line, not the finish. The strongest evidence came from teams testing tools on real data and from regulators building ways to watch devices in use. Against that, the US is trimming AI disclosure duties in certified health records, and the week’s most striking result rests on 13 cancers.',
    description:
      'AI Health Weekly Vol. I No. 9 — the week approval grew a second half. UK 46.9% fix rate, ECRI watch, 13 cancers. Prepared end to end by AI.',
    pdfPath: 'weekly/ai-health-weekly-2026-12-06.pdf',
    pageCount: 5,
    linkedInUrl:
      'https://www.linkedin.com/posts/dr-hemant-patel-b842a5143_ai-health-weekly-no-9-6-dec-2026-activity-7535214649630441472-KosI',
    highlights: [
      'UK government AI Incubator and AI Security Institute, with Oxford, Nottingham and Liverpool: LLM medication-safety system on real NHS reviews; fully correct issue-and-fix pairs in 46.9% of a complex sample. Retrospective.',
      'ECRI says the FDA contracted it to watch AI-enabled devices in hospitals: 12 months of performance data, public dashboards, recruitment through March 2027. Bone-density software class II order lists postmarket monitoring.',
      'Cambridge RADAR on Yorkshire Kidney Screening Trial CTs: all 13 confirmed cancers at 93.4% specificity (AUC 0.983) among 3,999 people. Small-n; modelled cost and radiation savings are simulations.',
      'ONC HTI-5 final rule, effective 28 December, removes 14 of 60 certification criteria and scales back source-attribute and risk-management duties for predictive AI in certified records.',
      'NIMHANS found 31 of 48 mental-health chatbots with at least one safety concern. AIIMS Delhi is adapting Google’s MedGemma for triage and dermatology; Google gave no timeline.',
      'CATCH 2.0 cancer-AI applications close 22 December. MHRA AI Airlock phase 3 targets post-market oversight; mental-health Airlock applications close 22 January 2027.',
    ],
    quote: {
      text: 'A device that performs well in premarket studies can behave differently across hospitals, patient populations, and workflows.',
      attribution: 'Marcus Schabacker, President and CEO, ECRI, 3 December',
    },
    nextIssueLabel: 'Sunday, 13 December 2026',
  },
];

export function getWeeklyTitle(id: WeeklyTitleId): WeeklyTitle {
  const title = WEEKLY_TITLES.find((t) => t.id === id);
  if (!title) throw new Error(`Unknown weekly title: ${id}`);
  return title;
}

export function getWeeklyIssue(titleId: WeeklyTitleId, date: string): WeeklyIssue | undefined {
  return WEEKLY_ISSUES.find((issue) => issue.titleId === titleId && issue.date === date);
}

export function issuesForTitle(titleId: WeeklyTitleId): WeeklyIssue[] {
  return WEEKLY_ISSUES.filter((issue) => issue.titleId === titleId).sort((a, b) =>
    b.date.localeCompare(a.date),
  );
}

export function latestIssue(titleId: WeeklyTitleId): WeeklyIssue {
  const issues = issuesForTitle(titleId);
  if (!issues[0]) throw new Error(`No issues for ${titleId}`);
  return issues[0];
}

export function siblingIssue(issue: WeeklyIssue): WeeklyIssue | undefined {
  return WEEKLY_ISSUES.find((other) => other.titleId !== issue.titleId && other.date === issue.date);
}

export function adjacentWeeklyIssues(issue: WeeklyIssue) {
  const chronological = WEEKLY_ISSUES.filter((item) => item.titleId === issue.titleId).sort((a, b) =>
    a.date.localeCompare(b.date),
  );
  const index = chronological.findIndex((item) => item.date === issue.date);
  return {
    prev: index > 0 ? chronological[index - 1] : undefined,
    next: index >= 0 && index < chronological.length - 1 ? chronological[index + 1] : undefined,
  };
}

export function buildWeeklyIssueJsonLd(issue: WeeklyIssue, title: WeeklyTitle, siteUrl: string) {
  const url = `${siteUrl}${issue.path}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: `${title.name}: ${issue.headline}`,
    description: issue.description,
    datePublished: issue.date,
    dateModified: issue.date,
    creditText: WEEKLY_AI_DISCLAIMER,
    author: {
      '@type': 'Person',
      name: WEEKLY_AUTHOR.name,
      jobTitle: WEEKLY_AUTHOR.jobTitle,
    },
    publisher: {
      '@type': 'Organization',
      name: 'Causewave Innovations LLP',
      url: siteUrl,
      logo: {
        '@type': 'ImageObject',
        url: `${siteUrl}images/logos/logo_2.png`,
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': url,
    },
    image: `${siteUrl}${title.ogImage}`,
    associatedMedia: {
      '@type': 'MediaObject',
      contentUrl: `${siteUrl}${issue.pdfPath}`,
      encodingFormat: 'application/pdf',
      name: `${title.name} ${issue.volume} ${issue.number}`,
    },
  };
}
