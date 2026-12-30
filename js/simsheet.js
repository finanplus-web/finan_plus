// Finan+ — Copyright (C) 2026 Juscelino Be
// SPDX-License-Identifier: GPL-3.0-or-later
//
// Folha do simulador "E se…?". Só faz contas: saldo, metas e lançamentos não mudam. Duas saídas: "Criar meta com isso",
// que abre o formulário de meta preenchido, e "Salvar para rever depois", que guarda só a simulação (state.sims).
// As contas ficam em simulator.js; mesma tela do app Android (SimulatorSheet.kt). Detalhes em SIMULADOR.md.
import { Money, Finance, Ops, MAX_ABS_CENTS, MONTHS, dom, ymOf, ymMonth, ymYear } from './core.js';
import { GoalView } from './goalmonths.js';
import { Simulator } from './simulator.js';
import { icon } from './icons.js';
import { esc, attr, openSheet, closeSheet, field, moneyInput, input, btn, giant, stat, statGrid, panel, panelRow, ask, toast } from './ui.js';
import { ctx, hidden } from './ctx.js';
import { goalEditor } from './editors.js';

const SCEN = [
  ['save', 'savings', 'E se eu economizar…', 'Ex.: R$ 200 por mês, por 12 meses'],
  ['buy', 'shopping-bag', 'Quanto tempo para comprar…', 'Ex.: um computador de R$ 4.500'],
  ['income', 'work', 'E se minha renda mudar…', 'Ex.: diminuir 15% a partir do mês que vem'],
  ['debt', 'account-balance', 'E se eu antecipar uma dívida…', 'Parcelas que faltam, valor para quitar e quanto sobra'],
];
const TITLES = { save: 'E se eu economizar…?', buy: 'Quanto tempo para comprar?', income: 'E se minha renda mudar…?', debt: 'E se eu antecipar uma dívida…?' };

// o que foi digitado vale enquanto a folha está aberta (trocar de pergunta não apaga); abrir de novo em Relatórios zera
let st = null;
/** valor no campo com o ponto do milhar: "18.848,80" */
const typed = c => Money.format(c).replace(/[^\d.,]/g, '');
/** nome dado pela pessoa; vazio quando é o automático ("Guardar R$ … por mês"), que não serve de nome para uma meta */
const ownName = x => x.name === Ops.simulationName(x.per, x.buy) ? '' : x.name;
// [x]: simulação salva aberta para rever (id guarda qual atualizar); sem ela, uma nova
const freshSave = x => ({ id: x?.id ?? null, name: x ? ownName(x) : '', start: typed(x?.start ?? 0), per: typed(x?.per ?? 20000), months: String(x?.months ?? 12) });
const freshBuy = x => ({ id: x?.id ?? null, what: x?.name ?? '', price: x ? Money.input(x.target) : '', have: x?.start > 0 ? Money.input(x.start) : '', per: x ? Money.input(x.per) : '' });
const fresh = () => ({ inc: '', exp: '', adjust: null, save: freshSave(), buy: freshBuy(), income: { pct: '-15' }, debt: { sel: null, pay: {} } });

const m = c => hidden() ? 'R$ ••••' : Money.format(c);
const plural = (n, one, many) => n === 1 ? `1 ${one}` : `${n} ${many}`;
const line = (l, v, cls = '') => `<div class="simLine"><span>${esc(l)}</span><b class="${cls}">${esc(v)}</b></div>`;
const big = (label, value, sentence, cls = '') => giant(label, value, { cls: cls === 'accent' || cls === 'muted' ? '' : cls, support: sentence ? esc(sentence) : '' });
const result = (value, sentence, cls = '') => big('Resultado', value, sentence, cls);
const whyText = t => `<p class="simWhy">${esc(t)}</p>`;
const msg = t => `<p class="muted">${esc(t)}</p>`;
const TONE = { save: 'inc', buy: 'accent', income: 'goal', debt: 'exp' }, GROUND = { save: 'green', buy: 'card', income: 'red', debt: 'green' };
const safe = `<div class="simSafe">${icon('shield', 16)}<span>Simulação: seus dados não mudam</span></div>`;

function base() {
  const auto = Simulator.base(ctx.state, ctx.today);
  const inc = Money.parse(st.inc), exp = Money.parse(st.exp);
  return { auto, base: Simulator.mkBase(inc ?? auto.income, exp ?? auto.expense, auto.months) };
}

