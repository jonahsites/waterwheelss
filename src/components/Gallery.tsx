/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";

export function Gallery() {
  const images = [
    "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1567891745344-711bc1810b6a?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1534073828943-f801091bb18c?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1454496522488-7a8e488e8606?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1605281317010-fe5ffe798156?auto=format&fit=crop&q=80&w=800"
  ];

  return (
    <section id="gallery" className="py-32 px-6 bg-studio-black overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20 text-right">
          <h2 className="serif text-5xl uppercase tracking-tighter">The Fleet</h2>
          <p className="cursive text-2xl text-studio-muted">Captured moments of maritime excellence</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8">
          {images.map((src, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`relative overflow-hidden aspect-[3/4] ${i === 1 || i === 4 ? 'translate-y-12' : ''}`}
            >
              <img 
                src={src} 
                alt={`Prime Society Vessel ${i + 1}`} 
                className="w-full h-full object-cover grayscale brightness-75 hover:grayscale-0 hover:brightness-100 transition-all duration-700 cursor-crosshair"
              />
              <div className="absolute inset-0 border border-studio-white/5 pointer-events-none"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
