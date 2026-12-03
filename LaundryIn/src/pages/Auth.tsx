import { useState, type FormEvent } from "react";
import Button from "../components/Button";
import { Icon, Logo } from "../components/Brand";
import type { Role, UserProfile } from "../types";
import { friendlyNameFromEmail, roleNames } from "../services/orderService";

interface AuthProps {
  mode: "login" | "register";
  onBack: () => void;
  onSuccess: (user: UserProfile) => void;
  onSwitch: () => void;
  initialRole?: Role;
}

const roleIcons: Record<Role, string> = { customer: "user", partner: "shirt", courier: "truck", admin: "chart" };

export default function Auth({ mode, onBack, onSuccess, onSwitch, initialRole = "customer" }: AuthProps) {
  const [role, setRole] = useState<Role>(initialRole);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (mode === "register" && name.trim().length < 3) return setError("Nama minimal terdiri dari 3 karakter.");
    if (!email.includes("@")) return setError("Masukkan alamat email yang valid.");
    if (password.length < 6) return setError("Kata sandi minimal 6 karakter.");

    const displayName = mode === "register" ? name.trim() : name.trim() || friendlyNameFromEmail(email);
    const user: UserProfile = { role, name: displayName || roleNames[role], email: email.trim() };
    onSuccess(user);
  };

  return (
    <div className="auth">
      <aside className="auth-side">
        <button className="back-link" type="button" onClick={onBack}>← Kembali</button><Logo light />
        <div className="auth-quote"><span>“</span><h2>Pakaian bersih, waktu luang lebih banyak.</h2><p>LaundryIn menghubungkanmu dengan layanan laundry terbaik secara mudah dan transparan.</p></div>
        <div className="auth-stat"><b>Praktis</b><span>Antar-jemput</span><b>Transparan</b><span>Status pesanan</span></div>
      </aside>
      <section className="auth-form-wrap">
        <form className="auth-form" onSubmit={submit}>
          <div className="mobile-logo"><Logo /></div>
          <span className="form-kicker">{mode === "login" ? "SELAMAT DATANG KEMBALI" : "BUAT AKUN BARU"}</span>
          <h1>{mode === "login" ? "Masuk ke LaundryIn" : "Daftar LaundryIn"}</h1>
          <p>{mode === "login" ? "Pilih peran demo dan masukkan detail akun untuk melanjutkan." : "Lengkapi data diri dan pilih jenis akun."}</p>
          <label>Masuk sebagai</label>
          <div className="role-grid">{(Object.keys(roleNames) as Role[]).map((item) => <button type="button" key={item} onClick={() => setRole(item)} className={role === item ? "selected" : ""}><Icon name={roleIcons[item]} size={18} />{roleNames[item]}</button>)}</div>
          {mode === "register" && <><label>Nama lengkap</label><input value={name} onChange={(event) => setName(event.target.value)} placeholder="Contoh: Rani Pratiwi" autoComplete="name" /></>}
          {mode === "login" && <><label>Nama (opsional)</label><input value={name} onChange={(event) => setName(event.target.value)} placeholder="Nama untuk ditampilkan" autoComplete="name" /></>}
          <label>Email</label><input value={email} onChange={(event) => setEmail(event.target.value)} placeholder="nama@email.com" type="email" autoComplete="email" />
          <label>Kata sandi</label><input value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Minimal 6 karakter" type="password" autoComplete={mode === "login" ? "current-password" : "new-password"} />
          {error && <div className="form-error" role="alert">{error}</div>}
          <Button type="submit">{mode === "login" ? "Masuk" : "Buat Akun"} <Icon name="arrow" size={18} /></Button>
          <p className="auth-switch">{mode === "login" ? "Belum punya akun?" : "Sudah punya akun?"} <button type="button" onClick={onSwitch}>{mode === "login" ? "Daftar sekarang" : "Masuk di sini"}</button></p>
          <div className="demo-note">Mode demo: gunakan email apa pun dan kata sandi minimal 6 karakter. Autentikasi ini bukan layanan produksi.</div>
        </form>
      </section>
    </div>
  );
}
