// Finan+ — Copyright (C) 2026 Juscelino Be
// SPDX-License-Identifier: GPL-3.0-or-later
//
// Telas do Finan+ web: Início, Lançamentos, Meu dinheiro, Resumo (relatórios), Assistente e Ajustes.
// Cada tela só gera HTML; os cliques passam por data-act (tratados em app.js).
// No computador as telas se dividem em 2 ou 3 colunas (ctx.cols); no celular, uma.
import { Finance, isCard, isGoal, isTransfer, isRefund, Transfers, isProjected, Projection, ymOf, ymFirst, ymLast, addDays, brDate, brMonthYear, MONTHS, MONTHS_SHORT, THEMES, dom, themeLabel, AUTOLOCK_OPTIONS, account, card, CARD_PAYMENT_CAT, Money, Features, FEATURES, isIsolated } from './core.js';
import { qrSvg } from './donation.js';
import { Insights, Ask, ASK_EXAMPLES, Categorizer, Text, INSIGHT_LABELS } from './assist.js';
import { icon } from './icons.js';
import { esc, attr, btn, eyebrow, why, check, openSheet, closeSheet, toneTile, backLink, selectField, dangerText, giant, stat, statGrid, tile, tileGrid, panel, panelRow, screenHead, topPill } from './ui.js';
import { ctx, money, hidden, catIcon, catTone, catColors, APP_VERSION } from './ctx.js';
import { MoneyView } from './moneyview.js';
import { Totals } from './totals.js';
import { HomeAdvice } from './homeadvice.js';
import { SummaryView } from './summaryview.js';
import { ScreenRules } from './screenrules.js';
import { TxForm } from './txform.js';
import { Words } from './words.js';
import { MonthCalendar, Period } from './calendar.js';
import { PeriodCompare } from './simulator.js';
import { NotifyRules } from './notifyrules.js';
import { calendarView, roundBtn } from './calendarview.js';
import * as AutoBackup from './autobackup.js';

const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const cols = (...c) => ctx.cols === 1 ? c.flat().join('') : `<div class="cols cols${c.length}">${c.map(x => `<div class="col">${x.join('')}</div>`).join('')}</div>`;
export const assistOn = () => ctx.device.assistTips || ctx.device.assistAsk;
const visibleTips = (all) => all.filter(t => !ctx.device.dismissedTips.includes(t.id));

// ================================================================== Início (Android 1.10/1.11; INICIO.md)
/** valor com sinal colado ("+R$ 792,22", "−R$ 10,00"), para comparações */
const signedMoney = c => (c >= 0 ? '+' : '−') + Money.format(Math.abs(c));
/** "dd/MM" */
const dm = d => `${d.slice(8, 10)}/${d.slice(5, 7)}`;
/** saldo no fim do mês anterior (null sem lançamentos antes deste mês): a base do chip "vs. outubro" */
function prevMonthEnd(s, ym) {
  const first = ymFirst(ym);
  return s.txs.some(t => t.date < first) ? Finance.balanceAt(s, ymLast(ym - 1)) : null;
}
/** tom do ícone de um lançamento: o da categoria; meta em âmbar, cartão em lilás, previsto e transferência neutros */
export const txTone = (t, neutral = false) => neutral ? 'neutral' : isTransfer(t) ? 'accent' : isGoal(t) ? 'goal' : t.cardPayment ? 'card' : catTone(TxForm.displayCategory(t.category));
const txIcon = t => isGoal(t) ? 'flag' : isTransfer(t) ? 'transfer' : t.cardPayment ? 'credit-card' : catIcon(TxForm.displayCategory(t.category));
const eye = () => ['toggle-privacy', ctx.state.privacy ? 'visibility-off' : 'visibility', ctx.state.privacy ? 'Mostrar valores financeiros' : 'Ocultar valores financeiros'];

/**
 * Início ("Saldo gigante"): o saldo solto no fundo colorido com o previsto embaixo, recebidos e gastos do mês, a conta
 * mais urgente com o botão que resolve, um bloco por assunto (fatura, limite e metas), os vencimentos e o Assistente.
 */
export function homeView() {
  const s = ctx.state, today = ctx.today, ym = ymOf(today);
  // saldo e previsto sem as contas isoladas (SALDO-ISOLADO.md); recebidos, gastos e vencimentos são de todas
  const t = Totals.month(Finance.homeView(s), ym, today), bal = t.opening, fut = t.closing, fl = Finance.monthFlow(s, ym);
  const firstDay = !s.txs.length;
  const forecast = `<span class="fcLine">Previsto em ${dm(ymLast(ym))}: <b class="num${fut < 0 ? ' negative' : ''}">${money(fut)}</b><button type="button" class="infoBtn" data-act="forecast-info" aria-label="Como o saldo previsto é calculado">${icon('info', 18)}</button></span>`;
  const hero = `<section class="stack" aria-label="Saldo">${giant('Saldo atual', money(bal), { cls: bal < 0 ? 'negative' : '', support: firstDay ? 'Lance o que entrou ou saiu e o Finan+ faz as contas.' : forecast })}
    ${firstDay ? '' : statGrid([stat('arrow-upward', 'inc', 'Recebidos', money(fl.income)), stat('arrow-downward', 'exp', 'Gastos', money(fl.expense))])}${isolatedStrip(s)}</section>`;
  const start = firstDay ? panel([
    panelRow({ act: 'new-tx', data: { kind: 'income' }, icon: 'arrow-upward', tone: 'inc', title: 'Lançar uma receita', sub: 'Por exemplo, o salário', chevron: true }),
    panelRow({ act: 'new-tx', data: { kind: 'expense' }, icon: 'arrow-downward', tone: 'exp', title: 'Lançar uma despesa', sub: 'Por exemplo, o mercado', chevron: true }),
    !s.cards.length && Features.visible(s, 'cartoes') && panelRow({ act: 'new-card', icon: 'credit-card', tone: 'card', title: 'Cadastrar um cartão', sub: 'Para acompanhar a fatura', chevron: true }),
  ]) : '';
  const groups = HomeAdvice.upcoming(s, today, 4);
  const attention = groups.length ? attentionBlock(groups[0]) : '';
  const tiles = homeTiles(), due = dueCard(groups, Totals.goalsPlanned(s, ym, today)), assist = homeAssistCard();
  const body = ctx.cols === 1 ? hero + attention + start + tiles + due + assist : cols([hero, attention, start, tiles], [due, assist]);
  return `<h2 id="homeTitle" class="srOnly">Início</h2><div class="stack">${body}</div>`;
}

/** o dinheiro das contas isoladas não some da vista: a faixa leva a Contas e cartões */
function isolatedStrip(s) {
  const n = s.accounts.filter(isIsolated).length;
  return n ? `<button type="button" class="isoStrip" data-act="page" data-view="money" data-page="contas">${icon('savings', 20, 'fill')}<span>${esc(`${money(Finance.isolatedBalance(s))} em ${Words.count(n, 'conta', 'contas')} fora do saldo`)}</span>${icon('chevron-right', 18, 'chev')}</button>` : '';
}

/** quando vence, em palavras: "Venceu em 6 de dezembro", "Vence hoje" */
const dayName = d => `${dom(d)} de ${MONTHS[(ymOf(d)) % 12]}`;
/** a conta mais urgente, com o botão que resolve ("Já paguei" ou "Pagar fatura") */
function attentionBlock(g) {
  const r = g.items[0], today = ctx.today, tx = r.invoice ? null : ctx.state.txs.find(x => x.id === r.refId);
  const when = g.date < today ? `Venceu em ${dayName(g.date)}` : g.date === today ? 'Vence hoje' : g.date === addDays(today, 1) ? 'Vence amanhã' : `Vence em ${dayName(g.date)}`;
  const pay = r.invoice ? btn('Pagar fatura', { act: 'pay-invoice', data: { id: r.refId, due: r.date }, cls: 'ink' })
    : tx ? btn('Já paguei', { act: 'toggle-paid', data: { id: tx.id }, cls: 'ink', label: `Já paguei: ${Words.ordinal(r.title)}` }) : '';
  return `<section class="panel attention" aria-label="Conta mais urgente"><button type="button" class="attInfo" data-act="${r.invoice ? 'pay-invoice' : 'edit-tx'}" data-id="${attr(r.refId)}"${r.invoice ? ` data-due="${attr(r.date)}"` : ''}>
    <small class="${g.date <= today ? 'red' : ''}">${esc(when)}</small><b>${esc(Words.ordinal(r.title))}</b><span class="num">${money(r.amount)}</span></button>${pay}</section>`;
}

/** fatura, limite mais apertado e metas: um bloco por assunto, que passam para o lado */
function homeTiles() {
  const s = ctx.state, today = ctx.today, h = hidden(), on = id => Features.visible(s, id), out = [];
  const inv = on('cartoes') ? MoneyView.cards(s, today).find(r => r.invoice) : null;
  if (inv) {
    const d = inv.daysToDue;
    out.push(tile({ act: 'card-detail', data: { id: inv.card.id }, icon: 'credit-card', tone: 'card', label: `Fatura ${inv.card.name}`, value: money(inv.open), hide: h, pct: inv.card.limit > 0 ? inv.pct : null,
      sub: d < 0 ? 'vencida' : d === 0 ? 'vence hoje' : d === 1 ? 'vence amanhã' : `vence em ${d} dias` }));
  }
  if (on('limites') && s.limits.size) {
    const usage = Finance.budgetUsage(s, ymOf(today));
    const [cat, lim] = [...s.limits].filter(([, l]) => l > 0).sort((a, b) => (usage.get(b[0]) || 0) / b[1] - (usage.get(a[0]) || 0) / a[1])[0] ?? [];
    if (cat != null) {
      const u = usage.get(cat) || 0, left = lim - u;
      out.push(tile({ act: 'page', data: { view: 'money', page: 'limites' }, icon: 'speed', tone: left < 0 ? 'exp' : 'accent', label: 'Limite', value: Words.ordinal(cat), hide: h, pct: Math.max(0, u * 100 / lim), sub: left < 0 ? `passou ${money(-left)}` : `${money(left)} livres` }));
    }
  }
  if (on('metas')) for (const g of s.goals) {
    const left = Math.max(0, g.target - g.saved);
    out.push(tile({ act: 'goal-open', data: { id: g.id }, icon: 'flag', tone: 'goal', label: g.name, value: money(left === 0 ? g.target : left), hide: h, pct: g.target > 0 ? Math.min(100, g.saved * 100 / g.target) : null, sub: left === 0 ? 'meta completa' : 'para completar' }));
  }
  return out.length ? `<div class="carousel n${Math.min(3, out.length)}" role="group" aria-label="Fatura, limite e metas">${out.join('')}</div>` : '';
}

