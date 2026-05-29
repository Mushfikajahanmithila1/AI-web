import { ThemeProvider } from "@/components/ThemeProvider";
import { Toaster } from "@/components/ui/sonner";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Portfolio from "@/components/sections/Portfolio";
import Services from "@/components/sections/Services";
import Contact from "@/components/sections/Contact";

function App() {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="mushfika-theme">
      <div className="min-h-screen bg-background text-foreground flex flex-col font-sans selection:bg-primary/30">
        <Navbar />
        <main className="flex-grow">
          <Hero />
          <About />
          <Skills />
          <Portfolio />
          <Services />
          <Contact />
        </main>
        <Footer />
      </div>
      <Toaster position="bottom-right" theme="system" />
    </ThemeProvider>
  );
}

export default App;
