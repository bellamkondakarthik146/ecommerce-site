import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Globe, Share2, Rss, Send } from "lucide-react";
import toast from "react-hot-toast";

const contactInfo = [
  { icon: Mail, label: "Email", value: "hello@haus.co", href: "mailto:hello@haus.co" },
  { icon: Phone, label: "Phone", value: "+1 (800) 428-7388", href: "tel:+18004287388" },
  { icon: MapPin, label: "Address", value: "14 Rue de la Paix, Paris, FR", href: "#" },
];

const socials = [
  { icon: Globe, label: "Instagram", href: "#", handle: "@haus" },
  { icon: Share2, label: "Twitter", href: "#", handle: "@hausco" },
  { icon: Rss, label: "YouTube", href: "#", handle: "HAUS Official" },
];

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.email) e.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = "Valid email required";
    if (!form.message.trim()) e.message = "Message is required";
    return e;
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    setErrors({});
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    setLoading(false);
    setForm({ name: "", email: "", message: "" });
    toast.success("Message sent! We'll be in touch within 24 hours.", {
      style: { background: "#1A1A1A", color: "#F5F0E8", border: "1px solid #C9A84C" },
    });
  };

  const Field = ({ name, label, type = "text", rows }) => (
    <div>
      <label className="block text-xs font-medium text-slate-light mb-1.5 uppercase tracking-wider">{label}</label>
      {rows ? (
        <textarea
          rows={rows}
          value={form[name]}
          onChange={(e) => setForm({ ...form, [name]: e.target.value })}
          placeholder={`Your ${label.toLowerCase()}...`}
          className={`w-full bg-obsidian border rounded-lg px-4 py-2.5 text-sm text-ivory placeholder:text-slate/50 focus:outline-none transition-colors resize-none ${
            errors[name] ? "border-red-500/60" : "border-white/10 focus:border-gold/50"
          }`}
        />
      ) : (
        <input
          type={type}
          value={form[name]}
          onChange={(e) => setForm({ ...form, [name]: e.target.value })}
          placeholder={`Your ${label.toLowerCase()}`}
          className={`w-full bg-obsidian border rounded-lg px-4 py-2.5 text-sm text-ivory placeholder:text-slate/50 focus:outline-none transition-colors ${
            errors[name] ? "border-red-500/60" : "border-white/10 focus:border-gold/50"
          }`}
        />
      )}
      {errors[name] && <p className="text-red-400 text-xs mt-1">{errors[name]}</p>}
    </div>
  );

  return (
    <div className="pt-20 min-h-screen">
      {/* Header */}
      <div className="bg-obsidian-800 border-b border-white/5 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
            <p className="text-xs tracking-widest uppercase text-gold mb-2">Get in Touch</p>
            <h1 className="font-display text-4xl font-bold text-ivory">Contact Us</h1>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-2 gap-14">
          {/* Left — info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="space-y-10"
          >
            <div>
              <h2 className="font-display text-2xl font-bold text-ivory mb-3">We'd love to hear from you.</h2>
              <p className="text-slate text-sm leading-relaxed">
                Whether you have a question about a product, need help with an order, or just want to say hello — our team is here and typically responds within one business day.
              </p>
            </div>

            {/* Contact info */}
            <div className="space-y-4">
              {contactInfo.map(({ icon: Icon, label, value, href }) => (
                <a key={label} href={href} className="flex items-center gap-4 group">
                  <div className="w-10 h-10 rounded-full bg-obsidian-800 border border-white/8 flex items-center justify-center shrink-0 group-hover:border-gold/40 transition-colors">
                    <Icon size={16} className="text-gold" />
                  </div>
                  <div>
                    <p className="text-[11px] tracking-widest uppercase text-slate">{label}</p>
                    <p className="text-sm text-ivory group-hover:text-gold transition-colors">{value}</p>
                  </div>
                </a>
              ))}
            </div>

            {/* Socials */}
            <div>
              <h3 className="text-xs font-semibold tracking-widest uppercase text-ivory mb-4">Follow HAUS</h3>
              <div className="space-y-3">
                {socials.map(({ icon: Icon, label, href, handle }) => (
                  <a
                    key={label}
                    href={href}
                    className="flex items-center gap-3 text-slate hover:text-gold transition-colors group"
                  >
                    <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center group-hover:border-gold/40 transition-colors">
                      <Icon size={14} />
                    </div>
                    <span className="text-sm">{handle}</span>
                    <span className="text-xs text-obsidian-600 group-hover:text-slate ml-auto">{label}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Map placeholder */}
            <div className="rounded-xl overflow-hidden border border-white/8">
              <div className="relative bg-obsidian-800 aspect-video flex items-center justify-center">
                <img
                  src="https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=700&q=70"
                  alt="Paris"
                  className="w-full h-full object-cover opacity-40"
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <div className="w-8 h-8 bg-gold rounded-full flex items-center justify-center mb-2">
                    <MapPin size={16} className="text-obsidian" fill="currentColor" />
                  </div>
                  <p className="text-xs text-ivory font-medium bg-obsidian/80 px-3 py-1 rounded-full">
                    Paris, France
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right — form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.15 }}
          >
            <div className="bg-obsidian-800 rounded-2xl border border-white/5 p-8">
              <h2 className="font-display text-xl font-bold text-ivory mb-6">Send a message</h2>
              <form onSubmit={handleSubmit} className="space-y-5">
                <Field name="name" label="Name" />
                <Field name="email" label="Email" type="email" />
                <Field name="message" label="Message" rows={5} />

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-2 bg-gold text-obsidian font-semibold text-sm tracking-widest uppercase py-3.5 rounded-lg hover:bg-gold-light transition-colors disabled:opacity-60"
                >
                  {loading ? (
                    <>
                      <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"/>
                      </svg>
                      Sending...
                    </>
                  ) : (
                    <>Send Message <Send size={14} /></>
                  )}
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
