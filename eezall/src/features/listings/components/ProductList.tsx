
import React from 'react';
import { FlatList } from 'react-native';
import type { Listing } from '../types/listing.types';
import ProductCard from './ProductCard';

export default function ProductList({
  products,
  onProductPress,
}: {
  products: Listing[];
  onProductPress: (id: number) => void;
}) {
  return (
    <FlatList
      data={products}
      numColumns={2}
      keyExtractor={item => String(item.id)}
      renderItem={({ item }) => (
        <ProductCard
          product={item}
          onPress={() => onProductPress(item.id)}
        />
      )}
      contentContainerStyle={{ padding: 8 }}
    />
  );
}
