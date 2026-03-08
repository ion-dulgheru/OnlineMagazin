"use server";

import {prisma} from '@/lib/db';

export async function getLatestProducts(){
const data = await prisma.product.findMany({
    take:6,
    orderBy:{
        id:'desc'
    }
})
return data;

}
export async function getProductBySlug(slug:string){
    return await prisma.product.findFirst({
        where : {slug: slug},
    });
}

 