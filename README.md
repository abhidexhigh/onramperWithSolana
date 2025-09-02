# Gaming Marketplace

A modern web application for trading game items using cryptocurrency and Solana blockchain technology. Players can buy and sell game items using an off-chain gold currency system backed by USDT/USDC transactions.

## Features

### Core Functionality

- 🎮 **Player Authentication**: Secure registration and login system
- 🛍️ **Marketplace**: Browse and search thousands of game items
- 🛒 **Shopping Cart**: Add items to cart and checkout seamlessly
- 💰 **Gold Currency**: Off-chain gold system for stable item pricing
- 📱 **Responsive Design**: Gaming-themed UI that works on all devices

### Blockchain Integration

- 👻 **Phantom Wallet**: Connect Solana wallet for crypto transactions
- 💳 **Onramper Widget**: Buy USDT/USDC with fiat currency
- 🔄 **Crypto-to-Gold**: Automatic conversion from crypto to in-game gold
- 🔐 **Secure Transactions**: All payments processed through blockchain

### User Experience

- 📊 **User Dashboard**: Track balance, transactions, and owned items
- 🔍 **Advanced Search**: Filter by category, rarity, price range
- 📈 **Transaction History**: Complete record of all purchases and sales
- ⭐ **Item Ratings**: Rarity system (Common, Rare, Epic, Legendary)

## Tech Stack

- **Frontend**: Next.js 14 (App Router), React, JavaScript
- **Styling**: Tailwind CSS with custom gaming theme
- **Blockchain**: Solana Web3.js, Phantom Wallet Adapter
- **Database**: JSON files (users.json, items.json, transactions.json)
- **Authentication**: Custom JWT-like token system
- **Payments**: Onramper widget integration for fiat-to-crypto

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- Git

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd gaming-marketplace
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env.local` file in the root directory:

   ```env
   NEXT_PUBLIC_ONRAMPER_API_KEY=your_onramper_api_key_here
   NEXT_PUBLIC_SOLANA_NETWORK=devnet
   ```

4. **Initialize data files**
   The data directory and JSON files will be created automatically when the app starts.

5. **Run the development server**

   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Project Structure

```
gaming-marketplace/
├── app/                          # Next.js App Router
│   ├── components/              # React components
│   │   ├── AuthProvider.js      # Authentication context
│   │   ├── CartProvider.js      # Shopping cart context
│   │   ├── WalletProvider.js    # Solana wallet integration
│   │   ├── Navbar.js           # Navigation component
│   │   ├── ItemCard.js         # Item display component
│   │   └── ShoppingCart.js     # Cart sidebar component
│   ├── api/                    # API routes
│   │   ├── auth/              # Authentication endpoints
│   │   ├── items/             # Item management
│   │   ├── user/              # User data endpoints
│   │   └── checkout/          # Purchase processing
│   ├── marketplace/           # Marketplace page
│   ├── dashboard/            # User dashboard
│   ├── auth/                 # Login/register pages
│   ├── buy-gold/            # Gold purchase page
│   ├── sell/                # Item listing page
│   ├── item/[id]/          # Individual item pages
│   ├── about/              # About page
│   ├── globals.css         # Global styles
│   ├── layout.js           # Root layout
│   └── page.js             # Homepage
├── data/                   # JSON database files
│   ├── users.json         # User accounts
│   ├── items.json         # Game items
│   ├── transactions.json  # Transaction history
│   └── balances.json      # User gold balances
├── public/                # Static assets
├── tailwind.config.js     # Tailwind configuration
├── next.config.js         # Next.js configuration
└── package.json          # Dependencies and scripts
```

## Usage Guide

### For Buyers

1. **Create Account**: Register with email and password
2. **Connect Wallet**: Link your Phantom wallet for crypto transactions
3. **Buy Gold**: Use Onramper widget to purchase USDT/USDC, automatically converted to gold
4. **Browse Items**: Explore the marketplace using search and filters
5. **Purchase Items**: Add items to cart and checkout with your gold balance

### For Sellers

1. **List Items**: Go to the Sell page and create detailed item listings
2. **Set Pricing**: Price your items competitively in gold currency
3. **Manage Inventory**: View your listed items in the dashboard
4. **Earn Gold**: Receive gold payments when items are purchased
5. **Track Performance**: Monitor sales and earnings in your dashboard

### Gold Currency System

- **Exchange Rate**: 1 USD = 100 Gold (configurable)
- **Minimum Purchase**: Various gold packages available
- **Conversion**: Automatic USDT/USDC to gold conversion
- **Stability**: Off-chain gold provides price stability for items

## API Endpoints

### Authentication

- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user

### Items

- `GET /api/items` - List items with filtering
- `POST /api/items` - Create new item listing
- `GET /api/items/[id]` - Get specific item

### User Data

- `GET /api/user/transactions` - User transaction history
- `GET /api/user/owned-items` - Items owned by user
- `GET /api/user/listed-items` - Items listed by user

### Payments

- `POST /api/checkout` - Process item purchase
- `POST /api/convert-crypto-to-gold` - Convert crypto to gold

## Configuration

### Onramper Integration

To enable fiat-to-crypto purchases:

1. Sign up for an Onramper account at [onramper.com](https://onramper.com)
2. Get your API key from the dashboard
3. Add the API key to your environment variables
4. Update the Onramper configuration in `app/buy-gold/page.js`

### Solana Network

The app is configured for Solana Devnet by default. To use Mainnet:

1. Update `NEXT_PUBLIC_SOLANA_NETWORK=mainnet-beta` in `.env.local`
2. Ensure users have real SOL for transaction fees
3. Use production Onramper configuration

## Security Considerations

- **Authentication**: JWT-like tokens with expiration
- **Input Validation**: All API endpoints validate input data
- **Balance Checks**: Prevent overdraft and negative balances
- **Transaction Integrity**: Atomic operations for purchases
- **File System**: JSON files are server-side only

## Customization

### Adding New Item Categories

1. Update the categories array in `app/marketplace/page.js`
2. Add corresponding icons and colors
3. Update the sell form in `app/sell/page.js`

### Modifying Gold Exchange Rate

1. Update the rate in `app/buy-gold/page.js`
2. Adjust the conversion logic in `app/api/convert-crypto-to-gold/route.js`

### Styling Changes

1. Modify colors in `tailwind.config.js`
2. Update gaming theme variables in `app/globals.css`
3. Customize component styles throughout the app

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Support

For support and questions:

- Create an issue in the GitHub repository
- Check the documentation in this README
- Review the code comments for implementation details

---

**Built with ❤️ for the gaming community**
