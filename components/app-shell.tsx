import {
  Bell,
  CalendarDays,
  ClipboardList,
  CreditCard,
  DollarSign,
  FileText,
  Home,
  LogOut,
  Megaphone,
  Package,
  Settings,
  Users
} from "lucide-react";
import Link from "next/link";
import { signOut } from "@/auth";
import { ActionButton } from "@/components/interactive-actions";

const navItems = [
  { label: "Inicio", icon: Home, href: "/" },
  { label: "Agenda", icon: CalendarDays, href: "/agenda" },
  { label: "Pacientes", icon: Users, href: "/pacientes" },
  { label: "Comunicacao", icon: Megaphone, href: "/comunicacao", badge: "Novo" },
  { label: "Documentos", icon: FileText, href: "/documentos" },
  { label: "Estoque", icon: Package, href: "/estoque", badge: "Novo" },
  { label: "Gestao financeira", icon: DollarSign, href: "/financeiro" },
  { label: "Solucoes de pagamento", icon: CreditCard, href: "/pagamentos" },
  { label: "Relatorios", icon: ClipboardList, href: "/relatorios", badge: "Novo" },
  { label: "Configuracoes", icon: Settings, href: "/configuracoes" }
];

export function AppShell({ children }: { children: React.ReactNode }) {
  async function logOut() {
    "use server";

    await signOut({ redirectTo: "/login" });
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">O</div>
          <div>
            <div>Odonto Clean</div>
            <small>Dra. Jessica Karoline<br />CRO 00000</small>
          </div>
        </div>

        <nav className="nav" aria-label="Navegacao principal">
          {navItems.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                className={item.href === "/" ? "active" : undefined}
                href={item.href}
                key={item.label}
              >
                <Icon size={17} aria-hidden="true" />
                <span>{item.label}</span>
                {item.badge ? <span className="nav-badge">{item.badge}</span> : null}
              </Link>
            );
          })}
        </nav>
      </aside>

      <main className="main">
        <header className="topbar">
          <div>
            <h1>Painel da clinica</h1>
            <span>Quarta-feira, 06 de maio de 2026</span>
          </div>

          <div className="topbar-actions">
            <ActionButton className="btn primary" action="specialist">
              <Bell size={17} aria-hidden="true" />
              Chamar especialista
            </ActionButton>
            <form action={logOut}>
              <button className="btn icon" type="submit" aria-label="Sair">
                <LogOut size={17} aria-hidden="true" />
              </button>
            </form>
          </div>
        </header>

        {children}
      </main>
    </div>
  );
}
