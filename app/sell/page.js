"use client";

import { useState, useEffect } from "react";
import { useAuth } from "../components/AuthProvider";
import { useRouter } from "next/navigation";
import { Upload, X, Coins, Package, Star, AlertCircle } from "lucide-react";

export default function SellPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    category: "weapons",
    rarity: "common",
    price: "",
    image: "",
    stats: {
      stat1Key: "",
      stat1Value: "",
      stat2Key: "",
      stat2Value: "",
      stat3Key: "",
      stat3Value: "",
    },
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const categories = [
    { value: "weapons", label: "Weapons" },
    { value: "armor", label: "Armor" },
    { value: "gems", label: "Gems" },
    { value: "consumables", label: "Consumables" },
  ];

  const rarities = [
    { value: "common", label: "Common", color: "text-gray-400" },
    { value: "rare", label: "Rare", color: "text-blue-400" },
    { value: "epic", label: "Epic", color: "text-purple-400" },
    { value: "legendary", label: "Legendary", color: "text-yellow-400" },
  ];

  useEffect(() => {
    if (!loading && !user) {
      router.push("/auth");
    }
  }, [user, loading, router]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    if (name.startsWith("stat")) {
      setFormData((prev) => ({
        ...prev,
        stats: {
          ...prev.stats,
          [name]: value,
        },
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      // Validate required fields
      if (!formData.name || !formData.description || !formData.price) {
        setError("Please fill in all required fields");
        setSubmitting(false);
        return;
      }

      if (parseFloat(formData.price) <= 0) {
        setError("Price must be greater than 0");
        setSubmitting(false);
        return;
      }

      // Build stats object
      const stats = {};
      if (formData.stats.stat1Key && formData.stats.stat1Value) {
        stats[formData.stats.stat1Key] = formData.stats.stat1Value;
      }
      if (formData.stats.stat2Key && formData.stats.stat2Value) {
        stats[formData.stats.stat2Key] = formData.stats.stat2Value;
      }
      if (formData.stats.stat3Key && formData.stats.stat3Value) {
        stats[formData.stats.stat3Key] = formData.stats.stat3Value;
      }

      const itemData = {
        name: formData.name,
        description: formData.description,
        category: formData.category,
        rarity: formData.rarity,
        price: parseFloat(formData.price),
        image:
          formData.image ||
          "https://via.placeholder.com/400x300?text=Game+Item",
        stats,
      };

      const response = await fetch("/api/items", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("authToken")}`,
        },
        body: JSON.stringify(itemData),
      });

      const data = await response.json();

      if (data.success) {
        setSuccess(true);
        // Reset form
        setFormData({
          name: "",
          description: "",
          category: "weapons",
          rarity: "common",
          price: "",
          image: "",
          stats: {
            stat1Key: "",
            stat1Value: "",
            stat2Key: "",
            stat2Value: "",
            stat3Key: "",
            stat3Value: "",
          },
        });

        // Redirect to dashboard after a short delay
        setTimeout(() => {
          router.push("/dashboard");
        }, 2000);
      } else {
        setError(data.error || "Failed to list item");
      }
    } catch (err) {
      setError("Network error occurred");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="loading-spinner w-12 h-12"></div>
      </div>
    );
  }

  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <Package className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-2xl font-gaming font-bold text-white mb-2">
            Item Listed Successfully!
          </h2>
          <p className="text-gray-400 mb-4">
            Your item is now available in the marketplace
          </p>
          <div className="text-sm text-gray-500">
            Redirecting to dashboard...
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-gaming font-bold text-white mb-4">
            List Your Item
          </h1>
          <p className="text-gray-400 text-lg">
            Share your amazing game items with other players and earn gold
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="bg-game-card rounded-xl p-8">
          {error && (
            <div className="bg-red-500/10 border border-red-500 text-red-400 px-4 py-3 rounded-lg mb-6 flex items-center space-x-2">
              <AlertCircle className="w-5 h-5" />
              <span className="font-gaming">{error}</span>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Left Column */}
            <div className="space-y-6">
              {/* Item Name */}
              <div>
                <label className="block text-sm font-gaming text-gray-300 mb-2">
                  Item Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 bg-game-bg border border-game-border rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-game-primary font-gaming"
                  placeholder="Epic Dragon Sword"
                />
              </div>

              {/* Category */}
              <div>
                <label className="block text-sm font-gaming text-gray-300 mb-2">
                  Category
                </label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-game-bg border border-game-border rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-game-primary font-gaming"
                >
                  {categories.map((category) => (
                    <option key={category.value} value={category.value}>
                      {category.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Rarity */}
              <div>
                <label className="block text-sm font-gaming text-gray-300 mb-2">
                  Rarity
                </label>
                <select
                  name="rarity"
                  value={formData.rarity}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-game-bg border border-game-border rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-game-primary font-gaming"
                >
                  {rarities.map((rarity) => (
                    <option key={rarity.value} value={rarity.value}>
                      {rarity.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Price */}
              <div>
                <label className="block text-sm font-gaming text-gray-300 mb-2">
                  Price (Gold) *
                </label>
                <div className="relative">
                  <Coins className="absolute left-3 top-1/2 transform -translate-y-1/2 text-game-gold w-5 h-5" />
                  <input
                    type="number"
                    name="price"
                    value={formData.price}
                    onChange={handleInputChange}
                    required
                    min="1"
                    className="w-full pl-10 pr-4 py-3 bg-game-bg border border-game-border rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-game-primary font-gaming"
                    placeholder="1000"
                  />
                </div>
              </div>

              {/* Image URL */}
              <div>
                <label className="block text-sm font-gaming text-gray-300 mb-2">
                  Image URL (optional)
                </label>
                <input
                  type="url"
                  name="image"
                  value={formData.image}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-game-bg border border-game-border rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-game-primary font-gaming"
                  placeholder="https://example.com/item-image.jpg"
                />
              </div>
            </div>

            {/* Right Column */}
            <div className="space-y-6">
              {/* Description */}
              <div>
                <label className="block text-sm font-gaming text-gray-300 mb-2">
                  Description *
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  required
                  rows={4}
                  className="w-full px-4 py-3 bg-game-bg border border-game-border rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-game-primary font-gaming resize-none"
                  placeholder="Describe your item's abilities, lore, and special features..."
                />
              </div>

              {/* Item Stats */}
              <div>
                <label className="block text-sm font-gaming text-gray-300 mb-2">
                  Item Stats (optional)
                </label>
                <div className="space-y-3">
                  {[1, 2, 3].map((num) => (
                    <div key={num} className="grid grid-cols-2 gap-2">
                      <input
                        type="text"
                        name={`stat${num}Key`}
                        value={formData.stats[`stat${num}Key`]}
                        onChange={handleInputChange}
                        className="px-3 py-2 bg-game-bg border border-game-border rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-game-primary font-gaming text-sm"
                        placeholder={`Stat ${num} name`}
                      />
                      <input
                        type="text"
                        name={`stat${num}Value`}
                        value={formData.stats[`stat${num}Value`]}
                        onChange={handleInputChange}
                        className="px-3 py-2 bg-game-bg border border-game-border rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-game-primary font-gaming text-sm"
                        placeholder="Value"
                      />
                    </div>
                  ))}
                </div>
                <p className="text-xs text-gray-500 mt-2">
                  Example: Damage → 150, Durability → 100, Special → Fire damage
                  +50
                </p>
              </div>

              {/* Preview */}
              {formData.name && (
                <div className="bg-game-bg rounded-lg p-4 border border-game-border">
                  <h4 className="text-sm font-gaming text-gray-300 mb-3">
                    Preview
                  </h4>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <span className="font-gaming font-semibold text-white">
                        {formData.name}
                      </span>
                      <span
                        className={`text-xs px-2 py-1 rounded ${
                          rarities.find((r) => r.value === formData.rarity)
                            ?.color
                        } bg-current bg-opacity-10`}
                      >
                        {
                          rarities.find((r) => r.value === formData.rarity)
                            ?.label
                        }
                      </span>
                    </div>
                    <div className="text-sm text-gray-400 capitalize">
                      {formData.category}
                    </div>
                    {formData.price && (
                      <div className="flex items-center space-x-1">
                        <Coins className="w-4 h-4 text-game-gold" />
                        <span className="text-game-gold font-gaming font-semibold">
                          {parseFloat(formData.price || 0).toLocaleString()}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Submit Button */}
          <div className="mt-8 flex justify-end space-x-4">
            <button
              type="button"
              onClick={() => router.push("/dashboard")}
              className="px-6 py-3 bg-gray-600 hover:bg-gray-700 text-white rounded-lg font-gaming font-semibold transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="game-button px-6 py-3 rounded-lg font-gaming font-semibold disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
            >
              {submitting ? (
                <div className="loading-spinner w-5 h-5"></div>
              ) : (
                <>
                  <Package className="w-5 h-5" />
                  <span>List Item</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
