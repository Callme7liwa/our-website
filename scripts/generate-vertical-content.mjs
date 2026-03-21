import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

const uc = (id, label, metric, summary, pairs) => ({
  id,
  label,
  metric,
  summary,
  usecases: pairs.map(([title, detail]) => ({ title, detail })),
});

const industries = [
  uc(
    "finance",
    "Finance",
    "+41% analyst throughput",
    "Grounded copilots for risk, markets, and customer comms—with citations, approvals, and traces your auditors expect.",
    [
      [
        "Fraud & AML triage copilot",
        "Rank alerts with explainable evidence chains; investigators start with a narrative, not a blank screen.",
      ],
      [
        "Regulatory & exam narrative drafting",
        "First drafts from policy libraries and tickets—reviewers edit structured output instead of rebuilding timelines.",
      ],
      [
        "Wealth & lending document intelligence",
        "Extract covenants and exceptions from unstructured packs; surface deltas across versions in minutes.",
      ],
      [
        "Insurance claims acceleration",
        "Triage FNOL with multimodal evidence and policy retrieval; adjusters begin with structured loss summaries.",
      ],
      [
        "Markets & risk desk briefings",
        "Desk-ready summaries from filings and feeds with strict attribution before anything goes external.",
      ],
    ],
  ),
  uc(
    "retail",
    "Retail",
    "+31% attach on guided journeys",
    "Connect catalog, stores, and service with AI that respects margin, inventory, and brand voice.",
    [
      [
        "Conversational commerce & bundles",
        "Grounded recommendations with visual search—only SKUs that can ship from the right node.",
      ],
      [
        "Markdown & waste reduction",
        "Demand signals from POS, weather, and promos that protect margin while clearing the right depth.",
      ],
      [
        "Store associate silent expert",
        "SOP-grounded answers that are short, sourced, and safe for new hires on week one.",
      ],
      [
        "Loyalty rescue & next-best-action",
        "Explainable cohorts with pre-approved offers your CRM and legal teams actually allow.",
      ],
      [
        "Omnichannel fraud & returns intelligence",
        "Spot abuse patterns without punishing good customers—thresholds and overrides you control.",
      ],
    ],
  ),
  uc(
    "healthcare",
    "Healthcare",
    "−38% admin minutes per encounter",
    "Documentation, access, and payer workflows with abstain paths and PHI-safe retrieval.",
    [
      [
        "Ambient clinical documentation",
        "Specialty-aware drafts and coding suggestions—nothing posts without explicit clinician sign-off.",
      ],
      [
        "Prior authorization completeness",
        "Payer policy mapped to chart facts; missing artifacts flagged before submission.",
      ],
      [
        "Care-gap & quality outreach",
        "Prioritized lists with plain-language reasons care teams can defend to patients.",
      ],
      [
        "OR & infusion scheduling assist",
        "Scenario comparisons with explicit trade-offs on utilization, labor, and equipment.",
      ],
      [
        "Patient access & benefits clarity",
        "Concise estimates with deep links to eligibility artifacts your call center can verify.",
      ],
    ],
  ),
  uc(
    "logistics",
    "Logistics",
    "+22% OTIF",
    "Yards, hubs, and last mile made legible—vision, comms mining, and optimization operators can explain.",
    [
      [
        "Exception root-cause from messy comms",
        "Cluster carrier noise into incidents with suggested owners before SLAs burn.",
      ],
      [
        "Load & dock planning under live constraints",
        "Feasible options with trade-offs on labor, trailer types, and temperature lanes.",
      ],
      [
        "Last-mile promise & proactive comms",
        "Realistic ETAs and customer messages drafted from live depot and traffic signals.",
      ],
      [
        "Cold-chain deviation response",
        "Sensor timelines plus SOPs to recommend containment—with evidence regulators expect.",
      ],
      [
        "Freight audit & invoice defense",
        "Line-level match to contracts; disputes ship with machine-assembled evidence bundles.",
      ],
    ],
  ),
  uc(
    "manufacturing",
    "Manufacturing",
    "−27% unplanned downtime",
    "Line-side vision, maintenance copilots, and quality narratives leadership can act on.",
    [
      [
        "Visual defect detection with feedback",
        "One-tap false-positive corrections so models improve without waiting for batch retrains.",
      ],
      [
        "Predictive maintenance copilots",
        "Ranked work orders from vibration, thermal, and MES alarms with linked runbooks.",
      ],
      [
        "Production scheduling under disruption",
        "Re-sequence scenarios with explicit OTIF, cost, and changeover trade-offs.",
      ],
      [
        "CAPA narrative automation",
        "MES + lab + containment stitched into audit-ready drafts your QA team edits, not invents.",
      ],
      [
        "Yield & energy within safety envelopes",
        "Setpoint suggestions with cited sensor bands and policies that protect people and product.",
      ],
    ],
  ),
  uc(
    "technology",
    "Technology",
    "−44% Tier-1 handle time",
    "In-product answers, sales clarity, and engineering velocity without hallucinating your roadmap.",
    [
      [
        "In-product answers grounded in docs",
        "Short, cited responses from knowledge bases and release notes—trust survives wrong answers.",
      ],
      [
        "Sales cycle intelligence & CRM hygiene",
        "Call summaries, objections, and next steps with fields reps will actually complete.",
      ],
      [
        "Engineering on-call triage",
        "Logs, traces, and past incidents ranked with runbook links—MTTI drops sustainably.",
      ],
      [
        "Security & compliance review assist",
        "Map changes to controls; reviewers focus on exceptions, not re-keying last quarter.",
      ],
      [
        "Billing & usage explanations",
        "Plain-language invoices with deep links to meters and contracts—fewer disputes, faster expansion.",
      ],
    ],
  ),
  uc(
    "energy",
    "Energy & utilities",
    "−19% field revisit rate",
    "Grid, generation, and field ops copilots with safety-first guardrails and equipment context.",
    [
      [
        "Outage prediction & crew routing",
        "Fuse weather, asset health, and historical outages into prioritized patrol and truck rolls.",
      ],
      [
        "Work order narrative from telemetry",
        "Technicians arrive with structured hypotheses, parts hints, and linked one-line diagrams.",
      ],
      [
        "DER & flexibility forecasting",
        "Explainable net load scenarios for traders and planners under changing interconnection rules.",
      ],
      [
        "Regulatory filing assist",
        "Draft tables and narratives from operational datasets with lineage to source SCADA extracts.",
      ],
      [
        "Customer high-bill explanations",
        "Usage spikes tied to weather, rate schedules, and meter events—fewer angry escalations.",
      ],
    ],
  ),
  uc(
    "insurance",
    "Insurance",
    "−26% cycle time to settlement",
    "Underwriting, claims, and service copilots with policy-grounded answers and human gates.",
    [
      [
        "Submission triage & risk summarization",
        "Brokers and underwriters start with structured exposures, not PDF archaeology.",
      ],
      [
        "Claims document package assembly",
        "Missing fields and policy clauses surfaced before adjusters chase the insured again.",
      ],
      [
        "Fraud signal fusion with narratives",
        "Link third-party data, images, and FNOL text into investigator-ready briefs.",
      ],
      [
        "Policyholder self-service grounded Q&A",
        "Coverage answers with citations to endorsements—deflection without silent wrong answers.",
      ],
      [
        "Cat event surge staffing forecasts",
        "Predict inbound by peril and region; route templates and scripts before phones light up.",
      ],
    ],
  ),
  uc(
    "telecom",
    "Telecommunications",
    "+17% first-call resolution",
    "Network, billing, and care copilots that respect OSS/BSS truth and escalation paths.",
    [
      [
        "Network fault correlation narratives",
        "Alarms, topology, and tickets fused into ranked root-cause hypotheses for NOC engineers.",
      ],
      [
        "Plan & device recommendation guardrailed",
        "Offers constrained by inventory, eligibility, and promo rules—no rogue upsell scripts.",
      ],
      [
        "Small-cell & fiber permit packet assist",
        "Assemble jurisdictional checklists from similar filings; legal reviews diffs, not blank forms.",
      ],
      [
        "Roaming & billing dispute resolution",
        "CDRs and partner agreements retrieved to explain charges with one coherent story.",
      ],
      [
        "Field install quality vision checks",
        "Photo verification of drops and mounts with pass/fail reasons technicians see immediately.",
      ],
    ],
  ),
  uc(
    "media",
    "Media & entertainment",
    "+23% catalog monetization velocity",
    "Rights, personalization, and production workflows with provenance and talent-safe outputs.",
    [
      [
        "Rights & avails negotiation support",
        "Surface conflicting windows and territories before deals close—fewer fire drills post-sign.",
      ],
      [
        "Personalized promo copy at scale",
        "Variant generation constrained by brand lexicon, platform limits, and compliance flags.",
      ],
      [
        "Post-production logging & search",
        "Time-coded transcripts and shot descriptions editors can query without opening every bin.",
      ],
      [
        "Ad sales yield optimization narratives",
        "Explain pacing and under-delivery with audience and commitment context sales trusts.",
      ],
      [
        "Piracy & leak monitoring briefs",
        "Cluster infringement signals into takedown-ready packets with confidence notes.",
      ],
    ],
  ),
  uc(
    "hospitality",
    "Hospitality & travel",
    "+29% direct booking conversion",
    "Guest messaging, revenue, and operations copilots that preserve brand warmth at scale.",
    [
      [
        "Concierge answers grounded in property data",
        "Hours, amenities, and local tips with sources—no invented restaurants or closed pools.",
      ],
      [
        "Dynamic pricing narrative for revenue teams",
        "Explain demand shifts, compset moves, and constraints your GM can defend in standups.",
      ],
      [
        "Housekeeping & maintenance routing",
        "Prioritize rooms and assets from PMS signals and guest sentiment without burning staff.",
      ],
      [
        "Group & event RFP response drafting",
        "First-pass proposals from similar wins; sales edits rates and terms, not boilerplate.",
      ],
      [
        "Loyalty churn intervention playbooks",
        "Cohort reasons in plain language with pre-approved win-back offers and messaging.",
      ],
    ],
  ),
  uc(
    "realestate",
    "Real estate & prop-tech",
    "−33% lease abstraction time",
    "Listings, leases, and transactions with structured extraction and broker-trusted summaries.",
    [
      [
        "Lease abstract automation",
        "Critical dates, options, and TI clauses surfaced with page-locked citations for counsel.",
      ],
      [
        "Investor & LP reporting narratives",
        "Performance commentary drafted from rent rolls and budgets—analysts verify, not compose.",
      ],
      [
        "Tenant service ticket triage",
        "Classify urgency and route to the right vendor playbook with SLA-aware suggestions.",
      ],
      [
        "Comparable sales research assist",
        "Rank comps with transparent feature weights; brokers override with one tap and a note.",
      ],
      [
        "Facilities capex scenario modeling copy",
        "Explain trade-offs between defer, replace, and retrofit with cost bands and risk notes.",
      ],
    ],
  ),
  uc(
    "agriculture",
    "Agriculture & food",
    "+14% yield per acre (pilot cohorts)",
    "Field, packhouse, and supply-chain intelligence with weather, sensor, and lot traceability.",
    [
      [
        "Crop stress & irrigation recommendations",
        "Fuse satellite, soil, and forecast data into field-zone suggestions growers can override.",
      ],
      [
        "Packhouse defect & grade assist",
        "Vision-assisted sorting with traceable thresholds aligned to buyer spec sheets.",
      ],
      [
        "Cold chain & recall trace narratives",
        "Lot lineage from farm to shelf in minutes when audits or withdrawals hit.",
      ],
      [
        "Commodity contract clause intelligence",
        "Basis, quality, and delivery terms highlighted before traders sign.",
      ],
      [
        "Supplier sustainability evidence packs",
        "Assemble audit-friendly documentation from practice surveys and sensor checkpoints.",
      ],
    ],
  ),
  uc(
    "automotive",
    "Automotive & mobility",
    "−21% warranty claim rework",
    "Aftersales, manufacturing quality, and connected-vehicle insights with OEM guardrails.",
    [
      [
        "Warranty claim narrative assist",
        "Technician notes, DTCs, and service history structured for adjudication speed.",
      ],
      [
        "Dealer parts & service advisor copilot",
        "VIN-grounded answers on campaigns, recalls, and fitment—fewer comebacks, happier CSI.",
      ],
      [
        "Battery & powertrain anomaly mining",
        "Fleet telematics clustered into engineering-ready briefs with repro hints.",
      ],
      [
        "Supplier quality CAPA acceleration",
        "PPAP gaps and line-stop correlations summarized for joint improvement workshops.",
      ],
      [
        "Mobility subscription billing explanations",
        "Usage, overages, and plan changes in language subscribers understand on first read.",
      ],
    ],
  ),
  uc(
    "government",
    "Public sector",
    "−40% citizen inquiry handle time",
    "Permitting, benefits, and field programs with accessibility, audit trails, and policy grounding.",
    [
      [
        "Benefits eligibility explainers",
        "Plain-language outcomes with links to authoritative policy text and next steps.",
      ],
      [
        "Permit & license application completeness",
        "Missing fields and jurisdictional requirements flagged before caseworkers touch the file.",
      ],
      [
        "FOIA & records request triage",
        "Cluster similar asks and suggest redaction patterns under your retention rules.",
      ],
      [
        "Inspection report drafting assist",
        "Structured violations and photos turned into consistent notices inspectors edit lightly.",
      ],
      [
        "Grant narrative & compliance monitoring",
        "Track milestones and draft status reports from program data with citation to award terms.",
      ],
    ],
  ),
  uc(
    "education",
    "Education & research",
    "+18% learner completion (cohorts)",
    "Personalization, operations, and research integrity without replacing educators' judgment.",
    [
      [
        "Adaptive study plans with guardrails",
        "Recommend next modules from mastery signals within curriculum maps instructors approve.",
      ],
      [
        "Financial aid & registrar Q&A",
        "Grounded answers on deadlines, holds, and packaging—escalation paths baked in.",
      ],
      [
        "Research admin & IRB packet assist",
        "Assemble consistent protocol sections from prior approved studies where policy allows.",
      ],
      [
        "Campus facilities & work order triage",
        "Classroom and dorm issues classified and routed with SLA hints for trades teams.",
      ],
      [
        "Alumni engagement message drafting",
        "Segment-aware outreach constrained by brand voice and privacy preferences.",
      ],
    ],
  ),
  uc(
    "legal",
    "Legal services",
    "−35% first-pass review hours",
    "Discovery, contracts, and matter management copilots with privilege-aware workflows.",
    [
      [
        "Privilege & responsiveness predictions",
        "Rank doc batches with transparent cues; attorneys confirm—not auto-produce.",
      ],
      [
        "Contract playbooks & deviation lists",
        "Compare drafts to gold templates; redlines grouped by risk theme for faster partner review.",
      ],
      [
        "Deposition prep issue outlines",
        "Chronologies from transcripts and exhibits with linked citations for trial teams.",
      ],
      [
        "Client intake narrative structuring",
        "Turn free-text stories into elements mapped to practice-area templates.",
      ],
      [
        "Billing narrative & WIP forecasting",
        "Explain write-downs and staffing scenarios partners can send to clients with confidence.",
      ],
    ],
  ),
  uc(
    "construction",
    "Construction & engineering",
    "−24% RFI cycle time",
    "Jobsite, design, and commercial copilots that respect drawings, specs, and safety rules.",
    [
      [
        "RFI & submittal drafting from specs",
        "Structured questions with section references; superseded drawings flagged automatically.",
      ],
      [
        "Daily report photo understanding",
        "Weather, crew counts, and progress notes summarized for owners and insurers.",
      ],
      [
        "Schedule risk narratives",
        "Delay drivers ranked with predecessor logic GCs can present in OAC meetings.",
      ],
      [
        "Safety observation clustering",
        "Near-miss themes and training recommendations without blaming individuals by name.",
      ],
      [
        "Change order impact summaries",
        "Scope, cost, and schedule deltas in one brief executives approve faster.",
      ],
    ],
  ),
  uc(
    "pharma",
    "Pharmaceuticals & life sciences",
    "−31% medical writing cycle time",
    "R&D, quality, and medical affairs with controlled vocabularies and audit-ready lineage.",
    [
      [
        "Clinical study report section drafting",
        "Tables and narratives from stats outputs with explicit human medical writer sign-off.",
      ],
      [
        "Pharmacovigilance case processing assist",
        "Narratives from ICSR fields with missing-element detection before submission.",
      ],
      [
        "Quality deviation investigation briefs",
        "Batch records and lab data fused into timelines QA uses for root cause workshops.",
      ],
      [
        "Labeling change impact summaries",
        "Diffs across regions with references to health authority correspondence.",
      ],
      [
        "Medical inquiry response drafting",
        "Cited answers from approved labeling and medical information standards.",
      ],
    ],
  ),
  uc(
    "aerospace",
    "Aerospace & defense",
    "−22% nonconformance closure time",
    "Program, sustainment, and compliance copilots with export-control and classification hygiene.",
    [
      [
        "Nonconformance & AS9100 narrative assist",
        "Structured NC text from measurements and travelers; maintainers add disposition, not format.",
      ],
      [
        "MRO work package generation",
        "Task cards from engineering orders with tool and skill hints for line leads.",
      ],
      [
        "Supply chain risk briefings",
        "Single-source and obsolescence signals summarized for program managers weekly.",
      ],
      [
        "Technical data export screening assist",
        "Flag paragraphs that may need classification review before sharing with partners.",
      ],
      [
        "Flight operations disruption comms",
        "Customer and crew messages drafted from slot, weather, and maintenance constraints.",
      ],
    ],
  ),
];

