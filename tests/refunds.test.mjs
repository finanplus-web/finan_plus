// Finan+ — Copyright (C) 2026 Juscelino Be
// SPDX-License-Identifier: GPL-3.0-or-later
//
// Estorno no cartão (Android 1.14): valor devolvido na fatura, que abate a fatura e o gasto da categoria.
// Mesmos casos de RefundTest.kt do app Android. Também a correção das categorias reservadas (Android PR #38).
import test from 'node:test';
import assert from 'node:assert/strict';
import { Ops, Finance, Csv, tx, newState, parseBackup, toJson, isFlow, isCard, isRefund, ymOf } from '../js/core.js';
import { Totals } from '../js/totals.js';
import { SummaryView } from '../js/summaryview.js';
import { TxForm } from '../js/txform.js';
import { ScreenRules } from '../js/screenrules.js';

const today = '2026-12-10';
const ok = r => { assert.equal(r.ok, true, r.message); return r.state; };
/** cartão que fecha dia 5 e vence dia 12; conta com R$ 1.000 */
const base = () => newState({
  accounts: [{ id: 'main', name: 'Conta principal', initial: 100000 }],
  cards: [{ id: 'nu', name: 'Roxinho', limit: 500000, close: 5, due: 12 }],
});
const draft = (value, date, refund, o = {}) => ({ kind: 'expense', desc: o.desc ?? 'Loja', value, category: o.cat ?? 'Lazer', date, paid: true,
  accountId: 'main', cardId: o.card ?? 'nu', reps: o.reps ?? 1, repsMode: 'TOTAL', recurring: !!o.recurring, refund });
const nu = s => s.cards.find(c => c.id === 'nu');
/** compra de R$ 300 em 01/12 e estorno de R$ 100 em 03/12, os dois na fatura de dezembro */
const withRefund = () => {
  const s = ok(Ops.saveTx(base(), null, draft('300', '2026-12-01', false), today));
  return ok(Ops.saveTx(s, null, draft('100', '2026-12-03', true, { desc: 'Estorno produto com defeito' }), today));
};

test('estorno é gravado como valor negativo no cartão', () => {
  const s = withRefund(), r = s.txs.find(isRefund);
  assert.equal(r.value, -10000);
  assert.equal(r.cardId, 'nu');
  assert.ok(r.paid && isCard(r) && isFlow(r) && r.kind === 'expense');
  assert.equal(Ops.canTogglePaid(r), false);
  assert.equal(s.txs.filter(isRefund).length, 1);
});

test('abate a fatura e o limite usado, sem mexer no saldo da conta', () => {
  const s = withRefund(), st = Finance.cardStatus(s, nu(s), today);
  const dec = st.invoices.find(i => i.ym === ymOf('2026-12-01'));
  assert.equal(dec.total, 20000);
  assert.equal(st.used, 20000);
  assert.equal(st.available, 500000 - 20000);
  assert.equal(Finance.currentBalance(s), 100000);
  assert.equal(Totals.month(s, ymOf(today), today).toPay, 20000);
});

test('abate o gasto da categoria', () => {
  const s = withRefund();
  assert.deepEqual(Finance.categoryTotals(s, null, null), [['Lazer', 20000]]);
  assert.equal(Finance.budgetUsage(s, ymOf(today)).get('Lazer'), 20000);
  assert.deepEqual(Finance.flow(s.txs), { income: 0, expense: 20000 });
  assert.equal(SummaryView.categories(s, s.txs).total, 20000);
});

test('estorno sem compra da categoria não vira gasto negativo', () => {
  const s = ok(Ops.saveTx(base(), null, draft('50', today, true, { cat: 'Saúde' }), today));
  assert.deepEqual(Finance.categoryTotals(s, null, null), []);
  assert.deepEqual(SummaryView.categories(s, s.txs).all, []);
  assert.equal(SummaryView.cardSpend(s, s.txs, today), null);
});

