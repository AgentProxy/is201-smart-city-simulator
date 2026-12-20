/**
 * ============================================================================
 * MODEL CONFIGURATION & PLACEHOLDER DATA — GROUP NULL & VOID
 * Scenario 05: Smart City Surveillance (IS 201 Final Project)
 *
 * HOW YOUR GROUPMATES CAN EDIT THIS FILE:
 * 1. Update `decisions` with finalized policy variables, options, and base impacts.
 * 2. Update `interactions` (minimum 4 unique pairs) with conditional rules & reasoning.
 * 3. Update `assumptions` and `references` — Page 3 and Page 4 render automatically!
 * ============================================================================
 */

const MODEL_DATA = {
  meta: {
    groupName: "Group Null & Void",
    scenarioTitle: "Scenario 05 · Smart City Surveillance",
    subtitle: "AI cameras across public spaces for public safety",
    disclaimer:
      "HYPOTHETICAL MODEL — Illustrates ethical trade-offs using rule-based simulation. Does not predict real-world outcomes."
  },

  // 1. FIVE+ CONSEQUENCE INDICATORS (0–100 scale, baselines: 45, 75, 70, 65, 70)
  indicators: [
    {
      id: "safety",
      name: "Public Safety & Response Efficiency",
      pillar: "Custom Dimension · Deterrence & Dispatch",
      baseline: 45,
      description: "Speed of incident detection, emergency dispatch, and crime deterrence in monitored zones."
    },
    {
      id: "privacy",
      name: "Citizen Privacy & Autonomy",
      pillar: "Custom Dimension · RA 10173 & Chilling Effects",
      baseline: 75,
      description: "Protection against unwarranted tracking, profiling, and function creep in public spaces."
    },
    {
      id: "equity",
      name: "Equity & Non-Discrimination",
      pillar: "Mandatory Pillar · Equity & Social Justice",
      baseline: 70,
      description: "Fairness across neighborhoods and demographics; protection from disparate false positives."
    },
    {
      id: "governance",
      name: "Accountability & Due Process",
      pillar: "Mandatory Pillar · Tech Governance & Responsible Innovation",
      baseline: 65,
      description: "Human oversight, explainability, auditability, and citizen appeal mechanisms."
    },
    {
      id: "sustainability",
      name: "Environmental & E-Waste Sustainability",
      pillar: "Mandatory Pillar · Computing & Sustainability",
      baseline: 70,
      description: "Energy efficiency of 24/7 AI inference servers and lifecycle management of camera hardware."
    }
  ],

  // 2. SIX DECISION VARIABLES (5+ required, each with 2–3 meaningful options)
  decisions: [
    {
      id: "coverage",
      label: "1. Camera Coverage & Deployment Density",
      description: "Where and how densely AI-enabled CCTV units are installed across the city.",
      defaultOption: "critical",
      options: [
        {
          value: "critical",
          label: "Critical Transit Hubs Only",
          effects: { safety: 5, privacy: 5, equity: 5, sustainability: 5 },
          rationale: "Cameras placed only at high-traffic transit points deliver safety benefits where pedestrian risk is highest, without monitoring ordinary daily movement. NPC Circular No. 2024-02 requires that CCTV deployment be proportionate to its declared purpose — targeted placement satisfies this directly. A smaller hardware footprint also keeps energy and e-waste impact low."
        },
        {
          value: "moderate",
          label: "Major Roads & Commercial Zones",
          effects: { safety: 15, privacy: -10, equity: -5, sustainability: -8 },
          rationale: "Sumad-On et al. (2024) found that roadside camera enforcement in Quezon City measurably reduced traffic violations and reckless driving, supporting a meaningful safety gain at this coverage level. The trade-off is that cameras on busy commercial roads capture uninvolved bystanders routinely, raising profiling risk under NPC Circular No. 2024-02's proportionality rule. Wider hardware deployment also increases the 24/7 energy load."
        },
        {
          value: "everywhere",
          label: "Every Street Corner & Residential Alley",
          effects: { safety: 25, privacy: -25, equity: -15, sustainability: -18 },
          rationale: "Saturating every alley and street corner maximizes incident coverage but effectively eliminates anonymity in public space. NPC Circular No. 2024-02 explicitly prohibits indiscriminate monitoring, and RA 10173 requires that data collection be limited to what is necessary — residential coverage far exceeds this. Zhou et al. (2024) warn that Philippine LGUs without strong governance frameworks risk deploying surveillance that outpaces their data protection capacity, while the energy burden of thousands of always-on nodes is severe."
        }
      ]
    },
    {
      id: "facial_rec",
      label: "2. Facial Recognition & Biometric Analytics",
      description: "Level of automated identity matching run on live video feeds.",
      defaultOption: "disabled",
      options: [
        {
          value: "disabled",
          label: "Disabled (Standard Video Only)",
          effects: { safety: 0, privacy: 10, equity: 10, governance: 5 },
          rationale: "Without facial recognition, no biometric data is collected, so citizens can move through public space without being automatically identified. NPC Circular No. 2024-02 classifies biometric data as sensitive personal information requiring a stricter legal basis to process — disabling this feature avoids that obligation entirely. It also eliminates the demographic false-positive risk documented by NIST (Grother et al., 2019), where most tested algorithms misidentify certain racial groups at 10 to 100 times the rate of others."
        },
        {
          value: "watchlist",
          label: "Warrant Watchlist Matching Only",
          effects: { safety: 12, privacy: -10, equity: -8, governance: -5 },
          rationale: "Limiting facial recognition to court-authorized suspect lists gives law enforcement a targeted identification tool while keeping scanning legally bounded under RA 10173's purpose-limitation principle. However, NIST (Grother et al., 2019) found that demographic accuracy gaps persist even in constrained watchlist applications — false match rates for underrepresented groups remain elevated regardless of list size. The ACM Code of Ethics (2018) requires that practitioners disclose residual harms like this before deployment."
        },
        {
          value: "live_tracking",
          label: "Live Real-Time Identification & Gait Tracking",
          effects: { safety: 20, privacy: -28, equity: -22, governance: -15 },
          rationale: "Continuously identifying every person in camera view — including gait analysis — constitutes pervasive biometric surveillance with no opt-out mechanism. NPC Circular No. 2024-02 prohibits continuous individual tracking without a specific lawful basis, and NIST (Grother et al., 2019) found that live systems show the largest demographic misidentification gaps of any configuration. UNESCO (2021) recommends a moratorium on AI applications that cannot be operated without violating human rights, citing live mass biometric tracking as a primary example."
        }
      ]
    },
    {
      id: "retention",
      label: "3. Data Retention Period",
      description: "How long raw footage and metadata are stored before permanent erasure.",
      defaultOption: "short",
      options: [
        {
          value: "short",
          label: "72 Hours (Auto-Purge)",
          effects: { safety: -3, privacy: 10, governance: 8, sustainability: 8 },
          rationale: "RA 10173 requires that personal data be kept only as long as necessary for its declared purpose, and NPC Circular No. 2024-02 requires CCTV operators to delete footage once it is no longer needed. Auto-purging after 72 hours directly satisfies both, and limits the damage of a potential data breach to a very narrow window of footage. Shorter storage also cuts cloud server energy and cooling demand."
        },
        {
          value: "medium",
          label: "30 Days Rolling Archive",
          effects: { safety: 8, privacy: -8, governance: 0, sustainability: -5 },
          rationale: "A 30-day archive gives investigators a practical window to retrieve footage for incidents not reported immediately — a common operational need among Philippine LGUs noted in Zhou et al. (2024). NPC Circular No. 2024-02 permits extended retention only where a documented lawful basis exists and footage is properly secured. The trade-off is a larger pool of personal data at risk and a higher cloud storage energy footprint compared to short retention."
        },
        {
          value: "indefinite",
          label: "Indefinite Cloud Storage",
          effects: { safety: 10, privacy: -22, governance: -12, sustainability: -15 },
          rationale: "Keeping footage indefinitely violates RA 10173's data minimization principle and NPC Circular No. 2024-02's retention rules, both of which prohibit storing personal data beyond its necessary period. It creates a permanent biometric and location record of people who were never suspected of any offense, enabling retrospective mass profiling. The ACM Code of Ethics (2018) identifies perpetual personal data accumulation as a category of harm, and the ongoing server capacity required compounds energy and e-waste costs continuously."
        }
      ]
    },
    {
      id: "oversight",
      label: "4. Human Oversight & Dispatch Protocol",
      description: "How AI alerts are verified before law enforcement intervention.",
      defaultOption: "human_review",
      options: [
        {
          value: "human_review",
          label: "Mandatory Two-Person Human Review",
          effects: { safety: -4, privacy: 5, equity: 12, governance: 18 },
          rationale: "UNESCO (2021) requires that AI systems affecting individual rights be subject to meaningful human oversight with a genuine ability to override automated decisions — two independent reviewers directly satisfies this. Dual review also acts as a safeguard against the demographic false-positive errors documented by NIST (Grother et al., 2019), since each reviewer can independently reject an erroneous match before any police action is taken. The small safety cost reflects the added time before dispatch."
        },
        {
          value: "spot_check",
          label: "Single Operator Spot-Checks",
          effects: { safety: 6, privacy: -4, equity: -5, governance: -4 },
          rationale: "A single reviewer improves dispatch speed but creates automation bias risk — the tendency to approve AI alerts without genuine scrutiny, often called 'rubber-stamping.' UNESCO (2021) warns that nominal oversight without real authority to override AI decisions does not meet the human-in-the-loop standard. Under high alert volumes, one operator is unlikely to exercise meaningful scrutiny on every alert, leaving demographic false positives more likely to pass through unchecked."
        },
        {
          value: "automated",
          label: "Fully Automated Police Dispatch",
          effects: { safety: 14, privacy: -12, equity: -18, governance: -25 },
          rationale: "Removing human review entirely means every AI alert — including erroneous ones — triggers an immediate police response. NIST (Grother et al., 2019) documented that facial recognition false positive rates vary by orders of magnitude across demographic groups, so without a human check, those errors translate directly into disproportionate police stops. RA 10173 requires a right to human review for any automated decision with legal effects on individuals; fully automated dispatch bypasses this requirement entirely."
        }
      ]
    },
    {
      id: "sharing",
      label: "5. Data Sharing & Third-Party Access",
      description: "Who can access camera feeds and extracted analytics.",
      defaultOption: "police_only",
      options: [
        {
          value: "police_only",
          label: "Local Emergency Units (Warrant-Gated)",
          effects: { safety: 0, privacy: 8, governance: 10 },
          rationale: "Restricting access to local emergency units under a warrant requirement enforces RA 10173's purpose-limitation principle — data collected for public safety cannot be used for unrelated purposes. NPC Circular No. 2024-02 requires CCTV operators to log every access instance and specify who accessed what data and why. Judicial authorization for each access provides the strongest available procedural safeguard without reducing the cameras' deterrence or detection capability."
        },
        {
          value: "interagency",
          label: "Multi-Agency & National Databases",
          effects: { safety: 10, privacy: -14, equity: -8, governance: -8 },
          rationale: "Cross-agency sharing improves law enforcement coordination across jurisdictions — a governance benefit noted by Zhou et al. (2024) in the Philippine smart city context — but it substantially widens who has access to biometric and location data. RA 10173 requires a documented lawful basis for each disclosure; broad multi-agency sharing is difficult to audit comprehensively. It also amplifies existing database biases, since facial recognition feeds cross-referenced with national crime databases can over-represent marginalized communities already disproportionately represented in those records."
        },
        {
          value: "commercial",
          label: "Private Vendors & Commercial Analytics",
          effects: { safety: 5, privacy: -25, equity: -12, governance: -18 },
          rationale: "Giving private vendors access to public surveillance data introduces profit-driven incentives misaligned with the public interest mandate under which footage was collected. RA 10173 prohibits using personal data beyond its original declared purpose; commercial analytics — including model training on citizen images and re-sale of derived insights — constitutes a clear violation. NIST (Grother et al., 2019) also found that commercial facial recognition systems exhibit the largest demographic accuracy gaps of all tested tools, compounding both equity and governance risks when municipal data leaves the public sector."
        }
      ]
    },
    {
      id: "power",
      label: "6. Camera & Edge-Server Power Source",
      description: "Energy infrastructure powering street nodes and AI processing clusters.",
      defaultOption: "solar",
      options: [
        {
          value: "solar",
          label: "Solar Microgrids + Low-Power Edge AI",
          effects: { safety: -2, sustainability: 18 },
          rationale: "Processing video on low-power edge chips rather than streaming everything to cloud GPU clusters cuts both carbon emissions and data transmission energy significantly. Kasner et al. (2025) found in a study of 403 U.S. hyperscale data centers that AI infrastructure draws power more carbon-intensively than the broader grid because AI workloads demand uninterrupted power regardless of grid conditions — a pattern applicable to any grid heavily reliant on fossil fuels, including the Philippines. The small safety cost reflects potential downtime during low-sunlight periods when solar microgrids cannot sustain full inference capacity."
        },
        {
          value: "grid",
          label: "24/7 Standard Fossil-Heavy Grid + Cloud GPU",
          effects: { safety: 3, sustainability: -18 },
          rationale: "Grid-connected cloud GPU inference guarantees maximum uptime and compute power, but at a severe and continuous environmental cost. A preprint on AI server environmental impact (Shi et al., arxiv:2601.06063, 2025) projects that U.S. AI server infrastructure could add 24–44 million metric tons of CO₂-equivalent emissions annually by 2030 — a scale of impact driven by the same always-on inference workload pattern that city-wide surveillance systems would impose. In the Philippines, where the national grid remains coal-heavy, running surveillance infrastructure on grid power compounds this carbon burden continuously."
        }
      ]
    }
  ],

  // 3. FOUR+ VARIABLE INTERACTIONS (4 unique pairs)
  interactions: [
    {
      id: "int_bias_automation",
      pair: ["facial_rec", "oversight"],
      condition: (state) => state.facial_rec === "live_tracking" && state.oversight === "automated",
      label: "Live Facial Recognition × Fully Automated Dispatch",
      effects: { equity: -15, governance: -12 },
      concept: "AI Ethics (Algorithmic Bias & Human Oversight) + Justice & Fairness",
      justification:
        "When live facial recognition is paired with fully automated dispatch, every demographic false positive documented by NIST (Grother et al., 2019) — where some algorithms misidentify certain groups at 10 to 100 times the rate of others — triggers an immediate police stop with no human check to catch the error. UNESCO (2021) explicitly flags this configuration as one that should not be deployed because it removes meaningful human oversight from decisions affecting individual rights. When errors do occur, the absence of any human decision point makes accountability and redress structurally impossible.",
      assumption: "Assumes automated alerts trigger immediate patrol action without secondary identity checks, and that the deployed system has not been validated on a demographically representative Philippine dataset."
    },
    {
      id: "int_retention_sharing",
      pair: ["retention", "sharing"],
      condition: (state) => state.retention === "indefinite" && state.sharing === "commercial",
      label: "Indefinite Storage × Commercial/Third-Party Sharing",
      effects: { privacy: -16, governance: -10 },
      concept: "Privacy & RA 10173 (Storage & Purpose Limitation) + Cybersecurity (CIA Triad)",
      justification:
        "Keeping footage indefinitely while giving commercial vendors access compounds two separate RA 10173 violations — storing data beyond necessity and using it beyond its original purpose — into one configuration that maximizes both breach risk and secondary profiling. NPC Circular No. 2024-02 requires strict controls on vendor access, but commercial arrangements typically involve model training on citizen images and re-sale of derived insights well beyond municipal control. Once data leaves municipal custody under indefinite retention terms, individuals have no practical way to request deletion or correction.",
      assumption: "Assumes commercial vendors retain processed metadata or model weights derived from footage even if raw video access is later revoked, consistent with standard commercial AI data-use practices."
    },
    {
      id: "int_coverage_power",
      pair: ["coverage", "power"],
      condition: (state) => state.coverage === "everywhere" && state.power === "grid",
      label: "City-Wide Density × Standard Grid Power",
      effects: { sustainability: -14 },
      concept: "Computing & Sustainability (Energy & E-Waste Footprint)",
      justification:
        "Thousands of always-on camera nodes streaming continuously to cloud GPU clusters create a compounding compute, transmission, and cooling load that standard grid power cannot sustain cleanly. Kasner et al. (2025, arxiv:2606.05420) found that U.S. hyperscale AI infrastructure operates more carbon-intensively than the broader grid because AI workloads demand uninterrupted power — the same dynamic applies to any fossil-dependent grid, including the Philippines. In the Philippines, where the grid is coal-heavy, this combination locks in a persistent and growing carbon burden for as long as the system operates.",
      assumption: "Assumes continuous video streaming to cloud servers rather than motion-triggered or scheduled edge-inference sleep cycles, and that the Philippine grid carbon intensity reflects the current coal-dependent generation mix."
    },
    {
      id: "int_watchlist_oversight",
      pair: ["facial_rec", "oversight"],
      condition: (state) => state.facial_rec === "watchlist" && state.oversight === "human_review",
      label: "Warrant Watchlist × Mandatory Two-Person Review",
      effects: { governance: 10, equity: 6 },
      concept: "Deontology (Duty of Due Process) + Responsible Innovation",
      justification:
        "Warrant-bounded watchlist matching limits facial recognition to individuals with a judicial basis, while dual human review ensures each AI-generated match is independently verified before any police action. This combination directly addresses the residual demographic accuracy gaps NIST (Grother et al., 2019) found persist even in constrained watchlist applications, by giving two reviewers the authority to reject erroneous matches. UNESCO (2021) and the ACM Code of Ethics (2018) both recognize layered human oversight as the appropriate safeguard for AI systems that carry misidentification risk.",
      assumption: "Assumes human reviewers have received training in algorithmic bias and automation bias, hold genuine authority to reject AI alerts, and are not under dispatch-speed performance pressure that would incentivize rubber-stamping."
    },
    {
      id: "int_coverage_facial",
      pair: ["coverage", "facial_rec"],
      condition: (state) => state.coverage === "everywhere" && state.facial_rec === "live_tracking",
      label: "City-Wide Coverage × Live Facial Recognition",
      effects: { privacy: -14, equity: -10 },
      concept: "AI Ethics (Mass Surveillance) + Privacy & Digital Rights (RA 10173 & NPC Circular 2024-02)",
      justification:
        "Deploying live facial recognition across every street corner and residential alley creates a city-wide biometric dragnet — every person in public space is continuously identified, not just those in high-risk areas. NPC Circular No. 2024-02 prohibits indiscriminate monitoring, and RA 10173 requires that biometric data collection be proportionate to its declared purpose; this combination far exceeds both. NIST (Grother et al., 2019) found that demographic misidentification rates are highest in live identification systems, so expanding that system to maximum coverage multiplies the number of people exposed to false-positive risk across the entire city.",
      assumption: "Assumes live identification runs on all camera feeds simultaneously, not selectively on flagged zones, and that no geographic or time-based restrictions limit where facial recognition is active."
    }
  ],

  // 4. MODEL-WIDE ASSUMPTIONS & LIMITATIONS (Rendered on Page 3)
  assumptions: [
    "Weight Calibration: The indicator weights used in this model (ranging from −28 to +25) are calibrated to reflect the relative direction and severity of ethical trade-offs as supported by the cited literature, not to predict precise real-world crime rates or energy figures. Weights are tiered by impact severity: minor effects (±3 to ±8) represent marginal shifts in a single dimension; moderate effects (±10 to ±15) represent meaningful but bounded harms or benefits; severe effects (±16 to ±28) represent rights-level or structural impacts documented in multiple sources.",
    "Linear & Additive Simplification: This model applies each rule's effect as a fixed point-shift and sums all active rules linearly. In reality, ethical and social outcomes are non-linear — a small increase in camera density in an already-saturated neighborhood may produce diminishing safety returns while disproportionately compounding harm. The additive model is a deliberate simplification to make the logic transparent and auditable, as required by the IS 201 project brief.",
    "Philippine Context Assumption: All legal references (RA 10173, NPC Circular No. 2024-02) and contextual sources (Zhou et al., 2024; Sumad-On et al., 2024) are grounded in the Philippine regulatory and urban environment. Rule weights may not transfer directly to jurisdictions with different legal frameworks, policing cultures, or grid carbon intensities.",
    "Facial Recognition Bias Data Source: The demographic false-positive rate disparities cited in this model are drawn from NIST's Face Recognition Vendor Test (Grother et al., 2019), which tested commercially available algorithms on U.S. and international government datasets. These findings may not perfectly represent the performance of systems deployed in Philippine urban contexts, where training data demographics may differ.",
    "Static Snapshot Limitation: The model captures a single policy configuration at a point in time. It does not model how attitudes, technologies, or regulatory environments change over time — for example, it does not account for how continuous surveillance may progressively chill public behavior even before formal rights violations occur.",
    "Stakeholder Scope: This model focuses on four primary stakeholder groups: everyday commuters and residents, marginalized and heavily policed communities, local law enforcement and dispatchers, and city administrators. Perspectives of informal street vendors, tourists, undocumented individuals, and civil society organizations are not explicitly represented and may face additional or different trade-offs.",
    "Pairwise Interaction Limit: The model includes four pairwise variable interactions. Real-world policy combinations involve higher-order interactions among three or more variables simultaneously. For example, the combination of live facial recognition, automated dispatch, and commercial data sharing would likely compound harms beyond what any two-variable interaction captures individually.",
    "This simulator illustrates ethical trade-offs for educational purposes. It does not predict actual crime rates, energy consumption figures, or enforcement outcomes in any real Philippine city."
  ],

  // 5. PLACEHOLDER REFERENCES & TEAM CONTRIBUTIONS (Rendered on Page 4)
  references: [
    {
      citation: "Republic of the Philippines. (2012). Republic Act No. 10173: Data Privacy Act of 2012. Official Gazette.",
      note: "Legal basis for data minimization, proportionality, and storage limitation across all decision variables."
    },
    {
      citation: "UNESCO. (2021). Recommendation on the Ethics of Artificial Intelligence.",
      note: "Basis for human oversight, fairness, transparency, and sustainability indicators."
    },
    {
      citation: "ACM. (2018). ACM Code of Ethics and Professional Conduct.",
      note: "Professional duty to avoid harm, respect privacy, and prioritize public well-being."
    },
    {
      citation: "National Privacy Commission. (2024, August 9). NPC Circular No. 2024-02: Closed-Circuit Television (CCTV) Systems. Republic of the Philippines. https://privacy.gov.ph/wp-content/uploads/2024/08/NPC-Circular-No.-2024-02-CCTV-Systems.pdf",
      note: "Current official Philippine regulatory circular governing CCTV use in public and semi-public spaces. Directly supports data retention period rules, purpose limitation, and the privacy indicator weights."
    },
    {
      citation: "Zhou, Y., Antos, S. E., Varona-Soriano, B., & Dakis, K. J. (2024). From Vision to Reality: Mapping the Landscape of Smart Cities in the Philippines. World Bank Group. https://documents1.worldbank.org/curated/en/099090824223028524/pdf/P502877-4f1a9430-ba05-4050-9800-5c2cfaad98e0.pdf",
      note: "World Bank report on smart city adoption across Philippine LGUs, co-produced with DILG-DRIVEN. Supports context for camera deployment density and governance indicator calibration."
    },
    {
      citation: "Kasner, E., et al. (2025). Assessing the Carbon Emissions and Energy Consumption of U.S. Hyperscale Data Centers. arXiv:2606.05420. Published in Nature Sustainability. https://arxiv.org/abs/2606.05420",
      note: "First facility-level study of 403 U.S. hyperscale data centers. Finds AI infrastructure draws power more carbon-intensively than the broader grid due to uninterrupted workload demands. Supports the sustainability weights for grid-dependent camera infrastructure."
    },
    {
      citation: "Shi, Y., et al. (2025). The Environmental Impact of AI Servers and Sustainable Solutions. arXiv:2601.06063. https://arxiv.org/abs/2601.06063",
      note: "Projects U.S. AI server infrastructure could add 24–44 million metric tons of CO₂-equivalent annually by 2030. Supports the sustainability penalty for 24/7 fossil-grid-powered cloud inference in city-wide surveillance systems."
    },
    {
      citation: "Grother, P., Ngan, M., & Hanaoka, K. (2019). Face Recognition Vendor Test (FVRT) Part 3: Demographic Effects. National Institute of Standards and Technology. https://doi.org/10.6028/NIST.IR.8280",
      note: "Foundational empirical study evaluating 189 facial recognition algorithms from 99 developers. Documents demographic false positive rate disparities of 10 to 100 times across racial groups, directly supporting the equity weights in the facial recognition and human oversight decision variables."
    },
    {
      citation: "Sumad-On, D. T., Cawi, R. D., & Donato, L. M. (2024). The effectiveness of No-Contact Apprehension Policy for traffic violators. Pakistan Journal of Life and Social Sciences, 22(2), 11494–11513. https://doi.org/10.57239/PJLSS-2024-22.2.00868",
      note: "Philippine-based empirical study on camera-enforced traffic policy in Quezon City. Supports the public safety effects of moderate camera coverage while identifying data privacy protection and CCTV replacement challenges as key implementation concerns."
    }
  ],

  aiDeclaration: [
    {
      tool: "Google Gemini",
      tasks: "Generated initial HTML/CSS/JS boilerplate structure, placeholder rule engine, and interactive SVG toy-city layout.",
      verification: "All code, rule logic, and ethical justifications were reviewed, edited, and verified by Group Null & Void against IS 201 course readings."
    },
    {
      tool: "Amazon Q Developer",
      tasks: "Assisted in developing and refining project features, including UI components, simulator logic, and code structure improvements.",
      verification: "All AI-generated code was read, understood, and manually reviewed by the group members before being committed to the shared repository."
    },
    {
      tool: "DeepSeek",
      tasks: "Assisted with UI refinements and refactoring.",
      verification: "All suggested changes were reviewed, tested, and approved by Group Null & Void before committing."
    }
  ],

  contributions: [
    { member: "Ansay, Roman Jose D.", role: "Researcher & Demo Script Developer", tasks: "Conducted research supporting the ethical framework and model rules; developed the skeletal script for the group's demo presentation." },
    { member: "Flores, Eric Joseph P.", role: "Lead Developer", tasks: "Built the entire initial codebase — 4-page HTML/CSS/JS architecture, rule engine, dynamic consequence dashboard, and interactive SVG toy-city visualization. Established the project structure and all core mechanics before collaborative development began." },
    { member: "Gamata, Mark Christian R.", role: "Researcher, Presenter & Video Editor ", tasks: "Conducted supporting research to strengthen the project's content; handled editing, and assembly of the group's video presentation to ensure a cohesive and polished output; participated as a presenter covering assigned sections of the demo." },
    { member: "Legaspi, Myla Jean C.", role: "Researcher, Documentation & Presentation", tasks: "Conducted in-depth supporting research to strengthen the project's content and overall quality. This involved reviewing academic articles, reports, and other reliable sources to collect relevant facts, examples, and data. The findings were then organized and integrated into the project to support key points, fill content gaps, and improve the credibility and depth of the group's output." },
    { member: "Lim, Lyka Raquel C.", role: "Developer, Researcher & Documentation", tasks: "Assisted in developing and enhancing project features; conducted research on ethical frameworks, Philippine data privacy law, and AI surveillance literature; updated and maintained the project README; and ensured rule justifications were grounded in credible sources." }
  ]
};
