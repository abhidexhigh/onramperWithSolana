import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { v4 as uuidv4 } from "uuid";

const dataPath = path.join(process.cwd(), "data");

export async function POST(request) {
  try {
    const authHeader = request.headers.get("Authorization");
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const token = authHeader.substring(7);
    let tokenData;
    try {
      tokenData = JSON.parse(Buffer.from(token, "base64").toString());
    } catch {
      return NextResponse.json({ error: "Invalid token" }, { status: 401 });
    }

    if (Date.now() > tokenData.exp) {
      return NextResponse.json({ error: "Token expired" }, { status: 401 });
    }

    const { items } = await request.json();

    if (!items || !Array.isArray(items) || items.length === 0) {
      return NextResponse.json({ error: "No items in cart" }, { status: 400 });
    }

    // Load user data
    const usersPath = path.join(dataPath, "users.json");
    const usersData = fs.readFileSync(usersPath, "utf8");
    const users = JSON.parse(usersData);
    const userIndex = users.findIndex((u) => u.id === tokenData.userId);

    if (userIndex === -1) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    // Load user balance
    const balancesPath = path.join(dataPath, "balances.json");
    let balances = [];

    if (fs.existsSync(balancesPath)) {
      const balancesData = fs.readFileSync(balancesPath, "utf8");
      balances = JSON.parse(balancesData);
    }

    const balanceIndex = balances.findIndex(
      (b) => b.userId === tokenData.userId
    );
    let currentBalance = 0;

    if (balanceIndex !== -1) {
      currentBalance = balances[balanceIndex].goldBalance;
    }

    // Calculate total cost
    const totalCost = items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    // Check if user has enough gold
    if (currentBalance < totalCost) {
      return NextResponse.json(
        { error: "Insufficient gold balance" },
        { status: 400 }
      );
    }

    // Load items data to verify availability and get seller info
    const itemsPath = path.join(dataPath, "items.json");
    const itemsData = fs.readFileSync(itemsPath, "utf8");
    const availableItems = JSON.parse(itemsData);

    // Verify all items exist and are not sold by the user
    for (const cartItem of items) {
      const item = availableItems.find((i) => i.id === cartItem.id);
      if (!item) {
        return NextResponse.json(
          { error: `Item ${cartItem.id} not found` },
          { status: 404 }
        );
      }
      if (item.sellerId === tokenData.userId) {
        return NextResponse.json(
          { error: "Cannot buy your own items" },
          { status: 400 }
        );
      }
    }

    // Process the purchase
    const newBalance = currentBalance - totalCost;

    // Update user balance
    if (balanceIndex !== -1) {
      balances[balanceIndex].goldBalance = newBalance;
      balances[balanceIndex].lastUpdated = new Date().toISOString();
    } else {
      balances.push({
        userId: tokenData.userId,
        goldBalance: newBalance,
        lastUpdated: new Date().toISOString(),
      });
    }

    // Update user's gold balance in users.json too
    users[userIndex].goldBalance = newBalance;

    // Create transaction record
    const transactionsPath = path.join(dataPath, "transactions.json");
    let transactions = [];

    if (fs.existsSync(transactionsPath)) {
      const transactionsData = fs.readFileSync(transactionsPath, "utf8");
      transactions = JSON.parse(transactionsData);
    }

    const transaction = {
      id: uuidv4(),
      userId: tokenData.userId,
      type: "purchase",
      items: items.map((cartItem) => {
        const item = availableItems.find((i) => i.id === cartItem.id);
        return {
          id: cartItem.id,
          name: item.name,
          quantity: cartItem.quantity,
          price: cartItem.price,
          sellerId: item.sellerId,
          sellerName: item.sellerName,
        };
      }),
      totalAmount: totalCost,
      status: "completed",
      createdAt: new Date().toISOString(),
    };

    transactions.push(transaction);

    // Update seller balances (give them the gold)
    const sellerUpdates = {};
    items.forEach((cartItem) => {
      const item = availableItems.find((i) => i.id === cartItem.id);
      if (item) {
        const sellerId = item.sellerId;
        const earnings = cartItem.price * cartItem.quantity;
        if (sellerUpdates[sellerId]) {
          sellerUpdates[sellerId] += earnings;
        } else {
          sellerUpdates[sellerId] = earnings;
        }
      }
    });

    // Update seller balances
    Object.entries(sellerUpdates).forEach(([sellerId, earnings]) => {
      if (sellerId !== "system") {
        // Don't update system balance
        const sellerBalanceIndex = balances.findIndex(
          (b) => b.userId === sellerId
        );
        if (sellerBalanceIndex !== -1) {
          balances[sellerBalanceIndex].goldBalance += earnings;
          balances[sellerBalanceIndex].lastUpdated = new Date().toISOString();
        } else {
          balances.push({
            userId: sellerId,
            goldBalance: earnings,
            lastUpdated: new Date().toISOString(),
          });
        }

        // Update seller's balance in users.json too
        const sellerIndex = users.findIndex((u) => u.id === sellerId);
        if (sellerIndex !== -1) {
          users[sellerIndex].goldBalance =
            (users[sellerIndex].goldBalance || 0) + earnings;
        }
      }
    });

    // Save all data
    fs.writeFileSync(usersPath, JSON.stringify(users, null, 2));
    fs.writeFileSync(balancesPath, JSON.stringify(balances, null, 2));
    fs.writeFileSync(transactionsPath, JSON.stringify(transactions, null, 2));

    return NextResponse.json({
      success: true,
      transaction,
      newBalance,
    });
  } catch (error) {
    console.error("Checkout error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
