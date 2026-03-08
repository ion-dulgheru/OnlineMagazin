import { Button } from "@/components/ui/button";

export default function FullScreenFrame() {
  return (
    
    
    <div className="relative w-screen h-screen overflow-hidden">
        <div className="absolute top-10 left-4 z-50">
        <Button>
          Salut
        </Button>
      </div>

      {/* 2. Iframe-ul - ocupă tot fundalul */}
      <div className="fixed inset-0 w-full h-full">
        <iframe
          src="http://localhost:3000/"
          title="Full Screen Content"
          className="w-full h-full border-none"
          allow="autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
      </div>

  );
}