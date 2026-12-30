// Finan+ — Copyright (C) 2026 bezkyn
// SPDX-License-Identifier: GPL-3.0-or-later
//
// Desenho dos PDFs: ícones Phosphor (caminho SVG para operadores do PDF) e o fundo colorido do topo da página.

// ------------------------------------------------------------------ ícones
const n = v => String(Math.round(v * 100) / 100);

/** arco do SVG em curvas de Bézier: lista de [x1, y1, x2, y2, x, y] */
function arcToCurves(x0, y0, rx, ry, rot, large, sweep, x, y) {
  if (!rx || !ry || (x0 === x && y0 === y)) return [[x0, y0, x, y, x, y]];
  const phi = rot * Math.PI / 180, cos = Math.cos(phi), sin = Math.sin(phi);
  const dx = (x0 - x) / 2, dy = (y0 - y) / 2, xp = cos * dx + sin * dy, yp = -sin * dx + cos * dy;
  rx = Math.abs(rx); ry = Math.abs(ry);
  const l = xp * xp / (rx * rx) + yp * yp / (ry * ry);
  if (l > 1) { rx *= Math.sqrt(l); ry *= Math.sqrt(l); }
  const den = rx * rx * yp * yp + ry * ry * xp * xp;
  const k = (large === sweep ? -1 : 1) * Math.sqrt(Math.max(0, (rx * rx * ry * ry - den) / den));
  const cxp = k * rx * yp / ry, cyp = -k * ry * xp / rx;
  const cx = cos * cxp - sin * cyp + (x0 + x) / 2, cy = sin * cxp + cos * cyp + (y0 + y) / 2;
  const a0 = Math.atan2((yp - cyp) / ry, (xp - cxp) / rx);
  let da = Math.atan2((-yp - cyp) / ry, (-xp - cxp) / rx) - a0;
  if (sweep && da < 0) da += 2 * Math.PI; else if (!sweep && da > 0) da -= 2 * Math.PI;
  const segs = Math.max(1, Math.ceil(Math.abs(da) / (Math.PI / 2) - 1e-6)), step = da / segs, t = 4 / 3 * Math.tan(step / 4);
  const at = (u, v) => [cos * rx * u - sin * ry * v + cx, sin * rx * u + cos * ry * v + cy];
  const out = [];
  for (let i = 0; i < segs; i++) {
    const a = a0 + i * step, b = a + step, ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
    out.push([...at(ca - t * sa, sa + t * ca), ...at(cb + t * sb, sb - t * cb), ...at(cb, sb)]);
  }
  return out;
}

