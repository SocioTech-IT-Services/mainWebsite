"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Phone, Loader2, Send } from "lucide-react";

export default function ContactPage() {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus("idle");

    try {
      const res = await fetch("http://localhost:5000/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) throw new Error();
      
      setStatus("success");
      setFormData({ name: "", email: "", message: "" });
    } catch {
      setStatus("error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-12 pb-24 min-h-screen">
      <div className="container mx-auto px-6 lg:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-6 tracking-tight">Get in <span className="text-gradient">Touch</span></h1>
          <p className="text-gray-400 text-lg">
            Ready to transform your technical infrastructure? Reach out to our team of engineers and architects today.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start max-w-6xl mx-auto">
          {/* Contact Info */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-col gap-8"
          >
            <div className="glass-panel p-8 rounded-3xl flex items-start gap-6 group">
              <div className="p-4 bg-white/5 rounded-2xl group-hover:bg-neon-blue/20 transition-colors">
                <Mail className="text-neon-blue" size={32} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-2">Email Us</h3>
                <p className="text-gray-400 mb-1">Our friendly team is here to help.</p>
                <a href="mailto:info@sociotechservices.com" className="text-neon-blue hover:underline">info@sociotechservices.com</a>
              </div>
            </div>

            <div className="glass-panel p-8 rounded-3xl flex items-start gap-6 group">
              <div className="p-4 bg-white/5 rounded-2xl group-hover:bg-neon-purple/20 transition-colors">
                <MapPin className="text-neon-purple" size={32} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-2">Office</h3>
                <p className="text-gray-400 mb-1">Come say hello at our HQ.</p>
                <p className="text-white">Bangalore<br />India</p>
              </div>
            </div>

            <div className="glass-panel p-8 rounded-3xl flex items-start gap-6 group">
              <div className="p-4 bg-white/5 rounded-2xl group-hover:bg-neon-blue/20 transition-colors">
                <Phone className="text-neon-blue" size={32} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-2">Phone</h3>
                <p className="text-gray-400 mb-1">Mon-Fri from 8am to 5pm.</p>
                <p className="text-white">+1(805) 669-0905</p>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="glass-panel p-8 md:p-10 rounded-3xl"
          >
            <h2 className="text-2xl font-bold text-white mb-6">Send a Message</h2>
            
            {status === "success" && (
              <div className="mb-6 p-4 rounded bg-green-500/10 border border-green-500/50 text-green-400 text-sm">
                Message sent successfully! We will get back to you shortly.
              </div>
            )}
            
            {status === "error" && (
              <div className="mb-6 p-4 rounded bg-red-500/10 border border-red-500/50 text-red-500 text-sm">
                Failed to send message. Please try again later.
              </div>
            )}

            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div>
                <label className="text-sm text-gray-400 mb-1 block">Your Name</label>
                <input 
                  type="text" 
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full bg-black/50 border border-border-glass rounded-lg px-4 py-3 text-white focus:outline-none focus:border-neon-blue transition-colors"
                  placeholder="Jane Smith"
                />
              </div>

              <div>
                <label className="text-sm text-gray-400 mb-1 block">Email Address</label>
                <input 
                  type="email" 
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full bg-black/50 border border-border-glass rounded-lg px-4 py-3 text-white focus:outline-none focus:border-neon-blue transition-colors"
                  placeholder="jane@example.com"
                />
              </div>

              <div>
                <label className="text-sm text-gray-400 mb-1 block">Message</label>
                <textarea 
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full bg-black/50 border border-border-glass rounded-lg px-4 py-3 text-white focus:outline-none focus:border-neon-blue transition-colors resize-none"
                  placeholder="How can we help you?"
                />
              </div>

              <button 
                type="submit" 
                disabled={loading}
                className="mt-2 w-full bg-white text-black font-semibold rounded-lg py-4 hover:bg-gray-200 transition-colors flex justify-center items-center gap-2"
              >
                {loading ? <Loader2 className="animate-spin text-black" size={20} /> : (
                  <>
                    Send Message <Send size={18} />
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
