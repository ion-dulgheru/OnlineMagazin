"use client";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function NotFound() {
    const router = useRouter();
    return (
        <div className="flex justify-center items-center h-screen flex-col  ">
            <Image src="/logo.png" alt="Not Found" width={150} height={150} className="mb-6"/>
            <div className="flex flex-col items-center border-2 border-red w-[500px] h-[250px] rounded-xl">
                <div><h1 className="text-[40px] mt-1">Not Found</h1></div>
                <div><h1 className="text-[20px] text-red-400 mt-4">Could not find the requested page.</h1></div>
                <Button onClick={()=> router.push('/')} className="bg-button1 w-[200px] mt-10"> <h1 className="text-negative">Back Home</h1></Button>
            </div>
        </div>
    );
}