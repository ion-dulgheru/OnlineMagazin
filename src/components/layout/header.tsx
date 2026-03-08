import HeaderClient from "../header.client";
import UserButton from "../user.button";


export function Header() {
    return (
        <header className=" w-full">
            <div className="flex flex-row pt-[20px] pb-[25px] px-[150px] ">
                {/* Secțiunea cu "Salut" */}
                
                
                <div className="flex-grow">
                 <HeaderClient />
                </div>
                
                          <div className="ml-auto">
                             <UserButton />
                            </div>
            </div>
        </header>
    );
}