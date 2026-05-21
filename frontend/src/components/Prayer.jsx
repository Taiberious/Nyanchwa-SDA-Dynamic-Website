import { useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { FaPaperPlane, FaSpinner, FaCheckCircle } from "react-icons/fa";

function Prayer() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccess("");

    try {
      const response = await axios.post(
        "http://localhost:5000/api/prayers",
        formData
      );

      setSuccess(response.data.message || "Prayer submitted successfully!");
      setFormData({
        name: "",
        email: "",
        message: "",
      });
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="prayer" className="py-28 bg-white relative overflow-hidden">
      {/* Decorative Blur Backgrounds */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-yellow-500/5 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-yellow-600/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-yellow-600 bg-yellow-50 px-4 py-2 rounded-full border border-yellow-200">
            Prayer Wall
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-slate-800 mt-6 tracking-tight">
            Prayer Requests
          </h2>
          <div className="w-16 h-1 bg-yellow-500 mx-auto mt-6 rounded-full"></div>
          <p className="mt-6 text-slate-500 text-lg max-w-2xl mx-auto leading-relaxed">
            “For where two or three are gathered together in My name, I am there in the midst of them.” – Matthew 18:20
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-slate-50 border border-slate-100 p-8 md:p-12 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-350"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Your Name</label>
                <input
                  type="text"
                  name="name"
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full p-4 rounded-xl border border-slate-200 bg-white outline-none focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500 transition-all duration-200"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Your Email</label>
                <input
                  type="email"
                  name="email"
                  placeholder="john@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full p-4 rounded-xl border border-slate-200 bg-white outline-none focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500 transition-all duration-200"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Prayer Request</label>
              <textarea
                name="message"
                placeholder="Write your prayer request here..."
                rows="6"
                value={formData.message}
                onChange={handleChange}
                required
                className="w-full p-4 rounded-xl border border-slate-200 bg-white outline-none focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500 transition-all duration-200 resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-slate-900 hover:bg-yellow-500 text-white hover:text-slate-900 py-4 rounded-2xl font-bold tracking-wide transition shadow-md active:scale-98 duration-200 flex items-center justify-center gap-3 disabled:opacity-50 cursor-pointer disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <FaSpinner className="animate-spin" />
                  Submitting Request...
                </>
              ) : (
                <>
                  <FaPaperPlane size={14} />
                  Submit Prayer Request
                </>
              )}
            </button>

            {success && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex items-center gap-3 p-4 rounded-2xl bg-emerald-50 border border-emerald-100 text-emerald-700 font-semibold text-sm"
              >
                <FaCheckCircle size={16} />
                {success}
              </motion.div>
            )}
          </form>
        </motion.div>
      </div>
    </section>
  );
}

export default Prayer;
