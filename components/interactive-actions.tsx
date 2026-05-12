"use client";

import { useMemo, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";

type ActionKind =
  | "specialist"
  | "refresh"
  | "agenda"
  | "clinical"
  | "learn"
  | "finance"
  | "message"
  | "document"
  | "stock"
  | "financial-entry"
  | "payment-link"
  | "payment-plan"
  | "evolution"
  | "export"
  | "settings"
  | "patient-save"
  | "patient-schedule"
  | "appointment-save"
  | "appointment-clear"
  | "anamnesis-save"
  | "file-view"
  | "file-upload"
  | "budget-new"
  | "budget-open";

const today = "11/05/2026";

function downloadCsv() {
  const rows = [
    ["Relatorio", "Valor"],
    ["Procedimentos mais feitos", "Profilaxia; restauracao; canal; ortodontia"],
    ["Faltas nos ultimos 30 dias", "6"],
    ["Atendimentos no mes", "42"],
    ["Recebido no mes", "R$ 78.400,00"]
  ];
  const csv = rows.map((row) => row.join(";")).join("\n");
  const link = document.createElement("a");
  link.href = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
  link.download = "relatorio-odonto-clean.csv";
  link.click();
  URL.revokeObjectURL(link.href);
}

function modalContent(kind: ActionKind) {
  const map: Record<ActionKind, { title: string; body: ReactNode }> = {
    specialist: {
      title: "Chamar especialista",
      body: (
        <div className="section-stack compact">
          <p>Pedido enviado para apoio clinico. Prioridade marcada como atendimento em andamento.</p>
          <div className="mini-card"><strong>Retorno previsto</strong><small>Em ate 10 minutos</small></div>
        </div>
      )
    },
    refresh: { title: "Agenda atualizada", body: <p>Dados sincronizados agora: {today} as 20:45.</p> },
    agenda: { title: "Agenda", body: <p>Abrindo a agenda completa para consultar e editar os horarios.</p> },
    clinical: { title: "Ficha clinica", body: <p>A ficha do paciente esta disponivel no prontuario com evolucoes, anamnese e odontograma.</p> },
    learn: { title: "Migracao de dados", body: <p>Planilhas, pacientes e historicos podem ser importados para o arquivo local do prototipo.</p> },
    finance: { title: "Novo lancamento", body: <FinanceForm /> },
    message: { title: "Nova mensagem", body: <MessageForm /> },
    document: { title: "Novo documento", body: <DocumentForm /> },
    stock: { title: "Adicionar item", body: <StockForm /> },
    "financial-entry": { title: "Novo lancamento", body: <FinanceForm /> },
    "payment-link": { title: "Link de pagamento", body: <PaymentLink /> },
    "payment-plan": { title: "Simulacao de parcelamento", body: <p>R$ 2.400,00 em 6 parcelas de R$ 400,00. Entrada opcional de R$ 300,00.</p> },
    evolution: { title: "Nova evolucao", body: <EvolutionForm /> },
    export: { title: "Relatorio exportado", body: <p>Arquivo CSV gerado para abrir no Excel.</p> },
    settings: { title: "Configuracoes salvas", body: <p>Dados da clinica, profissional e backup local foram confirmados.</p> },
    "patient-save": { title: "Paciente salvo", body: <p>Cadastro validado e adicionado a lista local do prototipo.</p> },
    "patient-schedule": { title: "Paciente salvo", body: <p>Cadastro salvo. A proxima etapa e agendar a primeira consulta.</p> },
    "appointment-save": { title: "Consulta salva", body: <p>Consulta cadastrada com lembrete, financeiro previsto e status inicial.</p> },
    "appointment-clear": { title: "Formulario limpo", body: <p>Campos principais preparados para cadastrar outra consulta.</p> },
    "anamnesis-save": { title: "Anamnese salva", body: <p>Informacoes clinicas registradas no prontuario do paciente.</p> },
    "file-view": { title: "Arquivo do paciente", body: <p>Visualizacao aberta. No app com armazenamento definitivo, o anexo sera exibido aqui.</p> },
    "file-upload": { title: "Arquivo enviado", body: <p>Anexo vinculado ao prontuario do paciente.</p> },
    "budget-new": { title: "Novo orcamento", body: <BudgetForm /> },
    "budget-open": { title: "Orcamento", body: <p>Plano de tratamento aberto para revisar itens, valores e status de aprovacao.</p> }
  };

  return map[kind];
}

function MessageForm() {
  return (
    <div className="form-grid two">
      <div className="field"><label>Paciente</label><input defaultValue="Marina Lopes" /></div>
      <div className="field"><label>Canal</label><select defaultValue="WhatsApp"><option>WhatsApp</option><option>E-mail</option><option>SMS</option></select></div>
      <div className="field span-2"><label>Mensagem</label><textarea defaultValue="Ola! Confirmamos sua consulta na Odonto Clean." /></div>
    </div>
  );
}

function DocumentForm() {
  return (
    <div className="form-grid two">
      <div className="field"><label>Tipo</label><select><option>Receita</option><option>Atestado</option><option>Termo de consentimento</option></select></div>
      <div className="field"><label>Paciente</label><input defaultValue="Bruno Lopes" /></div>
      <div className="field span-2"><label>Conteudo</label><textarea defaultValue="Orientacoes e observacoes do atendimento." /></div>
    </div>
  );
}

function StockForm() {
  return (
    <div className="form-grid">
      <div className="field"><label>Material</label><input defaultValue="Resina A1" /></div>
      <div className="field"><label>Categoria</label><select><option>Restauracao</option><option>EPI</option><option>Medicamento</option></select></div>
      <div className="field"><label>Quantidade</label><input defaultValue="1 unidade" /></div>
    </div>
  );
}

function FinanceForm() {
  return (
    <div className="form-grid">
      <div className="field"><label>Paciente</label><input defaultValue="Clara Ribeiro" /></div>
      <div className="field"><label>Valor</label><input defaultValue="R$ 850,00" /></div>
      <div className="field"><label>Status</label><select><option>Pendente</option><option>Pago</option><option>Atrasado</option></select></div>
    </div>
  );
}

function PaymentLink() {
  return <div className="field"><label>Link gerado</label><input readOnly value="https://pagamentos.odonto-clean.local/cobranca/001" /></div>;
}

function EvolutionForm() {
  return <div className="field"><label>Registro clinico</label><textarea placeholder="Descreva a evolucao do atendimento..." /></div>;
}

function BudgetForm() {
  return (
    <div className="form-grid">
      <div className="field"><label>Tratamento</label><input defaultValue="Profilaxia + avaliacao" /></div>
      <div className="field"><label>Valor</label><input defaultValue="R$ 280,00" /></div>
      <div className="field"><label>Status</label><select><option>Rascunho</option><option>Enviado</option><option>Aprovado</option></select></div>
    </div>
  );
}

export function ActionButton({
  action,
  children,
  className = "btn",
  navigateTo,
  ariaLabel
}: {
  action: ActionKind;
  children: ReactNode;
  className?: string;
  navigateTo?: string;
  ariaLabel?: string;
}) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const content = useMemo(() => modalContent(action), [action]);

  function run() {
    if (action === "export") downloadCsv();
    if (navigateTo) {
      router.push(navigateTo);
      return;
    }
    setOpen(true);
  }

  return (
    <>
      <button aria-label={ariaLabel} className={className} type="button" onClick={run}>
        {children}
      </button>
      {open ? (
        <div className="modal-backdrop" role="presentation" onClick={() => setOpen(false)}>
          <section className="card panel modal" role="dialog" aria-modal="true" onClick={(event) => event.stopPropagation()}>
            <div className="page-title">
              <h2>{content.title}</h2>
              <button className="btn" type="button" onClick={() => setOpen(false)}>Fechar</button>
            </div>
            <div className="modal-body">{content.body}</div>
            <div className="topbar-actions modal-actions">
              <button className="btn primary" type="button" onClick={() => setOpen(false)}>Confirmar</button>
            </div>
          </section>
        </div>
      ) : null}
    </>
  );
}

