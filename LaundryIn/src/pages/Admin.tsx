import { useState } from "react";
import type { Order, OrderStatus, UserProfile } from "../types";
import { formatRupiah, statusSteps } from "../services/orderService";
import Button from "../components/Button";
import Modal from "../components/Modal";
import { OrderTable, StatCard } from "../components/UI";

interface AdminPageProps {
  page: string;
  orders: Order[];
  users: UserProfile[];
  updateOrder: (id: string, changes: Partial<Order>) => void;
}

export default function AdminPage({ page, orders, users, updateOrder }: AdminPageProps) {
  const partners = users.filter((user) => user.role === "partner");
  const [selected, setSelected] = useState<Order | null>(null);

  if (page === "dashboard") {
    const revenue = orders.filter((order) => order.payment === "Lunas").reduce((sum, order) => sum + order.total, 0);
    const customers = users.filter((user) => user.role === "customer").length;
    return <>
      <div className="stats-grid four">
        <StatCard label="Total Pesanan" value={`${orders.length}`} note="Data pesanan prototype" icon="order" />
        <StatCard label="Pelanggan" value={`${customers}`} note="Akun pelanggan terdaftar" icon="users" tone="cyan" />
        <StatCard label="Mitra Terdaftar" value={`${partners.length}`} note="Akun mitra yang sudah mendaftar" icon="shirt" tone="purple" />
        <StatCard label="Pembayaran Lunas" value={formatRupiah(revenue)} note="Akumulasi pembayaran simulasi" icon="wallet" tone="green" />
      </div>
      <div className="admin-grid">
        <section className="panel"><div className="panel-title"><div><h3>Jumlah Pesanan per Status</h3><p>Distribusi data pesanan saat ini</p></div></div><div className="chart-area"><div className="chart-labels"><span>8</span><span>6</span><span>4</span><span>2</span><span>0</span></div><div className="bars">{statusSteps.filter((_, index) => index % 2 === 0).map((status) => { const count = orders.filter((order) => order.status === status).length; return <div key={status}><i style={{ height: `${Math.max(6, (count / Math.max(orders.length, 1)) * 100)}%` }} /><span>{status.split(" ")[0]}</span></div>; })}</div></div></section>
        <section className="panel"><div className="panel-title"><div><h3>Ringkasan Status</h3><p>Status dari seluruh pesanan</p></div></div><ul className="admin-status-list">{statusSteps.map((status) => <li key={status}><span>{status}</span><b>{orders.filter((order) => order.status === status).length}</b></li>)}</ul></section>
      </div>
      <section className="panel"><div className="panel-title"><div><h3>Pesanan Terbaru</h3><p>Aktivitas terbaru di platform</p></div></div><OrderTable orders={orders.slice(0, 8)} action={(order) => <button className="table-action" onClick={() => setSelected(order)}>Ubah status</button>} /></section>
      {selected && <StatusModal order={selected} onClose={() => setSelected(null)} onSave={(status) => { updateOrder(selected.id, { status }); setSelected(null); }} />}
    </>;
  }

  if (page === "orders") return <><section className="panel"><div className="panel-title"><div><h3>Kelola Semua Pesanan</h3><p>Pantau dan sesuaikan status pesanan platform.</p></div></div><OrderTable orders={orders} action={(order) => <button className="table-action" onClick={() => setSelected(order)}>Ubah status</button>} /></section>{selected && <StatusModal order={selected} onClose={() => setSelected(null)} onSave={(status) => { updateOrder(selected.id, { status }); setSelected(null); }} />}</>;
  if (page === "customers") {
    const customers = users.filter((user) => user.role === "customer");
    return <EntityTable title="Manajemen Pelanggan" subtitle="Daftar akun pelanggan yang telah melakukan registrasi." rows={customers.map((customer) => [customer.name, customer.email, `${orders.filter((order) => (order.customerEmail || "").toLowerCase() === customer.email.toLowerCase()).length} pesanan`, "Aktif"])} emptyMessage="Belum ada pelanggan yang terdaftar." />;
  }
  return <EntityTable title="Manajemen Mitra" subtitle="Daftar akun mitra laundry yang telah melakukan registrasi." rows={partners.map((partner) => [partner.name, partner.email, "Akun terdaftar", "Aktif"])} emptyMessage="Belum ada mitra laundry yang terdaftar. Akun mitra yang baru mendaftar akan muncul di sini." />;
}

function StatusModal({ order, onClose, onSave }: { order: Order; onClose: () => void; onSave: (status: OrderStatus) => void }) {
  const [status, setStatus] = useState<OrderStatus>(order.status);
  return <Modal title={`Ubah status ${order.id}`} onClose={onClose}><label className="modal-label">Status pesanan<select value={status} onChange={(event) => setStatus(event.target.value as OrderStatus)}>{statusSteps.map((item) => <option key={item} value={item}>{item}</option>)}</select></label><div className="modal-actions"><Button variant="secondary" onClick={onClose}>Batal</Button><Button onClick={() => onSave(status)}>Simpan</Button></div></Modal>;
}

function EntityTable({ title, subtitle, rows, emptyMessage = "Belum ada data untuk ditampilkan." }: { title: string; subtitle: string; rows: string[][]; emptyMessage?: string }) {
  const [selected, setSelected] = useState<string[] | null>(null);
  return <>
    <section className="panel"><div className="panel-title"><div><h3>{title}</h3><p>{subtitle}</p></div></div><div className="table-wrap"><table><thead><tr><th>NAMA</th><th>KONTAK / LOKASI</th><th>AKTIVITAS</th><th>STATUS</th><th>AKSI</th></tr></thead><tbody>{rows.length === 0 ? <tr><td colSpan={5}>{emptyMessage}</td></tr> : rows.map((row) => <tr key={row[0]}><td><b>{row[0]}</b></td><td>{row[1]}</td><td>{row[2]}</td><td><span className={`status ${row[3] === "Aktif" ? "green" : "orange"}`}><i />{row[3]}</span></td><td><button className="table-action" onClick={() => setSelected(row)}>Lihat detail</button></td></tr>)}</tbody></table></div></section>
    {selected && <Modal title={`Detail ${selected[0]}`} onClose={() => setSelected(null)}><div className="manage-summary"><b>{selected[0]}</b><span>{selected[1]}</span><p>{selected[2]}</p><p>Status: {selected[3]}</p></div><div className="modal-actions"><Button onClick={() => setSelected(null)}>Tutup</Button></div></Modal>}
  </>;
}