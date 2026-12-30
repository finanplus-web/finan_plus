// Finan+ — Copyright (C) 2026 Juscelino Be
// SPDX-License-Identifier: GPL-3.0-or-later
//
// Meu dinheiro (visual "Saldo gigante", docs/design/SALDO-GIGANTE.md): o saldo nas contas solto no topo, as contas, um
// bloco por cartão, alerta de meta fora do prazo e um bloco por assunto, que abre a página própria
// com "‹ Meu dinheiro": Contas e cartões, Dívidas, Limites mensais, Metas e Categorias. Despesas compartilhadas e
// E se…? abrem as folhas de sempre. Os números vêm de MoneyView, Debts, Finance e Totals; nada de regra nova.
import { Finance, Money, Ops, ymOf, ymYear, ymMonth, MONTHS_SHORT, brDate, brMonthLabel, card as cardOf, Features } from './core.js';
import { MoneyView } from './moneyview.js';
import { Debts } from './debts.js';
import { ScreenRules } from './screenrules.js';
import { Words } from './words.js';
import { icon } from './icons.js';
import { esc, attr, btn, openSheet, closeSheet, notice, toast, promptDlg, toneTile, backLink, segmented, bindSegmented, dangerText, giant, stat, statGrid, ring, tile, tileGrid, panel, panelRow, screenHead, topPill } from './ui.js';
import { ctx, money, hidden, catIcon, catTone } from './ctx.js';
import { sharedCardSubtitle } from './sharedview.js';
import { txRow } from './screens.js';
import { txScreen } from './txscreen.js';

const pct0 = v => String(Math.round(v));
const dm = d => `${d.slice(8, 10)}/${d.slice(5, 7)}`;
const cols2 = (a, b) => ctx.cols === 1 ? a + b : `<div class="cols cols2"><div class="col">${a}</div><div class="col">${b}</div></div>`;
const pageHead = (title, sub = '') => `${backLink('Meu dinheiro', { act: 'page', data: { view: 'money', page: '' } })}
  <div class="pageTitle"><h2 id="moneyTitle" class="pageH" tabindex="-1">${esc(title)}</h2>${sub ? `<p>${esc(sub)}</p>` : ''}</div>`;
const groupHead = (title, action = '') => `<div class="groupHead"><h3>${esc(title)}</h3>${action}</div>`;

export const MONEY_PAGES = ['contas', 'dividas', 'limites', 'metas', 'categorias'];

