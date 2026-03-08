import Image from "next/image";

export default function Under_product() {
    return (
        <div className="mt-1 mx-[100px]">
            {/* Wrapper cu gradient border și glow */}
            <div className="relative rounded-xl p-[2px] bg-gradient-to-r from-[#4e788b] to-[#25124b] 
 shadow-[0_0_15px_rgba(78,120,139,0.6),0_0_25px_rgba(56,69,107,0.5),0_0_35px_rgba(37,18,75,0.4)]
 hover:shadow-[0_0_25px_rgba(78,120,139,0.8),0_0_40px_rgba(56,69,107,0.7),0_0_55px_rgba(37,18,75,0.6)]
 transition-shadow duration-300">
                
                {/* Container pentru imagine + content absolut */}
                <div className="relative rounded-[10px] overflow-hidden bg-white dark:bg-gray-900">
                    <Image 
                        src="/under_product.png" 
                        alt="Intro Image" 
                        width={2944} 
                        height={1281}  
                        className="w-full  object-cover"
                    />
                    
                
                </div>
            </div>
        </div>
    );
}