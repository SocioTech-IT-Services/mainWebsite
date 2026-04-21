"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Image as ImageIcon } from "lucide-react";
import Image from "next/image";

export default function AboutPage() {
  return (
    <div className="pt-24 pb-12 min-h-screen relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-neon-purple rounded-full blur-[180px] opacity-20 -z-10" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-neon-blue rounded-full blur-[180px] opacity-20 -z-10" />

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        
        {/* HERO SECTION */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto text-center mb-20"
        >
          <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">About <span className="text-gradient">SocioTech</span></h1>
          <p className="text-gray-400 text-lg md:text-2xl leading-relaxed">
            We help businesses replace fragile manual work with dependable automation—then layer tools like AI where they actually add value.
          </p>
        </motion.div>

        {/* VISUAL PLACEHOLDER */}
        <motion.div
           initial={{ opacity: 0, scale: 0.95 }}
           animate={{ opacity: 1, scale: 1 }}
           transition={{ duration: 0.8, delay: 0.2 }}
           className="w-full max-w-5xl mx-auto aspect-[21/9] glass-panel rounded-3xl overflow-hidden flex items-center justify-center relative mb-24 group border border-white bg-black"
        >
            <div className="absolute inset-0 bg-gradient-to-br from-neon-blue/10 to-neon-purple/10 opacity-50 group-hover:opacity-100 transition-opacity duration-500 z-10 pointer-events-none" />
            <Image 
              src="/about-team.png" 
              alt="Diverse team collaborating in a bright modern workspace"
              fill
              className="object-cover"
              priority
            />
        </motion.div>

        {/* THE STORY STARTS WITH TRUST */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-32 max-w-6xl mx-auto items-center">
            <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
            >
                <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">The Story Starts <br/><span className="text-neon-purple">With Trust.</span></h2>
                <p className="text-gray-400 text-lg leading-relaxed mb-8">
                    Teams invite us into how work really happens—not only how the org chart says it should. That honesty is how we ship automation that survives Monday morning.
                </p>
                <Link href="/contact" className="inline-flex items-center gap-2 text-neon-blue font-semibold hover:text-white transition-colors group">
                    Start a Conversation <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </Link>
            </motion.div>

            {/* METRICS */}
            <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="grid grid-cols-1 sm:grid-cols-2 gap-6"
            >
                <div className="glass-panel p-8 rounded-3xl flex flex-col justify-center">
                    <span className="text-4xl font-bold text-white mb-2">~8</span>
                    <span className="text-gray-400 font-medium">years in the industry</span>
                </div>
                <div className="glass-panel p-8 rounded-3xl flex flex-col justify-center bg-gradient-to-br from-neon-blue/10 to-transparent">
                    <span className="text-4xl font-bold text-white mb-2">360°</span>
                    <span className="text-gray-400 font-medium">web, apps, CRM & integrations</span>
                </div>
                <div className="glass-panel p-8 rounded-3xl flex flex-col justify-center sm:col-span-2 bg-gradient-to-r from-neon-purple/10 to-transparent pt-10 pb-10">
                    <span className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-purple mb-2">First</span>
                    <span className="text-gray-400 font-medium text-lg">automation, then AI</span>
                </div>
            </motion.div>
        </div>

        {/* OUR STORY & WHAT WE BELIEVE */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-32 max-w-6xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">Our Story</h2>
            <p className="text-gray-400 text-lg leading-relaxed mb-6">
              SocioTech IT Services works with teams that know &quot;something should be automated&quot; but lack the time to design it properly. We sit with stakeholders, document how work really flows, and build integrations and apps that match reality—not slide decks.
            </p>
            <p className="text-gray-400 text-lg leading-relaxed">
              Everyone has heard of AI. Fewer teams have nailed the step before AI: reliable data capture, consistent routing between systems, and alerts when humans must intervene. That is where we focus first, so any smart tooling you add later sits on solid ground.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="glass-panel p-8 md:p-12 rounded-3xl"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">What We Believe</h2>
            <p className="text-gray-400 leading-relaxed text-lg mb-6">
              Automation is not &quot;nice to have&quot; for growing companies. It reduces errors, speeds up cash flow, and keeps customers from waiting on internal handoffs. We prioritize quick wins that prove ROI, then expand to deeper workflows.
            </p>
            <p className="text-gray-400 leading-relaxed text-lg">
              Your CRM should fit your process. Whether you need a tailored setup on a major platform or a lightweight custom CRM, we connect it to websites, support tools, and finance so everyone sees the same customer story.
            </p>
          </motion.div>
        </div>

        {/* HOW WE WORK WITH YOU & AUTOMATIONS CTA */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-6xl mx-auto items-center mb-16">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="glass-panel p-8 md:p-12 rounded-3xl relative"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">How We Work With You</h2>
            <p className="text-gray-400 leading-relaxed text-lg mb-6">
              Typical engagements start with a short discovery call, followed by a structured review of tools and pain points. We propose a phased plan—often mixing website or app work with automation—and deliver in iterations you can use immediately.
            </p>
            <p className="text-gray-400 leading-relaxed text-lg">
              Ready to talk? Reach out on our contact page and we&apos;ll respond with next steps.
            </p>
          </motion.div>

          <motion.div
             initial={{ opacity: 0, x: 50 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.8, delay: 0.2 }}
             className="flex flex-col items-start p-8 relative"
          >
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">See Example Automations</h2>
              <p className="text-gray-400 leading-relaxed text-lg mb-10">
                  Real-world scenarios from distributors, SaaS, and service teams—with visuals you can replace anytime.
              </p>
              
              <Link href="/automation-cases" className="w-full sm:w-auto">
                 <motion.button
                   whileHover={{ scale: 1.05 }}
                   whileTap={{ scale: 0.95 }}
                   className="w-full sm:w-auto px-8 py-5 rounded-full bg-gradient-to-r from-neon-blue to-neon-purple text-white font-bold tracking-wide shadow-[0_0_20px_rgba(0,240,255,0.4)] hover:shadow-[0_0_30px_rgba(168,85,247,0.8)] transition-all duration-300 flex items-center justify-center gap-3 group"
                 >
                    VIEW AUTOMATION CASES <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                 </motion.button>
              </Link>
          </motion.div>
        </div>

      </div>
    </div>
  );
}
