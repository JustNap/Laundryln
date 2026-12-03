import type { Role } from "../types";
import { roleNames } from "../services/orderService";
import { Logo, Icon } from "./Brand";

const menus: Record<Role, { key: string; label: string; icon: string }[]> = {
  customer: [
    { key: "dashboard", label: "Beranda", icon: "home" },
    { key: "booking", label: "Pesan Laundry", icon: "shirt" },
    { key: "tracking", label: "Lacak Pesanan", icon: "pin" },
    { key: "history", label: "Riwayat", icon: "order" },
    { key: "payment", label: "Pembayaran", icon: "wallet" },
    { key: "profile", label: "Profil", icon: "user" },
  ],
  partner: [
    { key: "dashboard", label: "Ringkasan", icon: "home" },
    { key: "orders", label: "Pesanan Masuk", icon: "order" },
    { key: "processing", label: "Proses Laundry", icon: "shirt" },
    { key: "profile", label: "Profil Bisnis", icon: "user" },
  ],
  courier: [
    { key: "dashboard", label: "Ringkasan", icon: "home" },
    { key: "pickup", label: "Tugas Penjemputan", icon: "order" },
    { key: "delivery", label: "Tugas Pengantaran", icon: "truck" },
    { key: "profile", label: "Profil Kurir", icon: "user" },
  ],
  admin: [
    { key: "dashboard", label: "Dashboard", icon: "chart" },
    { key: "orders", label: "Kelola Pesanan", icon: "order" },
    { key: "customers", label: "Pelanggan", icon: "users" },
    { key: "partners", label: "Mitra Laundry", icon: "shirt" },
  ],
};

interface SidebarProps {
  role: Role;
  page: string;
  setPage: (page: string) => void;
  logout: () => void;
  onHelp?: () => void;
}

export default function Sidebar({ role, page, setPage, logout, onHelp }: SidebarProps) {
  return (
    <aside className="sidebar">
      <Logo light />
      <div className="role-pill">{roleNames[role]} Portal</div>
      <nav aria-label="Navigasi utama">
        {menus[role].map((menu) => (
          <button
            key={menu.key}
            type="button"
            className={page === menu.key ? "active" : ""}
            onClick={() => setPage(menu.key)}
          >
            <Icon name={menu.icon} />{menu.label}
          </button>
        ))}
      </nav>
      <div className="sidebar-help">
        <span><Icon name="sparkle" /></span>
        <b>Butuh bantuan?</b>
        <p>Tim kami siap membantu setiap hari.</p>
        <button type="button" onClick={onHelp}>Hubungi Bantuan</button>
      </div>
      <button className="logout" type="button" onClick={logout}>
        <Icon name="logout" /> Keluar
      </button>
    </aside>
  );
}
