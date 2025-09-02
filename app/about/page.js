"use client";

import { Shield, Zap, Users, TrendingUp, Coins, Wallet } from "lucide-react";

export default function AboutPage() {
  const features = [
    {
      icon: Shield,
      title: "Secure Trading",
      description:
        "All transactions are secured with blockchain technology and smart contracts for maximum safety.",
    },
    {
      icon: Zap,
      title: "Instant Transactions",
      description:
        "Buy and sell game items instantly with our optimized trading system and real-time updates.",
    },
    {
      icon: Users,
      title: "Global Community",
      description:
        "Connect with players worldwide and access the largest marketplace for game items.",
    },
    {
      icon: TrendingUp,
      title: "Fair Pricing",
      description:
        "Market-driven prices ensure fair value for both buyers and sellers in every transaction.",
    },
    {
      icon: Coins,
      title: "Gold Currency",
      description:
        "Use our stable in-game gold currency for seamless trading without price volatility.",
    },
    {
      icon: Wallet,
      title: "Crypto Integration",
      description:
        "Seamlessly convert between fiat, cryptocurrency, and in-game gold using Phantom wallet.",
    },
  ];

  const stats = [
    { label: "Active Traders", value: "50,000+" },
    { label: "Items Traded", value: "1M+" },
    { label: "Total Volume", value: "$10M+" },
    { label: "Countries", value: "150+" },
  ];

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-gaming font-bold text-white mb-6">
            About Gaming Marketplace
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
            The world's premier platform for trading game items using
            cryptocurrency. Built by gamers, for gamers, with security and
            fairness at our core.
          </p>
        </div>

        {/* Mission Section */}
        <div className="bg-game-card rounded-2xl p-8 md:p-12 mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-gaming font-bold text-white mb-6">
                Our Mission
              </h2>
              <p className="text-gray-300 text-lg leading-relaxed mb-6">
                To create the most trusted and efficient marketplace for game
                item trading, empowering players to monetize their gaming
                achievements while providing secure, instant transactions
                through blockchain technology.
              </p>
              <p className="text-gray-300 text-lg leading-relaxed">
                We believe that players should have true ownership of their
                digital assets and the freedom to trade them safely with others
                around the world.
              </p>
            </div>
            <div className="bg-game-bg rounded-xl p-8">
              <div className="grid grid-cols-2 gap-6">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="text-2xl font-gaming font-bold gold-text mb-2">
                      {stat.value}
                    </div>
                    <div className="text-gray-400 text-sm font-gaming">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-gaming font-bold text-white text-center mb-12">
            Why Choose Gaming Marketplace?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="game-card p-6 text-center">
                <div className="w-16 h-16 bg-game-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="w-8 h-8 text-game-primary" />
                </div>
                <h3 className="text-xl font-gaming font-semibold text-white mb-4">
                  {feature.title}
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* How It Works Section */}
        <div className="bg-game-card rounded-2xl p-8 md:p-12 mb-16">
          <h2 className="text-3xl font-gaming font-bold text-white text-center mb-12">
            How It Works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-game-primary rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-gaming font-bold text-white">
                  1
                </span>
              </div>
              <h3 className="text-xl font-gaming font-semibold text-white mb-4">
                Connect & Fund
              </h3>
              <p className="text-gray-400">
                Connect your Phantom wallet and purchase USDC/USDT using our
                integrated Onramper widget. Your crypto is automatically
                converted to in-game gold.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-game-secondary rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-gaming font-bold text-white">
                  2
                </span>
              </div>
              <h3 className="text-xl font-gaming font-semibold text-white mb-4">
                Browse & Trade
              </h3>
              <p className="text-gray-400">
                Explore thousands of game items from verified sellers. Use
                advanced filters to find exactly what you need and make secure
                purchases with your gold balance.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-game-accent rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-gaming font-bold text-white">
                  3
                </span>
              </div>
              <h3 className="text-xl font-gaming font-semibold text-white mb-4">
                Sell & Earn
              </h3>
              <p className="text-gray-400">
                List your own items for sale and earn gold from other players.
                Convert your earnings back to crypto or use them to purchase
                more items.
              </p>
            </div>
          </div>
        </div>

        {/* Security Section */}
        <div className="text-center mb-16">
          <h2 className="text-3xl font-gaming font-bold text-white mb-8">
            Built with Security in Mind
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-game-card rounded-xl p-6">
              <Shield className="w-12 h-12 text-game-primary mx-auto mb-4" />
              <h3 className="text-lg font-gaming font-semibold text-white mb-3">
                Blockchain Security
              </h3>
              <p className="text-gray-400">
                All transactions are secured by Solana blockchain technology,
                ensuring transparency and immutability.
              </p>
            </div>
            <div className="bg-game-card rounded-xl p-6">
              <Users className="w-12 h-12 text-game-secondary mx-auto mb-4" />
              <h3 className="text-lg font-gaming font-semibold text-white mb-3">
                Verified Sellers
              </h3>
              <p className="text-gray-400">
                All sellers go through our verification process to ensure safe
                and reliable trading experiences.
              </p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-game-primary/20 to-game-secondary/20 rounded-2xl p-8 md:p-12 text-center">
          <h2 className="text-3xl font-gaming font-bold text-white mb-6">
            Ready to Start Trading?
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Join thousands of players who are already trading their game items
            safely and efficiently on our platform.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/auth"
              className="game-button px-8 py-4 rounded-lg font-gaming font-semibold text-lg"
            >
              Create Account
            </a>
            <a
              href="/marketplace"
              className="border border-game-primary text-game-primary hover:bg-game-primary hover:text-white px-8 py-4 rounded-lg font-gaming font-semibold text-lg transition-all duration-300"
            >
              Browse Marketplace
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
