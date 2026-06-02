import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import { motion } from "framer-motion";
import { FaPlay, FaMusic, FaFilePdf, FaArrowLeft, FaCalendarAlt, FaUser } from "react-icons/fa";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function SermonDetails() {
  const { id } = useParams();
  const [sermon, setSermon] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSermonDetails = async () => {
      try {
        const response = await axios.get(`http://localhost:5000/api/sermons/${id}`);
        setSermon(response.data);
      } catch (error) {
        console.error("Error fetching sermon details:", error);
        if (id === "1" || id === "mock-sermon-1") {
          setSermon({
            title: "Walking in Faith and Victory",
            preacher: "Pastor John Omwega",
            verse: "Hebrews 11:1-6",
            date: "2026-05-16",
            description: "Faith is the substance of things hoped for, the evidence of things not seen. Pr. John teaches us how to walk in faith during seasons of testing and receive spiritual victory.",
            youtubeLink: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
          });
        } else if (id === "2" || id === "mock-sermon-2") {
          setSermon({
            title: "The Ultimate Sacrifice of Love",
            preacher: "Elder Benson Nyberg",
            verse: "John 3:16-21",
            date: "2026-05-09",
            description: "For God so loved the world that He gave His only begotten Son. Elder Benson expounds on the depth of Calvary's sacrifice and what it means to respond to such a grace.",
            youtubeLink: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
          });
        }
      } finally {
        setLoading(false);
      }
    };
    fetchSermonDetails();
  }, [id]);

  const getYoutubeId = (url) => {
    if (!url) return "";
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    return match && match[2].length === 11 ? match[2] : url;
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-slate-50">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-yellow-500"></div>
      </div>
    );
  }

  if (!sermon) {
    return (
      <div className="min-h-screen flex flex-col justify-center items-center bg-slate-50 gap-4">
        <h2 className="text-2xl font-bold text-slate-800">Sermon not found</h2>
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
        <div className="max-w-4xl mx-auto px-6 relative z-10">
          {/* Back button */}
          <Link to="/" className="inline-flex items-center gap-2 text-slate-500 hover:text-yellow-600 transition mb-8 text-sm font-semibold">
            <FaArrowLeft /> Back to homepage
          </Link>

          {/* Title Header */}
          <div className="mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-yellow-600 bg-yellow-50 px-4 py-2 rounded-full border border-yellow-200">
              Sermon Archive
            </span>
            <h1 className="text-3xl md:text-5xl font-black text-slate-800 mt-6 tracking-tight leading-tight">
              {sermon.title}
            </h1>

            <div className="flex items-center gap-6 mt-6 text-sm text-slate-500 border-b border-slate-200/60 pb-6">
              <div className="flex items-center gap-2">
                <FaUser className="text-yellow-600" />
                <span className="font-semibold text-slate-700">{sermon.preacher}</span>
              </div>
              <div className="flex items-center gap-2">
                <FaCalendarAlt className="text-yellow-600" />
                <span>{sermon.date || "Sabbath Service"}</span>
              </div>
            </div>
          </div>

          {/* Media Player Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white p-6 md:p-8 rounded-3xl border border-slate-100 shadow-xl space-y-8"
          >
            {/* YouTube Video Embed */}
            {(sermon.videoUrl || sermon.youtubeLink) ? (
              <div className="aspect-video w-full rounded-2xl overflow-hidden shadow-md">
                <iframe
                  className="w-full h-full border-none"
                  src={`https://www.youtube-nocookie.com/embed/${getYoutubeId(sermon.videoUrl || sermon.youtubeLink)}`}
                  allowFullScreen
                  title={sermon.title}
                />
              </div>
            ) : (
              <div className="w-full h-64 bg-slate-900 rounded-2xl flex items-center justify-center text-white flex-col gap-3">
                <FaPlay size={40} className="text-yellow-500 animate-pulse" />
                <span className="font-bold text-sm tracking-wide">Video stream not available</span>
              </div>
            )}

            {/* Audio MP3 Player */}
            {sermon.audioLink && (
              <div className="space-y-3 bg-slate-50 p-6 rounded-2xl border border-slate-200/60">
                <h4 className="text-sm font-bold uppercase tracking-wider text-slate-700 flex items-center gap-2">
                  <FaMusic className="text-yellow-600" /> Listen to Audio Sermon
                </h4>
                <audio controls src={sermon.audioLink} className="w-full mt-2 outline-none" />
              </div>
            )}

            {/* Content Study description */}
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-slate-800">Sermon Summary & Transcript</h3>
              <p className="text-slate-600 leading-relaxed text-base">
                {sermon.description || "In this weekly sermon, we study scripture and explore the three angels' message of Revelation 14. Download study guide for reference."}
              </p>
            </div>

            {/* PDF Notes Guide Downloader */}
            {sermon.pdfLink && (
              <div className="pt-6 border-t border-slate-200/60 flex flex-col md:flex-row justify-between items-center gap-4">
                <div>
                  <h4 className="font-bold text-slate-800">Download Sermon Materials</h4>
                  <p className="text-slate-400 text-xs mt-1">Includes memory verse cards, PDF outline drafts, and bibliography references.</p>
                </div>
                <a
                  href={sermon.pdfLink}
                  download
                  target="_blank"
                  rel="noreferrer"
                  className="bg-yellow-500 hover:bg-slate-900 text-slate-900 hover:text-white px-6 py-4 rounded-2xl font-bold text-sm tracking-wider uppercase transition shadow-md active:scale-95 duration-200 flex items-center gap-2"
                >
                  <FaFilePdf size={14} /> Download Study PDF
                </a>
              </div>
            )}
          </motion.div>
        </div>
      </section>
      <Footer />
    </>
  );
}

export default SermonDetails;
