"use client";

import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuPortal, DropdownMenuSeparator, DropdownMenuSub, DropdownMenuSubContent, DropdownMenuSubTrigger, DropdownMenuTrigger } from "@radix-ui/react-dropdown-menu";
import { Button } from "./ui/button";
import { DropdownMenuShortcut } from "./ui/dropdown-menu";
import { BookMarked, BookUser, CircleDollarSign, Compass, Dot, EllipsisVertical, Search, ShoppingCart, TrendingUp } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import Searchbar from "./ui/searchbar";
import Toogle from "./ui/toogle";
import { SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import Sheet from "./sheet-menu/sheet";
import SheetMenu from "./sheet-menu/sheet";
import Head from "next/head";
import { use } from "react";
import Logo from "./ui/Logo";


export default function headerClient() {    
  return (
    <div className="flex h-[43px] mb-[17px] ">
                   
                        
                   
                    <Link href="/" className="px-[10px]">
                       <Logo />
                    </Link>
                    
                    <div className="top-0 flex gap-[12px] w-full">
                        

                        
                       

                       
                       <div className="flex flex-row ml-auto">
                         
                        <Searchbar />
                        <Toogle />
                        </div>
                        <div className="md:hidden">
                            <SheetMenu/>
                        </div>

                               { // <UserButton />
                                  }
                    </div>
                </div>
  );
}