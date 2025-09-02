import "./globals.css";
import { WalletContextProvider } from "./components/WalletProvider";
import { AuthProvider } from "./components/AuthProvider";
import { CartProvider } from "./components/CartProvider";
import Navbar from "./components/Navbar";
import ShoppingCart from "./components/ShoppingCart";

export const metadata = {
  title: "Gaming Marketplace - Trade Game Items with Crypto",
  description:
    "Buy and sell game items using Solana blockchain and in-game gold currency",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-game-bg text-gray-100">
        <WalletContextProvider>
          <AuthProvider>
            <CartProvider>
              <div className="min-h-screen flex flex-col">
                <Navbar />
                <main className="flex-1">{children}</main>
                <ShoppingCart />
                <footer className="bg-game-card border-t border-game-border py-8">
                  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center text-gray-400">
                      <p className="font-gaming">
                        &copy; 2024 Gaming Marketplace. Trade with confidence.
                      </p>
                    </div>
                  </div>
                </footer>
              </div>
            </CartProvider>
          </AuthProvider>
        </WalletContextProvider>
      </body>
    </html>
  );
}
