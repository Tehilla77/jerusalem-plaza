import React from "react";
import Navbar from "../components/landing/NavBar";
import HeroSection from "../components/landing/HeroSection";
import TenantPromise from "../components/landing/TenantPromise";
import WhyUs from "../components/landing/WhyUs";
import Projects from "../components/landing/Projects";
import ContactForm from "../components/landing/ContactForm";
import Footer from "../components/landing/Footer";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />
      <TenantPromise />
      <WhyUs />
      <Projects />
      <ContactForm />
      <Footer />
    </div>
  );
}