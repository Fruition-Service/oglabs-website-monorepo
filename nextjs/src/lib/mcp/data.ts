// What the OG Labs MCP tells an assistant. Every line is copied from the public site (oglabs.io): the page copy in
// nextjs/src/app and nextjs/src/components, which is what the live pages render. Nothing is added: no prices beyond the
// "for reference only" plans on the home page, no client names, no claims. Paths are relative to https://oglabs.io.
// The service, industry, region, case study and FAQ blocks were extracted from those page files; where a page used a dash
// as punctuation it is written here as a comma or "to", as the house style has no dashes.

export type Item = { title: string; body: string };
export type Faq = { q: string; a: string };
export type Section = { heading: string; items: Item[] };
export type Page = {
  id: string;
  name: string;
  /** Path on oglabs.io. */
  url: string;
  headline: string;
  summary: string;
  sections: Section[];
  faqs: Faq[];
  closing: { title: string; body: string };
};
export type Region = Page & { code: string };

export const COMPANY = {
  name: "OG Labs",
  website: "https://oglabs.io",
  tagline: "Your APAC digital transformation partner",
  description:
    "OG Labs is the go-to digital transformation partner for SMBs across Australia, New Zealand, and Southeast Asia. We blend HubSpot and ClickUp expertise with AI-driven agentic workflows to help your business scale.",
  proof: "100+ growing SMBs across APAC trust OG Labs to transform their operations.",
  how_we_work: "A remote-first team built for APAC, combining deep HubSpot and ClickUp expertise with sector knowledge across construction, manufacturing, and financial services.",
  platforms: ["HubSpot (certified Solutions Partner)", "ClickUp (certified partner)", "Make", "n8n"],
  regions: ["Australia", "New Zealand", "Singapore and Southeast Asia"],
  industries_named_on_site: ["Construction", "Manufacturing", "Financial services", "Education", "Retail"],
  values: ["Growth-focused", "Strategic, not just technical", "End-to-end transformation", "APAC native"],
  mission: "OG Labs helps APAC SMBs transform operations through HubSpot, ClickUp, and AI-driven workflows. Our mission is to make digital transformation strategic, measurable, and outcomes-focused.",
  team: [
    { name: "Josh Jebathilak", role: "Director, Solutions Delivery" },
    { name: "Thana Witchawut", role: "Practice Lead, APAC" },
    { name: "Kelilah Carruthers", role: "Implementation / Customer Success Lead" },
    { name: "Bryan Camiling", role: "Implementation Consultant" },
    { name: "Edward Zhang", role: "Design Lead" },
  ],
  pages: { about: "/about", home: "/", linkedin: "https://www.linkedin.com/company/oglabs/" },
};

// Home page, "Pricing" section. The site labels these "For reference only"; the currency is not stated on the page.
export const PRICING = {
  heading: "Tailored plans for every stage of transformation",
  label: "For reference only",
  url: "/#pricing",
  plans: [
    {
      name: "Guided",
      description: "Flexible plans built to match and maximise your team\u2019s digital growth.",
      price: "$3,000+ /20hrs",
      includes: ["HubSpot or ClickUp implementation", "Process mapping & workflow design", "Standard integrations included", "Onboarding & team training", "Email support during setup"],
    },
    {
      name: "Lock-Step",
      description: "Digital transformation support tailored to your goals, tools, and stage.",
      price: "$6,000+ /40hrs",
      tag: "Popular",
      includes: ["Everything in Guided", "AI-powered workflow automation", "HubSpot + ClickUp integration", "Industry-specific customisation", "Priority support & optimisation"],
    },
    {
      name: "Bespoke",
      description: "Choose the right level of strategy, automation, and execution for you.",
      price: "Custom",
      includes: ["Everything in Lock-Step", "Agentic AI workflows with Make & n8n", "Unlimited custom integrations", "Real-time data sync across tools", "Dedicated support & advisory"],
    },
  ],
};

// /partnerships
export const PARTNERSHIPS = {
  url: "/partnerships",
  headline: "Our Partner Ecosystem",
  summary:
    "OG Labs is an accredited partner of the leading platforms powering modern digital transformation: HubSpot, ClickUp, Make, and n8n. Our certifications mean you get expert-level CRM implementation, work management, and AI automation backed by the best tools available, delivered by a team that understands the APAC market.",
  platform_partners: [
    {
      name: "HubSpot",
      body: "OG Labs is a certified HubSpot Solutions Partner. We deliver accredited onboarding, CRM implementation, and sales and marketing automation across every HubSpot hub. From data migration and custom object modelling to reporting and revenue operations, we configure HubSpot around how your business actually sells and serves, not the other way around.",
      covers: "Sales Hub, Marketing Hub, Service Hub, Operations Hub, Content Hub, Commerce Hub, plus platform migrations and custom integrations.",
    },
    {
      name: "ClickUp",
      body: "As a ClickUp certified partner, OG Labs designs and optimises work management systems that scale with your business. We handle everything from workspace architecture, hierarchy, and custom fields to dashboards, automations, and team onboarding, so projects stay visible and teams stop drowning in busywork.",
      covers: "Workspace architecture, custom fields and views, automations, dashboards, integrations, training and onboarding.",
    },
    {
      name: "Make",
      body: "We use Make to build enterprise-grade automation scenarios that connect hundreds of apps with multi-step logic, branching, and error handling that basic Zapier-style tools cannot match. It is our go-to for visual, maintainable automations that move data reliably between your CRM, ERP, finance, and marketing systems.",
      covers: "CRM and ERP sync, lead routing, document generation, scheduled reporting pipelines.",
    },
    {
      name: "n8n",
      body: "For clients who want self-hosted, privacy-first automation, n8n is our tool of choice. It gives you fine-grained control over your data flows and the flexibility to build advanced AI agent workflows, with no per-task pricing and no vendor lock-in. Ideal for regulated industries and teams that need automation to live inside their own infrastructure.",
      covers: "AI agent orchestration, internal tool automation, custom API workflows, retrieval-augmented assistants.",
    },
  ],
  ways_to_partner: [
    {
      title: "Referral partners",
      body: "Send us clients who need HubSpot, ClickUp, or automation help and earn a share of the engagement. Ideal for accountants, fractional operators, and adjacent agencies who want to look after their clients without building a delivery team.",
    },
    {
      title: "Co-delivery partners",
      body: "Bring us in to handle the technical build while you own the client relationship. We work quietly in the background or as a named specialist on your team, whichever suits the engagement and your brand.",
    },
    {
      title: "Technology partners",
      body: "Software vendors who want a certified APAC implementation partner for their customers. We help your users onboard, integrate, and reach value faster, which lifts adoption and retention on your platform.",
    },
  ],
  regional: [
    { region: "Australia", title: "Australian Operations", body: "OG Labs operates as a registered Australian business, serving clients in Sydney, Melbourne, Brisbane, and Perth with local expertise and same-timezone support. We help Australian SMBs across construction, manufacturing, and financial services implement HubSpot and ClickUp, then automate the manual work in between." },
    { region: "New Zealand", title: "New Zealand Network", body: "An established delivery network across Auckland, Wellington, and Christchurch, giving New Zealand businesses the same standard of HubSpot implementation, ClickUp setup, and AI automation as our Australian operations, with full timezone alignment." },
    { region: "Singapore", title: "Southeast Asia Hub", body: "Singapore-based operations serving the broader Southeast Asia market, with a growing presence across Malaysia, Indonesia, the Philippines, and beyond. Our regional hub gives multi-country teams a single partner for CRM, work management, and process automation." },
  ],
  faqs: [
    { q: "What platforms is OG Labs certified in?", a: "We are a certified HubSpot Solutions Partner and a ClickUp certified partner, and we build advanced automation on Make and n8n. We hold and actively maintain current accreditations across these platforms, so your projects follow the latest best practice." },
    { q: "Do you white-label work for other agencies?", a: "Yes. We regularly deliver HubSpot, ClickUp, and automation projects under other agencies brands, with clear scopes and confidentiality agreements in place. You keep the client relationship, we provide the technical horsepower." },
    { q: "Which regions and timezones do you cover?", a: "We serve clients across Australia, New Zealand, and Southeast Asia, with operations registered in Australia and a regional hub in Singapore. That gives partners full timezone coverage from AEST through to SGT." },
    { q: "How do referral commissions work?", a: "We agree a referral share up front based on the size and type of engagement, paid once the referred client is onboarded. Get in touch and we will walk you through the current terms." },
    { q: "Can you integrate these platforms with our existing tools?", a: "Almost always. Using Make and n8n we connect HubSpot and ClickUp with ERPs, finance systems, data warehouses, and custom APIs, so data flows cleanly across your whole stack instead of being copied by hand." },
  ],
};

