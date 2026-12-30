# Antecipar parcelas do cartão

Quem antecipa parcelas no app do banco (Nubank, Itaú e outros) precisa registrar isso no Finan+ sem apagar e relançar a compra.

## Como funciona no banco

- As parcelas antecipadas são sempre as **últimas**, então o parcelamento acaba antes.
- As parcelas antecipadas e o desconto entram na **fatura aberta**.
- O desconto depende da taxa do banco e de quanto falta para cada parcela vencer. O app do banco mostra o valor, e o Finan+ só pede esse número, sem tentar calcular.

## No Finan+

Abra uma parcela da compra no cartão (Lançamentos › toque na parcela). Se a compra tiver parcelas em faturas futuras, aparece **Antecipar parcelas**:

- **Parcelas a antecipar:** de 1 até todas as que ainda estão em faturas futuras. As escolhidas são as últimas.
- **Desconto recebido (R$):** opcional. É o valor que o app do banco mostrou.
- **Pagar agora com o saldo da conta:** desligado na primeira vez, e depois o Finan+ lembra a última escolha em cada cartão. Os bancos fazem diferente: no Itaú, no Inter e no Banco do Brasil o valor antecipado vai para a fatura atual; no Nubank ele sai da conta na hora. Ligado, o valor (parcelas menos desconto) sai hoje da conta escolhida, como um pagamento da fatura aberta ("Antecipação · Notebook"), e o limite do cartão volta na hora. Desligado, o valor fica na fatura aberta e sai da conta quando você pagar a fatura, como os outros gastos do cartão.
- O resumo mostra o valor: as parcelas menos o desconto.

Ao confirmar:

- As parcelas escolhidas passam para a data de hoje, entram na fatura aberta e ficam marcadas como antecipadas ("Antecipada · Notebook (10/10)"), com a mesma categoria e o mesmo grupo da compra.
- O desconto vira um **estorno** no mesmo cartão e na mesma categoria, com a descrição "Desconto da antecipação · Notebook". Ele abate a fatura, o limite usado e o gasto da categoria.
- O simulador "E se…?" e a lista de dívidas passam a contar só as parcelas que sobraram.

Logo depois de confirmar, **Desfazer** volta tudo. Mais tarde, exclua o pagamento e o estorno do desconto e edite a data das parcelas antecipadas.

Código: `Ops.futureParcels` e `Ops.anticipateParcels` (`js/core.js`), folha em `js/anticipatesheet.js`, testes em `tests/paridade-metas-contas.test.mjs`.
