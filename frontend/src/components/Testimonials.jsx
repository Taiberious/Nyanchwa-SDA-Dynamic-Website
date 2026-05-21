import { motion } from "framer-motion";
import { FaQuoteLeft } from "react-icons/fa";

function Testimonials() {
  const data = [
    {
      name: "Grace Wanjiku",
      role: "Choir Member",
      message: "The spiritual fellowship at Nyanchwa SDA has completely transformed my christian walk. The lessons, songs, and prayer life are inspiring.",
    },
    {
      name: "Elder Peter Mokaya",
      role: "Church Council",
      message: "An active congregation focused on preparing hearts for Christ's return through evangelism and medical missionary work.",
    },
    {
      name: "Sarah Akinyi",
      role: "Youth Leader",
      message: "Sabbath at Nyanchwa Sanctuary feels like a warm home. The pathfinders and youth ministry programs are exceptional.",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } },
  };

  return (
    <section className="py-28 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <span className="text-xs font-bold uppercase tracking-widest text-yellow-600 bg-yellow-50 px-4 py-2 rounded-full border border-yellow-200">
            Witness Stories
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-slate-800 mt-6 tracking-tight">
            Church Testimony
          </h2>
          <div className="w-16 h-1 bg-yellow-500 mx-auto mt-6 rounded-full"></div>
          <p className="mt-6 text-slate-500 text-lg max-w-2xl mx-auto leading-relaxed">
            Stories of faith, service, and transformed spiritual life from our active church family.
          </p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-3 gap-8"
        >
          {data.map((t, i) => (
            <motion.div
              key={i}
              variants={cardVariants}
              className="bg-slate-50 border border-slate-100/80 p-8 md:p-10 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between relative group hover:-translate-y-1.5"
            >
              <div>
                <div className="text-yellow-500/20 group-hover:text-yellow-500/40 transition-colors duration-300 mb-6">
                  <FaQuoteLeft size={36} />
                </div>
                <p className="text-slate-600 italic text-base leading-relaxed">
                  "{t.message}"
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-200/60 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-yellow-500 flex items-center justify-center font-bold text-slate-900 text-sm">
                  {t.name.split(" ").map(n => n[0]).join("")}
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 text-sm">{t.name}</h4>
                  <span className="text-xs text-slate-400 font-medium">{t.role}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default Testimonials;
