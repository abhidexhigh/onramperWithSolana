"use client";

import { useState, useEffect } from "react";
import { Search, Filter, SlidersHorizontal, X } from "lucide-react";
import ItemCard from "../components/ItemCard";

export default function MarketplacePage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedRarity, setSelectedRarity] = useState("all");
  const [priceRange, setPriceRange] = useState({ min: "", max: "" });
  const [showFilters, setShowFilters] = useState(false);
  const [totalItems, setTotalItems] = useState(0);

  const categories = [
    { value: "all", label: "All Categories" },
    { value: "weapons", label: "Weapons" },
    { value: "armor", label: "Armor" },
    { value: "gems", label: "Gems" },
    { value: "consumables", label: "Consumables" },
  ];

  const rarities = [
    { value: "all", label: "All Rarities" },
    { value: "common", label: "Common" },
    { value: "rare", label: "Rare" },
    { value: "epic", label: "Epic" },
    { value: "legendary", label: "Legendary" },
  ];

  useEffect(() => {
    fetchItems();
  }, [searchTerm, selectedCategory, selectedRarity, priceRange]);

  const fetchItems = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (searchTerm) params.append("search", searchTerm);
      if (selectedCategory !== "all")
        params.append("category", selectedCategory);
      if (selectedRarity !== "all") params.append("rarity", selectedRarity);
      if (priceRange.min) params.append("minPrice", priceRange.min);
      if (priceRange.max) params.append("maxPrice", priceRange.max);

      const response = await fetch(`/api/items?${params.toString()}`);
      const data = await response.json();
      setItems(data.items || []);
      setTotalItems(data.total || 0);
    } catch (error) {
      console.error("Error fetching items:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  const clearFilters = () => {
    setSearchTerm("");
    setSelectedCategory("all");
    setSelectedRarity("all");
    setPriceRange({ min: "", max: "" });
  };

  const hasActiveFilters =
    searchTerm ||
    selectedCategory !== "all" ||
    selectedRarity !== "all" ||
    priceRange.min ||
    priceRange.max;

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-gaming font-bold text-white mb-4">
            Gaming Marketplace
          </h1>
          <p className="text-gray-400 text-lg">
            Discover and trade amazing game items with other players
          </p>
        </div>

        {/* Search and Filters */}
        <div className="mb-8 space-y-4">
          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search items..."
              value={searchTerm}
              onChange={handleSearchChange}
              className="w-full pl-10 pr-4 py-3 bg-game-card border border-game-border rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-game-primary font-gaming"
            />
          </div>

          {/* Filter Toggle Button */}
          <div className="flex items-center justify-between">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center space-x-2 px-4 py-2 bg-game-card border border-game-border rounded-lg text-white hover:bg-game-primary/20 transition-colors font-gaming"
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span>Filters</span>
              {hasActiveFilters && (
                <span className="bg-game-accent text-white text-xs px-2 py-1 rounded-full">
                  Active
                </span>
              )}
            </button>

            <div className="text-gray-400 font-gaming">
              {totalItems} items found
            </div>
          </div>

          {/* Filters Panel */}
          {showFilters && (
            <div className="bg-game-card border border-game-border rounded-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-gaming font-semibold text-white">
                  Filters
                </h3>
                <button
                  onClick={() => setShowFilters(false)}
                  className="text-gray-400 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {/* Category Filter */}
                <div>
                  <label className="block text-sm font-gaming text-gray-300 mb-2">
                    Category
                  </label>
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="w-full px-3 py-2 bg-game-bg border border-game-border rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-game-primary font-gaming"
                  >
                    {categories.map((category) => (
                      <option key={category.value} value={category.value}>
                        {category.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Rarity Filter */}
                <div>
                  <label className="block text-sm font-gaming text-gray-300 mb-2">
                    Rarity
                  </label>
                  <select
                    value={selectedRarity}
                    onChange={(e) => setSelectedRarity(e.target.value)}
                    className="w-full px-3 py-2 bg-game-bg border border-game-border rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-game-primary font-gaming"
                  >
                    {rarities.map((rarity) => (
                      <option key={rarity.value} value={rarity.value}>
                        {rarity.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Min Price */}
                <div>
                  <label className="block text-sm font-gaming text-gray-300 mb-2">
                    Min Price
                  </label>
                  <input
                    type="number"
                    placeholder="0"
                    value={priceRange.min}
                    onChange={(e) =>
                      setPriceRange({ ...priceRange, min: e.target.value })
                    }
                    className="w-full px-3 py-2 bg-game-bg border border-game-border rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-game-primary font-gaming"
                  />
                </div>

                {/* Max Price */}
                <div>
                  <label className="block text-sm font-gaming text-gray-300 mb-2">
                    Max Price
                  </label>
                  <input
                    type="number"
                    placeholder="∞"
                    value={priceRange.max}
                    onChange={(e) =>
                      setPriceRange({ ...priceRange, max: e.target.value })
                    }
                    className="w-full px-3 py-2 bg-game-bg border border-game-border rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-game-primary font-gaming"
                  />
                </div>
              </div>

              {hasActiveFilters && (
                <div className="mt-4 pt-4 border-t border-game-border">
                  <button
                    onClick={clearFilters}
                    className="px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg font-gaming transition-colors"
                  >
                    Clear All Filters
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Items Grid */}
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="loading-spinner w-12 h-12"></div>
          </div>
        ) : items.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {items.map((item) => (
              <ItemCard key={item.id} item={item} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="text-gray-400 text-lg font-gaming mb-4">
              No items found matching your criteria
            </div>
            <button
              onClick={clearFilters}
              className="game-button px-6 py-3 rounded-lg font-gaming"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
