# Fatura da compra

O Finan+ coloca cada compra do cartão numa fatura pela data e pelo dia de fechamento: com fechamento no dia 18, o que foi comprado até o dia 18 entra na fatura que fecha nesse dia, e o resto vai para a seguinte.

Na prática o banco nem sempre faz assim. Ele pode fechar um dia antes num mês, fechar no meio da manhã (aí uma compra da tarde já cai na próxima) ou lançar a compra com um ou dois dias de atraso. Mudar o dia de fechamento do cartão não resolve, porque isso vale para todas as faturas, até as antigas.

## Escolher a fatura ao lançar

Numa despesa no cartão, em **Mais opções**, o bloco **Fatura** mostra a anterior, a da data e a seguinte, cada uma com o vencimento. A da data já vem marcada. Toque em outra quando o banco tiver colocado a compra lá. **Usar automático** volta para a da data.

A data da compra não muda: só a fatura em que ela entra. Numa compra parcelada, a escolha vale para a primeira parcela e as outras seguem uma por mês.

## Mover uma compra que já foi lançada

Em **Contas e cartões**, abra o cartão. As setas em **Compras por fatura** passam de uma fatura para outra. Embaixo de cada compra há **Para** a fatura anterior e **Para** a seguinte. Numa compra parcelada, as parcelas seguintes vão junto. O aviso que aparece tem **Desfazer**, caso tenha tocado errado.

Compras com a fatura escolhida à mão mostram "Fatura escolhida à mão" embaixo da linha.

## O que muda com isso

Tudo que depende da fatura passa a usar a escolhida: o total e o vencimento de cada fatura, o Falta pagar, o Previsto, o limite usado, e a comparação com a fatura em PDF.

## Backup

A escolha vai no backup e no Acesso pela rede como `"invoice": "2027-01"` (ano e mês da fatura). Num pagamento de fatura, o mesmo campo diz qual fatura foi paga ([ADIANTAR-FATURA.md](ADIANTAR-FATURA.md)). Numa compra sem esse campo a fatura é a da data, então backups antigos continuam iguais. Android, web e Linux leem e gravam o mesmo campo.
