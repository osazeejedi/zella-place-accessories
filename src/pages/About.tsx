import React from 'react';
import { motion } from 'motion/react';

export const About = () => {
  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <p className="text-xs uppercase tracking-[0.4em] text-gold font-bold">Our Heritage</p>
            <h1 className="text-5xl md:text-7xl font-serif leading-tight">
              Crafting Moments <br />
              <span className="italic">Since MMXXIV</span>
            </h1>
            <div className="space-y-6 text-luxury-black/70 leading-relaxed font-light">
              <p>
                Zella Place Accessories was born from a singular vision: to redefine the relationship between time and elegance. Founded in 2024, our journey began with a small collection of vintage-inspired timepieces and has since evolved into a premier destination for luxury accessories.
              </p>
              <p>
                We believe that a watch is more than just a tool for measuring time—it is a statement of character, a piece of engineering art, and a legacy to be passed down through generations.
              </p>
              <p>
                Every item in our collection is hand-selected for its exceptional quality, unique design, and the story it tells. From the intricate movements of our mechanical watches to the fine stitching of our leather goods, excellence is our only standard.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-8 pt-8">
              <div>
                <p className="text-3xl font-serif text-gold">500+</p>
                <p className="text-[10px] uppercase tracking-widest text-luxury-black/40 font-bold">Curated Items</p>
              </div>
              <div>
                <p className="text-3xl font-serif text-gold">15k</p>
                <p className="text-[10px] uppercase tracking-widest text-luxury-black/40 font-bold">Happy Clients</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1509114397022-ed747cca3f65?auto=format&fit=crop&q=80&w=1000"
                alt="Watchmaker"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-8 -left-8 bg-white p-8 rounded-2xl shadow-xl max-w-xs hidden md:block">
              <p className="font-serif text-lg italic mb-2">"Quality is not an act, it is a habit."</p>
              <p className="text-[10px] uppercase tracking-widest text-luxury-black/40 font-bold">— Aristotle</p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};