export function StatusTabs({
  labels,
  initial = 0,
  onChange
}: {
  labels: string[];
  initial?: number;
  onChange?: (label: string) => void;
}) {
  const [active, setActive] = useState(initial);

  return (
    <div className="tabs" role="tablist">
      {labels.map((label, index) => (
        <button
          className={index === active ? "tab active" : "tab"}
          key={label}
          type="button"
          onClick={() => {
            setActive(index);
            onChange?.(label);
          }}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

export function PatientTabs() {
  const [tab, setTab] = useState("Evolucao Clinica");
  const [evolutions, setEvolutions] = useState([
    "Avaliacao inicial e orientacoes de higiene.",
    "Profilaxia realizada sem intercorrencias."
  ]);
  const [text, setText] = useState("");

  return (
    <section className="section-stack">
      <StatusTabs labels={["Evolucao Clinica", "Anamnese", "Arquivos", "Orcamentos"]} onChange={setTab} />
      {tab === "Evolucao Clinica" ? (
        <>
          <div className="card panel">
            <h2>Nova Evolucao (Consulta de Hoje)</h2>
            <textarea value={text} onChange={(event) => setText(event.target.value)} placeholder="Descreva o procedimento realizado..." style={{ minHeight: 86, width: "100%" }} />
            <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 14 }}>
              <button
                className="btn primary"
                type="button"
                onClick={() => {
                  if (!text.trim()) return;
                  setEvolutions([text.trim(), ...evolutions]);
                  setText("");
                }}
              >
                Salvar Evolucao
              </button>
            </div>
          </div>
          <div className="card panel">
            <h2>Historico de Evolucoes</h2>
            <table className="table">
              <thead><tr><th>Data</th><th>Registro</th><th>Profissional</th></tr></thead>
              <tbody>
                {evolutions.map((item, index) => (
                  <tr key={`${item}-${index}`}><td>{index === 0 ? today : "06/05/2026"}</td><td>{item}</td><td>Dra. Jessica</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      ) : null}
      {tab === "Anamnese" ? (
        <div className="card panel section-stack">
          <h2>Anamnese</h2>
          <div className="form-grid two">
            <div className="field"><label>Queixa principal</label><textarea placeholder="Motivo principal da consulta" /></div>
            <div className="field"><label>Historico medico</label><textarea placeholder="Doencas, cirurgias e medicamentos" /></div>
            <div className="field"><label>Alergias</label><textarea placeholder="Medicamentos, latex, anestesicos" /></div>
            <div className="field"><label>Observacoes odontologicas</label><textarea placeholder="Sensibilidade, dor, habitos" /></div>
          </div>
          <ActionButton className="btn primary" action="anamnesis-save">Salvar Anamnese</ActionButton>
        </div>
      ) : null}
      {tab === "Arquivos" ? (
        <div className="card panel">
          <h2>Arquivos</h2>
          <div className="mini-grid">
            <div className="mini-card"><strong>Radiografia panoramica</strong><small>panoramica-bruno.pdf</small><p><ActionButton action="file-view">Visualizar</ActionButton></p></div>
            <div className="mini-card"><strong>Foto intraoral</strong><small>foto-inicial.jpg</small><p><ActionButton action="file-view">Visualizar</ActionButton></p></div>
            <div className="mini-card"><strong>Novo arquivo</strong><input type="file" /><p><ActionButton className="btn primary" action="file-upload">Enviar arquivo</ActionButton></p></div>
          </div>
        </div>
      ) : null}
      {tab === "Orcamentos" ? (
        <div className="card panel">
          <div className="page-title"><h2>Orcamentos</h2><ActionButton className="btn primary" action="budget-new">Novo orcamento</ActionButton></div>
          <table className="table">
            <thead><tr><th>Tratamento</th><th>Valor</th><th>Status</th><th>Acoes</th></tr></thead>
            <tbody>
              <tr><td>Profilaxia + avaliacao</td><td>R$ 280,00</td><td><span className="status ok">Aprovado</span></td><td><ActionButton action="budget-open">Abrir</ActionButton></td></tr>
              <tr><td>Restauracao elemento 36</td><td>R$ 420,00</td><td><span className="status info">Enviado</span></td><td><ActionButton action="budget-open">Abrir</ActionButton></td></tr>
            </tbody>
          </table>
        </div>
      ) : null}
    </section>
  );
}