/** "em 13 dias", "hoje", "vencida" */
const inDays = d => d < 0 ? 'vencida' : d === 0 ? 'hoje' : d === 1 ? 'amanhã' : `em ${d} dias`;
export function moneyView() {
  const p = ctx.page.money;
  if (p === 'contas') return accountsPage();
  if (p === 'dividas') return debtsPage();
  if (p === 'limites') return limitsPage();
  if (p === 'metas') return goalsPage();
  if (p === 'categorias') return categoriesPage();
  const s = ctx.state, today = ctx.today, o = MoneyView.overview(s, today);
  // recursos ocultos (Ajustes › Recursos do app) não aparecem aqui; os dados continuam guardados
  const on = id => Features.visible(s, id);
  const head = screenHead('moneyTitle', 'Meu dinheiro', 'Contas, metas e planos em um só lugar.', ctx.cols === 1 ? topPill([['toggle-privacy', s.privacy ? 'visibility-off' : 'visibility', s.privacy ? 'Mostrar valores financeiros' : 'Ocultar valores financeiros']]) : '');
  const summary = giant('Saldo nas contas', money(o.inAccounts), { cls: o.inAccounts < 0 ? 'negative' : '' })
    + statGrid(s.accounts.map((a, i) => { const v = Finance.accountBalance(s, a); return stat(i === 0 ? 'account-balance' : 'attach-money', i === 0 ? 'accent' : 'inc', a.name, money(v), { act: 'edit-account', data: { id: a.id }, cls: v < 0 ? 'red' : '' }); }))
    + btn(on('cartoes') ? 'Contas e cartões' : 'Contas', { act: 'page', data: { view: 'money', page: 'contas' }, cls: 'quiet wide' });
  const a = on('metas') ? ScreenRules.goalAlert(s, today, hidden()) : null;
  const alert = a ? `<section class="goalAlert" role="note">${icon('warning', 22, 'fill')}<div><b>${esc(a.title)}</b>${a.text ? `<p>${esc(a.text)}</p>` : ''}
    <button type="button" class="btn link" data-act="edit-goal" data-id="${attr(a.goal.id)}">Ajustar contribuição</button></div></section>` : '';
  const cardList = on('cartoes') ? MoneyView.cards(s, today) : [];
  const cardBlocks = !on('cartoes') ? '' : cardList.length ? cardList.map(r => cardBlock(r)).join('')
    : panel([panelRow({ act: 'new-card', icon: 'credit-card', tone: 'card', title: 'Cadastrar um cartão', sub: 'Para acompanhar fatura, limite e vencimento', chevron: true })]);
  // um bloco por assunto, cada um já com o número que importa; os ocultos não deixam buraco
  const pg = page => ({ act: 'page', data: { view: 'money', page } });
  const usage = Finance.budgetUsage(s, ymOf(today)), lims = [...s.limits].filter(([, l]) => l > 0);
  const over = lims.filter(([c, l]) => (usage.get(c) || 0) > l).length, near = lims.filter(([c, l]) => { const u = usage.get(c) || 0; return u >= l * .8 && u <= l; }).length;
  const target = s.goals.reduce((n, g) => n + g.target, 0), debts = Debts.list(s).filter(d => !d.done), shared = s.shared ?? [];
  const tiles = tileGrid([
    on('metas') && tile({ ...pg('metas'), icon: 'flag', tone: 'goal', label: `Metas${s.goals.length ? ` · ${s.goals.length}` : ''}`, value: s.goals.length ? money(o.inGoals) : 'Criar', sub: s.goals.length ? 'guardados' : 'Organize objetivos como viagens e reservas', hide: hidden(), pct: target > 0 ? Math.min(100, o.inGoals * 100 / target) : null }),
    on('limites') && tile({ ...pg('limites'), icon: 'speed', tone: over ? 'exp' : 'accent', label: `Limites${s.limits.size ? ` · ${s.limits.size}` : ''}`, value: !s.limits.size ? 'Definir' : over ? Words.count(over, 'categoria', 'categorias') : near ? Words.count(near, 'categoria', 'categorias') : 'Tudo dentro',
      sub: !s.limits.size ? 'Nenhum limite ainda' : over ? 'acima do limite' : near ? 'perto do limite' : 'nenhum perto do teto', hide: hidden(), pct: lims.length ? Math.max(...lims.map(([c, l]) => Math.max(0, (usage.get(c) || 0) * 100 / l))) : null }),
    on('dividas') && tile({ ...pg('dividas'), icon: 'request-quote', tone: 'exp', label: 'Dívidas', value: debts.length ? money(debts.reduce((n, d) => n + d.pendingTotal, 0)) : 'Nenhuma', sub: debts.length ? `${debts.length} em aberto` : 'em aberto' }),
    on('compartilhadas') && tile({ act: 'shared-list', icon: 'group', tone: 'inc', label: 'Compartilhadas', value: shared.length ? null : 'Dividir', sub: shared.length ? sharedCardSubtitle(s) : 'e ver quem já pagou' }),
    on('simulador') && tile({ act: 'simulator', icon: 'science', tone: 'neutral', label: 'E se…?', value: 'Testar', sub: 'antes de decidir' }),
    tile({ ...pg('categorias'), icon: 'sell', tone: 'neutral', label: 'Categorias', value: String(s.cats.expense.length + s.cats.income.length), sub: `${s.cats.expense.length} de despesa · ${s.cats.income.length} de receita` }),
  ]);
  const nHidden = Features.hidden(s).length;
  const hint = `<button type="button" class="btn link featHint" data-act="features-page">${icon('tune', 18)}<span>Escolher o que aparece no app${nHidden ? ` · ${Words.count(nHidden, 'recurso oculto', 'recursos ocultos')}` : ''}</span></button>`;
  return head + `<div class="stack">${ctx.cols === 1 ? summary + alert + cardBlocks + tiles + hint : cols2(summary + alert + cardBlocks, tiles + hint)}</div>`;
}

