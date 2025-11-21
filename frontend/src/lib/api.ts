import { Deal, Place, Review, UserProfile } from '@/types';
import { mockDeals, mockPlaces, mockProfile, mockReviews } from './mockData';
import { authService } from './auth';

const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL ?? 'http://localhost:5000/api';

const fetchJson = async <T>(path: string, fallback: T, init?: RequestInit): Promise<T> => {
  try {
    const token = authService.getToken();
    // Use Headers to safely manage header mutations
    const headers = new Headers(init?.headers as HeadersInit);
    headers.set('Content-Type', 'application/json');

    if (token) {
      headers.set('Authorization', `Bearer ${token}`);
    }

    const res = await fetch(`${API_BASE}${path}`, {
      ...init,
      headers,
      next: { revalidate: 60 },
    });
    if (!res.ok) {
      console.error(`API Error: ${res.status} ${res.statusText} for ${path}`);
      throw new Error(res.statusText);
    }
    const data = await res.json();
    return data as T;
  } catch (error) {
    console.error(`Failed to fetch ${path}:`, error);
    return fallback;
  }
};

export const getPlaces = (query = '') =>
  fetchJson<Place[]>(`/places${query}`, mockPlaces);

export const getPlace = (id: string) =>
  fetchJson<{ place: Place; reviews: Review[] }>(`/places/${id}`, {
    place: mockPlaces[0],
    reviews: mockReviews,
  });

export const getCategories = () =>
  fetchJson<string[]>(`/places/categories`, []);

export const getCategoriesWithPlaces = () =>
  fetchJson<Array<{ category: string; places: Array<{ _id: string; name: string; href?: string }> }>>(
    `/places/categories/with-places`,
    []
  );

export const getPlacesByCategory = (category: string) =>
  fetchJson<Place[]>(`/places/category/${encodeURIComponent(category)}`, []);

export const getDeals = () => fetchJson<Deal[]>(`/deals`, mockDeals);

export const getProfile = () =>
  fetchJson<UserProfile>(`/profile`, mockProfile);

