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
  registeredUsers: UserProfile[];
}

const roleIcons: Record<Role, string> = { customer: "user", partner: "shirt", courier: "truck", admin: "chart" };

export default function Auth({ mode, onBack, onSuccess, onSwitch, initialRole = "customer", registeredUsers }: AuthProps) {
  const [role, setRole] = useState<Role>(initialRole);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const normalizedEmail = email.trim().toLowerCase();
    if (mode === "register" && role === "admin") return setError("Pendaftaran akun Admin tidak tersedia.");
    if (mode === "register" && name.trim().length < 3) return setError("Nama minimal terdiri dari 3 karakter.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) return setError("Masukkan alamat email yang valid.");
    if (password.length < 6) return setError("Kata sandi minimal 6 karakter.");

    if (mode === "register" && registeredUsers.some((item) => item.email.toLowerCase() === normalizedEmail)) {
      return setError("Email sudah terdaftar. Silakan masuk menggunakan akun tersebut.");
    }

    if (mode === "login" && role === "admin" && (normalizedEmail !== "admin@laundryin.id" || password !== "Admin123!")) {
      return setError("Kredensial Admin demo tidak sesuai. Periksa email dan kata sandi pada petunjuk demo.");
    }

    const displayName = mode === "register" ? name.trim() : name.trim() || (role === "admin" ? "Admin LaundryIn" : friendlyNameFromEmail(normalizedEmail));
    const user: UserProfile = { role, name: displayName || roleNames[role], email: normalizedEmail };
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
          <div className="role-grid">{(Object.keys(roleNames) as Role[]).filter((item) => mode === "login" || item !== "admin").map((item) => <button type="button" key={item} onClick={() => setRole(item)} className={role === item ? "selected" : ""}><Icon name={roleIcons[item]} size={18} />{roleNames[item]}</button>)}</div>
          {mode === "register" && <><label>Nama lengkap</label><input value={name} onChange={(event) => setName(event.target.value)} placeholder="Contoh: Rani Pratiwi" autoComplete="name" /></>}
          {mode === "login" && <><label>Nama (opsional)</label><input value={name} onChange={(event) => setName(event.target.value)} placeholder="Nama untuk ditampilkan" autoComplete="name" /></>}
          <label>Email</label><input value={email} onChange={(event) => setEmail(event.target.value)} placeholder="nama@email.com" type="email" autoComplete="email" />
          <label>Kata sandi</label><input value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Minimal 6 karakter" type="password" autoComplete={mode === "login" ? "current-password" : "new-password"} />
          {error && <div className="form-error" role="alert">{error}</div>}
          <Button type="submit">{mode === "login" ? "Masuk" : "Buat Akun"} <Icon name="arrow" size={18} /></Button>
          {!(mode === "login" && role === "admin") && <p className="auth-switch">{mode === "login" ? "Belum punya akun?" : "Sudah punya akun?"} <button type="button" onClick={onSwitch}>{mode === "login" ? "Daftar sekarang" : "Masuk di sini"}</button></p>}
          <div className="demo-note">{role === "admin" ? <>Akun Admin demo: <b>admin@laundryin.id</b> · Kata sandi: <b>Admin123!</b>. Registrasi Admin tidak tersedia. Kredensial ini hanya untuk prototype lokal, bukan autentikasi produksi.</> : "Mode demo: gunakan email valid dan kata sandi minimal 6 karakter. Akun demo ini belum menggunakan autentikasi server produksi."}</div>
        </form>
      </section>
    </div>
  );
}