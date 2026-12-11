
import React from 'react';
import { View, Text } from 'react-native';
import { colors } from '../../../shared/theme/colors';

export default function HomeBanner() {
  return (
    <View style={{
      backgroundColor: colors.primary,
      margin: 16,
      padding: 24,
      borderRadius: 12,
    }}>
      <Text style={{ color: colors.white, fontSize: 22, fontWeight: 'bold' }}>
        Rent Anything with EEZALL
      </Text>
      <Text style={{ color: colors.white, marginTop: 8 }}>
        Find the products you need for rent.
      </Text>
    </View>
  );
}
