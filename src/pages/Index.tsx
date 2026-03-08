import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Transformations } from "@/components/Transformations";
import { Testimonials } from "@/components/Testimonials";
import { About } from "@/components/About";
import { Treatment } from "@/components/Treatment";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Hero />
      <Transformations />
      <Testimonials />
      <About />
      <Treatment />
      <Contact />
      <Footer />
    </div>
  );
};

export default Index;
