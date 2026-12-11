
import React from 'react';
import { View, Text, Image, ScrollView } from 'react-native';

import type { Listing } from './src/features/listings/types/listing.types';
import { formatCurrency } from './src/shared/utils/formatCurrency';
import AppButton from './src/shared/components/AppButton';

export default function ProductDetails({
  product,
  onBook,
}: {
  product?: Listing | null;
  onBook: () => void;
}) {
  // Check product before accessing its properties
  if (!product) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text style={{ fontSize: 18, fontWeight: 'bold' }}>
          Product details not available
        </Text>
        <Text>Please try again.</Text>
      </View>
    );
  }

  const media = product.asset?.media || [];
  const image = media.find(item => item.is_primary) || media[0];
  const imageUrl = image?.image || image?.file || image?.media_url;

  return (
    <ScrollView style={{ flex: 1, padding: 16 }}>
      {imageUrl ? (
        <Image
          source={{ uri: imageUrl }}
          style={{ height: 240, width: '100%' }}
          resizeMode="cover"
        />
      ) : null}

      <Text style={{ fontSize: 22, fontWeight: 'bold', marginTop: 16 }}>
        {product.title}
      </Text>

      <Text style={{ fontSize: 20, marginTop: 10 }}>
        {formatCurrency(product.rental_price)} / {product.pricing_model}
      </Text>

      <Text style={{ marginTop: 12 }}>{product.description}</Text>

      <Text style={{ marginTop: 12 }}>
        Location: {product.area}, {product.city}
      </Text>

      <View style={{ marginTop: 20 }}>
        <AppButton title="Book Now" onPress={onBook} />
      </View>
    </ScrollView>
  );
}
