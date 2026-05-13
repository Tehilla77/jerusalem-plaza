// @ts-nocheck
import React, { useState } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", phone: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

const handleSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);

  try {
    const res = await fetch("https://formspree.io/f/mykovngz", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(form),
    });

    if (res.ok) {
      setSubmitted(true);
    } else {
      alert("שליחה נכשלה");
    }
  } catch (err) {
    console.error(err);
    alert("שגיאה בשליחה");
  }

  setLoading(false);
};

  return (
    <section id="contact" className="py-28 md:py-36 bg-white" dir="rtl">
      <div className="max-w-6xl mx-auto px-6 lg:px-12">
        <div className="grid md:grid-cols-2 gap-16 md:gap-24 items-center">
          {/* Left - text */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <div className="w-12 h-[2px] bg-accent mb-6" />
            <p className="text-accent text-sm tracking-[0.2em] uppercase mb-4 font-medium">
              צרו קשר
            </p>
            <h2 className="font-heading text-3xl md:text-5xl font-bold text-primary mb-6">
              רוצים לבדוק זכאות?
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              השאירו פרטים ונחזור אליכם תוך 24 שעות עם בדיקה מקיפה ללא עלות וללא התחייבות.
            </p>

            <div className="space-y-4 text-muted-foreground text-sm">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-accent" />
                <span>בדיקת זכאות חינם</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-accent" />
                <span>ללא התחייבות</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-accent" />
                <span>מענה תוך 24 שעות</span>
              </div>
            </div>
          </motion.div>

          {/* Right - form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {submitted ? (
              <div className="text-center py-16 bg-primary/5 rounded-sm">
                <CheckCircle className="mx-auto mb-4 text-accent" size={48} strokeWidth={1.5} />
                <h3 className="font-heading text-2xl font-bold text-primary mb-2">תודה רבה!</h3>
                <p className="text-muted-foreground">קיבלנו את הפרטים ונחזור אליכם בהקדם.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <Input
                    name="name"
                    placeholder="שם מלא"
                    value={form.name}
                    onChange={handleChange}
                    required
                    className="h-13 bg-background border-border rounded-sm text-base px-5"
                  />
                </div>
                <div>
                  <Input
                    name="phone"
                    type="tel"
                    placeholder="מספר טלפון"
                    value={form.phone}
                    onChange={handleChange}
                    required
                    className="h-13 bg-background border-border rounded-sm text-base px-5"
                  />
                </div>
                <div>
                  <Input
                    name="email"
                    type="email"
                    placeholder="אימייל"
                    value={form.email}
                    onChange={handleChange}
                    className="h-13 bg-background border-border rounded-sm text-base px-5"
                  />
                </div>
                <div>
                  <Textarea
                    name="message"
                    placeholder="ספרו לנו קצת על הנכס שלכם..."
                    value={form.message}
                    onChange={handleChange}
                    className="min-h-[120px] bg-background border-border rounded-sm text-base px-5 py-4 resize-none"
                  />
                </div>
                <Button
                  type="submit"
                  disabled={loading}
                  className="w-full h-13 bg-accent hover:bg-accent/90 text-accent-foreground text-base font-semibold rounded-sm"
                >
                  {loading ? (
                    <div className="w-5 h-5 border-2 border-accent-foreground/30 border-t-accent-foreground rounded-full animate-spin" />
                  ) : (
                    <>
                      <Send size={18} className="ml-2" />
                      שליחת פרטים
                    </>
                  )}
                </Button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}