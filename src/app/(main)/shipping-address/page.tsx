import {auth} from "@/auth";
import { getMyCart } from "@/lib/actions/cart.actions";
import { getUserById } from "@/lib/actions/user.actions";

import { redirect} from "next/navigation";
import ShippingAddressForm from "./shipping-address-from";
import { ShippingAddress } from "@/types.ts";
import CheckoutSteps from "@/components/checkout-steps";
export default async function  ShippingAddressPage() {
    const cart = await getMyCart();
    if (!cart || cart.items.length === 0) {
        redirect('/cart');}

        const session = await auth();

        const userId = session?.user?.id;
        if (!userId) {
            throw new Error("User not authenticated");
        }
    const user = await getUserById(userId);
    return (
        <>
                         <CheckoutSteps current={1} />
            <ShippingAddressForm address={user.adreess as ShippingAddress} />
        </>
    );
}