writeFileSync(
  join(root, "content", "usecases.json"),
  JSON.stringify({ industries }, null, 2),
  "utf8",
);

const imgs = [
  "/media/case-ledger.svg",
  "/media/case-vision.svg",
  "/media/case-clinical.svg",
  "/media/case-mfg.svg",
  "/media/case-tech.svg",
  "/media/case-retail.svg",
  "/media/case-pattern-1.svg",
  "/media/case-pattern-2.svg",
  "/media/case-pattern-3.svg",
  "/media/case-pattern-4.svg",
];

const tagSets = [
  ["LLM", "Automation"],
  ["Computer Vision", "Automation"],
  ["LLM", "Computer Vision"],
  ["Automation"],
  ["LLM"],
];

function pick(arr, i) {
  return arr[i % arr.length];
}

const dossiers = [
  {
    id: "ledger-core",
    title: "LedgerCore Intelligence Layer",
    codename: "AEGIS",
    industries: ["finance"],
    tags: pick(tagSets, 0),
    metric: "Latency −46%",
    summary:
      "Grounded retrieval over ledgers with redaction and approval gates—risk committees see citations, not black boxes.",
    image: "/media/case-ledger.svg",
    body: [
      "Retrieval tuned to ledger schemas and policy libraries; every draft carries confidence, sources, and a human approval queue.",
      "Shadow-mode evals ran three cycles before customer-facing autonomy; rollback is one switch operators understand.",
    ],
  },
  {
    id: "vision-yard",
    title: "YardVision Ops",
    codename: "LUMEN",
    industries: ["logistics", "retail"],
    tags: pick(tagSets, 1),
    metric: "Incidents −21%",
    summary:
      "Edge vision for docks and yards—exceptions become tickets with context before SLAs slip.",
    image: "/media/case-vision.svg",
    body: [
      "Low-light pipelines on-device where possible; control-tower dashboards co-designed with yard leads.",
    ],
  },
  {
    id: "clinical-flow",
    title: "Clinical Flow Orchestrator",
    codename: "HELIX",
    industries: ["healthcare"],
    tags: pick(tagSets, 0),
    metric: "Throughput +33%",
    summary:
      "Scoped agents across EHR extracts and scheduling—clinicians approve every patient-facing output.",
    image: "/media/case-clinical.svg",
    body: [
      "Deterministic guards on high-risk transitions; abstain UX explains what data is missing.",
    ],
  },
  {
    id: "linesight-qa",
    title: "LineSight Quality & CAPA",
    codename: "FORGE",
    industries: ["manufacturing"],
    tags: pick(tagSets, 1),
    metric: "Scrap −18%",
    summary:
      "Line-side vision plus CAPA drafts from MES/LIMS—quality closes loops before the weekend rebuild.",
    image: "/media/case-mfg.svg",
    body: ["Operator feedback tightens models weekly; audit packets assemble from structured events."],
  },
  {
    id: "atlas-answers",
    title: "Atlas In-Product Answers",
    codename: "BEACON",
    industries: ["technology"],
    tags: pick(tagSets, 0),
    metric: "Deflection +36%",
    summary:
      "Docs-and-release-notes RAG with refusal UX—support trusts escalations again.",
    image: "/media/case-tech.svg",
    body: ["Freshness signals age answers; product and support share one eval dashboard."],
  },
  {
    id: "lift-learn-commerce",
    title: "Lift & Learn Commerce Graph",
    codename: "SIGNAL",
    industries: ["retail"],
    tags: pick(tagSets, 0),
    metric: "AOV +12%",
    summary:
      "Bundles and outfits constrained by ATP and margin—merchandising keeps control.",
    image: "/media/case-retail.svg",
    body: ["Same engine whispers to associates on the floor with brand-safe phrasing."],
  },
  {
    id: "gridpulse-field",
    title: "GridPulse Field Copilot",
    codename: "ARC",
    industries: ["energy"],
    tags: pick(tagSets, 2),
    metric: "Revisits −19%",
    summary:
      "Work orders enriched with telemetry narratives—crews fix right the first time.",
    image: pick(imgs, 6),
    body: ["Safety envelopes on every recommendation; SCADA lineage attached for compliance."],
  },
  {
    id: "clearcover-triage",
    title: "ClearCover Claims Triage",
    codename: "SHIELD",
    industries: ["insurance"],
    tags: pick(tagSets, 0),
    metric: "Cycle −26%",
    summary:
      "Policy-grounded FNOL packages—adjusters stop chasing missing photos and clauses.",
    image: pick(imgs, 7),
    body: ["Fraud fusion narratives optional per jurisdiction; humans own final liability."],
  },
  {
    id: "noc-weave",
    title: "NOC Weave Correlation",
    codename: "STRAND",
    industries: ["telecom"],
    tags: pick(tagSets, 2),
    metric: "MTTR −17%",
    summary:
      "Alarm storms ranked into probable causes with topology context for tier-2.",
    image: pick(imgs, 8),
    body: ["Runbooks linked per hypothesis; change windows injected automatically."],
  },
  {
    id: "rightsledger",
    title: "RightsLedger Avails",
    codename: "FRAME",
    industries: ["media"],
    tags: pick(tagSets, 0),
    metric: "Deal rework −28%",
    summary:
      "Conflicting territory windows surface before signature—legal reviews diffs, not surprises.",
    image: pick(imgs, 9),
    body: ["Talent and platform constraints encoded as hard filters on generated copy."],
  },
  {
    id: "guestline-concierge",
    title: "Guestline Concierge Core",
    codename: "SUITE",
    industries: ["hospitality"],
    tags: pick(tagSets, 0),
    metric: "Direct +29%",
    summary:
      "Property-grounded guest answers—no invented amenities or wrong hours.",
    image: pick(imgs, 6),
    body: ["Revenue narratives for standups explain compset and constraint in one screen."],
  },
  {
    id: "leaseforge-abstract",
    title: "LeaseForge Abstract",
    codename: "DEED",
    industries: ["realestate"],
    tags: pick(tagSets, 0),
    metric: "Abstraction −33%",
    summary:
      "Critical dates and options with page locks—counsel verifies, doesn't retype.",
    image: pick(imgs, 7),
    body: ["Portfolio rollups for LP reporting drafted from verified extracts only."],
  },
  {
    id: "fieldvue-crop",
    title: "FieldVue Crop Signals",
    codename: "HARVEST",
    industries: ["agriculture"],
    tags: pick(tagSets, 2),
    metric: "Water −11%",
    summary:
      "Zone-level irrigation hints from satellite and soil—growers override with one tap.",
    image: pick(imgs, 8),
    body: ["Recall trace packs assemble lot lineage when buyers or auditors call."],
  },
  {
    id: "vintrace-warranty",
    title: "VINtrace Warranty Desk",
    codename: "AXLE",
    industries: ["automotive"],
    tags: pick(tagSets, 0),
    metric: "Rework −21%",
    summary:
      "DTC + history narratives OEM adjudicators trust—dealers get clearer asks-back.",
    image: pick(imgs, 9),
    body: ["Campaign and recall answers grounded on VIN BOM snapshots."],
  },
  {
    id: "civicpath-benefits",
    title: "CivicPath Benefits Guide",
    codename: "PLAZA",
    industries: ["government"],
    tags: pick(tagSets, 0),
    metric: "Handle −40%",
    summary:
      "Eligibility stories citizens understand—every paragraph links to source policy.",
    image: pick(imgs, 6),
    body: ["Permit completeness checks cut caseworker ping-pong before first review."],
  },
  {
    id: "campusflow-aid",
    title: "CampusFlow Aid Desk",
    codename: "QUAD",
    industries: ["education"],
    tags: pick(tagSets, 0),
    metric: "Hold −18%",
    summary:
      "Registrar and aid Q&A with holds explained—students escalate with context intact.",
    image: pick(imgs, 7),
    body: ["Study plans stay inside approved curriculum maps instructors control."],
  },
  {
    id: "matterstack-review",
    title: "MatterStack Review",
    codename: "CODEX",
    industries: ["legal"],
    tags: pick(tagSets, 0),
    metric: "Review −35%",
    summary:
      "Privilege predictions with cues attorneys confirm—production sets stay defensible.",
    image: pick(imgs, 8),
    body: ["Playbook deviations grouped by risk theme for faster partner passes."],
  },
  {
    id: "beamline-rfi",
    title: "Beamline RFI Assist",
    codename: "PIER",
    industries: ["construction"],
    tags: pick(tagSets, 0),
    metric: "RFI −24%",
    summary:
      "Spec-referenced questions superseded drawings flag before subs submit noise.",
    image: pick(imgs, 9),
    body: ["Daily photo logs turn into owner-ready summaries with weather and crew context."],
  },
  {
    id: "labscribe-csr",
    title: "LabScribe CSR Sections",
    codename: "MOLECULE",
    industries: ["pharma"],
    tags: pick(tagSets, 0),
    metric: "Draft −31%",
    summary:
      "Tables-to-narrative for CSRs—medical writers sign every section that ships.",
    image: pick(imgs, 6),
    body: ["PV cases checked for missing ICSR elements before regulatory submission."],
  },
  {
    id: "skyroute-nc",
    title: "SkyRoute Nonconformance",
    codename: "VECTOR",
    industries: ["aerospace"],
    tags: pick(tagSets, 0),
    metric: "NC −22%",
    summary:
      "AS9100-friendly NC text from measurements—disposition stays human-owned.",
    image: pick(imgs, 7),
    body: ["Export-control hints flag paragraphs for classification review before partner share."],
  },
  {
    id: "fusion-treasury",
    title: "Fusion Treasury Signals",
    codename: "PULSE",
    industries: ["finance", "technology"],
    tags: pick(tagSets, 2),
    metric: "Reporting −38%",
    summary:
      "Cash and liquidity commentary drafted from ERP and bank feeds with variance explanations.",
    image: pick(imgs, 8),
    body: ["CFO-ready briefings cite every figure; controllers adjust assumptions inline."],
  },
  {
    id: "omni-care-routing",
    title: "OmniCare Patient Routing",
    codename: "NEXUS",
    industries: ["healthcare", "insurance"],
    tags: pick(tagSets, 0),
    metric: "Wait −15%",
    summary:
      "Triage suggestions across payer rules and clinical urgency—nurses approve every route.",
    image: pick(imgs, 9),
    body: ["Dual grounding on clinical protocols and coverage artifacts reduces denials."],
  },
  {
    id: "port-authority-vision",
    title: "Port Authority Container Vision",
    codename: "QUAY",
    industries: ["logistics", "government"],
    tags: pick(tagSets, 1),
    metric: "Dwell −12%",
    summary:
      "Damage and seal checks at gate—structured evidence for customs and carriers.",
    image: pick(imgs, 6),
    body: ["Privacy masks on faces and plates; audit logs per inspection."],
  },
  {
    id: "factory-digital-twin",
    title: "Factory Digital Twin Narrator",
    codename: "MIRROR",
    industries: ["manufacturing", "automotive"],
    tags: pick(tagSets, 2),
    metric: "OEE +9%",
    summary:
      "Shift handoffs narrated from MES and Andon—supervisors scan, don't scroll fifty screens.",
    image: pick(imgs, 7),
    body: ["Twin drift alerts when simulation diverges from line actuals beyond threshold."],
  },
  {
    id: "renewable-curtailment",
    title: "Renewable Curtailment Briefings",
    codename: "BREEZE",
    industries: ["energy", "technology"],
    tags: pick(tagSets, 2),
    metric: "Explainability +100%",
    summary:
      "Why curtailment happened—in plain language for traders, regulators, and communities.",
    image: pick(imgs, 8),
    body: ["Links to market awards, constraints, and telemetry slices in one brief."],
  },
  {
    id: "storeops-labor",
    title: "StoreOps Labor Copilot",
    codename: "SHIFT",
    industries: ["retail", "hospitality"],
    tags: pick(tagSets, 0),
    metric: "Labor −8%",
    summary:
      "Coverage recommendations from traffic, events, and skills—managers edit, system explains.",
    image: pick(imgs, 9),
    body: ["Compliance with local labor rules encoded as hard constraints on suggestions."],
  },
  {
    id: "title-clear-title",
    title: "TitleClear Closing Packets",
    codename: "ESCROW",
    industries: ["realestate", "legal"],
    tags: pick(tagSets, 0),
    metric: "Close −14%",
    summary:
      "Closing checklist intelligence—missing endorsements flagged before wire day.",
    image: pick(imgs, 6),
    body: ["Title exceptions summarized with recorder references counsel can verify fast."],
  },
  {
    id: "research-grant-monitor",
    title: "ResearchGrant Monitor",
    codename: "AWARD",
    industries: ["education", "government"],
    tags: pick(tagSets, 3),
    metric: "Compliance +27%",
    summary:
      "Milestone tracking and draft status reports from award terms—PIs edit, not invent.",
    image: pick(imgs, 7),
    body: ["Automated diff against agency boilerplate when guidelines update mid-award."],
  },
];

const out = dossiers.map((d) => ({
  ...d,
  codename: `Project ${d.codename}`,
}));

writeFileSync(join(root, "content", "work", "projects.json"), JSON.stringify(out, null, 2), "utf8");

console.log(`Wrote ${industries.length} industries, ${out.length} dossiers.`);
