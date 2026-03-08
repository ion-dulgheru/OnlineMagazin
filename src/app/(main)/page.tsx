import ProductList from "@/components/product/productList";
import Filter from "../../components/filters/filter";
import Intro from "../../components/ui/intro";
import {getLatestProducts} from '@/lib/actions/product.actions';
// app/page.tsx


export default async function Home() {
  const latest=await getLatestProducts();
  return (
    <div className="w-full" >
      <Intro />
      <Filter />
                         <ProductList data={latest} title="Laptops" />

    </div>
  );
}