/** folha do botão "info" do previsto: o valor, a explicação e a conta (só quando fecha com os números da tela) */
export function forecastInfo() {
  const s = Finance.homeView(ctx.state), today = ctx.today, ym = ymOf(today), t = Totals.month(s, ym, today);
  const math = hidden() ? null : ScreenRules.forecastMath(t);
  const prev = prevMonthEnd(s, ym), diff = t.closing - (prev ?? 0);
  const row = (l, v, sign = '', cls = '') => `<div class="msLine"><span>${esc(l)}</span><b class="num ${cls}">${sign}${money(v)}</b></div>`;
  openSheet({ title: `Previsto em ${dm(ymLast(ym))}`, subtitle: 'A conta, passo a passo.', body: `${giant('Previsto', money(t.closing), { cls: t.closing < 0 ? 'negative' : '', support: prev === null || hidden() ? '' : esc(`${signedMoney(diff)} comparado ao fim de ${MONTHS[(ym - 1) % 12]}`) })}
    ${math ? `<section class="panel pad">${row('Saldo de hoje', t.opening)}${row('A receber', t.toReceive, '+ ', 'green')}${row('A pagar', t.toPay, '− ', 'red')}${t.goalsPlanned > 0 ? row('Para as metas', t.goalsPlanned, '− ', 'goalTxt') : ''}
      <div class="msLine total"><span>Previsto</span><b class="num${t.closing < 0 ? ' red' : ''}">${money(t.closing)}</b></div></section>` : ''}
    <p class="muted">Considera valores pendentes (inclusive atrasados), faturas, recorrências e os aportes planejados nas metas que ainda faltam neste mês. O que você já guardou numa meta já saiu do saldo e não é descontado de novo.</p>
    <div class="sheetActions">${btn('Entendi', { cls: 'primary', id: 'infoOk' })}</div>`,
  onMount: d => { d.querySelector('#infoOk').onclick = () => closeSheet(); } });
}

/** Próximos vencimentos num painel só: a conta mais urgente já está no bloco de cima; aqui ficam as seguintes */
/** "PRÓXIMO MÊS · 12 DE JANEIRO DE 2027" → "12 de janeiro de 2027"; os outros só perdem as maiúsculas */
const dueSub = label => { const t = label.toLowerCase().replace(/^próximo mês · /, ''); return t[0].toUpperCase() + t.slice(1); };

function dueCard(groups, goalsPlanned) {
  const s = ctx.state, today = ctx.today, ym = ymOf(today), planned = Features.visible(s, 'metas') ? goalsPlanned : 0;
  const rest = groups.flatMap(g => g.items.map(r => [r, g])).slice(1);
  if (!groups.length && !planned) return `<section class="panel pad emptyDue"><p class="okLine">${icon('check', 20, 'green')}<b>Nenhum pagamento pendente</b></p><p class="muted">Quando houver uma conta ou fatura, ela aparecerá aqui.</p></section>`;
  if (!rest.length && !planned) return '';
  const row = ([r, g]) => panelRow({ act: r.invoice ? 'pay-invoice' : 'edit-tx', data: r.invoice ? { id: r.refId, due: r.date } : { id: r.refId }, icon: r.invoice ? 'credit-card' : catIcon(TxForm.displayCategory(r.category)),
    tone: r.invoice ? 'card' : g.overdue ? 'exp' : catTone(TxForm.displayCategory(r.category)), title: Words.ordinal(r.title), sub: dueSub(ScreenRules.dueGroupLabel(g, today)),
    right: `<b class="amount num${g.overdue ? ' red' : ''}">${money(r.amount)}</b>`, aria: `${Words.ordinal(r.title)}, ${money(r.amount)}, ${brDate(r.date)}. Abrir o pagamento` });
  const goals = planned ? panelRow({ act: 'page', data: { view: 'money', page: 'metas' }, icon: 'flag', tone: 'goal', title: 'Guardar nas metas', sub: MonthCalendar.dayTitle(ymLast(ym), today), right: `<b class="amount num">${money(planned)}</b>` }) : '';
  const more = `<button type="button" class="btn link" data-act="open-moves" data-from="${ymFirst(ym)}" data-to="${ymLast(ym)}">Ver todos</button>`;
  return panel([...rest.filter(x => !x[1].nextMonth).map(row), goals, ...rest.filter(x => x[1].nextMonth).map(row)], { title: 'Próximos vencimentos', action: more });
}

/** Assistente no Início: um aviso só (HomeAdvice.risk), senão a frase mais útil que não repete os blocos, senão a dica principal */
function homeAssistCard() {
  if (!Features.visible(ctx.state, 'assistente')) return ''; // Assistente oculto (Ajustes › Recursos do app)
  const d = ctx.device;
  if (!assistOn()) return '';
  const s = ctx.state, today = ctx.today;
  let txt = 'Pergunte sobre seus gastos.', tone = 'accent';
  if (d.assistTips) {
    const risk = HomeAdvice.risk(s, today);
    if (risk) { tone = 'exp'; txt = ScreenRules.riskParts(risk, hidden()).map(p => p.tone ? `<b class="${p.tone === 'neg' ? 'red' : 'green'}">${esc(p.text)}</b>` : esc(p.text)).join(''); }
    else {
      const rep = Insights.report(s, today, money), line = [...rep.highlights, ...rep.lines].find(l => !HomeAdvice.repeatsCards(l));
      const tip = visibleTips(Insights.tips(s, today, money))[0];
      txt = esc(line ?? (tip ? `${tip.title}: ${tip.text}` : 'Veja o resumo do mês e as dicas.'));
    }
  }
  return `<section class="panel assistRow" aria-label="Assistente"><button type="button" class="pRow" data-act="go" data-view="assist"${d.assistTips ? '' : ' data-focus="ask"'}>
    ${toneTile(tone === 'exp' ? 'warning' : 'auto-awesome', tone, 40)}<span class="meta"><b>Assistente</b><small>${txt}</small></span></button>${featureMenu('assistente')}</section>`;
}

export function tipItem(t, o = {}) {
  const canOpen = t.query != null || t.from != null;
  return `<article class="tip w-goal${o.dismissed ? ' dismissed' : ''}">
    <div class="tipHead"><span class="tipType">${esc(INSIGHT_LABELS[t.type])}</span>
      ${o.dismissed ? btn('Mostrar de novo', { act: 'restore-tip', data: { id: t.id }, cls: 'link small' }) : btn('', { act: 'dismiss-tip', data: { id: t.id }, cls: 'icon tiny', icon: 'close', iconSize: 16, label: 'Dispensar dica' })}</div>
    <b>${esc(t.title)}</b><p>${esc(t.text)}</p>
    <div class="tipFoot">${why(t.why)}${canOpen && !o.dismissed ? btn('Ver lançamentos', { act: 'open-moves', data: { q: t.query ?? '', from: t.from ?? '', to: t.to ?? '' }, cls: 'link small', icon: 'chevron-right', iconSize: 16 }) : ''}</div></article>`;
}

// Meu dinheiro: moneyscreens.js (resumo, alerta de meta e as páginas Contas e cartões, Dívidas, Limites, Metas e Categorias)
export { moneyView } from './moneyscreens.js';

// ================================================================== Lançamentos
export function movesDefaults() {
  const ym = ymOf(ctx.today);
  if (!ctx.moves.from && !ctx.moves.to && !ctx.moves.all) { ctx.moves.from = ymFirst(ym); ctx.moves.to = ymLast(ym); }
}
export function filteredTxs() {
  const f = ctx.moves, q = Text.fold(f.q);
  // recorrências previstas dos meses que ainda não chegaram (só com fim de período; não são gravadas)
  const projected = f.to ? Projection.between(ctx.state, f.from || ctx.today, f.to, ctx.today) : [];
  return [...ctx.state.txs, ...projected].filter(t => (!f.from || t.date >= f.from) && (!f.to || t.date <= f.to)
    && (!f.kind || t.kind === f.kind) && (!f.st || (f.st === 'paid' ? t.paid : !t.paid))
    && (!q || Text.fold(t.desc + ' ' + t.category + ' ' + (t.note ?? '')).includes(q)))
    .sort((a, b) => a.date < b.date ? 1 : a.date > b.date ? -1 : 0);
}

/** chave Lista | Calendário numa pílula branca (a ativa na cor do texto) */
function viewSwitch() {
  const v = ctx.movesView;
  const b = (id, label) => `<button type="button" role="tab" data-act="moves-view" data-v="${id}" aria-selected="${v === id}" aria-label="Visualização em ${label.toLowerCase()}" class="${v === id ? 'selected' : ''}">${label}</button>`;
  return `<div class="viewSwitch" role="tablist" aria-label="Modo de exibição">${b('list', 'Lista')}${b('calendar', 'Calendário')}</div>`;
}

/** ‹ Outubro de 2026 › (as setas andam um mês inteiro) */
const monthArrows = (label, act = 'moves-shift') => `<div class="monthArrows">${roundBtn('chevron-left', 'Mês anterior', act, { d: -1 })}
  <h3 class="periodLabel" aria-live="polite">${esc(label)}</h3>${roundBtn('chevron-right', 'Próximo mês', act, { d: 1 })}</div>`;

/** filtros de um toque: Receitas/Despesas combinam com Pendentes; "Realizados" fica em Período e filtros */
function filterChips() {
  const f = ctx.moves;
  const chip = (c, label, on) => `<button type="button" class="chip${on ? ' on' : ''}" data-act="moves-chip" data-c="${c}" aria-pressed="${on}">${label}</button>`;
  return `<div class="chips" role="group" aria-label="Filtros">${chip('all', 'Todos', !f.kind && !f.st)}${chip('income', 'Receitas', f.kind === 'income')}${chip('expense', 'Despesas', f.kind === 'expense')}${chip('pending', 'Pendentes', f.st === 'pending')}</div>`;
}

export function movesView() {
  movesDefaults();
  const f = ctx.moves;
  // Calendário oculto (Ajustes › Recursos do app): só a lista, sem o seletor
  const calOn = Features.visible(ctx.state, 'calendario'), cal = calOn && ctx.movesView === 'calendar';
  // destacado quando há período livre ou "Realizados" (o que os botões rápidos não mostram)
  const custom = Period.fullMonth(f.from, f.to) == null || f.st === 'paid';
  const tools = cal ? '' : topPill([ctx.cols === 1 && ['moves-search', 'search', 'Buscar', {}, f.searchOpen || f.q ? 'on' : ''], ['moves-filters', 'tune', custom ? 'Período e filtros (filtro ativo)' : 'Período e filtros', {}, custom ? 'on' : '']]);
  const title = `<div class="movesHead"><h2 id="movesTitle" class="${calOn ? 'srOnly' : 'screenTitle'}">Lançamentos</h2>${calOn ? viewSwitch() : ''}${tools}</div>`;
  if (cal) return title + calendarView();
  const search = `<div class="searchField" id="movesSearch"${ctx.cols === 1 && !f.searchOpen && !f.q ? ' hidden' : ''}>${icon('search', 20)}<input id="q" type="search" placeholder="Buscar descrição, categoria ou anotação" aria-label="Buscar lançamentos (descrição, categoria ou anotação)" value="${attr(f.q)}" maxlength="60">
    <button type="button" class="searchX" data-act="moves-search-clear" aria-label="Limpar a busca">${icon('close', 20)}</button></div>`;
  const head = `${ctx.cols === 1 ? search : ''}${monthArrows(Period.label(f.from, f.to))}<div id="movesTotals"></div>${ctx.cols === 1 ? '' : search}${filterChips()}`;
  const list = `<section class="listSection" aria-label="Lançamentos do período"><div id="periodTransactions"></div></section>`;
  return title + (ctx.cols === 1 ? head + list : `<div class="movesGrid"><aside class="movesAside">${head}</aside><div>${list}</div></div>`);
}

