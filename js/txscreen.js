// Finan+ — Copyright (C) 2026 Juscelino Be
// SPDX-License-Identifier: GPL-3.0-or-later
//
// Nova despesa / Nova receita / Editar lançamento (Android 1.11, TxScreen.kt; REDESIGN-COERENCIA.md §5 e LANCAMENTO.md).
// Tela cheia no celular e janela grande no computador: X, título, "Ler boleto", Despesa | Receita (neutro), valor em
// destaque com formatação pt-BR enquanto digita, categorias e data em chips, descrição com sugestões e "Mais opções"
// recolhido com resumo. Salva pelo mesmo Ops.saveTx de antes (nenhum campo novo) e avisa com "Desfazer".
// Reserva para meta e pagamento de fatura continuam nos editores de antes (editors.js).
import { Ops, Finance, addDays, brDate, isFlow, isRefund, NOTE_MAX, Features, ymYear, ymMonth, MONTHS_SHORT, card as cardOf } from './core.js';
import { Categorizer } from './assist.js';
import { AmountInput, TxForm } from './txform.js';
import { Words } from './words.js';
import { ScreenRules } from './screenrules.js';
import { icon } from './icons.js';
import { toneTile, esc, attr, openSheet, closeSheet, notice, ask, confirmDlg, toast, why, segmented, bindSegmented, stepper, bindStepper,
  selectField, setSelectValue, dangerText, pickOption, CREATE_PREFIX, btn } from './ui.js';
import { ctx, catIcon, catTone } from './ctx.js';
import { billImportSheet } from './billsheet.js';
import { anticipateSheet } from './anticipatesheet.js';

/**
 * [kind]: 'expense' | 'income'; [t]: lançamento a editar (receita ou despesa comum); o: { date, category }
 * (data e categoria iniciais de um lançamento novo, ex.: o dia do calendário ou "Nova dívida");
 * o.refundCard: abrir já como estorno neste cartão ("Lançar estorno neste cartão", ESTORNOS.md).
 */
