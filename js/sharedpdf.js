// Finan+ — Copyright (C) 2026 Juscelino Be
// SPDX-License-Identifier: GPL-3.0-or-later
//
// Comprovante de uma despesa compartilhada em PDF (A4 retrato), gerado no navegador, sem bibliotecas.
// Mesmo visual do relatório (pdf.js): quanto falta receber em número grande sobre fundo verde e, embaixo, quem pagou,
// a parte de cada participante, o que cada um já devolveu, a situação e os pagamentos registrados.
// Mostra os valores mesmo com "Ocultar valores" ligado (como o relatório).
import { Money, brDate, pad2 } from './core.js';
import { Shared, SPLIT, PERSON_STATE, SHARED_STATE } from './shared.js';
import { Pen, assemble, rowsPanel, tableHead, pairs, wrapText, W, H, M, CW, INK, MUTED, SOFT, ACCENT, GREEN, RED, BAR_GREEN, WHITE, WASH, TONE } from './pdf.js';

export { wrapText };
const m = c => Money.format(c), R = W - M - 15, L = M + 15;
const stamp = d => `${pad2(d.getDate())}/${pad2(d.getMonth() + 1)}/${d.getFullYear()} às ${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
const TONES = ['accent', 'card', 'inc', 'goal'];

/** caneta do comprovante: mesma escrita do relatório, com cabeçalho e rodapé próprios */
class SharedPen extends Pen {
  constructor(o, total, draw) { super(total, null, draw); this.o = o; }
  newPage() {
    this.finishPage(); this.pages++; this.ops = [];
    const first = this.pages === 1, size = first ? 33 : 18;
    if (first) this.ground('verde');
    this.logo(M, 30, size);
    this.text('Finan+', M + size * 1.28, first ? 52 : 43, first ? 15 : 10.5, INK, { bold: true });
    this.text('Comprovante de despesa compartilhada', W - M, first ? 50 : 43, 10.5, SOFT, { align: 'right' });
    this.y = first ? 78 : 62;
  }
  finishPage() {
    if (this.pages === 0 || !this.ops) return;
    this.text(`Gerado pelo Finan+${this.o.appVersion ? ' web ' + this.o.appVersion : ''} em ${stamp(this.o.now)}`, M, H - 24, 8.5, MUTED);
    this.text(`Página ${this.pages} de ${this.total || this.pages}`, W - M, H - 24, 8.5, MUTED, { align: 'right' });
    this.out.push(this.ops.join('\n'));
    this.ops = null;
  }
}

function heading(p, t, keep) { p.need(34 + keep); p.y += 10; p.text(t, M + 3, p.y + 14, 15.5, INK, { bold: true }); p.y += 24; }

function layout(p, e) {
  const st = Shared.summary(e), payer = Shared.payer(e), open = st.pending > 0;
  p.newPage();

  // ---- nome e data
  p.y += 22;
  for (const line of wrapText(e.name, CW - 6, 23, true)) { p.text(line, M + 3, p.y, 23, INK, { bold: true, maxW: CW - 6 }); p.y += 26; }
  p.y -= 8;
  p.text(`Data da despesa: ${brDate(e.date)}`, M + 3, p.y, 11, SOFT);

  // ---- número grande: o que falta receber (ou o total, quando está quitada)
  p.y += 31;
  p.text(open ? 'Falta receber' : 'Total da despesa', M + 3, p.y, 12, INK, { bold: true });
  p.y += 56;
  p.giant(m(open ? st.pending : e.total), M + 2, p.y, CW - 6, INK);
  p.y += 18;
  p.bar(M + 3, p.y, CW - 6, 7.5, st.toReceive > 0 ? st.received * 100 / st.toReceive : 100, BAR_GREEN, null);
  p.y += 24;
  p.text(open ? `Já voltaram ${m(st.received)} de ${m(st.toReceive)} · ${SHARED_STATE[st.state]}` : 'Quitada: todo mundo já devolveu a sua parte.', M + 3, p.y, 11, SOFT, { maxW: CW - 6 });
  p.y += 13;

  const w = (CW - 16) / 3;
  [['Valor total', m(e.total)], ['Pago por', payer?.name ?? '—'], ['Divisão', e.split === SPLIT.EQUAL ? `Igual, ${e.people.length} pessoas` : 'Personalizada']].forEach(([l, v], i) => {
    const x = M + i * (w + 8);
    p.veil(x, p.y, w, 50, 17);
    p.text(l, x + 12, p.y + 19, 9.5, SOFT);
    p.text(v, x + 12, p.y + 37, 13, INK, { bold: true, maxW: w - 24 });
  });
  p.y += 54;

  // ---- participantes
  heading(p, 'Participantes', 80);
  const xs = [L, M + 230, M + 314, M + 398, R];
  rowsPanel(p, st.people.length, 27, (i, y) => {
    const ps = st.people[i], b = y + 17.5;
    p.text(ps.person.name, xs[0], b, 10.5, INK, { bold: true, maxW: 140 });
    p.text(m(ps.person.share), xs[1], b, 10.5, INK, { align: 'right' });
    p.text(ps.isPayer ? '—' : m(ps.paid), xs[2], b, 10.5, ps.paid > 0 && !ps.isPayer ? GREEN : INK, { align: 'right' });
    p.text(ps.isPayer ? '—' : m(ps.remaining), xs[3], b, 10.5, ps.remaining > 0 ? RED : INK, { bold: ps.remaining > 0, align: 'right' });
    const [c, wash] = ps.state === 'PAID' ? [GREEN, WASH.inc] : ps.state === 'PENDING' ? [RED, WASH.exp] : [ACCENT, WASH.accent];
    p.chip(PERSON_STATE[ps.state], xs[4], b, 9, c, wash);
  }, { head: tableHead(p, [['Nome', xs[0]], ['Parte', xs[1], true], ['Devolveu', xs[2], true], ['Falta', xs[3], true], ['Situação', xs[4], true]]) });

  // ---- quem deve a quem
  const to = payer?.name ?? 'quem pagou';
  const debtors = st.people.map((x, i) => [x, i]).filter(([x]) => x.remaining > 0);
  heading(p, 'Quem deve e quanto', 55);
  if (!debtors.length) {
    p.rect(M, p.y, CW, 40, WASH.inc, 20);
    p.text('Ninguém deve nada: a despesa está quitada.', L, p.y + 24, 10.5, GREEN, { bold: true }); p.y += 48;
  }
  pairs(p, debtors, 55, ([d, i], x, y, bw) => {
    p.rect(x, y, bw, 55, WASH.exp, 20);
    p.rect(x + 13, y + 14, 27, 27, WHITE, 13.5);
    p.text([...d.person.name.trim()][0]?.toUpperCase() || '?', x + 26.5, y + 32, 12, TONE[TONES[i % TONES.length]], { bold: true, align: 'center' });
    p.text(`${d.person.name} deve a ${to}`, x + 50, y + 22, 10.5, SOFT, { maxW: bw - 62 });
    p.text(m(d.remaining), x + 50, y + 41, 15, INK, { bold: true, maxW: bw - 62 });
  });

  // ---- pagamentos registrados
  if (e.payments.length) {
    heading(p, 'Pagamentos registrados', 70);
    const list = [...e.payments].sort((a, b) => a.date < b.date ? -1 : a.date > b.date ? 1 : a.id < b.id ? -1 : a.id > b.id ? 1 : 0);
    rowsPanel(p, list.length, 25.5, (i, y) => {
      const pay = list[i], b = y + 16.5;
      p.text(Shared.person(e, pay.personId)?.name ?? 'Participante', L, b, 10.5, INK, { bold: true, maxW: 185 });
      p.text(brDate(pay.date), M + 212, b, 10.5, MUTED);
      p.text(m(pay.value), R, b, 10.5, GREEN, { bold: true, align: 'right' });
    }, { head: tableHead(p, [['Quem', L], ['Data', M + 212], ['Valor', R, true]]) });
  }

  // ---- observação
  if (String(e.note ?? '').trim()) {
    p.need(40);
    p.y += 6;
    p.text('Observação', M + 3, p.y + 10, 11.5, INK, { bold: true }); p.y += 25;
    for (const line of wrapText(e.note, CW - 6, 10.5)) { p.need(15); p.text(line, M + 3, p.y, 10.5, SOFT); p.y += 15; }
    p.y += 6;
  }
  if (e.receipt) { p.need(20); p.text('Há uma nota fiscal ou comprovante anexado a esta despesa no Finan+.', M + 3, p.y + 8, 9.5, MUTED); p.y += 16; }
}

/** Gera o comprovante. opt: { now (Date), appVersion }. Devolve { bytes: Uint8Array, pages }. */
export function renderSharedPdf(e, opt = {}) {
  const o = { now: opt.now || new Date(), appVersion: opt.appVersion || '' };
  const count = new SharedPen(o, 0, false);
  layout(count, e); count.finishPage();
  const p = new SharedPen(o, count.pages, true);
  layout(p, e); p.finishPage();
  const bytes = assemble(p.out, { title: `Despesa compartilhada: ${e.name}`, producer: `Finan+ web ${o.appVersion}`.trim(), now: o.now });
  return { bytes, pages: p.pages };
}
