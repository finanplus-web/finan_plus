# Visual "Saldo gigante" no Finan+ web

É o mesmo visual do app Android. Mudou só a aparência: as funções e as contas são as de antes.

## Como a tela se organiza

- Cada tela responde a uma pergunta com um número grande, solto sobre o fundo. No Início é o Saldo atual; em Limites, quanto ainda dá para gastar no mês.
- O fundo tem a cor do assunto e some até a cor da tela. Azul é conta e visão geral, verde é receita e resumo, vermelho é despesa e dívida, roxo é cartão, âmbar é meta e cinza é ferramenta.
- Embaixo do número vêm blocos com cantos de 28 px, sem borda e sem sombra. Dentro deles, as linhas são separadas por um fio.
- Fatura, limite e metas aparecem no Início como blocos que passam para o lado, cada um com um anel de progresso.
- No celular, a barra tem as quatro abas numa pílula e o + num botão ao lado. No computador, a barra lateral continua.

## Onde fica no código

| O quê | Onde |
|---|---|
| Cores dos temas e dos fundos (`--gA`, `--gB`, `--gM`) | começo de `style.css` |
| Regras do visual | seção "Saldo gigante" de `style.css` |
| Peças prontas: `giant`, `stat`, `tile`, `ring`, `panel`, `panelRow`, `screenHead`, `topPill` | `js/ui.js` |
| Qual fundo cada tela usa | `GROUNDS` e `groundOf`, em `js/app.js` |
| Fundo de cada folha | opção `ground` de `openSheet` |
| Cor de cada categoria | `catTone` e `catColors`, em `js/ctx.js` |

## Regras para telas novas

- Um número gigante por tela. `giant()` diminui a letra quando o valor é longo.
- Use as peças de `js/ui.js` e as variáveis de cor. Não escreva cor direto na tela.
- Texto apagado sobre o fundo colorido usa `--soft`. Dentro dos blocos usa `--muted`.
- Contraste mínimo de 4,5:1 no texto, em todos os temas e com o Efeito vidro.
- Botões e áreas de toque com 48 px de altura. As linhas têm 62 px.
- "Ocultar valores" também esconde os anéis e as porcentagens.
- Abaixo de 330 px de largura (ou com zoom de 200% no celular) os blocos ficam em uma coluna.
- Ícones Phosphor: peso Regular nas listas e botões, Fill na aba ativa e nas bolinhas de cor.

## Relatório em PDF e despesas compartilhadas

- `js/pdf.js` faz o relatório, `js/sharedpdf.js` o comprovante e `js/sharedimage.js` a imagem para enviar. Os três usam sempre as cores do tema Claro.
- O fundo colorido e os ícones dos PDFs são vetores, feitos em `js/pdf-art.js`. As letras são as Helvetica do próprio PDF, sem fonte embutida.
- O ícone do app nos PDFs está em `js/pdf-logo.js`, feito a partir de `icons/icon-512.png`. Se o logo mudar, gere esse arquivo de novo.
