"use client";
import { Cart, CartItem } from "@/types.ts";
import { Button } from "../ui/button";
import { toast } from "sonner";
import { addToCart, removeItemFromCart } from "@/lib/actions/cart.actions";
import { useRouter } from "next/navigation";
import { Plus, Minus } from "lucide-react";

export default function AddCart({
  cart,
  items,
}: {
  cart?: Cart;
  items: CartItem;
}) {
  const router = useRouter();

  const handleAddToCart = async () => {
    const result = await addToCart(items);
    if (result.success) {
      toast.success(result.message);
      router.refresh(); // Refresh pentru a actualiza UI-ul
    } else {
      toast.error(result.message); // Arată mesajul real de eroare
    }
  };

  const handleRemoveFromCart = async () => {
    const result = await removeItemFromCart(items.productId);
    if (result.success) {
      toast.success(result.message);
      router.refresh(); // Refresh pentru a actualiza UI-ul
    } else {
      toast.error(result.message);
    }
  };

  // ⭐ FIX: Verifică dacă cart și cart.items există și sunt array
  const cartItems = cart?.items && Array.isArray(cart.items) ? cart.items : [];
  const existingItem = cartItems.find((x) => x.productId === items.productId);

  console.log("Cart items:", cartItems);
  console.log("Looking for productId:", items.productId);
  console.log("Existing item in cart:", existingItem);

  return existingItem ? (
    <div className="flex items-center gap-2">
      <Button
        onClick={handleRemoveFromCart}
        className="py-6 bg-cyan-600 hover:bg-cyan-700 text-white"
        disabled={existingItem.qty <= 0}
      >
        <Minus className="w-4 h-4" />
      </Button>
      <span className="px-4 font-semibold text-lg">{existingItem.qty}</span>
      <Button
        onClick={handleAddToCart}
        className="py-6 bg-cyan-600 hover:bg-cyan-700 text-white"
      >
        <Plus className="w-4 h-4" />
      </Button>
    </div>
  ) : (
    <Button
      onClick={handleAddToCart}
      className="py-6 bg-cyan-600 hover:bg-cyan-700 text-white"
    >
      <Plus className="w-4 h-4 mr-2" />
      Add to cart
    </Button>
  );
}