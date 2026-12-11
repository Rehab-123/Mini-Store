import { getProducts } from "@/Type";
import Link from "next/link";
import { FaArrowLeft } from "react-icons/fa6";
import Image from "next/image";
import { notFound } from "next/navigation";


export default async function page({params} : {params: Promise<{ id: number }>;} ) {
    const Products = await getProducts();
    const {id} = await params;
    const product = Products.find((el)=>(el.id == id))
    if (!product) {
    notFound();
}
  return (
    <div className="w-full flex justify-center py-6.75 px-20">
        <div className="container font-inter leading-[100%]">
            <Link href = "/products" className="text-[14px] text-[#605F5B] mb-8 flex items-center gap-1.25">
                <FaArrowLeft/>
                <p>Back to products</p>
            </Link>
            <div className="flex flex-col lg:flex-row gap-14">
                <Image src={product.thumbnail} alt="Product Image" width={500} height={100} className="rounded-xl object-contain bg-[#F0ECE1]"/>
                <div>
                    <p className="text-[12px] text-[#A3A299] font-bold mb-5.75">{product?.category}</p>
                    <h1 className="text-[34px] font-bold text-[#141413] mb-7">{product?.title}</h1>
                    <h2 className="text-[#141413] font-bold text-[28px] mb-8">${product?.price}</h2>
                    <p className="text-[#45443F] text-[15px] mb-7.75 w-118.25 leading-6.25">{product?.description}</p>
                    <div className="flex w-50.5 justify-between items-center mb-11.5">
                        <button className="rounded-3xl text-white font-bold font-inter text-[13px] bg-[#D97757] py-3.5 px-7">Add to cart</button>
                        {
                            (product.stock > 0) ? 
                            <p className="font-bold text-[13px] text-[#10B981]">In stock</p>
                            : 
                            <p className="text-red-600 font-bold text-[13px]">Out Of Stock</p>
                        }
                    </div>
                    <div className="border-t border-[#E8E6DD] pt-6 mb-4">
                        <div className="text-[13px] flex justify-between">
                            <p className="text-[#605F5B]">SKU</p>
                            <p className="text-[#141413]">{product?.sku}</p>
                        </div>
                        <div className="text-[13px] flex justify-between">
                            <p className="text-[#605F5B]">Category</p>
                            <p className="text-[#141413]">{product?.category}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}
