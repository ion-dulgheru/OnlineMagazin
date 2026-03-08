"use client";
import { Compass, Dot, Funnel, ListFilter } from "lucide-react";
import { Button } from "../ui/button";
import { useRouter } from "next/navigation";
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "../ui/dropdown-menu";
import Image from "next/image";
import Link from "next/link";

export default function Filter() {
    const router= useRouter();
    return(
        <div className="w-full  mt-10 flex flex-row  px-[100px] ">
           <div className="flex flex-wrap 
                gap-2           /* 320px+: 8px */
                min-[375px]:gap-3  /* 375px+: 12px */
                sm:gap-6        /* 640px+: 24px */
                md:gap-12       /* 768px+: 48px */
                lg:gap-20       /* 1024px+: 80px */
                xl:gap-[100px]  /* 1280px+: 100px */
                items-center justify-center 
                max-w-6xl mx-auto px-2 sm:px-4">
                      <Link href="/telefoane">
                     <div className="flex flex-col rounded-full items-center justify-center">
                        <Image src="/phone1.png" alt="Some Image" width={100} height={100} className="rounded-full" />
                        <h1>Telefoane</h1>
                     </div>
                     </Link>

                         <Link href="/telefoane">
                     <div className="flex flex-col w-[100px] h-[100px] rounded-full items-center justify-center">
                        <Image src="/headphone5.png" alt="Some Image" width={100} height={100} className="rounded-full" />
                        <h1>Audio</h1>
                     </div>
                     </Link>

                     <Link href="/telefoane">
                     <div className="flex  flex-col rounded-full items-center justify-center">
                        <Image src="/pc.jpg" alt="Some Image" width={100} height={100} className="rounded-full" />
                        <h1>PC</h1>
                     </div>
                     </Link>

                     <Link href="/telefoane">
                     <div className="flex flex-col rounded-full items-center justify-center">
                        <Image src="/joystick.jpg" alt="Some Image" width={100} height={100} className="rounded-full" />
                        <h1>Games</h1>
                     </div>
                     </Link>

                     <Link href="/telefoane">
                     <div className="flex flex-col rounded-full items-center justify-center">
                        <Image src="/home.jpg" alt="Some Image" width={100} height={100} className="rounded-full" />
                        <h1>Smart Home</h1>
                     </div>
                     </Link>

                          
                        





                    
                </div>
                 
              
                   
                   


        </div>
    );
}