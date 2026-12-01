import { getToken, setToken } from "../api/client";

export function useAuth() {
  return {
    isAuthenticated: Boolean(getToken()),
    signIn: (token: string) => setToken(token),
    signOut: () => setToken(null),
  };
}
