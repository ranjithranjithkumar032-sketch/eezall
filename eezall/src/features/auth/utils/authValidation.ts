
import { RegisterFormData } from '../types/auth.types';

export function validateRegister(
  data: RegisterFormData
): Partial<Record<keyof RegisterFormData, string>> {
  const errors: Partial<
    Record<keyof RegisterFormData, string>
  > = {};

  if (!data.fullName.trim()) {
    errors.fullName = 'Name is required';
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = 'Enter a valid email address';
  }

  if (!data.address.trim()) {
    errors.address = 'Address is required';
  }

  if (!/^[0-9]{10}$/.test(data.phone)) {
    errors.phone = 'Enter a valid 10-digit phone number';
  }

  if (data.password.length < 8) {
    errors.password = 'Password must be at least 8 characters';
  }

  if (data.password !== data.confirmPassword) {
    errors.confirmPassword = 'Passwords do not match';
  }

  return errors;
}
