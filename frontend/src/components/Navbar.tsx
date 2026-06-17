import Link from "next/link";

export function Navbar() {
  return <header className="sticky top-0 z-50 border-b border-[#E8DCCD] bg-[#FDFAF6]/90 backdrop-blur"><nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4"><Link href="/" className="text-2xl font-black text-[#1E120A]">BookMyVenue</Link><div className="hidden gap-8 text-sm font-semibold text-[#5A3E28] md:flex"><Link href="/venues">Venues</Link><a href="/#categories">Categories</a><a href="/#testimonials">Testimonials</a></div><Link href="/venues" className="rounded-full bg-[#C8481A] px-5 py-2 text-sm font-bold text-white shadow-lg">Book Now</Link></nav></header>;
}
