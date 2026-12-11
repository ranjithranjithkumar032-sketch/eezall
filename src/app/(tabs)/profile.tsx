
import React from 'react';
import { View, Text, Alert } from 'react-native';
import { useAuth } from '../../features/auth/hooks/useauth';
import AppButton from '../../shared/components/AppButton';

export default function ProfileScreen({ navigation }: any) {
  const { user, isAuthenticated, logout } = useAuth();

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text style={{ fontSize: 22, fontWeight: 'bold' }}>My Profile</Text>

      {isAuthenticated ? (
        <>
          <Text style={{ marginVertical: 15 }}>
            {user?.first_name} {user?.last_name}
          </Text>
          <Text>{user?.email}</Text>
          <AppButton
            title="Logout"
            onPress={() => {
              Alert.alert('Logout', 'Are you sure?', [
                { text: 'Cancel' },
                { text: 'Logout', onPress: () => logout() },
              ]);
            }}
          />
        </>
      ) : (
        <AppButton
          title="Login"
          onPress={() => navigation.navigate('Login')}
        />
      )}
    </View>
  );
}
