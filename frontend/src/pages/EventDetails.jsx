import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import { motion } from "framer-motion";
import { FaCalendarAlt, FaClock, FaMapMarkerAlt, FaArrowLeft, FaCheckCircle, FaUserFriends, FaSpinner } from "react-icons/fa";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function EventDetails() {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  
  // RSVP Form States
  const [rsvpName, setRsvpName] = useState("");
  const [rsvpEmail, setRsvpEmail] = useState("");
  const [rsvpSuccess, setRsvpSuccess] = useState("");
  const [rsvpLoading, setRsvpLoading] = useState(false);

  useEffect(() => {
    const fetchEventDetails = async () => {
      try {
        const response = await axios.get(`http://localhost:5000/api/events/${id}`);
        setEvent(response.data);
      } catch (error) {
        console.error("Error fetching event details:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchEventDetails();
  }, [id]);

  const handleRsvp = async (e) => {
    e.preventDefault();
    setRsvpLoading(true);
    setRsvpSuccess("");

    try {
      // Simulate/Save RSVP response locally or backend
      setTimeout(() => {
        setRsvpSuccess(`RSVP Confirmed! Thank you ${rsvpName}, we look forward to welcoming you.`);
        setRsvpName("");
        setRsvpEmail("");
        setRsvpLoading(false);
      }, 1000);
    } catch (err) {
      console.error(err);
      setRsvpLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-slate-50">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-yellow-500"></div>
      </div>
    );
  }

  if (!event) {
    return (
      <div className="min-h-screen flex flex-col justify-center items-center bg-slate-50 gap-4">
        <h2 className="text-2xl font-bold text-slate-800">Event not found</h2>
        <Link to="/" className="text-yellow-600 font-semibold hover:underline flex items-center gap-2">
          <FaArrowLeft /> Back to Home
        </Link>
      </div>
    );
  }

  return (
    <>
      <Navbar />
      <section className="py-28 bg-slate-50 relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-6 relative z-10">
          <Link to="/" className="inline-flex items-center gap-2 text-slate-500 hover:text-yellow-600 transition mb-8 text-sm font-semibold">
            <FaArrowLeft /> Back to homepage
          </Link>

          <div className="grid lg:grid-cols-5 gap-12 items-start">
            {/* Left: Banner & Description */}
            <div className="lg:col-span-3 space-y-8">
              <div className="relative rounded-3xl overflow-hidden shadow-md aspect-[16/10]">
                <img src={event.image} alt={event.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/20 to-transparent"></div>
              </div>

              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-yellow-600 bg-yellow-50 px-4 py-2 rounded-full border border-yellow-200">
                  Church Event Details
                </span>
                <h1 className="text-3xl md:text-4xl font-black text-slate-800 mt-6 tracking-tight leading-tight">
                  {event.title}
                </h1>
              </div>

              <div className="space-y-4">
                <h3 className="text-xl font-bold text-slate-800">About the Event</h3>
                <p className="text-slate-500 leading-relaxed text-base">
                  Join our congregation and community members for this special event. This session will provide deep spiritual reflection, fellowship activities, and shared meals. Everyone is welcome to attend and participate.
                </p>
              </div>
            </div>

            {/* Right: Date, Location, and RSVP */}
            <div className="lg:col-span-2 space-y-8">
              <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-xl space-y-6">
                <h3 className="text-lg font-bold text-slate-800 pb-4 border-b border-slate-100">Schedule & Location</h3>
                
                <div className="space-y-4 text-slate-600 text-sm">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-yellow-50 flex items-center justify-center text-yellow-600 shrink-0">
                      <FaCalendarAlt size={14} />
                    </div>
                    <div>
                      <h4 className="font-bold text-xs text-slate-400 uppercase tracking-wider">Date</h4>
                      <p className="font-semibold text-slate-700 mt-0.5">{event.date}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-yellow-50 flex items-center justify-center text-yellow-600 shrink-0">
                      <FaClock size={14} />
                    </div>
                    <div>
                      <h4 className="font-bold text-xs text-slate-400 uppercase tracking-wider">Time</h4>
                      <p className="font-semibold text-slate-700 mt-0.5">{event.time || "Sabbath morning service"}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-yellow-50 flex items-center justify-center text-yellow-600 shrink-0">
                      <FaMapMarkerAlt size={14} />
                    </div>
                    <div>
                      <h4 className="font-bold text-xs text-slate-400 uppercase tracking-wider">Venue</h4>
                      <p className="font-semibold text-slate-700 mt-0.5">{event.location}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* RSVP Card Form */}
              <div className="bg-slate-900 text-white p-8 rounded-3xl shadow-xl space-y-6 relative overflow-hidden">
                <div className="absolute -top-12 -right-12 w-32 h-32 bg-yellow-500/10 rounded-full blur-2xl pointer-events-none"></div>

                <div className="relative z-10 space-y-6">
                  <div>
                    <h3 className="text-xl font-bold tracking-tight flex items-center gap-2">
                      <FaUserFriends className="text-yellow-500" /> Confirm Attendance
                    </h3>
                    <p className="text-slate-400 text-xs mt-2 leading-relaxed">
                      Confirming your attendance helps our hospitality and deacon ministries prepare meals and visual guides.
                    </p>
                  </div>

                  <form onSubmit={handleRsvp} className="space-y-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Your Name</label>
                      <input
                        type="text"
                        required
                        placeholder="John Doe"
                        value={rsvpName}
                        onChange={(e) => setRsvpName(e.target.value)}
                        className="w-full p-4 rounded-xl border border-white/10 bg-white/5 outline-none focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500 transition text-sm text-white"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Email Address</label>
                      <input
                        type="email"
                        required
                        placeholder="john@example.com"
                        value={rsvpEmail}
                        onChange={(e) => setRsvpEmail(e.target.value)}
                        className="w-full p-4 rounded-xl border border-white/10 bg-white/5 outline-none focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500 transition text-sm text-white"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={rsvpLoading}
                      className="w-full bg-yellow-500 hover:bg-white text-slate-950 py-4 rounded-xl font-bold text-xs tracking-wider uppercase transition shadow-md active:scale-95 duration-200 flex items-center justify-center gap-2 cursor-pointer"
                    >
                      {rsvpLoading ? <FaSpinner className="animate-spin" /> : "Confirm RSVP"}
                    </button>

                    {rsvpSuccess && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="flex items-start gap-2 p-4 rounded-xl bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-xs leading-relaxed"
                      >
                        <FaCheckCircle size={14} className="shrink-0 mt-0.5" />
                        <span>{rsvpSuccess}</span>
                      </motion.div>
                    )}
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}

export default EventDetails;
