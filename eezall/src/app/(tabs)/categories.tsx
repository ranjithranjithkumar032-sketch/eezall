
import React from 'react';
import { View, Text } from 'react-native';

export default function CategoriesScreen() {
  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text style={{ fontSize: 22, fontWeight: 'bold' }}>Categories</Text>
      <Text style={{ marginTop: 12 }}>
        Electronics, Furniture, Vehicles, Appliances
      </Text>
    </View>
  );
}
