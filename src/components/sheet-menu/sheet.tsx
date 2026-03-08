import { Sheet, SheetTrigger, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { Button } from "../ui/button";
import { EllipsisVertical } from "lucide-react";
export default function SheetMenu() {
  return (
    
    <Sheet>
    <SheetTrigger asChild>
      <Button className="bg-background text-reverese"><EllipsisVertical /></Button>
    </SheetTrigger>
    <SheetContent>
      <SheetHeader>
        <SheetTitle className="">Sheet Title</SheetTitle>
        <SheetDescription>
          This is a description that provides additional context about the sheet
          content.
        </SheetDescription>
      </SheetHeader>
    </SheetContent>
  </Sheet>
  );
}