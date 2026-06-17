import { Suspense } from "react";
import { VenueFilters } from "@/features/venues/VenueFilters";

export default async function VenuesPage({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const params = await searchParams;
  return <main className="mx-auto max-w-7xl px-6 py-14"><div className="mb-10"><p className="font-bold uppercase tracking-[.25em] text-[#C8481A]">Venue marketplace</p><h1 className="mt-3 text-5xl font-black">Browse venues</h1><p className="mt-4 max-w-2xl text-[#7A6050]">Search, filter, sort and paginate premium venues across cities and categories.</p></div><Suspense fallback={<div className="grid gap-6 md:grid-cols-3">{Array.from({ length: 6 }).map((_, index) => <div key={index} className="h-80 animate-pulse rounded-3xl bg-[#E8DCCD]" />)}</div>}><VenueFilters initialSearch={params.search || ""} initialCity={params.city || ""} /></Suspense></main>;
}
