import Link from "next/link";
import Image from "next/image";
import imgUrl from "/public/🏚.svg"

export default function Notfound() {
  return (
    <div className="w-full h-117 flex flex-col justify-center items-center gap-4 font-inter">
        <Image src={imgUrl} alt="icon" width={50} height={50}/>
        <h1 className="text-[30px] leading-9 font-bold text-[#0F172A]">Product not found</h1>
        <p className="text-[16px] leading-6 text-[#475569]">This product does not exist or is no longer available.</p>
        <Link href="/products" className="bg-[#047857] text-[14px] leading-5 font-semibold text-white py-3 px-6 rounded-lg">View Products</Link>
    </div>
  )
}