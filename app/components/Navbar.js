"use client";

import { useState } from "react";
import Link from "next/link";
import { useAuth } from "./AuthProvider";
import { useCart } from "./CartProvider";
import { useWallet } from "@solana/wallet-adapter-react";
import { WalletMultiButton } from "@solana/wallet-adapter-react-ui";
import {
  Menu,
  X,
  ShoppingCart,
  User,
  Coins,
  LogOut,
  Settings,
} from "lucide-react";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const { user, logout } = useAuth();
  const { getItemCount, toggleCart } = useCart();
  const { connected, publicKey } = useWallet();

  const handleLogout = () => {
    logout();
    setIsUserMenuOpen(false);
  };

  return (
    <nav className="bg-game-card/95 backdrop-blur-sm border-b border-game-border sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-r from-game-primary to-game-secondary rounded-lg flex items-center justify-center">
              <span className="text-white font-gaming font-bold text-lg">
                GM
              </span>
            </div>
            <span className="font-gaming font-bold text-xl text-white">
              Gaming Marketplace
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              href="/marketplace"
              className="text-gray-300 hover:text-game-primary font-gaming transition-colors"
            >
              Marketplace
            </Link>
            {user && (
              <Link
                href="/sell"
                className="text-gray-300 hover:text-game-primary font-gaming transition-colors"
              >
                Sell Items
              </Link>
            )}
            <Link
              href="/about"
              className="text-gray-300 hover:text-game-primary font-gaming transition-colors"
            >
              About
            </Link>
          </div>

          {/* Right side items */}
          <div className="flex items-center space-x-4">
            {/* Wallet Connection */}
            <div className="hidden sm:block">
              <WalletMultiButton className="!bg-game-secondary !font-gaming !text-sm" />
            </div>

            {user ? (
              <>
                {/* Gold Balance */}
                <div className="hidden sm:flex items-center space-x-1 bg-game-primary/20 px-3 py-1 rounded-lg">
                  <Coins className="w-4 h-4 text-game-gold" />
                  <span className="font-gaming text-game-gold font-semibold">
                    {user.goldBalance?.toLocaleString() || "0"}
                  </span>
                </div>

                {/* Cart */}
                <button
                  onClick={toggleCart}
                  className="relative p-2 text-gray-300 hover:text-game-primary transition-colors"
                >
                  <ShoppingCart className="w-6 h-6" />
                  {getItemCount() > 0 && (
                    <span className="absolute -top-1 -right-1 bg-game-accent text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-gaming">
                      {getItemCount()}
                    </span>
                  )}
                </button>

                {/* User Menu */}
                <div className="relative">
                  <button
                    onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                    className="flex items-center space-x-2 p-2 rounded-lg hover:bg-game-primary/20 transition-colors"
                  >
                    <img
                      src={user.avatar}
                      alt={user.username}
                      className="w-8 h-8 rounded-full"
                    />
                    <span className="hidden sm:block font-gaming text-white">
                      {user.username}
                    </span>
                  </button>

                  {isUserMenuOpen && (
                    <div className="absolute right-0 mt-2 w-48 bg-game-card rounded-lg shadow-lg border border-game-border py-2">
                      <Link
                        href="/dashboard"
                        className="flex items-center space-x-2 px-4 py-2 text-gray-300 hover:bg-game-primary/20 hover:text-white transition-colors"
                        onClick={() => setIsUserMenuOpen(false)}
                      >
                        <User className="w-4 h-4" />
                        <span className="font-gaming">Dashboard</span>
                      </Link>
                      <Link
                        href="/settings"
                        className="flex items-center space-x-2 px-4 py-2 text-gray-300 hover:bg-game-primary/20 hover:text-white transition-colors"
                        onClick={() => setIsUserMenuOpen(false)}
                      >
                        <Settings className="w-4 h-4" />
                        <span className="font-gaming">Settings</span>
                      </Link>
                      <button
                        onClick={handleLogout}
                        className="flex items-center space-x-2 px-4 py-2 text-gray-300 hover:bg-red-500/20 hover:text-red-400 transition-colors w-full text-left"
                      >
                        <LogOut className="w-4 h-4" />
                        <span className="font-gaming">Logout</span>
                      </button>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <Link
                href="/auth"
                className="game-button px-4 py-2 rounded-lg font-gaming font-semibold"
              >
                Login
              </Link>
            )}

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 text-gray-300 hover:text-white"
            >
              {isMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-game-border py-4">
            <div className="flex flex-col space-y-4">
              {/* Mobile Wallet Connection */}
              <div className="sm:hidden">
                <WalletMultiButton className="!bg-game-secondary !font-gaming !text-sm !w-full" />
              </div>

              {user && (
                <div className="sm:hidden flex items-center justify-center space-x-2 bg-game-primary/20 px-3 py-2 rounded-lg">
                  <Coins className="w-4 h-4 text-game-gold" />
                  <span className="font-gaming text-game-gold font-semibold">
                    {user.goldBalance?.toLocaleString() || "0"} Gold
                  </span>
                </div>
              )}

              <Link
                href="/marketplace"
                className="text-gray-300 hover:text-game-primary font-gaming transition-colors py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Marketplace
              </Link>
              {user && (
                <Link
                  href="/sell"
                  className="text-gray-300 hover:text-game-primary font-gaming transition-colors py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Sell Items
                </Link>
              )}
              <Link
                href="/about"
                className="text-gray-300 hover:text-game-primary font-gaming transition-colors py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                About
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
