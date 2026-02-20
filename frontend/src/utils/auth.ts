export function login(email: string, password: string) {
  if (!email.endsWith("@intucate.com")) return false;
  if (password.length < 8) return false;

  localStorage.setItem("token", "mock-token");
  return true;
}

export function isAuthenticated() {
  return !!localStorage.getItem("token");
}