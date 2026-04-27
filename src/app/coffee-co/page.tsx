"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import {
  ArrowLeft, ShoppingBag, Coffee, Truck, Droplets, Clock,
  ArrowRight, Plus, Minus, Star, Leaf, MapPin, Heart
} from "lucide-react";

const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
};

const staggerContainer = {
  animate: {
    transition: { staggerChildren: 0.08 },
  },
};

const products = [
  {
    name: "House Blend",
    origin: "Colombia & Ethiopia",
    notes: "Chocolate, Citrus, Caramel",
    price: 16,
    image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=600&h=600&fit=crop",
    badge: "Bestseller",
  },
  {
    name: "Single Origin Ethiopia",
    origin: "Yirgacheffe Region",
    notes: "Floral, Bergamot, Lemon",
    price: 22,
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&h=600&fit=crop",
    badge: "Limited",
  },
  {
    name: "Espresso Roast",
    origin: "Brazil & Guatemala",
    notes: "Nutty, Cocoa, Honey",
    price: 18,
    image: "https://images.unsplash.com/photo-1511920170033-f8396924c348?w=600&h=600&fit=crop",
    badge: null,
  },
  {
    name: "Decaf Mountain Water",
    origin: "Peru",
    notes: "Smooth, Mild, Sweet",
    price: 17,
    image: "https://images.unsplash.com/photo-1512568400610-62da28bc8a13?w=600&h=600&fit=crop",
    badge: "New",
  },
];

const brewingMethods = [
  {
    title: "Pour Over",
    time: "3-4 min",
    desc: "Clean, nuanced flavors",
    image: "https://images.unsplash.com/photo-1541167758940-c7b2079a7716?w=500&h=600&fit=crop",
  },
  {
    title: "French Press",
    time: "4 min",
    desc: "Full-bodied, rich texture",
    image: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=500&h=600&fit=crop",
  },
  {
    title: "Espresso",
    time: "25-30 sec",
    desc: "Intense, concentrated",
    image: "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=500&h=600&fit=crop",
  },
];

