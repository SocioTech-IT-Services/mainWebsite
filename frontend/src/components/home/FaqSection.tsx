"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import Link from "next/link";
import { Plus, Minus, ArrowRight } from "lucide-react";

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: "What is SocioTech?",
      a: "SocioTech is an IT Services company specializing in designing, building, and maintaining automated workflows, web platforms, and custom apps. We map your actual business processes and connect your tools to reduce manual work and data errors."
    },
    {
      q: "How is automation different from “just using AI”?",
      a: "Automation is the structural foundation—it ensures data flows securely and consistently between systems (like your inbox, CRM, and ERP) without human copy-pasting. AI is a reasoning engine that sits on top of that data. Without reliable automation, AI tools have no clean data to work with."
    },
    {
      q: "How do we start?",
      a: "It starts with a discovery call to understand your pain points. Then, we facilitate an in-depth workshop to map your current processes. From there, we propose a phased roadmap focusing on quick wins before tackling multi-quarter complex implementations."
    },
    {
      q: "Do you integrate with our existing stack?",
      a: "Absolutely. We don't believe in ripping and replacing. We build connections between the tools you already use—whether that's HubSpot, Jira, Salesforce, QuickBooks, or custom internal software using REST APIs and webhooks."
    }
  ];

  return (
    <section className="py-24 relative z-10 w-full bg-black">
      <div className="container mx-auto px-6 lg:px-12 max-w-6xl">
        <div className="flex flex-col md:flex-row gap-16 mb-32">
          <div className="md:w-1/3">
             <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">FAQs</h2>
             <p className="text-gray-400 text-lg">
               Common questions about our process, focus, and technical capabilities.
             </p>
          </div>
          
          <div className="md:w-2/3 space-y-4">
            {faqs.map((faq, idx) => (
              <div key={idx} className="glass-panel border border-white rounded-2xl overflow-hidden">
                <button 
                  onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                  className="w-full flex items-center justify-between p-6 text-left"
                >
                  <span className="text-lg font-bold text-white">{faq.q}</span>
                  {openIndex === idx ? <Minus className="text-neon-purple shrink-0" /> : <Plus className="text-gray-400 shrink-0" />}
                </button>
                <AnimatePresence>
                  {openIndex === idx && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="px-6 pb-6 text-gray-400"
                    >
                      {faq.a}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>

        {/* Final CTA Banner */}
        <div className="relative glass-panel rounded-3xl p-10 md:p-16 border border-white overflow-hidden text-center">
            <div className="absolute inset-0 bg-gradient-to-tr from-neon-blue/10 via-black to-neon-purple/10 -z-10" />
            
            <span className="text-neon-purple font-bold tracking-wider uppercase text-sm mb-4 inline-block">
              Not Everyone Optimizes Their Ops.
            </span>
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Ready for the Next Chapter?
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-10">
              The upside goes to teams who invest in the foundation. Start with a free automation review—we will tell you what is realistic and what to defer. Open a conversation—we will reply with a clear next step and what to prepare for a discovery call.
            </p>

            <Link href="/contact">
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-5 rounded-full bg-gradient-to-r from-neon-blue to-neon-purple text-white font-bold tracking-wide shadow-[0_0_20px_rgba(0,240,255,0.4)] hover:shadow-[0_0_30px_rgba(168,85,247,0.8)] transition-all duration-300 inline-flex items-center gap-3"
              >
                Talk to SocioTech <ArrowRight size={20} />
              </motion.button>
            </Link>
        </div>
      </div>
    </section>
  );
}
