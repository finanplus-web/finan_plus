// Finan+ — Copyright (C) 2026 Juscelino Be
// SPDX-License-Identifier: GPL-3.0-or-later
//
// Relatório financeiro em PDF (A4 retrato), gerado no próprio navegador: sem bibliotecas e sem
// internet. Escreve o arquivo PDF diretamente (fontes padrão Helvetica, codificação WinAnsi).
// Visual "Saldo gigante" (docs/design/SALDO-GIGANTE.md): resultado do período em número grande sobre o fundo do
// Início e o resto em blocos arredondados. Usa sempre as cores do tema Claro.
// Os números vêm de buildReport() (report.js, testado). O layout roda duas vezes: a primeira só
// conta as páginas (para o rodapé "Página n de N"), a segunda desenha.
import { Money, MONTHS, brDate, brMonthYear, ymMonth, ymYear, ymOf, pad2, isFlow, isCard, isGoal, isTransfer, isRefund, account, card, addDays } from './core.js';
import { Words } from './words.js';
import { compact, niceStep, TOP, MAX_CHART_MONTHS } from './report.js';
import { catIcon, catTone, catColors } from './ctx.js';
import { ICONS, FILL } from './icons.js';
import { svgToPdf, groundMesh, GROUND_PDF } from './pdf-art.js';
import { LOGO_JPEG, LOGO_SIZE } from './pdf-logo.js';
import { HELVETICA, HELVETICA_BOLD } from './pdf-metrics.js';

export const W = 595, H = 842, M = 36, CW = W - 2 * M;
const BOTTOM = H - 48, IN = 15; // IN = margem de dentro dos blocos
const hex = n => [(n >> 16) & 255, (n >> 8) & 255, n & 255];
/** cores claras do visual "Saldo gigante" (o PDF usa sempre estas, em qualquer tema) */
export const INK = hex(0x182238), MUTED = hex(0x56607A), SOFT = hex(0x434C66), ACCENT = hex(0x3A5FC8), GREEN = hex(0x125A3E), RED = hex(0x96243A),
  PANEL = hex(0xF4F6FC), LINE = hex(0xDCE1EB), TRACK = hex(0xDFE5F1), WHITE = hex(0xFFFFFF);
export const BAR_GREEN = hex(0x1B7351), BAR_RED = hex(0xAD374C), AMBER = hex(0xA44F08);
export const WASH = { accent: hex(0xDBE5FE), inc: hex(0xD6EFE2), exp: hex(0xFBE1E5), card: hex(0xE6DCFB), goal: hex(0xF9E7CA), neutral: hex(0xE4E9F3) };
export const TONE = { accent: ACCENT, inc: BAR_GREEN, exp: BAR_RED, card: hex(0x7446D0), goal: AMBER, neutral: MUTED };
/** as mesmas cores de barra do tema Claro (--cat0 a --cat9 e --catOthers, em style.css) */
const BARS = [0x5B7BE0, 0x3E9E74, 0x8B62D8, 0xD4893B, 0xD0627A, 0x3D94A8, 0xB88518, 0xB05FB8, 0x6F9A3C, 0xC4683F].map(hex);

// ------------------------------------------------------------------ texto em WinAnsi
const CP1252 = { 0x20AC: 0x80, 0x201A: 0x82, 0x0192: 0x83, 0x201E: 0x84, 0x2026: 0x85, 0x2020: 0x86, 0x2021: 0x87, 0x02C6: 0x88, 0x2030: 0x89,
  0x0160: 0x8A, 0x2039: 0x8B, 0x0152: 0x8C, 0x017D: 0x8E, 0x2018: 0x91, 0x2019: 0x92, 0x201C: 0x93, 0x201D: 0x94, 0x2022: 0x95, 0x2013: 0x96,
  0x2014: 0x97, 0x02DC: 0x98, 0x2122: 0x99, 0x0161: 0x9A, 0x203A: 0x9B, 0x0153: 0x9C, 0x017E: 0x9E, 0x0178: 0x9F, 0x2212: 0x96, 0x00A0: 0x20 };
/** texto → códigos WinAnsi; o que a fonte padrão não tem vira "?" */
export function winAnsi(s) {
  const out = [];
  for (const ch of String(s).normalize('NFC')) {
    const c = ch.codePointAt(0);
    if (c >= 32 && c < 127) out.push(c);
    else if (c >= 0xA0 && c <= 0xFF) out.push(c);
    else if (CP1252[c]) out.push(CP1252[c]);
    else if (c === 9 || c === 10 || c === 13) out.push(32);
    else out.push(63);
  }
  return out;
}
export function textWidth(s, size, bold = false) {
  const t = bold ? HELVETICA_BOLD : HELVETICA;
  let w = 0;
  for (const c of winAnsi(s)) w += t[c - 32] || 556;
  return w * size / 1000;
}
const pdfStr = codes => '(' + codes.map(c => c === 40 || c === 41 || c === 92 ? '\\' + String.fromCharCode(c)
  : c < 32 || c > 126 ? '\\' + c.toString(8).padStart(3, '0') : String.fromCharCode(c)).join('') + ')';
