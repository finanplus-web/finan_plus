// Finan+ — Copyright (C) 2026 bezkyn
// SPDX-License-Identifier: GPL-3.0-or-later
//
// Metas mês a mês (METAS.md; GoalScreens.kt do Android): a lista abre com o que falta guardar neste mês, e a página de
// cada meta mostra os meses para marcar. As regras ficam em core.js (GoalMonths) e goalmonths.js.
import { Finance, GoalMonths, account, ymOf, ymLast, ymYear, ymMonth, MONTHS, brDate, Features } from './core.js';
import { GoalView } from './goalmonths.js';
import { MoneyView } from './moneyview.js';
import { Simulator } from './simulator.js';
import { Words } from './words.js';
import { icon } from './icons.js';
import { esc, attr, btn, openSheet, closeSheet, notice, ask, toast, backLink, giant, ring, panel, panelRow, topPill, choice } from './ui.js';
import { ctx, money, hidden } from './ctx.js';

const month = ym => MONTHS[ymMonth(ym) - 1];
const cap = t => t.charAt(0).toUpperCase() + t.slice(1);

/**
 * Pelo navegador, o celular mantém os meses e o "por fora" que já tem e não deixa desfazer uma reserva
 * (RemoteSave.kt): em vez de parecer que funcionou, o app diz onde fazer.
 */
export function phoneOnly(what) {
  if (!ctx.remote) return false;
  notice('Faça no celular', `${what} ainda não funciona pelo navegador conectado ao celular. Abra a meta no Finan+ do celular.`);
  return true;
}

// ------------------------------------------------------------------ guardar e desmarcar
/** guarda o mês; quando o valor não cabe na conta, abre a folha com as saídas */
export async function saveGoalMonth(id, ym) {
  const s = ctx.state, g = s.goals.find(x => x.id === id), today = ctx.today, cur = ymOf(today);
  if (!g || (g.outside && phoneOnly('Marcar uma meta guardada por fora'))) return;
  const value = ym === cur ? GoalMonths.want(s, g, today) : Math.min(g.monthly, g.target - g.saved);
  const acc = GoalMonths.account(s, g);
  if (ym !== cur) {
    const text = g.outside ? `${money(value)} entram na meta como guardados em ${month(ym)}. O saldo não muda.`
      : `${money(value)} saem de ${acc.name} e vão para a meta, com a data de ${brDate(ymLast(ym))}.`;
    if (!await ask(`Guardar ${month(ym)}?`, text, { ok: 'Guardar' })) return;
  } else if (!g.outside && GoalView.free(s, acc.id, today) < value) return goalShortSheet(id);
  if (ctx.commit(GoalMonths.save(ctx.state, id, ym, value, today))) toast(`${money(value)} guardados em ${g.name}`);
}

/** desmarcar um mês devolve o dinheiro para a conta: pergunta antes (mês pulado só volta a contar) */
export async function undoGoalMonth(id, ym) {
  const s = ctx.state, g = s.goals.find(x => x.id === id);
  if (!g || phoneOnly('Desmarcar um mês')) return;
  const v = GoalMonths.saved(s, g, ym);
  if (v > 0) {
    const accs = [...new Set(s.txs.filter(t => t.goalId === id && ymOf(t.date) === ym).map(t => t.accountId))];
    const name = accs.length === 1 ? account(s, accs[0])?.name : null;
    const ok = await ask(`Desmarcar ${month(ym)}?`, accs.length ? `${money(v)} saem da meta e voltam para ${name ?? 'a conta'}.` : `${money(v)} saem da meta. O saldo da conta não muda.`,
      { ok: accs.length ? 'Devolver para a conta' : 'Desmarcar', cancel: 'Deixar na meta' });
    if (!ok) return;
  }
  ctx.commit(GoalMonths.undo(ctx.state, id, ym));
}

