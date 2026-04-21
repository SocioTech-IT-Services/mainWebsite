"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function EfficiencySlider() {
  const [slide, setSlide] = useState(0); // 0: Manual, 1: AI/Roadmap

  const content = [
    {
      title: "Manual load",
      subtitle: "Too much of your week still lives in inboxes and spreadsheets",
      desc: "Re-keying data between systems, chasing approvals in email threads, and rebuilding the same report every Monday is not a people problem—it is a workflow design problem. We help you see what should be automated first, then wire the integrations so updates flow once, to the right place, with an audit trail finance and ops can trust.",
      image: "/auto-5.png", // Reuse one of the generated images
      alt: "Desk covered with documents, laptop, and calculator suggesting heavy manual admin work"
    },
    {
      title: "Foundation Workflows & AI roadmap",
      subtitle: "A Reflection of Efficiency.",
      desc: "AI gets the headlines; automation is the step before—clean handoffs, fewer spreadsheets, and data that arrives where decisions are made. That is the baseline we build with you. We help you prioritize, automate, and choose tools (including AI) that fit how you actually operate.",
      image: "/auto-6.png", // Reuse another generated image
      alt: "Clean organized digital workflow"
    }
  ];

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6 lg:px-12 max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">The Mess Behind &quot;We&apos;ll Fix It Later&quot;</h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Two patterns we see in growing teams: work that never should have been manual, and pressure to &quot;do AI&quot; without a grounded plan. Use the arrows to flip between them.
          </p>
        </div>

        <div className="relative glass-panel rounded-3xl p-6 md:p-10 border border-white">
          <div className="flex justify-between items-center mb-8">
             <button 
               onClick={() => setSlide(0)} 
               className={`flex items-center gap-2 font-bold flex-1 justify-center pb-4 border-b-2 transition-colors ${slide === 0 ? 'border-neon-purple text-neon-purple' : 'border-white text-gray-500 hover:text-gray-300'}`}
             >
               <ChevronLeft size={20} />
               Manual work
             </button>
             <button 
               onClick={() => setSlide(1)} 
               className={`flex items-center gap-2 font-bold flex-1 justify-center pb-4 border-b-2 transition-colors ${slide === 1 ? 'border-neon-blue text-neon-blue' : 'border-white text-gray-500 hover:text-gray-300'}`}
             >
               AI & roadmap
               <ChevronRight size={20} />
             </button>
          </div>

          <div className="relative min-h-[450px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={slide}
                initial={{ opacity: 0, x: slide === 0 ? -50 : 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: slide === 0 ? 50 : -50 }}
                transition={{ duration: 0.5 }}
                className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center absolute inset-0"
              >
                <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
                   <div className="absolute inset-0 bg-gradient-to-br from-neon-blue/20 to-neon-purple/20 z-10 opacity-50 mix-blend-overlay" />
                   <Image 
                     src={content[slide].image}
                     alt={content[slide].alt}
                     fill
                     className="object-cover"
                   />
                </div>
                <div className="flex flex-col">
                  <span className={`text-sm font-bold tracking-wider uppercase mb-3 ${slide === 0 ? 'text-neon-purple' : 'text-neon-blue'}`}>
                    {content[slide].title}
                  </span>
                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-6">
                    {content[slide].subtitle}
                  </h3>
                  <p className="text-gray-400 text-lg leading-relaxed">
                    {content[slide].desc}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
