import { useMemo, useState } from "react";
import type { Order, UserProfile } from "../types";
import { customerOrders, formatRupiah, makeOrderId, serviceOptions, statusSteps } from "../services/orderService";
import Button from "../components/Button";
import Modal from "../components/Modal";
import ProfilePanel from "../components/ProfilePanel";
import { Icon } from "../components/Brand";
import { EmptyState, OrderTable, StatCard, Status, Toast } from "../components/UI";

interface CustomerPageProps {
  page: string;
  navigate: (page: string) => void;
  orders: Order[];
  user: UserProfile;
  addOrder: (order: Order) => void;
  updateOrder: (id: string, changes: Partial<Order>) => void;
  selectedOrderId?: string;
  setSelectedOrderId: (id: string) => void;
  onUserChange: (user: UserProfile) => void;
  onLogout: () => void;
  onDeleteAccount: () => void;
}

export default function CustomerPage(props: CustomerPageProps) {
  const { page } = props;
  if (page === "booking") return <Booking {...props} />;
  if (page === "tracking" || page === "detail") return <Tracking {...props} />;
  if (page === "history") return <History {...props} />;
  if (page === "payment") return <Payment {...props} />;
  if (page === "profile") return <ProfilePanel user={props.user} onUserChange={props.onUserChange} onLogout={props.onLogout} onDeleteAccount={props.onDeleteAccount} />;
  return <CustomerDashboard {...props} />;
}

function CustomerDashboard({ orders, user, navigate, setSelectedOrderId }: CustomerPageProps) {
  const mine = customerOrders(orders, user);
  const active = mine.find((order) => order.status !== "Selesai");
  return <>
    <div className="welcome-banner">
      <div><span>SELAMAT DATANG, {user.name.toLocaleUpperCase("id-ID")}</span><h2>Laundry hari ini? Biar kami yang urus.</h2><p>Pesan sekarang dan dapatkan gratis biaya jemput untuk pesanan pertamamu.</p><Button onClick={() => navigate("booking")}>Pesan Sekarang <Icon name="arrow" size={18} /></Button></div>
      <div className="mini-machine"><Icon name="shirt" size={60} /></div>
    </div>
    <div className="stats-grid three">
      <StatCard label="Pesanan Aktif" value={`${mine.filter((order) => order.status !== "Selesai").length}`} note="Sedang diproses" icon="order" />
      <StatCard label="Total Laundry" value={`${mine.length}`} note="Sejak bergabung" icon="shirt" tone="cyan" />
      <StatCard label="Poin Reward" value="280" note="Tukar dengan diskon" icon="star" tone="purple" />
    </div>
    <div className="dashboard-grid">
      <section className="panel">
        <div className="panel-title"><div><h3>Pesanan Aktif</h3><p>Pantau status laundry terbarumu</p></div><button onClick={() => navigate("tracking")}>Lihat detail</button></div>
        {active ? <div className="active-order">
          <div className="order-summary"><span className="service-icon"><Icon name="shirt" /></span><div><small>{active.id}</small><h3>{active.service}</h3><p>{active.weight} kg • {active.date}</p></div><Status value={active.status} /></div>
          <div className="progress-line">{statusSteps.slice(1, 7).map((status, index) => <div key={status} className={index <= statusSteps.indexOf(active.status) - 1 ? "done" : ""}><i>{index <= statusSteps.indexOf(active.status) - 1 ? "✓" : ""}</i><span>{status.replace("Dijemput Kurir", "Dijemput").replace("Diterima Laundry", "Diterima")}</span></div>)}</div>
          <button className="table-action" onClick={() => { setSelectedOrderId(active.id); navigate("tracking"); }}>Buka detail pesanan</button>
        </div> : <div className="empty">Belum ada pesanan aktif. Buat pesanan pertamamu.</div>}
      </section>
      <section className="panel"><div className="panel-title"><div><h3>Layanan Favorit</h3><p>Pesan kembali dengan cepat</p></div></div>{serviceOptions.slice(0, 3).map((service) => <button className="service-row" key={service.name} onClick={() => navigate("booking")}><span><Icon name={service.icon} /></span><div><b>{service.name}</b><small>Mulai {formatRupiah(service.price)}/kg</small></div><Icon name="arrow" size={18} /></button>)}</section>
    </div>
  </>;
}