export function movesData() {
  const all = filteredTxs(), f = ctx.moves, today = ctx.today;
  const filtered = !!(f.kind || f.st || String(f.q || '').trim());
  const ym = Period.fullMonth(f.from, f.to);
  // mês inteiro sem filtro: os números do glossário único (os mesmos do Início, do calendário e do Resumo)
  const totals = ym != null && !filtered ? monthSummaryHtml(Totals.month(ctx.state, ym, today), !!ctx.device.accumulateBalance) : periodSummaryHtml(all);
  // lista agrupada por dia (mais recentes primeiro), com o total de cada dia pela mesma regra do calendário
  const shown = all.slice(0, f.limit), groups = [];
  for (const t of shown) { const g = groups.at(-1); if (g && g.date === t.date) g.txs.push(t); else groups.push({ date: t.date, txs: [t] }); }
  const lead = d => { const t = MonthCalendar.dayTitle(d, today), w = d === today ? 'Hoje' : d === addDays(today, -1) ? 'Ontem' : d === addDays(today, 1) ? 'Amanhã' : ''; return w ? `${w}, ${t.charAt(0).toLowerCase()}${t.slice(1)}` : t; };
  const rows = groups.map(g => `<h4 class="dayHead"><span>${esc(lead(g.date))}</span>${dayTotalHtml(Period.dayTotal(g.txs))}</h4>${g.txs.map(t => txRow(t, { noDate: true })).join('')}`).join('');
  return {
    totals, count: all.length,
    list: rows ? `<div class="panel txPanel">${rows}</div>` + (all.length > shown.length ? btn(`Mostrar mais (${all.length - shown.length} restantes)`, { act: 'moves-more', cls: 'soft wide' }) : '')
      : String(f.q || '').trim() ? `<div class="empty panel">${toneTile('search', 'accent', 60)}<b>Nenhum lançamento encontrado</b><span>Tente outra palavra ou troque o mês. A busca procura na descrição, na categoria e nas anotações.</span></div>`
        : f.st === 'pending' ? `<div class="empty panel">${toneTile('check', 'inc', 60)}<b>Nada pendente neste período</b><span>Tudo o que está lançado já foi pago ou recebido.</span></div>`
        : `<div class="empty panel">${toneTile('view-list', 'accent', 60)}<b>Nenhum lançamento neste período</b><span>Troque o mês ou ajuste os filtros. Você também pode começar por aqui:</span>
        <div class="btnGrid">${btn('Receita', { act: 'new-tx', data: { kind: 'income' }, icon: 'arrow-upward', iconSize: 18, cls: 'ink' })}${btn('Despesa', { act: 'new-tx', data: { kind: 'expense' }, icon: 'arrow-downward', iconSize: 18, cls: 'ink' })}</div></div>`,
  };
}

/**
 * Resumo do mês (MonthSummary.kt): um número em destaque e as linhas rotuladas que somam até ele; frase neutra.
 * [accumulate] = "Cálculo do saldo › Acumular saldo entre os meses": desligada, o destaque é o resultado do mês.
 */
export function monthSummaryHtml(t, accumulate) {
  const past = t.whenIs === Totals.WHEN.PAST;
  const [title, main] = accumulate && past ? ['Saldo no fim do mês', t.closing] : accumulate ? ['Previsto no fim do mês', t.closing]
    : past ? ['Resultado do mês', t.result] : [t.resultForecast < 0 ? 'Deve faltar no mês' : 'Deve sobrar no mês', t.resultForecast];
  // as partes que somam até o número de cima; o que é zero não ocupa lugar
  const cells = [];
  if (accumulate) cells.push(stat('account-balance', 'accent', t.whenIs === 'CURRENT' ? 'Saldo atual' : t.whenIs === 'FUTURE' ? 'Previsto no início do mês' : 'Saldo no início do mês', money(t.opening), { cls: t.opening < 0 ? 'red' : '' }));
  if (past || !accumulate) {
    cells.push(stat('arrow-upward', 'inc', 'Entrou', money(t.realizedIn)), stat('arrow-downward', 'exp', 'Saiu da conta', money(t.realizedOut)));
    if (t.goalsSaved !== 0) cells.push(stat('flag', 'goal', 'Guardado em metas', money(t.goalsSaved)));
  }
  if (t.toReceive > 0) cells.push(stat('payments', past ? 'neutral' : 'inc', past ? 'Ficou a receber' : 'Falta receber', money(t.toReceive)));
  if (t.toPay > 0) cells.push(stat('receipt-long', past ? 'neutral' : 'exp', past ? 'Ficou a pagar' : 'Falta pagar', money(t.toPay)));
  if (!past && t.goalsPlanned > 0) cells.push(stat('flag', 'goal', 'Para as metas', money(t.goalsPlanned)));
  // frase informativa, sem julgamento
  const F = Money.format;
  const note = accumulate && !hidden() && !past && (t.realizedOut > 0 || t.goalsSaved > 0)
    ? (t.realizedOut > 0 && t.goalsSaved > 0 ? `Já saíram ${F(t.realizedOut)} este mês e ${F(t.goalsSaved)} foram para metas.`
      : t.realizedOut > 0 ? `Já saíram ${F(t.realizedOut)} este mês.` : `${F(t.goalsSaved)} foram para metas este mês.`) + ' As compras no cartão contam pela fatura.' : '';
  const once = accumulate && !past && t.goalsPlanned === 0 && t.goalsSaved > 0 ? 'O que já foi guardado em metas já está fora do saldo atual.' : '';
  return `<section class="stack" aria-label="Resumo do mês">${giant(title, money(main), { center: true, cls: main < 0 ? 'negative' : '' })}${statGrid(cells)}
    ${note || once ? `<p class="msNote">${esc(note)}${note && once ? '<br>' : ''}${esc(once)}</p>` : ''}</section>`;
}

/** período livre ou com filtro: receitas, despesas e saldo do que está na lista (como antes) */
function periodSummaryHtml(all) {
  const fl = Finance.flow(all), pend = Period.pending(all);
  const acc = movesAccumulated();
  const bal = acc ? acc.balance : fl.income - fl.expense;
  const forecast = acc ? acc.forecast : bal + pend.toReceive - pend.toPay, hasPend = acc ? forecast !== bal : pend.toReceive > 0 || pend.toPay > 0;
  return `<section class="stack" aria-label="Resumo do período">${giant('Saldo', money(bal), { center: true, cls: bal < 0 ? 'negative' : '', support: hasPend ? `previsto <b class="num">${money(forecast)}</b>` : '' })}
    ${statGrid([stat('arrow-upward', 'inc', 'Receitas', money(fl.income)), stat('arrow-downward', 'exp', 'Despesas', money(fl.expense)),
      pend.toReceive > 0 && stat('payments', 'inc', 'Falta receber', money(pend.toReceive)), pend.toPay > 0 && stat('receipt-long', 'exp', 'Falta pagar', money(pend.toPay))])}
    ${!hidden() && (fl.income > 0 || fl.expense > 0) ? `<p class="msNote">${esc(resultText(fl))}</p>` : ''}
    ${acc ? '<p class="msNote">Saldo acumulado: inclui o saldo das contas que vem dos meses anteriores.</p>'
      : ctx.device.accumulateBalance ? '<p class="msNote">Com filtro, o saldo mostra só este período (sem acumular).</p>' : ''}</section>`;
}

/** "Acumular saldo entre os meses" ligada e sem filtro de tipo, situação ou busca: { balance, forecast } das contas ao fim do período */
export function movesAccumulated() {
  const f = ctx.moves, s = ctx.state, today = ctx.today;
  if (!ctx.device.accumulateBalance || f.kind || f.st || String(f.q || '').trim()) return null;
  // sem fim de período: até o último lançamento (ou hoje), sem recorrências previstas, como a lista
  const lastTx = s.txs.reduce((m, t) => t.date > m ? t.date : m, today);
  const until = f.to || lastTx;
  return { balance: Finance.balanceAt(s, until), forecast: Finance.forecastAt(s, until, today, !!f.to) };
}

/**
 * Total do dia na lista (Android 1.9): só receitas e despesas (verde entrou, vermelho saiu); as reservas para meta
 * ficam fora, numa linha "R$ X em metas" (cor das metas) ou "R$ X retirados de metas" (verde, voltou para a conta).
 */
export function dayTotalHtml(t) {
  if (hidden() || (!t.hasFlow && !t.goals)) return '';
  const net = t.net;
  const flow = t.hasFlow ? `<b title="Resultado das movimentações deste dia" aria-label="Resultado das movimentações deste dia: ${net > 0 ? 'mais ' : net < 0 ? 'menos ' : ''}${attr(Money.format(Math.abs(net)))}">${net > 0 ? '+ ' : net < 0 ? '− ' : ''}${Money.format(Math.abs(net))}</b>` : '';
  const goals = t.goals ? `<small class="dayGoals ${t.goals > 0 ? 'goalTxt' : 'green'}${t.hasFlow ? '' : ' only'}">${icon('flag', 14)}${esc(t.goals > 0 ? `${Money.format(t.goals)} em metas` : `${Money.format(-t.goals)} retirados de metas`)}</small>` : '';
  return `<span class="dayTotal">${flow}${goals}</span>`;
}

