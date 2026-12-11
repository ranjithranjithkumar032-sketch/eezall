
import React, { useState } from 'react';
import {
  View,
  Text,
  Alert,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import AuthInput from './AuthInput';
import RegisterScreen from '../../../features/auth/screens/RegisterScreen';
import ForgotPasswordScreen from '../../../features/auth/screens/ForgotPasswordScreen';
import AppButton from '../../../shared/components/AppButton';
import { useAuth } from '../hooks/useauth';

export default function LoginForm() {
  const navigation = useNavigation<any>();
  const { login } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email.trim() || !password) {
      Alert.alert('EEZALL', 'Enter email and password');
      return;
    }

    try {
      setLoading(true);
      await login({ email: email.trim(), password });
    } catch (error) {
      Alert.alert(
        'Login failed',
        error instanceof Error ? error.message : 'Please try again',
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login to EEZALL</Text>

      <AuthInput
  label="Email Address"
  placeholder="Enter your email"
  value={email}
  onChangeText={setEmail}
/>

     <AuthInput
  label="Password"
  placeholder="Enter your password"
  value={password}
  onChangeText={setPassword}
  secureTextEntry
/>

      <TouchableOpacity
        style={styles.forgotContainer}
        onPress={() => navigation.navigate('ForgotPassword')}
      >
        <Text style={styles.forgotText}>Forgot Password?</Text>
      </TouchableOpacity>

      <AppButton
        title={loading ? 'Please wait...' : 'Login'}
        onPress={handleLogin}
      />

      <View style={styles.registerSection}>
        <Text style={styles.orText}>OR</Text>

        <Text style={styles.registerDescription}>
          Don't have an account?
        </Text>

        <TouchableOpacity
          onPress={() => navigation.navigate('Register')}
        >
          <Text style={styles.registerLink}>Register Now</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#F4F7FC',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#172554',
  },
  forgotContainer: {
    alignItems: 'flex-end',
    marginBottom: 15,
  },
  forgotText: {
    color: '#2563EB',
    fontSize: 14,
  },
  registerSection: {
    alignItems: 'center',
    marginTop: 25,
  },
  orText: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#777',
    marginBottom: 18,
  },
  registerDescription: {
    fontSize: 14,
    color: '#555',
  },
  registerLink: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2563EB',
    marginTop: 8,
  },
});
