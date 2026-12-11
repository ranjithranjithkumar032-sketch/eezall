
import React from 'react';
import AppInput from '../../../shared/components/AppInput';

export default function SearchBar({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <AppInput
      placeholder="Search rental products..."
      value={value}
      onChangeText={onChange}
    />
  );
}