function Booking({ addOrder, navigate, user, setSelectedOrderId }: CustomerPageProps) {
  const [selected, setSelected] = useState(serviceOptions[0]);
  const [weight, setWeight] = useState(3);
  const [address, setAddress] = useState(user.address || "Jl. Melati No. 24, Bandung");
  const [date, setDate] = useState("");
  const [pickupTime, setPickupTime] = useState("10:00–12:00");
  const [note, setNote] = useState("");
  const [error, setError] = useState("");
  const [confirm, setConfirm] = useState(false);

  const total = selected.price * weight;
  const submit = () => {
    if (!address.trim() || !date) return setError("Alamat dan tanggal penjemputan wajib diisi.");
    if (weight < 1 || weight > 30) return setError("Estimasi berat harus antara 1 sampai 30 kg.");
    if (new Date(`${date}T00:00:00`) < new Date(new Date().toDateString())) return setError("Tanggal penjemputan tidak boleh di masa lalu.");
    setError("");
    setConfirm(true);
  };

  const create = () => {
    const order: Order = {
      id: makeOrderId(), customer: user.name, customerEmail: user.email,
      service: selected.name, weight, total, status: "Menunggu Konfirmasi",
      date: new Date(`${date}T00:00:00`).toLocaleDateString("id-ID", { day: "2-digit", month: "short", year: "numeric" }),
      pickupDate: date, pickupTime, address, payment: "Belum dibayar", note,
    };
    addOrder(order);
    setSelectedOrderId(order.id);
    setConfirm(false);
    navigate("tracking");
  };

  return <>
    <section className="booking-layout">
      <div><div className="panel booking-panel">
        <div className="form-section"><span className="section-no">1</span><div><h3>Pilih layanan</h3><p>Harga dihitung berdasarkan estimasi berat.</p></div></div>
        <div className="service-grid">{serviceOptions.map((service) => <button key={service.name} onClick={() => setSelected(service)} className={selected.name === service.name ? "selected" : ""}><span><Icon name={service.icon} /></span><b>{service.name}</b><small>{formatRupiah(service.price)}/kg</small><em>{service.time}</em></button>)}</div>
        <div className="form-section"><span className="section-no">2</span><div><h3>Detail penjemputan</h3><p>Kurir akan datang sesuai jadwal pilihanmu.</p></div></div>
        <div className="form-grid">
          <label className="full">Alamat penjemputan<textarea value={address} onChange={(event) => setAddress(event.target.value)} required /></label>
          <label>Tanggal<input type="date" value={date} min={new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10)} onChange={(event) => setDate(event.target.value)} required /></label>
          <label>Waktu penjemputan<select value={pickupTime} onChange={(event) => setPickupTime(event.target.value)}><option>08:00–10:00</option><option>10:00–12:00</option><option>13:00–15:00</option><option>16:00–18:00</option></select></label>
          <label>Estimasi berat (kg)<input type="number" min="1" max="30" value={weight} onChange={(event) => setWeight(Math.max(1, Math.min(30, Number(event.target.value) || 1)))} /></label>
          <label className="full">Catatan untuk kurir<textarea value={note} onChange={(event) => setNote(event.target.value)} placeholder="Contoh: titip ke satpam jika tidak ada orang" /></label>
        </div>
        {error && <div className="form-error" role="alert">{error}</div>}
      </div></div>
      <aside className="panel summary-card"><h3>Ringkasan Pesanan</h3><div className="summary-service"><span><Icon name={selected.icon} /></span><div><b>{selected.name}</b><small>{weight} kg × {formatRupiah(selected.price)}</small></div></div><dl><div><dt>Subtotal</dt><dd>{formatRupiah(total)}</dd></div><div><dt>Biaya jemput</dt><dd className="free">Gratis</dd></div><div><dt>Total estimasi</dt><dd>{formatRupiah(total)}</dd></div></dl><p className="sim-note">Harga akhir akan disesuaikan setelah penimbangan oleh mitra laundry.</p><Button onClick={submit}>Konfirmasi Pesanan</Button></aside>
    </section>
    {confirm && <Modal title="Konfirmasi pesanan?" onClose={() => setConfirm(false)}><p>Pastikan layanan, alamat, tanggal, dan jadwal penjemputan sudah benar.</p><div className="manage-summary"><b>{selected.name} · {weight} kg</b><span>{formatRupiah(total)}</span><p>{address}</p><p>{date} · {pickupTime}</p></div><div className="modal-actions"><Button variant="secondary" onClick={() => setConfirm(false)}>Periksa lagi</Button><Button onClick={create}>Ya, buat pesanan</Button></div></Modal>}
  </>;
}

