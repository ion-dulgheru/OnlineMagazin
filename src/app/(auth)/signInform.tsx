
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import { signInWithCredentials } from "@/lib/actions/user.actions";
import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { useSearchParams } from "next/navigation";
export default function SignInForm() {
    const [data,action] = useActionState(signInWithCredentials,{success:false ,
         message:' '});

         const searchParams = useSearchParams();
            const callbackUrl = searchParams.get('callbackUrl') || '/';

    const SignInButton = () => {
          const { pending } = useFormStatus();
          return (
            <Button disabled={pending} className="bg-button1 text-negative text-[18px] rounded-full h-[55px] w-full">
                 {pending ? 'Signing in...' : 'Login'}
            </Button>
          );
    }
    return (
    <form  action={action} className="flex items-center justify-center mt-5 flex-col gap-6 w-full max-w-[650px]">
                       
                       <input type="hidden" name="callbackUrl" value={callbackUrl} />
                        <Input 
                            type="email" required
                            id="email" 
                            name="email"
                            autoComplete="email"
                            className="bg-button1 rounded-full h-[55px] w-full text-center" 
                            placeholder="Enter your username or email" 
                        />
                        <Input 
                            type="password" required
                            id="password" 
                         name="password"
                            autoComplete="password"
                            className="bg-button1 rounded-full h-[55px] w-full text-center" 
                            placeholder="Enter your password" 
                        />
                        <SignInButton/>
                        <div className="text-sm text center text-muted-foreground">
                              Don&apos;t have an account?
                               <Link href="/register" className="text-primary hover:underline ml-1">
                                   Register
                               </Link>
                        </div>
                    </form>
    );
}
