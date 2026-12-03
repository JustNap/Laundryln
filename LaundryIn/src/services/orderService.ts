import type { Order, OrderStatus, Role, UserProfile } from "../types";

export const STORAGE_KEYS = {
  orders: "laundryin_orders",
  user: "laundryin_user",
  users: "laundryin_users",
  profile: "laundryin_profile",
  selectedOrder: "laundryin_selected_order",
};

export const roleNames: Record<Role, string> = {
  customer: "Customer",
  partner: "Mitra Laundry",
  courier: "Kurir",
  admin: "Admin",
};

export const statusSteps: OrderStatus[] = [
  "Menunggu Konfirmasi",
  "Dijadwalkan",
  "Dijemput Kurir",
  "Diterima Laundry",
  "Sedang Dicuci",
  "Siap Diantar",
  "Dalam Pengantaran",
  "Selesai",
];

export const serviceOptions = [
  { name: "Cuci Kering Lipat", price: 12000, time: "2–3 hari", icon: "shirt" },
  { name: "Cuci Setrika", price: 15000, time: "2–3 hari", icon: "iron" },
  { name: "Express", price: 20000, time: "6 jam", icon: "bolt" },
  { name: "Dry Cleaning", price: 30000, time: "3–4 hari", icon: "sparkle" },
];

export const initialOrders: Order[] = [
  {
    id: "LI-240801",
    customer: "Rani Pratiwi",
    customerEmail: "rani@email.com",
    service: "Cuci Kering Lipat",
    weight: 4,
    total: 48000,
    status: "Sedang Dicuci",
    date: "08 Agu 2025",
    address: "Jl. Melati No. 24, Bandung",
    payment: "Lunas",
    items: 12,
    courierName: "Arif Setiawan",
  },
  {
    id: "LI-240802",
    customer: "Dimas Saputra",
    customerEmail: "dimas@email.com",
    service: "Cuci Setrika",
    weight: 6,
    total: 90000,
    status: "Dijadwalkan",
    date: "08 Agu 2025",
    address: "Jl. Sukajadi No. 18, Bandung",
    payment: "Belum dibayar",
    courierName: "Arif Setiawan",
  },
  {
    id: "LI-240799",
    customer: "Nadia Putri",
    customerEmail: "nadia@email.com",
    service: "Express",
    weight: 3,
    total: 60000,
    status: "Siap Diantar",
    date: "07 Agu 2025",
    address: "Jl. Cihampelas No. 71, Bandung",
    payment: "Lunas",
    items: 8,
    courierName: "Arif Setiawan",
  },
  {
    id: "LI-240795",
    customer: "Rani Pratiwi",
    customerEmail: "rani@email.com",
    service: "Cuci Kering Lipat",
    weight: 5,
    total: 60000,
    status: "Selesai",
    date: "04 Agu 2025",
    address: "Jl. Melati No. 24, Bandung",
    payment: "Lunas",
    rating: 5,
  },
];

export function formatRupiah(value: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);
}

export function loadOrders(): Order[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.orders);
    if (!raw) return initialOrders;
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as Order[]) : initialOrders;
  } catch {
    return initialOrders;
  }
}

export function saveOrders(orders: Order[]): void {
  localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
}

export function loadUser(): UserProfile | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.user);
    return raw ? (JSON.parse(raw) as UserProfile) : null;
  } catch {
    return null;
  }
}

export function saveUser(user: UserProfile): void {
  localStorage.setItem(STORAGE_KEYS.user, JSON.stringify(user));
}

export function loadUsers(): UserProfile[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.users);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as UserProfile[]) : [];
  } catch {
    return [];
  }
}

export function saveUsers(users: UserProfile[]): void {
  localStorage.setItem(STORAGE_KEYS.users, JSON.stringify(users));
}

export function customerOrders(orders: Order[], user: UserProfile): Order[] {
  return orders.filter((order) => {
    if (order.customerEmail && user.email) {
      return order.customerEmail.toLowerCase() === user.email.toLowerCase();
    }
    return order.customer.toLowerCase() === user.name.toLowerCase();
  });
}

export function getOrderById(orders: Order[], id?: string): Order | undefined {
  if (!id) return undefined;
  return orders.find((order) => order.id === id);
}

export function updateOrderInList(
  orders: Order[],
  orderId: string,
  changes: Partial<Order>,
): Order[] {
  return orders.map((order) =>
    order.id === orderId ? { ...order, ...changes } : order,
  );
}

export function makeOrderId(): string {
  return `LI-${Date.now().toString().slice(-6)}`;
}

export function friendlyNameFromEmail(email: string): string {
  const localPart = email.split("@")[0] || "Pelanggan";
  if (localPart.toLowerCase() === "rani") return "Rani Pratiwi";
  if (localPart.toLowerCase() === "dimas") return "Dimas Saputra";
  if (localPart.toLowerCase() === "nadia") return "Nadia Putri";
  return localPart
    .replace(/[._-]+/g, " ")
    .split(" ")
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}