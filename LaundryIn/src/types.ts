export type Role = "customer" | "partner" | "courier" | "admin";

export type AppScreen = "landing" | "onboarding" | "login" | "register" | "app";

export type OrderStatus =
  | "Menunggu Konfirmasi"
  | "Dijadwalkan"
  | "Dijemput Kurir"
  | "Diterima Laundry"
  | "Sedang Dicuci"
  | "Siap Diantar"
  | "Dalam Pengantaran"
  | "Selesai";

export type PaymentStatus = "Belum dibayar" | "Lunas";

export interface Order {
  id: string;
  customer: string;
  customerEmail?: string;
  service: string;
  weight: number;
  total: number;
  status: OrderStatus;
  date: string;
  pickupDate?: string;
  pickupTime?: string;
  address: string;
  payment: PaymentStatus;
  items?: number;
  note?: string;
  photo?: string;
  rating?: number;
  review?: string;
  courierName?: string;
  partnerEmail?: string;
  courierEmail?: string;
}

export interface UserProfile {
  role: Role;
  name: string;
  email: string;
  phone?: string;
  address?: string;
}

export interface ServiceOption {
  name: string;
  price: number;
  time: string;
  icon: string;
}