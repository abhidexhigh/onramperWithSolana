import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const dataPath = path.join(process.cwd(), "data");

export async function GET(request) {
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

    // Load transactions to find purchased items
    const transactionsPath = path.join(dataPath, "transactions.json");
    let ownedItems = [];

    if (fs.existsSync(transactionsPath)) {
      const transactionsData = fs.readFileSync(transactionsPath, "utf8");
      const allTransactions = JSON.parse(transactionsData);

      // Find all purchase transactions for this user
      const userPurchases = allTransactions.filter(
        (t) => t.userId === tokenData.userId && t.type === "purchase"
      );

      // Load items data to get full item details
      const itemsPath = path.join(dataPath, "items.json");
      let allItems = [];

      if (fs.existsSync(itemsPath)) {
        const itemsData = fs.readFileSync(itemsPath, "utf8");
        allItems = JSON.parse(itemsData);
      }

      // Build owned items list
      const ownedItemsMap = new Map();

      userPurchases.forEach((transaction) => {
        transaction.items.forEach((purchasedItem) => {
          const fullItem = allItems.find(
            (item) => item.id === purchasedItem.id
          );
          if (fullItem) {
            if (ownedItemsMap.has(purchasedItem.id)) {
              ownedItemsMap.get(purchasedItem.id).quantity +=
                purchasedItem.quantity;
            } else {
              ownedItemsMap.set(purchasedItem.id, {
                ...fullItem,
                quantity: purchasedItem.quantity,
                purchaseDate: transaction.createdAt,
              });
            }
          }
        });
      });

      ownedItems = Array.from(ownedItemsMap.values());

      // Sort by purchase date (newest first)
      ownedItems.sort(
        (a, b) => new Date(b.purchaseDate) - new Date(a.purchaseDate)
      );
    }

    return NextResponse.json({
      success: true,
      items: ownedItems,
    });
  } catch (error) {
    console.error("Error fetching owned items:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
