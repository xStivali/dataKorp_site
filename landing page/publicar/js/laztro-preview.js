// Prévia navegável do Laztro. Dados de exemplo, só em memória: nada é salvo nem enviado.
(() => {
  const root = document.getElementById("laztro-app");
  if (!root) return;
  const produtos = {
    "Queijo Canastra": { un: "peças", leite: "Sítio Boa Vista", cliente: "Empório da Serra" },
    "Queijo Meia Cura": { un: "peças", leite: "Fazenda Santa Rita", cliente: "Feira de Campinas" },
    "Mel Silvestre": { un: "potes", leite: "Apiário do Vale", cliente: "Mercado São José" },
    "Linguiça Defumada": { un: "kg", leite: "Granja Três Irmãos", cliente: "Armazém Central" },
  };
  const lotes = [
    { id: 42, produto: "Queijo Canastra", qtd: 120, vence: 46 },
    { id: 41, produto: "Mel Silvestre", qtd: 85, vence: 210 },
    { id: 40, produto: "Queijo Meia Cura", qtd: 64, vence: 7 },
    { id: 39, produto: "Linguiça Defumada", qtd: 38, vence: 5 },
  ];
  let tela = "dashboard", sel = 42, form = false;
  const num = (id) => "#" + String(id).padStart(3, "0");
  const status = (l) => l.vence <= 10 ? `<span class="tag alerta">Vence em ${l.vence} dias</span>` : `<span class="tag">Em dia</span>`;
  const linhas = (ls) => `<div class="tabela">${ls.map((l) => `
    <button class="linha" data-lote="${l.id}"><b>${num(l.id)}</b><span>${l.produto}</span><span>${l.qtd} ${produtos[l.produto].un}</span>${status(l)}</button>`).join("")}</div>`;
  const telas = {
    dashboard() {
      const perto = lotes.filter((l) => l.vence <= 10);
      const max = Math.max(...lotes.map((l) => l.qtd));
      return `<h3>Dashboard</h3>
        <div class="kpis">
          <div><small>Lotes ativos</small><strong>${lotes.length}</strong></div>
          <div><small>Itens em estoque</small><strong>${lotes.reduce((s, l) => s + l.qtd, 0)}</strong></div>
          <div class="alerta"><small>Perto de vencer</small><strong>${perto.length}</strong></div>
        </div>
        <h4>Quantidade por lote</h4>
        <div class="barras">${lotes.slice(0, 8).map((l) => `<div title="${l.produto}"><i style="height:${Math.max(6, l.qtd / max * 100)}%"></i><small>${num(l.id)}</small></div>`).join("")}</div>
        <h4>Precisa de atenção</h4>${perto.length ? linhas(perto) : "<p class='vazio'>Nenhum lote perto de vencer.</p>"}`;
    },
    lotes() {
      return `<div class="topo"><h3>Lotes</h3><button class="acao" data-novo>${form ? "Cancelar" : "+ Novo lote"}</button></div>
        ${form ? `<form class="novo">
          <label>Produto<select name="produto">${Object.keys(produtos).map((p) => `<option>${p}</option>`).join("")}</select></label>
          <label>Quantidade<input name="qtd" type="number" min="1" max="99999" value="50" required></label>
          <label>Validade (dias)<input name="vence" type="number" min="1" max="3650" value="30" required></label>
          <button class="acao">Registrar lote</button></form>` : ""}
        ${linhas(lotes)}<p class="dica">Clique num lote para ver a rastreabilidade.</p>`;
    },
    estoque() {
      const t = {};
      lotes.forEach((l) => (t[l.produto] = (t[l.produto] || 0) + l.qtd));
      const max = Math.max(...Object.values(t));
      return `<h3>Estoque</h3><div class="estoque">${Object.entries(t).map(([p, q]) => `
        <div><span>${p}</span><b>${q} ${produtos[p].un}</b><i><u style="width:${q / max * 100}%"></u></i></div>`).join("")}</div>`;
    },
    rastreio() {
      const l = lotes.find((x) => x.id === sel), p = produtos[l.produto];
      return `<h3>Rastreabilidade</h3>
        <label class="escolha">Lote<select data-sel>${lotes.map((x) => `<option value="${x.id}" ${x.id === sel ? "selected" : ""}>${num(x.id)} · ${x.produto}</option>`).join("")}</select></label>
        <ol class="passos">
          <li><b>Matéria-prima recebida</b><span>${p.leite}</span></li>
          <li><b>Produção</b><span>Lote ${num(l.id)}, ${l.qtd} ${p.un}</span></li>
          <li><b>Controle de qualidade</b><span>Checklist de boas práticas concluído</span></li>
          <li><b>Estoque</b><span>${l.vence} dias até o vencimento</span></li>
          <li><b>Destino</b><span>${p.cliente}</span></li>
        </ol>`;
    },
  };
  const menu = { dashboard: "Dashboard", lotes: "Lotes", estoque: "Estoque", rastreio: "Rastreabilidade" };
  function desenha() {
    root.innerHTML = `<aside><div class="marca"><i></i>Laztro.</div>
      ${Object.entries(menu).map(([k, v]) => `<button data-tela="${k}" class="${k === tela ? "on" : ""}">${v}</button>`).join("")}
      </aside><main>${telas[tela]()}</main>`;
  }
  root.addEventListener("click", (e) => {
    const b = e.target.closest("[data-tela],[data-lote],[data-novo]");
    if (!b) return;
    if (b.dataset.tela) { tela = b.dataset.tela; form = false; }
    else if (b.dataset.lote) { sel = +b.dataset.lote; tela = "rastreio"; }
    else form = !form;
    desenha();
  });
  root.addEventListener("change", (e) => {
    if (e.target.matches("[data-sel]")) { sel = +e.target.value; desenha(); }
  });
  root.addEventListener("submit", (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    lotes.unshift({ id: lotes[0].id + 1, produto: f.get("produto"), qtd: +f.get("qtd"), vence: +f.get("vence") });
    form = false;
    desenha();
  });
  desenha();
})();
