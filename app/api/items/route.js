import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const dataPath = path.join(process.cwd(), "data");

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get("category");
    const search = searchParams.get("search");
    const featured = searchParams.get("featured");
    const limit = parseInt(searchParams.get("limit")) || null;
    const rarity = searchParams.get("rarity");
    const minPrice = parseFloat(searchParams.get("minPrice")) || 0;
    const maxPrice = parseFloat(searchParams.get("maxPrice")) || Infinity;

    // Load items
    const itemsPath = path.join(dataPath, "items.json");
    if (!fs.existsSync(itemsPath)) {
      return NextResponse.json({ items: [], total: 0 });
    }

    const itemsData = fs.readFileSync(itemsPath, "utf8");
    let items = JSON.parse(itemsData);

    // Apply filters
    if (category && category !== "all") {
      items = items.filter(
        (item) => item.category.toLowerCase() === category.toLowerCase()
      );
    }

    if (search) {
      const searchLower = search.toLowerCase();
      items = items.filter(
        (item) =>
          item.name.toLowerCase().includes(searchLower) ||
          item.description.toLowerCase().includes(searchLower)
      );
    }

    if (featured === "true") {
      items = items.filter((item) => item.featured === true);
    }

    if (rarity) {
      items = items.filter(
        (item) => item.rarity.toLowerCase() === rarity.toLowerCase()
      );
    }

    // Price filter
    items = items.filter(
      (item) => item.price >= minPrice && item.price <= maxPrice
    );

    // Sort by creation date (newest first)
    items.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    const total = items.length;

    // Apply limit
    if (limit) {
      items = items.slice(0, limit);
    }

    return NextResponse.json({ items, total });
  } catch (error) {
    console.error("Error fetching items:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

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

    const itemData = await request.json();

    // Validation
    const { name, description, category, rarity, price, image, stats } =
      itemData;
    if (!name || !description || !category || !rarity || !price) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Load existing items
    const itemsPath = path.join(dataPath, "items.json");
    let items = [];

    if (fs.existsSync(itemsPath)) {
      const itemsData = fs.readFileSync(itemsPath, "utf8");
      items = JSON.parse(itemsData);
    }

    // Get user info
    const usersPath = path.join(dataPath, "users.json");
    const usersData = fs.readFileSync(usersPath, "utf8");
    const users = JSON.parse(usersData);
    const user = users.find((u) => u.id === tokenData.userId);

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    // Create new item
    const newItem = {
      id: `item_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      name,
      description,
      image: image || "https://via.placeholder.com/400x300?text=Game+Item",
      category: category.toLowerCase(),
      rarity: rarity.toLowerCase(),
      price: parseFloat(price),
      sellerId: user.id,
      sellerName: user.username,
      stats: stats || {},
      featured: false,
      createdAt: new Date().toISOString(),
    };

    items.push(newItem);
    fs.writeFileSync(itemsPath, JSON.stringify(items, null, 2));

    return NextResponse.json({ success: true, item: newItem });
  } catch (error) {
    console.error("Error creating item:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
