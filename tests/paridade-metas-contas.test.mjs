// Finan+ — Copyright (C) 2026 bezkyn
// SPDX-License-Identifier: GPL-3.0-or-later
//
// Metas mês a mês, simulações salvas, parcelas antecipadas e conta fora do Saldo atual. Mesmos casos de
// GoalMonthsTest.kt, AnticipateTest.kt e IsolatedAccountTest.kt do app Android.
import test from 'node:test';
import assert from 'node:assert/strict';
import { Ops, Finance, GoalMonths, newState, parseBackup, toJson, clone, tx, isRefund, isGoal, isCard, ymOf } from '../js/core.js';
import { GoalView, MAX_CELLS } from '../js/goalmonths.js';
import { Totals } from '../js/totals.js';
import { HomeAdvice } from '../js/homeadvice.js';
import { Simulator } from '../js/simulator.js';
import { Debts } from '../js/debts.js';

const ok = r => { assert.equal(r.ok, true, r.message); return r.state; };
const today = '2026-12-30', M = d => ymOf(d + '-01'), dez = M('2026-12');
const base = (balance = 1000000, over = {}) => newState({
  accounts: [{ id: 'main', name: 'Conta principal', initial: balance }, { id: 'poup', name: 'Poupança', initial: 50000 }],
  goals: [{ id: 'g', name: 'Viagem', target: 800000, saved: 310000, deadline: null, monthly: 60000, account: 'main', outside: false, marks: {}, closed: [], ...over }],
});
const G = s => s.goals.find(g => g.id === 'g');
const main = s => Finance.accountBalance(s, s.accounts[0]);

// ------------------------------------------------------------------ metas mês a mês
test('metas: marcar tira da conta e desmarcar devolve', () => {
  const s = base();
  assert.equal(GoalMonths.want(s, G(s), today), 60000);
  const a = ok(GoalMonths.save(s, 'g', dez, 60000, today));
  assert.equal(G(a).saved, 370000); assert.equal(main(a), 940000);
  assert.equal(GoalMonths.want(a, G(a), today), 0);
  assert.ok(isGoal(a.txs[0])); assert.equal(Finance.flow(a.txs).expense, 0);
  assert.deepEqual(ok(GoalMonths.undo(a, 'g', dez)), s);
});

test('metas: o fim não muda quando o mês é guardado; pular empurra um mês', () => {
  const s = base(), eta = x => Finance.goalPlan(x, G(x), today).eta;
  assert.equal(eta(s), M('2027-08'));
  assert.equal(eta(ok(GoalMonths.save(s, 'g', dez, 60000, today))), M('2027-08'));
  const p = GoalMonths.skip(s, 'g', dez);
  assert.equal(eta(p), M('2027-09'));
  assert.equal(GoalMonths.want(p, G(p), today), 0); assert.equal(Totals.goalsPlanned(p, dez, today), 0);
  assert.deepEqual(ok(GoalMonths.undo(p, 'g', dez)), s);
});

test('metas: guardar só o que cabe fecha o mês', () => {
  const a = ok(GoalMonths.save(base(), 'g', dez, 38000, today, true));
  assert.equal(G(a).saved, 348000); assert.equal(GoalMonths.want(a, G(a), today), 0);
  assert.equal(GoalView.grid(a, G(a), today).cells.find(c => c.ym === dez).state, 'DONE');
  const b = ok(GoalMonths.save(base(), 'g', dez, 38000, today));
  assert.equal(GoalMonths.want(b, G(b), today), 22000);
  // excluir o lançamento em Lançamentos também reabre o mês
  assert.deepEqual(Ops.deleteTx(a, a.txs[0].id, false), base());
});

test('metas: por fora não mexe no saldo nem no previsto', () => {
  const s = base(1000000, { outside: true });
  assert.equal(Totals.goalsPlanned(s, dez, today), 0); assert.equal(Totals.goalsPlanned(base(), dez, today), 60000);
  const a = ok(GoalMonths.save(s, 'g', dez, 60000, today));
  assert.equal(G(a).saved, 370000); assert.equal(main(a), main(s)); assert.equal(a.txs.length, 0);
  assert.equal(GoalMonths.saved(a, G(a), dez), 60000);
  assert.deepEqual(ok(GoalMonths.undo(a, 'g', dez)), s);
});

test('metas: mês passado leva a data dele e mês futuro é recusado', () => {
  const a = ok(GoalMonths.save(base(), 'g', M('2026-11'), 60000, today));
  assert.equal(a.txs[0].date, '2026-11-30');
  const grid = GoalView.grid(a, G(a), today);
  assert.deepEqual(grid.cells.slice(0, 2).map(c => c.state), ['DONE', 'CURRENT']);
  assert.equal(grid.done, 1); assert.equal(grid.left, 8);
  assert.equal(GoalMonths.save(base(), 'g', M('2027-01'), 60000, today).ok, false);
});

