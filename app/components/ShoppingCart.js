"use client";

import { useState } from "react";
import { useCart } from "./CartProvider";
import { useAuth } from "./AuthProvider";
import { X, Plus, Minus, ShoppingBag, Coins, CreditCard } from "lucide-react";
import Link from "next/link";

export default function ShoppingCart() {
  const {
    items,
    removeItem,
    updateQuantity,
    clearCart,
    getTotal,
    isOpen,
    setIsOpen,
  } = useCart();
  const { user } = useAuth();
  const [processing, setProcessing] = useState(false);

  const handleCheckout = async () => {
    if (!user) return;

    const total = getTotal();
    if (user.goldBalance < total) {
      alert("Insufficient gold balance!");
      return;
    }

    setProcessing(true);

    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("authToken")}`,
        },
        body: JSON.stringify({
          items: items.map((item) => ({
            id: item.id,
            quantity: item.quantity,
            price: item.price,
          })),
        }),
      });

      const data = await response.json();

      if (data.success) {
        clearCart();
        setIsOpen(false);
        // Show success message or redirect
        alert("Purchase successful!");
        window.location.reload(); // Refresh to update balance
      } else {
        alert(data.error || "Checkout failed");
      }
    } catch (error) {
      console.error("Checkout error:", error);
      alert("Checkout failed. Please try again.");
    } finally {
      setProcessing(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={() => setIsOpen(false)}
      />

      {/* Cart Panel */}
      <div className="absolute right-0 top-0 h-full w-full max-w-md bg-game-card border-l border-game-border shadow-2xl">
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-game-border">
            <div className="flex items-center space-x-2">
              <ShoppingBag className="w-6 h-6 text-game-primary" />
              <h2 className="text-xl font-gaming font-bold text-white">
                Shopping Cart
              </h2>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-2 text-gray-400 hover:text-white transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Cart Items */}
          <div className="flex-1 overflow-y-auto p-4">
            {items.length === 0 ? (
              <div className="text-center py-12">
                <ShoppingBag className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                <p className="text-gray-400 font-gaming mb-4">
                  Your cart is empty
                </p>
                <Link
                  href="/marketplace"
                  onClick={() => setIsOpen(false)}
                  className="game-button px-6 py-2 rounded-lg font-gaming inline-block"
                >
                  Browse Items
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="bg-game-bg rounded-lg p-4 border border-game-border"
                  >
                    <div className="flex items-start space-x-3">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-16 h-16 object-cover rounded-lg"
                      />
                      <div className="flex-1 min-w-0">
                        <h3 className="text-white font-gaming font-semibold text-sm truncate">
                          {item.name}
                        </h3>
                        <p className="text-gray-400 text-xs capitalize">
                          {item.category} • {item.rarity}
                        </p>
                        <div className="flex items-center space-x-1 mt-1">
                          <Coins className="w-4 h-4 text-game-gold" />
                          <span className="text-game-gold font-gaming font-semibold">
                            {item.price.toLocaleString()}
                          </span>
                        </div>
                      </div>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="text-gray-400 hover:text-red-400 transition-colors"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Quantity Controls */}
                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() =>
                            updateQuantity(item.id, item.quantity - 1)
                          }
                          className="w-8 h-8 bg-game-border hover:bg-game-primary/20 rounded-full flex items-center justify-center text-white transition-colors"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="text-white font-gaming font-semibold w-8 text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            updateQuantity(item.id, item.quantity + 1)
                          }
                          className="w-8 h-8 bg-game-border hover:bg-game-primary/20 rounded-full flex items-center justify-center text-white transition-colors"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Coins className="w-4 h-4 text-game-gold" />
                        <span className="text-game-gold font-gaming font-semibold">
                          {(item.price * item.quantity).toLocaleString()}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          {items.length > 0 && (
            <div className="border-t border-game-border p-4 space-y-4">
              {/* Total */}
              <div className="flex items-center justify-between">
                <span className="text-lg font-gaming font-semibold text-white">
                  Total:
                </span>
                <div className="flex items-center space-x-1">
                  <Coins className="w-5 h-5 text-game-gold" />
                  <span className="text-xl font-gaming font-bold text-game-gold">
                    {getTotal().toLocaleString()}
                  </span>
                </div>
              </div>

              {/* User Balance */}
              {user && (
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-400 font-gaming">
                    Your Balance:
                  </span>
                  <div className="flex items-center space-x-1">
                    <Coins className="w-4 h-4 text-game-gold" />
                    <span className="font-gaming text-game-gold">
                      {user.goldBalance?.toLocaleString() || "0"}
                    </span>
                  </div>
                </div>
              )}

              {/* Actions */}
              <div className="space-y-2">
                {!user ? (
                  <Link
                    href="/auth"
                    onClick={() => setIsOpen(false)}
                    className="w-full game-button px-4 py-3 rounded-lg font-gaming font-semibold text-center block"
                  >
                    Login to Checkout
                  </Link>
                ) : user.goldBalance < getTotal() ? (
                  <div className="space-y-2">
                    <div className="text-center text-red-400 text-sm font-gaming">
                      Insufficient gold balance
                    </div>
                    <Link
                      href="/buy-gold"
                      onClick={() => setIsOpen(false)}
                      className="w-full bg-game-accent hover:bg-game-accent/80 text-white px-4 py-3 rounded-lg font-gaming font-semibold text-center block transition-colors flex items-center justify-center space-x-2"
                    >
                      <CreditCard className="w-5 h-5" />
                      <span>Buy More Gold</span>
                    </Link>
                  </div>
                ) : (
                  <button
                    onClick={handleCheckout}
                    disabled={processing}
                    className="w-full game-button px-4 py-3 rounded-lg font-gaming font-semibold disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                  >
                    {processing ? (
                      <div className="loading-spinner w-5 h-5"></div>
                    ) : (
                      <>
                        <ShoppingBag className="w-5 h-5" />
                        <span>Complete Purchase</span>
                      </>
                    )}
                  </button>
                )}

                <button
                  onClick={clearCart}
                  className="w-full bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-lg font-gaming transition-colors"
                >
                  Clear Cart
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
