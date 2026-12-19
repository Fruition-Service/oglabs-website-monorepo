// Home page FAQ copy (HubSpot and ClickUp tabs). Kept out of the client component so the server can
// build the FAQPage JSON-LD from the same arrays (src/app/page.tsx).
export type QA = { q: string; a: string };

export const HUBSPOT: QA[] = [
  {
    q: "How long does a typical HubSpot implementation take?",
    a: "Most HubSpot implementations run 4-12 weeks. A single-hub rollout covering Sales or Marketing with standard pipelines, properties, and templates is typically 4-6 weeks. Multi-hub deployments spanning Marketing, Sales, and Service usually take 8-12 weeks. Enterprise builds with custom objects, complex lifecycle stages, and full CRM migration run 12-20 weeks in phases.",
  },
  {
    q: "What training options are available for HubSpot?",
    a: "Training is role-based. Admins cover properties, pipelines, workflows, permissions, and custom reporting. Sales teams focus on sequences, templates, meeting links, and deal management. Marketers learn email, forms, landing pages, lists, and campaign attribution. Service teams cover tickets, SLAs, and the knowledge base. Delivered as live workshops, recorded modules, a custom playbook, and ongoing office hours.",
  },
  {
    q: "Can HubSpot replace all our current tools?",
    a: "Many organizations successfully consolidate 5-15 tools into HubSpot, replacing CRM, marketing, sales, service, and more. During discovery, we'll assess which tools HubSpot can replace and which integrations to maintain based on your specific requirements.",
  },
  {
    q: "Do you offer post-implementation support for HubSpot?",
    a: "Absolutely. We provide ongoing optimisation services, feature adoption assistance, workspace audits, automation development, and dedicated support channels. We're invested in your long-term success with HubSpot.",
  },
  {
    q: "Is HubSpot secure enough for enterprise use?",
    a: "Yes. HubSpot maintains SOC 2 Type II certification, GDPR compliance, and offers enterprise security features including SSO, 2FA, advanced permissions, audit logs, data residency options, and 99.99% uptime SLA.",
  },
  {
    q: "How do you ensure successful HubSpot adoption?",
    a: "Adoption starts with clean data and a pipeline your reps recognise. We align leadership on definitions first (lifecycle stages, deal stages, MQL criteria), pilot with one sales pod, then roll out team by team. We nominate internal HubSpot champions, insist on logging activity in HubSpot rather than spreadsheets, and track adoption with dashboards covering activity logging, pipeline hygiene, and sequence usage.",
  },
  {
    q: "What does the HubSpot project plan and milestones look like?",
    a: "We open with discovery and a CRM architecture blueprint, then configure objects, properties, and deal pipelines; build workflows, email templates, and lifecycle automation; connect integrations; migrate and dedupe data; run UAT with a pilot team; then train and go live hub by hub. You get a milestone plan with named owners and target dates, reviewed at weekly checkpoints.",
  },
  {
    q: "Can you migrate data from our existing CRM into HubSpot?",
    a: "We migrate from Salesforce, Pipedrive, Zoho, Dynamics, spreadsheets, and custom databases, bringing across contacts, companies, deals, activity history, notes, and attachments. The process covers data cleaning and deduplication, property mapping, a test import into a sandbox portal, validation against record counts and spot checks, then final cutover with a rollback plan.",
  },
  {
    q: "What integrations can you implement with HubSpot?",
    a: "We can integrate HubSpot with 1,500+ applications through the HubSpot marketplace, plus custom API integrations with your proprietary systems. Common integrations include Salesforce, Shopify, QuickBooks, Slack, WordPress, and various marketing tools.",
  },
];

export const CLICKUP: QA[] = [
  {
    q: "How long does a typical ClickUp implementation take?",
    a: "Most ClickUp rollouts run 3-10 weeks. A single-team workspace with standard Spaces, Lists, and views can be live in 2-4 weeks. Multi-department rollouts needing custom hierarchy design, custom fields, Automations, and Dashboards typically take 6-10 weeks. Large enterprise workspaces with complex permissions and migration from several tools run 10-16 weeks in phases.",
  },
  {
    q: "What training options are available for ClickUp?",
    a: "Training is role-based. Admins learn workspace hierarchy, permissions, custom fields, and Automations. Team leads focus on Dashboards, Goals, and reporting. End users get hands-on sessions covering task management, the different views (List, Board, Gantt, Calendar), Docs, and time tracking. Delivered as live workshops, recorded modules, a custom internal playbook, and ongoing office hours.",
  },
  {
    q: "Can ClickUp replace all our current tools?",
    a: "Many organizations successfully consolidate 5-15 tools into ClickUp, replacing project management, docs, goals, time tracking, chat, and more. During discovery, we'll assess which tools ClickUp can replace and which integrations to maintain based on your specific requirements.",
  },
  {
    q: "Do you offer post-implementation support for ClickUp?",
    a: "Absolutely. We provide ongoing optimisation services, feature adoption assistance, workspace audits, automation development, and dedicated support channels. We're invested in your long-term success with ClickUp.",
  },
  {
    q: "Is ClickUp secure enough for enterprise use?",
    a: "Yes. ClickUp maintains SOC 2 Type II certification, GDPR compliance, and offers enterprise security features including SSO, 2FA, advanced permissions, audit logs, data residency options, and 99.99% uptime SLA.",
  },
  {
    q: "How do you ensure successful ClickUp adoption?",
    a: "Adoption hinges on keeping the workspace simple at launch. We start with a pilot team, agree naming conventions and a standard task template, then expand Space by Space. We appoint ClickUp champions per department, run weekly office hours through rollout, and track adoption in Dashboards monitoring task creation, comment activity, and view usage, retiring legacy tools only once usage is consistent.",
  },
  {
    q: "What does the ClickUp project plan and milestones look like?",
    a: "We start with discovery and workspace architecture design, then build the hierarchy of Spaces, Folders, and Lists; configure custom fields and views; set up Automations and integrations; migrate your data; run UAT in a pilot Space; then onboard teams in phases and go live. You get a milestone plan with named owners and target dates, tracked in a shared ClickUp Space so you can follow progress live.",
  },
  {
    q: "Can you migrate data from our existing CRM into ClickUp?",
    a: "We migrate from Asana, Monday.com, Jira, Trello, Wrike, Smartsheet, and spreadsheets, carrying across tasks, subtasks, assignees, due dates, custom fields, attachments, and comment history wherever the source API allows. The process covers field mapping, a test migration into a sandbox Space, validation against record counts, then a final cutover timed to avoid disrupting live work.",
  },
  {
    q: "What integrations can you implement with ClickUp?",
    a: "We can integrate ClickUp with 1,000+ applications through the ClickUp marketplace, plus custom API integrations with your proprietary systems. Common integrations include Slack, Google Workspace, GitHub, Zoom, Make, and various productivity tools.",
  },
];

/** The Accordion's default answer, which its "Closed" variant renders. */
