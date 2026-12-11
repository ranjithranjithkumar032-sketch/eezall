
import React, { useState } from 'react';

import {
  View,
  Text,
  Alert,
  StyleSheet,
} from 'react-native';

import type { NavigationProp } from '@react-navigation/native';

import AuthHeader from '../components/AuthHeader';
import AuthInput from '../components/AuthInput';
import AuthButton from '../components/AuthButton';

import type { AuthStackParamList } from '../types/navigation.types';

interface Props {
  navigation: NavigationProp<AuthStackParamList, 'ForgotPassword'>;
}

export default function ForgotPasswordScreen({
  navigation,
}: Props) {
  const [email, setEmail] = useState('');

  const handleReset = () => {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email.trim())) {
      Alert.alert('Error', 'Please enter a valid email address');
      return;
    }

    Alert.alert(
      'Email Validated',
      'Email is valid. Password reset API needs to be connected.'
    );
  };

  return (
    <View style={styles.container}>
      <AuthHeader
        title="Forgot Password?"
        subtitle="Enter your registered email address to reset your password."
      />

      <AuthInput
        label="Email Address"
        placeholder="Enter your registered email"
        keyboardType="email-address"
        autoCapitalize="none"
        value={email}
        onChangeText={setEmail}
      />

      <AuthButton
        title="Reset Password"
        onPress={handleReset}
      />

      <Text
        style={styles.backText}
        onPress={() => navigation.navigate('Login')}
      >
        Back to Login
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F5F9',
    justifyContent: 'center',
    padding: 24,
  },
  backText: {
    color: '#2563EB',
    textAlign: 'center',
    fontWeight: '600',
    marginTop: 24,
  },
});
