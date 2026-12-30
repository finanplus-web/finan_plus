// Finan+ — Copyright (C) 2026 bezkyn
// SPDX-License-Identifier: GPL-3.0-or-later
//
// O que entra no aviso diário de vencimentos, conforme as escolhas em Ajustes › Avisos de vencimento
// (tradução de core/NotifyRules.kt do Android). Regra pura, testada em tests/notifyrules.test.mjs.
import { Finance } from './core.js';

const ALL = [1, 2, 3, 4, 5, 6, 7];
const SHORT = ['', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'];
const KIND = { BILL_DUE: 'bills', BILL_OVERDUE: 'overdue', INCOME_DUE: 'income', INVOICE_DUE: 'invoices' };
/** dia da semana: 1 = segunda … 7 = domingo */
export const weekday = date => new Date(date + 'T12:00:00Z').getUTCDay() || 7;

export const NotifyRules = {
  DAYS_BEFORE: [0, 1, 2, 3, 5, 7],
  DEFAULTS: { bills: true, overdue: true, income: true, invoices: true, daysBefore: 2, weekdays: ALL, dueTodayAnyDay: true },
  /** completa e confere o que está gravado no aparelho */
  options(o) {
    const D = NotifyRules.DEFAULTS, out = { ...D };
    if (!o || typeof o !== 'object') return out;
    for (const k of ['bills', 'overdue', 'income', 'invoices', 'dueTodayAnyDay']) if (typeof o[k] === 'boolean') out[k] = o[k];
    if (NotifyRules.DAYS_BEFORE.includes(o.daysBefore)) out.daysBefore = o.daysBefore;
    if (Array.isArray(o.weekdays)) out.weekdays = ALL.filter(d => o.weekdays.includes(d));
    return out;
  },
  /** os vencimentos do aviso de hoje; fora dos dias escolhidos, só o que vence hoje (se a pessoa quiser) */
  select(s, today, o) {
    const all = Finance.reminders(s, today, o.daysBefore).filter(r => o[KIND[r.type]]);
    return o.weekdays.includes(weekday(today)) ? all : o.dueTodayAnyDay ? all.filter(r => r.date === today) : [];
  },
  dayShort: d => SHORT[d],
  /** "Todos os dias", "Dias úteis", "Fins de semana", "Seg, Qua, Sex" ou "Nenhum dia" */
  daysLabel(days) {
    const k = [...days].sort().join('');
    return { 1234567: 'Todos os dias', 12345: 'Dias úteis', 67: 'Fins de semana', '': 'Nenhum dia' }[k] ?? [...days].sort().map(d => SHORT[d]).join(', ');
  },
  daysBeforeLabel: n => n === 0 ? 'Só no dia do vencimento' : n === 1 ? '1 dia antes' : `${n} dias antes`,
};
