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

    // Load items
    const itemsPath = path.join(dataPath, "items.json");
    let listedItems = [];

    if (fs.existsSync(itemsPath)) {
      const itemsData = fs.readFileSync(itemsPath, "utf8");
      const allItems = JSON.parse(itemsData);

      // Filter items listed by the current user
      listedItems = allItems.filter(
        (item) => item.sellerId === tokenData.userId
      );

      // Sort by creation date (newest first)
      listedItems.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }

    return NextResponse.json({
      success: true,
      items: listedItems,
    });
  } catch (error) {
    console.error("Error fetching listed items:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
