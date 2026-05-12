import React from "react";
import { motion } from "framer-motion";
import { Heart, Shield, Eye } from "lucide-react";

const values = [
  { icon: Shield, title: "מקסום תמורות", desc: "אנחנו דואגים שתקבלו את הערך הגבוה ביותר עבור הנכס שלכם." },
  { icon: Eye, title: "שקיפות מלאה", desc: "בכל שלב תהיו מעודכנים – ללא הפתעות, ללא אותיות קטנות." },
  { icon: Heart, title: "ליווי אישי", desc: "כל דייר מקבל מנהל פרויקט אישי, נגיש וזמין לאורך כל התהליך." },
];

export default function TenantPromise() {
  return (
    <section id="promise" className="py-28 md:py-36 bg-white" dir="rtl">
      <div className="max-w-6xl mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <div className="flex justify-center mb-6">
            <div className="w-12 h-[2px] bg-accent" />
          </div>
          <p className="text-accent text-sm tracking-[0.2em] uppercase mb-4 font-medium">
            ההבטחה שלנו
          </p>
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-primary mb-8">
            הדייר במרכז. תמיד.
          </h2>
          <p className="text-muted-foreground text-lg md:text-xl max-w-3xl mx-auto leading-relaxed font-light">
            אנחנו מתחייבים למקסום תמורות, שקיפות מלאה וליווי אישי לכל דייר.
            <br className="hidden md:block" />
            אצלנו אתם במרכז.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 md:gap-12">
          {values.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="text-center group"
            >
              <div className="w-16 h-16 mx-auto mb-6 rounded-sm bg-primary/5 flex items-center justify-center group-hover:bg-accent/10 transition-colors duration-500">
                <item.icon className="text-accent" size={28} strokeWidth={1.5} />
              </div>
              <h3 className="font-heading text-xl font-bold text-primary mb-3">{item.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}