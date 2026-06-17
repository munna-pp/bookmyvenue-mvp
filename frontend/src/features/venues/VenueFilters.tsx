"use client";

import { useMemo, useState } from "react";
import { VenueCard } from "@/components/VenueCard";
import { categories, cities, venues } from "@/lib/venues";

const pageSize = 6;

export function VenueFilters({ initialSearch = "", initialCity = "" }: { initialSearch?: string; initialCity?: string }) {
  const [search, setSearch] = useState(initialSearch);
  const [city, setCity] = useState(initialCity);
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState("asc");
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => venues.filter((venue) => venue.name.toLowerCase().includes(search.toLowerCase())).filter((venue) => !city || venue.city.toLowerCase() === city.toLowerCase()).filter((venue) => !category || venue.category === category).sort((a, b) => (sort === "asc" ? a.price - b.price : b.price - a.price)), [search, city, category, sort]);
  const pages = Math.max(Math.ceil(filtered.length / pageSize), 1);
  const visible = filtered.slice((page - 1) * pageSize, page * pageSize);

  return <section><div className="premium-card grid gap-4 rounded-3xl p-5 md:grid-cols-4"><input value={search} onChange={(event) => { setSearch(event.target.value); setPage(1); }} placeholder="Search by name" className="rounded-2xl border border-[#C8B49A] px-4 py-3" /><select value={city} onChange={(event) => { setCity(event.target.value); setPage(1); }} className="rounded-2xl border border-[#C8B49A] px-4 py-3"><option value="">All cities</option>{cities.map((item) => <option key={item}>{item}</option>)}</select><select value={category} onChange={(event) => { setCategory(event.target.value); setPage(1); }} className="rounded-2xl border border-[#C8B49A] px-4 py-3"><option value="">All categories</option>{categories.map((item) => <option key={item}>{item}</option>)}</select><select value={sort} onChange={(event) => setSort(event.target.value)} className="rounded-2xl border border-[#C8B49A] px-4 py-3"><option value="asc">Price: Low to high</option><option value="desc">Price: High to low</option></select></div><div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">{visible.map((venue) => <VenueCard key={venue.id} venue={venue} />)}</div>{visible.length === 0 && <div className="mt-8 rounded-3xl bg-white p-10 text-center text-[#7A6050]">No venues match your filters.</div>}<div className="mt-10 flex items-center justify-center gap-3"><button disabled={page === 1} onClick={() => setPage((value) => Math.max(value - 1, 1))} className="rounded-full border px-5 py-2 disabled:opacity-40">Previous</button><span className="font-bold">Page {page} of {pages}</span><button disabled={page === pages} onClick={() => setPage((value) => Math.min(value + 1, pages))} className="rounded-full border px-5 py-2 disabled:opacity-40">Next</button></div></section>;
}
