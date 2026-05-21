import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import { motion } from "framer-motion";
import { FaBookOpen, FaArrowLeft, FaFilePdf, FaCalendarAlt, FaQuoteLeft, FaQuestionCircle } from "react-icons/fa";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function LessonDetails() {
  const { id } = useParams();
  const [lesson, setLesson] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLessonDetails = async () => {
      try {
        const response = await axios.get(`http://localhost:5000/api/lessons/${id}`);
        setLesson(response.data);
      } catch (error) {
        console.error("Error fetching lesson details:", error);
        // Fallback for mocks
        if (id === "mock-lesson-1") {
          setLesson({
            title: "The Three Angels' Messages",
            quarter: "Q2 2026",
            memoryVerse: "Fear God and give glory to Him, for the hour of His judgment has come.",
            memoryVerseReference: "Revelation 14:7",
            studyGuide: "In this week’s lesson guide, we explore the historic setting and modern significance of Revelation 14. We examine standard Adventist interpretations of the judgment hour, the call to worship the Creator, and the warning against deceptive global union forces.",
            discussionQuestions: [
              "What is the connection between creation and true worship?",
              "How does standard modern secularism challenge the message of the first angel?",
              "In what practical ways can we proclaim Christ's love while sharing warnings?",
            ],
            date: "2026-05-23",
          });
        } else if (id === "mock-lesson-2") {
          setLesson({
            title: "The Seal of God & Mark of the Beast",
            quarter: "Q2 2026",
            memoryVerse: "Here is the patience of the saints; here are those who keep the commandments of God.",
            memoryVerseReference: "Revelation 14:12",
            studyGuide: "This guide dives deeply into the seals, comparing the seal of ownership by God and the marked allegiances of beast powers. We look at the Sabbath as a core sign of allegiance and loyalty.",
            discussionQuestions: [
              "Why is character preparation vital to receiving the final seal of ownership?",
              "What does keeping the commandments of God mean in a grace-filled covenant?",
            ],
            date: "2026-05-30",
          });
        }
      } finally {
        setLoading(false);
      }
    };
    fetchLessonDetails();
  }, [id]);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-slate-50">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-yellow-500"></div>
      </div>
    );
  }

  if (!lesson) {
    return (
      <div className="min-h-screen flex flex-col justify-center items-center bg-slate-50 gap-4">
        <h2 className="text-2xl font-bold text-slate-800">Lesson not found</h2>
        <Link to="/lessons" className="text-yellow-600 font-semibold hover:underline flex items-center gap-2">
          <FaArrowLeft /> Back to Lessons
        </Link>
      </div>
    );
  }

  return (
    <>
      <Navbar />
      <section className="py-28 bg-slate-50 relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <Link to="/lessons" className="inline-flex items-center gap-2 text-slate-500 hover:text-yellow-600 transition mb-8 text-sm font-semibold">
            <FaArrowLeft /> Back to Lesson Booklet List
          </Link>

          {/* Heading */}
          <div className="mb-10 text-center md:text-left">
            <span className="text-xs font-bold uppercase tracking-widest text-yellow-600 bg-yellow-50 px-4 py-2 rounded-full border border-yellow-200">
              Sabbath School Lesson Guide
            </span>
            <h1 className="text-3xl md:text-5xl font-black text-slate-800 mt-6 tracking-tight leading-tight">
              {lesson.title}
            </h1>

            <div className="flex justify-center md:justify-start items-center gap-6 mt-6 text-sm text-slate-500 border-b border-slate-200/60 pb-6">
              <span className="text-yellow-600 bg-yellow-50 px-3 py-1 rounded-full border border-yellow-200 font-semibold">{lesson.quarter}</span>
              <span className="flex items-center gap-1"><FaCalendarAlt /> Week Study: {lesson.date}</span>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8 items-start">
            {/* Memory Verse & Download card */}
            <div className="space-y-6">
              <div className="bg-slate-900 text-white p-8 rounded-3xl shadow-xl relative overflow-hidden">
                <div className="absolute -top-6 -left-6 text-white/5"><FaQuoteLeft size={72} /></div>
                <div className="relative z-10 space-y-4">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-yellow-500">Memory Verse</h4>
                  <blockquote className="italic text-base leading-relaxed text-slate-250">
                    “{lesson.memoryVerse}”
                  </blockquote>
                  <cite className="block not-italic font-bold text-xs text-right text-yellow-400 mt-2">— {lesson.memoryVerseReference}</cite>
                </div>
              </div>

              {lesson.pdfLink && (
                <a
                  href={lesson.pdfLink}
                  download
                  className="w-full bg-white border border-slate-200 text-slate-700 hover:bg-slate-900 hover:text-white hover:border-slate-900 p-5 rounded-2xl font-bold text-xs tracking-wider uppercase transition shadow-sm flex items-center justify-center gap-2 duration-300 cursor-pointer"
                >
                  <FaFilePdf size={14} className="text-rose-500" />
                  Download Lesson Booklet PDF
                </a>
              )}
            </div>

            {/* Study Guide Content & Questions */}
            <div className="md:col-span-2 space-y-8">
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white p-8 md:p-10 rounded-3xl border border-slate-100 shadow-xl space-y-6"
              >
                <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                  <FaBookOpen className="text-yellow-600" /> Lesson Study Guide
                </h3>
                <p className="text-slate-650 leading-relaxed text-base whitespace-pre-line">
                  {lesson.studyGuide}
                </p>
              </motion.div>

              {/* Discussion Questions */}
              {lesson.discussionQuestions && lesson.discussionQuestions.length > 0 && (
                <div className="bg-slate-100/60 border border-slate-200/60 p-8 rounded-3xl space-y-6">
                  <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                    <FaQuestionCircle className="text-yellow-600" /> Sabbath School Discussion
                  </h3>

                  <ol className="space-y-4">
                    {lesson.discussionQuestions.map((q, idx) => (
                      <li key={idx} className="flex gap-4 items-start text-slate-600 text-sm leading-relaxed">
                        <span className="w-6 h-6 rounded-full bg-yellow-500 text-slate-900 font-bold flex items-center justify-center shrink-0 text-xs">
                          {idx + 1}
                        </span>
                        <span>{q}</span>
                      </li>
                    ))}
                  </ol>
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

export default LessonDetails;
