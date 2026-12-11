
import React, { useEffect, useState } from 'react';
import { View, Text } from 'react-native';
import { API_ENDPOINTS } from '../../shared/constants/api';
import { apiRequest } from '../../shared/services/apiClient';
import type { Listing } from '../../features/listings/types/listing.types';
import ProductDetails from '../../features/listings/components/ProductDetails';
import AppLoader from '../../shared/components/AppLoader';

export default function ProductDetailsScreen({ route, navigation }: any) {
  const { id } = route.params;
  const [product, setProduct] = useState<Listing | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiRequest<any>(API_ENDPOINTS.LISTINGS)
      .then(response => {
        const found = response.results.find(
          (item: Listing) => item.id === Number(id),
        );
        setProduct(found || null);
      })
      .catch(() => setProduct(null))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <AppLoader />;

  if (!product) {
    return (
      <View style={{ padding: 20 }}>
        <Text>Product not found.</Text>
      </View>
    );
  }

  return (
    <ProductDetails
      product={product}
      onBook={() => navigation.navigate('Booking', { id: product.id })}
    />
  );
}
