'use client';

import { useRouter } from "next/navigation";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import SignUpForm from "../signUpform";
import Link from "next/dist/client/link";

export default function LoginPage() {
    const router = useRouter();
    const pathname= usePathname();
    return (
        <div className="flex flex-row bg-background min-h-screen ">
           
                    
            <div className="w-full lg:w-[900px]">
                <div className="flex flex-col h-screen">
                         
                    
                    <div className="flex-grow flex justify-center flex-col items-center px-4 mt-[30px]">
                         <div className="justify-center pb-[50px] 2 flex flex-row gap-10">
                         <Link href="/login">
                            <Button>
                                <h1 className={pathname === '/login' ? "text-[25px] border-b-2 border-[#2b799c] text-negative" : "text-[25px] text-negative"}>
                                    Login
                                </h1>
                            </Button>
                        </Link>

                        <Link href="/register">
                            <Button>
                                <h1 className={pathname === '/register' ? "text-[25px] border-b-2 border-[#2b799c] text-negative" : "text-[25px] text-negative"}>
                                    Register
                                </h1>
                            </Button>
                        </Link>
                    </div>

                        <div className="flex flex-row items-center gap-2">
                            <h1 className="text-[45px]">Join Bit Horizon</h1>
                        </div>

                          <SignUpForm />
                        
                        <h1 className="text-[20px] text-[#86888d] mt-[20px]">or</h1>

                        <div className="flex flex-col gap-4 w-full max-w-[650px] mt-[25px]">
                            <Button className="bg-button1 rounded-full h-[65px] w-full flex items-center justify-center gap-3">
                                <Image src="/facebook.png" alt="Facebook" width={25} height={25} />
                                <span className="text-[20px] text-negative">Continue with Facebook</span>
                            </Button>
                            <Button className="bg-button1 rounded-full h-[65px] w-full flex items-center justify-center gap-3">
                                <Image src="/google.png" alt="Google" width={25} height={25} />
                                <span className="text-[20px] text-negative">Continue with Google</span>
                            </Button>
                            <Button className="bg-button1 rounded-full h-[65px] w-full flex items-center justify-center gap-3">
                                <Image src="/apple.png" alt="Apple" width={40} height={30} />
                                <span className="text-[20px] text-negative">Continue with Apple</span>
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
             <div className="hidden min-[1300px]:block">
                <Image 
                    src="/Bit Horizon.png" 
                    alt="Login Illustration" 
                    width={1000} 
                    height={950} 
                    className="w-[1000px] h-screen object-cover"
                />
            </div>
        </div>
    );
}