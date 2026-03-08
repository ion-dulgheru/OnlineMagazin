import ProductCard from "./productCard";

export default function ProductList({ data, title }: { data: any, title?: string }) {
    return (
        <div className="flex w-full px-4 md:px-[50px] lg:px-[100px] py-[50px] justify-center items-center">
            {data.length > 0 ? (
                // AICI SUNT CELE 3 TREPTE:
                // 1. grid-cols-1 (Default: 0px -> 489px) - 1 produs
                // 2. min-[490px]:grid-cols-2 (490px -> 699px) - 2 produse
                // 3. min-[700px]:grid-cols-3 (700px+) - 3 produse
                <div className="grid grid-cols-1 min-[490px]:grid-cols-2 min-[700px]:grid-cols-3 gap-4 w-full max-w-7xl">
                    {data.map((product: any) => (
                        <ProductCard key={product.slug} product={product} />
                    ))}
                </div>
            ) : (
                <div>
                    <p>No products available</p>
                </div>
            )}
        </div>
    );
}