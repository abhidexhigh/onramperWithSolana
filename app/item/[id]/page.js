"use client";

import { useState, useEffect } from "react";
import { useAuth } from "../../components/AuthProvider";
import { useCart } from "../../components/CartProvider";
import { useParams, useRouter } from "next/navigation";
import {
  Coins,
  ShoppingCart,
  Star,
  Calendar,
  User,
  Package,
  ArrowLeft,
  Share2,
} from "lucide-react";
import Link from "next/link";

export default function ItemPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const { addItem } = useCart();
  const router = useRouter();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [imageError, setImageError] = useState(false);
  const [relatedItems, setRelatedItems] = useState([]);

  useEffect(() => {
    if (id) {
      fetchItem();
    }
  }, [id]);

  const fetchItem = async () => {
    setLoading(true);
    try {
      // Since we don't have individual item API, we'll fetch all items and find the one we need
      const response = await fetch("/api/items");
      const data = await response.json();
      const foundItem = data.items?.find((item) => item.id === id);

      if (foundItem) {
        setItem(foundItem);
        fetchRelatedItems(foundItem.category, foundItem.id);
      } else {
        router.push("/marketplace");
      }
    } catch (error) {
      console.error("Error fetching item:", error);
      router.push("/marketplace");
    } finally {
      setLoading(false);
    }
  };

  const fetchRelatedItems = async (category, currentItemId) => {
    try {
      const response = await fetch(`/api/items?category=${category}&limit=4`);
      const data = await response.json();
      const related =
        data.items?.filter((item) => item.id !== currentItemId) || [];
      setRelatedItems(related.slice(0, 3));
    } catch (error) {
      console.error("Error fetching related items:", error);
    }
  };

  const getRarityColor = (rarity) => {
    switch (rarity?.toLowerCase()) {
      case "common":
        return "text-gray-400 border-gray-400 bg-gray-400/10";
      case "rare":
        return "text-blue-400 border-blue-400 bg-blue-400/10";
      case "epic":
        return "text-purple-400 border-purple-400 bg-purple-400/10";
      case "legendary":
        return "text-yellow-400 border-yellow-400 bg-yellow-400/10";
      default:
        return "text-gray-400 border-gray-400 bg-gray-400/10";
    }
  };

  const handleAddToCart = () => {
    if (user && item.sellerId !== user.id) {
      addItem(item);
    }
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: item.name,
          text: item.description,
          url: window.location.href,
        });
      } catch (error) {
        console.log("Error sharing:", error);
      }
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.href);
      alert("Link copied to clipboard!");
    }
  };

  const canPurchase = user && item && item.sellerId !== user.id;

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="loading-spinner w-12 h-12"></div>
      </div>
    );
  }

  if (!item) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Package className="w-16 h-16 text-gray-600 mx-auto mb-4" />
          <h2 className="text-2xl font-gaming font-bold text-white mb-2">
            Item Not Found
          </h2>
          <p className="text-gray-400 mb-4">
            The item you're looking for doesn't exist
          </p>
          <Link
            href="/marketplace"
            className="game-button px-6 py-3 rounded-lg font-gaming inline-block"
          >
            Browse Marketplace
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <button
          onClick={() => router.back()}
          className="flex items-center space-x-2 text-gray-400 hover:text-white mb-8 font-gaming transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left Column - Image */}
          <div className="space-y-6">
            <div className="relative">
              <img
                src={
                  imageError
                    ? "https://via.placeholder.com/600x400?text=Game+Item"
                    : item.image
                }
                alt={item.name}
                className="w-full h-96 object-cover rounded-xl"
                onError={() => setImageError(true)}
              />

              {/* Rarity Badge */}
              <div
                className={`absolute top-4 left-4 px-3 py-1 rounded-full text-sm font-gaming font-semibold border ${getRarityColor(
                  item.rarity
                )}`}
              >
                {item.rarity?.charAt(0).toUpperCase() + item.rarity?.slice(1)}
              </div>

              {/* Featured Badge */}
              {item.featured && (
                <div className="absolute top-4 right-4 bg-game-accent text-white p-2 rounded-full">
                  <Star className="w-5 h-5 fill-current" />
                </div>
              )}

              {/* Share Button */}
              <button
                onClick={handleShare}
                className="absolute bottom-4 right-4 bg-game-card/80 backdrop-blur-sm text-white p-3 rounded-full hover:bg-game-card transition-colors"
              >
                <Share2 className="w-5 h-5" />
              </button>
            </div>

            {/* Item Stats */}
            {item.stats && Object.keys(item.stats).length > 0 && (
              <div className="bg-game-card rounded-xl p-6">
                <h3 className="text-lg font-gaming font-semibold text-white mb-4">
                  Item Stats
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {Object.entries(item.stats).map(([key, value]) => (
                    <div
                      key={key}
                      className="flex justify-between items-center p-3 bg-game-bg rounded-lg"
                    >
                      <span className="text-gray-300 font-gaming capitalize">
                        {key}:
                      </span>
                      <span className="text-white font-gaming font-semibold">
                        {value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column - Details */}
          <div className="space-y-6">
            {/* Item Header */}
            <div>
              <div className="flex items-center space-x-2 mb-2">
                <h1 className="text-3xl font-gaming font-bold text-white">
                  {item.name}
                </h1>
              </div>
              <div className="flex items-center space-x-4 text-gray-400 text-sm">
                <span className="capitalize">{item.category}</span>
                <span>•</span>
                <div className="flex items-center space-x-1">
                  <Calendar className="w-4 h-4" />
                  <span>{new Date(item.createdAt).toLocaleDateString()}</span>
                </div>
              </div>
            </div>

            {/* Price */}
            <div className="bg-game-card rounded-xl p-6">
              <div className="flex items-center justify-between mb-4">
                <span className="text-gray-400 font-gaming">Price</span>
                <div className="flex items-center space-x-2">
                  <Coins className="w-6 h-6 text-game-gold" />
                  <span className="text-2xl font-gaming font-bold gold-text">
                    {item.price.toLocaleString()}
                  </span>
                </div>
              </div>

              {/* Actions */}
              <div className="space-y-3">
                {!user ? (
                  <Link
                    href="/auth"
                    className="w-full game-button px-6 py-3 rounded-lg font-gaming font-semibold text-center block"
                  >
                    Login to Purchase
                  </Link>
                ) : item.sellerId === user.id ? (
                  <div className="w-full bg-gray-600 text-gray-400 px-6 py-3 rounded-lg font-gaming font-semibold text-center">
                    This is your item
                  </div>
                ) : (
                  <button
                    onClick={handleAddToCart}
                    className="w-full game-button px-6 py-3 rounded-lg font-gaming font-semibold flex items-center justify-center space-x-2"
                  >
                    <ShoppingCart className="w-5 h-5" />
                    <span>Add to Cart</span>
                  </button>
                )}

                {user &&
                  user.goldBalance < item.price &&
                  item.sellerId !== user.id && (
                    <div className="text-center">
                      <p className="text-red-400 text-sm font-gaming mb-2">
                        Insufficient gold balance
                      </p>
                      <Link
                        href="/buy-gold"
                        className="text-game-accent hover:text-game-accent/80 font-gaming text-sm underline"
                      >
                        Buy more gold
                      </Link>
                    </div>
                  )}
              </div>
            </div>

            {/* Description */}
            <div className="bg-game-card rounded-xl p-6">
              <h3 className="text-lg font-gaming font-semibold text-white mb-4">
                Description
              </h3>
              <p className="text-gray-300 leading-relaxed">
                {item.description}
              </p>
            </div>

            {/* Seller Info */}
            <div className="bg-game-card rounded-xl p-6">
              <h3 className="text-lg font-gaming font-semibold text-white mb-4">
                Seller
              </h3>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-game-primary rounded-full flex items-center justify-center">
                  <User className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="font-gaming font-semibold text-white">
                    {item.sellerName}
                  </div>
                  <div className="text-gray-400 text-sm">Verified Seller</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Items */}
        {relatedItems.length > 0 && (
          <div className="mt-16">
            <h2 className="text-2xl font-gaming font-bold text-white mb-8">
              Related Items
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedItems.map((relatedItem) => (
                <Link key={relatedItem.id} href={`/item/${relatedItem.id}`}>
                  <div className="game-card rounded-xl overflow-hidden group cursor-pointer">
                    <img
                      src={relatedItem.image}
                      alt={relatedItem.name}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="p-4">
                      <h3 className="font-gaming font-semibold text-white mb-2 group-hover:text-game-primary transition-colors">
                        {relatedItem.name}
                      </h3>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-400 text-sm capitalize">
                          {relatedItem.category}
                        </span>
                        <div className="flex items-center space-x-1">
                          <Coins className="w-4 h-4 text-game-gold" />
                          <span className="text-game-gold font-gaming font-semibold">
                            {relatedItem.price.toLocaleString()}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