// ------------------------------------------------------------------ Contas e cartões
/** bloco lilás de um cartão: anel com o uso do limite, a fatura aberta e "Pagar fatura" */
function cardBlock(r) {
  const c = r.card, h = hidden(), days = r.invoice ? `, ${inDays(r.daysToDue)}` : '';
  const use = h ? 'Uso do limite oculto' : `${r.pct}% do limite · disponível ${Money.format(r.available)}`;
  return `<article class="cardBlock w-card"><div class="cardTop">
      <button type="button" class="cardInfo" data-act="card-detail" data-id="${attr(c.id)}" aria-label="${attr(`${c.name}, ${r.invoice ? `fatura de ${money(r.open)}, vence em ${dm(r.invoice.due)}` : 'sem fatura em aberto'}. ${MoneyView.barDescription(r, h)}. Abrir o cartão`)}">
        ${ring(h ? 0 : r.pct, 'credit-card', 'card')}<span class="meta"><small>${esc(c.name)}</small><b class="num">${r.invoice ? money(r.open) : 'Sem fatura'}</b></span></button>
      ${r.invoice ? btn('Pagar fatura', { act: 'pay-invoice', data: { id: c.id }, cls: 'ink', label: `Pagar fatura ${c.name}` }) : ''}</div>
    <small class="cardLine${r.band === 'CRITICAL' ? ' strong' : ''}">${r.band === 'CRITICAL' ? icon('warning', 15) + ' ' : ''}${esc(use)}</small>
    <small class="cardLine${r.dueSoon && r.daysToDue <= 1 ? ' red' : ''}">Fecha dia ${c.close} · vence dia ${c.due}${days}</small></article>`;
}
function accountsPage() {
  const s = ctx.state, today = ctx.today;
  const few = s.accounts.length >= 1 && s.accounts.length <= 4;
  const accNote = a => { const res = MoneyView.reservedFrom(s, a); return res > 0 ? `+ ${money(res)} guardados em metas` : 'Saldo atual'; };
  const accTone = i => i === 0 ? 'accent' : 'inc', accIcon = i => i === 0 ? 'account-balance' : 'attach-money';
  const accRows = few ? tileGrid(s.accounts.map((a, i) => { const v = Finance.accountBalance(s, a); return tile({ act: 'edit-account', data: { id: a.id }, icon: accIcon(i), tone: accTone(i), label: a.name, value: money(v), valueCls: v < 0 ? 'red' : '', sub: accNote(a) }); }))
    : s.accounts.length ? panel(s.accounts.map((a, i) => { const v = Finance.accountBalance(s, a); return panelRow({ act: 'edit-account', data: { id: a.id }, icon: accIcon(i), tone: accTone(i), title: a.name, sub: accNote(a), right: `<b class="amount num${v < 0 ? ' red' : ''}">${money(v)}</b>` }); }))
      : '<p class="panel pad muted">Adicione uma conta para acompanhar seu saldo.</p>';
  const cardCards = MoneyView.cards(s, today).map(cardBlock).join('') || '<p class="panel pad muted">Adicione um cartão para acompanhar faturas e vencimentos.</p>';
  const accounts = `<section class="stack">${groupHead('Contas', btn('Conta', { act: 'new-account', cls: 'quiet small', icon: 'add', iconSize: 18, label: 'Adicionar conta' }))}${accRows}
    ${s.accounts.length >= 2 ? btn('Transferir entre contas', { act: 'new-transfer', icon: 'transfer', iconSize: 18, cls: 'quiet wide' }) : ''}</section>`;
  const cardsSec = `<section class="stack">${groupHead('Cartões', btn('Cartão', { act: 'new-card', cls: 'quiet small', icon: 'add', iconSize: 18, label: 'Adicionar cartão' }))}${cardCards}</section>`;
  const total = MoneyView.overview(s, today).inAccounts, big = giant('Saldo nas contas', money(total), { cls: total < 0 ? 'negative' : '' });
  // Cartões oculto (Ajustes › Recursos do app): a seção some; as faturas continuam em Próximos vencimentos
  if (!Features.visible(s, 'cartoes')) return pageHead('Contas') + `<div class="stack">${big}${accounts}</div>`;
  return pageHead('Contas e cartões') + `<div class="stack">${big}${cols2(accounts, cardsSec)}</div>`;
}

/** "dez/2026" */
const ymShort = ym => `${MONTHS_SHORT[ymMonth(ym) - 1]}/${ymYear(ym)}`;

