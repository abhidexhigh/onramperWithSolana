"use client";

import { useState, useEffect } from "react";
import { useAuth } from "../components/AuthProvider";
import { useWallet } from "@solana/wallet-adapter-react";
import { WalletMultiButton } from "@solana/wallet-adapter-react-ui";
import {
  Coins,
  CreditCard,
  Zap,
  Shield,
  TrendingUp,
  ArrowRight,
  X,
} from "lucide-react";
import { useRouter } from "next/navigation";

export default function BuyGoldPage() {
  const { user, updateUser } = useAuth();
  const { connected, publicKey } = useWallet();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [showOnramper, setShowOnramper] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState(null);

  const goldPackages = [
    {
      id: "starter",
      name: "Starter Pack",
      gold: 1000,
      price: 10,
      popular: false,
      bonus: 0,
    },
    {
      id: "adventurer",
      name: "Adventurer Pack",
      gold: 2500,
      price: 25,
      popular: true,
      bonus: 500,
    },
    {
      id: "hero",
      name: "Hero Pack",
      gold: 5500,
      price: 50,
      popular: false,
      bonus: 1500,
    },
    {
      id: "legend",
      name: "Legend Pack",
      gold: 12000,
      price: 100,
      popular: false,
      bonus: 4000,
    },
  ];

  useEffect(() => {
    if (!user) {
      router.push("/auth");
    }
  }, [user, router]);

  // Handle successful crypto purchase redirect
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const success = urlParams.get("success");
    const goldAmount = urlParams.get("gold");

    if (success === "true" && goldAmount && user) {
      // Auto-convert the purchased crypto to gold
      const convertToGold = async () => {
        try {
          const response = await fetch("/api/convert-crypto-to-gold", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${localStorage.getItem("authToken")}`,
            },
            body: JSON.stringify({
              goldAmount: parseInt(goldAmount),
              usdAmount: parseInt(goldAmount) / 100, // Assuming 1 USD = 100 Gold
              cryptoType: "USDC",
            }),
          });

          const data = await response.json();

          if (data.success) {
            updateUser({ ...user, goldBalance: data.newBalance });
            alert(
              `Successfully purchased ${parseInt(
                goldAmount
              ).toLocaleString()} gold!`
            );
            // Clean up URL params
            router.replace("/buy-gold");
          }
        } catch (error) {
          console.error("Auto-conversion error:", error);
        }
      };

      convertToGold();
    }
  }, [user, router, updateUser]);

  const openOnramperWidget = (goldAmount, usdAmount) => {
    if (!connected || !publicKey) {
      alert("Please connect your Phantom wallet first");
      return;
    }

    const onramperUrl = `https://widget.onramper.com?apiKey=pk_test_01K3WK321KDXG811P7FTM529J1&defaultCrypto=USDC&defaultFiat=USD&defaultAmount=${usdAmount}&wallets=USDC:${publicKey.toString()}&onlyCryptos=USDC,USDT&redirectURL=${encodeURIComponent(
      `${
        typeof window !== "undefined" ? window.location.origin : ""
      }/buy-gold?success=true&gold=${goldAmount}`
    )}`;

    console.log("Opening Onramper widget with:", {
      goldAmount,
      usdAmount,
      publicKey: publicKey.toString(),
    });
    console.log("Onramper URL:", onramperUrl);

    setSelectedPackage({ goldAmount, usdAmount });
    setShowOnramper(true);
  };

  const closeOnramperWidget = () => {
    setShowOnramper(false);
    setSelectedPackage(null);
    // Refresh user data to check for balance updates
    window.location.reload();
  };

  const simulateCryptoPurchase = async (goldAmount, usdAmount) => {
    if (!user) return;

    setLoading(true);

    try {
      // Simulate crypto-to-gold conversion
      const response = await fetch("/api/convert-crypto-to-gold", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("authToken")}`,
        },
        body: JSON.stringify({
          goldAmount,
          usdAmount,
          cryptoType: "USDC", // Simulated
        }),
      });

      const data = await response.json();

      if (data.success) {
        // Update user balance in context
        updateUser({ ...user, goldBalance: data.newBalance });
        alert(`Successfully purchased ${goldAmount.toLocaleString()} gold!`);
        router.push("/dashboard");
      } else {
        alert(data.error || "Purchase failed");
      }
    } catch (error) {
      console.error("Purchase error:", error);
      alert("Purchase failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-gaming font-bold text-white mb-4">
            Buy Gold
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Purchase in-game gold using cryptocurrency. Connect your Phantom
            wallet and buy USDC/USDT, then convert to gold instantly.
          </p>
        </div>

        {/* Current Balance */}
        <div className="bg-game-card rounded-xl p-6 mb-8 text-center">
          <div className="flex items-center justify-center space-x-2 mb-2">
            <Coins className="w-8 h-8 text-game-gold" />
            <span className="text-3xl font-gaming font-bold gold-text">
              {user.goldBalance?.toLocaleString() || "0"}
            </span>
          </div>
          <p className="text-gray-400 font-gaming">Current Gold Balance</p>
        </div>

        {/* Wallet Connection */}
        {!connected && (
          <div className="bg-game-card rounded-xl p-6 mb-8 text-center">
            <Shield className="w-12 h-12 text-game-primary mx-auto mb-4" />
            <h3 className="text-xl font-gaming font-semibold text-white mb-4">
              Connect Your Phantom Wallet
            </h3>
            <p className="text-gray-400 mb-6">
              Connect your Solana wallet to purchase crypto and convert to gold
            </p>
            <WalletMultiButton className="!bg-game-primary !font-gaming" />
          </div>
        )}

        {/* How It Works */}
        <div className="bg-game-card rounded-xl p-6 mb-8">
          <h3 className="text-xl font-gaming font-semibold text-white mb-6 text-center">
            How It Works
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-12 h-12 bg-game-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <CreditCard className="w-6 h-6 text-white" />
              </div>
              <h4 className="font-gaming font-semibold text-white mb-2">
                1. Buy Crypto
              </h4>
              <p className="text-gray-400 text-sm">
                Use our integrated Onramper widget to buy USDC/USDT with your
                credit card or bank transfer
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-game-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                <ArrowRight className="w-6 h-6 text-white" />
              </div>
              <h4 className="font-gaming font-semibold text-white mb-2">
                2. Auto Convert
              </h4>
              <p className="text-gray-400 text-sm">
                Your crypto is automatically converted to in-game gold at the
                current exchange rate
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-game-accent rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <h4 className="font-gaming font-semibold text-white mb-2">
                3. Start Trading
              </h4>
              <p className="text-gray-400 text-sm">
                Use your gold to buy amazing game items from other players
                instantly
              </p>
            </div>
          </div>
        </div>

        {/* Gold Packages */}
        <div className="mb-8">
          <h3 className="text-2xl font-gaming font-semibold text-white mb-6 text-center">
            Choose Your Gold Package
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {goldPackages.map((pkg) => (
              <div
                key={pkg.id}
                className={`game-card rounded-xl p-6 text-center relative ${
                  pkg.popular ? "ring-2 ring-game-accent" : ""
                }`}
              >
                {pkg.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span className="bg-game-accent text-white px-3 py-1 rounded-full text-xs font-gaming font-semibold">
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="mb-4">
                  <Coins className="w-12 h-12 text-game-gold mx-auto mb-2" />
                  <h4 className="text-lg font-gaming font-semibold text-white">
                    {pkg.name}
                  </h4>
                </div>

                <div className="mb-4">
                  <div className="text-3xl font-gaming font-bold gold-text mb-1">
                    {pkg.gold.toLocaleString()}
                  </div>
                  {pkg.bonus > 0 && (
                    <div className="text-sm text-game-accent font-gaming">
                      +{pkg.bonus.toLocaleString()} bonus gold
                    </div>
                  )}
                  <div className="text-gray-400 text-sm">
                    Total: {(pkg.gold + pkg.bonus).toLocaleString()} gold
                  </div>
                </div>

                <div className="mb-6">
                  <div className="text-2xl font-gaming font-bold text-white mb-1">
                    ${pkg.price}
                  </div>
                  <div className="text-gray-400 text-sm">
                    ${((pkg.price / (pkg.gold + pkg.bonus)) * 1000).toFixed(2)}{" "}
                    per 1K gold
                  </div>
                </div>

                <div className="space-y-2">
                  {connected ? (
                    <>
                      <button
                        onClick={() =>
                          openOnramperWidget(pkg.gold + pkg.bonus, pkg.price)
                        }
                        className="w-full game-button px-4 py-3 rounded-lg font-gaming font-semibold flex items-center justify-center space-x-2"
                      >
                        <CreditCard className="w-4 h-4" />
                        <span>Buy with Crypto</span>
                      </button>

                      {/* Demo button for testing */}
                      <button
                        onClick={() =>
                          simulateCryptoPurchase(
                            pkg.gold + pkg.bonus,
                            pkg.price
                          )
                        }
                        disabled={loading}
                        className="w-full bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-gaming text-sm transition-colors disabled:opacity-50"
                      >
                        Demo Purchase
                      </button>
                    </>
                  ) : (
                    <button
                      disabled
                      className="w-full bg-gray-600 text-gray-400 px-4 py-3 rounded-lg font-gaming font-semibold cursor-not-allowed"
                    >
                      Connect Wallet First
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Exchange Rate Info */}
        <div className="bg-game-card rounded-xl p-6 text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <TrendingUp className="w-6 h-6 text-game-primary" />
            <h3 className="text-lg font-gaming font-semibold text-white">
              Current Exchange Rate
            </h3>
          </div>
          <div className="text-2xl font-gaming font-bold text-game-gold mb-2">
            1 USD = 100 Gold
          </div>
          <p className="text-gray-400 text-sm">
            Exchange rates are updated in real-time and include all fees
          </p>
        </div>
      </div>

      {/* Onramper Widget Modal */}
      {showOnramper && selectedPackage && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" />

          {/* Widget Container */}
          <div className="absolute inset-4 bg-white rounded-xl shadow-2xl flex flex-col">
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b bg-gray-50 rounded-t-xl">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">
                  Purchase Crypto
                </h3>
                <p className="text-sm text-gray-600">
                  Buy crypto to get{" "}
                  {selectedPackage.goldAmount.toLocaleString()} gold
                </p>
              </div>
              <button
                onClick={closeOnramperWidget}
                className="p-2 hover:bg-gray-200 rounded-full transition-colors"
              >
                <X className="w-5 h-5 text-gray-600" />
              </button>
            </div>

            {/* Widget Frame */}
            <div className="flex-1 relative">
              <div className="w-full h-full flex flex-col">
                {/* Primary Widget */}
                <iframe
                  src={`https://widget.onramper.com?apiKey=pk_test_01K3WK321KDXG811P7FTM529J1&defaultCrypto=USDC&defaultFiat=USD&defaultAmount=${
                    selectedPackage.usdAmount
                  }&wallets=USDC:${
                    publicKey?.toString() || ""
                  }&onlyCryptos=USDC,USDT&redirectURL=${encodeURIComponent(
                    `${
                      typeof window !== "undefined"
                        ? window.location.origin
                        : ""
                    }/buy-gold?success=true&gold=${selectedPackage.goldAmount}`
                  )}`}
                  className="w-full flex-1 border-0 rounded-b-xl"
                  title="Onramper Widget"
                  allow="camera; microphone; payment; clipboard-read; clipboard-write"
                  sandbox="allow-scripts allow-same-origin allow-popups allow-forms allow-modals allow-orientation-lock allow-pointer-lock allow-presentation allow-top-navigation allow-top-navigation-by-user-activation"
                  onLoad={() => {
                    console.log("Onramper iframe loaded successfully");
                  }}
                  onError={(e) => {
                    console.error("Iframe error:", e);
                  }}
                />

                {/* Fallback Option */}
                <div className="p-4 bg-gray-50 border-t">
                  <p className="text-sm text-gray-600 mb-3">
                    Having trouble with the widget? You can also purchase crypto
                    directly:
                  </p>
                  <div className="flex gap-2">
                    <a
                      href={`https://widget.onramper.com?apiKey=pk_test_01K3WK321KDXG811P7FTM529J1&defaultCrypto=USDC&defaultFiat=USD&defaultAmount=${
                        selectedPackage.usdAmount
                      }&wallets=USDC:${
                        publicKey?.toString() || ""
                      }&onlyCryptos=USDC,USDT&redirectURL=${encodeURIComponent(
                        `${
                          typeof window !== "undefined"
                            ? window.location.origin
                            : ""
                        }/buy-gold?success=true&gold=${
                          selectedPackage.goldAmount
                        }`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors text-center"
                    >
                      Open in New Tab
                    </a>
                    <button
                      onClick={() =>
                        simulateCryptoPurchase(
                          selectedPackage.goldAmount,
                          selectedPackage.usdAmount
                        )
                      }
                      disabled={loading}
                      className="flex-1 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors disabled:opacity-50"
                    >
                      Demo Purchase
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
