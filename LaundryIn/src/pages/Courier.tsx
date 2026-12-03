import { useState } from "react";
import type { Order, UserProfile } from "../types";
import ProfilePanel from "../components/ProfilePanel";
import Button from "../components/Button";
import { Icon } from "../components/Brand";
import { EmptyState, StatCard, Status } from "../components/UI";
import { ManageOrder } from "./Partner";

interface CourierPageProps {
  page: string;
  orders: Order[];
  updateOrder: (id: string, changes: Partial<Order>) => void;
  user: UserProfile;
  onUserChange: (user: UserProfile) => void;
  onLogout: () => void;
  onDeleteAccount: () => void;
}

export default function CourierPage({ page, orders, updateOrder, user, onUserChange, onDeleteAccount, onLogout }: CourierPageProps) {
  const [selected, setSelected] = useState<Order | null>(null);
  if (page === "profile") return <ProfilePanel user={user} onUserChange={onUserChange} onLogout={onLogout} onDeleteAccount={onDeleteAccount} />;

  const visibleOrders = orders.filter((order) => !order.courierEmail || order.courierEmail.toLowerCase() === user.email.toLowerCase());
  const pickups = visibleOrders.filter((order) => order.status === "Dijadwalkan");
  const deliveries = visibleOrders.filter((order) => ["Siap Diantar", "Dalam Pengantaran"].includes(order.status));
  const tasks = page === "pickup" ? pickups : page === "delivery" ? deliveries : [...pickups, ...deliveries];

  return <>
    {page === "dashboard" && <>
      <div className="courier-banner"><div><span>STATUS HARI INI</span><h2>Siap bertugas, {user.name.split(" ")[0]}?</h2><p>Kamu memiliki {pickups.length + deliveries.length} tugas terjadwal hari ini.</p></div><div className="online"><i /> Aktif menerima tugas (simulasi)</div></div>
      <div className="stats-grid three"><StatCard label="Penjemputan" value={`${pickups.length}`} note="Tugas menunggu" icon="order" /><StatCard label="Pengantaran" value={`${deliveries.length}`} note="Tugas hari ini" icon="truck" tone="cyan" /><StatCard label="Tugas Selesai" value={`${visibleOrders.filter((order) => order.status === "Selesai" && order.courierEmail?.toLowerCase() === user.email.toLowerCase()).length}`} note="Dari data demo" icon="check" tone="green" /></div>
    </>}
    <TaskList title={page === "pickup" ? "Tugas Penjemputan" : page === "delivery" ? "Tugas Pengantaran" : "Tugas Berikutnya"} orders={tasks} onTask={setSelected} />
    {selected && <ManageOrder order={selected} close={() => setSelected(null)} updateOrder={updateOrder} role="courier" user={user} />}
  </>;
}

function TaskList({ title, orders, onTask }: { title: string; orders: Order[]; onTask: (order: Order) => void }) {
  if (orders.length === 0) return <EmptyState title="Tidak ada tugas aktif" text="Tugas penjemputan dan pengantaran akan muncul setelah pesanan diproses." action={() => window.alert("Tugas baru akan muncul ketika ada pesanan yang sesuai statusnya.")} actionLabel="Mengerti" />;
  return <section className="panel"><div className="panel-title"><div><h3>{title}</h3><p>GPS dan navigasi ditampilkan sebagai simulasi.</p></div></div><div className="task-list">{orders.map((order, index) => <div className="task-card" key={order.id}><span className="task-number">{String(index + 1).padStart(2, "0")}</span><div className="task-main"><small>{order.id}</small><h3>{order.customer}</h3><p><Icon name="pin" size={15} /> {order.address}</p></div><div className="task-meta"><span>{order.service}</span><b>{order.weight} kg</b></div><Status value={order.status} /><Button onClick={() => onTask(order)}>Buka Tugas</Button></div>)}</div></section>;
}