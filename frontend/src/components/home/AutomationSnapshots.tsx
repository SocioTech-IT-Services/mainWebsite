"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import AnimatedImage from "@/components/ui/AnimatedImage";
import { ArrowRight } from "lucide-react";

export default function AutomationSnapshots() {
  const snapshots = [
    {
      id: 1,
      title: "Vendor Email → Draft Invoice",
      desc: "For distributors: parse supplier messages and open ready-to-review invoices in your ERP.",
      image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 2,
      title: "Tickets in One Pane",
      desc: "Jira, ServiceNow, or Zendesk status—surfaced in Slack, CRM, or a live dashboard.",
      image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 3,
      title: "Lead Routing & Follow-Up",
      desc: "Forms and ads land in CRM with owners, SLAs, and tasks—no spreadsheet middleman.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 4,
      title: "Onboarding After E-Sign",
      desc: "When a contract completes, trigger checklists, CRM stages, calendar holds, and welcome sequences automatically.",
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 5,
      title: "Spend & Purchase Approvals",
      desc: "Structured requests, threshold routing to finance, and an audit trail instead of email chains.",
      image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 6,
      title: "Recurring KPI Packs",
      desc: "Pull CRM, billing, and support data into one scheduled report or dashboard—no Monday CSV ritual.",
      image: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 7,
      title: "Inventory & Reorder Signals",
      desc: "Sync stock levels and notify buyers or draft POs when SKUs cross your thresholds.",
      image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 8,
      title: "Contract Renewal Tracking",
      desc: "Central renewals with 90/60/30-day tasks for CSM and legal—fewer surprise expiries.",
      image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=800&q=80",
    }
  ];

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute right-0 top-1/4 w-[600px] h-[600px] bg-neon-purple/10 rounded-full blur-[150px] -z-10" />
      
      <div className="container mx-auto px-6 lg:px-12 max-w-7xl">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">Automation Snapshots</h2>
          <p className="text-gray-400 text-lg leading-relaxed">
            Concrete flows we build across finance, support, sales, operations, and reporting—from inbox to ERP and back. Each card links to a full write-up on our Automation Cases page.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {snapshots.map((snap, idx) => (
            <motion.div 
              key={snap.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              className="glass-panel p-6 rounded-2xl flex flex-col group hover:-translate-y-1 transition-all border border-white hover:border-white"
            >
              <AnimatedImage 
                 src={snap.image} 
                 alt={snap.title}
                 fill
                 intensity="low"
                 wrapperClassName="w-full aspect-video mb-6 rounded-xl border border-white/10"
              />
              <h3 className="text-lg font-bold text-white mb-2">{snap.title}</h3>
              <p className="text-gray-400 text-sm mb-6 flex-grow">{snap.desc}</p>
              <Link href="/automation-cases" className="inline-flex items-center gap-2 text-neon-blue font-semibold hover:text-white transition-colors group-hover:gap-3 text-sm">
                Read the Case <ArrowRight size={16} />
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="glass-panel p-8 md:p-12 rounded-3xl border border-white flex flex-col md:flex-row items-center justify-between gap-8 bg-gradient-to-r from-neon-blue/5 to-neon-purple/5">
           <div>
             <h3 className="text-2xl font-bold text-white mb-2">See the Full Library</h3>
             <p className="text-gray-400">Time-off workflows, file naming, and more examples—with space for your future screenshots.</p>
           </div>
           <Link href="/automation-cases" className="shrink-0">
              <button className="px-8 py-4 rounded-full bg-gradient-to-r from-neon-blue to-neon-purple text-white font-bold tracking-wide shadow-[0_0_20px_rgba(0,240,255,0.4)] hover:shadow-[0_0_30px_rgba(168,85,247,0.8)] hover:scale-105 active:scale-95 transition-all duration-300">
                View All Automation Cases
              </button>
           </Link>
        </div>
      </div>
    </section>
  );
}
