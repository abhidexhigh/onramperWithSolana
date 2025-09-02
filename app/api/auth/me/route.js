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

    // Decode simple JWT token
    let tokenData;
    try {
      tokenData = JSON.parse(Buffer.from(token, "base64").toString());
    } catch {
      return NextResponse.json({ error: "Invalid token" }, { status: 401 });
    }

    // Check token expiration
    if (Date.now() > tokenData.exp) {
      return NextResponse.json({ error: "Token expired" }, { status: 401 });
    }

    // Load users
    const usersPath = path.join(dataPath, "users.json");
    if (!fs.existsSync(usersPath)) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    const usersData = fs.readFileSync(usersPath, "utf8");
    const users = JSON.parse(usersData);

    // Find user
    const user = users.find((u) => u.id === tokenData.userId);
    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    // Get user's current gold balance
    const balancesPath = path.join(dataPath, "balances.json");
    let goldBalance = user.goldBalance || 0;

    if (fs.existsSync(balancesPath)) {
      const balancesData = fs.readFileSync(balancesPath, "utf8");
      const balances = JSON.parse(balancesData);
      const userBalance = balances.find((b) => b.userId === user.id);
      if (userBalance) {
        goldBalance = userBalance.goldBalance;
      }
    }

    // Remove password from response
    const { password: _, ...userResponse } = user;
    userResponse.goldBalance = goldBalance;

    return NextResponse.json(userResponse);
  } catch (error) {
    console.error("Auth check error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
