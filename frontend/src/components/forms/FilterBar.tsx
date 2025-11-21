'use client';

import { Suspense } from 'react';
import { FilterBarContent } from './FilterBarContent';

export const FilterBar = () => (
  <Suspense fallback={<div className="card-premium p-6">Loading filters...</div>}>
    <FilterBarContent />
  </Suspense>
);
