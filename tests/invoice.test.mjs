// Finan+ — Copyright (C) 2026 Juscelino Be
// SPDX-License-Identifier: GPL-3.0-or-later
//
// Fatura escolhida à mão numa compra no cartão (FATURA-DA-COMPRA.md): os mesmos casos do app Android
// (InvoicePickTest.kt) e da versão Linux (tests/test_core.c).
import test from 'node:test';
import assert from 'node:assert/strict';
import { Finance, Ops, newState, parseBackup, toJson } from '../js/core.js';

const ym = (y, m) => y * 12 + m - 1;
const dec = ym(2026, 12), jan = ym(2027, 1);
const today = '2026-12-20';
const okState = r => { assert.equal(r.ok, true, r.message); return r.state; };
// fecha dia 18, vence dia 25 (o caso da issue)
const base = () => newState({ cards: [{ id: 'c', name: 'Roxinho', limit: 500000, close: 18, due: 25 }] });
const buy = (day, value = '100', reps = 1, invoice) => ({
  kind: 'expense', desc: 'Mercado', value, category: 'Alimentação', date: `2026-12-${String(day).padStart(2, '0')}`, paid: true,
  accountId: 'main', cardId: 'c', reps, repsMode: 'TOTAL', ...(invoice !== undefined ? { invoice, invoiceSet: true } : {}),
});
const c = s => s.cards[0];

test('fatura: sem escolha continua pela data', () => {
  const s = okState(Ops.saveTx(base(), null, buy(17), today));
  assert.equal(s.txs[0].invoice, null);
  assert.equal(Finance.txInvoiceYm(c(s), s.txs[0]), dec);
});

test('fatura: compra antes do fechamento vai para janeiro, sem mudar a data', () => {
  const s = okState(Ops.saveTx(base(), null, buy(17, '100', 1, jan), today));
  assert.equal(s.txs[0].invoice, jan);
  assert.equal(s.txs[0].date, '2026-12-17');
  const st = Finance.cardStatus(s, c(s), today);
  assert.deepEqual(st.invoices.map(i => i.ym), [jan]);
  assert.equal(st.invoices[0].due, '2027-01-25');
});

test('fatura: escolher a automática não grava nada', () => {
  const s = okState(Ops.saveTx(base(), null, buy(17, '100', 1, dec), today));
  assert.equal(s.txs[0].invoice, null);
});

test('fatura: parcelada segue uma por mês', () => {
  const s = okState(Ops.saveTx(base(), null, buy(17, '300', 3, jan), today));
  assert.deepEqual([...s.txs].sort((a, b) => a.parcelN - b.parcelN).map(t => Finance.txInvoiceYm(c(s), t)), [jan, jan + 1, jan + 2]);
});

test('fatura: mover para a seguinte e voltar', () => {
  let s = okState(Ops.saveTx(base(), null, buy(15, '200'), today));
  const id = s.txs[0].id;
  s = okState(Ops.moveInvoice(s, id, 1));
  assert.equal(s.txs[0].invoice, jan);
  s = okState(Ops.moveInvoice(s, id, -1));
  assert.equal(s.txs[0].invoice, null);
});

test('fatura: mover uma parcela leva as seguintes', () => {
  let s = okState(Ops.saveTx(base(), null, buy(16, '300', 3), today));
  const second = s.txs.find(t => t.parcelN === 2);
  s = okState(Ops.moveInvoice(s, second.id, 1));
  const by = n => Finance.txInvoiceYm(c(s), s.txs.find(t => t.parcelN === n));
  assert.deepEqual([by(1), by(2), by(3)], [dec, jan + 1, jan + 2]);
});

test('fatura: editar sem mexer mantém a escolha; "Usar automático" tira', () => {
  let s = okState(Ops.saveTx(base(), null, buy(17, '100', 1, jan), today));
  const id = s.txs[0].id;
  s = okState(Ops.saveTx(s, id, buy(17, '120'), today));
  assert.equal(s.txs[0].invoice, jan);
  s = okState(Ops.saveTx(s, id, buy(17, '120', 1, null), today));
  assert.equal(s.txs[0].invoice, null);
});

test('fatura: editar parcela para outra fatura leva as seguintes', () => {
  let s = okState(Ops.saveTx(base(), null, buy(16, '300', 3), today));
  const first = s.txs.find(t => t.parcelN === 1);
  s = okState(Ops.saveTx(s, first.id, buy(16, '100', 1, jan), today));
  assert.deepEqual([...s.txs].sort((a, b) => a.parcelN - b.parcelN).map(t => Finance.txInvoiceYm(c(s), t)), [jan, jan + 1, jan + 2]);
});

test('fatura: backup leva o campo invoice como AAAA-MM, só no cartão', () => {
  const s = okState(Ops.saveTx(base(), null, buy(17, '100', 1, jan), today));
  const j = toJson(s);
  assert.match(j, /"invoice":"2027-01"/);
  assert.equal(parseBackup(j).state.txs[0].invoice, jan);
  // fora do cartão, ou com mês inválido, é ignorado
  const odd = parseBackup('{"txs":[{"id":"a","kind":"expense","value":1,"date":"2026-12-01","desc":"x","category":"Outros","paid":true,"invoice":"2027-01"},' +
    '{"id":"b","kind":"expense","value":1,"date":"2026-12-01","desc":"y","category":"Outros","paid":true,"cardId":"c","invoice":"2027-13"}],' +
    '"cards":[{"id":"c","name":"C","limit":100,"close":18,"due":25}]}').state;
  assert.deepEqual(odd.txs.map(t => t.invoice), [null, null]);
});

test('fatura: mover só vale para compra no cartão', () => {
  const s = okState(Ops.saveTx(base(), null, { ...buy(17), cardId: '' }, today));
  assert.equal(Ops.moveInvoice(s, s.txs[0].id, 1).ok, false);
});
