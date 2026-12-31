// Finan+ — Copyright (C) 2026 bezkyn
// SPDX-License-Identifier: GPL-3.0-or-later
//
// Adiantar fatura (ADIANTAR-FATURA.md): os mesmos casos do app Android (PayAheadTest.kt).
import test from 'node:test';
import assert from 'node:assert/strict';
import { Finance, Ops, newState, parseBackup, toJson } from '../js/core.js';

const ym = (y, m) => y * 12 + m - 1;
const dec = ym(2026, 12), jan = ym(2027, 1), feb = ym(2027, 2), today = '2026-12-30';
const ok = r => { assert.equal(r.ok, true, r.message); return r.state; };
// fecha dia 5, vence dia 12. Nada em janeiro; R$ 240 em fevereiro
const empty = () => newState({ accounts: [{ id: 'main', name: 'Conta principal', initial: 100000 }], cards: [{ id: 'c', name: 'Roxinho', limit: 400000, close: 5, due: 12 }] });
const draft = o => ({ kind: 'expense', desc: 'Compra', category: 'Lazer', date: today, paid: true, accountId: 'main', cardId: 'c', reps: 1, repsMode: 'TOTAL', ...o });
const buy = (s, value, invoice) => ok(Ops.saveTx(s, null, draft({ value, invoice, invoiceSet: true }), today));
const base = () => buy(empty(), '240', feb);
const pay = (s, value, invoice = null) => ok(Ops.payInvoice(s, 'c', value, 'main', today, invoice));
const st = s => Finance.cardStatus(s, s.cards[0], today);
const inv = (s, m) => st(s).invoices.find(i => i.ym === m);
const open = (s, m) => inv(s, m).open;

test('adiantar: compra nova não reabre a fatura adiantada', () => {
  const s = buy(pay(base(), '240', feb), '89,90', jan);
  assert.equal(open(s, jan), 8990); assert.equal(open(s, feb), 0); assert.equal(st(s).current.ym, jan);
  // sem escolher a fatura, como era antes: janeiro fica pago e fevereiro reabre
  const old = buy(pay(base(), '240'), '89,90', jan);
  assert.equal(open(old, jan), 0); assert.equal(open(old, feb), 8990);
  assert.equal(st(old).used, st(s).used);
  assert.equal(Finance.currentBalance(old), Finance.currentBalance(s));
});

test('adiantar: tira da conta e libera o limite', () => {
  const s = pay(base(), '240', feb);
  assert.equal(Finance.currentBalance(s), 76000); assert.equal(st(s).available, 400000); assert.equal(st(s).current, null);
  assert.equal(open(buy(s, '50', feb), feb), 5000); // compra que entra na fatura já adiantada
});

test('adiantar: outro valor deixa o resto na mesma fatura', () => {
  const s = pay(buy(base(), '100', jan), '90', feb);
  assert.equal(open(s, jan), 10000); assert.equal(open(s, feb), 15000); assert.equal(inv(s, feb).due, '2027-02-12');
});

test('adiantar: o que sobra abate a mais antiga', () => {
  const s = pay(buy(base(), '100', jan), '300', feb);
  assert.equal(open(s, jan), 4000); assert.equal(open(s, feb), 0);
  assert.equal(st(pay(base(), '500', feb)).credit, 26000);
  const mixed = pay(pay(buy(base(), '100', jan), '240', feb), '60');
  assert.equal(open(mixed, jan), 4000); assert.equal(open(mixed, feb), 0);
});

test('adiantar: a prévia bate com o pagamento', () => {
  const s = base(), p = Finance.payPreview(s, s.cards[0], feb, 9000, today), a = pay(s, '90', feb);
  assert.deepEqual(p, { available: st(a).available, open: open(a, feb) });
});

test('adiantar: a data só aparece quando um pagamento cobre tudo', () => {
  const on = s => Finance.paidOn(s, s.cards[0], inv(s, feb));
  assert.equal(on(pay(base(), '240', feb)), today);
  assert.equal(on(pay(pay(base(), '100', feb), '140', feb)), null);
  assert.equal(on(pay(base(), '240')), null);
});

test('adiantar: editar troca a fatura ou volta para a automática', () => {
  const s = pay(buy(base(), '100', jan), '100', feb), t = s.txs.at(-1);
  const edit = o => ok(Ops.saveTx(s, t.id, { kind: 'expense', desc: t.desc, value: '100', category: t.category, date: today, paid: true, accountId: 'main', cardId: '', ...o }, today));
  assert.equal(edit({}).txs.at(-1).invoice, feb); // quem não escolhe não mexe
  const moved = edit({ invoice: jan, invoiceSet: true });
  assert.equal(open(moved, jan), 0); assert.equal(open(moved, feb), 24000);
  assert.equal(edit({ invoice: null, invoiceSet: true }).txs.at(-1).invoice, null);
});

test('adiantar: o backup guarda a escolha e o antigo continua igual', () => {
  const s = pay(base(), '240', feb), data = JSON.parse(toJson(s));
  assert.equal(data.txs.at(-1).invoice, '2027-02');
  assert.deepEqual(parseBackup(toJson(s)).state, s);
  assert.equal(JSON.parse(toJson(pay(base(), '240'))).txs.at(-1).invoice, undefined);
  // só a gravação pela rede avisa o celular que esta página conhece a escolha
  assert.equal(data.paymentInvoices, undefined);
  assert.equal(JSON.parse(toJson(s, undefined, { alwaysShared: true })).paymentInvoices, true);
});

test('adiantar: antecipar parcelas paga a fatura aberta', () => {
  // dezembro ainda em aberto: o pagamento das antecipadas não pode ir para lá
  let s = buy(empty(), '70', dec);
  s = ok(Ops.saveTx(s, null, draft({ desc: 'Notebook', value: '1000', reps: 10 }), today));
  const a = ok(Ops.anticipateParcels(s, s.txs.find(t => t.parcelN === 1).id, 2, '', today, true, 'main'));
  assert.equal(a.txs.findLast(t => t.cardPayment === 'c').invoice, jan);
  assert.equal(open(a, dec), 7000); assert.equal(open(a, jan), 10000);
});
