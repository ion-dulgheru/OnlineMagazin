import Image from "next/image";
import { Button } from "../ui/button";
import Link from "next/link";

export default function ProductCard({ product }: { product: any }) {
    return (
        // w-full este esential pentru a respecta grila
        <Link href={`/product/${product.slug}`} className="w-full">
            <div className="h-[350px] w-full flex flex-col rounded-xl bg-gradient-to-r from-[#4e788b] to-[#25124b] 
                shadow-[0_0_15px_rgba(78,120,139,0.6),0_0_25px_rgba(56,69,107,0.5),0_0_35px_rgba(37,18,75,0.4)]
                hover:shadow-[0_0_25px_rgba(78,120,139,0.8),0_0_40px_rgba(56,69,107,0.7),0_0_55px_rgba(37,18,75,0.6)]
                transition-shadow duration-300 bg-product-card">

                <div className="relative h-full w-full rounded-[10px] overflow-hidden bg-white dark:bg-gray-900 
                                flex flex-col items-center px-1 md:px-4"> {/* Padding mic (px-1) pe mobil */}

                    {/* Imagine */}
                    <div className="w-full h-[180px] pt-4 flex items-center justify-center rounded-xl overflow-hidden">
                        <Image
                            src={product.images[0]}
                            alt={product.name}
                            width={600}
                            height={350}
                            className="object-contain w-auto h-full max-w-full max-h-full"
                        />
                    </div>

                    {/* Butoane Pret/Brand */}
                    {/* Folosim gap-1 si text mic pentru a incapea pe 2 coloane pe mobil */}
                    <div className="flex flex-wrap justify-center gap-1 md:gap-2 w-full mt-2">
                        <Button className='bg-[#1D3534] rounded-full h-[22px] md:h-[25px] px-2'>
                            <span className='text-[#30D06D] text-[10px] md:text-sm'>${product.price}</span>
                        </Button>
                        <Button className='bg-[#1D3534] rounded-full h-[22px] md:h-[25px] px-2'>
                            <span className='text-[#30D06D] text-[10px] md:text-sm truncate max-w-[60px] md:max-w-none'>
                                {product.brand}
                            </span>
                        </Button>
                    </div>

                    {/* Titlu */}
                    <div className="bg-transparent w-full px-1 mt-2 text-center">
                        <h1 className='text-xs md:text-[17px] text-negative truncate font-medium'>
                            {product.name}
                        </h1>
                    </div>

                    {/* Buton Adauga in cos */}
                    <div className="mt-auto mb-3 w-full px-2 md:px-4">
                        <div className="flex flex-col rounded-xl bg-gradient-to-r from-[#4e788b] to-[#25124b] p-[1px] md:p-[2px]">
                            <Button className='bg-product-card rounded-full h-[30px] md:h-[35px] w-full'>
                                <span className='text-negative text-[10px] md:text-sm font-bold'>Adauga</span>
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </Link>
    );
}