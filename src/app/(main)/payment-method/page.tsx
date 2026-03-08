import { auth } from "@/auth";
import { getUserById } from "@/lib/actions/user.actions";
import { get } from "http";
import { th } from "zod/locales";

import PaymentMethodForm from "./payment-form";
export default async function PaymentMethodPage() {
  const session = await auth();   
  const userID= session?.user?.id;
  if(!userID){
    throw new Error("User not authenticated");
  }
    const user=await getUserById(userID);
    
  return (
    <div>
          <PaymentMethodForm preferredPaymentMethod={user.paymentMethod} />
    </div>
  );
}