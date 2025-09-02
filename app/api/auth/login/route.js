import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import bcrypt from "bcryptjs";

const dataPath = path.join(process.cwd(), "data");

export async function POST(request) {
  try {
    const { email, password } = await request.json();

    // Validation
    if (!email || !password) {
      return NextResponse.json(
        { error: "Email and password are required" },
        { status: 400 }
      );
    }

    // Load users
    const usersPath = path.join(dataPath, "users.json");
    if (!fs.existsSync(usersPath)) {
      return NextResponse.json(
        { error: "Invalid credentials" },
        { status: 401 }
      );
    }

    const usersData = fs.readFileSync(usersPath, "utf8");
    const users = JSON.parse(usersData);

    // Find user
    const user = users.find((u) => u.email === email);
    if (!user) {
      return NextResponse.json(
        { error: "Invalid credentials" },
        { status: 401 }
      );
    }

    // Check password
    const passwordMatch = await bcrypt.compare(password, user.password);
    if (!passwordMatch) {
      return NextResponse.json(
        { error: "Invalid credentials" },
        { status: 401 }
      );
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

    // Create simple JWT token
    const token = Buffer.from(
      JSON.stringify({
        userId: user.id,
        email: user.email,
        exp: Date.now() + 24 * 60 * 60 * 1000, // 24 hours
      })
    ).toString("base64");

    // Remove password from response
    const { password: _, ...userResponse } = user;
    userResponse.goldBalance = goldBalance;

    return NextResponse.json({
      success: true,
      user: userResponse,
      token,
    });
  } catch (error) {
    console.error("Login error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
