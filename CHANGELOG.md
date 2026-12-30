# Changelog — Finan+ web (PWA)

## 1.11.0 — Adiantar fatura (não publicada)

- **Adiantar fatura** ([ADIANTAR-FATURA.md](docs/recursos/ADIANTAR-FATURA.md)): em **Pagar fatura**, agora dá para escolher a fatura, inclusive a dos próximos meses, e pagar o valor integral ou outro valor. O valor sai da conta, o limite volta na hora e o fechamento não muda. O pagamento fica na fatura escolhida: uma compra nova em janeiro não reabre a de fevereiro que já foi paga. O detalhe do cartão mostra quando a fatura está paga, e editar um pagamento permite trocar a fatura.

## 1.10.0 — Metas mês a mês, simulações salvas, antecipar parcelas e o visual "Saldo gigante", como no Android 1.24 (30/12/2026)

- **Metas mês a mês** ([METAS.md](docs/recursos/METAS.md)): quem diz quanto quer guardar por mês ganha os meses para marcar. **Meu dinheiro › Metas** abre com o que falta guardar no mês e um botão **Guardar** ao lado de cada meta. Cada meta tem a própria tela, com o progresso, o mês em que termina e os meses. Se o valor não cabe na conta, o app oferece guardar o que cabe, guardar tudo ou pular o mês. A meta pode sair de uma conta escolhida ou ser **Guardo por fora**, que não mexe no saldo.
- **Simulações salvas no "E se…?"** ([SIMULADOR.md](docs/recursos/SIMULADOR.md)): "Economizar" e "Quanto tempo para comprar" podem ser guardadas em **Salvar para rever depois**. A lista diz se cada plano ainda cabe no seu mês. "Economizar" ganhou o valor inicial, os botões − e + e **Usar o que está livre**.
- **Antecipar parcelas do cartão** ([ANTECIPAR.md](docs/recursos/ANTECIPAR.md)): abra uma parcela em Lançamentos e toque em **Antecipar parcelas**. As últimas parcelas vão para a fatura aberta e o desconto do banco entra como estorno. Dá para pagar na hora com o saldo da conta.
- **Conta fora do Saldo atual** ([SALDO-ISOLADO.md](docs/recursos/SALDO-ISOLADO.md)): em cada conta, **Contar no Saldo atual** pode ser desligado para reserva, investimento ou vale-refeição. O Início mostra quanto ficou de fora.
- **Avisos de vencimento do seu jeito:** em **Ajustes › Avisos de vencimento** dá para escolher o que avisar, com quantos dias de antecedência e em quais dias da semana.
- **Pagar fatura no +:** com uma fatura em aberto, o menu do + leva direto ao pagamento.
- **Backup:** os campos novos (`account`, `outside`, `marks` e `closed` nas metas, `inTotal` nas contas e `sims`) são os mesmos do Android. Backups antigos continuam abrindo.
- **Folhas começam do topo:** ao passar de uma folha para outra, a rolagem da anterior continuava valendo.
- **Visual novo "Saldo gigante"** (o mesmo do app Android; [SALDO-GIGANTE.md](docs/design/SALDO-GIGANTE.md)): cada tela abre com um número grande sobre um fundo na cor do assunto, e o resto vem em blocos arredondados, sem borda nem sombra. Vale para todas as telas, folhas, temas, para o Efeito vidro e para o computador. No Início, fatura, limite e metas viraram blocos que passam para o lado. No celular, o + fica num botão ao lado da barra. Em Lançamentos, a busca abre pela lupa. Os quatro atalhos redondos do Início saíram: Despesa, Receita, Transferência e Ler boleto continuam no +. No Resumo, o quadro "Fluxo do dinheiro" deu lugar aos blocos Entrou e Gastou. Nenhuma função nem conta mudou.
- **Relatório em PDF e despesas compartilhadas no visual novo:** o relatório abre com o saldo do período em número grande sobre o fundo do Início, e cada mês de lançamentos vem num bloco. A rosca de categorias deu lugar às barras de "Para onde foi", e "Mês a mês" ganhou uma linha de total. O comprovante e a imagem das despesas compartilhadas abrem com o que falta receber e mostram quanto já voltou.
- **Ícone de "Mais opções" esticado:** na tela de despesa e receita, o fundo redondo do ícone virava uma elipse larga e empurrava o texto. Agora ele fica redondo no computador e no celular.
- **Totais novos em Limites e Dívidas:** Limites mostra "Livres neste mês" (ou quanto passou) e Dívidas mostra o total que falta pagar. São somas do que já aparecia nas listas.
- **Escolher a fatura da compra no cartão** (como no app Android; [FATURA-DA-COMPRA.md](docs/recursos/FATURA-DA-COMPRA.md)): quando o banco fecha a fatura em outro dia, no meio da manhã ou lança a compra com atraso, dá para dizer em qual fatura a compra entra. Ao lançar no cartão, **Mais opções › Fatura** mostra a anterior, a da data e a seguinte. No detalhe do cartão, as setas passam de fatura em fatura e cada compra pode ir para a anterior ou a seguinte, com as parcelas seguintes junto. A data da compra não muda. O backup ganha o campo `invoice`.
- **Fatura com código sem valor lida errado** (a mesma correção do app Android): em faturas de cartão como a do Itaú, a linha digitável vem sem valor e sem vencimento. O Finan+ aceitava por acaso um trecho dos números ao lado e mostrava um valor de milhões com vencimento antigo. Agora o valor e o vencimento vêm do texto da fatura, e o código de barras de 44 números só vale sozinho.
- **Temas pastel** (mesma mudança do app Android): Gruvbox, Gruvbox OLED, Tokyo Night e Nord saíram. No lugar entraram quatro temas pastel, cada um em versão clara e OLED: **Lavanda**, **Sálvia**, **Pêssego** e **Céu e manteiga**, com as mesmas cores do Android. No claro, o topo do Início fica num tom suave com texto escuro, "Falta receber" e "Falta pagar" ganham verde e rosa suaves, e o + da barra fica em pastel. No OLED, o fundo é preto puro e o pastel vira o destaque. Sistema, Claro e OLED Cinza não mudam. Quem usava um tema que saiu passa para OLED Cinza, inclusive ao restaurar um backup. Os ids novos (`lavanda`, `lavandaOled`, `salvia`, `salviaOled`, `pessego`, `pessegoOled`, `ceu`, `ceuOled`) são os mesmos do Android, então o tema também combina no Acesso pela rede.
- **Lançamentos em pílula, nas cores do tema** (como no Android): **Lista | Calendário** virou uma pílula com os dois ícones ao lado do título; o mês fica numa pílula larga com as setas dentro, e o botão de período virou a pílula **Filtros**. A opção ativa usa a cor do tema. Vale também para o período em Resumo.

