"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { GraduationCap, Menu, X, Moon, Sun } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useTheme } from "next-themes";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { theme, setTheme } = useTheme();
  
  // To avoid hydration mismatch for theme toggle
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Destinations", href: "#destinations" },
    { name: "Leadership", href: "#leadership" },
  ];

  return (
    <nav className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled ? "py-4 bg-white/80 dark:bg-[#060B19]/80 backdrop-blur-xl border-b border-slate-200 dark:border-white/10 shadow-sm" : "py-6 bg-transparent"}`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          <Link href="/" className="flex items-center gap-2 group">
             <div className="w-10 h-10 bg-brand-gold rounded-full flex items-center justify-center transform group-hover:scale-110 transition-transform">
               <GraduationCap className="w-6 h-6 text-brand-navy" />
             </div>
             <span className={`text-2xl font-display font-bold tracking-wider ${scrolled ? "text-slate-900 dark:text-white" : "text-white"}`}>
               WINGSIR
             </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <div className="flex items-center gap-6">
              {links.map(link => (
                <Link 
                  key={link.name} 
                  href={link.href}
                  className={`text-sm font-semibold hover:text-brand-gold transition-colors ${scrolled ? "text-slate-600 dark:text-slate-300" : "text-white/90"}`}
                >
                  {link.name}
                </Link>
              ))}
            </div>
            
            <div className="flex items-center gap-4 border-l border-white/20 pl-4">
               {mounted && (
                 <button 
                   onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                   className={`p-2 rounded-full transition-colors ${scrolled ? "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800" : "text-white hover:bg-white/10"}`}
                 >
                   {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                 </button>
               )}
               <Link 
                 href="#contact" 
                 className="px-6 py-2.5 rounded-full bg-brand-gold hover:bg-yellow-400 text-brand-navy font-bold text-sm transition-transform hover:scale-105"
               >
                 Book Consult
               </Link>
            </div>
          </div>

          {/* Mobile Toggle */}
          <button 
            className="md:hidden p-2 text-brand-gold"
            onClick={() => setMobileMenuOpen(true)}
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-50 bg-white dark:bg-[#060B19] p-6 flex flex-col"
          >
             <div className="flex justify-between items-center mb-10">
               <div className="flex items-center gap-2">
                 <div className="w-10 h-10 bg-brand-gold rounded-full flex items-center justify-center">
                   <GraduationCap className="w-6 h-6 text-brand-navy" />
                 </div>
                 <span className="text-xl font-display font-bold text-slate-900 dark:text-white tracking-wider">
                   WINGSIR
                 </span>
               </div>
               <button onClick={() => setMobileMenuOpen(false)} className="p-2 text-slate-500">
                 <X className="w-6 h-6" />
               </button>
             </div>
             
             <div className="flex flex-col gap-6 text-xl font-semibold mb-10">
               {links.map(link => (
                 <Link 
                   key={link.name} 
                   href={link.href}
                   onClick={() => setMobileMenuOpen(false)}
                   className="text-slate-900 dark:text-white"
                 >
                   {link.name}
                 </Link>
               ))}
             </div>

             <div className="mt-auto flex flex-col gap-4">
                {mounted && (
                 <button 
                   onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                   className="p-4 rounded-xl bg-slate-100 dark:bg-slate-900 flex justify-center text-slate-700 dark:text-slate-300"
                 >
                   {theme === 'dark' ? <span className="flex items-center gap-2"><Sun className="w-5 h-5"/> Light Mode</span> : <span className="flex items-center gap-2"><Moon className="w-5 h-5"/> Dark Mode</span>}
                 </button>
               )}
               <Link href="#contact" onClick={() => setMobileMenuOpen(false)} className="w-full py-4 text-center rounded-xl bg-brand-gold text-brand-navy font-bold">
                 Book Consultation
               </Link>
             </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
