// Finan+ — Copyright (C) 2026 Juscelino Be
// SPDX-License-Identifier: GPL-3.0-or-later
//
// Anotações do lançamento (web 1.7): observação livre além da descrição. Não entra em nenhum cálculo.
import test from 'node:test';
import assert from 'node:assert/strict';
import { Ops, Finance, Csv, newState, parseBackup, toJson, cleanNote, NOTE_MAX } from '../js/core.js';

const today = '2026-12-10';
const ok = r => { assert.equal(r.ok, true, r.message); return r.state; };
const draft = (o = {}) => ({ kind: 'expense', desc: 'Mercado Bom Preço', value: '59,90', category: 'Alimentação', date: today, paid: true,
  accountId: 'main', cardId: '', reps: 1, repsMode: 'TOTAL', recurring: false, ...o });

test('salva a anotação, limpa e com quebra de linha', () => {
  const s = ok(Ops.saveTx(newState(), null, draft({ note: '  Compra do mês\r\nfaltou o café  ' }), today));
  assert.equal(s.txs[0].note, 'Compra do mês\nfaltou o café');
  assert.equal(s.txs[0].desc, 'Mercado Bom Preço');
});

test('sem anotação fica vazio; limite de tamanho', () => {
  assert.equal(ok(Ops.saveTx(newState(), null, draft(), today)).txs[0].note, '');
  assert.equal([...cleanNote('x'.repeat(NOTE_MAX + 50))].length, NOTE_MAX);
  assert.equal(cleanNote(42), '');
});

test('editar troca ou apaga a anotação; quem não manda o campo mantém', () => {
  const s = ok(Ops.saveTx(newState(), null, draft({ note: 'primeira' }), today)), id = s.txs[0].id;
  assert.equal(ok(Ops.saveTx(s, id, draft({ note: 'segunda' }), today)).txs[0].note, 'segunda');
  assert.equal(ok(Ops.saveTx(s, id, draft({ note: '' }), today)).txs[0].note, '');
  const { note, ...noNote } = draft();
  assert.equal(ok(Ops.saveTx(s, id, noNote, today)).txs[0].note, 'primeira');
});

test('parcelas levam a mesma anotação', () => {
  const s = ok(Ops.saveTx(newState(), null, draft({ value: '300', reps: 3, note: 'Geladeira, garantia até 2028' }), today));
  assert.equal(s.txs.length, 3);
  assert.ok(s.txs.every(t => t.note === 'Geladeira, garantia até 2028'));
});

test('não muda nenhum cálculo', () => {
  const a = ok(Ops.saveTx(newState(), null, draft(), today));
  const b = ok(Ops.saveTx(newState(), null, draft({ note: 'qualquer coisa' }), today));
  assert.deepEqual(Finance.flow(b.txs), Finance.flow(a.txs));
  assert.equal(Finance.currentBalance(b), Finance.currentBalance(a));
});

test('backup e CSV guardam a anotação', () => {
  const s = ok(Ops.saveTx(newState(), null, draft({ note: 'linha 1\nlinha 2' }), today));
  const json = toJson(s);
  assert.ok(json.includes('"note":"linha 1\\nlinha 2"'));
  assert.equal(parseBackup(json).state.txs[0].note, 'linha 1\nlinha 2');
  // backup sem o campo (versões antigas, Android): anotação vazia
  const plain = toJson(ok(Ops.saveTx(newState(), null, draft(), today)));
  assert.ok(!plain.includes('"note"'));
  assert.equal(parseBackup(plain).state.txs[0].note, '');
  const csv = Csv.build(s);
  assert.ok(csv.split('\r\n')[0].endsWith(';anotacoes'));
  assert.ok(csv.includes('"linha 1\nlinha 2"'));
});
