"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { SITE_IMAGES } from "@/lib/images";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

const COUNTRIES = [
  { name: "USA", image: SITE_IMAGES.usa, flag: "ðºð¸", desc: "Ivy league universities, OPT opportunities." },
  { name: "Canada", image: SITE_IMAGES.canada, flag: "ð¨ð¦", desc: "Top student visas & easy PR pathways." },
  { name: "United Kingdom", image: SITE_IMAGES.uk, flag: "ð¬ð§", desc: "World-class education & rich heritage." },
  { name: "Australia", image: SITE_IMAGES.australia, flag: "ð¦ðº", desc: "High living standards and post-study work." },
  { name: "Germany", image: SITE_IMAGES.germany, flag: "ð©ðª", desc: "Free/Low-cost tuition in public universities." },
  { name: "France", image: SITE_IMAGES.france, flag: "ð«ð·", desc: "Hub for business, fashion, and luxury management." },
  { name: "Europe", image: SITE_IMAGES.europe, flag: "ðªðº", desc: "Diverse programs across Schengen countries." },
];

export function Countries() {
  return (
    <section id="destinations" className="py-24 bg-slate-50 dark:bg-[#060B19] overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-900 dark:text-white mb-4">
              Your Dream <span className="text-gradient-blue dark:text-gradient-gold">Destinations</span>
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-lg">
              Explore programs across top global destinations with our specialized visa success support.
            </p>
          </div>
          <Link href="#contact" className="inline-flex items-center gap-2 font-semibold text-brand-blue dark:text-brand-gold hover:underline">
            View All Programs <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {COUNTRIES.map((country, idx) => (
            <motion.div
              key={country.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className={`group relative overflow-hidden rounded-3xl h-[400px] ${
                idx === 0 || idx === 3 ? "lg:col-span-2" : "col-span-1"
              }`}
            >
              <Image
                src={country.image}
                alt={country.name}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent" />
              
              <div className="absolute inset-x-0 bottom-0 p-8 flex flex-col justify-end h-full">
                <div className="transform transition-transform duration-500 translate-y-4 group-hover:translate-y-0">
                  <div className="text-4xl mb-3">{country.flag}</div>
                  <h3 className="text-2xl font-bold text-white mb-2">{country.name}</h3>
                  <p className="text-slate-300 text-sm mb-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                    {country.desc}
                  </p>
                  <button className="flex items-center gap-2 text-sm font-semibold text-brand-gold opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200">
                    Explore Programs <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
