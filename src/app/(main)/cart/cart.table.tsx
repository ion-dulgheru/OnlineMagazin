"use client";
import { Cart } from "@/types.ts";
import { useRouter } from "next/navigation";  
import { toast } from "sonner";
import { use, useTransition } from "react";
import { addToCart, removeItemFromCart } from "@/lib/actions/cart.actions";
import { ArrowRight,Loader, Minus,Plus} from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import Link from "next/link";
import Image from "next/image"; 
import { Button } from "@/components/ui/button";
import { formatCurrency } from "@/lib/utils";
import {Card , CardContent, CardFooter, CardHeader, CardTitle, CardDescription} from "@/components/ui/card";
export default function CartTable({cart}: {cart?: Cart}) {
    const router = useRouter();
    const [isPending, startTransition] = useTransition();
    return (
        <div>
            <h1 className="h2-bold">Cart Table Component</h1>
            
            {!cart || cart.items.length === 0 ? (
                <div>
                    <p>Your cart is empty.</p>
                </div>
            ) : (
                <div className="">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                              <TableHead>
                                                Item
                                              </TableHead>
                                                <TableHead>Quantity</TableHead>
                                                <TableHead> Price</TableHead>


                            </TableRow>
                        </TableHeader>
                           <TableBody>
                             {cart.items.map((item) => (
                                <TableRow key={item.slug}>
                                         <TableCell className="">
                                        
                                            <Link href={`/product/${item.slug}`} className="hover:underline">
                                             <div className="flex flex-row items-center gap-2">
                                              <Image src={item.image} alt={item.name} width={50} height={50} />
                                               <span>{item.name}</span>
                                                  </div>
                                            </Link>
                                            
                                         </TableCell>
                                         <TableCell className=" flex-center gap-2">
                                                   <Button  disabled={isPending} onClick ={() => startTransition(async () => {
                                                     const result = await removeItemFromCart(item.productId);
                                                     if (!result.success) 
                                                        {
                                                            toast.error(result.message);
                                                        }
                                                   })}>
                                                            {isPending ? <Loader className="w-4 h-4 animate-spin"/> : <Minus className="w-4 h-4"/>}
                                                   </Button>
                                                 <span>{item.qty}</span>
                                                 
                                                  <Button  disabled={isPending} onClick ={() => startTransition(async () => {
                                                     const result = await addToCart(item);
                                                     if (!result.success) 
                                                        {
                                                            toast.error(result.message);
                                                        }
                                                   })}>
                                                            {isPending ? <Loader className="w-4 h-4 animate-spin"/> : <Plus className="w-4 h-4"/>}
                                                   </Button>
                                            
                                         </TableCell>

                                         <TableCell className="text-right">
                                            ${item.price}
                                         </TableCell>

                                         <TableCell className="text-right">
                                          
                                         </TableCell>
                                     
                                   </TableRow>
                             ))}
                           </TableBody>

                    </Table>

                    <Card>
                        <CardContent>
                            <div className="flex justify-between">
                                SubTotal ({cart.items.reduce((acc, item) => acc + item.qty, 0)} items):
                                <span className="font-bold text-lg">{formatCurrency(cart.itemsPrice)}</span>
                            </div>
                            <Button className="w-full bg-amber-50 hover:bg-amber-100" disabled={isPending} onClick={() => startTransition(() => router.push('/shipping-address'))}  >{isPending ?   <Loader className="w-4 h-4 animate-spin"/> : <ArrowRight />} Proceed to Shipping</Button>
                        </CardContent>
                    </Card>
                    </div>
                
            )}
        </div>
    );
}