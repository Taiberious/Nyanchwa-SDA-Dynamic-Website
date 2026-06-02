import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import AboutComponent from "../components/About";

export default function About() {
  return (
    <>
      <Navbar />
      <div className="min-h-screen pt-16 bg-slate-950">
        <AboutComponent />
      </div>
      <Footer />
    </>
  );
}