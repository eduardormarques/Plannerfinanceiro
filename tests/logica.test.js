const { test } = require("node:test");
const assert = require("node:assert/strict");
const L = require("../assets/js/logica.js");

test("criarLancamento valida e normaliza", () => {
  const l = L.criarLancamento(1, "  Mercado ", 150.555, "despesa", "Alimentação", "2026-12-01");
  assert.equal(l.descricao, "Mercado");
  assert.equal(l.valor, 150.56);
  assert.equal(l.categoria, "Alimentação");
});

test("receita ignora categoria de despesa", () => {
  const l = L.criarLancamento(1, "Salário", 3000, "receita", "Outros", "2026-12-05");
  assert.equal(l.categoria, "Receita");
});

test("rejeita valor zero, negativo e descrição vazia", () => {
  assert.throws(() => L.criarLancamento(1, "x", 0, "despesa", "Outros"), /maior que zero/);
  assert.throws(() => L.criarLancamento(1, "x", -5, "despesa", "Outros"), /maior que zero/);
  assert.throws(() => L.criarLancamento(1, " ", 5, "despesa", "Outros"), /obrigatória/);
});

test("saldo e totais do mês", () => {
  const ls = [
    L.criarLancamento(1, "Salário", 3000, "receita", "Outros", "2026-12-05"),
    L.criarLancamento(2, "Aluguel", 1200, "despesa", "Moradia", "2026-12-10"),
    L.criarLancamento(3, "Mercado", 450.5, "despesa", "Alimentação", "2026-12-12")
  ];
  assert.equal(L.saldo(ls), 1349.5);
  assert.deepEqual(L.totais(ls), { receitas: 3000, despesas: 1650.5, saldo: 1349.5 });
});

test("despesas por categoria soma só despesas", () => {
  const ls = [
    L.criarLancamento(1, "Mercado", 100, "despesa", "Alimentação", "2026-12-01"),
    L.criarLancamento(2, "Padaria", 50, "despesa", "Alimentação", "2026-12-02"),
    L.criarLancamento(3, "Salário", 3000, "receita", "Outros", "2026-12-05")
  ];
  assert.deepEqual(L.despesasPorCategoria(ls), { "Alimentação": 150 });
});

test("doMes filtra pelo mês e formatarBRL formata em reais", () => {
  const ls = [
    L.criarLancamento(1, "a", 10, "despesa", "Outros", "2026-11-30"),
    L.criarLancamento(2, "b", 10, "despesa", "Outros", "2026-12-01")
  ];
  assert.equal(L.doMes(ls, "2026-12").length, 1);
  assert.match(L.formatarBRL(1234.5), /R\$\s?1\.234,50/);
});