// /careers
export const CAREERS = {
  url: "/careers",
  headline: "Build the future of work, with us",
  summary:
    "OG Labs is a remote-first, growth-focused consultancy helping SMBs across APAC transform how they operate. We are looking for curious, methodical people who love solving real business problems with HubSpot, ClickUp and AI automation.",
  perks: [
    { title: "Remote-first culture", body: "Work from anywhere in the APAC region. We believe the best work happens when people have the freedom to choose their environment." },
    { title: "Continuous learning", body: "Certifications, courses, and learning budgets, we invest in your professional development as much as our clients' businesses." },
    { title: "Cutting-edge tech stack", body: "Work with the latest AI tools, automation platforms, and CRM technologies. We're always experimenting with what's next." },
    { title: "Small team, big growth", body: "Join a small, high-performing team where your contributions are visible and your career growth is fast. No corporate bureaucracy." },
    { title: "Real impact, real clients", body: "Work on meaningful projects that genuinely transform how businesses operate. Every engagement delivers measurable results." },
    { title: "Flexible engagement", body: "We hire for full-time roles, part-time, and contract arrangements. Tell us how you work best." },
  ],
  open_roles: [
    { title: "HubSpot Implementation Consultant", type: "Full-time, remote", location: "Australia / New Zealand / Singapore", body: "We're looking for a certified HubSpot specialist with 2+ years of hands-on implementation experience. You'll own client relationships from discovery through to go-live and beyond." },
    { title: "AI Automation Specialist", type: "Full-time, remote", location: "APAC (any location)", body: "Build agentic AI workflows using Make, n8n, and LLM APIs. Strong background in automation, API integrations, and a passion for solving complex business problems with AI." },
    { title: "Digital Transformation Consultant", type: "Contract, remote", location: "APAC (any location)", body: "Experienced consultant to support growing client engagements. Background in CRM, work management, or process optimisation. ClickUp and/or HubSpot experience preferred." },
  ],
  who_we_hire: [
    { title: "HubSpot specialists", body: "Certified and experienced across multiple Hubs. You know when to push back on a client's brief because there is a better way to configure it." },
    { title: "ClickUp consultants", body: "You have built workspaces from scratch, handled migrations, and trained teams. You think in processes, not just features." },
    { title: "Automation builders", body: "Make and/or n8n, comfortable with APIs and JSON, able to design reliable multi-step workflows that handle errors gracefully." },
  ],
  note: "We are always interested in strong people, even if we do not have an active opening. If you are excellent at any of the following, send us your details.",
  no_fitting_role: "Don't see a role that fits? We're always interested in exceptional people. Send us your CV and tell us how you'd like to contribute to OG Labs' mission.",
  apply_via: "/contact",
};

export const CONTACT = {
  contact_page: "https://oglabs.io/contact",
  book_a_consultation: "https://meetings-ap1.hubspot.com/thana",
  email: "thana@oglabs.io",
  phone: "+65 8410 6368",
  email_phone_source: "https://oglabs.io/legal/terms-of-service",
  linkedin: "https://www.linkedin.com/company/oglabs/",
  response_promises: ["Fast response", "Clear, direct answers", "Practical guidance", "No pressure to commit"],
  contact_page_intro: "Reach out to the OG Labs team to ask questions, explore HubSpot or ClickUp use cases, or understand how AI-driven workflows can transform your business.",
  legal: {
    terms: "https://oglabs.io/legal/terms-of-service",
    privacy: "https://oglabs.io/legal/privacy-policy",
    cookies: "https://oglabs.io/legal/cookies-policy",
  },
};

// /case-studies. The page shows three short write-ups with no detail pages, then the outcomes it says clients typically
// see. It says "While we prepare detailed case studies": keep that framing, never invent client names or figures.
export const CASE_STUDIES = {
  url: "/case-studies",
  headline: "Real results for real APAC businesses",
  summary:
    "We measure our work by the value it creates. Browse how OG Labs has helped construction, manufacturing and financial services firms across APAC turn messy processes into systems that scale, with measurable results in time saved, costs reduced and revenue unlocked.",
  results_by_industry: [
  {
    "title": "Manufacturing Transformation",
    "body": "How a Sydney-based manufacturer reduced order processing time by 60% using HubSpot CRM and custom pipeline automation built by OG Labs."
  },
  {
    "title": "Financial Services Modernisation",
    "body": "How a Melbourne financial services firm streamlined client onboarding and compliance tracking with ClickUp and integrated HubSpot workflows."
  },
  {
    "title": "Professional Services Automation",
    "body": "How a Brisbane professional services firm automated proposal generation and client reporting using n8n and AI workflows, saving 15 hours per week."
  }
],
  typical_outcomes_note: "While we prepare detailed case studies, here are the kinds of outcomes our clients typically see.",
  typical_outcomes: [
  {
    "title": "40 to 60% reduction in manual tasks",
    "body": "Automating data entry, handoffs and reporting frees your team to focus on work that actually needs a human."
  },
  {
    "title": "25 to 35% lower operational costs",
    "body": "Fewer errors, faster processes and less time on admin translate directly to cost savings within the first quarter."
  },
  {
    "title": "90% team adoption within 3 months",
    "body": "Structured onboarding, role-based training and documentation built into every engagement."
  }
],
  industries_worked_in: [
  {
    "title": "Construction",
    "body": "From tender management and compliance tracking to project visibility and client CRM, helping construction firms replace spreadsheets with systems that scale."
  },
  {
    "title": "Manufacturing",
    "body": "Connecting shop floor to business systems, automating inventory and order workflows, and giving production teams real-time visibility."
  },
  {
    "title": "Financial services",
    "body": "Client onboarding, compliance tracking and relationship management built for firms that need both a great client experience and an airtight audit trail."
  }
],
};

