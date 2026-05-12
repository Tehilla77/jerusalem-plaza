import React from "react";
import { motion } from "framer-motion";
import { MapPin, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

const projects = [
  {
    image: "https://media.base44.com/images/public/6a02d7b1317e2fe474c5ae56/729d74ff9_generated_b3d48437.png",
    name: "מתחם נחלת שמעון",
    location: "שכונת שמעון הצדיק, ירושלים",
    status: "בקרוב",
  },
  {
    image: "https://media.base44.com/images/public/6a02d7b1317e2fe474c5ae56/61d047fef_generated_5f4608a3.png",
    name: "פרויקט גבעת שאול",
    location: "גבעת שאול, ירושלים",
    status: "בקרוב",
  },
  {
    image: "https://media.base44.com/images/public/6a02d7b1317e2fe474c5ae56/dcaae40e8_generated_a8f1ccac.png",
    name: "מגדלי תלפיות",
    location: "תלפיות, ירושלים",
    status: "בקרוב",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-28 md:py-36 bg-background" dir="rtl">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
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
            הפרויקטים שלנו
          </p>
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-primary">
            פרויקטים קרובים
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={project.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="group cursor-pointer"
            >
              <div className="relative overflow-hidden rounded-sm aspect-[3/4] mb-5">
                <img
                  src={project.image}
                  alt={project.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent" />
                
                {/* Status badge */}
                <div className="absolute top-5 right-5 bg-accent text-accent-foreground px-4 py-1.5 text-xs font-bold tracking-wider uppercase rounded-sm">
                  {project.status}
                </div>

                {/* Bottom info overlay */}
                <div className="absolute bottom-0 inset-x-0 p-6">
                  <h3 className="font-heading text-xl font-bold text-white mb-2">{project.name}</h3>
                  <div className="flex items-center gap-2 text-white/70 text-sm">
                    <MapPin size={14} />
                    <span>{project.location}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-14">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 border border-primary text-primary px-8 py-3.5 rounded-sm font-semibold text-sm hover:bg-primary hover:text-white transition-all duration-300"
          >
            לכל הפרויקטים
            <ArrowLeft size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}