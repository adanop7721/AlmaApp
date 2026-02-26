export const MOCK_CREDENTIALS = {
  username: "admin",
  password: "alma2024",
};

export const AUTH_COOKIE = "alma_auth";

export const isAuthenticated = (cookieHeader: string | null): boolean => {
  if (!cookieHeader) return false;
  return cookieHeader.includes(`${AUTH_COOKIE}=true`);
};
