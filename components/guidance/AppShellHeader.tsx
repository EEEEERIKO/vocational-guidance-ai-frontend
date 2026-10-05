"use client";

import { useState } from "react";
import Link from "next/link";
import { Compass, LogOut, Menu, X } from "lucide-react";
import { useNavigate } from "@/components/guidance/react-router-shim";
import { authService } from "@/lib/auth/authService";

type AppShellHeaderProps = {
  active: "dashboard" | "results" | "risk" | "chaside" | "feedback";
  minimal?: boolean;
};

const NAV_ITEMS = [
  { key: "dashboard", label: "Dashboard", href: "/platform/dashboard" },
  { key: "results", label: "Resultados", href: "/platform/results" },
  { key: "chaside", label: "CHASIDE", href: "/platform/chaside" },
  { key: "risk", label: "Riesgo", href: "/platform/dropout-risk" },
  { key: "feedback", label: "Tu opinión", href: "/platform/feedback" },
] as const;

function getInitials(value: string) {
  return value.split("@")[0].split(/[._\s-]+/).map((part) => part[0]?.toUpperCase()).join("").slice(0, 2) || "ES";
}

export function AppShellHeader({ active }: AppShellHeaderProps) {
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const user = authService.getUser();
  const name = user?.name?.trim() || user?.email?.split("@")[0] || "Usuario";
  const logout = () => { authService.logout(); navigate("/login"); };

  return <nav className="dashboard-nav">
    <Link className="dashboard-brand" href="/platform/dashboard"><span className="dashboard-brand-mark"><Compass size={20} /></span><strong>Brújula</strong><small>Orientación universitaria</small></Link>
    <div className={`dashboard-nav-links ${mobileMenuOpen ? "is-open" : ""}`}>{NAV_ITEMS.map((item) => <Link className={active === item.key ? "is-active" : ""} href={item.href} key={item.key} onClick={() => setMobileMenuOpen(false)}>{item.label}</Link>)}</div>
    <div className="dashboard-profile"><button className="dashboard-user" type="button" onClick={() => setProfileMenuOpen((open) => !open)} aria-expanded={profileMenuOpen} aria-haspopup="menu"><span>{getInitials(name)}</span><div><strong>{name}</strong><small>Mi cuenta</small></div><LogOut size={14} /></button>{profileMenuOpen && <div className="dashboard-profile-menu" role="menu"><strong>{name}</strong><small>Sesión iniciada</small><button type="button" onClick={logout}><LogOut size={14} />Cerrar sesión</button></div>}</div>
    <button className="dashboard-menu-toggle" type="button" onClick={() => setMobileMenuOpen((open) => !open)} aria-label={mobileMenuOpen ? "Cerrar menú" : "Abrir menú"}>{mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}</button>
  </nav>;
}
