// Finan+ — Copyright (C) 2026 Juscelino Be
// SPDX-License-Identifier: GPL-3.0-or-later
//
// Núcleo do Finan+ web: modelo, dinheiro, datas, regras financeiras, validações e backup.
// Tradução direta do núcleo Kotlin do app Android (core/Model.kt, Money.kt, Finance.kt, Ops.kt,
// Backup.kt), com os mesmos testes (tests/). Não depende do navegador: roda também no Node.
//
// Convenções:
// - todo valor em dinheiro é inteiro em centavos (nada de ponto flutuante nas contas);
// - datas são strings "AAAA-MM-DD"; meses são inteiros ano*12 + (mês-1);
// - receitas/despesas contam só o que foi realizado (pago/recebido);
// - compra no cartão conta na data da compra; pagamento de fatura não é despesa nova.

// ------------------------------------------------------------------ datas
export const pad2 = n => String(n).padStart(2, '0');
export const dayNum = s => Date.UTC(+s.slice(0, 4), +s.slice(5, 7) - 1, +s.slice(8, 10)) / 86400000;
export const fromDayNum = n => { const d = new Date(n * 86400000); return `${String(d.getUTCFullYear()).padStart(4, '0')}-${pad2(d.getUTCMonth() + 1)}-${pad2(d.getUTCDate())}`; };
export const addDays = (s, n) => fromDayNum(dayNum(s) + n);
export const ymOf = s => (+s.slice(0, 4)) * 12 + (+s.slice(5, 7)) - 1;
export const ymYear = ym => Math.floor(ym / 12);
export const ymMonth = ym => ym - ymYear(ym) * 12 + 1;
export const ymStr = ym => `${String(ymYear(ym)).padStart(4, '0')}-${pad2(ymMonth(ym))}`;
export const ymLen = ym => new Date(Date.UTC(ymYear(ym), ymMonth(ym), 0)).getUTCDate();
export const ymFirst = ym => `${ymStr(ym)}-01`;
export const ymLast = ym => `${ymStr(ym)}-${pad2(ymLen(ym))}`;
/** dia [day] do mês, limitado ao último dia (31 → 28/29/30) */
export const ymDay = (ym, day) => `${ymStr(ym)}-${pad2(Math.min(Math.max(day, 1), ymLen(ym)))}`;
export const dom = s => +s.slice(8, 10);
/** soma meses mantendo o dia quando possível (31/jan + 1 → 28/fev) */
export const plusMonths = (s, n) => ymDay(ymOf(s) + n, dom(s));
/** 1 = segunda … 7 = domingo */
export const weekday = s => { const w = new Date(dayNum(s) * 86400000).getUTCDay(); return w === 0 ? 7 : w; };
export const todayStr = (d = new Date()) => `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
export function validDate(s) {
  if (typeof s !== 'string' || !DATE_RE.test(s)) return false;
  const y = +s.slice(0, 4), m = +s.slice(5, 7), d = +s.slice(8, 10);
  return y >= 1 && m >= 1 && m <= 12 && d >= 1 && d <= ymLen(y * 12 + m - 1);
}

export const MONTHS = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
export const MONTHS_SHORT = MONTHS.map(m => m.slice(0, 3));
export const brMonth = ym => MONTHS[ymMonth(ym) - 1];
export const brMonthYear = ym => `${brMonth(ym)} de ${ymYear(ym)}`;
export const brMonthLabel = ym => `${MONTHS_SHORT[ymMonth(ym) - 1]} de ${ymYear(ym)}`;
export const brDate = s => `${s.slice(8, 10)}/${s.slice(5, 7)}/${s.slice(0, 4)}`;
export const brDayMonth = s => `${s.slice(8, 10)}/${s.slice(5, 7)}`;
/** "04 de Outubro de 2026" */
export const fullDate = s => { const n = MONTHS[+s.slice(5, 7) - 1]; return `${s.slice(8, 10)} de ${n[0].toUpperCase()}${n.slice(1)} de ${+s.slice(0, 4)}`; };

// ------------------------------------------------------------------ dinheiro
export const Money = {
  /** "R$ 1.234,56" / "− R$ 0,50" (sinal de menos tipográfico, U+2212) — formatação própria, não depende do idioma do navegador */
  format(c) {
    const neg = c < 0, a = Math.abs(c);
    const reais = String(Math.floor(a / 100)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    return (neg ? '− ' : '') + 'R$ ' + reais + ',' + pad2(a % 100);
  },
  /** valor para campo de edição: "1500,50" */
  input(c) { const a = Math.abs(c); return (c < 0 ? '-' : '') + Math.floor(a / 100) + ',' + pad2(a % 100); },
  /** reais (número do JSON) → centavos */
  fromReais: d => Math.round(d * 100),
  /** centavos → "12.50" para o JSON */
  reaisJson(c) { const a = Math.abs(c); return (c < 0 ? '-' : '') + Math.floor(a / 100) + '.' + pad2(a % 100); },
  /** Aceita "1.500,50", "1500,50", "1500.50", "1,500.25", "R$ 2.000", "-50", "− R$ 0,50".
   *  "0.500" é decimal (R$ 0,50): milhar não começa com zero. Devolve centavos ou null. */
  parse(input) {
    let s = String(input ?? '').replace(/R\$/gi, '').replace(/\s/g, '');
    if (!s) return null;
    if (s.startsWith('−')) s = '-' + s.slice(1);
    const neg = s.startsWith('-');
    if (neg || s.startsWith('+')) s = s.slice(1);
    if (!s || !/^[\d.,]+$/.test(s)) return null;
    const lc = s.lastIndexOf(','), ld = s.lastIndexOf('.');
    const count = (str, ch) => str.split(ch).length - 1;
    if (lc >= 0 && ld >= 0) {
      const dec = lc > ld ? ',' : '.', thou = dec === ',' ? '.' : ',';
      s = s.split(thou).join('');
      if (count(s, dec) > 1) return null;
      s = s.replace(dec, '.');
    } else if (lc >= 0) {
      if (count(s, ',') > 1) return null;
      s = s.replace(',', '.');
    } else if (ld >= 0 && /^[1-9]\d{0,2}(\.\d{3})+$/.test(s)) {
      s = s.split('.').join('');
    }
    if (count(s, '.') > 1) return null;
    const parts = s.split('.');
    const intPart = parts[0] || '0';
    if (intPart.length > 13) return null;
    const frac = parts.length > 1 ? parts[1] : '';
    if (parts.length > 1 && !frac && !parts[0]) return null;
    const whole = parseInt(intPart, 10);
    if (Number.isNaN(whole)) return null;
    // arredonda a partir da 3ª casa, como o Finan+ web sempre fez (Math.round)
    const f3 = parseInt((frac + '000').slice(0, 3), 10);
    const cents = whole * 100 + Math.floor((f3 + 5) / 10);
    return neg ? -cents : cents;
  },
};

// ------------------------------------------------------------------ modelo
export const MAIN_ACCOUNT = 'main';
export const CARD_PAYMENT_CAT = 'Pagamento de fatura';
export const DEFAULT_EXPENSE = ['Alimentação', 'Transporte', 'Moradia', 'Saúde', 'Lazer', 'Educação', 'Dívidas', 'Outros'];
/** categoria dos lançamentos de reserva para meta (não aparece na lista de categorias) */
export const GOAL_CAT = 'Metas';
/** categoria dos dois lados de uma transferência entre contas (não aparece na lista de categorias) */
export const TRANSFER_CAT = 'Transferência';
export const DEFAULT_INCOME = ['Salário', 'Extra', 'Investimentos', 'Outros'];
export const AUTOLOCK_OPTIONS = [0, 1, 5, 15, 30];
export const THEMES = [
  ['auto', 'Sistema'], ['light', 'Claro'], ['oledGray', 'OLED Cinza'],
  // temas pastel (os mesmos do Android): cada um em versão clara e OLED (preto puro), lado a lado no seletor
  ['lavanda', 'Lavanda'], ['lavandaOled', 'Lavanda OLED'], ['salvia', 'Sálvia'], ['salviaOled', 'Sálvia OLED'],
  ['pessego', 'Pêssego'], ['pessegoOled', 'Pêssego OLED'], ['ceu', 'Céu e manteiga'], ['ceuOled', 'Céu e manteiga OLED'],
];
/** base de cada tema pastel: os claros usam as regras do Claro, os OLED as do OLED Cinza (só as cores mudam) */
export const PASTEL_BASE = {
  lavanda: 'light', salvia: 'light', pessego: 'light', ceu: 'light',
  lavandaOled: 'oledGray', salviaOled: 'oledGray', pessegoOled: 'oledGray', ceuOled: 'oledGray',
};
// "dark" (versões antigas) vira OLED Cinza; o Material You ("materialBlue") saiu e vira Claro,
// o tema mais parecido (sem isso cairia em Sistema e poderia ficar escuro de repente).
// Gruvbox, Gruvbox OLED, Tokyo Night e Nord saíram: todos eram escuros, então viram OLED Cinza.
const OLD_DARK = ['dark', 'gruvbox', 'gruvboxOled', 'tokyo', 'nord'];
export const themeOf = s => OLD_DARK.includes(s) ? 'oledGray' : s === 'materialBlue' ? 'light' : THEMES.some(t => t[0] === s) ? s : 'auto';
export const themeLabel = id => (THEMES.find(t => t[0] === id) || THEMES[0])[1];

let seq = 0;
export function newId() {
  const r = typeof crypto !== 'undefined' && crypto.getRandomValues ? crypto.getRandomValues(new Uint32Array(1))[0] % (1 << 20) : Math.floor(Math.random() * (1 << 20));
  return Date.now().toString(36) + (seq++).toString(36) + r.toString(36);
}

export function tx(o) {
  return {
    id: o.id, kind: o.kind, value: o.value, date: o.date, desc: o.desc, category: o.category, paid: !!o.paid,
    accountId: o.accountId ?? MAIN_ACCOUNT, cardId: o.cardId ?? '', cardPayment: o.cardPayment ?? '',
    recurringId: o.recurringId ?? '', groupId: o.groupId ?? '', parcelN: o.parcelN ?? 0, parcelTotal: o.parcelTotal ?? 0,
    /** data prevista preservada quando um lançamento pendente é realizado em outro dia (null = não há) */
    scheduledDate: o.scheduledDate ?? null,
    /** Reserva para meta: dinheiro que saiu da conta para esta meta (despesa) ou voltou dela (receita).
     *  Mexe no saldo da conta, mas não é gasto nem ganho: fica fora de despesas, limites e assistente. */
    goalId: o.goalId ?? '',
    /** Transferência entre contas (Android 1.13): os dois lados (saída da origem e entrada no destino) têm o mesmo
     *  transferId. Mexe no saldo de cada conta, mas o total não muda (TRANSFERENCIAS.md do Android). */
    transferId: o.transferId ?? '',
    /** Anotações (web 1.7): observação livre sobre o lançamento, além da descrição (que costuma ser o nome da loja ou
     *  da pessoa). Até NOTE_MAX caracteres, com quebras de linha. Não entra em nenhum cálculo. */
    note: o.note ?? '',
    /** Fatura escolhida à mão numa compra no cartão (FATURA-DA-COMPRA.md), como mês (ym). null = pela data e o
     *  fechamento. Para quando o banco fecha em outro dia, no meio do dia ou lança a compra com atraso. */
    invoice: o.invoice ?? null,
  };
}
/** tamanho máximo das anotações de um lançamento */
export const NOTE_MAX = 1000;
/** anotação limpa: sem espaços nas pontas, quebras de linha do Windows viram \n, no máximo NOTE_MAX caracteres */
export const cleanNote = v => [...String(typeof v === 'string' ? v : '').replace(/\r\n?/g, '\n').trim()].slice(0, NOTE_MAX).join('').trimEnd();
/** receita ou despesa de verdade (ficam de fora: pagamento de fatura, reserva para meta e transferência) */
export const isFlow = t => !t.cardPayment && !t.goalId && !t.transferId;
export const isCard = t => !!t.cardId;
export const isGoal = t => !!t.goalId;
export const isTransfer = t => !!t.transferId;
/** Estorno no cartão (Android 1.14, ESTORNOS.md): crédito na fatura, gravado como despesa no cartão com valor negativo.
 *  Abate a fatura e o gasto da categoria; não mexe no saldo das contas. */
export const isRefund = t => !!t.cardId && t.kind === 'expense' && t.value < 0;

/**
 * Transferência entre contas (tradução de core/Transfers.kt do Android 1.13). Dois lançamentos com o mesmo transferId:
 * uma saída (despesa) na conta de origem e uma entrada (receita) na de destino, mesmo valor e data, sempre realizados.
 */
export const Transfers = {
  /** os dois lados ({ out, into }) ou null se não existe ou está incompleta */
  legs(s, transferId) {
    if (!transferId) return null;
    const g = s.txs.filter(t => t.transferId === transferId);
    if (g.length !== 2) return null;
    const out = g.find(t => t.kind === 'expense'), into = g.find(t => t.kind === 'income');
    return out && into ? { out, into, id: transferId, value: out.value, date: out.date, fromId: out.accountId, toId: into.accountId } : null;
  },
  legsOf: (s, t) => isTransfer(t) ? Transfers.legs(s, t.transferId) : null,
  /** um sai e outro entra, mesmo valor e data, contas diferentes, fora do cartão, de fatura e de meta */
  valid: (a, b) => a.kind !== b.kind && a.value === b.value && a.date === b.date && a.accountId !== b.accountId &&
    a.paid && b.paid && !a.cardId && !b.cardId && !a.cardPayment && !b.cardPayment && !a.goalId && !b.goalId,
  /** backup ou gravação pela rede: um lado sozinho ou um par que não combina vira lançamento comum */
  sanitize(txs) {
    if (!txs.some(isTransfer)) return txs;
    const groups = new Map();
    for (const t of txs) if (isTransfer(t)) { if (!groups.has(t.transferId)) groups.set(t.transferId, []); groups.get(t.transferId).push(t); }
    const ok = new Set([...groups].filter(([, g]) => g.length === 2 && Transfers.valid(g[0], g[1])).map(([k]) => k));
    return txs.map(t => isTransfer(t) && !ok.has(t.transferId) ? { ...t, transferId: '' } : t);
  },
  /** "Conta principal → Poupança" (conta que não existe mais vira "Conta") */
  route: (s, l) => `${account(s, l.fromId)?.name ?? 'Conta'} → ${account(s, l.toId)?.name ?? 'Conta'}`,
  /** descrição dos dois lados: o que a pessoa escreveu ou, sem nada, "Transferência" */
  desc: text => [...String(text ?? '').trim()].slice(0, 200).join('') || TRANSFER_CAT,
};

export function newState(over = {}) {
  return {
    txs: [], goals: [], accounts: [{ id: MAIN_ACCOUNT, name: 'Conta principal', initial: 0 }], cards: [], recurring: [],
    cats: { expense: [...DEFAULT_EXPENSE], income: [...DEFAULT_INCOME] },
    limits: new Map(), privacy: false, autoLock: 0, theme: 'auto',
    /** despesas compartilhadas (shared.js): quem pagou, quem divide e quem já devolveu */
    shared: [],
    /** simulações salvas do "E se…?" (SIMULADOR.md): não entram em nenhuma conta do app
     *  { id, name, start, per, months, target, created, buy } */
    sims: [],
    /** recursos ocultos pelo usuário (Features, igual ao Android 1.16, RECURSOS.md de lá): só esconde da tela */
    hiddenFeatures: [], ...over,
  };
}
const cloneShared = e => ({ ...e, people: e.people.map(p => ({ ...p })), payments: e.payments.map(p => ({ ...p })) });
export const clone = s => ({
  ...s, txs: s.txs.map(t => ({ ...t })), goals: s.goals.map(g => ({ ...g, ...(g.marks ? { marks: { ...g.marks } } : {}), ...(g.closed ? { closed: [...g.closed] } : {}) })), accounts: s.accounts.map(a => ({ ...a })),
  cards: s.cards.map(c => ({ ...c })), recurring: s.recurring.map(r => ({ ...r })),
  cats: { expense: [...s.cats.expense], income: [...s.cats.income] }, limits: new Map(s.limits),
  shared: (s.shared ?? []).map(cloneShared),
  sims: (s.sims ?? []).map(x => ({ ...x })),
  hiddenFeatures: [...(s.hiddenFeatures ?? [])],
});
export const account = (s, id) => s.accounts.find(a => a.id === id);
/** conta fora do Saldo atual e do Previsto do Início; só fica gravado quando está desligada (inTotal: false) */
export const isIsolated = a => a.inTotal === false;
export const card = (s, id) => s.cards.find(c => c.id === id);
const sumOf = l => l.reduce((n, t) => n + t.value, 0);

/** Quantidades máximas aceitas num backup externo; o app também não deixa criar além delas,
 *  para que todo backup gerado por ele possa ser restaurado (iguais ao app Android, AppState.Limits). */
export const LIMITS = { txs: 50_000, accounts: 100, cards: 100, recurring: 1_000, goals: 1_000, shared: 1_000, sims: 200, categoriesPerKind: 500 };

/** Valores e somas cabem no maior inteiro exato do JavaScript (em centavos). */
export function hasSafeMoneyTotals(s) {
  let total = 0;
  const add = v => { const a = Math.abs(v); if (!Number.isSafeInteger(v) || a > MAX_ABS_CENTS) return false; total += a; return total <= Number.MAX_SAFE_INTEGER; };
  return s.txs.every(t => add(t.value)) && s.accounts.every(a => add(a.initial)) && s.cards.every(c => add(c.limit)) &&
    s.goals.every(g => add(g.target) && add(g.saved) && add(g.monthly)) && s.recurring.every(r => add(r.value)) &&
    [...s.limits.values()].every(add) && (s.sims ?? []).every(x => add(x.target) && add(x.per) && add(x.start));
}

/** Mensagem se [next] cria itens além de [LIMITS] (null = dentro). Só conta quando a coleção cresce:
 *  quem já tinha mais itens antes do limite existir continua editando normalmente. */
export function growthError(s, next) {
  const grew = (a, b, max) => b > max && b > a;
  if (grew(s.txs.length, next.txs.length, LIMITS.txs)) return `Limite de ${LIMITS.txs.toLocaleString('pt-BR')} lançamentos atingido.`;
  if (grew(s.accounts.length, next.accounts.length, LIMITS.accounts)) return `Limite de ${LIMITS.accounts} contas atingido.`;
  if (grew(s.cards.length, next.cards.length, LIMITS.cards)) return `Limite de ${LIMITS.cards} cartões atingido.`;
  if (grew(s.recurring.length, next.recurring.length, LIMITS.recurring)) return `Limite de ${LIMITS.recurring.toLocaleString('pt-BR')} recorrências atingido.`;
  if (grew(s.goals.length, next.goals.length, LIMITS.goals)) return `Limite de ${LIMITS.goals.toLocaleString('pt-BR')} metas atingido.`;
  if (grew((s.shared ?? []).length, (next.shared ?? []).length, LIMITS.shared)) return `Limite de ${LIMITS.shared.toLocaleString('pt-BR')} despesas compartilhadas atingido.`;
  if (grew((s.sims ?? []).length, (next.sims ?? []).length, LIMITS.sims)) return `Limite de ${LIMITS.sims} simulações salvas atingido.`;
  if (['expense', 'income'].some(k => grew(s.cats[k].length, next.cats[k].length, LIMITS.categoriesPerKind))) return `Limite de ${LIMITS.categoriesPerKind} categorias atingido.`;
  return null;
}

// ------------------------------------------------------------------ cartões e faturas
/**
 * Recorrências previstas: as próximas ocorrências de cada recorrência ativa nos meses que ainda não chegaram.
 * Não são gravadas; o lançamento real continua sendo criado quando o mês chega (Finance.generateRecurring).
 * Mesmas regras do app Android (core/Projection.kt) e do Linux. Detalhes em RECORRENCIAS.md.
 */
export const PROJECTED_PREFIX = 'prev:';
export const isProjected = t => typeof t.id === 'string' && t.id.startsWith(PROJECTED_PREFIX);
export const Projection = {
  /** ocorrências com data entre from e to (inclusive), só depois do mês de hoje e do último mês gerado; ordenadas por data */
  between(s, from, to, today) {
    if (!from || !to || to < from) return [];
    const out = [], cur = ymOf(today);
    for (const r of s.recurring) {
      if (!r.active) continue;
      let m = Math.max(cur + 1, ymOf(from));
      if (r.last != null && r.last + 1 > m) m = r.last + 1;
      if (r.start && ymOf(r.start) > m) m = ymOf(r.start);
      for (; m <= ymOf(to); m++) {
        const date = ymDay(m, r.day);
        if (date < from || date > to || (r.start && date < r.start)) continue;
        out.push(tx({ id: `${PROJECTED_PREFIX}${r.id}:${ymStr(m)}`, kind: r.kind, value: r.value, date, desc: r.desc, category: r.category, paid: !!r.cardId, accountId: r.accountId, cardId: r.cardId, recurringId: r.id }));
      }
    }
    return out.sort((a, b) => a.date < b.date ? -1 : a.date > b.date ? 1 : a.id < b.id ? -1 : a.id > b.id ? 1 : 0);
  },
};

export const Finance = {
  /** mês da fatura de uma compra: após o fechamento vai para a seguinte */
  invoiceYm(c, date) { const ym = ymOf(date); return dom(date) > Math.min(c.close, ymLen(ym)) ? ym + 1 : ym; },
  /** vencimento: mesmo mês se vence depois do fechamento, senão no mês seguinte */
  /** fatura em que a compra entra: a escolhida à mão (t.invoice) ou a da data (FATURA-DA-COMPRA.md) */
  txInvoiceYm: (c, t) => t.invoice ?? Finance.invoiceYm(c, t.date),
  invoiceDue: (c, ym) => ymDay(c.due > c.close ? ym : ym + 1, c.due),
  invoiceClose: (c, ym) => ymDay(ym, c.close),

  /**
   * Limite usado inclui parcelas futuras. Um pagamento com fatura escolhida (t.invoice, ADIANTAR-FATURA.md) abate
   * primeiro dela; o que passar do total dela e os pagamentos sem fatura escolhida abatem da mais antiga em aberto.
   */
  cardStatus(s, c, today) {
    const purchases = s.txs.filter(t => t.cardId === c.id && t.kind === 'expense');
    const payments = s.txs.filter(t => t.cardPayment === c.id && t.paid), paid = sumOf(payments), chosen = new Map();
    for (const p of payments) if (p.invoice != null) chosen.set(p.invoice, (chosen.get(p.invoice) || 0) + p.value);
    const by = new Map();
    for (const p of purchases) { const k = Finance.txInvoiceYm(c, p); by.set(k, (by.get(k) || 0) + p.value); }
    // estorno maior que as compras da fatura: o crédito que sobra passa para a fatura seguinte, como no banco
    let carry = 0;
    const totals = [...by.keys()].sort((a, b) => a - b).map(ym => {
      const sum = by.get(ym) + carry, total = Math.max(0, sum); carry = Math.min(0, sum);
      return { ym, total, own: Math.min(chosen.get(ym) || 0, total) };
    });
    let left = paid - totals.reduce((n, i) => n + i.own, 0);
    const invoices = totals.map(({ ym, total, own }) => {
      const extra = Math.min(left, total - own), pay = own + extra; left -= extra;
      const close = Finance.invoiceClose(c, ym);
      return { ym, total, paid: pay, open: total - pay, close, due: Finance.invoiceDue(c, ym), closed: today > close };
    });
    const spent = sumOf(purchases), used = Math.max(0, spent - paid);
    const current = invoices.find(i => i.open > 0 && i.closed) || invoices.find(i => i.open > 0 && !i.closed) || null;
    return { used, available: Math.max(0, c.limit - used), credit: Math.max(0, paid - spent), invoices, current };
  },

  /** como o cartão e a fatura [ym] ficam depois de pagar [value] dela: o que a folha mostra antes de confirmar */
  payPreview(s, c, ym, value, today) {
    const pay = { id: '', kind: 'expense', value, date: today, paid: true, accountId: '', cardId: '', cardPayment: c.id, invoice: ym };
    const st = Finance.cardStatus({ ...s, txs: [...s.txs, pay] }, c, today);
    return { available: st.available, open: st.invoices.find(i => i.ym === ym)?.open ?? 0 };
  },
  /** data do pagamento, quando um só pagamento escolhido para a fatura [inv] é tudo o que foi pago dela */
  paidOn(s, c, inv) {
    const l = s.txs.filter(t => t.cardPayment === c.id && t.paid && t.invoice === inv.ym);
    return l.length === 1 && l[0].value === inv.paid ? l[0].date : null;
  },

  // ---- saldos
  accountBalance: (s, a) => a.initial + s.txs.filter(t => t.accountId === a.id && !isCard(t) && t.paid)
    .reduce((n, t) => t.kind === 'income' ? n + t.value : n - t.value, 0),
  /**
   * O que o Início enxerga (SALDO-ISOLADO.md): sem as contas isoladas (inTotal: false) e sem os lançamentos e as
   * recorrências fora do cartão delas. Pagamentos de fatura feitos por elas ficam, para a fatura não parecer em
   * aberto, e as reservas para meta também, para o mês não parecer por guardar. Uma meta que sai de uma conta isolada
   * não desconta do Previsto: o dinheiro dela não está no Saldo atual. Sem conta isolada, devolve o próprio estado.
   */
  homeView(s) {
    const out = new Set(s.accounts.filter(isIsolated).map(a => a.id));
    if (!out.size) return s;
    return { ...s, accounts: s.accounts.filter(a => !out.has(a.id)),
      txs: s.txs.filter(t => isCard(t) || !out.has(t.accountId) || ((!!t.cardPayment || isGoal(t)) && t.paid)),
      goals: s.goals.filter(g => g.outside || !out.has(GoalMonths.account(s, g).id)),
      recurring: s.recurring.filter(r => !!r.cardId || !out.has(r.accountId)) };
  },
  /** soma do saldo das contas que ficam fora do Saldo atual */
  isolatedBalance: s => s.accounts.filter(isIsolated).reduce((n, a) => n + Finance.accountBalance(s, a), 0),
  currentBalance: s => s.accounts.reduce((n, a) => n + Finance.accountBalance(s, a), 0),
  /** saldo previsto em [until]: pendências das contas + faturas em aberto que vencem até lá */
  futureBalance(s, until, today) {
    let c = Finance.currentBalance(s);
    for (const t of s.txs) { if (isCard(t) || t.paid || t.date > until) continue; c += t.kind === 'income' ? t.value : -t.value; }
    for (const cd of s.cards) for (const inv of Finance.cardStatus(s, cd, today).invoices) if (inv.open > 0 && inv.due <= until) c -= inv.open;
    // recorrências previstas até until (só nos meses que ainda não chegaram; fora do cartão)
    for (const t of Projection.between(s, today, until, today)) if (!isCard(t)) c += t.kind === 'income' ? t.value : -t.value;
    return c;
  },
  /**
   * Saldo das contas ao fim do dia [until], só com o realizado: saldo inicial das contas + lançamentos pagos
   * fora do cartão até essa data (mesma regra de accountBalance, olhando só até [until]). É o saldo "acumulado"
   * da opção "Acumular saldo entre os meses".
   */
  balanceAt(s, until) {
    const ids = new Set(s.accounts.map(a => a.id));
    let c = s.accounts.reduce((n, a) => n + a.initial, 0);
    for (const t of s.txs) {
      if (isCard(t) || !t.paid || !ids.has(t.accountId) || t.date > until) continue;
      c += t.kind === 'income' ? t.value : -t.value;
    }
    return c;
  },
  /**
   * Saldo previsto ao fim do dia [until], acumulado desde o saldo inicial: balanceAt + pendências fora do cartão
   * até lá − faturas em aberto que vencem até lá + recorrências previstas (só com [withProjection]).
   * De hoje em diante coincide com futureBalance.
   */
  forecastAt(s, until, today, withProjection = true) {
    let c = Finance.balanceAt(s, until);
    for (const t of s.txs) { if (isCard(t) || t.paid || t.date > until) continue; c += t.kind === 'income' ? t.value : -t.value; }
    for (const cd of s.cards) for (const inv of Finance.cardStatus(s, cd, today).invoices) if (inv.open > 0 && inv.due <= until) c -= inv.open;
    if (withProjection) for (const t of Projection.between(s, today, until, today)) if (!isCard(t)) c += t.kind === 'income' ? t.value : -t.value;
    return c;
  },

  // ---- recorrências
  /** Gera os lançamentos até o mês de [today], recuperando até 24 meses. Nunca antes do início. Devolve [estado, n]. */
  generateRecurring(s, today) {
    const cur = ymOf(today), add = [];
    let changed = false;
    const recs = s.recurring.map(r => {
      if (!r.active) return r;
      const startYm = r.start ? ymOf(r.start) : r.last != null ? r.last + 1 : cur;
      let m = r.last != null && r.last + 1 > startYm ? r.last + 1 : startYm;
      let last = r.last, guard = 0;
      while (m <= cur && guard < 24) {
        const date = ymDay(m, r.day);
        last = m;
        if (!r.start || date >= r.start)
          add.push(tx({ id: newId(), kind: r.kind, value: r.value, date, desc: r.desc, category: r.category, paid: !!r.cardId, accountId: r.accountId, cardId: r.cardId, recurringId: r.id }));
        m++; guard++;
      }
      if (last === r.last) return r;
      changed = true;
      return { ...r, last };
    });
    if (!add.length && !changed) return [s, 0];
    const next = { ...s, txs: [...s.txs, ...add], recurring: recs };
    return hasSafeMoneyTotals(next) && !growthError(s, next) ? [next, add.length] : [s, 0];
  },

  /** divide [total] em [n] parcelas; a diferença de centavos fica na primeira */
  splitInstallments(total, n) { const base = Math.trunc(total / n), rest = total - base * n; return Array.from({ length: n }, (_, i) => base + (i === 0 ? rest : 0)); },

  // ---- metas
  /**
   * Quanto falta, o que o prazo pede por mês e quando a meta termina. O que já foi guardado neste mês conta: com o mês
   * resolvido (guardado ou pulado), a conta do fim começa no mês que vem (METAS.md).
   */
  goalPlan(s, g, today) {
    const now = g.monthly > 0 ? GoalMonths.want(s, g, today) : 0, cur = ymOf(today);
    const remaining = Math.max(0, g.target - g.saved);
    if (remaining === 0) return { remaining: 0, done: true, needed: null, eta: null, late: false, pastDue: false };
    let needed = null, pastDue = false;
    if (g.deadline) {
      if (g.deadline < today) pastDue = true;
      else { const months = Math.max(1, ymOf(g.deadline) - cur + (g.monthly > 0 && now <= 0 ? 0 : 1)); needed = Math.floor((remaining + months - 1) / months); }
    }
    let eta = null, late = false;
    if (g.monthly > 0) {
      const rest = Math.max(0, remaining - Math.max(0, now));
      eta = cur + Math.min(1200, Math.floor((rest + g.monthly - 1) / g.monthly));
      if (g.deadline && eta > ymOf(g.deadline)) late = true;
    }
    return { remaining, done: false, needed, eta, late, pastDue };
  },

  // ---- resumos
  flow(list) { const r = list.filter(t => isFlow(t) && t.paid); return { income: sumOf(r.filter(t => t.kind === 'income')), expense: sumOf(r.filter(t => t.kind === 'expense')) }; },
  monthFlow: (s, ym) => Finance.flow(s.txs.filter(t => ymOf(t.date) === ym)),
  /** reservas para metas: quanto saiu das contas para metas (saved) e quanto voltou delas (withdrawn); net = saved − withdrawn */
  goalMoves(list) {
    const r = list.filter(t => isGoal(t) && t.paid);
    const saved = sumOf(r.filter(t => t.kind === 'expense')), withdrawn = sumOf(r.filter(t => t.kind === 'income'));
    return { saved, withdrawn, net: saved - withdrawn };
  },
  /** despesas do mês por categoria, incluindo pendentes (para limites) */
  budgetUsage(s, ym) {
    const m = new Map();
    for (const t of s.txs) if (t.kind === 'expense' && isFlow(t) && ymOf(t.date) === ym) m.set(t.category, (m.get(t.category) || 0) + t.value);
    return m;
  },
  /** despesas realizadas por categoria no período, decrescente */
  categoryTotals(s, from, to) {
    const m = new Map();
    for (const t of s.txs) if (t.kind === 'expense' && t.paid && isFlow(t) && (!from || t.date >= from) && (!to || t.date <= to)) m.set(t.category, (m.get(t.category) || 0) + t.value);
    // estorno sem compra da mesma categoria no período não vira gasto negativo
    return [...m.entries()].filter(e => e[1] > 0).sort((a, b) => b[1] - a[1]);
  },
  lastMonths: (s, today, n = 6) => Array.from({ length: n }, (_, i) => { const ym = ymOf(today) - (n - 1 - i); return [ym, Finance.monthFlow(s, ym)]; }),

  // ---- lembretes
  reminders(s, today, days = 2) {
    const limit = addDays(today, days), out = [];
    for (const t of s.txs) {
      if (t.paid || isCard(t) || t.date > limit) continue;
      let type;
      if (t.kind === 'income') { if (t.date > today) continue; type = 'INCOME_DUE'; }
      else type = t.date < today ? 'BILL_OVERDUE' : 'BILL_DUE';
      out.push({ type, title: t.desc, amount: t.value, date: t.date, refId: t.id });
    }
    for (const c of s.cards) for (const inv of Finance.cardStatus(s, c, today).invoices)
      if (inv.open > 0 && inv.due <= limit && inv.closed) out.push({ type: 'INVOICE_DUE', title: `Fatura ${c.name}`, amount: inv.open, date: inv.due, refId: c.id });
    return out.sort((a, b) => a.date < b.date ? -1 : a.date > b.date ? 1 : 0);
  },
  /** Próximos compromissos da tela inicial: contas pendentes e faturas abertas, em ordem de vencimento. */
  upcomingDues(s, today, limit = 3) {
    if (limit <= 0) return [];
    const bills = s.txs.filter(t => !t.paid && !isCard(t) && t.kind === 'expense')
      .map(t => ({ type: t.date < today ? 'BILL_OVERDUE' : 'BILL_DUE', title: t.desc, amount: t.value, date: t.date, refId: t.id }));
    const invs = s.cards.flatMap(c => Finance.cardStatus(s, c, today).invoices.filter(i => i.open > 0).map(i => ({ type: 'INVOICE_DUE', title: `Fatura ${c.name}`, amount: i.open, date: i.due, refId: c.id })));
    // ordem estável (como o sortedBy do Android): empate de data mantém contas antes de faturas
    return [...bills, ...invs].map((r, i) => [r, i]).sort((a, b) => a[0].date < b[0].date ? -1 : a[0].date > b[0].date ? 1 : a[1] - b[1]).slice(0, limit).map(x => x[0]);
  },
  nextDue: (s, today) => Finance.upcomingDues(s, today, 1)[0] ?? null,
};

// ------------------------------------------------------------------ metas mês a mês
/** quantos meses marcados (ou resolvidos) um backup pode trazer por meta */
const MARKS_MAX = 600;
const withClosed = (g, ym, on) => { const rest = (g.closed ?? []).filter(m => m !== ym); return on ? [...rest, ym].sort((a, b) => a - b) : rest; };
const withMark = (g, ym, v) => { const m = { ...(g.marks ?? {}) }; if (v > 0) m[ym] = v; else delete m[ym]; return m; };

/**
 * Metas mês a mês (METAS.md; tradução de core/GoalMonths.kt do Android). Marcar um mês guarda de verdade: o valor sai
 * da conta da meta e vai para ela, como uma reserva comum. Numa meta "por fora" (g.outside: cofrinho, outro banco),
 * só o valor guardado muda. Os meses são números (ym):
 *   g.account conta de onde sai o dinheiro ('' = a do último depósito ou a primeira)
 *   g.marks   { [ym]: centavos } guardado sem sair de uma conta
 *   g.closed  [ym] meses resolvidos com menos do que o combinado, ou pulados
 * A lista de meses da tela e o que sobra na conta ficam em goalmonths.js.
 */
export const GoalMonths = {
  mark: (g, ym) => g.marks?.[ym] ?? 0,
  isClosed: (g, ym) => (g.closed ?? []).includes(ym),
  /** guardado na meta no mês: o que saiu das contas (menos o que voltou) mais o que foi guardado por fora */
  saved(s, g, ym) {
    let n = GoalMonths.mark(g, ym);
    for (const t of s.txs) if (t.goalId === g.id && t.paid && ymOf(t.date) === ym) n += t.kind === 'expense' ? t.value : -t.value;
    return n;
  },
  /** quanto falta guardar neste mês (0 = já guardou, pulou, não tem valor por mês ou a meta terminou) */
  want(s, g, today) {
    const left = Math.max(0, g.target - g.saved), cur = ymOf(today);
    if (!(g.monthly > 0) || !left || GoalMonths.isClosed(g, cur)) return 0;
    return Math.min(Math.max(0, g.monthly - GoalMonths.saved(s, g, cur)), left);
  },
  /** conta de onde sai o dinheiro: a escolhida na meta; sem escolha, a do último depósito; senão, a primeira */
  account(s, g) {
    const own = g.account && account(s, g.account);
    if (own) return own;
    let last = null;
    for (const t of s.txs) if (t.goalId === g.id && t.kind === 'expense' && (!last || t.date > last.date)) last = t;
    return (last && account(s, last.accountId)) || s.accounts[0];
  },
  /**
   * Guarda [value] no mês [ym]. [close] = o mês fica resolvido mesmo com menos do que o combinado (o que faltou vai para
   * o fim da meta). Mês passado leva a data do último dia dele; mês que ainda não chegou é recusado.
   */
  save(s, id, ym, value, today, close = false) {
    const g = s.goals.find(x => x.id === id), cur = ymOf(today);
    if (!g) return err('Meta não encontrada.', 'Meta');
    if (ym > cur) return err('Dá para guardar neste mês ou em um que já passou.', 'Mês que ainda não chegou');
    const v = Math.min(value, g.target - g.saved);
    if (!(v > 0)) return err('Não há valor para guardar neste mês.', 'Meta');
    const next = { ...g, saved: g.saved + v, closed: withClosed(g, ym, close) };
    if (g.outside) next.marks = withMark(g, ym, GoalMonths.mark(g, ym) + v);
    const goals = s.goals.map(x => x.id === id ? next : x);
    if (g.outside) return ok({ ...s, goals });
    return okGrow(s, { ...s, goals, txs: [...s.txs, goalTx(g.name, id, v, GoalMonths.account(s, g).id, ym === cur ? today : ymLast(ym))] });
  },
  /** pular o mês: nada é guardado, e ele deixa de contar no previsto e no "falta guardar" */
  skip: (s, id, ym) => ({ ...s, goals: s.goals.map(g => g.id === id ? { ...g, closed: withClosed(g, ym, true) } : g) }),
  /** desmarca o mês: o que foi guardado nele sai da meta e volta para a conta (o lançamento some) */
  undo(s, id, ym) {
    const g = s.goals.find(x => x.id === id);
    if (!g) return err('Meta não encontrada.', 'Meta');
    const txs = s.txs.filter(t => t.goalId === id && ymOf(t.date) === ym);
    if (txs.some(t => t.kind === 'income')) return err('Você guardou e retirou dinheiro neste mês. Para acertar, abra Editar meta ou exclua o lançamento em Lançamentos.', 'Este mês tem retirada');
    const v = sumOf(txs) + GoalMonths.mark(g, ym);
    if (v > g.saved) return err('Parte desse dinheiro já foi retirada da meta.', 'Não dá para desmarcar');
    const ids = new Set(txs.map(t => t.id));
    return ok({ ...s, txs: s.txs.filter(t => !ids.has(t.id)),
      goals: s.goals.map(x => x.id === id ? { ...x, saved: x.saved - v, closed: withClosed(x, ym, false), marks: withMark(x, ym, 0) } : x) });
  },
};

// ------------------------------------------------------------------ CSV
export const Csv = {
  cell(v) { let s = v == null ? '' : String(v); if (s && '=+-@\t\r'.includes(s[0])) s = "'" + s; return '"' + s.replace(/"/g, '""') + '"'; },
  build(s) {
    const head = ['data', 'tipo', 'categoria', 'descricao', 'valor', 'situacao', 'conta', 'cartao', 'anotacoes'];
    const rows = [...s.txs].sort((a, b) => a.date < b.date ? -1 : a.date > b.date ? 1 : 0).map(t => [
      Csv.cell(t.date), Csv.cell(isRefund(t) ? 'estorno no cartão' : isGoal(t) ? (t.kind === 'expense' ? 'reserva para meta' : 'retirada de meta') : isTransfer(t) ? (t.kind === 'expense' ? 'transferência enviada' : 'transferência recebida') : t.kind === 'income' ? 'receita' : 'despesa'), Csv.cell(t.category), Csv.cell(t.desc),
      Csv.cell(Money.input(t.value)), Csv.cell(t.paid ? 'realizado' : 'pendente'),
      Csv.cell(isCard(t) ? '' : account(s, t.accountId)?.name ?? ''), Csv.cell(card(s, t.cardId || t.cardPayment)?.name ?? ''),
      Csv.cell(t.note ?? ''),
    ].join(';'));
    return '\uFEFF' + head.join(';') + '\r\n' + rows.join('\r\n');
  },
};

// ------------------------------------------------------------------ operações (validações e mensagens)
const err = (message, title = 'Revise os dados') => ({ ok: false, title, message });
const ok = state => hasSafeMoneyTotals(state) ? { ok: true, state }
  : err('O total dos valores excede o limite seguro. Reduza algum valor antes de salvar.', 'Limite financeiro excedido');
/** Como [ok], conferindo também se a alteração cria itens além de [LIMITS]. */
const okGrow = (before, next) => { const e = growthError(before, next); return e ? err(`${e} Exclua itens antigos antes de criar novos.`, 'Limite atingido') : ok(next); };

/** Data efetiva se realizado; data prevista se pendente (igual ao app Android). Devolve [data, dataPrevista]. */
function transactionDates(old, requested, paid, isC, today) {
  if (isC) return [requested, null];
  if (!paid) return [old?.paid ? (old.scheduledDate ?? requested) : requested, null];
  if (old) {
    if (!old.paid) return [today, old.date !== today ? old.date : null];
    return [requested, old.scheduledDate ?? null];
  }
  if (requested > today) return [today, requested];
  return [requested, null];
}
const blank = s => !s || !String(s).trim();
const clean = (s, max) => [...String(s ?? '').trim()].slice(0, max).join('');
const sameName = (a, b) => a.toLowerCase() === b.toLowerCase();
const intOf = s => { const t = String(s ?? '').trim(); return /^[+-]?\d{1,9}$/.test(t) ? parseInt(t, 10) : null; };
const catsOf = (s, k) => s.cats[k];
const withCats = (s, k, list) => ({ ...s, cats: { ...s.cats, [k]: list } });

/** Lançamento de reserva: [moved] > 0 sai da conta para a meta; < 0 volta da meta para a conta. Sempre realizado. */
function goalTx(goalName, goalId, moved, accountId, date, prefix = null) {
  const label = prefix ?? (moved > 0 ? 'Meta' : 'Retirada da meta');
  return tx({ id: newId(), kind: moved > 0 ? 'expense' : 'income', value: Math.abs(moved), date,
    desc: [...`${label} › ${goalName}`].slice(0, 200).join(''), category: GOAL_CAT, paid: true, accountId, goalId });
}

/** Mesma normalização de Text.fold (assist.js): sem acento, minúsculas, só letras e números. */
export const foldName = s => String(s ?? '').normalize('NFD').replace(/\p{Mn}+/gu, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
/** Categoria única das dívidas e os nomes que a migração junta nela (usados por debts.js e por Ops.reservedCategoryName). */
export const DEBT_CATEGORY = 'Dívidas';
export const DEBT_NAMES = new Set(['dividas', 'divida', 'emprestimo', 'emprestimos', 'financiamento', 'financiamentos']);
/** Formas de pagamento que eram categorias de despesa (usados por txform.js e por Ops.reservedCategoryName). */
export const PAYMENT_LIKE_NAMES = new Set(['cartao de credito', 'cartao', 'limite especial', 'cheque especial']);

/**
 * Recursos opcionais (mesmos ids do app Android 1.16, core/Features.kt): o usuário oculta o que não usa em
 * Ajustes › Recursos do app. Ocultar só tira da tela os pontos de entrada; nada é apagado e nenhum cálculo muda.
 */
export const FEATURES = [
  { id: 'metas', title: 'Metas', desc: 'Guardar dinheiro para um objetivo', group: 'Planejamento' },
  { id: 'limites', title: 'Limites por categoria', desc: 'Avisos quando um gasto passa do limite', group: 'Planejamento' },
  { id: 'recorrencias', title: 'Recorrências', desc: 'Contas e receitas que se repetem todo mês', group: 'Planejamento' },
  { id: 'dividas', title: 'Dívidas', desc: 'Empréstimos e financiamentos em Meu dinheiro', group: 'Planejamento' },
  { id: 'cartoes', title: 'Cartões de crédito', desc: 'Cartões, faturas, limite e estorno', group: 'Cartões e contas' },
  { id: 'compartilhadas', title: 'Despesas compartilhadas', desc: 'Dividir uma conta e ver quem já pagou', group: 'Cartões e contas' },
  { id: 'assistente', title: 'Assistente', desc: 'Resumo do mês e dicas no Início', group: 'Extras' },
  { id: 'calendario', title: 'Calendário', desc: 'Ver os lançamentos por dia', group: 'Extras' },
  { id: 'simulador', title: 'Simulador "E se...?"', desc: 'Testar uma compra antes de fazer', group: 'Extras' },
  { id: 'rede', title: 'Acesso pela rede', desc: 'Usar o Finan+ no navegador de outro aparelho', group: 'Extras' },
];
const FEATURE_IDS = new Set(FEATURES.map(f => f.id));
export const Features = {
  groups: ['Planejamento', 'Cartões e contas', 'Extras'],
  byId: id => FEATURES.find(f => f.id === id),
  visible: (s, id) => !(s.hiddenFeatures ?? []).includes(id),
  hidden: s => FEATURES.filter(f => (s.hiddenFeatures ?? []).includes(f.id)),
  /** só ids conhecidos, sem repetição, na ordem da lista */
  sanitize: ids => FEATURES.map(f => f.id).filter(id => (ids ?? []).includes(id) && FEATURE_IDS.has(id)),
  set: (s, id, visible) => ({ ...s, hiddenFeatures: Features.sanitize(visible ? (s.hiddenFeatures ?? []).filter(x => x !== id) : [...(s.hiddenFeatures ?? []), id]) }),
  /** aviso ao ocultar um recurso que tem dados (mesmas regras do Android); null = nada a avisar */
  hideWarning(s, id, today) {
    switch (id) {
      case 'cartoes': {
        const open = s.cards.reduce((n, c) => n + Finance.cardStatus(s, c, today).invoices.filter(i => i.open > 0).length, 0);
        if (open > 0) return `${open === 1 ? 'Você tem 1 fatura em aberto. Ela continua' : `Você tem ${open} faturas em aberto. Elas continuam`} no "Falta pagar", no saldo previsto e nos próximos vencimentos.`;
        return s.cards.length ? 'Seus cartões e as compras feitas neles continuam guardados e entram nos relatórios.' : null;
      }
      case 'metas': return s.goals.length ? 'Suas metas continuam guardadas, e o dinheiro reservado nelas continua fora do saldo das contas.' : null;
      case 'recorrencias': return s.recurring.length ? 'As recorrências cadastradas continuam sendo lançadas todo mês. Para parar uma, exclua em Recorrências antes de ocultar.' : null;
      case 'limites': return s.limits.size ? 'Os limites cadastrados ficam guardados, mas os avisos de limite deixam de aparecer.' : null;
      case 'compartilhadas': return (s.shared ?? []).length ? 'Suas despesas compartilhadas continuam guardadas; só saem da tela.' : null;
      default: return null;
    }
  },
};

export const Ops = {
  /** d: {kind, desc, value, category, date, paid, accountId, cardId, reps, repsMode:'TOTAL'|'EACH', recurring, refund}
   *  refund = estorno no cartão (ESTORNOS.md): só despesa no cartão, sem parcelas nem repetição; gravado com valor negativo */
  /** Novos lançamentos só vêm como realizados por padrão quando a data é hoje. */
  defaultPaid: (date, today) => date === today,

  saveTx(s, editId, d, today = todayStr()) {
    const value = Money.parse(d.value);
    const isC = d.kind === 'expense' && !!d.cardId;
    if (value == null || value <= 0) return err('Informe um valor maior que zero. Ex.: 59,90', 'Valor inválido');
    if (!validDate(d.date)) return err('Informe uma data válida.', 'Data inválida');
    if (isC && !card(s, d.cardId)) return err('Cadastre um cartão em Meu dinheiro antes de lançar no cartão.', 'Sem cartão');
    if (d.refund && !isC) return err('O estorno é um valor devolvido na fatura: escolha o cartão em "Pagar com".', 'Estorno no cartão');
    if (d.refund && ((d.reps || 1) > 1 || d.recurring)) return err('Estorno não tem parcelas nem repetição. Lance cada estorno no dia em que ele apareceu na fatura.', 'Estorno no cartão');
    // estorno: valor negativo na fatura (abate as compras do cartão e o gasto da categoria)
    const signed = d.refund ? -value : value;
    const accountId = account(s, d.accountId) ? d.accountId : s.accounts[0].id;
    const category = blank(d.category) ? catsOf(s, d.kind)[0] : d.category;
    // descrição é opcional: em branco, a categoria serve de rótulo na lista
    const desc = clean(d.desc, 200) || category;
    const cardId = isC ? d.cardId : '';
    const paid = isC || !!d.paid;
    // anotações: quem não manda o campo (ex.: leitura de boleto) não apaga a anotação de um lançamento editado
    const note = d.note === undefined ? null : cleanNote(d.note);
    if (editId != null) {
      const t = s.txs.find(x => x.id === editId);
      if (!t) return err('Lançamento não encontrado.');
      if (isGoal(t)) return err('Este lançamento é de uma meta. Para mudar o valor, guarde ou retire pela meta; ou exclua o lançamento.', 'Lançamento de meta');
      if (isTransfer(t)) return err('Este lançamento é uma transferência entre contas. Edite pela própria transferência.', 'Transferência');
      let upd;
      if (t.cardPayment) upd = { ...t, desc, value, category, date: d.date, accountId, paid: true,
        invoice: d.invoiceSet ? d.invoice ?? null : t.invoice ?? null }; // fatura paga (ADIANTAR-FATURA.md)
      else {
        const [date, scheduledDate] = transactionDates(t, d.date, paid, isC, today);
        // fatura (FATURA-DA-COMPRA.md): a escolhida agora; sem escolha, a que já tinha (no mesmo cartão)
        const cc = isC ? card(s, cardId) : null;
        let invoice = null;
        if (cc) {
          const want = d.invoiceSet ? (d.invoice ?? null) : t.cardId === cardId ? t.invoice ?? null : null;
          invoice = want != null && want !== Finance.invoiceYm(cc, date) ? want : null;
        }
        upd = { ...t, kind: d.kind, desc, value: signed, category, date, paid, accountId, cardId, scheduledDate, invoice };
      }
      if (note != null) upd.note = note;
      // parcela movida de fatura pela tela do lançamento: as parcelas seguintes da compra vão junto
      let shift = 0;
      if (d.invoiceSet && t.cardId && upd.cardId === t.cardId && t.groupId) {
        const c = card(s, t.cardId);
        if (c) shift = (Finance.txInvoiceYm(c, upd) - Finance.invoiceYm(c, upd.date)) - (Finance.txInvoiceYm(c, t) - Finance.invoiceYm(c, t.date));
      }
      const later = new Set(shift ? Ops.laterInGroup(s, t).map(x => x.id) : []);
      return ok({ ...s, txs: s.txs.map(x => x.id === editId ? upd : later.has(x.id) ? Ops.shiftInvoice(s, x, shift) : x) });
    }
    const n = Math.min(60, Math.max(1, d.reps || 1));
    if (n > 1 && d.recurring) return err('Escolha parcelas ou repetição mensal, não os dois.', 'Revise o lançamento');
    const [entryDate, scheduledDate] = transactionDates(null, d.date, paid, isC, today);
    // fatura escolhida (FATURA-DA-COMPRA.md): quantos meses depois (ou antes) da automática
    const cc = isC ? card(s, cardId) : null;
    const invShift = cc && d.invoiceSet && d.invoice != null ? d.invoice - Finance.invoiceYm(cc, entryDate) : 0;
    const invoiceFor = day => cc && invShift ? Finance.invoiceYm(cc, day) + invShift : null;
    const base = tx({ id: newId(), kind: d.kind, value: signed, date: entryDate, desc, category, paid, accountId, cardId, scheduledDate, note: note ?? '', invoice: invoiceFor(entryDate) });
    let added;
    if (n > 1) {
      const values = d.repsMode === 'EACH' ? Array(n).fill(value) : Finance.splitInstallments(value, n);
      if (values.some(v => v <= 0)) return err('O valor é pequeno demais para tantas parcelas.', 'Valor inválido');
      const group = newId();
      added = values.map((v, i) => {
        const instPaid = isC || (i === 0 && !!d.paid);
        const day = i === 0 ? entryDate : plusMonths(d.date, i);
        return { ...base, id: newId(), value: v, date: day, paid: instPaid, invoice: invoiceFor(day),
          scheduledDate: i === 0 && instPaid ? scheduledDate : null,
          desc: Ops.parcelDesc(desc, i + 1, n), groupId: group, parcelN: i + 1, parcelTotal: n };
      });
    } else added = [base];
    let rec = s.recurring;
    // a recorrência guarda até 120 caracteres (o limite lido de volta do arquivo); sem cortar aqui, o fim se perdia na próxima abertura
    if (d.recurring) rec = [...rec, { id: newId(), kind: d.kind, desc: [...desc].slice(0, Ops.REC_DESC_MAX).join('').trimEnd(), value, category, accountId, cardId, day: dom(d.date), active: true, start: d.date, last: ymOf(d.date) }];
    return okGrow(s, { ...s, txs: [...s.txs, ...added], recurring: rec });
  },
  TX_DESC_MAX: 200,
  REC_DESC_MAX: 120,
  /** "Notebook (3/10)": corta a descrição antes do sufixo para o total caber em TX_DESC_MAX */
  parcelDesc(desc, n, total) { const suffix = ` (${n}/${total})`; return [...desc].slice(0, Ops.TX_DESC_MAX - suffix.length).join('').trimEnd() + suffix; },
  /** parcelas seguintes da mesma compra no mesmo cartão (pelo número da parcela; sem número, pela data) */
  laterInGroup: (s, t) => !t.groupId ? [] : s.txs.filter(x => x.id !== t.id && x.groupId === t.groupId && x.cardId === t.cardId &&
    (t.parcelN > 0 && x.parcelN > 0 ? x.parcelN > t.parcelN : x.date > t.date)),
  /** a compra vai [months] faturas para frente (ou para trás); volta a automática quando coincide */
  shiftInvoice(s, t, months) {
    const c = card(s, t.cardId);
    if (!c) return t;
    const target = Finance.txInvoiceYm(c, t) + months;
    return { ...t, invoice: target !== Finance.invoiceYm(c, t.date) ? target : null };
  },
  /** Mover uma compra do cartão para a fatura anterior (−1) ou a seguinte (+1); as parcelas seguintes vão junto.
   *  A data da compra não muda: só a fatura em que ela entra (FATURA-DA-COMPRA.md). */
  moveInvoice(s, id, months) {
    const t = s.txs.find(x => x.id === id);
    if (!t) return err('Lançamento não encontrado.');
    if (!t.cardId || t.kind !== 'expense') return err('Só compras no cartão têm fatura.', 'Mover de fatura');
    if (!card(s, t.cardId)) return err('O cartão desta compra não existe mais.', 'Mover de fatura');
    if (!Number.isInteger(months) || months === 0 || Math.abs(months) > 24) return err('Escolha a fatura anterior ou a seguinte.', 'Mover de fatura');
    const ids = new Set([t.id, ...Ops.laterInGroup(s, t).map(x => x.id)]);
    return ok({ ...s, txs: s.txs.map(x => ids.has(x.id) ? Ops.shiftInvoice(s, x, months) : x) });
  },
  /** marca no começo da descrição das parcelas antecipadas */
  ANTICIPATED: 'Antecipada · ',
  /** Parcelas de uma compra no cartão que ainda não chegaram à fatura aberta, por data (ANTECIPAR.md). */
  futureParcels(s, id, today = todayStr()) {
    const t = s.txs.find(x => x.id === id), c = t && isCard(t) && card(s, t.cardId);
    if (!c || !t.groupId || t.value <= 0) return [];
    const open = Finance.invoiceYm(c, today);
    return s.txs.filter(x => x.groupId === t.groupId && x.cardId === t.cardId && x.value > 0 && Finance.txInvoiceYm(c, x) > open)
      .sort((a, b) => a.date < b.date ? -1 : a.date > b.date ? 1 : a.parcelN - b.parcelN);
  },
  /**
   * Antecipar as últimas [count] parcelas futuras: como no app do banco, elas vão para a fatura aberta (data de hoje), e o
   * [discount] (opcional) entra como estorno no mesmo cartão e na mesma categoria. O parcelamento acaba antes.
   * [payNow]: o valor (parcelas − desconto) sai hoje da conta [accountId] como pagamento da fatura, e o limite volta na
   * hora. Desligado, ele fica na fatura aberta, como os outros gastos.
   */
  anticipateParcels(s, id, count, discount, today = todayStr(), payNow = false, accountId = '') {
    const future = Ops.futureParcels(s, id, today), T = 'Antecipar parcelas', D = 'Desconto inválido';
    if (!future.length) return err('Esta compra não tem parcelas em faturas futuras para antecipar.', T);
    if (!Number.isInteger(count) || count < 1 || count > future.length) return err(`Escolha de 1 a ${future.length} parcelas.`, T);
    const chosen = future.slice(-count), sum = sumOf(chosen);
    const off = blank(discount) ? 0 : Money.parse(discount);
    if (off == null) return err('Informe o desconto em reais. Ex.: 12,34', D);
    if (off < 0) return err('O desconto não pode ser negativo.', D);
    if (off >= sum) return err(`O desconto precisa ser menor que o valor das parcelas antecipadas (${Money.format(sum)}).`, D);
    const ids = new Set(chosen.map(x => x.id)), first = chosen[0], cut = d => [...d].slice(0, Ops.TX_DESC_MAX).join('').trimEnd();
    // "Antecipada · Notebook (10/10)": o sufixo da parcela continua no fim (o agrupamento das dívidas depende dele)
    const txs = s.txs.map(x => !ids.has(x.id) ? x : { ...x, date: today, scheduledDate: null, invoice: null,
      desc: x.desc.startsWith(Ops.ANTICIPATED) ? x.desc : cut(Ops.ANTICIPATED + x.desc) });
    const name = Ops.parcelBase(first.desc);
    if (off > 0) txs.push(tx({ id: newId(), kind: 'expense', value: -off, date: today, desc: cut(`Desconto da antecipação · ${name}`),
      category: first.category, paid: true, accountId: first.accountId, cardId: first.cardId }));
    if (payNow) {
      const acc = (account(s, accountId) ?? account(s, first.accountId) ?? s.accounts[0]).id;
      txs.push(tx({ id: newId(), kind: 'expense', value: sum - off, date: today, desc: cut(`Antecipação · ${name}`),
        category: CARD_PAYMENT_CAT, paid: true, accountId: acc, cardPayment: first.cardId,
        // paga as parcelas que acabaram de entrar na fatura aberta, e não uma fatura anterior
        invoice: card(s, first.cardId) ? Finance.invoiceYm(card(s, first.cardId), today) : null }));
    }
    return okGrow(s, { ...s, txs });
  },
  /** "Notebook (3/10)" → "Notebook" */
  parcelBase: desc => String(desc ?? '').replace(/\s*\(?\d+\/\d+\)?\s*$/, '').trim() || String(desc ?? ''),
  laterParcels(s, id) {
    const t = s.txs.find(x => x.id === id);
    if (!t || !t.groupId) return [];
    return s.txs.filter(x => x.groupId === t.groupId && x.id !== t.id && x.date >= t.date);
  },
  deleteTx(s, id, withLater) {
    const ids = new Set([id, ...(withLater ? Ops.laterParcels(s, id).map(x => x.id) : [])]);
    // transferência: os dois lados saem juntos (um lado sozinho mexeria no saldo de uma conta só)
    const tr = s.txs.find(x => x.id === id);
    if (tr && isTransfer(tr)) for (const x of s.txs) if (x.transferId === tr.transferId) ids.add(x.id);
    // excluir uma reserva para meta desfaz o valor na meta (guardado volta a diminuir; retirada volta a somar)
    let goals = s.goals;
    for (const t of s.txs) {
      if (!ids.has(t.id) || !isGoal(t)) continue;
      goals = goals.map(g => g.id !== t.goalId ? g : { ...g, saved: Math.max(0, t.kind === 'expense' ? g.saved - t.value : g.saved + t.value), closed: withClosed(g, ymOf(t.date), false) });
    }
    return { ...s, txs: s.txs.filter(x => !ids.has(x.id)), goals };
  },
  /**
   * Cria ou edita ([transferId]) uma transferência: sai de [fromId] e entra em [toId], com o mesmo valor e data,
   * sempre realizada (transferência futura não existe: o saldo mudaria antes da hora). Não é receita nem despesa.
   */
  saveTransfer(s, transferId, fromId, toId, value, date, desc, today = todayStr()) {
    if (s.accounts.length < 2) return err('Cadastre outra conta em Meu dinheiro para transferir entre elas.', 'Uma conta só');
    const v = Money.parse(value);
    if (v == null || v <= 0) return err('Informe um valor maior que zero. Ex.: 250,00', 'Valor inválido');
    if (!validDate(date)) return err('Informe uma data válida.', 'Data inválida');
    if (date > today) return err('A transferência entra no saldo na hora. Lance no dia em que ela acontecer.', 'Data no futuro');
    if (!account(s, fromId) || !account(s, toId)) return err('Escolha a conta de origem e a de destino.', 'Conta não encontrada');
    if (fromId === toId) return err('A conta de origem e a de destino precisam ser diferentes.', 'Mesma conta');
    const text = Transfers.desc(desc);
    if (transferId != null) {
      const l = Transfers.legs(s, transferId);
      if (!l) return err('Transferência não encontrada.');
      const out = { ...l.out, value: v, date, desc: text, accountId: fromId }, into = { ...l.into, value: v, date, desc: text, accountId: toId };
      return ok({ ...s, txs: s.txs.map(x => x.id === out.id ? out : x.id === into.id ? into : x) });
    }
    const tid = newId();
    const leg = (kind, accountId) => tx({ id: newId(), kind, value: v, date, desc: text, category: TRANSFER_CAT, paid: true, accountId, transferId: tid });
    return okGrow(s, { ...s, txs: [...s.txs, leg('expense', fromId), leg('income', toId)] });
  },
  /** Compra no cartão e pagamento de fatura não alternam pago/pendente: desmarcar um pagamento de fatura reabria
   *  a fatura e deixava o pagamento pendente, descontando o mesmo valor duas vezes (igual ao app Android 1.1.1). */
  canTogglePaid: t => !isCard(t) && isFlow(t) && !isProjected(t),
  /** Ao confirmar, a data vira a de hoje e a original fica como prevista; ao voltar a pendente, a prevista é restaurada. */
  togglePaid: (s, id, today = todayStr()) => ({ ...s, txs: s.txs.map(x => {
    if (x.id !== id || !Ops.canTogglePaid(x)) return x;
    if (x.paid) return { ...x, paid: false, date: x.scheduledDate ?? x.date, scheduledDate: null };
    return { ...x, paid: true, scheduledDate: x.date !== today ? x.date : null, date: today };
  }) }),

  /**
   * [move]: quanto guardar (positivo) ou retirar (negativo) agora. Com [fromAccount], o valor sai da conta [accountId]
   * (ou volta para ela) num lançamento de reserva para meta, que não conta como despesa nem receita.
   * Sem [fromAccount], só o valor guardado na meta muda, anotado no mês (g.marks).
   * [outside]: a meta é guardada fora das contas (true) ou sai de [accountId] (false); null = fica como está.
   * Numa meta nova, [move] é o valor para começar.
   */
  saveGoal(s, id, name, target, move, deadline, monthly, fromAccount = false, accountId = '', today = todayStr(), outside = null) {
    const n = clean(name, 60), t = Money.parse(target), m = blank(monthly) ? 0 : Money.parse(monthly);
    if (!n) return err('Informe o nome da meta.');
    if (t == null || t <= 0) return err('Informe um valor de meta maior que zero. Ex.: 1500,50');
    if (m == null || m < 0) return err('Contribuição mensal inválida.');
    const mv = blank(move) ? 0 : Money.parse(move);
    if (mv == null) return err('Valor a guardar inválido.');
    if (deadline && !validDate(deadline)) return err('Informe um prazo válido ou deixe em branco.');
    const keep = outside === false && account(s, accountId) ? accountId : '', cur = ymOf(today);
    if (id == null) {
      if (mv < 0) return err('Valor a guardar inválido.');
      if (mv > t) return err('O valor para começar é maior do que a meta.');
      const g = { id: newId(), name: n, target: t, saved: 0, deadline: deadline || null, monthly: m, account: keep, outside: outside === true, marks: {}, closed: [] };
      const created = { ...s, goals: [...s.goals, g] };
      if (!mv) return okGrow(s, created);
      const o = GoalMonths.save(created, g.id, cur, mv, today);
      return o.ok ? okGrow(s, o.state) : o;
    }
    const old = s.goals.find(g => g.id === id);
    if (!old) return err('Meta não encontrada.');
    const sum = old.saved + mv;
    if (!Number.isSafeInteger(sum)) return err('O valor guardado excede o limite seguro.', 'Limite financeiro excedido');
    const saved = Math.max(0, sum);
    if (saved > MAX_ABS_CENTS) return err('O valor guardado excede o limite seguro.', 'Limite financeiro excedido');
    // o que mudou de fato (uma retirada maior que o guardado para no zero)
    const moved = saved - old.saved;
    // guardado sem sair da conta: fica anotado no mês, para a tela da meta saber que ele foi feito
    const marks = fromAccount || !moved ? old.marks ?? {} : withMark(old, cur, GoalMonths.mark(old, cur) + moved);
    const goals = s.goals.map(g => g.id === id ? { ...g, name: n, target: t, deadline: deadline || null, monthly: m, saved, marks,
      outside: outside ?? !!g.outside, account: outside == null ? g.account ?? '' : keep || g.account || '' } : g);
    if (!fromAccount || moved === 0) return ok({ ...s, goals });
    const acc = account(s, accountId) ? accountId : s.accounts[0].id;
    return okGrow(s, { ...s, goals, txs: [...s.txs, goalTx(n, id, moved, acc, today)] });
  },
  /** Quanto desta meta saiu das contas pelo Finan+ e ainda não voltou (o que volta ao excluir a meta). */
  goalFromAccounts(s, id) {
    const g = s.goals.find(x => x.id === id);
    if (!g) return 0;
    const net = s.txs.filter(t => t.goalId === id).reduce((n, t) => n + (t.kind === 'expense' ? t.value : -t.value), 0);
    return Math.min(Math.max(net, 0), g.saved);
  },
  /** Exclui a meta. O que saiu das contas para ela volta para a conta do último depósito (lançamento
   *  "Meta excluída › nome"); os lançamentos antigos ficam no histórico. */
  deleteGoal(s, id, today = todayStr()) {
    const g = s.goals.find(x => x.id === id);
    if (!g) return s;
    const back = Ops.goalFromAccounts(s, id);
    const rest = { ...s, goals: s.goals.filter(x => x.id !== id) };
    if (back <= 0) return rest;
    // a conta do depósito mais recente (maxByOrNull: no empate de data, o primeiro)
    let last = null;
    for (const t of s.txs) if (t.goalId === id && t.kind === 'expense' && (!last || t.date > last.date)) last = t;
    const acc = last && account(s, last.accountId) ? last.accountId : s.accounts[0].id;
    return { ...rest, txs: [...rest.txs, goalTx(g.name, id, -back, acc, today, 'Meta excluída')] };
  },

  /** Guarda uma simulação do "E se…?" para rever depois. Não muda nenhum número do app. */
  saveSimulation(s, id, name, start, per, months, target, buy, today = todayStr()) {
    if (!(per > 0) || !Number.isInteger(months) || months < 1 || months > 600 || !(target > 0) || !(start >= 0)) return err('Complete a simulação antes de salvar.');
    const sims = s.sims ?? [];
    const sim = { id: id ?? newId(), name: clean(name, 40) || Ops.simulationName(per, buy), start, per, months, target, created: today, buy: !!buy };
    return okGrow(s, { ...s, sims: sims.some(x => x.id === sim.id) ? sims.map(x => x.id === sim.id ? sim : x) : [sim, ...sims] });
  },
  simulationName: (per, buy) => buy ? 'Compra' : `Guardar ${Money.format(per)} por mês`,
  deleteSimulation: (s, id) => ({ ...s, sims: (s.sims ?? []).filter(x => x.id !== id) }),

  /** [inTotal] false = conta isolada: fica fora do Saldo atual e do Previsto do Início (SALDO-ISOLADO.md) */
  saveAccount(s, id, name, initial, inTotal = true) {
    const n = clean(name, 40), ini = blank(initial) ? 0 : Money.parse(initial);
    if (!n) return err('Informe o nome da conta.');
    if (ini == null) return err('Saldo inicial inválido. Ex.: 1.250,00 ou -300');
    if (!inTotal && !s.accounts.some(a => a.id !== id && !isIsolated(a))) return err('Deixe pelo menos uma conta contando no Saldo atual.', 'Saldo atual');
    const extra = inTotal ? {} : { inTotal: false };
    if (id == null) return okGrow(s, { ...s, accounts: [...s.accounts, { id: newId(), name: n, initial: ini, ...extra }] });
    return ok({ ...s, accounts: s.accounts.map(a => { if (a.id !== id) return a; const { inTotal: _, ...rest } = a; return { ...rest, name: n, initial: ini, ...extra }; }) });
  },
  deleteAccount(s, id) {
    if (s.accounts.length <= 1) return err('Mantenha pelo menos uma conta.', 'Conta necessária');
    if (s.txs.some(t => t.accountId === id && !isCard(t))) return err('Mova ou exclua os lançamentos desta conta antes.', 'Conta em uso');
    if (s.recurring.some(r => r.accountId === id && !r.cardId)) return err('Há recorrências usando esta conta. Edite ou exclua essas recorrências antes.', 'Conta em uso');
    const rest = s.accounts.filter(a => a.id !== id), first = rest[0].id;
    return ok({ ...s, accounts: rest, txs: s.txs.map(t => t.accountId === id ? { ...t, accountId: first } : t),
      recurring: s.recurring.map(r => r.accountId === id ? { ...r, accountId: first } : r),
      goals: s.goals.map(g => g.account === id ? { ...g, account: '' } : g) });
  },

  saveCard(s, id, name, limit, close, due) {
    const n = clean(name, 40), lim = blank(limit) ? 0 : Money.parse(limit), c = intOf(close), d = intOf(due);
    if (!n) return err('Informe o nome do cartão.');
    if (lim == null || lim < 0) return err('Limite inválido.');
    if (c == null || d == null || c < 1 || c > 31 || d < 1 || d > 31) return err('Os dias de fechamento e vencimento devem estar entre 1 e 31.');
    if (id == null) return okGrow(s, { ...s, cards: [...s.cards, { id: newId(), name: n, limit: lim, close: c, due: d }] });
    return ok({ ...s, cards: s.cards.map(x => x.id === id ? { ...x, name: n, limit: lim, close: c, due: d } : x) });
  },
  deleteCard(s, id) {
    if (s.txs.some(t => t.cardId === id || t.cardPayment === id)) return err('Este cartão tem compras ou pagamentos registrados. Exclua esses lançamentos antes de excluir o cartão.', 'Cartão em uso');
    if (s.recurring.some(r => r.cardId === id)) return err('Há recorrências usando este cartão. Edite ou exclua essas recorrências antes.', 'Cartão em uso');
    return ok({ ...s, cards: s.cards.filter(c => c.id !== id) });
  },
  /** [invoice]: a fatura paga, que pode ser uma futura (ADIANTAR-FATURA.md); null = a mais antiga em aberto */
  payInvoice(s, cardId, value, accountId, date, invoice = null) {
    const c = card(s, cardId);
    if (!c) return err('Cartão não encontrado.');
    const v = Money.parse(value);
    if (v == null || v <= 0) return err('Informe um valor maior que zero.');
    if (!validDate(date)) return err('Informe uma data válida.');
    const acc = account(s, accountId) ? accountId : s.accounts[0].id;
    return okGrow(s, { ...s, txs: [...s.txs, tx({ id: newId(), kind: 'expense', value: v, date, desc: `Pagamento fatura ${c.name}`, category: CARD_PAYMENT_CAT, paid: true, accountId: acc, cardPayment: c.id, invoice })] });
  },

  saveRecurring(s, id, kind, desc, value, day, category, accountId, cardId, active, start, today) {
    const ds = clean(desc, 120), v = Money.parse(value), dd = intOf(day);
    if (!ds) return err('Informe uma descrição.');
    if (v == null || v <= 0) return err('Informe um valor maior que zero.');
    if (dd == null || dd < 1 || dd > 31) return err('O dia deve estar entre 1 e 31.');
    const acc = account(s, accountId) ? accountId : s.accounts[0].id;
    const cd = kind === 'expense' && card(s, cardId) ? cardId : '';
    const cat = blank(category) ? catsOf(s, kind)[0] : category;
    let next;
    if (id == null) {
      if (!validDate(start)) return err('Informe a data de início.');
      next = { ...s, recurring: [...s.recurring, { id: newId(), kind, desc: ds, value: v, category: cat, accountId: acc, cardId: cd, day: dd, active: true, start, last: null }] };
    } else next = { ...s, recurring: s.recurring.map(r => r.id === id ? { ...r, kind, desc: ds, value: v, day: dd, category: cat, accountId: acc, cardId: cd, active,
      last: !r.active && active ? Ops.resumedLast(r.last, today) : r.last } : r) };
    return okGrow(s, Finance.generateRecurring(next, today)[0]);
  },
  /** Ao reativar uma recorrência pausada, os meses parados não geram lançamento: retoma a partir do mês atual.
   *  (Antes, reativar em outubro uma recorrência pausada em março criava 7 lançamentos pendentes de uma vez.) */
  resumedLast: (last, today) => { const prev = ymOf(today) - 1; return last != null && last > prev ? last : prev; },
  deleteRecurring: (s, id) => ({ ...s, recurring: s.recurring.filter(r => r.id !== id) }),

  saveLimit(s, old, category, value) {
    const v = Money.parse(value);
    if (blank(category)) return err('Escolha uma categoria.');
    if (v == null || v <= 0) return err('Informe um valor maior que zero.');
    const m = new Map(s.limits);
    if (old != null && old !== category) m.delete(old);
    m.set(category, v);
    return ok({ ...s, limits: m });
  },
  deleteLimit: (s, category) => { const m = new Map(s.limits); m.delete(category); return { ...s, limits: m }; },

  /**
   * Nomes que a migração de categorias (TxForm.migrate) tiraria da lista de despesas logo depois de salvar:
   * a categoria "sumia" sem aviso (Android 1.14, PR #38). Agora o app explica na hora. null = nome permitido.
   */
  reservedCategoryName(kind, name) {
    if (kind !== 'expense') return null;
    const f = foldName(name);
    if (DEBT_NAMES.has(f) && f !== foldName(DEBT_CATEGORY)) return err(`Use a categoria ${DEBT_CATEGORY} para empréstimos e financiamentos.`, 'Nome reservado');
    if (PAYMENT_LIKE_NAMES.has(f)) return err('Cartão e limite especial agora são formas de pagamento. Escolha o cartão em “Pagar com” na hora do lançamento.', 'Nome reservado');
    return null;
  },
  addCategory(s, kind, name) {
    const n = clean(name, 40);
    if (!n) return err('Digite o nome da categoria.', 'Nome vazio');
    const reserved = Ops.reservedCategoryName(kind, n); if (reserved) return reserved;
    if (catsOf(s, kind).some(c => sameName(c, n))) return err('Essa categoria já existe.', 'Categoria duplicada');
    return okGrow(s, withCats(s, kind, [...catsOf(s, kind), n]));
  },
  renameCategory(s, kind, old, name) {
    const n = clean(name, 40);
    if (!n) return err('Informe um nome.', 'Nome vazio');
    if (n === old) return ok(s);
    const reserved = Ops.reservedCategoryName(kind, n); if (reserved) return reserved;
    if (catsOf(s, kind).some(c => c !== old && sameName(c, n))) return err('Essa categoria já existe.', 'Categoria duplicada');
    let limits = s.limits;
    if (kind === 'expense' && s.limits.has(old)) { limits = new Map(s.limits); const v = limits.get(old); limits.delete(old); limits.set(n, v); }
    return ok({ ...withCats(s, kind, catsOf(s, kind).map(c => c === old ? n : c)),
      txs: s.txs.map(t => t.kind === kind && t.category === old ? { ...t, category: n } : t),
      recurring: s.recurring.map(r => r.kind === kind && r.category === old ? { ...r, category: n } : r), limits });
  },
  checkDeleteCategory(s, kind, name) {
    if (catsOf(s, kind).length <= 1) return err(`Mantenha pelo menos uma categoria de ${kind === 'expense' ? 'despesa' : 'receita'}.`, 'Categoria necessária');
    if (s.recurring.some(r => r.kind === kind && r.category === name)) return err('Esta categoria está sendo usada por uma recorrência. Altere ou exclua a recorrência primeiro.', 'Categoria em uso');
    return ok(s);
  },
  deleteCategory(s, kind, name) {
    const limits = new Map(s.limits);
    if (kind === 'expense') limits.delete(name);
    return { ...withCats(s, kind, catsOf(s, kind).filter(c => c !== name)), limits };
  },
  categoryUseCount: (s, kind, name) => s.txs.filter(t => t.kind === kind && t.category === name).length,
};

// ------------------------------------------------------------------ backup (formato do Finan+ web / Android / Linux)
export const BACKUP_VERSION = 5;
export const BACKUP_MAX_BYTES = 30 * 1024 * 1024;
const ID_RE = /^[A-Za-z0-9_.-]{1,48}$/;
const YM_RE = /^\d{4}-(0[1-9]|1[0-2])$/;
export class BackupError extends Error {}

const isObj = v => v != null && typeof v === 'object' && !Array.isArray(v);
const numToString = d => String(d);
function str(v, max = 120) {
  const s = typeof v === 'string' ? v : typeof v === 'number' && Number.isFinite(v) ? numToString(v) : '';
  return [...s.trim()].slice(0, max).join('');
}
const NUM_RE = /^[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?$/;
function num(v) {
  if (typeof v === 'number') return Number.isFinite(v) ? v : null;
  if (typeof v === 'string') { const t = v.trim(); if (!NUM_RE.test(t)) return null; const n = parseFloat(t); return Number.isFinite(n) ? n : null; }
  if (typeof v === 'boolean') return v ? 1 : 0;
  return null;
}
/** Maior valor aceito: 13 dígitos de reais, o mesmo limite da digitação (somas maiores perdiam precisão e trocavam de sinal). */
export const MAX_ABS_CENTS = 999_999_999_999_999;
/** Decimal em texto ("12.345", "1e3", "-0.5") → centavos, arredondando metade para cima (HALF_UP), sem
 *  multiplicar ponto flutuante (1.005 * 100 dava 100,4999… e perdia um centavo). null = inválido ou acima do limite. */
export function centsFromDecimal(text) {
  const m = /^([+-]?)(\d*)(?:\.(\d*))?(?:[eE]([+-]?\d+))?$/.exec(String(text).trim());
  if (!m || (!m[2] && !m[3])) return null;
  const exp = m[4] ? parseInt(m[4], 10) : 0;
  if (Math.abs(exp) > 400) return null;
  let digits = (m[2] || '') + (m[3] || '');
  let point = (m[2] || '').length + exp + 2; // posição da vírgula em centavos
  digits = digits.replace(/^0+(?=\d)/, s => { point -= s.length; return ''; });
  if (point <= 0) { digits = '0'.repeat(1 - point) + digits; point = 1; }
  const intPart = digits.slice(0, point).padEnd(point, '0'), next = digits[point] ?? '0';
  if (intPart.replace(/^0+/, '').length > 16) return null;
  let c = parseInt(intPart || '0', 10) + (next >= '5' ? 1 : 0);
  if (!Number.isSafeInteger(c) || c > MAX_ABS_CENTS) return null;
  return m[1] === '-' && c !== 0 ? -c : c;
}
/** Dinheiro do backup: número ou texto numérico; booleano não vale (true virava R$ 1,00) e valor acima do limite vira 0. */
const cents = v => {
  if (typeof v === 'boolean') return 0;
  if (typeof v === 'number') return Number.isFinite(v) ? centsFromDecimal(String(v)) ?? 0 : 0;
  if (typeof v === 'string') return NUM_RE.test(v.trim()) ? centsFromDecimal(v) ?? 0 : 0;
  return 0;
};
const intIn = (v, a, b, def) => { const n = num(v); if (n == null) return def; const r = Math.round(n); return r >= a && r <= b ? r : def; };
const safeId = v => { const s = typeof v === 'number' && Number.isFinite(v) ? numToString(v) : typeof v === 'string' ? v : ''; return ID_RE.test(s) ? s : ''; };
const parseDate = v => validDate(v) ? v : null;
const parseYm = v => typeof v === 'string' && YM_RE.test(v) ? ymOf(v + '-01') : null;

/** meses com valor de uma meta: { "2026-12": 600.00 } → { [ym]: centavos } */
function monthMarks(v) {
  const out = {};
  if (isObj(v)) for (const [k, x] of Object.entries(v).slice(0, MARKS_MAX)) { const ym = parseYm(k), c = cents(x); if (ym != null && c > 0) out[ym] = c; }
  return out;
}
/** lista de meses: ["2026-11"] → [ym], em ordem e sem repetir */
const monthList = v => Array.isArray(v) ? [...new Set(v.slice(0, MARKS_MAX).map(parseYm).filter(m => m != null))].sort((a, b) => a - b) : [];

/** Valida e normaliza um backup (já lido com JSON.parse). Lança BackupError sem lista de lançamentos. */
export function normalize(raw, { enforceLimits = true } = {}) {
  if (!isObj(raw)) throw new BackupError('Formato inválido');
  if (!Array.isArray(raw.txs)) throw new BackupError('Backup sem lista de lançamentos');
  // limites de quantidade só para arquivos de fora; os dados do próprio app sempre abrem
  const tooMany = (list, max, what) => { if (enforceLimits && Array.isArray(list) && list.length > max) throw new BackupError(`${what} no backup`); };
  tooMany(raw.txs, LIMITS.txs, 'Muitos lançamentos'); tooMany(raw.accounts, LIMITS.accounts, 'Muitas contas');
  tooMany(raw.cards, LIMITS.cards, 'Muitos cartões'); tooMany(raw.recurring, LIMITS.recurring, 'Muitas recorrências'); tooMany(raw.goals, LIMITS.goals, 'Muitas metas');
  tooMany(raw.shared, LIMITS.shared, 'Muitas despesas compartilhadas');
  if (isObj(raw.cats)) for (const k of ['income', 'expense']) tooMany(raw.cats[k], LIMITS.categoriesPerKind, 'Muitas categorias');
  const d = { txs: 0, goals: 0, accounts: 0, cards: 0, recurring: 0, shared: 0 };
  const used = new Set();
  const idFor = v => { let id = safeId(v); if (!id || used.has(id)) id = newId(); used.add(id); return id; };
  // id original do arquivo → id usado aqui (quando o original é inválido ou repetido, as referências acompanham a troca)
  const accMap = new Map(), cardMap = new Map();
  const rawId = v => typeof v === 'number' && Number.isFinite(v) ? numToString(v) : typeof v === 'string' ? v.trim() : '';

  const cats = { expense: [...DEFAULT_EXPENSE], income: [...DEFAULT_INCOME] };
  if (isObj(raw.cats)) for (const k of ['income', 'expense']) {
    const list = raw.cats[k];
    if (!Array.isArray(list)) continue;
    const seen = new Set(), out = [];
    for (const x of list) { const n = str(x, 40); if (n && !seen.has(n.toLowerCase())) { seen.add(n.toLowerCase()); out.push(n); } }
    if (out.length) cats[k] = out;
  }

  const accounts = [];
  if (Array.isArray(raw.accounts)) for (const x of raw.accounts) {
    if (!isObj(x) || !str(x.name, 40)) { d.accounts++; continue; }
    const id = idFor(x.id), r = rawId(x.id);
    if (r && !accMap.has(r)) accMap.set(r, id);
    accounts.push({ id, name: str(x.name, 40), initial: cents(x.initial), ...(x.inTotal === false ? { inTotal: false } : {}) });
  }
  if (!accounts.length) { used.add(MAIN_ACCOUNT); accounts.push({ id: MAIN_ACCOUNT, name: 'Conta principal', initial: 0 }); }
  const accIds = new Set(accounts.map(a => a.id)), firstAcc = accounts[0].id;
  const accOf = v => { const r = rawId(v); return accMap.get(r) ?? (accIds.has(r) ? r : firstAcc); };

  const cards = [];
  if (Array.isArray(raw.cards)) for (const x of raw.cards) {
    if (!isObj(x) || !str(x.name, 40)) { d.cards++; continue; }
    const id = idFor(x.id), r = rawId(x.id);
    if (r && !cardMap.has(r)) cardMap.set(r, id);
    cards.push({ id, name: str(x.name, 40), limit: Math.max(0, cents(x.limit)), close: intIn(x.close, 1, 31, 5), due: intIn(x.due, 1, 31, 12) });
  }
  const cardIds = new Set(cards.map(c => c.id));
  const cardOf = v => { const r = rawId(v); return !r ? '' : cardMap.get(r) ?? (cardIds.has(r) ? r : ''); };
  const kindOf = v => v === 'income' || v === 'expense' ? v : null;

  const recurring = [];
  if (Array.isArray(raw.recurring)) for (const o of raw.recurring) {
    const kind = isObj(o) ? kindOf(o.kind) : null, value = isObj(o) ? cents(o.value) : 0;
    if (!isObj(o) || !kind || value <= 0 || !str(o.desc)) { d.recurring++; continue; }
    recurring.push({ id: idFor(o.id), kind, desc: str(o.desc), value, category: str(o.category, 40) || cats[kind][0],
      accountId: accOf(o.accountId), cardId: kind === 'expense' ? cardOf(o.cardId) : '', day: intIn(o.day, 1, 31, 1),
      active: o.active !== false, start: parseDate(o.start), last: parseYm(o.last) });
  }

  const txs = [];
  for (const o of raw.txs) {
    const kind = isObj(o) ? kindOf(o.kind) : null, value = isObj(o) ? cents(o.value) : 0, date = isObj(o) ? parseDate(o.date) : null;
    if (!isObj(o) || !kind || value === 0 || !date) { d.txs++; continue; }
    const cardId = kind === 'expense' ? cardOf(o.cardId) : '';
    // valor negativo só existe como estorno no cartão (Android 1.14, ESTORNOS.md): despesa num cartão que existe, sem parcela
    if (value < 0 && (!cardId || o.parcel != null)) { d.txs++; continue; }
    const cardPayment = kind === 'expense' && !cardId ? cardOf(o.cardPayment) : '';
    const p = isObj(o.parcel) ? o.parcel : null;
    const pTotal = p ? intIn(p.total, 1, 120, 0) : 0, pN = p ? intIn(p.n, 1, 120, 0) : 0;
    const okP = pTotal > 0 && pN >= 1 && pN <= pTotal;
    const paid = cardId ? true : o.paid !== false;
    // reserva para meta: nunca no cartão nem junto com pagamento de fatura; sempre realizada
    const goalId = !cardId && !cardPayment ? safeId(o.goalId) : '';
    // transferência entre contas (Android 1.13): nunca no cartão, em fatura ou meta; sempre realizada
    const transferId = !cardId && !cardPayment && !goalId ? safeId(o.transferId) : '';
    const scheduledDate = paid && !cardId && !cardPayment && !goalId && !transferId ? parseDate(o.scheduledDate) : null;
    txs.push(tx({ id: idFor(o.id), kind, value, date, desc: str(o.desc, 200) || 'Sem descrição',
      category: str(o.category, 40) || (cardPayment ? CARD_PAYMENT_CAT : goalId ? GOAL_CAT : transferId ? TRANSFER_CAT : 'Outros'),
      paid: paid || !!goalId || !!transferId, accountId: accOf(o.accountId), cardId, cardPayment,
      recurringId: safeId(o.recurringId), groupId: safeId(o.groupId), parcelN: okP ? pN : 0, parcelTotal: okP ? pTotal : 0, scheduledDate, goalId, transferId,
      note: cleanNote(o.note),
      // fatura escolhida: da compra no cartão (FATURA-DA-COMPRA.md) ou do pagamento de fatura (ADIANTAR-FATURA.md)
      invoice: cardId || cardPayment ? parseYm(o.invoice) : null }));
  }

  const goals = [];
  if (Array.isArray(raw.goals)) for (const g of raw.goals) {
    const target = isObj(g) ? cents(g.target) : 0;
    if (!isObj(g) || !str(g.name, 60) || target <= 0) { d.goals++; continue; }
    goals.push({ id: idFor(g.id), name: str(g.name, 60), target, saved: Math.max(0, cents(g.saved)), deadline: parseDate(g.deadline), monthly: Math.max(0, cents(g.monthly)),
      account: rawId(g.account) && accMap.has(rawId(g.account)) ? accMap.get(rawId(g.account)) : '', outside: g.outside === true,
      marks: monthMarks(g.marks), closed: monthList(g.closed) });
  }

  // despesas compartilhadas (sem o campo, nenhuma)
  const shared = [];
  if (Array.isArray(raw.shared)) for (const x of raw.shared) { const e = normalizeShared(isObj(x) ? x : null, idFor); if (e) shared.push(e); else d.shared++; }

  // simulações salvas do "E se…?" (sem o campo, nenhuma; as inválidas são ignoradas, como no Android)
  const sims = [];
  if (Array.isArray(raw.sims)) for (const x of raw.sims.slice(0, LIMITS.sims)) {
    if (!isObj(x)) continue;
    const name = str(x.name, 40), per = cents(x.per), target = cents(x.target), months = intIn(x.months, 1, 600, 0), created = parseDate(x.created);
    if (!name || per <= 0 || target <= 0 || !months || !created) continue;
    sims.push({ id: idFor(x.id), name, start: Math.max(0, cents(x.start)), per, months, target, created, buy: x.buy === true });
  }

  const limits = new Map();
  if (isObj(raw.limits)) for (const [k, v] of Object.entries(raw.limits)) { const c = [...k.trim()].slice(0, 40).join(''), n = cents(v); if (c && n > 0) limits.set(c, n); }

  const al = num(raw.autoLock), autoLock = al != null && AUTOLOCK_OPTIONS.includes(Math.round(al)) ? Math.round(al) : 0;
  // transferência com um lado só ou lados que não combinam vira lançamento comum (Transfers.sanitize)
  // recursos ocultos: só ids conhecidos; backup sem o campo = tudo visível
  const hiddenFeatures = Features.sanitize(Array.isArray(raw.hiddenFeatures) ? raw.hiddenFeatures : []);
  const state = { txs: Transfers.sanitize(txs), goals, accounts, cards, recurring, cats, limits, privacy: raw.privacy === true, autoLock, theme: themeOf(raw.theme), shared, sims, hiddenFeatures };
  if (!hasSafeMoneyTotals(state)) throw new BackupError('O total dos valores excede o limite seguro');
  const bv = num(raw.backupVersion), version = bv != null && bv >= 0 && bv <= 2147483647 ? Math.round(bv) : null;
  return { state, dropped: d, droppedTotal: d.txs + d.goals + d.accounts + d.cards + d.recurring + d.shared,
    /** backupVersion do arquivo (null se ausente); newer = feito por uma versão mais nova do Finan+ */
    version, newer: (version ?? 0) > BACKUP_VERSION };
}

/** Limites das despesas compartilhadas (iguais a core/Shared.kt do Android). */
export const SHARED_LIMITS = { NAME_MAX: 60, PERSON_MAX: 40, NOTE_MAX: 500, PEOPLE_MAX: 50, PAYMENTS_MAX: 500 };

/**
 * Uma despesa compartilhada do backup. Inválida (null): sem nome, total, data, participantes ou pagador, ou partes
 * que não somam o total. Pagamentos inválidos, de quem não deve ou acima da parte são descartados.
 */
function normalizeShared(o, idFor) {
  if (!o) return null;
  const L = SHARED_LIMITS;
  const name = str(o.name, L.NAME_MAX), total = cents(o.total), date = parseDate(o.date);
  if (!name || total <= 0 || !date) return null;
  if (!Array.isArray(o.people)) return null;
  const idMap = new Map(), people = [];
  for (const x of o.people.slice(0, L.PEOPLE_MAX)) {
    if (!isObj(x)) return null;
    const pn = str(x.name, L.PERSON_MAX), share = cents(x.share);
    if (!pn || share < 0) return null;
    const id = idFor(x.id), k = str(x.id, 48);
    if (!idMap.has(k)) idMap.set(k, id);
    people.push({ id, name: pn, share });
  }
  if (people.length < 2 || people.reduce((a, p) => a + p.share, 0) !== total) return null;
  const payerId = idMap.get(str(o.payer, 48));
  if (payerId == null) return null;
  const receipt = safeId(o.receipt);
  const e = { id: idFor(o.id), name, total, date, payerId, people, split: o.split === 'custom' ? 'custom' : 'equal',
    note: str(o.note, L.NOTE_MAX), receipt, receiptType: receipt ? str(o.receiptType, 60) : '', payments: [] };
  // pagamentos: só de quem deve, e no máximo até a parte de cada um (quem pagou não deve nada)
  const left = new Map(people.map(p => [p.id, p.id === payerId ? 0 : p.share]));
  for (const x of Array.isArray(o.payments) ? o.payments.slice(0, L.PAYMENTS_MAX) : []) {
    if (!isObj(x)) continue;
    const pid = idMap.get(str(x.person, 48));
    if (pid == null) continue;
    const v = cents(x.value), pd = parseDate(x.date);
    if (!pd) continue;
    const max = left.get(pid) ?? 0;
    if (v <= 0 || v > max) continue;
    left.set(pid, max - v);
    e.payments.push({ id: idFor(x.id), personId: pid, value: v, date: pd });
  }
  return e;
}

/** Lê o texto de um backup. Recusa arquivos grandes demais e aninhamento excessivo. */
export function parseBackup(text, opts) {
  if (typeof text !== 'string') throw new BackupError('Arquivo vazio');
  if (text.length > BACKUP_MAX_BYTES) throw new BackupError('Arquivo grande demais');
  if (text.charCodeAt(0) === 0xFEFF) text = text.slice(1);
  let depth = 0, inStr = false, escp = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (inStr) { if (escp) escp = false; else if (c === '\\') escp = true; else if (c === '"') inStr = false; continue; }
    if (c === '"') inStr = true;
    else if (c === '{' || c === '[') { if (++depth > 64) throw new BackupError('JSON inválido: aninhamento excessivo'); }
    else if (c === '}' || c === ']') depth--;
  }
  let raw;
  try { raw = JSON.parse(text); } catch (e) { throw new BackupError('JSON inválido: ' + e.message); }
  return normalize(raw, opts);
}

/**
 * Serializa no formato do Finan+ (valores em reais com 2 casas). [meta] = bloco _backup dos arquivos exportados.
 * "shared" só aparece quando há despesas compartilhadas (como no Android); com [opts.alwaysShared] vai sempre
 * (gravação pelo acesso pela rede: sem o campo, o celular manteria as despesas que o navegador excluiu).
 * O mesmo vale para "sims", as simulações salvas. "paymentInvoices" diz ao celular que esta página conhece a fatura
 * escolhida num pagamento (ADIANTAR-FATURA.md): sem ele, o celular põe de volta a que tinha.
 */
export function toJson(s, meta, opts = {}) {
  const R = c => `\u0000R${Money.reaisJson(c)}\u0000`;
  const o = {
    txs: s.txs.map(t => {
      const x = { id: t.id, kind: t.kind, value: R(t.value), date: t.date, desc: t.desc, category: t.category, paid: t.paid, accountId: t.accountId, cardId: t.cardId };
      if (t.cardPayment) x.cardPayment = t.cardPayment;
      if (t.recurringId) x.recurringId = t.recurringId;
      if (t.groupId) x.groupId = t.groupId;
      if (t.parcelTotal > 0) x.parcel = { n: t.parcelN, total: t.parcelTotal };
      if (t.scheduledDate) x.scheduledDate = t.scheduledDate;
      if (t.goalId) x.goalId = t.goalId;
      if (t.transferId) x.transferId = t.transferId;
      if (t.note) x.note = t.note;
      if (t.invoice != null && (t.cardId || t.cardPayment)) x.invoice = ymStr(t.invoice);
      return x;
    }),
    goals: s.goals.map(g => ({ id: g.id, name: g.name, target: R(g.target), saved: R(g.saved), deadline: g.deadline || '', monthly: R(g.monthly),
      // só o que foi usado: um backup sem nada disso continua igual ao das versões antigas
      ...(g.account ? { account: g.account } : {}), ...(g.outside ? { outside: true } : {}),
      ...(Object.keys(g.marks ?? {}).length ? { marks: Object.fromEntries(Object.entries(g.marks).sort((a, b) => a[0] - b[0]).map(([m, v]) => [ymStr(+m), R(v)])) } : {}),
      ...(g.closed?.length ? { closed: g.closed.map(ymStr) } : {}) })),
    accounts: s.accounts.map(a => ({ id: a.id, name: a.name, initial: R(a.initial), ...(isIsolated(a) ? { inTotal: false } : {}) })),
    cards: s.cards.map(c => ({ id: c.id, name: c.name, limit: R(c.limit), close: c.close, due: c.due })),
    recurring: s.recurring.map(r => ({ id: r.id, kind: r.kind, desc: r.desc, value: R(r.value), category: r.category, accountId: r.accountId,
      cardId: r.cardId, day: r.day, active: r.active, start: r.start || '', last: r.last != null ? ymStr(r.last) : '' })),
    cats: { expense: s.cats.expense, income: s.cats.income },
    limits: Object.fromEntries([...s.limits].map(([k, v]) => [k, R(v)])),
    privacy: s.privacy, autoLock: s.autoLock, theme: s.theme,
  };
  const shared = s.shared ?? [];
  const hf = Features.sanitize(s.hiddenFeatures ?? []);
  if (hf.length) o.hiddenFeatures = hf;
  if (shared.length || opts.alwaysShared) o.shared = shared.map(e => {
    const x = { id: e.id, name: e.name, total: R(e.total), date: e.date, payer: e.payerId, split: e.split, note: e.note,
      people: e.people.map(p => ({ id: p.id, name: p.name, share: R(p.share) })),
      payments: e.payments.map(p => ({ id: p.id, person: p.personId, value: R(p.value), date: p.date })) };
    if (e.receipt) { x.receipt = e.receipt; x.receiptType = e.receiptType; }
    return x;
  });
  const sims = s.sims ?? [];
  if (sims.length || opts.alwaysShared) o.sims = sims.map(x => ({ id: x.id, name: x.name, start: R(x.start), per: R(x.per), months: x.months, target: R(x.target), created: x.created, ...(x.buy ? { buy: true } : {}) }));
  if (opts.alwaysShared) o.paymentInvoices = true;
  o.backupVersion = BACKUP_VERSION;
  if (meta) o._backup = meta;
  return JSON.stringify(o).replace(/"\\u0000R(-?\d+\.\d{2})\\u0000"/g, '$1');
}
