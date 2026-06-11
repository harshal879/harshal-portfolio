import { useState, useEffect } from "react";
import { Toaster } from "sonner";
import { Navigation } from "./components/Navigation";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Projects } from "./components/Projects";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { LoadingScreen } from "./components/LoadingScreen";
/*import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "../styles/slick-carousel.css";/*/
import { Gallery } from "./components/Gallery";

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Smooth scroll behavior
    document.documentElement.style.scrollBehavior = "smooth";
  }, []);

  if (isLoading) {
    return <LoadingScreen onLoadingComplete={() => setIsLoading(false)} />;
  }

  return (
    <div className="bg-black text-white min-h-screen overflow-x-hidden">
      <Toaster position="top-right" theme="dark" />
      <Navigation />
      <Hero />
      <About />
      <Projects />
      <Gallery />
      <Contact />
      <Footer />
    </div>
  );
}