test('metas: não passa da meta nem devolve o que já saiu', () => {
  const quase = base(1000000, { saved: 790000 });
  assert.equal(GoalMonths.want(quase, G(quase), today), 10000);
  const a = ok(GoalMonths.save(quase, 'g', dez, 60000, today));
  assert.equal(G(a).saved, 800000); assert.equal(a.txs[0].value, 10000);
  assert.equal(GoalMonths.undo({ ...a, goals: [{ ...G(a), saved: 5000 }] }, 'g', dez).ok, false);
  const c = ok(Ops.saveGoal(a, 'g', 'Viagem', '8000', '-50', null, '600', true, 'main', today));
  assert.equal(GoalMonths.undo(c, 'g', dez).title, 'Este mês tem retirada');
});

test('metas: o que sobra na conta desconta as contas dela', () => {
  const bill = (id, accountId, value, date) => tx({ id, kind: 'expense', value, date, desc: id, category: 'Outros', paid: false, accountId });
  const s = { ...base(100000), txs: [bill('a', 'main', 62000, '2026-12-31'), bill('atrasada', 'main', 5000, '2026-11-10'), bill('p', 'poup', 1000, '2026-12-31'), bill('janeiro', 'main', 9000, '2027-01-05')] };
  assert.equal(GoalView.free(s, 'main', today), 33000); assert.equal(GoalView.free(s, 'poup', today), 49000);
  assert.equal(GoalView.freeTotal(s, today), 82000);
});

test('metas: meta longa não estoura a tela', () => {
  const s = base(1000000, { target: 10_000_000, monthly: 10000 });
  const g = GoalView.grid(s, G(s), today);
  assert.equal(g.cells.length, MAX_CELLS); assert.equal(g.left, 969); assert.equal(g.more, 969 - 24);
});

test('metas: meta nova com valor para começar e conta escolhida', () => {
  const s = base();
  const a = ok(Ops.saveGoal(s, null, 'Carro', '5000', '300', null, '250', false, 'poup', today, false));
  assert.equal(a.goals.at(-1).account, 'poup'); assert.equal(a.goals.at(-1).saved, 30000);
  assert.equal(Finance.accountBalance(a, a.accounts[1]), 20000);
  const f = ok(Ops.saveGoal(s, null, 'Cofrinho', '5000', '300', null, '250', false, '', today, true));
  assert.equal(f.goals.at(-1).outside, true); assert.equal(f.goals.at(-1).saved, 30000); assert.equal(f.txs.length, 0);
  assert.equal(Ops.saveGoal(s, null, 'X', '100', '300', null, '', false, '', today, false).ok, false);
  // excluir a conta escolhida: a meta volta a usar a do último depósito ou a primeira
  const g = ok(Ops.deleteAccount(ok(Ops.saveGoal(s, null, 'Moto', '100', '', null, '', false, 'poup', today, false)), 'poup'));
  assert.equal(g.goals.at(-1).account, '');
});

// ------------------------------------------------------------------ backup
test('backup: os campos novos vão e voltam; sem uso, nem aparecem', () => {
  let s = GoalMonths.skip(ok(GoalMonths.save(base(1000000, { outside: true }), 'g', dez, 60000, today)), 'g', M('2026-11'));
  s = ok(Ops.saveSimulation(s, null, 'Computador', 0, 25000, 18, 450000, false, today));
  s = ok(Ops.saveAccount(s, 'poup', 'Poupança', '500', false));
  const back = parseBackup(toJson(s)).state;
  assert.deepEqual(back.goals, s.goals); assert.deepEqual(back.sims, s.sims); assert.deepEqual(back.accounts, s.accounts);
  assert.equal(toJson(back), toJson(s)); assert.deepEqual(clone(s), s);
  const old = toJson(newState({ goals: [{ id: 'g', name: 'G', target: 100, saved: 0, deadline: null, monthly: 0 }] }));
  for (const k of ['outside', 'marks', 'closed', 'sims', '"account"', 'inTotal']) assert.ok(!old.includes(k), k);
  // pela rede, a lista vazia vai: sem ela, o celular manteria as simulações excluídas aqui
  assert.ok(toJson(newState(), undefined, { alwaysShared: true }).includes('"sims":[]'));
});

