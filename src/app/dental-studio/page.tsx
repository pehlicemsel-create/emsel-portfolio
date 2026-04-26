"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import {
  ArrowLeft, Calendar, Phone, Star, Smile, Check, Heart,
  Clock, MapPin, Shield, Users, Award, Sparkles, ArrowUpRight
} from "lucide-react";

const fadeInUp = {
  initial: { opacity: 0, y: 50 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, ease: "easeOut" },
};

const staggerContainer = {
  animate: {
    transition: { staggerChildren: 0.12, delayChildren: 0.15 },
  },
};

const services = [
  {
    icon: Sparkles,
    title: "Cosmetic Dentistry",
    desc: "Teeth whitening, veneers, and smile makeovers",
    color: "from-rose-400 to-pink-500",
  },
  {
    icon: Shield,
    title: "Preventive Care",
    desc: "Regular cleanings and comprehensive exams",
    color: "from-teal-400 to-emerald-500",
  },
  {
    icon: Heart,
    title: "Restorative",
    desc: "Fillings, crowns, bridges, and implants",
    color: "from-violet-400 to-purple-500",
  },
  {
    icon: Users,
    title: "Family Dentistry",
    desc: "Gentle care for patients of all ages",
    color: "from-amber-400 to-orange-500",
  },
];

const testimonials = [
  {
    text: "Finally found a dentist who listens. The team made me feel comfortable from the moment I walked in.",
    author: "Michelle R.",
    rating: 5,
  },
  {
    text: "Beautiful office, cutting-edge technology, and they actually care about their patients.",
    author: "James T.",
    rating: 5,
  },
  {
    text: "My kids actually look forward to their dental visits now. That says everything.",
    author: "Sarah K.",
    rating: 5,
  },
];

