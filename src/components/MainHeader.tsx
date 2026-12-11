import Link from "next/link";
import { GoDotFill } from "react-icons/go";


export default function MainHeader() {
    const LinkStyle = "font-inter text-[15px] leading-[100%] text-[#605F5B] hover:text-[#141413]";
  return (
    <div className="w-full flex justify-center py-5 px-20 border-b border-[#E8E6DD]">
        <div className="container flex justify-between items-center">
            <div className="flex gap-1">
                <GoDotFill className="text-[#D97757]"/>
                <h3 className="font-bold text-[22px] text-[#141413] leading-[100%] font-inter">Mini Store</h3>
            </div>

            <nav className="flex gap-8">
                <Link href="/" className={LinkStyle}>Home</Link>
                <Link href="/products" className={LinkStyle}>Products</Link>
                <Link href="/about" className={LinkStyle}>About</Link>
            </nav>
        </div>
    </div>
  )
}
