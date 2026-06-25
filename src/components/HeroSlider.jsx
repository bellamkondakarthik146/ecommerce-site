import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { heroSlides } from "../data/products";

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);

  const next = useCallback(() => {
    setDirection(1);
    setCurrent((c) => (c + 1) % heroSlides.length);
  }, []);

  const prev = useCallback(() => {
    setDirection(-1);
    setCurrent((c) => (c - 1 + heroSlides.length) % heroSlides.length);
  }, []);

  useEffect(() => {
    const t = setInterval(next, 4500);
    return () => clearInterval(t);
  }, [next]);

  const variants = {
    enter: (d) => ({ x: d > 0 ? "100%" : "-100%", opacity: 0 }),
    center: { x: 0, opacity: 1, transition: { duration: 0.75, ease: [0.32, 0, 0.67, 0] } },
    exit: (d) => ({ x: d > 0 ? "-100%" : "100%", opacity: 0, transition: { duration: 0.6, ease: [0.32, 0, 0.67, 0] } }),
  };

  const slide = heroSlides[current];

  return (
    <section className="relative h-screen w-full overflow-hidden">
      <AnimatePresence initial={false} custom={direction} mode="popLayout">
        <motion.div
          key={current}
          custom={direction}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          className="absolute inset-0"
        >
          {/* BG */}
          <div className="absolute inset-0">
            <img
              src={slide.image}
              alt=""
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-obsidian/85 via-obsidian/50 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-obsidian/60 via-transparent to-transparent" />
          </div>

          {/* Content */}
          <div className="relative z-10 h-full flex items-center">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25, duration: 0.6, ease: "easeOut" }}
                className="max-w-xl"
              >
                <span className="inline-block text-xs font-semibold tracking-[0.3em] uppercase text-gold border border-gold/30 px-3 py-1.5 rounded-sm mb-6">
                  {slide.tag}
                </span>
                <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-ivory leading-[1.05] mb-5 whitespace-pre-line">
                  {slide.heading}
                </h1>
                <p className="text-slate-light text-base sm:text-lg leading-relaxed mb-8 max-w-sm">
                  {slide.sub}
                </p>
                <Link
                  to="/shop"
                  className="inline-flex items-center gap-3 bg-gold text-obsidian font-semibold text-sm tracking-widest uppercase px-7 py-3.5 rounded-lg hover:bg-gold-light transition-colors duration-200"
                >
                  {slide.cta}
                  <span className="text-xs">→</span>
                </Link>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Controls */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex items-center gap-5">
        <button
          onClick={prev}
          className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-white/10 transition-colors"
        >
          <ChevronLeft size={18} className="text-ivory" />
        </button>

        <div className="flex gap-2">
          {heroSlides.map((_, i) => (
            <button
              key={i}
              onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i); }}
              className={`transition-all duration-300 rounded-full ${
                i === current ? "w-6 h-2 bg-gold" : "w-2 h-2 bg-white/30"
              }`}
            />
          ))}
        </div>

        <button
          onClick={next}
          className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-white/10 transition-colors"
        >
          <ChevronRight size={18} className="text-ivory" />
        </button>
      </div>

      {/* Slide counter */}
      <div className="absolute top-1/2 right-6 lg:right-12 -translate-y-1/2 z-20 flex flex-col items-center gap-3">
        <span className="font-display text-gold text-xl font-bold tabular-nums">
          {String(current + 1).padStart(2, "0")}
        </span>
        <div className="w-px h-16 bg-white/15">
          <motion.div
            className="w-full bg-gold"
            initial={{ height: 0 }}
            animate={{ height: "100%" }}
            transition={{ duration: 4.5, ease: "linear" }}
            key={current}
          />
        </div>
        <span className="font-mono text-slate text-xs">
          {String(heroSlides.length).padStart(2, "0")}
        </span>
      </div>
    </section>
  );
}
