import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Shield, Truck, RefreshCw, Star } from "lucide-react";
import HeroSlider from "../components/HeroSlider";
import ProductCard from "../components/ProductCard";
import SkeletonCard from "../components/SkeletonCard";
import { products } from "../data/products";

const featured = products.slice(0, 8);

const perks = [
  { icon: Truck, title: "Free Shipping", desc: "On all orders over $200" },
  { icon: Shield, title: "Authenticity Guaranteed", desc: "Every item verified before dispatch" },
  { icon: RefreshCw, title: "30-Day Returns", desc: "No questions asked" },
  { icon: Star, title: "Member Rewards", desc: "Earn points on every purchase" },
];

export default function HomePage() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 900);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      <HeroSlider />

      {/* Perks bar */}
      <div className="bg-obsidian-800 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-white/5">
            {perks.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="flex items-center gap-3 py-5 px-6">
                <div className="w-9 h-9 rounded-full bg-gold/10 flex items-center justify-center shrink-0">
                  <Icon size={16} className="text-gold" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-ivory">{title}</p>
                  <p className="text-[11px] text-slate mt-0.5 hidden sm:block">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex items-end justify-between mb-10"
        >
          <div>
            <p className="text-xs tracking-widest uppercase text-gold mb-2">Curated Selection</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-ivory">
              Featured Pieces
            </h2>
          </div>
          <Link
            to="/shop"
            className="hidden sm:flex items-center gap-2 text-sm text-gold hover:text-gold-light transition-colors font-medium"
          >
            View All <ArrowRight size={16} />
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {loading
            ? Array(8).fill(0).map((_, i) => <SkeletonCard key={i} />)
            : featured.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)
          }
        </div>

        <div className="mt-10 text-center sm:hidden">
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 text-sm text-gold hover:text-gold-light transition-colors font-medium"
          >
            View All Products <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* Full-width promo banner */}
      <section className="relative overflow-hidden bg-obsidian-800 border-y border-white/5">
        <div className="absolute inset-0 overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=1600&q=80"
            alt=""
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-obsidian-800 via-obsidian-800/80 to-obsidian-800/30" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 flex flex-col lg:flex-row items-center gap-10">
          <div className="flex-1 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-xs tracking-widest uppercase text-gold border border-gold/30 px-3 py-1.5 rounded-sm">
                Limited Time
              </span>
              <h2 className="font-display text-4xl lg:text-5xl font-bold text-ivory mt-5 mb-4 leading-tight">
                Members save<br />
                <span className="text-gold">up to 40%</span>
              </h2>
              <p className="text-slate-light text-base max-w-md mx-auto lg:mx-0">
                Join HAUS Collective and unlock exclusive pricing, early access to drops, and free express shipping on every order.
              </p>
            </motion.div>
          </div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="flex flex-col sm:flex-row gap-3 lg:flex-col"
          >
            <Link
              to="/login"
              className="px-8 py-3.5 bg-gold text-obsidian text-sm font-semibold tracking-widest uppercase rounded-lg hover:bg-gold-light transition-colors text-center"
            >
              Join Free
            </Link>
            <Link
              to="/shop"
              className="px-8 py-3.5 border border-white/15 text-ivory text-sm font-semibold tracking-widest uppercase rounded-lg hover:border-white/30 transition-colors text-center"
            >
              Browse Sale
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Category grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10 text-center"
        >
          <p className="text-xs tracking-widest uppercase text-gold mb-2">Browse by Category</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-ivory">Shop the Edit</h2>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "Watches", img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80" },
            { label: "Bags", img: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500&q=80" },
            { label: "Footwear", img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80" },
            { label: "Accessories", img: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500&q=80" },
          ].map(({ label, img }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
            >
              <Link
                to="/shop"
                className="relative rounded-xl overflow-hidden block group aspect-square"
              >
                <img
                  src={img}
                  alt={label}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-obsidian/20 to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <p className="font-display text-ivory text-lg font-bold">{label}</p>
                  <p className="text-gold text-xs mt-0.5">Shop →</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>
    </>
  );
}
