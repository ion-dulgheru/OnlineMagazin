import { cn } from "@/lib/utils";
import { hrtime } from "process";
import React from "react";

export default function CheckoutSteps({ current=0 }: { current: number }) {
    return (
             <div className="flex-between flex-col md:flex-row">
                {['User Login', 'Shipping Address', 'Payment Method', 'Place Order'].map((step, index) => (
                              <React.Fragment key={step}>
                                <div className={cn ('p-2 w-56 rounded-full text-center', index === current ? 'bg-cyan-600 text-white font-bold' : 'bg-gray-200 text-gray-600', ) }>
                                    {step}
                                </div>
                                {step !== 'Place Order' && (
                                    <hr className="w-16 border-t" /> )
                                    }
                              </React.Fragment>
                ))}
             </div>
    );
}
    