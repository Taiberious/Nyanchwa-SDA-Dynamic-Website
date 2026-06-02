import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  FaMusic,
  FaPrayingHands,
  FaChild,
  FaUsers,
  FaBible,
  FaHeartbeat,
} from "react-icons/fa";

function Ministries() {
  const ministries = [
    {
      title: "Music Ministry",
      slug: "music-ministry",
      icon: <FaMusic size={24} />,
      description:
        "Leading the congregation in worship through hymns, choirs, praise, and inspirational melodies.",
    },
    {
      title: "Prayer Ministry",
      slug: "prayer-ministry",
      icon: <FaPrayingHands size={24} />,
      description:
        "Interceding for members, families, and our local community through dedicated prayer services.",
    },
    {
      title: "Children Ministry",
      slug: "children-ministry",
      icon: <FaChild size={24} />,
      description:
        "Teaching young minds biblical values through active Sabbath School and spiritual activities.",
    },
    {
      title: "Youth Ministry",
      slug: "youth-ministry",
      icon: <FaUsers size={24} />,
      description:
        "Empowering young people spiritually, socially, and mentally through vibrant fellowship.",
    },
    {
      title: "Pathfinder Club",
      slug: "pathfinder-club",
      icon: <FaChild size={24} />,
      description:
        "Building strong Christian character, values, and useful outdoors skills in children and adolescents.",
    },
    {
      title: "Bible Study",
      slug: "bible-study",
      icon: <FaBible size={24} />,
      description:
        "Deepening understanding of prophecy and scripture through weekly lesson study.",
    },
    {
      title: "Hospital Outreach",
      slug: "hospital-outreach",
      icon: <FaHeartbeat size={24} />,
      description:
        "Serving patients and visitors at Nyanchwa Hospital through compassionate missionary care.",
    },
  ];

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
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  };

  return (
    <section id="ministries" className="py-28 bg-white relative overflow-hidden">
      {/* Decorative Glow */}
      <div className="absolute top-0 right-1/4 w-80 h-80 bg-yellow-500/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-20">
          <span className="text-xs font-bold uppercase tracking-widest text-yellow-600 bg-yellow-50 px-4 py-2 rounded-full border border-yellow-200">
            Our Departments
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-slate-800 mt-6 tracking-tight">
            Church Ministries
          </h2>
          <div className="w-16 h-1 bg-yellow-500 mx-auto mt-6 rounded-full"></div>
          <p className="mt-6 text-slate-500 text-lg max-w-2xl mx-auto leading-relaxed">
            Discover active groups dedicated to worship, education, service, and community healing.
          </p>
        </div>

        {/* Grid with stagger motion cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {ministries.map((ministry, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              className="bg-slate-50 border border-slate-100/80 rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group flex flex-col justify-between"
            >
              <div>
                <div className="w-14 h-14 rounded-2xl bg-yellow-50 flex items-center justify-center text-yellow-600 mb-8 group-hover:bg-yellow-500 group-hover:text-black transition-colors duration-300">
                  {ministry.icon}
                </div>

                <h3 className="text-xl font-bold text-slate-800 mb-4 tracking-tight group-hover:text-yellow-600 transition-colors duration-200">
                  {ministry.title}
                </h3>

                <p className="text-slate-500 text-sm leading-relaxed mb-6">
                  {ministry.description}
                </p>
              </div>

              <Link 
                to={`/ministries/${ministry.slug}`}
                className="inline-block w-max bg-slate-900 group-hover:bg-yellow-500 text-white group-hover:text-slate-900 px-6 py-3 rounded-xl font-bold text-xs tracking-wider uppercase transition-colors duration-300 text-center"
              >
                Learn More
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default Ministries;
