import Link from "next/link";

export default function Footer() {
    const LinkStyle = "font-inter text-[15px] leading-[100%] text-[#605F5B] hover:text-[#141413]";
  return (
    <div className="w-full flex justify-center py-6.5 px-20 border-t border-[#E8E6DD]">
        <div className="container flex justify-between">
            <p className="text-[#A3A299] text-[13px] leading-[100%] font-inter">© 2026 Mini Store — built with Next.js</p>

            <nav className="flex gap-8">
                <Link href="/" className={LinkStyle}>Home</Link>
                <Link href="/products" className={LinkStyle}>Products</Link>
                <Link href="/about" className={LinkStyle}>About</Link>
            </nav>
        </div>
    </div>
  )
}
