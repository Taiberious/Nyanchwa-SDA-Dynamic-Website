import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { motion } from "framer-motion";
import { FaCalendarAlt, FaClock, FaMapMarkerAlt } from "react-icons/fa";

function Events() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  const fallbackEvents = [
    {
      title: "Ordination Sabbath",
      date: "16 May 2026",
      time: "11:00 AM - 12:30 PM",
      location: "NAMH SDA Church",
      image: "https://images.unsplash.com/photo-1519491050282-cf00c82424b4",
    },
    {
      title: "Bible Study Workshop",
      date: "Every Sabbath",
      time: "2:30 PM - 3:30 PM",
      location: "Church Fellowship Hall",
      image: "https://images.unsplash.com/photo-1504052434569-70ad5836ab65",
    },
    {
      title: "Prayer Service",
      date: "Wednesday",
      time: "5:00 PM - 6:30 PM",
      location: "Prayer Garden",
      image: "https://images.unsplash.com/photo-1507692049790-de58290a4334",
    },
  ];

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await axios.get("http://localhost:5000/api/events");
        if (response.data && response.data.length > 0) {
          setEvents(response.data);
        } else {
          setEvents(fallbackEvents);
        }
      } catch (error) {
        console.error("Error fetching live events:", error);
        setEvents(fallbackEvents);
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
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
    <section id="events" className="py-28 bg-slate-50 relative overflow-hidden">
      {/* Background Decorative Glow */}
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-yellow-500/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-20">
          <span className="text-xs font-bold uppercase tracking-widest text-yellow-600 bg-yellow-50 px-4 py-2 rounded-full border border-yellow-200">
            Get Involved
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-slate-800 mt-6 tracking-tight">
            Upcoming Events
          </h2>
          <div className="w-16 h-1 bg-yellow-500 mx-auto mt-6 rounded-full"></div>
          <p className="mt-6 text-slate-500 text-lg max-w-2xl mx-auto leading-relaxed">
            Stay connected and grow in fellowship. Join our woship services, Bible studies, and outreach ministries.
          </p>
        </div>

        {/* Loading Indicator */}
        {loading ? (
          <div className="flex justify-center items-center py-24">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-yellow-500"></div>
          </div>
        ) : (
          /* Grid with dynamic motion cards */
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {events.map((event, index) => (
              <motion.div
                key={event._id || index}
                variants={cardVariants}
                className="bg-white border border-slate-100 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group"
              >
                <div className="relative overflow-hidden aspect-[16/10]">
                  <img
                    src={event.image}
                    alt={event.title}
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/20 to-transparent"></div>
                </div>

                <div className="p-8">
                  <h3 className="text-xl font-bold text-slate-800 mb-6 group-hover:text-yellow-600 transition-colors duration-200 line-clamp-1">
                    <Link to={`/events/${event._id}`}>{event.title}</Link>
                  </h3>

                  <div className="space-y-4 text-slate-500 text-sm border-t border-slate-200/60 pt-6">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-yellow-50 flex items-center justify-center text-yellow-600">
                        <FaCalendarAlt size={12} />
                      </div>
                      <span className="font-semibold text-slate-700">{event.date}</span>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-yellow-50 flex items-center justify-center text-yellow-600">
                        <FaClock size={12} />
                      </div>
                      <span>{event.time}</span>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-yellow-50 flex items-center justify-center text-yellow-600">
                        <FaMapMarkerAlt size={12} />
                      </div>
                      <span>{event.location}</span>
                    </div>
                  </div>

                  <Link
                    to={`/events/${event._id}`}
                    className="block text-center mt-8 w-full bg-slate-900 hover:bg-yellow-500 text-white hover:text-slate-900 py-4 rounded-2xl font-bold text-sm tracking-wide transition shadow-md active:scale-95 duration-200"
                  >
                    View Details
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

export default Events;