const n2 = v => { const r = Math.round(v * 100) / 100; return Object.is(r, -0) ? '0' : String(r); };
const n4 = v => String(Math.round(v * 1e5) / 1e5);
const rgb = (c, op) => `${n2(c[0] / 255)} ${n2(c[1] / 255)} ${n2(c[2] / 255)} ${op}`;

// ------------------------------------------------------------------ "caneta" com paginação
export class Pen {
  constructor(total, r, draw) { this.total = total; this.r = r; this.draw = draw; this.pages = 0; this.y = 0; this.ops = null; this.out = []; this.size = 10; this.bold = false; }

  newPage() {
    this.finishPage();
    this.pages++;
    this.ops = [];
    if (this.pages === 1) { this.y = 30; return; }
    this.logo(M, 30, 18);
    this.text('Finan+', M + 24, 43, 10.5, INK, { bold: true });
    this.text('Relatório financeiro', M + 63, 43, 10.5, MUTED);
    this.text(`${brDate(this.r.from)} a ${brDate(this.r.to)}`, W - M, 43, 10.5, MUTED, { align: 'right' });
    this.y = 62;
  }
  finishPage() {
    if (this.pages === 0 || !this.ops) return;
    this.text('Gerado no navegador pelo Finan+ · os dados não saem do aparelho', M, H - 24, 8.5, MUTED);
    this.text(`Página ${this.pages} de ${this.total > 0 ? this.total : this.pages}`, W - M, H - 24, 8.5, MUTED, { align: 'right' });
    this.out.push(this.ops.join('\n'));
    this.ops = null;
  }
  finish() { this.finishPage(); }
  /** garante espaço vertical h; senão, nova página */
  need(h) { if (this.pages === 0 || this.y + h > BOTTOM) this.newPage(); }
  font(size, bold) { this.size = size; this.bold = bold; }
  measure(t) { return textWidth(t, this.size, this.bold); }
  fit(t, maxW) {
    if (this.measure(t) <= maxW) return t;
    let s = [...t];
    while (s.length > 1 && this.measure(s.join('') + '…') > maxW) s.pop();
    return s.join('') + '…';
  }
  text(t, x, base, size, color, o = {}) {
    this.font(size, !!o.bold);
    const s = o.maxW > 0 ? this.fit(t, o.maxW) : t;
    if (!this.draw) return;
    const w = this.measure(s), xx = o.align === 'right' ? x - w : o.align === 'center' ? x - w / 2 : x;
    this.ops.push(`BT ${rgb(color, 'rg')} /${o.bold ? 'F2' : 'F1'} ${n2(size)} Tf ${o.track ? n2(o.track) + ' Tc ' : ''}${n2(xx)} ${n2(H - base)} Td ${pdfStr(winAnsi(s))} Tj ${o.track ? '0 Tc ' : ''}ET`);
  }
  /** número gigante: a letra diminui quando o valor é longo. Devolve o tamanho usado. */
  giant(t, x, base, max, color, size = 57) {
    this.font(size, true);
    const w = this.measure(t) - 0.03 * size * [...t].length, z = w > max ? size * max / w : size;
    this.text(t, x, base, z, color, { bold: true, track: -0.03 * z });
    return z;
  }
  /** retângulo branco (ou escuro, no trilho) translúcido sobre o fundo colorido */
  veil(x, y0, w, h, radius, dark = false) {
    if (!this.draw) return;
    this.ops.push(`q /${dark ? 'A12' : 'A66'} gs`); this.rect(x, y0, w, h, dark ? INK : WHITE, radius); this.ops.push('Q');
  }
  /** fundo na cor do assunto, no topo da página: 'inicio' ou 'verde' */
  ground(name) { if (this.draw) this.ops.push(`/${GROUND_PDF[name].id} sh`); }
  logo(x, y0, size) {
    if (!this.draw) return;
    this.ops.push(`q ${this.path(x, y0, size, size, size * 0.24)} W n ${n2(size)} 0 0 ${n2(size)} ${n2(x)} ${n2(H - y0 - size)} cm /Logo Do Q`);
  }
  icon(name, x, y0, size, color, fill = true) {
    if (!this.draw) return;
    const svg = (fill ? FILL[name] : null) ?? ICONS[name] ?? ICONS['more-horiz'];
    this.ops.push(`q ${rgb(color, 'rg')} ${n4(size / 256)} 0 0 ${n4(-size / 256)} ${n2(x)} ${n2(H - y0)} cm ${svgToPdf(svg)} f Q`);
  }
  /** bolinha com o ícone cheio no meio */
  dot(name, x, y0, d, color, wash) { this.rect(x, y0, d, d, wash, d / 2); this.icon(name, x + d * 0.24, y0 + d * 0.24, d * 0.52, color); }
  bar(x, y0, w, h, pct, color, track = TRACK) {
    if (track) this.rect(x, y0, w, h, track, h / 2); else this.veil(x, y0, w, h, h / 2, true);
    if (pct > 0) this.rect(x, y0, Math.max(h, w * Math.min(100, pct) / 100), h, color, h / 2);
  }
  chip(t, right, base, size, color, wash) {
    this.font(size, true);
    const w = this.measure(t) + size * 1.6;
    this.rect(right - w, base - size * 1.12, w, size * 1.6, wash, size * 0.8);
    this.text(t, right - w / 2, base, size, color, { bold: true, align: 'center' });
  }
  rect(x, y0, w, h, color, radius = 0) {
    if (!this.draw || w <= 0 || h <= 0) return;
    this.ops.push(`${rgb(color, 'rg')} ${this.path(x, y0, w, h, radius)} f`);
  }
  path(x, y0, w, h, radius = 0) {
    const r = Math.min(radius, w / 2, h / 2), X = x, Y = H - y0 - h; // canto inferior esquerdo no sistema do PDF
    if (r <= 0) return `${n2(X)} ${n2(Y)} ${n2(w)} ${n2(h)} re`;
    const k = r * 0.5523;
    return `${n2(X + r)} ${n2(Y)} m ${n2(X + w - r)} ${n2(Y)} l `
      + `${n2(X + w - r + k)} ${n2(Y)} ${n2(X + w)} ${n2(Y + r - k)} ${n2(X + w)} ${n2(Y + r)} c ${n2(X + w)} ${n2(Y + h - r)} l `
      + `${n2(X + w)} ${n2(Y + h - r + k)} ${n2(X + w - r + k)} ${n2(Y + h)} ${n2(X + w - r)} ${n2(Y + h)} c ${n2(X + r)} ${n2(Y + h)} l `
      + `${n2(X + r - k)} ${n2(Y + h)} ${n2(X)} ${n2(Y + h - r + k)} ${n2(X)} ${n2(Y + h - r)} c ${n2(X)} ${n2(Y + r)} l `
      + `${n2(X)} ${n2(Y + r - k)} ${n2(X + r - k)} ${n2(Y)} ${n2(X + r)} ${n2(Y)} c h`;
  }
  line(x0, y0, x1, y1, color = LINE, w = 0.7) {
    if (!this.draw) return;
    this.ops.push(`${rgb(color, 'RG')} ${n2(w)} w ${n2(x0)} ${n2(H - y0)} m ${n2(x1)} ${n2(H - y1)} l S`);
  }
  /** arco (graus, sentido horário a partir das 3 h, como no Canvas do Android) com traço grosso e pontas redondas */
  arc(cx, cy, rad, start, sweep, color, width) {
    if (!this.draw || sweep <= 0) return;
    const segs = Math.ceil(sweep / 90), step = sweep / segs, P = (deg) => { const a = deg * Math.PI / 180; return [cx + rad * Math.cos(a), cy + rad * Math.sin(a)]; };
    const parts = [];
    let [x, y] = P(start);
    parts.push(`${n2(x)} ${n2(H - y)} m`);
    for (let i = 0; i < segs; i++) {
      const a0 = (start + i * step) * Math.PI / 180, a1 = (start + (i + 1) * step) * Math.PI / 180;
      const k = 4 / 3 * Math.tan((a1 - a0) / 4) * rad;
      const c1 = [cx + rad * Math.cos(a0) - k * Math.sin(a0), cy + rad * Math.sin(a0) + k * Math.cos(a0)];
      const e = [cx + rad * Math.cos(a1), cy + rad * Math.sin(a1)];
      const c2 = [e[0] + k * Math.sin(a1), e[1] - k * Math.cos(a1)];
      parts.push(`${n2(c1[0])} ${n2(H - c1[1])} ${n2(c2[0])} ${n2(H - c2[1])} ${n2(e[0])} ${n2(H - e[1])} c`);
    }
    this.ops.push(`${rgb(color, 'RG')} ${n2(width)} w 1 J ${parts.join(' ')} S 0 J`);
  }
  ring(x, y0, d, width, pct, color, track) {
    const r = (d - width) / 2, c = d / 2;
    this.arc(x + c, y0 + c, r, 0, 360, track, width);
    if (pct > 0) this.arc(x + c, y0 + c, r, -90, 360 * Math.min(100, pct) / 100, color, width);
  }
}

