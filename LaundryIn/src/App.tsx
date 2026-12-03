import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import { Icon } from "./components/Brand";
import { Landing, Onboarding } from "./pages/Landing";
import Auth from "./pages/Auth";
import CustomerPage from "./pages/Customer";
import PartnerPage from "./pages/Partner";
import CourierPage from "./pages/Courier";
import AdminPage from "./pages/Admin";
import type { AppScreen, Order, Role, UserProfile } from "./types";
import { loadOrders, loadUser, loadUsers, saveOrders, saveUser, saveUsers, STORAGE_KEYS, updateOrderInList } from "./services/orderService";

const defaultUsers: Record<Role, UserProfile> = {
  customer: { role: "customer", name: "Rani Pratiwi", email: "rani@email.com", phone: "0812 3456 7890", address: "Jl. Melati No. 24, Bandung" },
  partner: { role: "partner", name: "Laundry Bersih", email: "halo@laundrybersih.id", phone: "08.00–20.00 WIB", address: "Jl. Sukajadi No. 55, Bandung" },
  courier: { role: "courier", name: "Arif Setiawan", email: "arif@kurir.id", phone: "Honda Beat • D 4123 QZ", address: "Bandung" },
  admin: { role: "admin", name: "Admin LaundryIn", email: "admin@laundryin.id", phone: "Super Admin", address: "Kantor LaundryIn" },
};

function AppShell({
  role,
  user,
  orders,
  users,
  onAddOrder,
  onUpdateOrder,
  onUserChange,
  onDeleteAccount,
  onLogout,
}: {
  role: Role;
  user: UserProfile;
  orders: Order[];
  users: UserProfile[];
  onAddOrder: (order: Order) => void;
  onUpdateOrder: (id: string, changes: Partial<Order>) => void;
  onUserChange: (user: UserProfile) => void;
  onDeleteAccount: () => void;
  onLogout: () => void;
}) {
  const [page, setPage] = useState("dashboard");
  const [selectedOrderId, setSelectedOrderId] = useState<string | undefined>(() => localStorage.getItem(STORAGE_KEYS.selectedOrder) || undefined);
  const [toast, setToast] = useState("");

  const titles: Record<string, string> = {
    dashboard: role === "customer" ? "Beranda" : "Ringkasan Aktivitas",
    booking: "Pesan Laundry",
    tracking: "Lacak Pesanan",
    detail: "Detail Pesanan",
    history: "Riwayat Pesanan",
    payment: "Pembayaran",
    profile: role === "partner" ? "Profil Bisnis" : "Profil Saya",
    orders: "Kelola Pesanan",
    processing: "Proses Laundry",
    pickup: "Tugas Penjemputan",
    delivery: "Tugas Pengantaran",
    customers: "Manajemen Pelanggan",
    partners: "Manajemen Mitra",
  };

  const selectOrder = (id: string) => {
    setSelectedOrderId(id);
    localStorage.setItem(STORAGE_KEYS.selectedOrder, id);
  };

  const addOrder = (order: Order) => onAddOrder(order);

  let content: ReactNode;
  if (role === "customer") {
    content = <CustomerPage
      page={page}
      navigate={setPage}
      orders={orders}
      user={user}
      addOrder={addOrder}
      updateOrder={onUpdateOrder}
      selectedOrderId={selectedOrderId}
      setSelectedOrderId={selectOrder}
      onUserChange={onUserChange}
      onDeleteAccount={onDeleteAccount}
      onLogout={onLogout}
    />;
  } else if (role === "partner") {
    content = <PartnerPage page={page} orders={orders} updateOrder={onUpdateOrder} user={user} onUserChange={onUserChange} onDeleteAccount={onDeleteAccount} onLogout={onLogout} />;
  } else if (role === "courier") {
    content = <CourierPage page={page} orders={orders} updateOrder={onUpdateOrder} user={user} onUserChange={onUserChange} onDeleteAccount={onDeleteAccount} onLogout={onLogout} />;
  } else {
    content = <AdminPage page={page} orders={orders} users={users} updateOrder={onUpdateOrder} />;
  }

  return (
    <div className="app-shell">
      <Sidebar
        role={role}
        page={page}
        setPage={setPage}
        logout={onLogout}
        onHelp={() => setToast("Tim bantuan LaundryIn dapat dihubungi melalui kanal demo.")}
      />
      <main className="app-main">
        <Header role={role} title={titles[page] || "LaundryIn"} user={user} onNotification={() => setToast("Belum ada notifikasi baru.")} />
        <div className="page-content">{content}</div>
      </main>
      {toast && <div className="toast" role="status"><span><Icon name="check" /></span><div><b>Informasi</b><p>{toast}</p></div><button className="toast-close" onClick={() => setToast("")}>×</button></div>}
    </div>
  );
}

