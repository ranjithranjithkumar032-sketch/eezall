
import React from 'react';
import { View, Text, Button, ActivityIndicator } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { useAuthContext } from '../providers/AuthProvider';
import AuthNavigator from '../navigation/AuthNavigator';
import TabsLayout from './(tabs)/_layout';

import ProductDetailsScreen from './product/[id]';
import BookingScreen from './booking/[id]';

const Stack = createNativeStackNavigator();

function RolePlaceholder({ title }: { title: string }) {
  const { logout } = useAuthContext();

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold', marginBottom: 20 }}>
        {title}
      </Text>
      <Text style={{ marginBottom: 20 }}>Dashboard setup is in progress.</Text>
      <Button title="Logout" onPress={logout} />
    </View>
  );
}

function OwnerDashboard() {
  return <RolePlaceholder title="OWNER DASHBOARD" />;
}

function DeliveryPartnerDashboard() {
  return <RolePlaceholder title="DELIVERY PARTNER DASHBOARD" />;
}

function AuthenticatedNavigator({ role }: { role: string }) {
  return (
    <Stack.Navigator>
      {role === 'RENTER' ? (
        <Stack.Screen
          name="RenterTabs"
          component={TabsLayout}
          options={{ headerShown: false }}
        />
      ) : role === 'OWNER' ? (
        <Stack.Screen
          name="OwnerDashboard"
          component={OwnerDashboard}
          options={{ title: 'Owner Dashboard' }}
        />
      ) : role === 'DELIVERY_PARTNER' ? (
        <Stack.Screen
          name="DeliveryPartnerDashboard"
          component={DeliveryPartnerDashboard}
          options={{ title: 'Delivery Partner Dashboard' }}
        />
      ) : (
        <Stack.Screen
          name="UnknownRole"
          component={() => <RolePlaceholder title="ROLE NOT FOUND" />}
        />
      )}

      <Stack.Screen
        name="ProductDetails"
        component={ProductDetailsScreen}
        options={{ title: 'Product Details' }}
      />
      <Stack.Screen
        name="Booking"
        component={BookingScreen}
        options={{ title: 'Booking' }}
      />
    </Stack.Navigator>
  );
}

export default function RootLayout() {
  const { user, isAuthenticated, isLoading } = useAuthContext();

  const activeRole =
    user?.roles?.find(item => item.is_active)?.role ||
    user?.roles?.[0]?.role ||
    '';

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" />
        <Text>Loading EEZALL...</Text>
      </View>
    );
  }

  return (
    <NavigationContainer>
      {isAuthenticated && user ? (
        <AuthenticatedNavigator role={activeRole} />
      ) : (
        <AuthNavigator />
      )}
    </NavigationContainer>
  );
}