test('backup: arquivo antigo abre, e o do Android é lido com o mesmo formato', () => {
  const antigo = parseBackup('{"txs":[],"goals":[{"id":"g","name":"Viagem","target":100,"saved":10,"deadline":"","monthly":5}],"accounts":[{"id":"main","name":"Conta","initial":1}],"backupVersion":5}').state;
  assert.equal(GoalMonths.want(antigo, antigo.goals[0], today), 500);
  assert.deepEqual(antigo.sims, []); assert.equal(Finance.homeView(antigo), antigo);
  const n = parseBackup(JSON.stringify({ txs: [], backupVersion: 5,
    accounts: [{ id: 'main', name: 'Conta', initial: 980 }, { id: 'res', name: 'Reserva', initial: 2000, inTotal: false }],
    goals: [{ id: 'g', name: 'Viagem', target: 8000, saved: 600, deadline: '', monthly: 600, account: 'res', outside: true, marks: { '2026-12': 600, 'lixo': 3, '2026-10': -5 }, closed: ['2026-11', 'x', '2026-11'] },
      { id: 'h', name: 'Casa', target: 10, saved: 0, account: 'sumiu' }],
    sims: [{ id: 's', name: 'Computador', start: 100, per: 250, months: 18, target: 4500, created: '2026-12-30', buy: true }, { name: '', per: 1 }, { name: 'x', per: 0, months: 3, target: 1, created: '2026-12-30' }, 7],
  }));
  assert.equal(n.droppedTotal, 0);
  const g = n.state.goals[0];
  assert.deepEqual([g.account, g.outside, g.marks, g.closed], ['res', true, { [dez]: 60000 }, [M('2026-11')]]);
  assert.equal(n.state.goals[1].account, '');
  assert.deepEqual(n.state.sims, [{ id: 's', name: 'Computador', start: 10000, per: 25000, months: 18, target: 450000, created: '2026-12-30', buy: true }]);
  assert.equal(Finance.currentBalance(Finance.homeView(n.state)), 98000);
});

// ------------------------------------------------------------------ simulações salvas
test('simulação salva não mexe em nada e diz se cabe', () => {
  const s = base();
  const a = ok(Ops.saveSimulation(s, null, '', 0, 250000, 12, 3000000, false, today));
  assert.deepEqual({ ...a, sims: [] }, s);
  assert.equal(a.sims[0].name.replace(/\u00a0/g, ' '), 'Guardar R$ 2.500,00 por mês');
  const b0 = Simulator.mkBase(500000, 280260, 3), f = Simulator.fit(b0, a.sims[0]);
  assert.deepEqual([f.ok, f.missing, f.alt, f.altMonths], [false, 30260, 215000, 14]);
  const b = ok(Ops.saveSimulation(a, a.sims[0].id, 'Carro', 0, 200000, 15, 3000000, false, today));
  assert.equal(b.sims.length, 1); assert.equal(b.sims[0].name, 'Carro'); assert.ok(Simulator.fit(b0, b.sims[0]).ok);
  assert.deepEqual(Ops.deleteSimulation(b, b.sims[0].id), s);
  assert.equal(Ops.saveSimulation(s, null, 'x', 0, 0, 12, 100, false, today).ok, false);
});

// ------------------------------------------------------------------ antecipar parcelas
const T2 = '2026-12-23', jan = M('2027-01');
const cardBase = newState({ accounts: [{ id: 'main', name: 'Conta principal', initial: 100000 }], cards: [{ id: 'nu', name: 'Roxinho', limit: 500000, close: 5, due: 12 }] });
const bought = () => ok(Ops.saveTx(cardBase, null, { kind: 'expense', desc: 'Notebook', value: '1000', category: 'Educação', date: '2026-10-10', paid: true, accountId: 'main', cardId: 'nu', reps: 10 }, T2));
const firstId = s => s.txs.find(t => t.parcelN === 1).id;

test('antecipar: parcelas futuras são as depois da fatura aberta', () => {
  const s = bought();
  assert.deepEqual(Ops.futureParcels(s, firstId(s), T2).map(t => t.parcelN), [4, 5, 6, 7, 8, 9, 10]);
});

test('antecipar: as últimas vão para a fatura aberta e o desconto entra como estorno', () => {
  const s0 = bought(), s = ok(Ops.anticipateParcels(s0, firstId(s0), 3, '8,50', T2));
  const moved = s.txs.filter(t => t.parcelN >= 8);
  assert.ok(moved.every(t => t.date === T2 && Finance.txInvoiceYm(s.cards[0], t) === jan));
  assert.equal(s.txs.find(t => t.parcelN === 7).date, '2027-04-10');
  const r = s.txs.find(isRefund);
  assert.deepEqual([r.value, r.cardId, r.category, r.date, r.desc], [-850, 'nu', 'Educação', T2, 'Desconto da antecipação · Notebook']);
  assert.equal(Finance.cardStatus(s, s.cards[0], T2).invoices.find(i => i.ym === jan).total, 40000 - 850);
  assert.equal(s.txs.filter(isCard).reduce((n, t) => n + t.value, 0), 100000 - 850);
  assert.equal(Ops.futureParcels(s, firstId(s), T2).length, 4);
  assert.deepEqual(parseBackup(toJson(s)).state.txs, s.txs);
});