/** abre a folha; [scen] = já numa pergunta. Vindo de Relatórios (reset), começa do zero. */
export function simulatorSheet(scen = null, reset = true) {
  if (reset || !st) st = fresh();
  if (scen === 'saved') return savedSheet();
  const cur = SCEN.find(x => x[0] === scen);
  const body = `<div class="simWrap">${scen === 'save' ? '' : safe}
    ${cur ? `<div id="simOut" class="simOut" aria-live="polite"></div><form class="simForm panel pad" novalidate>${formFor(scen)}</form><div id="simGoal"></div>` : homeBody()}</div>`;
  const d = openSheet({ title: cur ? TITLES[scen] : 'E se…?', ground: cur ? GROUND[scen] : 'card', body, back: cur ? { label: 'E se…?', onClick: () => simulatorSheet(null, false) } : null });
  const inner = d.querySelector('.sheetInner') || d;
  inner.addEventListener('click', e => {
    const b = e.target.closest('[data-sim]');
    if (!b) return;
    const a = b.dataset.sim;
    if (a === 'go') simulatorSheet(b.dataset.s, false);
    else if (a === 'adjust') { st.adjust = !adjustOpen(); simulatorSheet(null, false); }
    else if (a === 'debt') { st.debt.sel = b.dataset.id; simulatorSheet('debt', false); }
    else if (a === 'goal') { const g = goalFor(scen); if (g) { closeSheet(); goalEditor(null, g); } }
    else if (a === 'keep') saveSim(scen);
    else if (a === 'step') { stepSave(b.dataset.f, +b.dataset.d); update(inner, scen); }
    else if (a === 'free') { const f = GoalView.freeTotal(ctx.state, ctx.today); st.save.start = typed(saveNums().start === f ? 0 : f); update(inner, scen); }
  });
  inner.addEventListener('input', e => {
    const el = e.target;
    if (!el.name) return;
    if (el.name === 'inc' || el.name === 'exp') { st[el.name] = el.value; refreshBase(inner); return; }
    if (scen === 'debt') st.debt.pay[curDebt()?.groupId] = el.value; else st[scen][el.name] = el.value;
    update(inner, scen);
  });
  inner.addEventListener('submit', e => e.preventDefault());
  if (cur) update(inner, scen);
  return d;
}

const adjustOpen = () => st.adjust ?? Simulator.base(ctx.state, ctx.today).months === 0;

function baseCard() {
  const { auto, base: b } = base();
  const mo = n => n === 1 ? 'mês' : 'meses';
  return `${giant('Sobra por mês', m(b.left), { cls: b.left < 0 ? 'negative' : '', support: esc(auto.months > 1 ? `Sua base: média dos últimos ${auto.months} meses` : auto.months === 1 ? 'Sua base: média do último mês' : 'Sua base') })}
    ${auto.months === 0 && b.income === 0 && b.expense === 0 ? '<p class="muted small">Ainda não há meses completos com valores realizados. Informe abaixo quanto entra e sai num mês típico.</p>' : ''}
    ${statGrid([stat('arrow-upward', 'inc', 'Entra', m(b.income)), stat('arrow-downward', 'exp', 'Sai', m(b.expense))])}
    ${auto.months >= 1 && auto.months <= 2 ? `<small class="muted">Pouco histórico: a média usa só ${auto.months} ${mo(auto.months)}. Os resultados são aproximados.</small>` : ''}`;
}
function refreshBase(inner) { const el = inner.querySelector('#simBase'); if (el) el.innerHTML = baseCard(); }

function homeBody() {
  const { auto } = base(), open = adjustOpen(), n = (ctx.state.sims ?? []).length;
  return `<div class="stack" id="simBase">${baseCard()}</div>
    <button type="button" class="btn link simAdjust" data-sim="adjust" aria-expanded="${open}">${open ? 'Ocultar ajuste da base' : 'Ajustar a base'}</button>
    ${open ? `<div class="row2 panel pad">${field('Entra por mês', input('inc', st.inc, { inputmode: 'decimal', placeholder: Money.input(auto.income), max: 20 }))}${field('Sai por mês', input('exp', st.exp, { inputmode: 'decimal', placeholder: Money.input(auto.expense), max: 20 }))}</div>
      <small class="muted">Vazio = usa a média. Vale só para esta simulação.</small>` : ''}
    <h4 class="groupTitle">Escolha uma pergunta</h4>
    <div class="tileGrid">${SCEN.map(([k, ic, t, sub]) => `<button type="button" class="tile2 w-${TONE[k]}" data-sim="go" data-s="${k}"><span class="tileTop"><span class="tileDot t-${TONE[k]}">${icon(ic, 20, 'fill')}</span></span><span class="tileTxt"><b>${esc(t)}</b><small>${esc(sub)}</small></span></button>`).join('')}</div>
    ${n ? panel([panelRow({ icon: 'archive', tone: 'neutral', title: 'Simulações salvas', sub: plural(n, 'simulação', 'simulações'), chevron: true, act: 'none' })]).replace('data-act="none"', 'data-sim="go" data-s="saved"') : ''}`;
}

