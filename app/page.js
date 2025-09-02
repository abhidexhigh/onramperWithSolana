"use client";

import { useState, useEffect } from "react";
import { Sword, Shield, Gem, Zap, TrendingUp, Users, Star } from "lucide-react";
import Link from "next/link";
import ItemCard from "./components/ItemCard";

export default function Home() {
  const [featuredItems, setFeaturedItems] = useState([]);
  const [stats, setStats] = useState({ users: 0, items: 0, trades: 0 });

  useEffect(() => {
    fetchFeaturedItems();
    fetchStats();
  }, []);

  const fetchFeaturedItems = async () => {
    try {
      const response = await fetch("/api/items?featured=true&limit=6");
      const data = await response.json();
      setFeaturedItems(data.items || []);
    } catch (error) {
      console.error("Error fetching featured items:", error);
    }
  };

  const fetchStats = async () => {
    try {
      const response = await fetch("/api/stats");
      const data = await response.json();
      setStats(data);
    } catch (error) {
      console.error("Error fetching stats:", error);
    }
  };

  const categories = [
    { name: "Weapons", icon: Sword, color: "text-red-400", count: "1,234" },
    { name: "Armor", icon: Shield, color: "text-blue-400", count: "856" },
    { name: "Gems", icon: Gem, color: "text-purple-400", count: "2,341" },
    { name: "Consumables", icon: Zap, color: "text-yellow-400", count: "567" },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-game-primary/20 to-game-secondary/20"></div>
        <div className="relative max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-gaming font-bold mb-6 bg-gradient-to-r from-game-primary to-game-secondary bg-clip-text text-transparent animate-glow">
            Gaming Marketplace
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Trade game items with cryptocurrency. Buy, sell, and collect rare
            items using Solana blockchain and in-game gold.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/marketplace"
              className="game-button px-8 py-4 rounded-lg font-gaming font-semibold text-lg"
            >
              Explore Marketplace
            </Link>
            <Link
              href="/auth"
              className="border border-game-primary text-game-primary hover:bg-game-primary hover:text-white px-8 py-4 rounded-lg font-gaming font-semibold text-lg transition-all duration-300"
            >
              Get Started
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-game-card/30">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="flex items-center justify-center mb-4">
                <Users className="w-12 h-12 text-game-primary" />
              </div>
              <h3 className="text-3xl font-gaming font-bold gold-text mb-2">
                {stats.users.toLocaleString()}
              </h3>
              <p className="text-gray-400">Active Traders</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center mb-4">
                <Gem className="w-12 h-12 text-game-secondary" />
              </div>
              <h3 className="text-3xl font-gaming font-bold gold-text mb-2">
                {stats.items.toLocaleString()}
              </h3>
              <p className="text-gray-400">Items Listed</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center mb-4">
                <TrendingUp className="w-12 h-12 text-game-accent" />
              </div>
              <h3 className="text-3xl font-gaming font-bold gold-text mb-2">
                {stats.trades.toLocaleString()}
              </h3>
              <p className="text-gray-400">Successful Trades</p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-gaming font-bold text-center mb-12">
            Browse Categories
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category) => (
              <Link
                key={category.name}
                href={`/marketplace?category=${category.name.toLowerCase()}`}
              >
                <div className="game-card p-6 rounded-xl text-center cursor-pointer group">
                  <category.icon
                    className={`w-16 h-16 ${category.color} mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}
                  />
                  <h3 className="text-xl font-gaming font-semibold mb-2">
                    {category.name}
                  </h3>
                  <p className="text-gray-400">{category.count} items</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Items */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-game-card/20">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-4xl font-gaming font-bold">Featured Items</h2>
            <Link
              href="/marketplace"
              className="text-game-primary hover:text-game-secondary font-gaming font-semibold transition-colors"
            >
              View All →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredItems.map((item) => (
              <ItemCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-gaming font-bold text-center mb-12">
            How It Works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-game-primary rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-gaming font-bold">1</span>
              </div>
              <h3 className="text-xl font-gaming font-semibold mb-4">
                Connect Wallet
              </h3>
              <p className="text-gray-400">
                Connect your Phantom wallet and buy USDT/USDC using our
                integrated fiat gateway.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-game-secondary rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-gaming font-bold">2</span>
              </div>
              <h3 className="text-xl font-gaming font-semibold mb-4">
                Convert to Gold
              </h3>
              <p className="text-gray-400">
                Exchange your crypto for in-game gold currency at competitive
                rates.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-game-accent rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-gaming font-bold">3</span>
              </div>
              <h3 className="text-xl font-gaming font-semibold mb-4">
                Trade Items
              </h3>
              <p className="text-gray-400">
                Buy and sell game items instantly with other players using your
                gold balance.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
