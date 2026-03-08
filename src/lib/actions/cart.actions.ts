"use server";

import { Cart, CartItem } from "@/types.ts";
import { success } from "zod";
import { cookies } from "next/headers";
import { ca, th } from "zod/locales";
import { auth } from "@/auth";
import { prisma } from "../db";
import { JsonValue } from "@prisma/client/runtime/client";
import { Decimal } from "@prisma/client/runtime/index-browser";
import { cartItemSchema, insertCartSchema } from "../validators";
import { round2 } from "../utils";
import { use } from "react";
import { revalidatePath } from "next/cache";
import { Prisma } from "@/generated/prisma/client";
import { relative } from "path";

const calcPrice = (items: CartItem[]) => {
  const itemsPrice = round2(
    items.reduce((acc, item) => acc + Number(item.price) * item.qty, 0)
  );
  const shippingPrice = round2(itemsPrice > 100 ? 0 : 10);
  const taxPrice = round2(0.15 * itemsPrice);
  const totalPrice = round2(itemsPrice + shippingPrice + taxPrice);
  
  return {
    itemsPrice: itemsPrice.toFixed(2),
    shippingPrice: shippingPrice.toFixed(2),
    taxPrice: taxPrice.toFixed(2),
    totalPrice: totalPrice.toFixed(2),
  };
};

export async function addToCart(data: CartItem) {
  try {
    const sessionCartId = (await cookies()).get("sessionCartId")?.value;
    if (!sessionCartId) throw new Error("No session cart ID found in cookies.");
    
    const session = await auth();
    const userId = session?.user?.id ? (session.user.id as string) : undefined;

    const cart = await getMyCart();
    const item = cartItemSchema.parse(data);
    
    const product = await prisma.product.findFirst({
      where: { id: item.productId },
    });
    
    if (!product) {
      throw new Error("Product not found");
    }

    // Dacă nu există coș, creează unul nou
    if (!cart) {
      const newCart = insertCartSchema.parse({
        userId: userId,
        items: [item],
        sessionCartId: sessionCartId,
        ...calcPrice([item]),
      });
      
      await prisma.cart.create({
        data: newCart,
      });
      
      revalidatePath(`/product/${product.slug}`);
      return {
        success: true,
        message: "Product added to cart successfully",
      };
    }

    // Coșul există - actualizează-l
    const cartItems = Array.isArray(cart.items) ? [...cart.items] : [];
    
    const existItemIndex = cartItems.findIndex(
      (x) => x.productId === item.productId
    );

    if (existItemIndex !== -1) {
      // Produsul există - verifică și crește cantitatea
      const existItem = cartItems[existItemIndex];
      
      if (product.stock < existItem.qty + 1) {
        return {
          success: false,
          message: `Cannot add more. Only ${product.stock} items available (${existItem.qty} already in cart)`,
        };
      }
      
      cartItems[existItemIndex].qty += 1;
    } else {
      // Produs nou - adaugă în coș
      if (product.stock < item.qty) {
        throw new Error("Insufficient stock for the requested quantity");
      }
      
      // ⭐ Adăugăm în cartItems, NU în cart.items
      cartItems.push(item);
    }

    // ⭐ Salvăm cartItems în baza de date
    await prisma.cart.update({
      where: { id: cart.id },
      data: {
        items: cartItems as Prisma.InputJsonValue[],
        ...calcPrice(cartItems), // ⭐ calculăm prețul pe cartItems
      },
    });

    revalidatePath(`/product/${product.slug}`);
    return {
      success: true,
      message: "Product added to cart successfully",
    };
  } catch (error) {
    console.error("Add to cart error:", error);
    return {
      success: false,
      message: error instanceof Error ? error.message : "Failed to add product to cart",
    };
  }
}

export async function getMyCart() {
  const sessionCartId = (await cookies()).get("sessionCartId")?.value;
  if (!sessionCartId) throw new Error("No session cart ID found in cookies.");
  
  const session = await auth();
  const userId = session?.user?.id ? (session.user.id as string) : undefined;

  const cart = await prisma.cart.findFirst({
    where: userId ? { userId: userId } : { sessionCartId: sessionCartId },
  });

  if (!cart) {
    return undefined;
  }

  return convertToPlainObject({
    ...cart,
    items: (cart.items as CartItem[]) || [],
    itemsPrice: cart.itemsPrice.toString(),
    totalPrice: cart.totalPrice.toString(),
    shippingPrice: cart.shippingPrice.toString(),
    taxPrice: cart.taxPrice.toString(),
    // ⭐ Schimbat de la sessionCart la sessionCartId
    sessionCartId: cart.sessionCartId || sessionCartId,
  });
}

// ⭐ Schimbat sessionCart în sessionCartId
function convertToPlainObject(arg0: {
  items: CartItem[];
  itemsPrice: string;
  totalPrice: string;
  shippingPrice: string;
  taxPrice: string;
  id: string;
  userId: string | null;
  sessionCartId: string;
  createdAt: Date;
}) {
  return {
    ...arg0,
    createdAt: arg0.createdAt.toISOString(),
  };
}

export async function removeItemFromCart(productId: string) {
  try {
    const sessionCartId = (await cookies()).get("sessionCartId")?.value;
    if (!sessionCartId) throw new Error("No session cart ID found in cookies.");
    
    const product = await prisma.product.findFirst({
      where: { id: productId },
    });
    
    if (!product) {
      throw new Error("Product not found");
    }

    const cart = await getMyCart();
    if (!cart) {
      throw new Error("Cart not found");
    }

    // ⭐ La fel ca la addToCart - creăm o copie
    const cartItems = Array.isArray(cart.items) ? [...cart.items] : [];
    
    const existItemIndex = cartItems.findIndex((x) => x.productId === productId);
    
    if (existItemIndex === -1) {
      throw new Error("Product not found in cart");
    }

    const existItem = cartItems[existItemIndex];

    if (existItem.qty === 1) {
      // Șterge complet produsul
      cartItems.splice(existItemIndex, 1);
    } else {
      // Scade cantitatea
      cartItems[existItemIndex].qty = existItem.qty - 1;
    }

    // ⭐ Salvăm cartItems actualizat
    await prisma.cart.update({
      where: { id: cart.id },
      data: {
        items: cartItems as Prisma.InputJsonValue[],
        ...calcPrice(cartItems),
      },
    });

    revalidatePath(`/product/${product.slug}`);
    return {
      success: true,
      message: "Product removed from cart successfully",
    };
  } catch (error) {
    console.error("Remove from cart error:", error);
    return {
      success: false,
      message: error instanceof Error ? error.message : "Failed to remove product from cart",
    };
  }
}