// Finan+ — Copyright (C) 2026 bezkyn
// SPDX-License-Identifier: GPL-3.0-or-later
//
// Antecipar parcelas de uma compra no cartão (ANTECIPAR.md; AnticipateParcelsEditor do Android). A regra é
// Ops.anticipateParcels (core.js): as últimas parcelas vão para a fatura aberta e o desconto entra como estorno.
import { Ops, Finance, Money, account, card as cardOf, brMonthYear } from './core.js';
import { esc, openSheet, closeSheet, notice, toast, field, moneyInput, btn, check, stepper, bindStepper, selectField, giant } from './ui.js';
import { ctx, money } from './ctx.js';

export function anticipateSheet(txId) {
  const s = ctx.state, today = ctx.today, future = Ops.futureParcels(s, txId, today), t = s.txs.find(x => x.id === txId), c = t && cardOf(s, t.cardId);
  if (!future.length || !c) return notice('Antecipar parcelas', 'Esta compra não tem parcelas em faturas futuras para antecipar.');
  const max = future.length, open = brMonthYear(Finance.invoiceYm(c, today)), name = Ops.parcelBase(t.desc);
  const fmt = n => `${n} de ${max}`;
  let count = max;
  // lembra a última escolha neste cartão: alguns bancos tiram da conta na hora, a maioria coloca na fatura
  const body = `<form id="f" novalidate><div id="antOut" aria-live="polite"></div>
    <div class="formCard">${stepper('count', 'Parcelas a antecipar', count, 1, max, fmt)}<p class="muted small" id="antWhich"></p></div>
    ${field('Desconto recebido (R$)', moneyInput('discount'), { hint: 'O app do banco mostra o desconto ao antecipar. Ele entra como estorno no cartão, na mesma categoria. Deixe em branco se não teve desconto.' })}
    <div class="formCard">${check('payNow', 'Pagar agora com o saldo da conta', !!ctx.device.payNowCards?.[c.id], { sub: ' ' })}</div>
    <div id="antAcc">${selectField('accountId', 'Pago com a conta', s.accounts.map(a => [a.id, a.name, 'account-balance']), (account(s, t.accountId) ?? s.accounts[0]).id)}</div>
    <div class="sheetActions">${btn(' ', { submit: true, cls: 'primary', id: 'antOk' })}</div></form>`;
  const d = openSheet({ ground: 'card', title: 'Antecipar parcelas', subtitle: `${name} · ${c.name}. Como no app do banco: as últimas parcelas vão para a fatura aberta e o desconto entra junto.`, body, focus: '[data-close]' });
  const f = d.querySelector('#f');
  const sync = () => {
    const chosen = future.slice(-count), sum = chosen.reduce((n, x) => n + x.value, 0), typed = Money.parse(f.discount.value);
    const off = typed != null && typed >= 0 && typed < sum ? typed : 0, now = f.payNow.checked, nums = chosen.map(x => x.parcelN).filter(n => n > 0);
    d.querySelector('#antOut').innerHTML = giant(now ? 'Sai da conta hoje' : `Na fatura de ${open}`, money(sum - off), { support: off > 0 ? esc(`${money(sum)} − ${money(off)} de desconto`) : '' });
    d.querySelector('#antWhich').textContent = nums.length ? `${nums.length === 1 ? `Parcela ${nums[0]}` : `Parcelas ${nums[0]} a ${nums.at(-1)}`} de ${t.parcelTotal} · ${money(sum)}` : '';
    d.querySelector('.switchRow small').textContent = now ? 'Sai da conta hoje e o limite do cartão volta.' : `Fica na fatura de ${open} e sai da conta quando você pagar a fatura.`;
    d.querySelector('#antAcc').hidden = !now || s.accounts.length < 2;
    d.querySelector('#antOk span').textContent = count === 1 ? 'Antecipar 1 parcela' : `Antecipar ${count} parcelas`;
  };
  bindStepper(d, 'count', fmt, v => { count = v; sync(); });
  f.addEventListener('input', sync); f.addEventListener('change', sync);
  sync();
  f.onsubmit = e => {
    e.preventDefault();
    const before = ctx.state, now = f.payNow.checked;
    const r = Ops.anticipateParcels(before, txId, count, f.discount.value, ctx.today, now, f.accountId.value);
    if (!r.ok) return notice(r.title, r.message);
    ctx.setDevice({ payNowCards: { ...ctx.device.payNowCards, [c.id]: now } });
    ctx.replace(r.state);
    const after = ctx.state;
    closeSheet();
    toast(count === 1 ? '1 parcela antecipada' : `${count} parcelas antecipadas`, 6000, ctx.remote ? {} : { action: 'Desfazer', onAction: () => {
      if (ctx.state === after) ctx.replace(before); else notice('Não foi possível desfazer', 'Os dados mudaram depois da antecipação.');
    } });
  };
}
