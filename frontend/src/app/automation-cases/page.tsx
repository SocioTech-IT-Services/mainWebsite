"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import Image from "next/image";

export default function AutomationCasesPage() {
  const cases = [
    {
      id: 1,
      category: "Distribution · Finance",
      title: "Invoice Draft from Vendor Email",
      visual: "Finance workspace with invoices and calculator",
      problem: "A distributor receives PDFs and body text from suppliers daily. Staff re-key data into accounting software—slow and error-prone.",
      automations: [
        "Monitor a dedicated inbox or folder; extract PO numbers, amounts, tax lines, and due dates.",
        "Match vendor to your master list; flag unknown senders for approval.",
        "Create draft invoices or purchase accruals in your ERP/accounting tool for finance review.",
        "Notify AP on Slack or email when human approval is required."
      ]
    },
    {
      id: 2,
      category: "Support · Engineering · Success",
      title: "Ticket Progress from Jira, ServiceNow, or Zendesk",
      visual: "Team collaborating with sticky notes and laptop",
      problem: "Leadership and account teams chase updates across multiple ticketing systems. Status meetings repeat the same questions.",
      automations: [
        "Sync ticket state, priority, assignee, and key milestones on a schedule or via webhooks.",
        "Publish a single view: internal dashboard, Notion/Confluence page, or CRM custom object.",
        "Escalate if a ticket sits in “waiting” too long or breaches SLA.",
        "Optional: post digest summaries to Microsoft Teams or Slack."
      ]
    },
    {
      id: 3,
      category: "Sales · Marketing",
      title: "Lead Capture with Instant Routing",
      visual: "Mobile CRM and business communication",
      problem: "Inquiries from the website, ads, and partner forms land in inboxes instead of a structured pipeline.",
      automations: [
        "Normalize submissions into your CRM with deduplication rules.",
        "Assign owners by territory, product line, or round-robin.",
        "Create tasks with due dates; remind if untouched in N hours."
      ]
    },
    {
      id: 4,
      category: "Customer success",
      title: "Client Onboarding after Contract Signature",
      visual: "Business handshake and meeting",
      problem: "After e-sign, teams manually create accounts, send welcome packs, and schedule kickoffs.",
      automations: [
        "Trigger from DocuSign / Adobe Sign / PandaDoc completion events.",
        "Generate checklist in project tool; create calendar holds; send personalized email sequences.",
        "Update CRM stage and notify implementation lead."
      ]
    },
    {
      id: 5,
      category: "Operations · HR",
      title: "Spend and Purchase Approvals",
      visual: "Documents and approval checklist on desk",
      problem: "Requests bounce over email; approvers lose context and audit trails are weak.",
      automations: [
        "Structured intake form or bot command with amount, vendor, budget code.",
        "Route to manager → finance based on thresholds; log decisions.",
        "On approval, create PO or card request in your finance stack."
      ]
    },
    {
      id: 6,
      category: "Management reporting",
      title: "Recurring KPI Packs",
      visual: "Business analytics charts on screen",
      problem: "Someone exports CSVs every Monday to rebuild the same spreadsheet.",
      automations: [
        "Pull from CRM, billing, and support APIs into a canonical model.",
        "Generate dashboard or PDF; email stakeholders on a cron.",
        "Alert when metrics cross thresholds (churn risk, backlog growth)."
      ]
    },
    {
      id: 7,
      category: "Retail · Wholesale",
      title: "Inventory and Reorder Signals",
      visual: "Warehouse shelves and logistics",
      problem: "Stock levels live in one system while purchasing works from spreadsheets.",
      automations: [
        "Sync SKU levels nightly or in near real time.",
        "When below threshold, draft PO or notify buyer with suggested quantity.",
        "Attach last vendor and price history for faster decisions."
      ]
    },
    {
      id: 8,
      category: "Legal · Sales",
      title: "Contract Renewal Tracking",
      visual: "Professional reviewing documents",
      problem: "Renewals sneak up; discounts and price steps are missed.",
      automations: [
        "Central contract repository with end dates and notice periods.",
        "90/60/30-day tasks to CSM and legal; prep renewal quotes in CRM."
      ]
    },
    {
      id: 9,
      category: "HR",
      title: "Time-Off and Access Requests",
      visual: "Team meeting in modern office",
      problem: "Employees email managers; HR manually updates HRIS and calendars.",
      automations: [
        "Self-serve form checks balance and policy rules.",
        "Manager approval updates HRIS and blocks calendar automatically."
      ]
    },
    {
      id: 10,
      category: "Document ops",
      title: "File Intake and Naming",
      visual: "Organized files and folders on desk",
      problem: "Shared drives fill with “final_v2_really_final” chaos.",
      automations: [
        "Watch folders or upload forms; rename with client/project/date schema.",
        "Apply metadata for search; optional virus scan and retention tags."
      ]
    }
  ];

  return (
    <div className="pt-24 pb-32 min-h-screen relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-neon-purple/10 rounded-full blur-[120px] -z-10" />
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-neon-blue/10 rounded-full blur-[120px] -z-10" />

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-6 tracking-tight">
            Automation <span className="text-gradient">Cases</span>
          </h1>
          <p className="text-gray-400 text-lg md:text-xl leading-relaxed">
            Representative scenarios we design and build—each paired with a stock visual you can replace with your own diagrams or screenshots.
          </p>
        </motion.div>

        <div className="flex flex-col gap-16 md:gap-32">
          {cases.map((scenario, index) => (
            <motion.div 
              key={scenario.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className={`flex flex-col md:flex-row gap-8 lg:gap-16 items-center ${index % 2 !== 0 ? "md:flex-row-reverse" : ""}`}
            >
              {/* Visual Placeholder */}
              <div className="w-full md:w-1/2 aspect-video glass-panel rounded-3xl overflow-hidden flex items-center justify-center p-8 group relative max-w-xl mx-auto md:max-w-none">
                <div className="absolute inset-0 bg-gradient-to-br from-neon-blue/5 to-neon-purple/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 pointer-events-none" />
                <Image 
                  src={`/auto-${scenario.id <= 6 ? scenario.id : (scenario.id % 6) + 1}.png`}
                  alt={scenario.visual}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Content */}
              <div className="w-full md:w-1/2 flex flex-col max-w-xl mx-auto md:max-w-none">
                <div className="mb-6">
                  <span className="text-neon-blue text-sm font-bold tracking-wider uppercase mb-2 block">
                    {scenario.category}
                  </span>
                  <h2 className="text-3xl font-bold text-white mb-4">
                    {scenario.title}
                  </h2>
                  <p className="text-gray-400 text-lg leading-relaxed border-l-2 border-neon-purple/30 pl-4 py-1 italic">
                    &quot;{scenario.problem}&quot;
                  </p>
                </div>

                <div className="glass-panel p-6 rounded-2xl bg-black/[0.02]">
                  <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
                    What we automate:
                  </h3>
                  <ul className="space-y-3">
                    {scenario.automations.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-gray-300">
                        <CheckCircle2 className="text-neon-blue mt-1 shrink-0" size={18} />
                        <span className="leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