const ARGS = { M: 2, L: 2, H: 1, V: 1, C: 6, S: 4, Q: 4, T: 2, A: 7, Z: 0 };
/** números de um comando; nos arcos, as duas marcas (0 ou 1) podem vir coladas */
function numbers(s, arc) {
  const out = [], re = /[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?/gy;
  let i = 0;
  while (i < s.length) {
    if (/[\s,]/.test(s[i])) { i++; continue; }
    if (arc && (out.length % 7 === 3 || out.length % 7 === 4)) { out.push(+s[i++]); continue; }
    re.lastIndex = i;
    const m = re.exec(s);
    if (!m) break;
    out.push(+m[0]); i = re.lastIndex;
  }
  return out;
}

const cache = new Map();
/** <path d="…"/> (um ou mais) → operadores de caminho do PDF, na escala do próprio SVG */
export function svgToPdf(svg) {
  if (cache.has(svg)) return cache.get(svg);
  const out = [];
  for (const [, d] of svg.matchAll(/\bd="([^"]+)"/g)) {
    let x = 0, y = 0, sx = 0, sy = 0, px = 0, py = 0, prev = '';
    const curve = c => { out.push(c.map(n).join(' ') + ' c'); px = c[2]; py = c[3]; x = c[4]; y = c[5]; };
    for (const [, op, rest] of d.matchAll(/([MLHVCSQTAZ])([^MLHVCSQTAZ]*)/gi)) {
      let O = op.toUpperCase();
      const rel = op !== O, a = numbers(rest, O === 'A'), size = ARGS[O];
      if (O === 'Z') { out.push('h'); x = sx; y = sy; prev = 'Z'; continue; }
      for (let i = 0; i + size <= a.length; i += size) {
        const v = a.slice(i, i + size), ox = rel ? x : 0, oy = rel ? y : 0;
        if (O === 'H') { x = v[0] + ox; out.push(`${n(x)} ${n(y)} l`); }
        else if (O === 'V') { y = v[0] + oy; out.push(`${n(x)} ${n(y)} l`); }
        else if (O === 'A') { for (const c of arcToCurves(x, y, v[0], v[1], v[2], v[3], v[4], v[5] + ox, v[6] + oy)) curve(c); }
        else {
          const p = v.map((q, j) => q + (j % 2 ? oy : ox));
          if (O === 'M') { [x, y] = p; sx = x; sy = y; out.push(`${n(x)} ${n(y)} m`); prev = 'M'; O = 'L'; continue; }
          if (O === 'L') { [x, y] = p; out.push(`${n(x)} ${n(y)} l`); }
          else if (O === 'C') curve(p);
          else if (O === 'S') curve([...(/[CS]/.test(prev) ? [2 * x - px, 2 * y - py] : [x, y]), ...p]);
          else {
            const q = O === 'Q' ? p.slice(0, 2) : /[QT]/.test(prev) ? [2 * x - px, 2 * y - py] : [x, y], e = p.slice(-2);
            curve([x + 2 / 3 * (q[0] - x), y + 2 / 3 * (q[1] - y), e[0] + 2 / 3 * (q[0] - e[0]), e[1] + 2 / 3 * (q[1] - e[1]), ...e]);
            [px, py] = q;
          }
        }
        prev = O;
      }
    }
  }
  const s = out.join(' ');
  cache.set(svg, s);
  return s;
}

// ------------------------------------------------------------------ fundo
const hex = v => [(v >> 16) & 255, (v >> 8) & 255, v & 255];
/** as cores do tema Claro (--gA, --gB e --gM, em style.css); h = altura do fundo em pontos */
export const GROUND_PDF = {
  inicio: { id: 'GInicio', a: hex(0xB9CCFF), b: hex(0xFFC4D0), m: hex(0xDCCFFB), h: 540 },
  verde: { id: 'GVerde', a: hex(0xB4E6CB), b: hex(0xC4DDFF), m: hex(0xD0EEDF), h: 480 },
};
/** cor do fundo num ponto: dois brilhos nos cantos de cima sobre um degradê até o branco */
export function groundColor(g, x, y, w) {
  const mix = (c, d, t) => c.map((v, i) => v * t + d[i] * (1 - t));
  let c = mix(g.m, [255, 255, 255], Math.max(0, 1 - y / g.h));
  c = mix(g.b, c, Math.max(0, 1 - Math.hypot((x - w) / w, y / (g.h * 0.97))));
  return mix(g.a, c, Math.max(0, 1 - Math.hypot(x / (w * 1.15), y / (g.h * 0.96))));
}
/** malha de cores (shading tipo 5): degradê sem imagem e sem transparência */
export function groundMesh(g, W, H) {
  const cols = 24, rows = 32;
  let data = '';
  const u16 = v => { const k = Math.max(0, Math.min(65535, Math.round(v * 65535))); return String.fromCharCode(k >> 8, k & 255); };
  for (let j = 0; j <= rows; j++) for (let i = 0; i <= cols; i++) {
    const x = i / cols, y = g.h * j / rows;
    data += u16(x) + u16(1 - y / H) + String.fromCharCode(...groundColor(g, x * W, y, W).map(Math.round));
  }
  return { dict: `/ShadingType 5 /ColorSpace /DeviceRGB /BitsPerCoordinate 16 /BitsPerComponent 8 /VerticesPerRow ${cols + 1} /Decode [0 ${W} 0 ${H} 0 1 0 1 0 1]`, data };
}