/** linha de lançamento (Root.kt TxRow, 1.11); o: { noDate } quando o dia já aparece no título (lista por dia e calendário) */
export function txRow(t, o = {}) {
  const s = ctx.state, goalT = isGoal(t), payment = !!t.cardPayment, cardT = isCard(t), prev = isProjected(t), trT = isTransfer(t), refT = isRefund(t);
  const late = !t.paid && !cardT && t.date < ctx.today;
  // transferência entre contas (Android 1.13): cada lado diz para onde foi ou de onde veio, em cor neutra
  const legs = trT ? Transfers.legsOf(s, t) : null;
  const trTxt = !trT ? '' : !legs ? 'Transferência' : t.kind === 'expense' ? `Enviada para ${account(s, legs.toId)?.name ?? 'Conta'}` : `Recebida de ${account(s, legs.fromId)?.name ?? 'Conta'}`;
  const statusTxt = prev ? 'Prevista · recorrência' : goalT ? (t.kind === 'expense' ? 'Guardado na meta' : 'Retirado da meta') : trT ? trTxt : payment ? 'Pagamento de fatura' : refT ? 'Estorno no cartão' : cardT ? 'No cartão'
    : !t.paid ? (late ? (t.kind === 'income' ? 'Vencida · a receber' : 'Vencida · a pagar') : (t.kind === 'income' ? 'A receber' : 'A pagar'))
    : t.kind === 'income' ? 'Recebida' : 'Paga';
  const stCls = goalT ? 'goalTxt' : trT ? 'muted' : late ? 'red' : cardT ? 'cardTxt' : t.paid && !prev ? 'green' : 'muted';
  const when = [o.noDate ? '' : brDate(t.date), t.paid && t.scheduledDate ? `previsto ${brDate(t.scheduledDate)}` : ''].filter(Boolean).join(' · ');
  // a conta só aparece quando existe mais de uma; o cartão aparece sempre (é a forma de pagamento)
  const where = cardT ? `Cartão ${card(s, t.cardId)?.name ?? ''}` : s.accounts.length > 1 ? account(s, t.accountId)?.name ?? 'Conta' : null;
  const sub = [Words.ordinal(TxForm.displayCategory(t.category)), where].filter(Boolean).join(' · ');
  // anotações (web 1.7): a primeira linha aparece embaixo do nome, cortada; o texto todo fica na tela do lançamento
  const noteLine = String(t.note ?? '').split('\n').find(l => l.trim())?.trim() ?? '';
  const toggle = prev ? `<span class="chk ghost" title="Previsto: o lançamento é criado quando o mês chegar">${icon('repeat', 18)}</span>`
    : goalT ? `<span class="chk ghost" title="${t.kind === 'expense' ? 'Guardado na meta' : 'Retirado da meta'}">${icon('flag', 18)}</span>`
    : trT ? `<span class="chk ghost" title="Transferência entre contas: não conta como receita nem despesa">${icon('transfer', 18)}</span>`
    : cardT || payment ? `<span class="chk ghost" title="${payment ? 'Pagamento de fatura' : refT ? 'Estorno no cartão' : 'Compra no cartão'}">${icon('credit-card', 18)}</span>`
      : `<button type="button" class="chk${t.paid ? ' on' : ''}" data-act="toggle-paid" data-id="${attr(t.id)}" aria-label="${t.paid ? `Desfazer confirmação: ${t.kind === 'income' ? 'recebido' : 'pago'}` : (t.kind === 'income' ? 'Marcar como recebido' : 'Marcar como pago')}: ${attr(t.desc)}">${icon('check', 16)}</button>`;
  // 1.11: a reserva para meta sai do saldo ("−", no âmbar das metas); a retirada volta ("+", em verde)
  const what = goalT ? (t.kind === 'expense' ? 'guardado na meta' : 'retirado da meta') : trT ? (t.kind === 'expense' ? 'transferência enviada' : 'transferência recebida') : refT ? 'estorno no cartão' : t.kind === 'income' ? 'receita' : 'despesa';
  // estorno no cartão: valor que volta na fatura ("+" em verde; o dado é negativo, ESTORNOS.md)
  const sign = t.kind === 'expense' && !refT ? '−' : '+';
  const amtCls = trT ? '' : refT ? 'green' : goalT && t.kind === 'expense' ? 'goalTxt' : t.kind === 'expense' ? '' : 'green';
  // situação só quando diz algo além de "já pago": pendente, vencida, prevista, meta, transferência ou fatura
  const showSt = prev || goalT || trT || payment || refT || late || !t.paid || !!when;
  return `<div class="tx ${t.kind}${goalT ? ' goalMove' : ''}${trT ? ' transfer' : ''}${t.paid ? '' : ' pending'}${payment ? ' payment' : ''}${prev ? ' projected' : ''}" data-act="${prev ? 'edit-recurring' : 'edit-tx'}" data-id="${attr(prev ? t.recurringId : t.id)}" role="button" tabindex="0" aria-label="${attr(Words.ordinal(t.desc))}, ${prev ? 'previsto, ' : ''}${what}${goalT ? ',' : ' de'} ${attr(money(Math.abs(t.value)))} em ${brDate(t.date)}${noteLine ? `, anotação: ${attr(noteLine)}` : ''}">
    ${toneTile(txIcon(t), txTone(t, prev), 40)}<span class="meta"><b class="txName">${esc(Words.ordinal(t.desc))}</b>${sub && !goalT && !trT && !payment ? `<small>${esc(sub)}</small>` : ''}${noteLine ? `<small class="txNoteLine" title="${attr(t.note)}">${esc(noteLine)}</small>` : ''}${showSt ? `<small class="txStatus ${stCls}">${esc(cardT && !refT && !prev ? when : [statusTxt, when].filter(Boolean).join(' · '))}</small>` : `<small class="srOnly">${esc(statusTxt)}</small>`}</span>
    <span class="amount num ${amtCls}">${sign} ${money(Math.abs(t.value))}</span>${toggle}</div>`;
}

// ================================================================== Resumo (Android 1.10/1.11; RESUMO.md)
/** "Depois das despesas, sobraram R$ X." e variantes (relatório em PDF e assistente) */
export function resultText(fl) {
  if (fl.income === fl.expense) return 'Neste período, você gastou o mesmo valor que recebeu.';
  if (fl.expense > fl.income) return `Você gastou ${Money.format(fl.expense - fl.income)} a mais do que recebeu.`;
  return `Depois das despesas, sobraram ${Money.format(fl.income - fl.expense)}.`;
}

/** folha do botão "info" do Resumo */
export function summaryInfo() {
  const items = ['Só valores realizados (pagos ou recebidos), do período escolhido, o mesmo da aba Lançamentos.',
    'Despesas entram na data da compra, compras no cartão incluídas. A fatura só aparece como pagamento de conta, sem contar de novo.',
    'Reservas para meta não são despesa: ficam à parte, em “Guardado em metas”.',
    'Os valores são do mês selecionado. Para mudar, use as setas ao lado do mês.'];
  openSheet({ title: 'O que entra neste resumo', ground: 'green', body: `${panel(items.map((t, i) => `<div class="pRow">${toneTile(['check', 'credit-card', 'flag', 'calendar-month'][i], ['inc', 'card', 'goal', 'accent'][i], 40)}<span class="meta"><span>${esc(t)}</span></span></div>`))}
    <div class="sheetActions">${btn('Entendi', { cls: 'primary', id: 'infoOk' })}</div>`, onMount: d => { d.querySelector('#infoOk').onclick = () => closeSheet(); } });
}

/** lista completa das despesas por categoria ("Outras") */
export function allCategoriesSheet() {
  const s = ctx.state, f = ctx.moves;
  const inRange = s.txs.filter(t => (!f.from || t.date >= f.from) && (!f.to || t.date <= f.to));
  const c = SummaryView.categories(s, inRange, 1000);
  const colors = catColors(c.all.map(r => r.name));
  openSheet({ title: 'Todas as categorias', subtitle: Period.label(f.from, f.to), ground: 'green', body: `<section class="panel pad catRows">${c.all.map(r => catRowHtml(r, c.all[0]?.value || 1, colors.get(r.name), true)).join('')}</section>` });
}

/** detalhe de um mês da Evolução */
export function monthDetailSheet(ym) {
  const s = ctx.state, today = ctx.today;
  const m = SummaryView.evolution(s, today, 6).find(x => x.ym === +ym);
  if (!m) return;
  const res = m.income - m.expense - m.goals;
  openSheet({ title: cap(brMonthYear(m.ym)), subtitle: m.current ? `Até o dia ${dom(today)}, o mês ainda está em andamento.` : 'Mês encerrado', ground: 'green',
    body: `${giant('Resultado', money(res), { cls: res < 0 ? 'negative' : '' })}${statGrid([stat('arrow-upward', 'inc', 'Receitas', money(m.income)), stat('arrow-downward', 'exp', 'Despesas', money(m.expense)), m.goals ? stat('flag', 'goal', 'Guardado em metas', money(m.goals)) : ''])}
    <div class="sheetActions">${btn('Ver os lançamentos do mês', { cls: 'primary', id: 'mdOpen', icon: 'view-list', iconSize: 18 })}</div>`,
  onMount: d => { d.querySelector('#mdOpen').onclick = () => { closeSheet(); ctx.movesView = 'list'; ctx.openMoves('', ymFirst(m.ym), ymLast(m.ym)); }; } });
}

/** uma linha de "Para onde foi": nome, valor e barra na cor da categoria (a maior ocupa a largura toda) */
function catRowHtml(r, max, color, detailed = false) {
  const lim = ctx.state.limits.get(r.name), over = lim != null && r.value > lim;
  const sub = detailed && r.cards.length ? (r.cards.length === 1 ? `No cartão ${r.cards[0]}` : `Nos cartões ${r.cards.join(', ')}`) : '';
  // no Resumo, o limite só é citado quando passou; a lista completa mostra sempre
  const limTxt = lim != null && (over || detailed) ? `${over ? 'Acima do' : 'Dentro do'} limite mensal de ${money(lim)}` : '';
  return `<div class="catRow"><div class="catTop"><span>${esc(Words.ordinal(r.name))}</span><b class="num">${money(r.value)}</b></div>
    <div class="catBar2${hidden() ? ' sensitive' : ''}"><i style="width:${Math.max(3, r.value * 100 / max)}%;background:${color}"></i></div>
    ${sub || limTxt ? `<small class="${over ? 'red' : 'muted'}">${esc([sub, limTxt].filter(Boolean).join(' · '))}</small>` : ''}</div>`;
}

/**
 * Resumo: o mesmo período da aba Lançamentos (‹ mês › e período livre), só valores realizados. O mês e o dia dele, quanto
 * sobrou ou faltou, o que entrou e o que gastou, para onde foi, o que ficou à parte (metas e cartão) e a evolução.
 */
