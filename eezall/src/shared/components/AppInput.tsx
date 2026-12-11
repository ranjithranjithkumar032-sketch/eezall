
import React from 'react';
import { TextInput, TextInputProps } from 'react-native';
import { colors } from '../theme/colors';

export default function AppInput(props: TextInputProps) {
  return (
    <TextInput
      {...props}
      placeholderTextColor={colors.muted}
      style={[
        {
          borderWidth: 1,
          borderColor: colors.border,
          borderRadius: 8,
          padding: 12,
          color: colors.text,
          marginVertical: 8,
        },
        props.style,
      ]}
    />
  );
}
