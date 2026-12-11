
import React from 'react';
import { View, Text, Button } from 'react-native';

export default function ErrorState({
  message,
  onRetry,
}: {
  message: string;
  onRetry: () => void;
}) {
  return (
    <View style={{ padding: 20, alignItems: 'center' }}>
      <Text>{message}</Text>
      <Button title="Retry" onPress={onRetry} />
    </View>
  );
}
