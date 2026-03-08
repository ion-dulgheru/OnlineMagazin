import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { signUpDefaultValues } from "@/lib/constants";
import { signUpUser } from "@/lib/actions/user.actions";
import { useActionState } from "react";
import { useSearchParams } from "next/navigation";
import { useFormStatus } from "react-dom";
import Link from "next/link";
export default function SignUpForm() {
 
      const [data,action] = useActionState(signUpUser,{success:false ,
         message:' '});

          const searchParams = useSearchParams();
                     const callbackUrl = searchParams.get('callbackUrl') || '/';
          const SignUpButton = () => {
              const { pending } = useFormStatus();
              return ( 
                 <Button disabled={pending} className="bg-button1 text-negative text-[18px] rounded-full h-[55px] w-full">
                 {pending ? 'Submitting...' : 'Sign Up'}
            </Button>
                  );
          }
  return (
           <form  action={action} className="flex items-center justify-center mt-5 flex-col gap-6 w-full max-w-[650px]">
                       
                       <input type="hidden" name="callbackUrl" value={callbackUrl} />
                              <Input 
                            type="text" required
                            id="name" 
                            name="name"
                            autoComplete="name"
                            className="bg-button1 rounded-full h-[55px] w-full text-center" 
                            placeholder="Enter your username or email" 
                            defaultValue={signUpDefaultValues.name}
                        />

                        <Input 
                            type="email" required
                            id="email" 
                            name="email"
                            autoComplete="email"
                            className="bg-button1 rounded-full h-[55px] w-full text-center" 
                            placeholder="Enter your username or email" 
                            defaultValue={signUpDefaultValues.email}
                        />
                        <Input 
                            type="password" required
                            id="password" 
                         name="password"
                            autoComplete="password"
                            className="bg-button1 rounded-full h-[55px] w-full text-center" 
                            placeholder="Enter your password" 
                            defaultValue={signUpDefaultValues.password}
                        />
                        <Input 
                            type="password" required
                            id="confirmPassword" 
                         name="confirmPassword"
                            autoComplete="confirmPassword"
                            className="bg-button1 rounded-full h-[55px] w-full text-center" 
                            placeholder="Enter your password" 
                            defaultValue={signUpDefaultValues.confirmPassword}
                        />
                           {data && !data.success && (
                            <p className="text-red-500">{data.message}</p>
                        )}

                        <SignUpButton/>
                        <div className="text-sm text center text-muted-foreground">
                              Already have an account?
                               <Link href="/login" className="text-primary hover:underline ml-1">
                                   Login
                               </Link>
                        </div>
                    </form>





           
        
  );

}
