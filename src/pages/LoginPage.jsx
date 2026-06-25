import { useState } from "react";
import { motion } from "framer-motion";
import { Eye, EyeOff, Diamond, Mail, Lock } from "lucide-react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import axiosInstance from '../api/axios';

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState("login"); // login | register

  const validate = () => {
    const e = {};
    if (!email) e.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(email)) e.email = "Enter a valid email";
    if (!password) e.password = "Password is required";
    else if (password.length < 6) e.password = "Password must be at least 6 characters";
    return e;
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    setErrors({});
    setLoading(true);
    
    try {
      const endpoint = mode === 'login' ? '/api/auth/login' : '/api/auth/register';
      const res = await axiosInstance.post(endpoint, { email, password });
      toast.success(res.data.message, {
        style: { background: "#1A1A1A", color: "#F5F0E8", border: "1px solid #C9A84C" },
      });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Something went wrong!');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-20 min-h-screen flex">
      {/* Left panel — decorative */}
      <div className="hidden lg:flex flex-1 relative overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=900&q=85"
          alt=""
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-obsidian/70 to-obsidian/30" />
        <div className="absolute inset-0 flex flex-col justify-end p-12">
          <blockquote className="max-w-xs">
            <p className="font-display text-2xl text-ivory italic leading-relaxed mb-4">
              "Quality is never an accident. It is always the result of intelligent effort."
            </p>
            <cite className="text-slate text-sm not-italic">— John Ruskin</cite>
          </blockquote>
        </div>
      </div>

      {/* Right panel — form */}
      <div className="flex-1 flex items-center justify-center px-6 py-12 bg-obsidian-800">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-sm"
        >
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 mb-10">
            <div className="w-8 h-8 gold-gradient rounded-sm flex items-center justify-center">
              <Diamond size={14} className="text-obsidian" fill="currentColor" />
            </div>
            <span className="font-display font-bold text-xl tracking-wider text-ivory">
              HAUS<span className="text-gold">.</span>
            </span>
          </Link>

          <h1 className="font-display text-2xl font-bold text-ivory mb-1">
            {mode === "login" ? "Welcome back" : "Create account"}
          </h1>
          <p className="text-slate text-sm mb-7">
            {mode === "login" ? "Sign in to your HAUS account." : "Join HAUS Collective today."}
          </p>

          {/* Toggle */}
          <div className="flex bg-obsidian rounded-lg p-1 mb-7">
            {["login", "register"].map((m) => (
              <button
                key={m}
                onClick={() => { setMode(m); setErrors({}); }}
                className={`flex-1 py-2 text-sm font-medium rounded-md transition-all capitalize ${
                  mode === m ? "bg-obsidian-700 text-ivory shadow" : "text-slate hover:text-ivory"
                }`}
              >
                {m === "login" ? "Sign In" : "Register"}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email */}
            <div>
              <label className="block text-xs font-medium text-slate-light mb-1.5 uppercase tracking-wider">Email</label>
              <div className="relative">
                <Mail size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className={`w-full bg-obsidian border rounded-lg pl-10 pr-4 py-2.5 text-sm text-ivory placeholder:text-slate/50 focus:outline-none transition-colors ${
                    errors.email ? "border-red-500/60 focus:border-red-500" : "border-white/10 focus:border-gold/50"
                  }`}
                />
              </div>
              {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
            </div>

            {/* Password */}
            <div>
              <label className="block text-xs font-medium text-slate-light mb-1.5 uppercase tracking-wider">Password</label>
              <div className="relative">
                <Lock size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate" />
                <input
                  type={showPass ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className={`w-full bg-obsidian border rounded-lg pl-10 pr-10 py-2.5 text-sm text-ivory placeholder:text-slate/50 focus:outline-none transition-colors ${
                    errors.password ? "border-red-500/60 focus:border-red-500" : "border-white/10 focus:border-gold/50"
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate hover:text-ivory"
                >
                  {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
              {errors.password && <p className="text-red-400 text-xs mt-1">{errors.password}</p>}
            </div>

            {mode === "login" && (
              <div className="text-right">
                <a href="#" className="text-xs text-slate hover:text-gold transition-colors">
                  Forgot password?
                </a>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 bg-gold text-obsidian font-semibold text-sm tracking-widest uppercase py-3 rounded-lg hover:bg-gold-light transition-colors disabled:opacity-60 disabled:cursor-not-allowed mt-2"
            >
              {loading ? (
                <>
                  <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"/>
                  </svg>
                  Processing...
                </>
              ) : mode === "login" ? "Sign In" : "Create Account"}
            </button>
          </form>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/8" />
            </div>
            <div className="relative flex justify-center">
              <span className="bg-obsidian-800 px-3 text-xs text-slate">or continue with</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {["Google", "Apple"].map((provider) => (
              <button
                key={provider}
                className="flex items-center justify-center gap-2 border border-white/10 rounded-lg py-2.5 text-sm text-slate hover:text-ivory hover:border-white/20 transition-colors"
              >
                {provider}
              </button>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
