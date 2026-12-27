import { useEffect, useMemo, useState } from 'react';
import {
  HAIR_CONCERNS,
  HAIR_TYPES,
  PRODUCT_TYPES,
  PRODUCTS,
} from '../data/storeData';
import { SmallLeafIcon } from '../components/Icons';
import { ProductCard } from '../components/ProductCard';

interface ShopPageProps {
  initialConcern?: string;
}

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating';

export function ShopPage({ initialConcern }: ShopPageProps) {
  const [selectedType, setSelectedType] = useState<string>('All');
  const [concern, setConcern] = useState<string>(initialConcern || 'Any');
  const [priceFilter, setPriceFilter] = useState<string>('Any');
  const [hairType, setHairType] = useState<string>('Any');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [visibleCount, setVisibleCount] = useState<number>(3);

  useEffect(() => {
    if (initialConcern) {
      setConcern(initialConcern);
    } else {
      setConcern('Any');
    }
    setVisibleCount(3);
  }, [initialConcern]);

  const filtered = useMemo(() => {
    const list = PRODUCTS.filter((p) => {
      if (selectedType !== 'All' && p.type !== selectedType) return false;
      if (concern !== 'Any' && !p.concerns.includes(concern as never)) return false;
      if (hairType !== 'Any' && !p.hairTypes.includes(hairType as never)) return false;
      if (priceFilter === 'under-700' && p.price >= 700) return false;
      if (priceFilter === '700-plus' && p.price < 700) return false;
      return true;
    });

    const sorted = [...list];
    if (sortBy === 'price-asc') sorted.sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') sorted.sort((a, b) => b.price - a.price);
    if (sortBy === 'rating') sorted.sort((a, b) => b.rating - a.rating);
    return sorted;
  }, [selectedType, concern, priceFilter, hairType, sortBy]);

  const shown = filtered.slice(0, visibleCount);

  const resetFilters = () => {
    setSelectedType('All');
    setConcern('Any');
    setPriceFilter('Any');
    setHairType('Any');
    setSortBy('featured');
    setVisibleCount(3);
    if (window.location.hash !== '#shop') {
      window.location.hash = '#shop';
    }
  };

  return (
    <div>
      {/* Header band */}
      <section className="bg-[#f8f5ee] border-b border-[#dfd8ca] py-16 text-center px-6">
        <span className="eyebrow">
          <SmallLeafIcon className="w-3.5 h-3.5 text-[#c6a66a]" />
          The Roots Collection
        </span>
        <h1 className="mt-3 font-serif text-4xl sm:text-5xl text-[#1f3d2b]">
          Shop Ayurvedic Haircare
        </h1>
        <p className="mt-3 text-sm sm:text-base text-[#5c635c] max-w-lg mx-auto">
          Build an everyday ritual around what your hair needs.
        </p>
      </section>

      <section className="max-w-7xl mx-auto px-6 lg:px-8 py-12 lg:py-16">
        {/* Category Pill Buttons */}
        <div className="flex flex-wrap items-center gap-2.5 pb-6 border-b border-[#e5dfd2]">
          {['All Products', ...PRODUCT_TYPES].map((label) => {
            const value = label === 'All Products' ? 'All' : label;
            const active = selectedType === value;
            return (
              <button
                key={label}
                type="button"
                onClick={() => {
                  setSelectedType(value);
                  setVisibleCount(4);
                }}
                className={`px-4 py-2 text-xs font-medium tracking-[0.06em] uppercase border transition-colors rounded-[2px] ${
                  active
                    ? 'bg-[#1f3d2b] text-[#f8f5ee] border-[#1f3d2b]'
                    : 'bg-transparent text-[#292929] border-[#d6cfc0] hover:border-[#1f3d2b]'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        {/* 5 Filter Dropdowns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 py-6 border-b border-[#e5dfd2]">
          <label className="flex flex-col gap-1.5 text-xs text-[#5c635c]">
            <span className="uppercase tracking-[0.12em]">Hair concern</span>
            <select
              value={concern}
              onChange={(e) => {
                setConcern(e.target.value);
                setVisibleCount(4);
              }}
              className="bg-white border border-[#dfd8ca] px-3 py-2.5 text-sm text-[#292929] focus:outline-none focus:border-[#1f3d2b]"
            >
              <option value="Any">Any</option>
              {HAIR_CONCERNS.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-1.5 text-xs text-[#5c635c]">
            <span className="uppercase tracking-[0.12em]">Product type</span>
            <select
              value={selectedType}
              onChange={(e) => {
                setSelectedType(e.target.value);
                setVisibleCount(4);
              }}
              className="bg-white border border-[#dfd8ca] px-3 py-2.5 text-sm text-[#292929] focus:outline-none focus:border-[#1f3d2b]"
            >
              <option value="All">Any</option>
              {PRODUCT_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-1.5 text-xs text-[#5c635c]">
            <span className="uppercase tracking-[0.12em]">Price</span>
            <select
              value={priceFilter}
              onChange={(e) => {
                setPriceFilter(e.target.value);
                setVisibleCount(4);
              }}
              className="bg-white border border-[#dfd8ca] px-3 py-2.5 text-sm text-[#292929] focus:outline-none focus:border-[#1f3d2b]"
            >
              <option value="Any">Any</option>
              <option value="under-700">Under ₹700</option>
              <option value="700-plus">₹700 and above</option>
            </select>
          </label>

          <label className="flex flex-col gap-1.5 text-xs text-[#5c635c]">
            <span className="uppercase tracking-[0.12em]">Hair type</span>
            <select
              value={hairType}
              onChange={(e) => {
                setHairType(e.target.value);
                setVisibleCount(4);
              }}
              className="bg-white border border-[#dfd8ca] px-3 py-2.5 text-sm text-[#292929] focus:outline-none focus:border-[#1f3d2b]"
            >
              <option value="Any">Any</option>
              {HAIR_TYPES.map((h) => (
                <option key={h} value={h}>
                  {h}
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-1.5 text-xs text-[#5c635c]">
            <span className="uppercase tracking-[0.12em]">Sort by</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="bg-white border border-[#dfd8ca] px-3 py-2.5 text-sm text-[#292929] focus:outline-none focus:border-[#1f3d2b]"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: low to high</option>
              <option value="price-desc">Price: high to low</option>
              <option value="rating">Top rated</option>
            </select>
          </label>
        </div>

        {/* Count readout + reset */}
        <div className="flex items-center justify-between py-6 text-sm text-[#5c635c]">
          <span>
            Showing {shown.length} of {filtered.length} products
          </span>
          <button
            type="button"
            onClick={resetFilters}
            className="text-[#1f3d2b] underline underline-offset-4 hover:text-[#4e604b] text-xs font-medium"
          >
            Reset filters
          </button>
        </div>

        {/* Product Grid */}
        {shown.length === 0 ? (
          <div className="py-20 text-center bg-[#f8f5ee] border border-[#e3dccf]">
            <p className="font-serif text-xl text-[#1f3d2b]">
              No rituals match those filters.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="btn-outline mt-5 px-6 py-2.5 text-xs uppercase tracking-[0.08em]"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-12">
            {shown.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}

        {/* Load More */}
        {visibleCount < filtered.length && (
          <div className="mt-14 text-center">
            <button
              type="button"
              onClick={() => setVisibleCount(filtered.length)}
              className="btn-outline px-8 py-3"
            >
              Load More
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
