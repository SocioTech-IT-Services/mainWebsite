"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import AnimatedImage from "@/components/ui/AnimatedImage";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";

export default function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      id: 0,
      preHeading: "Foundation",
      heading: "Automation",
      headingGradient: "Before the Noise.",
      pain: "Teams are distracted by the next shiny tool while core operations still rely on manual copy-pasting.",
      help: "SocioTech helps trustworthy teams see what to automate and ship integrations that last—websites, apps, custom CRM, and the glue between your tools.",
      image: "/auto-3.png",
      primaryBtn: "Start a Conversation",
      secondaryBtn: "Explore Services",
      primaryLink: "/contact",
      secondaryLink: "/services"
    },
    {
      id: 1,
      preHeading: "Workflows",
      heading: "Your Tools",
      headingGradient: "Still Aren't Talking.",
      pain: "approvals live in email, the same fields get typed into three systems, and Monday reporting is a scavenger hunt.",
      help: "we map the real handoffs, automate the repeat moves, and wire integrations so updates flow once—with trails finance and ops can trust.",
      image: "/auto-1.png",
      primaryBtn: "Get a Workflow Review",
      secondaryBtn: "See a Finance Flow Example",
      primaryLink: "/contact",
      secondaryLink: "/automation-cases"
    },
    {
      id: 2,
      preHeading: "AI Roadmap",
      heading: "Clarity",
      headingGradient: "Before the AI Budget.",
      pain: "leadership wants “AI now,” but pilots float above CRM, billing, and support reality—so nothing ships with confidence.",
      help: "we sequence plain automation first, define where AI actually earns its seat, and build the data plumbing so any assistant gets reliable inputs.",
      image: "/auto-2.png",
      primaryBtn: "Plan Your Roadmap",
      secondaryBtn: "View Dashboards",
      primaryLink: "/contact",
      secondaryLink: "/automation-cases"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 7000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const slide = slides[currentSlide];

  return (
    <section className="relative w-full min-h-[90vh] flex flex-col justify-center overflow-hidden pt-32 pb-12">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 z-0 flex items-center justify-center opacity-30 pointer-events-none">
        <div className="w-[800px] h-[800px] bg-neon-purple rounded-full blur-[150px] absolute top-[-20%] left-[-10%]" />
        <div className="w-[600px] h-[600px] bg-neon-blue rounded-full blur-[150px] absolute bottom-[-20%] right-[-10%]" />
      </div>

      <div className="container relative z-10 mx-auto px-6 max-w-7xl">
        <AnimatePresence mode="wait">
          <motion.div
            key={slide.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.7, ease: "easeInOut" }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center"
          >
            {/* Text Content */}
            <div className="text-left">
              <motion.span 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-neon-blue font-bold tracking-widest uppercase text-sm mb-6 inline-block py-1 px-3 border border-neon-blue/30 rounded-full bg-neon-blue/10"
              >
                {slide.preHeading}
              </motion.span>
              
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-8 leading-tight"
              >
                {slide.heading} <br className="hidden md:block" />
                <span className="text-gradient drop-shadow-xl">{slide.headingGradient}</span>
              </motion.h1>
              
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="text-lg md:text-xl text-gray-400 mb-10 space-y-6"
              >
                <div className="border-l-2 border-neon-purple/50 pl-5">
                  <strong className="text-white">Pain:</strong> {slide.pain}
                </div>
                <div className="border-l-2 border-neon-blue/50 pl-5">
                  <strong className="text-white">How we help:</strong> {slide.help}
                </div>
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="flex flex-col sm:flex-row items-start gap-4"
              >
                <Link href={slide.primaryLink} className="w-full sm:w-auto">
                  <motion.button 
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-neon-blue to-neon-purple text-white font-bold tracking-wide shadow-[0_0_20px_rgba(0,240,255,0.4)] hover:shadow-[0_0_30px_rgba(168,85,247,0.8)] transition-all duration-300 flex items-center justify-center gap-3 group"
                  >
                    {slide.primaryBtn}
                    <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                  </motion.button>
                </Link>
                <Link href={slide.secondaryLink} className="w-full sm:w-auto">
                  <motion.button 
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full sm:w-auto px-8 py-4 rounded-full border border-white glass-panel text-white font-semibold hover:bg-black transition-all flex items-center justify-center"
                  >
                    {slide.secondaryBtn}
                  </motion.button>
                </Link>
              </motion.div>
            </div>

            {/* Graphic / Image Side */}
            <motion.div
               initial={{ opacity: 0, x: 50, rotateY: -10 }}
               animate={{ opacity: 1, x: 0, rotateY: 0 }}
               transition={{ duration: 0.8, delay: 0.3 }}
               className="relative perspective-1000"
            >
               <AnimatedImage 
                 src={slide.id === 0 ? "/custom-auto-1.png" : slide.image} 
                 alt={slide.headingGradient}
                 fill
                 intensity="high"
                 wrapperClassName="w-full aspect-[4/3] shadow-[0_0_50px_rgba(168,85,247,0.3)]"
                 priority
               />
            </motion.div>
          </motion.div>
        </AnimatePresence>

        {/* Custom Slider Navigation */}
        <div className="mt-20 flex flex-col sm:flex-row items-center justify-between border-t border-white pt-8 gap-8">
            <div className="flex items-center gap-4">
              <button 
                onClick={() => setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1))}
                className="w-12 h-12 rounded-full glass-panel flex items-center justify-center text-white hover:bg-black transition-colors border border-white hover:border-white"
              >
                <ChevronLeft size={24} />
              </button>
              <div className="flex gap-2">
                {slides.map((s, i) => (
                  <button 
                    key={s.id}
                    onClick={() => setCurrentSlide(i)}
                    className={`h-2 rounded-full transition-all duration-500 ${currentSlide === i ? 'w-10 bg-neon-blue shadow-[0_0_10px_rgba(0,240,255,0.8)]' : 'w-2 bg-black'}`}
                    aria-label={`Go to slide ${i + 1}`}
                  />
                ))}
              </div>
              <button 
                onClick={() => setCurrentSlide((prev) => (prev + 1) % slides.length)}
                className="w-12 h-12 rounded-full glass-panel flex items-center justify-center text-white hover:bg-black transition-colors border border-white hover:border-white"
              >
                <ChevronRight size={24} />
              </button>
            </div>

            {/* Stats Overview */}
            <div className="flex items-center gap-10">
              <div>
                <div className="text-2xl font-bold text-white mb-1">8+</div>
                <div className="text-gray-400 text-sm">years in the field</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-white mb-1">360&deg;</div>
                <div className="text-gray-400 text-sm">web, apps & CRM</div>
              </div>
            </div>
        </div>
      </div>
    </section>
  );
}
