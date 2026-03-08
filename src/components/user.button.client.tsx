// src/components/user-button-client.tsx
"use client";
import Link from "next/link";
import { Button } from "./ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from "./ui/dropdown-menu";

interface UserButtonClientProps {
  session: any; // Replace with your session type
}

export function UserButtonClient({ session }: UserButtonClientProps) {
  if (!session) {
    return (
      <Link href="/login">
        <Button
          variant="outline"
          className="shrink-0 w-[145px] h-[45px] rounded-xl bg-[#2A7B9B] text-white 
            hover:bg-neutral-800 border-transparent text-[16px] font-medium 
            whitespace-nowrap"
        >
          Join/Log in
        </Button>
      </Link>
    );
  }

  return <h1>Salut</h1>;
}