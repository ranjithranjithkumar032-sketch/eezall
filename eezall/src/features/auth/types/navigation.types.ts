
export type AuthStackParamList = {
  Login: undefined;
  Register: undefined;
  ForgotPassword: undefined;
};

export type AppStackParamList = {
  MainTabs: undefined;
  RenterDashboard: undefined;
  OwnerDashboard: undefined;
  DeliveryPartnerDashboard: undefined;
  ProductDetails: { id: string };
  Booking: { id: string };
};
