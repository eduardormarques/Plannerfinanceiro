# Planner Financeiro

> Projeto de estudo de [Eduardo Rodrigues Marques](https://github.com/eduardormarques), em transição do suporte técnico para o desenvolvimento de software.

## O que faz
Controle financeiro pessoal simples e funcional, direto no navegador:
- registro de **receitas e despesas** com descrição, valor, categoria e data;
- **saldo do mês** calculado automaticamente, com totais de receitas e despesas;
- **despesas agrupadas por categoria** (Moradia, Alimentação, Transporte, Saúde, Lazer, Educação, Outros);
- navegação por mês e exclusão de lançamentos;
- valores formatados em **R$** e dados salvos no navegador (`localStorage`).

## Por que criei
Queria uma ferramenta prática para acompanhar meus próprios gastos mês a mês — e um projeto web completo para praticar JavaScript: formulários, validação, cálculos monetários e persistência.

## Tecnologias
- HTML5, CSS3 e JavaScript puro (sem frameworks)
- Lógica financeira separada da interface (`assets/js/logica.js`), testável no Node
- Formatação monetária com `Intl.NumberFormat` (pt-BR/BRL)
- Testes automatizados com `node:test`

## Como usar
Abra o arquivo `index.html` no navegador, adicione receitas e despesas e acompanhe o saldo do mês.

## Como testar
```bash
node --test "tests/*.test.js"
```
São 6 testes cobrindo validação de lançamentos, saldo, totais, agrupamento por categoria, filtro por mês e formatação em reais.

## Estrutura de pastas
```
Plannerfinanceiro/
├── index.html
├── assets/
│   ├── css/
│   │   └── style.css
│   └── js/
│       ├── logica.js   # regras financeiras puras (testáveis)
│       └── app.js      # interface e localStorage
├── tests/
│   └── logica.test.js
└── README.md
```

## O que aprendi
Cálculos monetários com arredondamento em centavos, agrupamento de dados, filtros por período, validação de formulários e testes automatizados.

## Próximos passos
- Gráfico de despesas por categoria.
- Exportar lançamentos em CSV.
- Metas de economia por mês.

## Autor
**Eduardo Rodrigues Marques** — Brasília, DF ·
[GitHub](https://github.com/eduardormarques) ·
[LinkedIn](https://www.linkedin.com/in/eduardo-rodrigues-921935234) ·
eduardowork022381@gmail.com