export const SERVICES: Page[] = [
  {
    "id": "hubspot",
    "name": "HubSpot",
    "url": "/services/hubspot",
    "headline": "HubSpot implementation that fits how you actually work",
    "summary": "OG Labs is a certified HubSpot Solutions Partner helping SMBs across Australia, New Zealand and Southeast Asia get real value from HubSpot. We configure the CRM around your sales and service processes, migrate your data cleanly, and connect HubSpot to the rest of your stack so your team has one trusted source of truth.",
    "sections": [
      {
        "heading": "What we deliver",
        "items": [
          {
            "title": "CRM Implementation",
            "body": "Full HubSpot setup including Sales Hub, Marketing Hub, and Service Hub. Custom pipelines, automations, and integrations tailored to your business."
          },
          {
            "title": "Sales & Marketing Automation",
            "body": "Lead generation workflows, email campaigns, and reporting dashboards built in HubSpot to drive revenue and track marketing ROI."
          },
          {
            "title": "HubSpot Training & Support",
            "body": "Onboarding, team training, and ongoing HubSpot support to ensure your team gets the most out of every feature."
          }
        ]
      },
      {
        "heading": "What we do with HubSpot",
        "items": [
          {
            "title": "Onboarding and implementation",
            "body": "A structured build across Sales Hub, Marketing Hub, Service Hub, Operations Hub, Content Hub and Commerce Hub, configured to your pipeline, lifecycle stages and reporting from day one."
          },
          {
            "title": "RevOps and reporting",
            "body": "Custom objects, properties, dashboards and attribution so leadership sees the numbers that matter, not vanity metrics."
          },
          {
            "title": "Migration to HubSpot",
            "body": "Moving from Salesforce, Pipedrive, Zoho or spreadsheets. We map objects, clean and deduplicate data, preserve history, and cut over with minimal disruption to your team."
          },
          {
            "title": "Integrations",
            "body": "Connecting HubSpot to ERP, finance, ClickUp and custom apps using Make and n8n, with clean two-way data flow and conflict handling."
          },
          {
            "title": "CRM audits and optimisation",
            "body": "Already on HubSpot but it feels messy? We audit data quality, automation, lifecycle logic, permissions and reporting, then fix the gaps so your team can trust what they see."
          },
          {
            "title": "Training and enablement",
            "body": "Role-based training and documentation tailored to your HubSpot setup, so adoption sticks and your team is self-sufficient after go-live."
          }
        ]
      },
      {
        "heading": "Our HubSpot implementation process",
        "items": [
          {
            "title": "1. Discovery",
            "body": "We map your sales process, customer journey and current tools before touching any configuration."
          },
          {
            "title": "2. Architecture",
            "body": "We design your object model, properties, pipelines, lifecycle stages and permissions. Getting this right before building avoids expensive rework."
          },
          {
            "title": "3. Build",
            "body": "We configure HubSpot, set up automation, and import clean data using your approved architecture."
          },
          {
            "title": "4. Enablement",
            "body": "We train your team with documentation tailored to your exact setup so adoption holds after we leave."
          },
          {
            "title": "5. Optimise",
            "body": "Regular reviews to refine workflows, improve reporting, and add capability as your business grows."
          }
        ]
      }
    ],
    "faqs": [
      {
        "q": "Can you migrate us from Salesforce or another CRM to HubSpot?",
        "a": "Yes. We map your data, processes and historical reporting, then migrate with minimal disruption to your go-to-market teams. We have moved clients from Salesforce, Pipedrive, Zoho and spreadsheets."
      },
      {
        "q": "Do we still pay HubSpot onboarding fees?",
        "a": "As a Solutions Partner we can often handle onboarding directly, so HubSpot’s mandatory onboarding fee may be waived. You pay for your licence and our implementation work."
      },
      {
        "q": "Which HubSpot tiers do you work with?",
        "a": "All of them, from Starter through Enterprise. We will tell you honestly which tier and add-ons you actually need rather than overselling."
      },
      {
        "q": "How long does a HubSpot implementation take?",
        "a": "Most SMB implementations run four to eight weeks depending on data complexity and the number of Hubs involved."
      },
      {
        "q": "Do you offer support after launch?",
        "a": "Yes, through optimisation retainers and managed services so your HubSpot keeps improving as you grow."
      }
    ],
    "closing": {
      "title": "HubSpot certified partner for the Asia-Pacific region",
      "body": "From initial setup to full-scale optimisation, OG Labs supports your HubSpot journey every step of the way."
    }
  },
  {
    "id": "clickup",
    "name": "ClickUp",
    "url": "/services/clickup",
    "headline": "ClickUp, built around the way your teams deliver",
    "summary": "OG Labs is a ClickUp certified partner. We design and optimise ClickUp workspaces that give you real visibility over projects, remove status-update busywork, and scale as your team grows. From workspace architecture and custom fields to dashboards and automations, we make ClickUp work the way your business actually runs.",
    "sections": [
      {
        "heading": "What we set up",
        "items": [
          {
            "title": "Workspace Design",
            "body": "Custom ClickUp spaces, folders, and lists architected to match how your team actually works."
          },
          {
            "title": "Workflow Automation",
            "body": "Automated task creation, status updates, and notifications that eliminate manual admin work."
          },
          {
            "title": "ClickUp Training & Support",
            "body": "Team onboarding, training sessions, and ongoing support to drive adoption across your organisation."
          }
        ]
      },
      {
        "heading": "What we do with ClickUp",
        "items": [
          {
            "title": "Workspace architecture",
            "body": "Spaces, folders, lists, hierarchy, statuses and custom fields designed for clarity and reporting. Built to be understood by everyone on the team, not just admins."
          },
          {
            "title": "Integrations",
            "body": "Connecting ClickUp to HubSpot, Slack, email, finance and your wider tech stack so work and data stay aligned across tools."
          },
          {
            "title": "Automations",
            "body": "Removing manual handoffs with native ClickUp automations and deeper logic via Make and n8n for anything ClickUp cannot handle natively."
          },
          {
            "title": "Migration and imports",
            "body": "Moving from Asana, Monday, Jira, Trello or spreadsheets, with data prepared and imported cleanly so nothing is lost."
          },
          {
            "title": "Dashboards and reporting",
            "body": "Real-time views of workload, capacity, project health and delivery for both teams and leadership, built into the workspace."
          },
          {
            "title": "Training and onboarding",
            "body": "Role-based training sessions and documentation so every team member knows how to use their part of the workspace and adoption holds."
          }
        ]
      },
      {
        "heading": "Our ClickUp implementation process",
        "items": [
          {
            "title": "1. Discovery and process mapping",
            "body": "We document how work moves through your teams today before designing anything."
          },
          {
            "title": "2. Workspace design",
            "body": "We architect your spaces, hierarchy, permissions and custom fields around your real workflows."
          },
          {
            "title": "3. Collaborative build",
            "body": "We configure ClickUp in sessions with your team and gather feedback as we build, so the result fits from day one."
          },
          {
            "title": "4. Testing and import",
            "body": "User acceptance testing with your team, then data import and go-live with people confident in the system."
          },
          {
            "title": "5. Adoption and managed support",
            "body": "Training, documentation and ongoing optimisation so the workspace grows with your business."
          }
        ]
      }
    ],
    "faqs": [
      {
        "q": "Do we need a certified consultant to set up ClickUp?",
        "a": "It is not required, but a structured build avoids the rework and sprawl that come from learning on the fly, and it drives adoption much faster. Most self-built workspaces get rebuilt within six months."
      },
      {
        "q": "Can you migrate us from Asana, Monday or Jira?",
        "a": "Yes. We prepare and import your data and rebuild your workflows so nothing is lost in the move."
      },
      {
        "q": "Can ClickUp replace several of our existing tools?",
        "a": "Often yes. ClickUp can absorb task management, docs, goals and time tracking, reducing your tech stack and licence costs."
      },
      {
        "q": "Can ClickUp connect to our CRM?",
        "a": "Yes. We integrate ClickUp with HubSpot and other CRMs using Make and n8n so sales handoffs flow straight into delivery without manual rekeying."
      },
      {
        "q": "Do you offer ongoing ClickUp support?",
        "a": "Yes, through optimisation retainers and managed services so your workspace keeps pace with how your business changes."
      }
    ],
    "closing": {
      "title": "ClickUp certified partner for the Asia-Pacific region",
      "body": "From workspace design to full automation, OG Labs makes ClickUp work for your business."
    }
  },
  {
    "id": "ai-automation",
    "name": "AI Automation",
    "url": "/services/ai-automation",
    "headline": "AI automation that quietly does the work for you",
    "summary": "OG Labs designs and builds AI-powered automation that removes the repetitive work draining your team. Using Make and n8n alongside leading AI models, we connect your tools, automate multi-step processes, and put intelligent agents to work on the tasks people should not be doing by hand.",
    "sections": [
      {
        "heading": "What we automate",
        "items": [
          {
            "title": "Workflow Automation",
            "body": "Make, n8n, and Zapier automations that connect your CRM, project management, and operations tools."
          },
          {
            "title": "Agentic AI Workflows",
            "body": "Custom AI agents built to handle repetitive tasks, data extraction, and multi-step business processes."
          },
          {
            "title": "AI Integration & Support",
            "body": "Ongoing support and optimisation of your AI automation stack as your business scales."
          }
        ]
      },
      {
        "heading": "What we automate",
        "items": [
          {
            "title": "Lead and sales operations",
            "body": "Lead capture, enrichment, scoring, routing and CRM hygiene, automated end to end so your sales team works qualified leads, not a messy inbox."
          },
          {
            "title": "Data synchronisation",
            "body": "Reliable two-way sync between CRM, ERP, finance and project tools so nothing is rekeyed and every system shows the same accurate data."
          },
          {
            "title": "Document and reporting workflows",
            "body": "Auto-generated proposals, contracts, invoices and scheduled reports, triggered by events in your CRM or project tool."
          },
          {
            "title": "AI agents",
            "body": "Multi-step agents that read inputs, make decisions and act, with human checkpoints at the stages where oversight matters."
          },
          {
            "title": "Customer operations",
            "body": "Onboarding sequences, support triage, and AI assistants trained on your knowledge base that handle routine queries without a human."
          },
          {
            "title": "Process monitoring",
            "body": "Alerts and escalations triggered when something falls outside a threshold, so issues are caught before they reach customers."
          }
        ]
      },
      {
        "heading": "Make vs n8n: choosing the right tool",
        "items": [
          {
            "title": "Make",
            "body": "Our choice for fast, visual, enterprise-grade automation connecting hundreds of cloud apps with branching, error handling and complex logic. Ideal when you want a maintainable visual scenario that connects your CRM, ERP and marketing tools."
          },
          {
            "title": "n8n",
            "body": "Our choice when you want self-hosted, privacy-first automation inside your own infrastructure. No per-task pricing, full control over your data flows, and advanced AI agent capability. Right for regulated industries and sensitive data."
          }
        ]
      },
      {
        "heading": "How we deliver automation",
        "items": [
          {
            "title": "1. Free automation audit",
            "body": "We map your processes and quantify the highest-ROI automation opportunities before you spend anything."
          },
          {
            "title": "2. Design",
            "body": "We scope the workflows, data flows, error handling and guardrails."
          },
          {
            "title": "3. Build and test",
            "body": "We build against real data, add human-in-the-loop checks where needed, and validate outputs before going live."
          },
          {
            "title": "4. Monitor and improve",
            "body": "We host, monitor and refine so automations stay reliable as your tools and processes evolve."
          }
        ]
      }
    ],
    "faqs": [
      {
        "q": "What is the difference between automation and AI automation?",
        "a": "Traditional automation follows fixed rules. AI automation adds models that can read unstructured input, make judgement calls and handle exceptions, with explicit rules and human checks keeping it safe and predictable."
      },
      {
        "q": "Is my data safe with AI automation?",
        "a": "Yes. For sensitive data we use self-hosted n8n inside your own infrastructure, apply input validation and sanitisation, and add audit trails. We never send sensitive data to external AI models without your explicit approval."
      },
      {
        "q": "How much time can we realistically save?",
        "a": "Most SMBs save 10 to 20-plus hours per week on repetitive tasks. We quantify the exact opportunity in your free automation audit before any commitment."
      },
      {
        "q": "Do you maintain the automations after they are built?",
        "a": "Yes. We offer monitoring and continuous improvement so automations keep running reliably as your tools and processes change."
      },
      {
        "q": "What tools do you integrate with?",
        "a": "Make connects to 1,000-plus apps natively. n8n connects to 400-plus with the ability to call any REST API. Between them we can connect almost any tool in your stack."
      }
    ],
    "closing": {
      "title": "AI automation expertise for the Asia-Pacific region",
      "body": "From simple integrations to complex agentic workflows, OG Labs builds automation that scales with your business."
    }
  },
  {
    "id": "ai-workflows",
    "name": "AI Workflows",
    "url": "/services/ai-workflows",
    "headline": "Intelligent workflows that learn and adapt",
    "summary": "Beyond simple automation, OG Labs designs AI workflows that handle complex, multi-step decisions, the kind of work that used to need a person at every step. We combine large language models with explicit business rules so your workflows are both smart and dependable.",
    "sections": [
      {
        "heading": "What we deliver",
        "items": [
          {
            "title": "Agentic AI Design",
            "body": "Build AI agents that autonomously handle multi-step tasks, from lead qualification to document processing, using cutting-edge LLM tooling."
          },
          {
            "title": "Intelligent Document Processing",
            "body": "Automate extraction, classification, and routing of documents, contracts, invoices, forms, using AI to eliminate manual review bottlenecks."
          },
          {
            "title": "AI-Powered Sales Workflows",
            "body": "Layer AI on top of your HubSpot or ClickUp setup to automate follow-ups, score leads, summarise calls, and surface the right actions at the right time."
          }
        ]
      },
      {
        "heading": "What an AI workflow can do",
        "items": [
          {
            "title": "Read and classify inputs",
            "body": "Incoming email, documents, forms and requests automatically categorised and routed without anyone reading each one manually."
          },
          {
            "title": "Act on live data",
            "body": "Workflows that pull current information from your CRM, project tools and the web before deciding what to do, rather than acting on stale snapshots."
          },
          {
            "title": "Draft and generate",
            "body": "Proposals, summaries, follow-up emails and reports drafted by AI grounded in your own data, ready for human review before sending."
          },
          {
            "title": "Escalate intelligently",
            "body": "Human checkpoints at defined stages, with full context passed across so whoever reviews has everything they need to decide quickly."
          },
          {
            "title": "Orchestrate multiple agents",
            "body": "Multi-agent systems where one agent handles research, another drafts output, and a third validates before escalating to a human."
          },
          {
            "title": "Monitor and alert",
            "body": "Continuous output monitoring with automatic flags when something falls outside expected patterns, keeping AI behaviour on the rails."
          }
        ]
      },
      {
        "heading": "Smart, but on the rails",
        "items": [
          {
            "title": "Input validation",
            "body": "We filter and sanitise inputs before they reach the AI model, blocking edge cases and handling malformed data before they cause problems."
          },
          {
            "title": "Human checkpoints",
            "body": "We place approval steps at any stage where a mistake would be costly. The AI proposes, your team confirms."
          },
          {
            "title": "Audit trails",
            "body": "Full logs of what the AI read, decided and did, so you can investigate any output and meet compliance obligations."
          }
        ]
      }
    ],
    "faqs": [
      {
        "q": "How is this different from your AI automation service?",
        "a": "AI automation focuses on connecting tools and removing manual steps in well-defined processes. AI workflows go further into adaptive, agentic decision-making for complex tasks with variable inputs and outcomes."
      },
      {
        "q": "Which AI models do you use?",
        "a": "We are model-agnostic and work with leading providers. We choose per use case based on quality, cost and data privacy requirements."
      },
      {
        "q": "Will an AI workflow make mistakes?",
        "a": "All AI systems can make mistakes. We design with guardrails, validation and human checkpoints to catch issues before they reach customers, and we monitor outputs continuously after launch."
      },
      {
        "q": "How long does it take to build an AI workflow?",
        "a": "A focused single workflow typically takes two to four weeks from discovery to production. More complex multi-agent systems take longer. We always start with a scoped pilot."
      }
    ],
    "closing": {
      "title": "The future of work is autonomous",
      "body": "OG Labs brings cutting-edge AI workflow expertise that most implementation partners simply don’t have. Let us show you what’s possible."
    }
  },
  {
    "id": "work-management",
    "name": "Work Management",
    "url": "/services/work-management",
    "headline": "Work management that ends the bottlenecks",
    "summary": "OG Labs designs work management systems that change how your teams collaborate and deliver. We map how work really moves through your business, then build a system that gives everyone visibility, removes manual handoffs, and lets leadership see project health in real time.",
    "sections": [
      {
        "heading": "Capabilities",
        "items": [
          {
            "title": "Workspace Architecture",
            "body": "Design scalable ClickUp workspaces with the right hierarchy, spaces, folders, lists, and views, tailored to your team structure and workflows."
          },
          {
            "title": "Process Standardisation",
            "body": "Create templates, standard operating procedures, and automated task flows that ensure consistency and accountability across projects."
          },
          {
            "title": "Team Onboarding & Training",
            "body": "Hands-on training and change management to ensure 90%+ team adoption within the first 3 months of implementation."
          }
        ]
      },
      {
        "heading": "What we deliver",
        "items": [
          {
            "title": "Workflow design",
            "body": "Standardised, repeatable processes for how work is requested, assigned, tracked and completed, built into the tools your team already uses."
          },
          {
            "title": "Automated handoffs",
            "body": "Removing the chase-up emails and status meetings between stages with automations that move work and notify people at the right moment."
          },
          {
            "title": "Capacity and resource planning",
            "body": "Clear views of who is working on what so nothing is overloaded or dropped, and commitments are realistic before they are made."
          },
          {
            "title": "Reporting and dashboards",
            "body": "Utilisation, throughput and delivery-against-deadline dashboards for both team leads and leadership."
          },
          {
            "title": "Cross-team visibility",
            "body": "One place where sales, delivery and operations can see the same status, so handoffs are clean and everyone knows what is happening without chasing."
          },
          {
            "title": "System integration",
            "body": "Connecting your work management tool to CRM, finance and communication tools so data does not live in silos."
          }
        ]
      }
    ],
    "faqs": [
      {
        "q": "Is work management the same as project management?",
        "a": "Broader. Project management runs individual projects. Work management is the system that runs all of your recurring and project work together, giving you one view across everything in flight."
      },
      {
        "q": "Which tool do you build on?",
        "a": "Usually ClickUp, because of its flexibility, custom fields and reporting. We recommend based on your specific needs and existing tools rather than defaulting to any single platform."
      },
      {
        "q": "Can you connect work management to our CRM?",
        "a": "Yes. We connect ClickUp to HubSpot and your wider stack so sales handoffs and delivery stay in sync without anyone manually copying data between systems."
      },
      {
        "q": "How long before we see results?",
        "a": "Teams typically see visibility and handoff improvements within the first two weeks. The bigger productivity gains come as the team builds habits around the new workflows over the following month."
      }
    ],
    "closing": {
      "title": "Ready to eliminate workflow chaos?",
      "body": "Let our work management consultants design a system your team will actually use, and love."
    }
  },
  {
    "id": "advanced-integrations",
    "name": "Advanced Integrations",
    "url": "/services/advanced-integrations",
    "headline": "Connect your entire stack, cleanly",
    "summary": "Disconnected tools mean duplicate data entry, errors and blind spots. OG Labs builds sophisticated integrations that move data reliably between your platforms so every system shows the same accurate picture. We use Make, n8n and custom APIs to handle logic that off-the-shelf connectors cannot.",
    "sections": [
      {
        "heading": "What we deliver",
        "items": [
          {
            "title": "HubSpot ↔ ClickUp Integration",
            "body": "Seamlessly sync deals, contacts, and tasks between HubSpot CRM and ClickUp workspaces for a unified view across sales and operations."
          },
          {
            "title": "Make & n8n Automation Flows",
            "body": "Build complex, multi-step automation workflows using Make (Integromat) and n8n that connect your apps and eliminate manual handoffs."
          },
          {
            "title": "Custom API Development",
            "body": "Where off-the-shelf connectors fall short, we build custom API integrations to link proprietary systems, ERPs, and industry-specific platforms."
          }
        ]
      },
      {
        "heading": "What we connect",
        "items": [
          {
            "title": "CRM and ERP",
            "body": "Two-way sync between HubSpot and your ERP or finance system so sales, orders and invoices stay consistent without anyone rekeying data."
          },
          {
            "title": "Custom and legacy apps",
            "body": "Connecting internal tools, legacy systems and custom applications via their APIs, even when no native connector exists."
          },
          {
            "title": "CRM and project management",
            "body": "HubSpot to ClickUp so sales handoffs flow straight into delivery, with status and updates visible on both sides."
          },
          {
            "title": "Document and e-signature tools",
            "body": "Triggering proposals, contracts and sign-offs from CRM events and writing the outcome back automatically."
          },
          {
            "title": "Data warehouses",
            "body": "Pushing CRM, operational and financial data into your data warehouse or BI tool for consolidated reporting."
          },
          {
            "title": "Communication platforms",
            "body": "Connecting Slack, email and SMS to your CRM so notifications, alerts and follow-ups happen without manual intervention."
          }
        ]
      }
    ],
    "faqs": [
      {
        "q": "Can you integrate a tool that has no native connector?",
        "a": "Usually yes, through its API using Make or n8n, or a custom-built connector. If a tool exposes any API endpoint we can generally integrate it."
      },
      {
        "q": "What about data quality during integration?",
        "a": "We audit, map, deduplicate and validate data before connecting systems, and add conflict-handling logic so both sides stay clean after go-live."
      },
      {
        "q": "Do you monitor integrations after launch?",
        "a": "Yes. We add alerting and offer ongoing maintenance so you know immediately if something breaks rather than discovering it days later through a data discrepancy."
      },
      {
        "q": "How do you handle integrations for multi-country APAC teams?",
        "a": "We account for timezone differences, currency handling and data residency requirements in the integration design, which is particularly relevant for clients operating across multiple APAC markets."
      }
    ],
    "closing": {
      "title": "Build a connected business",
      "body": "Stop switching tabs and re-entering data. Let OG Labs build the integrations that make your tech stack work as one."
    }
  },
  {
    "id": "crm-consultation",
    "name": "CRM Consultation",
    "url": "/services/crm-consultation",
    "headline": "Choose and implement the right CRM with no guesswork",
    "summary": "Picking and rolling out a CRM is a significant decision. OG Labs gives you strategic, vendor-aware guidance: we analyse your sales process, customer journey and growth objectives, recommend the right platform and tier, then implement it properly. We are a HubSpot Solutions Partner, and we will tell you honestly when HubSpot is not the right fit.",
    "sections": [
      {
        "heading": "What we deliver",
        "items": [
          {
            "title": "CRM Selection & Roadmap",
            "body": "We assess your business requirements and recommend the right CRM platform, HubSpot, Salesforce, or others, with a clear implementation roadmap."
          },
          {
            "title": "Sales Process Design",
            "body": "Map and optimise your sales pipeline, define stages, automations, and reporting dashboards aligned to your revenue goals."
          },
          {
            "title": "Data Migration & Hygiene",
            "body": "Clean, migrate, and structure your existing customer data to ensure your CRM launch starts with accurate, actionable information."
          }
        ]
      },
      {
        "heading": "How we help",
        "items": [
          {
            "title": "CRM selection",
            "body": "A structured evaluation of your requirements against the platforms that suit your size, industry and growth trajectory, with a clear recommendation and rationale."
          },
          {
            "title": "Team adoption",
            "body": "Training and change management so the team uses the CRM properly from day one, rather than reverting to spreadsheets and email threads."
          },
          {
            "title": "Process design",
            "body": "Mapping your pipeline, lifecycle stages, customer journey and handoffs before any configuration, so the build reflects how you actually sell."
          },
          {
            "title": "Ongoing optimisation",
            "body": "Regular reviews to keep the CRM aligned with how your business evolves, adding capability and cleaning up anything that has drifted out of shape."
          },
          {
            "title": "Implementation",
            "body": "Clean data migration, configuration, automation and integration, built to platform best practice with your processes rather than generic vendor defaults."
          }
        ]
      }
    ],
    "faqs": [
      {
        "q": "Do you only recommend HubSpot?",
        "a": "No. We are HubSpot certified and it suits most of our clients, but our job is to recommend what genuinely fits your requirements, even if that means another platform."
      },
      {
        "q": "We already have a CRM that is a mess. Can you help?",
        "a": "Yes. We audit your current setup, clean the data, and rebuild the processes, automation and reporting so the team can trust what they see."
      },
      {
        "q": "How is CRM consulting priced?",
        "a": "Selection and strategy can be a fixed-fee engagement. Implementation is scoped and quoted separately based on data complexity and the number of integrations needed."
      },
      {
        "q": "How long does CRM implementation take?",
        "a": "Typically four to eight weeks for an SMB, depending on data volume and the number of integrations. We give you a firm timeline after the scoping phase."
      }
    ],
    "closing": {
      "title": "Not sure which CRM is right for you?",
      "body": "Book a free strategy session with our CRM consultants and get a tailored recommendation for your business."
    }
  },
  {
    "id": "process-optimisation",
    "name": "Process Optimisation",
    "url": "/services/process-optimisation",
    "headline": "Find the friction, then design it out",
    "summary": "Most teams lose hours every week to processes that grew by accident. OG Labs analyses how work actually happens in your business, identifies the bottlenecks and manual steps, and redesigns your workflows for efficiency, then implements the technology and automation to make the improvement stick.",
    "sections": [
      {
        "heading": "What we deliver",
        "items": [
          {
            "title": "Process Mapping & Audit",
            "body": "Document your current workflows end-to-end, identify bottlenecks, duplicate efforts, and manual steps that should be automated or eliminated."
          },
          {
            "title": "Automation Opportunity Analysis",
            "body": "Prioritise automation opportunities by ROI and feasibility, then build a structured roadmap to implement improvements systematically."
          },
          {
            "title": "Implementation & Measurement",
            "body": "Execute process improvements with clear KPIs, typically achieving 40 to 60% reduction in manual tasks and measurable cost savings within 6 months."
          }
        ]
      },
      {
        "heading": "Our approach",
        "items": [
          {
            "title": "1. Map",
            "body": "We document your current processes and find where time, effort and value leak out through observation and stakeholder interviews."
          },
          {
            "title": "2. Analyse",
            "body": "We identify bottlenecks, duplicate effort, manual handoffs and automation opportunities with a clear view of the cost of each."
          },
          {
            "title": "3. Redesign",
            "body": "We design leaner workflows around your goals, testing the design against edge cases before implementation."
          },
          {
            "title": "4. Implement",
            "body": "We put the new process into your tools, with automation where it earns its place."
          },
          {
            "title": "5. Measure",
            "body": "We track improvement against agreed metrics and refine until targets are met."
          }
        ]
      },
      {
        "heading": "What improvements look like",
        "items": [
          {
            "title": "Fewer handoffs",
            "body": "Every manual step between people is a place where work can stall. We reduce handoffs to only the ones that genuinely need human involvement."
          },
          {
            "title": "Less rekeying",
            "body": "Data entered once flows automatically to every system that needs it, eliminating a major source of errors and wasted time."
          },
          {
            "title": "Clear ownership",
            "body": "Every step has a defined owner and a clear trigger, so nothing sits in limbo waiting for someone to realise it is their job."
          }
        ]
      }
    ],
    "faqs": [
      {
        "q": "Do we need new software to optimise our processes?",
        "a": "Not always. Sometimes the biggest gains come from redesigning the process in tools you already have. We only recommend new tools when they earn their place against a clear ROI."
      },
      {
        "q": "How do you measure success?",
        "a": "Against metrics agreed at the start: time saved per process, cycle time, error rate and cost per transaction. We baseline before we start so the improvement is measurable."
      },
      {
        "q": "How quickly will we see results?",
        "a": "Quick wins often land within the first two to three weeks. Larger process redesigns are phased so value arrives early rather than waiting for everything to be perfect."
      }
    ],
    "closing": {
      "title": "Your best process is your competitive advantage",
      "body": "OG Labs helps you work smarter, not harder, with sustainable process improvements that scale with your business growth."
    }
  }
];

