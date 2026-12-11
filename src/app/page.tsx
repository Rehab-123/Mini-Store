import { getProducts } from "@/Type";
import Image from "next/image"
import Link from "next/link";

export default async function page() {
    const AllProducts = await getProducts();
  return (
    <div className="w-full flex justify-center py-16.5 px-20">
        <div className="container leading-[100%]">
                <h1 className="font-bold font-inter text-[#141413] text-[40px] mb-12.5">our Products</h1>
                
                <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                {
                AllProducts.slice(0,6).map((el)=>(
                    <div key={el.id} className="border border-[#E8E6DD] rounded-xl bg-white">
                        <Image src={el.thumbnail} alt="Product Image" width={500} height={200} className="w-full h-65 object-contain bg-[#F3EFE6]"/>
                        <div className="py-5.5 px-5 ">
                            <p className="text-[#A3A299] font-bold font-inter text-[12px] mb-2.75">{el.category}</p>
                            <h2 className="text-[#141413] font-bold font-inter text-[17px] mb-6">{el.title}</h2>
                            <div className="flex justify-between items-center">
                                <h1 className="text-[#141413] font-bold font-inter text-[19px]">${el.price}</h1>
                                <Link href={`/products/${el.id}`} className="rounded-2xl text-white font-bold font-inter text-[13px] px-4 pt-3 pb-1.5 bg-[#D97757]">View details</Link>
                            </div>
                        </div>
                    </div>
                ))
                }
                </div>
        </div>
    </div>
  )
}