## 1.9.0 — Visual novo, criar categoria no lançamento e Ajustes com animação, como no Android 1.19 (13/12/2026)

- **Visual novo** (o mesmo redesenho do app Android 1.19, `REDESENHO.md` de lá): nenhuma função, nome ou caminho mudou. Cartões com cantos de 28 px, botões, filtros e busca em pílula, e a barra inferior com sombra na cor de ação. No Início, o **Saldo atual** fica num cartão de vidro na cor de ação (nos temas escuros, no tom suave do destaque), com o **Previsto** num bloco translúcido, e logo abaixo há atalhos redondos para **Despesa**, **Receita**, **Transferir** e **Ler boleto**. Na tela de despesa e receita, **Despesa | Receita** ganharam setas (vermelha para baixo, verde para cima), e as categorias viraram quadradinhos com ícone e nome.
- **Criar categoria sem perder o lançamento** (mesma mudança do app Android 1.19): na lista **Todas** das categorias da tela de despesa e receita, ao buscar um nome que não existe aparece **Criar categoria “nome”**, e o botão **Nova categoria**, no topo da lista, leva direto ao campo do nome. Uma dica embaixo das categorias avisa que dá para criar por ali. A categoria é criada ali mesmo, já fica escolhida, e o valor, a data e o resto do que você preencheu continuam.
- **Ajustes abre com animação e o deslize para em Resumo** (como no app Android 1.19): no celular, tocar na engrenagem do Início abre Ajustes como um círculo que cresce a partir dela; ao voltar, o círculo encolhe até a engrenagem. Usa a animação do próprio navegador; sem ela, ou com "reduzir movimento" ligado no sistema, a troca é direta. Deslizar para o lado também passava de Resumo e abria Ajustes, como se ainda houvesse uma aba ali; agora o deslize fica nas 4 abas da barra.
- **Apoiar o Finan+ mais à vista** (como no app Android 1.19): a doação por Pix saiu de dentro de *Sobre* e virou um item próprio em *Ajustes › Aplicativo*, acima de **Sobre**, com o ícone de mão com coração. A tela é a mesma (QR Code, **Copiar Pix copia e cola** e **Copiar chave Pix**), e continua sem lembretes nem pedidos em outras telas.

## 1.8.0 — Navegação com o + no centro, recursos opcionais e doação por Pix, como no Android 1.15 a 1.18 (12/12/2026)

- **Recursos do app — mostre só o que você usa** (mesma mudança do app Android, `RECURSOS.md` de lá): em **Ajustes › Recursos do app** dá para ocultar Metas, Limites, Recorrências, Dívidas, Cartões, Despesas compartilhadas, Assistente, Calendário, E se…? e Acesso pela rede. Ocultar só tira da tela: nada é apagado e nenhum cálculo muda (saldo, faturas, relatórios e backup seguem iguais). O item some do Início, de Meu dinheiro, do menu do + e das dicas do Assistente. Antes de ocultar algo que tem dados (por exemplo, uma fatura em aberto), o app avisa. O card do Assistente no Início ganhou um botão de opções com **Ocultar** (com Desfazer) e **Escolher recursos…**. A escolha vai no backup (`hiddenFeatures`) e vale nos dois apps; ids desconhecidos são ignorados.
- **Apoiar o Finan+**: em *Ajustes › Sobre*, uma seção discreta para doar por Pix, de qualquer valor, com QR Code (para ler com o celular quando o Finan+ está aberto no computador), **Copiar Pix copia e cola** e **Copiar chave Pix**. O código e o QR são gerados no próprio app, sem internet, com chave aleatória e sem valor fixo. Sem lembretes nem pedidos em outras telas. Mesmo Pix do app Android.
- **Navegação com o + no centro** (mesma mudança do app Android, `NAVEGACAO.md` de lá): no celular, a barra inferior passa a ter Início, Lançamentos, o **+** no centro, Meu dinheiro e Resumo. Ajustes vai para a engrenagem no topo do Início. Tocar no + abre o menu de movimentações, que ganhou **Estorno no cartão** (com cartão cadastrado) e **Ler boleto ou fatura**; segurar abre direto uma despesa nova. Ao rolar para baixo, a barra recolhe numa pílula com a aba atual, o + e "voltar ao topo", e volta inteira ao rolar para cima ou trocar de aba. O + deixa de flutuar sobre a lista, e toda aba tem o mesmo respiro no fim. No computador nada muda (barra lateral).

## 1.7.0 — Estorno no cartão, como no Android 1.14 (10/12/2026)

### Resumo para quem usa