/**
 * detalhe do cartão: fatura aberta com pagar, compras de uma fatura (as setas trocam de fatura e cada compra pode ir
 * para a anterior ou a seguinte, FATURA-DA-COMPRA.md), histórico de faturas e "Editar cartão"
 */
export function cardDetailSheet(id, shownYm = null) {
  const s = ctx.state, c = cardOf(s, id);
  if (!c) return;
  const r = MoneyView.cardRow(s, c, ctx.today), st = Finance.cardStatus(s, c, ctx.today);
  const inv = r.invoice;
  const ym = shownYm ?? (inv ?? st.invoices.at(-1))?.ym ?? Finance.invoiceYm(c, ctx.today);
  const buys = s.txs.filter(t => t.cardId === c.id && t.kind === 'expense' && Finance.txInvoiceYm(c, t) === ym).sort((a, b) => a.date < b.date ? 1 : -1);
  const buyRows = buys.map(t => `<div class="invBuy">${txRow(t)}${t.invoice != null ? '<small class="muted invPicked">Fatura escolhida à mão</small>' : ''}
      <div class="invMove">${btn(`Para ${ymShort(ym - 1)}`, { cls: 'soft small', data: { move: -1, id: t.id }, icon: 'chevron-left', iconSize: 16 })}${btn(`Para ${ymShort(ym + 1)}`, { cls: 'soft small', data: { move: 1, id: t.id }, icon: 'chevron-right', iconSize: 16 })}</div></div>`).join('');
  const hist = [...st.invoices].reverse().slice(0, 12).map(i => `<div class="msLine"><span>${esc(brMonthLabel(i.ym))} · vence ${dm(i.due)}</span><b class="num ${i.open > 0 ? 'red' : 'green'}">${i.open > 0 ? esc(`Em aberto: ${money(i.open)}`) : `Paga · ${money(i.total)}`}</b></div>`).join('');
  const body = `${inv ? giant(`Fatura vence em ${dm(inv.due)}`, money(inv.open), { side: `<small>${esc(r.daysToDue < 0 ? 'vencida' : r.daysToDue === 0 ? 'vence hoje' : r.daysToDue === 1 ? 'amanhã' : `daqui a ${r.daysToDue} dias`)}</small>`,
      support: esc(hidden() ? 'Uso do limite oculto' : `${r.pct}% do limite · disponível ${Money.format(r.available)}`) })
      + `<span class="usage${hidden() ? ' sensitive' : ''}" role="img" aria-label="${attr(MoneyView.barDescription(r, hidden()))}"><i style="width:${Math.min(100, r.pct)}%"></i></span>
        ${btn('Pagar fatura', { cls: 'ink wide', id: 'cdPay' })}` : giant('Fatura aberta', money(0), { support: 'Sem fatura em aberto' })}
    <h4 class="subhead">Compras por fatura</h4>
    <div class="panel invNav">${btn('', { cls: 'icon', id: 'cdPrev', icon: 'chevron-left', iconSize: 20, label: 'Fatura anterior' })}
      <span><b>${esc(`Fatura de ${ymShort(ym)}`)}</b><small class="muted">${esc(`fecha ${brDate(Finance.invoiceClose(c, ym))} · vence ${brDate(Finance.invoiceDue(c, ym))}`)}</small></span>
      ${btn('', { cls: 'icon', id: 'cdNext', icon: 'chevron-right', iconSize: 20, label: 'Próxima fatura' })}</div>
    <div class="panel txPanel">${buys.length ? buyRows : '<p class="muted padIn">Nenhuma compra nesta fatura.</p>'}</div>
    <p class="muted small">Se o banco colocou uma compra em outra fatura, mova para a anterior ou a seguinte. A data da compra não muda; numa compra parcelada, as parcelas seguintes vão junto.</p>
    ${hist ? `<h4 class="subhead">Histórico de faturas</h4><section class="panel pad">${hist}</section>` : ''}
    <div class="sheetActions">${btn('Lançar estorno neste cartão', { cls: 'quiet', id: 'cdRefund', icon: 'north-east', iconSize: 18 })}${btn('Editar cartão', { cls: 'quiet', id: 'cdEdit', icon: 'edit', iconSize: 18 })}</div>`;
  openSheet({ title: c.name, subtitle: `Fecha dia ${c.close} · vence dia ${c.due}`, ground: 'card', body, onMount: d => {
    d.querySelector('#cdPay')?.addEventListener('click', () => ctx.actions['pay-invoice']({ dataset: { id: c.id } }));
    d.querySelector('#cdEdit').onclick = () => ctx.actions['edit-card']({ dataset: { id: c.id } });
    // estorno no cartão (ESTORNOS.md): abre a tela de lançamento já no cartão e marcada como estorno
    d.querySelector('#cdRefund').onclick = () => { closeSheet(); txScreen('expense', null, { refundCard: c.id }); };
    d.querySelector('#cdPrev').onclick = () => cardDetailSheet(c.id, ym - 1);
    d.querySelector('#cdNext').onclick = () => cardDetailSheet(c.id, ym + 1);
    for (const b of d.querySelectorAll('[data-move]')) b.onclick = e => {
      e.stopPropagation();
      const by = +b.dataset.move, before = ctx.state, t = before.txs.find(x => x.id === b.dataset.id);
      if (!ctx.commit(Ops.moveInvoice(before, b.dataset.id, by))) return;
      cardDetailSheet(c.id, ym);
      toast(`${t ? Debts.baseName(t.desc) : 'Compra'} foi para a fatura de ${ymShort(ym + by)}`, 5000,
        { action: 'Desfazer', onAction: () => { ctx.replace(before); cardDetailSheet(c.id, ym); } });
    };
  } });
}

