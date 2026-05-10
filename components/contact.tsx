"use client";

import { motion } from "motion/react";
import { Phone, Mail, MapPin, Send, MessageCircle } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="py-24 bg-slate-50 dark:bg-[#040812] relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left Side: Contact Info */}
          <div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-display font-bold text-slate-900 dark:text-white mb-6"
            >
              Get In Touch With <br />
              <span className="text-gradient-blue dark:text-gradient-gold">Our Experts</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-lg text-slate-600 dark:text-slate-400 mb-12"
            >
              Start your international journey today. Our worldwide team is ready to guide you step by step.
            </motion.p>

            <div className="space-y-8">
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="flex items-start gap-4"
              >
                <div className="w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900/40 flex items-center justify-center shrink-0">
                  <Phone className="w-6 h-6 text-brand-blue dark:text-blue-400" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white text-lg mb-2">Phone</h4>
                  <div className="grid grid-cols-2 gap-2 text-slate-600 dark:text-slate-300">
                    <span>+91 76-77-78-79-16</span>
                    <span>+91 76-77-78-79-36</span>
                    <span>+91 99999-4444</span>
                    <span>+91 99999-43555</span>
                  </div>
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="flex items-start gap-4"
              >
                <div className="w-12 h-12 rounded-full bg-yellow-100 dark:bg-yellow-900/40 flex items-center justify-center shrink-0">
                  <Mail className="w-6 h-6 text-yellow-600 dark:text-brand-gold" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white text-lg mb-2">Email</h4>
                  <div className="flex flex-col gap-1 text-slate-600 dark:text-slate-300">
                    <a href="mailto:contact@wingsir-abroad.com" className="hover:text-brand-gold transition-colors">contact@wingsir-abroad.com</a>
                    <a href="mailto:info@wingsir-abroad.com" className="hover:text-brand-gold transition-colors">info@wingsir-abroad.com</a>
                  </div>
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="flex items-start gap-4"
              >
                <div className="w-12 h-12 rounded-full bg-green-100 dark:bg-emerald-900/40 flex items-center justify-center shrink-0">
                  <MapPin className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white text-lg mb-2">Office Locations</h4>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1 bg-white dark:bg-slate-800 rounded-full text-sm font-medium border border-slate-200 dark:border-white/10 shadow-sm text-slate-700 dark:text-slate-200">Delhi Head Office</span>
                    <span className="px-3 py-1 bg-white dark:bg-slate-800 rounded-full text-sm font-medium border border-slate-200 dark:border-white/10 shadow-sm text-slate-700 dark:text-slate-200">Faridabad Branch</span>
                    <span className="px-3 py-1 bg-white dark:bg-slate-800 rounded-full text-sm font-medium border border-slate-200 dark:border-white/10 shadow-sm text-slate-700 dark:text-slate-200">Agra Branch</span>
                    <span className="px-3 py-1 bg-white dark:bg-slate-800 rounded-full text-sm font-medium border border-slate-200 dark:border-white/10 shadow-sm text-slate-700 dark:text-slate-200">Canada Branch</span>
                  </div>
                </div>
              </motion.div>

            </div>
          </div>

          {/* Right Side: Form */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="flex items-center"
          >
            <div className="w-full glass-card dark:glass-card-dark p-8 md:p-10 rounded-[2rem]">
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Live Enquiry Form</h3>
              <form className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-sm font-medium text-slate-700 dark:text-slate-300">First Name</label>
                    <input type="text" className="w-full px-4 py-3 rounded-xl bg-white/50 dark:bg-slate-900/50 border border-slate-300 dark:border-white/20 focus:border-brand-gold focus:ring-1 focus:ring-brand-gold outline-none transition-all dark:text-white" placeholder="John" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Last Name</label>
                    <input type="text" className="w-full px-4 py-3 rounded-xl bg-white/50 dark:bg-slate-900/50 border border-slate-300 dark:border-white/20 focus:border-brand-gold focus:ring-1 focus:ring-brand-gold outline-none transition-all dark:text-white" placeholder="Doe" />
                  </div>
                </div>
                
                <div className="space-y-1">
                  <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Email Address</label>
                  <input type="email" className="w-full px-4 py-3 rounded-xl bg-white/50 dark:bg-slate-900/50 border border-slate-300 dark:border-white/20 focus:border-brand-gold focus:ring-1 focus:ring-brand-gold outline-none transition-all dark:text-white" placeholder="john@example.com" />
                </div>
                
                <div className="space-y-1">
                   <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Desired Destination Country</label>
                   <select className="w-full px-4 py-3 rounded-xl bg-white/50 dark:bg-slate-900/50 border border-slate-300 dark:border-white/20 focus:border-brand-gold focus:ring-1 focus:ring-brand-gold outline-none transition-all dark:text-white">
                      <option className="dark:bg-slate-900">USA</option>
                      <option className="dark:bg-slate-900">Canada</option>
                      <option className="dark:bg-slate-900">United Kingdom</option>
                      <option className="dark:bg-slate-900">Australia</option>
                      <option className="dark:bg-slate-900">Europe</option>
                   </select>
                </div>

                <div className="space-y-1">
                  <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Message</label>
                  <textarea rows={4} className="w-full px-4 py-3 rounded-xl bg-white/50 dark:bg-slate-900/50 border border-slate-300 dark:border-white/20 focus:border-brand-gold focus:ring-1 focus:ring-brand-gold outline-none transition-all resize-none dark:text-white" placeholder="Tell us about your educational plans..."></textarea>
                </div>

                <button type="submit" className="w-full py-4 mt-2 bg-brand-navy dark:bg-brand-gold text-white dark:text-brand-navy rounded-xl font-bold flex items-center justify-center gap-2 hover:opacity-90 transition-opacity">
                  <Send className="w-5 h-5" /> Book Consultation
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
      
      {/* Floating Action Buttons */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
        <a href="https://wa.me/917677787916" target="_blank" rel="noreferrer" className="w-14 h-14 rounded-full bg-green-500 text-white flex items-center justify-center shadow-[0_0_20px_rgba(34,197,94,0.4)] hover:scale-110 transition-transform">
          <MessageCircle className="w-7 h-7" />
        </a>
      </div>
    </section>
  );
}
