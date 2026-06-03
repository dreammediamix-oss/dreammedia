export const APP_NAME = "DreamMedia";
export const APP_URL = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";
export const ADMIN_COOKIE = "dreammedia-admin-session";
export const JWT_MAX_AGE = 60 * 60 * 12;

export const navigation = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/productions", label: "Productions" },
  { href: "/submit", label: "Submit" },
  { href: "/contact", label: "Contact" }
] as const;

export const statusOptions = [
  { value: "SUBMITTED", label: "Submitted" },
  { value: "UNDER_REVIEW", label: "Under Review" },
  { value: "SELECTED", label: "Selected" },
  { value: "REJECTED", label: "Rejected" }
] as const;
