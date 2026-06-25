import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, SlidersHorizontal, X } from "lucide-react";
import ProductCard from "../components/ProductCard";
import { products, categories } from "../data/products";

const sortOptions = [
  { value: "popular", label: "Most Popular" },
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
];

export default function ShopPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("popular");
  const [maxPrice, setMaxPrice] = useState(3000);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const filtered = useMemo(() => {
    let list = [...products];

    if (search) {
      const q = search.toLowerCase();
      list = list.filter((p) => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));
    }

    if (category !== "All") {
      list = list.filter((p) => p.category === category);
    }

    list = list.filter((p) => p.price <= maxPrice);

    switch (sort) {
      case "price-asc": list.sort((a, b) => a.price - b.price); break;
      case "price-desc": list.sort((a, b) => b.price - a.price); break;
      case "newest": list.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0)); break;
      case "popular": list.sort((a, b) => b.reviews - a.reviews); break;
    }

    return list;
  }, [search, category, sort, maxPrice]);

  return (
    <div className="pt-20 min-h-screen">
      {/* Page header */}
      <div className="bg-obsidian-800 border-b border-white/5 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
            <p className="text-xs tracking-widest uppercase text-gold mb-2">Explore</p>
            <h1 className="font-display text-4xl font-bold text-ivory">The Collection</h1>
            <p className="text-slate mt-2 text-sm">{filtered.length} products</p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row gap-3 mb-8">
          {/* Search */}
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate" />
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-obsidian-800 border border-white/10 rounded-lg pl-10 pr-4 py-2.5 text-sm text-ivory placeholder:text-slate focus:outline-none focus:border-gold/50 transition-colors"
            />
            {search && (
              <button onClick={() => setSearch("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate hover:text-ivory">
                <X size={14} />
              </button>
            )}
          </div>

          {/* Sort */}
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="bg-obsidian-800 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-ivory focus:outline-none focus:border-gold/50 transition-colors"
          >
            {sortOptions.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>

          {/* Mobile filter toggle */}
          <button
            onClick={() => setFiltersOpen(!filtersOpen)}
            className="sm:hidden flex items-center gap-2 bg-obsidian-800 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-ivory"
          >
            <SlidersHorizontal size={16} /> Filters
          </button>
        </div>

        <div className="flex gap-8">
          {/* Sidebar filters (desktop) */}
          <aside className="hidden sm:block w-52 shrink-0">
            <div className="sticky top-24 space-y-8">
              {/* Categories */}
              <div>
                <h3 className="text-xs font-semibold tracking-widest uppercase text-ivory mb-3">Category</h3>
                <div className="space-y-1">
                  {categories.map((c) => (
                    <button
                      key={c}
                      onClick={() => setCategory(c)}
                      className={`w-full text-left text-sm px-3 py-2 rounded-lg transition-colors ${
                        category === c
                          ? "bg-gold/15 text-gold font-medium"
                          : "text-slate hover:text-ivory hover:bg-white/4"
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price */}
              <div>
                <h3 className="text-xs font-semibold tracking-widest uppercase text-ivory mb-3">
                  Max Price — <span className="text-gold">${maxPrice.toLocaleString()}</span>
                </h3>
                <input
                  type="range"
                  min={100}
                  max={3000}
                  step={50}
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-full accent-gold"
                />
                <div className="flex justify-between text-[11px] text-slate mt-1">
                  <span>$100</span>
                  <span>$3,000</span>
                </div>
              </div>

              {/* Reset */}
              <button
                onClick={() => { setCategory("All"); setMaxPrice(3000); setSearch(""); setSort("popular"); }}
                className="text-xs text-slate hover:text-gold transition-colors underline underline-offset-2"
              >
                Reset filters
              </button>
            </div>
          </aside>

          {/* Mobile filters */}
          <AnimatePresence>
            {filtersOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="sm:hidden overflow-hidden w-full mb-4"
              >
                <div className="bg-obsidian-800 rounded-xl p-5 border border-white/5 space-y-5">
                  <div>
                    <h3 className="text-xs font-semibold tracking-widest uppercase text-ivory mb-3">Category</h3>
                    <div className="flex flex-wrap gap-2">
                      {categories.map((c) => (
                        <button
                          key={c}
                          onClick={() => setCategory(c)}
                          className={`text-xs px-3 py-1.5 rounded-full border transition-colors ${
                            category === c ? "border-gold bg-gold/15 text-gold" : "border-white/10 text-slate"
                          }`}
                        >
                          {c}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xs font-semibold tracking-widest uppercase text-ivory mb-2">
                      Max Price — <span className="text-gold">${maxPrice.toLocaleString()}</span>
                    </h3>
                    <input type="range" min={100} max={3000} step={50} value={maxPrice}
                      onChange={(e) => setMaxPrice(Number(e.target.value))} className="w-full accent-gold" />
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Products grid */}
          <div className="flex-1 min-w-0">
            {filtered.length === 0 ? (
              <div className="text-center py-24">
                <p className="text-slate text-lg mb-2">No products found</p>
                <button
                  onClick={() => { setCategory("All"); setMaxPrice(3000); setSearch(""); }}
                  className="text-sm text-gold hover:underline"
                >
                  Clear filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                {filtered.map((p, i) => (
                  <ProductCard key={p.id} product={p} index={i} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
