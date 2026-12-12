// Finan+ — Copyright (C) 2026 Juscelino Be
// SPDX-License-Identifier: GPL-3.0-or-later
//
// Apoiar o Finan+ (DOACAO.md do app Android): Pix copia e cola sem valor fixo, montado aqui, sem internet.
// Chave aleatória (não expõe CPF); nome e cidade são só de exibição (o banco mostra o titular real).
import { crc16 } from './bill.js';

export const PIX_KEY = 'a8b51a52-a28e-4bba-91e7-c97255589217';
export const PIX_NAME = 'Finan Plus';
export const PIX_CITY = 'Brasil';

/** só ASCII no BR Code: tira acentos e símbolos */
const ascii = s => String(s).normalize('NFD').replace(/\p{M}+/gu, '').replace(/[^A-Za-z0-9 .-]/g, '').trim();
const f = (id, v) => id + String(v.length).padStart(2, '0') + v;

/** BR Code estático (padrão EMV do Banco Central), sem o campo 54 de valor: quem doa escolhe no banco. */
export function pixCode(key = PIX_KEY, name = PIX_NAME, city = PIX_CITY) {
  const body = f('00', '01') + f('26', f('00', 'br.gov.bcb.pix') + f('01', key)) + f('52', '0000') + f('53', '986') + f('58', 'BR') +
    f('59', ascii(name).slice(0, 25)) + f('60', ascii(city).slice(0, 15)) + f('62', f('05', '***')) + '6304';
  return body + crc16(body);
}

/**
 * QR Code de pixCode() (49×49 módulos, correção M), uma linha por módulo em hexadecimal. Gerado uma vez com o
 * OpenCV e conferido lendo de volta; tests/donation.test.mjs garante que o código do QR é o mesmo de pixCode().
 */
export const QR_SIZE = 49;
export const QR_ROWS = [
  '1fc82c006b17f',
  '1044f5fac5741',
  '1757ecb55a35d',
  '1755aed22d25d',
  '175e54fdeb85d',
  '105fcac60cc41',
  '1fd555555557f',
  '0013e84570300',
  '17c2ef7e0357c',
  '111e50b07ba42',
  '114c10dfa5781',
  '021a37119a37b',
  '14cb2474231c7',
  '0629fb405826a',
  '19e8f5ff35e99',
  '13a1af6a8ab39',
  '0173cd9535745',
  '1329bab39b0da',
  '15fd5a3d75e09',
  '050831ad56038',
  '12f05354ad145',
  '05bb28acd324a',
  '1df43cfc3fdfd',
  '1d17ccc5f2319',
  '115737d6c555d',
  '1f1d00c66bb1a',
  '11f2027f9c7f5',
  '0f9452d35808b',
  '14f35e104b675',
  '170f80a2d1882',
  '03e0fa42eb165',
  '118350ac6a029',
  '094ab1a2c9f77',
  '15358ad86930a',
  '17e58f92cbf79',
  '1b8e305d52088',
  '007f67a0253f7',
  '1db2b092603c6',
  '08ed20611dd61',
  '0e2f38bdf6001',
  '1c79f77ec1bfd',
  '001c20c473318',
  '1fc50dd48e55b',
  '1054b8c57211b',
  '175474fc6d7f5',
  '1752f763f3bf9',
  '1754ad993da08',
  '1048a73286359',
  '1fd513193d387',
];
/** módulo (x, y) escuro? */
export const qrDark = (x, y) => ((BigInt('0x' + QR_ROWS[y]) >> BigInt(QR_SIZE - 1 - x)) & 1n) === 1n;
export const QR_TEXT = '00020126580014br.gov.bcb.pix0136a8b51a52-a28e-4bba-91e7-c972555892175204000053039865802BR5910Finan Plus6006Brasil62070503***63041130';

/** QR em SVG (com margem branca), para ler no celular quando o Finan+ web está aberto no computador. */
export function qrSvg(label = 'QR Code do Pix para apoiar o Finan+') {
  let d = '';
  for (let y = 0; y < QR_SIZE; y++) for (let x = 0; x < QR_SIZE; x++) if (qrDark(x, y)) d += `M${x} ${y}h1v1h-1z`;
  const s = QR_SIZE + 8;
  return `<svg class="pixQr" xmlns="http://www.w3.org/2000/svg" viewBox="-4 -4 ${s} ${s}" shape-rendering="crispEdges" role="img" aria-label="${label}"><rect x="-4" y="-4" width="${s}" height="${s}" fill="#fff"/><path fill="#000" d="${d}"/></svg>`;
}
