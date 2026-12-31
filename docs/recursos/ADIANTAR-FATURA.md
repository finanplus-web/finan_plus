# Adiantar fatura

Dá para pagar qualquer fatura em aberto do cartão, inclusive a dos próximos meses. O valor sai da conta, o limite volta na hora e o fechamento continua no mesmo dia. Se você não comprar mais nada naquela fatura, ela chega zerada.

Antes, todo pagamento abatia a fatura mais antiga em aberto. Quem pagava fevereiro adiantado e depois fazia uma compra em janeiro via o pagamento ir para janeiro e fevereiro reabrir. Agora o pagamento fica na fatura escolhida.

## Como pagar

Toque em **Pagar fatura**, ou abra o cartão, vá até a fatura com as setas e toque em **Adiantar**.

- **Qual fatura?** aparece quando há mais de uma em aberto. A que vence primeiro já vem marcada; se você abriu por uma fatura específica, é ela que vem marcada.
- **Quanto vai pagar?** **Valor integral** usa o que está em aberto. **Outro valor** deixa digitar: o que faltar continua na mesma fatura, com o mesmo vencimento.
- Antes de confirmar, a folha mostra quanto sai da conta, o limite que fica disponível e quanto sobra na fatura.
- Se uma fatura anterior continuar em aberto, aparece um aviso com o valor e o vencimento dela.

No detalhe do cartão, a fatura mostra **Fatura paga** ou quanto ainda falta.

## Trocar a fatura de um pagamento

Abra o pagamento em Lançamentos. **Fatura paga** mostra as faturas do cartão e **Automática**, que abate a mais antiga em aberto. Os pagamentos feitos antes desta mudança estão como Automática e dão o mesmo resultado de sempre.

## A conta

1. Cada pagamento com fatura escolhida abate primeiro dela, até o total da fatura.
2. O que passar do total e os pagamentos em Automática abatem da mais antiga para a mais nova.
3. Limite usado, saldo da conta e soma do que está em aberto não dependem da escolha.

Uma compra nova que entra numa fatura já adiantada deixa em aberto só o valor dela. **Pagar agora com o saldo da conta**, em [Antecipar parcelas](ANTECIPAR.md), paga a fatura aberta, onde as parcelas entraram.

## Backup

A escolha vai no backup e no Acesso pela rede no campo `"invoice": "2027-02"` do pagamento, o mesmo das compras ([FATURA-DA-COMPRA.md](FATURA-DA-COMPRA.md)). Sem ele, o pagamento é automático, então backups antigos continuam iguais.

O app Android tem a mesma função. Uma versão que ainda não conhece a escolha, como a do Linux, abre o backup normalmente, mas perde a fatura escolhida ao salvar de novo. No Acesso pela rede, esta versão envia `"paymentInvoices": true` ao salvar, para o celular saber que ela conhece a escolha.

Código: `Finance.cardStatus` e `Finance.payPreview` (`js/core.js`), folha em `payInvoiceEditor` (`js/editors.js`), testes em `tests/payahead.test.mjs`.
