import {
  Bot,
  CalendarDays,
  CreditCard,
  ExternalLink,
  Link2,
  RefreshCw,
  Users,
  WalletCards,
  Zap
} from "lucide-react";
import Link from "next/link";
import { ActionButton, StatusTabs } from "@/components/interactive-actions";
import { appointments, clinicalTimeline, patients } from "@/lib/sample-data";

const shortcuts = [
  { label: "Agendar", helper: "Nova consulta", icon: CalendarDays, href: "/agenda/nova-consulta" },
  { label: "Administrar paciente", helper: "Cadastro e historico", icon: Users, href: "/pacientes" },
  { label: "Financiamento Capim", helper: "Planos e parcelas", icon: WalletCards, href: "/pagamentos" },
  { label: "Maquininha Capim", helper: "Pagamentos", icon: CreditCard, href: "/financeiro" },
  { label: "Assistente com I.A.", helper: "Novo", icon: Zap, href: "/comunicacao" },
  { label: "Link de agendamento", helper: "Compartilhar", icon: Link2, href: "/pagamentos" }
];

export function Dashboard() {
  return (
    <div className="content">
      <div className="workspace">
        <div className="primary-column">
          <section className="quick-grid" aria-label="Atalhos principais">
            {shortcuts.map((shortcut) => {
              const Icon = shortcut.icon;

              return (
                <Link className="card quick-card" href={shortcut.href} key={shortcut.label}>
                  <Icon size={24} aria-hidden="true" />
                  <div>
                    <div>{shortcut.label}</div>
                    <small>{shortcut.helper}</small>
                  </div>
                </Link>
              );
            })}
          </section>

          <section className="card panel">
            <div className="panel-header">
              <h2>Agenda simples do dia</h2>
              <Link className="btn" href="/agenda">Ver agenda completa</Link>
            </div>
            <table className="table">
              <thead>
                <tr>
                  <th>Hora</th>
                  <th>Paciente</th>
                  <th>Procedimento</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {appointments.map((appointment) => (
                  <tr key={`${appointment.time}-${appointment.patient}`}>
                    <td>{appointment.time}</td>
                    <td>{appointment.patient}</td>
                    <td>{appointment.procedure}</td>
                    <td><span className="status ok">{appointment.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          <section className="card panel" id="agenda">
            <div className="panel-header">
              <div className="panel-title">
                <h2>Seu dia hoje</h2>
                <small>Ultima atualizacao as 11:53</small>
              </div>
              <div className="topbar-actions">
                <ActionButton className="btn icon" action="refresh" ariaLabel="Atualizar">
                  <RefreshCw size={16} aria-hidden="true" />
                </ActionButton>
                <select aria-label="Selecionar profissional">
                  <option>Selecione</option>
                  <option>Dra. Beatriz</option>
                  <option>Dr. Caio</option>
                </select>
                <ActionButton className="btn icon" action="agenda" navigateTo="/agenda" ariaLabel="Abrir agenda">
                  <ExternalLink size={16} aria-hidden="true" />
                </ActionButton>
              </div>
            </div>

            <StatusTabs labels={["Pendente confirmacao", "Confirmadas", "Canceladas"]} initial={1} />

            <table className="table">
              <thead>
                <tr>
                  <th>Hora</th>
                  <th>Paciente</th>
                  <th>Paciente compareceu?</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {appointments.slice(0, 3).map((appointment) => (
                  <tr key={`${appointment.time}-${appointment.patient}`}>
                    <td>{appointment.time} - {appointment.time === "08:30" ? "09:30" : appointment.time === "10:00" ? "11:00" : "14:30"}</td>
                    <td>{appointment.patient}</td>
                    <td>
                      <select aria-label={`Comparecimento de ${appointment.patient}`}>
                        <option>Selecione uma opcao</option>
                        <option>Sim</option>
                        <option>Nao</option>
                      </select>
                    </td>
                    <td>
                      <ActionButton action="clinical" navigateTo="/prontuario">Ficha clinica</ActionButton>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          <section className="card panel" id="pacientes">
            <div className="panel-header">
              <h2>Pacientes recentes</h2>
              <span className="status info">Prontuario local</span>
            </div>

            <table className="table">
              <thead>
                <tr>
                  <th>Paciente</th>
                  <th>Telefone</th>
                  <th>Dentista</th>
                  <th>Alerta clinico</th>
                </tr>
              </thead>
              <tbody>
                {patients.map((patient) => (
                  <tr key={patient.phone}>
                    <td>
                      <strong>{patient.name}</strong>
                    </td>
                    <td>{patient.phone}</td>
                    <td>{patient.dentist}</td>
                    <td>
                      <span className={patient.alert === "Sem alertas" ? "status ok" : "status warn"}>
                        {patient.alert}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        </div>

        <aside className="side-column">
          <section className="card promo-card">
            <div>
              <small>Novidades OdontoCloud</small>
              <h3>Migracao de dados gratuita!</h3>
            </div>
            <ActionButton action="learn">Saiba mais</ActionButton>
          </section>

          <section className="card finance-card" id="financeiro">
            <div className="panel-header">
              <h2>Controle financeiro</h2>
            </div>
            <div className="finance-body">
              <div className="donut" aria-hidden="true" />
              <div>
                <strong>Voce ainda tem lancamentos pendentes.</strong>
                <p>Adicione contas e acompanhe os recebimentos da clinica.</p>
              </div>
            </div>
            <ActionButton className="btn" action="financial-entry" navigateTo="/financeiro">
              Adicionar lancamento
            </ActionButton>
          </section>

          <section className="card panel" id="prontuario">
            <div className="panel-header">
              <h2>Prontuario</h2>
              <Bot size={18} aria-hidden="true" />
            </div>
            <div className="timeline">
              {clinicalTimeline.slice(0, 2).map((item) => (
                <article className="timeline-item" key={`${item.date}-${item.title}`}>
                  <strong>{item.title}</strong>
                  <small>{item.date}</small>
                  <div>{item.text}</div>
                </article>
              ))}
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
}
