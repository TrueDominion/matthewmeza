/**
 * All site copy lives here. Edit text in this file; layout lives in src/app and src/components.
 */

export const site = {
  name: "Matthew Meza",
  tagline: "Systems / Governance / Mission",
  role: "Chief Financial Officer",
  url: "https://matthewmeza.com",
  email: "matt@matthewmeza.com",
  linkedin: "https://linkedin.com/in/matthewameza",
  location: "Al Ain, United Arab Emirates",
  title: "Matthew Meza — Where systems meet mission.",
  description:
    "Strategy and operations executive. Building financial infrastructure, governance systems, and organizational capacity across complex, regulated environments. Ex-Amazon. Johns Hopkins MBA 2026.",
};

export const nav = [
  { label: "Approach", href: "/#approach" },
  { label: "Capabilities", href: "/#capabilities" },
  { label: "Frameworks", href: "/frameworks/value-creation/" },
  { label: "About", href: "/about/" },
];

export const hero = {
  eyebrow: "CFO · Kanad Hospital · Al Ain, UAE",
  // The final word is underlined in Signal Orange, per the brand guidelines.
  headlineLead: "Where systems meet",
  headlineMark: "mission.",
  subline:
    "I build the systems, governance, and operational discipline that let organizations perform at their ceiling.",
};

export const metrics = [
  { value: "33%", label: "Procurement cycle reduction", context: "Hospital supply chain" },
  { value: "$200M+", label: "Inventory oversight", context: "Amazon operations" },
  { value: "6", label: "Functions consolidated", context: "One executive mandate" },
  { value: "1", label: "ERP implementation", context: "Selection to go-live" },
];

export const approach = {
  eyebrow: "01 / The Bridge",
  title: "Three crossings. One operating model.",
  intro:
    "The executives who create the most durable value are not the deepest experts in one world. They carry operational intelligence across contexts that rarely talk to each other.",
  crossings: [
    {
      from: "Amazon",
      to: "Kanad Hospital",
      body: "Amazon-scale operational discipline ($200M+ in inventory, 125+ associates, robotics fulfillment at peak throughput) translated into hospital supply chain, procurement reform, and an ERP implementation built from zero.",
      tags: ["CI systems", "Accountability frameworks", "Data-driven decisions"],
      image: "crossing-amazon",
      imageAlt: "Orderly steel shelving aisles in a quiet fulfillment center",
    },
    {
      from: "Corporate",
      to: "Complex institutions",
      body: "Financial governance designed for high-accountability environments, where the constraint is mission integrity, regulatory compliance, and stakeholder trust rather than margin alone.",
      tags: ["Zero-based budgeting", "Variance governance", "Outcome-oriented design"],
      image: "crossing-institutions",
      imageAlt: "A concrete colonnade casting long, even shadows",
    },
    {
      from: "West",
      to: "Gulf",
      body: "US-trained financial and operational leadership, executed inside one of the world's most complex healthcare markets. Al Ain is where the actual work happens.",
      tags: ["Market fluency", "Institutional relationships", "Regional credibility"],
      image: "crossing-gulf",
      imageAlt: "Desert dunes near Al Ain with mountains on the horizon at first light",
    },
  ],
};

export const capabilities = {
  eyebrow: "02 / Capabilities",
  title: "Six functions. One standard.",
  intro:
    "Consolidated oversight across the enterprise, each function built or rebuilt to operate with institutional-grade discipline under board scrutiny.",
  items: [
    {
      title: "Finance & Capital Governance",
      body: "Board-level reporting, IFRS-compliant accounting, capital allocation, and treasury. Full P&L ownership with zero-based budgeting and variance architecture designed from inception.",
    },
    {
      title: "Revenue Cycle Management",
      body: "End-to-end RCM across claims, payer contracts, denial management, and IFRS 9 / ECL-compliant receivables, with significant reductions in AR days and collection risk.",
    },
    {
      title: "IT Governance",
      body: "ERP implementation ownership, IT governance framework design, and digital infrastructure oversight, with internal talent developed at every layer.",
    },
    {
      title: "Supply Chain & Procurement",
      body: "Amazon-trained procurement discipline applied to hospital supply chain. Vendor governance, formulary management, and inventory optimization.",
    },
    {
      title: "Patient Access & Experience",
      body: "Registration, scheduling, insurance verification, and patient throughput, designed to make the front end of care as accountable as the financial back end.",
    },
    {
      title: "Strategy & Capital Projects",
      body: "Board-level strategic planning, capital governance, and organizational design. Business development and market entry analysis aligned to institutional positioning.",
    },
  ],
};

export const focus = {
  eyebrow: "03 / Focus Areas",
  title: "Built in three worlds. Applied where it counts.",
  intro: "The experience is most useful where financial rigor and mission integrity have to coexist.",
  items: [
    {
      title: "Governance and Board Reporting",
      body: "Financial governance that gives boards a clear, timely, and defensible view of performance, risk, and capital.",
    },
    {
      title: "Operational Transformation",
      body: "Turning functions that run on effort into functions that run on systems, with accountability built into how the work is done.",
    },
    {
      title: "Healthcare in the Gulf",
      body: "Operating context, not theory. Finance and operations leadership inside one of the region's most demanding regulatory environments.",
    },
    {
      title: "Mission-Driven Institutions",
      body: "Institutional financial discipline without compromising the culture and purpose that make the organization worth running.",
    },
  ],
};

