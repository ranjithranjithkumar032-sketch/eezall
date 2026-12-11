
import React from 'react';
import { Image, Pressable, Text, View } from 'react-native';
import type { Listing } from '../types/listing.types';
import { formatCurrency } from '../../../shared/utils/formatCurrency';
import { colors } from '../../../shared/theme/colors';

export default function ProductCard({
  product,
  onPress,
}: {
  product: Listing;
  onPress: () => void;
}) {
  const media = product.asset?.media || [];
  const image =
    media.find(item => item.is_primary) || media[0];

  const imageUrl = image?.image || image?.file || image?.media_url;

  return (
    <Pressable
      onPress={onPress}
      style={{
        flex: 1,
        margin: 6,
        backgroundColor: colors.white,
        borderRadius: 12,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: colors.border,
      }}>
      {imageUrl ? (
        <Image
          source={{ uri: imageUrl }}
          style={{ width: '100%', height: 130 }}
          resizeMode="cover"
        />
      ) : (
        <View style={{ height: 130, justifyContent: 'center', alignItems: 'center' }}>
          <Text>No Image</Text>
        </View>
      )}

      <View style={{ padding: 10 }}>
        <Text numberOfLines={2} style={{ fontWeight: 'bold', color: colors.text }}>
          {product.title}
        </Text>

        <Text style={{ color: colors.primary, marginTop: 6 }}>
          {formatCurrency(product.rental_price)} / {product.pricing_model || 'Rental'}
        </Text>

        <Text style={{ color: colors.muted, marginTop: 4 }}>
          {product.city || ''}
        </Text>
      </View>
    </Pressable>
  );
}
