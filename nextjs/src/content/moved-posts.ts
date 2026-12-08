// Posts that live on fruitionservices.io only. Both sites are owned by the same company, so the same
// article on two domains is duplicate content. These slugs are hidden from the OG Labs blog (listing,
// sitemap, llms.txt, post pages, HubSpot and repo copies alike) and 301 to the Fruition copy.
// "introducing-og-labs-digital-transformation-partner-apac" is deliberately absent: it is about OG Labs
// and has no Fruition copy.
export const FRUITION_POST_ORIGIN = "https://www.fruitionservices.io/post";

export const MOVED_TO_FRUITION: readonly string[] = [
  "clickup-for-construction-project-management-a-setup-guide-for-australian-builders-and-contractors",
  "how-automation-aligns-sales-operations-and-finance",
  "how-hubspot-and-clickup-help-teams-work-smarter-not-harder",
  "how-should-smbs-use-hubspot-lifecycle-stages-and-lead-status-to-drive-revenue",
  "how-to-choose-the-right-hubspot-implementation-partner",
  "how-to-migrate-from-salesforce-to-hubspot-a-step-by-step-guide",
  "hubspot-marketing-contacts-best-practices-for-smbs",
  "hubspot-vs-clickup-for-apac-smbs-do-you-need-both",
  "let-ai-agents-handle-the-busywork-your-team-hates",
  "reclaiming-time-how-process-automation-frees-smb-teams",
  "why-apac-revenue-teams-are-standardising-on-hubspot",
  "why-integrated-systems-beat-disconnected-tool-stacks",
];