export default function CoffeeCo() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: containerRef });
  const heroOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 0.3], [0, 60]);
  const [cartCount, setCartCount] = useState(0);

  return (
    <div ref={containerRef} className="min-h-screen bg-stone-50 text-stone-900 font-sans pt-20">
      {/* Minimalist progress bar */}
      <motion.div
        style={{ scaleX: scrollYProgress }}
        className="fixed top-0 left-0 right-0 h-0.5 bg-stone-900 origin-left z-50"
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
          className="inline-flex items-center gap-2 px-4 py-2 text-stone-600 hover:text-stone-900 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="text-sm font-medium">Back</span>
        </motion.a>
      </motion.div>

      {/* Cart indicator */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="fixed top-24 right-6 z-40"
      >
        <button className="relative p-3 rounded-full hover:bg-stone-200 transition-colors">
          <ShoppingBag className="w-5 h-5 text-stone-700" />
          {cartCount > 0 && (
            <span className="absolute -top-1 -right-1 w-5 h-5 bg-stone-900 text-white text-xs rounded-full flex items-center justify-center">
              {cartCount}
            </span>
          )}
        </button>
      </motion.div>

      {/* Hero Section */}
      <motion.section
        style={{ opacity: heroOpacity, y: heroY }}
        className="min-h-[85vh] flex items-center relative"
      >
        <div className="max-w-7xl mx-auto px-6 py-20">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            >
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="inline-block text-stone-500 text-sm tracking-[0.2em] uppercase mb-6"
              >
                Jacksonville Small Batch Roasters
              </motion.span>

              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.9 }}
                className="text-6xl md:text-7xl lg:text-8xl font-semibold text-stone-900 leading-[0.95] mb-8"
              >
                Coffee,
                <br />
                <span className="text-stone-400">Crafted Simply</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="text-lg text-stone-600 mb-10 max-w-md leading-relaxed"
              >
                We source exceptional beans directly from farmers,
                roast in small batches, and deliver fresh to your door.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.8 }}
                className="flex flex-wrap gap-4"
              >
                <motion.a
                  href="#shop"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex items-center gap-3 px-8 py-4 bg-stone-900 text-white rounded-none font-medium hover:bg-stone-800 transition-colors"
                >
                  Shop Coffee
                  <ArrowRight className="w-4 h-4" />
                </motion.a>
                <motion.a
                  href="#subscribe"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex items-center gap-3 px-8 py-4 bg-white text-stone-900 rounded-none font-medium border border-stone-300 hover:border-stone-400 transition-colors"
                >
                  Subscribe & Save
                </motion.a>
              </motion.div>
            </motion.div>

            {/* Hero Image - Clean, centered */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, delay: 0.2 }}
              className="relative flex justify-center lg:justify-end"
            >
              <div className="aspect-[4/5] w-full max-w-md overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=800&h=1000&fit=crop"
                  alt="Fresh roasted coffee"
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Values Strip */}
      <section className="py-6 border-y border-stone-200 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {[
              { icon: Leaf, text: "Direct Trade" },
              { icon: Coffee, text: "Roasted Fresh" },
              { icon: Truck, text: "Free Shipping $50+" },
              { icon: Clock, text: "Shipped Within 24hrs" },
            ].map((item, i) => (
              <motion.div
                key={item.text}
                variants={fadeInUp}
                className="flex items-center gap-3"
              >
                <item.icon className="w-5 h-5 text-stone-400" />
                <span className="text-stone-700 text-sm font-medium">{item.text}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Products Grid */}
      <section id="shop" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex justify-between items-end mb-16"
          >
            <div>
              <span className="text-stone-500 text-sm tracking-wide uppercase">Our Coffee</span>
              <h2 className="text-4xl font-semibold text-stone-900 mt-2">Fresh Roasted</h2>
            </div>
            <motion.a
              href="#"
              whileHover={{ x: 4 }}
              className="text-stone-600 hover:text-stone-900 transition-colors flex items-center gap-2"
            >
              View all <ArrowRight className="w-4 h-4" />
            </motion.a>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12"
          >
            {products.map((product) => (
              <motion.div
                key={product.name}
                variants={fadeInUp}
                whileHover={{ y: -8 }}
                className="group cursor-pointer"
              >
                <div className="relative aspect-square mb-4 overflow-hidden bg-stone-100">
                  {product.badge && (
                    <span className="absolute top-3 left-3 z-10 px-3 py-1 bg-stone-900 text-white text-xs font-medium tracking-wide">
                      {product.badge}
                    </span>
                  )}
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <motion.button
                    initial={{ opacity: 0, y: 20 }}
                    whileHover={{ opacity: 1, y: 0 }}
                    onClick={() => setCartCount(c => c + 1)}
                    className="absolute bottom-0 left-0 right-0 py-4 bg-stone-900/90 text-white text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    Add to Cart
                  </motion.button>
                </div>
                <h3 className="text-lg font-medium text-stone-900">{product.name}</h3>
                <p className="text-sm text-stone-500 mt-1">{product.origin}</p>
                <p className="text-xs text-stone-400 mt-2">{product.notes}</p>
                <p className="text-stone-900 font-medium mt-3">${product.price}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 bg-stone-900 text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-2 lg:order-1"
            >
              <div className="grid grid-cols-2 gap-4">
                <div className="aspect-[3/4] overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=400&h=500&fit=crop"
                    alt="Coffee roasting"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="aspect-[3/4] overflow-hidden pt-8">
                  <img
                    src="https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=400&h=500&fit=crop"
                    alt="Coffee beans"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="order-1 lg:order-2"
            >
              <span className="text-stone-400 text-sm tracking-wide uppercase">Our Story</span>
              <h2 className="text-4xl md:text-5xl font-semibold text-white mt-2 mb-6">
                From Farm to Cup
              </h2>
              <p className="text-stone-300 text-lg mb-6 leading-relaxed">
                We believe great coffee starts at the source. That's why we build
                direct relationships with farmers who share our commitment to
                quality and sustainability.
              </p>
              <p className="text-stone-300 text-lg mb-10 leading-relaxed">
                Every batch is roasted in our Jacksonville facility within 48 hours
                of shipping, ensuring you receive coffee at its peak flavor.
              </p>

              <div className="space-y-4">
                {[
                  { icon: Droplets, title: "Ethically Sourced", desc: "Direct trade, fair prices" },
                  { icon: Coffee, title: "Small Batch Roasted", desc: "Roasted to order" },
                  { icon: Heart, title: "Freshness Guaranteed", desc: "Shipped within 24 hours" },
                ].map((item) => (
                  <div key={item.title} className="flex items-start gap-4">
                    <item.icon className="w-6 h-6 text-stone-400 mt-1" />
                    <div>
                      <h4 className="text-white font-medium">{item.title}</h4>
                      <p className="text-stone-400 text-sm">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Brewing Guides */}
      <section className="py-24 bg-stone-50">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-stone-500 text-sm tracking-wide uppercase">Brew Better</span>
            <h2 className="text-4xl font-semibold text-stone-900 mt-2 mb-5">
              The Art of Brewing
            </h2>
            <p className="text-stone-600 text-lg max-w-2xl mx-auto">
              Great coffee deserves great preparation. Explore our brewing guides.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-8"
          >
            {brewingMethods.map((method) => (
              <motion.div
                key={method.title}
                variants={fadeInUp}
                whileHover={{ y: -8 }}
                className="group cursor-pointer"
              >
                <div className="aspect-[4/5] overflow-hidden mb-5 bg-stone-200">
                  <img
                    src={method.image}
                    alt={method.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="flex items-center gap-4 mb-2">
                  <h3 className="text-xl font-medium text-stone-900">{method.title}</h3>
                  <span className="text-xs text-stone-500 bg-stone-200 px-2 py-1 rounded-full">
                    {method.time}
                  </span>
                </div>
                <p className="text-stone-600">{method.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Subscription CTA */}
      <section id="subscribe" className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <motion.div
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ duration: 3, repeat: Infinity, repeatDelay: 2 }}
              className="inline-block mb-6"
            >
              <Coffee className="w-12 h-12 text-stone-900" />
            </motion.div>

            <h2 className="text-4xl md:text-5xl font-semibold text-stone-900 mb-4">
              Never Run Out
            </h2>
            <p className="text-stone-600 text-lg mb-10 max-w-xl mx-auto">
              Subscribe and save 15% on every order. Choose your beans,
              set your schedule, and we'll deliver fresh coffee automatically.
            </p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex flex-col sm:flex-row gap-3 justify-center"
            >
              <input
                type="email"
                placeholder="Enter your email"
                className="px-6 py-4 w-full sm:w-80 bg-stone-50 border border-stone-300 text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-stone-900"
              />
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="px-8 py-4 bg-stone-900 text-white font-medium hover:bg-stone-800 transition-colors"
              >
                Get 15% Off
              </motion.button>
            </motion.div>

            <p className="text-stone-500 text-sm mt-6">
              Free shipping on all subscriptions. Cancel anytime.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 bg-stone-900 text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div className="md:col-span-2">
              <h3 className="text-2xl font-semibold mb-4">River City Coffee Co.</h3>
              <p className="text-stone-400 max-w-sm">
                Small batch coffee roasters in Jacksonville, Florida.
                Committed to quality, sustainability, and community.
              </p>
            </div>
            <div>
              <h4 className="font-medium mb-4">Shop</h4>
              <ul className="space-y-3 text-stone-400">
                <li><a href="#" className="hover:text-white transition-colors">All Coffee</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Subscriptions</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Equipment</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Gift Cards</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-4">Visit Us</h4>
              <ul className="space-y-3 text-stone-400">
                <li className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  Downtown Jacksonville
                </li>
                <li>Mon-Fri: 7am - 5pm</li>
                <li>Sat-Sun: 8am - 4pm</li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-stone-800 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-stone-500 text-sm">
              © 2026 Emsel Pehlic. Concept project for portfolio demonstration.
            </p>
            <motion.a
              href="/"
              whileHover={{ x: 4 }}
              className="inline-flex items-center gap-2 text-stone-400 hover:text-white transition-colors"
            >
              View More Work <ArrowRight className="w-4 h-4" />
            </motion.a>
          </div>
        </div>
      </footer>
    </div>
  );
}
