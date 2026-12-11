import { useCallback, useEffect, useState } from 'react';
import { listingService } from '../services/listingService';
import type { Listing } from '../types/listing.types';

export function useListings() {
  const [listings, setListings] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadListings = useCallback(async () => {
    try {
      setLoading(true);
      setError('');

      const response = await listingService.getAll();

      console.log(
        'LISTINGS RESPONSE:',
        JSON.stringify(response, null, 2),
      );

      setListings(response.results || []);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Unable to load listings',
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadListings();
  }, [loadListings]);

  return { listings, loading, error, refresh: loadListings };
}