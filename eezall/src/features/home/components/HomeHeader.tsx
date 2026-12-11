
import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { colors } from '../../../shared/theme/colors';

export default function HomeHeader({ onLogin }: { onLogin: () => void }) {
  return (
    <View style={{
      padding: 16,
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold', color: colors.primary }}>
        EEZALL
      </Text>
      <Pressable onPress={onLogin}>
        <Text style={{ color: colors.primary }}>Login</Text>
      </Pressable>
    </View>
  );
}
