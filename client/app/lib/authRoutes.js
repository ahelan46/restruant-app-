export const AUTH_ROUTE_PREFIXES = [
  "/login",
  "/signup",
  "/forgot-password",
  "/otp-login",
  "/verify-otp",
  "/oauth/callback",
  "/restaurant/login",
  "/restaurant/signup",
  "/restaurant/forgot-password",
  "/staff-login",
];

export const PUBLIC_ROUTE_PREFIXES = [
  "/",
  "/dashboard",
  "/ordering",
  "/delivery/tracking",
  "/test-guide",
  "/otp-demo",
  "/staff-login",
  "/category",
];

export const STAFF_ROUTE_PREFIXES = [
  "/super-admin",
  "/hr",
  "/inventory",
  "/restaurant-admin",
  "/cashier",
  "/waiter",
  "/kitchen",
  "/kds",
  "/delivery",
  "/employee",
];

export const ROLE_HOME_PATHS = {
  admin: "/restaurant-admin",
  ADMIN: "/restaurant-admin",
  "super-admin": "/restaurant-admin",
  SUPER_ADMIN: "/restaurant-admin",
  organization_owner: "/restaurant-admin",
  ORGANIZATION_OWNER: "/restaurant-admin",
  manager: "/hr",
  MANAGER: "/hr",
  branch_manager: "/hr",
  BRANCH_MANAGER: "/hr",
  cashier: "/employee",
  CASHIER: "/employee",
  waiter: "/employee",
  WAITER: "/employee",
  kitchen: "/employee",
  KITCHEN: "/employee",
  kitchen_staff: "/employee",
  KITCHEN_STAFF: "/employee",
  delivery: "/delivery",
  DELIVERY: "/delivery",
  employee: "/employee",
  EMPLOYEE: "/employee",
};

export const ROLE_ALLOWED_PREFIXES = {
  admin: STAFF_ROUTE_PREFIXES,
  ADMIN: STAFF_ROUTE_PREFIXES,
  "super-admin": STAFF_ROUTE_PREFIXES,
  SUPER_ADMIN: STAFF_ROUTE_PREFIXES,
  organization_owner: STAFF_ROUTE_PREFIXES,
  ORGANIZATION_OWNER: STAFF_ROUTE_PREFIXES,
  manager: ["/hr", "/inventory", "/restaurant-admin", "/employee"],
  MANAGER: ["/hr", "/inventory", "/restaurant-admin", "/employee"],
  branch_manager: ["/hr", "/inventory", "/restaurant-admin", "/employee"],
  BRANCH_MANAGER: ["/hr", "/inventory", "/restaurant-admin", "/employee"],
  cashier: ["/cashier", "/employee"],
  CASHIER: ["/cashier", "/employee"],
  waiter: ["/waiter", "/employee"],
  WAITER: ["/waiter", "/employee"],
  kitchen: ["/kitchen", "/kds", "/employee"],
  KITCHEN: ["/kitchen", "/kds", "/employee"],
  kitchen_staff: ["/kitchen", "/kds", "/employee"],
  KITCHEN_STAFF: ["/kitchen", "/kds", "/employee"],
  delivery: ["/delivery", "/employee"],
  DELIVERY: ["/delivery", "/employee"],
  employee: ["/employee"],
  EMPLOYEE: ["/employee"],
};

export function getRoleHomePath(role) {
  if (!role) return "/";
  return ROLE_HOME_PATHS[role] || ROLE_HOME_PATHS[role.toUpperCase()] || ROLE_HOME_PATHS[role.toLowerCase()] || "/";
}

export function matchesPathPrefix(pathname, prefix) {
  if (prefix === "/") {
    return pathname === "/";
  }

  return pathname === prefix || pathname.startsWith(`${prefix}/`);
}

export function matchesAnyPathPrefix(pathname, prefixes) {
  return prefixes.some((prefix) => matchesPathPrefix(pathname, prefix));
}