# Simulador "E se…?"

Fica em **Resumo › Simular meu dinheiro** e em **Meu dinheiro › Abrir simulação** (antes "Relatórios › E se…?"). Serve para testar uma decisão **antes** de tomá-la. As contas só leem os seus lançamentos: saldo, metas e lançamentos não mudam. Quem quiser rever um plano depois pode salvar a simulação.

O código das contas está em `js/simulator.js` (testado em `tests/simulator.test.mjs`, com os mesmos casos do app Android). A folha está em `js/simsheet.js`. As regras são as mesmas do app Android (`core/Simulator.kt`).

## A base: um mês típico

Todas as perguntas partem de **quanto entra, sai e sobra num mês típico**:

- média dos **3 meses completos anteriores** ao mês atual (o mês atual fica de fora porque ainda não terminou);
- só **valores realizados** (pagos ou recebidos), a mesma regra de Relatórios;
- meses **sem nenhum valor** não entram na média. Com 1 ou 2 meses, aparece o aviso "Pouco histórico… Os resultados são aproximados". Sem nenhum mês, a folha pede para informar a base;
- **Ajustar a base**: dá para digitar outro "Entra por mês" e "Sai por mês". Campo vazio usa a média. O ajuste vale só para aquela simulação.

## As quatro perguntas

| Pergunta | Você informa | O resultado mostra |
|---|---|---|
| **E se eu economizar…** | para quê (opcional), com quanto começa, quanto guardar por mês e por quanto tempo | total juntado e se o valor cabe no seu mês (quanto ainda sobra ou quanto falta) |
| **Quanto tempo para comprar…** | o que é, preço, quanto já tem e quanto guardar por mês | meses até completar (arredondado para cima, começando no mês que vem), o mês em que você teria o valor, gráfico do valor juntado e duas alternativas (guardando mais e menos por mês) |
| **E se minha renda mudar…** | a mudança em % (ex.: −15) | nova renda, diferença por mês e no ano, quanto passa a sobrar (ou faltar) e se as contribuições mensais das metas em andamento ainda cabem |
| **E se eu antecipar uma dívida…** | escolhe um parcelamento e o valor oferecido para quitar | o que falta pagar, a economia (diferença entre o que falta e o valor oferecido), a parcela que deixa de sair por mês e o saldo das contas depois de pagar |

### Detalhes das contas

- **Economizar:** `total = começar com + por mês × meses`. **Usar o que está livre** preenche o começo com o saldo de hoje menos as contas que ainda vencem no mês.
- **Comprar:** `meses = ⌈(preço − já tenho) ÷ guardar por mês⌉`. Se já tem o valor, o resultado é "Você já tem o valor".
- **Renda:** `nova renda = renda da base × (1 + %/100)`; a diferença no ano é a diferença por mês × 12.
- **Dívidas** são os parcelamentos com parcelas ainda por pagar: na conta, as parcelas pendentes; no cartão, as parcelas com data depois de hoje. O nome perde o "1/10" do fim. A lista vem do maior valor restante para o menor.
- **Juros:** o Finan+ não sabe a taxa da dívida, então a economia é só a diferença entre o que falta e o valor oferecido. Sem valor oferecido, considera o total que falta.
- **Rendimento:** economias e compras **não** consideram rendimento nem mudança de preço; o texto "Conta: …" embaixo de cada resultado diz isso.

## Salvar para rever depois

Em **Economizar** e **Comprar**, **Salvar para rever depois** guarda o plano em **Simulações salvas**, na primeira tela do "E se…?". Cada uma mostra o valor, o prazo e se ainda cabe no seu mês de hoje. Quando não cabe, o app diz com quanto por mês caberia e em quantos meses. **Rever** abre os números de novo, e **Salvar mudanças** atualiza a mesma simulação. O backup guarda a lista em `sims` (até 200), no formato do Android.

## Criar meta com isso

Em **Economizar** e **Comprar**, **Criar meta com isso** fecha o simulador e abre o formulário de meta já preenchido (nome, valor-alvo, valor por mês e com quanto começa). A meta só é criada se você salvar.

## Privacidade e acessibilidade

- Com **Ocultar valores**, os valores da base e dos resultados aparecem como "R$ ••••"; os campos que você digita continuam visíveis.
- O gráfico de "Comprar" tem descrição para leitores de tela.
- No computador, Relatórios fica em 2 colunas: resumo, E se…? e evolução à esquerda; categorias à direita.

## Relatórios

A aba ganhou o mesmo **‹ mês ›** da aba Lançamentos (o período é compartilhado entre as duas), um botão **PDF** pequeno no título e o cartão **E se…?**. O resumo mostra Receitas e Despesas realizadas com uma comparação justa:

- **mês atual:** contra o mês anterior **até o mesmo dia** ("−11% vs. set (mesmos dias)");
- **outro mês inteiro:** contra o mês anterior inteiro ("vs. agosto");
- **período livre:** contra o período do mesmo tamanho logo antes ("vs. período anterior");
- sem valor no período de referência: "Sem base para comparar". Com "Ocultar valores": "Variação oculta".

Quando nada foi realizado no período, em vez de zeros aparece "Nada realizado em outubro ainda", com o que está **a receber** e **a pagar** e o link **Ver no calendário**. A evolução dos 6 meses mostra um texto em vez do gráfico vazio enquanto nenhum mês tem valores. O cartão "Este mês × mês anterior" saiu (a comparação agora está no resumo, e respeita o período escolhido).
