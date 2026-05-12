import React from "react";
import { Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-primary py-16" dir="rtl">
      <div className="max-w-6xl mx-auto px-6 lg:px-12">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-9 h-9 rounded-sm bg-accent flex items-center justify-center">
                <span className="text-accent-foreground font-heading font-bold text-sm">JP</span>
              </div>
              <span className="font-heading text-lg font-bold text-white">ג'רוזלם פלאזה</span>
            </div>
            <p className="text-white/50 text-sm leading-relaxed max-w-xs">
              חברת התחדשות עירונית מובילה בירושלים. בונים עתיד טוב יותר עבור הדיירים שלנו.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-accent font-semibold text-sm tracking-wider uppercase mb-5">
              ניווט מהיר
            </h4>
            <div className="space-y-3">
              {[
                { label: "אודות", href: "#promise" },
                { label: "למה אנחנו", href: "#why-us" },
                { label: "פרויקטים", href: "#projects" },
                { label: "צור קשר", href: "#contact" },
              ].map((link) => (
                <button
                  key={link.href}
                  onClick={() => document.querySelector(link.href)?.scrollIntoView({ behavior: "smooth" })}
                  className="block text-white/50 text-sm hover:text-accent transition-colors"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-accent font-semibold text-sm tracking-wider uppercase mb-5">
              יצירת קשר
            </h4>
            <div className="space-y-4 text-white/50 text-sm">
              <div className="flex items-center gap-3">
                <Phone size={15} className="text-accent" />
                <span dir="ltr">02-555-1234</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={15} className="text-accent" />
                <span>info@jerusalemplaza.co.il</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin size={15} className="text-accent" />
                <span>רחוב יפו 120, ירושלים</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 text-center">
          <p className="text-white/30 text-xs">
            © {new Date().getFullYear()} ג'רוזלם פלאזה. כל הזכויות שמורות.
          </p>
        </div>
      </div>
    </footer>
  );
}