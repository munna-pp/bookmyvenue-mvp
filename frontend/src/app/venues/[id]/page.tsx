import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { VenueCard } from "@/components/VenueCard";
import { venues } from "@/lib/venues";

export function generateStaticParams() { return venues.map((venue) => ({ id: venue.id })); }

export default async function VenueDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const venue = venues.find((item) => item.id === id);
  if (!venue) notFound();
  const related = venues.filter((item) => item.category === venue.category && item.id !== venue.id).slice(0, 3);
  return <main><section className="mx-auto max-w-7xl px-6 py-12"><div className="grid gap-4 lg:grid-cols-[1.4fr_.6fr]"><div className="relative h-[460px] overflow-hidden rounded-[2rem]"><Image src={venue.image} alt={venue.name} fill className="object-cover" priority /></div><div className="grid gap-4">{venue.gallery.map((image) => <div key={image} className="relative min-h-52 overflow-hidden rounded-[2rem]"><Image src={image} alt={`${venue.name} gallery`} fill className="object-cover" /></div>)}</div></div><div className="mt-10 grid gap-10 lg:grid-cols-[1fr_380px]"><article><p className="font-bold uppercase tracking-[.25em] text-[#C8481A]">{venue.city} · {venue.category}</p><h1 className="mt-3 text-5xl font-black">{venue.name}</h1><p className="mt-5 text-lg leading-8 text-[#5A3E28]">{venue.description}</p><h2 className="mt-10 text-3xl font-black">Amenities</h2><div className="mt-4 flex flex-wrap gap-3">{venue.amenities.map((amenity) => <span key={amenity} className="rounded-full bg-[#FDFAF6] px-4 py-2 font-semibold text-[#5A3E28]">{amenity}</span>)}</div><h2 className="mt-10 text-3xl font-black">Location Map</h2><div className="mt-4 rounded-3xl bg-[#C8B49A] p-8 text-[#1E120A]">Map preview: {venue.address}</div><h2 className="mt-10 text-3xl font-black">Related Venues</h2><div className="mt-5 grid gap-6 md:grid-cols-3">{related.map((item) => <VenueCard key={item.id} venue={item} />)}</div></article><aside className="premium-card h-fit rounded-3xl p-6"><p className="text-sm font-bold text-[#7A6050]">Starting from</p><p className="text-4xl font-black text-[#C8481A]">₹{venue.price.toLocaleString("en-IN")}</p><div className="mt-6 space-y-3 text-[#5A3E28]"><p><b>Capacity:</b> {venue.capacity} guests</p><p><b>Contact:</b> {venue.contact}</p><p><b>Address:</b> {venue.address}</p><p><b>Availability:</b> {venue.availableDates.join(", ")}</p></div><Link href={`/venues?city=${venue.city}`} className="mt-8 block rounded-2xl bg-[#C8481A] px-6 py-4 text-center font-black text-white">Book Now</Link></aside></div></section></main>;
}
