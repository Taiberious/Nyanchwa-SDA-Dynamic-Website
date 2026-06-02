import { useState, useEffect } from "react";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
import { useLanguage } from "../context/LanguageContext";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { motion, AnimatePresence } from "framer-motion";
import { FaSync, FaSearch, FaPlay, FaCalendarAlt, FaUserAlt, FaCheckCircle, FaExclamationCircle } from "react-icons/fa";

export default function MediaTeam() {
  const { user } = useAuth();
  const { t } = useLanguage();
  const [sermons, setSermons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [syncing, setSyncing] = useState(false);
  const [channelId, setChannelId] = useState("UCf3dD2EkyZgD5Q3Qk4-g_oA"); // Default Hope Channel ID
  const [syncMessage, setSyncMessage] = useState("");
  const [syncError, setSyncError] = useState("");
  
  // Search & Filter
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSermon, setSelectedSermon] = useState(null);

  // Check if current user is media manager (Admin, Pastor, Elder, Media Team)
  const isMediaManager = user && [
    "superadmin", "admin", "pastor", "elder", "mediateam"
  ].includes(user.role.toLowerCase().replace(/[\s_-]+/g, ""));

  const fetchSermons = async () => {
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:5000/api/sermons");
      setSermons(res.data || []);
      if (res.data && res.data.length > 0) {
        setSelectedSermon(res.data[0]); // Select latest by default
      }
    } catch (err) {
      console.error("Error fetching sermons:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSermons();
  }, []);

  const handleSync = async (e) => {
    e.preventDefault();
    setSyncing(true);
    setSyncMessage("");
    setSyncError("");

    try {
      const token = localStorage.getItem("token");
      const headers = { Authorization: `Bearer ${token}` };
      const res = await axios.post(
        "http://localhost:5000/api/sermons/sync-youtube",
        { channelId },
        { headers }
      );

      if (res.data.success) {
        setSyncMessage(res.data.message);
        // Refresh list
        fetchSermons();
      } else {
        setSyncError(res.data.message || "Failed to sync videos.");
      }
    } catch (err) {
      setSyncError(err.response?.data?.message || "Error connecting to server.");
    } finally {
      setSyncing(false);
    }
  };

  const getYoutubeEmbedUrl = (url) => {
    if (!url) return "";
    // Extract video ID from youtube URL
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) 
      ? `https://www.youtube.com/embed/${match[2]}?autoplay=1`
      : url;
  };

  const filteredSermons = sermons.filter(s => 
    s.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    s.preacher.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.description?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-slate-950 text-slate-100 py-24 px-6 md:px-12">
        <div className="max-w-7xl mx-auto space-y-12">
          
          {/* Header */}
          <div className="text-center md:text-left border-b border-slate-800 pb-8 flex flex-col md:flex-row justify-between items-center gap-6">
            <div>
              <h1 className="text-4xl md:text-5xl font-black tracking-tight text-white">
                Media <span className="text-yellow-500">Center</span>
              </h1>
              <p className="text-slate-400 mt-2">
                Watch past sermons, live stream broadcasts, and media team program updates.
              </p>
            </div>
            <div className="relative w-full md:w-80">
              <FaSearch className="absolute left-4 top-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search sermons or speakers..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-11 pr-4 py-3 rounded-2xl bg-slate-900 border border-slate-850 outline-none focus:border-yellow-500 text-sm transition"
              />
            </div>
          </div>

          {/* Media Sync Admin panel */}
          {isMediaManager && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-6 rounded-3xl bg-slate-900 border border-slate-800 grid md:grid-cols-3 gap-6 items-center"
            >
              <div className="space-y-1">
                <h3 className="font-bold text-lg text-white flex items-center gap-2">
                  <FaSync className="text-yellow-500 animate-spin-slow" /> YouTube Automation Panel
                </h3>
                <p className="text-xs text-slate-400">Fetch and publish played sermons automatically from your YouTube Channel feed.</p>
              </div>

              <form onSubmit={handleSync} className="flex gap-2 col-span-2">
                <input
                  type="text"
                  placeholder="Enter YouTube Channel ID"
                  required
                  value={channelId}
                  onChange={(e) => setChannelId(e.target.value)}
                  className="flex-1 px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 outline-none focus:border-yellow-500 text-xs text-slate-300 font-mono"
                />
                <button
                  type="submit"
                  disabled={syncing}
                  className="bg-yellow-500 hover:bg-yellow-600 disabled:bg-slate-800 text-slate-950 font-bold px-6 py-3 rounded-xl text-xs uppercase tracking-wider transition duration-200 cursor-pointer shrink-0 flex items-center gap-2"
                >
                  {syncing ? "Syncing..." : "Sync Channel"}
                </button>
              </form>

              {/* Status alerts */}
              <AnimatePresence>
                {syncMessage && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="col-span-3 p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-xl text-xs font-semibold flex items-center gap-2"
                  >
                    <FaCheckCircle /> {syncMessage}
                  </motion.div>
                )}
                {syncError && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="col-span-3 p-3 bg-rose-500/10 border border-rose-500/20 text-rose-400 rounded-xl text-xs font-semibold flex items-center gap-2"
                  >
                    <FaExclamationCircle /> {syncError}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}

          {/* Loading view */}
          {loading ? (
            <div className="flex flex-col items-center py-20 gap-4 text-slate-400">
              <FaSync className="animate-spin text-4xl text-yellow-500" />
              <p className="text-sm font-semibold tracking-widest uppercase">Loading media records...</p>
            </div>
          ) : sermons.length === 0 ? (
            <div className="text-center py-20 text-slate-500">
              No sermons found in database. Please sync with YouTube to seed.
            </div>
          ) : (
            /* Layout: Video player side, playlist side */
            <div className="grid lg:grid-cols-3 gap-8">
              
              {/* Selected Video Player & Details */}
              <div className="lg:col-span-2 space-y-6">
                {selectedSermon ? (
                  <>
                    {/* Video Player */}
                    <div className="aspect-video w-full rounded-3xl overflow-hidden bg-black border border-slate-800 shadow-2xl relative">
                      {selectedSermon.videoUrl ? (
                        <iframe
                          src={getYoutubeEmbedUrl(selectedSermon.videoUrl)}
                          title={selectedSermon.title}
                          className="w-full h-full border-0"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                        ></iframe>
                      ) : (
                        <div className="w-full h-full flex flex-col justify-center items-center gap-3">
                          <img 
                            src={selectedSermon.thumbnail || "https://images.unsplash.com/photo-1519491050282-cf00c82424b4"} 
                            alt={selectedSermon.title}
                            className="absolute inset-0 w-full h-full object-cover opacity-30" 
                          />
                          <p className="z-10 text-slate-400 text-sm font-bold uppercase tracking-wider">Audio Sermon Only</p>
                          {selectedSermon.audioUrl && (
                            <audio src={selectedSermon.audioUrl} controls className="z-10 mt-2 w-80"></audio>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Metadata Card */}
                    <div className="bg-slate-900 border border-slate-800 p-6 md:p-8 rounded-3xl space-y-4">
                      <div className="flex flex-wrap gap-4 items-center justify-between">
                        <span className="bg-yellow-500/10 border border-yellow-500/20 text-yellow-500 px-3.5 py-1.5 rounded-full text-xs font-black uppercase tracking-wider">
                          {selectedSermon.verse || "Divine Service"}
                        </span>
                        <div className="flex gap-4 text-xs text-slate-400">
                          <span className="flex items-center gap-1.5"><FaUserAlt /> {selectedSermon.preacher}</span>
                          <span className="flex items-center gap-1.5"><FaCalendarAlt /> {selectedSermon.date}</span>
                        </div>
                      </div>

                      <h2 className="text-2xl md:text-3xl font-black text-white leading-tight">
                        {selectedSermon.title}
                      </h2>

                      <p className="text-slate-300 text-sm leading-relaxed whitespace-pre-line border-t border-slate-800/60 pt-4">
                        {selectedSermon.description || "No full sermon description available."}
                      </p>
                    </div>
                  </>
                ) : (
                  <div className="aspect-video w-full rounded-3xl bg-slate-900 border border-slate-800 flex justify-center items-center text-slate-500">
                    Select a sermon to view.
                  </div>
                )}
              </div>

              {/* Sermons Playlist list */}
              <div className="space-y-4">
                <h3 className="font-black text-lg text-white tracking-tight pl-2">Sermons Archive ({filteredSermons.length})</h3>
                
                <div className="space-y-3 max-h-[70vh] overflow-y-auto pr-2 custom-scrollbar">
                  {filteredSermons.map((sermon) => {
                    const isSelected = selectedSermon && selectedSermon._id === sermon._id;
                    return (
                      <div
                        key={sermon._id}
                        onClick={() => setSelectedSermon(sermon)}
                        className={`p-4 rounded-2xl border transition cursor-pointer flex gap-4 items-center ${
                          isSelected 
                            ? "bg-yellow-500 border-yellow-500 text-slate-950 font-bold" 
                            : "bg-slate-900 border-slate-850 hover:bg-slate-850 text-slate-300"
                        }`}
                      >
                        {/* Thumbnail or Icon */}
                        <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0 bg-slate-950 relative flex items-center justify-center">
                          {sermon.thumbnail ? (
                            <img src={sermon.thumbnail} alt={sermon.title} className="w-full h-full object-cover" />
                          ) : (
                            <FaPlay size={12} className={isSelected ? "text-slate-950" : "text-yellow-500"} />
                          )}
                          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                            <FaPlay size={10} className="text-white" />
                          </div>
                        </div>

                        {/* Text */}
                        <div className="min-w-0 flex-1">
                          <h4 className={`text-xs line-clamp-2 leading-snug font-bold ${isSelected ? "text-slate-950" : "text-white"}`}>
                            {sermon.title}
                          </h4>
                          <div className="flex gap-2 items-center text-[10px] mt-1.5 opacity-80">
                            <span className="truncate">{sermon.preacher}</span>
                            <span>•</span>
                            <span className="shrink-0">{sermon.date}</span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>
          )}

        </div>
      </div>
      <Footer />
    </>
  );
}
