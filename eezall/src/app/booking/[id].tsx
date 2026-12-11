
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  Image,
  Alert,
  ActivityIndicator,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';

import { useAuth } from '../../features/auth/hooks/useauth';
import { apiRequest } from '../../shared/services/apiClient';
import { API_ENDPOINTS } from '../../shared/constants/api';
import type { Listing, ListingResponse } from '../../features/listings/types/listing.types';
import AppButton from '../../shared/components/AppButton';

type Address = {
  address_line1: string;
  address_line2: string;
  landmark: string;
  city: string;
  district: string;
  locality: string;
  state: string;
  pincode: string;
  latitude: number | null;
  longitude: number | null;
};

const emptyAddress: Address = {
  address_line1: '',
  address_line2: '',
  landmark: '',
  city: '',
  district: '',
  locality: '',
  state: 'Tamil Nadu',
  pincode: '',
  latitude: null,
  longitude: null,
};

function Field({
  label,
  value,
  onChangeText,
  placeholder,
  keyboardType,
}: {
  label: string;
  value: string;
  onChangeText: (value: string) => void;
  placeholder?: string;
  keyboardType?: 'default' | 'numeric' | 'phone-pad';
}) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder || label}
        keyboardType={keyboardType || 'default'}
        placeholderTextColor="#888"
      />
    </View>
  );
}

