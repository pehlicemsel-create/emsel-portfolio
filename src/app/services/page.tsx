"use client";

import { motion } from "framer-motion";
import { ArrowLeft, ArrowUpRight, Sparkles, Zap, Layers, Code, Palette, Rocket, CheckCircle, Phone, Mail, MapPin } from "lucide-react";

const services = [
  {
    icon: Code,
    title: "Web Development",
    description: "Custom websites built with Next.js, React, and TypeScript. Fast, accessible, and SEO-optimized.",
    features: ["Responsive design", "Performance optimization", "SEO best practices", "TypeScript development"],
    gradient: "from-purple-500/20 to-blue-500/20",
    border: "border-purple-500/30",
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description: "Modern, accessible interfaces designed for conversion. User-centered design that drives results.",
    features: ["User research", "Wireframing", "Prototyping", "Design systems"],
    gradient: "from-blue-500/20 to-cyan-500/20",
    border: "border-blue-500/30",
  },
  {
    icon: Sparkles,
    title: "AI Integration",
    description: "Intelligent features powered by LLMs. Chatbots, automation, and smart content generation.",
    features: ["LLM integration", "Automated workflows", "Smart chatbots", "Content generation"],
    gradient: "from-cyan-500/20 to-emerald-500/20",
    border: "border-cyan-500/30",
  },
  {
    icon: Zap,
    title: "Performance Optimization",
    description: "Lightning-fast loading speeds and Core Web Vitals optimization for better rankings.",
    features: ["Speed audits", "Image optimization", "Code splitting", "Caching strategies"],
    gradient: "from-amber-500/20 to-orange-500/20",
    border: "border-amber-500/30",
  },
  {
    icon: Layers,
    title: "E-commerce Solutions",
    description: "Full-featured online stores with secure payments, inventory management, and analytics.",
    features: ["Product catalogs", "Payment integration", "Order management", "Analytics dashboards"],
    gradient: "from-emerald-500/20 to-green-500/20",
    border: "border-emerald-500/30",
  },
  {
    icon: Rocket,
    title: "Deployment & Hosting",
    description: "Reliable hosting on Vercel with CI/CD pipelines, SSL, and automatic scaling.",
    features: ["Vercel deployment", "CI/CD setup", "SSL certificates", "Auto-scaling"],
    gradient: "from-pink-500/20 to-rose-500/20",
    border: "border-pink-500/30",
  },
];

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: "easeOut" },
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-black text-white font-sans pt-20">
      {/* Back navigation */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.3 }}
        className="fixed top-24 left-6 z-40"
      >
        <motion.a
          href="/"
          whileHover={{ x: -4 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-zinc-900/80 backdrop-blur-md border border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-600 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="text-sm font-medium">Back to Home</span>
        </motion.a>
      </motion.div>

      {/* Hero */}
      <section className="pt-32 pb-20 px-6 md:px-12 lg:px-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-6xl mx-auto"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 mb-6"
          >
            <Sparkles className="w-4 h-4 text-purple-400" />
            <span className="text-sm text-purple-400">What I Offer</span>
          </motion.div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Services Tailored for{" "}
            <span className="bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Your Success
            </span>
          </h1>

          <p className="text-xl text-zinc-400 max-w-2xl">
            From concept to deployment, I provide end-to-end web development services
            designed to help Jacksonville businesses thrive online.
          </p>
        </motion.div>
      </section>

      {/* Services Grid */}
      <section className="px-6 md:px-12 lg:px-24 pb-24">
        <motion.div
          variants={staggerContainer}
          initial="initial"
          animate="animate"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto"
        >
          {services.map((service) => (
            <motion.div
              key={service.title}
              variants={fadeInUp}
              whileHover={{ y: -8, scale: 1.02 }}
              className={`p-6 rounded-2xl bg-zinc-900/80 border ${service.border} hover:shadow-2xl transition-all duration-300`}
            >
              <motion.div
                whileHover={{ rotate: 360, scale: 1.1 }}
                transition={{ duration: 0.5 }}
                className={`w-14 h-14 rounded-xl bg-gradient-to-br ${service.gradient} flex items-center justify-center mb-4`}
              >
                <service.icon className="w-7 h-7 text-white" />
              </motion.div>
              <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
              <p className="text-zinc-400 mb-4">{service.description}</p>
              <ul className="space-y-2">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-sm text-zinc-300">
                    <CheckCircle className="w-4 h-4 text-green-400" />
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Process Section */}
      <section className="px-6 md:px-12 lg:px-24 py-20 border-t border-zinc-900">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-6xl mx-auto"
        >
          <h2 className="text-3xl font-bold text-center mb-12">How I Work</h2>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Discover", desc: "Understand your goals and requirements" },
              { step: "02", title: "Design", desc: "Create wireframes and visual designs" },
              { step: "03", title: "Develop", desc: "Build with clean, efficient code" },
              { step: "04", title: "Deploy", desc: "Launch and optimize for performance" },
            ].map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                className="text-center"
              >
                <div className="text-5xl font-bold text-purple-500/30 mb-4">{item.step}</div>
                <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-zinc-400 text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* CTA */}
      <section className="px-6 md:px-12 lg:px-24 py-20 border-t border-zinc-900">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to get started?
          </h2>
          <p className="text-zinc-400 mb-8 text-lg">
            Let&apos;s discuss your project and how I can help your business grow.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <motion.a
              href="/contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 font-medium text-lg hover:from-purple-600 hover:to-blue-600 transition-all shadow-2xl shadow-purple-500/30"
            >
              Get in Touch
              <ArrowUpRight className="w-5 h-5" />
            </motion.a>
            <motion.a
              href="tel:310-505-8006"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full border border-zinc-800 hover:border-zinc-600 transition-colors"
            >
              <Phone className="w-5 h-5" />
              310-505-8006
            </motion.a>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="px-6 md:px-12 lg:px-24 py-12 border-t border-zinc-900">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-zinc-500">
            © {new Date().getFullYear()} Emsel Pehlic. All rights reserved.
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
