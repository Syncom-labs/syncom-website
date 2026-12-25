import Navbar from "./components/layout/NavBar";
import Footer from "./components/layout/Footer";

import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import MissionVision from "./components/sections/MissionVision";
import Products from "./components/sections/Products";
import Values from "./components/sections/Values";
import Contact from "./components/sections/Contact";

function App() {
  return (
    <div className="min-h-screen bg-[#F5F5F7] text-[#1D1D1F]">
      <Navbar />

      <main>
        <Hero />
        <About />
        <MissionVision />
        <Products />
        <Values />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default App;