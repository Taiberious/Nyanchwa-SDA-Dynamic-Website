import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import SabbathPrograms from "../components/SabbathPrograms";
import Ministries from "../components/Ministries";
import Events from "../components/Events";
import Sermons from "../components/Sermons";
import Prayer from "../components/Prayer";
import Giving from "../components/Giving";
import Testimonials from "../components/Testimonials";
import Livestream from "../components/Livestream";
import Gallery from "../components/Gallery";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

function Home() {
  return (
    <div>
      <Navbar />
      <Hero />
      <About />
      <SabbathPrograms />
      <Ministries />
      <Events />
      <Sermons />
      <Prayer />
      <Giving />
      <Gallery />
      <Contact />
      <Testimonials />
      <Livestream />
      <Footer />
    </div>
  );
}

export default Home;