/** o valor do mês não cabe no que sobra na conta: guardar o que cabe, guardar tudo mesmo assim ou pular */
function goalShortSheet(id) {
  const s = ctx.state, g = s.goals.find(x => x.id === id), today = ctx.today, ym = ymOf(today);
  const want = GoalMonths.want(s, g, today), acc = GoalMonths.account(s, g);
  const balance = Finance.accountBalance(s, acc), free = GoalView.free(s, acc.id, today), fits = Math.min(Math.max(free, 0), want);
  let pick = fits > 0 ? 'cabe' : 'pular';
  /** como a meta fica se este mês receber só [now] */
  const later = now => `A meta termina em ${Simulator.monthYear(ym + Math.ceil(Math.max(0, g.target - g.saved - now) / g.monthly))}.`;
  const NOTE = { cabe: `O que faltou entra no fim da meta. ${later(fits)}`, tudo: later(want), pular: later(0) };
  const OK = { cabe: `Guardar ${money(fits)}`, tudo: `Guardar ${money(want)}`, pular: `Pular ${month(ym)}` };
  const body = `<form id="f" novalidate><div class="choices" role="radiogroup" aria-label="O que fazer neste mês">
      ${fits > 0 ? choice('pick', 'cabe', true, OK.cabe, 'O que cabe sem faltar para as contas.') : ''}
      ${choice('pick', 'tudo', false, `Guardar os ${money(want)}`, balance < want ? `A conta fica negativa em ${money(want - balance)}.` : `Vão faltar ${money(want - free)} para as contas.`)}
      ${choice('pick', 'pular', fits <= 0, OK.pular, 'Nada sai da conta.')}</div>
    <p class="muted" id="shortNote" aria-live="polite">${esc(NOTE[pick])}</p>
    <div class="sheetActions">${btn('Cancelar', { cls: 'quiet', id: 'shortNo' })}${btn(OK[pick], { submit: true, cls: 'primary', id: 'shortOk' })}</div></form>`;
  openSheet({ ground: 'goal', title: `${money(want)} não cabem neste mês`, focus: 'input[name=pick]:checked',
    subtitle: free > 0 ? `Depois das contas que ainda vencem, sobram ${money(free)} em ${acc.name}.` : `${acc.name} tem ${money(balance)}, e as contas que ainda vencem usam tudo.`,
    body, onMount: d => {
      d.querySelectorAll('input[name=pick]').forEach(i => i.onchange = () => { pick = i.value; d.querySelector('#shortNote').textContent = NOTE[pick]; d.querySelector('#shortOk span').textContent = OK[pick]; });
      d.querySelector('#shortNo').onclick = () => closeSheet();
      d.querySelector('#f').onsubmit = e => {
        e.preventDefault();
        if (pick !== 'tudo' && phoneOnly(pick === 'pular' ? 'Pular um mês' : 'Fechar o mês com menos')) return;
        if (pick === 'pular') { closeSheet(); ctx.replace(GoalMonths.skip(ctx.state, id, ym)); return; }
        const v = pick === 'cabe' ? fits : want;
        if (ctx.commit(GoalMonths.save(ctx.state, id, ym, v, today, pick === 'cabe'))) { closeSheet(); toast(`${money(v)} guardados em ${g.name}`); }
      };
    } });
}

// ------------------------------------------------------------------ a lista
/** "termina em agosto de 2027", com o aviso quando passa do prazo */
function endText(s, g) {
  const plan = Finance.goalPlan(s, g, ctx.today);
  return plan.done ? 'meta atingida' : plan.eta != null ? `termina em ${Simulator.monthYear(plan.eta)}${plan.late ? ' (após o prazo)' : ''}`
    : g.deadline ? `prazo ${brDate(g.deadline)}` : 'sem valor por mês';
}
const goalPct = g => MoneyView.pct(g.saved, g.target);

function monthRow({ g, want, got, skipped }, ym) {
  const label = want > 0 ? 'Guardar' : skipped ? 'Pulado' : 'Guardado';
  const sub = (want > 0 && got > 0 ? `faltam ${money(want)}` : want > 0 ? money(want) : skipped ? 'nada neste mês' : money(got)) + (g.outside ? ' · por fora' : '');
  return `<div class="pRow goalMonth"><span class="meta"><b>${esc(g.name)}</b><small class="num">${esc(sub)}</small></span>
    ${btn(label, { act: want > 0 ? 'goal-save' : 'goal-undo', data: { id: g.id, ym }, cls: want > 0 ? 'ink' : skipped ? 'soft' : 'done', label: want > 0 ? `Guardar ${g.name}` : `${label}: ${g.name}. Desfazer` })}</div>`;
}