// ------------------------------------------------------------------ Dívidas
function debtsPage() {
  const s = ctx.state, list = Debts.list(s);
  const openD = list.filter(d => !d.done), total = openD.reduce((n, d) => n + d.pendingTotal, 0);
  const rows = list.map(d => {
    const paidPct = d.totalCount > 0 ? d.paidCount * 100 / d.totalCount : 0;
    return `<button type="button" class="ringRow${d.done ? '' : ' w-exp'}" data-act="${d.next ? 'edit-tx' : 'open-moves'}" data-id="${attr(d.next?.id ?? '')}" data-q="${attr(d.name)}">
      ${ring(paidPct, 'request-quote', d.done ? 'inc' : 'exp', 56)}<span class="meta"><small>${esc(Words.ordinal(d.name))}</small><b class="num">${d.done ? 'Quitada' : money(d.pendingTotal)}</b>
        <small>${esc([`${d.paidCount} de ${d.totalCount} parcelas pagas`, d.next ? `próxima: ${money(d.next.value)} em ${dm(d.next.date)}` : ''].filter(Boolean).join(' · '))}</small></span>${icon('chevron-right', 18, 'chev')}</button>`;
  }).join('');
  return pageHead('Dívidas', 'Empréstimos e financiamentos em parcelas, montados a partir dos lançamentos da categoria Dívidas.')
    + `<div class="stack narrow">${giant('Falta pagar', money(total), { support: openD.length ? `${Words.count(openD.length, 'dívida', 'dívidas')} em aberto` : 'Nenhuma dívida em aberto' })}
    ${rows || '<p class="panel pad muted">Ao lançar uma parcela de empréstimo ou financiamento, use a categoria Dívidas.</p>'}
    ${btn('Nova dívida', { act: 'new-tx', data: { kind: 'expense', category: Debts.CATEGORY }, cls: 'quiet wide', icon: 'add', iconSize: 18 })}</div>`;
}

