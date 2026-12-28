// Regras financeiras puras: validação, saldo e agrupamentos.
// A tela fica no app.js, aqui só entra conta.
(function (global) {
  "use strict";

  var CATEGORIAS = ["Moradia", "Alimentação", "Transporte", "Saúde", "Lazer", "Educação", "Outros"];

  function criarLancamento(id, descricao, valor, tipo, categoria, data) {
    var desc = String(descricao || "").trim();
    if (!desc) throw new Error("A descrição é obrigatória.");
    var numero = Number(valor);
    if (!isFinite(numero) || numero <= 0) throw new Error("O valor deve ser maior que zero.");
    if (tipo !== "receita" && tipo !== "despesa") throw new Error("Tipo inválido: " + tipo);
    if (CATEGORIAS.indexOf(categoria) === -1 && tipo === "despesa") {
      throw new Error("Categoria inválida: " + categoria);
    }
    return {
      id: id, descricao: desc, valor: Math.round(numero * 100) / 100,
      tipo: tipo, categoria: tipo === "receita" ? "Receita" : categoria,
      data: data || new Date().toISOString().slice(0, 10)
    };
  }

  function saldo(lancamentos) {
    var total = lancamentos.reduce(function (soma, l) {
      return soma + (l.tipo === "receita" ? l.valor : -l.valor);
    }, 0);
    return Math.round(total * 100) / 100;
  }

  function totais(lancamentos) {
    var receitas = 0, despesas = 0;
    lancamentos.forEach(function (l) {
      if (l.tipo === "receita") receitas += l.valor; else despesas += l.valor;
    });
    return {
      receitas: Math.round(receitas * 100) / 100,
      despesas: Math.round(despesas * 100) / 100,
      saldo: saldo(lancamentos)
    };
  }

  function despesasPorCategoria(lancamentos) {
    var mapa = {};
    lancamentos.forEach(function (l) {
      if (l.tipo === "despesa") mapa[l.categoria] = (mapa[l.categoria] || 0) + l.valor;
    });
    Object.keys(mapa).forEach(function (k) { mapa[k] = Math.round(mapa[k] * 100) / 100; });
    return mapa;
  }

  function doMes(lancamentos, anoMes) {
    return lancamentos.filter(function (l) { return l.data.slice(0, 7) === anoMes; });
  }

  function formatarBRL(valor) {
    return Number(valor).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  }

  function proximoId(lancamentos) {
    return lancamentos.reduce(function (max, l) { return Math.max(max, l.id); }, 0) + 1;
  }

  var api = {
    CATEGORIAS: CATEGORIAS, criarLancamento: criarLancamento, saldo: saldo,
    totais: totais, despesasPorCategoria: despesasPorCategoria,
    doMes: doMes, formatarBRL: formatarBRL, proximoId: proximoId
  };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  global.PlannerLogica = api;
})(typeof window !== "undefined" ? window : globalThis);
