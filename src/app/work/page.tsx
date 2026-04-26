"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, ArrowLeft } from "lucide-react";

const caseStudies = [
  {
    name: "Jacksonville Dental Studio",
    description: "Modern dental practice with online booking",
    url: "/dental-studio",
    image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=800&h=600&fit=crop",
    gradient: "from-blue-500/20 to-cyan-500/20",
    accent: "text-blue-400",
    category: "Healthcare",
    results: ["40% more bookings", "3.5x organic traffic", "4.9★ rating"],
  },
  {
    name: "River City Coffee Co.",
    description: "Local coffee roaster e-commerce platform",
    url: "/coffee-co",
    image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=800&h=600&fit=crop",
    gradient: "from-amber-500/20 to-orange-500/20",
    accent: "text-amber-400",
    category: "E-commerce",
    results: ["2x online sales", "Free shipping setup", "Newsletter integration"],
  },
  {
    name: "First Coast Fitness",
    description: "Personal training studio membership site",
    url: "/fitness",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&h=600&fit=crop",
    gradient: "from-emerald-500/20 to-green-500/20",
    accent: "text-emerald-400",
    category: "Fitness",
    results: ["3x membership signups", "Class booking system", "Tier pricing"],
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
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

export default function WorkPage() {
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
            <span className="text-sm text-purple-400">Portfolio</span>
          </motion.div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Selected{" "}
            <span className="bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Work
            </span>
          </h1>

          <p className="text-xl text-zinc-400 max-w-2xl">
            A collection of concept projects demonstrating modern web design,
            AI integration, and performance-focused development for Jacksonville businesses.
          </p>
        </motion.div>
      </section>

      {/* Case Studies */}
      <section className="px-6 md:px-12 lg:px-24 pb-24">
        <motion.div
          variants={staggerContainer}
          initial="initial"
          animate="animate"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto"
        >
          {caseStudies.map((study, idx) => (
            <motion.article
              key={study.name}
              variants={fadeInUp}
              whileHover={{ y: -12, scale: 1.02 }}
              transition={{ duration: 0.3 }}
              className="group flex flex-col bg-zinc-900/80 rounded-2xl overflow-hidden border border-zinc-800 hover:border-purple-500/30 hover:shadow-2xl hover:shadow-purple-500/10 transition-all duration-300 cursor-pointer"
            >
              {/* Image */}
              <div className="aspect-[4/3] relative overflow-hidden">
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${study.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                />
                <img
                  src={study.image}
                  alt={study.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-zinc-900/50 to-transparent" />
                {/* Category tag */}
                <div className="absolute top-3 left-3">
                  <span className="px-3 py-1 text-xs font-medium bg-black/60 backdrop-blur-sm rounded-full text-white">
                    {study.category}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="flex-1 flex flex-col p-6">
                <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-purple-400 transition-colors">
                  {study.name}
                </h3>
                <p className="text-sm text-zinc-400 mb-4 flex-1">{study.description}</p>

                {/* Results */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {study.results.map((result) => (
                    <span
                      key={result}
                      className="px-2 py-1 text-xs bg-zinc-800 rounded-full text-zinc-300"
                    >
                      {result}
                    </span>
                  ))}
                </div>

                <motion.a
                  href={study.url}
                  className={`inline-flex items-center gap-2 text-sm font-medium ${study.accent}`}
                  whileHover={{ x: 4 }}
                >
                  View Live Concept
                  <motion.span
                    animate={{ x: [0, 3, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity, delay: idx * 0.3 }}
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </motion.span>
                </motion.a>
              </div>
            </motion.article>
          ))}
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
            Ready to add your success story?
          </h2>
          <p className="text-zinc-400 mb-8 text-lg">
            Let&apos;s discuss how we can help your Jacksonville business grow online.
          </p>
          <motion.a
            href="/contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 font-medium text-lg hover:from-purple-600 hover:to-blue-600 transition-all shadow-2xl shadow-purple-500/30"
          >
            Start Your Project
            <ArrowUpRight className="w-5 h-5" />
          </motion.a>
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
