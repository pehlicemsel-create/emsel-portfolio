"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Code, Brain, Palette, Rocket, MapPin, Mail, Sparkles, Zap, Target, Users } from "lucide-react";

const skills = [
  { icon: Code, name: "Frontend Development", description: "React, Next.js, TypeScript, Tailwind CSS" },
  { icon: Brain, name: "AI Integration", description: "LLM APIs, automated workflows, intelligent systems" },
  { icon: Palette, name: "UI/UX Design", description: "Modern, accessible, conversion-focused interfaces" },
  { icon: Rocket, name: "Performance", description: "Optimized loading, SEO, Core Web Vitals" },
];

const values = [
  { icon: Sparkles, title: "Quality First", desc: "Every pixel, every line of code crafted with care" },
  { icon: Zap, title: "Speed Matters", desc: "Fast sites convert better and rank higher" },
  { icon: Target, title: "Results Driven", desc: "Design decisions backed by business goals" },
  { icon: Users, title: "Client Focused", desc: "Your success is my success" },
];

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-black text-white font-sans pt-20">
      {/* Hero Section */}
      <section className="pt-20 pb-20 px-6 md:px-12 lg:px-24">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <motion.div
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
                className="aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-purple-500/20 to-blue-500/20 border border-zinc-800 shadow-2xl shadow-purple-500/10"
              >
                <img
                  src="/profile.jpg"
                  alt="Emsel Pehlic"
                  className="w-full h-full object-cover"
                />
              </motion.div>
              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full blur-2xl opacity-30" />
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-full blur-2xl opacity-30" />
            </motion.div>

            {/* Bio Content */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-zinc-900 border border-zinc-800 mb-6"
              >
                <MapPin className="w-4 h-4 text-blue-400" />
                <span className="text-sm text-zinc-400">Jacksonville, FL</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-4xl md:text-5xl font-bold mb-6"
              >
                Hi, I&apos;m{" "}
                <motion.span
                  className="bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent"
                  animate={{
                    backgroundPosition: ["0%", "100%", "0%"],
                  }}
                  transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
                  style={{ backgroundSize: "200%" }}
                >
                  Emsel Pehlic
                </motion.span>
              </motion.h1>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="space-y-4 text-lg text-zinc-400"
              >
                <p>
                  I&apos;m Emsel Pehlic, a Jacksonville-based developer dedicated to helping our local business community thrive.
                </p>
                <p>
                  While most agencies offer generic templates, I build high-fidelity, autonomous systems that handle customer interaction, lead generation, and brand storytelling 24/7.
                </p>
                <p>
                  By combining elite design systems with native AI integration, I ensure your business isn&apos;t just online—it&apos;s ahead.
                </p>
              </motion.div>

              <motion.a
                href="/contact"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 font-medium mt-8 hover:from-purple-600 hover:to-blue-600 transition-all shadow-lg shadow-purple-500/25"
              >
                Let&apos;s Work Together
              </motion.a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="px-6 md:px-12 lg:px-24 py-20 border-t border-zinc-900">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-6xl mx-auto"
        >
          <h2 className="text-3xl font-bold mb-4">What I Bring to the Table</h2>
          <p className="text-zinc-400 mb-12 max-w-2xl">
            A unique combination of technical expertise and strategic thinking
          </p>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {skills.map((skill) => (
              <motion.div
                key={skill.name}
                variants={fadeInUp}
                whileHover={{ y: -8, scale: 1.02 }}
                className="group p-6 rounded-xl bg-zinc-900/50 border border-zinc-800 hover:border-purple-500/30 transition-all cursor-pointer"
              >
                <motion.div
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                  className="w-14 h-14 rounded-xl bg-gradient-to-br from-purple-500/20 to-blue-500/20 flex items-center justify-center mb-4 group-hover:from-purple-500/30 group-hover:to-blue-500/30"
                >
                  <skill.icon className="w-7 h-7 text-zinc-400 group-hover:text-white transition-colors" />
                </motion.div>
                <h3 className="text-lg font-semibold mb-2">{skill.name}</h3>
                <p className="text-sm text-zinc-400">{skill.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* Values Section */}
      <section className="px-6 md:px-12 lg:px-24 py-20 border-t border-zinc-900">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-6xl mx-auto"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-bold mb-4">My Core Values</h2>
            <p className="text-zinc-400 mb-12 max-w-2xl">
              The principles that guide every project I take on
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {values.map((value) => (
              <motion.div
                key={value.title}
                variants={fadeInUp}
                whileHover={{ y: -5 }}
                className="text-center p-6"
              >
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-500/20 to-blue-500/20 flex items-center justify-center mx-auto mb-4"
                >
                  <value.icon className="w-8 h-8 text-purple-400" />
                </motion.div>
                <h3 className="font-semibold mb-2">{value.title}</h3>
                <p className="text-sm text-zinc-400">{value.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </section>
      <section className="px-6 md:px-12 lg:px-24 py-20 border-t border-zinc-900">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 mb-6">
            <MapPin className="w-4 h-4 text-blue-400" />
            <span className="text-sm text-blue-400">Proudly Serving Jacksonville</span>
          </div>

          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Why Choose a Local Developer?
          </h2>

          <div className="grid md:grid-cols-3 gap-8 mt-12">
            {[
              {
                title: "Face-to-Face Collaboration",
                description: "In-person meetings when needed, real understanding of your vision",
              },
              {
                title: "Local Market Knowledge",
                description: "Understanding of Jacksonville businesses and community needs",
              },
              {
                title: "Dedicated Support",
                description: "Quick response times and ongoing maintenance you can count on",
              },
            ].map((item) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="text-left"
              >
                <h3 className="font-semibold mb-2">{item.title}</h3>
                <p className="text-zinc-400 text-sm">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* CTA Section */}
      <section className="px-6 md:px-12 lg:px-24 py-20 border-t border-zinc-900">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Transform Your Business?
          </h2>
          <p className="text-zinc-400 mb-8">
            Let&apos;s discuss how we can help your Jacksonville business grow online.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <motion.a
              href="/contact"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 font-medium hover:from-purple-600 hover:to-blue-600 transition-all shadow-lg shadow-purple-500/25"
            >
              Get in Touch
            </motion.a>
            <motion.a
              href="https://www.facebook.com/profile.php?id=61560833037437"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full border border-zinc-800 hover:border-zinc-600 transition-colors"
            >
              <Mail className="w-4 h-4" />
              Connect on Facebook
            </motion.a>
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
              href="https://www.facebook.com/profile.php?id=61560833037437"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-zinc-400 hover:text-white transition-colors"
            >
              Facebook
            </a>
            <a
              href="tel:310-505-8006"
              className="text-sm text-zinc-400 hover:text-white transition-colors"
            >
              310-505-8006
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
