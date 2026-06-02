import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { motion } from "framer-motion";
import { FaBookOpen, FaCalendarAlt, FaChevronRight, FaFilePdf } from "react-icons/fa";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function LessonList() {
  const [lessons, setLessons] = useState([]);
  const [loading, setLoading] = useState(true);

  const fallbackLessons = [
    {
      _id: "mock-lesson-1",
      title: "The Three Angels' Messages",
      quarter: "Q2 2026",
      memoryVerse: "Fear God and give glory to Him, for the hour of His judgment has come.",
      memoryVerseReference: "Revelation 14:7",
      date: "2026-05-23",
    },
    {
      _id: "mock-lesson-2",
      title: "The Seal of God & Mark of the Beast",
      quarter: "Q2 2026",
      memoryVerse: "Here is the patience of the saints; here are those who keep the commandments of God.",
      memoryVerseReference: "Revelation 14:12",
      date: "2026-05-30",
    },
  ];

  useEffect(() => {
    const fetchLessons = async () => {
      try {
        const response = await axios.get("http://localhost:5000/api/lessons");
        if (response.data && response.data.length > 0) {
          setLessons(response.data);
        } else {
          setLessons(fallbackLessons);
        }
      } catch (error) {
        console.error("Error fetching lessons:", error);
        setLessons(fallbackLessons);
      } finally {
        setLoading(false);
      }
    };
    fetchLessons();
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } },
  };

  return (
    <>
      <Navbar />
      <section className="py-28 bg-slate-950 min-h-screen text-slate-100 relative overflow-hidden">
        {/* Glow */}
        <div className="absolute top-1/4 right-1/4 w-[450px] h-[450px] bg-emerald-500/5 rounded-full blur-[120px] pointer-events-none"></div>

        <div className="max-w-6xl mx-auto px-6 relative z-10 animate-fade-in">
          <div className="text-center mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-450 bg-emerald-950/40 px-4 py-2 rounded-full border border-emerald-550/30">
              Weekly Study booklet
            </span>
            <h2 className="text-4xl md:text-5xl font-black text-white mt-6 tracking-tight">
              Sabbath School Lessons
            </h2>
            <div className="w-16 h-1 bg-emerald-500 mx-auto mt-6 rounded-full"></div>
            <p className="mt-6 text-slate-400 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
              Study the word daily. Explore our weekly Sabbath School lesson study guides, memory verses, and discussion booklets.
            </p>
          </div>

          {loading ? (
            <div className="flex justify-center items-center py-20">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-emerald-550"></div>
            </div>
          ) : (
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto"
            >
              {lessons.map((lesson) => (
                <motion.div
                  key={lesson._id}
                  variants={cardVariants}
                  className="bg-slate-900 border border-slate-850 rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1.5"
                >
                  <div className="space-y-5">
                    <div className="flex justify-between items-center text-xs text-slate-400 font-bold uppercase tracking-wider">
                      <span className="text-emerald-400 bg-emerald-950/60 px-3 py-1 rounded-full border border-emerald-850/40">{lesson.quarter}</span>
                      <span className="flex items-center gap-1"><FaCalendarAlt /> {lesson.date}</span>
                    </div>

                    <h3 className="text-xl font-bold text-white group-hover:text-emerald-400 transition-colors tracking-tight">
                      {lesson.title}
                    </h3>

                    <div className="bg-slate-950 p-5 rounded-2xl border border-slate-850 italic text-slate-400 text-xs leading-relaxed relative">
                      “{lesson.memoryVerse}”
                      <span className="block mt-2 font-bold text-slate-500 not-italic text-[10px] text-right">— {lesson.memoryVerseReference}</span>
                    </div>
                  </div>

                  <div className="mt-8 flex gap-3">
                    <Link
                      to={`/lessons/${lesson._id}`}
                      className="flex-1 bg-slate-950 hover:bg-emerald-500 border border-slate-800 hover:border-emerald-500 text-slate-350 hover:text-slate-950 py-4 rounded-xl font-bold text-xs tracking-wider uppercase transition shadow duration-350 flex items-center justify-center gap-2"
                    >
                      <FaBookOpen size={12} />
                      Study Guide
                      <FaChevronRight size={10} />
                    </Link>
                    {lesson.pdfLink && (
                      <a
                        href={lesson.pdfLink}
                        download
                        className="bg-slate-950 border border-slate-800 text-slate-400 hover:bg-rose-500 hover:text-white hover:border-rose-500 px-4 py-4 rounded-xl font-bold text-xs tracking-wider uppercase transition shadow-sm flex items-center justify-center gap-2 duration-300 cursor-pointer"
                        title="Download Lesson Booklet PDF"
                      >
                        <FaFilePdf size={14} className="text-rose-500 hover:text-white transition-colors" />
                        PDF
                      </a>
                    )}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </div>
      </section>
      <Footer />
    </>
  );
}

export default LessonList;