// ------------------------------------------------------------------ formulários
function formFor(scen) {
  if (scen === 'save') return field('Para quê? (opcional)', input('name', st.save.name, { placeholder: 'Ex.: Computador', max: 40 }))
    + stepRow('start', 'Começar com', true) + stepRow('per', 'Guardar por mês', true) + stepRow('months', 'Por quanto tempo', false) + '<div id="simFree"></div>';
  if (scen === 'buy') return field('O que', input('what', st.buy.what, { placeholder: 'Ex.: Computador', max: 40 }))
    + `<div class="row2">${field('Preço (R$)', moneyInput('price', st.buy.price))}${field('Já tenho (R$)', moneyInput('have', st.buy.have))}</div>`
    + field('Guardar por mês (R$)', moneyInput('per', st.buy.per)) + '<small class="muted" id="simShare"></small>';
  if (scen === 'income') return field('Mudança na renda (%)', input('pct', st.income.pct, { inputmode: 'decimal', placeholder: 'Ex.: -15 ou 10', max: 6 }));
  // dívida
  const debts = Simulator.debts(ctx.state, ctx.today);
  if (!debts.length) return '';
  const d = curDebt();
  return `<h4 class="simH">Qual parcelamento</h4><div role="radiogroup">${debts.map(x => `<button type="button" role="radio" aria-checked="${x.groupId === d.groupId}" class="simDebt${x.groupId === d.groupId ? ' on' : ''}" data-sim="debt" data-id="${attr(x.groupId)}">
      <span><b>${esc(x.name)}</b><small>${esc(plural(x.remaining, 'parcela restante', 'parcelas restantes'))} de ${esc(m(x.parcel))}${x.card ? ' · cartão' : ''}</small></span><b>${esc(m(x.left))}</b></button>`).join('')}</div>
    ${field('Valor para quitar hoje (R$)', moneyInput('pay', st.debt.pay[d.groupId] ?? Money.input(d.left)), { hint: 'Use o valor que o credor ou o banco oferecer para quitar.' })}`;
}
/** linha com um número para digitar ou ajustar no − e no + */
function stepRow(name, label, isMoney) {
  const b = (d, ic, say) => `<button type="button" class="btn icon" data-sim="step" data-f="${name}" data-d="${d}" aria-label="${say}: ${esc(label.toLowerCase())}">${icon(ic, 22)}</button>`;
  return `<div class="simStep"><label><small>${esc(label)}</small><span class="simStepVal">${isMoney ? '<i>R$</i>' : ''}${input(name, st.save[name], { inputmode: isMoney ? 'decimal' : 'numeric', max: isMoney ? 15 : 3 })}${isMoney ? '' : '<i id="simUnit"></i>'}</span></label>${b(-1, 'remove', 'Diminuir')}${b(1, 'add', 'Aumentar')}</div>`;
}
/** os números de "economizar": começar com, por mês, meses e o total */
function saveNums() {
  const start = Math.max(0, Money.parse(st.save.start) ?? 0), per = Math.max(0, Money.parse(st.save.per) ?? 0), months = int(st.save.months, 0, 600) ?? 0;
  return { start, per, months, total: start + per * months };
}
function stepSave(f, d) {
  const n = saveNums(), clamp = c => typed(Math.min(MAX_ABS_CENTS, Math.max(0, c)));
  if (f === 'months') st.save.months = String(Math.min(600, Math.max(1, n.months + d)));
  else if (f === 'start') st.save.start = clamp(n.start + d * 10000);
  else st.save.per = clamp(d > 0 ? n.per + 5000 : Math.max(n.per - 5000, Math.min(n.per, 5000)));
}
/** o saldo de hoje sem o que ainda vai sair neste mês: dá para usar sem faltar para as contas */
function freeHtml(start) {
  const s = ctx.state, free = GoalView.freeTotal(s, ctx.today), balance = Finance.currentBalance(Finance.homeView(s));
  if (free <= 0) return '<p class="muted small">As contas deste mês usam todo o saldo de hoje.</p>';
  return `<button type="button" class="simDebt${start === free ? ' on' : ''}" data-sim="free" aria-pressed="${start === free}"><span><b>Usar o que está livre</b><small>${esc(balance > free ? `Saldo de ${m(balance)} menos ${m(balance - free)} de contas a pagar` : 'Seu saldo de hoje, sem contas a pagar neste mês')}</small></span><b class="num">${esc(m(free))}</b></button>`;
}
/** cria a simulação salva ou atualiza a que está aberta */
function saveSim(scen) {
  const x = scen === 'save' ? st.save : st.buy, id = (ctx.state.sims ?? []).some(k => k.id === x.id) ? x.id : null;
  let o;
  if (scen === 'save') { const n = saveNums(); o = Ops.saveSimulation(ctx.state, id, x.name, n.start, n.per, n.months, n.total, false, ctx.today); }
  else { const b = buyNums(); o = Ops.saveSimulation(ctx.state, id, x.what, b.have, b.per, b.r?.months ?? 0, b.price ?? 0, true, ctx.today); }
  if (!ctx.commit(o)) return;
  if (scen === 'save') st.save = freshSave(); else st.buy = freshBuy();
  savedSheet();
  toast(id ? 'Simulação atualizada' : 'Simulação salva');
}
const noBase = b => b.income === 0 && b.expense === 0;
/** simulações salvas: cada uma diz se ainda cabe no mês de hoje */
function savedSheet() {
  const { base: b } = base(), sims = ctx.state.sims ?? [];
  const date = d => `${dom(d)} de ${MONTHS[ymMonth(ymOf(d)) - 1]} de ${ymYear(ymOf(d))}`;
  const card = x => {
    const f = Simulator.fit(b, x), none = noBase(b);
    const text = none ? 'Ainda não há um mês completo para dizer se cabe.' : f.ok ? `Cabe no seu mês. Hoje sobram ${m(f.spare)} por mês.`
      : `Não cabe no seu mês de hoje: faltam ${m(f.missing)}.${f.alt > 0 ? ` Com ${m(f.alt)} por mês, leva ${plural(f.altMonths, 'mês', 'meses')}.` : ''}`;
    const b2 = (a, label, cls) => btn(label, { cls, label: `${label}: ${x.name}` }).replace('<button ', `<button data-saved="${a}" data-id="${attr(x.id)}" `);
    return `<article class="panel pad simSaved"><div class="simSavedTop"><span><b>${esc(x.name)}</b><small class="muted">${esc(date(x.created))}</small></span>
        <button type="button" class="btn icon small" data-saved="del" data-id="${attr(x.id)}" aria-label="${attr(`Excluir a simulação ${x.name}`)}">${icon('delete', 20)}</button></div>
      <b class="simSavedNum num">${esc(m(x.target))}</b><p class="muted">${esc(`${m(x.per)} por mês, por ${plural(x.months, 'mês', 'meses')}${x.start > 0 ? `, começando com ${m(x.start)}` : ''}`)}</p>
      <p class="simFit${none ? '' : f.ok ? ' ok' : ' bad'}">${esc(text)}</p>
      <div class="btnGrid">${b2('open', 'Rever', 'quiet')}${b2('goal', 'Criar meta', 'ink')}</div></article>`;
  };
  const d = openSheet({ title: 'Simulações salvas', subtitle: 'O app confere se cada plano ainda cabe no seu mês.', ground: 'green', back: { label: 'E se…?', onClick: () => simulatorSheet(null, false) },
    body: `<div class="stack">${sims.map(card).join('') || '<p class="panel pad muted">Nenhuma simulação salva.</p>'}</div>` });
  d.querySelector('.sheetInner')?.addEventListener('click', async e => {
    const el = e.target.closest('[data-saved]'), x = el && (ctx.state.sims ?? []).find(k => k.id === el.dataset.id);
    if (!x) return;
    if (el.dataset.saved === 'open') { if (x.buy) st.buy = freshBuy(x); else st.save = freshSave(x); simulatorSheet(x.buy ? 'buy' : 'save', false); }
    else if (el.dataset.saved === 'goal') { closeSheet(); goalEditor(null, { name: ownName(x), target: x.target, monthly: x.per, start: x.start < x.target ? x.start : 0 }); }
    else if (await ask('Excluir esta simulação?', `${x.name}: some da lista e não dá para desfazer. Seu saldo, suas metas e seus lançamentos continuam iguais.`, { ok: 'Excluir', danger: true })) { ctx.replace(Ops.deleteSimulation(ctx.state, x.id)); savedSheet(); }
  });
}
function buyNums() {
  const price = posMoney(st.buy.price), have = Math.max(0, Money.parse(st.buy.have) ?? 0), per = Money.parse(st.buy.per) ?? 0;
  return { price, have, per, r: price == null ? null : Simulator.buy(price, have, per, ctx.today) };
}
function curDebt() {
  const debts = Simulator.debts(ctx.state, ctx.today);
  return debts.find(x => x.groupId === st.debt.sel) || debts[0] || null;
}

