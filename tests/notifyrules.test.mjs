// Finan+ — Copyright (C) 2026 bezkyn
// SPDX-License-Identifier: GPL-3.0-or-later
//
// Escolhas dos avisos de vencimento: mesmos casos de NotifyRulesTest.kt do Android.
import test from 'node:test';
import assert from 'node:assert/strict';
import { Finance, newState, tx } from '../js/core.js';
import { NotifyRules } from '../js/notifyrules.js';

const today = '2026-12-14'; // segunda-feira
const t = (id, kind, date) => tx({ id, kind, value: 1000, date, desc: id, category: 'Outros', paid: false });
const s = newState({ txs: [t('atrasada', 'expense', '2026-12-10'), t('hoje', 'expense', today), t('amanha', 'expense', '2026-12-15'), t('em5', 'expense', '2026-12-19'), t('receita', 'income', today)] });
const ids = (o, day = today) => NotifyRules.select(s, day, NotifyRules.options(o)).map(r => r.refId);

test('avisos: o padrão é igual ao aviso de antes', () => {
  assert.deepEqual(ids(undefined), Finance.reminders(s, today).map(r => r.refId));
});
test('avisos: antecedência e tipos', () => {
  assert.deepEqual(ids({ daysBefore: 0 }), ['atrasada', 'hoje', 'receita']);
  assert.deepEqual(ids({ daysBefore: 5 }), ['atrasada', 'hoje', 'receita', 'amanha', 'em5']);
  assert.deepEqual(ids({ overdue: false, income: false }), ['hoje', 'amanha']);
  assert.deepEqual(ids({ bills: false }), ['atrasada', 'receita']);
});
test('avisos: dias da semana', () => {
  assert.deepEqual(ids({ weekdays: [6, 7] }), ['hoje', 'receita']);
  assert.deepEqual(ids({ weekdays: [6, 7], dueTodayAnyDay: false }), []);
  assert.equal(ids({ weekdays: [6, 7] }, '2026-12-19').length, 5);
});
test('avisos: rótulos e valores estranhos', () => {
  assert.equal(NotifyRules.daysLabel([1, 2, 3, 4, 5, 6, 7]), 'Todos os dias'); assert.equal(NotifyRules.daysLabel([1, 2, 3, 4, 5]), 'Dias úteis');
  assert.equal(NotifyRules.daysLabel([5, 1, 3]), 'Seg, Qua, Sex'); assert.equal(NotifyRules.daysLabel([]), 'Nenhum dia');
  assert.equal(NotifyRules.daysBeforeLabel(0), 'Só no dia do vencimento'); assert.equal(NotifyRules.daysBeforeLabel(3), '3 dias antes');
  assert.deepEqual(NotifyRules.options({ daysBefore: 99, weekdays: 'x', bills: 1 }), NotifyRules.DEFAULTS);
});