test('antecipar: pagar agora tira da conta e devolve o limite', () => {
  const s0 = bought(), used = Finance.cardStatus(s0, s0.cards[0], T2).used;
  const s = ok(Ops.anticipateParcels(s0, firstId(s0), 3, '8,50', T2, true, 'main'));
  const pay = s.txs.find(t => t.cardPayment === 'nu');
  assert.deepEqual([pay.value, pay.date, pay.desc], [29150, T2, 'Antecipação · Notebook']);
  assert.equal(Finance.currentBalance(s), 100000 - 29150);
  assert.equal(Finance.cardStatus(s, s.cards[0], T2).used, used - 30000);
  assert.equal(s.txs.find(t => t.parcelN === 10).desc, 'Antecipada · Notebook (10/10)');
  assert.equal(Debts.baseName(s.txs.find(t => t.parcelN === 9).desc), 'Antecipada · Notebook');
});

test('antecipar: sem pagar agora o saldo não muda; recusa valores inválidos', () => {
  const s0 = bought(), id = firstId(s0), s = ok(Ops.anticipateParcels(s0, id, 7, '', T2));
  assert.equal(Finance.currentBalance(s), 100000); assert.equal(s.txs.length, s0.txs.length);
  assert.equal(Ops.futureParcels(s, id, T2).length, 0);
  for (const [n, d] of [[0, ''], [8, ''], [2, '200'], [2, 'abc'], [2, '-1']]) assert.equal(Ops.anticipateParcels(s0, id, n, d, T2).ok, false, `${n} ${d}`);
  const c = ok(Ops.saveTx(cardBase, null, { kind: 'expense', desc: 'Curso', value: '600', category: 'Educação', date: '2026-12-01', paid: false, accountId: 'main', cardId: '', reps: 6 }, T2));
  assert.equal(Ops.futureParcels(c, c.txs[0].id, T2).length, 0);
});

// ------------------------------------------------------------------ conta fora do Saldo atual
const iso = newState({ accounts: [{ id: 'main', name: 'Conta principal', initial: 98000 }, { id: 'res', name: 'Reserva', initial: 200000, inTotal: false }], cards: cardBase.cards });

test('conta isolada: o Início soma só as contas que contam', () => {
  assert.equal(Finance.currentBalance(Finance.homeView(iso)), 98000);
  assert.equal(Finance.isolatedBalance(iso), 200000); assert.equal(Finance.currentBalance(iso), 298000);
  const s = { ...iso, txs: [['a', 5000, 'res', '2026-12-25'], ['b', 3000, 'main', '2026-12-26']].map(([id, value, accountId, date]) => tx({ id, kind: 'expense', value, date, desc: id, category: 'Outros', paid: false, accountId })) };
  assert.equal(Finance.futureBalance(Finance.homeView(s), '2026-12-31', T2), 95000);
  const v = ok(Ops.saveTransfer(iso, null, 'main', 'res', '100', T2, '', T2));
  assert.equal(Finance.currentBalance(Finance.homeView(v)), 88000); assert.equal(Finance.isolatedBalance(v), 210000);
});

test('conta isolada: fatura paga por ela continua paga, e ela não cobre o risco do Início', () => {
  const s0 = ok(Ops.saveTx(iso, null, { kind: 'expense', desc: 'Fone', value: '100', category: 'Lazer', date: '2026-12-01', paid: true, accountId: 'main', cardId: 'nu', reps: 1 }, T2));
  const v = Finance.homeView(ok(Ops.payInvoice(s0, 'nu', '100', 'res', T2)));
  assert.equal(Finance.cardStatus(v, v.cards[0], T2).invoices.reduce((n, i) => n + i.open, 0), 0);
  assert.equal(Finance.currentBalance(v), 98000);
  const r = HomeAdvice.risk({ ...iso, txs: [tx({ id: 'x', kind: 'expense', value: 150000, date: '2026-12-28', desc: 'Aluguel', category: 'Moradia', paid: false })] }, T2);
  assert.equal(r.missing, 52000);
});

test('conta isolada: ligar de novo volta a somar; pelo menos uma precisa contar', () => {
  const s = ok(Ops.saveAccount(iso, 'res', 'Reserva', '2.000,00', true));
  assert.equal(Finance.homeView(s), s); assert.ok(!('inTotal' in s.accounts[1]));
  const e = Ops.saveAccount(iso, 'main', 'Conta principal', '980', false);
  assert.equal(e.ok, false); assert.equal(e.title, 'Saldo atual');
  assert.equal(Ops.saveAccount(newState(), 'main', 'Conta', '0', false).ok, false);
});
