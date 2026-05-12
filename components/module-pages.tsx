import Link from "next/link";
import type { ReactNode } from "react";
import { ActionButton, PatientTabs, StatusTabs } from "@/components/interactive-actions";
import { appointments, clinicalTimeline, patients } from "@/lib/sample-data";

export function PageFrame({
  title,
  action,
  children
}: {
  title: string;
  action?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="content">
      <div className="section-stack">
        <div className="page-title">
          <h2>{title}</h2>
          {action}
        </div>
        {children}
      </div>
    </div>
  );
}

export function AgendaPageContent() {
  return (
    <PageFrame
      title="Agenda"
      action={<Link className="btn primary" href="/agenda/nova-consulta">Nova consulta</Link>}
    >
      <section className="card panel">
        <StatusTabs labels={["Pendente confirmacao", "Confirmadas", "Canceladas"]} initial={1} />
        <table className="table">
          <thead>
            <tr>
              <th>Horario</th>
              <th>Paciente</th>
              <th>Procedimento</th>
              <th>Status</th>
              <th>Profissional</th>
              <th>Ficha</th>
            </tr>
          </thead>
          <tbody>
            {appointments.map((appointment) => (
              <tr key={`${appointment.time}-${appointment.patient}`}>
                <td>{appointment.time}</td>
                <td>{appointment.patient}</td>
                <td>{appointment.procedure}</td>
                <td><span className="status ok">{appointment.status}</span></td>
                <td>Dra. Jessica</td>
                <td><Link className="btn" href="/prontuario">Ficha</Link></td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </PageFrame>
  );
}

export function NovaConsultaPageContent() {
  return (
    <PageFrame
      title="Nova consulta"
      action={<Link className="btn primary" href="/pacientes/cadastrar">Paciente nao cadastrado? Cadastrar paciente</Link>}
    >
      <section className="card panel">
        <div className="panel-header">
          <h2>Dados principais</h2>
          <span className="status info">Campos obrigatorios</span>
        </div>
        <form className="section-stack">
          <div className="form-grid">
            <div className="field">
              <label>Paciente</label>
              <select required>
                <option>Marina Lopes</option>
                <option>Rafael Nunes</option>
                <option>Clara Ribeiro</option>
              </select>
            </div>
            <div className="field">
              <label>Profissional</label>
              <select required>
                <option>Dra. Jessica Karoline</option>
              </select>
            </div>
            <div className="field">
              <label>Data</label>
              <input type="date" required />
            </div>
            <div className="field">
              <label>Hora inicial</label>
              <input type="time" required />
            </div>
            <div className="field">
              <label>Hora final</label>
              <input type="time" required />
            </div>
            <div className="field">
              <label>Tipo de atendimento</label>
              <select required>
                <option>Primeira consulta</option>
                <option>Retorno</option>
                <option>Procedimento</option>
                <option>Emergencia</option>
              </select>
            </div>
            <div className="field">
              <label>Procedimento</label>
              <input placeholder="Ex.: avaliacao, profilaxia, canal" required />
            </div>
            <div className="field">
              <label>Status</label>
              <select required>
                <option>Pendente confirmacao</option>
                <option>Confirmada</option>
                <option>Em atendimento</option>
                <option>Finalizada</option>
                <option>Cancelada</option>
                <option>Faltou</option>
              </select>
            </div>
          </div>

          <div className="form-grid two">
            <div className="field">
              <label>Queixa principal</label>
              <textarea placeholder="Motivo do atendimento" />
            </div>
            <div className="field">
              <label>Observacoes para atendimento</label>
              <textarea placeholder="Informacoes importantes para a consulta" />
            </div>
            <div className="field">
              <label>Alerta medico</label>
              <textarea placeholder="Alergias, medicacoes, condicoes relevantes" />
            </div>
            <div className="field">
              <label>Convenio ou particular</label>
              <select>
                <option>Particular</option>
                <option>Convenio</option>
              </select>
            </div>
          </div>

          <div className="mini-grid">
            <div className="mini-card">
              <strong>Comparecimento</strong>
              <div className="field">
                <label>Paciente compareceu?</label>
                <select>
                  <option>Aguardando</option>
                  <option>Sim</option>
                  <option>Nao</option>
                </select>
              </div>
            </div>
            <div className="mini-card">
              <strong>Financeiro vinculado</strong>
              <div className="field">
                <label>Valor previsto</label>
                <input placeholder="R$ 0,00" />
              </div>
              <div className="field">
                <label>Forma de pagamento</label>
                <select><option>A definir</option><option>Pix</option><option>Cartao</option><option>Dinheiro</option></select>
              </div>
            </div>
            <div className="mini-card">
              <strong>Comunicacao</strong>
              <div className="field">
                <label>Lembrete</label>
                <select><option>Enviar 24h antes</option><option>Enviar 2h antes</option><option>Nao enviar</option></select>
              </div>
              <div className="field">
                <label>Mensagem personalizada</label>
                <textarea placeholder="Ola, confirmamos sua consulta..." />
              </div>
            </div>
          </div>

          <div className="topbar-actions">
            <ActionButton className="btn primary" action="appointment-save" navigateTo="/agenda">Salvar consulta</ActionButton>
            <ActionButton action="appointment-clear">Salvar e criar outra</ActionButton>
            <Link className="btn" href="/pacientes/cadastrar">Cadastro rapido de paciente</Link>
            <Link className="btn" href="/prontuario">Abrir ficha clinica</Link>
          </div>
        </form>
      </section>
    </PageFrame>
  );
}

export function PacientesPageContent() {
  return (
    <div className="content">
      <div className="page-title">
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div className="brand-mark" style={{ background: "#dbeafe", color: "#1d4ed8" }}>B</div>
          <div>
            <h2>Bruno Lopes</h2>
            <small>Paciente desde 08/05/2026</small>
          </div>
        </div>
        <ActionButton className="btn primary" action="document">Gerar Receita/Atestado</ActionButton>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "240px minmax(0, 1fr)", gap: 24, alignItems: "start" }}>
        <aside className="card panel">
          <h2>Ficha cadastral</h2>
          <div className="section-stack">
            <div><small>WhatsApp</small><br /><strong>(11) 11111-1111</strong></div>
            <div><small>CPF</small><br /><strong>111111111111111</strong></div>
            <div><small>E-mail</small><br /><strong>Nao informado</strong></div>
            <div><small>Endereco</small><br /><em>Endereco nao cadastrado.</em></div>
            <div><small>Convenio</small><br /><strong>Particular</strong></div>
            <div><small>Alertas medicos</small><br /><span className="status warn">Alergia a penicilina</span></div>
          </div>
        </aside>

        <section className="section-stack">
          <PatientTabs />
          <div className="card panel">
            <div className="panel-header"><h2>Pacientes cadastrados</h2><small>Lista com rolagem</small></div>
            <div className="field" style={{ marginBottom: 12 }}><label>Buscar paciente por nome</label><input placeholder="Digite o nome do paciente" /></div>
            <div className="scroll-box">
              <table className="table">
                <thead><tr><th>Paciente</th><th>Telefone</th><th>E-mail</th><th>Alerta</th></tr></thead>
                <tbody>
                  {patients.concat([{ name: "Bruno Lopes", phone: "(11) 11111-1111", dentist: "Dra. Jessica", lastVisit: "08/05/2026", alert: "Alergia" }]).map((patient, index) => (
                    <tr key={`${patient.phone}-${index}`}>
                      <td>{patient.name}</td>
                      <td>{patient.phone}</td>
                      <td>{patient.name.toLowerCase().replaceAll(" ", ".")}@email.com</td>
                      <td><span className={patient.alert === "Sem alertas" ? "status ok" : "status warn"}>{patient.alert}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export function CadastrarPacientePageContent() {
  return (
    <PageFrame title="Cadastrar paciente" action={<Link className="btn" href="/pacientes">Voltar</Link>}>
      <section className="card panel section-stack">
        <h2>Dados do paciente</h2>
        <h3>Identificacao</h3>
        <div className="form-grid">
          <div className="field"><label>Nome completo *</label><input placeholder="Nome completo do paciente" /></div>
          <div className="field"><label>CPF *</label><input placeholder="000.000.000-00" /></div>
          <div className="field"><label>RG</label><input placeholder="Documento de identidade" /></div>
          <div className="field"><label>Data de nascimento *</label><input type="date" /></div>
          <div className="field"><label>Sexo</label><select><option>Nao informado</option><option>Feminino</option><option>Masculino</option><option>Outro</option></select></div>
          <div className="field"><label>Estado civil</label><select><option>Nao informado</option><option>Solteiro(a)</option><option>Casado(a)</option><option>Divorciado(a)</option></select></div>
        </div>
        <h3>Contato</h3>
        <div className="form-grid">
          <div className="field"><label>WhatsApp *</label><input placeholder="(00) 00000-0000" /></div>
          <div className="field"><label>Telefone secundario</label><input placeholder="(00) 00000-0000" /></div>
          <div className="field"><label>E-mail</label><input placeholder="paciente@email.com" /></div>
          <div className="field"><label>Preferencia de contato</label><select><option>WhatsApp</option><option>Ligacao</option><option>E-mail</option></select></div>
          <div className="field"><label>Contato de emergencia</label><input placeholder="Nome do contato" /></div>
          <div className="field"><label>Telefone emergencia</label><input placeholder="(00) 00000-0000" /></div>
        </div>
        <h3>Endereco</h3>
        <div className="form-grid">
          <div className="field"><label>CEP</label><input placeholder="00000-000" /></div>
          <div className="field"><label>Endereco</label><input placeholder="Rua/Avenida" /></div>
          <div className="field"><label>Numero</label><input placeholder="Numero" /></div>
          <div className="field"><label>Complemento</label><input placeholder="Apartamento, bloco, sala" /></div>
          <div className="field"><label>Bairro</label><input placeholder="Bairro" /></div>
          <div className="field"><label>Cidade/UF</label><input placeholder="Sao Paulo/SP" /></div>
        </div>
        <h3>Saude e anamnese rapida</h3>
        <div className="form-grid two">
          <div className="field"><label>Alergias</label><textarea placeholder="Medicamentos, latex, alimentos, anestesicos" /></div>
          <div className="field"><label>Medicamentos em uso</label><textarea placeholder="Liste medicamentos e dosagens" /></div>
          <div className="field"><label>Condicoes de saude</label><textarea placeholder="Hipertensao, diabetes, gravidez, cardiopatias, anticoagulante" /></div>
          <div className="field"><label>Observacoes administrativas</label><textarea placeholder="Preferencia de horario, origem, observacoes da recepcao" /></div>
        </div>
        <div className="topbar-actions">
          <ActionButton className="btn primary" action="patient-save" navigateTo="/pacientes">Salvar paciente</ActionButton>
          <ActionButton action="patient-schedule" navigateTo="/agenda/nova-consulta">Salvar e agendar consulta</ActionButton>
        </div>
      </section>
    </PageFrame>
  );
}

export function ComunicacaoPageContent() {
  return (
    <PageFrame title="Comunicacao" action={<ActionButton className="btn primary" action="message">Nova mensagem</ActionButton>}>
      <section className="mini-grid">
        <div className="mini-card"><strong>Lembretes de consulta</strong><span className="status ok">12 enviados hoje</span><p>Confirmacao automatica por WhatsApp.</p><ActionButton action="message">Enviar lembrete</ActionButton></div>
        <div className="mini-card"><strong>Pacientes sem retorno</strong><span className="status warn">8 pendentes</span><p>Lista para reativacao.</p><ActionButton action="message">Reativar pacientes</ActionButton></div>
        <div className="mini-card"><strong>Campanha preventiva</strong><span className="status info">Rascunho</span><p>Check-up semestral e limpeza.</p><ActionButton action="message">Editar campanha</ActionButton></div>
      </section>
    </PageFrame>
  );
}

export function DocumentosPageContent() {
  return (
    <PageFrame title="Documentos" action={<ActionButton className="btn primary" action="document">Novo documento</ActionButton>}>
      <section className="mini-grid">
        <div className="mini-card"><strong>Termo de consentimento</strong><small>Modelo para procedimentos cirurgicos.</small><p><ActionButton action="document">Usar modelo</ActionButton></p></div>
        <div className="mini-card"><strong>Receita odontologica</strong><small>Prescricao e orientacoes.</small><p><ActionButton action="document">Criar receita</ActionButton></p></div>
        <div className="mini-card"><strong>Atestado</strong><small>Documento simples para ausencia.</small><p><ActionButton action="document">Criar atestado</ActionButton></p></div>
      </section>
    </PageFrame>
  );
}

export function EstoquePageContent() {
  return (
    <PageFrame title="Estoque" action={<ActionButton className="btn primary" action="stock">Adicionar item</ActionButton>}>
      <section className="card panel">
        <table className="table">
          <thead><tr><th>Material</th><th>Categoria</th><th>Quantidade</th><th>Status</th></tr></thead>
          <tbody>
            <tr><td>Anestesico lidocaina</td><td>Medicamento</td><td>18 tubetes</td><td><span className="status ok">Ok</span></td></tr>
            <tr><td>Resina A2</td><td>Restauracao</td><td>3 unidades</td><td><span className="status warn">Comprar</span></td></tr>
            <tr><td>Luvas P</td><td>EPI</td><td>9 caixas</td><td><span className="status ok">Ok</span></td></tr>
          </tbody>
        </table>
      </section>
    </PageFrame>
  );
}

export function FinanceiroPageContent() {
  return (
    <PageFrame title="Gestao financeira" action={<ActionButton className="btn primary" action="financial-entry">Novo lancamento</ActionButton>}>
      <section className="mini-grid">
        <div className="mini-card"><strong>Recebido no mes</strong><div className="metric-value">R$ 78,4 mil</div></div>
        <div className="mini-card"><strong>A receber</strong><div className="metric-value">R$ 21,8 mil</div></div>
        <div className="mini-card"><strong>Inadimplencia</strong><div className="metric-value">R$ 4,2 mil</div></div>
      </section>
      <section className="card panel">
        <table className="table">
          <thead><tr><th>Paciente</th><th>Vencimento</th><th>Valor</th><th>Status</th><th>Acoes</th></tr></thead>
          <tbody>
            <tr><td>Clara Ribeiro</td><td>10/05/2026</td><td>R$ 850,00</td><td><span className="status info">Pendente</span></td><td><ActionButton action="financial-entry">Editar</ActionButton></td></tr>
            <tr><td>Rafael Nunes</td><td>02/05/2026</td><td>R$ 600,00</td><td><span className="status warn">Atrasado</span></td><td><ActionButton action="payment-link">Cobrar</ActionButton></td></tr>
            <tr><td>Marina Lopes</td><td>06/05/2026</td><td>R$ 280,00</td><td><span className="status ok">Pago</span></td><td><ActionButton action="financial-entry">Recibo</ActionButton></td></tr>
          </tbody>
        </table>
      </section>
    </PageFrame>
  );
}

export function PagamentosPageContent() {
  return (
    <PageFrame title="Solucoes de pagamento" action={<ActionButton className="btn primary" action="payment-link">Gerar link</ActionButton>}>
      <section className="mini-grid">
        <div className="mini-card"><strong>Link de pagamento</strong><p>Envie cobrancas por WhatsApp ou e-mail.</p><ActionButton action="payment-link">Criar link</ActionButton></div>
        <div className="mini-card"><strong>Parcelamento</strong><p>Simule plano de tratamento em parcelas.</p><ActionButton action="payment-plan">Simular</ActionButton></div>
        <div className="mini-card"><strong>Maquininha</strong><p>Acompanhe pagamentos presenciais.</p><ActionButton action="financial-entry" navigateTo="/financeiro">Ver vendas</ActionButton></div>
      </section>
    </PageFrame>
  );
}

export function ProntuarioPageContent() {
  const teeth = ["18","17","16","15","14","13","12","11","21","22","23","24","25","26","27","28","48","47","46","45","44","43","42","41","31","32","33","34","35","36","37","38"];
  return (
    <PageFrame title="Prontuario e odontograma" action={<ActionButton className="btn primary" action="evolution">Nova evolucao</ActionButton>}>
      <section className="form-grid two">
        <div className="card panel">
          <h2>Evolucoes clinicas</h2>
          <div className="timeline">
            {clinicalTimeline.map((item) => (
              <article className="timeline-item" key={item.date}><strong>{item.title}</strong><small>{item.date}</small><div>{item.text}</div></article>
            ))}
          </div>
        </div>
        <div className="card panel">
          <h2>Odontograma</h2>
          <div className="board">
            {teeth.map((tooth, index) => <div className={index % 9 === 2 ? "tooth done" : "tooth"} key={tooth}>{tooth}</div>)}
          </div>
        </div>
      </section>
    </PageFrame>
  );
}

export function RelatoriosPageContent() {
  return (
    <PageFrame title="Relatorios" action={<ActionButton className="btn primary" action="export">Exportar CSV</ActionButton>}>
      <section className="mini-grid">
        <div className="mini-card"><strong>Procedimentos mais feitos</strong><p>Profilaxia, restauracao, canal e ortodontia.</p></div>
        <div className="mini-card"><strong>Faltas e cancelamentos</strong><p>6 faltas nos ultimos 30 dias.</p></div>
        <div className="mini-card"><strong>Produtividade</strong><p>Dra. Jessica: 42 atendimentos no mes.</p></div>
      </section>
    </PageFrame>
  );
}

export function ConfiguracoesPageContent() {
  return (
    <PageFrame title="Configuracoes" action={<ActionButton className="btn primary" action="settings">Salvar</ActionButton>}>
      <section className="card panel section-stack">
        <div className="mini-card"><strong>Nome da clinica</strong><small>Odonto Clean</small><p><ActionButton action="settings">Editar</ActionButton></p></div>
        <div className="mini-card"><strong>Profissional</strong><small>Dra. Jessica Karoline - CRO 00000</small><p><ActionButton action="settings">Gerenciar</ActionButton></p></div>
        <div className="mini-card"><strong>Backup local</strong><small>Dados armazenados em data/db.txt</small><p><ActionButton action="settings">Ver status</ActionButton></p></div>
      </section>
    </PageFrame>
  );
}
