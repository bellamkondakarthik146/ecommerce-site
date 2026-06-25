import { useState } from "react";
import { motion } from "framer-motion";
import { ShoppingCart, Star, Heart } from "lucide-react";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product, index = 0 }) {
  const { addItem } = useCart();
  const [liked, setLiked] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ delay: index * 0.07, duration: 0.45, ease: "easeOut" }}
      className="group card-hover bg-obsidian-800 rounded-xl overflow-hidden border border-white/5"
    >
      {/* Image */}
      <div className="relative overflow-hidden aspect-[4/3]">
        {!imgLoaded && (
          <div className="absolute inset-0 shimmer-bg" />
        )}
        <img
          src={product.image}
          alt={product.name}
          onLoad={() => setImgLoaded(true)}
          className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 ${imgLoaded ? "opacity-100" : "opacity-0"}`}
        />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {product.badge && (
            <span className={`text-[10px] font-semibold tracking-widest uppercase px-2.5 py-1 rounded-sm ${
              product.badge === "Sale" ? "bg-red-500/90 text-white" :
              product.badge === "New" || product.isNew ? "bg-gold text-obsidian" :
              product.badge === "Limited" ? "bg-purple-500/90 text-white" :
              "bg-ivory/90 text-obsidian"
            }`}>
              {product.badge}
            </span>
          )}
          {discount && (
            <span className="text-[10px] font-semibold tracking-widest uppercase px-2.5 py-1 rounded-sm bg-red-500/80 text-white">
              -{discount}%
            </span>
          )}
        </div>

        {/* Wishlist */}
        <button
          onClick={() => setLiked(!liked)}
          className="absolute top-3 right-3 w-8 h-8 rounded-full glass flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-200"
        >
          <Heart
            size={14}
            className={liked ? "text-red-400 fill-red-400" : "text-ivory"}
          />
        </button>

        {/* Add to cart overlay */}
        <div className="absolute inset-x-0 bottom-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
          <button
            onClick={() => addItem(product)}
            className="w-full flex items-center justify-center gap-2 bg-gold text-obsidian text-xs font-semibold tracking-widest uppercase py-2.5 rounded-lg hover:bg-gold-light transition-colors"
          >
            <ShoppingCart size={13} />
            Add to Cart
          </button>
        </div>
      </div>

      {/* Info */}
      <div className="p-4">
        <p className="text-[10px] text-slate tracking-widest uppercase mb-1">{product.category}</p>
        <h3 className="font-display text-base text-ivory font-semibold leading-snug mb-2 line-clamp-1">
          {product.name}
        </h3>

        <div className="flex items-center gap-1 mb-3">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              size={11}
              className={i < Math.floor(product.rating) ? "text-gold fill-gold" : "text-obsidian-600 fill-obsidian-600"}
            />
          ))}
          <span className="text-[11px] text-slate ml-1">({product.reviews})</span>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="font-semibold text-ivory">${product.price.toLocaleString()}</span>
            {product.originalPrice && (
              <span className="text-xs text-slate line-through">${product.originalPrice.toLocaleString()}</span>
            )}
          </div>
          <button
            onClick={() => addItem(product)}
            className="md:hidden w-8 h-8 rounded-full bg-gold flex items-center justify-center"
          >
            <ShoppingCart size={13} className="text-obsidian" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