export default function DentalStudio() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: containerRef });
  const heroY = useTransform(scrollYProgress, [0, 0.4], [0, 80]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.4], [1, 0]);

  return (
    <div ref={containerRef} className="min-h-screen bg-gradient-to-b from-rose-50 via-white to-teal-50 pt-20">
      {/* Progress indicator */}
      <motion.div
        style={{ scaleX: scrollYProgress }}
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-rose-400 via-pink-400 to-teal-400 origin-left z-50"
      />

      {/* Back button */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="fixed top-24 left-6 z-40"
      >
        <motion.a
          href="/"
          whileHover={{ x: -4 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/90 backdrop-blur border border-rose-100 text-rose-600 hover:bg-rose-50 transition-colors shadow-lg"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="text-sm font-medium">Back to Portfolio</span>
        </motion.a>
      </motion.div>

      {/* Hero Section */}
      <motion.section
        style={{ y: heroY, opacity: heroOpacity }}
        className="min-h-[90vh] flex items-center relative overflow-hidden"
      >
        {/* Soft background blobs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.4, 0.3] }}
            transition={{ duration: 8, repeat: Infinity }}
            className="absolute -top-20 -right-20 w-96 h-96 bg-rose-200/40 rounded-full blur-3xl"
          />
          <motion.div
            animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.4, 0.3] }}
            transition={{ duration: 10, repeat: Infinity, delay: 1 }}
            className="absolute -bottom-20 -left-20 w-80 h-80 bg-teal-200/40 rounded-full blur-3xl"
          />
        </div>

        <div className="max-w-7xl mx-auto px-6 py-20 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9, ease: "easeOut" }}
            >
              {/* Trust badges */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="flex items-center gap-4 mb-6"
              >
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <span className="text-sm text-rose-600 font-medium">200+ Five-Star Reviews</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.8 }}
                className="text-5xl md:text-6xl lg:text-7xl font-bold text-slate-800 leading-[1.1] mb-6"
              >
                Where Comfort{" "}
                <span className="relative">
                  <span className="relative z-10 bg-gradient-to-r from-rose-500 to-pink-500 bg-clip-text text-transparent">
                    Meets
                  </span>
                  <motion.span
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ delay: 0.8, duration: 0.6 }}
                    className="absolute bottom-2 left-0 right-0 h-3 bg-rose-200 -z-10 origin-left"
                  />
                </span>{" "}
                Excellence
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.7 }}
                className="text-xl text-slate-600 mb-10 max-w-xl leading-relaxed"
              >
                Experience dentistry reimagined. Gentle care, advanced technology,
                and a team that truly listens — all in the heart of Jacksonville.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.7 }}
                className="flex flex-wrap gap-4"
              >
                <motion.button
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-rose-500 to-pink-500 text-white rounded-full font-semibold shadow-xl shadow-rose-500/25 hover:shadow-rose-500/40 transition-all"
                >
                  <Calendar className="w-5 h-5" />
                  Schedule Visit
                </motion.button>
                <motion.a
                  href="tel:9045550123"
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex items-center gap-3 px-8 py-4 bg-white text-slate-700 rounded-full font-semibold border border-slate-200 hover:border-rose-200 hover:bg-rose-50 transition-all"
                >
                  <Phone className="w-5 h-5" />
                  (904) 555-0123
                </motion.a>
              </motion.div>

              {/* Quick info */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.9, duration: 0.6 }}
                className="flex items-center gap-6 mt-12 pt-8 border-t border-rose-100"
              >
                <div className="flex items-center gap-2 text-slate-600">
                  <MapPin className="w-5 h-5 text-rose-500" />
                  <span className="text-sm">Downtown Jax</span>
                </div>
                <div className="flex items-center gap-2 text-slate-600">
                  <Clock className="w-5 h-5 text-rose-500" />
                  <span className="text-sm">Same-day appointments</span>
                </div>
                <div className="flex items-center gap-2 text-slate-600">
                  <Shield className="w-5 h-5 text-rose-500" />
                  <span className="text-sm">Most insurance accepted</span>
                </div>
              </motion.div>
            </motion.div>

            {/* Hero Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, x: 50 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.3 }}
              className="relative"
            >
              <div className="relative">
                <div className="aspect-[4/5] rounded-[2.5rem] overflow-hidden shadow-2xl">
                  <img
                    src="https://images.unsplash.com/photo-1606811971618-4486d14f3f72?w=800&h=1000&fit=crop"
                    alt="Warm, welcoming dental office"
                    className="w-full h-full object-cover"
                  />
                </div>
                {/* Floating badge */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1, duration: 0.6 }}
                  className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-5 shadow-xl border border-rose-100"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-rose-400 to-pink-500 flex items-center justify-center">
                      <Award className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="font-bold text-slate-800">Award Winning</p>
                      <p className="text-sm text-slate-500">Best Dental Care 2025</p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Services Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-rose-600 font-semibold tracking-wide uppercase text-sm">What We Offer</span>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mt-3 mb-5">
              Comprehensive Dental Care
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              From routine checkups to complete smile transformations,
              we have you covered under one roof.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {services.map((service) => (
              <motion.div
                key={service.title}
                variants={fadeInUp}
                whileHover={{ y: -8, scale: 1.02 }}
                className="group p-8 rounded-3xl bg-gradient-to-b from-slate-50 to-white border border-slate-100 hover:border-rose-200 hover:shadow-xl hover:shadow-rose-500/10 transition-all"
              >
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6 shadow-lg`}
                >
                  <service.icon className="w-8 h-8 text-white" />
                </motion.div>
                <h3 className="text-xl font-bold text-slate-800 mb-3">{service.title}</h3>
                <p className="text-slate-600 mb-4">{service.desc}</p>
                <motion.a
                  href="#"
                  className="inline-flex items-center gap-2 text-rose-600 font-medium group-hover:gap-3 transition-all"
                  whileHover={{ x: 4 }}
                >
                  Learn more <ArrowUpRight className="w-4 h-4" />
                </motion.a>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* About/Approach Section */}
      <section className="py-24 bg-gradient-to-b from-white to-rose-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="aspect-[3/4] rounded-3xl overflow-hidden">
                    <img
                      src="https://images.unsplash.com/photo-1629909615184-74f495363b67?w=400&h=500&fit=crop"
                      alt="Dental team"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="aspect-square rounded-3xl overflow-hidden">
                    <img
                      src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=400&h=400&fit=crop"
                      alt="Modern equipment"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                <div className="space-y-4 pt-8">
                  <div className="aspect-square rounded-3xl overflow-hidden">
                    <img
                      src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=400&h=400&fit=crop"
                      alt="Comfortable waiting area"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="aspect-[3/4] rounded-3xl overflow-hidden">
                    <img
                      src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=400&h=500&fit=crop"
                      alt="Treatment room"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <span className="text-rose-600 font-semibold tracking-wide uppercase text-sm">Our Philosophy</span>
              <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mt-3 mb-6">
                Dentistry That{" "}
                <span className="bg-gradient-to-r from-rose-500 to-pink-500 bg-clip-text text-transparent">
                  Puts You First
                </span>
              </h2>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                We believe dental care should be as comfortable as it is effective.
                That's why we've created an environment where compassion meets
                cutting-edge technology.
              </p>

              <div className="space-y-5 mb-10">
                {[
                  "Gentle, anxiety-reducing techniques for nervous patients",
                  "Latest digital imaging and minimally invasive treatments",
                  "Transparent pricing with no surprise fees",
                  "Flexible scheduling including evenings and weekends",
                ].map((item, i) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-start gap-3"
                  >
                    <div className="w-6 h-6 rounded-full bg-gradient-to-br from-rose-400 to-pink-500 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-slate-700">{item}</span>
                  </motion.div>
                ))}
              </div>

              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-rose-500 to-pink-500 text-white rounded-full font-semibold shadow-xl shadow-rose-500/25"
              >
                Meet Our Team <ArrowUpRight className="w-5 h-5" />
              </motion.button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-rose-600 font-semibold tracking-wide uppercase text-sm">Patient Stories</span>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mt-3 mb-5">
              Loved by Hundreds
            </h2>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-8"
          >
            {testimonials.map((t, i) => (
              <motion.div
                key={i}
                variants={fadeInUp}
                whileHover={{ y: -5, scale: 1.02 }}
                className="p-8 rounded-3xl bg-gradient-to-b from-rose-50 to-white border border-rose-100"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(t.rating)].map((_, j) => (
                    <Star key={j} className="w-5 h-5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-slate-700 text-lg mb-6 italic">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-rose-400 to-pink-500 flex items-center justify-center text-white font-bold">
                    {t.author[0]}
                  </div>
                  <span className="font-semibold text-slate-800">{t.author}</span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-rose-500 to-pink-600 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-64 h-64 rounded-full border-2 border-white" />
          <div className="absolute bottom-10 right-10 w-80 h-80 rounded-full border-2 border-white" />
        </div>

        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/20 backdrop-blur mb-8"
            >
              <Smile className="w-5 h-5 text-white" />
              <span className="text-sm text-white font-medium">Now welcoming new patients</span>
            </motion.div>

            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Your Best Smile Starts Here
            </h2>
            <p className="text-xl text-rose-100 mb-10 max-w-xl mx-auto">
              Book your visit today and experience the difference of truly personalized dental care.
            </p>

            <motion.div className="flex flex-wrap justify-center gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-4 bg-white text-rose-600 rounded-full font-bold text-lg shadow-2xl hover:bg-rose-50 transition-colors"
              >
                Book Online Now
              </motion.button>
              <motion.a
                href="tel:9045550123"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-4 bg-rose-700/50 text-white rounded-full font-bold text-lg backdrop-blur border border-white/30 hover:bg-rose-700/70 transition-colors"
              >
                Call Us Today
              </motion.a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 bg-slate-900">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-10 mb-12">
            <div>
              <h3 className="text-white font-bold text-lg mb-4">Jacksonville Dental Studio</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Modern, compassionate dental care in the heart of downtown Jacksonville.
              </p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Contact</h4>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li>(904) 555-0123</li>
                <li>hello@dentalstudio.com</li>
                <li>123 Main Street, Jax FL</li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Hours</h4>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li>Mon-Fri: 8am - 6pm</li>
                <li>Saturday: 9am - 3pm</li>
                <li>Sunday: Closed</li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li>General Dentistry</li>
                <li>Cosmetic Services</li>
                <li>Restorative Care</li>
                <li>Emergency Visits</li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-500 text-sm">
              © 2026 Emsel Pehlic. Concept project for portfolio demonstration.
            </p>
            <motion.a
              href="/"
              whileHover={{ x: 4 }}
              className="inline-flex items-center gap-2 text-rose-400 hover:text-rose-300 transition-colors font-medium"
            >
              View More Work <ArrowUpRight className="w-4 h-4" />
            </motion.a>
          </div>
        </div>
      </footer>
    </div>
  );
}