// ------------------------------------------------------------------ resultados
function update(inner, scen) {
  const out = inner.querySelector('#simOut'), goal = inner.querySelector('#simGoal');
  const { base: b } = base();
  let html = '', canGoal = false, canKeep = false;
  if (scen === 'save') {
    const n = saveNums(), ok = n.per > 0 && n.months > 0;
    if (!ok) html = msg('Informe quanto guardar por mês e por quanto tempo.');
    else {
      const fits = n.per <= b.left;
      html = big(`Em ${plural(n.months, 'mês', 'meses')} você teria`, m(n.total))
        + `<p class="simFitLine${noBase(b) || fits ? '' : ' bad'}">${esc(noBase(b) ? 'Ainda não há um mês completo para dizer se cabe.' : fits ? `Cabe no seu mês: ainda sobram ${m(b.left - n.per)}.` : `Não cabe no seu mês: faltam ${m(n.per - b.left)}.`)}</p>`;
    }
    // os botões − e + e "Usar o que está livre" mudam os campos; quem está digitando não perde o cursor
    for (const k of ['start', 'per', 'months']) { const el = inner.querySelector(`[name=${k}]`); if (el && el !== document.activeElement) el.value = st.save[k]; }
    inner.querySelector('[name=months]').style.setProperty('--len', Math.max(1, st.save.months.length));
    inner.querySelector('#simUnit').textContent = n.months === 1 ? 'mês' : 'meses';
    inner.querySelector('#simFree').innerHTML = freeHtml(n.start);
    canGoal = canKeep = ok;
  } else if (scen === 'buy') {
    const { price: pr, have: hv, per: pm, r } = buyNums();
    const share = inner.querySelector('#simShare');
    if (share) share.textContent = pm > 0 && b.left > 0 && !hidden() ? `${Math.round(pm * 100 / b.left)}% do que sobra por mês (${Money.format(b.left)})` : '';
    if (pr == null) html = msg('Informe o preço.');
    else if (r == null) html = msg('Informe quanto dá para guardar por mês.');
    else if (r.months === 0) html = result('Já dá', 'Você já tem o valor.');
    else {
      const bars = Math.min(r.months, 36);
      const chart = `<div class="simChart${hidden() ? ' sensitive' : ''}" role="img" aria-label="Gráfico do valor juntado mês a mês">${Array.from({ length: bars }, (_, i) => `<i class="${i === bars - 1 ? 'done' : ''}" style="height:${(12 + 88 * (i + 1) / bars).toFixed(1)}%"></i>`).join('')}</div>`;
      html = result(plural(r.months, 'mês', 'meses'), `Você teria o valor em ${Simulator.monthYear(r.doneYm)}.`) + chart
        + [pm * 2, Math.trunc(pm / 2)].filter(x => x > 0).map(alt => { const a = Simulator.buy(pr, hv, alt, ctx.today); return a ? line(`Guardando ${m(alt)}/mês`, `${plural(a.months, 'mês', 'meses')} · ${Simulator.monthYear(a.doneYm)}`) : ''; }).join('')
        + whyText(`Conta: falta ${m(r.missing)} ÷ ${m(pm)} por mês = ${plural(r.months, 'mês', 'meses')} (arredondado para cima), começando no mês que vem. Não considera rendimento nem mudança de preço.`);
    }
    canGoal = pr != null && pm > 0;
    canKeep = canGoal && r.months >= 1 && r.months <= 600;
  } else if (scen === 'income') {
    const raw = String(st.income.pct).replace(',', '.').trim(), v = /^[-+]?\d+(\.\d+)?$/.test(raw) ? +raw : NaN;
    if (!(v > -100 && v <= 1000)) html = msg('Informe a mudança em porcentagem (ex.: -15 para diminuir 15%).');
    else if (b.income === 0) html = msg('Sem renda na base: ajuste a base em "E se…?".');
    else {
      const r = Simulator.income(b, v, Simulator.goalsMonthly(ctx.state));
      const sign = x => (x >= 0 ? '+ ' : '− ') + m(Math.abs(x));
      html = result(m(r.newLeft), r.newLeft >= 0 ? 'passaria a sobrar por mês.' : 'faltariam por mês.', r.newLeft < 0 ? 'red' : 'accent')
        + line('Renda por mês', `${m(b.income)} → ${m(r.newIncome)}`) + line('Diferença por mês', sign(r.diff), r.diff < 0 ? 'red' : 'green')
        + line('Em 12 meses', sign(r.yearDiff), r.yearDiff < 0 ? 'red' : 'green')
        + (r.goalsMonthly > 0 ? (r.newLeft >= r.goalsMonthly ? `<p class="muted small">Suas metas pedem ${esc(m(r.goalsMonthly))} por mês: ainda cabe no que sobra.</p>`
          : `<p class="red small">Suas metas pedem ${esc(m(r.goalsMonthly))} por mês: não cabe no que sobraria. Os prazos das metas atrasariam.</p>`) : '')
        + whyText(`Conta: renda da base × (1 ${v >= 0 ? '+' : '−'} ${String(Math.abs(v)).replace('.', ',')}%), com as despesas da base iguais. Começa a valer no mês que vem.`);
    }
  } else {
    const d = curDebt();
    if (!d) html = msg('Nenhuma compra parcelada com parcelas a pagar. As parcelas aparecem aqui quando um lançamento é feito com "Parcelas" maior que 1.');
    else {
      const pay = posMoney(st.debt.pay[d.groupId] ?? Money.input(d.left));
      if (pay == null) html = msg('Informe o valor para quitar.');
      else {
        const r = Simulator.payoff(d, pay, Finance.currentBalance(ctx.state));
        html = result(r.saved > 0 ? m(r.saved) : 'Sem desconto', r.saved > 0 ? `a menos do que pagar as ${plural(r.months, 'parcela', 'parcelas')}.` : 'Pagar hoje o mesmo valor só adianta a saída do dinheiro.', r.saved > 0 ? 'green' : 'muted')
          + line('Pagaria hoje', m(r.payNow)) + line('Deixaria de pagar', `${plural(r.months, 'parcela', 'parcelas')} de ${m(d.parcel)}`)
          + line('A partir do mês que vem, sobra a mais', `+ ${m(r.freedPerMonth)} por mês`, 'green')
          + line('Saldo das contas depois de pagar', m(r.balanceAfter), r.balanceAfter < 0 ? 'red' : '')
          + (r.balanceAfter < 0 ? '<p class="red small">O saldo atual não cobre esse pagamento.</p>' : '')
          + whyText(`O Finan+ não conhece os juros do parcelamento: a economia é só a diferença entre o que falta (${m(d.left)}) e o valor para quitar. ${d.card ? 'No cartão, a antecipação é feita com o banco do cartão.' : 'Confirme o valor com o credor.'}`);
      }
    }
  }
  out.innerHTML = html;
  const sim = (a, label, o) => btn(label, o).replace('<button ', `<button data-sim="${a}" `);
  const editing = (ctx.state.sims ?? []).some(x => x.id === st[scen]?.id);
  goal.innerHTML = (scen === 'save' ? '<p class="msNote">É só uma simulação: seu dinheiro continua onde está. Não considera rendimento.</p>' : '')
    + (canGoal ? sim('goal', 'Criar meta com isso', { cls: 'primary wide', icon: 'flag' }) : '') + (canKeep ? sim('keep', editing ? 'Salvar mudanças' : 'Salvar para rever depois', { cls: 'quiet wide' }) : '');
}

/** valores iniciais da meta a partir da simulação aberta */
function goalFor(scen) {
  if (scen === 'save') { const n = saveNums(); return n.per > 0 && n.months > 0 ? { name: st.save.name.trim(), target: n.total, monthly: n.per, start: n.start } : null; }
  if (scen === 'buy') { const b = buyNums(); return b.price == null || b.per <= 0 ? null : { name: st.buy.what.trim() || 'Compra', target: b.price, monthly: b.per, start: b.have < b.price ? b.have : 0 }; }
  return null;
}

function posMoney(t) { const v = Money.parse(t); return v != null && v > 0 ? v : null; }
function int(t, lo, hi) { const s = String(t ?? '').trim(); if (!/^\d+$/.test(s)) return null; const n = +s; return n >= lo && n <= hi ? n : null; }