function Tracking({ orders, user, navigate, selectedOrderId, setSelectedOrderId }: CustomerPageProps) {
  const mine = customerOrders(orders, user);
  const active = useMemo(() => {
    const chosen = mine.find((order) => order.id === selectedOrderId);
    return chosen || mine.find((order) => order.status !== "Selesai") || mine[0];
  }, [mine, selectedOrderId]);

  if (!active) return <EmptyState title="Belum ada pesanan" text="Buat pesanan laundry pertamamu sekarang." action={() => navigate("booking")} />;
  const current = statusSteps.indexOf(active.status);

  return <div className="tracking-grid">
    <section className="panel"><div className="tracking-head"><div><span>ID PESANAN</span><h2>{active.id}</h2><p>{active.service} • {active.weight} kg</p></div><Status value={active.status} /></div>
      <div className="timeline">{statusSteps.map((status, index) => <div className={index <= current ? "complete" : ""} key={status}><span>{index < current ? "✓" : index === current ? "●" : ""}</span><div><b>{status}</b><p>{index <= current ? (index === current ? "Pesanan berada pada tahap ini" : "Tahap selesai") : "Menunggu proses sebelumnya"}</p></div></div>)}</div>
      {active.note && <div className="notice"><Icon name="order" /><div><b>Catatan pelanggan</b><p>{active.note}</p></div></div>}
      <div className="tracking-actions"><Button variant="secondary" onClick={() => navigate("history")}>Riwayat Pesanan</Button><Button onClick={() => navigate("payment")}>Lihat Pembayaran</Button></div>
    </section>
    <aside><div className="panel courier-card"><span className="courier-avatar">AS</span><div><small>KURIR BERTUGAS</small><h3>{active.courierName || "Kurir LaundryIn"}</h3><p>Informasi kendaraan simulasi</p></div><button type="button" onClick={() => window.alert("Kontak kurir merupakan simulasi prototype.")}>Hubungi</button></div><div className="panel address-card"><h3><Icon name="pin" /> Alamat Penjemputan</h3><p>{active.address}</p><div className="fake-map"><Icon name="pin" size={32} /><span>GPS disimulasikan</span></div></div>
      <div className="panel"><h3>Pesanan lainnya</h3>{mine.filter((order) => order.id !== active.id).slice(0, 4).map((order) => <button className="service-row" key={order.id} onClick={() => setSelectedOrderId(order.id)}><span><Icon name="order" /></span><div><b>{order.id}</b><small>{order.service}</small></div><Status value={order.status} /></button>)}</div></aside>
  </div>;
}