export function goalsPage() {
  const s = ctx.state, today = ctx.today, ym = ymOf(today);
  // o que falta guardar neste mês, com o botão que resolve ao lado de cada meta
  const rows = s.goals.filter(g => g.monthly > 0).map(g => { const want = GoalMonths.want(s, g, today), got = GoalMonths.saved(s, g, ym), closed = GoalMonths.isClosed(g, ym); return { g, want, got, closed, skipped: closed && got <= 0 }; })
    .filter(r => r.want > 0 || r.got > 0 || r.closed);
  const left = rows.reduce((n, r) => n + r.want, 0);
  const now = !rows.length ? '' : giant(`${left > 0 ? 'Falta guardar' : 'Guardado'} em ${month(ym)}`, money(left > 0 ? left : rows.reduce((n, r) => n + r.got, 0)))
    + panel(rows.map(r => monthRow(r, ym)), { label: `Guardar em ${month(ym)}` })
    + `<p class="msNote">${left > 0 ? (rows.some(r => !r.g.outside) ? 'O valor sai da conta e vai para a meta. Não conta como despesa.' : 'Você guarda por fora: marcar não mexe no saldo.') : 'Tudo certo neste mês. Toque em Guardado para desfazer.'}</p>`;
  const list = s.goals.map(g => `<button type="button" class="ringRow w-goal" data-act="goal-open" data-id="${attr(g.id)}">
      ${ring(hidden() ? 0 : goalPct(g), 'flag', 'goal', 56)}<span class="meta"><small>${esc(g.name)}</small><b class="num">${money(g.saved)}</b><small>${esc(endText(s, g))}</small></span>
      ${hidden() ? '' : `<b class="tilePct num t-goal">${goalPct(g)}%</b>`}${icon('chevron-right', 18, 'chev')}</button>`).join('');
  return `${backLink('Meu dinheiro', { act: 'page', data: { view: 'money', page: '' } })}<div class="pageTitle"><h2 id="moneyTitle" class="pageH" tabindex="-1">Metas</h2></div>
    <div class="stack narrow">${now}${list || '<p class="panel pad muted">Uma meta ajuda a acompanhar um objetivo, como uma viagem ou uma reserva.</p>'}
    ${btn('Criar meta', { act: 'new-goal', cls: 'primary wide', icon: 'add', iconSize: 18 })}
    ${Features.visible(s, 'simulador') ? panel([panelRow({ act: 'simulator', data: { s: 'save' }, icon: 'science', tone: 'neutral', title: 'E se…?', sub: 'Teste antes de criar uma meta', chevron: true })]) : ''}</div>`;
}

// ------------------------------------------------------------------ uma meta
const SAY = { MISSED: 'não guardado', SKIPPED: 'pulado', FUTURE: 'ainda não chegou' };
function monthCell(c, g, cur) {
  const say = `${month(c.ym)} de ${ymYear(c.ym)}, ${c.state === 'DONE' ? `guardado, ${hidden() ? 'valor oculto' : money(c.amount)}` : c.state === 'CURRENT' ? (c.amount > 0 ? 'guardado em parte' : 'falta guardar') : SAY[c.state]}`;
  const name = month(c.ym), short = (name.length <= 4 ? name : `${name.slice(0, 3)}.`)
    // janeiro de outro ano mostra o ano, para a lista não confundir
    + (ymMonth(c.ym) === 1 && ymYear(c.ym) !== ymYear(cur) ? ` ${ymYear(c.ym) % 100}` : '');
  const inner = `<span class="mDot">${c.state === 'DONE' ? icon('check', 15) : c.state === 'SKIPPED' ? icon('remove', 13) : ''}</span><span>${esc(short)}</span>`;
  const cls = `mCell ${c.state.toLowerCase()}`;
  return c.state === 'FUTURE' ? `<li><span class="${cls}" role="img" aria-label="${attr(say)}">${inner}</span></li>`
    : `<li><button type="button" class="${cls}" data-act="${c.state === 'DONE' || c.state === 'SKIPPED' ? 'goal-undo' : 'goal-save'}" data-id="${attr(g.id)}" data-ym="${c.ym}" aria-label="${attr(say)}">${inner}</button></li>`;
}

