import React, { useCallback, useEffect, useState } from 'react';

import {
  ActivityIndicator,
  Alert,
  Image,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import { API_ENDPOINTS } from '../../../shared/constants/api';
import { apiRequest } from '../../../shared/services/apiClient';

import type {
  Rental,
  RentalsResponse,
} from '../types/booking.types';

const GREEN = '#16A34A';
const DARK = '#172033';
const GREY = '#667085';

function formatMoney(value?: string | number | null) {
  const amount = Number(value || 0);

  return `₹${amount.toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

function formatDate(value: string) {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return date.toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
}

function getLocation(rental: Rental) {
  return [
    rental.delivery_city,
    rental.delivery_locality,
    rental.delivery_district,
  ]
    .filter(Boolean)
    .join(', ');
}

function getRentalImage(rental: Rental) {
  const media = rental.listing?.asset?.media || [];

  const primaryImage =
    media.find(item => item.is_primary) || media[0];

  return primaryImage?.image || null;
}

export default function RenterDashboardScreen({ navigation }: any) {
  const [rentals, setRentals] = useState<Rental[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');

  const fetchRentals = useCallback(async () => {
    try {
      setError('');

      const response = await apiRequest<RentalsResponse>(
        API_ENDPOINTS.RENTALS,
        {
          method: 'GET',
          requiresAuth: true,
        },
      );

      setRentals(response.results || []);
    } catch (err: any) {
      setError(err?.message || 'Unable to load your bookings.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchRentals();
  }, [fetchRentals]);

  const onRefresh = () => {
    setRefreshing(true);
    fetchRentals();
  };

  const requestCancellation = (rental: Rental) => {
    Alert.alert(
      'Cancel Booking',
      `Are you sure you want to request cancellation for Booking #${rental.id}?`,
      [
        {
          text: 'No',
          style: 'cancel',
        },
        {
          text: 'Yes, Cancel',
          style: 'destructive',
          onPress: async () => {
            try {
              await apiRequest<Rental>(
                `${API_ENDPOINTS.RENTALS}${rental.id}/request-cancellation/`,
                {
                  method: 'POST',
                  requiresAuth: true,
                },
              );

              Alert.alert(
                'Cancellation Requested',
                'Your cancellation request has been submitted.',
              );

              fetchRentals();
            } catch (err: any) {
              Alert.alert(
                'Cancellation Failed',
                err?.message || 'Unable to request cancellation.',
              );
            }
          },
        },
      ],
    );
  };

  const renderRental = (rental: Rental) => {
    const imageUrl = getRentalImage(rental);

    const bookingTotal =
      rental.pricing_snapshot?.total_amount_paid ??
      rental.amount_due_now ??
      '0';

    const deposit =
      rental.pricing_snapshot?.security_deposit_amount ??
      rental.listing?.security_deposit ??
      '0';

    const isCancellationRequested =
      rental.status === 'CANCELLATION_REQUESTED';

    const isCancelled = rental.status === 'CANCELLED';

    const location = getLocation(rental);

    return (
      <View key={rental.id} style={styles.bookingCard}>
        <View style={styles.productRow}>
          {imageUrl ? (
            <Image
              source={{ uri: imageUrl }}
              style={styles.productImage}
              resizeMode="cover"
            />
          ) : (
            <View style={[styles.productImage, styles.imagePlaceholder]}>
              <Text style={styles.placeholderText}>No Image</Text>
            </View>
          )}

          <View style={styles.productInfo}>
            <Text style={styles.productTitle}>
              {rental.listing?.title || 'Rental Item'}
            </Text>

            <Text style={styles.bookingNumber}>
              Booking #{rental.id}
            </Text>

            <View style={styles.statusBadge}>
              <Text style={styles.statusText}>
                {rental.status_display || rental.status}
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.divider} />

        <Text style={styles.sectionTitle}>Rental Period</Text>

        <Text style={styles.dateText}>
          {formatDate(rental.start_datetime)}
        </Text>

        <Text style={styles.dateSeparator}>to</Text>

        <Text style={styles.dateText}>
          {formatDate(rental.end_datetime)}
        </Text>

        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Location</Text>
          <Text style={styles.infoValue}>
            {location || 'Not available'}
          </Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Pincode</Text>
          <Text style={styles.infoValue}>
            {rental.delivery_pincode || 'Not available'}
          </Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Fulfillment</Text>
          <Text style={styles.infoValue}>
            {rental.fulfillment_type_display || 'Not available'}
          </Text>
        </View>

        <View style={styles.divider} />

        <Text style={styles.sectionTitle}>Payment Summary</Text>

        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Deposit</Text>
          <Text style={styles.infoValue}>
            {formatMoney(deposit)}
          </Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Booking Total</Text>
          <Text style={styles.infoValue}>
            {formatMoney(bookingTotal)}
          </Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Prepayment</Text>
          <Text style={styles.infoValue}>
            {formatMoney(rental.prepayment_amount)}
          </Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Due Now</Text>
          <Text style={styles.dueAmount}>
            {formatMoney(rental.amount_due_now)}
          </Text>
        </View>

        {isCancellationRequested ? (
          <View style={styles.cancelledNotice}>
            <Text style={styles.cancelledNoticeText}>
              Cancellation request submitted
            </Text>
          </View>
        ) : isCancelled ? (
          <View style={styles.cancelledNotice}>
            <Text style={styles.cancelledNoticeText}>
              Booking cancelled
            </Text>
          </View>
        ) : (
          <TouchableOpacity
            style={styles.cancelButton}
            onPress={() => requestCancellation(rental)}
          >
            <Text style={styles.cancelButtonText}>
              Cancel Booking
            </Text>
          </TouchableOpacity>
        )}
      </View>
    );
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={GREEN} />
        <Text style={styles.loadingText}>
          Loading your rentals...
        </Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={onRefresh}
          colors={[GREEN]}
        />
      }
    >
      <View style={styles.header}>
        <Text style={styles.welcome}>Renter Dashboard</Text>
        <Text style={styles.subtitle}>
          Your rental information from Eezall
        </Text>
      </View>

      <View style={styles.summaryCard}>
        <Text style={styles.summaryTitle}>My Rentals</Text>
        <Text style={styles.summaryCount}>
          {rentals.length}
        </Text>
        <Text style={styles.summarySubtitle}>
          Total bookings
        </Text>
      </View>

      <Text style={styles.listTitle}>Rentals & OTPs</Text>

      {error ? (
        <View style={styles.errorCard}>
          <Text style={styles.errorText}>{error}</Text>

          <TouchableOpacity
            style={styles.retryButton}
            onPress={() => {
              setLoading(true);
              fetchRentals();
            }}
          >
            <Text style={styles.retryText}>Try Again</Text>
          </TouchableOpacity>
        </View>
      ) : rentals.length === 0 ? (
        <View style={styles.emptyCard}>
          <Text style={styles.emptyTitle}>No Rentals Yet</Text>
          <Text style={styles.emptyText}>
            Your rental bookings will appear here.
          </Text>
        </View>
      ) : (
        rentals.map(renderRental)
      )}

      <View style={styles.browseCard}>
        <Text style={styles.browseTitle}>
          Browse Available Items
        </Text>

        <Text style={styles.browseText}>
          Go to the marketplace to see items available for rent.
        </Text>

        <TouchableOpacity
          style={styles.browseButton}
          onPress={() => navigation.navigate('Home')}
        >
          <Text style={styles.browseButtonText}>
            Browse Marketplace
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
  },
  content: {
    padding: 16,
    paddingBottom: 35,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
  loadingText: {
    marginTop: 12,
    color: GREY,
  },
  header: {
    marginBottom: 18,
  },
  welcome: {
    fontSize: 25,
    fontWeight: 'bold',
    color: DARK,
  },
  subtitle: {
    fontSize: 14,
    color: GREY,
    marginTop: 5,
  },
  summaryCard: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 14,
    marginBottom: 22,
  },
  summaryTitle: {
    color: GREY,
    fontSize: 14,
  },
  summaryCount: {
    color: GREEN,
    fontSize: 30,
    fontWeight: 'bold',
    marginTop: 5,
  },
  summarySubtitle: {
    color: GREY,
    fontSize: 12,
  },
  listTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: DARK,
    marginBottom: 12,
  },
  bookingCard: {
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 14,
    marginBottom: 16,
    elevation: 2,
  },
  productRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  productImage: {
    width: 95,
    height: 85,
    borderRadius: 9,
    backgroundColor: '#F2F4F7',
  },
  imagePlaceholder: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    fontSize: 11,
    color: GREY,
  },
  productInfo: {
    flex: 1,
    marginLeft: 12,
  },
  productTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: DARK,
  },
  bookingNumber: {
    fontSize: 12,
    color: GREY,
    marginTop: 5,
  },
  statusBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#FFF4E5',
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 6,
    marginTop: 8,
  },
  statusText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#B54708',
  },
  divider: {
    height: 1,
    backgroundColor: '#EAECF0',
    marginVertical: 15,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: DARK,
    marginBottom: 10,
  },
  dateText: {
    color: DARK,
    fontSize: 13,
    fontWeight: '600',
  },
  dateSeparator: {
    color: GREY,
    fontSize: 12,
    marginVertical: 4,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginTop: 12,
  },
  infoLabel: {
    color: GREY,
    fontSize: 13,
    flex: 1,
  },
  infoValue: {
    color: DARK,
    fontSize: 13,
    fontWeight: '600',
    flex: 1,
    textAlign: 'right',
  },
  dueAmount: {
    color: GREEN,
    fontSize: 15,
    fontWeight: 'bold',
    textAlign: 'right',
  },
  cancelButton: {
    backgroundColor: '#FEF2F2',
    padding: 13,
    borderRadius: 9,
    alignItems: 'center',
    marginTop: 18,
  },
  cancelButtonText: {
    color: '#DC2626',
    fontSize: 14,
    fontWeight: 'bold',
  },
  cancelledNotice: {
    backgroundColor: '#F0FDF4',
    padding: 13,
    borderRadius: 9,
    marginTop: 18,
    alignItems: 'center',
  },
  cancelledNoticeText: {
    color: GREEN,
    fontWeight: '600',
  },
  errorCard: {
    backgroundColor: '#FEF2F2',
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
  },
  errorText: {
    color: '#B42318',
  },
  retryButton: {
    marginTop: 12,
    alignSelf: 'flex-start',
    backgroundColor: GREEN,
    paddingHorizontal: 18,
    paddingVertical: 9,
    borderRadius: 8,
  },
  retryText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  emptyCard: {
    backgroundColor: '#FFFFFF',
    padding: 22,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 17,
    color: DARK,
    fontWeight: 'bold',
  },
  emptyText: {
    color: GREY,
    marginTop: 8,
    textAlign: 'center',
  },
  browseCard: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 12,
    marginTop: 8,
  },
  browseTitle: {
    fontSize: 17,
    color: DARK,
    fontWeight: 'bold',
  },
  browseText: {
    color: GREY,
    fontSize: 13,
    marginTop: 8,
    lineHeight: 20,
  },
  browseButton: {
    backgroundColor: GREEN,
    padding: 13,
    borderRadius: 9,
    alignItems: 'center',
    marginTop: 15,
  },
  browseButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
});