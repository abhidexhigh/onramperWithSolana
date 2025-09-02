"use client";

import { useState, useEffect } from "react";
import { useAuth } from "../components/AuthProvider";
import { useRouter } from "next/navigation";
import {
  Coins,
  Package,
  TrendingUp,
  ShoppingCart,
  Plus,
  Eye,
  Calendar,
  Filter,
} from "lucide-react";
import Link from "next/link";
import ItemCard from "../components/ItemCard";

export default function DashboardPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [transactions, setTransactions] = useState([]);
  const [ownedItems, setOwnedItems] = useState([]);
  const [listedItems, setListedItems] = useState([]);
  const [stats, setStats] = useState({
    totalSpent: 0,
    totalEarned: 0,
    itemsPurchased: 0,
    itemsSold: 0,
  });
  const [activeTab, setActiveTab] = useState("overview");
  const [loadingData, setLoadingData] = useState(true);

  useEffect(() => {
    if (!loading && !user) {
      router.push("/auth");
    } else if (user) {
      fetchDashboardData();
    }
  }, [user, loading, router]);

  const fetchDashboardData = async () => {
    setLoadingData(true);
    try {
      await Promise.all([
        fetchTransactions(),
        fetchOwnedItems(),
        fetchListedItems(),
      ]);
    } catch (error) {
      console.error("Error fetching dashboard data:", error);
    } finally {
      setLoadingData(false);
    }
  };

  const fetchTransactions = async () => {
    try {
      const response = await fetch("/api/user/transactions", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("authToken")}`,
        },
      });
      const data = await response.json();
      if (data.success) {
        setTransactions(data.transactions);
        calculateStats(data.transactions);
      }
    } catch (error) {
      console.error("Error fetching transactions:", error);
    }
  };

  const fetchOwnedItems = async () => {
    try {
      const response = await fetch("/api/user/owned-items", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("authToken")}`,
        },
      });
      const data = await response.json();
      if (data.success) {
        setOwnedItems(data.items);
      }
    } catch (error) {
      console.error("Error fetching owned items:", error);
    }
  };

  const fetchListedItems = async () => {
    try {
      const response = await fetch("/api/user/listed-items", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("authToken")}`,
        },
      });
      const data = await response.json();
      if (data.success) {
        setListedItems(data.items);
      }
    } catch (error) {
      console.error("Error fetching listed items:", error);
    }
  };

  const calculateStats = (transactionData) => {
    const stats = {
      totalSpent: 0,
      totalEarned: 0,
      itemsPurchased: 0,
      itemsSold: 0,
    };

    transactionData.forEach((transaction) => {
      if (transaction.type === "purchase") {
        stats.totalSpent += transaction.totalAmount;
        stats.itemsPurchased += transaction.items.reduce(
          (sum, item) => sum + item.quantity,
          0
        );
      } else if (transaction.type === "sale") {
        stats.totalEarned += transaction.totalAmount;
        stats.itemsSold += transaction.items.reduce(
          (sum, item) => sum + item.quantity,
          0
        );
      }
    });

    setStats(stats);
  };

  const getTransactionIcon = (type) => {
    switch (type) {
      case "purchase":
        return <ShoppingCart className="w-4 h-4" />;
      case "sale":
        return <TrendingUp className="w-4 h-4" />;
      case "gold_purchase":
        return <Coins className="w-4 h-4" />;
      default:
        return <Package className="w-4 h-4" />;
    }
  };

  const getTransactionColor = (type) => {
    switch (type) {
      case "purchase":
        return "text-red-400";
      case "sale":
        return "text-green-400";
      case "gold_purchase":
        return "text-game-gold";
      default:
        return "text-gray-400";
    }
  };

  if (loading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="loading-spinner w-12 h-12"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-gaming font-bold text-white mb-2">
              Welcome back, {user.username}!
            </h1>
            <p className="text-gray-400">
              Manage your items, track transactions, and grow your collection
            </p>
          </div>
          <Link
            href="/sell"
            className="game-button px-6 py-3 rounded-lg font-gaming font-semibold flex items-center space-x-2"
          >
            <Plus className="w-5 h-5" />
            <span>List Item</span>
          </Link>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="game-card p-6 text-center">
            <div className="flex items-center justify-center mb-4">
              <Coins className="w-8 h-8 text-game-gold" />
            </div>
            <div className="text-2xl font-gaming font-bold gold-text mb-1">
              {user.goldBalance?.toLocaleString() || "0"}
            </div>
            <div className="text-gray-400 text-sm font-gaming">
              Gold Balance
            </div>
          </div>

          <div className="game-card p-6 text-center">
            <div className="flex items-center justify-center mb-4">
              <ShoppingCart className="w-8 h-8 text-blue-400" />
            </div>
            <div className="text-2xl font-gaming font-bold text-white mb-1">
              {stats.itemsPurchased}
            </div>
            <div className="text-gray-400 text-sm font-gaming">
              Items Purchased
            </div>
          </div>

          <div className="game-card p-6 text-center">
            <div className="flex items-center justify-center mb-4">
              <TrendingUp className="w-8 h-8 text-green-400" />
            </div>
            <div className="text-2xl font-gaming font-bold text-white mb-1">
              {stats.itemsSold}
            </div>
            <div className="text-gray-400 text-sm font-gaming">Items Sold</div>
          </div>

          <div className="game-card p-6 text-center">
            <div className="flex items-center justify-center mb-4">
              <Package className="w-8 h-8 text-purple-400" />
            </div>
            <div className="text-2xl font-gaming font-bold text-white mb-1">
              {ownedItems.length + listedItems.length}
            </div>
            <div className="text-gray-400 text-sm font-gaming">Total Items</div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex space-x-1 bg-game-card rounded-lg p-1 mb-8">
          {[
            { id: "overview", label: "Overview", icon: Eye },
            { id: "owned", label: "Owned Items", icon: Package },
            { id: "listed", label: "Listed Items", icon: TrendingUp },
            { id: "transactions", label: "Transactions", icon: Calendar },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 flex items-center justify-center space-x-2 px-4 py-3 rounded-lg font-gaming font-semibold transition-colors ${
                activeTab === tab.id
                  ? "bg-game-primary text-white"
                  : "text-gray-400 hover:text-white hover:bg-game-primary/20"
              }`}
            >
              <tab.icon className="w-5 h-5" />
              <span className="hidden sm:block">{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {loadingData ? (
          <div className="flex justify-center items-center py-20">
            <div className="loading-spinner w-12 h-12"></div>
          </div>
        ) : (
          <div>
            {activeTab === "overview" && (
              <div className="space-y-8">
                {/* Quick Actions */}
                <div className="bg-game-card rounded-xl p-6">
                  <h3 className="text-xl font-gaming font-semibold text-white mb-6">
                    Quick Actions
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Link
                      href="/marketplace"
                      className="flex items-center space-x-3 p-4 bg-game-bg rounded-lg hover:bg-game-primary/20 transition-colors group"
                    >
                      <ShoppingCart className="w-8 h-8 text-game-primary group-hover:scale-110 transition-transform" />
                      <div>
                        <div className="font-gaming font-semibold text-white">
                          Browse Marketplace
                        </div>
                        <div className="text-gray-400 text-sm">
                          Find amazing items
                        </div>
                      </div>
                    </Link>

                    <Link
                      href="/sell"
                      className="flex items-center space-x-3 p-4 bg-game-bg rounded-lg hover:bg-game-secondary/20 transition-colors group"
                    >
                      <Plus className="w-8 h-8 text-game-secondary group-hover:scale-110 transition-transform" />
                      <div>
                        <div className="font-gaming font-semibold text-white">
                          Sell Items
                        </div>
                        <div className="text-gray-400 text-sm">
                          List your items for sale
                        </div>
                      </div>
                    </Link>

                    <Link
                      href="/buy-gold"
                      className="flex items-center space-x-3 p-4 bg-game-bg rounded-lg hover:bg-game-accent/20 transition-colors group"
                    >
                      <Coins className="w-8 h-8 text-game-accent group-hover:scale-110 transition-transform" />
                      <div>
                        <div className="font-gaming font-semibold text-white">
                          Buy Gold
                        </div>
                        <div className="text-gray-400 text-sm">
                          Purchase more gold
                        </div>
                      </div>
                    </Link>
                  </div>
                </div>

                {/* Recent Transactions */}
                <div className="bg-game-card rounded-xl p-6">
                  <h3 className="text-xl font-gaming font-semibold text-white mb-6">
                    Recent Activity
                  </h3>
                  {transactions.length === 0 ? (
                    <div className="text-center py-8 text-gray-400 font-gaming">
                      No transactions yet. Start by purchasing some items!
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {transactions.slice(0, 5).map((transaction) => (
                        <div
                          key={transaction.id}
                          className="flex items-center justify-between p-4 bg-game-bg rounded-lg"
                        >
                          <div className="flex items-center space-x-3">
                            <div
                              className={`p-2 rounded-lg bg-game-border ${getTransactionColor(
                                transaction.type
                              )}`}
                            >
                              {getTransactionIcon(transaction.type)}
                            </div>
                            <div>
                              <div className="font-gaming font-semibold text-white">
                                {transaction.description ||
                                  `${transaction.type} transaction`}
                              </div>
                              <div className="text-gray-400 text-sm">
                                {new Date(
                                  transaction.createdAt
                                ).toLocaleDateString()}
                              </div>
                            </div>
                          </div>
                          <div
                            className={`font-gaming font-semibold ${getTransactionColor(
                              transaction.type
                            )}`}
                          >
                            {transaction.type === "purchase" ? "-" : "+"}
                            {transaction.goldAmount
                              ? `${transaction.goldAmount.toLocaleString()} gold`
                              : `${transaction.totalAmount.toLocaleString()} gold`}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {activeTab === "owned" && (
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-gaming font-semibold text-white">
                    Owned Items
                  </h3>
                  <div className="text-gray-400 font-gaming">
                    {ownedItems.length} items
                  </div>
                </div>
                {ownedItems.length === 0 ? (
                  <div className="text-center py-20">
                    <Package className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                    <div className="text-gray-400 font-gaming mb-4">
                      No items owned yet
                    </div>
                    <Link
                      href="/marketplace"
                      className="game-button px-6 py-3 rounded-lg font-gaming inline-block"
                    >
                      Browse Marketplace
                    </Link>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {ownedItems.map((item) => (
                      <ItemCard key={item.id} item={item} showActions={false} />
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === "listed" && (
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-gaming font-semibold text-white">
                    Listed Items
                  </h3>
                  <div className="text-gray-400 font-gaming">
                    {listedItems.length} items
                  </div>
                </div>
                {listedItems.length === 0 ? (
                  <div className="text-center py-20">
                    <TrendingUp className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                    <div className="text-gray-400 font-gaming mb-4">
                      No items listed for sale
                    </div>
                    <Link
                      href="/sell"
                      className="game-button px-6 py-3 rounded-lg font-gaming inline-block"
                    >
                      List an Item
                    </Link>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {listedItems.map((item) => (
                      <ItemCard key={item.id} item={item} showActions={false} />
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === "transactions" && (
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-gaming font-semibold text-white">
                    Transaction History
                  </h3>
                  <div className="text-gray-400 font-gaming">
                    {transactions.length} transactions
                  </div>
                </div>
                {transactions.length === 0 ? (
                  <div className="text-center py-20">
                    <Calendar className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                    <div className="text-gray-400 font-gaming">
                      No transactions yet
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {transactions.map((transaction) => (
                      <div
                        key={transaction.id}
                        className="bg-game-card rounded-lg p-6"
                      >
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center space-x-3">
                            <div
                              className={`p-2 rounded-lg bg-game-border ${getTransactionColor(
                                transaction.type
                              )}`}
                            >
                              {getTransactionIcon(transaction.type)}
                            </div>
                            <div>
                              <div className="font-gaming font-semibold text-white capitalize">
                                {transaction.type.replace("_", " ")}
                              </div>
                              <div className="text-gray-400 text-sm">
                                {new Date(
                                  transaction.createdAt
                                ).toLocaleString()}
                              </div>
                            </div>
                          </div>
                          <div
                            className={`font-gaming font-semibold ${getTransactionColor(
                              transaction.type
                            )}`}
                          >
                            {transaction.type === "purchase" ? "-" : "+"}
                            {transaction.goldAmount
                              ? `${transaction.goldAmount.toLocaleString()} gold`
                              : `${transaction.totalAmount.toLocaleString()} gold`}
                          </div>
                        </div>

                        {transaction.items && transaction.items.length > 0 && (
                          <div className="border-t border-game-border pt-4">
                            <div className="text-sm font-gaming text-gray-400 mb-2">
                              Items:
                            </div>
                            <div className="space-y-2">
                              {transaction.items.map((item, index) => (
                                <div
                                  key={index}
                                  className="flex items-center justify-between text-sm"
                                >
                                  <span className="text-white">
                                    {item.name} x{item.quantity}
                                  </span>
                                  <span className="text-game-gold">
                                    {(
                                      item.price * item.quantity
                                    ).toLocaleString()}{" "}
                                    gold
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
