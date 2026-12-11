
import { useState } from 'react';

import { authService } from '../services/authservice';
import { validateRegister } from '../utils/authValidation';
import { useAuthContext } from '../../../providers/AuthProvider';

import {
  RegisterFormData,
  RegisterRequest,
  RegisterRole,
} from '../types/auth.types';

const initialForm: RegisterFormData = {
  fullName: '',
  email: '',
  address: '',
  phone: '',
  password: '',
  confirmPassword: '',
};

export function useRegister() {
  const [form, setForm] = useState<RegisterFormData>(initialForm);

  const [errors, setErrors] = useState<
    Partial<Record<keyof RegisterFormData, string>>
  >({});

  const [loading, setLoading] = useState(false);

  const { login } = useAuthContext();

  const updateField = (
    field: keyof RegisterFormData,
    value: string,
  ) => {
    setForm(previous => ({
      ...previous,
      [field]: value,
    }));

    setErrors(previous => ({
      ...previous,
      [field]: undefined,
    }));
  };

  const submit = async (selectedRole: RegisterRole) => {
    const validationErrors = validateRegister(form);

    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return { success: false as const };
    }

    const names = form.fullName.trim().split(/\s+/);

    const payload: RegisterRequest = {
      first_name: names[0],
      last_name: names.slice(1).join(' '),
      email: form.email.trim(),
      username: form.email.trim(),
      phone_number: form.phone.trim(),
      password: form.password,
      password_confirm: form.confirmPassword,
      initial_role: selectedRole,
    };

    try {
      setLoading(true);

      await authService.register(payload);

      // Registration success - automatically login
      await login({
        email: form.email.trim(),
        password: form.password,
      });

      setForm(initialForm);

      return {
        success: true as const,
        role: selectedRole,
      };
    } catch (error) {
      return {
        success: false as const,
        message:
          error instanceof Error
            ? error.message
            : 'Registration or automatic login failed',
      };
    } finally {
      setLoading(false);
    }
  };

  return {
    form,
    errors,
    loading,
    updateField,
    submit,
  };
}