// ------------------------------------------------------------------ Limites mensais
function limitsPage() {
  const s = ctx.state, usage = Finance.budgetUsage(s, ymOf(ctx.today));
  const rows = [...s.limits].map(([cat, lim]) => {
    const u = usage.get(cat) || 0, p = lim > 0 ? u * 100 / lim : 0, left = lim - u;
    const tone = left < 0 ? 'exp' : p >= 80 ? 'goal' : 'accent';
    const status = u > lim ? 'Limite ultrapassado' : p >= 100 ? 'Limite atingido' : p >= 80 ? 'Atenção: perto do limite' : 'Dentro do limite';
    return `<button type="button" class="ringRow${p >= 80 ? ` w-${tone}` : ''}" data-act="edit-limit" data-cat="${attr(cat)}" aria-label="${attr(`${Words.ordinal(cat)}: ${money(u)} de ${money(lim)}. ${status}${hidden() ? '' : `, ${pct0(p)}% usado`}. Editar o limite`)}">
      ${ring(hidden() ? 0 : p, catIcon(cat), tone, 56)}<span class="meta"><small>${esc(Words.ordinal(cat))}</small>
        <b class="num">${left < 0 ? `passou ${money(-left)}` : `${p >= 80 ? 'só ' : ''}${money(left)} livres`}</b><small class="num">${money(u)} de ${money(lim)}</small></span>
      ${hidden() ? '' : `<b class="tilePct num t-${tone}">${pct0(p)}%</b>`}</button>`;
  }).join('');
  // o total é a soma dos limites menos o já usado neles (o mesmo de "Livres neste mês" do app Android)
  const lims = [...s.limits], total = lims.reduce((n, [, l]) => n + l, 0), used = lims.reduce((n, [c]) => n + (usage.get(c) || 0), 0), free = total - used;
  return pageHead('Limites mensais', 'Inclui lançamentos pendentes deste mês.')
    + `<div class="stack narrow">${lims.length ? giant(free < 0 ? 'Passou neste mês' : 'Livres neste mês', money(Math.abs(free)), { cls: free < 0 ? 'negative' : '', support: `${money(used)} usados de ${money(total)}` }) : ''}
    ${rows || '<p class="panel pad muted">Defina quanto deseja gastar por categoria para acompanhar seus gastos do mês.</p>'}
    ${btn('Adicionar limite', { act: 'new-limit', cls: 'quiet wide', icon: 'add', iconSize: 18 })}</div>`;
}

// ------------------------------------------------------------------ Metas
function goalsPage() {
  const s = ctx.state, today = ctx.today;
  const rows = s.goals.map(g => {
    const p = g.target > 0 ? Math.min(100, g.saved * 100 / g.target) : 0, plan = Finance.goalPlan(g, today);
    const planTxt = plan.done ? 'Meta atingida' : [
      plan.needed != null ? `Precisa de ${money(plan.needed)}/mês` : null,
      plan.eta != null ? `Conclui em ${brMonthLabel(plan.eta)}${plan.late ? ' (após o prazo)' : ''}` : null,
    ].filter(Boolean).join(' · ');
    const late = plan.late || plan.pastDue;
    return `<button type="button" class="ringRow w-goal" data-act="edit-goal" data-id="${attr(g.id)}">
      ${ring(hidden() ? 0 : p, 'flag', 'goal', 56)}<span class="meta"><small>${esc(g.name)}</small><b class="num">${money(g.saved)}</b><small class="num">de ${money(g.target)}${g.deadline ? ` até ${brDate(g.deadline)}` : ' · sem prazo'}${plan.pastDue ? ' · prazo vencido' : ''}</small>
        ${planTxt ? `<small class="${late ? 'red' : ''}">${esc(planTxt)}</small>` : ''}</span>${hidden() ? '' : `<b class="tilePct num t-goal">${pct0(p)}%</b>`}</button>`;
  }).join('');
  const saved = s.goals.reduce((n, g) => n + g.saved, 0), target = s.goals.reduce((n, g) => n + g.target, 0);
  return pageHead('Metas', s.goals.length ? 'Toque numa meta para editar, guardar ou retirar.' : '')
    + `<div class="stack narrow">${s.goals.length ? giant('Guardado em metas', money(saved), { support: `de ${money(target)} em ${Words.count(s.goals.length, 'meta', 'metas')}` }) : ''}
    ${rows || '<p class="panel pad muted">Uma meta ajuda a acompanhar um objetivo, como uma viagem ou uma reserva.</p>'}
    ${btn('Criar meta', { act: 'new-goal', cls: 'primary wide', icon: 'add', iconSize: 18 })}
    ${Features.visible(s, 'simulador') ? panel([panelRow({ act: 'simulator', icon: 'science', tone: 'neutral', title: 'E se…?', sub: 'Teste antes de criar uma meta', chevron: true })]) : ''}</div>`;
}

