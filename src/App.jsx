import React from "react";
import OfferBanner from "./components/Offers/Offers.jsx";
import Navbar from "./components/NavBar/NavBar.jsx";
import Hero from "./components/HeroSection/HeroSection.jsx";
import ESkills from "./components/Skills/Skills.jsx";
import PersonalPlan from "./components/PersonalPlan/PersonalPlan.jsx";
import OfferedCourses from "./components/Courses/Courses.jsx";
import PartnerCompaniesSection from "./components/Companies/Companies.jsx";
import "./global.css";

const App = () => {
  return (
    <div className="App">
      <OfferBanner />
      <Navbar />
      <Hero />
      <ESkills />
      <PersonalPlan />
      <OfferedCourses />
      <PartnerCompaniesSection />
    </div>
  );
};

export default App;
