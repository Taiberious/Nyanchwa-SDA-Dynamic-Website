import { useState } from "react";
import axios from "axios";
import { FaCalendarAlt, FaClock, FaMapMarkerAlt, FaUsers, FaChild, FaCheckCircle, FaHeart, FaChevronRight } from "react-icons/fa";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function PlanVisit() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    visitDate: "",
    adults: 1,
    children: 0,
    specialNeeds: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.phone || !form.visitDate) {
      setError("Please fill in all required fields.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      await axios.post("http://localhost:5000/api/visits", form);
      setSuccess(true);
      setForm({
        name: "",
        email: "",
        phone: "",
        visitDate: "",
        adults: 1,
        children: 0,
        specialNeeds: "",
      });
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Failed to schedule visit. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-slate-950 text-slate-100 pt-28 pb-16 px-6 md:px-12 relative overflow-hidden">
        {/* Decorative Glow */}
        <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-emerald-500/5 rounded-full blur-[140px] pointer-events-none"></div>

        <div className="max-w-6xl mx-auto space-y-16 relative z-10 animate-fade-in">
          {/* Hero Heading */}
          <div className="text-center space-y-4 max-w-2xl mx-auto">
            <span className="text-xs font-black uppercase tracking-widest text-emerald-400 bg-emerald-950/40 px-4 py-2 rounded-full border border-emerald-550/30">
              Welcome to Nyanchwa
            </span>
            <h1 className="text-4xl md:text-5xl font-black tracking-tight text-white mt-6">
              Plan Your Visit
            </h1>
            <p className="text-slate-400 text-sm md:text-base leading-relaxed">
              We can’t wait to meet you! Let us know you are coming, and we’ll have a host ready to welcome you, answer questions, and show you around.
            </p>
          </div>

          <div className="grid lg:grid-cols-12 gap-12 items-start">
            {/* Info Section */}
            <div className="lg:col-span-5 space-y-8">
              <div className="bg-slate-900 border border-slate-850 p-8 rounded-3xl space-y-6">
                <h3 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
                  <FaHeart className="text-emerald-400" /> What to Expect
                </h3>
                <p className="text-slate-400 text-xs md:text-sm leading-relaxed">
                  Nyanchwa Seventh-day Adventist Church is a friendly, Bible-believing faith community in Kisii. Whether you’ve been in church your whole life or this is your first time, you will find a warm welcome here.
                </p>

                <div className="space-y-4 pt-2">
                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-xl bg-slate-950 border border-slate-850 flex items-center justify-center text-emerald-400 shrink-0">
                      <FaClock size={16} />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-350">Service Times</h4>
                      <p className="text-slate-400 text-xs mt-1">
                        Sabbath School: 9:00 AM — 10:40 AM<br />
                        Divine Service: 10:45 AM — 12:30 PM<br />
                        Adventist Youth (AY): 2:00 PM — 4:30 PM
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-xl bg-slate-950 border border-slate-850 flex items-center justify-center text-emerald-400 shrink-0">
                      <FaMapMarkerAlt size={16} />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-350">Location Address</h4>
                      <p className="text-slate-400 text-xs mt-1">
                        Next to Nyanchwa Mission Hospital Rd, Kisii, Kenya.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-xl bg-slate-950 border border-slate-850 flex items-center justify-center text-emerald-400 shrink-0">
                      <FaUsers size={16} />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-350">Kids & Families</h4>
                      <p className="text-slate-400 text-xs mt-1">
                        We have interactive children’s Sabbath School classes sorted by age groups, with dedicated teachers and allergy-safe snacks.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Form Section */}
            <div className="lg:col-span-7 bg-slate-900 border border-slate-850 p-8 rounded-3xl space-y-6">
              <h3 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
                <FaCalendarAlt className="text-emerald-400" /> Tell Us You’re Coming
              </h3>
              <p className="text-slate-400 text-xs md:text-sm">
                Schedule your visit so we can prepare a welcome package and have someone waiting to guide you.
              </p>

              {success ? (
                <div className="bg-emerald-950/40 border border-emerald-900/60 p-6 rounded-2xl flex flex-col items-center text-center space-y-4">
                  <FaCheckCircle className="text-4xl text-emerald-450 animate-bounce" />
                  <h4 className="text-lg font-bold text-white">Visit Scheduled Successfully!</h4>
                  <p className="text-slate-400 text-xs max-w-sm leading-relaxed">
                    Thank you! Our Welcoming Committee has been notified. We will have a host waiting to assist you and your family.
                  </p>
                  <button
                    onClick={() => setSuccess(false)}
                    className="bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold px-6 py-2.5 rounded-xl text-xs uppercase tracking-wider transition cursor-pointer"
                  >
                    Schedule Another
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 text-left">
                  {error && (
                    <div className="bg-rose-950/40 border border-rose-900/40 text-rose-405 p-4 rounded-xl text-xs font-semibold">
                      {error}
                    </div>
                  )}

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-black uppercase tracking-wider text-slate-405">Full Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="John Doe"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="w-full p-3.5 rounded-xl border border-slate-800 bg-slate-950 outline-none focus:border-emerald-500 transition text-xs text-white"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-black uppercase tracking-wider text-slate-405">Email Address *</label>
                      <input
                        type="email"
                        required
                        placeholder="john@example.com"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full p-3.5 rounded-xl border border-slate-800 bg-slate-950 outline-none focus:border-emerald-500 transition text-xs text-white"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-black uppercase tracking-wider text-slate-405">Phone Number *</label>
                      <input
                        type="tel"
                        required
                        placeholder="+254 700 000 000"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className="w-full p-3.5 rounded-xl border border-slate-800 bg-slate-950 outline-none focus:border-emerald-500 transition text-xs text-white"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-black uppercase tracking-wider text-slate-405">Expected Sabbath Date *</label>
                      <input
                        type="date"
                        required
                        value={form.visitDate}
                        onChange={(e) => setForm({ ...form, visitDate: e.target.value })}
                        className="w-full p-3.5 rounded-xl border border-slate-800 bg-slate-950 outline-none focus:border-emerald-500 transition text-xs text-white cursor-pointer"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-black uppercase tracking-wider text-slate-450 flex items-center gap-1">
                        <FaUsers size={12} /> Number of Adults
                      </label>
                      <input
                        type="number"
                        min="1"
                        value={form.adults}
                        onChange={(e) => setForm({ ...form, adults: parseInt(e.target.value) || 1 })}
                        className="w-full p-3.5 rounded-xl border border-slate-800 bg-slate-950 outline-none focus:border-emerald-500 transition text-xs text-white"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-black uppercase tracking-wider text-slate-450 flex items-center gap-1">
                        <FaChild size={12} /> Number of Children
                      </label>
                      <input
                        type="number"
                        min="0"
                        value={form.children}
                        onChange={(e) => setForm({ ...form, children: parseInt(e.target.value) || 0 })}
                        className="w-full p-3.5 rounded-xl border border-slate-800 bg-slate-950 outline-none focus:border-emerald-500 transition text-xs text-white"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase tracking-wider text-slate-450">Special Needs, Allergies, or Requests</label>
                    <textarea
                      placeholder="Wheelchair access needed, child peanut allergy, etc."
                      value={form.specialNeeds}
                      onChange={(e) => setForm({ ...form, specialNeeds: e.target.value })}
                      className="w-full p-3.5 rounded-xl border border-slate-800 bg-slate-950 outline-none focus:border-emerald-500 transition text-xs text-white resize-none h-24"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold py-4 rounded-xl text-xs uppercase tracking-wider transition duration-300 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    {loading ? "Scheduling..." : "Submit Visit Request"}
                    <FaChevronRight size={10} />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
