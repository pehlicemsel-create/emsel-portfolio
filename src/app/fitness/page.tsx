"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import {
  ArrowLeft, Play, Calendar, Users, Zap, Clock, Check,
  ArrowRight, Star, Trophy, Heart, Activity, ChevronRight
} from "lucide-react";

const fadeInUp = {
  initial: { opacity: 0, y: 50 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
};

const staggerContainer = {
  animate: {
    transition: { staggerChildren: 0.1 },
  },
};

const classes = [
  {
    name: "Equinox Flow",
    type: "Yoga",
    duration: "60 min",
    level: "All Levels",
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=500&h=600&fit=crop",
  },
  {
    name: "Precision Run",
    type: "Cardio",
    duration: "45 min",
    level: "Intermediate",
    image: "https://images.unsplash.com/photo-1596727147705-54a9d0c20963?w=500&h=600&fit=crop",
  },
  {
    name: "Strength Lab",
    type: "Strength",
    duration: "50 min",
    level: "All Levels",
    image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=500&h=600&fit=crop",
  },
  {
    name: "Fight Club",
    type: "Boxing",
    duration: "45 min",
    level: "Intermediate",
    image: "https://images.unsplash.com/photo-1599058945522-28d584b6f0ff?w=500&h=600&fit=crop",
  },
];

const trainers = [
  {
    name: "Marcus Chen",
    specialty: "Strength & Conditioning",
    image: "https://images.unsplash.com/photo-1567013127542-490d757e51fc?w=400&h=500&fit=crop",
  },
  {
    name: "Sarah Williams",
    specialty: "Yoga & Mobility",
    image: "https://images.unsplash.com/photo-1518611011031-7d681f993040?w=400&h=500&fit=crop",
  },
  {
    name: "Jordan Blake",
    specialty: "HIIT & Boxing",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=500&fit=crop",
  },
];

const amenities = [
  "Luxury Locker Rooms",
  "Towel Service",
  "Premium Toiletries",
  "Recovery Lounge",
  "Nutrition Bar",
  "Member Lounge",
];

export default function Fitness() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: containerRef });
  const heroOpacity = useTransform(scrollYProgress, [0, 0.4], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.4], [1, 1.05]);

  return (
    <div ref={containerRef} className="min-h-screen bg-black text-white font-sans pt-20">
      {/* Progress bar */}
      <motion.div
        style={{ scaleX: scrollYProgress }}
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-500 via-orange-500 to-red-500 origin-left z-50"
      />

      {/* Back button */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="fixed top-24 left-6 z-40"
      >
        <motion.a
          href="/"
          whileHover={{ x: -4 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur border border-white/20 text-white hover:bg-white/20 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="text-sm font-medium">Back</span>
        </motion.a>
      </motion.div>

      {/* Hero Section - Fullscreen dramatic */}
      <motion.section
        style={{ opacity: heroOpacity }}
        className="relative min-h-[90vh] flex items-center overflow-hidden"
      >
        {/* Background video/image with overlay */}
        <motion.div
          style={{ scale: heroScale }}
          className="absolute inset-0 z-0"
        >
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent z-10" />
          <img
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1920&h=1080&fit=crop"
            alt="Premium fitness studio"
            className="w-full h-full object-cover"
          />
        </motion.div>

        <div className="max-w-7xl mx-auto px-6 py-20 relative z-10 w-full">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex items-center gap-2 mb-6"
            >
              <div className="h-px w-8 bg-amber-500" />
              <span className="text-amber-500 text-sm tracking-[0.2em] uppercase">
                First Coast Fitness
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="text-6xl md:text-7xl lg:text-8xl font-bold leading-[0.9] mb-8"
            >
              ELEVATE
              <br />
              <span className="text-amber-500">YOUR STANDARD</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="text-xl text-gray-300 mb-10 max-w-xl leading-relaxed"
            >
              A premium training experience where expert coaching meets
              world-class facilities. This is fitness, refined.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-wrap gap-4"
            >
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-3 px-8 py-4 bg-amber-500 text-black font-semibold hover:bg-amber-400 transition-colors"
              >
                Start Free Trial
                <ArrowRight className="w-5 h-5" />
              </motion.button>
              <motion.a
                href="#classes"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-3 px-8 py-4 bg-transparent text-white font-semibold border border-white/30 hover:border-white/60 transition-colors"
              >
                <Play className="w-5 h-5" />
                Explore Classes
              </motion.a>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Stats Bar */}
      <section className="py-8 border-y border-white/10 bg-zinc-900/50">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {[
              { value: "25+", label: "Classes Weekly" },
              { value: "5", label: "Expert Trainers" },
              { value: "500+", label: "Active Members" },
              { value: "4.9", label: "Member Rating" },
            ].map((stat) => (
              <motion.div
                key={stat.label}
                variants={fadeInUp}
                className="text-center md:text-left"
              >
                <p className="text-3xl md:text-4xl font-bold text-amber-500">{stat.value}</p>
                <p className="text-gray-400 text-sm mt-1">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Classes Section */}
      <section id="classes" className="py-24 bg-black">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex justify-between items-end mb-16"
          >
            <div>
              <span className="text-amber-500 text-sm tracking-wide uppercase">Our Classes</span>
              <h2 className="text-4xl md:text-5xl font-bold text-white mt-2">
                Find Your Practice
              </h2>
            </div>
            <motion.a
              href="#"
              whileHover={{ x: 4 }}
              className="text-gray-400 hover:text-white transition-colors flex items-center gap-2"
            >
              Full schedule <ChevronRight className="w-5 h-5" />
            </motion.a>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {classes.map((cls) => (
              <motion.div
                key={cls.name}
                variants={fadeInUp}
                whileHover={{ y: -8, scale: 1.02 }}
                className="group cursor-pointer"
              >
                <div className="aspect-[4/5] relative overflow-hidden mb-4">
                  <img
                    src={cls.image}
                    alt={cls.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-white/20 backdrop-blur text-xs font-medium uppercase tracking-wide">
                      {cls.type}
                    </span>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <h3 className="text-xl font-bold mb-2">{cls.name}</h3>
                    <div className="flex items-center gap-4 text-sm text-gray-300">
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {cls.duration}
                      </span>
                      <span>{cls.level}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Trainers Section */}
      <section className="py-24 bg-zinc-900">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-amber-500 text-sm tracking-wide uppercase">Expert Guidance</span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mt-2 mb-5">
              World-Class Trainers
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Our coaches are certified experts dedicated to helping you
              achieve your highest potential.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-8"
          >
            {trainers.map((trainer) => (
              <motion.div
                key={trainer.name}
                variants={fadeInUp}
                whileHover={{ y: -8 }}
                className="group"
              >
                <div className="aspect-[3/4] overflow-hidden mb-5 bg-zinc-800">
                  <img
                    src={trainer.image}
                    alt={trainer.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <h3 className="text-xl font-bold text-white">{trainer.name}</h3>
                <p className="text-amber-500 text-sm mt-1">{trainer.specialty}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Amenities Section */}
      <section className="py-24 bg-black">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-amber-500 text-sm tracking-wide uppercase">The Experience</span>
              <h2 className="text-4xl md:text-5xl font-bold text-white mt-2 mb-6">
                Beyond the Workout
              </h2>
              <p className="text-gray-400 text-lg mb-10 leading-relaxed">
                We've curated every detail to create a fitness experience that
                feels less like a gym and more like a sanctuary for your wellbeing.
              </p>

              <div className="grid grid-cols-2 gap-4">
                {amenities.map((amenity) => (
                  <motion.div
                    key={amenity}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="flex items-center gap-3"
                  >
                    <div className="w-2 h-2 bg-amber-500 rounded-full" />
                    <span className="text-gray-300">{amenity}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-4"
            >
              <div className="aspect-[3/4] rounded-2xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=400&h=500&fit=crop"
                  alt="Luxury locker room"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="aspect-[3/4] rounded-2xl overflow-hidden pt-8">
                <img
                  src="https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=400&h=500&fit=crop"
                  alt="Recovery lounge"
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Membership Section */}
      <section className="py-24 bg-zinc-900">
        <div className="max-w-5xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-amber-500 text-sm tracking-wide uppercase">Membership</span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mt-2 mb-5">
              Choose Your Path
            </h2>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 gap-6"
          >
            {/* Classic */}
            <motion.div
              variants={fadeInUp}
              className="p-10 rounded-2xl border border-white/10 bg-black/50"
            >
              <h3 className="text-2xl font-bold text-white mb-2">Classic</h3>
              <p className="text-gray-400 text-sm mb-6">Essential access for dedicated training</p>
              <div className="flex items-baseline gap-1 mb-8">
                <span className="text-5xl font-bold text-white">$129</span>
                <span className="text-gray-400">/month</span>
              </div>
              <ul className="space-y-4 mb-8">
                {[
                  "Unlimited group classes",
                  "Gym floor access",
                  "Locker room access",
                  "Member app access",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-gray-300">
                    <Check className="w-5 h-5 text-amber-500" />
                    {item}
                  </li>
                ))}
              </ul>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-4 border border-white/30 text-white font-semibold hover:border-white/60 transition-colors"
              >
                Get Started
              </motion.button>
            </motion.div>

            {/* Premium */}
            <motion.div
              variants={fadeInUp}
              className="relative p-10 rounded-2xl border border-amber-500/50 bg-gradient-to-b from-amber-500/10 to-transparent"
            >
              <div className="absolute top-0 right-0 px-4 py-2 bg-amber-500 text-black text-xs font-bold uppercase tracking-wide rounded-bl-xl rounded-tr-xl">
                Most Popular
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Premium</h3>
              <p className="text-gray-400 text-sm mb-6">The complete First Coast experience</p>
              <div className="flex items-baseline gap-1 mb-8">
                <span className="text-5xl font-bold text-white">$199</span>
                <span className="text-gray-400">/month</span>
              </div>
              <ul className="space-y-4 mb-8">
                {[
                  "Everything in Classic",
                  "1 personal training session/month",
                  "Recovery lounge access",
                  "Guest privileges (2/month)",
                  "Priority class booking",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-gray-300">
                    <Check className="w-5 h-5 text-amber-500" />
                    {item}
                  </li>
                ))}
              </ul>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-4 bg-amber-500 text-black font-semibold hover:bg-amber-400 transition-colors"
              >
                Start Free Trial
              </motion.button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-amber-500 to-orange-600 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-64 h-64 rounded-full border-2 border-black" />
          <div className="absolute bottom-10 right-10 w-96 h-96 rounded-full border-2 border-black" />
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
              className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-black/20 backdrop-blur mb-8"
            >
              <Zap className="w-5 h-5 text-black" />
              <span className="text-sm text-black font-medium">Limited spots available</span>
            </motion.div>

            <h2 className="text-4xl md:text-6xl font-bold text-black mb-6">
              YOUR FIRST CLASS IS ON US
            </h2>
            <p className="text-xl text-black/80 mb-10 max-w-xl mx-auto">
              Experience the difference of premium training. No commitment,
              no pressure — just your best workout ever.
            </p>

            <motion.div className="flex flex-wrap justify-center gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-4 bg-black text-white font-bold text-lg hover:bg-zinc-900 transition-colors"
              >
                Claim Free Trial
              </motion.button>
              <motion.a
                href="#classes"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-4 bg-white/20 backdrop-blur text-black font-bold text-lg border border-black/20 hover:bg-white/30 transition-colors"
              >
                View Schedule
              </motion.a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 bg-black border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div className="md:col-span-2">
              <h3 className="text-xl font-bold text-white mb-4">FIRST COAST FITNESS</h3>
              <p className="text-gray-400 max-w-sm">
                Premium training studio in Jacksonville. Where expert coaching
                meets world-class facilities.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Explore</h4>
              <ul className="space-y-3 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Classes</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Trainers</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Membership</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Schedule</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Contact</h4>
              <ul className="space-y-3 text-gray-400">
                <li>(904) 555-0199</li>
                <li>hello@firstcoastfitness.com</li>
                <li>123 Fitness Way, Jax FL</li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-sm">
              © 2026 Emsel Pehlic. Concept project for portfolio demonstration.
            </p>
            <motion.a
              href="/"
              whileHover={{ x: 4 }}
              className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
            >
              View More Work <ArrowRight className="w-4 h-4" />
            </motion.a>
          </div>
        </div>
      </footer>
    </div>
  );
}
