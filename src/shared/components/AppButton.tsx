
import React from 'react';
import { Pressable, Text } from 'react-native';
import { colors } from '../theme/colors';

export default function AppButton({
  title,
  onPress,
}: {
  title: string;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={{
        backgroundColor: colors.primary,
        padding: 14,
        borderRadius: 8,
        alignItems: 'center',
      }}>
      <Text style={{ color: colors.white, fontWeight: 'bold' }}>{title}</Text>
    </Pressable>
  );
}
