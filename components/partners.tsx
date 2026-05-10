"use client";

import { motion } from "motion/react";
import Image from "next/image";

const PARTNERS = [
  { name: "ApplyBoard", logo: "https://picsum.photos/seed/partner1/200/100" },
  { name: "KC Overseas", logo: "https://picsum.photos/seed/partner2/200/100" },
  { name: "Adventus.io", logo: "https://picsum.photos/seed/partner3/200/100" },
  { name: "StudyReach", logo: "https://picsum.photos/seed/partner4/200/100" },
];

export function Partners() {
  return (
    <section className="py-20 bg-white dark:bg-[#080d1e] border-y border-slate-200 dark:border-white/5 relative overflow-hidden">
      <div className="container mx-auto px-4 z-10 relative">
        <h3 className="text-center text-sm font-bold tracking-widest text-slate-400 uppercase mb-10">
          Trusted Global Partners
        </h3>
        
        {/* Simple Auto-scroll slider using CSS/framer motion */}
        <div className="flex justify-center gap-10 md:gap-20 flex-wrap">
           {PARTNERS.map((partner, i) => (
             <motion.div 
               key={partner.name}
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ delay: i * 0.1 }}
               whileHover={{ scale: 1.1 }}
               className="glass-card dark:glass-card-dark p-6 rounded-2xl flex items-center justify-center w-full max-w-[200px]"
             >
                {/* Fallback logos to generic tech/brand style for the demo */}
                <div className="w-full flex items-center justify-center filter dark:invert opacity-70 hover:opacity-100 transition-opacity">
                   <h4 className="font-display font-bold text-xl">{partner.name}</h4>
                </div>
             </motion.div>
           ))}
        </div>
      </div>
    </section>
  );
}
