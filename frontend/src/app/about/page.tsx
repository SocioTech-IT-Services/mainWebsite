"use client";

import { motion } from "framer-motion";

export default function AboutPage() {
  return (
    <div className="pt-12 pb-24 min-h-screen relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-neon-purple rounded-full blur-[180px] opacity-20 -z-10" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-neon-blue rounded-full blur-[180px] opacity-20 -z-10" />

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto text-center mb-16"
        >
          <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">Our <span className="text-gradient">Story</span></h1>
          <p className="text-gray-400 text-lg md:text-xl leading-relaxed">
            Sociotech emerged from a singular vision: to bridge the gap between bleeding-edge artificial intelligence and genuine human-centric social impact. We believe technology should elevate, empower, and transform.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-20">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="glass-panel p-10 rounded-3xl"
          >
            <h2 className="text-3xl font-bold mb-4 text-white">The Vision</h2>
            <p className="text-gray-400 leading-relaxed">
              We envision a world where complex backend infrastructure and AI models operate seamlessly in the background, allowing humans to focus entirely on creativity and connection.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="glass-panel p-10 rounded-3xl"
          >
            <h2 className="text-3xl font-bold mb-4 text-white">Our Mission</h2>
            <p className="text-gray-400 leading-relaxed">
              To construct the most robust, secure, and intuitive digital platforms for modern enterprises. By employing strict dark modes, high-performance engines, and minimalist design, we put the user back in control.
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