export function reportsView() {
  movesDefaults();
  const s = ctx.state, f = ctx.moves, today = ctx.today;
  const inRange = s.txs.filter(t => (!f.from || t.date >= f.from) && (!f.to || t.date <= f.to));
  const fl = Finance.flow(inRange), gm = Finance.goalMoves(inRange);
  const ym = Period.fullMonth(f.from, f.to), status = SummaryView.status(f.from, f.to, today);
  const title = ym != null ? cap(MONTHS[ym % 12]) : Period.label(f.from, f.to), yr = ym != null && Math.floor(ym / 12) !== Math.floor(ymOf(today) / 12) ? ` · ${brMonthYear(ym).split(' ').at(-1)}` : '';
  const sub = status == null ? 'Período escolhido' : status.phase === 'IN_PROGRESS' ? `Dia ${status.day} de ${status.length}` : (status.phase === 'CLOSED' ? 'Mês encerrado' : 'Mês futuro') + yr;
  const head = screenHead('reportsTitle', title, esc(sub), topPill([['moves-shift', 'chevron-left', 'Mês anterior', { d: -1 }], ['moves-shift', 'chevron-right', 'Próximo mês', { d: 1 }], ['pdf', 'picture-as-pdf', 'Exportar relatório em PDF']]));

  // "Acumular saldo entre os meses" (Ajustes › Cálculo do saldo): o que vem dos meses anteriores e o saldo do fim do período
  let accBox = '';
  if (ctx.device.accumulateBalance) {
    const carried = f.from ? Finance.balanceAt(s, addDays(f.from, -1)) : s.accounts.reduce((n, a) => n + a.initial, 0);
    const until = f.to || s.txs.reduce((m, t) => t.date > m ? t.date : m, today);
    const closing = Finance.balanceAt(s, until);
    accBox = `<section class="insetBox accBox"><span>Saldo acumulado</span><b class="midNum num ${closing < 0 ? 'negative' : ''}">${money(closing)}</b>
      <div class="accRow"><small class="muted">Vindo dos meses anteriores</small><b class="num ${closing < 0 && carried < 0 ? 'negative' : ''}">${money(carried)}</b></div>
      <small class="muted">Saldo das contas ao fim do período, com o saldo inicial e o que sobrou dos meses anteriores (opção em Ajustes › Cálculo do saldo).</small></section>`;
  }

  const infoB = `<button type="button" class="infoBtn" data-act="summary-info" aria-label="O que entra neste resumo">${icon('info', 20)}</button>`;
  // evolução: só meses com dados; o mês atual em cor cheia, os outros mais claros
  const evo = SummaryView.evolution(s, today, 6);
  const emax = Math.max(1, ...evo.map(m => Math.max(m.income, m.expense)));
  const evoDesc = evo.map(m => brMonthYear(m.ym) + (hidden() ? '' : `: receitas ${Money.format(m.income)}, despesas ${Money.format(m.expense)}`)).join('; ');
  const evoCard = evo.length ? `<section class="panel pad"><h3>${evo.length > 1 ? `Últimos ${evo.length} meses` : 'Seu primeiro mês'}</h3>
    <div class="evo${hidden() ? ' sensitive' : ''}" role="group" aria-label="${attr(`Gráfico de receitas e despesas dos meses com lançamentos. Toque em um mês para ver o detalhe. ${evoDesc}`)}">${evo.map(m => `<button type="button" class="evoCol${m.current ? ' cur' : ''}" data-act="month-detail" data-ym="${m.ym}" aria-label="${attr(hidden() ? `${brMonthYear(m.ym)}. Abrir o detalhe` : `${brMonthYear(m.ym)}: receitas ${Money.format(m.income)}, despesas ${Money.format(m.expense)}. Abrir o detalhe`)}">
        <span class="pair" aria-hidden="true"><i class="inc" style="height:${m.income * 100 / emax}%"></i><i class="exp" style="height:${m.expense * 100 / emax}%"></i></span>
        <span class="evoM">${MONTHS_SHORT[m.ym % 12]}</span></button>`).join('')}</div>
    <small class="legendLine"><i class="dot inc"></i>Receitas <i class="dot exp"></i>Despesas</small></section>` : '';
  const wrap = (left, right) => head + `<div class="stack">${ctx.cols === 1 ? [...left, ...right].join('') : cols(left, right)}</div>`;
  const nx = SummaryView.nextIncome(inRange);

  if (fl.income === 0 && fl.expense === 0) {
    // nada realizado: em vez de zeros, mostra o que está pendente e leva ao calendário
    const pend = Period.pending(inRange), waiting = pend.toReceive > 0 || pend.toPay > 0;
    const empty = `<div class="bigSay"><h3>Nada realizado em ${esc(ym != null ? MONTHS[ym % 12] : 'este período')} ainda</h3><p>${waiting ? 'O Resumo mostra o que já foi pago ou recebido. Por enquanto, está pendente:' : 'O Resumo mostra o que já foi pago ou recebido. Troque o período ou marque lançamentos como pagos.'}</p></div>
      ${waiting ? tileGrid([tile({ icon: 'arrow-upward', tone: 'inc', label: 'A receber', value: money(pend.toReceive), sub: nx ? `Próximo em ${dm(nx.date)}` : '' }), tile({ icon: 'arrow-downward', tone: 'exp', label: 'A pagar', value: money(pend.toPay) })]) : ''}
      ${Features.visible(s, 'calendario') ? btn('Ver no calendário', { act: 'reports-calendar', cls: 'quiet wide', icon: 'calendar-month', iconSize: 18 }) : ''}`;
    return wrap([accBox, empty], [evoCard]);
  }

  // a resposta: sobrou ou faltou
  const res = fl.income - fl.expense, short = res < 0 ? 'Faltou' : 'Sobrou';
  const used = fl.income > 0 ? Math.round(fl.expense * 100 / fl.income) : null;
  const result = giant(status?.phase === 'IN_PROGRESS' ? `${short} até agora` : ym != null ? `${short} no mês` : `${short} no período`, money(Math.abs(res)), { cls: res < 0 ? 'negative' : '', side: infoB,
    support: hidden() ? 'Valores ocultos.' : used == null ? 'Nada foi recebido neste período.' : fl.expense === 0 ? 'Nenhum gasto registrado.' : `Você gastou ${used}% do que entrou.` });

  // Receitas e Despesas, com a comparação só quando o período anterior tem dados
  const c = PeriodCompare.of(f.from, f.to, today);
  const prev = c ? Finance.flow(s.txs.filter(t => t.date >= c.from && t.date <= c.to)) : null;
  const than = c == null || ym == null ? 'que no período anterior' : `que em ${MONTHS[(ym - 1) % 12]}${ym === ymOf(today) ? ', nos mesmos dias' : ''}`;
  // com "Ocultar valores", a variação também fica oculta (revelaria a proporção entre os períodos)
  const deltaTxt = (cur, pv) => { const dl = SummaryView.delta(cur, prev, pv); return dl == null ? '' : hidden() ? 'Variação oculta' : `${Money.format(Math.abs(dl.amount))} ${dl.up ? 'a mais' : 'a menos'} ${than}`; };
  const open = kind => ({ kind, from: f.from ?? '', to: f.to ?? '', st: 'paid' });
  const sums = tileGrid([
    tile({ act: 'open-moves', data: open('income'), cls: 'plain', icon: 'arrow-upward', tone: 'inc', label: 'Entrou', value: money(fl.income), sub: fl.income === 0 ? (nx ? `Próxima: ${money(nx.amount)} em ${dm(nx.date)}` : 'Nada pendente') : deltaTxt(fl.income, prev?.income) }),
    tile({ act: 'open-moves', data: open('expense'), cls: 'plain', icon: 'arrow-downward', tone: 'exp', label: 'Gastou', value: money(fl.expense), sub: deltaTxt(fl.expense, prev?.expense) })]);

  // para onde foi: até 5 categorias, cada uma com a sua cor, e "Outras"
  const cat = SummaryView.categories(s, inRange), colors = catColors(cat.all.map(r => r.name));
  const max = Math.max(1, cat.top[0]?.value ?? 0, cat.others?.value ?? 0);
  const catCard = cat.all.length ? `<section class="panel pad"><div class="panelHead"><h3>Para onde foi</h3>${btn('Ver todas', { act: 'all-categories', cls: 'link' })}</div>
    <div class="catRows">${cat.top.map(r => catRowHtml(r, max, colors.get(r.name))).join('')}
      ${cat.others ? `<button type="button" class="catRow othersRow" data-act="all-categories" aria-label="${attr(`Outras: ${Words.count(cat.othersCount, 'categoria', 'categorias')}, ${money(cat.others.value)}. Ver todas`)}"><span class="catTop"><span>Outras</span><b class="num">${money(cat.others.value)}</b></span>
        <span class="catBar2${hidden() ? ' sensitive' : ''}"><i style="width:${Math.max(3, cat.others.value * 100 / max)}%;background:var(--catOthers)"></i></span></button>` : ''}</div></section>` : '';

  // o que não é despesa ou ainda vai sair: metas e fatura
  const cs = SummaryView.cardSpend(s, inRange, today);
  const apart = [
    (gm.saved > 0 || gm.withdrawn > 0) && panelRow({ icon: 'flag', tone: 'goal', title: 'Guardado em metas', sub: 'Não entra nas despesas', right: `<b class="amount num">${money(gm.net)}</b>` }),
    cs && panelRow({ icon: 'credit-card', tone: 'card', title: 'No cartão', sub: cs.invoiceDue ? `Dos gastos, entra na fatura de ${dm(cs.invoiceDue)}` : 'Parte dos gastos do período', right: `<b class="amount num">${money(cs.amount)}</b>` }),
  ].filter(Boolean);
  return wrap([accBox, result, sums, catCard], [apart.length ? panel(apart) : '', evoCard]);
}

// ================================================================== Assistente
export function assistView() {
  const d = ctx.device, s = ctx.state, today = ctx.today;
  const back = ctx.cols === 1 ? backLink('Início', { act: 'go', data: { view: 'home' } }) : '';
  const head = back + screenHead('assistTitle', 'Assistente', 'Tudo é calculado neste aparelho, sem internet, a partir dos seus lançamentos. Toque em “Por quê?” para ver a regra usada.');
  const askBox = d.assistAsk ? `<section class="stack" aria-label="Perguntas">
    <form id="askForm" class="askForm" novalidate><div class="searchField">${icon('search', 20)}<input id="askInput" type="search" maxlength="120" placeholder="Ex.: quanto gastei com mercado em agosto?" aria-label="Sua pergunta" value="${attr(ctx.lastQuestion || '')}"></div>
    <div class="examples">${ASK_EXAMPLES.map(x => `<button type="button" class="chip" data-act="ask-example" data-q="${attr(x)}">${esc(x)}</button>`).join('')}</div>
    ${btn('Perguntar', { submit: true, cls: 'primary wide' })}</form>
    <div id="askAnswer">${ctx.lastQuestion ? answerHtml(ctx.lastQuestion) : ''}</div></section>` : '';
  let summary = '', tipsBox = '';
  if (d.assistTips) {
    const rep = Insights.report(s, today, money);
    summary = `<section class="stack"><h3 class="groupTitle">${esc(rep.title)}</h3><div class="panel pad reportLines">${rep.lines.map(l => `<p>${esc(l)}</p>`).join('')}${why(rep.why)}</div></section>`;
    const all = Insights.tips(s, today, money), vis = visibleTips(all), dis = all.filter(t => d.dismissedTips.includes(t.id));
    tipsBox = `<section class="stack"><h3 class="groupTitle">Dicas de economia</h3>
      ${vis.length ? vis.map(t => tipItem(t)).join('') : '<p class="panel pad muted">Nenhuma dica no momento: nada fora do padrão nos seus lançamentos.</p>'}
      ${dis.length ? `<details class="dismissedBox"><summary>${icon('expand-more', 18)}Mostrar dispensadas (${dis.length})</summary>${dis.map(t => tipItem(t, { dismissed: true })).join('')}</details>` : ''}</section>`;
  }
  const off = !d.assistAsk && !d.assistTips ? `<section class="panel pad"><p class="muted">O resumo, as dicas e as perguntas estão desligados em Ajustes › Assistente.</p>${btn('Abrir Ajustes', { act: 'go', data: { view: 'prefs', fold: 'assistente' }, cls: 'soft' })}</section>` : '';
  return head + `<div class="stack">${off}${ctx.cols === 1 ? askBox + summary + tipsBox : cols([askBox, summary], [tipsBox])}</div>`;
}

export function answerHtml(q) {
  const a = Ask.answer(q, ctx.state, ctx.today, money);
  const p = a.parsed;
  return `<div class="answer panel pad"><b>${esc(a.text)}</b><small>${esc(a.understood)}</small>
    ${a.matches.length ? btn('Ver lançamentos', { act: 'open-moves', data: { q: p.category ?? p.words[0] ?? '', from: p.period.from, to: p.period.to, kind: p.kind ?? '' }, cls: 'pill small', icon: 'chevron-right', iconSize: 16 }) : ''}</div>`;
}