export default function App() {
  const [screen, setScreen] = useState<AppScreen>("landing");
  const [initialRole, setInitialRole] = useState<Role>("customer");
  const [user, setUser] = useState<UserProfile>(() => loadUser() || defaultUsers.customer);
  const [role, setRole] = useState<Role>(() => loadUser()?.role || "customer");
  const [orders, setOrders] = useState<Order[]>(() => loadOrders());
  const [registeredUsers, setRegisteredUsers] = useState<UserProfile[]>(() => loadUsers());

  useEffect(() => saveOrders(orders), [orders]);
  useEffect(() => saveUsers(registeredUsers), [registeredUsers]);

  const addOrder = (order: Order) => setOrders((current) => [order, ...current]);
  const updateOrder = (id: string, changes: Partial<Order>) => setOrders((current) => updateOrderInList(current, id, changes));

  const login = (nextUser: UserProfile) => {
    setUser(nextUser);
    setRole(nextUser.role);
    saveUser(nextUser);
    setScreen("app");
  };

  const logout = () => {
    localStorage.removeItem(STORAGE_KEYS.user);
    setRole("customer");
    setUser(defaultUsers.customer);
    setInitialRole("customer");
    setScreen("landing");
  };

  const deleteAccount = () => {
    const email = user.email.trim().toLowerCase();
    setRegisteredUsers((current) => current.filter((item) => !(item.email.toLowerCase() === email && item.role === role)));
    setOrders((current) => {
      if (role === "customer") return current.filter((order) => (order.customerEmail || "").toLowerCase() !== email);
      if (role === "partner") return current.map((order) => order.partnerEmail?.toLowerCase() === email ? { ...order, partnerEmail: undefined } : order);
      if (role === "courier") return current.map((order) => order.courierEmail?.toLowerCase() === email ? { ...order, courierEmail: undefined, courierName: undefined } : order);
      return current;
    });
    localStorage.removeItem(STORAGE_KEYS.profile);
    localStorage.removeItem(STORAGE_KEYS.selectedOrder);
    logout();
  };

  const openRegister = (roleToSelect: Role = "customer") => {
    setInitialRole(roleToSelect);
    setScreen("register");
  };

  if (screen === "landing") {
    return <Landing onStart={() => setScreen("onboarding")} onLogin={() => { setInitialRole("customer"); setScreen("login"); }} onPartnerRegister={() => openRegister("partner")} />;
  }
  if (screen === "onboarding") return <Onboarding onDone={() => setScreen("login")} />;
  if (screen === "login" || screen === "register") {
    return <Auth
      mode={screen}
      initialRole={initialRole}
      registeredUsers={registeredUsers}
      onBack={() => setScreen("landing")}
      onSuccess={(nextUser) => {
        if (screen === "register") setRegisteredUsers((current) => [...current, nextUser]);
        login(nextUser);
      }}
      onSwitch={() => setScreen(screen === "login" ? "register" : "login")}
    />;
  }
  return <AppShell
    role={role}
    user={user}
    orders={orders}
    users={registeredUsers}
    onAddOrder={addOrder}
    onUpdateOrder={updateOrder}
    onUserChange={(nextUser) => {
      const oldEmail = user.email.toLowerCase();
      const newEmail = nextUser.email.trim().toLowerCase();
      setUser(nextUser);
      saveUser(nextUser);
      setRegisteredUsers((current) => current.map((item) =>
        item.role === user.role && item.email.toLowerCase() === oldEmail ? nextUser : item,
      ));
      setOrders((current) => current.map((order) => {
        if (user.role === "customer" && (order.customerEmail || "").toLowerCase() === oldEmail) {
          return { ...order, customerEmail: newEmail, customer: nextUser.name };
        }
        if (user.role === "partner" && order.partnerEmail?.toLowerCase() === oldEmail) {
          return { ...order, partnerEmail: newEmail };
        }
        if (user.role === "courier" && order.courierEmail?.toLowerCase() === oldEmail) {
          return { ...order, courierEmail: newEmail, courierName: nextUser.name };
        }
        return order;
      }));
    }}
    onDeleteAccount={deleteAccount}
    onLogout={logout}
  />;
}