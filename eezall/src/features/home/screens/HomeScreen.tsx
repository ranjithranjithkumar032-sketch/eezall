
import React, { useMemo, useState } from 'react';
import { View, Text } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import HomeHeader from '../components/HomeHeader';
import HomeBanner from '../components/HomeBanner';
import SearchBar from '../components/SearchBar';
import CategorySection from '../components/CategorySection';

import ProductList from '../../listings/components/ProductList';
import { useListings } from '../../listings/hooks/useListings';
import AppLoader from '../../../shared/components/AppLoader';
import ErrorState from '../../../shared/components/ErrorState';
import EmptyState from '../../../shared/components/EmptyState';

type Props = NativeStackScreenProps<any>;

export default function HomeScreen({ navigation }: Props) {
  const [search, setSearch] = useState('');
  const { listings, loading, error, refresh } = useListings();
  console.log('HOME LISTINGS:', listings);
  console.log('HOME ERROR:', error);
  console.log('HOME LOADING:', loading);

  const filtered = useMemo(() => {
    const query = search.toLowerCase().trim();

    if (!query) return listings;

    return listings.filter(item =>
      `${item.title} ${item.asset?.name} ${item.city} ${item.asset?.category?.name}`
        .toLowerCase()
        .includes(query),
    );
  }, [listings, search]);

  if (loading) return <AppLoader />;

  return (
    <View style={{ flex: 1, backgroundColor: '#F8FAFC' }}>
      <HomeHeader onLogin={() => navigation.navigate('Login')} />
      <HomeBanner />
      <SearchBar value={search} onChange={setSearch} />
      <CategorySection />

      <Text style={{ fontSize: 20, fontWeight: 'bold', padding: 16 }}>
        Available Rentals
      </Text>

      {error ? (
        <ErrorState message={error} onRetry={refresh} />
      ) : filtered.length === 0 ? (
        <EmptyState />
      ) : (
        <ProductList
          products={filtered}
          onProductPress={(id) => navigation.navigate('ProductDetails', { id })}
        />
      )}
    </View>
  );
}
