"use client";

import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useRef } from "react";
import { ArrowUpRight, Sparkles, Zap, Layers, Shield, Clock, MapPin, Calendar } from "lucide-react";

const caseStudies = [
  {
    name: "Jacksonville Dental Studio",
    description: "Modern dental practice with online booking",
    url: "/dental-studio",
    image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=800&h=600&fit=crop",
    gradient: "from-blue-500/20 to-cyan-500/20",
    accent: "text-blue-400",
  },
  {
    name: "River City Coffee Co.",
    description: "Local coffee roaster e-commerce platform",
    url: "/coffee-co",
    image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=800&h=600&fit=crop",
    gradient: "from-amber-500/20 to-orange-500/20",
    accent: "text-amber-400",
  },
  {
    name: "First Coast Fitness",
    description: "Personal training studio membership site",
    url: "/fitness",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&h=600&fit=crop",
    gradient: "from-emerald-500/20 to-green-500/20",
    accent: "text-emerald-400",
  },
];

const services = [
  {
    icon: Sparkles,
    title: "AI-Powered Design",
    description: "Intelligent workflows that deliver results faster",
  },
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "Optimized performance for better conversions",
  },
  {
    icon: Layers,
    title: "Modern Stack",
    description: "Built on Next.js and Vercel for reliability",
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

const scaleIn = {
  initial: { opacity: 0, scale: 0.9 },
  animate: { opacity: 1, scale: 1 },
  transition: { duration: 0.7, ease: "easeOut" },
};

const slideInLeft = {
  initial: { opacity: 0, x: -60 },
  animate: { opacity: 1, x: 0 },
  transition: { duration: 0.6, ease: "easeOut" },
};

const slideInRight = {
  initial: { opacity: 0, x: 60 },
  animate: { opacity: 1, x: 0 },
  transition: { duration: 0.6, ease: "easeOut" },
};

export default function Home() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: containerRef });

  const heroY = useTransform(scrollYProgress, [0, 0.2], [0, 100]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const orb1Scale = useTransform(scrollYProgress, [0, 0.3], [1, 1.3]);
  const orb2X = useTransform(scrollYProgress, [0, 0.3], [0, 80]);

  const springScroll = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  return (
    <div ref={containerRef} className="min-h-screen bg-black text-white font-sans overflow-hidden pt-20">
      {/* Animated Background Gradient with Parallax */}
      <div className="fixed inset-0 z-0">
        <motion.div
          style={{ scale: orb1Scale }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.2, 0.3, 0.2],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-0 -left-4 w-72 h-72 bg-purple-500/30 rounded-full mix-blend-screen filter blur-3xl"
        />
        <motion.div
          style={{ x: orb2X }}
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.3, 0.2],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
          className="absolute top-1/4 -right-4 w-96 h-96 bg-blue-500/30 rounded-full mix-blend-screen filter blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.2, 0.3, 0.2],
            x: [0, -30, 0],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2,
          }}
          className="absolute -bottom-32 left-1/3 w-80 h-80 bg-cyan-500/30 rounded-full mix-blend-screen filter blur-3xl"
        />
        {/* Scroll progress indicator */}
        <motion.div
          style={{ scaleX: springScroll }}
          className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 via-blue-500 to-cyan-500 origin-left"
        />
      </div>

      <div className="relative z-10">
        {/* Hero Section with Parallax */}
        <motion.section
          style={{ y: heroY, opacity: heroOpacity }}
          className="min-h-screen flex flex-col justify-center px-6 md:px-12 lg:px-24 py-24"
        >
          <div className="max-w-5xl">
            {/* Badge with pulse animation */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-zinc-900 border border-zinc-800 mb-8"
            >
              <motion.span
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-2 h-2 bg-green-500 rounded-full"
              />
              <span className="text-sm text-zinc-400">Available for new projects</span>
            </motion.div>

            <motion.h1
              variants={fadeInUp}
              initial="initial"
              animate="animate"
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight tracking-tight text-white mb-6"
            >
              AI-Native Digital{" "}
              <motion.span
                className="bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent"
                animate={{
                  backgroundPosition: ["0%", "100%", "0%"],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "linear",
                }}
                style={{ backgroundSize: "200%" }}
              >
                Architect
              </motion.span>{" "}
              for Jacksonville Small Business
            </motion.h1>

            <motion.p
              variants={fadeInUp}
              initial="initial"
              animate="animate"
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl md:text-2xl text-zinc-400 max-w-2xl leading-relaxed mb-12"
            >
              Building modern, high-performance web experiences that help local
              businesses stand out and grow.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={fadeInUp}
              initial="initial"
              animate="animate"
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap gap-4"
            >
              <motion.a
                href="#work"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-black font-medium hover:bg-zinc-200 transition-colors shadow-lg shadow-white/10"
              >
                View My Work
                <motion.span
                  animate={{ x: [0, 3, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  <ArrowUpRight className="w-4 h-4" />
                </motion.span>
              </motion.a>
              <motion.a
                href="https://www.facebook.com/profile.php?id=61560833037437"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-zinc-800 hover:border-zinc-600 transition-colors"
              >
                Get in Touch
              </motion.a>
            </motion.div>
          </div>
        </motion.section>

        {/* Services Section */}
        <section className="px-6 md:px-12 lg:px-24 py-24 border-t border-zinc-900">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-5xl"
          >
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-zinc-400 text-sm mb-12 tracking-wide uppercase"
            >
              What I Bring
            </motion.p>

            <motion.div
              variants={staggerContainer}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              className="grid grid-cols-1 md:grid-cols-3 gap-6"
            >
              {services.map((service, index) => (
                <motion.div
                  key={service.title}
                  variants={fadeInUp}
                  whileHover={{ y: -8, scale: 1.02 }}
                  className="group p-6 rounded-xl bg-zinc-900/50 border border-zinc-800 hover:border-zinc-600 transition-colors cursor-pointer"
                >
                  <motion.div
                    initial={{ rotate: 0 }}
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                    className="w-14 h-14 rounded-xl bg-gradient-to-br from-purple-500/20 to-blue-500/20 flex items-center justify-center mb-4 group-hover:from-purple-500/30 group-hover:to-blue-500/30 transition-colors"
                  >
                    <service.icon className="w-7 h-7 text-zinc-400 group-hover:text-white transition-colors" />
                  </motion.div>
                  <h3 className="text-lg font-semibold mb-2">{service.title}</h3>
                  <p className="text-zinc-400 text-sm">{service.description}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </section>
        <section className="px-6 md:px-12 lg:px-24 py-24 border-t border-zinc-900">
          <div className="max-w-5xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12"
            >
              <div>
                <p className="text-zinc-400 text-sm tracking-wide uppercase mb-2">Selected Work</p>
                <h2 className="text-3xl font-bold">Featured Projects</h2>
              </div>
              <motion.a
                href="#contact"
                whileHover={{ x: 4 }}
                className="text-purple-400 hover:text-purple-300 transition-colors flex items-center gap-2 text-sm"
              >
                View all projects <ArrowUpRight className="w-4 h-4" />
              </motion.a>
            </motion.div>

            <motion.div
              variants={staggerContainer}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {caseStudies.map((study, idx) => (
                <motion.article
                  key={study.name}
                  variants={fadeInUp}
                  whileHover={{ y: -12, scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                  className="group flex flex-col bg-zinc-900/80 rounded-2xl overflow-hidden border border-zinc-800 hover:border-purple-500/30 hover:shadow-2xl hover:shadow-purple-500/10 transition-all duration-300 cursor-pointer"
                >
                  {/* Image with overlay */}
                  <div className="aspect-[4/3] relative overflow-hidden">
                    <div className={`absolute inset-0 bg-gradient-to-br ${study.gradient.replace('from-', 'from-').replace('-500/20', '-400/30')} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                    <img
                      src={study.image}
                      alt={study.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      loading="lazy"
                    />
                    <motion.div
                      initial={{ opacity: 0 }}
                      whileHover={{ opacity: 1 }}
                      className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-zinc-900/50 to-transparent"
                    />
                    {/* Tags */}
                    <div className="absolute top-3 left-3 flex gap-2">
                      <span className="px-2 py-1 text-xs font-medium bg-black/60 backdrop-blur-sm rounded-full text-white">
                        {idx === 0 ? "Healthcare" : idx === 1 ? "E-commerce" : "Fitness"}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 flex flex-col p-5">
                    <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-purple-400 transition-colors">
                      {study.name}
                    </h3>
                    <p className="text-sm text-zinc-400 mb-4 flex-1">
                      {study.description}
                    </p>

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
          </div>
        </section>

        {/* CTA Section */}
        <motion.section
          id="contact"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="px-6 md:px-12 lg:px-24 py-24 border-t border-zinc-900 relative overflow-hidden"
        >
          {/* Background glow effect */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.1, 0.2, 0.1],
              }}
              transition={{ duration: 4, repeat: Infinity }}
              className="w-96 h-96 bg-purple-500/20 rounded-full blur-3xl"
            />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl mx-auto text-center relative z-10"
          >
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 mb-6"
            >
              <Sparkles className="w-4 h-4 text-purple-400" />
              <span className="text-sm text-purple-400">Limited availability for January</span>
            </motion.div>

            <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-white via-purple-200 to-white bg-clip-text text-transparent">
              Ready to elevate your business?
            </h2>
            <p className="text-zinc-400 mb-8 text-lg">
              Let&apos;s build something amazing together.
            </p>
            <motion.a
              href="https://www.facebook.com/profile.php?id=61560833037437"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 font-medium text-lg hover:from-purple-600 hover:to-blue-600 transition-all shadow-2xl shadow-purple-500/30"
            >
              Start Your Project
              <motion.span
                animate={{ x: [0, 4, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <ArrowUpRight className="w-5 h-5" />
              </motion.span>
            </motion.a>

            {/* Trust indicators */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="flex flex-wrap justify-center gap-6 mt-12"
            >
              <div className="flex items-center gap-2 text-zinc-500 text-sm">
                <Shield className="w-4 h-4" />
                <span>Satisfaction guaranteed</span>
              </div>
              <div className="flex items-center gap-2 text-zinc-500 text-sm">
                <Clock className="w-4 h-4" />
                <span>Fast turnaround</span>
              </div>
              <div className="flex items-center gap-2 text-zinc-500 text-sm">
                <MapPin className="w-4 h-4" />
                <span>Local Jacksonville business</span>
              </div>
            </motion.div>
          </motion.div>
        </motion.section>

        {/* Footer */}
        <footer className="px-6 md:px-12 lg:px-24 py-12 border-t border-zinc-900">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-5xl flex flex-col md:flex-row justify-between items-center gap-4"
          >
            <p className="text-sm text-zinc-500">
              &copy; {new Date().getFullYear()} Emsel Pehlic. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a
                href="mailto:hello@example.com"
                className="text-sm text-zinc-400 hover:text-white transition-colors"
              >
                Contact
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-zinc-400 hover:text-white transition-colors"
              >
                GitHub
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-zinc-400 hover:text-white transition-colors"
              >
                LinkedIn
              </a>
              <a
                href="https://www.facebook.com/profile.php?id=61560833037437"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-zinc-400 hover:text-white transition-colors"
              >
                Facebook
              </a>
            </div>
          </motion.div>
        </footer>
      </div>
    </div>
  );
}
