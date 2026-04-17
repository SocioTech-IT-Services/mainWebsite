"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, Cpu, Network, Shield, Zap } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const heroRef = useRef(null);
  const textRef = useRef(null);
  const featuresRef = useRef(null);

  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);

  useEffect(() => {
    // GSAP Scroll Animation for Features
    const ctx = gsap.context(() => {
      gsap.from(".feature-card", {
        scrollTrigger: {
          trigger: featuresRef.current,
          start: "top 80%",
        },
        y: 100,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "power3.out",
      });
    }, featuresRef);

    return () => ctx.revert();
  }, []);

  const features = [
    { icon: <Cpu size={32} />, title: "AI Solutions", desc: "Next-gen neural networks tailored for automation." },
    { icon: <Network size={32} />, title: "Data Platforms", desc: "Real-time analytics and predictive modeling." },
    { icon: <Shield size={32} />, title: "Secured Systems", desc: "Enterprise-grade encryption and privacy controls." },
    { icon: <Zap size={32} />, title: "Smart Automation", desc: "Effortless workflows with high-end robotics." },
  ];

  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      {/* Hero Section */}
      <section ref={heroRef} className="relative w-full h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Animated Background Elements */}
        <motion.div 
          style={{ y }}
          className="absolute inset-0 z-0 flex items-center justify-center opacity-30"
        >
          <div className="w-[800px] h-[800px] bg-neon-purple rounded-full blur-[150px] absolute top-[-20%] left-[-10%]" />
          <div className="w-[600px] h-[600px] bg-neon-blue rounded-full blur-[150px] absolute bottom-[-20%] right-[-10%]" />
        </motion.div>

        <div className="container relative z-10 mx-auto px-6 text-center" ref={textRef}>
          <motion.h1 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="text-5xl md:text-7xl font-bold tracking-tight mb-6"
          >
            Where Technology <br className="hidden md:block" />
            <span className="text-gradient">Meets Social Impact</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
            className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10"
          >
            Empowering the future with deep-tech AI, digital transformation, and smart ecosystems designed for humans.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link href="/services">
              <button className="px-8 py-4 rounded-full bg-white text-black font-semibold hover:bg-gray-200 transition-all flex items-center gap-2 group">
                Explore Services
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </Link>
            <Link href="/auth">
              <button className="px-8 py-4 rounded-full glass-panel text-white font-semibold hover:bg-white/10 transition-all">
                Get Started
              </button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section ref={featuresRef} className="w-full py-24 bg-black relative z-10">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="mb-16 text-center md:text-left">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Core Competencies</h2>
            <p className="text-gray-400 max-w-xl">High-performance platforms driving operational excellence and true digital transformation.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, idx) => (
              <div 
                key={idx} 
                className="feature-card glass-panel p-8 rounded-2xl hover:-translate-y-2 transition-transform duration-300 group cursor-pointer"
              >
                <div className="w-14 h-14 rounded-lg bg-white/5 flex items-center justify-center mb-6 group-hover:bg-neon-purple/20 group-hover:text-neon-purple transition-colors text-white">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold mb-3 text-white">{feature.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