test('crédito maior que a fatura passa para a seguinte', () => {
  let s = ok(Ops.saveTx(base(), null, draft('100', '2026-11-01', false), today)); // fatura de novembro
  s = ok(Ops.saveTx(s, null, draft('150', '2026-12-02', true), today));             // estorno na de dezembro
  s = ok(Ops.saveTx(s, null, draft('80', '2026-12-20', false), today));             // compra na de janeiro
  const st = Finance.cardStatus(s, nu(s), today);
  assert.deepEqual(st.invoices.map(i => i.total), [10000, 0, 0]);
  assert.deepEqual(st.invoices.map(i => i.ym), [ymOf('2026-11-01'), ymOf('2026-12-01'), ymOf('2027-01-01')]);
  assert.equal(st.used, 3000); // 100 + 80 − 150
});

test('valida o estorno', () => {
  for (const d of [draft('10', today, true, { card: '' }), draft('10', today, true, { reps: 3 }), draft('10', today, true, { recurring: true }), draft('0', today, true)]) {
    assert.equal(Ops.saveTx(base(), null, d, today).ok, false);
  }
});

test('editar liga e desliga o estorno', () => {
  const s = withRefund(), r = s.txs.find(isRefund);
  const back = ok(Ops.saveTx(s, r.id, draft('120', r.date, true), today));
  assert.equal(back.txs.find(t => t.id === r.id).value, -12000);
  const purchase = ok(Ops.saveTx(back, r.id, draft('120', r.date, false), today));
  assert.equal(purchase.txs.find(t => t.id === r.id).value, 12000);
  assert.ok(!purchase.txs.some(isRefund));
});

test('backup guarda o estorno e recusa negativo fora do cartão', () => {
  const s = withRefund(), p = parseBackup(toJson(s));
  assert.equal(p.dropped.txs, 0);
  assert.deepEqual(p.state.txs, s.txs);
  assert.equal(p.state.txs.find(isRefund).value, -10000);
  const bad = { ...s, txs: [...s.txs,
    tx({ id: 'x1', kind: 'expense', value: -500, date: today, desc: 'Ajuste', category: 'Outros', paid: true, accountId: 'main' }),
    tx({ id: 'x2', kind: 'income', value: -500, date: today, desc: 'Ajuste', category: 'Outros', paid: true, accountId: 'main' })] };
  assert.equal(parseBackup(toJson(bad)).dropped.txs, 2);
});

test('CSV mostra o tipo', () => {
  assert.ok(Csv.build(withRefund()).includes('"estorno no cartão"'));
});

test('não entra nas sugestões de descrição; resumo de "Mais opções"', () => {
  const s = withRefund();
  assert.ok(!TxForm.descriptionSuggestions(s.txs, 'expense').includes('Estorno produto com defeito'));
  assert.equal(ScreenRules.moreSummary({ payName: 'Roxinho', card: true, paid: true, income: false, reps: 1, refund: true }), 'Roxinho · estorno');
});

// ---- categorias reservadas (Android PR #38): antes salvava e a migração (TxForm.migrate) apagava logo depois, sem aviso
test('nomes de dívida e de forma de pagamento são recusados em despesas, com o motivo', () => {
  const s = base();
  for (const n of ['Empréstimo', 'financiamento', 'Cartão de crédito', 'Cartão', 'Limite especial', 'cheque especial']) {
    assert.equal(Ops.addCategory(s, 'expense', n).ok, false, n);
  }
  assert.match(Ops.addCategory(s, 'expense', 'Empréstimo').message, /Dívidas/);
  assert.match(Ops.addCategory(s, 'expense', 'Cartão').message, /Pagar com/);
  assert.match(Ops.renameCategory(s, 'expense', 'Lazer', 'Financiamento').message, /Dívidas/);
  // receita não passa pela migração: continua livre
  assert.ok(ok(Ops.addCategory(s, 'income', 'Empréstimo')).cats.income.includes('Empréstimo'));
  // nome comum continua salvando e sobrevive à migração
  const s2 = ok(Ops.addCategory(s, 'expense', 'Pets'));
  assert.ok((TxForm.migrate(s2) ?? s2).cats.expense.includes('Pets'));
});
