import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import ContactInfoSection from "@/components/ContactInfoSection";
import CareerObjectiveSection from "@/components/CareerObjectiveSection";
import CareerSummarySection from "@/components/CareerSummarySection";
import EmploymentHistorySection from "@/components/EmploymentHistorySection";
import SkillsSection from "@/components/SkillsSection";
import ProjectsSection from "@/components/ProjectsSection";
import AcademicSection from "@/components/AcademicSection";
import TrainingSection from "@/components/TrainingSection";
import LanguageSection from "@/components/LanguageSection";
import ContactFormSection from "@/components/ContactFormSection";
import Footer from "@/components/Footer";
import AnimatedSection from "@/components/AnimatedSection";

const Index = () => {
  return (
    <main className="min-h-screen">
      <Navigation />
      <div id="hero">
        <HeroSection />
      </div>
      <div id="about">
        <AnimatedSection>
          <ContactInfoSection />
        </AnimatedSection>
        <AnimatedSection>
          <CareerObjectiveSection />
        </AnimatedSection>
        <AnimatedSection>
          <CareerSummarySection />
        </AnimatedSection>
      </div>
      <div id="experience">
        <AnimatedSection>
          <EmploymentHistorySection />
        </AnimatedSection>
      </div>
      <div id="skills">
        <AnimatedSection>
          <SkillsSection />
        </AnimatedSection>
      </div>
      <ProjectsSection />
      <AnimatedSection>
        <AcademicSection />
      </AnimatedSection>
      <AnimatedSection>
        <TrainingSection />
      </AnimatedSection>
      <AnimatedSection>
        <LanguageSection />
      </AnimatedSection>
      <ContactFormSection />
      <Footer />
    </main>
  );
};

export default Index;
