import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { v4 as uuidv4 } from "uuid";
import bcrypt from "bcryptjs";

const dataPath = path.join(process.cwd(), "data");

export async function POST(request) {
  try {
    const { username, email, password } = await request.json();

    // Validation
    if (!username || !email || !password) {
      return NextResponse.json(
        { error: "All fields are required" },
        { status: 400 }
      );
    }

    if (password.length < 6) {
      return NextResponse.json(
        { error: "Password must be at least 6 characters" },
        { status: 400 }
      );
    }

    // Load existing users
    const usersPath = path.join(dataPath, "users.json");
    let users = [];

    if (fs.existsSync(usersPath)) {
      const usersData = fs.readFileSync(usersPath, "utf8");
      users = JSON.parse(usersData);
    }

    // Check if user already exists
    const existingUser = users.find(
      (u) => u.email === email || u.username === username
    );
    if (existingUser) {
      return NextResponse.json(
        { error: "User with this email or username already exists" },
        { status: 400 }
      );
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create new user
    const newUser = {
      id: uuidv4(),
      username,
      email,
      password: hashedPassword,
      goldBalance: 100, // Starting gold
      createdAt: new Date().toISOString(),
      walletAddress: null,
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${username}`,
    };

    // Add user to array
    users.push(newUser);

    // Save users
    fs.writeFileSync(usersPath, JSON.stringify(users, null, 2));

    // Initialize user balance
    const balancesPath = path.join(dataPath, "balances.json");
    let balances = [];

    if (fs.existsSync(balancesPath)) {
      const balancesData = fs.readFileSync(balancesPath, "utf8");
      balances = JSON.parse(balancesData);
    }

    balances.push({
      userId: newUser.id,
      goldBalance: 100,
      lastUpdated: new Date().toISOString(),
    });

    fs.writeFileSync(balancesPath, JSON.stringify(balances, null, 2));

    // Create simple JWT token (in production, use proper JWT library)
    const token = Buffer.from(
      JSON.stringify({
        userId: newUser.id,
        email: newUser.email,
        exp: Date.now() + 24 * 60 * 60 * 1000, // 24 hours
      })
    ).toString("base64");

    // Remove password from response
    const { password: _, ...userResponse } = newUser;

    return NextResponse.json({
      success: true,
      user: userResponse,
      token,
    });
  } catch (error) {
    console.error("Registration error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