// ================================================================== Ajustes
export const openFolds = new Set(); // compatibilidade: as seções viraram páginas (ctx.page.prefs)
const manage = (title, sub, actions) => `<div class="manageItem"><div><b>${esc(title)}</b><small>${esc(sub)}</small></div><div class="manageActions">${actions}</div></div>`;

/** escolhas do aviso de vencimentos (Android 1.17): o que avisar, com quanta antecedência e em que dias */
const notifyChoices = o => `<h4 class="fLabel">Avisar sobre</h4>
    ${check('notify:bills', 'Contas a pagar', o.bills, { sub: 'Despesas pendentes que vencem em breve' })}
    ${check('notify:overdue', 'Contas atrasadas', o.overdue, { sub: 'Despesas vencidas que ainda não foram pagas' })}
    ${check('notify:income', 'Valores a receber', o.income, { sub: 'Receitas previstas para o dia' })}
    ${check('notify:invoices', 'Faturas do cartão', o.invoices, { sub: 'Faturas fechadas com valor a pagar' })}
    ${selectField('daysBefore', 'Avisar com antecedência', NotifyRules.DAYS_BEFORE.map(n => [String(n), NotifyRules.daysBeforeLabel(n), 'calendar-month']), String(o.daysBefore))}
    <h4 class="fLabel" id="wdLabel">Dias da semana</h4><div class="weekdays" role="group" aria-labelledby="wdLabel">${[1, 2, 3, 4, 5, 6, 7].map(d => `<label><input type="checkbox" role="switch" name="weekday:${d}"${o.weekdays.includes(d) ? ' checked' : ''}><span>${NotifyRules.dayShort(d)}</span></label>`).join('')}</div>
    <p class="muted small">${esc(NotifyRules.daysLabel(o.weekdays))}</p>
    ${o.weekdays.length < 7 ? check('notify:dueTodayAnyDay', 'Nos outros dias, avisar o que vence hoje', o.dueTodayAnyDay, { sub: 'Fora dos dias escolhidos, o aviso sai só se alguma conta, fatura ou receita vencer no próprio dia' }) : ''}`;

/** itens de Ajustes: cada um abre a sua página com "‹ Ajustes" (Android 1.11, SettingsScreen.kt) */
function prefsPages(env) {
  const s = ctx.state, d = ctx.device, hasPin = !!d.pinHash;
  const nperm = typeof Notification === 'undefined' ? 'unsupported' : Notification.permission;
  const nopt = NotifyRules.options(d.notify), lower = t => t.charAt(0).toLowerCase() + t.slice(1);
  const n = [d.assistCategory, d.assistTips, d.assistAsk].filter(Boolean).length;
  const P = {};
  P.aparencia = { tone: 'card', title: 'Aparência', icon: 'palette', sub: `Tema: ${themeLabel(s.theme)}${d.glass ? ' · efeito vidro' : ''}`, body: () => `
    ${check('glass', 'Efeito vidro', d.glass, { sub: 'Cartões translúcidos sobre um fundo com brilhos suaves nas cores do tema. Vale para todos os temas e fica só neste aparelho.' })}
    <h4 class="fLabel">Tema</h4><div class="themeChoices" role="radiogroup" aria-label="Tema">${THEMES.map(([id, label]) => `<button type="button" role="radio" class="themeChoice${s.theme === id ? ' active' : ''}" data-act="theme" data-id="${id}" aria-checked="${s.theme === id}">
      <span>${esc(label)}${s.theme === id ? icon('check', 16) : ''}</span><span class="swatches t-${id}"><i></i><i></i><i></i><i></i></span></button>`).join('')}</div>
    <p class="muted small">“Sistema” acompanha o modo claro/escuro do aparelho.</p>` };
  P.avisos = { tone: 'goal', title: 'Avisos de vencimento', icon: 'notifications', sub: env.remote ? 'Feitos pelo celular' : d.notifications && nperm === 'granted' ? `Avisos: ${lower(NotifyRules.daysLabel(nopt.weekdays))} · ${lower(NotifyRules.daysBeforeLabel(nopt.daysBefore))}` : 'Avisos de vencimento desligados', body: () => env.remote ? `
    <p class="muted small">No modo remoto, os avisos de vencimento chegam pelo próprio celular.</p>
    ${btn('Ver vencimentos agora', { act: 'notify-now', cls: 'soft', icon: 'notifications', iconSize: 18 })}` : `
    ${check('notifications', 'Avisar vencimentos', d.notifications && nperm === 'granted', { sub: 'Contas a pagar, valores a receber e faturas, uma vez por dia a partir das 9h, com o Finan+ aberto', disabled: nperm === 'unsupported' })}
    ${nperm === 'denied' ? '<p class="muted small">As notificações estão bloqueadas para este site. Libere nas configurações do navegador.</p>' : ''}
    ${nperm === 'unsupported' ? '<p class="muted small">Este navegador não oferece notificações.</p>' : ''}
    ${d.notifications && nperm === 'granted' ? notifyChoices(nopt) : ''}
    ${btn('Avisar agora', { act: 'notify-now', cls: 'soft', icon: 'notifications', iconSize: 18 })}
    <p class="muted small">Sites não podem rodar com o navegador fechado sem um servidor. Para manter tudo no aparelho, os avisos aparecem quando o Finan+ é aberto (ou fica aberto) a partir das 9h. O Início mostra os próximos vencimentos.</p>` };
  P.saldo = { tone: 'accent', title: 'Cálculo do saldo', icon: 'calculate', sub: d.accumulateBalance ? 'Saldo acumulado entre os meses' : 'Cada mês com o seu saldo', body: () => `
    ${check('accumulateBalance', 'Acumular saldo entre os meses', d.accumulateBalance, { sub: 'Ligado, o resumo de cada mês em Lançamentos parte do saldo das contas e mostra o previsto no fim do mês; o Resumo e o relatório em PDF mostram o saldo acumulado. Desligado, cada mês mostra o resultado do que entrou e saiu nele.' })}
    <p class="muted small">Fica só neste aparelho (não vai para o backup). Receitas e despesas continuam sendo só as do período.</p>` };
  P.assistente = { tone: 'card', title: 'Assistente', icon: 'auto-awesome', sub: `${n} de 3 funções ligadas`, body: () => `
    <p class="muted small">Funciona só neste aparelho, sem internet e sem enviar dados. Cada função pode ser desligada.</p>
    ${check('assistCategory', 'Sugerir categoria', d.assistCategory, { sub: 'Ao digitar a descrição de um lançamento novo' })}
    ${check('assistTips', 'Resumo e dicas', d.assistTips, { sub: 'No Início: um aviso do mês, gastos fora do padrão, fixos, duplicados' })}
    ${check('assistAsk', 'Perguntas rápidas', d.assistAsk, { sub: 'Ex.: “quanto gastei com mercado em agosto?”' })}
    ${d.dismissedTips.length ? btn(`Restaurar ${Words.count(d.dismissedTips.length, 'dica dispensada', 'dicas dispensadas')}`, { act: 'restore-all-tips', cls: 'soft small' }) : ''}
    <details class="learned"><summary>${icon('expand-more', 18)}Ver o que o assistente aprendeu</summary>${learnedHtml()}</details>` };
  P.recorrencias = { tone: 'inc', title: 'Recorrências', icon: 'repeat', sub: s.recurring.length ? Words.count(s.recurring.length, 'recorrência cadastrada', 'recorrências cadastradas') : 'Nenhuma recorrência cadastrada', body: () => `
    <div class="foldTools">${btn('Nova', { act: 'new-recurring', icon: 'add', iconSize: 18, cls: 'soft small' })}</div>
    ${s.recurring.length ? `<div class="rowList">${s.recurring.map(r => {
      const where = r.cardId ? `Cartão ${card(s, r.cardId)?.name ?? ''}` : s.accounts.length > 1 ? account(s, r.accountId)?.name ?? '' : '';
      return navRow({ act: 'edit-recurring', data: { id: r.id }, icon: catIcon(r.category), tone: r.active ? catTone(r.category) : 'neutral', title: Words.ordinal(r.desc),
        sub: [`${money(r.value)} · dia ${r.day}`, Words.ordinal(r.category), where, r.active ? '' : 'pausada'].filter(Boolean).join(' · ') });
    }).join('')}</div>` : '<p class="muted small">Você também pode ligar “Repetir” em Mais opções ao criar um lançamento.</p>'}` };
  P.privacidade = { tone: 'inc', title: 'Privacidade e segurança', icon: 'shield', sub: (hasPin ? 'Bloqueio ativo' : 'Bloqueio desativado') + (s.privacy ? ' · valores ocultos' : ''), body: () => `
    <div class="manageItem"><div><b>Bloqueio por PIN</b><small>${hasPin ? 'Ativo: o PIN é pedido ao abrir o Finan+' : 'Desativado. Defina um PIN de 4 a 8 números.'}</small></div>
      <div class="manageActions">${btn(hasPin ? 'Trocar' : 'Definir PIN', { act: 'pin-set', cls: hasPin ? 'soft small' : 'primary small' })}</div></div>
    ${check('privacy', 'Ocultar valores', s.privacy, { sub: 'Esconde os valores em reais na tela e nos avisos (Ctrl+H)' })}
    ${selectField('autoLock', 'Bloqueio automático', AUTOLOCK_OPTIONS.map(m => [String(m), m === 0 ? 'Desativado' : `${m} ${m > 1 ? 'minutos' : 'minuto'} sem usar`, 'lock']), String(s.autoLock || 0), { disabled: !hasPin, hint: hasPin ? '' : 'Precisa de um PIN.' })}
    ${env.remote ? `<div class="manageItem"><div><b>Conectado ao celular</b><small>Acesso pela rede do Finan+ Android</small></div><div class="manageActions">${btn('Desconectar', { act: 'remote-logout', cls: 'soft small' })}</div></div>` : ''}
    <div class="infoBox">${icon('lock', 18)}<p>${env.remote ? 'Modo remoto: os dados ficam no celular (criptografados lá) e chegam por conexão criptografada (HTTPS). Nada financeiro é gravado neste navegador; o PIN abaixo vale só para ele.' : env.encrypted ? 'Os dados ficam criptografados (AES-256-GCM) neste navegador, com uma chave que não pode ser lida nem pelo próprio site. Nada é enviado para servidores.' : 'Atenção: este navegador não oferece as funções de criptografia necessárias. Os dados ficam neste aparelho, mas sem criptografia.'} O PIN nunca vai para o backup.</p></div>
    <p class="muted small">Navegadores não permitem bloquear capturas de tela. Ao compartilhar a tela, ligue “Ocultar valores”.</p>
    ${hasPin ? `<div class="sheetDanger">${dangerText('Remover PIN', { act: 'pin-remove' })}</div>` : ''}` };
  P.dados = { tone: 'goal', title: 'Dados e backup', icon: 'database', sub: 'Backup, backup automático, restauração, CSV e PDF', body: () => `
    <div class="btnGrid">${btn('Exportar CSV', { act: 'csv', icon: 'table-view', iconSize: 18 })}${btn('Backup JSON', { act: 'backup', icon: 'download', iconSize: 18 })}
    ${btn('Restaurar', { act: 'restore', icon: 'upload', iconSize: 18 })}${btn('Relatório em PDF', { act: 'pdf', icon: 'picture-as-pdf', iconSize: 18 })}</div>
    <p class="muted small">O backup JSON é compatível com o app Android e com a versão Linux do Finan+: dá para levar os dados de um para o outro. O arquivo de backup não é criptografado; guarde-o em local seguro. Restaurar também abre as cópias criptografadas do backup automático (pede a senha).</p>
    ${autoBackupHtml()}
    ${env.remote ? '' : `<div class="sheetDanger">${dangerText('Apagar tudo', { act: 'wipe' })}</div>`}` };
  P.recursos = { tone: 'accent', title: 'Recursos do app', icon: 'tune', sub: Features.hidden(s).length ? Words.count(Features.hidden(s).length, 'recurso oculto', 'recursos ocultos') : 'Tudo visível', body: () => `
    <p class="muted small">Escolha o que aparece no Finan+. Ocultar só tira da tela: nada é apagado, e as contas continuam certas. Itens ocultos somem do Início, de Meu dinheiro, do menu do + e das dicas do Assistente. A escolha vai no backup e vale também no app Android.</p>
    ${Features.groups.map(g => `<h4 class="subhead">${esc(g)}</h4>${FEATURES.filter(f => f.group === g).map(f => check(`feature:${f.id}`, f.title, Features.visible(s, f.id), { sub: f.desc })).join('')}`).join('')}` };
  P.apoiar = { tone: 'exp', title: 'Apoiar o Finan+', icon: 'hand-heart', sub: 'Doação por Pix, de qualquer valor', body: donateHtml };
  P.sobre = { tone: 'neutral', title: 'Sobre', icon: 'info', sub: `Conheça o Finan+ · versão ${APP_VERSION}`, body: () => aboutHtml(env) };
  return P;
}
const PREF_GROUPS = [['Personalização', ['aparencia', 'recursos', 'avisos']], ['Planejamento e automação', ['saldo', 'assistente', 'recorrencias']], ['Segurança e dados', ['privacidade', 'dados']], ['Aplicativo', ['apoiar', 'sobre']]];
export const PREF_PAGES = PREF_GROUPS.flatMap(g => g[1]);

