"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, ArrowUpRight, CheckCircle, Send, ExternalLink } from "lucide-react";

const FacebookIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
);

const facebookUrl = "https://www.facebook.com/profile.php?id=61560833037437";
const phoneNumber = "310-505-8006";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Demo only - in production, this would send to a backend
    setStatus("success");
    setFormData({ name: "", email: "", phone: "", message: "" });
    setTimeout(() => setStatus("idle"), 5000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen bg-black text-white font-sans pt-20">
      {/* Hero Section */}
      <section className="pt-20 pb-16 px-6 md:px-12 lg:px-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Let&apos;s Build Something{" "}
            <span className="bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Amazing Together
            </span>
          </h1>
          <p className="text-xl text-zinc-400 max-w-2xl mx-auto">
            Ready to elevate your Jacksonville business with a modern web presence?
            Get in touch and let&apos;s discuss your project.
          </p>
        </motion.div>
      </section>

      {/* Contact Content */}
      <section className="px-6 md:px-12 lg:px-24 pb-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-zinc-900/50 rounded-2xl border border-zinc-800 p-8"
            >
              <h2 className="text-2xl font-bold mb-6">Send Me a Message</h2>

              {status === "success" && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-6 p-4 rounded-lg bg-green-500/10 border border-green-500/20 flex items-center gap-3"
                >
                  <CheckCircle className="w-5 h-5 text-green-400" />
                  <span className="text-green-400 text-sm">
                    Thanks! I&apos;ll get back to you soon.
                  </span>
                </motion.div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-zinc-400 mb-2">
                    Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg bg-zinc-800 border border-zinc-700 text-white placeholder-zinc-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-colors"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-zinc-400 mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg bg-zinc-800 border border-zinc-700 text-white placeholder-zinc-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-colors"
                    placeholder="you@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-zinc-400 mb-2">
                    Phone
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg bg-zinc-800 border border-zinc-700 text-white placeholder-zinc-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-colors"
                    placeholder="(555) 123-4567"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-zinc-400 mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    rows={5}
                    className="w-full px-4 py-3 rounded-lg bg-zinc-800 border border-zinc-700 text-white placeholder-zinc-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-colors resize-none"
                    placeholder="Tell me about your project..."
                  />
                </div>

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 font-medium hover:from-purple-600 hover:to-blue-600 transition-all shadow-lg shadow-purple-500/25"
                >
                  <Send className="w-5 h-5" />
                  Send Message
                </motion.button>
              </form>
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="space-y-8"
            >
              <div>
                <h2 className="text-2xl font-bold mb-6">Other Ways to Reach Me</h2>
                <p className="text-zinc-400 mb-8">
                  Prefer a more direct approach? Connect with me through any of these channels.
                </p>
              </div>

              {/* Facebook */}
              <motion.a
                href={facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ x: 8 }}
                className="flex items-center gap-4 p-6 rounded-xl bg-zinc-900/50 border border-zinc-800 hover:border-blue-500/50 transition-colors group"
              >
                <div className="w-14 h-14 rounded-full bg-blue-500/10 flex items-center justify-center group-hover:bg-blue-500/20 transition-colors">
                  <FacebookIcon className="w-7 h-7 text-blue-400" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold mb-1">Facebook</h3>
                  <p className="text-sm text-zinc-400">Connect with me on Facebook</p>
                </div>
                <ArrowUpRight className="w-5 h-5 text-zinc-500 group-hover:text-blue-400 transition-colors" />
              </motion.a>

              {/* Phone */}
              <motion.a
                href={`tel:${phoneNumber}`}
                whileHover={{ x: 8 }}
                className="flex items-center gap-4 p-6 rounded-xl bg-zinc-900/50 border border-zinc-800 hover:border-green-500/50 transition-colors group"
              >
                <div className="w-14 h-14 rounded-full bg-green-500/10 flex items-center justify-center group-hover:bg-green-500/20 transition-colors">
                  <Phone className="w-7 h-7 text-green-400" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold mb-1">Phone</h3>
                  <p className="text-sm text-zinc-400">{phoneNumber}</p>
                </div>
                <ArrowUpRight className="w-5 h-5 text-zinc-500 group-hover:text-green-400 transition-colors" />
              </motion.a>

              {/* Email */}
              <motion.a
                href="mailto:pehlicemsel@gmail.com"
                whileHover={{ x: 8 }}
                className="flex items-center gap-4 p-6 rounded-xl bg-zinc-900/50 border border-zinc-800 hover:border-purple-500/50 transition-colors group"
              >
                <div className="w-14 h-14 rounded-full bg-purple-500/10 flex items-center justify-center group-hover:bg-purple-500/20 transition-colors">
                  <Mail className="w-7 h-7 text-purple-400" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold mb-1">Email</h3>
                  <p className="text-sm text-zinc-400">pehlicemsel@gmail.com</p>
                </div>
                <ArrowUpRight className="w-5 h-5 text-zinc-500 group-hover:text-purple-400 transition-colors" />
              </motion.a>

              {/* Quick Contact CTA */}
              <div className="pt-8">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.6 }}
                  className="p-6 rounded-xl bg-gradient-to-br from-purple-500/10 to-blue-500/10 border border-purple-500/20"
                >
                  <h3 className="font-semibold mb-2">Quick Response Guaranteed</h3>
                  <p className="text-sm text-zinc-400 mb-4">
                    I typically respond within 24 hours during business days.
                  </p>
                  <motion.a
                    href={facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 text-white font-medium text-sm hover:from-purple-600 hover:to-blue-600 transition-all"
                  >
                    <FacebookIcon className="w-4 h-4" />
                    Message on Facebook
                  </motion.a>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Section (Jacksonville) */}
      <section className="px-6 md:px-12 lg:px-24 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-6xl mx-auto"
        >
          <div className="rounded-2xl overflow-hidden border border-zinc-800 bg-zinc-900/50">
            <div className="p-6 border-b border-zinc-800">
              <h2 className="text-xl font-bold">Serving the Jacksonville Area</h2>
              <p className="text-sm text-zinc-400 mt-1">
                Available for in-person meetings with local businesses
              </p>
            </div>
            <div className="aspect-video bg-zinc-800 relative">
              <img
                src="https://images.unsplash.com/photo-1519817650390-64a93db51149?w=1200&h=675&fit=crop"
                alt="Jacksonville, Florida"
                className="w-full h-full object-cover opacity-50"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <p className="text-white font-semibold mb-2">Jacksonville, FL</p>
                  <p className="text-zinc-400 text-sm">Proudly serving Duval County and beyond</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="px-6 md:px-12 lg:px-24 py-12 border-t border-zinc-900">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-zinc-500">
            &copy; {new Date().getFullYear()} Emsel Pehlic. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a
              href={facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-zinc-400 hover:text-white transition-colors"
            >
              Facebook
            </a>
            <a href={`tel:${phoneNumber}`} className="text-sm text-zinc-400 hover:text-white transition-colors">
              {phoneNumber}
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
