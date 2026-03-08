import { getProductBySlug } from "@/lib/actions/product.actions";
import { notFound } from "next/navigation";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Star } from "lucide-react";
import Add_cart from "@/components/product/add-cart";
import { getMyCart } from "@/lib/actions/cart.actions";
export default async function pageContent({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const product = await getProductBySlug(slug);
    if (!product) return notFound();
       const cart = await getMyCart();
    return (
        <div className="min-h-screen text-white">
            <div className="mx-4 lg:mx-[75px] my-[30px] rounded-xl bg-gradient-to-r via-[#010d1d] from-[#080b1c] to-[#010101] p-6">
                
   
              
                <div className="flex flex-wrap -mx-4"> 
                    
                    {/* 2. COLOANA STÂNGA (IMAGINI) */}
                    {/* MODIFICAT: w-full (mobil) si lg:w-1/2 (desktop 50%). px-4 este spatierea intre coloane */}
                    <div className="w-full lg:w-1/2 px-4 mb-8 lg:mb-0">
                        
                        {/* Am scos w-[700px] fix si am pus w-full */}
                        <div className="flex flex-col w-full h-auto min-h-[500px] rounded-lg shadow-md p-4 bg-white/5">
                             <div className="flex mx-auto justify-center w-full">
                                <Image 
                                    src={product.images[0]} 
                                    alt={product.name} 
                                    width={600} 
                                    height={350}
                                    className="object-contain max-w-full h-auto" // Asigura ca imaginea nu iese din container
                                />
                            </div>
                            
                            <div className="flex flex-row w-full mx-auto justify-center gap-4 pt-[30px] flex-wrap">
                                {/* Thumbnails - am scos width-ul fix de pe containerul parinte */}
                                <Image src={product.images[0]} alt="thumb" width={100} height={60} className="border border-gray-600 rounded" />
                                <Image src={product.images[0]} alt="thumb" width={100} height={60} className="border border-gray-600 rounded" />
                                <Image src={product.images[0]} alt="thumb" width={100} height={60} className="border border-gray-600 rounded" />
                            </div>
                        </div>
                    </div>

                    {/* 3. COLOANA DREAPTA (DETALII) */}
                    {/* MODIFICAT: w-full (mobil) si lg:w-1/2 (desktop 50%) */}
                    <div className="w-full lg:w-1/2 px-4 flex flex-col">
                        
                        <h1 className="my-4 text-4xl lg:text-[60px] font-bold leading-tight"> {product.name}</h1>
                        
                        {/* MODIFICAT: AICI ERA PROBLEMA MARE. Am scos w-[400px] si am pus w-full max-w-lg */}
                        <div className="flex flex-col w-full max-w-lg"> 
                            <div className="flex flex-row border-b-2 border-gray-600 py-4 items-center">
                                <h1 className="text-[40px] font-bold">{product.price} lei</h1>
                                <div className="flex flex-col ml-auto text-green-400">
                                    <h1>Reducere 20%</h1>
                                    <h1>Economie 200 lei</h1>
                                </div>
                            </div>
                            
                            {/* Sectiune duplicata in codul tau, am lasat-o dar am corectat stilul */}
                            <div className="flex flex-row border-b-2 border-gray-600 py-4 items-center">
                                <h1 className="text-[40px] font-bold">{product.price} lei</h1>
                                <div className="flex flex-col ml-auto text-green-400">
                                    <h1>Reducere 20%</h1>
                                    <h1>Economie 200 lei</h1>
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-col gap-5 mt-8 w-full max-w-xs">
                            <Add_cart cart={cart} 
                            items={{
                              
                                productId: product.id,
                                name: product.name,
                                slug: product.slug,
                                price: product.price.toString(),
                                qty: 1,
                                image: product.images[0]
                            }}></Add_cart>
                            <Button className="py-6 bg-cyan-600 hover:bg-cyan-700 text-white">Buy Now</Button>
                        </div>
                    </div>

                </div>
            </div>
                
              <div className="flex flex-row mx-[75px] gap-5">
                       
                       <div className="flex flex-col flex-1 bg-[#0d1e3c] rounded-xl mx-auto justify-center pl-4">
                                                  <h1 className="my-4 text-[20px] lg:text-[30px] font-bold leading-tight">Specificatii Detaliate </h1>
            <ul className="space-y-2 text-gray-300">
              <li className="flex items-start">
                <span className="mr-2">•</span>
                <span>Horizon 2 Laptop</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">•</span>
                <span>Procesor Intel Core i7</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">•</span>
                <span>16GB RAM DDR4</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">•</span>
                <span>512GB SSD NVMe</span>
              </li>
            </ul>

                       </div>

                       <div className="flex flex-col flex-1 bg-[#0f1e3f] rounded-xl mx-auto justify-center pl-4">
                                                                            <h1 className="my-4 text-[20px] lg:text-[30px] font-bold leading-tight">Recenzii </h1>
                      <div className="flex items-center gap-4 mb-6">
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-6 h-6 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <span className="text-gray-400 text-sm">1 recenzii de</span>
            </div>
            <div className="space-y-4">
              <div className="border-l-4 border-blue-500 pl-4">
                <p className="text-gray-300">Excelent produs! Calitate superioară și performanță remarcabilă.</p>
                <p className="text-sm text-gray-500 mt-2">- Client verificat</p>
              </div>
            </div>

                       </div>

                       <div className="flex flex-1 bg-[#0f1e3f] rounded-xl mx-auto justify-center">
                                                                           <h1 className="my-4 text-[20px] lg:text-[30px] font-bold leading-tight">Produse Similare </h1>
                           

                       </div>

                
                </div> 
             


        </div>
    );
}