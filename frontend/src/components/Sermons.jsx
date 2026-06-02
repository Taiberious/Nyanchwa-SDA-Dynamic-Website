import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { motion } from "framer-motion";
import { FaPlay, FaUser, FaCalendarAlt, FaBook } from "react-icons/fa";

function Sermons() {
  const [sermons, setSermons] = useState([]);
  const [loading, setLoading] = useState(true);

  // Safe fallback (NO fake routing IDs like mock-sermon-1)
  const fallbackSermons = [
    {
      _id: "1",
      title: "Faith in Times of Crisis",
      preacher: "Pr. Hesborn Michira",
      date: "16 May 2026",
      verse: "Psalm 62:8",
      thumbnail:
        "https://images.unsplash.com/photo-1507692049790-de58290a4334",
    },
    {
      _id: "2",
      title: "The Power of Prayer",
      preacher: "Elder Peter Mokaya",
      date: "10 May 2026",
      verse: "1 Thessalonians 5:17",
      thumbnail:
        "https://images.unsplash.com/photo-1529070538774-1843cb3265df",
    },
  ];

  useEffect(() => {
    const fetchSermons = async () => {
      try {
        const response = await axios.get(
          "http://localhost:5000/api/sermons"
        );

        const data = response.data;

        // Ensure backend returns array
        if (Array.isArray(data) && data.length > 0) {
          setSermons(data);
        } else {
          setSermons(fallbackSermons);
        }
      } catch (error) {
        console.error("Error fetching sermons:", error);
        setSermons(fallbackSermons);
      } finally {
        setLoading(false);
      }
    };

    fetchSermons();
  }, []);

  return (
    <section className="py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold">Latest Sermons</h2>
          <p className="text-gray-500 mt-3">
            Watch and grow spiritually
          </p>
        </div>

        {/* Loading */}
        {loading ? (
          <div className="flex justify-center py-20">
            <div className="animate-spin h-10 w-10 border-4 border-yellow-500 border-t-transparent rounded-full"></div>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {sermons.map((sermon, index) => (
              <div
                key={sermon._id || index}
                className="bg-white shadow rounded-xl overflow-hidden"
              >
                {/* Image */}
                <div className="relative">
                  <img
                    src={
                      sermon.thumbnail ||
                      "https://images.unsplash.com/photo-1507692049790-de58290a4334"
                    }
                    alt={sermon.title}
                    className="w-full h-52 object-cover"
                  />

                  <Link
                    to={`/sermons/${sermon._id || index}`}
                    className="absolute inset-0 flex items-center justify-center"
                  >
                    <div className="bg-yellow-500 p-4 rounded-full">
                      <FaPlay />
                    </div>
                  </Link>
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="font-bold text-lg mb-3">
                    {sermon.title}
                  </h3>

                  <p className="text-sm text-gray-600 flex items-center gap-2">
                    <FaUser /> {sermon.preacher}
                  </p>

                  <p className="text-sm text-gray-600 flex items-center gap-2 mt-1">
                    <FaCalendarAlt /> {sermon.date}
                  </p>

                  <p className="text-sm italic text-gray-500 flex items-center gap-2 mt-1">
                    <FaBook /> {sermon.verse}
                  </p>

                  <Link
                    to={`/sermons/${sermon._id || index}`}
                    className="block mt-5 text-center bg-black text-white py-2 rounded-lg"
                  >
                    Watch Sermon
                  </Link>
                </div>
              </div>
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
}

export default Sermons;