/** página de uma meta: quanto já tem, de onde sai o dinheiro e os meses para marcar */
export function goalPage(g) {
  const s = ctx.state, today = ctx.today, ym = ymOf(today), id = { id: g.id };
  const plan = Finance.goalPlan(s, g, today), grid = GoalView.grid(s, g, today), want = GoalMonths.want(s, g, today), got = GoalMonths.saved(s, g, ym);
  const acc = GoalMonths.account(s, g), pct = goalPct(g);
  const due = plan.done || !g.deadline ? '' : plan.pastDue ? `O prazo era ${brDate(g.deadline)}.`
    : plan.late && plan.needed != null ? `Para o prazo de ${brDate(g.deadline)}, precisa de ${money(plan.needed)} por mês.` : `Prazo: ${brDate(g.deadline)}.`;
  const line = [plan.eta != null ? `Termina em ${Simulator.monthYear(plan.eta)}.` : '', due].filter(Boolean).join(' ');
  const head = giant('Guardado na meta', money(g.saved), { side: hidden() ? '' : `<b class="num">${pct}%</b>`, support: esc(plan.done ? `Meta atingida: ${money(g.target)}.` : `Faltam ${money(plan.remaining)} de ${money(g.target)}`) })
    + `<div><span class="usage goalBar${hidden() ? ' sensitive' : ''}" role="img" aria-label="${hidden() ? 'Progresso da meta oculto' : `${pct}% da meta`}"><i style="width:${Math.min(100, pct)}%"></i></span>
      ${line ? `<p class="msNote${plan.late || plan.pastDue ? ' warn' : ''}">${esc(line)}</p>` : ''}</div>`;
  const from = panel([g.outside ? panelRow({ act: 'edit-goal', data: id, icon: 'savings', tone: 'goal', title: 'Guardo por fora', sub: 'Marcar um mês não mexe no saldo', chevron: true })
    : panelRow({ act: 'edit-goal', data: id, icon: 'account-balance', tone: 'accent', title: acc.name, sub: 'O valor sai desta conta', right: `<b class="amount num">${money(Finance.accountBalance(s, acc))}</b>` })]);
  const months = g.monthly > 0 ? `<section class="panel pad" aria-label="Meses da meta"><div class="mHead"><b>${money(g.monthly)} por mês</b><small class="muted">${plan.done ? `${grid.done} guardados` : `${grid.done} de ${grid.done + grid.left}`}</small></div>
      <ul class="mGrid">${grid.cells.map(c => monthCell(c, g, ym)).join('')}</ul>${grid.more ? `<p class="muted small">e mais ${Words.count(grid.more, 'mês', 'meses')}</p>` : ''}</section>`
    : plan.done ? '' : `<section class="panel pad"><p class="muted">Diga quanto quer guardar por mês para marcar os meses aqui.</p>${btn('Escolher o valor por mês', { act: 'edit-goal', data: id, cls: 'ink wide' })}</section>`;
  const data = { id: g.id, ym };
  const main = want > 0 ? `<p class="msNote">${g.outside ? 'Marque quando guardar. O saldo da conta não muda.' : 'Ao marcar, o dinheiro sai da conta e vai para a meta. Não conta como despesa.'}</p>
      ${btn(`Guardar ${money(want)} de ${month(ym)}`, { act: 'goal-save', data, cls: 'primary wide' })}`
    : g.monthly > 0 && (got > 0 || GoalMonths.isClosed(g, ym)) ? `<p class="msNote">${got <= 0 ? 'Você pulou este mês.' : g.outside ? `${money(got)} guardados neste mês.` : `${money(got)} foram para a meta neste mês. O lançamento está em Lançamentos.`}</p>
      ${btn(got > 0 ? `${cap(month(ym))} guardado · desfazer` : 'Voltar a guardar neste mês', { act: 'goal-undo', data, cls: 'done wide' })}` : '';
  return `<div class="goalTop">${backLink('Metas', { act: 'page', data: { view: 'money', page: 'metas' } })}${topPill([['edit-goal', 'edit', 'Editar meta', id]])}</div>
    <div class="pageTitle"><h2 id="moneyTitle" class="pageH" tabindex="-1">${esc(g.name)}</h2></div><div class="stack narrow">${head}${from}${months}${main}</div>`;
}
