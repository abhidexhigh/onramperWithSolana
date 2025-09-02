"use client";

import { useState } from "react";
import { useAuth } from "./AuthProvider";
import { useCart } from "./CartProvider";
import { Coins, Star, ShoppingCart, Eye } from "lucide-react";
import Link from "next/link";

export default function ItemCard({ item, showActions = true }) {
  const [imageError, setImageError] = useState(false);
  const { user } = useAuth();
  const { addItem } = useCart();

  const getRarityColor = (rarity) => {
    switch (rarity?.toLowerCase()) {
      case "common":
        return "text-gray-400 border-gray-400";
      case "rare":
        return "text-blue-400 border-blue-400";
      case "epic":
        return "text-purple-400 border-purple-400";
      case "legendary":
        return "text-yellow-400 border-yellow-400";
      default:
        return "text-gray-400 border-gray-400";
    }
  };

  const getRarityBg = (rarity) => {
    switch (rarity?.toLowerCase()) {
      case "common":
        return "bg-gray-400/10";
      case "rare":
        return "bg-blue-400/10";
      case "epic":
        return "bg-purple-400/10";
      case "legendary":
        return "bg-yellow-400/10";
      default:
        return "bg-gray-400/10";
    }
  };

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (user && item.sellerId !== user.id) {
      addItem(item);
    }
  };

  const canPurchase = user && item.sellerId !== user.id;

  return (
    <div className="game-card rounded-xl overflow-hidden group">
      <Link href={`/item/${item.id}`}>
        <div className="relative">
          <img
            src={
              imageError
                ? "https://via.placeholder.com/400x300?text=Game+Item"
                : item.image
            }
            alt={item.name}
            className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
            onError={() => setImageError(true)}
          />

          {/* Rarity indicator */}
          <div
            className={`absolute top-3 left-3 px-2 py-1 rounded-full text-xs font-gaming font-semibold ${getRarityColor(
              item.rarity
            )} ${getRarityBg(item.rarity)} border`}
          >
            {item.rarity?.charAt(0).toUpperCase() + item.rarity?.slice(1)}
          </div>

          {/* Featured badge */}
          {item.featured && (
            <div className="absolute top-3 right-3 bg-game-accent text-white p-1 rounded-full">
              <Star className="w-4 h-4 fill-current" />
            </div>
          )}

          {/* Price overlay */}
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
            <div className="flex items-center space-x-1">
              <Coins className="w-5 h-5 text-game-gold" />
              <span className="text-game-gold font-gaming font-bold text-lg">
                {item.price?.toLocaleString()}
              </span>
            </div>
          </div>
        </div>
      </Link>

      <div className="p-4">
        <Link href={`/item/${item.id}`}>
          <h3 className="font-gaming font-semibold text-lg mb-2 text-white group-hover:text-game-primary transition-colors line-clamp-1">
            {item.name}
          </h3>
          <p className="text-gray-400 text-sm mb-3 line-clamp-2">
            {item.description}
          </p>
        </Link>

        {/* Item stats preview */}
        {item.stats && Object.keys(item.stats).length > 0 && (
          <div className="mb-3">
            <div className="flex flex-wrap gap-1">
              {Object.entries(item.stats)
                .slice(0, 2)
                .map(([key, value]) => (
                  <span
                    key={key}
                    className="text-xs bg-game-primary/20 text-game-primary px-2 py-1 rounded font-gaming"
                  >
                    {key}: {value}
                  </span>
                ))}
            </div>
          </div>
        )}

        {/* Seller info */}
        <div className="flex items-center justify-between text-sm text-gray-500 mb-3">
          <span className="font-gaming">by {item.sellerName}</span>
          <span className="capitalize">{item.category}</span>
        </div>

        {/* Actions */}
        {showActions && (
          <div className="flex space-x-2">
            <Link
              href={`/item/${item.id}`}
              className="flex-1 bg-game-border hover:bg-game-primary/20 text-white px-3 py-2 rounded-lg font-gaming text-sm transition-colors flex items-center justify-center space-x-1"
            >
              <Eye className="w-4 h-4" />
              <span>View</span>
            </Link>

            {canPurchase && (
              <button
                onClick={handleAddToCart}
                className="flex-1 game-button px-3 py-2 rounded-lg font-gaming text-sm flex items-center justify-center space-x-1"
              >
                <ShoppingCart className="w-4 h-4" />
                <span>Add to Cart</span>
              </button>
            )}

            {!user && (
              <Link
                href="/auth"
                className="flex-1 game-button px-3 py-2 rounded-lg font-gaming text-sm flex items-center justify-center"
              >
                Login to Buy
              </Link>
            )}

            {user && item.sellerId === user.id && (
              <div className="flex-1 bg-gray-600 text-gray-400 px-3 py-2 rounded-lg font-gaming text-sm text-center">
                Your Item
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
