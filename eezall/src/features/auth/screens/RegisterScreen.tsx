
import React, { useState } from 'react';

import {
  View,
  Text,
  ScrollView,
  Alert,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  TouchableOpacity,
} from 'react-native';

import type { NavigationProp } from '@react-navigation/native';

import AuthInput from '../components/AuthInput';
import AuthButton from '../components/AuthButton';
import AuthHeader from '../components/AuthHeader';

import { useRegister } from '../hooks/useRegister';
import type { AuthStackParamList } from '../types/navigation.types';

interface Props {
  navigation: NavigationProp<AuthStackParamList, 'Register'>;
}

const ROLES = [
  { label: 'RENTER', value: 'RENTER' },
  { label: 'OWNER', value: 'OWNER' },
  { label: 'DELIVERY PARTNER', value: 'DELIVERY_PARTNER' },
] as const;

export default function RegisterScreen({ navigation }: Props) {
  const [selectedRole, setSelectedRole] =
    useState<'RENTER' | 'OWNER' | 'DELIVERY_PARTNER'>('RENTER');

  const {
    form,
    errors,
    loading,
    updateField,
    submit,
  } = useRegister();

  const handleSubmit = async () => {
    const result = await submit(selectedRole);

    if (result.success) {
      Alert.alert(
        'Welcome to EEZALL!',
        `Your account has been created successfully as ${selectedRole}.`,
      );

      // AuthProvider updates the user automatically.
      // RootLayout opens the selected role dashboard.
    } else if ('message' in result && result.message) {
      Alert.alert('Registration Failed', result.message);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <AuthHeader
          title="Create Account"
          subtitle="Join EezalL and start renting"
        />

        <Text style={styles.roleTitle}>Select Your Role</Text>

        <View style={styles.roleContainer}>
          {ROLES.map(role => (
            <TouchableOpacity
              key={role.value}
              style={[
                styles.roleButton,
                selectedRole === role.value && styles.selectedRole,
              ]}
              onPress={() => setSelectedRole(role.value)}
              disabled={loading}
            >
              <Text
                style={[
                  styles.roleText,
                  selectedRole === role.value && styles.selectedRoleText,
                ]}
              >
                {role.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <AuthInput
          label="Full Name"
          placeholder="Enter your full name"
          value={form.fullName}
          onChangeText={value => updateField('fullName', value)}
          error={errors.fullName}
        />

        <AuthInput
          label="Email Address"
          placeholder="Enter your email"
          keyboardType="email-address"
          autoCapitalize="none"
          value={form.email}
          onChangeText={value => updateField('email', value)}
          error={errors.email}
        />

        <AuthInput
          label="Place / Address"
          placeholder="Enter your address"
          multiline
          value={form.address}
          onChangeText={value => updateField('address', value)}
          error={errors.address}
        />

        <AuthInput
          label="Phone Number"
          placeholder="Enter 10-digit phone number"
          keyboardType="phone-pad"
          maxLength={10}
          value={form.phone}
          onChangeText={value => updateField('phone', value)}
          error={errors.phone}
        />

        <AuthInput
          label="Password"
          placeholder="Create password"
          secureTextEntry
          value={form.password}
          onChangeText={value => updateField('password', value)}
          error={errors.password}
        />

        <AuthInput
          label="Re-enter Password"
          placeholder="Confirm password"
          secureTextEntry
          value={form.confirmPassword}
          onChangeText={value =>
            updateField('confirmPassword', value)
          }
          error={errors.confirmPassword}
        />

        <AuthButton
          title={loading ? 'Please wait...' : 'Create Account'}
          onPress={handleSubmit}
          loading={loading}
        />

        <Text
          style={styles.loginText}
          onPress={() => {
            if (!loading) {
              navigation.navigate('Login');
            }
          }}
        >
          Already have an account? Login
        </Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F5F9',
  },
  content: {
    padding: 24,
    paddingTop: 40,
    paddingBottom: 40,
  },
  roleTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#172554',
    marginBottom: 12,
  },
  roleContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 20,
  },
  roleButton: {
    flex: 1,
    minWidth: 90,
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
  },
  selectedRole: {
    backgroundColor: '#2563EB',
    borderColor: '#2563EB',
  },
  roleText: {
    color: '#334155',
    fontWeight: '600',
    fontSize: 12,
    textAlign: 'center',
  },
  selectedRoleText: {
    color: '#FFFFFF',
  },
  loginText: {
    textAlign: 'center',
    color: '#2563EB',
    fontWeight: '600',
    marginTop: 24,
  },
});