/** Opções de um card do Início: ocultar o recurso (com Desfazer) ou escolher os recursos (Ajustes › Recursos do app). */
function featureMenu(id) {
  const f = Features.byId?.(id) ?? FEATURES.find(x => x.id === id);
  return `<details class="featMenu"><summary aria-label="Opções do card ${attr(f.title)}">${icon('tune', 20)}</summary>
    <div class="featMenuList" role="menu">${btn(`Ocultar ${f.title} do app`, { act: 'hide-feature', data: { id }, cls: 'link', icon: 'close', iconSize: 18 })}${btn('Escolher recursos…', { act: 'features-page', cls: 'link', icon: 'tune', iconSize: 18 })}</div></details>`;
}

/** linha de lista que navega (ícone, título, resumo e chevron) */
export const navRow = o => panelRow({ ...o, chevron: true });

export function prefsView(env) {
  const P = prefsPages(env), page = P[ctx.page.prefs] ? ctx.page.prefs : null;
  if (page) {
    const p = P[page];
    return `${backLink('Ajustes', { act: 'page', data: { view: 'prefs', page: '' } })}<h2 id="prefsTitle" class="pageH" tabindex="-1">${esc(p.title)}</h2>
      <section class="panel pad prefsPage">${p.body()}</section>`;
  }
  const back = ctx.cols === 1 ? backLink('Início', { act: 'go', data: { view: 'home' } }) : '';
  const head = back + screenHead('prefsTitle', 'Ajustes', env.remote ? 'Tudo é salvo no celular, pela rede local.' : env.encrypted ? 'Tudo fica criptografado neste aparelho.' : 'Tudo fica salvo neste aparelho.');
  const invite = !ctx.device.pinHash && !env.remote ? `<div class="insetBox inviteBox">${toneTile('lock', 'accent', 40)}<b>Proteja o app com um PIN.</b>${btn('Ativar', { act: 'pin-set', cls: 'ink' })}</div>` : '';
  // recursos ocultos (Ajustes › Recursos do app) também saem daqui
  const prefOff = { assistente: !Features.visible(ctx.state, 'assistente'), recorrencias: !Features.visible(ctx.state, 'recorrencias') };
  const groups = PREF_GROUPS.map(([title, ids]) => `<div class="stack"><h3 class="groupTitle">${esc(title)}</h3><section class="panel">${ids.filter(id => !prefOff[id]).map(id => navRow({ act: 'page', data: { view: 'prefs', page: id }, icon: P[id].icon, tone: P[id].tone, title: P[id].title, sub: P[id].sub })).join('')}</section></div>`);
  return head + `<div class="stack">${invite}${ctx.cols === 1 ? groups.join('') : cols(groups.slice(0, 2), groups.slice(2))}</div>`;
}

/** Ajustes › Dados › Backup automático (autobackup.js; BACKUP-AUTOMATICO.md) */
function autoBackupHtml() {
  const why = AutoBackup.unavailable(), c = AutoBackup.config();
  const head = '<h4 class="subhead" id="autoBackup">Backup automático</h4>';
  if (why) return `${head}<p class="muted small">${esc(why)}</p>`;
  if (!c.enabled) return `${head}<p class="muted small">Uma cópia criptografada por dia numa pasta sua (por exemplo, uma pasta sincronizada com o Google Drive, o Syncthing ou o Nextcloud). A cópia do dia é feita quando o Finan+ está aberto. Só o Finan+ com a senha consegue abrir.</p>
    ${btn('Definir senha e escolher pasta', { act: 'ab-enable', cls: 'soft', icon: 'sync', iconSize: 18 })}`;
  const when = c.lastAt ? (() => { const t = new Date(c.lastAt); return `Última cópia: ${brDate(`${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, '0')}-${String(t.getDate()).padStart(2, '0')}`)} às ${String(t.getHours()).padStart(2, '0')}:${String(t.getMinutes()).padStart(2, '0')}${c.lastFile ? ` (${c.lastFile})` : ''}`; })() : 'Nenhuma cópia ainda.';
  return `${head}<div class="manageItem"><div><b>Pasta: ${esc(c.folder || 'escolhida')}</b><small>${esc(when)}</small></div></div>
    ${c.lastError ? `<p class="small red" role="alert">${esc(c.lastError)}</p>` : ''}
    ${btn('Permitir acesso à pasta', { act: 'ab-permit', cls: 'primary wide', icon: 'lock-open', iconSize: 18, id: 'abPermit' }).replace('<button', '<button hidden')}
    ${selectField('abKeep', 'Guardar', AutoBackup.KEEP_OPTIONS.map(k => [String(k), `As últimas ${k} cópias`, 'history']), String(c.keep), { hint: 'Cópias mais antigas com o nome finan-plus-auto-… são apagadas. Os outros arquivos da pasta não são tocados.' })}
    <div class="btnGrid">${btn('Fazer agora', { act: 'ab-now', icon: 'download', iconSize: 18 })}${btn('Trocar pasta', { act: 'ab-folder', icon: 'sync', iconSize: 18 })}
      ${btn('Trocar senha', { act: 'ab-password', icon: 'key', iconSize: 18 })}</div>
    <div class="sheetDanger">${dangerText('Desligar o backup automático', { act: 'ab-disable' })}</div>`;
}


function learnedHtml() {
  const s = ctx.state;
  const part = k => {
    const c = new Categorizer(s, k, ctx.dict), w = c.learnedWords();
    return `<small class="eyebrow">${k === 'expense' ? 'Despesas' : 'Receitas'} · ${Words.count(c.trainingSize, 'lançamento analisado', 'lançamentos analisados')}</small>
      ${w.length ? `<div class="manageList">${w.map(([cat, ws]) => manage(cat, ws.map(([x, n]) => `${x} (${n})`).join(', '), '')).join('')}</div>` : '<p class="muted small">Ainda não há palavras repetidas o suficiente.</p>'}`;
  };
  return `<p class="muted small">O aprendizado vem dos seus próprios lançamentos (que ficam criptografados no aparelho). Não existe uma cópia separada: corrigir a categoria de um lançamento corrige o aprendizado, e apagar o lançamento apaga o que ele ensinou.</p>
    ${part('expense')}${part('income')}
    <p class="muted small">Dicionário inicial: ${ctx.dict ? ctx.dict.sections.length : 0} seções, arquivo aberto assistente/dicionario.txt. As regras de cada função estão descritas em ASSISTENTE.md no código-fonte.</p>`;
}

// links do Sobre: abrem em nova aba, sem enviar a página de origem (rel noreferrer)
const REPO_WEB = 'https://github.com/finanplus-web/finan_plus';
const REPO_LINUX = 'https://github.com/finanplus-web/finan_plus_linux';
const LINUX_DOWNLOAD = 'https://github.com/finanplus-web/finan_plus_linux/releases/latest';
const extLink = (href, ic, title, sub) => `<a class="extLink" href="${attr(href)}" target="_blank" rel="noopener noreferrer">${icon(ic, 22)}<span><b>${esc(title)}</b><small>${esc(sub)}</small></span>${icon('open-in-new', 18)}</a>`;

// Ajustes › Aplicativo › Apoiar o Finan+ (DOACAO.md do app Android): item próprio, sem lembretes nem pedidos em outras telas
const donateHtml = () => `
    <p class="muted">O Finan+ é gratuito, sem anúncios e sem coleta de dados. Se ele ajuda você, dá para apoiar o desenvolvimento com um Pix de qualquer valor. É opcional e nada muda no app.</p>
    <div class="pixDonate">${qrSvg()}<div class="pixDonateActs">
      ${btn('Copiar Pix copia e cola', { act: 'copy-pix', cls: 'primary', icon: 'favorite', iconSize: 18 })}
      ${btn('Copiar chave Pix', { act: 'copy-pix-key' })}
      <small class="muted">No celular, aponte a câmera do app do banco para o QR Code, ou copie o código e cole na área Pix. Você escolhe o valor.</small></div></div>`;