// ------------------------------------------------------------------ Categorias
function categoriesPage() {
  const s = ctx.state, kind = ctx.catKind === 'income' ? 'income' : 'expense', list = s.cats[kind];
  const rows = list.map((c, i) => `<li class="catItem" data-i="${i}" data-cat="${attr(c)}">
    <button type="button" class="dragHandle" data-handle="${i}" aria-label="${attr(`Reordenar ${c}. Use as setas para cima e para baixo`)}" aria-describedby="catsHelp">${icon('drag-indicator', 22)}</button>
    <button type="button" class="catName" data-act="cat-edit" data-kind="${kind}" data-cat="${attr(c)}">${toneTile(catIcon(c), catTone(c), 40)}<span>${esc(Words.ordinal(c))}</span></button>
    <span class="catActs">
      <button type="button" class="btn icon tiny" data-act="cat-move" data-kind="${kind}" data-i="${i}" data-d="-1" aria-label="${attr(`Mover ${c} para cima`)}"${i === 0 ? ' disabled' : ''}>${icon('arrow-upward', 18)}</button>
      <button type="button" class="btn icon tiny" data-act="cat-move" data-kind="${kind}" data-i="${i}" data-d="1" aria-label="${attr(`Mover ${c} para baixo`)}"${i === list.length - 1 ? ' disabled' : ''}>${icon('arrow-downward', 18)}</button>
      <button type="button" class="btn icon tiny" data-act="cat-archive" data-kind="${kind}" data-cat="${attr(c)}" aria-label="${attr(`Arquivar ${c}`)}">${icon('archive', 18)}</button></span></li>`).join('');
  return pageHead('Categorias', 'Toque para editar, arraste para ordenar.')
    + `<div class="stack narrow">${segmented('catKind', [['expense', ScreenRules.catsTab('expense', s.cats.expense.length)], ['income', ScreenRules.catsTab('income', s.cats.income.length)]], kind, { label: 'Tipo de categoria' })}
    <ul class="catList panel" id="catList" aria-label="${kind === 'income' ? 'Categorias de receita' : 'Categorias de despesa'}">${rows}</ul>
    <p class="srOnly" id="catsHelp">Arraste pela alça ou use as setas do teclado para mudar a ordem. No celular, deslize a categoria para o lado para arquivar.</p>
    <div class="infoBox">${icon('info', 18)}<p>Cartões e limite especial agora ficam em Contas e cartões. Empréstimos ficam em Dívidas.</p></div>
    ${btn('Nova categoria', { act: 'cat-new', data: { kind }, cls: 'primary wide' })}</div>`;
}

/** liga os gestos da página Categorias: segmentado, arrastar pela alça, setas do teclado e deslizar para arquivar */
export function bindCategories(root) {
  bindSegmented(root, 'catKind', v => { ctx.catKind = v; ctx.render(); });
  const listEl = root.querySelector('#catList');
  if (!listEl) return;
  const kind = ctx.catKind === 'income' ? 'income' : 'expense';
  listEl.querySelectorAll('[data-handle]').forEach(h => {
    h.onkeydown = e => {
      if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return;
      e.preventDefault();
      const i = +h.dataset.handle;
      if (moveCategory(kind, i, i + (e.key === 'ArrowUp' ? -1 : 1))) requestAnimationFrame(() => document.querySelector(`[data-handle="${i + (e.key === 'ArrowUp' ? -1 : 1)}"]`)?.focus());
    };
    h.onpointerdown = e => {
      if (e.button > 0) return;
      e.preventDefault();
      const item = h.closest('.catItem'), items = [...listEl.querySelectorAll('.catItem')], from = +h.dataset.handle;
      const rects = items.map(x => x.getBoundingClientRect()), startY = e.clientY;
      let to = from;
      item.classList.add('dragging');
      h.setPointerCapture(e.pointerId);
      const move = ev => {
        const dy = ev.clientY - startY;
        item.style.transform = `translateY(${dy}px)`;
        const y = rects[from].top + rects[from].height / 2 + dy;
        to = rects.findIndex(r => y < r.bottom);
        if (to < 0) to = items.length - 1;
        items.forEach((x, k) => { if (k === from) return; const shift = from < to ? (k > from && k <= to ? -rects[from].height : 0) : (k < from && k >= to ? rects[from].height : 0); x.style.transform = shift ? `translateY(${shift}px)` : ''; });
      };
      const up = () => {
        h.removeEventListener('pointermove', move); h.removeEventListener('pointerup', up); h.removeEventListener('pointercancel', up);
        items.forEach(x => { x.style.transform = ''; x.classList.remove('dragging'); });
        if (to !== from) moveCategory(kind, from, to);
      };
      h.addEventListener('pointermove', move); h.addEventListener('pointerup', up); h.addEventListener('pointercancel', up);
    };
  });
  // deslizar a linha para o lado (toque): arquiva com Desfazer
  listEl.querySelectorAll('.catName').forEach(b => {
    let sx = null, sy = null, dx = 0;
    b.addEventListener('touchstart', e => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; dx = 0; }, { passive: true });
    b.addEventListener('touchmove', e => {
      if (sx == null) return;
      dx = e.touches[0].clientX - sx;
      if (Math.abs(e.touches[0].clientY - sy) > Math.abs(dx)) { sx = null; b.style.transform = ''; return; }
      b.style.transform = `translateX(${Math.min(0, dx)}px)`; b.classList.toggle('swiping', dx < -30);
    }, { passive: true });
    b.addEventListener('touchend', () => {
      b.style.transform = ''; b.classList.remove('swiping');
      if (sx != null && dx < -90) { suppressClick = true; setTimeout(() => { suppressClick = false; }, 400); archiveCategory(kind, b.dataset.cat); }
      sx = null;
    });
  });
}
let suppressClick = false;
export const catClickSuppressed = () => suppressClick;

