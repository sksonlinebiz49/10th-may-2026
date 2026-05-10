"use client";

import { motion } from "motion/react";
import { Users, GraduationCap, CheckCircle, Globe2 } from "lucide-react";
import Image from "next/image";
import { SITE_IMAGES } from "@/lib/images";

export function About() {
  return (
    <section id="about" className="py-24 relative overflow-hidden bg-slate-50 dark:bg-[#060B19]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative rounded-[2rem] overflow-hidden aspect-[4/5] shadow-2xl glass-card-dark p-2">
               <div className="absolute inset-0 bg-gradient-to-tr from-brand-navy/60 to-transparent z-10 rounded-[1.8rem] mix-blend-overlay"></div>
               <Image 
                 src={SITE_IMAGES.graduation} 
                 alt="Graduation Success"
                 fill
                 className="object-cover rounded-[1.8rem]"
               />
               <div className="absolute bottom-6 left-6 right-6 z-20 bg-white/10 dark:bg-slate-900/60 backdrop-blur-xl border border-white/20 p-6 rounded-2xl shadow-xl">
                 <div className="flex items-center gap-4">
                   <div className="w-12 h-12 bg-brand-gold rounded-full flex items-center justify-center">
                     <GraduationCap className="w-6 h-6 text-brand-navy" />
                   </div>
                   <div>
                     <h4 className="text-white font-bold text-lg">Toronto-based Lawyers</h4>
                     <p className="text-brand-silver text-sm">Legal-strength support</p>
                   </div>
                 </div>
               </div>
            </div>
            
            {/* Decors */}
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-brand-blue/30 rounded-full blur-3xl -z-10"></div>
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-brand-gold/20 rounded-full blur-3xl -z-10"></div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-900 dark:text-white mb-6">
              Empowering Global <br />
              <span className="text-gradient-blue dark:text-transparent dark:bg-clip-text dark:bg-gradient-to-r dark:from-brand-gold dark:to-yellow-200">Education Dreams</span>
            </h2>
            
            <div className="prose prose-lg dark:prose-invert text-slate-600 dark:text-slate-300 mb-8">
              <p>
                WINGSIR-ABROAD LLP has its head office in Delhi with branches in Canada, Faridabad and Agra, 
                providing easy access to expert study abroad counselling across NCR. Our counsellors are UK agent 
                and counsellor training certificate awardees, ensuring ethical and professional guidance.
              </p>
              <p>
                Backed by a Toronto-based attorney firm, we provide legal-strength support for Canadian study 
                permits and immigration procedures. Through ApplyBoard, KC Overseas Education, Adventus.io, 
                and StudyReach.com, students gain access to thousands of international programs.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6 mt-12">
              <StatCard icon={Users} value="1000+" label="Students Guided" delay={0} />
              <StatCard icon={CheckCircle} value="500+" label="Visa Successes" delay={0.1} />
              <StatCard icon={Globe2} value="40+" label="Global University Network" delay={0.2} />
              <StatCard icon={GraduationCap} value="100%" label="Trusted Support" delay={0.3} />
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  );
}

function StatCard({ icon: Icon, value, label, delay }: { icon: any, value: string, label: string, delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.5 }}
      whileHover={{ y: -5 }}
      className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 shadow-lg hover:border-brand-gold/50 transition-colors"
    >
      <Icon className="w-8 h-8 text-brand-blue dark:text-brand-gold mb-4" />
      <h3 className="text-3xl font-display font-bold text-slate-900 dark:text-white mb-1">{value}</h3>
      <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">{label}</p>
    </motion.div>
  );
}
