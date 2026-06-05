import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import Meals from "@/components/sections/Meals";
import BlogSection from "@/components/sections/BlogSection";
import Reviews from "@/components/sections/Reviews";
import Appointment from "@/components/sections/Appointment";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Services />
      <Meals />
      <BlogSection />
      <Reviews />
      <Appointment />
      <Contact />
      <Footer />
    </main>
  );
}
