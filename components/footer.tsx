"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { GraduationCap, Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#050A15] border-t border-brand-gold/20 pt-20 pb-10 relative overflow-hidden">
      {/* Decorative Light Effect down at the bottom */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-[1px] bg-gradient-to-r from-transparent via-brand-gold/50 to-transparent" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-brand-gold rounded-full flex items-center justify-center">
                <GraduationCap className="w-6 h-6 text-brand-navy" />
              </div>
              <span className="text-xl font-display font-bold text-white tracking-wider">
                WINGSIR
              </span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              Premium overseas education and visa support firm. 
              Find every solution, from applications to accommodations.
            </p>
            <div className="flex items-center gap-4">
               <SocialIcon icon={Facebook} />
               <SocialIcon icon={Twitter} />
               <SocialIcon icon={Instagram} />
               <SocialIcon icon={Linkedin} />
            </div>
          </div>

          <div>
             <h4 className="text-white font-bold mb-6 font-display uppercase tracking-wide text-sm">Services</h4>
             <ul className="space-y-3">
               <FooterLink text="Study Abroad Counselling" href="#services" />
               <FooterLink text="Admission Assistance" href="#services" />
               <FooterLink text="Student Visa Assistance" href="#services" />
               <FooterLink text="Scholarship Guidance" href="#services" />
             </ul>
          </div>

          <div>
             <h4 className="text-white font-bold mb-6 font-display uppercase tracking-wide text-sm">Destinations</h4>
             <ul className="space-y-3">
               <FooterLink text="Study in USA" href="#destinations" />
               <FooterLink text="Study in Canada" href="#destinations" />
               <FooterLink text="Study in UK" href="#destinations" />
               <FooterLink text="Study in Australia" href="#destinations" />
             </ul>
          </div>

          <div>
             <h4 className="text-white font-bold mb-6 font-display uppercase tracking-wide text-sm">Offices</h4>
             <ul className="space-y-2 text-slate-400 text-sm">
               <li><strong className="text-white">Delhi (Head Office)</strong></li>
               <li className="mb-4">123 Global Hub, New Delhi</li>
               <li><strong className="text-white">Faridabad Branch</strong></li>
               <li className="mb-4">45 Edu Tower, Faridabad</li>
               <li><strong className="text-white">Canada Branch</strong></li>
               <li>Toronto, Ontario</li>
             </ul>
          </div>

        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-sm">
            &copy; {new Date().getFullYear()} WINGSIR-ABROAD LLP. All rights reserved.
          </p>
          <p className="text-transparent bg-clip-text bg-gradient-to-r from-brand-gold to-yellow-600 font-display font-bold tracking-widest uppercase text-sm">
            Designed for Global Dreams
          </p>
        </div>
      </div>
    </footer>
  );
}

function SocialIcon({ icon: Icon }: { icon: any }) {
  return (
    <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-slate-400 hover:bg-brand-gold hover:text-brand-navy transition-colors">
      <Icon className="w-5 h-5" />
    </a>
  );
}

function FooterLink({ text, href }: { text: string, href: string }) {
  return (
    <li>
      <Link href={href} className="text-slate-400 hover:text-brand-gold transition-colors text-sm flex items-center gap-2">
        <span className="w-1.5 h-1.5 rounded-full bg-brand-gold/50" /> {text}
      </Link>
    </li>
  );
}
