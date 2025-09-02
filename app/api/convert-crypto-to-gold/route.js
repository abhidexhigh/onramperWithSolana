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

    const { goldAmount, usdAmount, cryptoType } = await request.json();

    if (!goldAmount || !usdAmount || !cryptoType) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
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
    let currentBalance = users[userIndex].goldBalance || 0;

    if (balanceIndex !== -1) {
      currentBalance = balances[balanceIndex].goldBalance;
    }

    // Add gold to user's balance
    const newBalance = currentBalance + goldAmount;

    // Update balance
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

    // Update user's balance in users.json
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
      type: "gold_purchase",
      goldAmount,
      usdAmount,
      cryptoType,
      exchangeRate: goldAmount / usdAmount,
      status: "completed",
      createdAt: new Date().toISOString(),
      description: `Purchased ${goldAmount.toLocaleString()} gold for $${usdAmount} via ${cryptoType}`,
    };

    transactions.push(transaction);

    // Save all data
    fs.writeFileSync(usersPath, JSON.stringify(users, null, 2));
    fs.writeFileSync(balancesPath, JSON.stringify(balances, null, 2));
    fs.writeFileSync(transactionsPath, JSON.stringify(transactions, null, 2));

    return NextResponse.json({
      success: true,
      transaction,
      newBalance,
      goldAdded: goldAmount,
    });
  } catch (error) {
    console.error("Crypto to gold conversion error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
