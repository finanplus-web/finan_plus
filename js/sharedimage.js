// Finan+ — Copyright (C) 2026 Juscelino Be
// SPDX-License-Identifier: GPL-3.0-or-later
//
// Resumo de uma despesa compartilhada como imagem (PNG, 1080 px de largura), para mandar no WhatsApp,
// Telegram ou e-mail: tradução de export/SharedImage.kt do Finan+ Android, desenhada num <canvas>, no
// navegador, sem internet. Visual "Saldo gigante" (docs/design/SALDO-GIGANTE.md): o que falta receber em número grande
// sobre fundo verde, três blocos com o resumo, quem deve e quanto (com um anel do que já voltou) e o site no rodapé.
// Usa sempre as cores claras do app (em qualquer tema) e mostra os valores mesmo com "Ocultar valores".
import { Money, brDate } from './core.js';
import { Shared, SPLIT, SHARED_STATE } from './shared.js';

const W = 1080, PAD = 56, IN = 40, ROW_H = 156, TITLE_H = 71, CARD_TOP = 794; // CARD_TOP sem as linhas do nome
const BG = '#F1F4FB', INK = '#182238', SOFT = '#434C66', MUTED = '#56607A', ACCENT = '#3A5FC8', GREEN = '#125A3E', BAR = '#1B7351', RED = '#96243A', TRACK = '#DFE5F1', LINE = 'rgba(24,34,56,.10)';
const WASH = { accent: '#DBE5FE', card: '#E6DCFB', inc: '#D6EFE2', goal: '#F9E7CA', exp: '#FBE1E5' };
const AVATARS = [[ACCENT, WASH.accent], ['#7446D0', WASH.card], [BAR, WASH.inc], ['#A44F08', WASH.goal]];
export const SITE = 'finanplus-web.github.io';
const FONT = 'Roboto, Inter, "Segoe UI", system-ui, -apple-system, sans-serif';

/** altura da imagem: cresce com as linhas do nome e o número de pessoas */
export const imageHeight = (titleLines, people) => CARD_TOP + titleLines * TITLE_H + 83 + people * ROW_H + 218;

/** texto que acompanha a imagem ou o PDF: quem falta pagar */
export function shareText(e, st = Shared.summary(e)) {
  const lines = [`${e.name} — ${Money.format(e.total)} (${brDate(e.date)})`, `Pago por ${Shared.payer(e)?.name ?? '—'}`];
  const debtors = st.people.filter(x => x.remaining > 0);
  if (!debtors.length) lines.push('Tudo quitado. Obrigado!');
  else for (const d of debtors) lines.push(`• ${d.person.name}: falta ${Money.format(d.remaining)}`);
  return lines.join('\n');
}

function fit(c, s, max) {
  if (c.measureText(s).width <= max) return s;
  let t = [...s];
  while (t.length && c.measureText(t.join('') + '…').width > max) t.pop();
  return t.join('') + '…';
}
/** quebra em até [maxLines] linhas; o resto vai cortado com "…" na última */
export function wrapLines(measure, s, max, maxLines) {
  const lines = [];
  let cur = '';
  for (const w of String(s).split(' ').filter(Boolean)) {
    const next = cur ? `${cur} ${w}` : w;
    if (measure(next) <= max || !cur) cur = next; else { lines.push(cur); cur = w; }
  }
  if (cur) lines.push(cur);
  if (lines.length <= maxLines) return lines.length ? lines : [''];
  const keep = lines.slice(0, maxLines);
  let last = [...lines.slice(maxLines - 1).join(' ')];
  while (last.length && measure(last.join('') + '…') > max) last.pop();
  keep[maxLines - 1] = last.join('') + '…';
  return keep;
}