export const INDUSTRIES: Page[] = [
  {
    "id": "construction",
    "name": "Construction",
    "url": "/industries/construction",
    "headline": "Systems built for how construction actually runs",
    "summary": "Construction runs on tight margins, complex coordination and strict compliance. OG Labs helps construction firms across Australia, New Zealand and Southeast Asia digitise the work that holds projects together, from tender and estimating through to site operations, using HubSpot, ClickUp and tailored automation.",
    "sections": [
      {
        "heading": "The construction operations challenge",
        "items": [
          {
            "title": "Fragmented systems",
            "body": "Estimating, project management, and accounting tools that do not talk to each other, forcing teams to rekey data and chase information."
          },
          {
            "title": "Manual data entry",
            "body": "Project managers spending hours every week copying information between systems, leaving less time for delivery and client relationships."
          },
          {
            "title": "No real-time visibility",
            "body": "Leadership flying blind between tender and handover, with no consolidated view of pipeline, project health, or resource allocation."
          }
        ]
      },
      {
        "heading": "What we deliver for construction",
        "items": [
          {
            "title": "Tender & lead management",
            "body": "HubSpot configured around your sales pipeline. Track opportunities from initial enquiry through tender response, with AI-driven follow-ups and pipeline analytics."
          },
          {
            "title": "Project tracking in ClickUp",
            "body": "Custom workspaces matching your project phases, from pre-construction to handover. Resource scheduling, milestone tracking, and team collaboration in one place."
          },
          {
            "title": "Field-to-office integration",
            "body": "Connect site apps, accounting platforms, and CRM through Make and n8n. Real-time data flow eliminates manual rekeying and gives leadership full visibility."
          },
          {
            "title": "Compliance automation",
            "body": "AI workflows that monitor safety records, quality checks, and regulatory deadlines automatically. Stay ahead of audits without the manual overhead."
          }
        ]
      },
      {
        "heading": "Where we help construction firms",
        "items": [
          {
            "title": "Tender and bid management",
            "body": "Track opportunities, deadlines, documents and bid team tasks in one place so no tender slips through and bid coordinators always know what is due."
          },
          {
            "title": "Project tracking",
            "body": "Stage gates, tasks, RFIs and variations visible to both office and site, updated in real time without duplicate reporting."
          },
          {
            "title": "Subcontractor and resource management",
            "body": "Know who is allocated, what is confirmed and what is still to be arranged, without the spreadsheet juggling."
          },
          {
            "title": "Compliance and safety workflows",
            "body": "Capture, store and audit the safety records, inductions, certificates and sign-offs you are required to keep, built into the daily workflow rather than treated as extra admin."
          },
          {
            "title": "Client and prospect management",
            "body": "A CRM that follows the job from first enquiry through to handover, so every client touchpoint is recorded and nothing is lost when staff change."
          },
          {
            "title": "Document generation",
            "body": "Auto-generate variation orders, site instructions, weekly reports and invoices from project data, reducing the admin hours spent on paperwork."
          }
        ]
      }
    ],
    "faqs": [
      {
        "q": "Can you handle the document volume in construction?",
        "a": "Yes. We automate document generation and storage, and connect to your existing file systems and document management tools."
      },
      {
        "q": "Will this work for site teams who are not office-based?",
        "a": "Yes. We design mobile-friendly workflows so site teams can update status, submit safety records and flag issues from the field without paperwork."
      },
      {
        "q": "How do you handle compliance and audit requirements?",
        "a": "We build compliance and safety record-keeping into the daily workflow so audits are a report pull rather than a paper chase."
      },
      {
        "q": "Can you integrate with our estimating or accounting software?",
        "a": "Usually yes. We connect CRM, project management and finance tools using Make and n8n so data flows cleanly across the business."
      }
    ],
    "closing": {
      "title": "Ready to transform your construction operations?",
      "body": "Book a 30-minute discovery call. We will map your current tech stack and propose a tailored roadmap for your firm."
    }
  },
  {
    "id": "manufacturing",
    "name": "Manufacturing",
    "url": "/industries/manufacturing",
    "headline": "Connect the shop floor to the rest of the business",
    "summary": "Manufacturers run on visibility: what is being made, what is in stock, and what is committed to customers. OG Labs helps manufacturing SMBs across APAC connect production data with their business systems so sales, operations and leadership work from the same real-time picture, using CRM, work management and automation.",
    "sections": [
      {
        "heading": "The manufacturing operations gap",
        "items": [
          {
            "title": "Disconnected production data",
            "body": "Shop floor data trapped in ERP or paper-based systems, never reaching sales, finance, or leadership in time to act."
          },
          {
            "title": "Reactive quality control",
            "body": "Quality issues spotted too late, after batches have shipped. No automated alerts when KPIs trend the wrong way."
          },
          {
            "title": "Slow sales-to-fulfillment",
            "body": "Manual handoffs between sales orders and production scheduling create delays, errors, and unhappy customers."
          }
        ]
      },
      {
        "heading": "What we deliver for manufacturing",
        "items": [
          {
            "title": "Sales pipeline in HubSpot",
            "body": "CRM tailored for B2B manufacturing sales cycles. Track quotes, samples, and long-cycle deals with full visibility from first contact to PO."
          },
          {
            "title": "ERP & shop floor integrations",
            "body": "Make and n8n workflows that bridge your ERP, MES, and CRM. Real-time inventory, order status, and production data across all systems."
          },
          {
            "title": "Production scheduling in ClickUp",
            "body": "Custom ClickUp workspaces for production planning, maintenance scheduling, and resource allocation that flex with demand."
          },
          {
            "title": "Quality & KPI automation",
            "body": "AI workflows that monitor quality data and KPIs in real time, alerting your team the moment something needs attention. Catch issues before they ship."
          }
        ]
      },
      {
        "heading": "Where we help manufacturers",
        "items": [
          {
            "title": "Production scheduling",
            "body": "Clear, shared schedules that reflect current capacity, priorities and committed orders, visible to production leads and the commercial team simultaneously."
          },
          {
            "title": "Sales and quoting",
            "body": "A CRM that ties customer demand to production capacity so sales quotes reflect realistic lead times and margins."
          },
          {
            "title": "Inventory and order visibility",
            "body": "Connect stock levels, purchase orders and customer orders so commitments are based on what is actually available rather than last week’s count."
          },
          {
            "title": "ERP and CRM integration",
            "body": "Closing the gap between your ERP and customer-facing systems so order data, pricing and delivery status flow without rekeying."
          },
          {
            "title": "Quality control workflows",
            "body": "Capture, track and act on non-conformances, inspection results and corrective actions in a system that creates an auditable record automatically."
          },
          {
            "title": "Reporting and dashboards",
            "body": "Real-time production, inventory and sales dashboards for operations managers and leadership, built from data that already exists in your systems."
          }
        ]
      }
    ],
    "faqs": [
      {
        "q": "Can you integrate with our ERP?",
        "a": "Yes. We connect ERP, CRM and project tools using Make, n8n and direct APIs, with clean two-way data flow and conflict handling."
      },
      {
        "q": "We have legacy systems. Is that a problem?",
        "a": "Usually not. If the system has an API, an export, or a database we can connect to, we can integrate it. We assess this during scoping."
      },
      {
        "q": "Where should we start if we want to digitalise?",
        "a": "We recommend starting with the integration or workflow that eliminates the most manual work or the most costly errors, then expanding from there."
      },
      {
        "q": "Can you connect shop floor data to our business systems?",
        "a": "Yes, where the shop floor tool has an API or data export. We connect production, quality and inventory data to CRM and reporting systems."
      }
    ],
    "closing": {
      "title": "Ready to connect your manufacturing operation?",
      "body": "Book a discovery call. We will assess your current systems and propose an integration roadmap tailored to your production model."
    }
  },
  {
    "id": "financial-services",
    "name": "Financial Services",
    "url": "/industries/financial-services",
    "headline": "Client experience and compliance, working together",
    "summary": "Financial services firms have to deliver a great client experience while meeting strict compliance obligations. OG Labs builds systems that do both: streamlined client onboarding, dependable compliance tracking, and relationship management that scales, with privacy-first automation suited to regulated work.",
    "sections": [
      {
        "heading": "The financial services operations bottleneck",
        "items": [
          {
            "title": "Manual onboarding",
            "body": "KYC, document collection, and client setup spread across email, spreadsheets, and disconnected tools. Days lost on every new client."
          },
          {
            "title": "Compliance overhead",
            "body": "Audit trails reconstructed from memory and email threads. Renewals, reviews, and reporting all done manually under regulatory pressure."
          },
          {
            "title": "Fragmented client view",
            "body": "Advisors juggling multiple systems to see one client. There is no single source of truth for relationships, portfolio, or service history."
          }
        ]
      },
      {
        "heading": "What we deliver for financial services",
        "items": [
          {
            "title": "Client relationship management",
            "body": "HubSpot tuned for financial services. A single view of every client relationship including portfolio, service history, and household connections."
          },
          {
            "title": "Onboarding & KYC workflows",
            "body": "ClickUp workflows for new client onboarding. Automated document requests, KYC tracking, and approval chains that cut onboarding time in half."
          },
          {
            "title": "Compliance automation",
            "body": "AI workflows that track renewals, reviews, suitability assessments, and regulatory reporting deadlines automatically. Never miss a compliance trigger."
          },
          {
            "title": "Custodian & platform integrations",
            "body": "Make and n8n integrations connecting your CRM to custodian platforms, planning tools, and back-office systems. Real-time data, no rekeying."
          }
        ]
      },
      {
        "heading": "Where we help financial services firms",
        "items": [
          {
            "title": "Client onboarding",
            "body": "Structured, compliant onboarding with KYC and AML steps built into the workflow, reducing time to active client while keeping every record where it needs to be."
          },
          {
            "title": "Secure automation",
            "body": "Self-hosted n8n options so sensitive client data stays inside your own infrastructure rather than passing through third-party cloud services."
          },
          {
            "title": "Compliance tracking",
            "body": "Workflows and records that keep you audit-ready, with automated reminders for renewals, reviews and regulatory deadlines."
          },
          {
            "title": "Reporting and oversight",
            "body": "Clear visibility for partners, compliance officers and leadership without asking staff to compile spreadsheets manually every month."
          },
          {
            "title": "Relationship management",
            "body": "A CRM that captures every client interaction, surfaces upcoming reviews, and gives advisers a complete picture of each relationship without manual note-hunting."
          },
          {
            "title": "Document management",
            "body": "Automated document generation, e-signature triggers and version control built into your CRM workflows."
          }
        ]
      }
    ],
    "faqs": [
      {
        "q": "Is automation safe for regulated financial data?",
        "a": "Yes, when built correctly. We use self-hosted options for sensitive data, apply validation and audit trails, and keep humans in the loop on key decisions."
      },
      {
        "q": "Can you build KYC and AML workflows?",
        "a": "Yes. We build onboarding and monitoring workflows with the compliance steps your regulatory obligations require, working with your compliance team on the specifics."
      },
      {
        "q": "Do we need to change our core systems?",
        "a": "Not necessarily. We connect and automate around the systems you already have, adding a CRM and workflow layer rather than replacing core infrastructure."
      },
      {
        "q": "How do you handle data residency for APAC clients?",
        "a": "We account for data residency requirements in the architecture and use self-hosted options where data must remain in a specific jurisdiction."
      }
    ],
    "closing": {
      "title": "Ready to streamline your advisory practice?",
      "body": "Book a discovery call. We will map your current onboarding, compliance, and CRM processes, then propose a tailored transformation plan."
    }
  },
  {
    "id": "education",
    "name": "Education",
    "url": "/industries/education",
    "headline": "From first enquiry to enrolment, without the admin",
    "summary": "Education providers juggle high enquiry volumes, complex enrolments and growing expectations from students and parents. OG Labs helps schools, colleges, universities and training providers across Australia, New Zealand and Southeast Asia run admissions and operations on connected systems, using HubSpot, ClickUp and tailored automation.",
    "sections": [
      {
        "heading": "The education operations challenge",
        "items": [
          {
            "title": "Leaky enquiry pipeline",
            "body": "Prospective students and parents enquire through forms, email, phone and events, and follow-up depends on whoever happens to pick it up."
          },
          {
            "title": "Manual enrolment admin",
            "body": "Applications, documents and offers chased through inboxes and spreadsheets, with staff rekeying the same details into several systems."
          },
          {
            "title": "No view of the student journey",
            "body": "Admissions, student services and leadership each see a fragment, so nobody can tell which campaigns fill classes or where applicants drop out."
          }
        ]
      },
      {
        "heading": "What we deliver for education",
        "items": [
          {
            "title": "Enquiry & admissions CRM",
            "body": "HubSpot configured around your admissions funnel. Every enquiry captured, nurtured with timely follow-ups and tracked through to application, offer and enrolment."
          },
          {
            "title": "Enrolment workflows in ClickUp",
            "body": "Structured workspaces for applications, document checks, offers and onboarding, so admissions teams always know what is outstanding and who owns it."
          },
          {
            "title": "Student system integrations",
            "body": "Connect your CRM to your student information system, LMS and finance tools with Make and n8n, so enrolment data flows through without manual rekeying."
          },
          {
            "title": "AI-assisted communications",
            "body": "AI workflows that answer common enquiries, draft personalised follow-ups and route complex questions to the right staff member, without losing the human touch."
          }
        ]
      },
      {
        "heading": "Where we help education providers",
        "items": [
          {
            "title": "Prospective student enquiries",
            "body": "Capture enquiries from web forms, events and agents in one place, with automated responses and reminders so no prospective student goes cold."
          },
          {
            "title": "Applications and offers",
            "body": "Track every application from submission to offer and acceptance, with document requests and status updates handled automatically."
          },
          {
            "title": "Onboarding and orientation",
            "body": "Welcome sequences, checklists and handovers that get new students set up without staff chasing forms and signatures."
          },
          {
            "title": "Agent and partner management",
            "body": "Give recruitment agents and partner institutions a clear process for referrals, with performance visible to your team."
          },
          {
            "title": "Program and course operations",
            "body": "ClickUp workspaces for course delivery, timetabling tasks, staff onboarding and accreditation preparation, all visible in one place."
          },
          {
            "title": "Reporting for leadership",
            "body": "Dashboards that show enquiry volume, conversion by channel and enrolment progress, without compiling spreadsheets every week."
          }
        ]
      }
    ],
    "faqs": [
      {
        "q": "Do you work with schools as well as universities and colleges?",
        "a": "Yes. We work with independent schools, colleges, training providers and higher education teams, sized to how your admissions and operations actually run."
      },
      {
        "q": "Can you integrate with our student information system or LMS?",
        "a": "Usually yes. We connect HubSpot and ClickUp to your existing student, learning and finance systems using Make, n8n or their APIs."
      },
      {
        "q": "How do you handle student and parent privacy?",
        "a": "We design around the privacy rules that apply to you, limit what data moves between systems, and use self-hosted automation where records must stay in your own environment."
      },
      {
        "q": "Can this support international student recruitment?",
        "a": "Yes. We build enquiry, agent and application workflows that work across time zones and channels, with the tracking your team needs to follow each applicant."
      }
    ],
    "closing": {
      "title": "Ready to modernise admissions and operations?",
      "body": "Book a 30-minute discovery call. We will map your current enquiry and enrolment process and propose a tailored roadmap for your institution."
    }
  },
  {
    "id": "retail",
    "name": "Retail",
    "url": "/industries/retail",
    "headline": "Connected customers, stores and channels",
    "summary": "Retailers sell across stores, ecommerce and marketplaces, but the data and the work behind those channels rarely connect. OG Labs helps retail and ecommerce businesses across Australia, New Zealand and Southeast Asia unify customer data, automate marketing and run operations smoothly, using HubSpot, ClickUp and tailored automation.",
    "sections": [
      {
        "heading": "The retail operations challenge",
        "items": [
          {
            "title": "Disconnected channels",
            "body": "Store, online and marketplace sales each live in their own system, so customer, stock and sales data never line up without manual exports."
          },
          {
            "title": "Generic marketing",
            "body": "Customer data sits in the POS and ecommerce platform, but campaigns still go out to everyone because nothing connects purchases to marketing."
          },
          {
            "title": "Operational busywork",
            "body": "Store openings, promotions, supplier follow-ups and range changes run on spreadsheets and email threads that nobody can see at a glance."
          }
        ]
      },
      {
        "heading": "What we deliver for retail",
        "items": [
          {
            "title": "Customer data & marketing",
            "body": "HubSpot connected to your ecommerce and POS data, so segments, campaigns and lifecycle emails are driven by what customers actually buy."
          },
          {
            "title": "Retail operations in ClickUp",
            "body": "Workspaces for store operations, promotions, launches and supplier management, with templates that make every rollout repeatable."
          },
          {
            "title": "Commerce integrations",
            "body": "Make and n8n integrations between your ecommerce platform, POS, inventory, accounting and CRM, so orders, stock and customer records stay in sync."
          },
          {
            "title": "AI for customer service",
            "body": "AI workflows that answer order and returns questions, draft product content and route complex enquiries to your team, so customers get faster answers."
          }
        ]
      },
      {
        "heading": "Where we help retailers",
        "items": [
          {
            "title": "Single customer view",
            "body": "Bring online and in-store purchases together on one customer record, so your team and your marketing see the full relationship."
          },
          {
            "title": "Lifecycle marketing",
            "body": "Welcome, post-purchase, win-back and abandoned-cart journeys that run automatically and are measured against real revenue."
          },
          {
            "title": "Loyalty and repeat purchase",
            "body": "Track loyalty, reviews and referrals in the CRM and trigger the right offer at the right time, without manual list pulls."
          },
          {
            "title": "Store and promotion rollouts",
            "body": "Standardised ClickUp workflows for store openings, seasonal campaigns and range changes, so every team knows what is due."
          },
          {
            "title": "Supplier and wholesale management",
            "body": "Keep supplier contacts, orders and follow-ups in one place, with automated reminders instead of chasing by email."
          },
          {
            "title": "Sales and stock reporting",
            "body": "Dashboards that combine channel sales, customer metrics and campaign results without exporting reports from every system each week."
          }
        ]
      }
    ],
    "faqs": [
      {
        "q": "Can you connect HubSpot to Shopify or our POS?",
        "a": "Yes. We connect HubSpot to common ecommerce and POS platforms through native integrations, Make or n8n, mapping orders, products and customers properly."
      },
      {
        "q": "Do you work with both ecommerce brands and physical stores?",
        "a": "Yes. We work with online-only brands, store networks and businesses that sell across both, and design the setup around your channels."
      },
      {
        "q": "Will this replace our inventory or accounting system?",
        "a": "No. We keep the systems that run your stock and finances and add a connected CRM and workflow layer around them."
      },
      {
        "q": "How quickly can we see results from marketing automation?",
        "a": "Core journeys such as welcome, post-purchase and win-back can usually go live early in a project, so you start learning from real customer behaviour quickly."
      }
    ],
    "closing": {
      "title": "Ready to connect your retail operations?",
      "body": "Book a 30-minute discovery call. We will map your channels and tech stack and propose a tailored roadmap for your business."
    }
  }
];

