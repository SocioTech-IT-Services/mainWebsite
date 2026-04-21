"use client";

import { motion } from "framer-motion";
import Image, { ImageProps } from "next/image";

interface AnimatedImageProps extends ImageProps {
  wrapperClassName?: string;
  imageClassName?: string;
  disableFloat?: boolean;
  intensity?: "low" | "medium" | "high";
}

export default function AnimatedImage({ 
  wrapperClassName = "", 
  imageClassName = "", 
  disableFloat = false,
  intensity = "medium",
  ...props 
}: AnimatedImageProps) {

  const floatValue = intensity === "high" ? -20 : intensity === "low" ? -5 : -12;
  const floatDuration = intensity === "high" ? 4 : intensity === "low" ? 7 : 5;
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className={`relative w-full h-full rounded-3xl overflow-hidden glass-panel border border-white/10 group ${wrapperClassName}`}
    >
      <motion.div
        animate={disableFloat ? {} : { y: [0, floatValue, 0] }}
        transition={{ duration: floatDuration, repeat: Infinity, ease: "easeInOut" }}
        className="w-full h-full absolute inset-0"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-neon-blue/0 to-neon-purple/0 group-hover:from-neon-blue/20 group-hover:to-neon-purple/20 transition-colors duration-700 z-10 pointer-events-none" />
        <Image 
          {...props} 
          className={`object-cover w-full h-full transform group-hover:scale-110 transition-transform duration-700 ${imageClassName}`}
        />
      </motion.div>
    </motion.div>
  );
}
