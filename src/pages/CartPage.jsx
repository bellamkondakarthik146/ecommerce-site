import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { Minus, Plus, X, ShoppingBag, ArrowRight, Trash2 } from "lucide-react";
import { useCart } from "../context/CartContext";

export default function CartPage() {
  const { items, removeItem, increment, decrement, clearCart, subtotal, totalItems } = useCart();

  if (items.length === 0) {
    return (
      <div className="pt-24 min-h-screen flex flex-col items-center justify-center text-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center"
        >
          <div className="w-20 h-20 bg-obsidian-800 rounded-full flex items-center justify-center mb-6 border border-white/8">
            <ShoppingBag size={28} className="text-slate" />
          </div>
          <h2 className="font-display text-2xl font-bold text-ivory mb-2">Your cart is empty</h2>
          <p className="text-slate text-sm mb-8">Add some pieces to get started.</p>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 bg-gold text-obsidian font-semibold text-sm tracking-widest uppercase px-7 py-3.5 rounded-lg hover:bg-gold-light transition-colors"
          >
            Shop Collection <ArrowRight size={15} />
          </Link>
        </motion.div>
      </div>
    );
  }

  const shipping = subtotal > 200 ? 0 : 15;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  return (
    <div className="pt-20 min-h-screen">
      <div className="bg-obsidian-800 border-b border-white/5 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
            <p className="text-xs tracking-widest uppercase text-gold mb-2">Review</p>
            <h1 className="font-display text-3xl font-bold text-ivory">
              Your Cart <span className="text-slate text-xl">({totalItems} {totalItems === 1 ? "item" : "items"})</span>
            </h1>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid lg:grid-cols-3 gap-10">
          {/* Items */}
          <div className="lg:col-span-2 space-y-3">
            <div className="flex justify-end mb-2">
              <button
                onClick={clearCart}
                className="flex items-center gap-1.5 text-xs text-slate hover:text-red-400 transition-colors"
              >
                <Trash2 size={13} /> Clear cart
              </button>
            </div>

            <AnimatePresence initial={false}>
              {items.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20, height: 0, marginBottom: 0 }}
                  transition={{ duration: 0.3 }}
                  className="flex gap-4 bg-obsidian-800 rounded-xl p-4 border border-white/5"
                >
                  <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-lg overflow-hidden shrink-0">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between gap-2">
                      <div className="min-w-0">
                        <p className="text-[11px] text-slate tracking-widest uppercase">{item.category}</p>
                        <h3 className="font-display font-semibold text-ivory text-base leading-snug truncate">
                          {item.name}
                        </h3>
                      </div>
                      <button
                        onClick={() => removeItem(item.id, item.name)}
                        className="text-slate hover:text-red-400 transition-colors shrink-0 mt-0.5"
                      >
                        <X size={16} />
                      </button>
                    </div>

                    <div className="flex items-center justify-between mt-3">
                      {/* Qty control */}
                      <div className="flex items-center gap-2 bg-obsidian-700 rounded-lg px-1 py-0.5">
                        <button
                          onClick={() => decrement(item.id)}
                          className="w-7 h-7 flex items-center justify-center text-slate hover:text-ivory transition-colors"
                        >
                          <Minus size={13} />
                        </button>
                        <span className="text-sm font-medium text-ivory w-6 text-center">{item.qty}</span>
                        <button
                          onClick={() => increment(item.id)}
                          className="w-7 h-7 flex items-center justify-center text-slate hover:text-ivory transition-colors"
                        >
                          <Plus size={13} />
                        </button>
                      </div>

                      <div className="text-right">
                        <p className="font-semibold text-ivory">${(item.price * item.qty).toLocaleString()}</p>
                        {item.qty > 1 && (
                          <p className="text-xs text-slate">${item.price.toLocaleString()} ea.</p>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Summary */}
          <div>
            <div className="bg-obsidian-800 rounded-xl border border-white/5 p-6 sticky top-24">
              <h2 className="font-display text-lg font-bold text-ivory mb-5">Order Summary</h2>

              <div className="space-y-3 pb-5 border-b border-white/8">
                <div className="flex justify-between text-sm">
                  <span className="text-slate">Subtotal</span>
                  <span className="text-ivory">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate">Shipping</span>
                  <span className={shipping === 0 ? "text-green-400" : "text-ivory"}>
                    {shipping === 0 ? "Free" : `$${shipping}`}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate">Tax (8%)</span>
                  <span className="text-ivory">${tax.toFixed(2)}</span>
                </div>
              </div>

              <div className="flex justify-between font-semibold text-ivory pt-4 mb-6">
                <span>Total</span>
                <span className="text-lg">${total.toFixed(2)}</span>
              </div>

              <button className="w-full bg-gold text-obsidian font-semibold text-sm tracking-widest uppercase py-3.5 rounded-lg hover:bg-gold-light transition-colors mb-3">
                Proceed to Checkout
              </button>
              <Link
                to="/shop"
                className="flex items-center justify-center gap-1.5 w-full text-sm text-slate hover:text-ivory transition-colors py-2"
              >
                ← Continue Shopping
              </Link>

              {shipping > 0 && (
                <p className="text-[11px] text-slate text-center mt-4">
                  Add ${(200 - subtotal).toFixed(0)} more for free shipping
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