function History({ orders, user, navigate, setSelectedOrderId, updateOrder }: CustomerPageProps) {
  const mine = customerOrders(orders, user);
  const [feedback, setFeedback] = useState<Order | null>(null);
  const [rating, setRating] = useState(5);
  const [review, setReview] = useState("");
  const [success, setSuccess] = useState(false);
  const sendFeedback = () => {
    if (!feedback) return;
    updateOrder(feedback.id, { rating, review });
    setFeedback(null);
    setReview("");
    setSuccess(true);
    window.setTimeout(() => setSuccess(false), 2500);
  };

  return <>
    <section className="panel"><div className="panel-title"><div><h3>Riwayat Pesanan</h3><p>Semua transaksi laundry kamu</p></div></div><OrderTable orders={mine} action={(order) => <div className="row-actions"><button className="table-action" onClick={() => { setSelectedOrderId(order.id); navigate("tracking"); }}>Detail</button>{order.status === "Selesai" && !order.rating && <button className="table-action" onClick={() => setFeedback(order)}>Beri ulasan</button>}</div>} /></section>
    {feedback && <Modal title="Bagaimana layanan kami?" onClose={() => setFeedback(null)}><p>Berikan penilaian untuk pesanan {feedback.id}.</p><div className="rating">{[1, 2, 3, 4, 5].map((number) => <button type="button" className={number <= rating ? "active" : ""} onClick={() => setRating(number)} key={number}>★</button>)}</div><textarea className="modal-textarea" value={review} onChange={(event) => setReview(event.target.value)} placeholder="Ceritakan pengalamanmu..." /><div className="modal-actions"><Button variant="secondary" onClick={() => setFeedback(null)}>Batal</Button><Button onClick={sendFeedback}>Kirim Ulasan</Button></div></Modal>}
    {success && <Toast message="Terima kasih, ulasan berhasil disimpan." />}
  </>;
}

function Payment({ orders, user, updateOrder }: CustomerPageProps) {
  const unpaid = customerOrders(orders, user).filter((order) => order.payment === "Belum dibayar");
  const [paying, setPaying] = useState<Order | null>(null);
  const [method, setMethod] = useState("Transfer Bank");
  const [success, setSuccess] = useState(false);

  const pay = () => {
    if (!paying) return;
    updateOrder(paying.id, { payment: "Lunas" });
    setPaying(null);
    setSuccess(true);
    window.setTimeout(() => setSuccess(false), 2800);
  };

  return <>
    <div className="notice"><Icon name="wallet" /><div><b>Pembayaran simulasi</b><p>Tidak ada transaksi uang nyata pada aplikasi MVP akademik ini.</p></div></div>
    <section className="panel"><div className="panel-title"><div><h3>Tagihan Belum Dibayar</h3><p>Selesaikan pembayaran simulasi untuk memperbarui status tagihan.</p></div></div>
      {unpaid.map((order) => <div className="payment-row" key={order.id}><div><small>{order.id}</small><b>{order.service}</b><span>{order.date}</span></div><strong>{formatRupiah(order.total)}</strong><Button onClick={() => setPaying(order)}>Bayar Sekarang</Button></div>)}
      {unpaid.length === 0 && <div className="empty">Semua tagihan sudah dibayar.</div>}
    </section>
    {paying && <Modal title="Pilih metode pembayaran" onClose={() => setPaying(null)}><div className="payment-methods">{["Transfer Bank", "Dompet Digital / QRIS", "Bayar di Tempat"].map((item) => <button type="button" className={method === item ? "selected" : ""} onClick={() => setMethod(item)} key={item}>{item}<span>{item === "Transfer Bank" ? "Virtual Account simulasi" : item === "Dompet Digital / QRIS" ? "QR code simulasi" : "Cash on delivery"}</span></button>)}</div><div className="modal-total"><span>Total pembayaran</span><b>{formatRupiah(paying.total)}</b></div><p className="sim-note">Metode: {method}. Tidak ada uang yang ditransfer.</p><Button onClick={pay}>Simulasikan Pembayaran</Button></Modal>}
    {success && <Toast message="Pembayaran simulasi berhasil." />}
  </>;
}