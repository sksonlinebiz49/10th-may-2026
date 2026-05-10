"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { SITE_IMAGES } from "@/lib/images";
import { ArrowRight, PlaneTakeoff, GraduationCap, Globe } from "lucide-react";
import Link from "next/link";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src={SITE_IMAGES.heroBackground}
          alt="International Students"
          fill
          className="object-cover object-center"
          priority
        />
        {/* Navy/Blue Gradient Overlay - adjust opacity for brightness */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#060B19]/90 via-[#0a192f]/80 to-blue-900/40" />
      </div>

      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center">
        <div className="max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/20 bg-white/10 backdrop-blur-md mb-8"
          >
            <PlaneTakeoff className="w-4 h-4 text-brand-gold" />
            <span className="text-sm font-medium text-white tracking-wide uppercase">Your Global Journey Starts Here</span>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-6xl lg:text-7xl font-display font-bold text-white leading-tight mb-6"
          >
            Find Every Solution,
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-gold via-yellow-200 to-brand-gold">
              From Applications to Accommodations
            </span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg md:text-xl text-slate-300 leading-relaxed max-w-3xl mx-auto mb-10"
          >
            WINGSIR-ABROAD LLP is a Delhi-headquartered overseas education and visa support firm 
            helping students study in the USA, Canada, UK, Australia, and Europe with trusted counselling, 
            visa guidance, and global admission support.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link href="#services" className="px-8 py-4 rounded-full bg-brand-gold hover:bg-yellow-400 text-slate-900 font-bold transition-all shadow-[0_0_20px_rgba(251,191,36,0.3)] hover:shadow-[0_0_30px_rgba(251,191,36,0.5)] transform hover:-translate-y-1 w-full sm:w-auto text-center flex items-center justify-center gap-2">
              Start Your Study Abroad Journey <ArrowRight className="w-5 h-5" />
            </Link>
            <Link href="#contact" className="px-8 py-4 rounded-full border border-white/30 bg-white/5 hover:bg-white/20 backdrop-blur-md text-white font-semibold transition-all w-full sm:w-auto text-center">
              Free Counselling
            </Link>
            <Link href="#contact" className="px-8 py-4 rounded-full border border-white/30 bg-white/5 hover:bg-white/20 backdrop-blur-md text-white font-semibold transition-all w-full sm:w-auto text-center hidden md:block">
              Book Visa Consultation
            </Link>
          </motion.div>
        </div>

        {/* Floating Glass Cards */}
        <div className="mt-20 w-full grid grid-cols-2 md:grid-cols-5 gap-4">
          {[
            { tag: "USA Admissions", icon: GraduationCap },
            { tag: "Canada Study Visa", icon: Globe },
            { tag: "UK Universities", icon: GraduationCap },
            { tag: "Australia PR Pathways", icon: PlaneTakeoff },
            { tag: "Europe Study Programs", icon: Globe },
          ].map((item, i) => (
            <motion.div
              key={item.tag}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.8 + i * 0.1 }}
              whileHover={{ y: -5 }}
              className="glass-card flex flex-col items-center justify-center text-center p-4 rounded-2xl md:col-span-1"
            >
              <item.icon className="w-6 h-6 text-brand-gold mb-2" />
              <span className="text-white text-sm font-medium">{item.tag}</span>
            </motion.div>
          ))}
        </div>
      </div>
      
      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 w-full h-32 bg-gradient-to-t from-slate-50 dark:from-[#060B19] to-transparent z-10" />
    </section>
  );
}
