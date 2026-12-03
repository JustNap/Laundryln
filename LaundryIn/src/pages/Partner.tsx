import { useState } from "react";
import type { Order, OrderStatus, UserProfile } from "../types";
import { formatRupiah } from "../services/orderService";
import Button from "../components/Button";
import Modal from "../components/Modal";
import ProfilePanel from "../components/ProfilePanel";
import { Icon } from "../components/Brand";
import { OrderTable, StatCard, Status } from "../components/UI";

interface PartnerPageProps {
  page: string;
  orders: Order[];
  updateOrder: (id: string, changes: Partial<Order>) => void;
  user: UserProfile;
  onUserChange: (user: UserProfile) => void;
  onLogout: () => void;
  onDeleteAccount: () => void;
}

export default function PartnerPage({ page, orders, updateOrder, user, onUserChange, onDeleteAccount, onLogout }: PartnerPageProps) {
  const [selected, setSelected] = useState<Order | null>(null);
  const visibleOrders = orders.filter((order) => !order.partnerEmail || order.partnerEmail.toLowerCase() === user.email.toLowerCase());
  const action = (order: Order) => <button className="table-action" onClick={() => setSelected(order)}>Kelola</button>;

  if (page === "profile") return <ProfilePanel user={user} onUserChange={onUserChange} onLogout={onLogout} onDeleteAccount={onDeleteAccount} />;

  if (page === "dashboard") {
    const activeRevenue = visibleOrders.filter((order) => order.payment === "Lunas").reduce((sum, order) => sum + order.total, 0);
    return <>
      <div className="stats-grid four">
        <StatCard label="Total Pesanan" value={`${visibleOrders.length}`} note="Pesanan yang dapat dikelola mitra ini" icon="order" />
        <StatCard label="Sedang Diproses" value={`${visibleOrders.filter((order) => ["Diterima Laundry", "Sedang Dicuci"].includes(order.status)).length}`} note="Perlu dipantau" icon="shirt" tone="cyan" />
        <StatCard label="Siap Diantar" value={`${visibleOrders.filter((order) => order.status === "Siap Diantar").length}`} note="Menunggu kurir" icon="truck" tone="purple" />
        <StatCard label="Transaksi Lunas" value={formatRupiah(activeRevenue)} note="Akumulasi data demo" icon="wallet" tone="green" />
      </div>
      <section className="panel"><div className="panel-title"><div><h3>Pesanan Terbaru</h3><p>Pesanan yang membutuhkan perhatianmu</p></div></div><OrderTable orders={visibleOrders.slice(0, 6)} action={action} /></section>
      {selected && <ManageOrder order={selected} close={() => setSelected(null)} updateOrder={updateOrder} role="partner" user={user} />}
    </>;
  }

  const filtered = page === "orders"
    ? visibleOrders.filter((order) => ["Menunggu Konfirmasi", "Dijemput Kurir", "Diterima Laundry"].includes(order.status))
    : visibleOrders.filter((order) => ["Diterima Laundry", "Sedang Dicuci", "Siap Diantar"].includes(order.status));

  return <>
    <section className="panel"><div className="panel-title"><div><h3>{page === "orders" ? "Pesanan Masuk" : "Proses Laundry"}</h3><p>Kelola pesanan, jumlah item, dokumentasi, dan status.</p></div></div><OrderTable orders={filtered} action={action} /></section>
    {selected && <ManageOrder order={selected} close={() => setSelected(null)} updateOrder={updateOrder} role="partner" user={user} />}
  </>;
}

interface ManageOrderProps {
  order: Order;
  close: () => void;
  updateOrder: (id: string, changes: Partial<Order>) => void;
  role: "partner" | "courier";
  user: UserProfile;
}

export function ManageOrder({ order, close, updateOrder, role, user }: ManageOrderProps) {
  const [items, setItems] = useState(order.items || 0);
  const [weight, setWeight] = useState(order.weight);
  const [photo, setPhoto] = useState(order.photo || "");
  const allowed: OrderStatus[] = role === "partner"
    ? partnerNextStatuses(order.status)
    : courierNextStatuses(order.status);
  const [status, setStatus] = useState<OrderStatus>(allowed[0] || order.status);

  const save = () => {
    const changes: Partial<Order> = { status };
    if (role === "partner") {
      changes.items = items;
      changes.weight = weight;
      changes.photo = photo;
      changes.partnerEmail = user.email;
      const unitPrice: Record<string, number> = { "Cuci Kering Lipat": 12000, "Cuci Setrika": 15000, Express: 20000, "Dry Cleaning": 30000 };
      changes.total = (unitPrice[order.service] || 0) * weight;
    } else {
      changes.courierEmail = user.email;
      changes.courierName = user.name;
    }
    updateOrder(order.id, changes);
    close();
  };

  return <Modal title={`Kelola ${order.id}`} onClose={close}>
    <div className="manage-summary"><b>{order.customer}</b><span>{order.service} • {weight} kg</span><p><Icon name="pin" size={16} /> {order.address}</p>{order.pickupDate && <p>Jadwal: {order.pickupDate} · {order.pickupTime || "Waktu belum dipilih"}</p>}</div>
    {role === "partner" && <>
      <label className="modal-label">Jumlah item pakaian<input type="number" min="0" value={items} onChange={(event) => setItems(Math.max(0, Number(event.target.value)))} /></label>
      <label className="modal-label">Berat aktual (kg)<input type="number" min="0.1" step="0.1" value={weight} onChange={(event) => setWeight(Math.max(0.1, Number(event.target.value)))} /></label>
      <label className="upload"><Icon name="camera" size={28} /><b>{photo || "Unggah dokumentasi foto"}</b><span>Simulasi unggah JPG/PNG</span><input type="file" accept="image/*" onChange={(event) => setPhoto(event.target.files?.[0]?.name || "")} /></label>
    </>}
    <label className="modal-label">Perbarui status<select value={status} onChange={(event) => setStatus(event.target.value as OrderStatus)}>{allowed.map((item) => <option key={item} value={item}>{item}</option>)}</select></label>
    <div className="modal-actions"><Button variant="secondary" onClick={close}>Batal</Button><Button onClick={save}>Simpan Perubahan</Button></div>
  </Modal>;
}

function partnerNextStatuses(status: OrderStatus): OrderStatus[] {
  const transitions: Partial<Record<OrderStatus, OrderStatus[]>> = {
    "Menunggu Konfirmasi": ["Dijadwalkan"],
    "Dijemput Kurir": ["Diterima Laundry"],
    "Diterima Laundry": ["Sedang Dicuci"],
    "Sedang Dicuci": ["Siap Diantar"],
  };
  return transitions[status] || [status];
}

export function courierNextStatuses(status: OrderStatus): OrderStatus[] {
  const transitions: Partial<Record<OrderStatus, OrderStatus[]>> = {
    "Dijadwalkan": ["Dijemput Kurir"],
    "Siap Diantar": ["Dalam Pengantaran"],
    "Dalam Pengantaran": ["Selesai"],
  };
  return transitions[status] || [status];
}