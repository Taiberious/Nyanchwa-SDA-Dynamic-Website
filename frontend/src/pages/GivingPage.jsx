import Navbar from "../components/Navbar";
import Giving from "../components/Giving";
import Footer from "../components/Footer";

function GivingPage() {
  return (
    <>
      <Navbar />
      <div className="pt-10">
        <Giving />
      </div>
      <Footer />
    </>
  );
}

export default GivingPage;
