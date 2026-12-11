
import AsyncStorage from '@react-native-async-storage/async-storage';

const ACCESS_TOKEN = 'eezall_access_token';
const REFRESH_TOKEN = 'eezall_refresh_token';
const USER_DATA = 'eezall_user_data';

export const tokenStorage = {
  saveTokens: async (access: string, refresh: string) => {
    await AsyncStorage.multiSet([
      [ACCESS_TOKEN, access],
      [REFRESH_TOKEN, refresh],
    ]);
  },

  getAccessToken: () => AsyncStorage.getItem(ACCESS_TOKEN),

  getRefreshToken: () => AsyncStorage.getItem(REFRESH_TOKEN),

  saveUser: (user: unknown) =>
    AsyncStorage.setItem(USER_DATA, JSON.stringify(user)),

  getUser: async () => {
    const value = await AsyncStorage.getItem(USER_DATA);
    return value ? JSON.parse(value) : null;
  },

  clear: () =>
    AsyncStorage.multiRemove([ACCESS_TOKEN, REFRESH_TOKEN, USER_DATA]),
};