export const framework = {
  eyebrow: "04 / How I Think",
  title: "How finance creates value.",
  body: "The goal sets the test. Analysis, planning and control act through four decisions: what to invest in, how to fund it, what to distribute, and how much liquidity to hold. The market keeps score, and the score feeds the next round of analysis.",
  cta: "Explore the framework",
  href: "/frameworks/value-creation/",
};

export const connect = {
  title: "Let's talk.",
  body: "Always glad to connect with leaders working on finance, governance, and healthcare operations, in the Gulf and beyond.",
};

export const about = {
  title: "About",
  description: `${site.name}, Chief Financial Officer in UAE healthcare. Operations discipline, finance judgement. Ex-Amazon, Johns Hopkins MBA.`,
  intro: [
    "Matthew Meza is a Chief Financial Officer in UAE healthcare. He takes functions that run on effort and makes them run on standards.",
    "At Amazon he led operations at scale: $200M+ in inventory, 125+ associates and metric-driven accountability. In a hospital the constraint is different: mission integrity, regulation and trust, not margin alone. He carries both, and works by one contrast: operations discipline, finance judgement.",
  ],
  glance: [
    { label: "Role", value: "Chief Financial Officer, Kanad Hospital" },
    { label: "Mandate", value: "Finance, Revenue Cycle, Patient Access, IT and Medical Records, Supply Chain, Marketing" },
    { label: "Before", value: "Operations Manager, Amazon" },
    { label: "Education", value: "Johns Hopkins Carey MBA · Liberty University BBA" },
  ],
  method: {
    title: "How he works",
    thesis: "Transformation fails at the people level, not the policy level. Most finance leaders stop at the first two.",
    levers: [
      {
        name: "Policy",
        line: "Write down the best standard.",
        body: "Governance, delegation of authority, budget control and board reporting, documented so the standard outlasts the person who set it.",
      },
      {
        name: "Process",
        line: "Make the right thing the easy thing.",
        body: "The close, forecasting, claims, procurement and the ERP, designed so the system nudges the right behaviour.",
      },
      {
        name: "People",
        line: "Build teams that perform and serve.",
        body: "Internal talent, clear accountability and successors who can run it without him.",
      },
    ],
  },
  experience: [
    {
      org: "Kanad Hospital",
      role: "Chief Financial Officer · Al Ain, UAE",
      when: "Present",
      points: [
        "Leads six functions under one executive mandate: Finance, Revenue Cycle, Patient Access, IT and Medical Records, Supply Chain, and Marketing.",
        "Rebuilt financial governance from the ground up: zero-based budgeting, rolling forecasts, monthly variance reviews and capital requests tied to return.",
        "Led the SAP S/4HANA finance implementation (FICO and Funds Management) from selection to go-live, so budget limits are enforced by the system, not by memo.",
        "Rolled out Microsoft Fabric analytics, bringing finance, operations and clinical data into one set of live dashboards. Earned Diamond Category recognition for data governance among 9,000 institutions.",
        "Directed the revenue cycle vendor transition to a hybrid insourced model, putting claims, denials and collections under the hospital's direct control.",
        "Cut procurement cycle time by a third, automated pharmacy and consumables replenishment hospital-wide at 100% ERP transaction accuracy, and brought 500+ supplier contracts under one governed system.",
      ],
    },
    {
      org: "Amazon",
      role: "Operations Manager · San Antonio, Texas and Fresno, California",
      when: "Prior",
      points: [
        "Launched operations at SAT3, North America's largest robotics fulfillment center, coordinating 4M+ units a day through record network peaks.",
        "Led 125+ associates responsible for $200M in inventory, lifting his team from 27th to 5th in the site's rankings within six months.",
        "Led through servant leadership, earning the trust of Safety, HR, IT, Learning and Controls and turning support teams into partners in the shift's results.",
        "Built labor utilization and throughput models with data engineering and finance, cutting indirect labor cost by 8%.",
        "Personally ranked first of 87 managers on Amazon's Safety Leadership Index.",
      ],
    },
  ],
  education: [
    {
      org: "Johns Hopkins University, Carey Business School",
      detail: "MBA, Financial Management; Public and Private Leadership · Graduate Certificate in Investments · 2026",
    },
    {
      org: "Liberty University",
      detail: "BBA, Marketing Analytics · 2019",
    },
  ],
};

export const writing = {
  title: "Writing",
  href: "/writing/",
  description: `Articles by ${site.name} on policy, process and people.`,
  eyebrow: "Policy / Process / People",
  empty: "Nothing published yet.",
  leverLabel: "Lever",
  // Keys match the "lever" field in content/writing/*.md
  levers: { policy: "Policy", process: "Process", people: "People" },
  author: {
    before: "Written by",
    after: "a Chief Financial Officer in UAE healthcare.",
  },
  pager: { label: "More writing", previous: "Previous", next: "Next" },
};
