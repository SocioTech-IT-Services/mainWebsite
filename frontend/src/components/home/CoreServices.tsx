"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Settings, Layout, Smartphone, Database, Server, Users, BarChart3, BookOpen } from "lucide-react";

export default function CoreServices() {
  const coreServices = [
    {
      title: "Automation & Consultation",
      desc: "Email-to-invoice, approvals, SLA alerts, and reporting pipelines—mapped, built, and monitored.",
      icon: <Settings size={32} />,
      link: "/services" // Generic link to services for now
    },
    {
      title: "Websites That Convert",
      desc: "Fast, polished experiences with forms wired to your CRM.",
      icon: <Layout size={32} />,
      link: "/services"
    },
    {
      title: "Mobile & Web Apps",
      desc: "Applications shaped around how you actually work.",
      icon: <Smartphone size={32} />,
      link: "/services"
    },
    {
      title: "Custom CRM",
      desc: "One timeline for sales and support—not five inboxes.",
      icon: <Database size={32} />,
      link: "/services"
    }
  ];

  const alsoHowWeWork = [
    {
      title: "APIs, Webhooks & Middleware",
      desc: "Connect SaaS and legacy systems with secure REST APIs, queues, and event-driven flows.",
      icon: <Server size={24} />,
      linkText: "Discuss Integrations"
    },
    {
      title: "Discovery Workshops",
      desc: "Facilitated sessions to capture as-is processes, pain points, and ROI—before we write logic.",
      icon: <Users size={24} />,
      linkText: "Book a Session"
    },
    {
      title: "Data & Reporting Pipelines",
      desc: "Consolidate CRM, billing, and support metrics into dashboards or scheduled reports leadership can rely on.",
      icon: <BarChart3 size={24} />,
      linkText: "See an Example"
    },
    {
      title: "Training & Handover",
      desc: "Documentation, walkthroughs, and knowledge transfer so your admins can own day-two changes with confidence.",
      icon: <BookOpen size={24} />,
      linkText: "Plan Handover"
    }
  ];

  return (
    <section className="py-24 bg-black">
      <div className="container mx-auto px-6 lg:px-12 max-w-6xl">
        <div className="mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-10 text-white text-center"
          >
            Core Services
          </motion.h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {coreServices.map((service, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="glass-panel p-8 rounded-2xl border border-white hover:border-white transition-all group"
              >
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-neon-blue/20 to-neon-purple/20 flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">{service.title}</h3>
                <p className="text-gray-400 text-lg mb-6 leading-relaxed">{service.desc}</p>
                <Link href={service.link} className="inline-flex items-center gap-2 text-neon-blue font-semibold hover:text-white transition-colors group-hover:gap-3">
                  Know More <ArrowRight size={18} />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>

        <div>
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold mb-10 text-white text-center"
          >
            Also Part of How We Work
          </motion.h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {alsoHowWeWork.map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="glass-panel p-6 rounded-2xl flex flex-col h-full bg-gradient-to-b from-white/[0.02] to-transparent border border-white"
              >
                <div className="text-neon-purple mb-4">{item.icon}</div>
                <h3 className="text-lg font-bold text-white mb-3">{item.title}</h3>
                <p className="text-gray-400 text-sm mb-6 flex-grow">{item.desc}</p>
                <Link href="/contact" className="inline-flex items-center gap-2 text-neon-blue/80 text-sm font-semibold hover:text-neon-blue transition-colors">
                  {item.linkText} <ArrowRight size={14} />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