function aboutHtml(env) {
  const paras = [
    'Finan+ é um aplicativo para gerenciamento financeiro pessoal, desenvolvido com foco em simplicidade, privacidade, leveza e funcionamento offline.',
    'O aplicativo permite organizar receitas, despesas, contas, cartões, categorias, limites mensais, metas e lançamentos recorrentes, além de acompanhar saldos e relatórios financeiros.',
    'Esta é a versão web (PWA): funciona no navegador do celular ou do computador, pode ser instalada como aplicativo e continua funcionando sem internet. Os dados ficam no aparelho, criptografados com AES-256-GCM e chave não extraível guardada pelo próprio navegador, sem conta, cadastro ou servidor.',
    'Inclui avisos de vencimento, bloqueio por PIN, relatório em PDF e backup em JSON compatível com o app Android e com a versão Linux.',
    'O assistente (sugestão de categoria, resumo do mês, dicas de economia e perguntas rápidas) funciona inteiro no aparelho, sem internet e sem modelo de IA externo: são regras e um classificador simples, com código aberto e explicação em cada resposta.',
    'A interface mostra um número grande por tela, sobre um fundo na cor do assunto, com layout próprio para computador e notebook, temas claros e OLED e efeito vidro opcional.',
  ];
  return `${paras.map(p => `<p class="muted">${esc(p)}</p>`).join('')}
    <p><b>Privacidade em primeiro lugar: seus dados financeiros permanecem no seu dispositivo.</b></p>
    <h4 class="subhead">Desenvolvimento</h4>
    <p class="muted">Finan+ é um projeto independente desenvolvido de forma colaborativa com auxílio de inteligência artificial. A concepção, as decisões de produto, os testes e o direcionamento da experiência são realizados por Juscelino Be, autor e idealizador do projeto, enquanto a inteligência artificial auxilia na implementação, revisão e evolução do código.</p>
    <div class="soft">${eyebrow('Idealizado e desenvolvido por')}<b class="big">Juscelino Be</b></div>
    <h4 class="subhead">Licença</h4>
    <p class="muted pre">Finan+ — Copyright (C) 2026 Juscelino Be.

Este programa é software livre: você pode redistribuí-lo e/ou modificá-lo sob os termos da Licença Pública Geral GNU (GNU GPL), publicada pela Free Software Foundation, na versão 3 da licença ou (a seu critério) qualquer versão posterior.

Este programa é distribuído na esperança de que seja útil, mas SEM NENHUMA GARANTIA, nem mesmo a garantia implícita de COMERCIABILIDADE ou de ADEQUAÇÃO A UMA FINALIDADE ESPECÍFICA. Veja a licença completa para mais detalhes.</p>
    <details class="license" data-src="licenca/LICENSE.txt"><summary>${icon('expand-more', 18)}Ver licença completa (GNU GPL v3)</summary><pre class="licenseText">Carregando…</pre></details>
    <p class="muted">Ícones: Phosphor Icons, © Phosphor Icons, sob a licença MIT (compatível com a GPL v3).</p>
    <details class="license" data-src="licenca/PHOSPHOR-MIT.txt"><summary>${icon('expand-more', 18)}Ver licença dos ícones (MIT)</summary><pre class="licenseText">Carregando…</pre></details>
    <p class="muted">Leitura de faturas em PDF: PDF.js da Mozilla, sob a Licença Apache 2.0.</p>
    <details class="license" data-src="licenca/APACHE-2.0.txt"><summary>${icon('expand-more', 18)}Ver licença do PDF.js (Apache 2.0)</summary><pre class="licenseText">Carregando…</pre></details>
    <h4 class="subhead">Código-fonte e outras versões</h4>
    <p class="muted">O código do Finan+ é aberto. Aqui estão o repositório desta versão web e a versão para computadores Linux, com os mesmos recursos e backup compatível.</p>
    <div class="linkList">
      ${extLink(REPO_WEB, 'code', 'Código-fonte do Finan+ web (PWA)', 'github.com/finanplus-web/finan_plus')}
      ${extLink(LINUX_DOWNLOAD, 'computer', 'Baixar para Linux (.deb)', 'Ubuntu 24.04+, Linux Mint 22, Debian 13, KDE neon')}
      ${extLink(REPO_LINUX, 'code', 'Código-fonte do Finan+ para Linux', 'github.com/finanplus-web/finan_plus_linux')}
    </div>
    <p class="muted small">Também publicado junto com o app, na pasta js/ (módulos legíveis; js/app.bundle.js é a junção deles, sem minificar). ${env.storageNote || ''}</p>
    <div class="btnGrid">${btn('Atalhos de teclado', { act: 'shortcuts', icon: 'keyboard', iconSize: 18 })}${btn('Novidades desta versão', { act: 'whatsnew', icon: 'history', iconSize: 18 })}
      ${btn('Ver apresentação', { act: 'welcome', icon: 'auto-awesome', iconSize: 18 })}</div>`;
}

// ================================================================== barra lateral, topo e navegação
export const NAV = [
  ['home', 'Início', 'home', 'home-fill'], ['moves', 'Lançamentos', 'swap-horiz', 'swap-horiz-fill'], ['money', 'Meu dinheiro', 'account-balance-wallet', 'account-balance-wallet'],
  ['reports', 'Resumo', 'pie-chart', 'pie-chart-fill'], ['assist', 'Assistente', 'auto-awesome', 'auto-awesome'], ['prefs', 'Ajustes', 'settings', 'settings-fill'],
];
export const VIEW_TITLES = { home: 'Início', moves: 'Lançamentos', money: 'Meu dinheiro', reports: 'Resumo', assist: 'Assistente', prefs: 'Ajustes' };

export function sideNavHtml() {
  return NAV.map(([id, label, ic, icOn], i) => `<button type="button" class="${ctx.view === id ? 'active' : ''}" data-act="go" data-view="${id}" aria-current="${ctx.view === id ? 'page' : 'false'}">
    ${icon(ctx.view === id ? icOn : ic, 22, ctx.view === id ? 'fill' : '')}<span>${label}</span><kbd>${i + 1}</kbd></button>`).join('');
}
export function sideFootHtml() {
  const s = ctx.state, today = ctx.today, ym = ymOf(today);
  // o mesmo glossário do Início (Totals): saldo atual e previsto no fim do mês
  const t = Totals.month(Finance.homeView(s), ym, today), bal = t.opening, fut = t.closing;
  return `<div class="sideBal"><small>Saldo atual</small><b class="num ${bal < 0 ? 'negative' : ''}">${money(bal)}</b>
    <small>Previsto em ${dm(ymLast(ym))}</small><b class="num future ${fut < 0 ? 'negative' : ''}">${money(fut)}</b></div>
    <div class="sideTools">${btn('', { act: 'toggle-privacy', cls: 'icon small', icon: s.privacy ? 'visibility' : 'visibility-off', label: s.privacy ? 'Mostrar valores (Ctrl+H)' : 'Ocultar valores (Ctrl+H)' })}
    ${ctx.device.pinHash ? btn('', { act: 'lock', cls: 'icon small', icon: 'lock', label: 'Bloquear agora (Ctrl+L)' }) : ''}
    ${btn('', { act: 'shortcuts', cls: 'icon small', icon: 'keyboard', label: 'Atalhos de teclado (?)' })}</div>
    <small class="sideNote">${icon('shield', 12)} ${ctx.remote ? 'Dados no celular (conexão segura)' : 'Dados só neste aparelho'}</small>`;
}
export function topbarHtml() {
  const s = ctx.state;
  const title = ctx.view === 'home' ? `<div><h1>${esc(MonthCalendar.dayTitle(ctx.today, ctx.today).split(', ')[0])}</h1><small>${esc(MonthCalendar.dayTitle(ctx.today, ctx.today).split(', ').slice(1).join(', '))}</small></div>` : `<div><h1>${VIEW_TITLES[ctx.view]}</h1></div>`;
  return `<div class="topTitle">${title}</div><div class="topActions">
    ${btn('Despesa', { act: 'new-tx', data: { kind: 'expense' }, cls: 'primary', icon: 'arrow-downward', iconSize: 18 })}
    ${btn('Receita', { act: 'new-tx', data: { kind: 'income' }, cls: 'quiet', icon: 'arrow-upward', iconSize: 18 })}
    ${btn('', { act: 'search', cls: 'icon', icon: 'search', label: 'Buscar lançamentos (Ctrl+F)' })}
    ${btn('', { act: 'toggle-privacy', cls: 'icon', icon: s.privacy ? 'visibility' : 'visibility-off', label: s.privacy ? 'Mostrar valores (Ctrl+H)' : 'Ocultar valores (Ctrl+H)' })}
    ${ctx.device.pinHash ? btn('', { act: 'lock', cls: 'icon', icon: 'lock', label: 'Bloquear agora (Ctrl+L)' }) : ''}
    <div class="menuWrap">${btn('', { act: 'menu', cls: 'icon', icon: 'more-horiz', label: 'Mais opções', id: 'menuBtn' })}
      <div class="menu" id="menu" role="menu" hidden>
        ${[['new-transfer', 'Transferência entre contas', 'transfer', ''], ['shared-list', 'Despesas compartilhadas', 'group', ''], ['pdf', 'Relatório em PDF', 'picture-as-pdf', 'Ctrl+P'], ['csv', 'Exportar CSV', 'table-view', 'Ctrl+E'], ['backup', 'Salvar backup JSON', 'download', 'Ctrl+S'], ['restore', 'Restaurar backup', 'upload', 'Ctrl+O'], ['shortcuts', 'Atalhos de teclado', 'keyboard', 'Ctrl+/'], ['about', 'Sobre o Finan+', 'info', '']]
          .map(([a, l, ic, k]) => `<button type="button" role="menuitem" data-act="${a}">${icon(ic, 18)}<span>${l}</span>${k ? `<kbd>${k}</kbd>` : ''}</button>`).join('')}
      </div></div></div>`;
}
export function mobileHeaderHtml() {
  const [week, ...rest] = MonthCalendar.dayTitle(ctx.today, ctx.today).split(', ');
  return `<div><h1>${esc(week)}</h1><small class="headDate">${esc(rest.join(', '))}</small></div>${topPill([
    Features.visible(ctx.state, 'calendario') && ['open-calendar', 'calendar-month', 'Calendário'], eye(), ['go', 'settings', 'Ajustes', { view: 'prefs' }]])}`;
}
/**
 * Barra do celular (NAVEGACAO.md do Android): Início, Lançamentos, Dinheiro e Resumo numa pílula, e o + ao lado.
 * Ajustes fica na engrenagem do topo do Início. Tocar no + abre o menu; segurar abre uma despesa nova (app.js).
 * Ao rolar para baixo, a barra recolhe (body.navCollapsed): aba atual, "voltar ao topo" e o +.
 */
export function bottomNavHtml() {
  const item = id => { const [, label, ic, icOn] = NAV.find(n => n[0] === id); const on = ctx.view === id || (id === 'home' && ['assist', 'prefs'].includes(ctx.view)); return `<button type="button" class="${on ? 'active' : ''}" data-act="go" data-view="${id}" aria-label="${label}" aria-current="${ctx.view === id ? 'page' : 'false'}">${icon(on ? icOn : ic, 22, on ? 'fill' : '')}<span>${id === 'money' ? 'Dinheiro' : label}</span></button>`; };
  const top = `<button type="button" class="navTop" data-act="scroll-top" aria-label="Voltar ao topo">${icon('arrow-upward', 22)}</button>`;
  return `<div class="navBar">${item('home')}${item('moves')}${item('money')}${item('reports')}${top}</div>
    <button type="button" class="fab navFab" data-act="add-choice" aria-label="Adicionar movimentação (segure para nova despesa)">${icon('add', 28)}</button>`;
}
/** o + não flutua mais sobre a lista: fica ao lado da barra (bottomNavHtml) */
export function fabHtml() { return ''; }

export { cap, MONTHS, CARD_PAYMENT_CAT };
