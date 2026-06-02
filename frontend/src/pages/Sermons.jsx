import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { motion } from "framer-motion";
import { FaPlay, FaSearch, FaCalendarAlt, FaUser, FaBook, FaMusic, FaClock } from "react-icons/fa";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function Sermons() {
  const [sermons, setSermons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [tempSearch, setTempSearch] = useState("");

  const fetchSermons = async () => {
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:5000/api/sermons");
      setSermons(res.data || []);
    } catch (err) {
      console.error("Error fetching sermons:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSermons();
  }, []);

  const getYoutubeId = (url) => {
    if (!url) return "";
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    return match && match[2].length === 11 ? match[2] : "";
  };

  const filteredSermons = sermons.filter(
    (s) =>
      s.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.preacher.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.verse?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const latestSermon = sermons.length > 0 ? sermons[0] : null;
  const previousSermons = sermons.length > 1 ? filteredSermons.filter(s => s._id !== latestSermon._id) : filteredSermons;

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-slate-950 text-slate-100 py-24 px-6 md:px-12 relative overflow-hidden">
        {/* Decorative Glow */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-500/5 rounded-full blur-[100px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto space-y-16 relative z-10">
          
          {/* Hero Banner */}
          <div className="text-center space-y-4 max-w-2xl mx-auto">
            <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-400 bg-emerald-950/40 px-4 py-2 rounded-full border border-emerald-550/30">
              Sermon Library
            </span>
            <h1 className="text-4xl md:text-5xl font-black tracking-tight text-white mt-6">
              Sabbath Worship Sermons
            </h1>
            <p className="text-slate-400 text-sm md:text-base leading-relaxed">
              Explore our collection of inspired sermons, scripture expositions, and spiritual resources to help grow your faith.
            </p>

            {/* Search Input Form */}
            <form 
              onSubmit={(e) => {
                e.preventDefault();
                setSearchTerm(tempSearch);
              }}
              className="flex gap-2 max-w-md mx-auto mt-6"
            >
              <div className="relative flex-1">
                <FaSearch className="absolute left-4 top-3.5 text-slate-500" />
                <input
                  type="text"
                  placeholder="Search by topic, speaker, or verse..."
                  value={tempSearch}
                  onChange={(e) => setTempSearch(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 rounded-2xl bg-slate-900 border border-slate-850 outline-none focus:border-emerald-500 text-sm text-slate-100 placeholder-slate-500 transition"
                />
              </div>
              <button
                type="submit"
                className="bg-emerald-500 hover:bg-emerald-600 text-slate-950 px-6 rounded-2xl font-bold text-xs uppercase tracking-wider transition cursor-pointer"
              >
                Query
              </button>
            </form>
          </div>

          {/* Loading State */}
          {loading ? (
            <div className="flex flex-col items-center py-20 gap-4">
              <div className="animate-spin h-10 w-10 border-4 border-emerald-500 border-t-transparent rounded-full"></div>
              <p className="text-sm font-semibold tracking-wider text-slate-450 uppercase">Loading Sermons...</p>
            </div>
          ) : (
            <>
              {/* Featured / Latest Sermon */}
              {latestSermon && !searchTerm && (
                <div className="space-y-6">
                  <div className="flex items-center gap-2 pl-2">
                    <span className="h-2 w-2 rounded-full bg-rose-500 animate-ping"></span>
                    <h3 className="font-extrabold text-sm uppercase tracking-widest text-emerald-400">Featured Latest Sermon</h3>
                  </div>

                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="grid lg:grid-cols-5 bg-slate-900 border border-slate-850 shadow-xl rounded-3xl overflow-hidden"
                  >
                    {/* Media content */}
                    <div className="lg:col-span-3 aspect-video bg-black relative">
                      {latestSermon.youtubeLink ? (
                        <iframe
                          src={`https://www.youtube-nocookie.com/embed/${getYoutubeId(latestSermon.youtubeLink)}`}
                          title={latestSermon.title}
                          className="w-full h-full border-0"
                          allowFullScreen
                        ></iframe>
                      ) : (
                        <div className="w-full h-full flex flex-col justify-center items-center relative">
                          <img
                             src={latestSermon.thumbnail || "https://images.unsplash.com/photo-1507692049790-de58290a4334"}
                             alt={latestSermon.title}
                             className="absolute inset-0 w-full h-full object-cover opacity-45"
                          />
                          <div className="z-10 text-white font-bold tracking-wider uppercase bg-black/60 px-4 py-2 rounded-xl text-xs flex items-center gap-2">
                            <FaMusic /> Audio-Only Sermon
                          </div>
                          {latestSermon.audioLink && (
                            <audio controls src={latestSermon.audioLink} className="z-10 mt-4 w-72"></audio>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Metadata Card */}
                    <div className="lg:col-span-2 p-8 flex flex-col justify-between space-y-6">
                      <div className="space-y-4">
                        <div className="flex flex-wrap gap-2 items-center text-xs text-slate-400">
                          <span className="flex items-center gap-1"><FaUser className="text-emerald-450" /> {latestSermon.preacher}</span>
                          <span>•</span>
                          <span className="flex items-center gap-1"><FaCalendarAlt className="text-emerald-450" /> {latestSermon.date}</span>
                        </div>

                        <h2 className="text-2xl md:text-3xl font-black text-white tracking-tight leading-tight">
                          {latestSermon.title}
                        </h2>

                        {latestSermon.verse && (
                          <div className="inline-flex items-center gap-1.5 bg-emerald-950/60 text-emerald-400 px-3 py-1 rounded-lg text-xs font-bold border border-emerald-850/40">
                            <FaBook size={10} /> {latestSermon.verse}
                          </div>
                        )}

                        <p className="text-slate-450 text-xs md:text-sm leading-relaxed line-clamp-4 pt-2">
                          {latestSermon.description || "Tune in to listen to this inspired sermon message delivered at Nyanchwa Seventh-day Adventist Church."}
                        </p>
                      </div>

                      <div>
                        <Link
                          to={`/sermons/${latestSermon._id}`}
                          className="inline-flex items-center gap-2 bg-slate-950 border border-slate-800 hover:bg-emerald-500 hover:text-slate-950 font-bold px-6 py-3.5 rounded-2xl text-xs uppercase tracking-wider transition duration-250 shadow-md cursor-pointer text-slate-300"
                        >
                          <FaPlay size={10} /> View Sermon Details
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                </div>
              )}

              {/* Archive / Previous Sermons Grid */}
              <div className="space-y-6">
                <h3 className="font-black text-xl text-white tracking-tight pl-1">
                  {searchTerm ? `Search Results (${filteredSermons.length})` : "Sermon Archives"}
                </h3>

                {filteredSermons.length === 0 ? (
                  <div className="text-center py-20 bg-slate-900 border border-slate-850 rounded-3xl text-slate-500">
                    No matching sermons found in database.
                  </div>
                ) : (
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {(searchTerm ? filteredSermons : previousSermons).map((sermon) => (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        key={sermon._id}
                        className="bg-slate-900 border border-slate-850 rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition flex flex-col hover:-translate-y-1 duration-200"
                      >
                        {/* Image wrapper */}
                        <div className="relative aspect-video bg-slate-950 shrink-0">
                          <img
                            src={sermon.thumbnail || "https://images.unsplash.com/photo-1438243447756-97db78fc814c?q=80&w=600"}
                            alt={sermon.title}
                            className="w-full h-full object-cover"
                          />
                          <Link
                            to={`/sermons/${sermon._id}`}
                            className="absolute inset-0 bg-slate-950/40 opacity-0 hover:opacity-100 transition flex items-center justify-center cursor-pointer"
                          >
                            <div className="bg-emerald-500 text-slate-950 p-4 rounded-full shadow-lg transform scale-90 hover:scale-100 transition duration-200">
                              <FaPlay size={12} />
                            </div>
                          </Link>
                        </div>

                        {/* Card Content */}
                        <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                          <div className="space-y-2">
                            <div className="flex gap-3 text-[11px] text-slate-455">
                              <span className="flex items-center gap-1"><FaUser className="text-emerald-400" /> {sermon.preacher}</span>
                              <span className="flex items-center gap-1"><FaCalendarAlt className="text-emerald-400" /> {sermon.date}</span>
                            </div>
                            
                            <h4 className="font-extrabold text-white text-base leading-snug line-clamp-2 hover:text-emerald-400 transition">
                              <Link to={`/sermons/${sermon._id}`}>{sermon.title}</Link>
                            </h4>

                            {sermon.verse && (
                              <div className="inline-flex items-center gap-1 bg-slate-950 text-slate-400 px-2 py-0.5 rounded text-[10px] font-bold border border-slate-850">
                                <FaBook size={8} /> {sermon.verse}
                              </div>
                            )}
                          </div>

                          <div className="pt-2 border-t border-slate-850 flex justify-between items-center">
                            <span className="text-[10px] text-slate-500 flex items-center gap-1">
                              <FaClock /> Weekly Worship
                            </span>
                            <Link
                              to={`/sermons/${sermon._id}`}
                              className="text-xs font-extrabold text-slate-300 hover:text-emerald-400 transition"
                            >
                              Watch Now &rarr;
                            </Link>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>
            </>
          )}

        </div>
      </div>
      <Footer />
    </>
  );
}