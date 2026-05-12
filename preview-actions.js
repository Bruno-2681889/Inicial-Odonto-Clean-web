(function () {
  const today = "11/05/2026";

  function normalize(text) {
    return text
      .trim()
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  function toast(message) {
    let box = document.querySelector(".toast");
    if (!box) {
      box = document.createElement("div");
      box.className = "toast";
      document.body.appendChild(box);
    }
    box.textContent = message;
    box.classList.add("show");
    window.setTimeout(() => box.classList.remove("show"), 2600);
  }

  function modal(title, body) {
    document.querySelector(".modal-backdrop")?.remove();
    const backdrop = document.createElement("div");
    backdrop.className = "modal-backdrop";
    backdrop.innerHTML = `
      <section class="modal card panel" role="dialog" aria-modal="true">
        <div class="page-title">
          <h2>${title}</h2>
          <button class="btn" type="button" data-close-modal>Fechar</button>
        </div>
        <div class="modal-body">${body}</div>
      </section>
    `;
    document.body.appendChild(backdrop);
    backdrop.addEventListener("click", (event) => {
      if (event.target === backdrop || event.target.matches("[data-close-modal]")) {
        backdrop.remove();
      }
    });
  }

  function resetForm(button) {
    const form = button.closest("form") || document;
    form.querySelectorAll("input, textarea").forEach((field) => {
      if (field.type !== "file") field.value = "";
    });
    toast("Formulario limpo para um novo cadastro.");
  }

  function addInventoryRow() {
    const tbody = document.querySelector("table tbody");
    if (!tbody) return toast("Tabela de estoque nao encontrada.");
    tbody.insertAdjacentHTML(
      "afterbegin",
      `<tr><td>Material novo</td><td>Uso clinico</td><td>1 unidade</td><td><span class="status info">Cadastrado</span></td></tr>`
    );
    toast("Item adicionado ao estoque da previa.");
  }

  function addFinanceRow() {
    const tbody = document.querySelector("table tbody");
    if (!tbody) return toast("Tabela financeira nao encontrada.");
    tbody.insertAdjacentHTML(
      "afterbegin",
      `<tr><td>Novo paciente</td><td>${today}</td><td>R$ 0,00</td><td><span class="status info">Lancado</span></td></tr>`
    );
    toast("Lancamento financeiro criado na previa.");
  }

  function addBudget(button) {
    const tbody = button.closest(".card")?.querySelector("tbody");
    if (!tbody) return toast("Orcamento iniciado.");
    tbody.insertAdjacentHTML(
      "afterbegin",
      `<tr><td>Novo plano de tratamento</td><td>R$ 0,00</td><td><span class="status info">Rascunho</span></td><td><button class="btn" type="button">Abrir</button></td></tr>`
    );
    toast("Novo orcamento adicionado.");
  }

  function exportCsv() {
    const rows = [["Relatorio", "Valor"], ["Procedimentos", "Profilaxia; restauracao; canal"], ["Faltas", "6"], ["Atendimentos", "42"]];
    const csv = rows.map((row) => row.join(";")).join("\n");
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    link.download = "relatorio-odonto-clean.csv";
    link.click();
    URL.revokeObjectURL(link.href);
    toast("CSV gerado.");
  }

  async function showDbFile() {
    try {
      const response = await fetch("data/db.txt");
      const text = await response.text();
      modal("Arquivo local", `<pre class="code-preview">${text.replace(/[<>&]/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;" }[c]))}</pre>`);
    } catch {
      toast("Nao consegui abrir o arquivo local nesta previa.");
    }
  }

  function showDocumentModal() {
    modal(
      "Novo documento",
      `<div class="grid two">
        <div class="field"><label>Tipo</label><select><option>Receita</option><option>Atestado</option><option>Termo de consentimento</option></select></div>
        <div class="field"><label>Paciente</label><input value="Bruno Lopes" /></div>
        <div class="field" style="grid-column:1/-1;"><label>Conteudo</label><textarea>Orientacoes e observacoes do atendimento.</textarea></div>
      </div>
      <p><button class="btn primary" type="button" data-close-modal>Salvar documento</button></p>`
    );
  }

  function showPaymentLink() {
    modal(
      "Link de pagamento",
      `<div class="field"><label>Link gerado</label><input value="https://pagamentos.odonto-clean.local/cobranca/001" readonly /></div>
       <p><button class="btn primary" type="button" data-close-modal>Copiar e fechar</button></p>`
    );
  }

  function showMessageModal() {
    modal(
      "Nova mensagem",
      `<div class="grid two">
        <div class="field"><label>Paciente</label><input value="Marina Lopes" /></div>
        <div class="field"><label>Canal</label><select><option>WhatsApp</option><option>E-mail</option></select></div>
        <div class="field" style="grid-column:1/-1;"><label>Mensagem</label><textarea>Ola! Confirmamos sua consulta na Odonto Clean.</textarea></div>
      </div>
      <p><button class="btn primary" type="button" data-close-modal>Enviar mensagem</button></p>`
    );
  }

  const tabContent = {
    "anamnese": `
      <div class="card panel tab-preview">
        <h3>Anamnese</h3>
        <div class="grid two">
          <div class="field"><label>Queixa principal</label><textarea placeholder="Descreva a queixa principal do paciente"></textarea></div>
          <div class="field"><label>Historico medico</label><textarea placeholder="Doencas, cirurgias, medicamentos em uso"></textarea></div>
          <div class="field"><label>Alergias</label><textarea placeholder="Medicamentos, alimentos, latex, anestesicos"></textarea></div>
          <div class="field"><label>Observacoes odontologicas</label><textarea placeholder="Sensibilidade, dor, habitos, tratamentos anteriores"></textarea></div>
        </div>
        <div style="display:flex;justify-content:flex-end;margin-top:14px;"><button class="btn primary" type="button">Salvar Anamnese</button></div>
      </div>
    `,
    "arquivos": `
      <div class="card panel tab-preview">
        <h3>Arquivos</h3>
        <div class="mini-grid">
          <div class="mini-card"><strong>Radiografia panoramica</strong><small>panoramica-bruno.pdf</small><p><button class="btn" type="button">Visualizar</button></p></div>
          <div class="mini-card"><strong>Foto intraoral</strong><small>foto-inicial.jpg</small><p><button class="btn" type="button">Visualizar</button></p></div>
          <div class="mini-card"><strong>Novo arquivo</strong><input type="file" /><p><button class="btn primary" type="button">Enviar arquivo</button></p></div>
        </div>
      </div>
    `,
    "orcamentos": `
      <div class="card panel tab-preview">
        <div class="page-title"><h3>Orcamentos</h3><button class="btn primary" type="button">Novo orcamento</button></div>
        <table>
          <thead><tr><th>Tratamento</th><th>Valor</th><th>Status</th><th>Acoes</th></tr></thead>
          <tbody>
            <tr><td>Profilaxia + avaliacao</td><td>R$ 280,00</td><td><span class="status ok">Aprovado</span></td><td><button class="btn" type="button">Abrir</button></td></tr>
            <tr><td>Restauracao elemento 36</td><td>R$ 420,00</td><td><span class="status info">Enviado</span></td><td><button class="btn" type="button">Abrir</button></td></tr>
          </tbody>
        </table>
      </div>
    `,
  };

  function switchPatientTab(tab) {
    const detail = tab.closest(".patient-detail");
    const stack = detail?.querySelector(".section-stack");
    if (!detail || !stack) return;

    stack.querySelectorAll(".tabs .tab").forEach((item) => item.classList.remove("active"));
    tab.classList.add("active");

    const label = normalize(tab.textContent);
    stack.querySelector(".tab-preview")?.remove();

    const clinicalCards = stack.querySelectorAll(":scope > .card:not(.tab-preview)");
    if (label === "evolucao clinica") {
      clinicalCards.forEach((card) => (card.style.display = ""));
      return;
    }

    clinicalCards.forEach((card) => (card.style.display = "none"));
    stack.insertAdjacentHTML("beforeend", tabContent[label] || "");
  }

  function saveEvolution(button) {
    const detail = button.closest(".patient-detail");
    if (!detail) return toast("Evolucao salva.");
    const textarea = detail.querySelector("textarea");
    const text = textarea?.value.trim();
    if (!text) return toast("Descreva a evolucao antes de salvar.");
    const tbody = detail.querySelector("table tbody");
    tbody?.insertAdjacentHTML("afterbegin", `<tr><td>${today}</td><td>${text}</td><td>Dra. Jessica</td></tr>`);
    textarea.value = "";
    toast("Evolucao salva no historico do paciente.");
  }

  function handleButton(button) {
    if (button.matches("[data-close-modal]")) return;
    if (button.classList.contains("tab")) {
      switchPatientTab(button);
      return;
    }
    const label = normalize(button.textContent);

    const actions = {
      "chamar especialista": () => modal("Especialista", "<p>Solicitacao registrada. A equipe recebera o chamado para apoiar o atendimento.</p>"),
      "nova mensagem": showMessageModal,
      "salvar": () => toast("Configuracoes salvas."),
      "editar": () => modal("Editar clinica", `<div class="field"><label>Nome da clinica</label><input value="Odonto Clean" /></div><p><button class="btn primary" type="button" data-close-modal>Salvar alteracao</button></p>`),
      "gerenciar": () => modal("Profissional", `<div class="field"><label>Nome</label><input value="Dra. Jessica Karoline" /></div><div class="field"><label>CRO</label><input value="00000" /></div><p><button class="btn primary" type="button" data-close-modal>Salvar profissional</button></p>`),
      "ver arquivo": showDbFile,
      "novo documento": showDocumentModal,
      "adicionar item": addInventoryRow,
      "novo lancamento": addFinanceRow,
      "gerar link": showPaymentLink,
      "criar link": showPaymentLink,
      "simular": () => modal("Simulacao de parcelamento", "<p>R$ 2.400,00 em 6 parcelas de R$ 400,00.</p>"),
      "ver vendas": () => (location.href = "preview-financeiro.html"),
      "exportar csv": exportCsv,
      "gerar receita/atestado": showDocumentModal,
      "nova evolucao": () => modal("Nova evolucao", `<div class="field"><label>Registro clinico</label><textarea></textarea></div><p><button class="btn primary" type="button" data-close-modal>Salvar evolucao</button></p>`),
      "salvar evolucao": () => saveEvolution(button),
      "salvar anamnese": () => toast("Anamnese salva."),
      "visualizar": () => modal("Visualizacao", "<p>Arquivo aberto na previa. No app completo, aqui aparecera o documento anexado.</p>"),
      "enviar arquivo": () => toast("Arquivo enviado na previa."),
      "novo orcamento": () => addBudget(button),
      "abrir": () => modal("Orcamento", "<p>Detalhes do orcamento abertos para consulta e edicao.</p>"),
      "salvar paciente": () => toast("Paciente salvo na previa."),
      "salvar e agendar consulta": () => {
        toast("Paciente salvo. Abrindo agenda de consulta...");
        window.setTimeout(() => (location.href = "preview-nova-consulta.html"), 700);
      },
      "salvar consulta": () => {
        toast("Consulta salva. Voltando para a agenda...");
        window.setTimeout(() => (location.href = "preview-agenda.html"), 700);
      },
      "salvar e criar outra": () => resetForm(button),
    };

    const action = actions[label];
    if (action) {
      action();
      return;
    }

    toast("Acao executada na previa.");
  }

  document.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;
    handleButton(button);
  });

  document.addEventListener("input", (event) => {
    const search = event.target;
    if (!search.matches('input[placeholder="Digite o nome do paciente"]')) return;
    const value = normalize(search.value);
    document.querySelectorAll(".scroll-box tbody tr").forEach((row) => {
      row.style.display = normalize(row.textContent).includes(value) ? "" : "none";
    });
  });
})();
