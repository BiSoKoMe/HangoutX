import axios from 'axios';
import { env } from '../config/env';

export const geocodeAddress = async (query: string) => {
  if (!env.googleMapsApiKey) {
    return null;
  }

  const { data } = await axios.get('https://maps.googleapis.com/maps/api/geocode/json', {
    params: {
      address: query,
      key: env.googleMapsApiKey,
    },
  });

  return data.results?.[0] ?? null;
};

