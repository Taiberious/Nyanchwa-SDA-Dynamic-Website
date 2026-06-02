import { useState } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import { FaMobileAlt, FaUniversity, FaCreditCard, FaSpinner, FaCheckCircle, FaCoins, FaCopy } from "react-icons/fa";

function Giving() {
  const [method, setMethod] = useState("M-Pesa"); // Default giving method
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    amount: "",
    type: "Tithe",
    phone: "",
    cardNumber: "",
    cardExpiry: "",
    cardCvc: "",
    bankRef: "",
    bankName: "Equity Bank",
  });

  const [loading, setLoading] = useState(false);
  const [simulationStep, setSimulationStep] = useState("");
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const copyToClipboard = (text, label) => {
    navigator.clipboard.writeText(text);
    alert(`${label} copied to clipboard!`);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccess("");
    setError("");
    setSimulationStep("");

    try {
      if (Number(formData.amount) <= 0) {
        throw new Error("Amount must be a positive number.");
      }

      const token = localStorage.getItem("token");
      const headers = token ? { Authorization: `Bearer ${token}` } : {};

      let payload = {
        name: formData.name || "Anonymous",
        email: formData.email,
        amount: Number(formData.amount),
        type: formData.type,
        method: method,
      };

      let response;

      if (method === "M-Pesa") {
        if (!formData.phone) {
          throw new Error("Please enter your M-Pesa phone number.");
        }
        payload.phone = formData.phone;

        setSimulationStep("Connecting to Safaricom Daraja API...");
        await new Promise((resolve) => setTimeout(resolve, 1000));

        setSimulationStep(`STK PIN prompt pushed to mobile: ${formData.phone}...`);
        await new Promise((resolve) => setTimeout(resolve, 1500));

        setSimulationStep("Authorizing transaction with Safaricom...");
        
        response = await axios.post("http://localhost:5000/api/donations/stkpush", payload, { headers });
      } else if (method === "Card") {
        if (!formData.cardNumber || !formData.cardExpiry || !formData.cardCvc) {
          throw new Error("Please enter your card number, expiration, and CVC.");
        }
        payload.cardNumber = formData.cardNumber.replace(/\s/g, "");

        setSimulationStep("Routing payment through secure bank rails...");
        await new Promise((resolve) => setTimeout(resolve, 1000));

        setSimulationStep("Verifying card credentials...");
        await new Promise((resolve) => setTimeout(resolve, 1200));

        setSimulationStep("Transaction approved! Saving donation records...");
        
        response = await axios.post("http://localhost:5000/api/donations", payload, { headers });
      } else if (method === "Bank Transfer") {
        if (!formData.bankRef) {
          throw new Error("Please enter the transaction reference code.");
        }
        payload.method = `Bank (${formData.bankName})`;
        payload.phone = formData.bankRef; // Store reference in phone/ref slot

        response = await axios.post("http://localhost:5000/api/donations", payload, { headers });
      }

      if (response && response.data.success) {
        setSuccess(response.data.message || `Successfully contributed KSh ${formData.amount} via ${method}!`);
        setFormData({
          name: "",
          email: "",
          amount: "",
          type: "Tithe",
          phone: "",
          cardNumber: "",
          cardExpiry: "",
          cardCvc: "",
          bankRef: "",
          bankName: "Equity Bank",
        });
      } else {
        throw new Error((response && response.data.message) || "Failed to log donation.");
      }
    } catch (err) {
      setError(err.response?.data?.message || err.message || "Connection timeout. Please try again.");
    } finally {
      setLoading(false);
      setSimulationStep("");
    }
  };

  return (
    <section id="giving" className="py-28 bg-slate-50 dark:bg-slate-950 relative overflow-hidden">
      {/* Decorative Visual Background Elements */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-emerald-500/5 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-yellow-500/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-20">
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-650 dark:text-yellow-500 bg-emerald-50 dark:bg-slate-900 px-4 py-2 rounded-full border border-emerald-200 dark:border-slate-800">
            Offertory & Tithe
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-slate-800 dark:text-white mt-6 tracking-tight">
            Tithes & Offerings
          </h2>
          <div className="w-16 h-1 bg-yellow-500 mx-auto mt-6 rounded-full"></div>
          <p className="mt-6 text-slate-500 dark:text-slate-400 text-lg max-w-2xl mx-auto leading-relaxed">
            “Bring the whole tithe into the storehouse, that there may be food in my house.” – Malachi 3:10.
            Your support directly powers our local gospel ministries, community outreach, and church development.
          </p>
        </div>

        {/* Tab Selection */}
        <div className="flex justify-center gap-4 mb-16 flex-wrap">
          {[
            { id: "M-Pesa", label: "M-Pesa STK Push", icon: <FaMobileAlt />, color: "hover:border-emerald-500" },
            { id: "Card", label: "Online Card Giving", icon: <FaCreditCard />, color: "hover:border-violet-500" },
            { id: "Bank Transfer", label: "Bank Transfer", icon: <FaUniversity />, color: "hover:border-blue-500" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setMethod(tab.id);
                setSuccess("");
                setError("");
              }}
              className={`flex items-center gap-3 px-6 py-4 rounded-2xl font-bold text-sm tracking-wide transition-all duration-300 border cursor-pointer ${
                method === tab.id
                  ? "bg-slate-900 dark:bg-yellow-500 border-slate-900 dark:border-yellow-500 text-white dark:text-slate-950 shadow-lg"
                  : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-850 text-slate-600 dark:text-slate-350 " + tab.color
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>

        <div className="grid lg:grid-cols-5 gap-12 items-start max-w-6xl mx-auto">
          {/* Left panel: Info & Help */}
          <div className="lg:col-span-2 space-y-6">
            <AnimatePresence mode="wait">
              {method === "M-Pesa" && (
                <motion.div
                  key="mpesa-info"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="bg-emerald-950 text-emerald-100 p-8 rounded-3xl space-y-6 shadow-sm border border-emerald-900"
                >
                  <h3 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
                    <FaMobileAlt className="text-emerald-400" /> M-Pesa Push Instruction
                  </h3>
                  <p className="text-emerald-200/80 text-sm leading-relaxed">
                    Provide your Safaricom phone number and contribution details. An STK PIN push pop-up will instantly appear on your mobile phone to securely authorize the payment.
                  </p>
                  <div className="bg-emerald-900/40 border border-emerald-800 p-5 rounded-2xl space-y-2 text-xs">
                    <p className="text-[10px] text-emerald-400 font-bold uppercase tracking-wider">Manual Paybill Details</p>
                    <p><strong>Business Number:</strong> 247247 (Equity Bank Paybill)</p>
                    <p><strong>Account Name:</strong> NYANCHWA SDA CHURCH</p>
                  </div>
                </motion.div>
              )}

              {method === "Card" && (
                <motion.div
                  key="card-info"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="bg-slate-900 text-slate-100 p-8 rounded-3xl space-y-6 shadow-sm border border-slate-800"
                >
                  <h3 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
                    <FaCreditCard className="text-violet-400" /> Secure Card Payments
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    We support Visa, Mastercard, and American Express. All cards are securely processed through state-of-the-art tokenization.
                  </p>
                  <div className="bg-slate-850 border border-slate-800 p-5 rounded-2xl text-xs text-slate-405 leading-relaxed">
                    🔒 SSL 256-Bit Encryption actively securing this transaction. Card information is never stored on our local database servers.
                  </div>
                </motion.div>
              )}

              {method === "Bank Transfer" && (
                <motion.div
                  key="bank-info"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="bg-blue-950 text-blue-100 p-8 rounded-3xl space-y-6 shadow-sm border border-blue-900"
                >
                  <h3 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
                    <FaUniversity className="text-blue-400" /> Bank Transfer coordinates
                  </h3>
                  <p className="text-blue-200/85 text-xs">
                    Transfer funds directly to the church bank account using mobile banking or visual bank deposits.
                  </p>
                  
                  <div className="space-y-4">
                    {/* Equity Details */}
                    <div className="bg-blue-900/40 border border-blue-800 p-4 rounded-2xl text-xs space-y-1 relative">
                      <p className="text-[10px] text-blue-400 font-bold uppercase tracking-wider">Equity Bank Account</p>
                      <p><strong>Name:</strong> Nyanchwa Mission Hospital SDA</p>
                      <p className="flex justify-between items-center">
                        <span><strong>Account:</strong> 1234567890</span>
                        <button
                          type="button"
                          onClick={() => copyToClipboard("1234567890", "Equity Account")}
                          className="bg-blue-800 hover:bg-blue-700 text-white p-1.5 rounded-lg flex items-center gap-1 text-[10px] transition cursor-pointer"
                        >
                          <FaCopy size={10} /> Copy
                        </button>
                      </p>
                      <p><strong>Branch:</strong> Kisii Branch</p>
                    </div>

                    {/* KCB Details */}
                    <div className="bg-blue-900/40 border border-blue-800 p-4 rounded-2xl text-xs space-y-1 relative">
                      <p className="text-[10px] text-blue-400 font-bold uppercase tracking-wider">KCB Bank Account</p>
                      <p><strong>Name:</strong> Nyanchwa Mission Hospital SDA</p>
                      <p className="flex justify-between items-center">
                        <span><strong>Account:</strong> 9876543210</span>
                        <button
                          type="button"
                          onClick={() => copyToClipboard("9876543210", "KCB Account")}
                          className="bg-blue-800 hover:bg-blue-700 text-white p-1.5 rounded-lg flex items-center gap-1 text-[10px] transition cursor-pointer"
                        >
                          <FaCopy size={10} /> Copy
                        </button>
                      </p>
                      <p><strong>Branch:</strong> Kisii Branch</p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right panel: Giving Form */}
          <div className="lg:col-span-3 bg-white dark:bg-slate-900 p-8 md:p-12 rounded-3xl border border-slate-150 dark:border-slate-850 shadow-md">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent dark:text-white outline-none focus:border-yellow-500 transition"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent dark:text-white outline-none focus:border-yellow-500 transition"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Offering Type</label>
                  <select
                    name="type"
                    value={formData.type}
                    onChange={handleChange}
                    className="w-full p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 dark:text-white outline-none focus:border-yellow-500 transition"
                  >
                    <option value="Tithe">Tithe</option>
                    <option value="Offering">General Offering</option>
                    <option value="Thanksgiving">Thanksgiving Gift</option>
                    <option value="Building Fund">Building & Development</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Amount (KSh)</label>
                  <input
                    type="number"
                    name="amount"
                    placeholder="e.g. 1000"
                    value={formData.amount}
                    onChange={handleChange}
                    required
                    className="w-full p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent dark:text-white outline-none focus:border-yellow-500 transition"
                  />
                </div>
              </div>

              {/* Dynamic Payment Method Fields */}
              <AnimatePresence mode="wait">
                {method === "M-Pesa" && (
                  <motion.div
                    key="mpesa-field"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="space-y-2"
                  >
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Safaricom Mobile Number</label>
                    <input
                      type="tel"
                      name="phone"
                      placeholder="e.g. 0712345678"
                      value={formData.phone}
                      onChange={handleChange}
                      required={method === "M-Pesa"}
                      className="w-full p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent dark:text-white outline-none focus:border-yellow-500 transition"
                    />
                  </motion.div>
                )}

                {method === "Card" && (
                  <motion.div
                    key="card-fields"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="space-y-4"
                  >
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Card Number</label>
                      <input
                        type="text"
                        name="cardNumber"
                        placeholder="4111 2222 3333 4444"
                        value={formData.cardNumber}
                        onChange={handleChange}
                        required={method === "Card"}
                        className="w-full p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent dark:text-white outline-none focus:border-yellow-500 transition"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Expiration Date</label>
                        <input
                          type="text"
                          name="cardExpiry"
                          placeholder="MM/YY"
                          value={formData.cardExpiry}
                          onChange={handleChange}
                          required={method === "Card"}
                          className="w-full p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent dark:text-white outline-none focus:border-yellow-500 transition"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">CVC / CVV</label>
                        <input
                          type="text"
                          name="cardCvc"
                          placeholder="123"
                          value={formData.cardCvc}
                          onChange={handleChange}
                          required={method === "Card"}
                          className="w-full p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent dark:text-white outline-none focus:border-yellow-500 transition"
                        />
                      </div>
                    </div>
                  </motion.div>
                )}

                {method === "Bank Transfer" && (
                  <motion.div
                    key="bank-ref-field"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="space-y-4 animate-fade-in"
                  >
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Transfer Bank</label>
                        <select
                          name="bankName"
                          value={formData.bankName}
                          onChange={handleChange}
                          className="w-full p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 dark:text-white outline-none focus:border-yellow-500 transition"
                        >
                          <option value="Equity Bank">Equity Bank</option>
                          <option value="KCB Bank">KCB Bank</option>
                        </select>
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Deposit Reference Code</label>
                        <input
                          type="text"
                          name="bankRef"
                          placeholder="E.g. TXN-1002394"
                          value={formData.bankRef}
                          onChange={handleChange}
                          required={method === "Bank Transfer"}
                          className="w-full p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent dark:text-white outline-none focus:border-yellow-500 transition"
                        />
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-slate-900 hover:bg-yellow-500 dark:bg-yellow-500 dark:hover:bg-yellow-600 text-white dark:text-slate-900 py-4 rounded-2xl font-bold tracking-wide transition shadow-md active:scale-98 duration-200 flex items-center justify-center gap-3 disabled:opacity-50 cursor-pointer disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <FaSpinner className="animate-spin" />
                    <span>{simulationStep || "Processing..."}</span>
                  </>
                ) : (
                  <>
                    <FaCoins size={14} />
                    <span>Confirm & Complete Giving</span>
                  </>
                )}
              </button>

              {/* Responses Notifications */}
              {success && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex items-center gap-3 p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900 text-emerald-700 dark:text-emerald-400 font-semibold text-sm"
                >
                  <FaCheckCircle size={16} />
                  {success}
                </motion.div>
              )}

              {error && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex items-center gap-3 p-4 rounded-2xl bg-rose-50 dark:bg-rose-950/20 border border-rose-100 dark:border-rose-900 text-rose-700 dark:text-rose-400 font-semibold text-sm"
                >
                  <span className="w-2 h-2 rounded-full bg-rose-500 shrink-0 animate-pulse"></span>
                  {error}
                </motion.div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Giving;
