import { useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { FaTimes, FaEnvelope, FaMobileAlt, FaSpinner, FaCheckCircle } from "react-icons/fa";

function CommunicationModal({ isOpen, onClose, defaultSubject = "", defaultMessage = "", defaultRecipients = "" }) {
  const [recipientType, setRecipientType] = useState(defaultRecipients ? "custom" : "all_members");
  const [recipients, setRecipients] = useState(defaultRecipients);
  const [subject, setSubject] = useState(defaultSubject);
  const [message, setMessage] = useState(defaultMessage);
  const [method, setMethod] = useState("both"); // "email", "sms", "both"
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccess("");
    setError("");

    try {
      const response = await axios.post("http://localhost:5000/api/communication/send", {
        recipientType,
        recipients,
        subject,
        message,
        method
      });

      if (response.data.success) {
        setSuccess(response.data.message || "Message sent successfully!");
        setTimeout(() => {
          onClose();
          setSuccess("");
          setSubject("");
          setMessage("");
          setRecipients("");
        }, 2000);
      } else {
        throw new Error(response.data.message || "Failed to send message.");
      }
    } catch (err) {
      setError(err.response?.data?.message || err.message || "Connection error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-lg bg-white rounded-3xl overflow-hidden shadow-2xl border border-slate-100 flex flex-col text-slate-800"
      >
        {/* Header */}
        <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50">
          <div>
            <h3 className="text-xl font-black text-slate-900 tracking-tight flex items-center gap-2">
              📢 Dispatch Email & Text
            </h3>
            <p className="text-xs text-slate-500 mt-1">Send immediate notifications to members and custom contacts</p>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-655 p-1 rounded-full hover:bg-slate-150 transition cursor-pointer">
            <FaTimes size={18} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {/* Dispatch Method */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Dispatch Method</label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: "email", label: "Email Only", icon: <FaEnvelope /> },
                { id: "sms", label: "SMS Only", icon: <FaMobileAlt /> },
                { id: "both", label: "Email & SMS", icon: null }
              ].map(opt => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setMethod(opt.id)}
                  className={`flex items-center justify-center gap-2 py-3 rounded-xl border text-xs font-bold transition cursor-pointer ${
                    method === opt.id
                      ? "bg-emerald-600 border-emerald-600 text-white shadow-md shadow-emerald-600/10"
                      : "bg-white border-slate-200 text-slate-650 hover:border-emerald-650"
                  }`}
                >
                  {opt.icon}
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Recipients */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-500 font-semibold">Recipient Group</label>
            <select
              value={recipientType}
              onChange={(e) => setRecipientType(e.target.value)}
              className="w-full p-3.5 rounded-xl border border-slate-200 bg-white outline-none focus:border-emerald-500 transition text-sm font-semibold cursor-pointer"
            >
              <option value="all_members">All Verified Church Members</option>
              <option value="custom">Custom Recipients (Comma-separated)</option>
            </select>
          </div>

          {recipientType === "custom" && (
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Recipients List</label>
              <input
                type="text"
                value={recipients}
                onChange={(e) => setRecipients(e.target.value)}
                placeholder="e.g. member@gmail.com, 0712345678"
                required={recipientType === "custom"}
                className="w-full p-3.5 rounded-xl border border-slate-200 outline-none focus:border-emerald-500 transition text-sm"
              />
            </div>
          )}

          {/* Subject */}
          {(method === "email" || method === "both") && (
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Subject</label>
              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Enter email subject header"
                required={method === "email" || method === "both"}
                className="w-full p-3.5 rounded-xl border border-slate-200 outline-none focus:border-emerald-500 transition text-sm"
              />
            </div>
          )}

          {/* Message */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Notification Message</label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Write message content here..."
              required
              rows={4}
              className="w-full p-3.5 rounded-xl border border-slate-200 outline-none focus:border-emerald-500 transition text-sm resize-none"
            ></textarea>
          </div>

          {/* Success / Error Messages */}
          {success && (
            <div className="flex items-center gap-3 p-4 rounded-xl bg-emerald-50 border border-emerald-100 text-emerald-700 font-semibold text-sm">
              <FaCheckCircle size={16} />
              {success}
            </div>
          )}
          {error && (
            <div className="flex items-center gap-3 p-4 rounded-xl bg-rose-50 border border-rose-100 text-rose-700 text-xs font-semibold">
              <span className="w-2 h-2 rounded-full bg-rose-500 shrink-0 animate-pulse"></span>
              {error}
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-3 justify-end pt-2 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-3 rounded-xl border border-slate-200 text-slate-600 font-bold text-xs uppercase tracking-wider hover:bg-slate-50 transition cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs uppercase tracking-wider transition shadow-md flex items-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {loading ? (
                <>
                  <FaSpinner className="animate-spin" />
                  Sending...
                </>
              ) : (
                "Send Message"
              )}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}

export default CommunicationModal;
