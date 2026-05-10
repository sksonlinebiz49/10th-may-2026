"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { SITE_IMAGES } from "@/lib/images";

const TEAM = [
  {
    name: "R.K. SHARMA",
    role: "Managing Director",
    desc: "A highly respected academician and administrator with decades of educational experience. He guides all departments with wisdom, professionalism, and dedication toward student success.",
    image: SITE_IMAGES.team.rkSharma
  },
  {
    name: "B.S. KASTOORIYA",
    role: "Legal Head India",
    desc: "A senior advocate and legal expert guiding students and families with trusted legal assistance related to overseas education and documentation procedures.",
    image: SITE_IMAGES.team.bsKastooriya
  },
  {
    name: "S.K. SHARMA",
    role: "Founder",
    desc: "Visionary founder committed to creating accessible international education opportunities for Indian students through ethical counselling and trusted support systems.",
    image: SITE_IMAGES.team.skSharma
  },
  {
    name: "MRS. ABHA SHARMA",
    role: "CEO",
    desc: "An inspiring leader managing operations, student success initiatives, and international coordination with professionalism and dedication.",
    image: SITE_IMAGES.team.abhaSharma
  },
  {
    name: "MRS. SUREKHA BANGIA",
    role: "Head Counsellor UK",
    desc: "A UK-certified counselling expert helping students choose the right universities, courses, and career pathways with confidence.",
    image: SITE_IMAGES.team.surekhaBangia
  },
  {
    name: "VAISHALI SHARMA",
    role: "Legal Advisor Head International",
    desc: "Providing international legal and immigration guidance for students pursuing global education opportunities.",
    image: SITE_IMAGES.team.vaishaliSharma
  },
  {
    name: "SARTHAK SHARMA",
    role: "Head Global Career Pathways",
    desc: "Helping students identify future-ready global career opportunities, international pathways, and long-term professional growth strategies.",
    image: SITE_IMAGES.team.sarthakSharma
  }
];

export function Team() {
  return (
    <section id="leadership" className="py-24 bg-slate-100 dark:bg-slate-950 relative overflow-hidden">
      
      {/* Background Ornaments */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-brand-gold/5 dark:bg-brand-gold/10 blur-[100px] rounded-full mix-blend-multiply dark:mix-blend-lighten pointer-events-none -translate-y-1/2 translate-x-1/3" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-brand-blue/10 blur-[100px] rounded-full mix-blend-multiply dark:mix-blend-lighten pointer-events-none translate-y-1/3 -translate-x-1/3" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.h2 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             className="text-4xl md:text-5xl font-display font-bold text-slate-900 dark:text-white mb-6"
          >
            Leadership <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-gold to-yellow-600">&</span> Expert Team
          </motion.h2>
          <motion.p
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ delay: 0.1 }}
             className="text-lg text-slate-600 dark:text-slate-400"
          >
            Our team combines Canadian and Indian attorneys, experienced educationists, IT professionals, 
            and social workers dedicated to student success.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-24 pt-8">
          {TEAM.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="group relative flex flex-col items-center mt-16" // mt-16 accommodates the negative margin of the cirular image
            >
              {/* Circular Pattern/Glow behind the image */}
              <div className="absolute -top-[4.5rem] w-40 h-40 bg-brand-gold/20 rounded-full blur-2xl group-hover:bg-brand-gold/40 transition-colors" />
              
              {/* Profile Image (Perfectly circular HD frame) */}
              <div className="relative w-36 h-36 -mt-[4.5rem] mb-6 z-20 rounded-full p-1 bg-gradient-to-b from-brand-gold to-yellow-600 shadow-xl transform transition-transform duration-500 group-hover:scale-110">
                <div className="w-full h-full rounded-full overflow-hidden border-4 border-slate-50 dark:border-slate-900 bg-slate-200">
                   <Image 
                     src={member.image} 
                     alt={member.name}
                     fill
                     className="object-cover"
                   />
                </div>
              </div>

              {/* Laminated Glass Rectangular Description Box */}
              <div className="w-full relative glass-card dark:glass-card-dark p-8 pt-10 pb-8 rounded-[2rem] flex-grow text-center group-hover:border-brand-gold/30 transition-all duration-300">
                {/* Spotlight hover effect (via CSS pseudo-elements/standard gradients) */}
                <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-b from-white/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1 font-display uppercase tracking-wide">
                  {member.name}
                </h3>
                <h4 className="text-sm font-semibold text-brand-blue dark:text-brand-gold mb-4">
                  {member.role}
                </h4>
                
                {/* Description - restricted to ~4-6 lines aesthetically via line-clamp if needed, but text is short */}
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {member.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
