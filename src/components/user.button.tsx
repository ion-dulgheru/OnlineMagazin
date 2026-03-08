// src/components/user-button.tsx
"use server";
import { auth } from "../auth";
import { UserButtonClient } from "./user.button.client";
import  Link  from "next/link";
import { Button } from "./ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "./ui/dropdown-menu";
import { signOutUser } from "@/lib/actions/user.actions";

export default async function UserButton() {
  const session = await auth();
     if(!session){
        
        return (
    
        <Button
  asChild
  className="w-[145px] h-[45px] rounded-xl bg-[#2A7B9B] text-white 
    hover:bg-neutral-800 text-[16px] font-medium whitespace-nowrap"
>
  <Link href="/login">
     Join / Log in
  </Link>
</Button>

      
        );
     }
     return (
       <DropdownMenu> 
        <DropdownMenuTrigger asChild>
        <Button
  asChild
  className="w-[35px] h-[35px] rounded-full bg-[#2A7B9B] text-white 
    hover:bg-neutral-800 text-[16px] font-medium whitespace-nowrap"
>
  <Link href="/login">
      {session.user?.name.charAt(0).toUpperCase() ?? 'User'} 
  </Link>
</Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem className="justify-center">Profile</DropdownMenuItem>
          <DropdownMenuItem className="justify-center">Settings</DropdownMenuItem>
          {
  session.user.role === 'admin' && (
    <DropdownMenuItem>
      <Link className='w-full' href='/admin/overview'>
        Admin
      </Link>
    </DropdownMenuItem>
  )
}
          
          <DropdownMenuItem><form action={signOutUser}>
              <Button className="text-negative justify-center">Logout</Button>
            </form></DropdownMenuItem>
        </DropdownMenuContent>

      </DropdownMenu>
        );
}