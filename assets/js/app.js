// Interface do Planner Financeiro. A lógica fica em logica.js.
(function () {
  "use strict";
  var L = window.PlannerLogica;
  var CHAVE = "planner-financeiro";

  function carregar() {
    try {
      var dados = JSON.parse(localStorage.getItem(CHAVE) || "[]");
      return Array.isArray(dados) ? dados : [];
    } catch (e) { return []; }
  }

  var lancamentos = carregar();
  var lista = document.getElementById("lista");
  var resumo = document.getElementById("resumo");
  var categoriasEl = document.getElementById("categorias");
  var erro = document.getElementById("erro");
  var mesInput = document.getElementById("mes");
  mesInput.value = new Date().toISOString().slice(0, 7);

  function salvar() { localStorage.setItem(CHAVE, JSON.stringify(lancamentos)); }

  function renderizar() {
    var doMes = L.doMes(lancamentos, mesInput.value);
    var t = L.totais(doMes);
    resumo.textContent = "Receitas: " + L.formatarBRL(t.receitas) +
      " · Despesas: " + L.formatarBRL(t.despesas) +
      " · Saldo do mês: " + L.formatarBRL(t.saldo);
    resumo.className = t.saldo >= 0 ? "positivo" : "negativo";

    var porCategoria = L.despesasPorCategoria(doMes);
    categoriasEl.textContent = "";
    Object.keys(porCategoria).sort().forEach(function (categoria) {
      var li = document.createElement("li");
      li.textContent = categoria + ": " + L.formatarBRL(porCategoria[categoria]);
      categoriasEl.appendChild(li);
    });

    lista.textContent = "";
    if (doMes.length === 0) {
      var vazio = document.createElement("li");
      vazio.textContent = "Nenhum lançamento neste mês ainda.";
      lista.appendChild(vazio);
      return;
    }
    doMes.slice().sort(function (a, b) { return b.data.localeCompare(a.data) || b.id - a.id; })
      .forEach(function (l) {
        var li = document.createElement("li");
        var texto = document.createElement("span");
        texto.textContent = l.data + " — " + l.descricao + " (" + l.categoria + ")";
        var valor = document.createElement("strong");
        valor.className = l.tipo === "receita" ? "positivo" : "negativo";
        valor.textContent = (l.tipo === "receita" ? "+ " : "- ") + L.formatarBRL(l.valor);
        var excluir = document.createElement("button");
        excluir.type = "button";
        excluir.textContent = "Excluir";
        excluir.setAttribute("aria-label", "Excluir lançamento " + l.descricao);
        excluir.addEventListener("click", function () {
          lancamentos = lancamentos.filter(function (x) { return x.id !== l.id; });
          salvar(); renderizar();
        });
        li.appendChild(texto); li.appendChild(valor); li.appendChild(excluir);
        lista.appendChild(li);
      });
  }

  document.getElementById("form-lancamento").addEventListener("submit", function (evento) {
    evento.preventDefault();
    erro.textContent = "";
    try {
      var valor = document.getElementById("valor").value.replace(",", ".");
      lancamentos.push(L.criarLancamento(
        L.proximoId(lancamentos),
        document.getElementById("descricao").value,
        valor,
        document.getElementById("tipo").value,
        document.getElementById("categoria").value,
        document.getElementById("data").value || undefined
      ));
      evento.target.reset();
      salvar(); renderizar();
    } catch (e) { erro.textContent = e.message; }
  });

  mesInput.addEventListener("change", renderizar);
  renderizar();
})();
