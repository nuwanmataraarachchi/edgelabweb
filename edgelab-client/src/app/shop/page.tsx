'use client';

import { useEffect, useMemo, useState } from 'react';
import { products } from '@/lib/products';
import { ProductGrid } from '@/components/storefront';

export default function Shop() {
  const [category, setCategory] = useState('All pieces');
  const [sort, setSort] = useState('Featured');
  const [price, setPrice] = useState('all');
  const [query, setQuery] = useState('');

  useEffect(() => {
    setQuery(new URLSearchParams(window.location.search).get('q') || '');
  }, []);

  const items = useMemo(() => {
    const rows = products.filter((product) => {
      const matchesCategory = category === 'All pieces' || product.category === category;
      const matchesPrice = price === 'all' || product.price <= Number(price);
      const matchesQuery = `${product.name} ${product.category}`.toLowerCase().includes(query.toLowerCase());
      return matchesCategory && matchesPrice && matchesQuery;
    });

    if (sort === 'Price: low to high') rows.sort((a, b) => a.price - b.price);
    if (sort === 'Price: high to low') rows.sort((a, b) => b.price - a.price);
    if (sort === 'Newest') rows.reverse();
    return rows;
  }, [category, price, query, sort]);

  return (
    <main className="container min-h-[60vh] pt-12 md:pt-20">
      <p className="eyebrow mb-3 text-[#819871]">THE EDGELAB COLLECTION</p>
      <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <h1 className="text-5xl tracking-[-.07em] md:text-7xl">Shop all.</h1>
        <p className="max-w-sm pb-1 text-sm leading-6 text-[#777]">
          Useful things, made with intention. Find what fits your routine.
        </p>
      </div>

      <div className="my-9 flex flex-col justify-between gap-4 border-y py-4 lg:flex-row lg:items-center">
        <div className="flex flex-wrap gap-x-5 gap-y-3">
          {['All pieces', 'Apparel', 'Journals', 'Accessories', 'Wall Art', 'Funded Trader'].map((item) => (
            <button
              key={item}
              onClick={() => setCategory(item)}
              className={`text-xs ${category === item ? 'font-bold text-black' : 'text-[#888] hover:text-black'}`}
            >
              {item}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-4">
          <label className="sr-only" htmlFor="price-filter">Filter by price</label>
          <select id="price-filter" value={price} onChange={(event) => setPrice(event.target.value)} className="w-fit bg-white text-xs outline-none">
            <option value="all">All prices</option>
            <option value="10000">Up to LKR 10,000</option>
            <option value="15000">Up to LKR 15,000</option>
            <option value="20000">Up to LKR 20,000</option>
          </select>
          <label className="sr-only" htmlFor="sort-products">Sort products</label>
          <select id="sort-products" value={sort} onChange={(event) => setSort(event.target.value)} className="w-fit bg-white text-xs outline-none">
            <option>Featured</option>
            <option>Newest</option>
            <option>Price: low to high</option>
            <option>Price: high to low</option>
          </select>
        </div>
      </div>

      <p className="mb-5 text-[11px] text-[#888]">
        {items.length} pieces{query ? ` matching “${query}”` : ''}
      </p>
      <ProductGrid items={items} />
      {items.length === 0 && <p className="py-20 text-center text-sm text-[#777]">Nothing found. Try another search.</p>}
    </main>
  );
}