export default function BookingScreen({ navigation, route }: any) {
  const { isAuthenticated } = useAuth();
  const { id } = route.params;

  const [product, setProduct] = useState<Listing | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [bookingResult, setBookingResult] = useState<any>(null);

  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  const [origin, setOrigin] = useState<Address>({
    ...emptyAddress,
  });

  const [delivery, setDelivery] = useState<Address>({
    ...emptyAddress,
  });

  const [recipientName, setRecipientName] = useState('');
  const [recipientPhone, setRecipientPhone] = useState('');

  useEffect(() => {
    apiRequest<ListingResponse>(API_ENDPOINTS.LISTINGS)
      .then(response => {
        const found = response.results.find(
          item => item.id === Number(id),
        );
        setProduct(found || null);
      })
      .catch(() => {
        setErrorMessage('Unable to load product details.');
      })
      .finally(() => setLoading(false));
  }, [id]);

  const updateOrigin = (key: keyof Address, value: string) => {
    setOrigin(previous => ({ ...previous, [key]: value }));
  };

  const updateDelivery = (key: keyof Address, value: string) => {
    setDelivery(previous => ({ ...previous, [key]: value }));
  };

  const validateAddress = (address: Address) => {
    return (
      address.address_line1.trim() &&
      address.city.trim() &&
      address.state.trim() &&
      address.pincode.trim()
    );
  };

  const submitBooking = async () => {
    if (!product) {
      return;
    }

    setErrorMessage('');

    if (!startDate.trim() || !endDate.trim()) {
      Alert.alert('Required', 'Please enter rental start and end date/time.');
      return;
    }

    const start = new Date(startDate);
    const end = new Date(endDate);

    if (
      Number.isNaN(start.getTime()) ||
      Number.isNaN(end.getTime())
    ) {
      Alert.alert(
        'Invalid date',
        'Enter valid ISO date/time, for example: 2026-12-11T04:30:00.000Z',
      );
      return;
    }

    if (end <= start) {
      Alert.alert('Invalid dates', 'End date must be after start date.');
      return;
    }

    if (!validateAddress(origin)) {
      Alert.alert(
        'Ordering location required',
        'Enter ordering address, city, state and PIN code.',
      );
      return;
    }

    if (!validateAddress(delivery)) {
      Alert.alert(
        'Delivery address required',
        'Enter delivery address, city, state and PIN code.',
      );
      return;
    }

    if (!recipientName.trim() || !recipientPhone.trim()) {
      Alert.alert(
        'Recipient details required',
        'Enter recipient name and contact number.',
      );
      return;
    }

    if (!/^[0-9]{10}$/.test(recipientPhone.trim())) {
      Alert.alert(
        'Invalid phone number',
        'Enter a valid 10-digit contact number.',
      );
      return;
    }

    const payload = {
      listing_id: product.id,
      start_datetime: start.toISOString(),
      end_datetime: end.toISOString(),
      fulfillment_type: 'DRIVER_DELIVERY',

      origin_address: {
        ...origin,
      },

      delivery_address: {
        ...delivery,
        recipient_name: recipientName.trim(),
        recipient_phone: recipientPhone.trim(),
      },
    };

    try {
      setSubmitting(true);

      const response = await apiRequest<any>(
        API_ENDPOINTS.RENTAL_BOOK,
        {
          method: 'POST',
          requiresAuth: true,
          body: JSON.stringify(payload),
        },
      );

      setBookingResult(response);

      Alert.alert(
        'Booking submitted',
        `Your booking request was submitted successfully.\nStatus: ${
          response?.status_display ||
          response?.status ||
          'Submitted'
        }`,
        [
          {
            text: 'OK',
            onPress: () => navigation.goBack(),
          },
        ],
      );
    } catch (error: any) {
      const message =
        error?.message || 'Unable to submit booking. Please try again.';

      const lowerMessage = message.toLowerCase();

      if (
        lowerMessage.includes('unavailable') ||
        lowerMessage.includes('reserved') ||
        lowerMessage.includes('date conflict') ||
        lowerMessage.includes('overlap')
      ) {
        setErrorMessage(message);
      } else {
        Alert.alert('Booking failed', message);
      }
    } finally {
      setSubmitting(false);
    }
  };

  if (!isAuthenticated) {
    return (
      <View style={styles.center}>
        <Text style={styles.heading}>Login required</Text>
        <Text style={styles.description}>
          Please login to continue with your rental booking.
        </Text>
        <AppButton
          title="Login"
          onPress={() => navigation.navigate('Login')}
        />
      </View>
    );
  }

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#166534" />
        <Text style={styles.description}>Loading checkout...</Text>
      </View>
    );
  }

  if (!product) {
    return (
      <View style={styles.center}>
        <Text style={styles.heading}>Product not found</Text>
        <AppButton title="Go Back" onPress={() => navigation.goBack()} />
      </View>
    );
  }

  const media = product.asset?.media || [];
  const primaryImage = media.find(item => item.is_primary) || media[0];
  const imageUrl =
    primaryImage?.image ||
    primaryImage?.file ||
    primaryImage?.media_url;

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.heading}>Secure Rental Checkout</Text>

        {imageUrl ? (
          <Image source={{ uri: imageUrl }} style={styles.productImage} />
        ) : null}

        <Text style={styles.productTitle}>{product.title}</Text>

        <Text style={styles.muted}>
          {product.city} · {product.area}
        </Text>

        <Text style={styles.price}>
          ₹{product.rental_price} / {product.pricing_model || 'Rental'}
        </Text>

        {errorMessage ? (
          <View style={styles.errorBox}>
            <Text style={styles.errorTitle}>Date conflict / Unavailable</Text>
            <Text style={styles.errorText}>{errorMessage}</Text>
          </View>
        ) : null}

        <Text style={styles.sectionTitle}>Rental period</Text>

        <Field
          label="Rental start date & time (ISO 8601)"
          value={startDate}
          onChangeText={setStartDate}
          placeholder="2026-12-11T04:30:00.000Z"
        />

        <Field
          label="Rental end date & time (ISO 8601)"
          value={endDate}
          onChangeText={setEndDate}
          placeholder="2026-12-13T04:30:00.000Z"
        />

        <Text style={styles.help}>
          Enter date and time in ISO 8601 format, including the timezone.
        </Text>

        <Text style={styles.sectionTitle}>Ordering location</Text>
        <Text style={styles.help}>
          This is your ordering/origin address. It is separate from your
          delivery destination.
        </Text>

        <Field
          label="Address / Door number / Street"
          value={origin.address_line1}
          onChangeText={value => updateOrigin('address_line1', value)}
        />
        <Field
          label="Address line 2"
          value={origin.address_line2}
          onChangeText={value => updateOrigin('address_line2', value)}
        />
        <Field
          label="Area / Neighbourhood"
          value={origin.locality}
          onChangeText={value => updateOrigin('locality', value)}
        />
        <Field
          label="Landmark"
          value={origin.landmark}
          onChangeText={value => updateOrigin('landmark', value)}
        />
        <Field
          label="City"
          value={origin.city}
          onChangeText={value => updateOrigin('city', value)}
        />
        <Field
          label="District"
          value={origin.district}
          onChangeText={value => updateOrigin('district', value)}
        />
        <Field
          label="State"
          value={origin.state}
          onChangeText={value => updateOrigin('state', value)}
        />
        <Field
          label="PIN code"
          value={origin.pincode}
          onChangeText={value => updateOrigin('pincode', value)}
          keyboardType="numeric"
        />

        <Text style={styles.sectionTitle}>Doorstep delivery destination</Text>
        <Text style={styles.help}>
          Doorstep delivery is the available fulfillment method for this
          listing. Enter the address where the product should be delivered.
        </Text>

        <Field
          label="Address / Door number / Street"
          value={delivery.address_line1}
          onChangeText={value => updateDelivery('address_line1', value)}
        />
        <Field
          label="Address line 2"
          value={delivery.address_line2}
          onChangeText={value => updateDelivery('address_line2', value)}
        />
        <Field
          label="Area / Neighbourhood"
          value={delivery.locality}
          onChangeText={value => updateDelivery('locality', value)}
        />
        <Field
          label="Landmark"
          value={delivery.landmark}
          onChangeText={value => updateDelivery('landmark', value)}
        />
        <Field
          label="City"
          value={delivery.city}
          onChangeText={value => updateDelivery('city', value)}
        />
        <Field
          label="District"
          value={delivery.district}
          onChangeText={value => updateDelivery('district', value)}
        />
        <Field
          label="State"
          value={delivery.state}
          onChangeText={value => updateDelivery('state', value)}
        />
        <Field
          label="PIN code"
          value={delivery.pincode}
          onChangeText={value => updateDelivery('pincode', value)}
          keyboardType="numeric"
        />

        <Text style={styles.sectionTitle}>Recipient details</Text>

        <Field
          label="Recipient name"
          value={recipientName}
          onChangeText={setRecipientName}
        />

        <Field
          label="Delivery contact number"
          value={recipientPhone}
          onChangeText={setRecipientPhone}
          keyboardType="phone-pad"
        />

        <Text style={styles.sectionTitle}>Price summary</Text>

        <View style={styles.summary}>
          <Text style={styles.summaryText}>Rental price</Text>
          <Text style={styles.summaryText}>
            ₹{product.rental_price} / {product.pricing_model || 'Rental'}
          </Text>
        </View>

        <Text style={styles.help}>
          Platform fee, delivery fee, applicable taxes and final payable
          amount will be calculated and confirmed by the server.
        </Text>

        <AppButton
          title={submitting ? 'Submitting...' : 'Confirm Booking'}
          onPress={submitBooking}
        />

        {submitting ? (
          <ActivityIndicator
            style={{ marginTop: 12 }}
            size="small"
            color="#166534"
          />
        ) : null}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F8FA',
  },
  content: {
    padding: 16,
    paddingBottom: 40,
  },
  center: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
    alignItems: 'stretch',
    backgroundColor: '#FFFFFF',
  },
  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#172033',
    marginBottom: 16,
  },
  productImage: {
    width: '100%',
    height: 210,
    borderRadius: 12,
    backgroundColor: '#E5E7EB',
  },
  productTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#172033',
    marginTop: 14,
  },
  muted: {
    color: '#667085',
    marginTop: 5,
  },
  price: {
    color: '#166534',
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 10,
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#172033',
    marginTop: 24,
    marginBottom: 10,
  },
  field: {
    marginBottom: 12,
  },
  label: {
    color: '#344054',
    fontWeight: '600',
    marginBottom: 6,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D0D5DD',
    borderRadius: 9,
    paddingHorizontal: 12,
    paddingVertical: 11,
    color: '#101828',
    fontSize: 15,
  },
  help: {
    color: '#667085',
    fontSize: 13,
    lineHeight: 19,
    marginBottom: 10,
  },
  description: {
    color: '#667085',
    marginBottom: 18,
    lineHeight: 21,
  },
  errorBox: {
    backgroundColor: '#FEF3F2',
    borderColor: '#FDA29B',
    borderWidth: 1,
    borderRadius: 10,
    padding: 12,
    marginVertical: 12,
  },
  errorTitle: {
    color: '#B42318',
    fontWeight: 'bold',
    marginBottom: 5,
  },
  errorText: {
    color: '#912018',
    lineHeight: 20,
  },
  summary: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 14,
    marginBottom: 10,
  },
  summaryText: {
    color: '#344054',
    fontWeight: '600',
  },
});