export const REGIONS: Region[] = [
  {
    "id": "au",
    "name": "Australia",
    "url": "/au",
    "headline": "Your HubSpot, ClickUp and AI automation partner in Australia",
    "summary": "OG Labs is a registered Australian business helping SMBs across Sydney, Melbourne, Brisbane, Perth and beyond get more from HubSpot, ClickUp and AI automation. Local expertise, same-timezone support, and deep experience in construction, manufacturing and financial services.",
    "sections": [
      {
        "heading": "Local expertise, regional reach",
        "items": [
          {
            "title": "HubSpot consultant Australia",
            "body": "Implementation, optimisation, and integration of HubSpot Sales, Marketing, and Service Hubs for Australian SMBs."
          },
          {
            "title": "ClickUp consultant Australia",
            "body": "Workspace design, workflow automation, and team rollouts for ClickUp across Australian project and operations teams."
          },
          {
            "title": "AI automation consultant",
            "body": "Make, n8n, and agentic AI workflows that connect your tech stack and remove operational drag from Australian businesses."
          }
        ]
      },
      {
        "heading": "Services for Australian businesses",
        "items": [
          {
            "title": "HubSpot implementation",
            "body": "Certified HubSpot Solutions Partner delivering onboarding, migration, CRM implementation and ongoing optimisation for Australian SMBs."
          },
          {
            "title": "CRM consulting",
            "body": "Vendor-neutral CRM advice and implementation. We recommend what fits your business and tell you honestly when something is not the right tool."
          },
          {
            "title": "ClickUp implementation",
            "body": "ClickUp certified. Workspace architecture, automations, dashboards and training for Australian construction, manufacturing and professional services firms."
          },
          {
            "title": "Advanced integrations",
            "body": "Connecting CRM, ERP, finance and project tools so your Australian operation runs on clean, consistent data."
          },
          {
            "title": "AI automation",
            "body": "Make and n8n automation that cuts manual work, syncs your systems and gives your team time back, built and maintained by specialists."
          },
          {
            "title": "Process optimisation",
            "body": "Finding and removing the friction in how your Australian team works, using a mix of process redesign, automation and better tooling."
          }
        ]
      }
    ],
    "faqs": [
      {
        "q": "Where in Australia do you work?",
        "a": "Remotely across the country, serving clients in Sydney, Melbourne, Brisbane, Perth, Adelaide and regional businesses."
      },
      {
        "q": "Are you a registered Australian business?",
        "a": "Yes. OG Labs is a registered Australian business."
      },
      {
        "q": "Do you only work with large businesses?",
        "a": "No. Our primary focus is SMBs with 10 to 200 employees. We build solutions right-sized for SMB budgets with room to scale."
      },
      {
        "q": "Can you come on-site?",
        "a": "We work primarily remotely, which keeps costs down. For larger engagements we can discuss on-site sessions."
      }
    ],
    "closing": {
      "title": "Working with Australian SMBs in Sydney, Melbourne, Brisbane, and beyond",
      "body": "Book a consultation. We are remote-first across Australia and engage with teams in every state and territory."
    },
    "code": "AU"
  },
  {
    "id": "nz",
    "name": "New Zealand",
    "url": "/nz",
    "headline": "HubSpot, ClickUp and automation expertise for New Zealand",
    "summary": "OG Labs supports New Zealand businesses across Auckland, Wellington and Christchurch with the same HubSpot implementation, ClickUp setup and AI automation we deliver in Australia, with full timezone alignment and local understanding of the NZ market.",
    "sections": [
      {
        "heading": "Local expertise, regional reach",
        "items": [
          {
            "title": "HubSpot consultant NZ",
            "body": "Full HubSpot setup, migration, and optimisation for New Zealand SMBs growing their sales and marketing operations."
          },
          {
            "title": "ClickUp implementation Auckland",
            "body": "ClickUp workspace design, workflows, and team rollout for project-based businesses across the North and South Islands."
          },
          {
            "title": "CRM consultant Wellington",
            "body": "Strategic CRM advisory, vendor selection, and end-to-end implementation tailored to NZ SMB operations and budgets."
          }
        ]
      },
      {
        "heading": "Services for New Zealand businesses",
        "items": [
          {
            "title": "HubSpot implementation",
            "body": "Certified HubSpot Solutions Partner delivering CRM implementation, onboarding and optimisation for New Zealand SMBs in construction, manufacturing and professional services."
          },
          {
            "title": "CRM consulting",
            "body": "Vendor-neutral advice and implementation. We help NZ businesses choose and roll out the right CRM for their growth stage."
          },
          {
            "title": "ClickUp implementation",
            "body": "Workspace architecture, automations and training for NZ teams who need their project management to work the way they do."
          },
          {
            "title": "Advanced integrations",
            "body": "Connecting CRM, ERP, finance and project tools so your NZ operation has one clean, consistent view of your business."
          },
          {
            "title": "AI automation",
            "body": "Make and n8n workflows that cut manual work and sync your systems, built and maintained by specialists in your timezone."
          },
          {
            "title": "Process optimisation",
            "body": "Analysing and redesigning the workflows that cost NZ businesses the most time, then automating the manual steps."
          }
        ]
      }
    ],
    "faqs": [
      {
        "q": "Do you work outside Auckland and Wellington?",
        "a": "Yes, remotely across New Zealand including Christchurch, Hamilton, Tauranga and regional businesses."
      },
      {
        "q": "Is the service the same standard as your Australian operations?",
        "a": "Yes, same team, same processes, same certifications."
      },
      {
        "q": "Can you help us migrate from our current CRM?",
        "a": "Yes, including migrations from Salesforce, Pipedrive, Zoho and spreadsheets."
      },
      {
        "q": "Do you understand the NZ market?",
        "a": "Yes. We work with NZ businesses directly and understand the local context around business size, compliance and buying patterns."
      }
    ],
    "closing": {
      "title": "Partnering with NZ businesses to grow smarter",
      "body": "Book a consultation. We work remotely with teams across Aotearoa and understand local business context."
    },
    "code": "NZ"
  },
  {
    "id": "sg",
    "name": "Singapore and Southeast Asia",
    "url": "/sg",
    "headline": "Your digital transformation partner in Singapore and Southeast Asia",
    "summary": "From our Singapore hub, OG Labs helps SMBs across Southeast Asia implement HubSpot and ClickUp and automate the manual work in between. A single partner for multi-country teams, with a growing presence across Malaysia, Indonesia, the Philippines and beyond.",
    "sections": [
      {
        "heading": "Services across Singapore and SEA",
        "items": [
          {
            "title": "HubSpot consultant Singapore",
            "body": "Full-stack HubSpot implementation for Singapore-based SMBs scaling sales, marketing, and customer success across the region."
          },
          {
            "title": "CRM implementation Singapore",
            "body": "Strategic CRM selection and implementation for SG firms in construction, manufacturing, and financial services."
          },
          {
            "title": "Digital transformation APAC",
            "body": "End-to-end transformation programs combining HubSpot, ClickUp, AI workflows, and bespoke integrations for SEA businesses."
          }
        ]
      },
      {
        "heading": "Services for Southeast Asia businesses",
        "items": [
          {
            "title": "HubSpot implementation",
            "body": "Certified HubSpot Solutions Partner delivering CRM implementation, migration and optimisation for Singapore and SEA businesses, in your timezone."
          },
          {
            "title": "CRM consulting",
            "body": "Vendor-neutral CRM advice for SEA businesses navigating growth, multiple markets and diverse customer bases."
          },
          {
            "title": "ClickUp implementation",
            "body": "Workspace architecture, automations and cross-team dashboards for SEA businesses managing complex projects across multiple markets."
          },
          {
            "title": "Advanced integrations",
            "body": "Connecting CRM, ERP, finance and project tools across multi-country teams so data stays consistent regardless of which market it originates in."
          },
          {
            "title": "AI automation",
            "body": "Make and n8n automation built for the SEA context, including privacy-first options for regulated industries."
          },
          {
            "title": "Process optimisation",
            "body": "Identifying and removing the manual work that holds SEA teams back, using process redesign and automation."
          }
        ]
      }
    ],
    "faqs": [
      {
        "q": "Which countries do you cover from Singapore?",
        "a": "Singapore and the broader SEA region including Malaysia, Indonesia, the Philippines, Thailand and Vietnam."
      },
      {
        "q": "Can you support multi-country teams?",
        "a": "Yes. We build systems that work consistently across markets, accounting for local requirements including data residency and compliance."
      },
      {
        "q": "Do you offer privacy-first automation for regulated industries?",
        "a": "Yes. We use self-hosted n8n for clients who need sensitive data to remain inside their own infrastructure."
      },
      {
        "q": "Do you understand the SEA market?",
        "a": "Yes. We have worked with businesses across the region and understand the diversity of market contexts, compliance requirements and business cultures."
      }
    ],
    "closing": {
      "title": "Building digital transformation across Southeast Asia",
      "body": "Book a consultation. We work with SMBs across Singapore, Malaysia, Indonesia, Thailand, Vietnam, and the Philippines."
    },
    "code": "SG"
  }
];

