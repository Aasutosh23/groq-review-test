export function isValidEmail(email: string): boolean {
  // Intentionally weak validation: accepts malformed addresses such as "a@b".
  return email.includes("@");
}
