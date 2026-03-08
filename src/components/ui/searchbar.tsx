import { Search, X } from "lucide-react";
import { useState } from "react";
import { Button } from "./button";

export default function Searchbar() {
  const [Open, setOpen] = useState(false);
  
  return (
    <div className="flex items-center gap-2">
      {!Open && (
        <input 
          type="text" 
          className="flex-grow h-[45px] focus:outline-none bg-white rounded-full dark:bg-button1 border-4 border-button1 hover:border-[#4575d2] px-4 min-w-0" 
          placeholder="Search" 
        />
      )}

      <Button 
        onClick={() => setOpen(!Open)} 
        variant="ghost"
      
        className="text-negative w-auto h-auto p-2"
      >
        {Open ? (
          <Search className="!w-[25px] !h-[25px]" />
        ) : (
          <X className="!w-[25px] !h-[25px]" />
        )}
      </Button>
    </div>
  );
}