// Home page FAQ, HubSpot and ClickUp tabs.
export const HOME_FAQS: { hubspot: Faq[]; clickup: Faq[] } = {
  "hubspot": [
    {
      "q": "How long does a typical HubSpot implementation take?",
      "a": "Most HubSpot implementations run 4-12 weeks. A single-hub rollout covering Sales or Marketing with standard pipelines, properties, and templates is typically 4-6 weeks. Multi-hub deployments spanning Marketing, Sales, and Service usually take 8-12 weeks. Enterprise builds with custom objects, complex lifecycle stages, and full CRM migration run 12-20 weeks in phases."
    },
    {
      "q": "What training options are available for HubSpot?",
      "a": "Training is role-based. Admins cover properties, pipelines, workflows, permissions, and custom reporting. Sales teams focus on sequences, templates, meeting links, and deal management. Marketers learn email, forms, landing pages, lists, and campaign attribution. Service teams cover tickets, SLAs, and the knowledge base. Delivered as live workshops, recorded modules, a custom playbook, and ongoing office hours."
    },
    {
      "q": "Can HubSpot replace all our current tools?",
      "a": "Many organizations successfully consolidate 5-15 tools into HubSpot, replacing CRM, marketing, sales, service, and more. During discovery, we'll assess which tools HubSpot can replace and which integrations to maintain based on your specific requirements."
    },
    {
      "q": "Do you offer post-implementation support for HubSpot?",
      "a": "Absolutely. We provide ongoing optimisation services, feature adoption assistance, workspace audits, automation development, and dedicated support channels. We're invested in your long-term success with HubSpot."
    },
    {
      "q": "Is HubSpot secure enough for enterprise use?",
      "a": "Yes. HubSpot maintains SOC 2 Type II certification, GDPR compliance, and offers enterprise security features including SSO, 2FA, advanced permissions, audit logs, data residency options, and 99.99% uptime SLA."
    },
    {
      "q": "How do you ensure successful HubSpot adoption?",
      "a": "Adoption starts with clean data and a pipeline your reps recognise. We align leadership on definitions first (lifecycle stages, deal stages, MQL criteria), pilot with one sales pod, then roll out team by team. We nominate internal HubSpot champions, insist on logging activity in HubSpot rather than spreadsheets, and track adoption with dashboards covering activity logging, pipeline hygiene, and sequence usage."
    },
    {
      "q": "What does the HubSpot project plan and milestones look like?",
      "a": "We open with discovery and a CRM architecture blueprint, then configure objects, properties, and deal pipelines; build workflows, email templates, and lifecycle automation; connect integrations; migrate and dedupe data; run UAT with a pilot team; then train and go live hub by hub. You get a milestone plan with named owners and target dates, reviewed at weekly checkpoints."
    },
    {
      "q": "Can you migrate data from our existing CRM into HubSpot?",
      "a": "We migrate from Salesforce, Pipedrive, Zoho, Dynamics, spreadsheets, and custom databases, bringing across contacts, companies, deals, activity history, notes, and attachments. The process covers data cleaning and deduplication, property mapping, a test import into a sandbox portal, validation against record counts and spot checks, then final cutover with a rollback plan."
    },
    {
      "q": "What integrations can you implement with HubSpot?",
      "a": "We can integrate HubSpot with 1,500+ applications through the HubSpot marketplace, plus custom API integrations with your proprietary systems. Common integrations include Salesforce, Shopify, QuickBooks, Slack, WordPress, and various marketing tools."
    }
  ],
  "clickup": [
    {
      "q": "How long does a typical ClickUp implementation take?",
      "a": "Most ClickUp rollouts run 3-10 weeks. A single-team workspace with standard Spaces, Lists, and views can be live in 2-4 weeks. Multi-department rollouts needing custom hierarchy design, custom fields, Automations, and Dashboards typically take 6-10 weeks. Large enterprise workspaces with complex permissions and migration from several tools run 10-16 weeks in phases."
    },
    {
      "q": "What training options are available for ClickUp?",
      "a": "Training is role-based. Admins learn workspace hierarchy, permissions, custom fields, and Automations. Team leads focus on Dashboards, Goals, and reporting. End users get hands-on sessions covering task management, the different views (List, Board, Gantt, Calendar), Docs, and time tracking. Delivered as live workshops, recorded modules, a custom internal playbook, and ongoing office hours."
    },
    {
      "q": "Can ClickUp replace all our current tools?",
      "a": "Many organizations successfully consolidate 5-15 tools into ClickUp, replacing project management, docs, goals, time tracking, chat, and more. During discovery, we'll assess which tools ClickUp can replace and which integrations to maintain based on your specific requirements."
    },
    {
      "q": "Do you offer post-implementation support for ClickUp?",
      "a": "Absolutely. We provide ongoing optimisation services, feature adoption assistance, workspace audits, automation development, and dedicated support channels. We're invested in your long-term success with ClickUp."
    },
    {
      "q": "Is ClickUp secure enough for enterprise use?",
      "a": "Yes. ClickUp maintains SOC 2 Type II certification, GDPR compliance, and offers enterprise security features including SSO, 2FA, advanced permissions, audit logs, data residency options, and 99.99% uptime SLA."
    },
    {
      "q": "How do you ensure successful ClickUp adoption?",
      "a": "Adoption hinges on keeping the workspace simple at launch. We start with a pilot team, agree naming conventions and a standard task template, then expand Space by Space. We appoint ClickUp champions per department, run weekly office hours through rollout, and track adoption in Dashboards monitoring task creation, comment activity, and view usage, retiring legacy tools only once usage is consistent."
    },
    {
      "q": "What does the ClickUp project plan and milestones look like?",
      "a": "We start with discovery and workspace architecture design, then build the hierarchy of Spaces, Folders, and Lists; configure custom fields and views; set up Automations and integrations; migrate your data; run UAT in a pilot Space; then onboard teams in phases and go live. You get a milestone plan with named owners and target dates, tracked in a shared ClickUp Space so you can follow progress live."
    },
    {
      "q": "Can you migrate data from our existing CRM into ClickUp?",
      "a": "We migrate from Asana, Monday.com, Jira, Trello, Wrike, Smartsheet, and spreadsheets, carrying across tasks, subtasks, assignees, due dates, custom fields, attachments, and comment history wherever the source API allows. The process covers field mapping, a test migration into a sandbox Space, validation against record counts, then a final cutover timed to avoid disrupting live work."
    },
    {
      "q": "What integrations can you implement with ClickUp?",
      "a": "We can integrate ClickUp with 1,000+ applications through the ClickUp marketplace, plus custom API integrations with your proprietary systems. Common integrations include Slack, Google Workspace, GitHub, Zoom, Make, and various productivity tools."
    }
  ]
};
