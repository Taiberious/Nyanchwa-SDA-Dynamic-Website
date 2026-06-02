import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const images = [
  {
    id: "1",
    src: "https://images.unsplash.com/photo-1438232992991-995b671e4668?w=600&q=80",
    alt: "Holy Sabbath Worship",
  },
  {
    id: "2",
    src: "https://images.unsplash.com/photo-1601142634808-38923eb7c560?w=600&q=80",
    alt: "Medical & Health Outreach",
  },
  {
    id: "3",
    src: "https://images.unsplash.com/photo-1507692049790-de58290a4334?w=600&q=80",
    alt: "Divine Worship Praise",
  },
  {
    id: "4",
    src: "https://images.unsplash.com/photo-1519741497674-611481863552?w=600&q=80",
    alt: "Christian Fellowship & Love",
  },
  {
    id: "5",
    src: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=600&q=80",
    alt: "Youth Pathfinders camp",
  },
  {
    id: "6",
    src: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&q=80",
    alt: "Sabbath Bible Studies",
  },
];

function Gallery() {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    show: { opacity: 1, scale: 1 },
  };

  return (
    <section id="gallery" className="py-28 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <span className="text-xs font-bold uppercase tracking-widest text-yellow-600 bg-yellow-50 px-4 py-2 rounded-full border border-yellow-200">
            Life At Nyanchwa
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-slate-800 mt-6 tracking-tight">
            Our Gallery
          </h2>
          <div className="w-16 h-1 bg-yellow-500 mx-auto mt-6 rounded-full"></div>
          <p className="mt-6 text-slate-500 text-lg max-w-2xl mx-auto leading-relaxed">
            A visual window into our praise, fellowships, youth camps, and active hospital community services.
          </p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-2 md:grid-cols-3 gap-6"
        >
          {images.map((img) => (
            <motion.div
              key={img.id}
              variants={itemVariants}
              className="relative overflow-hidden rounded-3xl group aspect-square shadow-sm border border-slate-200/40 bg-white"
            >
              <Link to={`/gallery/${img.id}`} className="block w-full h-full">
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <span className="text-white font-bold text-sm tracking-wide">
                    {img.alt}
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default Gallery;
