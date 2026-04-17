"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BrainCircuit, DatabaseZap, Workflow, ServerCog } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function ServicesPage() {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray(".service-item");
      cards.forEach((card, i) => {
        gsap.from(card as Element, {
          scrollTrigger: {
            trigger: card as Element,
            start: "top 85%",
          },
          x: i % 2 === 0 ? -100 : 100,
          opacity: 0,
          duration: 1,
          ease: "power3.out",
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const services = [
    {
      title: "Generative AI Integration",
      desc: "Implement custom LLMs and diffusion models into your existing workflows to 10x your team's productivity and creativity.",
      icon: <BrainCircuit size={48} className="text-neon-purple" />
    },
    {
      title: "Real-Time Data Pipelines",
      desc: "Build robust, scalable architectures for streaming data, predictive analytics, and business intelligence dashboards.",
      icon: <DatabaseZap size={48} className="text-neon-blue" />
    },
    {
      title: "Automated Workflows",
      desc: "Connect disconnected systems using advanced integrations, bots, and RPA solutions to limit human error.",
      icon: <Workflow size={48} className="text-neon-purple" />
    },
    {
      title: "Cloud Native Infrastructure",
      desc: "Deploy highly available, containerized, and serverless applications that scale effortlessly under immense load.",
      icon: <ServerCog size={48} className="text-neon-blue" />
    }
  ];

  return (
    <div className="pt-12 pb-24 min-h-screen" ref={containerRef}>
      <div className="container mx-auto px-6 lg:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-6 tracking-tight">Our <span className="text-gradient">Services</span></h1>
          <p className="text-gray-400 text-lg">
            We deliver state-of-the-art technological pipelines designed for visionary companies that want to build the future.
          </p>
        </motion.div>

        <div className="flex flex-col gap-12">
          {services.map((service, idx) => (
            <div 
              key={idx} 
              className={`service-item flex flex-col md:flex-row items-center gap-8 md:gap-16 p-8 md:p-12 glass-panel rounded-3xl ${
                idx % 2 !== 0 ? "md:flex-row-reverse" : ""
              }`}
            >
              <div className="w-full md:w-1/3 flex justify-center">
                <div className="p-8 bg-white/5 rounded-full shadow-[0_0_50px_rgba(147,51,234,0.15)] group-hover:shadow-[0_0_80px_rgba(147,51,234,0.3)] transition-all">
                  {service.icon}
                </div>
              </div>
              <div className="w-full md:w-2/3 text-center md:text-left">
                <h2 className="text-3xl font-bold mb-4 text-white">{service.title}</h2>
                <p className="text-gray-400 text-lg leading-relaxed">{service.desc}</p>
                <button className="mt-8 px-6 py-3 border border-border-glass rounded-full text-white hover:bg-white/10 transition-colors">
                  Learn more
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
