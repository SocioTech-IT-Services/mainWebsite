"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, Calendar, Loader2, Send } from "lucide-react";

const LinkedinSvg = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export default function ContactPage() {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    companyName: "",
    interestedIn: "",
    message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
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
      setFormData({ name: "", email: "", companyName: "", interestedIn: "", message: "" });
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
          <p className="text-gray-400 text-lg leading-relaxed">
            Whether you are exploring automation, a new site or app, or how AI fits your stack, start here. Email us directly, book a free 30-minute intro call, or send details through the form—we will follow up from info@sociotechservices.com.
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
              <div className="p-4 bg-white/5 rounded-2xl group-hover:bg-neon-blue/20 transition-colors">
                <Phone className="text-neon-blue" size={32} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-2">Phone</h3>
                <p className="text-gray-400 mb-1">Mon-Fri from 8am to 5pm.</p>
                <p className="text-white">+1 805 669 0905</p>
              </div>
            </div>

            <div className="glass-panel p-8 rounded-3xl flex items-start gap-6 group">
              <div className="p-4 bg-white/5 rounded-2xl group-hover:bg-neon-blue/20 transition-colors">
                <LinkedinSvg className="text-neon-blue" width="32" height="32" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-2">LinkedIn</h3>
                <p className="text-gray-400 mb-1">Follow us for updates.</p>
                <a href="https://www.linkedin.com/company/sociotech-it-services" target="_blank" rel="noopener noreferrer" className="text-neon-blue hover:underline">SocioTech IT Services</a>
              </div>
            </div>

            <div className="glass-panel p-8 rounded-3xl flex flex-col items-start gap-5 group">
              <div className="flex items-center gap-4">
                <div className="p-4 bg-white/5 rounded-2xl group-hover:bg-neon-purple/20 transition-colors">
                  <Calendar className="text-neon-purple" size={32} />
                </div>
                <h3 className="text-xl font-bold text-white">Free Meeting</h3>
              </div>
              <p className="text-gray-400 leading-relaxed">Book a complimentary 30-minute session to align on goals, scope, and next steps—no sales pressure, just a working conversation.</p>
              <motion.a 
                href="https://calendar.app.google/fvZbqnZsnNX2KsUZ9" 
                target="_blank" 
                rel="noopener noreferrer"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="w-full text-center py-3 px-6 rounded-lg bg-neon-purple text-white font-medium shadow-[0_0_15px_rgba(168,85,247,0.5)] hover:shadow-[0_0_25px_rgba(168,85,247,0.8)] transition-all duration-300 mt-2"
              >
                Book a Free 30 Min Call
              </motion.a>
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
                  className="w-full bg-black border border-white rounded-lg px-4 py-3 text-white focus:outline-none focus:border-neon-blue transition-colors"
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
                  className="w-full bg-black border border-white rounded-lg px-4 py-3 text-white focus:outline-none focus:border-neon-blue transition-colors"
                  placeholder="jane@example.com"
                />
              </div>

              <div>
                <label className="text-sm text-gray-400 mb-1 block">Company Name</label>
                <input
                  type="text"
                  name="companyName"
                  value={formData.companyName}
                  onChange={handleChange}
                  className="w-full bg-black border border-white rounded-lg px-4 py-3 text-white focus:outline-none focus:border-neon-blue transition-colors"
                  placeholder="Acme Corp"
                />
              </div>

              <div>
                <label className="text-sm text-gray-400 mb-1 block">I am interested in</label>
                <select
                  name="interestedIn"
                  value={formData.interestedIn}
                  onChange={handleChange}
                  required
                  className="w-full bg-black border border-white rounded-lg px-4 py-3 text-white focus:outline-none focus:border-neon-blue transition-colors appearance-none [&>option]:bg-[#0d0d12]"
                >
                  <option value="" disabled>Select an option</option>
                  <option value="AUTOMATION / INTEGRATION CONSULTING">AUTOMATION / INTEGRATION CONSULTING</option>
                  <option value="WEBSITE DEVELOPMENT">WEBSITE DEVELOPMENT</option>
                  <option value="CUSTOM CRM SETUP">CUSTOM CRM SETUP</option>
                  <option value="APPLICATION DEVELOPMENT">APPLICATION DEVELOPMENT</option>
                  <option value="MULTIPLE / NOT SURE">MULTIPLE / NOT SURE</option>
                </select>
              </div>

              <div>
                <label className="text-sm text-gray-400 mb-1 block">Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full bg-black border border-white rounded-lg px-4 py-3 text-white focus:outline-none focus:border-neon-blue transition-colors resize-none"
                  placeholder="How can we help you?"
                />
              </div>

              <motion.button
                type="submit"
                disabled={loading}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="mt-2 w-full bg-gradient-to-r from-neon-blue to-neon-purple text-white font-bold rounded-lg py-4 hover:opacity-90 transition-all duration-300 flex justify-center items-center gap-2 shadow-[0_0_20px_rgba(0,240,255,0.4)] hover:shadow-[0_0_30px_rgba(0,240,255,0.6)]"
              >
                {loading ? <Loader2 className="animate-spin text-white" size={20} /> : (
                  <>
                    GET A FREE CONSULTATION <Send size={18} />
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
