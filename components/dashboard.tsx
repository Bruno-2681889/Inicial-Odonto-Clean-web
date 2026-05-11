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
import { appointments, clinicalTimeline, patients } from "@/lib/sample-data";

const shortcuts = [
  { label: "Agendar", helper: "Nova consulta", icon: CalendarDays },
  { label: "Administrar paciente", helper: "Cadastro e historico", icon: Users },
  { label: "Financiamento Capim", helper: "Planos e parcelas", icon: WalletCards },
  { label: "Maquininha Capim", helper: "Pagamentos", icon: CreditCard },
  { label: "Assistente com I.A.", helper: "Novo", icon: Zap },
  { label: "Link de agendamento", helper: "Compartilhar", icon: Link2 }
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
                <article className="card quick-card" key={shortcut.label}>
                  <Icon size={24} aria-hidden="true" />
                  <div>
                    <div>{shortcut.label}</div>
                    <small>{shortcut.helper}</small>
                  </div>
                </article>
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
                <button className="btn icon" type="button" aria-label="Atualizar">
                  <RefreshCw size={16} aria-hidden="true" />
                </button>
                <select aria-label="Selecionar profissional">
                  <option>Selecione</option>
                  <option>Dra. Beatriz</option>
                  <option>Dr. Caio</option>
                </select>
                <button className="btn icon" type="button" aria-label="Abrir agenda">
                  <ExternalLink size={16} aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="tabs" role="tablist" aria-label="Status da agenda">
              <button className="tab" type="button">Pendente confirmacao</button>
              <button className="tab active" type="button">Confirmadas</button>
              <button className="tab" type="button">Canceladas</button>
            </div>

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
                      <button className="btn" type="button">
                        Ficha clinica
                      </button>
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
            <button className="btn" type="button">Saiba mais</button>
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
            <button className="btn" type="button" style={{ marginTop: 16 }}>
              Adicionar lancamento
            </button>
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
