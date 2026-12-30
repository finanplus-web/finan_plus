// Finan+ — Copyright (C) 2026 Juscelino Be
// SPDX-License-Identifier: GPL-3.0-or-later
//
// Calendário da aba Lançamentos (visão "Calendário"): o mês em grade com o saldo de cada dia
// e os lançamentos do dia escolhido. As contas ficam em calendar.js (testadas); aqui só o HTML.
// Mesmo comportamento do Finan+ Android (ui/screens/CalendarView.kt).
import { Money, ymOf } from './core.js';
import { Totals } from './totals.js';
import { ScreenRules } from './screenrules.js';
import { MonthCalendar } from './calendar.js';
import { icon } from './icons.js';
import { esc, attr, btn, toneTile, giant, stat, statGrid } from './ui.js';
import { ctx, money, hidden } from './ctx.js';
import { txRow } from './screens.js';

/** mês e dia iniciais: o mês de hoje, com hoje escolhido */
export function calDefaults() {
  if (ctx.cal.ym == null) { ctx.cal.ym = ymOf(ctx.today); ctx.cal.day = ctx.today; }
}

export function calendarView() {
  calDefaults();
  const s = ctx.state, today = ctx.today, ym = ctx.cal.ym;
  const days = MonthCalendar.build(s, ym, today);
  const T = Totals.month(s, ym, today), grid = calCard(days, ym, today);
  const totals = monthTotals(T);
  const sel = ctx.cal.day && ymOf(ctx.cal.day) === ym ? ctx.cal.day : null;
  const day = sel ? dayBox(sel, days.get(sel), today)
    : `<div class="empty panel"><span>Toque num dia para ver os lançamentos dele.</span></div>`;
  return ctx.cols === 1 ? `<div class="stack">${totals}${grid}${day}</div>` : `<div class="calLayout"><div class="stack">${totals}${grid}</div><div>${day}</div></div>`;
}

function calCard(days, ym, today) {
  const cells = MonthCalendar.cells(ym).map(d => d ? dayCell(d, days.get(d), today) : '<span class="calEmpty" aria-hidden="true"></span>').join('');
  return `<section class="calCard panel" aria-label="Calendário de ${attr(MonthCalendar.monthTitle(ym))}">
    <div class="calHead">
      ${roundBtn('chevron-left', 'Mês anterior', 'cal-shift', { d: -1 })}
      <div class="calTitle"><h3 aria-live="polite">${esc(MonthCalendar.monthTitle(ym))}</h3>
        ${ym !== ymOf(today) ? btn('Voltar para hoje', { act: 'cal-today', cls: 'link small' }) : ''}</div>
      ${roundBtn('chevron-right', 'Próximo mês', 'cal-shift', { d: 1 })}
    </div>
    <div class="calWeek" aria-hidden="true">${MonthCalendar.WEEK_HEADER.map(w => `<span>${w}</span>`).join('')}</div>
    <div class="calGrid">${cells}</div>
    <div class="calLegend" aria-hidden="true"><span><i class="dot income"></i>Receita</span><span><i class="dot expense"></i>Despesa</span>
      <span><i class="dot card"></i>Cartão</span><span><i class="dot goal"></i>Meta</span><span>${icon('warning', 13, 'red')}Em atraso</span></div>
    <p class="srOnly">Toque num dia para ver os lançamentos. Toque de novo no dia escolhido, ou toque e segure, para lançar nessa data.</p>
  </section>`;
}

export const roundBtn = (ic, label, act, data = {}, cls = '') =>
  `<button type="button" class="roundBtn${cls ? ' ' + cls : ''}" data-act="${act}"${Object.entries(data).map(([k, v]) => ` data-${k}="${attr(v)}"`).join('')} aria-label="${attr(label)}">${icon(ic, 22)}</button>`;

function dayCell(d, day, today) {
  const sel = d === ctx.cal.day, cls = ['calDay', sel && 'sel', d === today && 'today', d < today && 'past'].filter(Boolean).join(' ');
  // 1.11: todo valor do dia com sinal ("−489", "+1,1 mil"); dia só com reserva para meta: "−100" no âmbar das metas
  const dv = hidden() ? null : ScreenRules.calDayValue(day);
  const val = dv ? `<span class="v num ${dv.tone === 'goal' ? 'goalTxt' : dv.tone}">${esc(dv.text)}</span>` : '';
  const dots = day?.marks.length ? `<span class="dots">${day.marks.map(m => `<i class="dot ${m}"></i>`).join('')}</span>` : '';
  return `<button type="button" class="${cls}" data-act="cal-day" data-date="${d}" data-id="${d}" aria-pressed="${sel}"
    aria-label="${attr(MonthCalendar.describe(d, day, today, hidden()) + (sel ? '. Toque de novo para lançar nesta data' : ''))}">
    ${day?.overdue ? `<span class="warn">${icon('warning', 11)}</span>` : ''}<span class="n">${+d.slice(8, 10)}</span>${val}${dots}</button>`;
}

