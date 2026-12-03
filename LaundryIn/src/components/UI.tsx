import type { ReactNode } from "react";
import type { Order, OrderStatus } from "../types";
import { formatRupiah } from "../services/orderService";
import { Icon } from "./Brand";

export function StatCard({
  label,
  value,
  note,
  icon,
  tone = "blue",
}: {
  label: string;
  value: string;
  note: string;
  icon: string;
  tone?: string;
}) {
  return (
    <div className="stat-card">
      <div className={`stat-icon ${tone}`}><Icon name={icon} /></div>
      <div><span>{label}</span><strong>{value}</strong><small>{note}</small></div>
    </div>
  );
}

export function Status({ value }: { value: OrderStatus }) {
  const tone = value === "Selesai" ? "green" : value.includes("Menunggu") ? "orange" : "blue";
  return <span className={`status ${tone}`}><i />{value}</span>;
}

export function OrderTable({
  orders,
  action,
  onSelect,
}: {
  orders: Order[];
  action?: (order: Order) => ReactNode;
  onSelect?: (order: Order) => void;
}) {
  return (
    <div className="table-wrap">
      <table>
        <thead><tr><th>ID PESANAN</th><th>PELANGGAN</th><th>LAYANAN</th><th>TANGGAL</th><th>TOTAL</th><th>STATUS</th>{(action || onSelect) && <th>AKSI</th>}</tr></thead>
        <tbody>
          {orders.map((order) => (
            <tr key={order.id}>
              <td><b>{order.id}</b></td>
              <td>{order.customer}</td>
              <td>{order.service}<small>{order.weight} kg</small></td>
              <td>{order.date}</td>
              <td><b>{formatRupiah(order.total)}</b></td>
              <td><Status value={order.status} /></td>
              {(action || onSelect) && <td>{action ? action(order) : <button className="table-action" onClick={() => onSelect?.(order)}>Detail</button>}</td>}
            </tr>
          ))}
        </tbody>
      </table>
      {orders.length === 0 && <div className="empty">Belum ada pesanan pada kategori ini.</div>}
    </div>
  );
}

export function EmptyState({
  title,
  text,
  action,
  actionLabel = "Pesan Laundry",
}: {
  title: string;
  text: string;
  action: () => void;
  actionLabel?: string;
}) {
  return (
    <div className="panel empty-state">
      <span><Icon name="shirt" size={40} /></span>
      <h2>{title}</h2><p>{text}</p>
      <button className="btn btn-primary" onClick={action}>{actionLabel}</button>
    </div>
  );
}

export function Toast({ message }: { message: string }) {
  return <div className="toast" role="status"><span><Icon name="check" /></span><div><b>Berhasil</b><p>{message}</p></div></div>;
}
