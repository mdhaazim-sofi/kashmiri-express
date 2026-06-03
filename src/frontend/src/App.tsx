import About from "./components/About";
import Admissions from "./components/Admissions";
import Contact from "./components/Contact";
import Events from "./components/Events";
import Facilities from "./components/Facilities";
import Footer from "./components/Footer";
import Gallery from "./components/Gallery";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Leadership from "./components/Leadership";
import Programs from "./components/Programs";

export default function App() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <About />
        <Leadership />
        <Programs />
        <Facilities />
        <Admissions />
        <Gallery />
        <Events />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