function moveCategory(kind, from, to) {
  const s = ctx.state, next = ScreenRules.move(s.cats[kind], from, to);
  if (next === s.cats[kind]) return false;
  ctx.replace({ ...s, cats: { ...s.cats, [kind]: next } });
  return true;
}
export function moveCategoryBy(kind, i, d) { if (moveCategory(kind, i, i + d)) requestAnimationFrame(() => document.querySelector(`[data-act="cat-move"][data-i="${i + d}"][data-d="${d}"]`)?.focus() ?? document.querySelector(`[data-handle="${i + d}"]`)?.focus()); }

/** arquivar = a exclusão de sempre (sai da lista de escolha, o histórico fica), com Desfazer */
export function archiveCategory(kind, cat) {
  const chk = Ops.checkDeleteCategory(ctx.state, kind, cat);
  if (!chk.ok) return notice(chk.title, chk.message);
  const before = ctx.state;
  ctx.replace(Ops.deleteCategory(ctx.state, kind, cat));
  const after = ctx.state;
  toast(`Categoria “${cat}” arquivada`, 6000, { action: 'Desfazer', onAction: () => { if (ctx.state === after) ctx.replace(before); else notice('Não foi possível desfazer', 'Os dados mudaram depois de arquivar.'); } });
}

/** tocar numa categoria: renomear (e arquivar, para quem não desliza) */
export function categoryEditSheet(kind, cat) {
  const used = Ops.categoryUseCount(ctx.state, kind, cat);
  openSheet({ title: 'Editar categoria', subtitle: used ? `${Words.count(used, 'lançamento usa', 'lançamentos usam')} esta categoria. Ao renomear, lançamentos, recorrências e limites acompanham.` : 'Ao renomear, recorrências e limites acompanham.',
    body: `<form id="catF" novalidate><label class="field"><span>Nome</span><input name="name" value="${attr(cat)}" maxlength="40" autocomplete="off"></label>
      <div class="sheetActions">${btn('Salvar', { submit: true, cls: 'primary' })}</div><div class="sheetDanger">${dangerText('Arquivar', { id: 'catArch' })}</div></form>`,
    onMount: d => {
      const f = d.querySelector('#catF');
      f.onsubmit = e => {
        e.preventDefault();
        const n = f.name.value;
        if (n.trim() === cat) { closeSheet(); return; }
        const o = Ops.renameCategory(ctx.state, kind, cat, n);
        if (!o.ok) return notice(o.title, o.message);
        ctx.replace(o.state); closeSheet(); toast('Categoria renomeada');
      };
      d.querySelector('#catArch').onclick = () => { closeSheet(); archiveCategory(kind, cat); };
    } });
}

export async function newCategory(kind) {
  const n = await promptDlg('Nova categoria', kind === 'income' ? 'Categoria de receita.' : 'Categoria de despesa.', { label: 'Nome', max: 40 }, { ok: 'Adicionar' });
  if (n == null) return;
  const o = Ops.addCategory(ctx.state, kind, n);
  if (!o.ok) return notice(o.title, o.message);
  ctx.replace(o.state); toast('Categoria adicionada');
}
