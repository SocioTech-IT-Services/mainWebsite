"use client";

import { motion } from "framer-motion";

export default function IntegrationStack() {
  const platforms = [
    "Slack", "Microsoft Teams", "Jira", "ServiceNow", "Zendesk", 
    "Salesforce", "HubSpot", "Zoho", "Google Workspace", 
    "Microsoft 365", "QuickBooks", "REST & webhooks", 
    "Power Automate", "Make / Zapier"
  ];

  return (
    <section className="py-24 relative z-10 w-full overflow-hidden">
      <div className="absolute top-1/2 left-0 w-full h-[500px] bg-neon-purple/5 -skew-y-3 -z-10" />
      
      <div className="container mx-auto px-6 lg:px-12 max-w-6xl">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:w-1/2"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">Do More With Your Stack</h2>
            <p className="text-gray-400 text-lg leading-relaxed mb-6">
              We do not rip and replace your tools—we connect them, automate between them, and build what is missing (sites, apps, CRM). One partner across discovery, build, and steady-state improvements.
            </p>
            <p className="text-gray-400 text-lg leading-relaxed mb-10">
              Whether you run on Jira or ServiceNow, HubSpot or Zoho, QuickBooks or a custom ERP, we design flows that match how your teams actually work—not how the software defaults say you should.
            </p>

            <div className="space-y-8">
              <div className="border-l-2 border-neon-blue pl-6 py-1">
                <h3 className="text-xl font-bold text-white mb-2">Fewer Handoffs, Fewer Errors</h3>
                <p className="text-gray-400">We map who touches what, then automate the boring moves—so data lands in the right system once, with audit trails your finance and ops teams can trust.</p>
              </div>
              <div className="border-l-2 border-neon-purple pl-6 py-1">
                <h3 className="text-xl font-bold text-white mb-2">Phased Roadmaps, Quick Wins First</h3>
                <p className="text-gray-400">We prioritize high-impact, low-risk automations before multi-system overhauls. You see value in weeks, not only in multi-quarter projects.</p>
              </div>
              <div className="border-l-2 border-neon-blue pl-6 py-1">
                <h3 className="text-xl font-bold text-white mb-2">Build + Maintain</h3>
                <p className="text-gray-400">Beyond launch, we can monitor integrations, adjust when vendors change APIs, and extend flows as you add SKUs, regions, or product lines.</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:w-1/2 w-full"
          >
            <div className="glass-panel p-8 md:p-12 rounded-3xl border border-white">
              <h3 className="text-xl font-bold text-white mb-8 text-center border-b border-white pb-4">Typical integrations & platforms</h3>
              <div className="flex flex-wrap justify-center gap-4">
                {platforms.map((platform, idx) => (
                  <span 
                    key={idx} 
                    className="px-5 py-3 rounded-full bg-black border border-white text-gray-300 font-medium hover:border-neon-purple hover:text-white transition-colors cursor-default"
                  >
                    {platform}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
