// Finan+ — Copyright (C) 2026 Juscelino Be
// SPDX-License-Identifier: GPL-3.0-or-later
//
// Apoiar o Finan+: Pix válido, sem valor, igual ao do app Android (DonationTest.kt), e QR com esse mesmo código.
import test from 'node:test';
import assert from 'node:assert/strict';
import { pixCode, PIX_KEY, QR_TEXT, QR_SIZE, QR_ROWS, qrDark, qrSvg } from '../js/donation.js';
import { parsePix } from '../js/bill.js';

const ANDROID = '00020126580014br.gov.bcb.pix0136a8b51a52-a28e-4bba-91e7-c972555892175204000053039865802BR5910Finan Plus6006Brasil62070503***63041130';

test('Pix válido, sem valor e com a chave', () => {
  const info = parsePix(pixCode());
  assert.ok(info);
  assert.equal(info.amount, null);
  assert.equal(info.dynamic, false);
  assert.equal(info.name, 'Finan Plus');
  assert.ok(pixCode().includes(PIX_KEY));
});

test('mesmo código do app Android', () => assert.equal(pixCode(), ANDROID));

test('o QR guarda exatamente o código de pixCode()', () => assert.equal(QR_TEXT, pixCode()));

test('QR bem formado (padrões de localização nos três cantos)', () => {
  assert.equal(QR_ROWS.length, QR_SIZE);
  assert.equal((QR_SIZE - 17) % 4, 0);
  // canto do padrão de localização: 7 módulos escuros na primeira linha, depois um claro
  for (const [x0, y0] of [[0, 0], [QR_SIZE - 7, 0], [0, QR_SIZE - 7]]) {
    for (let i = 0; i < 7; i++) { assert.ok(qrDark(x0 + i, y0)); assert.ok(qrDark(x0, y0 + i)); }
    assert.ok(!qrDark(x0 + 1, y0 + 1));
    assert.ok(qrDark(x0 + 3, y0 + 3));
  }
  assert.ok(!qrDark(7, 0));
  assert.match(qrSvg(), /^<svg [^>]*role="img"/);
});

test('tira acentos de nome e cidade', () => {
  const info = parsePix(pixCode('chave', 'João Ção', 'São Paulo'));
  assert.equal(info.name, 'Joao Cao');
  assert.equal(info.city, 'Sao Paulo');
});
