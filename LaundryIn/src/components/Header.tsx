import type { Role, UserProfile } from "../types";
import { roleNames } from "../services/orderService";
import { Icon } from "./Brand";

interface HeaderProps {
  role: Role;
  title: string;
  user: UserProfile;
  onNotification?: () => void;
}

export default function Header({ role, title, user, onNotification }: HeaderProps) {
  const initials = user.name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");

  return (
    <header className="app-header">
      <div>
        <p>{new Date().toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}</p>
        <h1>{title}</h1>
      </div>
      <div className="header-user">
        <button className="notification" type="button" onClick={onNotification} aria-label="Notifikasi">
          <Icon name="bell" /><i />
        </button>
        <div className="avatar">{initials || "LI"}</div>
        <div><b>{user.name}</b><span>{roleNames[role]}</span></div>
        <span aria-hidden="true">⌄</span>
      </div>
    </header>
  );
}
