import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { motion } from "framer-motion";
import { FaPlay, FaUser, FaCalendarAlt, FaBook } from "react-icons/fa";

function Sermons() {
  const [sermons, setSermons] = useState([]);
  const [loading, setLoading] = useState(true);

  const fallbackSermons = [
    {
      _id: "mock-sermon-1",
      title: "Faith in Times of Crisis",
      preacher: "Pr. Hesborn Michira",
      date: "16 May 2026",
      verse: "Psalm 62:8",
      thumbnail: "https://images.unsplash.com/photo-1507692049790-de58290a4334",
      youtubeLink: "dQw4w9WgXcQ",
    },
    {
      _id: "mock-sermon-2",
      title: "The Power of Prayer",
      preacher: "Elder Peter Mokaya",
      date: "10 May 2026",
      verse: "1 Thessalonians 5:17",
      thumbnail: "https://images.unsplash.com/photo-1529070538774-1843cb3265df",
      youtubeLink: "dQw4w9WgXcQ",
    },
  ];

  useEffect(() => {
    const fetchSermons = async () => {
      try {
        const response = await axios.get("http://localhost:5000/api/sermons");
        if (response.data && response.data.length > 0) {
          setSermons(response.data);
        } else {
          setSermons(fallbackSermons);
        }
      } catch (error) {
        console.error("Error fetching live sermons:", error);
        setSermons(fallbackSermons);
      } finally {
        setLoading(false);
      }
    };

    fetchSermons();
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } },
  };

  return (
    <section id="sermons" className="py-28 bg-white relative overflow-hidden">
      {/* Background Decorative Glow */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-yellow-500/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-20">
          <span className="text-xs font-bold uppercase tracking-widest text-yellow-600 bg-yellow-50 px-4 py-2 rounded-full border border-yellow-200">
            Weekly Messages
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-slate-800 mt-6 tracking-tight">
            Latest Sermons
          </h2>
          <div className="w-16 h-1 bg-yellow-500 mx-auto mt-6 rounded-full"></div>
          <p className="mt-6 text-slate-500 text-lg max-w-2xl mx-auto leading-relaxed">
            Listen, share, and grow spiritually through powerful, Bible-centered messages delivered from our pulpit.
          </p>
        </div>

        {/* Loading Indicator */}
        {loading ? (
          <div className="flex justify-center items-center py-24">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-yellow-500"></div>
          </div>
        ) : (
          /* Grid with stagger effect */
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {sermons.map((sermon, index) => (
              <motion.div
                key={sermon._id || index}
                variants={cardVariants}
                className="bg-slate-50 border border-slate-100 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group"
              >
                {/* Thumbnail */}
                <div className="relative overflow-hidden aspect-[16/10]">
                  <img
                    src={sermon.thumbnail || "https://images.unsplash.com/photo-1507692049790-de58290a4334"}
                    alt={sermon.title}
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-slate-900/40 group-hover:bg-slate-900/30 transition-colors duration-300"></div>

                  {/* Play Button Overlay */}
                  <Link
                    to={`/sermons/${sermon._id}`}
                    className="absolute inset-0 flex items-center justify-center"
                  >
                    <div className="bg-yellow-500 text-black p-5 rounded-full shadow-lg shadow-yellow-500/25 hover:bg-yellow-400 group-hover:scale-110 active:scale-90 transition duration-300">
                      <FaPlay size={16} />
                    </div>
                  </Link>
                </div>

                {/* Content */}
                <div className="p-8">
                  <h3 className="text-xl font-bold text-slate-800 mb-6 group-hover:text-yellow-600 transition-colors duration-200 line-clamp-2">
                    <Link to={`/sermons/${sermon._id}`}>{sermon.title}</Link>
                  </h3>

                  <div className="space-y-4 text-slate-500 text-sm border-t border-slate-200/60 pt-6">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-yellow-50 flex items-center justify-center text-yellow-600">
                        <FaUser size={12} />
                      </div>
                      <span className="font-semibold text-slate-700">{sermon.preacher}</span>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-yellow-50 flex items-center justify-center text-yellow-600">
                        <FaCalendarAlt size={12} />
                      </div>
                      <span>{sermon.date}</span>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-yellow-50 flex items-center justify-center text-yellow-600">
                        <FaBook size={12} />
                      </div>
                      <span className="italic font-medium">{sermon.verse || "Scripture Focus"}</span>
                    </div>
                  </div>

                  <Link
                    to={`/sermons/${sermon._id}`}
                    className="block text-center mt-8 w-full bg-slate-900 hover:bg-yellow-500 text-white hover:text-slate-900 py-4 rounded-2xl font-bold text-sm tracking-wide transition shadow-md active:scale-95 duration-200"
                  >
                    Watch & Study Sermon
                  </Link>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
}

export default Sermons;
