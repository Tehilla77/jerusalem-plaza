import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, X, ChevronLeft, ChevronRight, ArrowLeft } from "lucide-react";
import Navbar from "../components/landing/NavBar";
import Footer from "../components/landing/Footer";
import ProjectModal from "../components/projects/ProjectModal";

const projects = [
  {
    id: 1,
    name: "מתחם נחלת שמעון",
    location: "שכונת שמעון הצדיק, ירושלים",
    status: "בקרוב",
    type: "תמ\"א 38/2",
    units: "48 יחידות דיור",
    floors: "12 קומות",
    completion: "2026",
    coverImage: "https://media.base44.com/images/public/6a02d7b1317e2fe474c5ae56/5a02739af_generated_image.png",
    gallery: [
      "https://media.base44.com/images/public/6a02d7b1317e2fe474c5ae56/5a02739af_generated_image.png",
      "https://media.base44.com/images/public/6a02d7b1317e2fe474c5ae56/800ae00c9_generated_image.png",
      "https://media.base44.com/images/public/6a02d7b1317e2fe474c5ae56/cbbfc3894_generated_image.png",
    ],
    description:
      "פרויקט יוקרתי בלב ירושלים, המשלב אדריכלות מודרנית עם חומרי גלם מהשורה הראשונה. המתחם יכיל 48 יחידות דיור מרווחות עם נוף פנורמי לעיר, חניון תת-קרקעי ושטחים ירוקים משותפים.",
    highlights: ["לובי מפואר", "בריכה על הגג", "חדר כושר", "חניה פרטית"],
  },
  {
    id: 2,
    name: "פרויקט גבעת שאול",
    location: "גבעת שאול, ירושלים",
    status: "בקרוב",
    type: "פינוי-בינוי",
    units: "120 יחידות דיור",
    floors: "18 קומות",
    completion: "2027",
    coverImage: "https://media.base44.com/images/public/6a02d7b1317e2fe474c5ae56/309c0f836_generated_image.png",
    gallery: [
      "https://media.base44.com/images/public/6a02d7b1317e2fe474c5ae56/309c0f836_generated_image.png",
      "https://media.base44.com/images/public/6a02d7b1317e2fe474c5ae56/3216a9f63_generated_image.png",
      "https://media.base44.com/images/public/6a02d7b1317e2fe474c5ae56/f1769e996_generated_image.png",
    ],
    description:
      "אחד הפרויקטים הגדולים והשאפתניים של ג'רוזלם פלאזה. מגדל מגורים מודרני בגבעת שאול, עם 120 יחידות דיור רוויות אור וגינות נוי מטופחות. עיצוב אדריכלי פרסי ייחודי.",
    highlights: ["שמירה 24/7", "גינת ילדים", "מועדון דיירים", "ממ\"ד בכל דירה"],
  },
  {
    id: 3,
    name: "מגדלי תלפיות",
    location: "תלפיות, ירושלים",
    status: "בקרוב",
    type: "תמ\"א 38/1",
    units: "64 יחידות דיור",
    floors: "14 קומות",
    completion: "2027",
    coverImage: "https://media.base44.com/images/public/6a02d7b1317e2fe474c5ae56/3216a9f63_generated_image.png",
    gallery: [
      "https://media.base44.com/images/public/6a02d7b1317e2fe474c5ae56/3216a9f63_generated_image.png",
      "https://media.base44.com/images/public/6a02d7b1317e2fe474c5ae56/800ae00c9_generated_image.png",
      "https://media.base44.com/images/public/6a02d7b1317e2fe474c5ae56/5a02739af_generated_image.png",
    ],
    description:
      "מגדל מגורים יוקרתי בשכונת תלפיות המתחדשת. הדירות תוכננו עם תשומת לב לכל פרט – תקרות גבוהות, חלונות רחבים ומפרט טכני מושקע. הכניסה המפוארת תקבל את הדיירים בסטייל.",
    highlights: ["לובי מעוצב", "מרפסות גדולות", "מטבחים מאובזרים", "מערכת חכמה"],
  },
];

export default function ProjectsPage() {
  // כאן שמים את השורה - בתחילת הפונקציה
  /** @type {[any, React.Dispatch<any>]} */
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <div className="min-h-screen bg-background" dir="rtl">
      <Navbar />

      {/* Page header */}
      <div className="bg-primary pt-36 pb-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex justify-center mb-6">
            <div className="w-12 h-[2px] bg-accent" />
          </div>
          <p className="text-accent text-sm tracking-[0.2em] uppercase mb-4 font-medium">
            הפרויקטים שלנו
          </p>
          <h1 className="font-heading text-4xl md:text-6xl font-bold text-white mb-6">
            פרויקטים יוקרתיים
          </h1>
          <p className="text-white/60 text-lg max-w-xl mx-auto font-light">
            כל פרויקט הוא חזון אדריכלי ייחודי המשלב יוקרה, טכנולוגיה ואיכות חיים ברמה הגבוהה ביותר
          </p>
        </motion.div>
      </div>

      {/* Projects grid */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="group cursor-pointer"
              onClick={() => setSelectedProject(project)}
            >
              <div className="relative overflow-hidden rounded-sm aspect-[3/4] mb-5">
                <img
                  src={project.coverImage}
                  alt={project.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-primary/10 to-transparent" />

                {/* Status badge */}
                <div className="absolute top-5 right-5 bg-accent text-accent-foreground px-4 py-1.5 text-xs font-bold tracking-wider uppercase rounded-sm">
                  {project.status}
                </div>

                {/* Type badge */}
                <div className="absolute top-5 left-5 bg-white/15 backdrop-blur-sm text-white px-3 py-1.5 text-xs font-medium rounded-sm border border-white/20">
                  {project.type}
                </div>

                {/* Hover overlay with "לפרטים נוספים" */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-primary/30 backdrop-blur-[2px]">
                  <span className="bg-accent text-accent-foreground px-6 py-3 rounded-sm font-semibold text-sm flex items-center gap-2">
                    לפרטים נוספים
                    <ArrowLeft size={16} />
                  </span>
                </div>

                {/* Bottom info */}
                <div className="absolute bottom-0 inset-x-0 p-6">
                  <h3 className="font-heading text-xl font-bold text-white mb-2">{project.name}</h3>
                  <div className="flex items-center gap-2 text-white/70 text-sm mb-3">
                    <MapPin size={14} />
                    <span>{project.location}</span>
                  </div>
                  <div className="flex gap-4 text-white/60 text-xs">
                    <span>{project.units}</span>
                    <span>·</span>
                    <span>{project.floors}</span>
                    <span>·</span>
                    <span>מסירה {project.completion}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
}