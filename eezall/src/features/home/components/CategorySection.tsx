
import React from 'react';
import { View, Text } from 'react-native';

export default function CategorySection() {
  return (
    <View style={{ paddingHorizontal: 16, paddingVertical: 8 }}>
      <Text style={{ fontSize: 18, fontWeight: 'bold' }}>
        Explore Categories
      </Text>
      <Text style={{ marginTop: 8 }}>
        Electronics  •  Furniture  •  Vehicles  •  Appliances
      </Text>
    </View>
  );
}
