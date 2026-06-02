import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import { motion } from "framer-motion";
import { FaBookOpen, FaArrowLeft, FaFilePdf, FaCalendarAlt, FaQuoteLeft, FaQuestionCircle, FaEdit, FaSave, FaComments, FaUserCircle } from "react-icons/fa";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useAuth } from "../context/AuthContext";

function LessonDetails() {
  const { id } = useParams();
  const { user } = useAuth();
  const [lesson, setLesson] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("content"); // "content", "notes", "discussion"

  // Personal notes state
  const [noteText, setNoteText] = useState("");
  const [savingNote, setSavingNote] = useState(false);
  const [saveStatus, setSaveStatus] = useState("");

  // Discussion state
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState("");
  const [submittingComment, setSubmittingComment] = useState(false);

  const token = localStorage.getItem("token");
  const config = token ? { headers: { Authorization: `Bearer ${token}` } } : {};

  useEffect(() => {
    const fetchLessonDetails = async () => {
      try {
        const response = await axios.get(`http://localhost:5000/api/lessons/${id}`);
        setLesson(response.data);
      } catch (error) {
        console.error("Error fetching lesson details:", error);
        // Fallback mock datasets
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

  // Load study notes when the user views the notes tab
  useEffect(() => {
    if (activeTab === "notes" && user) {
      axios
        .get(`http://localhost:5000/api/lessons/${id}/notes`, config)
        .then((res) => {
          setNoteText(res.data.noteText || "");
        })
        .catch((err) => console.error("Error fetching notes:", err));
    }
  }, [activeTab, id, user]);

  // Load comments when discussion tab opens
  const fetchComments = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/lessons/${id}/comments`);
      setComments(res.data);
    } catch (err) {
      console.error("Error fetching comments:", err);
    }
  };

  useEffect(() => {
    if (activeTab === "discussion") {
      fetchComments();
    }
  }, [activeTab, id]);

  const handleSaveNote = async () => {
    setSavingNote(true);
    setSaveStatus("Saving...");
    try {
      await axios.post(`http://localhost:5000/api/lessons/${id}/notes`, { noteText }, config);
      setSaveStatus("Notes saved successfully!");
      setTimeout(() => setSaveStatus(""), 3500);
    } catch (err) {
      setSaveStatus("Failed to save notes.");
    } finally {
      setSavingNote(false);
    }
  };

  const handlePostComment = async (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    setSubmittingComment(true);
    try {
      await axios.post(`http://localhost:5000/api/lessons/${id}/comments`, { commentText: newComment }, config);
      setNewComment("");
      fetchComments();
    } catch (err) {
      console.error("Error posting comment:", err);
    } finally {
      setSubmittingComment(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-slate-950">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-emerald-500"></div>
      </div>
    );
  }

  if (!lesson) {
    return (
      <div className="min-h-screen flex flex-col justify-center items-center bg-slate-950 gap-4 text-white">
        <h2 className="text-2xl font-bold">Lesson not found</h2>
        <Link to="/lessons" className="text-emerald-500 font-semibold hover:underline flex items-center gap-2">
          <FaArrowLeft /> Back to Lessons
        </Link>
      </div>
    );
  }

  return (
    <>
      <Navbar />
      <section className="py-28 bg-slate-950 min-h-screen text-slate-100 relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <Link to="/lessons" className="inline-flex items-center gap-2 text-slate-400 hover:text-emerald-400 transition mb-8 text-sm font-semibold">
            <FaArrowLeft /> Back to Lesson Booklet List
          </Link>

          {/* Heading */}
          <div className="mb-8 text-center md:text-left">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-400 bg-emerald-950/40 px-4 py-2 rounded-full border border-emerald-550/40">
              Sabbath School Lesson Guide
            </span>
            <h1 className="text-3xl md:text-5xl font-black text-white mt-6 tracking-tight leading-tight">
              {lesson.title}
            </h1>

            <div className="flex justify-center md:justify-start items-center gap-6 mt-6 text-sm text-slate-400 border-b border-slate-800 pb-6">
              <span className="text-emerald-400 bg-emerald-950/50 px-3 py-1 rounded-full border border-emerald-550/30 font-semibold">{lesson.quarter}</span>
              <span className="flex items-center gap-1"><FaCalendarAlt /> Week Study: {lesson.date}</span>
            </div>
          </div>

          {/* Tab Selection */}
          <div className="flex border-b border-slate-800 mb-8 overflow-x-auto whitespace-nowrap">
            <button
              onClick={() => setActiveTab("content")}
              className={`py-3 px-6 font-bold text-sm tracking-wider uppercase border-b-2 transition ${
                activeTab === "content"
                  ? "border-emerald-500 text-white"
                  : "border-transparent text-slate-400 hover:text-slate-200"
              }`}
            >
              Lesson Content
            </button>
            <button
              onClick={() => setActiveTab("notes")}
              className={`py-3 px-6 font-bold text-sm tracking-wider uppercase border-b-2 transition ${
                activeTab === "notes"
                  ? "border-emerald-500 text-white"
                  : "border-transparent text-slate-400 hover:text-slate-200"
              }`}
            >
              My Study Notes
            </button>
            <button
              onClick={() => setActiveTab("discussion")}
              className={`py-3 px-6 font-bold text-sm tracking-wider uppercase border-b-2 transition ${
                activeTab === "discussion"
                  ? "border-emerald-500 text-white"
                  : "border-transparent text-slate-400 hover:text-slate-200"
              }`}
            >
              Discussion Board
            </button>
          </div>

          <div className="grid md:grid-cols-3 gap-8 items-start">
            {/* Memory Verse Card */}
            <div className="space-y-6">
              <div className="bg-slate-900 border border-slate-850 p-6 rounded-3xl shadow-xl relative overflow-hidden">
                <div className="absolute -top-6 -left-6 text-slate-800/20"><FaQuoteLeft size={72} /></div>
                <div className="relative z-10 space-y-4">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-400">Memory Verse</h4>
                  <blockquote className="italic text-sm leading-relaxed text-slate-300">
                    “{lesson.memoryVerse}”
                  </blockquote>
                  <cite className="block not-italic font-bold text-xs text-right text-emerald-400 mt-2">— {lesson.memoryVerseReference}</cite>
                </div>
              </div>

              {lesson.pdfLink && (
                <a
                  href={lesson.pdfLink}
                  download
                  className="w-full bg-slate-900 border border-slate-800 text-slate-300 hover:bg-emerald-500 hover:text-slate-950 p-4 rounded-2xl font-bold text-xs tracking-wider uppercase transition shadow-sm flex items-center justify-center gap-2 duration-300 cursor-pointer"
                >
                  <FaFilePdf size={14} className="text-rose-500" />
                  Download Lesson PDF
                </a>
              )}
            </div>

            {/* Tab Contents */}
            <div className="md:col-span-2 space-y-8">
              {activeTab === "content" && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-8"
                >
                  <div className="bg-slate-900 p-8 rounded-3xl border border-slate-850 shadow-xl space-y-6">
                    <h3 className="text-xl font-bold text-white flex items-center gap-2">
                      <FaBookOpen className="text-emerald-400" /> Study Material
                    </h3>
                    <p className="text-slate-350 leading-relaxed text-base whitespace-pre-line">
                      {lesson.studyGuide}
                    </p>
                  </div>

                  {lesson.discussionQuestions && lesson.discussionQuestions.length > 0 && (
                    <div className="bg-slate-900/40 border border-slate-850 p-6 rounded-3xl space-y-6">
                      <h3 className="text-lg font-bold text-white flex items-center gap-2">
                        <FaQuestionCircle className="text-emerald-400" /> Reflection Questions
                      </h3>

                      <ol className="space-y-4">
                        {lesson.discussionQuestions.map((q, idx) => (
                          <li key={idx} className="flex gap-4 items-start text-slate-300 text-sm leading-relaxed">
                            <span className="w-6 h-6 rounded-full bg-emerald-500 text-slate-950 font-bold flex items-center justify-center shrink-0 text-xs">
                              {idx + 1}
                            </span>
                            <span>{q}</span>
                          </li>
                        ))}
                      </ol>
                    </div>
                  )}
                </motion.div>
              )}

              {activeTab === "notes" && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-slate-900 p-8 rounded-3xl border border-slate-850 shadow-xl space-y-6"
                >
                  <h3 className="text-xl font-bold text-white flex items-center gap-2">
                    <FaEdit className="text-emerald-400" /> Personal Study Notes
                  </h3>

                  {user ? (
                    <div className="space-y-4">
                      <p className="text-xs text-slate-400">
                        Write down your insights, prayers, or reminders for this week's study. These notes are private and saved to your profile.
                      </p>
                      <textarea
                        value={noteText}
                        onChange={(e) => setNoteText(e.target.value)}
                        placeholder="Start typing your study journal here..."
                        rows={10}
                        className="w-full bg-slate-950 border border-slate-800 focus:border-emerald-500 rounded-xl p-4 text-slate-200 placeholder-slate-600 focus:outline-none transition text-sm resize-none"
                      />
                      <div className="flex items-center justify-between">
                        <span className={`text-xs ${saveStatus.includes("success") ? "text-emerald-450 font-medium" : "text-slate-400"}`}>
                          {saveStatus}
                        </span>
                        <button
                          onClick={handleSaveNote}
                          disabled={savingNote}
                          className="px-6 py-2 bg-emerald-500 hover:bg-emerald-600 disabled:bg-slate-800 text-slate-950 font-bold rounded-xl text-xs tracking-wider uppercase flex items-center gap-2 transition duration-200 cursor-pointer"
                        >
                          <FaSave /> {savingNote ? "Saving..." : "Save Note"}
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="py-12 text-center space-y-4">
                      <p className="text-slate-400 text-sm">
                        You must be logged in to keep a personal study journal.
                      </p>
                      <Link to="/login" className="inline-block px-6 py-3 bg-emerald-500 text-slate-950 font-bold rounded-xl text-xs tracking-wider uppercase hover:bg-emerald-600 transition">
                        Log In Now
                      </Link>
                    </div>
                  )}
                </motion.div>
              )}

              {activeTab === "discussion" && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-slate-900 p-8 rounded-3xl border border-slate-850 shadow-xl space-y-6"
                >
                  <h3 className="text-xl font-bold text-white flex items-center gap-2">
                    <FaComments className="text-emerald-400" /> Community Discussion
                  </h3>

                  {user ? (
                    <form onSubmit={handlePostComment} className="space-y-4">
                      <textarea
                        value={newComment}
                        onChange={(e) => setNewComment(e.target.value)}
                        placeholder="Share an insight or ask a question about this lesson..."
                        rows={3}
                        className="w-full bg-slate-950 border border-slate-800 focus:border-emerald-500 rounded-xl p-4 text-slate-200 placeholder-slate-600 focus:outline-none transition text-sm resize-none"
                      />
                      <div className="flex justify-end">
                        <button
                          type="submit"
                          disabled={submittingComment || !newComment.trim()}
                          className="px-6 py-2 bg-emerald-500 hover:bg-emerald-600 disabled:bg-slate-800 text-slate-950 font-bold rounded-xl text-xs tracking-wider uppercase transition duration-200 cursor-pointer"
                        >
                          {submittingComment ? "Posting..." : "Post Comment"}
                        </button>
                      </div>
                    </form>
                  ) : (
                    <p className="text-slate-400 text-sm text-center py-4 bg-slate-950/40 rounded-xl border border-slate-850">
                      Please <Link to="/login" className="text-emerald-400 hover:underline font-semibold">log in</Link> to share comments and join the Sabbath study discussion.
                    </p>
                  )}

                  <div className="space-y-4 mt-6">
                    {comments.length > 0 ? (
                      comments.map((comment) => (
                        <div key={comment._id} className="p-4 bg-slate-950 border border-slate-850 rounded-2xl flex gap-3 items-start">
                          <FaUserCircle className="text-slate-600 shrink-0 mt-0.5" size={24} />
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <span className="font-bold text-slate-200 text-sm">{comment.userName}</span>
                              <span className="text-slate-550 text-[10px]">
                                {new Date(comment.createdAt).toLocaleDateString(undefined, {
                                  month: "short",
                                  day: "numeric",
                                  hour: "2-digit",
                                  minute: "2-digit",
                                })}
                              </span>
                            </div>
                            <p className="text-slate-350 text-sm leading-relaxed">{comment.commentText}</p>
                          </div>
                        </div>
                      ))
                    ) : (
                      <p className="text-slate-500 text-xs text-center py-6">
                        No comments posted yet. Be the first to share your thoughts!
                      </p>
                    )}
                  </div>
                </motion.div>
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
