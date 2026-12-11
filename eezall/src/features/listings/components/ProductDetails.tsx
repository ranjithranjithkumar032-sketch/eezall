
import React from 'react';
import { View, Text, Image, ScrollView } from 'react-native';
import type { Listing } from '../types/listing.types';
import { formatCurrency } from '../../../shared/utils/formatCurrency';
import AppButton from '../../../shared/components/AppButton';

export default function ProductDetails({
  product,
  onBook,
}: {
  product: Listing;
  onBook: () => void;
}) {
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