// ------------------------------------------------------------------ conteúdo
const money = c => Money.format(c);
const pct = v => String(Math.round(v * 10) / 10).replace('.', ',') + '%';
const changeText = (cur, prev) => {
  if (!(prev > 0)) return 'Sem base no período anterior';
  const v = (cur - prev) * 100 / prev;
  return Math.round(Math.abs(v) * 10) === 0 ? 'Igual ao período anterior' : `${pct(Math.abs(v))} a ${v > 0 ? 'mais' : 'menos'} que no período anterior`;
};
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const count = n => Words.count(n, 'lançamento', 'lançamentos');

function layout(pen, r, s, opt) {
  pen.newPage();
  cover(pen, r, opt.now);

  section(pen, 'Para onde foi', 'Despesas pagas no período, por categoria.');
  if (!r.expenseByCategory.length) note(pen, 'Sem despesas realizadas no período.'); else categories(pen, r.expenseByCategory, false);

  section(pen, 'Mês a mês', r.months.length > 1 ? 'Receitas recebidas e despesas pagas em cada mês.' : 'Receitas recebidas e despesas pagas no mês.', r.months.length > 1 ? 240 : 60);
  if (r.months.length > 1) monthChart(pen, r);
  monthTable(pen, r);

  section(pen, 'De onde veio', 'Receitas recebidas no período, por categoria.');
  if (!r.incomeByCategory.length) note(pen, 'Sem receitas recebidas no período.'); else categories(pen, r.incomeByCategory, true);

  section(pen, 'Maiores despesas', `As ${TOP} maiores despesas pagas do período.`, 100);
  if (!r.topExpenses.length) note(pen, 'Sem despesas realizadas no período.'); else topTable(pen, r.topExpenses);

  section(pen, 'Contas e metas', 'Saldos de hoje. Não dependem do período.');
  accountsAndGoals(pen, r);

  if (opt.includeTransactions) {
    section(pen, 'Lançamentos', `${count(r.txs.length)}, incluindo os pendentes. Pagamentos de fatura aparecem, mas não contam como despesa.`, 90);
    if (!r.txs.length) note(pen, 'Nenhum lançamento no período.'); else txTables(pen, r, s);
  }
  howTo(pen, [
    'Receitas e despesas consideram só o que foi pago ou recebido. O que está pendente aparece em “A receber” e “A pagar”.',
    'Compras no cartão contam na data da compra; o pagamento da fatura não é uma despesa nova.',
    `A comparação usa o período anterior com o mesmo número de dias (${brDate(r.prevFrom)} a ${brDate(r.prevTo)}).`,
    'Média por mês é o valor da categoria dividido pelos meses do período. Meses incompletos contam pela fração de dias.',
  ]);
}

