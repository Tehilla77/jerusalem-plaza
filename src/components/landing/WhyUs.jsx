import React from "react";
import { motion } from "framer-motion";
import { Landmark, Star, Users } from "lucide-react";

const features = [
  {
    icon: Landmark,
    title: "ביטחון פיננסי",
    desc: "גיבוי כלכלי יציב, ליווי משפטי צמוד ומבנה עסקה שמגן על האינטרסים שלכם.",
  },
  {
    icon: Star,
    title: "סטנדרט יוקרה",
    desc: "חומרי בנייה מהשורה הראשונה, עיצוב אדריכלי ייחודי ומפרט טכני ברמה הגבוהה ביותר.",
  },
  {
    icon: Users,
    title: "ליווי אישי",
    desc: "צוות מקצועי ומסור שמלווה אתכם מהרגע הראשון ועד מסירת המפתח – ומעבר לכך.",
  },
];

export default function WhyUs() {
  return (
    <section id="why-us" className="py-28 md:py-36 bg-primary" dir="rtl">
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
            היתרון שלנו
          </p>
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-white mb-6">
            למה ג'רוזלם פלאזה?
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto font-light">
            מעל עשור של ניסיון, מאות דירות שנמסרו ואלפי דיירים מרוצים
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-sm p-10 text-center group hover:bg-white/10 transition-all duration-500"
            >
              <div className="w-14 h-14 mx-auto mb-6 rounded-sm bg-accent/10 flex items-center justify-center">
                <feature.icon className="text-accent" size={26} strokeWidth={1.5} />
              </div>
              <h3 className="font-heading text-xl font-bold text-white mb-4">{feature.title}</h3>
              <p className="text-white/60 leading-relaxed text-sm">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}