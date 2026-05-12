import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { X, ChevronLeft, ChevronRight, MapPin, Building, Home, Calendar, CheckCircle } from "lucide-react";

export default function ProjectModal({ project, onClose }) {
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  const prevImage = () => setCurrentImage((i) => (i - 1 + project.gallery.length) % project.gallery.length);
  const nextImage = () => setCurrentImage((i) => (i + 1) % project.gallery.length);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
      dir="rtl"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 20 }}
        transition={{ duration: 0.35 }}
        className="bg-white rounded-sm max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Image gallery */}
        <div className="relative aspect-[16/9] overflow-hidden bg-muted">
          <img
            src={project.gallery[currentImage]}
            alt={project.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 left-4 w-10 h-10 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center text-white hover:bg-black/60 transition-colors"
          >
            <X size={18} />
          </button>

          {/* Status */}
          <div className="absolute top-4 right-4 bg-accent text-accent-foreground px-4 py-1.5 text-xs font-bold tracking-wider uppercase rounded-sm">
            {project.status}
          </div>

          {/* Gallery nav */}
          {project.gallery.length > 1 && (
            <>
              <button
                onClick={prevImage}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center text-white hover:bg-black/60 transition-colors"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                onClick={nextImage}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center text-white hover:bg-black/60 transition-colors"
              >
                <ChevronRight size={18} />
              </button>
              {/* Dots */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5">
                {project.gallery.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentImage(i)}
                    className={`w-2 h-2 rounded-full transition-all ${
                      i === currentImage ? "bg-accent w-5" : "bg-white/60"
                    }`}
                  />
                ))}
              </div>
            </>
          )}
        </div>

        {/* Content */}
        <div className="p-8 md:p-10">
          <div className="flex items-start justify-between mb-6">
            <div>
              <h2 className="font-heading text-2xl md:text-3xl font-bold text-primary mb-2">
                {project.name}
              </h2>
              <div className="flex items-center gap-2 text-muted-foreground text-sm">
                <MapPin size={14} className="text-accent" />
                <span>{project.location}</span>
              </div>
            </div>
          </div>

          {/* Stats row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8 p-5 bg-background rounded-sm">
            <div className="text-center">
              <Building size={18} className="text-accent mx-auto mb-1" strokeWidth={1.5} />
              <p className="text-xs text-muted-foreground mb-1">סוג פרויקט</p>
              <p className="font-semibold text-primary text-sm">{project.type}</p>
            </div>
            <div className="text-center">
              <Home size={18} className="text-accent mx-auto mb-1" strokeWidth={1.5} />
              <p className="text-xs text-muted-foreground mb-1">יחידות דיור</p>
              <p className="font-semibold text-primary text-sm">{project.units}</p>
            </div>
            <div className="text-center">
              <Building size={18} className="text-accent mx-auto mb-1" strokeWidth={1.5} />
              <p className="text-xs text-muted-foreground mb-1">קומות</p>
              <p className="font-semibold text-primary text-sm">{project.floors}</p>
            </div>
            <div className="text-center">
              <Calendar size={18} className="text-accent mx-auto mb-1" strokeWidth={1.5} />
              <p className="text-xs text-muted-foreground mb-1">מסירה צפויה</p>
              <p className="font-semibold text-primary text-sm">{project.completion}</p>
            </div>
          </div>

          {/* Description */}
          <p className="text-muted-foreground leading-relaxed mb-8 text-base">
            {project.description}
          </p>

          {/* Highlights */}
          <div className="mb-8">
            <h3 className="font-heading text-lg font-bold text-primary mb-4"> הפרויקט</h3>
            <div className="grid grid-cols-2 gap-3">
              {project.highlights.map((h) => (
                <div key={h} className="flex items-center gap-2 text-sm text-foreground">
                  <CheckCircle size={15} className="text-accent flex-shrink-0" />
                  <span>{h}</span>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <button
            onClick={() => {
              onClose();
              setTimeout(() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" }), 100);
            }}
            className="w-full bg-accent hover:bg-accent/90 text-accent-foreground py-4 rounded-sm font-semibold text-base transition-colors"
          >
            מעוניינים? צרו קשר לבדיקת זכאות
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}