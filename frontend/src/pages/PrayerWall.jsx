import { useState, useEffect } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import { FaPray, FaUserAstronaut, FaCalendarAlt, FaPaperPlane, FaLock, FaGlobe } from "react-icons/fa";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function PrayerWall() {
  const [prayers, setPrayers] = useState([]);
  const [loading, setLoading] = useState(true);

  // Form state
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isPublic, setIsPublic] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState("");
  const [success, setSuccess] = useState(false);

  const fetchPrayers = async () => {
    try {
      const response = await axios.get("http://localhost:5000/api/prayers/wall");
      setPrayers(response.data);
    } catch (error) {
      console.error("Error fetching prayer wall:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPrayers();
  }, []);

  const handlePray = async (id) => {
    try {
      const response = await axios.post(`http://localhost:5000/api/prayers/${id}/pray`);
      if (response.data.success) {
        // Update local state count
        setPrayers((prev) =>
          prev.map((p) =>
            p._id === id ? { ...p, prayedCount: response.data.prayedCount } : p
          )
        );
      }
    } catch (error) {
      console.error("Error incrementing prayer count:", error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!message.trim()) return;

    setSubmitting(true);
    setSubmitMessage("");
    try {
      const payload = {
        name: name.trim() || "Anonymous",
        email: email.trim(),
        message: message.trim(),
        isPublic,
      };

      await axios.post("http://localhost:5000/api/prayers", payload);
      setSuccess(true);
      setSubmitMessage(
        isPublic
          ? "Thank you. Your prayer request has been posted on the wall."
          : "Your private prayer request has been submitted to the Pastors and Elders."
      );
      setName("");
      setEmail("");
      setMessage("");
      setIsPublic(true);
      fetchPrayers();

      setTimeout(() => {
        setSuccess(false);
        setSubmitMessage("");
      }, 5000);
    } catch (error) {
      setSuccess(false);
      setSubmitMessage("Error submitting prayer request. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <Navbar />
      <section className="py-28 bg-slate-950 min-h-screen text-slate-100 relative overflow-hidden">
        {/* Background glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-400 bg-emerald-950/40 px-4 py-2 rounded-full border border-emerald-550/40">
              Intercessory Ministry
            </span>
            <h1 className="text-4xl md:text-6xl font-black text-white mt-6 tracking-tight leading-tight">
              Community <span className="text-emerald-450">Prayer Wall</span>
            </h1>
            <p className="text-slate-400 text-sm md:text-base mt-4">
              “For where two or three are gathered together in My name, I am there in the midst of them.” — Matthew 18:20. Post requests publicly or privately for pastoral intercession.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-12">
            {/* Submit Request Box */}
            <div className="lg:col-span-1">
              <div className="bg-slate-900 border border-slate-850 p-6 md:p-8 rounded-3xl shadow-2xl relative sticky top-28">
                <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                  <FaPray className="text-emerald-450" /> Request Intercession
                </h3>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-400 mb-2">Your Name (Optional)</label>
                    <input
                      type="text"
                      placeholder="Leave blank for Anonymous"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 focus:border-emerald-500 rounded-xl p-3.5 text-slate-200 outline-none transition text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-400 mb-2">Email Address (Optional)</label>
                    <input
                      type="email"
                      placeholder="For updates or pastoral response"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 focus:border-emerald-500 rounded-xl p-3.5 text-slate-200 outline-none transition text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-400 mb-2">Prayer Need / Request</label>
                    <textarea
                      placeholder="Write your request here..."
                      rows={5}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 focus:border-emerald-500 rounded-xl p-3.5 text-slate-200 outline-none transition text-sm resize-none"
                    />
                  </div>

                  {/* Visibility Settings */}
                  <div className="bg-slate-950 border border-slate-850 p-4 rounded-xl space-y-3">
                    <label className="block text-xs font-bold uppercase text-slate-400">Visibility</label>
                    <div className="flex gap-4">
                      <label className="flex items-center gap-2 text-xs font-semibold cursor-pointer select-none">
                        <input
                          type="radio"
                          name="visibility"
                          checked={isPublic}
                          onChange={() => setIsPublic(true)}
                          className="accent-emerald-550 h-4 w-4"
                        />
                        <span className="flex items-center gap-1 text-slate-300">
                          <FaGlobe className="text-emerald-400 text-xs" /> Share Publicly
                        </span>
                      </label>
                      <label className="flex items-center gap-2 text-xs font-semibold cursor-pointer select-none">
                        <input
                          type="radio"
                          name="visibility"
                          checked={!isPublic}
                          onChange={() => setIsPublic(false)}
                          className="accent-emerald-550 h-4 w-4"
                        />
                        <span className="flex items-center gap-1 text-slate-300">
                          <FaLock className="text-rose-400 text-xs" /> Private (Pastors Only)
                        </span>
                      </label>
                    </div>
                  </div>

                  {submitMessage && (
                    <div className={`p-4 rounded-xl border text-xs font-medium ${
                      success
                        ? "bg-emerald-950/40 border-emerald-550/30 text-emerald-400"
                        : "bg-rose-950/40 border-rose-550/30 text-rose-450"
                    }`}>
                      {submitMessage}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting || !message.trim()}
                    className="w-full bg-emerald-500 hover:bg-emerald-600 disabled:bg-slate-800 text-slate-950 font-bold rounded-2xl p-4 text-xs tracking-wider uppercase flex items-center justify-center gap-2 transition duration-200 cursor-pointer"
                  >
                    <FaPaperPlane /> {submitting ? "Sending..." : "Submit Request"}
                  </button>
                </form>
              </div>
            </div>

            {/* Public Wall */}
            <div className="lg:col-span-2 space-y-6">
              {loading ? (
                <div className="flex justify-center items-center py-20">
                  <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-emerald-550"></div>
                </div>
              ) : prayers.length > 0 ? (
                <div className="grid gap-6">
                  <AnimatePresence>
                    {prayers.map((prayer, idx) => (
                      <motion.div
                        key={prayer._id}
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.05 }}
                        className="bg-slate-900 border border-slate-850 p-6 rounded-3xl shadow-xl flex flex-col justify-between hover:border-slate-800 transition duration-300 relative overflow-hidden"
                      >
                        {/* Quote decoration */}
                        <div className="absolute right-6 top-6 text-slate-850/40"><FaPray size={48} /></div>

                        <div className="space-y-4 relative z-10">
                          <div className="flex items-center gap-2 text-xs text-slate-400">
                            <div className="w-8 h-8 rounded-full bg-emerald-950/60 border border-emerald-850/40 flex items-center justify-center">
                              <FaUserAstronaut className="text-emerald-400" size={12} />
                            </div>
                            <div>
                              <p className="font-bold text-slate-200">{prayer.name}</p>
                              <p className="flex items-center gap-1 text-[10px] text-slate-550 mt-0.5">
                                <FaCalendarAlt /> {new Date(prayer.createdAt).toLocaleDateString(undefined, {
                                  month: "short",
                                  day: "numeric",
                                  year: "numeric"
                                })}
                              </p>
                            </div>
                          </div>

                          <p className="text-slate-300 text-sm leading-relaxed whitespace-pre-line pr-10">
                            "{prayer.message}"
                          </p>
                        </div>

                        {/* Interactive pray footer */}
                        <div className="border-t border-slate-850 mt-6 pt-4 flex justify-between items-center relative z-10">
                          <span className="text-[11px] text-slate-500 font-medium">
                            {prayer.prayedCount > 0
                              ? `${prayer.prayedCount} ${prayer.prayedCount === 1 ? "person is" : "people are"} praying for this need`
                              : "Be the first to pray for this request"}
                          </span>
                          <button
                            onClick={() => handlePray(prayer._id)}
                            className="px-4.5 py-2 bg-emerald-950 hover:bg-emerald-500 border border-emerald-800/40 hover:border-emerald-500 text-emerald-400 hover:text-slate-950 rounded-2xl text-[11px] font-bold uppercase tracking-wider transition duration-300 flex items-center gap-2 cursor-pointer active:scale-95"
                          >
                            <FaPray /> I Prayed for This
                          </button>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              ) : (
                <div className="text-center py-20 bg-slate-900 border border-slate-850 rounded-3xl">
                  <FaPray size={48} className="text-slate-700 mx-auto mb-4" />
                  <p className="text-slate-400 text-sm font-semibold">The prayer wall is currently empty.</p>
                  <p className="text-slate-550 text-xs mt-1">Submit your request using the form to start.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}

export default PrayerWall;
