import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuLabel, DropdownMenuGroup, DropdownMenuItem, DropdownMenuSeparator } from "@radix-ui/react-dropdown-menu";
import { Dot, Moon, Sun , SunMoon } from "lucide-react";
import { Button } from "./button";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { DropdownMenuCheckboxItem } from "@/components/ui/dropdown-menu";

export default function Toogle() {
    const { theme, setTheme } = useTheme();
    const [mounted, setMounted] = useState(false);
    useEffect(()  => {
               setMounted(true);
    }, []);
    if (!mounted) {
        return null;
    }

    return(
        <div className="flex relative gap-[12px] z-[2]">   
            <DropdownMenu >
                        <DropdownMenuTrigger asChild>
                            <Button variant="ghost" className="" >
                                {theme === "dark" ? ( <Moon className="!w-[25px] !h-[25px]"/>) : theme === "light" ? (<Sun className="w-[35px] h-[35px]"/>) : (<SunMoon className="w-[35px] h-[35px]"/>)}
                                
                                
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent className="bg-button1 flex relative mt-3 w-[150px] rounded-xl pt-[10px] px-[10px]" align="start" >
                      
                            <DropdownMenuGroup className="">
                                <DropdownMenuCheckboxItem checked={theme === "light"} onClick={()=> setTheme('light')}>
                                        Light
                                </DropdownMenuCheckboxItem  >

                                <DropdownMenuCheckboxItem checked={theme === "dark"} onClick={()=> setTheme('dark')} >
                                    Dark
                                </DropdownMenuCheckboxItem>

                                <DropdownMenuCheckboxItem checked={theme === "system"} onClick={()=> setTheme('system')}>
                                    System
                                </DropdownMenuCheckboxItem>
                                


                                
                                
                               
                            </DropdownMenuGroup>
                            
                        </DropdownMenuContent>
                    </DropdownMenu>
            
              </div>
    );
}