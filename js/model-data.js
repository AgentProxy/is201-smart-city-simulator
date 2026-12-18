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
      "HYPOTHETICAL PLACEHOLDER MODEL — Illustrates ethical trade-offs using placeholder rules. Does not predict real-world outcomes."
  },

  // 1. FIVE+ CONSEQUENCE INDICATORS (0–100 scale, starting at baseline 50)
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
      description: "[Placeholder] Where and how densely AI-enabled CCTV units are installed across the city.",
      defaultOption: "critical",
      options: [
        {
          value: "critical",
          label: "Critical Transit Hubs Only",
          effects: { safety: 5, privacy: 5, equity: 5, sustainability: 5 },
          rationale: "[Placeholder] Targeted deployment limits mass tracking while protecting high-footfall areas."
        },
        {
          value: "moderate",
          label: "Major Roads & Commercial Zones",
          effects: { safety: 15, privacy: -10, equity: -5, sustainability: -8 },
          rationale: "[Placeholder] Expands visibility for traffic and street safety but increases routine bystander capture."
        },
        {
          value: "everywhere",
          label: "Every Street Corner & Residential Alley",
          effects: { safety: 25, privacy: -25, equity: -15, sustainability: -18 },
          rationale: "[Placeholder] Maximizes coverage but eliminates anonymity in public spaces and multiplies hardware energy demand."
        }
      ]
    },
    {
      id: "facial_rec",
      label: "2. Facial Recognition & Biometric Analytics",
      description: "[Placeholder] Level of automated identity matching run on live video feeds.",
      defaultOption: "disabled",
      options: [
        {
          value: "disabled",
          label: "Disabled (Standard Video Only)",
          effects: { safety: 0, privacy: 10, equity: 10, governance: 5 },
          rationale: "[Placeholder] Avoids biometric profiling and demographic false-positive errors."
        },
        {
          value: "watchlist",
          label: "Warrant Watchlist Matching Only",
          effects: { safety: 12, privacy: -10, equity: -8, governance: -5 },
          rationale: "[Placeholder] Narrows biometric scanning to court-authorized suspects, though accuracy disparities remain."
        },
        {
          value: "live_tracking",
          label: "Live Real-Time Identification & Gait Tracking",
          effects: { safety: 20, privacy: -28, equity: -22, governance: -15 },
          rationale: "[Placeholder] Continuous biometric identification creates pervasive surveillance and high risk of misidentification."
        }
      ]
    },
    {
      id: "retention",
      label: "3. Data Retention Period",
      description: "[Placeholder] How long raw footage and metadata are stored before permanent erasure.",
      defaultOption: "short",
      options: [
        {
          value: "short",
          label: "72 Hours (Auto-Purge)",
          effects: { safety: -3, privacy: 10, governance: 8, sustainability: 8 },
          rationale: "[Placeholder] Aligns with RA 10173 storage limitation and reduces cloud storage energy footprint."
        },
        {
          value: "medium",
          label: "30 Days Rolling Archive",
          effects: { safety: 8, privacy: -8, governance: 0, sustainability: -5 },
          rationale: "[Placeholder] Supports delayed incident investigation while keeping a bounded retention window."
        },
        {
          value: "indefinite",
          label: "Indefinite Cloud Storage",
          effects: { safety: 10, privacy: -22, governance: -12, sustainability: -15 },
          rationale: "[Placeholder] Enables cold-case searches but creates a permanent digital trail and major breach blast radius."
        }
      ]
    },
    {
      id: "oversight",
      label: "4. Human Oversight & Dispatch Protocol",
      description: "[Placeholder] How AI alerts are verified before law enforcement intervention.",
      defaultOption: "human_review",
      options: [
        {
          value: "human_review",
          label: "Mandatory Two-Person Human Review",
          effects: { safety: -4, privacy: 5, equity: 12, governance: 18 },
          rationale: "[Placeholder] Upholds UNESCO human-in-the-loop oversight and prevents unverified automated stops."
        },
        {
          value: "spot_check",
          label: "Single Operator Spot-Checks",
          effects: { safety: 6, privacy: -4, equity: -5, governance: -4 },
          rationale: "[Placeholder] Faster dispatch, but vulnerable to automation bias ('rubber-stamping' AI alerts)."
        },
        {
          value: "automated",
          label: "Fully Automated Police Dispatch",
          effects: { safety: 14, privacy: -12, equity: -18, governance: -25 },
          rationale: "[Placeholder] Eliminates human delay but removes due process and accountability when errors occur."
        }
      ]
    },
    {
      id: "sharing",
      label: "5. Data Sharing & Third-Party Access",
      description: "[Placeholder] Who can access camera feeds and extracted analytics.",
      defaultOption: "police_only",
      options: [
        {
          value: "police_only",
          label: "Local Emergency Units (Warrant-Gated)",
          effects: { safety: 0, privacy: 8, governance: 10 },
          rationale: "[Placeholder] Enforces purpose limitation and strict access control."
        },
        {
          value: "interagency",
          label: "Multi-Agency & National Databases",
          effects: { safety: 10, privacy: -14, equity: -8, governance: -8 },
          rationale: "[Placeholder] Improves cross-jurisdiction coordination at the cost of broader profiling."
        },
        {
          value: "commercial",
          label: "Private Vendors & Commercial Analytics",
          effects: { safety: 5, privacy: -25, equity: -12, governance: -18 },
          rationale: "[Placeholder] Monetizes or outsources urban data, introducing severe privacy and vendor-lock-in risks."
        }
      ]
    },
    {
      id: "power",
      label: "6. Camera & Edge-Server Power Source",
      description: "[Placeholder] Energy infrastructure powering street nodes and AI processing clusters.",
      defaultOption: "solar",
      options: [
        {
          value: "solar",
          label: "Solar Microgrids + Low-Power Edge AI",
          effects: { safety: -2, sustainability: 18 },
          rationale: "[Placeholder] Cuts carbon emissions from continuous video analytics, with slight weather-related downtime risk."
        },
        {
          value: "grid",
          label: "24/7 Standard Fossil-Heavy Grid + Cloud GPU",
          effects: { safety: 3, sustainability: -18 },
          rationale: "[Placeholder] Guarantees uninterrupted high-compute inference at a high carbon and electricity cost."
        }
      ]
    }
  ],

  // 3. FOUR+ VARIABLE INTERACTIONS (Unique pairs where combined choices compound/mitigate)
  interactions: [
    {
      id: "int_bias_automation",
      pair: ["facial_rec", "oversight"],
      condition: (state) => state.facial_rec === "live_tracking" && state.oversight === "automated",
      label: "Live Facial Recognition × Fully Automated Dispatch",
      effects: { equity: -15, governance: -12 },
      concept: "AI Ethics (Algorithmic Bias & Human Oversight) + Justice & Fairness",
      justification:
        "[Placeholder] When live facial recognition—which exhibits higher false-positive rates on underrepresented groups—is paired with automated dispatch without human verification, algorithmic errors translate directly into wrongful street stops.",
      assumption: "Assumes automated alerts trigger immediate patrol action without secondary ID checks."
    },
    {
      id: "int_retention_sharing",
      pair: ["retention", "sharing"],
      condition: (state) => state.retention === "indefinite" && state.sharing === "commercial",
      label: "Indefinite Storage × Commercial/Third-Party Sharing",
      effects: { privacy: -16, governance: -10 },
      concept: "Privacy & RA 10173 (Storage & Purpose Limitation) + Cybersecurity (CIA Triad)",
      justification:
        "[Placeholder] Retaining biometric/location logs indefinitely while exposing APIs to external vendors multiplies the breach blast radius and enables secondary profiling beyond the original public-safety purpose.",
      assumption: "Assumes external partners retain cached copies or metadata beyond municipal control."
    },
    {
      id: "int_coverage_power",
      pair: ["coverage", "power"],
      condition: (state) => state.coverage === "everywhere" && state.power === "grid",
      label: "City-Wide Density × Standard Grid Power",
      effects: { sustainability: -14 },
      concept: "Computing & Sustainability (Energy & E-Waste Footprint)",
      justification:
        "[Placeholder] Operating thousands of high-definition cameras in every alley on non-renewable grid power creates a compounding 24/7 compute and cooling load.",
      assumption: "Assumes continuous video streaming rather than motion-triggered sleep states."
    },
    {
      id: "int_watchlist_oversight",
      pair: ["facial_rec", "oversight"],
      condition: (state) => state.facial_rec === "watchlist" && state.oversight === "human_review",
      label: "Warrant Watchlist × Mandatory Two-Person Review",
      effects: { governance: 10, equity: 6 },
      concept: "Deontology (Duty of Due Process) + Responsible Innovation",
      justification:
        "[Placeholder] Combining bounded watchlist matching with dual human verification mitigates false-positive harms while preserving targeted investigative utility.",
      assumption: "Assumes human reviewers are trained to resist automation bias and have authority to reject alerts."
    }
  ],

  // 4. MODEL-WIDE ASSUMPTIONS & LIMITATIONS (Rendered on Page 3)
  assumptions: [
    "Placeholder Calibration: Indicator weights (-28 to +25) are normalized hypothetical approximations illustrating direction and relative magnitude of ethical trade-offs—not empirical crime statistics.",
    "Linear & Pairwise Simplification: Real urban surveillance outcomes depend on local policing culture, judicial independence, and community trust, which cannot be fully captured by additive point rules.",
    "Stakeholder Scope: Focuses on municipal residents, marginalized commuters, law enforcement, and city administrators; future iterations can expand perspectives from informal street vendors and tourists."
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
      citation: "[Add Groupmate's Empirical Study on Facial Recognition / Smart City Surveillance Here]",
      note: "[Placeholder] Empirical evidence supporting algorithmic bias and deterrence trade-offs."
    }
  ],

  aiDeclaration: [
    {
      tool: "Generative AI Assistant (Gemini)",
      tasks: "Generated initial HTML/CSS/JS boilerplate structure, placeholder rule engine, and interactive SVG toy-city layout.",
      verification: "All code, rule logic, and ethical justifications were reviewed, edited, and verified by Group Null & Void against IS 201 course readings."
    },
    {
      tool: "Amazon Q Developer",
      tasks: "Assisted in developing and refining project features, including UI components, simulator logic, and code structure improvements.",
      verification: "All AI-generated code was read, understood, and manually reviewed by the group members before being committed to the shared repository."
    }
  ],

  contributions: [
    { member: "Legaspi, Myla Jean C.", role: "Lead Developer & Interactive SVG Toy-City UI (example)", tasks: "[Placeholder] Built 4-page HTML/CSS/JS architecture, rule engine, and dynamic city state visualizations." },
    { member: "Lim, Lyka Raquel C.", role: "Privacy & Legal Framework Researcher (example)", tasks: "[Placeholder] Researched RA 10173, data retention rules, and privacy indicator justifications." },
    { member: "Gamata, Mark Christian R.", role: "AI Ethics & Equity Analyst (example)", tasks: "[Placeholder] Calibrated facial recognition & human oversight interaction rules with literature evidence." },
    { member: "Flores, Eric Joseph", role: "Lead Developer & Interactive SVG Toy-City UI", tasks: "[Placeholder] Built 4-page HTML/CSS/JS architecture, rule engine, and dynamic city state visualizations." }
  ]
};
