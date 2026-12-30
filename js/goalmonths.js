// Finan+ — Copyright (C) 2026 bezkyn
// SPDX-License-Identifier: GPL-3.0-or-later
//
// Metas mês a mês (METAS.md): a lista de meses da tela da meta e o que sobra na conta para guardar.
// Marcar, pular e desmarcar ficam em core.js (GoalMonths). Mesmas regras de core/GoalMonths.kt do Android.
import { Finance, GoalMonths, account, ymOf } from './core.js';
import { HomeAdvice } from './homeadvice.js';

/** meses mostrados de uma vez na tela da meta */
export const MAX_CELLS = 24;

export const GoalView = {
  /**
   * O que sobra na conta depois das contas que ainda vencem neste mês (e das atrasadas). As faturas não têm conta até
   * serem pagas: contam na primeira, que é a que "Pagar fatura" sugere.
   */
  free(s, accountId, today) {
    const acc = account(s, accountId);
    if (!acc) return 0;
    const byId = new Map(s.txs.map(t => [t.id, t]));
    const bills = HomeAdvice.monthBills(s, ymOf(today), today)
      .filter(b => b.invoice ? acc.id === s.accounts[0].id : byId.get(b.refId)?.accountId === acc.id).reduce((n, b) => n + b.amount, 0);
    return Finance.accountBalance(s, acc) - bills;
  },
  /** o mesmo, somando as contas do Saldo atual: é o que dá para usar numa simulação sem faltar para o mês */
  freeTotal: (s, today) => Finance.currentBalance(Finance.homeView(s)) - HomeAdvice.monthBills(s, ymOf(today), today).reduce((n, b) => n + b.amount, 0),

  /**
   * Os meses da meta: { cells: [{ ym, amount, state }], done, left, more }.
   * state: DONE (guardado), CURRENT (este mês, ainda falta), MISSED (passou sem guardar), SKIPPED, FUTURE.
   * done = meses guardados; left = quantos ainda faltam; more = meses que não couberam em cells.
   */
  grid(s, g, today) {
    const cur = ymOf(today), amounts = new Map();
    const add = (ym, v) => amounts.set(ym, (amounts.get(ym) || 0) + v);
    for (const t of s.txs) if (t.goalId === g.id && t.paid) add(ymOf(t.date), t.kind === 'expense' ? t.value : -t.value);
    for (const [ym, v] of Object.entries(g.marks ?? {})) add(+ym, v);
    const complete = g.saved >= g.target, closed = new Set(g.closed ?? []);
    const touched = [...[...amounts].filter(e => e[1] > 0).map(e => e[0]), ...closed].filter(m => m <= cur);
    const first = Math.max(touched.length ? Math.min(...touched) : cur, cur - 11);
    // com a meta completa, a lista para no último mês guardado
    const end = complete ? (touched.length ? Math.max(...touched) : cur) : Math.max(Finance.goalPlan(s, g, today).eta ?? cur, cur);
    const cells = [];
    let more = 0;
    for (let m = first; m <= end; m++) {
      const a = amounts.get(m) || 0;
      const state = m > cur ? 'FUTURE'
        : a > 0 && (m < cur || a >= g.monthly || closed.has(m) || complete) ? 'DONE'
          : closed.has(m) ? 'SKIPPED' : m === cur ? 'CURRENT' : 'MISSED';
      if (cells.length < MAX_CELLS) cells.push({ ym: m, amount: Math.max(0, a), state }); else more++;
    }
    const left = cells.filter(c => c.state === 'CURRENT' || c.state === 'FUTURE').length + more;
    return { cells, done: cells.filter(c => c.state === 'DONE').length, left: complete ? 0 : left, more };
  },
};