function loadIcon() {
  return new Promise(res => {
    if (typeof Image === 'undefined') return res(null);
    const img = new Image();
    img.onload = () => res(img); img.onerror = () => res(null);
    img.src = 'icons/icon-512.png';
  });
}
function drawIcon(c, img, x, y, size) {
  const r = size * 0.26;
  c.save();
  c.beginPath(); c.roundRect(x, y, size, size, r); c.clip();
  if (img) c.drawImage(img, x, y, size, size);
  else { c.fillStyle = ACCENT; c.fillRect(x, y, size, size); c.fillStyle = '#fff'; c.font = `800 ${size * 0.5}px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('F+', x + size / 2, y + size / 2); }
  c.restore();
}

/** desenha a imagem e devolve o <canvas> */
export async function renderSharedImage(e) {
  const st = Shared.summary(e), payer = Shared.payer(e), open = st.pending > 0;
  const img = await loadIcon();
  const canvas = document.createElement('canvas');
  const c0 = canvas.getContext('2d');
  c0.font = `700 62px ${FONT}`;
  const x0 = PAD + 8, x1 = W - PAD - 8, inner = x1 - x0;
  const title = wrapLines(s => c0.measureText(s).width, e.name, inner, 2);
  const h = imageHeight(title.length, st.people.length);
  canvas.width = W; canvas.height = h;
  const c = canvas.getContext('2d');
  const setFont = (size, weight) => { c.font = `${weight} ${size}px ${FONT}`; };
  const text = (s, x, y, size, weight, color, align = 'left') => { setFont(size, weight); c.fillStyle = color; c.textAlign = align; c.textBaseline = 'alphabetic'; c.fillText(s, x, y); };
  const box = (x, y, w, bh, r, color) => { c.fillStyle = color; c.beginPath(); c.roundRect(x, y, w, bh, r); c.fill(); };

  // ---- fundo verde do topo (as mesmas cores do Resumo no tema Claro)
  c.fillStyle = BG; c.fillRect(0, 0, W, h);
  const base = c.createLinearGradient(0, 0, 0, 1200);
  base.addColorStop(0, '#D0EEDF'); base.addColorStop(1, BG);
  c.fillStyle = base; c.fillRect(0, 0, W, 1200);
  const glow = (cx, rx, ry, from, to) => { c.save(); c.translate(cx, 0); c.scale(rx, ry); const g = c.createRadialGradient(0, 0, 0, 0, 0, 1); g.addColorStop(0, from); g.addColorStop(1, to); c.fillStyle = g; c.fillRect(-1, 0, 2, 1); c.restore(); };
  glow(W, 1080, 1150, 'rgba(196,221,255,1)', 'rgba(196,221,255,0)');
  glow(0, 1250, 1120, 'rgba(180,230,203,1)', 'rgba(180,230,203,0)');

  // ---- topo: ícone e nome do app
  drawIcon(c, img, PAD, 64, 100);
  text('Finan+', PAD + 126, 113, 44, 700, INK);
  text('Despesa compartilhada', PAD + 126, 150, 30, 400, SOFT);

  // ---- nome, data e quem pagou
  title.forEach((line, i) => text(line, x0, 273 + i * TITLE_H, 62, 700, INK));
  const d = (title.length - 1) * TITLE_H;
  setFont(31, 400);
  text(fit(c, `${brDate(e.date)} · pago por ${payer?.name ?? '—'} · ${e.split === SPLIT.EQUAL ? 'dividida igualmente' : 'valor de cada um'}`, inner), x0, 323 + d, 31, 400, SOFT);

  // ---- número grande: o que falta receber (ou o total, quando está quitada)
  text(open ? 'Falta receber' : 'Total da despesa', x0, 401 + d, 36, 500, INK);
  const value = Money.format(open ? st.pending : e.total);
  setFont(156, 700); c.letterSpacing = '-5.4px';
  const big = Math.min(156, 156 * inner / c.measureText(value).width);
  c.letterSpacing = `${-0.035 * big}px`;
  text(value, x0 - 4, 552 + d, big, 700, INK);
  c.letterSpacing = '0px';
  const share = st.toReceive > 0 ? Math.min(1, st.received / st.toReceive) : 1;
  box(x0, 603 + d, inner, 20, 10, 'rgba(24,34,56,.12)');
  if (share > 0) box(x0, 603 + d, Math.max(20, inner * share), 20, 10, BAR);
  text(open ? `Já voltaram ${Money.format(st.received)} de ${Money.format(st.toReceive)}` : 'Todo mundo já devolveu a sua parte.', x0, 665 + d, 31, 400, SOFT);

  // ---- resumo em três blocos
  const bw = (W - 2 * PAD - 40) / 3;
  [open ? ['Total', Money.format(e.total)] : ['Recebido', Money.format(st.received)], open ? ['Recebido', Money.format(st.received)] : ['Pendente', Money.format(st.pending)],
    ['Situação', SHARED_STATE[st.state]]].forEach(([l, v], i) => {
    const x = PAD + i * (bw + 20);
    box(x, 698 + d, bw, 140, 40, 'rgba(255,255,255,.66)');
    text(l, x + 30, 751 + d, 29, 400, SOFT);
    setFont(42, 700);
    const size = Math.max(26, Math.min(42, 42 * (bw - 60) / c.measureText(v).width));
    setFont(size, 700);
    text(fit(c, v, bw - 44), x + 30, 804 + d, size, 700, INK);
  });

  // ---- quem deve e quanto
  const top = CARD_TOP + title.length * TITLE_H, cardH = 83 + st.people.length * ROW_H;
  box(PAD, top, W - 2 * PAD, cardH, 56, '#fff');
  text(open ? 'Quem deve e quanto' : 'Quem participou', PAD + IN, top + 65, 38, 700, INK);
  st.people.forEach((ps, i) => row({ c, text, box, setFont }, ps, i, PAD + IN, W - PAD - IN, top + 73 + i * ROW_H, st, open));

  // ---- rodapé: marca e site
  const f = top + cardH + 86;
  drawIcon(c, img, x0, f, 76);
  text('Feito com Finan+', x0 + 98, f + 31, 32, 700, INK);
  text('Finanças pessoais livres e privadas', x0 + 98, f + 65, 27, 400, MUTED);
  text(SITE, x1, f + 48, 29, 500, ACCENT, 'right');
  return canvas;
}

function row({ c, text, box, setFont }, ps, i, x0, x1, top, st, open) {
  const cx = x0 + 52, cy = top + ROW_H / 2, nameX = x0 + 130;
  if (i) { c.strokeStyle = LINE; c.lineWidth = 2; c.beginPath(); c.moveTo(x0, top); c.lineTo(x1, top); c.stroke(); }

  // inicial do nome e, para quem deve, o anel do que já voltou
  const [fg, wash] = AVATARS[i % AVATARS.length];
  c.fillStyle = wash; c.beginPath(); c.arc(cx, cy, 38, 0, Math.PI * 2); c.fill();
  if (!ps.isPayer) {
    const part = ps.owed > 0 ? Math.min(1, ps.paid / ps.owed) : 1;
    c.lineWidth = 8; c.lineCap = 'round';
    c.strokeStyle = TRACK; c.beginPath(); c.arc(cx, cy, 48, 0, Math.PI * 2); c.stroke();
    if (part > 0) { c.strokeStyle = BAR; c.beginPath(); c.arc(cx, cy, 48, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * part); c.stroke(); }
    c.lineCap = 'butt';
  }
  text([...ps.person.name.trim()][0]?.toUpperCase() || '?', cx, cy + 13, 36, 700, fg, 'center');

  const [label, color, pill] = { NONE: ['Pagou', ACCENT, WASH.accent], PAID: ['Quitado', GREEN, WASH.inc], PARTIAL: ['Pagou parte', ACCENT, WASH.accent], PENDING: ['Pendente', RED, WASH.exp] }[ps.state];
  setFont(27, 500);
  const pw = c.measureText(label).width + 44;
  box(x1 - pw, cy - 47, pw, 48, 24, pill);
  text(label, x1 - pw / 2, cy - 14, 27, 500, color, 'center');
  const amount = ps.isPayer ? `${open ? 'recebe' : 'recebeu'} ${Money.format(st.toReceive)}` : ps.remaining > 0 ? `falta ${Money.format(ps.remaining)}` : Money.format(ps.owed);
  text(amount, x1, cy + 40, 34, 700, ps.remaining > 0 ? RED : INK, 'right');
  const amountW = c.measureText(amount).width;

  setFont(40, 700);
  text(fit(c, ps.person.name, x1 - pw - 24 - nameX), nameX, cy - 8, 40, 700, INK);
  // o valor nunca é cortado no meio: a letra diminui e, se ainda faltar espaço, a linha mostra só o que foi devolvido
  const room = x1 - amountW - 24 - nameX, back = `devolveu ${Money.format(ps.paid)}`;
  let sub = ps.isPayer ? `Parte ${Money.format(ps.person.share)}` : `Parte ${Money.format(ps.owed)} · ${back}`;
  setFont(29, 400);
  if (!ps.isPayer && c.measureText(sub).width * 23 / 29 > room) sub = back;
  const size = Math.min(29, 29 * room / c.measureText(sub).width);
  text(sub, nameX, cy + 35, size, 400, MUTED);
}

/** PNG (Blob) da despesa */
export async function sharedImageBlob(e) {
  const canvas = await renderSharedImage(e);
  return new Promise((res, rej) => canvas.toBlob(b => b ? res(b) : rej(new Error('Não foi possível gerar a imagem')), 'image/png'));
}
