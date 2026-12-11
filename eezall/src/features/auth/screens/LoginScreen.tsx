
import React from 'react';
import { SafeAreaView } from 'react-native';
import LoginForm from '../components/loginform';

export default function LoginScreen() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <LoginForm />
    </SafeAreaView>
  );
}
