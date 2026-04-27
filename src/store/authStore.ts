import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';

const ONBOARDING_KEY = 'arihant_onboarding_done';

interface AuthUser {
  mobile: string;
  name: string;
  staffId: string;
  avatarUri?: string;
}

interface AuthState {
  isAuthenticated: boolean;
  user: AuthUser | null;
  isLoading: boolean;
  onboardingCompleted: boolean;
  // Actions
  login: (mobile: string) => Promise<void>;
  verifyOtp: (otp: string) => Promise<boolean>;
  logout: () => void;
  completeOnboarding: () => Promise<void>;
  loadOnboardingState: () => Promise<void>;
}

// TODO: Replace mock auth with real OTP service (Firebase Auth / custom backend)
export const useAuthStore = create<AuthState>((set) => ({
  isAuthenticated: false,
  user: null,
  isLoading: false,
  onboardingCompleted: false,

  login: async (mobile: string) => {
    set({ isLoading: true });
    // Mock: simulate sending OTP
    await new Promise((resolve) => setTimeout(resolve, 1000));
    set({ isLoading: false });
    // In real flow, backend sends OTP to mobile
  },

  verifyOtp: async (otp: string) => {
    set({ isLoading: true });
    await new Promise((resolve) => setTimeout(resolve, 800));
    // Mock: any 4-digit OTP succeeds
    const success = otp.length === 4;
    if (success) {
      set({
        isAuthenticated: true,
        user: {
          mobile: '9876543210',
          name: 'Arpit',
          staffId: '#4402',
        },
        isLoading: false,
      });
    } else {
      set({ isLoading: false });
    }
    return success;
  },

  logout: () => {
    set({ isAuthenticated: false, user: null });
  },

  loadOnboardingState: async () => {
    try {
      const val = await AsyncStorage.getItem(ONBOARDING_KEY);
      set({ onboardingCompleted: val === 'true' });
    } catch {
      set({ onboardingCompleted: false });
    }
  },

  completeOnboarding: async () => {
    try {
      await AsyncStorage.setItem(ONBOARDING_KEY, 'true');
    } catch {
      // ignore storage errors
    }
    set({ onboardingCompleted: true });
  },
}));