/** primeira página: o resultado do período em número gigante */
function cover(pen, r, now) {
  pen.ground('inicio');
  const d = now || new Date();
  const ds = `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
  pen.logo(M, 30, 33);
  pen.text('Finan+', M + 42, 52, 15, INK, { bold: true });
  pen.text(`Gerado em ${brDate(ds)} às ${pad2(d.getHours())}:${pad2(d.getMinutes())}`, W - M, 50, 9.5, SOFT, { align: 'right' });
  pen.text('Relatório financeiro', M + 3, 101, 23, INK, { bold: true });
  pen.text(`${brDate(r.from)} a ${brDate(r.to)} · ${Words.count(r.days, 'dia', 'dias')}`, M + 3, 120, 11, SOFT);
  pen.text('Saldo do período', M + 3, 152, 12, INK, { bold: true });
  pen.giant(money(r.balance), M + 2, 209, CW - 6, r.balance < 0 ? RED : INK);
  const rate = r.savingsRate;
  pen.text(rate == null ? 'Sem receitas no período.' : r.balance < 0 ? 'As despesas passaram das receitas.' : `Sobraram ${pct(rate)} do que entrou.`, M + 3, 233, 12, SOFT);
  pen.y = 251;
  const gap = 8, w2 = (CW - gap) / 2, w4 = (CW - 3 * gap) / 4;
  [['Receitas', r.income, changeText(r.income, r.prevIncome), 'arrow-upward', GREEN], ['Despesas', r.expense, changeText(r.expense, r.prevExpense), 'arrow-downward', RED]].forEach(([l, v, sub, ic, c], i) => {
    const x = M + i * (w2 + gap);
    pen.veil(x, pen.y, w2, 72, 17);
    pen.icon(ic, x + 12, pen.y + 10, 14, c, false);
    pen.text(l, x + 31, pen.y + 21, 10.5, SOFT);
    pen.text(money(v), x + 12, pen.y + 43, 18, INK, { bold: true, maxW: w2 - 24 });
    pen.text(sub, x + 12, pen.y + 60, 9.5, SOFT, { maxW: w2 - 24 });
  });
  pen.y += 72 + gap;
  // saldo acumulado (opção ligada): o que vem dos meses anteriores e o saldo das contas ao fim do período
  if (r.carried != null && r.accumulated != null) {
    [['Saldo anterior', r.carried, `Contas em ${brDate(addDays(r.from, -1))}, com o saldo inicial`],
      ['Saldo acumulado', r.accumulated, `Contas em ${brDate(r.to)}, somando os meses anteriores`]].forEach(([l, v, sub], i) => {
      const x = M + i * (w2 + gap);
      pen.veil(x, pen.y, w2, 64, 17);
      pen.text(l, x + 12, pen.y + 18, 9.5, SOFT);
      pen.text(money(v), x + 12, pen.y + 37, 15, v < 0 ? RED : INK, { bold: true, maxW: w2 - 24 });
      pen.text(sub, x + 12, pen.y + 53, 9, SOFT, { maxW: w2 - 24 });
    });
    pen.y += 64 + gap;
  }
  [['A receber', money(r.pendingIncome)], ['A pagar', money(r.pendingExpense)], ['Média por dia', money(r.dailyAverage)], ['Lançamentos', String(r.txs.length)]].forEach(([l, v], i) => {
    const x = M + i * (w4 + gap);
    pen.veil(x, pen.y, w4, 50, 17);
    pen.text(l, x + 12, pen.y + 19, 9.5, SOFT);
    pen.text(v, x + 12, pen.y + 37, 13, INK, { bold: true, maxW: w4 - 20 });
  });
  pen.y += 54;
}

/** título de seção; keep = altura mínima do conteúdo que precisa caber junto */
function section(pen, title, sub, keep = 60) {
  pen.need(52 + keep);
  pen.y += 14;
  pen.text(title, M + 3, pen.y + 16, 15.5, INK, { bold: true });
  pen.y += 22;
  if (sub) { pen.text(sub, M + 3, pen.y + 10, 9.5, MUTED, { maxW: CW - 6 }); pen.y += 15; }
  pen.y += 7;
}
function note(pen, t) { pen.need(44); pen.rect(M, pen.y, CW, 40, PANEL, 20); pen.text(t, M + IN, pen.y + 24, 10.5, MUTED); pen.y += 48; }

/**
 * Bloco com [n] linhas de altura [rowH]. Quando não cabe, continua em outro bloco na página seguinte, com a mesma
 * cabeça. head = { h, draw(y, more) }; row(i, y) desenha a linha i.
 */
export function rowsPanel(pen, n, rowH, row, o = {}) {
  const pad = o.pad ?? 6, headH = o.head?.h ?? 0;
  for (let i = 0; i < n;) {
    pen.need(2 * pad + headH + rowH * Math.min(2, n - i));
    const bottom = o.bottom ?? BOTTOM, k = Math.max(1, Math.min(n - i, Math.floor((bottom - pen.y - 2 * pad - headH) / rowH)));
    const y = pen.y;
    pen.rect(M, y, CW, 2 * pad + headH + k * rowH, PANEL, Math.min(20, (2 * pad + headH + k * rowH) / 2));
    if (headH) o.head.draw(y + pad, i > 0);
    for (let j = 0; j < k; j++) {
      const ry = y + pad + headH + j * rowH;
      if (j || headH) pen.line(M + IN, ry, W - M - IN, ry);
      row(i + j, ry);
    }
    i += k;
    pen.y = y + 2 * pad + headH + k * rowH + 9;
    if (i < n) pen.newPage();
  }
}
/** cabeça de tabela: cols = [título, x, à direita?] */
export const tableHead = (pen, cols) => ({ h: 19, draw: y => cols.forEach(([t, x, right]) => pen.text(t, x, y + 13, 8.8, MUTED, { bold: true, align: right ? 'right' : 'left' })) });

function categories(pen, rows, income) {
  const colors = catColors(rows.map(x => x.name)), max = rows[0].value;
  const right = W - M - IN, x = M + IN + 41;
  rowsPanel(pen, rows.length, 52, (i, y) => {
    const c = rows[i], tone = income ? 'inc' : catTone(c.name);
    pen.dot(catIcon(c.name), M + IN, y + 11, 30, TONE[tone], WASH[tone]);
    pen.text(c.name, x, y + 18, 11, INK, { bold: true, maxW: 220 });
    pen.text(money(c.value), right, y + 18, 11, INK, { bold: true, align: 'right' });
    pen.text(pct(c.percent), right - 88, y + 18, 9.5, MUTED, { align: 'right' });
    pen.bar(x, y + 25, right - x, 6, c.value * 100 / max, income ? BAR_GREEN : BARS[+/\d+/.exec(colors.get(c.name))[0]]);
    const sub = `${count(c.count)} · média de ${money(c.monthlyAverage)} por mês`;
    pen.text(sub, x, y + 43, 9, MUTED);
    if (c.monthlyLimit != null) { pen.font(9, false); pen.text(` · limite de ${money(c.monthlyLimit)}${c.overLimit ? ', acima' : ''}`, x + pen.measure(sub), y + 43, 9, c.overLimit ? RED : MUTED, { bold: true }); }
  });
}

const shortMonth = ym => MONTHS[ymMonth(ym) - 1].slice(0, 3) + '/' + pad2(ymYear(ym) % 100);

function monthChart(pen, r) {
  const months = r.months.slice(-MAX_CHART_MONTHS), ch = 150, few = months.length <= 3, cut = r.months.length > months.length;
  const h = ch + (cut ? 84 : 72);
  pen.need(h);
  const max = Math.max(...months.map(m => Math.max(m.income, m.expense)));
  const step = niceStep(max), top = Math.max(step, Math.ceil(max / step) * step);
  pen.rect(M, pen.y, CW, h, PANEL, 20);
  const left = M + IN, right = W - M - IN, y0 = pen.y + 24, y1 = y0 + ch;
  for (let v = 0; v <= top; v += step) {
    const yy = y1 - ch * v / top;
    pen.line(left, yy, right, yy);
    pen.text(compact(v), left, yy - 4, 8.5, MUTED);
  }
  const x0 = left + 56, slot = (right - x0) / months.length, bw = Math.min(33, slot * 0.34), gap = few ? 22 : Math.min(4, slot * 0.08);
  const column = (x, v, color, text) => {
    const bh = ch * v / top;
    if (bh <= 0) return;
    pen.rect(x, y1 - bh, bw, bh, color, Math.min(10, bw * 0.3));
    const foot = Math.min(10, bw * 0.3, bh / 2);
    pen.rect(x, y1 - foot, bw, foot, color); // só o topo é arredondado
    if (few) pen.text(money(v), x + bw / 2, y1 - bh - 5, 8.5, text, { bold: true, align: 'center' });
  };
  months.forEach((m, i) => {
    const x = x0 + i * slot + slot / 2;
    column(x - bw - gap / 2, m.income, BAR_GREEN, GREEN);
    column(x + gap / 2, m.expense, BAR_RED, RED);
    if (months.length <= 12 || i % 2 === 0) pen.text(months.length <= 6 ? cap(MONTHS[ymMonth(m.ym) - 1]) : shortMonth(m.ym), x, y1 + 16, months.length <= 6 ? 10 : 7.5, INK, { align: 'center' });
  });
  const ly = y1 + 36;
  pen.rect(left, ly - 7, 8, 8, BAR_GREEN, 4); pen.text('Receitas', left + 12, ly, 9.5, MUTED);
  pen.rect(left + 70, ly - 7, 8, 8, BAR_RED, 4); pen.text('Despesas', left + 82, ly, 9.5, MUTED);
  if (cut) pen.text(`O gráfico mostra os últimos ${months.length} meses. A tabela traz todos.`, left, ly + 13, 8.5, MUTED);
  pen.y += h + 9;
}

function monthTable(pen, r) {
  const acc = r.months.some(m => m.accumulated != null), R = W - M - IN, many = r.months.length > 1;
  const xs = acc ? [R - 294, R - 196, R - 98, R] : [R - 220, R - 110, R];
  const cols = [['Mês', M + IN], ['Receitas', xs[0], true], ['Despesas', xs[1], true], ['Saldo', xs[2], true], ...(acc ? [['Acumulado', xs[3], true]] : [])];
  const rows = r.months.map(m => ({ name: cap(brMonthYear(m.ym)), ...m }));
  if (many) rows.push({ name: 'Total', income: r.income, expense: r.expense, balance: r.balance, accumulated: null, total: true });
  rowsPanel(pen, rows.length, 27, (i, y) => {
    const m = rows[i], b = y + 17.5, bold = !!m.total;
    pen.text(m.name, M + IN, b, 10.5, INK, { bold: true });
    pen.text(money(m.income), xs[0], b, 10.5, GREEN, { bold, align: 'right' });
    pen.text(money(m.expense), xs[1], b, 10.5, RED, { bold, align: 'right' });
    pen.text(money(m.balance), xs[2], b, 10.5, m.balance < 0 ? RED : INK, { bold: true, align: 'right' });
    if (acc && m.accumulated != null) pen.text(money(m.accumulated), xs[3], b, 10.5, m.accumulated < 0 ? RED : INK, { bold: true, align: 'right' });
  }, { head: tableHead(pen, cols) });
}

function topTable(pen, list) {
  const x = [M + IN, M + 222, M + 325, W - M - IN];
  rowsPanel(pen, list.length, 29, (i, y) => {
    const t = list[i], b = y + 18.5;
    pen.text(t.desc, x[0], b, 10.5, INK, { bold: true, maxW: 200 });
    pen.text(t.category, x[1], b, 10.5, MUTED, { maxW: 97 });
    pen.text(brDate(t.date), x[2], b, 10.5, MUTED);
    pen.text(money(t.value), x[3], b, 10.5, INK, { bold: true, align: 'right' });
  }, { head: tableHead(pen, [['Descrição', x[0]], ['Categoria', x[1]], ['Data', x[2]], ['Valor', x[3], true]]) });
}

/** dois blocos por linha: draw(item, x, y, largura) */
export function pairs(pen, items, h, draw) {
  const gap = 8, w = (CW - gap) / 2;
  for (let i = 0; i < items.length; i += 2) {
    pen.need(h);
    items.slice(i, i + 2).forEach((it, j) => draw(it, M + j * (w + gap), pen.y, w));
    pen.y += h + gap;
  }
}

function accountsAndGoals(pen, r) {
  pairs(pen, r.accounts, 58, ([name, bal], x, y, w) => {
    pen.rect(x, y, w, 58, WASH.accent, 20);
    pen.dot('account-balance', x + 13, y + 13, 32, ACCENT, WHITE);
    pen.text(name, x + 56, y + 23, 10.5, SOFT, { maxW: w - 68 });
    pen.text(money(bal), x + 56, y + 42, 15, bal < 0 ? RED : INK, { bold: true, maxW: w - 68 });
  });
  if (!r.goals.length) { note(pen, 'Nenhuma meta cadastrada.'); return; }
  pairs(pen, r.goals, 71, (g, x, y, w) => {
    pen.rect(x, y, w, 71, WASH.goal, 20);
    pen.ring(x + 13, y + 13, 45, 5, g.percent, AMBER, hex(0xDFCFB8));
    pen.text(`${g.percent < 100 ? Math.min(99, Math.round(g.percent)) : 100}%`, x + 35.5, y + 39, 9.5, INK, { bold: true, align: 'center' });
    pen.text(g.name, x + 69, y + 22, 10.5, SOFT, { maxW: w - 81 });
    pen.text(money(g.saved), x + 69, y + 41, 15, INK, { bold: true, maxW: w - 81 });
    pen.text(`de ${money(g.target)}` + (g.deadline ? ` · até ${brDate(g.deadline)}` : ''), x + 69, y + 57, 9.5, SOFT, { maxW: w - 81 });
  });
}

/** lançamentos, um bloco por mês */
function txTables(pen, r, s) {
  const byMonth = new Map();
  for (const t of r.txs) { const k = ymOf(t.date); if (byMonth.has(k)) byMonth.get(k).push(t); else byMonth.set(k, [t]); }
  const x = [M + 14, M + 53, M + 196, M + 291, M + 371, W - M - 14];
  for (const [ym, list] of byMonth) {
    const balance = r.months.find(m => m.ym === ym)?.balance ?? 0, cols = tableHead(pen, [['Data', x[0]], ['Descrição', x[1]], ['Categoria', x[2]], ['Conta ou cartão', x[3]], ['Situação', x[4]], ['Valor', x[5], true]]);
    const head = { h: 36, draw: (y, more) => {
      pen.text(cap(brMonthYear(ym)) + (more ? ', continuação' : ''), x[0], y + 13, 11, INK, { bold: true });
      pen.text(`${count(list.length)} · saldo de ${money(balance)}`, x[5], y + 13, 9, MUTED, { align: 'right' });
      cols.draw(y + 18);
    } };
    rowsPanel(pen, list.length, 16.5, (i, y) => {
      const t = list[i], b = y + 11.5, payment = !isFlow(t);
      const where = isCard(t) ? card(s, t.cardId)?.name ?? '' : account(s, t.accountId)?.name ?? '';
      const status = isGoal(t) ? (t.kind === 'expense' ? 'Meta' : 'Da meta') : isTransfer(t) ? 'Transf.' : isRefund(t) ? 'Estorno' : payment ? 'Pag. fatura' : isCard(t) ? 'Cartão' : t.paid ? (t.kind === 'income' ? 'Recebido' : 'Pago') : (t.kind === 'income' ? 'A receber' : 'A pagar');
      pen.text(brDate(t.date).slice(0, 5), x[0], b, 9, MUTED);
      pen.text(t.desc, x[1], b, 9, payment ? MUTED : INK, { bold: !payment, maxW: 138 });
      pen.text(t.category, x[2], b, 9, MUTED, { maxW: 90 });
      pen.text(where, x[3], b, 9, MUTED, { maxW: 75 });
      if (!t.paid && !payment) { pen.font(8.2, true); pen.chip(status, x[4] + pen.measure(status) + 8.2 * 1.6 - 5, b, 8.2, ACCENT, WASH.accent); }
      else pen.text(status, x[4], b, 9, MUTED, { maxW: 58 });
      const plus = t.kind === 'income' || isRefund(t);
      // estorno no cartão: valor devolvido na fatura, com "+" (o dado é negativo)
      pen.text((plus ? '+ ' : '− ') + money(Math.abs(t.value)), x[5], b, 9, payment ? MUTED : plus ? GREEN : INK, { bold: !payment, align: 'right' });
    }, { head });
  }
}

/** quebra [s] em linhas de até [max] pontos (palavra maior que a linha fica sozinha) */
export function wrapText(s, max, size, bold = false) {
  const lines = [];
  for (const para of String(s).split('\n')) {
    let cur = '';
    for (const word of para.split(' ')) {
      const next = cur ? `${cur} ${word}` : word;
      if (textWidth(next, size, bold) <= max || !cur) cur = next; else { lines.push(cur); cur = word; }
    }
    lines.push(cur);
  }
  return lines;
}

function howTo(pen, items) {
  const all = items.map(t => wrapText(t, CW - 2 * IN - 12, 9.5)), h = 40 + all.reduce((n, l) => n + l.length * 14, 0);
  pen.need(h + 8);
  pen.y += 8;
  pen.rect(M, pen.y, CW, h, WASH.accent, 20);
  pen.text('Como ler este relatório', M + IN, pen.y + 22, 12, INK, { bold: true });
  let y = pen.y + 40;
  for (const lines of all) {
    pen.text('•', M + IN, y, 9.5, SOFT);
    for (const l of lines) { pen.text(l, M + IN + 12, y, 9.5, SOFT); y += 14; }
  }
  pen.y += h;
}

// ------------------------------------------------------------------ arquivo PDF
const pdfDate = d => `D:${d.getFullYear()}${pad2(d.getMonth() + 1)}${pad2(d.getDate())}${pad2(d.getHours())}${pad2(d.getMinutes())}${pad2(d.getSeconds())}`;

export function assemble(pages, info) {
  const objs = [];
  const add = body => { objs.push(body); return objs.length; };
  const catalog = add(null), pagesId = add(null);
  const f1 = add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>');
  const f2 = add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>');
  // blocos translúcidos, fundos e ícone: só entram no arquivo os que as páginas usam
  const uses = k => pages.some(p => p.includes(k));
  const a66 = add('<< /Type /ExtGState /ca 0.66 >>'), a12 = add('<< /Type /ExtGState /ca 0.12 >>');
  const shades = Object.values(GROUND_PDF).filter(g => uses(`/${g.id} sh`)).map(g => { const m = groundMesh(g, W, H); return `/${g.id} ${add(`<< ${m.dict} /Length ${m.data.length} >>\nstream\n${m.data}\nendstream`)} 0 R`; });
  const jpeg = atob(LOGO_JPEG);
  const logo = add(`<< /Type /XObject /Subtype /Image /Width ${LOGO_SIZE} /Height ${LOGO_SIZE} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpeg.length} >>\nstream\n${jpeg}\nendstream`);
  const res = `<< /Font << /F1 ${f1} 0 R /F2 ${f2} 0 R >> /ExtGState << /A66 ${a66} 0 R /A12 ${a12} 0 R >> /XObject << /Logo ${logo} 0 R >>${shades.length ? ` /Shading << ${shades.join(' ')} >>` : ''} >>`;
  const kids = [];
  for (const content of pages) {
    const bytes = content.length; // só ASCII (texto já escapado em octal)
    const c = add(`<< /Length ${bytes} >>\nstream\n${content}\nendstream`);
    kids.push(add(`<< /Type /Page /Parent ${pagesId} 0 R /MediaBox [0 0 ${W} ${H}] /Resources ${res} /Contents ${c} 0 R >>`));
  }
  objs[catalog - 1] = `<< /Type /Catalog /Pages ${pagesId} 0 R >>`;
  objs[pagesId - 1] = `<< /Type /Pages /Kids [${kids.map(k => `${k} 0 R`).join(' ')}] /Count ${kids.length} >>`;
  const infoId = add(`<< /Title ${pdfStr(winAnsi(info.title))} /Producer ${pdfStr(winAnsi(info.producer))} /Creator (Finan+) /CreationDate (${pdfDate(info.now)}) >>`);
  let out = '%PDF-1.4\n%âãÏÓ\n';
  const offsets = [];
  objs.forEach((body, i) => { offsets.push(out.length); out += `${i + 1} 0 obj\n${body}\nendobj\n`; });
  const xref = out.length;
  out += `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n` + offsets.map(o => String(o).padStart(10, '0') + ' 00000 n \n').join('');
  out += `trailer\n<< /Size ${objs.length + 1} /Root ${catalog} 0 R /Info ${infoId} 0 R >>\nstartxref\n${xref}\n%%EOF\n`;
  const bytes = new Uint8Array(out.length);
  for (let i = 0; i < out.length; i++) bytes[i] = out.charCodeAt(i) & 255;
  return bytes;
}

/**
 * Gera o PDF. r = buildReport(...), s = estado. opt: { includeTransactions, now (Date), appVersion }.
 * Devolve { bytes: Uint8Array, pages }.
 */
export function renderPdf(r, s, opt = {}) {
  const o = { includeTransactions: opt.includeTransactions !== false, now: opt.now || new Date() };
  const count = new Pen(0, r, false);
  layout(count, r, s, o); count.finish();
  const pen = new Pen(count.pages, r, true);
  layout(pen, r, s, o); pen.finish();
  const bytes = assemble(pen.out, { title: `Relatório financeiro ${brDate(r.from)} a ${brDate(r.to)}`, producer: `Finan+ web ${opt.appVersion || ''}`.trim(), now: o.now });
  return { bytes, pages: pen.pages };
}
