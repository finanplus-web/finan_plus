// Finan+ — Copyright (C) 2026 Juscelino Be
// SPDX-License-Identifier: GPL-3.0-or-later
//
// Estado compartilhado da interface (um só objeto, importado pelas telas e editores).
import { Money, todayStr, CARD_PAYMENT_CAT } from './core.js';
import { Text } from './assist.js';

export const APP_VERSION = '1.10.0';

export const ctx = {
  state: null,        // dados (AppState do core)
  device: null,       // configurações deste aparelho (store.js)
  store: null,
  dict: null,         // dicionário do assistente
  today: todayStr(),
  view: 'home',
  cols: 1,            // colunas do layout (1 celular; 2 ou 3 no computador)
  locked: false,
  problem: false,
  moves: { from: null, to: null, q: '', kind: '', st: '', limit: 300 },
  /** Lançamentos: 'list' ou 'calendar' */
  movesView: 'list',
  /** calendário: mês mostrado (ym) e dia escolhido (null = nenhum); preenchidos na primeira abertura */
  cal: { ym: null, day: null },
  /** página aberta dentro de Meu dinheiro e Ajustes (null = a tela principal); vem do endereço (#meu-dinheiro/contas) */
  page: { money: null, prefs: null },
  /** meta aberta em #meu-dinheiro/meta/<id> */
  goalId: null,
  // preenchidos por app.js
  commit: null, replace: null, render: null, setDevice: null, go: null, openMoves: null, lockNow: null,
};

export const hidden = () => !!ctx.state?.privacy;
/** valor em reais respeitando "Ocultar valores" */
export const money = c => hidden() ? 'R$ ••••' : Money.format(c);

// ícone de cada categoria (mesma tabela das versões Android e Linux)
const CAT_ICONS = [
  ['shopping-cart', '|mercado|supermercado|feira|'],
  ['restaurant', '|alimentacao|comida|restaurante|delivery|lanche|lanches|'],
  ['directions-car', '|transporte|carro|uber|mobilidade|'],
  ['local-gas-station', '|combustivel|gasolina|posto|'],
  ['home', '|moradia|casa|aluguel|contas|'],
  ['favorite', '|saude|farmacia|medico|'],
  ['fitness-center', '|academia|esporte|esportes|'],
  ['sports-esports', '|lazer|jogos|games|'],
  ['theaters', '|diversao|entretenimento|viagem|cinema|'],
  ['subscriptions', '|assinaturas|assinatura|streaming|'],
  ['school', '|educacao|estudos|escola|faculdade|cursos|'],
  ['more-horiz', '|outros|outro|diversos|'],
  ['payments', '|salario|pagamento|pro labore|'],
  ['attach-money', '|extra|extras|renda extra|freela|bonus|'],
  ['trending-up', '|investimentos|investimento|rendimentos|'],
  ['savings', '|poupanca|reserva|'],
  ['pets', '|pets|pet|animais|'],
  ['checkroom', '|vestuario|roupas|roupa|'],
  ['shopping-bag', '|compras|shopping|'],
  ['spa', '|beleza|cuidados pessoais|estetica|'],
  ['receipt-long', '|impostos|taxas|tarifas|impostos e taxas|'],
  ['redeem', '|presentes|doacoes|presente|doacao|13o salario|13 salario|decimo terceiro|'],
  ['account-balance', '|emprestimo|emprestimos|financiamento|financiamentos|banco|dividas|divida|'],
  ['work', '|trabalho|adiantamento quinzenal|adiantamento|comissao|'],
];
export function categoryIcon(cat) {
  if (cat === CARD_PAYMENT_CAT) return 'credit-card';
  const k = Text.fold(String(cat ?? '').replace(/(\d)\s?[°˚ºª]/g, '$1o')).trim();
  const key = `|${k}|`;
  const f = CAT_ICONS.find(([, names]) => names.includes(key));
  if (f) return f[0];
  // nomes compostos (INICIO.md): empréstimo e financiamento = banco; cartão e fatura = cartão; salário; meta
  if (/emprestimo|financiamento|divida/.test(k)) return 'account-balance';
  if (/cartao|fatura/.test(k)) return 'credit-card';
  if (/salario/.test(k)) return k.startsWith('13') ? 'redeem' : 'payments';
  if (/\bmeta/.test(k)) return 'flag';
  return null;
}
/** ícone para mostrar (o genérico "more-horiz" quando a categoria não tem um) */
export const catIcon = cat => categoryIcon(cat) ?? 'more-horiz';

/** tom de cada categoria nas listas (o mesmo mapa do app Android, AppIcon.kt categoryTone) */
const ICON_TONES = {
  flag: 'goal', 'credit-card': 'card', school: 'card', spa: 'card', pets: 'card',
  'directions-car': 'goal', 'local-gas-station': 'goal', restaurant: 'goal', work: 'goal', checkroom: 'goal',
  favorite: 'exp', redeem: 'exp', 'account-balance': 'exp', 'receipt-long': 'exp',
  'sports-esports': 'inc', theaters: 'inc', subscriptions: 'inc', payments: 'inc', 'trending-up': 'inc', savings: 'inc', 'fitness-center': 'inc',
  home: 'accent', 'shopping-cart': 'accent', 'shopping-bag': 'accent', 'attach-money': 'accent', 'more-horiz': 'neutral',
};
const TONES = ['accent', 'inc', 'goal', 'card', 'exp'];
const hash = t => [...t].reduce((h, c) => (Math.imul(h, 31) + c.charCodeAt(0)) | 0, 0);
export const catTone = cat => { const ic = categoryIcon(cat); return ic ? ICON_TONES[ic] ?? 'accent' : TONES[Math.abs(hash(Text.fold(String(cat ?? '')))) % 5]; };

/** cor da barra de cada categoria em "Para onde foi": pelo ícone; se já estiver em uso na lista, a próxima livre */
const BAR_BY_ICON = { home: 0, 'shopping-cart': 1, restaurant: 1, school: 2, 'sports-esports': 3, theaters: 3, favorite: 4, subscriptions: 5, 'directions-car': 6 };
export function catColors(names) {
  const used = new Set(), out = new Map();
  for (const n of [...names].sort()) {
    const want = BAR_BY_ICON[categoryIcon(n)] ?? Math.abs(hash(n)) % 10;
    let k = want;
    for (let i = 0; i < 10 && used.has(k); i++) k = (want + i) % 10;
    used.add(k); out.set(n, `var(--cat${k})`);
  }
  return out;
}
