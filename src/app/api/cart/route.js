import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { connectDB } from "@/lib/db/connect";
import { verifyUserToken } from "@/lib/auth/jwt";
import Cart from "@/models/Cart";

function getUserId(req) {
  const authorization = req.headers.get("authorization") || "";
  const token = authorization.startsWith("Bearer ")
    ? authorization.slice(7)
    : "";
  const payload = token ? verifyUserToken(token) : null;
  const userId = payload?.user?.id;

  return userId && mongoose.Types.ObjectId.isValid(userId) ? userId : null;
}

function normalizeItems(items) {
  if (!Array.isArray(items) || items.length > 100) return null;

  const normalized = [];
  for (const item of items) {
    const productId = String(item?.productId || item?._id || "");
    const qty = Number(item?.qty);
    const unitPrice = Number(item?.unitPrice);
    if (
      !productId ||
      typeof item?.name !== "string" ||
      typeof item?.size !== "string" ||
      !Number.isInteger(qty) ||
      qty < 1 ||
      !Number.isFinite(unitPrice) ||
      unitPrice < 0 ||
      (item?.image != null && typeof item.image !== "string")
    ) {
      return null;
    }

    normalized.push({
      productId,
      name: item.name,
      image: item.image || "",
      size: item.size,
      qty,
      unitPrice,
    });
  }
  return normalized;
}

function toClientItems(items = []) {
  return items.map(({ productId, name, image, size, qty, unitPrice }) => ({
    _id: productId,
    name,
    image,
    size,
    qty,
    unitPrice,
  }));
}

async function authenticatedUser(req) {
  const userId = getUserId(req);
  if (!userId) return null;
  await connectDB();
  return userId;
}

export async function GET(req) {
  try {
    const userId = await authenticatedUser(req);
    if (!userId) {
      return NextResponse.json(
        { success: false, message: "Log in to access your cart." },
        { status: 401 }
      );
    }
    const cart = await Cart.findOne({ userId }).lean();
    return NextResponse.json({
      success: true,
      items: toClientItems(cart?.items),
    });
  } catch (error) {
    console.error("[cart] load error:", error);
    return NextResponse.json(
      { success: false, message: "Could not load your cart." },
      { status: 500 }
    );
  }
}

export async function POST(req) {
  try {
    const userId = await authenticatedUser(req);
    if (!userId) {
      return NextResponse.json(
        { success: false, message: "Log in to add items to your cart." },
        { status: 401 }
      );
    }

    const { item } = await req.json();
    const [newItem] = normalizeItems([item]);
    if (!newItem) {
      return NextResponse.json(
        { success: false, message: "Cart item is invalid." },
        { status: 400 }
      );
    }

    const cart = await Cart.findOne({ userId });
    const items = cart?.items || [];
    const existing = items.find(
      (entry) =>
        entry.productId === newItem.productId && entry.size === newItem.size
    );
    if (existing) {
      existing.qty += newItem.qty;
    } else {
      items.push(newItem);
    }

    const savedCart = await Cart.findOneAndUpdate(
      { userId },
      { $set: { items } },
      { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true }
    ).lean();

    return NextResponse.json({
      success: true,
      items: toClientItems(savedCart.items),
    });
  } catch (error) {
    console.error("[cart] add error:", error);
    return NextResponse.json(
      { success: false, message: "Could not add that item to your cart." },
      { status: 500 }
    );
  }
}

export async function PUT(req) {
  try {
    const userId = await authenticatedUser(req);
    if (!userId) {
      return NextResponse.json(
        { success: false, message: "Log in to update your cart." },
        { status: 401 }
      );
    }
    const { items } = await req.json();
    const normalizedItems = normalizeItems(items);
    if (!normalizedItems) {
      return NextResponse.json(
        { success: false, message: "Cart items are invalid." },
        { status: 400 }
      );
    }

    const cart = await Cart.findOneAndUpdate(
      { userId },
      { $set: { items: normalizedItems } },
      { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true }
    ).lean();

    return NextResponse.json({
      success: true,
      items: toClientItems(cart.items),
    });
  } catch (error) {
    console.error("[cart] update error:", error);
    return NextResponse.json(
      { success: false, message: "Could not update your cart." },
      { status: 500 }
    );
  }
}

export async function DELETE(req) {
  try {
    const userId = await authenticatedUser(req);
    if (!userId) {
      return NextResponse.json(
        { success: false, message: "Log in to clear your cart." },
        { status: 401 }
      );
    }
    await Cart.findOneAndUpdate(
      { userId },
      { $set: { items: [] } },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );
    return NextResponse.json({ success: true, items: [] });
  } catch (error) {
    console.error("[cart] clear error:", error);
    return NextResponse.json(
      { success: false, message: "Could not clear your cart." },
      { status: 500 }
    );
  }
}
