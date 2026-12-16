import React from "react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import WhyChoose from "./components/WhyChoose";
import Treatments from "./components/Treatments";
import Journey from "./components/Journey";
import Stories from "./components/Stories";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";
import WhatsApp from "./components/WhatsApp";

export default function App() {
  return (
    <>
      <a className="skip-link" href="#home">
        Skip to content
      </a>

      <Navbar />

      <main>
        <Hero ready={true} />
        <Treatments />
        <WhyChoose />
        <Journey />
        <Stories />
        <FAQ />
      </main>

      <Footer />
      <WhatsApp />
    </>
  );
}