export function txScreen(kind = 'expense', t = null, o = {}) {
  const s = ctx.state, today = ctx.today;
  // lê o estado atual: uma categoria criada aqui mesmo ("Criar categoria …") já aparece nas opções
  const choicesOf = k => TxForm.choices(ctx.state.cats[k]);
  const recent1 = k => TxForm.recentCategories(s.txs, k, choicesOf(k), 1)[0] ?? '';
  const init = {
    kind: t?.kind ?? kind,
    amount: t ? AmountInput.fromCents(t.value) : '',
    date: t?.date ?? o.date ?? today,
    desc: t?.desc ?? '',
    note: t?.note ?? '',
    accountId: t?.accountId ?? s.accounts[0].id,
    cardId: t?.cardId || s.cards[0]?.id || '',
    useCard: !!t?.cardId,
    refund: !!t && isRefund(t),
    // fatura escolhida à mão (FATURA-DA-COMPRA.md): null = automática pela data
    invoice: t?.invoice ?? null,
  };
  // aberto por "Lançar estorno neste cartão": já no cartão e marcado como estorno
  const refundCard = !t && o.refundCard && s.cards.some(c => c.id === o.refundCard) ? o.refundCard : null;
  if (refundCard) Object.assign(init, { cardId: refundCard, useCard: true, refund: true });
  init.category = t?.category ?? o.category ?? recent1(init.kind);
  init.paid = t ? t.paid : Ops.defaultPaid(init.date, today);
  const st = { ...init, paidTouched: false, reps: 1, repsMode: 'TOTAL', recurring: false, more: !!refundCard };
  const dirty = () => ['kind', 'amount', 'category', 'date', 'desc', 'note', 'paid', 'accountId', 'cardId', 'useCard', 'refund', 'invoice'].some(k => st[k] !== init[k])
    || (!t && (st.reps !== 1 || st.repsMode !== 'TOTAL' || st.recurring));
  const canClose = async () => !dirty() || await ask('Descartar alterações?', 'O que você digitou neste formulário será perdido.', { ok: 'Descartar', cancel: 'Continuar editando', danger: true });

  const isExp = () => st.kind === 'expense';
  // Cartões oculto (Ajustes › Recursos do app): só contas, a não ser que o lançamento já seja no cartão
  const canCard = () => isExp() && s.cards.length > 0 && (Features.visible(s, 'cartoes') || !!t?.cardId);
  const card = () => st.useCard && canCard();
  // estorno só existe no cartão: trocar para conta ou receita desliga sem perder a escolha
  const refund = () => st.refund && card();
  const title = () => t ? 'Editar lançamento' : refund() ? 'Estorno no cartão' : isExp() ? 'Nova despesa' : 'Nova receita';
  const payOptions = () => [
    ...s.accounts.map(a => [`a:${a.id}`, a.name, 'account-balance', canCard() ? 'Contas' : undefined]),
    ...(canCard() ? s.cards.map(c => [`c:${c.id}`, c.name, 'credit-card', 'Cartões']) : []),
  ];
  const payValue = () => card() ? `c:${st.cardId}` : `a:${st.accountId}`;
  const payName = () => card() ? s.cards.find(c => c.id === st.cardId)?.name ?? '' : s.accounts.find(a => a.id === st.accountId)?.name ?? '';

  const body = `<div class="txScreen">
    <header class="txTop">
      <h2 id="sheetTitle" class="txTitle">${esc(title())}</h2>
      <div class="topPill">${t ? '' : `<button type="button" class="txBill" id="txBill" aria-label="Ler boleto">${icon('barcode', 22)}</button>`}<button type="button" class="txClose" data-close aria-label="Fechar">${icon('close', 22)}</button></div>
    </header>
    <form id="txForm" class="txBody" novalidate>
      ${segmented('kind', [['expense', 'Despesa', 'arrow-downward'], ['income', 'Receita', 'arrow-upward']], st.kind, { label: 'Tipo do lançamento', cls: 'txKind' })}
      <label class="amountBox" for="txAmount"><span class="fLabel" id="txAsk">Quanto foi?</span>
        <span class="amountRow"><span class="cur" aria-hidden="true">R$</span><input id="txAmount" name="amount" inputmode="decimal" autocomplete="off" placeholder="0,00" maxlength="22" value="${attr(st.amount)}" aria-label="Valor em reais" aria-describedby="txAmtErr"></span>
        <small class="amtErr" id="txAmtErr" role="alert"></small></label>
      <section class="panel pad txCard"><h3 class="fLabel" id="txCatLabel">Categoria</h3><div class="catTiles" id="txCats" role="group" aria-labelledby="txCatLabel"></div>
      <small class="muted catTip">Não achou a categoria? Toque em Todas para buscar ou criar uma nova.</small></section>
      <section class="panel pad txCard">
      <h3 class="fLabel" id="txDateLabel">Data</h3><div class="chipRow" id="txDates" role="group" aria-labelledby="txDateLabel"></div>
      <input type="date" id="txDate" class="txDateInput" value="${attr(st.date)}" aria-label="Escolher a data" hidden>
      <label class="fLabel" for="txDesc">Descrição (opcional)</label>
      <input id="txDesc" name="desc" class="txDesc" maxlength="${Ops.TX_DESC_MAX ?? 200}" autocomplete="off" placeholder="Ex.: mercado da semana" value="${attr(st.desc)}">
      <div class="sugRow" id="txSug" role="group" aria-label="Descrições mais usadas"></div>
      <div id="catHint"></div>
      <label class="fLabel" for="txNote">Anotações (opcional)</label>
      <textarea id="txNote" name="note" class="txDesc txNote" rows="2" maxlength="${NOTE_MAX}" placeholder="Ex.: troca combinada com a loja até 20/12" aria-describedby="txNoteCount">${esc(st.note)}</textarea>
      <small class="muted small txNoteCount" id="txNoteCount" aria-live="polite"></small></section>
      <section class="moreCard panel">
        <button type="button" class="moreHead" id="txMoreBtn" aria-expanded="false" aria-controls="txMore">${toneTile('tune', 'neutral', 40)}<span><b>Mais opções</b><small id="txMoreSum"></small></span>${icon('expand-more', 22)}</button>
        <div class="moreBody" id="txMore"${refundCard ? '' : ' hidden'}>
          <div id="txPayWrap"></div>
          <label class="switchRow" id="txRefundRow"><span><b>Estorno no cartão</b><small class="muted">Valor devolvido na fatura (ex.: produto com defeito). Abate a fatura e o gasto da categoria.</small></span><input type="checkbox" role="switch" name="refund"${init.refund ? ' checked' : ''}></label>
          <div id="txInvWrap"></div>
          <div id="txPaidWrap"><h4 class="fLabel" id="txPaidLabel"></h4><div id="txPaidSeg"></div></div>
          ${t?.scheduledDate ? `<p class="muted small">Data prevista original: ${brDate(t.scheduledDate)}. Ela será restaurada se o lançamento voltar a ficar pendente.</p>` : ''}
          ${t ? '' : `<div id="txRepsWrap">${stepper('reps', 'Parcelas', 1, 1, 48, v => v === 1 ? 'À vista' : `${v}x`)}
            <div id="txRepsMode" hidden>${segmented('repsMode', [['TOTAL', 'Valor total'], ['EACH', 'Valor de cada parcela']], 'TOTAL', { label: 'O valor informado é' })}</div>
            <label class="switchRow"><span><b id="txRepeatLabel"></b></span><input type="checkbox" role="switch" name="recurring"></label></div>`}
        </div>
      </section>
      ${t && Ops.futureParcels(s, t.id, today).length ? btn('Antecipar parcelas', { id: 'txAnticipate', cls: 'quiet wide', icon: 'credit-card', iconSize: 18 }) : ''}
      ${t ? `<div class="txDanger">${dangerText('Excluir lançamento', { id: 'txDelete' })}</div>` : ''}
    </form>
    <footer class="txFoot"><button type="submit" form="txForm" class="btn primary txSave" id="txSave"></button></footer>
  </div>`;
  const d = openSheet({ raw: true, cls: 'txSheet', ground: refundCard ? 'card' : init.kind === 'income' ? 'green' : 'red', body, canClose, focus: t ? '.txClose' : '#txAmount' });
  const f = d.querySelector('#txForm'), amt = d.querySelector('#txAmount'), descEl = d.querySelector('#txDesc');
  // fechar e Esc perguntam antes de descartar (openSheet liga o [data-close] e o Esc com canClose)

  // ---- categorias em chips: a escolhida, as usadas recentemente e as primeiras, até 4, e "Todas ›"
  const drawCats = () => {
    const all = choicesOf(st.kind), cur = TxForm.displayCategory(st.category);
    const list = [...new Set([cur, ...TxForm.recentCategories(s.txs, st.kind, all, 4), ...all].filter(c => String(c ?? '').trim()))].slice(0, 4);
    // quadradinhos com ícone e nome embaixo (REDESENHO.md do app Android): as 4 mais usadas e "Todas"
    d.querySelector('#txCats').innerHTML = list.map(c => `<button type="button" class="catTile${c === cur ? ' on' : ''}" data-cat="${attr(c)}" aria-pressed="${c === cur}"><span class="catTileIc t-${catTone(c)}">${icon(catIcon(c), 24, 'fill')}</span><span class="catTileName">${esc(Words.ordinal(c))}</span></button>`).join('')
      + `<button type="button" class="catTile" id="txAllCats" aria-haspopup="dialog"><span class="catTileIc t-neutral">${icon('more-horiz', 24)}</span><span class="catTileName">Todas</span></button>`;
  };
  const drawDates = () => {
    const y = addDays(today, -1), other = st.date !== today && st.date !== y;
    const chip = (id, label, on, ic = '') => `<button type="button" class="fchip${on ? ' on' : ''}" data-date="${id}" aria-pressed="${on}">${ic ? icon(ic, 18) : ''}<span>${esc(label)}</span></button>`;
    d.querySelector('#txDates').innerHTML = chip('today', 'Hoje', st.date === today) + chip('yesterday', 'Ontem', st.date === y)
      + chip('pick', other ? brDate(st.date) : 'Escolher', other, 'calendar-month');
  };
  const drawSug = () => {
    const sug = TxForm.descriptionSuggestions(s.txs, st.kind, 8);
    d.querySelector('#txSug').innerHTML = sug.map(x => `<button type="button" class="sugChip" data-sug="${attr(x)}">${esc(Words.ordinal(x))}</button>`).join('');
  };
  const drawPay = () => {
    d.querySelector('#txPayWrap').innerHTML = selectField('pay', isExp() ? 'Pagar com' : 'Receber em', payOptions(), payValue());
    d.querySelector('#txPaidWrap').hidden = card();
    d.querySelector('#txPaidLabel').textContent = isExp() ? 'Situação da despesa' : 'Situação da receita';
    d.querySelector('#txPaidSeg').innerHTML = segmented('paid', [['1', isExp() ? 'Já paga' : 'Já recebida'], ['0', isExp() ? 'A pagar' : 'A receber']], st.paid ? '1' : '0', { label: 'Situação' });
    bindSegmented(d, 'paid', v => { st.paid = v === '1'; st.paidTouched = true; sync(); });
  };
  // fatura da compra (FATURA-DA-COMPRA.md): a anterior, a da data e a seguinte
  const ymShort = ym => `${MONTHS_SHORT[ymMonth(ym) - 1]}/${ymYear(ym)}`;
  const drawInv = () => {
    const w = d.querySelector('#txInvWrap'), c = card() ? cardOf(ctx.state, st.cardId) : null;
    if (!c || !st.date) { w.innerHTML = ''; return; }
    const auto = Finance.invoiceYm(c, st.date), cur = st.invoice ?? auto;
    const opts = [...new Set([auto - 1, auto, auto + 1, ...(st.invoice != null ? [st.invoice] : [])])].sort((a, b) => a - b);
    w.innerHTML = `<div class="invHead"><h4 class="fLabel">Fatura</h4>${st.invoice != null ? '<button type="button" class="linkBtn" id="txInvAuto">Usar automático</button>' : ''}</div>
      <div class="invPick" role="radiogroup" aria-label="Fatura">${opts.map(ym => {
        const on = ym === cur, due = Finance.invoiceDue(c, ym);
        return `<button type="button" class="invOpt${on ? ' on' : ''}" role="radio" aria-checked="${on}" data-inv="${ym}"><b>${esc(ymShort(ym))}</b><small>vence ${due.slice(8, 10)}/${due.slice(5, 7)}</small></button>`;
      }).join('')}</div>
      <small class="muted small">${esc(st.invoice == null ? `Automática: pela data da compra e o fechamento no dia ${c.close}. Se o banco colocou a compra em outra fatura, toque nela.`
        : `Pela data, entraria na fatura de ${ymShort(auto)}. O Finan+ vai manter a de ${ymShort(st.invoice)}.`)}</small>`;
    for (const b of w.querySelectorAll('[data-inv]')) b.onclick = () => { const ym = +b.dataset.inv; st.invoice = ym === auto ? null : ym; sync(); };
    const a = w.querySelector('#txInvAuto');
    if (a) a.onclick = () => { st.invoice = null; sync(); };
  };
  const sync = () => {
    drawInv();
    const pos = AmountInput.isPositive(st.amount);
    d.querySelector('#txSave').disabled = !pos;
    d.querySelector('#txSave').textContent = refund() ? 'Salvar estorno' : isExp() ? 'Salvar despesa' : 'Salvar receita';
    d.querySelector('#txAmtErr').textContent = AmountInput.isZeroTyped(st.amount) ? 'Informe um valor maior que zero.' : '';
    d.querySelector('.amountBox').classList.toggle('inc', !isExp() || refund());
    d.dataset.ground = refund() ? 'card' : isExp() ? 'red' : 'green'; // o fundo diz se entrou ou saiu
    d.querySelector('#sheetTitle').textContent = title();
    const bill = d.querySelector('#txBill');
    if (bill) bill.hidden = !isExp() || refund();
    d.querySelector('#txMoreSum').textContent = ScreenRules.moreSummary({ payName: payName(), card: card(), paid: st.paid, income: !isExp(), reps: st.reps, refund: refund() });
    d.querySelector('#txRefundRow').hidden = !card();
    const repsWrap = d.querySelector('#txRepsWrap');
    if (repsWrap) repsWrap.hidden = refund();
    const rl = d.querySelector('#txRepeatLabel');
    if (rl) rl.textContent = isExp() ? 'Repetir esta despesa todo mês' : 'Repetir esta receita todo mês';
    const rm = d.querySelector('#txRepsMode');
    if (rm) rm.hidden = st.reps <= 1;
    // a fonte encolhe quando o valor é longo
    amt.style.setProperty('--len', Math.max(4, st.amount.length || 4));
  };

  // ---- assistente: sugestão de categoria pela descrição (como antes)
  const categorizers = {};
  const hint = () => {
    const box = d.querySelector('#catHint');
    const c = ctx.device.assistCategory ? (categorizers[st.kind] ??= new Categorizer(s, st.kind, ctx.dict)) : null;
    const enabled = !t || st.desc !== t.desc;
    const g = c && enabled && st.desc.trim().length >= 2 ? c.suggest(st.desc) : null;
    if (!g || g.category === st.category) { box.innerHTML = ''; return; }
    const src = g.source === 'SAME_DESCRIPTION' ? 'pelo que você já lançou' : g.source === 'LEARNED' ? 'aprendido com seus lançamentos' : 'pelo dicionário';
    box.innerHTML = `<div class="catHint">${icon('auto-awesome', 16)}<div><b>Sugestão: ${esc(g.category)}</b><small>${src}</small>${why(g.why)}</div>${btn('Usar', { cls: 'primary small', id: 'useCat' })}</div>`;
    box.querySelector('#useCat').onclick = () => { st.category = g.category; drawCats(); hint(); };
  };

  // ---- eventos
  bindSegmented(d, 'kind', v => {
    if (v === st.kind) return;
    st.kind = v;
    st.category = TxForm.categoryAfterKindChange(st.category, choicesOf(v)) || recent1(v);
    if (!canCard()) st.useCard = false;
    drawCats(); drawSug(); drawPay(); hint(); sync();
  });
  amt.oninput = () => {
    const before = amt.value, caretFromEnd = before.length - (amt.selectionStart ?? before.length);
    st.amount = AmountInput.format(before);
    if (st.amount !== before) { amt.value = st.amount; const p = Math.max(0, st.amount.length - caretFromEnd); amt.setSelectionRange(p, p); }
    sync();
  };
  d.querySelector('#txCats').onclick = async e => {
    const b = e.target.closest('[data-cat]');
    if (b) { st.category = b.dataset.cat; drawCats(); hint(); return; }
    if (!e.target.closest('#txAllCats')) return;
    const all = [...new Set([...choicesOf(st.kind), TxForm.displayCategory(st.category)].filter(c => String(c ?? '').trim()))];
    const v = await pickOption({ title: 'Escolher categoria', search: true, value: TxForm.displayCategory(st.category),
      options: all.map(c => ({ value: c, label: Words.ordinal(c), icon: catIcon(c) })), footer: { label: 'Gerenciar categorias', icon: 'sell', value: '\u0000manage' },
      create: { label: n => `Criar categoria “${n}”`, newLabel: 'Nova categoria', newSub: 'Crie aqui, sem perder o que você já preencheu', placeholder: 'Nome da nova categoria' } });
    // criar categoria sem sair do lançamento: o valor, a data e o resto continuam
    if (typeof v === 'string' && v.startsWith(CREATE_PREFIX)) {
      const o2 = Ops.addCategory(ctx.state, st.kind, v.slice(CREATE_PREFIX.length));
      if (!o2.ok) { notice(o2.title, o2.message); return; }
      ctx.replace(o2.state);
      st.category = v.slice(CREATE_PREFIX.length).trim().slice(0, 40); drawCats(); hint();
      toast('Categoria criada');
      d.querySelector('#txAllCats')?.focus();
      return;
    }
    if (v === '\u0000manage') { if (await canClose()) { closeSheet(); ctx.catKind = st.kind; ctx.go('money', { page: 'categorias' }); } return; }
    if (v != null) { st.category = v; drawCats(); hint(); }
    d.querySelector('#txAllCats')?.focus();
  };
  const dateInput = d.querySelector('#txDate');
  const setDate = v => {
    if (!v) return;
    st.date = v;
    if (!t && !st.paidTouched) { st.paid = Ops.defaultPaid(v, today); drawPay(); }
    drawDates(); sync();
  };
  d.querySelector('#txDates').onclick = e => {
    const b = e.target.closest('[data-date]');
    if (!b) return;
    if (b.dataset.date === 'today') { dateInput.hidden = true; setDate(today); }
    else if (b.dataset.date === 'yesterday') { dateInput.hidden = true; setDate(addDays(today, -1)); }
    else { dateInput.hidden = false; dateInput.focus(); try { dateInput.showPicker?.(); } catch { /* só com gesto: o campo fica visível */ } }
  };
  dateInput.onchange = () => setDate(dateInput.value);
  descEl.oninput = () => { st.desc = descEl.value; hint(); };
  // anotações: crescem com o texto; o contador só aparece perto do limite
  const noteEl = d.querySelector('#txNote'), noteCount = d.querySelector('#txNoteCount');
  const fitNote = () => {
    noteEl.style.height = 'auto'; noteEl.style.height = `${Math.min(noteEl.scrollHeight + 2, 240)}px`;
    const n = [...noteEl.value].length;
    noteCount.textContent = n >= NOTE_MAX * 0.8 ? `${n} de ${NOTE_MAX} caracteres` : '';
  };
  noteEl.oninput = () => { st.note = noteEl.value; fitNote(); };
  fitNote();
  d.querySelector('#txSug').onclick = e => { const b = e.target.closest('[data-sug]'); if (b) { st.desc = b.dataset.sug.slice(0, 200); descEl.value = st.desc; hint(); descEl.focus(); } };
  const moreBtn = d.querySelector('#txMoreBtn');
  moreBtn.onclick = () => { st.more = !st.more; d.querySelector('#txMore').hidden = !st.more; moreBtn.setAttribute('aria-expanded', st.more); moreBtn.classList.toggle('open', st.more); };
  f.addEventListener('change', e => {
    if (e.target.name === 'pay') {
      const v = e.target.value;
      if (v.startsWith('c:')) { st.useCard = true; st.cardId = v.slice(2); } else { st.useCard = false; st.accountId = v.slice(2); }
      d.querySelector('#txPaidWrap').hidden = card();
      sync();
    } else if (e.target.name === 'recurring') { st.recurring = e.target.checked; }
    else if (e.target.name === 'refund') { st.refund = e.target.checked; sync(); }
  });
  bindStepper(d, 'reps', v => v === 1 ? 'À vista' : `${v}x`, v => { st.reps = v; sync(); });
  bindSegmented(d, 'repsMode', v => { st.repsMode = v; });
  d.querySelector('#txBill')?.addEventListener('click', async () => { if (await canClose()) billImportSheet(); });

  // compra parcelada no cartão com parcelas em faturas futuras (ANTECIPAR.md)
  d.querySelector('#txAnticipate')?.addEventListener('click', async () => { if (await canClose()) anticipateSheet(t.id); });

  let busy = false;
  f.onsubmit = e => {
    e.preventDefault();
    if (busy || !AmountInput.isPositive(st.amount)) return;
    busy = true; setTimeout(() => { busy = false; }, 300);
    // sem categoria escolhida, salva em "Outros" (ou na primeira do tipo, se não houver "Outros")
    const cats = ctx.state.cats[st.kind];
    const cat = String(st.category ?? '').trim() ? st.category : cats.find(c => c === TxForm.OTHERS) ?? cats[0];
    const draft = { kind: st.kind, desc: st.desc, note: st.note, value: st.amount, category: cat, date: st.date, paid: st.paid, accountId: st.accountId,
      cardId: card() ? st.cardId : '', reps: refund() ? 1 : st.reps, repsMode: st.repsMode, recurring: st.recurring && !refund(), refund: refund(),
      invoice: st.invoice, invoiceSet: card() && st.invoice !== init.invoice };
    const before = ctx.state;
    const r = Ops.saveTx(before, t?.id ?? null, draft, today);
    if (!r.ok) { notice(r.title, r.message); return; }
    ctx.replace(r.state);
    const after = ctx.state;
    closeSheet();
    toast(draft.refund ? 'Estorno salvo' : isExp() ? 'Despesa salva' : 'Receita salva', 6000, { action: 'Desfazer', onAction: () => {
      if (ctx.state === after) ctx.replace(before); else notice('Não foi possível desfazer', 'Os dados mudaram depois de salvar.');
    } });
  };
  d.querySelector('#txDelete')?.addEventListener('click', async () => {
    if (!await ask('Excluir lançamento', 'Excluir este lançamento?', { ok: 'Excluir', danger: true })) return;
    const later = Ops.laterParcels(ctx.state, t.id);
    const before = ctx.state;
    let withLater = false;
    if (later.length) {
      const r = await confirmDlg('Parcelas', `Excluir também ${later.length === 1 ? 'a parcela seguinte?' : `as ${later.length} parcelas seguintes?`}`, { ok: 'Excluir também', cancel: 'Só esta', danger: true });
      if (r == null) return;
      withLater = r === 'ok';
    }
    ctx.replace(Ops.deleteTx(ctx.state, t.id, withLater));
    const after = ctx.state;
    closeSheet();
    toast('Lançamento excluído', 6000, { action: 'Desfazer', onAction: () => { if (ctx.state === after) ctx.replace(before); } });
  });

  drawCats(); drawDates(); drawSug(); drawPay(); hint(); sync();
  return d;
}

/** reserva para meta e pagamento de fatura não usam esta tela */
export const usesTxScreen = t => !t || (isFlow(t) && !t.cardPayment);
export { setSelectValue };
