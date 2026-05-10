"use client";

import { motion } from "motion/react";
import { 
  BookOpen, Building2, Map, FileSignature, 
  ScrollText, Plane, Home, Car, Route, Sparkles, FileCheck
} from "lucide-react";

const SERVICES = [
  { icon: BookOpen, title: "Study Abroad Counselling", desc: "Expert guidance to find the right path." },
  { icon: Building2, title: "University Selection", desc: "Choosing the best fit for your profile." },
  { icon: Map, title: "Admission Assistance", desc: "End-to-end application support." },
  { icon: Sparkles, title: "Scholarship Guidance", desc: "Helping you secure financial aid." },
  { icon: FileSignature, title: "SOP & Documentation", desc: "Crafting compelling statements." },
  { icon: FileCheck, title: "Student Visa Assistance", desc: "High success rate visa processing." },
  { icon: ScrollText, title: "Canada Immigration", desc: "Legal support for PR pathways." },
  { icon: Home, title: "Accommodation", desc: "Finding your home away from home." },
  { icon: Car, title: "Airport Pickup", desc: "Smooth arrival arrangements." },
  { icon: Route, title: "Career Pathway", desc: "Long-term professional planning." },
];

export function Services() {
  return (
    <section id="services" className="py-24 relative bg-slate-100 dark:bg-slate-950">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-1 rounded-full border border-brand-blue/30 bg-brand-blue/10 text-brand-blue dark:text-blue-400 font-semibold mb-4"
          >
            Premium Solutions
          </motion.div>
          
          <motion.h2 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ delay: 0.1 }}
             className="text-4xl md:text-5xl font-display font-bold text-slate-900 dark:text-white mb-4"
          >
            End-to-End <span className="text-gradient-gold">Services</span>
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-600 dark:text-slate-400 text-lg"
          >
            From the moment you decide to study abroad to your first day on campus, 
            we manage the entire process with professional precision.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {SERVICES.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05, duration: 0.4 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group relative p-6 rounded-[1.5rem] bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/5 shadow-md hover:shadow-2xl transition-all duration-300"
            >
              {/* Gold Border Glow on Hover */}
              <div className="absolute inset-0 rounded-[1.5rem] border-2 border-transparent group-hover:border-brand-gold/50 transition-colors duration-300" />
              
              <div className="w-12 h-12 rounded-xl bg-slate-50 dark:bg-slate-800 flex items-center justify-center mb-6 group-hover:bg-brand-gold/20 transition-colors">
                <service.icon className="w-6 h-6 text-brand-blue dark:text-brand-gold" />
              </div>
              
              <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 mb-2 leading-tight">
                {service.title}
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                {service.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
