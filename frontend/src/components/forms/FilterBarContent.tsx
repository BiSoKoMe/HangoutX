'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useState, useEffect } from 'react';
import { getCategories } from '@/lib/api';

export const FilterBarContent = () => {
  const router = useRouter();
  const params = useSearchParams();
  const [query, setQuery] = useState(params.get('q') ?? '');
  const [categories, setCategories] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState(params.get('category') ?? '');
  const [selectedCity, setSelectedCity] = useState(params.get('city') ?? '');

  useEffect(() => {
    const loadCategories = async () => {
      try {
        const data = await getCategories();
        setCategories(data);
      } catch (error) {
        console.error('Failed to load categories:', error);
      }
    };
    loadCategories();
  }, []);

  const applyFilters = () => {
    const searchParams = new URLSearchParams();
    if (query) {
      searchParams.set('q', query);
    }
    if (selectedCity) {
      searchParams.set('city', selectedCity);
    }
    if (selectedCategory) {
      searchParams.set('category', selectedCategory);
    }
    router.push(`/explore?${searchParams.toString()}`);
  };

  const clearFilters = () => {
    setQuery('');
    setSelectedCategory('');
    setSelectedCity('');
    router.push('/explore');
  };

  return (
    <div className="card-premium flex flex-col gap-4 p-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && applyFilters()}
          placeholder="Search cafés, cinemas, cultural hubs..."
          className="flex-1 rounded-apple border border-black/10 bg-white px-4 py-3 text-sm font-light text-black transition-all focus:border-black/20 focus:outline-none"
        />
        <div className="flex gap-3">
          <button
            type="button"
            onClick={applyFilters}
            className="btn-primary"
          >
            Search
          </button>
          {(query || selectedCity || selectedCategory) && (
            <button
              type="button"
              onClick={clearFilters}
              className="rounded-apple border border-black/10 bg-white px-4 py-2 text-sm font-light text-black transition-all hover:border-black/20 hover:bg-black/5"
            >
              Clear
            </button>
          )}
        </div>
      </div>
      <div className="flex flex-wrap gap-3">
        <select
          value={selectedCity}
          onChange={(e) => setSelectedCity(e.target.value)}
          className="rounded-apple border border-black/10 bg-white px-4 py-2 text-sm font-light text-black transition-all focus:border-black/20 focus:outline-none"
        >
          <option value="">All Cities</option>
          {['Ulaanbaatar', 'Dornogovi', 'Darkhan'].map((city) => (
            <option key={city} value={city}>
              {city}
            </option>
          ))}
        </select>
        {categories.length > 0 && (
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="rounded-apple border border-black/10 bg-white px-4 py-2 text-sm font-light text-black transition-all focus:border-black/20 focus:outline-none"
          >
            <option value="">All Categories</option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        )}
      </div>
    </div>
  );
};

