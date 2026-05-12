import React from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

export default function HeroSection() {
  const scrollToContact = () => {
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden" dir="rtl">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://media.base44.com/images/public/6a02d7b1317e2fe474c5ae56/582764e42_generated_aff99633.png"
          alt="בניין מגורים יוקרתי"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/70 via-primary/50 to-primary/80" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          {/* Gold line accent */}
          <div className="flex justify-center mb-8">
            <div className="w-16 h-[2px] bg-accent" />
          </div>

          <p className="text-accent font-body text-sm tracking-[0.3em] uppercase mb-6">
            התחדשות עירונית מובילה בירושלים
          </p>

          <h1 className="font-heading text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-8">
            ג'רוזלם פלאזה:
            <br />
            <span className="text-accent">הבית שלכם,</span> החזון שלנו.
          </h1>

          <p className="text-white/80 text-lg md:text-xl font-light max-w-2xl mx-auto mb-12 leading-relaxed">
            בונים עבורכם את העתיד – עם סטנדרט של יוקרה, שקיפות מלאה וליווי אישי
          </p>

          <motion.button
            onClick={scrollToContact}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="bg-accent text-accent-foreground px-10 py-4 text-lg font-semibold rounded-sm hover:bg-accent/90 transition-all shadow-lg shadow-accent/20"
          >
            לבדיקת זכאות והתקדמות
          </motion.button>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <ChevronDown className="text-white/50" size={28} />
      </motion.div>
    </section>
  );
}