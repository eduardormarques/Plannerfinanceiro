# Planner financeiro

Controle de gastos pessoais que roda inteiro no navegador. Você lança receitas e despesas com descrição, valor, categoria e data, e ele mostra o saldo do mês, os totais e quanto foi para cada categoria. Dá para navegar entre os meses e apagar lançamento errado. Tudo fica no `localStorage`, nenhum dado sai do seu computador.

Começou como uma necessidade minha de enxergar para onde o dinheiro estava indo e virou um projeto web completo para praticar JavaScript: formulário com validação, cálculo com dinheiro sem erro de centavo, agrupamento por categoria e filtro por mês. Valor monetário eu trato em centavos por dentro e só formato em reais na hora de mostrar, usando o `Intl.NumberFormat`. Aprendi isso depois de ver saldo com dízima infinita em outro exercício.

## Usando

Abra o `index.html`, cadastre uma receita e algumas despesas e acompanhe o saldo. As categorias são Moradia, Alimentação, Transporte, Saúde, Lazer, Educação e Outros.

## Testes

```bash
node --test "tests/*.test.js"
```

6 testes cobrindo validação de lançamento, saldo, totais, agrupamento por categoria, filtro por mês e formatação em reais. A lógica fica separada da tela em `assets/js/logica.js`, então os testes rodam no Node sem navegador.

## Estrutura

```
index.html
assets/css/style.css
assets/js/logica.js   regras financeiras
assets/js/app.js      interface e localStorage
tests/logica.test.js
```

## Próximos passos que eu quero fazer

Gráfico de despesas por categoria, exportação em CSV e uma meta de economia por mês com barra de progresso. Nessa ordem, provavelmente.

---

Eduardo Rodrigues Marques, Brasília/DF. Portfólio completo em [eduardormarques.github.io](https://eduardormarques.github.io/).
