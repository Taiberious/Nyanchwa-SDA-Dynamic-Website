import { useEffect, useState } from "react";
import { fetchMinistries } from "../../api/ministryApi";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FaLayerGroup, FaCalendarAlt, FaChevronRight, FaMusic, FaPrayingHands, FaChild, FaUsers, FaBible, FaHeartbeat } from "react-icons/fa";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

const fallbackMinistries = [
  {
    _id: "music-ministry",
    slug: "music-ministry",
    name: "Music Ministry",
    description: "Leading the congregation in worship through hymns, choirs, praise, and inspirational melodies. The Music Ministry is the heart of our praise worship services, bringing members together in song and spiritual elevation.",
    meetingSchedule: "Saturdays 2:00 PM - 4:00 PM, Wednesdays 5:30 PM",
    gallery: [
      "https://images.unsplash.com/photo-1511192336575-5a79af67a629?q=80&w=800&auto=format&fit=crop"
    ]
  },
  {
    _id: "prayer-ministry",
    slug: "prayer-ministry",
    name: "Prayer Ministry",
    description: "Interceding for members, families, and our local community through dedicated prayer services. We believe prayer is the key in the hand of faith to unlock heaven's storehouse.",
    meetingSchedule: "Daily Morning Prayers: 5:00 AM - 6:00 AM, Fridays 5:00 PM",
    gallery: [
      "https://images.unsplash.com/photo-1544764200-d834fd210a23?q=80&w=800&auto=format&fit=crop"
    ]
  },
  {
    _id: "children-ministry",
    slug: "children-ministry",
    name: "Children Ministry",
    description: "Teaching young minds biblical values through active Sabbath School and spiritual activities. Our teachers are committed to laying a strong spiritual foundation in the early years of life.",
    meetingSchedule: "Saturdays 9:00 AM - 10:30 AM (Sabbath School)",
    gallery: [
      "https://images.unsplash.com/photo-1489710437720-ebb67ec84dd2?q=80&w=800&auto=format&fit=crop"
    ]
  },
  {
    _id: "youth-ministry",
    slug: "youth-ministry",
    name: "Youth Ministry",
    description: "Empowering young people spiritually, socially, and mentally through vibrant fellowship, community services, and leadership training. We encourage young adults to be active disciples.",
    meetingSchedule: "Saturdays 2:35 PM - 4:30 PM (AY Youth Fellowship)",
    gallery: [
      "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=800&auto=format&fit=crop"
    ]
  },
  {
    _id: "bible-study",
    slug: "bible-study",
    name: "Bible Study",
    description: "Deepening understanding of prophecy and scripture through weekly lesson study. We study to show ourselves approved unto God, workmen that need not be ashamed.",
    meetingSchedule: "Saturdays 9:00 AM - 10:00 AM (Lesson Discussion)",
    gallery: [
      "https://images.unsplash.com/photo-1504052434569-70ad58565b90?q=80&w=800&auto=format&fit=crop"
    ]
  },
  {
    _id: "hospital-outreach",
    slug: "hospital-outreach",
    name: "Hospital Outreach",
    description: "Serving patients, medical staff, and visitors at Nyanchwa Hospital through compassionate missionary care, prayers, and distribution of inspirational materials.",
    meetingSchedule: "Saturdays 2:00 PM (Ward Visitations)",
    gallery: [
      "https://images.unsplash.com/photo-1476703993599-0035a21b17a9?q=80&w=800&auto=format&fit=crop"
    ]
  }
];

const iconMapping = {
  "music-ministry": <FaMusic size={20} />,
  "prayer-ministry": <FaPrayingHands size={20} />,
  "children-ministry": <FaChild size={20} />,
  "youth-ministry": <FaUsers size={20} />,
  "bible-study": <FaBible size={20} />,
  "hospital-outreach": <FaHeartbeat size={20} />
};