- **Anotações nos lançamentos:** novo campo **Anotações (opcional)** na tela de despesa e receita, logo abaixo da descrição, para observações sobre a transação (a descrição continua sendo o nome da loja, da pessoa ou da instituição). Aceita várias linhas, até 1.000 caracteres. A primeira linha aparece na lista, embaixo do nome; a busca de Lançamentos também procura nas anotações. Parcelas levam a mesma anotação. Não muda nenhum cálculo.
- **Estorno no cartão** (Android 1.14, [issue #39 do Android](https://github.com/finanplus-web/finan_plus_android/issues/39)): lance o valor devolvido na fatura (ex.: produto com defeito) pelo botão **Lançar estorno neste cartão** no detalhe do cartão, ou pelo interruptor **Estorno no cartão** em Mais opções da nova despesa (com um cartão em "Pagar com"). O estorno abate a fatura do mês em que aconteceu (o que sobrar passa para a fatura seguinte), volta para o limite e abate o gasto da categoria no Resumo, nos limites, nos relatórios e no Assistente. O saldo das contas não muda. Na lista aparece como "Estorno no cartão", com "+" em verde. Sem parcelas nem repetição.
- **Correção — categoria de despesa que "não salvava"** (Android PR #38): criar ou renomear uma categoria de despesa com nome de dívida ("Empréstimo", "Financiamento") ou de forma de pagamento ("Cartão", "Cartão de crédito", "Limite especial", "Cheque especial") parecia funcionar, mas a migração de categorias apagava o nome logo depois. Agora o app recusa esses nomes na hora e explica o motivo. Categorias de receita não mudam.

### Detalhes

- `core.js`: `isRefund` (despesa no cartão com valor negativo, o mesmo formato do Android); `Ops.saveTx` aceita `refund` (só no cartão, sem parcelas nem repetição) e grava o valor negativo; `Finance.cardStatus` passa o crédito que sobra para a fatura seguinte (fatura nunca negativa); `categoryTotals` não mostra gasto negativo; CSV com o tipo "estorno no cartão".
- **Backup:** aceita valor negativo só numa despesa de um cartão que existe, sem parcela (igual ao Android 1.14). Antes, restaurar um backup do Android com estorno descartava o lançamento.
- Resumo, relatório e Assistente: sem categoria negativa; estorno fora de duplicados, mensalidades, gastos pequenos e sugestões de descrição. PDF mostra "Estorno" com "+".
- `Ops.reservedCategoryName` em `addCategory` e `renameCategory`. Os nomes de dívida e de forma de pagamento agora ficam em `core.js` (`DEBT_NAMES`, `PAYMENT_LIKE_NAMES`) e são usados por `debts.js` e `txform.js`.
- **Anotações:** campo `note` no lançamento (`cleanNote`, `NOTE_MAX` = 1.000 em `core.js`). `Ops.saveTx` grava `note` quando o rascunho traz o campo; quem não manda (ex.: leitura de boleto) não apaga a anotação ao editar. Backup grava `note` só quando há texto; versões antigas e o app Android ignoram o campo. CSV ganhou a coluna `anotacoes` no fim. Testes em `tests/notes.test.mjs`.
- Testes: `tests/refunds.test.mjs` (mesmos casos de `RefundTest.kt` e do teste das categorias reservadas do Android).

## 1.6.0 — Transferência entre contas e ícones Phosphor, como no Android 1.12 e 1.13 (26/11/2026)

### Resumo para quem usa

- **Transferência entre contas** (Android 1.13): mova dinheiro de uma conta para outra pelo **+** (Adicionar movimentação), pelo menu **⋯** ou pelo botão **Transferir entre contas** em Meu dinheiro › Contas e cartões. Cada conta muda de saldo, mas o total não; a transferência **não conta como receita nem despesa** (Resumo, limites, calendário, relatórios e Assistente). Na lista aparece em cor neutra, com "Enviada para…" / "Recebida de…". Editar ou excluir um lado mexe nos dois. A data não pode ser futura.
- **Ícones Phosphor** (Android 1.12): os mesmos desenhos do app Android e do Finan+ para Linux, com peso Duotone nos ícones dentro de quadradinhos. Licença MIT (`third_party/phosphor/`, `licenca/PHOSPHOR-MIT.txt`); saem os Material Symbols.

### Detalhes

- `core.js`: campo `transferId`, `Transfers` (legs, sanitize, route) e `Ops.saveTransfer` com as mesmas validações e mensagens do Android. `isFlow` exclui transferências; `saveTx` recusa editar um lado pelo formulário comum; `deleteTx` apaga os dois lados.
- **Backup:** grava e lê `transferId`. Um lado sozinho ou um par que não combina vira lançamento comum, como no Android. Antes, restaurar no Finan+ web um backup do Android com transferências contava os dois lados como receita e despesa.
- CSV marca "transferência enviada" / "transferência recebida"; PDF mostra "Transf." na situação.
- `js/icons.js` é gerado por `tools/phosphor-icons.mjs` a partir de `tools/phosphor-map.txt`.
- Testes: `tests/transfers.test.mjs` (mesmos casos de `TransferTest.kt`).

## 1.5.0 — Mesmo visual e regras do Android 1.11.0 (03/11/2026)

Traz para o Finan+ web tudo o que entrou no app Android da 1.7.0 à 1.11.0. Também é a cópia que o celular serve no **acesso pela rede**.

### Resumo para quem usa

- **Um número, um nome, uma regra:** Início, Lançamentos (lista e calendário), Resumo e a barra lateral usam o mesmo cálculo de A receber, A pagar, Reservado para metas e Previsto (sem descontar a meta já guardada de novo; atrasados no "A pagar"; aportes planejados que faltam no mês).
- **Início** com saldo e previsto num cartão (conta no botão "info"), "Falta receber"/"Falta pagar" com o próximo valor, um aviso só do Assistente e próximos vencimentos agrupados por data.
- **Resumo** com selo do mês, resultado com o previsto e o guardado em metas, fluxo "Entrou" / "Saiu ou foi para o cartão", até 5 categorias com "Outras" e evolução só dos meses com dados.
- **Nova tela de lançamento:** valor em destaque, categorias e data em chips, "Mais opções" recolhido com resumo e Desfazer ao salvar; seletor de categoria em folha com busca.
- **Meu dinheiro** com resumo, alerta de meta fora do prazo e páginas próprias: Contas e cartões (fatura dentro de cada cartão, uso do limite), Dívidas, Limites, Metas e Categorias (arrastar para ordenar, arquivar com Desfazer).
- **Ajustes** em listas que abrem páginas, com "Cálculo do saldo" no lugar de "Lançamentos".
- **Reserva para meta**, **despesas compartilhadas** (PDF e imagem), **saldo acumulado entre os meses**, **efeito vidro**, **boas-vindas** e **backup automático** criptografado (Chrome e Edge no computador).
- Plurais corretos, sinal de menos tipográfico, ícones por conceito e cores próprias para metas (âmbar) e cartão (lilás). Cartão de Crédito e Limite Especial deixam de ser categorias; Empréstimo vira Dívidas.
- **Backup:** agora preserva `goalId` (reservas para meta) e `shared` (despesas compartilhadas) do Android; antes, exportar pelo Finan+ web e restaurar no celular perdia esses dados.

## Detalhes — Paridade com o Android 1.7 a 1.9 (interface)

As regras já tinham vindo do Android (núcleo em `core.js`, `shared.js`, `report.js`, `pdf.js`, `calendar.js`); agora a interface.

### Para quem usa

- **Reserva para meta:** em Meu dinheiro › Metas › Editar, "Guardar ou retirar agora" com **Tirar da conta** (ligado por padrão) e a conta; ao retirar, **Devolver para a conta**. O lançamento "Meta › nome" sai do saldo, mas não é despesa. Excluir a meta devolve à conta o que saiu dela ("Meta excluída › nome"), com Desfazer.
- **Lançamentos:** reservas aparecem como "Guardado na meta", sem "−", na cor das metas (âmbar de cada tema), fora do total do dia, com a linha "R$ X em metas" (retirada: "+" em verde e "R$ X retirados de metas"). Tocar abre uma folha só de leitura com **Abrir a meta** e **Excluir lançamento**. O calendário segue a mesma regra e ganhou "Meta" na legenda.
- **Resumo:** "Guardado em metas" abaixo do resultado; no fluxo do dinheiro, "Para onde foi › Metas" e "De onde veio › Retirado de metas".
- **Despesas compartilhadas:** em Meu dinheiro, no botão + e no menu ⋯. Histórico com busca, situação, período e participante; formulário com divisão igual ou pelo valor de cada um, quem pagou e observação; detalhe com Registrar pagamento, Quitar, pagamentos (com exclusão), **Comprovante em PDF** e **Compartilhar como imagem** (o "Compartilhar" do aparelho quando existe; senão, o arquivo é baixado). "Eu"/"Você" viram "você" e "Sua parte". No navegador não dá para anexar o comprovante (fica no Android).
- **Ajustes › Cálculo do saldo › Acumular saldo entre os meses** (desligada por padrão; só neste aparelho): saldo e previsto de Lançamentos ao fim do período, "Saldo acumulado" no Resumo e cartões e coluna "Acumulado" no PDF. Com filtro, o saldo volta a ser só o do período.
- **Ajustes › Aparência › Efeito vidro** (desligado por padrão; só neste aparelho): cartões translúcidos sobre brilhos suaves, em todos os temas.
- **Boas-vindas:** 4 páginas na primeira abertura sem lançamentos (Pular, Continuar, Começar, Já tenho um backup); dá para rever em Ajustes › Sobre › Ver apresentação.
- **Backup automático** (Ajustes › Dados), no Chrome, Edge e outros Chromium do computador: uma cópia criptografada com senha por dia numa pasta escolhida, no formato do Android (`finan-plus-auto-AAAA-MM-DD.json`), guardando as últimas 7 a 60. Feita quando o Finan+ está aberto. **Restaurar** abre essas cópias (e as do Android) pedindo a senha.
- Categorias antigas ("Cartão de Crédito", "Limite Especial", "Empréstimo") são migradas ao abrir, como no Android.

### Ajustes do aparelho (fora do backup)

`accumulateBalance`, `glass`, `welcomeSeen` e `autoBackup` (`{ enabled, keep, folder, lastAt, lastFile, lastError, lastDay }`) em `finanplus_device`. A pasta e a senha do backup automático ficam no IndexedDB (`autobackup`), a senha cifrada com a chave não extraível dos dados; "Apagar tudo" apaga as duas.

## 1.4.0 — Mesmo visual e regras do Android 1.6.0 (17/10/2026)

Traz para o Finan+ web tudo o que entrou no app Android 1.6.0, com o layout de computador adaptado. Também é a cópia que o celular serve no **acesso pela rede**.

### Para quem usa

- **Navegação:** Início, Lançamentos, **Meu dinheiro** (nova), **Resumo** (antes Relatórios), Assistente (computador) e Ajustes. No celular, a barra tem 5 abas e o botão **+** virou um botão redondo no canto, só em Início e Lançamentos, que abre **Despesa**, **Receita** ou **Nova recorrência**. Atalhos: 1 a 6.
- **Meu dinheiro:** contas e cartões (com "Pagar fatura"), limites, metas, simulador e categorias (minimizadas por padrão), que saíram de Ajustes e do Início.
- **Início:** saldo previsto com a data e o que considera, "Falta receber" / "Falta pagar" e os **próximos 3 vencimentos**.
- **Formulário:** valor em destaque; categoria, data e descrição (agora **opcional**: em branco, vale o nome da categoria) logo abaixo; conta, situação, parcelas e repetição em **Mais opções**.
- **Pendente ou realizado:** lançamento novo só vem como pago/recebido se a data for hoje. Ao confirmar um pendente, a data vira a do dia e a **data prevista** fica guardada ("previsto 10/10"); voltar a pendente restaura a data. Confirmar pede confirmação e mostra **Desfazer**.
- **Lista:** situação por escrito (Paga, A pagar, Vencida · a pagar, No cartão, Prevista · recorrência); lista vazia com atalhos Despesa/Receita.
- **Resumo:** resultado do período e **fluxo do dinheiro**.
- **Ajustes** em grupos; fundo pontilhado discreto; vermelho dos temas Gruvbox com mais contraste.

### Dados

- **Data prevista no backup** (`scheduledDate`), a mesma do Android 1.6.0. Antes o Finan+ web descartava esse campo, e uma alteração feita pelo acesso pela rede apagava as datas previstas do celular.
- **Valores exatos:** o backup converte o texto do número direto em centavos (1,005 vira R$ 1,01, como no Android), sem multiplicar ponto flutuante.
- **Teto de segurança** para a soma dos valores e **limites de tamanho** para backups de fora (50.000 lançamentos, 100 contas, 100 cartões, 1.000 recorrências, 1.000 metas, 500 categorias por tipo). O próprio Finan+ não deixa criar além disso; os dados que já estão no navegador (ou no celular, no acesso pela rede) sempre abrem.
- Testes novos em `tests/release160.test.mjs`.

## Próxima versão — ajustes (13/10/2026)

- **Botões do mesmo tamanho:** o botão secundário (claro) ficava mais baixo que o principal quando os dois estavam lado a lado (ex.: "Ler outra" e "Salvar como conta a pagar", "Despesa" e "Receita" no topo). A classe `.soft` das caixas de texto dava uma margem vertical também ao botão; agora `.btn.soft` e os botões de `.sheetActions` não têm margem e ocupam a mesma altura. Só `style.css` mudou.
- **Ler fatura ou boleto, ajustes na tela de conferência:** quando o valor e o vencimento vêm do mesmo código do boleto, o trecho aparece uma vez só ("Valor e vencimento do código do boleto"); a categoria começa em **Outros** (ou Moradia para conta de consumo, ou a sugerida pelo assistente) em vez de Alimentação; na fatura de cartão sem nenhuma compra lançada, o aviso diz "Nenhuma compra deste cartão lançada nesta fatura no Finan+" em vez de "Faltam R$ X em compras".

## Ler fatura ou boleto (13/10/2026, ainda não publicado)

Novo: o Finan+ lê o **valor** e o **vencimento** de uma fatura em PDF, de uma **linha digitável de boleto** ou de um **Pix copia e cola**, e preenche o lançamento para você conferir. Tudo no navegador, sem internet. Detalhes em [FATURAS.md](docs/recursos/FATURAS.md). O mesmo foi feito no app Android e no Linux.

- **Onde:** Novo lançamento (despesa) › **Ler fatura ou boleto**, e no cartão › **Ler a fatura deste cartão (PDF)**.
- **Boleto e Pix:** a linha digitável (bancário, 47 números, e arrecadação, 48) e o Pix copia e cola têm os dígitos verificadores e o CRC conferidos; o valor e o vencimento saem do próprio código. O fator de vencimento considera a virada de 22/02/2025.
- **Texto da fatura:** rótulos como "Total desta fatura" e "Vencimento", ignorando pagamento mínimo, limite, fatura anterior e próximo vencimento. Embaixo de cada valor aparece o trecho de onde ele saiu.
- **PDF com senha:** o app pede a senha e abre o arquivo só na memória; nunca tenta adivinhar. PDF com proteção só contra cópia abre sem senha. A senha pode ser **lembrada por cartão** (desligado por padrão), cifrada com a chave dos dados num registro à parte do IndexedDB, fora do backup; dá para esquecer no cartão, e "Apagar tudo" apaga junto.
- **Boleto ou conta** vira despesa pendente no vencimento (ou já paga). **Fatura de cartão** é comparada com a fatura calculada pelo Finan+ e a diferença pode ser lançada no cartão.
- **PDF.js** da Mozilla (Apache 2.0) embutido em `js/vendor/pdfjs.js` (1,7 MB), carregado só quando o recurso é usado e guardado pelo service worker para funcionar offline. Roda na própria página, então também funciona abrindo da pasta (`file://`). A página continua sem `eval` (`isEvalSupported: false`).
- PDF só imagem (escaneado) mostra o aviso "PDF sem texto": a leitura de imagens (OCR) fica para uma próxima etapa.

| Arquivo | Mudança |
|---|---|
| `js/bill.js` | Novo: boleto, Pix, leitura do texto e comparação com a fatura do cartão |
| `js/billpdf.js` | Novo: abre o PDF com o PDF.js (com senha) e junta o texto em linhas |
| `js/billsheet.js` | Novo: a tela "Ler fatura ou boleto" |
| `js/editors.js` | Atalho no novo lançamento; no cartão, "Ler a fatura deste cartão" e "Esquecer senha" |
| `js/store.js` | Senhas lembradas cifradas (`billpw`), apagadas em "Começar do zero" e "Apagar tudo" |
| `js/vendor/pdfjs.js`, `tools/vendor-pdfjs.mjs`, `third_party/pdfjs/` | PDF.js 5.7.284 embutido e como gerá-lo (`npm run vendor:pdfjs`) |
| `sw.js` | Guarda o PDF.js para uso offline |
| `style.css` | Estilos da tela (no fim do arquivo) |
| `tests/bill.test.mjs`, `tests/fixtures/faturas/` | 19 testes, incluindo PDFs de exemplo com e sem senha (fatura fictícia) |

## Temas Gruvbox e Gruvbox OLED no lugar do Material You (12/10/2026)

- **Novos temas:** **Gruvbox** (fundo `#282828`, cartões `#32302f`, texto creme `#ebdbb2`, destaque azul `#83a598`, verde `#b8bb26`, vermelho `#fb4934`) e **Gruvbox OLED** (as mesmas cores sobre preto puro, com cartões quase pretos e borda fina).
- **Material You removido.** Quem usava (`materialBlue`), ou restaura um backup antigo com ele, passa para **Claro** em vez de cair em "Sistema".
- No acesso pela rede, as cores dinâmicas vindas do celular (`applyPalette`) só serviam ao Material You e foram removidas.
- Ordem no seletor: Sistema, Claro, Gruvbox, OLED Cinza, Gruvbox OLED, Tokyo Night, Nord. Igual ao app Android.

## Novo visual da tela Início (12/10/2026)

Só aparência: os dados, os cálculos e as ações da tela são os mesmos.

- Segunda etapa (12/10/2026), a partir do novo conceito (igual ao app Android):
  - **Ondas** ao lado do saldo atual (SVG decorativo: suave, sem ponto, eixo ou valor, escondido do leitor de tela).
  - **Saldo previsto no fim do mês** continua, agora com a comparação com o fim do mês anterior ("+R$ X vs. fim de setembro", verde ou vermelho). Sem lançamentos antes do mês atual, mostra "1º mês · sem comparação".
  - Abaixo da faixa do previsto, a conta que leva a ele ("Hoje R$ X + R$ Y a receber − R$ Z a pagar"), só quando a soma bate exatamente com o previsto. A comparação e a conta somem com "Ocultar valores".
  - **Receitas** e **Despesas do mês**: setas para cima e para baixo, iguais às de Relatórios; os cartões ganharam a seta › e abrem Lançamentos ao toque.
  - **Botão +**: a barra inferior tem cinco colunas iguais e o + fica centralizado na do meio.

- **Saldo atual** em destaque, com o ícone de carteira; o **saldo previsto no fim do mês** virou uma faixa logo abaixo, com ícone de gráfico.
- **Receitas** e **Despesas do mês** saíram do cartão do saldo e viraram dois cartões próprios, em verde e vermelho claros. Quando há algo pendente, mostram "a receber/a pagar" e uma barra com quanto do total do mês já entrou ou saiu ("X% recebido", "X% pago"); a porcentagem some com "Ocultar valores" e a barra fica desfocada.
- **Assistente**: título maior e cada frase numa faixa com ícone; tocar na faixa abre o assistente (o mesmo que o link "Abrir assistente").
- **Contas e cartões**: o botão "Gerenciar" ganhou o ícone de engrenagem.
- **Comece por aqui**: quando os dois atalhos aparecem, ficam lado a lado em cartões; com um só, a linha de antes. O atalho de limite usa o ícone `track_changes`.
- **Botão +** da barra inferior: redondo e centralizado na barra (igual ao Android).
- Ícones novos (Material Symbols Rounded, peso 300): `south-west`, `north-east` e `track-changes` em `js/icons.js`.
- Arquivos: `js/screens.js` (tela Início), `style.css` (estilos novos no fim do arquivo e o `.fab`), `js/icons.js`, `js/app.bundle.js` (gerado com `npm run build`).

## Ícone novo: F+ (10/10/2026)

- O ícone do Finan+ passou a ser o monograma **F+**: o F em azul (`#4269d8`) com o "+" num círculo, sobre o fundo claro do app (`#eef4ff`, com os brilhos azul e rosa). É o mesmo ícone do app Android e do Finan+ para Linux.
- Trocados todos os arquivos de `icons/`: `icon-192`/`icon-512` (instalação e barra lateral), as versões **maskable** (o símbolo fica dentro da zona segura, então nada é cortado no Android), `apple-touch-icon` (iPhone e iPad, sem transparência), `favicon-32` (aba do navegador) e `badge-96` (silhueta branca do F+ nas notificações).
- Nenhum código mudou: os nomes dos arquivos são os mesmos. O service worker já ganha uma versão nova a cada publicação, então quem tem o app instalado recebe o ícone novo na próxima atualização. Alguns sistemas só trocam o ícone da tela inicial depois de um tempo ou ao reinstalar o atalho.
- Fontes em vetor (com e sem sombra, só o símbolo e uma cor) em [`docs/icone/`](docs/icone/).

## Correção — botões das janelas de confirmação (10/10/2026)

- Nas janelas de confirmação (ex.: **Excluir lançamento**), o botão da ação (como "Excluir") aparecia mais alto que o "Cancelar". Agora os dois têm sempre a mesma altura e largura. Só `style.css` mudou (`.appDialogActions`).

## 1.3.1 — Recorrências aparecem nos próximos meses (10/10/2026)

**Problema (relatado pelo autor):** a receita fixa "Adiantamento Quinzenal" (todo dia 15) não aparecia em novembro e dezembro no calendário, enquanto uma despesa parcelada aparecia. Causa: toda recorrência (receita ou despesa) só vira lançamento quando o mês chega; as parcelas são criadas de uma vez, por isso pareciam "fixar".

**Agora:** nos meses que ainda não chegaram, as recorrências ativas aparecem como **Previsto** no calendário, na Lista (quando o período chega lá), nas pendências do mês e no saldo previsto ao fim do dia. Clicar num previsto abre a recorrência; mudar ou pausar a recorrência muda os previstos na hora. **Nada é gravado**: o lançamento real continua sendo criado quando o mês chega. Mês atual, Relatórios, PDF e backup não mudam. Mesma regra do app Android 1.4.1. Detalhes em [RECORRENCIAS.md](docs/recursos/RECORRENCIAS.md).

| Arquivo | Mudança |
|---|---|
| `js/core.js` | `Projection.between`, `isProjected`; `futureBalance` conta os previstos; previsto não alterna pago |
| `js/calendar.js` | Calendário e pendências do mês contam os previstos |
| `js/screens.js`, `js/app.js` | Lista inclui os previstos; linha "Previsto · recorrência" abre a recorrência (também pelo teclado) |
| `tests/projection.test.mjs` (novo) | 4 testes (105 no total) |

## 1.3.0 — Simulador "E se…?" e Relatórios renovados (09/10/2026)

Mesmas mudanças do app Android 1.4.0, sem mexer em nenhum tema (tudo usa as cores do tema escolhido). Detalhes e contas em [SIMULADOR.md](docs/recursos/SIMULADOR.md).

- **E se…?** (em Relatórios): quatro perguntas — economizar por mês, quanto tempo para comprar algo, mudança na renda e antecipar uma dívida parcelada. Parte da média dos 3 meses completos anteriores (só realizados), que dá para ajustar. **Nada é gravado.** "Transformar em meta" abre o formulário de meta já preenchido.
- **Relatórios:** mesmo ‹ mês › da aba Lançamentos, botão **PDF** no título, Receitas e Despesas realizadas com comparação justa (mês atual contra os mesmos dias do mês anterior; outro mês contra o anterior inteiro; período livre contra o mesmo tamanho logo antes), cartão "Nada realizado… ainda" com o que falta receber e pagar e o link **Ver no calendário**, e texto no lugar do gráfico de evolução vazio. Saíram o cartão "Este mês × mês anterior" e o cartão grande de exportar PDF.

| Arquivo | Mudança |
|---|---|
| `js/simulator.js` (novo) | Contas do simulador e `PeriodCompare` |
| `js/simsheet.js` (novo) | Folha "E se…?" |
| `js/screens.js` | `reportsView` renovada |
| `js/editors.js` | `goalEditor(id, pre)` aceita valores iniciais; novidades da 1.3.0 |
| `js/app.js` | Ações `simulator` e `reports-calendar` |
| `style.css` | Estilos novos, só com as variáveis do tema |
| `tests/simulator.test.mjs` (novo) | 5 testes (101 no total) |

## 1.2.1 — Correção das dicas de ritmo do assistente (08/10/2026)

**Problema (relatado pelo autor):** no dia 8, com R$ 500 de receita e uma única despesa de R$ 200, o assistente avisou "Despesas podem passar das receitas" com R$ 775 previstos. A conta multiplicava aquela compra pelos dias do mês (R$ 200 ÷ 8 × 31), como se ela se repetisse todo dia. O mesmo valia para "Ritmo do limite". A regra vinha da 1.1.0 e era igual no Android e no Linux; as três versões foram corrigidas juntas.

**Regra nova** (`Insights.project` em `js/assist.js`; detalhes em [ASSISTENTE.md](docs/recursos/ASSISTENTE.md)):
- **Mínimo de dados:** a projeção só é feita com pelo menos **5 despesas variáveis pagas no mês** ("Ritmo do mês") ou **3 na categoria** ("Ritmo do limite"). Com menos, não há ritmo para projetar e a dica não aparece.
- **Gasto pontual:** uma despesa que sozinha passa de **metade** do gasto variável conta uma vez, sem ser multiplicada pelos dias.
- O "Por quê?" mostra o gasto pontual separado e explica o mínimo de despesas.

Testes: os dois testes antigos de ritmo usavam uma ou duas despesas (justamente o padrão do problema) e passaram a usar dados suficientes; um teste novo cobre o caso relatado e o gasto pontual. 96 no total. Versão 1.2.1.

## 1.2.0 — Calendário, gestos, Início e Lista enxutos (08/10/2026)

> **Publicada** no GitHub Pages em 08/10/2026 (PR #4). Mesmas mudanças do Finan+ Android 1.3.0 (PR #4 do `finan_plus_android`, ainda não publicado), com as mesmas regras e os mesmos testes.

**Calendário de lançamentos** (Lançamentos › Calendário; detalhes em [CALENDARIO.md](docs/recursos/CALENDARIO.md)):
- O mês em grade (semana começando no domingo), com o saldo de cada dia abreviado ("+5,2 mil", "−120"), pontinhos de receita (verde), despesa (vermelho) e cartão (roxo) e alerta nos dias com conta atrasada ou fatura vencida. Hoje tem contorno; o dia escolhido fica preenchido.
- Faturas em aberto no dia do vencimento (tocar abre "Pagar fatura"). Compras no cartão aparecem no dia, mas só contam no saldo pela fatura.
- Totais do mês (Entradas, Saídas, Resultado) e, no dia escolhido: lançamentos, saldo do dia, **saldo previsto ao fim do dia** (de hoje em diante) e botões **Receita** e **Despesa** já com a data.
- **Tocar de novo** no dia escolhido, ou **tocar e segurar** qualquer dia, abre o lançamento novo com a data; numa data futura, ele começa pendente.
- Setas, deslizar o dedo sobre o calendário (celular) e "Voltar para hoje" trocam de mês. No computador, calendário à esquerda e o dia à direita.
- "Ocultar valores": ficam só os pontinhos. Leitor de tela: cada dia é lido como frase ("6 de outubro, terça-feira, 1 lançamento, saldo do dia menos R$ 119,90, em atraso").

**Trocar de aba deslizando (celular):** deslizar para o lado passa para a aba vizinha (Início › Lançamentos › Relatórios › Ajustes). Os botões da barra continuam. Fica de fora sobre o calendário (troca de mês), em campos de texto, na fileira de contas e com uma janela aberta.

**Início mais enxuto:**
- Celular: o topo mostra o nome, a data ("Quinta, 8 de outubro"), o selo "Privado" e o botão de ocultar valores; saiu o botão do assistente (ele abre pelo cartão do Início).
- Embaixo de Receitas e Despesas do mês: "a receber" e "a pagar" (inclui faturas que vencem no mês). A barra de uso das receitas só aparece quando já entrou receita.
- Saíram os botões Receita, Despesa e Meta (o + da barra e os botões do topo no computador fazem o mesmo).
- Assistente compacto: as 2 frases mais úteis (regra em [ASSISTENTE.md](docs/recursos/ASSISTENTE.md)), a dica principal e um link só.
- Seções com um título só; uma conta só ocupa a linha inteira; Limites e Metas só aparecem quando existem, e antes disso o cartão **"Comece por aqui"** tem os atalhos.
- O cartão "Vencimentos (30 dias)", que só existe na versão web, continua.

**Lançamentos › Lista mais enxuta:** ‹ mês › com o botão **Período e filtros** (datas livres, atalhos e "Realizados"); filtros de um toque (Todos, Receitas, Despesas, Pendentes); resumo do período num cartão só, com o que está pendente; lançamentos agrupados por dia com o saldo do dia (a data não se repete em cada linha); saiu a comparação receitas × despesas (está em Relatórios).

| Arquivo | Mudança |
|---|---|
| `js/calendar.js` (novo) | Regras do calendário e do período (tradução de `MonthCalendar.kt` e `Period.kt`) |
| `js/calendarview.js` (novo) | Tela do calendário |
| `js/assist.js` | `report().highlights`: as 2 frases do Início |
| `js/screens.js` | Início e Lista enxutos, chave Lista/Calendário, cabeçalho do celular |
| `js/editors.js` | `txEditor(kind, id, date)`; folha "Período e filtros"; novidades |
| `js/app.js` | Ações novas, tocar e segurar, deslizar (abas e meses), virada do dia |
| `js/ctx.js`, `package.json` | Versão 1.2.0; estado do calendário e da visão |
| `js/icons.js` | `chevron-left` e `view-list` (Material Symbols, Apache 2.0) |
| `style.css` | Estilos do calendário, da Lista e do Início |
| `tests/calendar.test.mjs` (novo), `tests/assist.test.mjs` | 10 testes novos: 95 no total |

Como foi verificado: os 95 testes passaram; o app foi aberto no Chromium (celular 412 px e computador 1440 px) com os dados de demonstração e com dados como os do autor: Início, Lista, filtros, Período e filtros, calendário, editor com a data do dia, "Ocultar valores", deslizar entre abas e meses e tocar e segurar um dia, sem erros no console.

## Modo remoto — para o "Acesso pela rede" do Finan+ Android 1.2.0 (07/10/2026)

- **Modo normal sem mudanças:** aberto pelo GitHub Pages, instalado ou pela pasta, o Finan+ web continua
  lendo e gravando os dados do navegador, criptografados, como antes.
- **Modo remoto** (`js/remote.js`): quando a página vem do celular (Finan+ Android › Acesso pela rede), os
  dados ficam no celular; nada financeiro é gravado no navegador; cada gravação leva a versão lida (conflito
  → aviso, sem sobrescrever); respostas do celular são validadas; sem service worker. Detalhes em `MODO-REMOTO.md`.
- 8 testes novos: 85 no total.

## 1.1.2 — correções da auditoria do app Android (06/10/2026)

A auditoria do Finan+ Android encontrou três erros nas regras financeiras que as três versões compartilham. Esta versão aplica as mesmas correções do Android 1.1.1 e do Linux 1.1.7, para os resultados continuarem iguais.

- **Recorrência reativada:** ao reativar uma recorrência pausada, os meses em que ela ficou parada não geram mais lançamentos de uma vez (reativar em outubro uma recorrência pausada em março criava 7 pendentes). Ela retoma a partir do mês atual (`Ops.resumedLast`). Uma recorrência que já estava ativa continua recuperando os meses atrasados, como antes.
- **Pagamento de fatura:** a regra `Ops.canTogglePaid` impede alternar pago/pendente em compra no cartão e em pagamento de fatura (desmarcar o pagamento descontava o mesmo valor duas vezes). A tela já não mostrava o botão nesses casos; agora o núcleo também garante.
- **Backup com valores gigantes ou booleanos:** valores acima de R$ 9.999.999.999.999,99 (o limite da digitação) e `true`/`false` em campos de dinheiro são recusados e o item é descartado na revisão; antes, somas perdiam precisão e o saldo podia trocar de sinal.
- 3 testes novos: 77 no total.

## 1.1.1 — links para o código e a versão Linux (06/10/2026)

- **Ajustes › Sobre › Código-fonte e outras versões:** três links que abrem em nova aba — o repositório desta versão web (`github.com/finanplus-web/finan_plus`), o download da versão Linux (página da Release mais recente, com o `.deb`) e o repositório da versão Linux (`github.com/finanplus-web/finan_plus_linux`). Os links usam `rel="noopener noreferrer"`: a página aberta não recebe o endereço de origem nem acesso a esta aba.
- Ícones novos (Material Symbols Rounded, peso 300, 24 px, Apache 2.0): `code`, `computer`, `open-in-new`.
- Relatório em PDF: o passo da escala do gráfico nunca é zero (com totais de poucos centavos, a geração travava).

## 1.1.0 — Finan+ web (04/10/2026)

> **GitHub Pages (04/10/2026):** publicação automática pronta: `.github/workflows/pages.yml` gera o bundle, roda os testes e publica a cada envio para `main`; `tools/site.mjs` monta só os arquivos do site e carimba a versão do service worker com o commit; `.gitignore`; `npm run preview`. Testado num endereço com subpasta, como o do GitHub Pages, inclusive offline.

> **Correção (04/10/2026):** aberto direto da pasta (`index.html` com endereço `file://`), o app ficava em branco, porque os navegadores bloqueiam módulos JavaScript nesse modo. Agora o `index.html` carrega `js/app.bundle.js` (os mesmos módulos juntados num arquivo comum por `npm run build`), e o dicionário e as licenças vão embutidos. Testado no Chromium por `file://` (com criptografia) e por `http://`. Se um navegador não oferecer IndexedDB para arquivos locais, o app guarda sem criptografia e avisa.

O antigo "Minhas Finanças" (PWA 0.5.0) passa a se chamar **Finan+** e recebe **todas as funções e correções do app Android 1.1.0**, mais um **layout próprio para computador e notebook**. Os dados salvos no navegador são migrados sozinhos na primeira abertura. A lista completa está em [FUNCIONALIDADES.md](docs/recursos/FUNCIONALIDADES.md).

### O que foi feito

| Parte | Arquivos | O que é |
|---|---|---|
| Núcleo | `js/core.js` | Tradução do núcleo Kotlin: datas, modelo, dinheiro em centavos, faturas, saldos, recorrências, parcelas, metas, lembretes, CSV, validações com as mesmas mensagens e backup JSON versão 5 |
| Assistente | `js/assist.js`, `assistente/dicionario.txt` | Texto, dicionário aberto, categorizador (Naive Bayes), resumo do mês, 7 dicas e perguntas rápidas, com as mesmas regras e limites |
| Relatório | `js/report.js` | Números do relatório (período anterior, categorias, meses, maiores despesas, atalhos de período) |
| PDF | `js/pdf.js`, `js/pdf-metrics.js` | Gerador de PDF próprio, sem bibliotecas, com o mesmo layout do app Android (A4, rosca, gráficos, tabelas, "Página n de N") |
| Armazenamento | `js/store.js` | AES-256-GCM com chave não extraível no IndexedDB, versão anterior guardada, migração do `mf_v2`, tela de problema, PIN com PBKDF2 e espera crescente, configurações do aparelho à parte |
| Interface | `index.html`, `style.css`, `js/app.js`, `js/screens.js`, `js/editors.js`, `js/ui.js`, `js/ctx.js` | Telas, editores, bloqueio, navegação, layout de celular e de computador, atalhos, temas, avisos e virada do dia |
| Ícones | `js/icons.js`, `icons/` | 76 Material Symbols Rounded (Apache 2.0) embutidos como SVG; ícone do app Finan+ (o mesmo do Android) |
| Offline | `sw.js`, `manifest.webmanifest` | Cache de todos os arquivos, nome Finan+, ícones "maskable", atalhos no ícone, toque no aviso abre os lançamentos |
| Testes | `tests/*.test.mjs` | 74 testes com `node --test`: os 60 do app Android, 2 extras (migração do formato antigo e cópia do estado), 3 de PDF e 9 de armazenamento/PIN |
| Ferramentas | `tools/demo-data.js` | Dados fictícios para capturas de tela |

### Novidades em relação ao Finan+ web 0.5.0

- Nome e ícone **Finan+**.
- **Layout para computador**: barra lateral com saldo, barra superior, Início em 3 colunas, Lançamentos com filtros fixos ao lado da lista, Relatórios/Assistente/Ajustes em 2 colunas, janelas centrais e atalhos de teclado.
- **Data completa no Início** ("04 de Outubro de 2026"), atualizada sozinha.
- **Assistente** no aparelho (sugestão de categoria, resumo, dicas, perguntas).
- **Relatório em PDF** com escolha de período.
- **Vencimentos dos próximos 30 dias** e **avisos de vencimento** (notificações do navegador).
- **Ajustes em cartões que abrem e fecham com + / −**.
- **Somente ícones Material Symbols** (os símbolos de texto ⌂ ⇄ ◎ ⚙ ＋ foram substituídos).
- Parcelas com "valor total" ou "valor de cada parcela"; ao excluir uma parcela, pergunta se exclui as seguintes.
- Recorrências recuperam os meses em que o app ficou fechado, nunca antes da data de início, e ajustam o dia 31.
- Categorias podem ser renomeadas (leva junto lançamentos, recorrências e limites) e são protegidas contra exclusão quando usadas por recorrência.
- Pagamento de fatura não conta mais como despesa; compras no cartão contam na data da compra; o limite usado inclui parcelas futuras.
- Saldo previsto inclui as faturas que vencem até o fim do mês.
- Busca sem diferenciar acento; filtros por tipo e situação; "Mostrar mais".

### Correções trazidas do app Android

- Dinheiro calculado em **centavos inteiros** (antes, valores com ponto flutuante podiam somar R$ 0,01 a mais ou a menos).
- Parcelas: a diferença de centavos vai para a 1ª parcela (antes, a soma das parcelas podia não bater com o total).
- Fatura: compra no dia do fechamento fica na fatura do mês; vencimento antes do fechamento cai no mês seguinte.
- Backup: validação completa (ids, datas impossíveis como 31/02, referências a contas e cartões inexistentes, aninhamento e tamanho); itens inválidos são contados e mostrados antes de substituir.
- CSV com BOM (acentos certos no Excel), separador `;` e proteção contra fórmulas.
- O PIN deixou de ficar dentro dos dados e do backup.
- Datas e valores formatados sem depender do idioma do navegador.

### Segurança

- Dados criptografados (antes ficavam em texto aberto no localStorage).
- PIN com PBKDF2 (210.000 iterações, sal aleatório) no lugar de SHA-256 sem sal; o PIN antigo é aceito uma vez e convertido.
- Espera crescente após 5 erros de PIN.
- Política de segurança de conteúdo (CSP) sem scripts externos nem conexões para outros sites; todo texto do usuário é escapado antes de ir para a tela.

### Verificação

- `npm test`: 74 testes, todos passando (Node 22).
- Teste de ponta a ponta no Chromium (Playwright): migração do `mf_v2` com PIN antigo, desbloqueio, espera após erros, lançamento parcelado com sugestão de categoria, exclusão das parcelas seguintes, busca sem acento, ocultar valores, cartões dos Ajustes, tema, PDF, CSV, backup e restauração, dados cifrados no IndexedDB, recarregar com PIN, pergunta ao assistente, atalhos, uso offline e tela de problema. Sem erros no console.
- Uma revisão de código independente encontrou 10 problemas, todos corrigidos e conferidos com testes no navegador:
  - uma segunda aba aberta podia desfazer a troca de PIN ou zerar a espera após erros (agora as configurações são relidas antes de cada gravação, e a outra aba bloqueia quando o PIN muda);
  - "Restaurar" iniciado antes do bloqueio podia abrir a confirmação por cima da tela do PIN (agora nenhuma janela abre com o app bloqueado);
  - editar o limite de uma categoria que não estava na lista apagava esse limite e sobrescrevia outro;
  - datas impossíveis digitadas no campo (ano com 5 dígitos) eram aceitas e sumiam ao reabrir (agora são recusadas com "Informe uma data válida.", e itens ignorados ao abrir são informados);
  - duas abas gravando quase juntas podiam perder uma alteração (agora a gravação confere a versão e avisa);
  - falha ao abrir o IndexedDB mostrava um app vazio sem criptografia (agora mostra a tela de problema);
  - depois da tela de problema faltavam a virada do dia, o bloqueio automático e os avisos;
  - duas abas abrindo juntas na primeira vez podiam criar duas chaves;
  - clicar fora de uma janela de edição fechava e perdia o que foi digitado;
  - alguns atalhos com Ctrl são do navegador numa aba comum (agora há teclas simples: N, R, M, /, K, H, 1–5, ?).
- Capturas de tela em `docs/` (celular e computador).
