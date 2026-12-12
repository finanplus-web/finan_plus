// Finan+ — Copyright (C) 2026 Juscelino Be
// SPDX-License-Identifier: GPL-3.0-or-later
//
// Recursos opcionais: mesmos casos de FeaturesTest.kt do app Android (ocultar só esconde da tela).
import test from 'node:test';
import assert from 'node:assert/strict';
import { Ops, Finance, Features, FEATURES, newState, parseBackup, toJson, ymOf } from '../js/core.js';
import { Totals } from '../js/totals.js';

const today = '2026-12-11';
const ok = r => { assert.equal(r.ok, true, r.message); return r.state; };
const withCard = () => newState({ cards: [{ id: 'nu', name: 'Roxinho', limit: 500000, close: 5, due: 12 }] });
const buy = s => ok(Ops.saveTx(s, null, { kind: 'expense', desc: 'Loja', value: '300', category: 'Lazer', date: today, paid: true, accountId: 'main', cardId: 'nu', reps: 1, repsMode: 'TOTAL' }, today));

test('tudo visível por padrão', () => {
  const s = newState();
  assert.ok(FEATURES.every(f => Features.visible(s, f.id)));
  assert.deepEqual(Features.hidden(s), []);
});

test('ocultar e mostrar', () => {
  const s = Features.set(newState(), 'metas', false);
  assert.equal(Features.visible(s, 'metas'), false);
  assert.equal(Features.visible(s, 'cartoes'), true);
  assert.deepEqual(Features.hidden(s).map(f => f.id), ['metas']);
  assert.equal(Features.visible(Features.set(s, 'metas', true), 'metas'), true);
  // ocultar de novo não repete o id
  assert.deepEqual(Features.set(s, 'metas', false).hiddenFeatures, ['metas']);
});

test('ocultar não muda nenhum cálculo', () => {
  const s = buy(withCard());
  const all = FEATURES.reduce((acc, f) => Features.set(acc, f.id, false), s);
  assert.deepEqual(Totals.month(all, ymOf(today), today), Totals.month(s, ymOf(today), today));
  assert.deepEqual(Finance.cardStatus(all, all.cards[0], today), Finance.cardStatus(s, s.cards[0], today));
});

test('backup guarda só ids conhecidos', () => {
  const s = Features.set(Features.set(newState(), 'compartilhadas', false), 'calendario', false);
  const json = toJson(s);
  assert.ok(json.includes('"hiddenFeatures"'));
  assert.deepEqual(parseBackup(json).state.hiddenFeatures, ['compartilhadas', 'calendario']);
  assert.ok(!toJson(newState()).includes('hiddenFeatures'));
  assert.deepEqual(parseBackup(json.replace('"compartilhadas"', '"recurso-do-futuro"')).state.hiddenFeatures, ['calendario']);
});

test('avisa ao ocultar recurso com dados', () => {
  assert.equal(Features.hideWarning(newState(), 'cartoes', today), null);
  assert.equal(Features.hideWarning(newState(), 'calendario', today), null);
  assert.ok(Features.hideWarning(withCard(), 'cartoes', today));
  assert.match(Features.hideWarning(buy(withCard()), 'cartoes', today), /^Você tem 1 fatura em aberto/);
});

test('ids iguais aos do app Android', () => {
  assert.deepEqual(FEATURES.map(f => f.id), ['metas', 'limites', 'recorrencias', 'dividas', 'cartoes', 'compartilhadas', 'assistente', 'calendario', 'simulador', 'rede']);
});