const Ministries = () => {
  const [ministries, setMinistries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadMinistries = async () => {
      try {
        setLoading(true);
        const { data } = await fetchMinistries();
        if (data && data.length > 0) {
          setMinistries(data);
        } else {
          setMinistries(fallbackMinistries);
        }
      } catch (error) {
        console.log("Error loading ministries from DB, using fallbacks:", error);
        setMinistries(fallbackMinistries);
      } finally {
        setLoading(false);
      }
    };

    loadMinistries();
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100, damping: 15 } },
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-slate-950 text-slate-100 pt-32 pb-24 px-6 md:px-12 relative overflow-hidden">
        {/* Decorative Glow */}
        <div className="absolute top-20 right-1/4 w-96 h-96 bg-yellow-500/5 rounded-full blur-[120px] pointer-events-none"></div>
        <div className="absolute bottom-20 left-1/4 w-96 h-96 bg-yellow-600/5 rounded-full blur-[120px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto space-y-16 relative z-10">
          {/* Header Banner */}
          <div className="text-center space-y-5 max-w-3xl mx-auto">
            <span className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-yellow-500 bg-yellow-500/10 px-4 py-2 rounded-full border border-yellow-500/20">
              <FaLayerGroup /> Church Departments
            </span>
            <h1 className="text-4xl md:text-6xl font-black tracking-tight text-white leading-none">
              Nyanchwa Church <span className="text-gradient-gold block md:inline">Ministries</span>
            </h1>
            <div className="w-20 h-1 bg-yellow-500 mx-auto rounded-full"></div>
            <p className="text-slate-400 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
              Explore our active church groups, discover schedules, and find how you can get involved in worship, education, outreach, and community services.
            </p>
          </div>

          {/* Loading State */}
          {loading ? (
            <div className="flex flex-col items-center py-24 gap-4">
              <div className="animate-spin h-10 w-10 border-4 border-yellow-500 border-t-transparent rounded-full"></div>
              <p className="text-xs font-black tracking-widest text-slate-500 uppercase">Loading Departments...</p>
            </div>
          ) : (
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-50px" }}
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {ministries.map((ministry) => {
                const primaryImage = ministry.gallery?.[0] || "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=800";
                const icon = iconMapping[ministry.slug] || <FaLayerGroup size={20} />;
                
                return (
                  <motion.div
                    key={ministry._id || ministry.slug}
                    variants={cardVariants}
                    className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl hover:border-slate-700 transition-all duration-300 group flex flex-col justify-between"
                  >
                    <div>
                      {/* Image / Header cover */}
                      <div className="relative h-52 overflow-hidden bg-slate-950">
                        <img
                          src={primaryImage}
                          alt={ministry.name}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/10 to-transparent"></div>
                        <div className="absolute bottom-4 left-4 p-3 rounded-2xl bg-slate-900/90 border border-slate-800 text-yellow-500 backdrop-blur-sm shadow-md">
                          {icon}
                        </div>
                      </div>

                      {/* Content details */}
                      <div className="p-6 space-y-4">
                        <h2 className="text-xl font-bold text-white tracking-tight group-hover:text-yellow-500 transition-colors duration-200">
                          {ministry.name}
                        </h2>

                        <p className="text-slate-400 text-xs leading-relaxed line-clamp-3">
                          {ministry.description}
                        </p>
                      </div>
                    </div>

                    <div className="p-6 pt-0 space-y-4">
                      {/* Schedule info if available */}
                      {ministry.meetingSchedule && (
                        <div className="flex items-center gap-2 p-3 bg-slate-950 rounded-xl border border-slate-850 text-[10px] text-slate-400 font-semibold tracking-wide">
                          <FaCalendarAlt className="text-yellow-500" />
                          <span className="truncate">{ministry.meetingSchedule}</span>
                        </div>
                      )}

                      {/* CTA action link */}
                      <Link
                        to={`/ministries/${ministry.slug}`}
                        className="flex items-center justify-center gap-2 w-full bg-slate-800 group-hover:bg-yellow-500 text-slate-100 group-hover:text-slate-950 font-extrabold py-3 px-4 rounded-xl text-xs uppercase tracking-wider transition-colors duration-300 cursor-pointer shadow-md"
                      >
                        Learn More <FaChevronRight size={10} className="transform group-hover:translate-x-1 transition-transform" />
                      </Link>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          )}
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Ministries;