/** os mesmos totais da lista (glossário único): o previsto do mês e, embaixo, o que falta receber e pagar (+ metas) */
function monthTotals(t) {
  const past = t.whenIs === Totals.WHEN.PAST;
  const cells = past ? [stat('arrow-upward', 'inc', 'Entrou', money(t.realizedIn)), stat('arrow-downward', 'exp', 'Saiu da conta', money(t.realizedOut + t.goalsSaved))]
    : [stat('arrow-upward', 'inc', 'Falta receber', money(t.toReceive)), stat('arrow-downward', 'exp', t.goalsPlanned > 0 ? 'Falta pagar + metas' : 'Falta pagar', money(t.toPay + t.goalsPlanned))];
  return `<section class="stack" aria-label="Totais do mês">${giant(past ? 'Saldo no fim do mês' : 'Previsto no fim do mês', money(t.closing), { center: true, cls: t.closing < 0 ? 'negative' : '' })}${statGrid(cells)}</section>`;
}

function dayBox(d, day, today) {
  const n = day?.count || 0;
  const count = n === 0 ? 'Sem lançamentos' : n === 1 ? '1 lançamento' : `${n} lançamentos`;
  const net = day?.flowNet ?? day?.net ?? 0, hasFlow = day && (day.hasFlow ?? !!(day.income || day.expense));
  const netTxt = hidden() || !day || !hasFlow ? '' : ` · resultado das movimentações ${net > 0 ? '+ ' : net < 0 ? '− ' : ''}${Money.format(Math.abs(net))}`;
  const goalsTxt = hidden() || !day?.goals ? '' : `<small class="dayGoals ${day.goals > 0 ? 'goalTxt' : 'green'}">${icon('flag', 14)}${esc(day.goals > 0 ? `${Money.format(day.goals)} em metas` : `${Money.format(-day.goals)} retirados de metas`)}</small>`;
  const forecast = d >= today ? (() => {
    const f = Totals.forecastAt(ctx.state, d, today);
    return `<div class="forecastRow"><span>Saldo previsto ao fim do dia</span><b class="num${f < 0 ? ' negative' : ''}">${money(f)}</b></div>`;
  })() : '';
  const rows = day && n ? day.txs.map(t => txRow(t, { noDate: true })).join('') + day.invoices.map(invoiceRow).join('') : '';
  return `<section class="calDayBox stack" aria-label="Lançamentos do dia"><div class="dayBlock w-accent">
    <h3>${esc(d === today ? 'Hoje, ' + MonthCalendar.dayTitle(d, today).toLowerCase() : MonthCalendar.dayTitle(d, today))}</h3><small>${esc(n ? count + netTxt : 'Nada neste dia. Use Receita ou Despesa para lançar algo com esta data.')}</small>${goalsTxt}${forecast}
    <div class="dayBtns">${btn('Receita', { act: 'new-tx', data: { kind: 'income', date: d }, icon: 'arrow-upward', iconSize: 18, cls: 'ink' })}${btn('Despesa', { act: 'new-tx', data: { kind: 'expense', date: d }, icon: 'arrow-downward', iconSize: 18, cls: 'ink' })}</div></div>
    ${rows ? `<div class="panel txPanel">${rows}</div>` : ''}
    <p class="msNote">Inclui o que ainda está pendente, as faturas no vencimento e, nos próximos meses, as recorrências previstas. Compras no cartão aparecem no dia, mas só contam na fatura.</p></section>`;
}

/** fatura em aberto que vence no dia; toque abre "Pagar fatura" */
function invoiceRow(i) {
  return `<button type="button" class="tx expense invoiceRow" data-act="pay-invoice" data-id="${attr(i.cardId)}" data-due="${attr(i.due)}">
    ${toneTile('credit-card', 'card', 40)}
    <span class="meta"><b>Fatura ${esc(i.cardName)}</b><small>${i.overdue ? '<span class="red">Vencida · em aberto</span>' : 'Vence neste dia · toque para pagar'}</small></span>
    <span class="amount num">− ${money(i.amount)}</span></button>`;
}
