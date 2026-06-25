import { Link } from "react-router-dom";
import { Diamond, Globe, Share2, Rss, Code } from "lucide-react";

const socials = [
  { icon: Globe, href: "#", label: "Instagram" },
  { icon: Share2, href: "#", label: "Twitter" },
  { icon: Rss, href: "#", label: "YouTube" },
  { icon: Code, href: "#", label: "GitHub" },
];

const footerLinks = {
  Shop: [
    { label: "New Arrivals", to: "/shop" },
    { label: "Watches", to: "/shop" },
    { label: "Bags", to: "/shop" },
    { label: "Accessories", to: "/shop" },
    { label: "Sale", to: "/shop" },
  ],
  Company: [
    { label: "About Us", to: "/" },
    { label: "Careers", to: "/" },
    { label: "Press", to: "/" },
    { label: "Contact", to: "/contact" },
  ],
  Support: [
    { label: "Shipping", to: "/" },
    { label: "Returns", to: "/" },
    { label: "Size Guide", to: "/" },
    { label: "FAQ", to: "/" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-obsidian-800 border-t border-white/5 mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-5">
              <div className="w-8 h-8 gold-gradient rounded-sm flex items-center justify-center">
                <Diamond size={14} className="text-obsidian" fill="currentColor" />
              </div>
              <span className="font-display font-bold text-xl tracking-wider text-ivory">
                HAUS<span className="text-gold">.</span>
              </span>
            </Link>
            <p className="text-slate text-sm leading-relaxed max-w-xs">
              Premium goods for the intentional life. Every piece is selected for quality, longevity, and understated style.
            </p>
            <div className="flex gap-3 mt-6">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center text-slate hover:text-gold hover:border-gold/40 transition-all duration-200"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([section, items]) => (
            <div key={section}>
              <h4 className="text-xs font-semibold tracking-widest uppercase text-ivory mb-4">{section}</h4>
              <ul className="space-y-2.5">
                {items.map(({ label, to }) => (
                  <li key={label}>
                    <Link
                      to={to}
                      className="text-sm text-slate hover:text-gold transition-colors duration-200"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate">
            © {new Date().getFullYear()} HAUS. All rights reserved.
          </p>
          <div className="flex gap-5">
            {["Privacy", "Terms", "Cookies"].map((t) => (
              <a key={t} href="#" className="text-xs text-slate hover:text-ivory transition-colors">
                {t}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
