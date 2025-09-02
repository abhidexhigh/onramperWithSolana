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

    // Load transactions
    const transactionsPath = path.join(dataPath, "transactions.json");
    let transactions = [];

    if (fs.existsSync(transactionsPath)) {
      const transactionsData = fs.readFileSync(transactionsPath, "utf8");
      const allTransactions = JSON.parse(transactionsData);

      // Filter transactions for the current user
      transactions = allTransactions.filter(
        (t) => t.userId === tokenData.userId
      );

      // Sort by creation date (newest first)
      transactions.sort(
        (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
      );
    }

    return NextResponse.json({
      success: true,
      transactions,
    });
  } catch (error) {
    console.error("Error fetching user transactions:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
