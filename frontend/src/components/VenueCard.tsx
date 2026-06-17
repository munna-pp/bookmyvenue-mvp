import Image from "next/image";
import Link from "next/link";
import type { Venue } from "@/types/venue";

export function VenueCard({ venue }: { venue: Venue }) {
  return <Link href={`/venues/${venue.id}`} className="premium-card group overflow-hidden rounded-3xl"><div className="relative h-56"><Image src={venue.image} alt={venue.name} fill className="object-cover transition duration-500 group-hover:scale-105" /></div><div className="p-5"><div className="flex justify-between gap-3"><h3 className="text-xl font-black text-[#1E120A]">{venue.name}</h3><span className="text-sm font-bold text-[#A07020]">★ {venue.rating}</span></div><p className="mt-2 text-sm text-[#7A6050]">{venue.city} · {venue.category} · {venue.capacity} guests</p><p className="mt-4 font-black text-[#C8481A]">₹{venue.price.toLocaleString("en-IN")}</p></div></Link>;
}
