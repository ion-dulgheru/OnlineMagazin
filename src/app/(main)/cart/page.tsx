import { Car } from "lucide-react";
import CartTable from "./cart.table";
import { getMyCart } from "@/lib/actions/cart.actions";

export default async function CartPage() {
  const cart = await getMyCart();
      return (
        <div>
          <CartTable cart={cart} />
        </div>
      );
}