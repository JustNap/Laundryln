import { useEffect, useState, type FormEvent } from "react";
import type { Role, UserProfile } from "../types";
import { roleNames, saveUser } from "../services/orderService";
import Button from "./Button";
import Modal from "./Modal";
import { Toast } from "./UI";

interface ProfilePanelProps {
  user: UserProfile;
  onUserChange: (user: UserProfile) => void;
  onLogout: () => void;
}

const roleExtra: Record<Role, string> = {
  customer: "0812 3456 7890",
  partner: "08.00 – 20.00 WIB",
  courier: "Honda Beat • D 4123 QZ",
  admin: "Super Admin",
};

export default function ProfilePanel({ user, onUserChange, onLogout }: ProfilePanelProps) {
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [extra, setExtra] = useState(user.phone || roleExtra[user.role]);
  const [address, setAddress] = useState(user.address || "Jl. Melati No. 24, Bandung");
  const [saved, setSaved] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);

  useEffect(() => {
    setName(user.name);
    setEmail(user.email);
    setExtra(user.phone || roleExtra[user.role]);
    setAddress(user.address || "Jl. Melati No. 24, Bandung");
  }, [user]);

  const save = (event: FormEvent) => {
    event.preventDefault();
    if (name.trim().length < 3 || !email.includes("@")) return;
    const updated: UserProfile = { ...user, name: name.trim(), email: email.trim(), phone: extra, address };
    saveUser(updated);
    onUserChange(updated);
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="profile-grid">
      <section className="panel profile-card">
        <div className="profile-cover" />
        <div className="profile-avatar">{name.split(" ").filter(Boolean).slice(0, 2).map((part) => part[0]).join("").toUpperCase()}</div>
        <h2>{name}</h2><p>{roleNames[user.role]}</p><span className="verified">✓ Akun demo</span>
        <div className="profile-account-actions"><Button variant="ghost" onClick={onLogout}>Keluar</Button><Button variant="danger" onClick={() => setDeleteOpen(true)}>Hapus Akun</Button></div>
      </section>
      <form className="panel profile-form" onSubmit={save}>
        <div className="panel-title"><div><h3>{user.role === "partner" ? "Informasi Bisnis" : user.role === "courier" ? "Data Kurir" : user.role === "admin" ? "Akun Admin" : "Data Pribadi"}</h3><p>Perbarui informasi akun dan kontak.</p></div></div>
        <div className="form-grid">
          <label>Nama<input value={name} onChange={(event) => setName(event.target.value)} required minLength={3} /></label>
          <label>Email<input type="email" value={email} onChange={(event) => setEmail(event.target.value)} required /></label>
          <label className="full">{user.role === "partner" ? "Jam operasional" : user.role === "courier" ? "Kendaraan" : "Nomor telepon"}<input value={extra} onChange={(event) => setExtra(event.target.value)} /></label>
          <label className="full">Alamat<textarea value={address} onChange={(event) => setAddress(event.target.value)} /></label>
        </div>
        <Button type="submit">Simpan Perubahan</Button>
      </form>
      {saved && <Toast message="Profil berhasil diperbarui." />}
      {deleteOpen && <Modal title="Hapus akun?" onClose={() => setDeleteOpen(false)}><p>Penghapusan akun demo akan mengakhiri sesi saat ini. Data pesanan simulasi tidak otomatis dihapus.</p><div className="modal-actions"><Button variant="secondary" onClick={() => setDeleteOpen(false)}>Batal</Button><Button variant="danger" onClick={() => { localStorage.removeItem("laundryin_user"); localStorage.removeItem("laundryin_profile"); setDeleteOpen(false); onLogout(); }}>Ya, keluar dan hapus sesi</Button></div></Modal>}
    </div>
  );
}
