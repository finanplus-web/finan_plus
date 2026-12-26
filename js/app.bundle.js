// Finan+ — Copyright (C) 2026 Juscelino Be
// SPDX-License-Identifier: GPL-3.0-or-later
//
// GERADO por tools/build.mjs (npm run build) a partir dos módulos em js/. O código-fonte legível está em js/*.js.
// Ícones: Phosphor Icons, licença MIT.
(() => {
  var __defProp = Object.defineProperty;
  var __typeError = (msg2) => {
    throw TypeError(msg2);
  };
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __accessCheck = (obj, member, msg2) => member.has(obj) || __typeError("Cannot " + msg2);
  var __privateAdd = (obj, member, value) => member.has(obj) ? __typeError("Cannot add the same private member more than once") : member instanceof WeakSet ? member.add(obj) : member.set(obj, value);
  var __privateMethod = (obj, member, method) => (__accessCheck(obj, member, "access private method"), method);

  // js/core.js
  var core_exports = {};
  __export(core_exports, {
    AUTOLOCK_OPTIONS: () => AUTOLOCK_OPTIONS,
    BACKUP_MAX_BYTES: () => BACKUP_MAX_BYTES,
    BACKUP_VERSION: () => BACKUP_VERSION,
    BackupError: () => BackupError,
    CARD_PAYMENT_CAT: () => CARD_PAYMENT_CAT,
    Csv: () => Csv,
    DEBT_CATEGORY: () => DEBT_CATEGORY,
    DEBT_NAMES: () => DEBT_NAMES,
    DEFAULT_EXPENSE: () => DEFAULT_EXPENSE,
    DEFAULT_INCOME: () => DEFAULT_INCOME,
    FEATURES: () => FEATURES,
    Features: () => Features,
    Finance: () => Finance,
    GOAL_CAT: () => GOAL_CAT,
    LIMITS: () => LIMITS,
    MAIN_ACCOUNT: () => MAIN_ACCOUNT,
    MAX_ABS_CENTS: () => MAX_ABS_CENTS,
    MONTHS: () => MONTHS,
    MONTHS_SHORT: () => MONTHS_SHORT,
    Money: () => Money,
    NOTE_MAX: () => NOTE_MAX,
    Ops: () => Ops,
    PASTEL_BASE: () => PASTEL_BASE,
    PAYMENT_LIKE_NAMES: () => PAYMENT_LIKE_NAMES,
    PROJECTED_PREFIX: () => PROJECTED_PREFIX,
    Projection: () => Projection,
    SHARED_LIMITS: () => SHARED_LIMITS,
    THEMES: () => THEMES,
    TRANSFER_CAT: () => TRANSFER_CAT,
    Transfers: () => Transfers,
    account: () => account,
    addDays: () => addDays,
    brDate: () => brDate,
    brDayMonth: () => brDayMonth,
    brMonth: () => brMonth,
    brMonthLabel: () => brMonthLabel,
    brMonthYear: () => brMonthYear,
    card: () => card,
    centsFromDecimal: () => centsFromDecimal,
    cleanNote: () => cleanNote,
    clone: () => clone,
    dayNum: () => dayNum,
    dom: () => dom,
    foldName: () => foldName,
    fromDayNum: () => fromDayNum,
    fullDate: () => fullDate,
    growthError: () => growthError,
    hasSafeMoneyTotals: () => hasSafeMoneyTotals,
    isCard: () => isCard,
    isFlow: () => isFlow,
    isGoal: () => isGoal,
    isProjected: () => isProjected,
    isRefund: () => isRefund,
    isTransfer: () => isTransfer,
    newId: () => newId,
    newState: () => newState,
    normalize: () => normalize,
    pad2: () => pad2,
    parseBackup: () => parseBackup,
    plusMonths: () => plusMonths,
    themeLabel: () => themeLabel,
    themeOf: () => themeOf,
    toJson: () => toJson,
    todayStr: () => todayStr,
    tx: () => tx,
    validDate: () => validDate,
    weekday: () => weekday,
    ymDay: () => ymDay,
    ymFirst: () => ymFirst,
    ymLast: () => ymLast,
    ymLen: () => ymLen,
    ymMonth: () => ymMonth,
    ymOf: () => ymOf,
    ymStr: () => ymStr,
    ymYear: () => ymYear
  });
  var pad2 = (n) => String(n).padStart(2, "0");
  var dayNum = (s) => Date.UTC(+s.slice(0, 4), +s.slice(5, 7) - 1, +s.slice(8, 10)) / 864e5;
  var fromDayNum = (n) => {
    const d = new Date(n * 864e5);
    return `${String(d.getUTCFullYear()).padStart(4, "0")}-${pad2(d.getUTCMonth() + 1)}-${pad2(d.getUTCDate())}`;
  };
  var addDays = (s, n) => fromDayNum(dayNum(s) + n);
  var ymOf = (s) => +s.slice(0, 4) * 12 + +s.slice(5, 7) - 1;
  var ymYear = (ym) => Math.floor(ym / 12);
  var ymMonth = (ym) => ym - ymYear(ym) * 12 + 1;
  var ymStr = (ym) => `${String(ymYear(ym)).padStart(4, "0")}-${pad2(ymMonth(ym))}`;
  var ymLen = (ym) => new Date(Date.UTC(ymYear(ym), ymMonth(ym), 0)).getUTCDate();
  var ymFirst = (ym) => `${ymStr(ym)}-01`;
  var ymLast = (ym) => `${ymStr(ym)}-${pad2(ymLen(ym))}`;
  var ymDay = (ym, day) => `${ymStr(ym)}-${pad2(Math.min(Math.max(day, 1), ymLen(ym)))}`;
  var dom = (s) => +s.slice(8, 10);
  var plusMonths = (s, n) => ymDay(ymOf(s) + n, dom(s));
  var weekday = (s) => {
    const w = new Date(dayNum(s) * 864e5).getUTCDay();
    return w === 0 ? 7 : w;
  };
  var todayStr = (d = /* @__PURE__ */ new Date()) => `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
  var DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
  function validDate(s) {
    if (typeof s !== "string" || !DATE_RE.test(s)) return false;
    const y = +s.slice(0, 4), m3 = +s.slice(5, 7), d = +s.slice(8, 10);
    return y >= 1 && m3 >= 1 && m3 <= 12 && d >= 1 && d <= ymLen(y * 12 + m3 - 1);
  }
  var MONTHS = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
  var MONTHS_SHORT = MONTHS.map((m3) => m3.slice(0, 3));
  var brMonth = (ym) => MONTHS[ymMonth(ym) - 1];
  var brMonthYear = (ym) => `${brMonth(ym)} de ${ymYear(ym)}`;
  var brMonthLabel = (ym) => `${MONTHS_SHORT[ymMonth(ym) - 1]} de ${ymYear(ym)}`;
  var brDate = (s) => `${s.slice(8, 10)}/${s.slice(5, 7)}/${s.slice(0, 4)}`;
  var brDayMonth = (s) => `${s.slice(8, 10)}/${s.slice(5, 7)}`;
  var fullDate = (s) => {
    const n = MONTHS[+s.slice(5, 7) - 1];
    return `${s.slice(8, 10)} de ${n[0].toUpperCase()}${n.slice(1)} de ${+s.slice(0, 4)}`;
  };
  var Money = {
    /** "R$ 1.234,56" / "− R$ 0,50" (sinal de menos tipográfico, U+2212) — formatação própria, não depende do idioma do navegador */
    format(c) {
      const neg = c < 0, a = Math.abs(c);
      const reais = String(Math.floor(a / 100)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
      return (neg ? "− " : "") + "R$ " + reais + "," + pad2(a % 100);
    },
    /** valor para campo de edição: "1500,50" */
    input(c) {
      const a = Math.abs(c);
      return (c < 0 ? "-" : "") + Math.floor(a / 100) + "," + pad2(a % 100);
    },
    /** reais (número do JSON) → centavos */
    fromReais: (d) => Math.round(d * 100),
    /** centavos → "12.50" para o JSON */
    reaisJson(c) {
      const a = Math.abs(c);
      return (c < 0 ? "-" : "") + Math.floor(a / 100) + "." + pad2(a % 100);
    },
    /** Aceita "1.500,50", "1500,50", "1500.50", "1,500.25", "R$ 2.000", "-50", "− R$ 0,50".
     *  "0.500" é decimal (R$ 0,50): milhar não começa com zero. Devolve centavos ou null. */
    parse(input2) {
      let s = String(input2 ?? "").replace(/R\$/gi, "").replace(/\s/g, "");
      if (!s) return null;
      if (s.startsWith("−")) s = "-" + s.slice(1);
      const neg = s.startsWith("-");
      if (neg || s.startsWith("+")) s = s.slice(1);
      if (!s || !/^[\d.,]+$/.test(s)) return null;
      const lc = s.lastIndexOf(","), ld = s.lastIndexOf(".");
      const count = (str2, ch) => str2.split(ch).length - 1;
      if (lc >= 0 && ld >= 0) {
        const dec2 = lc > ld ? "," : ".", thou = dec2 === "," ? "." : ",";
        s = s.split(thou).join("");
        if (count(s, dec2) > 1) return null;
        s = s.replace(dec2, ".");
      } else if (lc >= 0) {
        if (count(s, ",") > 1) return null;
        s = s.replace(",", ".");
      } else if (ld >= 0 && /^[1-9]\d{0,2}(\.\d{3})+$/.test(s)) {
        s = s.split(".").join("");
      }
      if (count(s, ".") > 1) return null;
      const parts = s.split(".");
      const intPart = parts[0] || "0";
      if (intPart.length > 13) return null;
      const frac = parts.length > 1 ? parts[1] : "";
      if (parts.length > 1 && !frac && !parts[0]) return null;
      const whole = parseInt(intPart, 10);
      if (Number.isNaN(whole)) return null;
      const f3 = parseInt((frac + "000").slice(0, 3), 10);
      const cents2 = whole * 100 + Math.floor((f3 + 5) / 10);
      return neg ? -cents2 : cents2;
    }
  };
  var MAIN_ACCOUNT = "main";
  var CARD_PAYMENT_CAT = "Pagamento de fatura";
  var DEFAULT_EXPENSE = ["Alimentação", "Transporte", "Moradia", "Saúde", "Lazer", "Educação", "Dívidas", "Outros"];
  var GOAL_CAT = "Metas";
  var TRANSFER_CAT = "Transferência";
  var DEFAULT_INCOME = ["Salário", "Extra", "Investimentos", "Outros"];
  var AUTOLOCK_OPTIONS = [0, 1, 5, 15, 30];
  var THEMES = [
    ["auto", "Sistema"],
    ["light", "Claro"],
    ["oledGray", "OLED Cinza"],
    // temas pastel (os mesmos do Android): cada um em versão clara e OLED (preto puro), lado a lado no seletor
    ["lavanda", "Lavanda"],
    ["lavandaOled", "Lavanda OLED"],
    ["salvia", "Sálvia"],
    ["salviaOled", "Sálvia OLED"],
    ["pessego", "Pêssego"],
    ["pessegoOled", "Pêssego OLED"],
    ["ceu", "Céu e manteiga"],
    ["ceuOled", "Céu e manteiga OLED"]
  ];
  var PASTEL_BASE = {
    lavanda: "light",
    salvia: "light",
    pessego: "light",
    ceu: "light",
    lavandaOled: "oledGray",
    salviaOled: "oledGray",
    pessegoOled: "oledGray",
    ceuOled: "oledGray"
  };
  var OLD_DARK = ["dark", "gruvbox", "gruvboxOled", "tokyo", "nord"];
  var themeOf = (s) => OLD_DARK.includes(s) ? "oledGray" : s === "materialBlue" ? "light" : THEMES.some((t) => t[0] === s) ? s : "auto";
  var themeLabel = (id) => (THEMES.find((t) => t[0] === id) || THEMES[0])[1];
  var seq = 0;
  function newId() {
    const r = typeof crypto !== "undefined" && crypto.getRandomValues ? crypto.getRandomValues(new Uint32Array(1))[0] % (1 << 20) : Math.floor(Math.random() * (1 << 20));
    return Date.now().toString(36) + (seq++).toString(36) + r.toString(36);
  }
  function tx(o) {
    return {
      id: o.id,
      kind: o.kind,
      value: o.value,
      date: o.date,
      desc: o.desc,
      category: o.category,
      paid: !!o.paid,
      accountId: o.accountId ?? MAIN_ACCOUNT,
      cardId: o.cardId ?? "",
      cardPayment: o.cardPayment ?? "",
      recurringId: o.recurringId ?? "",
      groupId: o.groupId ?? "",
      parcelN: o.parcelN ?? 0,
      parcelTotal: o.parcelTotal ?? 0,
      /** data prevista preservada quando um lançamento pendente é realizado em outro dia (null = não há) */
      scheduledDate: o.scheduledDate ?? null,
      /** Reserva para meta: dinheiro que saiu da conta para esta meta (despesa) ou voltou dela (receita).
       *  Mexe no saldo da conta, mas não é gasto nem ganho: fica fora de despesas, limites e assistente. */
      goalId: o.goalId ?? "",
      /** Transferência entre contas (Android 1.13): os dois lados (saída da origem e entrada no destino) têm o mesmo
       *  transferId. Mexe no saldo de cada conta, mas o total não muda (TRANSFERENCIAS.md do Android). */
      transferId: o.transferId ?? "",
      /** Anotações (web 1.7): observação livre sobre o lançamento, além da descrição (que costuma ser o nome da loja ou
       *  da pessoa). Até NOTE_MAX caracteres, com quebras de linha. Não entra em nenhum cálculo. */
      note: o.note ?? "",
      /** Fatura escolhida à mão numa compra no cartão (FATURA-DA-COMPRA.md), como mês (ym). null = pela data e o
       *  fechamento. Para quando o banco fecha em outro dia, no meio do dia ou lança a compra com atraso. */
      invoice: o.invoice ?? null
    };
  }
  var NOTE_MAX = 1e3;
  var cleanNote = (v) => [...String(typeof v === "string" ? v : "").replace(/\r\n?/g, "\n").trim()].slice(0, NOTE_MAX).join("").trimEnd();
  var isFlow = (t) => !t.cardPayment && !t.goalId && !t.transferId;
  var isCard = (t) => !!t.cardId;
  var isGoal = (t) => !!t.goalId;
  var isTransfer = (t) => !!t.transferId;
  var isRefund = (t) => !!t.cardId && t.kind === "expense" && t.value < 0;
  var Transfers = {
    /** os dois lados ({ out, into }) ou null se não existe ou está incompleta */
    legs(s, transferId) {
      if (!transferId) return null;
      const g = s.txs.filter((t) => t.transferId === transferId);
      if (g.length !== 2) return null;
      const out = g.find((t) => t.kind === "expense"), into = g.find((t) => t.kind === "income");
      return out && into ? { out, into, id: transferId, value: out.value, date: out.date, fromId: out.accountId, toId: into.accountId } : null;
    },
    legsOf: (s, t) => isTransfer(t) ? Transfers.legs(s, t.transferId) : null,
    /** um sai e outro entra, mesmo valor e data, contas diferentes, fora do cartão, de fatura e de meta */
    valid: (a, b) => a.kind !== b.kind && a.value === b.value && a.date === b.date && a.accountId !== b.accountId && a.paid && b.paid && !a.cardId && !b.cardId && !a.cardPayment && !b.cardPayment && !a.goalId && !b.goalId,
    /** backup ou gravação pela rede: um lado sozinho ou um par que não combina vira lançamento comum */
    sanitize(txs) {
      if (!txs.some(isTransfer)) return txs;
      const groups = /* @__PURE__ */ new Map();
      for (const t of txs) if (isTransfer(t)) {
        if (!groups.has(t.transferId)) groups.set(t.transferId, []);
        groups.get(t.transferId).push(t);
      }
      const ok2 = new Set([...groups].filter(([, g]) => g.length === 2 && Transfers.valid(g[0], g[1])).map(([k]) => k));
      return txs.map((t) => isTransfer(t) && !ok2.has(t.transferId) ? { ...t, transferId: "" } : t);
    },
    /** "Conta principal → Poupança" (conta que não existe mais vira "Conta") */
    route: (s, l) => `${account(s, l.fromId)?.name ?? "Conta"} → ${account(s, l.toId)?.name ?? "Conta"}`,
    /** descrição dos dois lados: o que a pessoa escreveu ou, sem nada, "Transferência" */
    desc: (text) => [...String(text ?? "").trim()].slice(0, 200).join("") || TRANSFER_CAT
  };
  function newState(over2 = {}) {
    return {
      txs: [],
      goals: [],
      accounts: [{ id: MAIN_ACCOUNT, name: "Conta principal", initial: 0 }],
      cards: [],
      recurring: [],
      cats: { expense: [...DEFAULT_EXPENSE], income: [...DEFAULT_INCOME] },
      limits: /* @__PURE__ */ new Map(),
      privacy: false,
      autoLock: 0,
      theme: "auto",
      /** despesas compartilhadas (shared.js): quem pagou, quem divide e quem já devolveu */
      shared: [],
      /** recursos ocultos pelo usuário (Features, igual ao Android 1.16, RECURSOS.md de lá): só esconde da tela */
      hiddenFeatures: [],
      ...over2
    };
  }
  var cloneShared = (e) => ({ ...e, people: e.people.map((p) => ({ ...p })), payments: e.payments.map((p) => ({ ...p })) });
  var clone = (s) => ({
    ...s,
    txs: s.txs.map((t) => ({ ...t })),
    goals: s.goals.map((g) => ({ ...g })),
    accounts: s.accounts.map((a) => ({ ...a })),
    cards: s.cards.map((c) => ({ ...c })),
    recurring: s.recurring.map((r) => ({ ...r })),
    cats: { expense: [...s.cats.expense], income: [...s.cats.income] },
    limits: new Map(s.limits),
    shared: (s.shared ?? []).map(cloneShared),
    hiddenFeatures: [...s.hiddenFeatures ?? []]
  });
  var account = (s, id) => s.accounts.find((a) => a.id === id);
  var card = (s, id) => s.cards.find((c) => c.id === id);
  var sumOf = (l) => l.reduce((n, t) => n + t.value, 0);
  var LIMITS = { txs: 5e4, accounts: 100, cards: 100, recurring: 1e3, goals: 1e3, shared: 1e3, categoriesPerKind: 500 };
  function hasSafeMoneyTotals(s) {
    let total = 0;
    const add = (v) => {
      const a = Math.abs(v);
      if (!Number.isSafeInteger(v) || a > MAX_ABS_CENTS) return false;
      total += a;
      return total <= Number.MAX_SAFE_INTEGER;
    };
    return s.txs.every((t) => add(t.value)) && s.accounts.every((a) => add(a.initial)) && s.cards.every((c) => add(c.limit)) && s.goals.every((g) => add(g.target) && add(g.saved) && add(g.monthly)) && s.recurring.every((r) => add(r.value)) && [...s.limits.values()].every(add);
  }
  function growthError(s, next) {
    const grew = (a, b, max) => b > max && b > a;
    if (grew(s.txs.length, next.txs.length, LIMITS.txs)) return `Limite de ${LIMITS.txs.toLocaleString("pt-BR")} lançamentos atingido.`;
    if (grew(s.accounts.length, next.accounts.length, LIMITS.accounts)) return `Limite de ${LIMITS.accounts} contas atingido.`;
    if (grew(s.cards.length, next.cards.length, LIMITS.cards)) return `Limite de ${LIMITS.cards} cartões atingido.`;
    if (grew(s.recurring.length, next.recurring.length, LIMITS.recurring)) return `Limite de ${LIMITS.recurring.toLocaleString("pt-BR")} recorrências atingido.`;
    if (grew(s.goals.length, next.goals.length, LIMITS.goals)) return `Limite de ${LIMITS.goals.toLocaleString("pt-BR")} metas atingido.`;
    if (grew((s.shared ?? []).length, (next.shared ?? []).length, LIMITS.shared)) return `Limite de ${LIMITS.shared.toLocaleString("pt-BR")} despesas compartilhadas atingido.`;
    if (["expense", "income"].some((k) => grew(s.cats[k].length, next.cats[k].length, LIMITS.categoriesPerKind))) return `Limite de ${LIMITS.categoriesPerKind} categorias atingido.`;
    return null;
  }
  var PROJECTED_PREFIX = "prev:";
  var isProjected = (t) => typeof t.id === "string" && t.id.startsWith(PROJECTED_PREFIX);
  var Projection = {
    /** ocorrências com data entre from e to (inclusive), só depois do mês de hoje e do último mês gerado; ordenadas por data */
    between(s, from, to, today2) {
      if (!from || !to || to < from) return [];
      const out = [], cur = ymOf(today2);
      for (const r of s.recurring) {
        if (!r.active) continue;
        let m3 = Math.max(cur + 1, ymOf(from));
        if (r.last != null && r.last + 1 > m3) m3 = r.last + 1;
        if (r.start && ymOf(r.start) > m3) m3 = ymOf(r.start);
        for (; m3 <= ymOf(to); m3++) {
          const date = ymDay(m3, r.day);
          if (date < from || date > to || r.start && date < r.start) continue;
          out.push(tx({ id: `${PROJECTED_PREFIX}${r.id}:${ymStr(m3)}`, kind: r.kind, value: r.value, date, desc: r.desc, category: r.category, paid: !!r.cardId, accountId: r.accountId, cardId: r.cardId, recurringId: r.id }));
        }
      }
      return out.sort((a, b) => a.date < b.date ? -1 : a.date > b.date ? 1 : a.id < b.id ? -1 : a.id > b.id ? 1 : 0);
    }
  };
  var Finance = {
    /** mês da fatura de uma compra: após o fechamento vai para a seguinte */
    invoiceYm(c, date) {
      const ym = ymOf(date);
      return dom(date) > Math.min(c.close, ymLen(ym)) ? ym + 1 : ym;
    },
    /** vencimento: mesmo mês se vence depois do fechamento, senão no mês seguinte */
    /** fatura em que a compra entra: a escolhida à mão (t.invoice) ou a da data (FATURA-DA-COMPRA.md) */
    txInvoiceYm: (c, t) => t.invoice ?? Finance.invoiceYm(c, t.date),
    invoiceDue: (c, ym) => ymDay(c.due > c.close ? ym : ym + 1, c.due),
    invoiceClose: (c, ym) => ymDay(ym, c.close),
    /** Limite usado inclui parcelas futuras; pagamentos abatem da fatura mais antiga. */
    cardStatus(s, c, today2) {
      const purchases = s.txs.filter((t) => t.cardId === c.id && t.kind === "expense");
      const paid = sumOf(s.txs.filter((t) => t.cardPayment === c.id && t.paid));
      const by = /* @__PURE__ */ new Map();
      for (const p of purchases) {
        const k = Finance.txInvoiceYm(c, p);
        by.set(k, (by.get(k) || 0) + p.value);
      }
      let left = paid;
      let carry = 0;
      const invoices = [...by.keys()].sort((a, b) => a - b).map((ym) => {
        const sum4 = by.get(ym) + carry, total = Math.max(0, sum4);
        carry = Math.min(0, sum4);
        const pay = Math.min(left, total);
        left -= pay;
        const close = Finance.invoiceClose(c, ym);
        return { ym, total, paid: pay, open: total - pay, close, due: Finance.invoiceDue(c, ym), closed: today2 > close };
      });
      const spent = sumOf(purchases), used = Math.max(0, spent - paid);
      const current = invoices.find((i) => i.open > 0 && i.closed) || invoices.find((i) => i.open > 0 && !i.closed) || null;
      return { used, available: Math.max(0, c.limit - used), credit: Math.max(0, paid - spent), invoices, current };
    },
    // ---- saldos
    accountBalance: (s, a) => a.initial + s.txs.filter((t) => t.accountId === a.id && !isCard(t) && t.paid).reduce((n, t) => t.kind === "income" ? n + t.value : n - t.value, 0),
    currentBalance: (s) => s.accounts.reduce((n, a) => n + Finance.accountBalance(s, a), 0),
    /** saldo previsto em [until]: pendências das contas + faturas em aberto que vencem até lá */
    futureBalance(s, until, today2) {
      let c = Finance.currentBalance(s);
      for (const t of s.txs) {
        if (isCard(t) || t.paid || t.date > until) continue;
        c += t.kind === "income" ? t.value : -t.value;
      }
      for (const cd of s.cards) for (const inv of Finance.cardStatus(s, cd, today2).invoices) if (inv.open > 0 && inv.due <= until) c -= inv.open;
      for (const t of Projection.between(s, today2, until, today2)) if (!isCard(t)) c += t.kind === "income" ? t.value : -t.value;
      return c;
    },
    /**
     * Saldo das contas ao fim do dia [until], só com o realizado: saldo inicial das contas + lançamentos pagos
     * fora do cartão até essa data (mesma regra de accountBalance, olhando só até [until]). É o saldo "acumulado"
     * da opção "Acumular saldo entre os meses".
     */
    balanceAt(s, until) {
      const ids = new Set(s.accounts.map((a) => a.id));
      let c = s.accounts.reduce((n, a) => n + a.initial, 0);
      for (const t of s.txs) {
        if (isCard(t) || !t.paid || !ids.has(t.accountId) || t.date > until) continue;
        c += t.kind === "income" ? t.value : -t.value;
      }
      return c;
    },
    /**
     * Saldo previsto ao fim do dia [until], acumulado desde o saldo inicial: balanceAt + pendências fora do cartão
     * até lá − faturas em aberto que vencem até lá + recorrências previstas (só com [withProjection]).
     * De hoje em diante coincide com futureBalance.
     */
    forecastAt(s, until, today2, withProjection = true) {
      let c = Finance.balanceAt(s, until);
      for (const t of s.txs) {
        if (isCard(t) || t.paid || t.date > until) continue;
        c += t.kind === "income" ? t.value : -t.value;
      }
      for (const cd of s.cards) for (const inv of Finance.cardStatus(s, cd, today2).invoices) if (inv.open > 0 && inv.due <= until) c -= inv.open;
      if (withProjection) {
        for (const t of Projection.between(s, today2, until, today2)) if (!isCard(t)) c += t.kind === "income" ? t.value : -t.value;
      }
      return c;
    },
    // ---- recorrências
    /** Gera os lançamentos até o mês de [today], recuperando até 24 meses. Nunca antes do início. Devolve [estado, n]. */
    generateRecurring(s, today2) {
      const cur = ymOf(today2), add = [];
      let changed = false;
      const recs = s.recurring.map((r) => {
        if (!r.active) return r;
        const startYm = r.start ? ymOf(r.start) : r.last != null ? r.last + 1 : cur;
        let m3 = r.last != null && r.last + 1 > startYm ? r.last + 1 : startYm;
        let last = r.last, guard2 = 0;
        while (m3 <= cur && guard2 < 24) {
          const date = ymDay(m3, r.day);
          last = m3;
          if (!r.start || date >= r.start)
            add.push(tx({ id: newId(), kind: r.kind, value: r.value, date, desc: r.desc, category: r.category, paid: !!r.cardId, accountId: r.accountId, cardId: r.cardId, recurringId: r.id }));
          m3++;
          guard2++;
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
    splitInstallments(total, n) {
      const base2 = Math.trunc(total / n), rest = total - base2 * n;
      return Array.from({ length: n }, (_, i) => base2 + (i === 0 ? rest : 0));
    },
    // ---- metas
    goalPlan(g, today2) {
      const remaining = Math.max(0, g.target - g.saved);
      if (remaining === 0) return { remaining: 0, done: true, needed: null, eta: null, late: false, pastDue: false };
      let needed = null, pastDue = false;
      if (g.deadline) {
        if (g.deadline < today2) pastDue = true;
        else {
          const months = ymOf(g.deadline) - ymOf(today2) + 1;
          needed = Math.floor((remaining + months - 1) / months);
        }
      }
      let eta = null, late = false;
      if (g.monthly > 0) {
        const months = Math.min(1200, Math.floor((remaining + g.monthly - 1) / g.monthly));
        eta = ymOf(today2) + months - 1;
        if (g.deadline && eta > ymOf(g.deadline)) late = true;
      }
      return { remaining, done: false, needed, eta, late, pastDue };
    },
    // ---- resumos
    flow(list2) {
      const r = list2.filter((t) => isFlow(t) && t.paid);
      return { income: sumOf(r.filter((t) => t.kind === "income")), expense: sumOf(r.filter((t) => t.kind === "expense")) };
    },
    monthFlow: (s, ym) => Finance.flow(s.txs.filter((t) => ymOf(t.date) === ym)),
    /** reservas para metas: quanto saiu das contas para metas (saved) e quanto voltou delas (withdrawn); net = saved − withdrawn */
    goalMoves(list2) {
      const r = list2.filter((t) => isGoal(t) && t.paid);
      const saved = sumOf(r.filter((t) => t.kind === "expense")), withdrawn = sumOf(r.filter((t) => t.kind === "income"));
      return { saved, withdrawn, net: saved - withdrawn };
    },
    /** despesas do mês por categoria, incluindo pendentes (para limites) */
    budgetUsage(s, ym) {
      const m3 = /* @__PURE__ */ new Map();
      for (const t of s.txs) if (t.kind === "expense" && isFlow(t) && ymOf(t.date) === ym) m3.set(t.category, (m3.get(t.category) || 0) + t.value);
      return m3;
    },
    /** despesas realizadas por categoria no período, decrescente */
    categoryTotals(s, from, to) {
      const m3 = /* @__PURE__ */ new Map();
      for (const t of s.txs) if (t.kind === "expense" && t.paid && isFlow(t) && (!from || t.date >= from) && (!to || t.date <= to)) m3.set(t.category, (m3.get(t.category) || 0) + t.value);
      return [...m3.entries()].filter((e) => e[1] > 0).sort((a, b) => b[1] - a[1]);
    },
    lastMonths: (s, today2, n = 6) => Array.from({ length: n }, (_, i) => {
      const ym = ymOf(today2) - (n - 1 - i);
      return [ym, Finance.monthFlow(s, ym)];
    }),
    // ---- lembretes
    reminders(s, today2, days = 2) {
      const limit = addDays(today2, days), out = [];
      for (const t of s.txs) {
        if (t.paid || isCard(t) || t.date > limit) continue;
        let type;
        if (t.kind === "income") {
          if (t.date > today2) continue;
          type = "INCOME_DUE";
        } else type = t.date < today2 ? "BILL_OVERDUE" : "BILL_DUE";
        out.push({ type, title: t.desc, amount: t.value, date: t.date, refId: t.id });
      }
      for (const c of s.cards) for (const inv of Finance.cardStatus(s, c, today2).invoices)
        if (inv.open > 0 && inv.due <= limit && inv.closed) out.push({ type: "INVOICE_DUE", title: `Fatura ${c.name}`, amount: inv.open, date: inv.due, refId: c.id });
      return out.sort((a, b) => a.date < b.date ? -1 : a.date > b.date ? 1 : 0);
    },
    /** Próximos compromissos da tela inicial: contas pendentes e faturas abertas, em ordem de vencimento. */
    upcomingDues(s, today2, limit = 3) {
      if (limit <= 0) return [];
      const bills = s.txs.filter((t) => !t.paid && !isCard(t) && t.kind === "expense").map((t) => ({ type: t.date < today2 ? "BILL_OVERDUE" : "BILL_DUE", title: t.desc, amount: t.value, date: t.date, refId: t.id }));
      const invs = s.cards.flatMap((c) => Finance.cardStatus(s, c, today2).invoices.filter((i) => i.open > 0).map((i) => ({ type: "INVOICE_DUE", title: `Fatura ${c.name}`, amount: i.open, date: i.due, refId: c.id })));
      return [...bills, ...invs].map((r, i) => [r, i]).sort((a, b) => a[0].date < b[0].date ? -1 : a[0].date > b[0].date ? 1 : a[1] - b[1]).slice(0, limit).map((x) => x[0]);
    },
    nextDue: (s, today2) => Finance.upcomingDues(s, today2, 1)[0] ?? null
  };
  var Csv = {
    cell(v) {
      let s = v == null ? "" : String(v);
      if (s && "=+-@	\r".includes(s[0])) s = "'" + s;
      return '"' + s.replace(/"/g, '""') + '"';
    },
    build(s) {
      const head = ["data", "tipo", "categoria", "descricao", "valor", "situacao", "conta", "cartao", "anotacoes"];
      const rows = [...s.txs].sort((a, b) => a.date < b.date ? -1 : a.date > b.date ? 1 : 0).map((t) => [
        Csv.cell(t.date),
        Csv.cell(isRefund(t) ? "estorno no cartão" : isGoal(t) ? t.kind === "expense" ? "reserva para meta" : "retirada de meta" : isTransfer(t) ? t.kind === "expense" ? "transferência enviada" : "transferência recebida" : t.kind === "income" ? "receita" : "despesa"),
        Csv.cell(t.category),
        Csv.cell(t.desc),
        Csv.cell(Money.input(t.value)),
        Csv.cell(t.paid ? "realizado" : "pendente"),
        Csv.cell(isCard(t) ? "" : account(s, t.accountId)?.name ?? ""),
        Csv.cell(card(s, t.cardId || t.cardPayment)?.name ?? ""),
        Csv.cell(t.note ?? "")
      ].join(";"));
      return "\uFEFF" + head.join(";") + "\r\n" + rows.join("\r\n");
    }
  };
  var err = (message, title = "Revise os dados") => ({ ok: false, title, message });
  var ok = (state) => hasSafeMoneyTotals(state) ? { ok: true, state } : err("O total dos valores excede o limite seguro. Reduza algum valor antes de salvar.", "Limite financeiro excedido");
  var okGrow = (before, next) => {
    const e = growthError(before, next);
    return e ? err(`${e} Exclua itens antigos antes de criar novos.`, "Limite atingido") : ok(next);
  };
  function transactionDates(old, requested, paid, isC, today2) {
    if (isC) return [requested, null];
    if (!paid) return [old?.paid ? old.scheduledDate ?? requested : requested, null];
    if (old) {
      if (!old.paid) return [today2, old.date !== today2 ? old.date : null];
      return [requested, old.scheduledDate ?? null];
    }
    if (requested > today2) return [today2, requested];
    return [requested, null];
  }
  var blank = (s) => !s || !String(s).trim();
  var clean = (s, max) => [...String(s ?? "").trim()].slice(0, max).join("");
  var sameName = (a, b) => a.toLowerCase() === b.toLowerCase();
  var intOf = (s) => {
    const t = String(s ?? "").trim();
    return /^[+-]?\d{1,9}$/.test(t) ? parseInt(t, 10) : null;
  };
  var catsOf = (s, k) => s.cats[k];
  var withCats = (s, k, list2) => ({ ...s, cats: { ...s.cats, [k]: list2 } });
  function goalTx(goalName, goalId, moved, accountId, date, prefix = null) {
    const label = prefix ?? (moved > 0 ? "Meta" : "Retirada da meta");
    return tx({
      id: newId(),
      kind: moved > 0 ? "expense" : "income",
      value: Math.abs(moved),
      date,
      desc: [...`${label} › ${goalName}`].slice(0, 200).join(""),
      category: GOAL_CAT,
      paid: true,
      accountId,
      goalId
    });
  }
  var foldName = (s) => String(s ?? "").normalize("NFD").replace(/\p{Mn}+/gu, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  var DEBT_CATEGORY = "Dívidas";
  var DEBT_NAMES = /* @__PURE__ */ new Set(["dividas", "divida", "emprestimo", "emprestimos", "financiamento", "financiamentos"]);
  var PAYMENT_LIKE_NAMES = /* @__PURE__ */ new Set(["cartao de credito", "cartao", "limite especial", "cheque especial"]);
  var FEATURES = [
    { id: "metas", title: "Metas", desc: "Guardar dinheiro para um objetivo", group: "Planejamento" },
    { id: "limites", title: "Limites por categoria", desc: "Avisos quando um gasto passa do limite", group: "Planejamento" },
    { id: "recorrencias", title: "Recorrências", desc: "Contas e receitas que se repetem todo mês", group: "Planejamento" },
    { id: "dividas", title: "Dívidas", desc: "Empréstimos e financiamentos em Meu dinheiro", group: "Planejamento" },
    { id: "cartoes", title: "Cartões de crédito", desc: "Cartões, faturas, limite e estorno", group: "Cartões e contas" },
    { id: "compartilhadas", title: "Despesas compartilhadas", desc: "Dividir uma conta e ver quem já pagou", group: "Cartões e contas" },
    { id: "assistente", title: "Assistente", desc: "Resumo do mês e dicas no Início", group: "Extras" },
    { id: "calendario", title: "Calendário", desc: "Ver os lançamentos por dia", group: "Extras" },
    { id: "simulador", title: 'Simulador "E se...?"', desc: "Testar uma compra antes de fazer", group: "Extras" },
    { id: "rede", title: "Acesso pela rede", desc: "Usar o Finan+ no navegador de outro aparelho", group: "Extras" }
  ];
  var FEATURE_IDS = new Set(FEATURES.map((f2) => f2.id));
  var Features = {
    groups: ["Planejamento", "Cartões e contas", "Extras"],
    byId: (id) => FEATURES.find((f2) => f2.id === id),
    visible: (s, id) => !(s.hiddenFeatures ?? []).includes(id),
    hidden: (s) => FEATURES.filter((f2) => (s.hiddenFeatures ?? []).includes(f2.id)),
    /** só ids conhecidos, sem repetição, na ordem da lista */
    sanitize: (ids) => FEATURES.map((f2) => f2.id).filter((id) => (ids ?? []).includes(id) && FEATURE_IDS.has(id)),
    set: (s, id, visible) => ({ ...s, hiddenFeatures: Features.sanitize(visible ? (s.hiddenFeatures ?? []).filter((x) => x !== id) : [...s.hiddenFeatures ?? [], id]) }),
    /** aviso ao ocultar um recurso que tem dados (mesmas regras do Android); null = nada a avisar */
    hideWarning(s, id, today2) {
      switch (id) {
        case "cartoes": {
          const open = s.cards.reduce((n, c) => n + Finance.cardStatus(s, c, today2).invoices.filter((i) => i.open > 0).length, 0);
          if (open > 0) return `${open === 1 ? "Você tem 1 fatura em aberto. Ela continua" : `Você tem ${open} faturas em aberto. Elas continuam`} no "Falta pagar", no saldo previsto e nos próximos vencimentos.`;
          return s.cards.length ? "Seus cartões e as compras feitas neles continuam guardados e entram nos relatórios." : null;
        }
        case "metas":
          return s.goals.length ? "Suas metas continuam guardadas, e o dinheiro reservado nelas continua fora do saldo das contas." : null;
        case "recorrencias":
          return s.recurring.length ? "As recorrências cadastradas continuam sendo lançadas todo mês. Para parar uma, exclua em Recorrências antes de ocultar." : null;
        case "limites":
          return s.limits.size ? "Os limites cadastrados ficam guardados, mas os avisos de limite deixam de aparecer." : null;
        case "compartilhadas":
          return (s.shared ?? []).length ? "Suas despesas compartilhadas continuam guardadas; só saem da tela." : null;
        default:
          return null;
      }
    }
  };
  var Ops = {
    /** d: {kind, desc, value, category, date, paid, accountId, cardId, reps, repsMode:'TOTAL'|'EACH', recurring, refund}
     *  refund = estorno no cartão (ESTORNOS.md): só despesa no cartão, sem parcelas nem repetição; gravado com valor negativo */
    /** Novos lançamentos só vêm como realizados por padrão quando a data é hoje. */
    defaultPaid: (date, today2) => date === today2,
    saveTx(s, editId, d, today2 = todayStr()) {
      const value = Money.parse(d.value);
      const isC = d.kind === "expense" && !!d.cardId;
      if (value == null || value <= 0) return err("Informe um valor maior que zero. Ex.: 59,90", "Valor inválido");
      if (!validDate(d.date)) return err("Informe uma data válida.", "Data inválida");
      if (isC && !card(s, d.cardId)) return err("Cadastre um cartão em Meu dinheiro antes de lançar no cartão.", "Sem cartão");
      if (d.refund && !isC) return err('O estorno é um valor devolvido na fatura: escolha o cartão em "Pagar com".', "Estorno no cartão");
      if (d.refund && ((d.reps || 1) > 1 || d.recurring)) return err("Estorno não tem parcelas nem repetição. Lance cada estorno no dia em que ele apareceu na fatura.", "Estorno no cartão");
      const signed = d.refund ? -value : value;
      const accountId = account(s, d.accountId) ? d.accountId : s.accounts[0].id;
      const category = blank(d.category) ? catsOf(s, d.kind)[0] : d.category;
      const desc = clean(d.desc, 200) || category;
      const cardId = isC ? d.cardId : "";
      const paid = isC || !!d.paid;
      const note3 = d.note === void 0 ? null : cleanNote(d.note);
      if (editId != null) {
        const t = s.txs.find((x) => x.id === editId);
        if (!t) return err("Lançamento não encontrado.");
        if (isGoal(t)) return err("Este lançamento é de uma meta. Para mudar o valor, guarde ou retire pela meta; ou exclua o lançamento.", "Lançamento de meta");
        if (isTransfer(t)) return err("Este lançamento é uma transferência entre contas. Edite pela própria transferência.", "Transferência");
        let upd;
        if (t.cardPayment) upd = { ...t, desc, value, category, date: d.date, accountId, paid: true };
        else {
          const [date, scheduledDate2] = transactionDates(t, d.date, paid, isC, today2);
          const cc2 = isC ? card(s, cardId) : null;
          let invoice = null;
          if (cc2) {
            const want = d.invoiceSet ? d.invoice ?? null : t.cardId === cardId ? t.invoice ?? null : null;
            invoice = want != null && want !== Finance.invoiceYm(cc2, date) ? want : null;
          }
          upd = { ...t, kind: d.kind, desc, value: signed, category, date, paid, accountId, cardId, scheduledDate: scheduledDate2, invoice };
        }
        if (note3 != null) upd.note = note3;
        let shift = 0;
        if (d.invoiceSet && t.cardId && upd.cardId === t.cardId && t.groupId) {
          const c = card(s, t.cardId);
          if (c) shift = Finance.txInvoiceYm(c, upd) - Finance.invoiceYm(c, upd.date) - (Finance.txInvoiceYm(c, t) - Finance.invoiceYm(c, t.date));
        }
        const later = new Set(shift ? Ops.laterInGroup(s, t).map((x) => x.id) : []);
        return ok({ ...s, txs: s.txs.map((x) => x.id === editId ? upd : later.has(x.id) ? Ops.shiftInvoice(s, x, shift) : x) });
      }
      const n = Math.min(60, Math.max(1, d.reps || 1));
      if (n > 1 && d.recurring) return err("Escolha parcelas ou repetição mensal, não os dois.", "Revise o lançamento");
      const [entryDate, scheduledDate] = transactionDates(null, d.date, paid, isC, today2);
      const cc = isC ? card(s, cardId) : null;
      const invShift = cc && d.invoiceSet && d.invoice != null ? d.invoice - Finance.invoiceYm(cc, entryDate) : 0;
      const invoiceFor = (day) => cc && invShift ? Finance.invoiceYm(cc, day) + invShift : null;
      const base2 = tx({ id: newId(), kind: d.kind, value: signed, date: entryDate, desc, category, paid, accountId, cardId, scheduledDate, note: note3 ?? "", invoice: invoiceFor(entryDate) });
      let added;
      if (n > 1) {
        const values = d.repsMode === "EACH" ? Array(n).fill(value) : Finance.splitInstallments(value, n);
        if (values.some((v) => v <= 0)) return err("O valor é pequeno demais para tantas parcelas.", "Valor inválido");
        const group = newId();
        added = values.map((v, i) => {
          const instPaid = isC || i === 0 && !!d.paid;
          const day = i === 0 ? entryDate : plusMonths(d.date, i);
          return {
            ...base2,
            id: newId(),
            value: v,
            date: day,
            paid: instPaid,
            invoice: invoiceFor(day),
            scheduledDate: i === 0 && instPaid ? scheduledDate : null,
            desc: Ops.parcelDesc(desc, i + 1, n),
            groupId: group,
            parcelN: i + 1,
            parcelTotal: n
          };
        });
      } else added = [base2];
      let rec = s.recurring;
      if (d.recurring) rec = [...rec, { id: newId(), kind: d.kind, desc: [...desc].slice(0, Ops.REC_DESC_MAX).join("").trimEnd(), value, category, accountId, cardId, day: dom(d.date), active: true, start: d.date, last: ymOf(d.date) }];
      return okGrow(s, { ...s, txs: [...s.txs, ...added], recurring: rec });
    },
    TX_DESC_MAX: 200,
    REC_DESC_MAX: 120,
    /** "Notebook (3/10)": corta a descrição antes do sufixo para o total caber em TX_DESC_MAX */
    parcelDesc(desc, n, total) {
      const suffix = ` (${n}/${total})`;
      return [...desc].slice(0, Ops.TX_DESC_MAX - suffix.length).join("").trimEnd() + suffix;
    },
    /** parcelas seguintes da mesma compra no mesmo cartão (pelo número da parcela; sem número, pela data) */
    laterInGroup: (s, t) => !t.groupId ? [] : s.txs.filter((x) => x.id !== t.id && x.groupId === t.groupId && x.cardId === t.cardId && (t.parcelN > 0 && x.parcelN > 0 ? x.parcelN > t.parcelN : x.date > t.date)),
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
      const t = s.txs.find((x) => x.id === id);
      if (!t) return err("Lançamento não encontrado.");
      if (!t.cardId || t.kind !== "expense") return err("Só compras no cartão têm fatura.", "Mover de fatura");
      if (!card(s, t.cardId)) return err("O cartão desta compra não existe mais.", "Mover de fatura");
      if (!Number.isInteger(months) || months === 0 || Math.abs(months) > 24) return err("Escolha a fatura anterior ou a seguinte.", "Mover de fatura");
      const ids = /* @__PURE__ */ new Set([t.id, ...Ops.laterInGroup(s, t).map((x) => x.id)]);
      return ok({ ...s, txs: s.txs.map((x) => ids.has(x.id) ? Ops.shiftInvoice(s, x, months) : x) });
    },
    laterParcels(s, id) {
      const t = s.txs.find((x) => x.id === id);
      if (!t || !t.groupId) return [];
      return s.txs.filter((x) => x.groupId === t.groupId && x.id !== t.id && x.date >= t.date);
    },
    deleteTx(s, id, withLater) {
      const ids = /* @__PURE__ */ new Set([id, ...withLater ? Ops.laterParcels(s, id).map((x) => x.id) : []]);
      const tr = s.txs.find((x) => x.id === id);
      if (tr && isTransfer(tr)) {
        for (const x of s.txs) if (x.transferId === tr.transferId) ids.add(x.id);
      }
      let goals = s.goals;
      for (const t of s.txs) {
        if (!ids.has(t.id) || !isGoal(t)) continue;
        goals = goals.map((g) => g.id !== t.goalId ? g : { ...g, saved: Math.max(0, t.kind === "expense" ? g.saved - t.value : g.saved + t.value) });
      }
      return { ...s, txs: s.txs.filter((x) => !ids.has(x.id)), goals };
    },
    /**
     * Cria ou edita ([transferId]) uma transferência: sai de [fromId] e entra em [toId], com o mesmo valor e data,
     * sempre realizada (transferência futura não existe: o saldo mudaria antes da hora). Não é receita nem despesa.
     */
    saveTransfer(s, transferId, fromId, toId, value, date, desc, today2 = todayStr()) {
      if (s.accounts.length < 2) return err("Cadastre outra conta em Meu dinheiro para transferir entre elas.", "Uma conta só");
      const v = Money.parse(value);
      if (v == null || v <= 0) return err("Informe um valor maior que zero. Ex.: 250,00", "Valor inválido");
      if (!validDate(date)) return err("Informe uma data válida.", "Data inválida");
      if (date > today2) return err("A transferência entra no saldo na hora. Lance no dia em que ela acontecer.", "Data no futuro");
      if (!account(s, fromId) || !account(s, toId)) return err("Escolha a conta de origem e a de destino.", "Conta não encontrada");
      if (fromId === toId) return err("A conta de origem e a de destino precisam ser diferentes.", "Mesma conta");
      const text = Transfers.desc(desc);
      if (transferId != null) {
        const l = Transfers.legs(s, transferId);
        if (!l) return err("Transferência não encontrada.");
        const out = { ...l.out, value: v, date, desc: text, accountId: fromId }, into = { ...l.into, value: v, date, desc: text, accountId: toId };
        return ok({ ...s, txs: s.txs.map((x) => x.id === out.id ? out : x.id === into.id ? into : x) });
      }
      const tid = newId();
      const leg = (kind, accountId) => tx({ id: newId(), kind, value: v, date, desc: text, category: TRANSFER_CAT, paid: true, accountId, transferId: tid });
      return okGrow(s, { ...s, txs: [...s.txs, leg("expense", fromId), leg("income", toId)] });
    },
    /** Compra no cartão e pagamento de fatura não alternam pago/pendente: desmarcar um pagamento de fatura reabria
     *  a fatura e deixava o pagamento pendente, descontando o mesmo valor duas vezes (igual ao app Android 1.1.1). */
    canTogglePaid: (t) => !isCard(t) && isFlow(t) && !isProjected(t),
    /** Ao confirmar, a data vira a de hoje e a original fica como prevista; ao voltar a pendente, a prevista é restaurada. */
    togglePaid: (s, id, today2 = todayStr()) => ({ ...s, txs: s.txs.map((x) => {
      if (x.id !== id || !Ops.canTogglePaid(x)) return x;
      if (x.paid) return { ...x, paid: false, date: x.scheduledDate ?? x.date, scheduledDate: null };
      return { ...x, paid: true, scheduledDate: x.date !== today2 ? x.date : null, date: today2 };
    }) }),
    /**
     * [move]: quanto guardar (positivo) ou retirar (negativo) agora. Com [fromAccount], o valor sai da conta [accountId]
     * (ou volta para ela) num lançamento de reserva para meta, que não conta como despesa nem receita.
     * Sem [fromAccount], só o valor guardado na meta muda (como antes da 1.7.0 do Android).
     */
    saveGoal(s, id, name, target, move, deadline, monthly, fromAccount = false, accountId = "", today2 = todayStr()) {
      const n = clean(name, 60), t = Money.parse(target), m3 = blank(monthly) ? 0 : Money.parse(monthly);
      if (!n) return err("Informe o nome da meta.");
      if (t == null || t <= 0) return err("Informe um valor de meta maior que zero. Ex.: 1500,50");
      if (m3 == null || m3 < 0) return err("Contribuição mensal inválida.");
      const mv = blank(move) ? 0 : Money.parse(move);
      if (mv == null) return err("Valor a guardar inválido.");
      if (deadline && !validDate(deadline)) return err("Informe um prazo válido ou deixe em branco.");
      if (id == null) return okGrow(s, { ...s, goals: [...s.goals, { id: newId(), name: n, target: t, saved: 0, deadline: deadline || null, monthly: m3 }] });
      const old = s.goals.find((g) => g.id === id);
      if (!old) return err("Meta não encontrada.");
      const sum4 = old.saved + mv;
      if (!Number.isSafeInteger(sum4)) return err("O valor guardado excede o limite seguro.", "Limite financeiro excedido");
      const saved = Math.max(0, sum4);
      if (saved > MAX_ABS_CENTS) return err("O valor guardado excede o limite seguro.", "Limite financeiro excedido");
      const goals = s.goals.map((g) => g.id === id ? { ...g, name: n, target: t, deadline: deadline || null, monthly: m3, saved } : g);
      const moved = saved - old.saved;
      if (!fromAccount || moved === 0) return ok({ ...s, goals });
      const acc = account(s, accountId) ? accountId : s.accounts[0].id;
      return okGrow(s, { ...s, goals, txs: [...s.txs, goalTx(n, id, moved, acc, today2)] });
    },
    /** Quanto desta meta saiu das contas pelo Finan+ e ainda não voltou (o que volta ao excluir a meta). */
    goalFromAccounts(s, id) {
      const g = s.goals.find((x) => x.id === id);
      if (!g) return 0;
      const net = s.txs.filter((t) => t.goalId === id).reduce((n, t) => n + (t.kind === "expense" ? t.value : -t.value), 0);
      return Math.min(Math.max(net, 0), g.saved);
    },
    /** Exclui a meta. O que saiu das contas para ela volta para a conta do último depósito (lançamento
     *  "Meta excluída › nome"); os lançamentos antigos ficam no histórico. */
    deleteGoal(s, id, today2 = todayStr()) {
      const g = s.goals.find((x) => x.id === id);
      if (!g) return s;
      const back = Ops.goalFromAccounts(s, id);
      const rest = { ...s, goals: s.goals.filter((x) => x.id !== id) };
      if (back <= 0) return rest;
      let last = null;
      for (const t of s.txs) if (t.goalId === id && t.kind === "expense" && (!last || t.date > last.date)) last = t;
      const acc = last && account(s, last.accountId) ? last.accountId : s.accounts[0].id;
      return { ...rest, txs: [...rest.txs, goalTx(g.name, id, -back, acc, today2, "Meta excluída")] };
    },
    saveAccount(s, id, name, initial) {
      const n = clean(name, 40), ini = blank(initial) ? 0 : Money.parse(initial);
      if (!n) return err("Informe o nome da conta.");
      if (ini == null) return err("Saldo inicial inválido. Ex.: 1.250,00 ou -300");
      if (id == null) return okGrow(s, { ...s, accounts: [...s.accounts, { id: newId(), name: n, initial: ini }] });
      return ok({ ...s, accounts: s.accounts.map((a) => a.id === id ? { ...a, name: n, initial: ini } : a) });
    },
    deleteAccount(s, id) {
      if (s.accounts.length <= 1) return err("Mantenha pelo menos uma conta.", "Conta necessária");
      if (s.txs.some((t) => t.accountId === id && !isCard(t))) return err("Mova ou exclua os lançamentos desta conta antes.", "Conta em uso");
      if (s.recurring.some((r) => r.accountId === id && !r.cardId)) return err("Há recorrências usando esta conta. Edite ou exclua essas recorrências antes.", "Conta em uso");
      const rest = s.accounts.filter((a) => a.id !== id), first = rest[0].id;
      return ok({
        ...s,
        accounts: rest,
        txs: s.txs.map((t) => t.accountId === id ? { ...t, accountId: first } : t),
        recurring: s.recurring.map((r) => r.accountId === id ? { ...r, accountId: first } : r)
      });
    },
    saveCard(s, id, name, limit, close, due2) {
      const n = clean(name, 40), lim = blank(limit) ? 0 : Money.parse(limit), c = intOf(close), d = intOf(due2);
      if (!n) return err("Informe o nome do cartão.");
      if (lim == null || lim < 0) return err("Limite inválido.");
      if (c == null || d == null || c < 1 || c > 31 || d < 1 || d > 31) return err("Os dias de fechamento e vencimento devem estar entre 1 e 31.");
      if (id == null) return okGrow(s, { ...s, cards: [...s.cards, { id: newId(), name: n, limit: lim, close: c, due: d }] });
      return ok({ ...s, cards: s.cards.map((x) => x.id === id ? { ...x, name: n, limit: lim, close: c, due: d } : x) });
    },
    deleteCard(s, id) {
      if (s.txs.some((t) => t.cardId === id || t.cardPayment === id)) return err("Este cartão tem compras ou pagamentos registrados. Exclua esses lançamentos antes de excluir o cartão.", "Cartão em uso");
      if (s.recurring.some((r) => r.cardId === id)) return err("Há recorrências usando este cartão. Edite ou exclua essas recorrências antes.", "Cartão em uso");
      return ok({ ...s, cards: s.cards.filter((c) => c.id !== id) });
    },
    payInvoice(s, cardId, value, accountId, date) {
      const c = card(s, cardId);
      if (!c) return err("Cartão não encontrado.");
      const v = Money.parse(value);
      if (v == null || v <= 0) return err("Informe um valor maior que zero.");
      if (!validDate(date)) return err("Informe uma data válida.");
      const acc = account(s, accountId) ? accountId : s.accounts[0].id;
      return okGrow(s, { ...s, txs: [...s.txs, tx({ id: newId(), kind: "expense", value: v, date, desc: `Pagamento fatura ${c.name}`, category: CARD_PAYMENT_CAT, paid: true, accountId: acc, cardPayment: c.id })] });
    },
    saveRecurring(s, id, kind, desc, value, day, category, accountId, cardId, active, start, today2) {
      const ds = clean(desc, 120), v = Money.parse(value), dd = intOf(day);
      if (!ds) return err("Informe uma descrição.");
      if (v == null || v <= 0) return err("Informe um valor maior que zero.");
      if (dd == null || dd < 1 || dd > 31) return err("O dia deve estar entre 1 e 31.");
      const acc = account(s, accountId) ? accountId : s.accounts[0].id;
      const cd = kind === "expense" && card(s, cardId) ? cardId : "";
      const cat = blank(category) ? catsOf(s, kind)[0] : category;
      let next;
      if (id == null) {
        if (!validDate(start)) return err("Informe a data de início.");
        next = { ...s, recurring: [...s.recurring, { id: newId(), kind, desc: ds, value: v, category: cat, accountId: acc, cardId: cd, day: dd, active: true, start, last: null }] };
      } else next = { ...s, recurring: s.recurring.map((r) => r.id === id ? {
        ...r,
        kind,
        desc: ds,
        value: v,
        day: dd,
        category: cat,
        accountId: acc,
        cardId: cd,
        active,
        last: !r.active && active ? Ops.resumedLast(r.last, today2) : r.last
      } : r) };
      return okGrow(s, Finance.generateRecurring(next, today2)[0]);
    },
    /** Ao reativar uma recorrência pausada, os meses parados não geram lançamento: retoma a partir do mês atual.
     *  (Antes, reativar em outubro uma recorrência pausada em março criava 7 lançamentos pendentes de uma vez.) */
    resumedLast: (last, today2) => {
      const prev = ymOf(today2) - 1;
      return last != null && last > prev ? last : prev;
    },
    deleteRecurring: (s, id) => ({ ...s, recurring: s.recurring.filter((r) => r.id !== id) }),
    saveLimit(s, old, category, value) {
      const v = Money.parse(value);
      if (blank(category)) return err("Escolha uma categoria.");
      if (v == null || v <= 0) return err("Informe um valor maior que zero.");
      const m3 = new Map(s.limits);
      if (old != null && old !== category) m3.delete(old);
      m3.set(category, v);
      return ok({ ...s, limits: m3 });
    },
    deleteLimit: (s, category) => {
      const m3 = new Map(s.limits);
      m3.delete(category);
      return { ...s, limits: m3 };
    },
    /**
     * Nomes que a migração de categorias (TxForm.migrate) tiraria da lista de despesas logo depois de salvar:
     * a categoria "sumia" sem aviso (Android 1.14, PR #38). Agora o app explica na hora. null = nome permitido.
     */
    reservedCategoryName(kind, name) {
      if (kind !== "expense") return null;
      const f2 = foldName(name);
      if (DEBT_NAMES.has(f2) && f2 !== foldName(DEBT_CATEGORY)) return err(`Use a categoria ${DEBT_CATEGORY} para empréstimos e financiamentos.`, "Nome reservado");
      if (PAYMENT_LIKE_NAMES.has(f2)) return err("Cartão e limite especial agora são formas de pagamento. Escolha o cartão em “Pagar com” na hora do lançamento.", "Nome reservado");
      return null;
    },
    addCategory(s, kind, name) {
      const n = clean(name, 40);
      if (!n) return err("Digite o nome da categoria.", "Nome vazio");
      const reserved = Ops.reservedCategoryName(kind, n);
      if (reserved) return reserved;
      if (catsOf(s, kind).some((c) => sameName(c, n))) return err("Essa categoria já existe.", "Categoria duplicada");
      return okGrow(s, withCats(s, kind, [...catsOf(s, kind), n]));
    },
    renameCategory(s, kind, old, name) {
      const n = clean(name, 40);
      if (!n) return err("Informe um nome.", "Nome vazio");
      if (n === old) return ok(s);
      const reserved = Ops.reservedCategoryName(kind, n);
      if (reserved) return reserved;
      if (catsOf(s, kind).some((c) => c !== old && sameName(c, n))) return err("Essa categoria já existe.", "Categoria duplicada");
      let limits = s.limits;
      if (kind === "expense" && s.limits.has(old)) {
        limits = new Map(s.limits);
        const v = limits.get(old);
        limits.delete(old);
        limits.set(n, v);
      }
      return ok({
        ...withCats(s, kind, catsOf(s, kind).map((c) => c === old ? n : c)),
        txs: s.txs.map((t) => t.kind === kind && t.category === old ? { ...t, category: n } : t),
        recurring: s.recurring.map((r) => r.kind === kind && r.category === old ? { ...r, category: n } : r),
        limits
      });
    },
    checkDeleteCategory(s, kind, name) {
      if (catsOf(s, kind).length <= 1) return err(`Mantenha pelo menos uma categoria de ${kind === "expense" ? "despesa" : "receita"}.`, "Categoria necessária");
      if (s.recurring.some((r) => r.kind === kind && r.category === name)) return err("Esta categoria está sendo usada por uma recorrência. Altere ou exclua a recorrência primeiro.", "Categoria em uso");
      return ok(s);
    },
    deleteCategory(s, kind, name) {
      const limits = new Map(s.limits);
      if (kind === "expense") limits.delete(name);
      return { ...withCats(s, kind, catsOf(s, kind).filter((c) => c !== name)), limits };
    },
    categoryUseCount: (s, kind, name) => s.txs.filter((t) => t.kind === kind && t.category === name).length
  };
  var BACKUP_VERSION = 5;
  var BACKUP_MAX_BYTES = 30 * 1024 * 1024;
  var ID_RE = /^[A-Za-z0-9_.-]{1,48}$/;
  var YM_RE = /^\d{4}-(0[1-9]|1[0-2])$/;
  var BackupError = class extends Error {
  };
  var isObj = (v) => v != null && typeof v === "object" && !Array.isArray(v);
  var numToString = (d) => String(d);
  function str(v, max = 120) {
    const s = typeof v === "string" ? v : typeof v === "number" && Number.isFinite(v) ? numToString(v) : "";
    return [...s.trim()].slice(0, max).join("");
  }
  var NUM_RE = /^[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?$/;
  function num(v) {
    if (typeof v === "number") return Number.isFinite(v) ? v : null;
    if (typeof v === "string") {
      const t = v.trim();
      if (!NUM_RE.test(t)) return null;
      const n = parseFloat(t);
      return Number.isFinite(n) ? n : null;
    }
    if (typeof v === "boolean") return v ? 1 : 0;
    return null;
  }
  var MAX_ABS_CENTS = 999999999999999;
  function centsFromDecimal(text) {
    const m3 = /^([+-]?)(\d*)(?:\.(\d*))?(?:[eE]([+-]?\d+))?$/.exec(String(text).trim());
    if (!m3 || !m3[2] && !m3[3]) return null;
    const exp = m3[4] ? parseInt(m3[4], 10) : 0;
    if (Math.abs(exp) > 400) return null;
    let digits2 = (m3[2] || "") + (m3[3] || "");
    let point = (m3[2] || "").length + exp + 2;
    digits2 = digits2.replace(/^0+(?=\d)/, (s) => {
      point -= s.length;
      return "";
    });
    if (point <= 0) {
      digits2 = "0".repeat(1 - point) + digits2;
      point = 1;
    }
    const intPart = digits2.slice(0, point).padEnd(point, "0"), next = digits2[point] ?? "0";
    if (intPart.replace(/^0+/, "").length > 16) return null;
    let c = parseInt(intPart || "0", 10) + (next >= "5" ? 1 : 0);
    if (!Number.isSafeInteger(c) || c > MAX_ABS_CENTS) return null;
    return m3[1] === "-" && c !== 0 ? -c : c;
  }
  var cents = (v) => {
    if (typeof v === "boolean") return 0;
    if (typeof v === "number") return Number.isFinite(v) ? centsFromDecimal(String(v)) ?? 0 : 0;
    if (typeof v === "string") return NUM_RE.test(v.trim()) ? centsFromDecimal(v) ?? 0 : 0;
    return 0;
  };
  var intIn = (v, a, b, def) => {
    const n = num(v);
    if (n == null) return def;
    const r = Math.round(n);
    return r >= a && r <= b ? r : def;
  };
  var safeId = (v) => {
    const s = typeof v === "number" && Number.isFinite(v) ? numToString(v) : typeof v === "string" ? v : "";
    return ID_RE.test(s) ? s : "";
  };
  var parseDate = (v) => validDate(v) ? v : null;
  var parseYm = (v) => typeof v === "string" && YM_RE.test(v) ? ymOf(v + "-01") : null;
  function normalize(raw, { enforceLimits = true } = {}) {
    if (!isObj(raw)) throw new BackupError("Formato inválido");
    if (!Array.isArray(raw.txs)) throw new BackupError("Backup sem lista de lançamentos");
    const tooMany = (list2, max, what) => {
      if (enforceLimits && Array.isArray(list2) && list2.length > max) throw new BackupError(`${what} no backup`);
    };
    tooMany(raw.txs, LIMITS.txs, "Muitos lançamentos");
    tooMany(raw.accounts, LIMITS.accounts, "Muitas contas");
    tooMany(raw.cards, LIMITS.cards, "Muitos cartões");
    tooMany(raw.recurring, LIMITS.recurring, "Muitas recorrências");
    tooMany(raw.goals, LIMITS.goals, "Muitas metas");
    tooMany(raw.shared, LIMITS.shared, "Muitas despesas compartilhadas");
    if (isObj(raw.cats)) for (const k of ["income", "expense"]) tooMany(raw.cats[k], LIMITS.categoriesPerKind, "Muitas categorias");
    const d = { txs: 0, goals: 0, accounts: 0, cards: 0, recurring: 0, shared: 0 };
    const used = /* @__PURE__ */ new Set();
    const idFor = (v) => {
      let id = safeId(v);
      if (!id || used.has(id)) id = newId();
      used.add(id);
      return id;
    };
    const accMap = /* @__PURE__ */ new Map(), cardMap = /* @__PURE__ */ new Map();
    const rawId = (v) => typeof v === "number" && Number.isFinite(v) ? numToString(v) : typeof v === "string" ? v.trim() : "";
    const cats = { expense: [...DEFAULT_EXPENSE], income: [...DEFAULT_INCOME] };
    if (isObj(raw.cats)) for (const k of ["income", "expense"]) {
      const list2 = raw.cats[k];
      if (!Array.isArray(list2)) continue;
      const seen = /* @__PURE__ */ new Set(), out = [];
      for (const x of list2) {
        const n = str(x, 40);
        if (n && !seen.has(n.toLowerCase())) {
          seen.add(n.toLowerCase());
          out.push(n);
        }
      }
      if (out.length) cats[k] = out;
    }
    const accounts = [];
    if (Array.isArray(raw.accounts)) for (const x of raw.accounts) {
      if (!isObj(x) || !str(x.name, 40)) {
        d.accounts++;
        continue;
      }
      const id = idFor(x.id), r = rawId(x.id);
      if (r && !accMap.has(r)) accMap.set(r, id);
      accounts.push({ id, name: str(x.name, 40), initial: cents(x.initial) });
    }
    if (!accounts.length) {
      used.add(MAIN_ACCOUNT);
      accounts.push({ id: MAIN_ACCOUNT, name: "Conta principal", initial: 0 });
    }
    const accIds = new Set(accounts.map((a) => a.id)), firstAcc = accounts[0].id;
    const accOf = (v) => {
      const r = rawId(v);
      return accMap.get(r) ?? (accIds.has(r) ? r : firstAcc);
    };
    const cards = [];
    if (Array.isArray(raw.cards)) for (const x of raw.cards) {
      if (!isObj(x) || !str(x.name, 40)) {
        d.cards++;
        continue;
      }
      const id = idFor(x.id), r = rawId(x.id);
      if (r && !cardMap.has(r)) cardMap.set(r, id);
      cards.push({ id, name: str(x.name, 40), limit: Math.max(0, cents(x.limit)), close: intIn(x.close, 1, 31, 5), due: intIn(x.due, 1, 31, 12) });
    }
    const cardIds = new Set(cards.map((c) => c.id));
    const cardOf = (v) => {
      const r = rawId(v);
      return !r ? "" : cardMap.get(r) ?? (cardIds.has(r) ? r : "");
    };
    const kindOf = (v) => v === "income" || v === "expense" ? v : null;
    const recurring = [];
    if (Array.isArray(raw.recurring)) for (const o of raw.recurring) {
      const kind = isObj(o) ? kindOf(o.kind) : null, value = isObj(o) ? cents(o.value) : 0;
      if (!isObj(o) || !kind || value <= 0 || !str(o.desc)) {
        d.recurring++;
        continue;
      }
      recurring.push({
        id: idFor(o.id),
        kind,
        desc: str(o.desc),
        value,
        category: str(o.category, 40) || cats[kind][0],
        accountId: accOf(o.accountId),
        cardId: kind === "expense" ? cardOf(o.cardId) : "",
        day: intIn(o.day, 1, 31, 1),
        active: o.active !== false,
        start: parseDate(o.start),
        last: parseYm(o.last)
      });
    }
    const txs = [];
    for (const o of raw.txs) {
      const kind = isObj(o) ? kindOf(o.kind) : null, value = isObj(o) ? cents(o.value) : 0, date = isObj(o) ? parseDate(o.date) : null;
      if (!isObj(o) || !kind || value === 0 || !date) {
        d.txs++;
        continue;
      }
      const cardId = kind === "expense" ? cardOf(o.cardId) : "";
      if (value < 0 && (!cardId || o.parcel != null)) {
        d.txs++;
        continue;
      }
      const cardPayment = kind === "expense" && !cardId ? cardOf(o.cardPayment) : "";
      const p = isObj(o.parcel) ? o.parcel : null;
      const pTotal = p ? intIn(p.total, 1, 120, 0) : 0, pN = p ? intIn(p.n, 1, 120, 0) : 0;
      const okP = pTotal > 0 && pN >= 1 && pN <= pTotal;
      const paid = cardId ? true : o.paid !== false;
      const goalId = !cardId && !cardPayment ? safeId(o.goalId) : "";
      const transferId = !cardId && !cardPayment && !goalId ? safeId(o.transferId) : "";
      const scheduledDate = paid && !cardId && !cardPayment && !goalId && !transferId ? parseDate(o.scheduledDate) : null;
      txs.push(tx({
        id: idFor(o.id),
        kind,
        value,
        date,
        desc: str(o.desc, 200) || "Sem descrição",
        category: str(o.category, 40) || (cardPayment ? CARD_PAYMENT_CAT : goalId ? GOAL_CAT : transferId ? TRANSFER_CAT : "Outros"),
        paid: paid || !!goalId || !!transferId,
        accountId: accOf(o.accountId),
        cardId,
        cardPayment,
        recurringId: safeId(o.recurringId),
        groupId: safeId(o.groupId),
        parcelN: okP ? pN : 0,
        parcelTotal: okP ? pTotal : 0,
        scheduledDate,
        goalId,
        transferId,
        note: cleanNote(o.note),
        // fatura escolhida à mão (FATURA-DA-COMPRA.md): só em compra no cartão
        invoice: cardId ? parseYm(o.invoice) : null
      }));
    }
    const goals = [];
    if (Array.isArray(raw.goals)) for (const g of raw.goals) {
      const target = isObj(g) ? cents(g.target) : 0;
      if (!isObj(g) || !str(g.name, 60) || target <= 0) {
        d.goals++;
        continue;
      }
      goals.push({ id: idFor(g.id), name: str(g.name, 60), target, saved: Math.max(0, cents(g.saved)), deadline: parseDate(g.deadline), monthly: Math.max(0, cents(g.monthly)) });
    }
    const shared = [];
    if (Array.isArray(raw.shared)) for (const x of raw.shared) {
      const e = normalizeShared(isObj(x) ? x : null, idFor);
      if (e) shared.push(e);
      else d.shared++;
    }
    const limits = /* @__PURE__ */ new Map();
    if (isObj(raw.limits)) for (const [k, v] of Object.entries(raw.limits)) {
      const c = [...k.trim()].slice(0, 40).join(""), n = cents(v);
      if (c && n > 0) limits.set(c, n);
    }
    const al = num(raw.autoLock), autoLock = al != null && AUTOLOCK_OPTIONS.includes(Math.round(al)) ? Math.round(al) : 0;
    const hiddenFeatures = Features.sanitize(Array.isArray(raw.hiddenFeatures) ? raw.hiddenFeatures : []);
    const state = { txs: Transfers.sanitize(txs), goals, accounts, cards, recurring, cats, limits, privacy: raw.privacy === true, autoLock, theme: themeOf(raw.theme), shared, hiddenFeatures };
    if (!hasSafeMoneyTotals(state)) throw new BackupError("O total dos valores excede o limite seguro");
    const bv = num(raw.backupVersion), version = bv != null && bv >= 0 && bv <= 2147483647 ? Math.round(bv) : null;
    return {
      state,
      dropped: d,
      droppedTotal: d.txs + d.goals + d.accounts + d.cards + d.recurring + d.shared,
      /** backupVersion do arquivo (null se ausente); newer = feito por uma versão mais nova do Finan+ */
      version,
      newer: (version ?? 0) > BACKUP_VERSION
    };
  }
  var SHARED_LIMITS = { NAME_MAX: 60, PERSON_MAX: 40, NOTE_MAX: 500, PEOPLE_MAX: 50, PAYMENTS_MAX: 500 };
  function normalizeShared(o, idFor) {
    if (!o) return null;
    const L = SHARED_LIMITS;
    const name = str(o.name, L.NAME_MAX), total = cents(o.total), date = parseDate(o.date);
    if (!name || total <= 0 || !date) return null;
    if (!Array.isArray(o.people)) return null;
    const idMap = /* @__PURE__ */ new Map(), people = [];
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
    const e = {
      id: idFor(o.id),
      name,
      total,
      date,
      payerId,
      people,
      split: o.split === "custom" ? "custom" : "equal",
      note: str(o.note, L.NOTE_MAX),
      receipt,
      receiptType: receipt ? str(o.receiptType, 60) : "",
      payments: []
    };
    const left = new Map(people.map((p) => [p.id, p.id === payerId ? 0 : p.share]));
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
  function parseBackup(text, opts) {
    if (typeof text !== "string") throw new BackupError("Arquivo vazio");
    if (text.length > BACKUP_MAX_BYTES) throw new BackupError("Arquivo grande demais");
    if (text.charCodeAt(0) === 65279) text = text.slice(1);
    let depth = 0, inStr = false, escp = false;
    for (let i = 0; i < text.length; i++) {
      const c = text[i];
      if (inStr) {
        if (escp) escp = false;
        else if (c === "\\") escp = true;
        else if (c === '"') inStr = false;
        continue;
      }
      if (c === '"') inStr = true;
      else if (c === "{" || c === "[") {
        if (++depth > 64) throw new BackupError("JSON inválido: aninhamento excessivo");
      } else if (c === "}" || c === "]") depth--;
    }
    let raw;
    try {
      raw = JSON.parse(text);
    } catch (e) {
      throw new BackupError("JSON inválido: " + e.message);
    }
    return normalize(raw, opts);
  }
  function toJson(s, meta, opts = {}) {
    const R = (c) => `\0R${Money.reaisJson(c)}\0`;
    const o = {
      txs: s.txs.map((t) => {
        const x = { id: t.id, kind: t.kind, value: R(t.value), date: t.date, desc: t.desc, category: t.category, paid: t.paid, accountId: t.accountId, cardId: t.cardId };
        if (t.cardPayment) x.cardPayment = t.cardPayment;
        if (t.recurringId) x.recurringId = t.recurringId;
        if (t.groupId) x.groupId = t.groupId;
        if (t.parcelTotal > 0) x.parcel = { n: t.parcelN, total: t.parcelTotal };
        if (t.scheduledDate) x.scheduledDate = t.scheduledDate;
        if (t.goalId) x.goalId = t.goalId;
        if (t.transferId) x.transferId = t.transferId;
        if (t.note) x.note = t.note;
        if (t.invoice != null && t.cardId) x.invoice = ymStr(t.invoice);
        return x;
      }),
      goals: s.goals.map((g) => ({ id: g.id, name: g.name, target: R(g.target), saved: R(g.saved), deadline: g.deadline || "", monthly: R(g.monthly) })),
      accounts: s.accounts.map((a) => ({ id: a.id, name: a.name, initial: R(a.initial) })),
      cards: s.cards.map((c) => ({ id: c.id, name: c.name, limit: R(c.limit), close: c.close, due: c.due })),
      recurring: s.recurring.map((r) => ({
        id: r.id,
        kind: r.kind,
        desc: r.desc,
        value: R(r.value),
        category: r.category,
        accountId: r.accountId,
        cardId: r.cardId,
        day: r.day,
        active: r.active,
        start: r.start || "",
        last: r.last != null ? ymStr(r.last) : ""
      })),
      cats: { expense: s.cats.expense, income: s.cats.income },
      limits: Object.fromEntries([...s.limits].map(([k, v]) => [k, R(v)])),
      privacy: s.privacy,
      autoLock: s.autoLock,
      theme: s.theme
    };
    const shared = s.shared ?? [];
    const hf = Features.sanitize(s.hiddenFeatures ?? []);
    if (hf.length) o.hiddenFeatures = hf;
    if (shared.length || opts.alwaysShared) o.shared = shared.map((e) => {
      const x = {
        id: e.id,
        name: e.name,
        total: R(e.total),
        date: e.date,
        payer: e.payerId,
        split: e.split,
        note: e.note,
        people: e.people.map((p) => ({ id: p.id, name: p.name, share: R(p.share) })),
        payments: e.payments.map((p) => ({ id: p.id, person: p.personId, value: R(p.value), date: p.date }))
      };
      if (e.receipt) {
        x.receipt = e.receipt;
        x.receiptType = e.receiptType;
      }
      return x;
    });
    o.backupVersion = BACKUP_VERSION;
    if (meta) o._backup = meta;
    return JSON.stringify(o).replace(/"\\u0000R(-?\d+\.\d{2})\\u0000"/g, "$1");
  }

  // js/bill.js
  var SOURCE_LABEL = { boleto: "código do boleto", pix: "Pix copia e cola", text: "texto da fatura" };
  var digitsOf = (s) => String(s ?? "").replace(/\D/g, "");
  function mod10(s) {
    let sum4 = 0, w = 2;
    for (let i = s.length - 1; i >= 0; i--) {
      let p = +s[i] * w;
      if (p > 9) p = Math.floor(p / 10) + p % 10;
      sum4 += p;
      w = w === 2 ? 1 : 2;
    }
    return (10 - sum4 % 10) % 10;
  }
  function weighted11(s) {
    let sum4 = 0, w = 2;
    for (let i = s.length - 1; i >= 0; i--) {
      sum4 += +s[i] * w;
      w = w === 9 ? 2 : w + 1;
    }
    return sum4;
  }
  var mod11Bank = (s) => {
    const dv = 11 - weighted11(s) % 11;
    return dv === 0 || dv === 10 || dv === 11 ? 1 : dv;
  };
  var mod11Utility = (s) => {
    const r = weighted11(s) % 11;
    return r === 0 || r === 1 ? 0 : 11 - r;
  };
  var OLD_BASE = dayNum("1997-10-07");
  var NEW_BASE = dayNum("2022-05-29");
  function dueFromFactor(factor, today2) {
    if (!(factor > 0)) return null;
    const t = dayNum(today2), a = OLD_BASE + factor, b = NEW_BASE + factor;
    return fromDayNum(Math.abs(a - t) <= Math.abs(b - t) ? a : b);
  }
  var SEGMENTS = { 1: "Prefeitura", 2: "Água e esgoto", 3: "Energia elétrica e gás", 4: "Telefone e internet", 5: "Órgão do governo", 6: "Carnê ou cobrança", 7: "Multa de trânsito" };
  var BANKS = {
    "001": "Banco do Brasil",
    "004": "Banco do Nordeste",
    "021": "Banestes",
    "033": "Santander",
    "041": "Banrisul",
    "070": "BRB",
    "077": "Inter",
    "104": "Caixa",
    "197": "Stone",
    "208": "BTG Pactual",
    "212": "Banco Original",
    "237": "Bradesco",
    "260": "Nubank",
    "290": "PagBank",
    "323": "Mercado Pago",
    "336": "C6 Bank",
    "341": "Itaú",
    "380": "PicPay",
    "389": "Mercantil do Brasil",
    "403": "Cora",
    "422": "Safra",
    "655": "Banco Votorantim",
    "748": "Sicredi",
    "756": "Sicoob"
  };
  function bankBarcode(b, today2) {
    if (b[3] !== "9") return null;
    if (mod11Bank(b.slice(0, 4) + b.slice(5)) !== +b[4]) return null;
    const value = parseInt(b.slice(9, 19), 10);
    return { type: "bank", barcode: b, amount: value > 0 ? value : null, due: dueFromFactor(parseInt(b.slice(5, 9), 10), today2), bank: BANKS[b.slice(0, 3)] || null, segment: null };
  }
  function bankLine(d, today2) {
    if (mod10(d.slice(0, 9)) !== +d[9] || mod10(d.slice(10, 20)) !== +d[20] || mod10(d.slice(21, 31)) !== +d[31]) return null;
    return bankBarcode(d.slice(0, 4) + d[32] + d.slice(33, 47) + d.slice(4, 9) + d.slice(10, 20) + d.slice(21, 31), today2);
  }
  function utilityDv(ident, s) {
    return ident === "6" || ident === "7" ? mod10(s) : ident === "8" || ident === "9" ? mod11Utility(s) : null;
  }
  function utilityBarcode(b) {
    const dv = utilityDv(b[2], b.slice(0, 3) + b.slice(4));
    if (dv == null || dv !== +b[3]) return null;
    const value = b[2] === "6" || b[2] === "8" ? parseInt(b.slice(4, 15), 10) : 0;
    return { type: "utility", barcode: b, amount: value > 0 ? value : null, due: null, bank: null, segment: SEGMENTS[b[1]] || null };
  }
  function utilityLine(d) {
    let bc = "";
    for (let i = 0; i < 4; i++) {
      const bl = d.slice(i * 12, i * 12 + 12), dv = utilityDv(d[2], bl.slice(0, 11));
      if (dv == null || dv !== +bl[11]) return null;
      bc += bl.slice(0, 11);
    }
    return utilityBarcode(bc);
  }
  function parseBoleto(input2, today2) {
    const d = digitsOf(input2);
    if (d.length === 47) return bankLine(d, today2);
    if (d.length === 48) return d[0] === "8" ? utilityLine(d) : null;
    if (d.length === 44) return d[0] === "8" ? utilityBarcode(d) : bankBarcode(d, today2);
    return null;
  }
  function crc16(s) {
    let crc = 65535;
    for (const b of new TextEncoder().encode(s)) {
      crc ^= b << 8;
      for (let k = 0; k < 8; k++) crc = crc & 32768 ? (crc << 1 ^ 4129) & 65535 : crc << 1 & 65535;
    }
    return crc.toString(16).toUpperCase().padStart(4, "0");
  }
  function tlv(s) {
    const out = {};
    let i = 0;
    while (i < s.length) {
      if (i + 4 > s.length) return null;
      const id = s.slice(i, i + 2), len = +s.slice(i + 2, i + 4);
      if (!/^\d\d$/.test(s.slice(i + 2, i + 4)) || i + 4 + len > s.length) return null;
      out[id] = s.slice(i + 4, i + 4 + len);
      i += 4 + len;
    }
    return out;
  }
  function parsePix(input2) {
    const s = String(input2 ?? "").trim();
    if (!s.startsWith("000201")) return null;
    const at = s.length - 8;
    if (at < 6 || s.slice(at, at + 4) !== "6304") return null;
    if (crc16(s.slice(0, at + 4)) !== s.slice(at + 4).toUpperCase()) return null;
    const tags = tlv(s);
    if (!tags || !tags["26"]) return null;
    const sub = tlv(tags["26"]);
    if (!sub || String(sub["00"] || "").toLowerCase() !== "br.gov.bcb.pix") return null;
    let amount = null;
    const a = tags["54"];
    if (a && /^\d{1,13}(\.\d{1,2})?$/.test(a)) {
      const [w, f2 = ""] = a.split(".");
      amount = parseInt(w, 10) * 100 + parseInt((f2 + "00").slice(0, 2), 10);
    }
    return { amount: amount > 0 ? amount : null, name: (tags["59"] || "").trim() || null, city: (tags["60"] || "").trim() || null, dynamic: "25" in sub };
  }
  var short = (s) => {
    const t = String(s).replace(/\s+/g, " ").trim();
    return t.length > 90 ? t.slice(0, 87) + "…" : t;
  };
  var fold = (s) => s.toLowerCase().normalize("NFD").replace(/\p{Mn}+/gu, "");
  var fromPixInfo = (p, raw) => ({ amount: p.amount != null ? { value: p.amount, source: "pix", excerpt: short(raw) } : null, due: null, payee: p.name, segment: null, dynamicPix: p.dynamic && p.amount == null });
  var fromBoletoInfo = (b, raw) => ({
    amount: b.amount != null ? { value: b.amount, source: "boleto", excerpt: short(raw) } : null,
    due: b.due ? { value: b.due, source: "boleto", excerpt: short(raw) } : null,
    payee: b.bank,
    segment: b.segment,
    dynamicPix: false
  });
  var isEmptyBill = (i) => !i.amount && !i.due;
  function billFromCode(input2, today2) {
    const t = String(input2 ?? "").trim();
    const p = parsePix(t) || parsePix(t.replace(/[\r\n]/g, ""));
    if (p) return fromPixInfo(p, t);
    const b = parseBoleto(t, today2);
    return b ? fromBoletoInfo(b, t) : null;
  }
  var CODE_RUN = /\d[\d .-]{41,80}\d/g;
  function findBoleto(text, today2) {
    let strong = null, weak = null;
    for (const m3 of text.replace(/\n/g, " ").matchAll(CODE_RUN)) {
      const d = digitsOf(m3[0]);
      for (const len of [47, 48]) {
        for (let st2 = 0; st2 + len <= d.length; st2++) {
          const b = parseBoleto(d.slice(st2, st2 + len), today2);
          if (!b) continue;
          const info = fromBoletoInfo(b, m3[0].trim());
          if (info.amount) return info;
          if (!strong) strong = info;
        }
      }
      if (d.length === 44 && !weak) {
        const b = parseBoleto(d, today2);
        if (b) weak = fromBoletoInfo(b, m3[0].trim());
      }
    }
    return strong || weak;
  }
  function findPix(text) {
    for (const v of [text.replace(/[\r\n]/g, ""), text.replace(/\s/g, "")]) {
      let from = 0;
      for (; ; ) {
        const i = v.indexOf("000201", from);
        if (i < 0) break;
        for (let k = v.indexOf("6304", i); k >= 0 && k + 8 <= v.length; k = v.indexOf("6304", k + 1)) {
          const cand = v.slice(i, k + 8), p = parsePix(cand);
          if (p) return fromPixInfo(p, cand);
        }
        from = i + 6;
      }
    }
    return null;
  }
  var MONEY = /(?<![\d,.])(?:r\$\s*)?(\d{1,3}(?:\.\d{3})+|\d+),(\d{2})(?!\d)/g;
  var AMOUNT_LABELS = [
    ["total desta fatura", 100],
    ["total da fatura", 100],
    ["valor total da fatura", 100],
    ["total da sua fatura", 100],
    ["valor da fatura", 95],
    ["valor total a pagar", 95],
    ["total a pagar", 90],
    ["valor a pagar", 90],
    ["valor do documento", 85],
    ["valor cobrado", 80],
    ["pagamento total", 80],
    ["valor total", 60],
    ["total geral", 60]
  ];
  var AMOUNT_SKIP = ["minimo", "limite", "anterior", "parcelamento", "parcelar", "juros", "encargo", "multa", "iof", "cet ", "rotativo", "disponivel", "saque", "desconto", "proxima", "proximo"];
  var skips = (s) => AMOUNT_SKIP.some((w) => s.includes(w));
  var moneyAt = (s, from) => {
    MONEY.lastIndex = Math.min(from, s.length);
    const m3 = MONEY.exec(s);
    return m3;
  };
  var moneyOf = (m3) => parseInt(m3[1].replace(/\./g, ""), 10) * 100 + parseInt(m3[2], 10);
  function findAmount(lines) {
    let best = null, bestW = -1;
    const norm = lines.map(fold);
    norm.forEach((l, i) => {
      for (const [label, w] of AMOUNT_LABELS) {
        if (w <= bestW) continue;
        const at = l.indexOf(label);
        if (at < 0) continue;
        if (skips(l.slice(Math.max(0, at - 25), at))) continue;
        const end = at + label.length;
        const same = moneyAt(l, end);
        let v = null;
        if (same) {
          if (!skips(l.slice(end, same.index))) v = [moneyOf(same), lines[i]];
        } else for (let k = 1; k <= 2 && !v; k++) {
          const n = norm[i + k];
          if (n == null) break;
          const m3 = moneyAt(n, 0);
          if (!m3) continue;
          if (!skips(n.slice(0, m3.index))) v = [moneyOf(m3), lines[i] + " " + lines[i + k]];
        }
        if (v && v[0] > 0) {
          best = { value: v[0], source: "text", excerpt: short(v[1]) };
          bestW = w;
        }
      }
    });
    return best;
  }
  var DUE_LABELS = ["data de vencimento", "vencimento", "vence em", "pague ate", "pagar ate", "pagamento ate"];
  var NUM_DATE = /(?<!\d)(\d{1,2})[/.-](\d{1,2})[/.-](\d{4}|\d{2})(?!\d)/;
  var MONTH_ABBR = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
  var NAME_DATE = /(?<!\d)(\d{1,2})(?:\s+de)?\s+(jan|fev|mar|abr|mai|jun|jul|ago|set|out|nov|dez)[a-z]*\.?(?:(?:\s+de)?\s+(\d{4}))?/;
  function safeDate(y, m3, d) {
    if (!(y >= 2e3 && y <= 2100 && m3 >= 1 && m3 <= 12 && d >= 1)) return null;
    if (d > ymLen(y * 12 + m3 - 1)) return null;
    return `${y}-${pad2(m3)}-${pad2(d)}`;
  }
  function dateIn(s, today2) {
    const f2 = fold(s), a = NUM_DATE.exec(f2), b = NAME_DATE.exec(f2);
    const first = a && (!b || a.index <= b.index) ? a : b;
    if (!first) return null;
    if (first === a) {
      let y = +a[3];
      if (y < 100) y += 2e3;
      return safeDate(y, +a[2], +a[1]);
    }
    const m3 = MONTH_ABBR.indexOf(b[2]) + 1, d = +b[1];
    if (b[3]) return safeDate(+b[3], m3, d);
    const y0 = +today2.slice(0, 4), min = fromDayNum(dayNum(today2) - 60);
    for (const y of [y0 - 1, y0, y0 + 1]) {
      const c = safeDate(y, m3, d);
      if (c && c >= min) return c;
    }
    return null;
  }
  function findDue(lines, today2) {
    for (let i = 0; i < lines.length; i++) {
      const raw = lines[i], l = fold(raw);
      for (const label of DUE_LABELS) {
        const at = l.indexOf(label);
        if (at < 0) continue;
        const before = l.slice(Math.max(0, at - 25), at);
        if (before.includes("proxim") || before.includes("anterior") || l.slice(at).startsWith(label + " da fatura anterior")) break;
        const d0 = dateIn(l.slice(at + label.length), today2);
        if (d0) return { value: d0, source: "text", excerpt: short(raw) };
        for (let k = 1; k <= 2; k++) {
          const n = lines[i + k];
          if (n == null) break;
          if (fold(n).includes("proxim")) break;
          const d = dateIn(n, today2);
          if (d) return { value: d, source: "text", excerpt: short(raw + " " + n) };
        }
        break;
      }
    }
    return null;
  }
  function billFromText(text, today2) {
    const lines = String(text).split("\n").map((l) => l.replace(/ /g, " ").replace(/[ \t]+/g, " ").trim()).filter(Boolean);
    const boleto = findBoleto(String(text), today2);
    const pix = boleto?.amount ? null : findPix(String(text));
    const amount = boleto?.amount || pix?.amount || findAmount(lines);
    const due2 = boleto?.due || findDue(lines, today2);
    return { amount, due: due2, payee: pix?.payee || boleto?.payee || null, segment: boleto?.segment || null, dynamicPix: !!pix?.dynamicPix && !amount };
  }
  var BillMatch = {
    /** mês da fatura do cartão que vence no mês de [due]; sem vencimento, a fatura em aberto (ou a do mês) */
    invoiceYm(s, c, due2, today2) {
      if (due2) {
        const target = ymOf(due2);
        for (const ym of [target, target - 1, target - 2]) if (ymOf(Finance.invoiceDue(c, ym)) === target) return ym;
      }
      return Finance.cardStatus(s, c, today2).current?.ym ?? Finance.invoiceYm(c, today2);
    },
    /** total da fatura [ym] no Finan+ (compras do cartão naquele mês de fatura) */
    appTotal: (s, c, ym) => s.txs.filter((t) => t.cardId === c.id && t.kind === "expense" && Finance.txInvoiceYm(c, t) === ym).reduce((n, t) => n + t.value, 0),
    /** data de uma compra que cai na fatura [ym]: o dia do fechamento */
    dateInInvoice: (c, ym) => Finance.invoiceClose(c, ym)
  };

  // js/donation.js
  var PIX_KEY = "a8b51a52-a28e-4bba-91e7-c97255589217";
  var PIX_NAME = "Finan Plus";
  var PIX_CITY = "Brasil";
  var ascii = (s) => String(s).normalize("NFD").replace(/\p{M}+/gu, "").replace(/[^A-Za-z0-9 .-]/g, "").trim();
  var f = (id, v) => id + String(v.length).padStart(2, "0") + v;
  function pixCode(key = PIX_KEY, name = PIX_NAME, city = PIX_CITY) {
    const body = f("00", "01") + f("26", f("00", "br.gov.bcb.pix") + f("01", key)) + f("52", "0000") + f("53", "986") + f("58", "BR") + f("59", ascii(name).slice(0, 25)) + f("60", ascii(city).slice(0, 15)) + f("62", f("05", "***")) + "6304";
    return body + crc16(body);
  }
  var QR_SIZE = 49;
  var QR_ROWS = [
    "1fc82c006b17f",
    "1044f5fac5741",
    "1757ecb55a35d",
    "1755aed22d25d",
    "175e54fdeb85d",
    "105fcac60cc41",
    "1fd555555557f",
    "0013e84570300",
    "17c2ef7e0357c",
    "111e50b07ba42",
    "114c10dfa5781",
    "021a37119a37b",
    "14cb2474231c7",
    "0629fb405826a",
    "19e8f5ff35e99",
    "13a1af6a8ab39",
    "0173cd9535745",
    "1329bab39b0da",
    "15fd5a3d75e09",
    "050831ad56038",
    "12f05354ad145",
    "05bb28acd324a",
    "1df43cfc3fdfd",
    "1d17ccc5f2319",
    "115737d6c555d",
    "1f1d00c66bb1a",
    "11f2027f9c7f5",
    "0f9452d35808b",
    "14f35e104b675",
    "170f80a2d1882",
    "03e0fa42eb165",
    "118350ac6a029",
    "094ab1a2c9f77",
    "15358ad86930a",
    "17e58f92cbf79",
    "1b8e305d52088",
    "007f67a0253f7",
    "1db2b092603c6",
    "08ed20611dd61",
    "0e2f38bdf6001",
    "1c79f77ec1bfd",
    "001c20c473318",
    "1fc50dd48e55b",
    "1054b8c57211b",
    "175474fc6d7f5",
    "1752f763f3bf9",
    "1754ad993da08",
    "1048a73286359",
    "1fd513193d387"
  ];
  var qrDark = (x, y) => (BigInt("0x" + QR_ROWS[y]) >> BigInt(QR_SIZE - 1 - x) & 1n) === 1n;
  function qrSvg(label = "QR Code do Pix para apoiar o Finan+") {
    let d = "";
    for (let y = 0; y < QR_SIZE; y++) for (let x = 0; x < QR_SIZE; x++) if (qrDark(x, y)) d += `M${x} ${y}h1v1h-1z`;
    const s = QR_SIZE + 8;
    return `<svg class="pixQr" xmlns="http://www.w3.org/2000/svg" viewBox="-4 -4 ${s} ${s}" shape-rendering="crispEdges" role="img" aria-label="${label}"><rect x="-4" y="-4" width="${s}" height="${s}" fill="#fff"/><path fill="#000" d="${d}"/></svg>`;
  }

  // js/calendar.js
  var WEEKDAYS = { 1: "segunda-feira", 2: "terça-feira", 3: "quarta-feira", 4: "quinta-feira", 5: "sexta-feira", 6: "sábado", 7: "domingo" };
  var capFirst = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  var ymYear2 = (ym) => Math.floor(ym / 12);
  var MonthCalendar = {
    /** cabeçalho das colunas: a semana começa no domingo (padrão brasileiro) */
    WEEK_HEADER: ["DOM", "SEG", "TER", "QUA", "QUI", "SEX", "SÁB"],
    /** grade do mês: dias vazios (null) antes do dia 1 e no fim, sempre em semanas completas de 7 */
    cells(ym) {
      const first = ymFirst(ym), lead = weekday(first) % 7;
      const out = Array(lead).fill(null);
      for (let d = 1; d <= ymLen(ym); d++) out.push(ymDay(ym, d));
      while (out.length % 7) out.push(null);
      return out;
    },
    /** faturas em aberto (de todos os cartões) que vencem no mês */
    invoicesDue(s, ym, today2) {
      const out = [];
      for (const c of s.cards) for (const inv of Finance.cardStatus(s, c, today2).invoices)
        if (inv.open > 0 && ymOf(inv.due) === ym) out.push({ cardId: c.id, cardName: c.name, amount: inv.open, due: inv.due, overdue: inv.due < today2 });
      return out;
    },
    /**
     * Dias do mês que têm algo (Map data → dia). income/expense = dinheiro que entra/sai das contas no dia
     * (realizado ou pendente): receitas e despesas fora do cartão, pagamentos de fatura e faturas em aberto
     * no vencimento. Compras no cartão aparecem em txs (marca 'card'), mas não entram na soma.
     * Reservas para meta (marca 'goal') entram em income/expense (saem da conta), e à parte em goals
     * (guardado − retirado); flowNet = net sem as reservas (o total do dia, como na lista); hasFlow = o dia tem
     * receita, despesa, pagamento ou fatura fora as reservas.
     */
    build(s, ym, today2) {
      const byDay = /* @__PURE__ */ new Map();
      const get = (d) => {
        if (!byDay.has(d)) byDay.set(d, { date: d, txs: [], invoices: [] });
        return byDay.get(d);
      };
      for (const t of s.txs) if (ymOf(t.date) === ym) get(t.date).txs.push(t);
      for (const t of Projection.between(s, ymFirst(ym), ymLast(ym), today2)) get(t.date).txs.push(t);
      for (const i of MonthCalendar.invoicesDue(s, ym, today2)) get(i.due).invoices.push(i);
      const days = /* @__PURE__ */ new Map();
      for (const d of [...byDay.keys()].sort()) {
        const g = byDay.get(d);
        const txs = g.txs.sort((a, b) => (a.kind !== "income") - (b.kind !== "income") || isCard(a) - isCard(b) || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
        let income = 0, expense = 0, overdue = false, goals = 0, hasFlow = g.invoices.length > 0;
        const marks = /* @__PURE__ */ new Set();
        for (const t of txs) {
          if (isCard(t)) marks.add("card");
          else if (isTransfer(t)) {
          } else if (isGoal(t)) {
            if (t.kind === "income") {
              income += t.value;
              goals -= t.value;
            } else {
              expense += t.value;
              goals += t.value;
            }
            marks.add("goal");
          } else if (t.kind === "income") {
            income += t.value;
            hasFlow = true;
            marks.add("income");
          } else {
            expense += t.value;
            hasFlow = true;
            marks.add(t.cardPayment ? "card" : "expense");
          }
          if (!t.paid && !isCard(t) && t.date < today2) overdue = true;
        }
        for (const i of g.invoices) {
          expense += i.amount;
          marks.add("card");
          if (i.overdue) overdue = true;
        }
        days.set(d, {
          date: d,
          txs,
          invoices: g.invoices,
          income,
          expense,
          net: income - expense,
          overdue,
          goals,
          hasFlow,
          flowNet: income - expense + goals,
          marks: ["income", "expense", "card", "goal"].filter((m3) => marks.has(m3)),
          count: txs.length + g.invoices.length
        });
      }
      return days;
    },
    /** totais do mês: a soma de todos os dias */
    totals(days) {
      let income = 0, expense = 0;
      for (const d of days.values()) {
        income += d.income;
        expense += d.expense;
      }
      return { income, expense, net: income - expense };
    },
    /** valor curto para o quadradinho do dia (sem "R$"), arredondado ao mais próximo: 182 · 1,5 mil · 15 mil · 1,2 mi */
    compact(c) {
      const reais = Math.floor((Math.abs(c) + 50) / 100), sign = c < 0 ? "−" : "";
      const short2 = (unit, suffix) => {
        const tenths = Math.floor((reais * 10 + unit / 2) / unit);
        if (tenths >= 100) return `${Math.floor((reais + unit / 2) / unit)} ${suffix}`;
        return tenths % 10 === 0 ? `${tenths / 10} ${suffix}` : `${Math.floor(tenths / 10)},${tenths % 10} ${suffix}`;
      };
      if (reais < 1e3) return sign + reais;
      if (Math.floor((reais + 500) / 1e3) < 1e3) return sign + short2(1e3, "mil");
      if (Math.floor((reais + 5e5) / 1e6) < 1e3) return sign + short2(1e6, "mi");
      return sign + short2(1e9, "bi");
    },
    /** "+5,2 mil", "−120"; zero fica "0" */
    signed: (c) => c > 0 ? "+" + MonthCalendar.compact(c) : c < 0 ? MonthCalendar.compact(c) : "0",
    /** "Outubro de 2026" */
    monthTitle: (ym) => `${capFirst(MONTHS[ym % 12])} de ${ymYear2(ym)}`,
    /** "Quinta, 15 de outubro" (ano só quando não é o de hoje) */
    dayTitle(d, today2) {
      const wd = capFirst(WEEKDAYS[weekday(d)].split("-")[0]);
      return `${wd}, ${+d.slice(8, 10)} de ${MONTHS[+d.slice(5, 7) - 1]}` + (d.slice(0, 4) !== today2.slice(0, 4) ? ` de ${+d.slice(0, 4)}` : "");
    },
    /** frase do leitor de tela para um dia; com "Ocultar valores", sem valores */
    describe(d, day, today2, hide) {
      const parts = [`${+d.slice(8, 10)} de ${MONTHS[+d.slice(5, 7) - 1]}, ${WEEKDAYS[weekday(d)]}`];
      if (d === today2) parts.push("hoje");
      if (!day || !day.count) parts.push("sem lançamentos");
      else {
        parts.push(day.count === 1 ? "1 lançamento" : `${day.count} lançamentos`);
        const hasFlow = day.hasFlow ?? !!(day.income || day.expense), net = day.flowNet ?? day.net;
        if (!hide && hasFlow) parts.push(net > 0 ? `saldo do dia mais ${Money.format(net)}` : net < 0 ? `saldo do dia menos ${Money.format(-net)}` : "saldo do dia zero");
        if (!hide && day.goals) parts.push(day.goals > 0 ? `${Money.format(day.goals)} guardados em metas` : `${Money.format(-day.goals)} retirados de metas`);
        if (day.overdue) parts.push("em atraso");
      }
      return parts.join(", ");
    }
  };
  var Period = {
    /** o período é exatamente um mês inteiro? Devolve o mês (ym) ou null */
    fullMonth(from, to) {
      if (!from || !to || from.slice(8, 10) !== "01") return null;
      const ym = ymOf(from);
      return to === ymLast(ym) ? ym : null;
    },
    /** "Outubro de 2026", "Todo o período", "01/10/2026 a 15/10/2026", "Desde 01/10/2026", "Até 15/10/2026" */
    label(from, to) {
      const ym = Period.fullMonth(from, to);
      if (ym != null) return MonthCalendar.monthTitle(ym);
      const f2 = (d) => `${d.slice(8, 10)}/${d.slice(5, 7)}/${d.slice(0, 4)}`;
      if (!from && !to) return "Todo o período";
      if (!from) return `Até ${f2(to)}`;
      if (!to) return `Desde ${f2(from)}`;
      if (from === to) return f2(from);
      return `${f2(from)} a ${f2(to)}`;
    },
    /** setas ‹ ›: anda um mês inteiro; um período livre vai para o mês vizinho de onde começa (ou de hoje) */
    shift(from, to, delta, today2) {
      const base2 = Period.fullMonth(from, to) ?? ymOf(from || to || today2);
      const ym = base2 + delta;
      return [ymFirst(ym), ymLast(ym)];
    },
    /** pendências do mês: receitas a receber e contas a pagar fora do cartão + faturas em aberto que vencem no mês */
    monthPending(s, ym, today2) {
      let toReceive = 0, toPay = 0;
      for (const t of s.txs) {
        if (t.paid || isCard(t) || ymOf(t.date) !== ym) continue;
        if (t.kind === "income") toReceive += t.value;
        else toPay += t.value;
      }
      for (const i of MonthCalendar.invoicesDue(s, ym, today2)) toPay += i.amount;
      for (const t of Projection.between(s, ymFirst(ym), ymLast(ym), today2)) {
        if (isCard(t)) continue;
        if (t.kind === "income") toReceive += t.value;
        else toPay += t.value;
      }
      return { toReceive, toPay };
    },
    /** pendências de uma lista já filtrada (fora do cartão) */
    pending(list2) {
      let toReceive = 0, toPay = 0;
      for (const t of list2) {
        if (t.paid || !isFlow(t) || isCard(t)) continue;
        if (t.kind === "income") toReceive += t.value;
        else toPay += t.value;
      }
      return { toReceive, toPay };
    },
    /**
     * Total de um dia na lista e no calendário: net = receitas − despesas das contas (realizadas ou pendentes), sem
     * compras no cartão e sem reservas para meta; goals = guardado − retirado das metas; hasFlow = há algo em net.
     */
    dayTotal(txs) {
      let net = 0, goals = 0, hasFlow = false;
      for (const t of txs) {
        if (isCard(t) || isTransfer(t)) continue;
        if (isGoal(t)) goals += t.kind === "expense" ? t.value : -t.value;
        else {
          hasFlow = true;
          net += t.kind === "income" ? t.value : -t.value;
        }
      }
      return { net, goals, hasFlow };
    },
    /** saldo de um dia na lista agrupada (mesma regra do calendário, sem as faturas) */
    cashNet: (txs) => txs.reduce((n, t) => isCard(t) ? n : t.kind === "income" ? n + t.value : n - t.value, 0)
  };

  // js/assist.js
  var sum = (l) => l.reduce((n, t) => n + t.value, 0);
  function groupBy(list2, key) {
    const m3 = /* @__PURE__ */ new Map();
    for (const x of list2) {
      const k = key(x);
      const g = m3.get(k);
      if (g) g.push(x);
      else m3.set(k, [x]);
    }
    return m3;
  }
  var byDesc = (f2) => (a, b) => f2(b) - f2(a);
  var Text = {
    /** Palavras sem significado para classificar (artigos, preposições e "ruído" de extrato bancário). */
    STOP: /* @__PURE__ */ new Set([
      "a",
      "o",
      "as",
      "os",
      "um",
      "uma",
      "de",
      "da",
      "do",
      "das",
      "dos",
      "em",
      "no",
      "na",
      "nos",
      "nas",
      "e",
      "com",
      "para",
      "pra",
      "por",
      "pelo",
      "pela",
      "ao",
      "aos",
      "meu",
      "minha",
      "pag",
      "pagto",
      "compra",
      "compras",
      "cp",
      "deb",
      "debito",
      "cred",
      "credito",
      "cartao",
      "parcela",
      "ltda",
      "sa",
      "me",
      "eireli",
      "epp",
      "br",
      "www",
      "sem",
      "descricao"
    ]),
    /** minúsculas, sem acentos, só letras e números separados por um espaço */
    fold: (s) => String(s ?? "").normalize("NFD").replace(/\p{Mn}+/gu, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim(),
    /** palavras relevantes: 2+ letras, não só números, fora da lista STOP */
    tokens: (s) => Text.fold(s).split(" ").filter((w) => w.length >= 2 && !/^\d+$/.test(w) && !Text.STOP.has(w)),
    key: (s) => [...new Set(Text.tokens(s))].join(" "),
    same: (a, b) => Text.fold(a) === Text.fold(b)
  };
  var pct = (v) => `${Math.round(Math.abs(v))}%`;
  var plural = (n, one2, many) => n === 1 ? `1 ${one2}` : `${n} ${many}`;
  var Dictionary = class _Dictionary {
    constructor(sections) {
      this.sections = sections;
    }
    static parse(text) {
      const out = [];
      let kind = null, names = [], terms = [], line0 = 0;
      const flush = () => {
        if (kind && terms.length) out.push({ kind, names, terms: [...new Set(terms)], line: line0 });
      };
      String(text).split(/\r?\n/).forEach((raw, i) => {
        const l = raw.split("#")[0].trim();
        if (!l) return;
        const h = /^\[\s*(despesa|receita)\s*:\s*(.+)]$/i.exec(l);
        if (h) {
          flush();
          kind = h[1].toLowerCase() === "receita" ? "income" : "expense";
          names = h[2].split("|").map((x) => x.trim()).filter(Boolean);
          terms = [];
          line0 = i + 1;
        } else if (kind) {
          for (const t of l.split(",").map(Text.fold)) if (t.length >= 2) terms.push(t);
        }
      });
      flush();
      return new _Dictionary(out);
    }
    /** Categoria com maior peso de termos encontrados; empate entre categorias diferentes = sem sugestão. */
    match(desc, kind, categories) {
      const folded = Text.fold(desc), padded = ` ${folded} `, words = folded.split(" ");
      const found = [];
      for (const s of this.sections) {
        if (s.kind !== kind) continue;
        let cat = null;
        for (const n of s.names) {
          cat = categories.find((c) => Text.same(c, n)) ?? null;
          if (cat) break;
        }
        if (!cat) continue;
        const hits = s.terms.filter((t) => padded.includes(` ${t} `) || t.length >= 5 && !t.includes(" ") && words.some((w) => w.startsWith(t) && w.length - t.length <= 2));
        if (hits.length) found.push({ category: cat, terms: hits, section: s });
      }
      if (!found.length) return null;
      const weight = (m3) => m3.terms.reduce((n, t) => n + t.split(" ").length, 0);
      const byCat = [...groupBy(found, (m3) => m3.category)].map(([c, l]) => ({ category: c, terms: [...new Set(l.flatMap((m3) => m3.terms))], section: l[0].section })).sort(byDesc(weight));
      if (byCat.length > 1 && weight(byCat[0]) === weight(byCat[1])) return null;
      return byCat[0];
    }
  };
  var MIN_CONFIDENCE = 0.7;
  var MIN_DOCS = 5;
  var MIN_WORD_DOCS = 2;
  var ALPHA = 0.1;
  var PARCEL = /\s*\(\d+\/\d+\)\s*$/;
  var cleanParcel = (d) => String(d).replace(PARCEL, "");
  var _Categorizer_instances, same_fn, learned_fn, dictionary_fn;
  var _Categorizer = class _Categorizer {
    constructor(s, kind, dict) {
      __privateAdd(this, _Categorizer_instances);
      this.kind = kind;
      this.categories = s.cats[kind];
      this.dict = dict || null;
      this.exact = /* @__PURE__ */ new Map();
      this.catDocs = /* @__PURE__ */ new Map();
      this.wordDocs = /* @__PURE__ */ new Map();
      this.catWords = /* @__PURE__ */ new Map();
      this.docs = 0;
      for (const t of _Categorizer.training(s, kind)) {
        const toks = Text.tokens(cleanParcel(t.desc));
        if (!toks.length) continue;
        this.docs++;
        const uniq = [...new Set(toks)], k = uniq.join(" ");
        if (!this.exact.has(k)) this.exact.set(k, /* @__PURE__ */ new Map());
        const m3 = this.exact.get(k), prev = m3.get(t.category), d = dayNum(t.date);
        m3.set(t.category, [(prev?.[0] ?? 0) + 1, Math.max(prev?.[1] ?? -Infinity, d)]);
        this.catDocs.set(t.category, (this.catDocs.get(t.category) || 0) + 1);
        this.catWords.set(t.category, (this.catWords.get(t.category) || 0) + toks.length);
        for (const w of uniq) {
          if (!this.wordDocs.has(w)) this.wordDocs.set(w, /* @__PURE__ */ new Map());
          const wm = this.wordDocs.get(w);
          wm.set(t.category, (wm.get(t.category) || 0) + 1);
        }
      }
    }
    /** lançamentos usados para aprender: do mesmo tipo, com descrição, em categoria que ainda existe */
    static training(s, kind) {
      const cats = new Set(s.cats[kind]);
      return s.txs.filter((t) => t.kind === kind && isFlow(t) && cats.has(t.category) && t.desc !== "Sem descrição");
    }
    get trainingSize() {
      return this.docs;
    }
    suggest(desc) {
      const toks = Text.tokens(cleanParcel(desc));
      if (!toks.length) return null;
      return __privateMethod(this, _Categorizer_instances, same_fn).call(this, toks) ?? __privateMethod(this, _Categorizer_instances, learned_fn).call(this, toks) ?? __privateMethod(this, _Categorizer_instances, dictionary_fn).call(this, desc);
    }
    /** "O que o assistente aprendeu": palavras mais frequentes por categoria (≥ 2 lançamentos) */
    learnedWords(perCategory = 6) {
      const out = [];
      for (const c of this.categories) {
        const words = [];
        for (const [w, m3] of this.wordDocs) {
          const n = m3.get(c);
          if (n >= MIN_WORD_DOCS) words.push([w, n]);
        }
        words.sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0));
        if (words.length) out.push([c, words.slice(0, perCategory)]);
      }
      return out;
    }
  };
  _Categorizer_instances = new WeakSet();
  same_fn = function(toks) {
    const m3 = this.exact.get([...new Set(toks)].join(" "));
    if (!m3) return null;
    let total = 0;
    for (const v of m3.values()) total += v[0];
    const [cat, [n]] = [...m3].sort((a, b) => b[1][0] - a[1][0] || b[1][1] - a[1][1])[0];
    const share = n / total;
    if (share < 0.6) return null;
    return {
      category: cat,
      source: "SAME_DESCRIPTION",
      confidence: share,
      why: `Você já lançou esta descrição ${n === 1 ? "1 vez" : `${n} vezes`} como ${cat}` + (total > n ? ` (e ${total - n} vez(es) em outra categoria).` : ".")
    };
  };
  learned_fn = function(toks) {
    if (this.docs < MIN_DOCS || this.catDocs.size < 2) return null;
    const known = [...new Set(toks)].filter((w) => this.wordDocs.has(w));
    if (!known.length) return null;
    const vocab = this.wordDocs.size, k = this.catDocs.size;
    const scores = /* @__PURE__ */ new Map();
    for (const [c, n] of this.catDocs) {
      let sc = Math.log((n + 1) / (this.docs + k));
      for (const w of known) sc += Math.log(((this.wordDocs.get(w).get(c) || 0) + ALPHA) / (this.catWords.get(c) + ALPHA * vocab));
      scores.set(c, sc);
    }
    let cat = null, best = -Infinity;
    for (const [c, v] of scores) if (v > best) {
      best = v;
      cat = c;
    }
    let z = 0;
    for (const v of scores.values()) z += Math.exp(v - best);
    const p = 1 / z;
    if (p < MIN_CONFIDENCE) return null;
    let word = null, wd = -1;
    for (const w of known) {
      const x = this.wordDocs.get(w).get(cat) || 0;
      if (x > wd) {
        wd = x;
        word = w;
      }
    }
    if (wd < MIN_WORD_DOCS) return null;
    let totalW = 0;
    for (const v of this.wordDocs.get(word).values()) totalW += v;
    return {
      category: cat,
      source: "LEARNED",
      confidence: p,
      why: `A palavra “${word}” aparece em ${plural(wd, "lançamento seu", "lançamentos seus")} de ${cat}` + (totalW > wd ? ` (de ${totalW} com essa palavra)` : "") + `. Confiança: ${pct(p * 100)}.`
    };
  };
  dictionary_fn = function(desc) {
    if (!this.dict) return null;
    const m3 = this.dict.match(desc, this.kind, this.categories);
    if (!m3) return null;
    return {
      category: m3.category,
      source: "DICTIONARY",
      confidence: 0.6,
      why: `${m3.terms.map((t) => `“${t}”`).join(", ")} está no dicionário aberto do assistente, na seção de ${m3.category} (linha ${m3.section.line} de dicionario.txt).`
    };
  };
  var Categorizer = _Categorizer;
  var INSIGHT_LABELS = {
    DUPLICATE: "Possível duplicado",
    PRICE_UP: "Aumento de preço",
    LIMIT_PACE: "Ritmo do limite",
    OVER_INCOME: "Ritmo do mês",
    CATEGORY_SPIKE: "Acima da média",
    SMALL_SPENDS: "Pequenos gastos",
    SUBSCRIPTIONS: "Gastos fixos"
  };
  var PACE_MIN_COUNT = 5;
  var PACE_MIN_COUNT_CAT = 3;
  var ONE_OFF_SHARE = 0.5;
  var SMALL_VALUE = 2e3;
  var SMALL_MIN_COUNT = 10;
  var SPIKE_RATIO = 1.3;
  var SPIKE_MIN_DIFF = 5e3;
  var PACE_MIN_DAY = 7;
  var SUB_MIN_MONTHS = 3;
  var SUB_TOLERANCE = 0.3;
  var PRICE_UP_RATIO = 1.05;
  var DUP_DAYS = 60;
  var expenses = (s) => s.txs.filter((t) => t.kind === "expense" && isFlow(t));
  var inMonthUntil = (t, ym, lastDay) => ymOf(t.date) === ym && dom(t.date) <= lastDay;
  var isFixed = (t) => !!t.recurringId || !!t.groupId;
  var insight = (id, type, title, text, why2, priority, extra = {}) => ({ id, type, title, text, why: why2, priority, query: null, from: null, to: null, ...extra });
  var Insights = {
    report(s, today2, money3 = Money.format) {
      const ym = ymOf(today2), day = dom(today2), prev = ym - 1, prevDay = Math.min(day, ymLen(prev));
      const exp = expenses(s);
      const curExp = exp.filter((t) => t.paid && inMonthUntil(t, ym, day));
      const prevExp = exp.filter((t) => t.paid && inMonthUntil(t, prev, prevDay));
      const curInc = s.txs.filter((t) => t.kind === "income" && !t.transferId && t.paid && inMonthUntil(t, ym, day));
      const spent = sum(curExp), before = sum(prevExp), income = sum(curInc);
      const lines = [];
      const hl = {};
      if (spent === 0) lines.push(`Ainda não há despesas realizadas em ${brMonth(ym)}.`);
      else {
        let l = `Até hoje (dia ${day}) você gastou ${money3(spent)} em ${brMonth(ym)}.`;
        if (before > 0) {
          const c = (spent - before) * 100 / before;
          l += Math.abs(c) < 3 ? ` Praticamente o mesmo que no mesmo período de ${brMonth(prev)} (${money3(before)}).` : c > 0 ? ` São ${pct(c)} a mais que no mesmo período de ${brMonth(prev)} (${money3(before)}).` : ` São ${pct(c)} a menos que no mesmo período de ${brMonth(prev)} (${money3(before)}).`;
        }
        lines.push(hl.spent = l);
      }
      if (income > 0) lines.push(hl.income = income >= spent ? `Entraram ${money3(income)}; sobram ${money3(income - spent)} até agora.` : `Entraram ${money3(income)}; as despesas já passam as receitas em ${money3(spent - income)}.`);
      let topCat = null, topV = -1;
      for (const [c, l] of groupBy(curExp, (t) => t.category)) {
        const v = sum(l);
        if (v > topV) {
          topV = v;
          topCat = c;
        }
      }
      if (topCat != null && spent > 0) lines.push(`A maior categoria é ${topCat}: ${money3(topV)} (${pct(topV * 100 / spent)} das despesas).`);
      const pending2 = exp.filter((t) => !t.paid && !isCard(t) && ymOf(t.date) === ym && t.date >= today2);
      if (pending2.length) lines.push(hl.pending = `Ainda faltam ${money3(sum(pending2))} em ${plural(pending2.length, "conta", "contas")} a pagar até o fim do mês.`);
      const toReceive = s.txs.filter((t) => t.kind === "income" && !t.transferId && !t.paid && ymOf(t.date) === ym);
      if (toReceive.length) lines.push(hl.receive = `A receber neste mês: ${money3(sum(toReceive))} em ${plural(toReceive.length, "lançamento", "lançamentos")}.`);
      const late = exp.filter((t) => !t.paid && !isCard(t) && t.date < today2);
      if (late.length) lines.push(hl.late = `${plural(late.length, "conta está", "contas estão")} em atraso (${money3(sum(late))}).`);
      if (day <= 7) {
        const pe = sum(exp.filter((t) => t.paid && ymOf(t.date) === prev));
        const pi = sum(s.txs.filter((t) => t.kind === "income" && !t.transferId && t.paid && ymOf(t.date) === prev));
        if (pe > 0 || pi > 0) lines.push(`Fechamento de ${brMonth(prev)}: receitas ${money3(pi)}, despesas ${money3(pe)}, saldo ${money3(pi - pe)}.`);
      }
      return {
        title: `Resumo de ${brMonthYear(ym)}`,
        lines,
        highlights: [hl.late, hl.pending, hl.spent, hl.receive, hl.income].filter(Boolean).slice(0, 2),
        why: `Considera só lançamentos realizados (pagos ou recebidos) até hoje. Compras no cartão contam na data da compra; pagamentos de fatura não contam como despesa nova. A comparação usa os mesmos dias (1 a ${day}) do mês anterior, para ser justa.`
      };
    },
    tips(s, today2, money3 = Money.format) {
      const subs = Insights.recurringExpenses(s, today2);
      const out = [
        ...Insights.duplicates(s, today2, money3),
        ...Insights.priceUps(subs, money3),
        ...Insights.limitPace(s, today2, money3),
        Insights.overIncome(s, today2, money3),
        ...Insights.spikes(s, today2, money3),
        Insights.smallSpends(s, today2, money3),
        Insights.subscriptionsSummary(subs, today2, money3)
      ].filter(Boolean);
      return out.map((x, i) => [x, i]).sort((a, b) => b[0].priority - a[0].priority || a[1] - b[1]).map((x) => x[0]);
    },
    /** mesma descrição + mesmo valor + mesma data, nos últimos 60 dias, sem ser parcela/recorrência */
    duplicates(s, today2, money3) {
      const since = addDays(today2, -DUP_DAYS);
      const g = groupBy(expenses(s).filter((t) => t.date >= since && !isFixed(t) && !isRefund(t)), (t) => `${t.date}${t.value}${Text.key(t.desc)}`);
      return [...g].filter(([k, l]) => k.split("")[2] && l.length >= 2).map((e, i) => [e, i]).sort((a, b) => a[0][1][0].date < b[0][1][0].date ? 1 : a[0][1][0].date > b[0][1][0].date ? -1 : a[1] - b[1]).slice(0, 3).map(([[k, l]]) => {
        const t = l[0], [date, value, key] = k.split("");
        return insight(
          `dup:${date}:${value}:${key}`,
          "DUPLICATE",
          "Possível lançamento duplicado",
          `“${t.desc}” aparece ${l.length} vezes em ${brDayMonth(t.date)} com o mesmo valor (${money3(t.value)}). Se foi lançado em dobro, exclua a cópia.`,
          `Regra: mesma descrição, mesmo valor e mesma data, nos últimos ${DUP_DAYS} dias, sem ser parcela nem recorrência. Se forem compras diferentes de verdade, dispense este aviso.`,
          10,
          { query: t.desc, from: t.date, to: t.date }
        );
      });
    },
    /** gasto que se repete uma vez por mês, com valor parecido, em ≥ 3 meses seguidos até o mês atual ou o anterior */
    recurringExpenses(s, today2) {
      const cur = ymOf(today2), window2 = cur - 5, out = [];
      const groups = groupBy(expenses(s).filter((t) => !t.groupId && !isRefund(t) && ymOf(t.date) >= window2 && ymOf(t.date) <= cur), (t) => Text.key(cleanParcel(t.desc)));
      for (const [key, list2] of groups) {
        if (!key) continue;
        const byM = groupBy(list2, (t) => ymOf(t.date));
        if ([...byM.values()].some((l) => l.length > 1)) continue;
        const months = [...byM.keys()].sort((a, b) => a - b), end = months.at(-1);
        if (end !== cur && end !== cur - 1) continue;
        let run = 1;
        while (run < months.length && months[months.length - 1 - run] === end - run) run++;
        if (run < SUB_MIN_MONTHS) continue;
        const seq3 = months.slice(-run).map((m3) => [m3, byM.get(m3)[0]]);
        const vals = seq3.map((x) => x[1].value).sort((a, b) => a - b), median = vals[Math.floor(vals.length / 2)];
        if (vals.some((v) => v < median * (1 - SUB_TOLERANCE) || v > median * (1 + SUB_TOLERANCE))) continue;
        out.push({ name: cleanParcel(seq3.at(-1)[1].desc), key, byMonth: seq3, get last() {
          return this.byMonth.at(-1)[1];
        } });
      }
      return out.map((x, i) => [x, i]).sort((a, b) => b[0].last.value - a[0].last.value || a[1] - b[1]).map((x) => x[0]);
    },
    priceUps(subs, money3) {
      return subs.flatMap((m3) => {
        if (m3.byMonth.length < 2) return [];
        const [ymLastM, last] = m3.byMonth.at(-1), before = m3.byMonth.at(-2)[1];
        if (last.value < before.value * PRICE_UP_RATIO || last.value - before.value < 100) return [];
        const c = (last.value - before.value) * 100 / before.value;
        return [insight(
          `up:${m3.key}:${ymLastM}`,
          "PRICE_UP",
          `${m3.name} ficou mais caro`,
          `“${m3.name}” passou de ${money3(before.value)} para ${money3(last.value)} em ${brMonth(ymLastM)} (+${pct(c)}). Vale conferir se houve reajuste ou mudança de plano.`,
          `Regra: gasto mensal (1 vez por mês, ${m3.byMonth.length} meses seguidos) cujo último valor ficou pelo menos ${pct((PRICE_UP_RATIO - 1) * 100)} e R$ 1,00 acima do mês anterior.`,
          9,
          { query: m3.name }
        )];
      });
    },
    subscriptionsSummary(subs, today2, money3) {
      if (!subs.length) return null;
      const total = subs.reduce((n, m3) => n + m3.last.value, 0);
      const list2 = subs.slice(0, 5).map((m3) => `${m3.name} (${money3(m3.last.value)})`).join(", ") + (subs.length > 5 ? ` e mais ${subs.length - 5}` : "");
      return insight(
        `subs:${ymOf(today2)}:${subs.length}:${total}`,
        "SUBSCRIPTIONS",
        "Gastos fixos do mês",
        `Encontrei ${plural(subs.length, "gasto que se repete", "gastos que se repetem")} todo mês, somando ${money3(total)} por mês (${money3(total * 12)} por ano): ${list2}. Gastos fixos pesam o ano inteiro: vale revisar planos, assinaturas e tarifas que dá para reduzir.`,
        `Regra: mesma descrição, uma vez por mês, em pelo menos ${SUB_MIN_MONTHS} meses seguidos (até este mês ou o anterior), com valores a até ${pct(SUB_TOLERANCE * 100)} da mediana. Parcelas não entram. O valor mensal é o do último lançamento.`,
        4
      );
    },
    /** compromissos do mês (recorrências, parcelas, contas agendadas) + gasto variável no ritmo diário atual */
    /**
     * Projeção das despesas até o fim do mês: compromissos (recorrências, parcelas e contas pendentes) pelo valor
     * + gasto variável pago até hoje ÷ dias passados × dias do mês. Uma despesa que sozinha passa de metade do gasto
     * variável é pontual: conta uma vez, sem ser multiplicada. Com menos de [minCount] despesas variáveis não há
     * "ritmo" para projetar (enough = false) e as dicas não aparecem.
     */
    project(list2, today2, minCount = PACE_MIN_COUNT) {
      const ym = ymOf(today2), day = dom(today2), len = ymLen(ym);
      const month = list2.filter((t) => ymOf(t.date) === ym);
      const committed = sum(month.filter((t) => isFixed(t) || !t.paid));
      const vars = month.filter((t) => !isFixed(t) && t.paid && dom(t.date) <= day);
      const variable = sum(vars), biggest = vars.reduce((m3, t) => Math.max(m3, t.value), 0);
      const oneOff = variable > 0 && biggest > variable * ONE_OFF_SHARE ? biggest : 0;
      return {
        committed,
        variable,
        oneOff,
        count: vars.length,
        enough: vars.length >= minCount,
        projected: committed + oneOff + Math.round((variable - oneOff) / day * len)
      };
    },
    /** texto do "Por quê?" com a conta da projeção */
    projectionWhy(p, day, len, money3, minCount) {
      return `Conta: compromissos do mês (recorrências, parcelas e contas agendadas) ${money3(p.committed)}` + (p.oneOff ? ` + gasto pontual ${money3(p.oneOff)} (conta uma vez) + resto do gasto variável até hoje ${money3(p.variable - p.oneOff)}` : ` + gasto variável até hoje ${money3(p.variable)}`) + ` ÷ ${day} dias × ${len} dias. Só é calculada a partir do dia ${PACE_MIN_DAY} e com pelo menos ${minCount} despesas variáveis pagas no mês.`;
    },
    limitPace(s, today2, money3) {
      const ym = ymOf(today2), day = dom(today2), len = ymLen(ym);
      if (day < PACE_MIN_DAY || day >= len) return [];
      const exp = expenses(s), out = [];
      for (const [cat, lim] of s.limits) {
        const l = exp.filter((t) => t.category === cat);
        const used = sum(l.filter((t) => ymOf(t.date) === ym));
        if (used >= lim) continue;
        const p = Insights.project(l, today2, PACE_MIN_COUNT_CAT);
        if (!p.enough || p.projected <= lim || p.projected - lim < 1e3) continue;
        const left = len - day, perDay = Math.trunc(Math.max(0, lim - used) / left);
        out.push(insight(
          `pace:${ymOf(today2)}:${cat}`,
          "LIMIT_PACE",
          `${cat} pode passar do limite`,
          `No ritmo atual, ${cat} deve fechar ${brMonth(ym)} em cerca de ${money3(p.projected)}, acima do limite de ${money3(lim)}. Para ficar dentro, gaste até ${money3(perDay)} por dia nos ${left} dias restantes.`,
          Insights.projectionWhy(p, day, len, money3, PACE_MIN_COUNT_CAT) + ` Já usado: ${money3(used)} de ${money3(lim)}.`,
          8,
          { query: cat, from: ymFirst(ym), to: today2 }
        ));
      }
      return out;
    },
    overIncome(s, today2, money3) {
      const ym = ymOf(today2), day = dom(today2), len = ymLen(ym);
      if (day < PACE_MIN_DAY || day >= len) return null;
      const income = sum(s.txs.filter((t) => t.kind === "income" && !t.transferId && ymOf(t.date) === ym));
      if (income <= 0) return null;
      const p = Insights.project(expenses(s), today2, PACE_MIN_COUNT);
      if (!p.enough || p.projected <= income) return null;
      return insight(
        `over:${ym}`,
        "OVER_INCOME",
        "Despesas podem passar das receitas",
        `No ritmo atual, as despesas de ${brMonth(ym)} chegam a cerca de ${money3(p.projected)}, acima das receitas previstas para o mês (${money3(income)}). Diferença estimada: ${money3(p.projected - income)}.`,
        Insights.projectionWhy(p, day, len, money3, PACE_MIN_COUNT) + " Receitas previstas = recebidas + a receber neste mês.",
        8,
        { from: ymFirst(ym), to: today2 }
      );
    },
    spikes(s, today2, money3) {
      const ym = ymOf(today2), exp = expenses(s).filter((t) => t.paid), months = [ym - 1, ym - 2, ym - 3], out = [];
      for (const [cat, curList] of groupBy(exp.filter((t) => ymOf(t.date) === ym && t.date <= today2), (t) => t.category)) {
        const cur = sum(curList);
        const hist = months.map((m3) => sum(exp.filter((t) => t.category === cat && ymOf(t.date) === m3)));
        if (hist.filter((v) => v > 0).length < 2) continue;
        const avg = Math.trunc((hist[0] + hist[1] + hist[2]) / 3);
        if (avg <= 0 || cur < avg * SPIKE_RATIO || cur - avg < SPIKE_MIN_DIFF) continue;
        const top = [...curList].sort((a, b) => b.value - a.value).slice(0, 2).map((t) => `“${t.desc}” (${money3(t.value)})`).join(", ");
        out.push(insight(
          `spike:${ym}:${cat}`,
          "CATEGORY_SPIKE",
          `${cat} acima do normal`,
          `${cat} já soma ${money3(cur)} em ${brMonth(ym)}, ${pct((cur - avg) * 100 / avg)} acima da sua média dos últimos 3 meses (${money3(avg)}). Maiores: ${top}.`,
          `Regra: gasto realizado da categoria neste mês ≥ ${pct((SPIKE_RATIO - 1) * 100)} acima da média de ${[...months].reverse().map(brMonth).join(", ")} (${[...hist].reverse().map(money3).join(" + ")} ÷ 3) e pelo menos ${money3(SPIKE_MIN_DIFF)} a mais. Precisa de dados em pelo menos 2 desses meses.`,
          7,
          { query: cat, from: ymFirst(ym), to: today2 }
        ));
      }
      return out;
    },
    smallSpends(s, today2, money3) {
      const ym = ymOf(today2);
      const month = expenses(s).filter((t) => t.paid && ymOf(t.date) === ym && t.date <= today2);
      const small = month.filter((t) => t.value > 0 && t.value <= SMALL_VALUE);
      if (small.length < SMALL_MIN_COUNT) return null;
      const total = sum(small), all = sum(month);
      const freq = [...groupBy(small, (t) => Text.key(t.desc))].filter(([k, l]) => k && l.length >= 2).map((e, i) => [e, i]).sort((a, b) => b[0][1].length - a[0][1].length || a[1] - b[1]).slice(0, 3).map(([[, l]]) => `“${l[0].desc}” (${l.length}×)`).join(", ");
      return insight(
        `small:${ym}:${small.length}`,
        "SMALL_SPENDS",
        "Pequenos gastos somando",
        `${small.length} compras de até ${money3(SMALL_VALUE)} somaram ${money3(total)} em ${brMonth(ym)} (${pct(total * 100 / all)} das despesas).` + (freq ? ` Os mais frequentes: ${freq}.` : ""),
        `Regra: despesas realizadas de até ${money3(SMALL_VALUE)} neste mês, quando passam de ${SMALL_MIN_COUNT}. Sozinhas parecem pouco; juntas mostram para onde vai o dinheiro.`,
        5,
        { from: ymFirst(ym), to: today2 }
      );
    }
  };
  var INTENT_LABELS = { TOTAL: "total", MAX: "maior lançamento", COUNT: "quantidade", AVERAGE: "média por dia", BALANCE: "saldo" };
  var ASK_EXAMPLES = [
    "Quanto gastei este mês?",
    "Quanto gastei com mercado no mês passado?",
    "Maior gasto da semana",
    "Quanto recebi este ano?",
    "Saldo do mês passado",
    "Quantas vezes usei uber nos últimos 30 dias?"
  ];
  var W = (a) => new Set(a.split(" "));
  var EXPENSE_W = W("gastei gasto gastos gastou gastamos despesa despesas paguei pagamos saiu sairam custou custaram gastar");
  var INCOME_W = W("recebi recebemos receita receitas ganhei ganho ganhos entrou entraram entrada entradas renda");
  var BALANCE_W = W("saldo sobrou sobra economizei guardei balanco lucro");
  var MAX_W = W("maior maiores caro cara");
  var COUNT_W = W("quantas quantos vezes frequencia");
  var AVG_W = W("media medio");
  var FILLER = W("quanto quanta qual quais foi foram eu nos meu minha meus minhas total valor lancamento lancamentos usei fiz tive tem teve ja ate agora mes ano semana dia dias ultimos ultimas ultimo ultima passado passada este esta esse essa neste nesta nesse nessa deste desta desse dessa hoje ontem por no na em de do da com o a os as que mais gasto atual corrente inteiro todo toda periodo compra compras vez");
  var MONTH_W = {
    janeiro: 1,
    jan: 1,
    fevereiro: 2,
    fev: 2,
    marco: 3,
    abril: 4,
    abr: 4,
    maio: 5,
    junho: 6,
    jun: 6,
    julho: 7,
    jul: 7,
    agosto: 8,
    ago: 8,
    setembro: 9,
    set: 9,
    outubro: 10,
    out: 10,
    novembro: 11,
    nov: 11,
    dezembro: 12,
    dez: 12
  };
  var isDigits = (w) => /^\d+$/.test(w);
  var per = (from, to, label) => ({ from, to, label });
  function period(w, today2, used) {
    const f2 = ` ${w.join(" ")} `, has = (...p) => p.some((x) => f2.includes(` ${x} `)), ym = ymOf(today2), year = ymYear(ym);
    const m3 = / ultimos (\d{1,3}) dias /.exec(f2);
    if (m3) {
      const n = Math.min(366, Math.max(1, +m3[1]));
      used.add(m3[1]);
      return per(addDays(today2, 1 - n), today2, `últimos ${n} dias`);
    }
    if (has("hoje")) return per(today2, today2, "hoje");
    if (has("ontem")) {
      const d = addDays(today2, -1);
      return per(d, d, `ontem (${brDate(d)})`);
    }
    if (has("semana passada", "ultima semana")) {
      const mon = addDays(today2, 1 - weekday(today2) - 7), sun = addDays(mon, 6);
      return per(mon, sun, `semana passada (${brDayMonth(mon)} a ${brDayMonth(sun)})`);
    }
    if (has("semana")) {
      const mon = addDays(today2, 1 - weekday(today2));
      return per(mon, today2, `esta semana (desde ${brDayMonth(mon)})`);
    }
    if (has("mes passado", "ultimo mes")) return per(ymFirst(ym - 1), ymLast(ym - 1), brMonthYear(ym - 1));
    if (has("ano passado")) return per(`${year - 1}-01-01`, `${year - 1}-12-31`, `ano de ${year - 1}`);
    if (has("este ano", "esse ano", "neste ano", "nesse ano", "ano atual", "deste ano", "desse ano")) return per(`${year}-01-01`, today2, `este ano (${year})`);
    for (let i = 0; i < w.length; i++) {
      const mm = MONTH_W[w[i]];
      if (!mm) continue;
      used.add(w[i]);
      const yw = w.slice(i + 1, i + 3).find((x) => x.length === 4 && isDigits(x));
      let y2;
      if (yw) {
        y2 = +yw;
        used.add(yw);
      } else y2 = mm > ymMonth(ym) ? year - 1 : year;
      const t = y2 * 12 + mm - 1;
      return per(ymFirst(t), ymLast(t), brMonthYear(t));
    }
    const y = w.find((x) => x.length === 4 && isDigits(x) && +x >= 1990 && +x <= 2100);
    if (y) {
      used.add(y);
      const a = `${y}-01-01`, b = `${y}-12-31`, mx = today2 > a ? today2 : a;
      return per(a, b < mx ? b : mx, `ano de ${y}`);
    }
    return per(ymFirst(ym), ymLast(ym), `${brMonthYear(ym)} (este mês)`);
  }
  var Ask = {
    parse(question, s, today2) {
      const f2 = Text.fold(question), words = f2.split(" ").filter(Boolean), set = new Set(words), used = /* @__PURE__ */ new Set();
      let category = null, catKind = null;
      const padded = ` ${f2} `;
      for (const k of ["income", "expense"]) for (const c of s.cats[k]) {
        const fc = Text.fold(c);
        if (fc && padded.includes(` ${fc} `) && (category == null || fc.length > Text.fold(category).length)) {
          category = c;
          catKind = k;
        }
      }
      if (category != null) for (const x of Text.fold(category).split(" ")) used.add(x);
      const any = (ws) => words.some((x) => ws.has(x));
      const kind = any(INCOME_W) ? "income" : any(EXPENSE_W) ? "expense" : catKind;
      const intent = any(BALANCE_W) ? "BALANCE" : any(AVG_W) ? "AVERAGE" : any(MAX_W) ? "MAX" : any(COUNT_W) ? "COUNT" : "TOTAL";
      for (const ws of [EXPENSE_W, INCOME_W, BALANCE_W, MAX_W, COUNT_W, AVG_W]) for (const x of ws) used.add(x);
      void set;
      const p = period(words, today2, used);
      const rest = [...new Set(words.filter((x) => !used.has(x) && !FILLER.has(x) && !Text.STOP.has(x) && x.length >= 2 && !isDigits(x)))];
      const vocab = /* @__PURE__ */ new Set();
      for (const t of s.txs) for (const x of Text.fold(t.desc + " " + t.category).split(" ")) vocab.add(x);
      const vl = [...vocab], known = [], ignored = [];
      for (const x of rest) (vl.some((v) => v.startsWith(x)) ? known : ignored).push(x);
      return { intent, kind: intent === "BALANCE" ? null : kind ?? "expense", period: p, category, words: known, ignored };
    },
    answer(question, s, today2, money3 = Money.format) {
      const p = Ask.parse(question, s, today2);
      const all = s.txs.filter((t) => isFlow(t) && (p.kind == null || t.kind === p.kind) && t.date >= p.period.from && t.date <= p.period.to && (p.category == null || t.category === p.category) && (!p.words.length || ((d) => p.words.every((w) => ` ${d} `.includes(` ${w}`)))(Text.fold(t.desc + " " + t.category))));
      const done = all.filter((t) => t.paid), pending2 = all.filter((t) => !t.paid);
      const what = p.kind === "income" ? "receitas" : p.kind === "expense" ? "despesas" : "receitas e despesas";
      const filter = [p.category != null ? `categoria ${p.category}` : null, p.words.length ? `descrição com “${p.words.join(" ")}”` : null].filter(Boolean);
      const understood = `Como entendi: ${INTENT_LABELS[p.intent]} de ${what} · ${p.period.label}` + (filter.length ? " · " + filter.join(" · ") : "") + " · só valores realizados." + (p.ignored.length ? ` Ignorei ${p.ignored.map((x) => `“${x}”`).join(", ")}: não aparece em nenhum lançamento.` : "");
      const scope = (filter.length ? ` (${filter.join(", ")})` : "") + ` em ${p.period.label}`;
      const total = sum(done), verb = p.kind === "income" ? "recebeu" : "gastou";
      const pendNote = pending2.length && p.intent !== "BALANCE" ? ` Há ainda ${money3(sum(pending2))} pendente em ${plural(pending2.length, "lançamento", "lançamentos")}.` : "";
      let text;
      switch (p.intent) {
        case "TOTAL":
          text = !done.length ? `Não encontrei ${what} realizadas${scope}.${pendNote}` : `Você ${verb} ${money3(total)}${scope}, em ${plural(done.length, "lançamento", "lançamentos")}.${pendNote}`;
          break;
        case "COUNT":
          text = !done.length ? `Nenhum lançamento de ${what}${scope}.${pendNote}` : `${plural(done.length, "lançamento", "lançamentos")} de ${what}${scope}, somando ${money3(total)}.${pendNote}`;
          break;
        case "MAX": {
          const top = done.map((t, i) => [t, i]).sort((a, b) => b[0].value - a[0].value || a[1] - b[1]).slice(0, 3).map((x) => x[0]);
          text = !top.length ? `Não encontrei ${what} realizadas${scope}.` : `O maior foi “${top[0].desc}”: ${money3(top[0].value)} em ${brDate(top[0].date)} (${top[0].category}).` + (top.length > 1 ? " Depois: " + top.slice(1).map((t) => `“${t.desc}” ${money3(t.value)}`).join("; ") + "." : "");
          break;
        }
        case "AVERAGE": {
          const end = p.period.to < today2 ? p.period.to : today2;
          const days = Math.max(1, dayNum(end) - dayNum(p.period.from) + 1);
          text = !done.length ? `Não encontrei ${what} realizadas${scope}.` : `Média de ${money3(Math.trunc(total / days))} por dia${scope} (${money3(total)} em ${plural(days, "dia", "dias")} até ${brDate(end)}).`;
          break;
        }
        default: {
          const inc = sum(done.filter((t) => t.kind === "income")), exp = sum(done.filter((t) => t.kind === "expense"));
          text = `Em ${p.period.label}: receitas ${money3(inc)}, despesas ${money3(exp)}, saldo ${money3(inc - exp)}.`;
        }
      }
      return { text, understood, parsed: p, matches: done };
    }
  };

  // js/embedded-data.js
  var DICT_TEXT = "# Finan+ — Copyright (C) 2026 Juscelino Be\n# SPDX-License-Identifier: GPL-3.0-or-later\n# ============================================================================\n#  Finan+ · Dicionário inicial do assistente\n#  Este arquivo é lido pelo app para sugerir categorias pela descrição.\n#  Qualquer pessoa pode ler, corrigir ou ampliar. Formato:\n#\n#    [despesa: Categoria preferida | alternativa | outra alternativa]\n#    termo, outro termo, termo com várias palavras\n#\n#  - Vale o PRIMEIRO nome da seção que existir nas categorias do usuário.\n#    Se nenhum existir, a seção é ignorada.\n#  - Termos são comparados sem acento e sem diferenciar maiúsculas.\n#  - Termos de 5+ letras também casam com plurais simples (supermercado → supermercados).\n#  - Quando duas categorias empatam, o assistente NÃO sugere (prefere não errar).\n#  - O que o usuário já lançou sempre tem prioridade sobre este dicionário.\n# ============================================================================\n\n# ---------------------------------------------------------------- DESPESAS\n\n[despesa: Mercado | Supermercado | Alimentação]\nsupermercado, mercado, mercadinho, mercearia, hortifruti, sacolao, atacadao, atacado, assai, carrefour,\npao de acucar, extra, bompreco, zaffari, angeloni, condor, muffato, savegnago, sonda, supermercado dia,\noba hortifruti, mambo, hirota, makro, sams club, fort atacadista, mart minas, super nosso, verdemar,\nguanabara, prezunic, st marche, comper, giassi, bistek, coop, festval, feira, acougue\n\n[despesa: Delivery | Restaurante | Alimentação]\nifood, rappi, uber eats, eats, 99food, ze delivery, aiqfome, delivery\n\n[despesa: Restaurante | Alimentação]\nrestaurante, lanchonete, lanche, pizzaria, pizza, hamburgueria, burger, mcdonalds, mc donalds, bk,\nburger king, subway, habibs, giraffas, outback, madero, spoleto, china in box, kfc, popeyes, starbucks,\ncafeteria, cafe, padaria, panificadora, confeitaria, doceria, sorveteria, acai, pastelaria, churrascaria,\nself service, marmita, marmitex, almoco, jantar, bar, boteco, cervejaria, kopenhagen, cacau show\n\n[despesa: Combustível | Transporte]\nposto, combustivel, gasolina, etanol, alcool, diesel, gnv, ipiranga, shell, petrobras, br mania, raizen\n\n[despesa: Transporte]\nuber, 99 pop, 99app, 99 taxi, taxi, cabify, indriver, onibus, metro, trem, cptm, bilhete unico, brt, vlt,\npassagem, estacionamento, estapar, zona azul, pedagio, sem parar, conectcar, veloe, move mais, autopass,\nrecarga transporte, ipva, licenciamento, detran, multa transito, oficina, mecanico, borracharia,\nlava jato, lavagem, pneu, revisao carro, seguro auto, bike itau, tembici, patinete\n\n[despesa: Moradia | Casa | Contas]\naluguel, condominio, iptu, imobiliaria, quintoandar, quinto andar, financiamento imovel, prestacao casa,\ndiarista, faxina, reforma, material de construcao, leroy merlin, telhanorte, madeira madeira,\ntok stok, etna, camicado, mobly\n\n[despesa: Contas | Moradia | Casa]\nluz, energia, conta de luz, enel, cemig, copel, cpfl, light energia, celesc, coelba, celpe, cosern, equatorial,\nenergisa, neoenergia, rge, agua, conta de agua, sabesp, copasa, sanepar, cedae, caesb, embasa, compesa,\ncagece, saneago, corsan, casan, gas, comgas, naturgy, ultragaz, liquigas, supergasbras, internet,\nbanda larga, vivo fibra, claro net, net virtua, oi fibra, tim live, telefone, celular, recarga celular,\nvivo, claro, tim, oi fibra, oi celular\n\n[despesa: Assinaturas | Lazer]\nnetflix, spotify, disney, disney plus, hbo, hbo max, prime video, amazon prime, globoplay, paramount,\nstar plus, apple tv, apple music, deezer, youtube premium, youtube music, crunchyroll, mubi, telecine,\nxbox game pass, game pass, playstation plus, psn, nintendo, steam, icloud, google one, dropbox,\nmicrosoft 365, office 365, chatgpt, canva, assinatura, mensalidade app\n\n[despesa: Saúde]\nfarmacia, drogaria, drogasil, droga raia, raia, pague menos, panvel, pacheco, sao joao, venancio,\naraujo, nissei, onofre, ultrafarma, remedio, medicamento, consulta, medico, dentista, odonto,\nodontologia, exame, laboratorio, fleury, dasa, hermes pardini, sabin, clinica, hospital, pronto socorro,\npsicologo, terapia, fisioterapia, plano de saude, unimed, amil, bradesco saude, sulamerica, hapvida,\nnotredame, intermedica, prevent senior, porto saude, otica, oculos, lente\n\n[despesa: Academia | Saúde | Lazer]\nacademia, smart fit, smartfit, bluefit, bodytech, selfit, crossfit, pilates, yoga, gympass, wellhub, totalpass\n\n[despesa: Educação]\nescola, colegio, faculdade, universidade, mensalidade escolar, curso, cursinho, matricula, material escolar,\nlivraria, livro, apostila, udemy, alura, coursera, duolingo, ingles, idiomas, wizard, ccaa, fisk, cna,\nkumon, rematricula, uniforme escolar\n\n[despesa: Pets | Animais | Outros]\npetshop, pet shop, petz, cobasi, petlove, racao, veterinario, vet, banho e tosa\n\n[despesa: Vestuário | Compras | Outros]\nroupa, roupas, calcado, calcados, sapato, tenis, renner, riachuelo, marisa, zara, hering,\ncentauro, decathlon, netshoes, shein, havaianas, arezzo, youcom\n\n[despesa: Compras | Outros]\namazon, mercado livre, mercadolivre, magalu, magazine luiza, americanas, casas bahia, shopee,\naliexpress, kabum, fast shop, ponto frio\n\n[despesa: Beleza | Cuidados pessoais | Saúde]\nsalao, cabeleireiro, barbearia, barbeiro, manicure, depilacao, estetica, boticario, o boticario,\nnatura, sephora, avon, eudora, perfumaria\n\n[despesa: Lazer]\ncinema, cinemark, cinepolis, kinoplex, uci, teatro, show, ingresso, ingressos, sympla, eventim,\nticketmaster, parque, clube, viagem, hotel, pousada, airbnb, booking, decolar, passagem aerea, latam,\ngol linhas aereas, azul linhas aereas, cvc, hurb, jogo, game, praia, passeio, festa, balada\n\n[despesa: Impostos | Taxas | Outros]\nimposto, irpf, darf, das mei, inss, iof, tarifa bancaria, tarifa, anuidade, taxa, juros,\ncartorio, despachante\n\n[despesa: Presentes | Doações | Outros]\npresente, doacao, dizimo, oferta, vaquinha\n\n# ---------------------------------------------------------------- RECEITAS\n\n[receita: Salário]\nsalario, salario mensal, folha, folha de pagamento, holerite, adiantamento salarial, vale, 13o, decimo terceiro,\nferias, plr, participacao nos lucros, pro labore, prolabore\n\n[receita: Investimentos]\nrendimento, rendimentos, dividendo, dividendos, jcp, juros sobre capital, cdb, lci, lca, tesouro direto,\ntesouro, poupanca, resgate, fii, fundo imobiliario, cashback\n\n[receita: Extra | Outros]\nfreela, freelance, bico, venda, vendi, comissao, gorjeta, reembolso, premio, restituicao, aluguel recebido,\nservico prestado, uber motorista, 99 motorista, ifood entregador\n";
  var LICENSES = { "licenca/LICENSE.txt": `                    GNU GENERAL PUBLIC LICENSE
                       Version 3, 29 June 2007

 Copyright (C) 2007 Free Software Foundation, Inc. <https://fsf.org/>
 Everyone is permitted to copy and distribute verbatim copies
 of this license document, but changing it is not allowed.

                            Preamble

  The GNU General Public License is a free, copyleft license for
software and other kinds of works.

  The licenses for most software and other practical works are designed
to take away your freedom to share and change the works.  By contrast,
the GNU General Public License is intended to guarantee your freedom to
share and change all versions of a program--to make sure it remains free
software for all its users.  We, the Free Software Foundation, use the
GNU General Public License for most of our software; it applies also to
any other work released this way by its authors.  You can apply it to
your programs, too.

  When we speak of free software, we are referring to freedom, not
price.  Our General Public Licenses are designed to make sure that you
have the freedom to distribute copies of free software (and charge for
them if you wish), that you receive source code or can get it if you
want it, that you can change the software or use pieces of it in new
free programs, and that you know you can do these things.

  To protect your rights, we need to prevent others from denying you
these rights or asking you to surrender the rights.  Therefore, you have
certain responsibilities if you distribute copies of the software, or if
you modify it: responsibilities to respect the freedom of others.

  For example, if you distribute copies of such a program, whether
gratis or for a fee, you must pass on to the recipients the same
freedoms that you received.  You must make sure that they, too, receive
or can get the source code.  And you must show them these terms so they
know their rights.

  Developers that use the GNU GPL protect your rights with two steps:
(1) assert copyright on the software, and (2) offer you this License
giving you legal permission to copy, distribute and/or modify it.

  For the developers' and authors' protection, the GPL clearly explains
that there is no warranty for this free software.  For both users' and
authors' sake, the GPL requires that modified versions be marked as
changed, so that their problems will not be attributed erroneously to
authors of previous versions.

  Some devices are designed to deny users access to install or run
modified versions of the software inside them, although the manufacturer
can do so.  This is fundamentally incompatible with the aim of
protecting users' freedom to change the software.  The systematic
pattern of such abuse occurs in the area of products for individuals to
use, which is precisely where it is most unacceptable.  Therefore, we
have designed this version of the GPL to prohibit the practice for those
products.  If such problems arise substantially in other domains, we
stand ready to extend this provision to those domains in future versions
of the GPL, as needed to protect the freedom of users.

  Finally, every program is threatened constantly by software patents.
States should not allow patents to restrict development and use of
software on general-purpose computers, but in those that do, we wish to
avoid the special danger that patents applied to a free program could
make it effectively proprietary.  To prevent this, the GPL assures that
patents cannot be used to render the program non-free.

  The precise terms and conditions for copying, distribution and
modification follow.

                       TERMS AND CONDITIONS

  0. Definitions.

  "This License" refers to version 3 of the GNU General Public License.

  "Copyright" also means copyright-like laws that apply to other kinds of
works, such as semiconductor masks.

  "The Program" refers to any copyrightable work licensed under this
License.  Each licensee is addressed as "you".  "Licensees" and
"recipients" may be individuals or organizations.

  To "modify" a work means to copy from or adapt all or part of the work
in a fashion requiring copyright permission, other than the making of an
exact copy.  The resulting work is called a "modified version" of the
earlier work or a work "based on" the earlier work.

  A "covered work" means either the unmodified Program or a work based
on the Program.

  To "propagate" a work means to do anything with it that, without
permission, would make you directly or secondarily liable for
infringement under applicable copyright law, except executing it on a
computer or modifying a private copy.  Propagation includes copying,
distribution (with or without modification), making available to the
public, and in some countries other activities as well.

  To "convey" a work means any kind of propagation that enables other
parties to make or receive copies.  Mere interaction with a user through
a computer network, with no transfer of a copy, is not conveying.

  An interactive user interface displays "Appropriate Legal Notices"
to the extent that it includes a convenient and prominently visible
feature that (1) displays an appropriate copyright notice, and (2)
tells the user that there is no warranty for the work (except to the
extent that warranties are provided), that licensees may convey the
work under this License, and how to view a copy of this License.  If
the interface presents a list of user commands or options, such as a
menu, a prominent item in the list meets this criterion.

  1. Source Code.

  The "source code" for a work means the preferred form of the work
for making modifications to it.  "Object code" means any non-source
form of a work.

  A "Standard Interface" means an interface that either is an official
standard defined by a recognized standards body, or, in the case of
interfaces specified for a particular programming language, one that
is widely used among developers working in that language.

  The "System Libraries" of an executable work include anything, other
than the work as a whole, that (a) is included in the normal form of
packaging a Major Component, but which is not part of that Major
Component, and (b) serves only to enable use of the work with that
Major Component, or to implement a Standard Interface for which an
implementation is available to the public in source code form.  A
"Major Component", in this context, means a major essential component
(kernel, window system, and so on) of the specific operating system
(if any) on which the executable work runs, or a compiler used to
produce the work, or an object code interpreter used to run it.

  The "Corresponding Source" for a work in object code form means all
the source code needed to generate, install, and (for an executable
work) run the object code and to modify the work, including scripts to
control those activities.  However, it does not include the work's
System Libraries, or general-purpose tools or generally available free
programs which are used unmodified in performing those activities but
which are not part of the work.  For example, Corresponding Source
includes interface definition files associated with source files for
the work, and the source code for shared libraries and dynamically
linked subprograms that the work is specifically designed to require,
such as by intimate data communication or control flow between those
subprograms and other parts of the work.

  The Corresponding Source need not include anything that users
can regenerate automatically from other parts of the Corresponding
Source.

  The Corresponding Source for a work in source code form is that
same work.

  2. Basic Permissions.

  All rights granted under this License are granted for the term of
copyright on the Program, and are irrevocable provided the stated
conditions are met.  This License explicitly affirms your unlimited
permission to run the unmodified Program.  The output from running a
covered work is covered by this License only if the output, given its
content, constitutes a covered work.  This License acknowledges your
rights of fair use or other equivalent, as provided by copyright law.

  You may make, run and propagate covered works that you do not
convey, without conditions so long as your license otherwise remains
in force.  You may convey covered works to others for the sole purpose
of having them make modifications exclusively for you, or provide you
with facilities for running those works, provided that you comply with
the terms of this License in conveying all material for which you do
not control copyright.  Those thus making or running the covered works
for you must do so exclusively on your behalf, under your direction
and control, on terms that prohibit them from making any copies of
your copyrighted material outside their relationship with you.

  Conveying under any other circumstances is permitted solely under
the conditions stated below.  Sublicensing is not allowed; section 10
makes it unnecessary.

  3. Protecting Users' Legal Rights From Anti-Circumvention Law.

  No covered work shall be deemed part of an effective technological
measure under any applicable law fulfilling obligations under article
11 of the WIPO copyright treaty adopted on 20 December 1996, or
similar laws prohibiting or restricting circumvention of such
measures.

  When you convey a covered work, you waive any legal power to forbid
circumvention of technological measures to the extent such circumvention
is effected by exercising rights under this License with respect to
the covered work, and you disclaim any intention to limit operation or
modification of the work as a means of enforcing, against the work's
users, your or third parties' legal rights to forbid circumvention of
technological measures.

  4. Conveying Verbatim Copies.

  You may convey verbatim copies of the Program's source code as you
receive it, in any medium, provided that you conspicuously and
appropriately publish on each copy an appropriate copyright notice;
keep intact all notices stating that this License and any
non-permissive terms added in accord with section 7 apply to the code;
keep intact all notices of the absence of any warranty; and give all
recipients a copy of this License along with the Program.

  You may charge any price or no price for each copy that you convey,
and you may offer support or warranty protection for a fee.

  5. Conveying Modified Source Versions.

  You may convey a work based on the Program, or the modifications to
produce it from the Program, in the form of source code under the
terms of section 4, provided that you also meet all of these conditions:

    a) The work must carry prominent notices stating that you modified
    it, and giving a relevant date.

    b) The work must carry prominent notices stating that it is
    released under this License and any conditions added under section
    7.  This requirement modifies the requirement in section 4 to
    "keep intact all notices".

    c) You must license the entire work, as a whole, under this
    License to anyone who comes into possession of a copy.  This
    License will therefore apply, along with any applicable section 7
    additional terms, to the whole of the work, and all its parts,
    regardless of how they are packaged.  This License gives no
    permission to license the work in any other way, but it does not
    invalidate such permission if you have separately received it.

    d) If the work has interactive user interfaces, each must display
    Appropriate Legal Notices; however, if the Program has interactive
    interfaces that do not display Appropriate Legal Notices, your
    work need not make them do so.

  A compilation of a covered work with other separate and independent
works, which are not by their nature extensions of the covered work,
and which are not combined with it such as to form a larger program,
in or on a volume of a storage or distribution medium, is called an
"aggregate" if the compilation and its resulting copyright are not
used to limit the access or legal rights of the compilation's users
beyond what the individual works permit.  Inclusion of a covered work
in an aggregate does not cause this License to apply to the other
parts of the aggregate.

  6. Conveying Non-Source Forms.

  You may convey a covered work in object code form under the terms
of sections 4 and 5, provided that you also convey the
machine-readable Corresponding Source under the terms of this License,
in one of these ways:

    a) Convey the object code in, or embodied in, a physical product
    (including a physical distribution medium), accompanied by the
    Corresponding Source fixed on a durable physical medium
    customarily used for software interchange.

    b) Convey the object code in, or embodied in, a physical product
    (including a physical distribution medium), accompanied by a
    written offer, valid for at least three years and valid for as
    long as you offer spare parts or customer support for that product
    model, to give anyone who possesses the object code either (1) a
    copy of the Corresponding Source for all the software in the
    product that is covered by this License, on a durable physical
    medium customarily used for software interchange, for a price no
    more than your reasonable cost of physically performing this
    conveying of source, or (2) access to copy the
    Corresponding Source from a network server at no charge.

    c) Convey individual copies of the object code with a copy of the
    written offer to provide the Corresponding Source.  This
    alternative is allowed only occasionally and noncommercially, and
    only if you received the object code with such an offer, in accord
    with subsection 6b.

    d) Convey the object code by offering access from a designated
    place (gratis or for a charge), and offer equivalent access to the
    Corresponding Source in the same way through the same place at no
    further charge.  You need not require recipients to copy the
    Corresponding Source along with the object code.  If the place to
    copy the object code is a network server, the Corresponding Source
    may be on a different server (operated by you or a third party)
    that supports equivalent copying facilities, provided you maintain
    clear directions next to the object code saying where to find the
    Corresponding Source.  Regardless of what server hosts the
    Corresponding Source, you remain obligated to ensure that it is
    available for as long as needed to satisfy these requirements.

    e) Convey the object code using peer-to-peer transmission, provided
    you inform other peers where the object code and Corresponding
    Source of the work are being offered to the general public at no
    charge under subsection 6d.

  A separable portion of the object code, whose source code is excluded
from the Corresponding Source as a System Library, need not be
included in conveying the object code work.

  A "User Product" is either (1) a "consumer product", which means any
tangible personal property which is normally used for personal, family,
or household purposes, or (2) anything designed or sold for incorporation
into a dwelling.  In determining whether a product is a consumer product,
doubtful cases shall be resolved in favor of coverage.  For a particular
product received by a particular user, "normally used" refers to a
typical or common use of that class of product, regardless of the status
of the particular user or of the way in which the particular user
actually uses, or expects or is expected to use, the product.  A product
is a consumer product regardless of whether the product has substantial
commercial, industrial or non-consumer uses, unless such uses represent
the only significant mode of use of the product.

  "Installation Information" for a User Product means any methods,
procedures, authorization keys, or other information required to install
and execute modified versions of a covered work in that User Product from
a modified version of its Corresponding Source.  The information must
suffice to ensure that the continued functioning of the modified object
code is in no case prevented or interfered with solely because
modification has been made.

  If you convey an object code work under this section in, or with, or
specifically for use in, a User Product, and the conveying occurs as
part of a transaction in which the right of possession and use of the
User Product is transferred to the recipient in perpetuity or for a
fixed term (regardless of how the transaction is characterized), the
Corresponding Source conveyed under this section must be accompanied
by the Installation Information.  But this requirement does not apply
if neither you nor any third party retains the ability to install
modified object code on the User Product (for example, the work has
been installed in ROM).

  The requirement to provide Installation Information does not include a
requirement to continue to provide support service, warranty, or updates
for a work that has been modified or installed by the recipient, or for
the User Product in which it has been modified or installed.  Access to a
network may be denied when the modification itself materially and
adversely affects the operation of the network or violates the rules and
protocols for communication across the network.

  Corresponding Source conveyed, and Installation Information provided,
in accord with this section must be in a format that is publicly
documented (and with an implementation available to the public in
source code form), and must require no special password or key for
unpacking, reading or copying.

  7. Additional Terms.

  "Additional permissions" are terms that supplement the terms of this
License by making exceptions from one or more of its conditions.
Additional permissions that are applicable to the entire Program shall
be treated as though they were included in this License, to the extent
that they are valid under applicable law.  If additional permissions
apply only to part of the Program, that part may be used separately
under those permissions, but the entire Program remains governed by
this License without regard to the additional permissions.

  When you convey a copy of a covered work, you may at your option
remove any additional permissions from that copy, or from any part of
it.  (Additional permissions may be written to require their own
removal in certain cases when you modify the work.)  You may place
additional permissions on material, added by you to a covered work,
for which you have or can give appropriate copyright permission.

  Notwithstanding any other provision of this License, for material you
add to a covered work, you may (if authorized by the copyright holders of
that material) supplement the terms of this License with terms:

    a) Disclaiming warranty or limiting liability differently from the
    terms of sections 15 and 16 of this License; or

    b) Requiring preservation of specified reasonable legal notices or
    author attributions in that material or in the Appropriate Legal
    Notices displayed by works containing it; or

    c) Prohibiting misrepresentation of the origin of that material, or
    requiring that modified versions of such material be marked in
    reasonable ways as different from the original version; or

    d) Limiting the use for publicity purposes of names of licensors or
    authors of the material; or

    e) Declining to grant rights under trademark law for use of some
    trade names, trademarks, or service marks; or

    f) Requiring indemnification of licensors and authors of that
    material by anyone who conveys the material (or modified versions of
    it) with contractual assumptions of liability to the recipient, for
    any liability that these contractual assumptions directly impose on
    those licensors and authors.

  All other non-permissive additional terms are considered "further
restrictions" within the meaning of section 10.  If the Program as you
received it, or any part of it, contains a notice stating that it is
governed by this License along with a term that is a further
restriction, you may remove that term.  If a license document contains
a further restriction but permits relicensing or conveying under this
License, you may add to a covered work material governed by the terms
of that license document, provided that the further restriction does
not survive such relicensing or conveying.

  If you add terms to a covered work in accord with this section, you
must place, in the relevant source files, a statement of the
additional terms that apply to those files, or a notice indicating
where to find the applicable terms.

  Additional terms, permissive or non-permissive, may be stated in the
form of a separately written license, or stated as exceptions;
the above requirements apply either way.

  8. Termination.

  You may not propagate or modify a covered work except as expressly
provided under this License.  Any attempt otherwise to propagate or
modify it is void, and will automatically terminate your rights under
this License (including any patent licenses granted under the third
paragraph of section 11).

  However, if you cease all violation of this License, then your
license from a particular copyright holder is reinstated (a)
provisionally, unless and until the copyright holder explicitly and
finally terminates your license, and (b) permanently, if the copyright
holder fails to notify you of the violation by some reasonable means
prior to 60 days after the cessation.

  Moreover, your license from a particular copyright holder is
reinstated permanently if the copyright holder notifies you of the
violation by some reasonable means, this is the first time you have
received notice of violation of this License (for any work) from that
copyright holder, and you cure the violation prior to 30 days after
your receipt of the notice.

  Termination of your rights under this section does not terminate the
licenses of parties who have received copies or rights from you under
this License.  If your rights have been terminated and not permanently
reinstated, you do not qualify to receive new licenses for the same
material under section 10.

  9. Acceptance Not Required for Having Copies.

  You are not required to accept this License in order to receive or
run a copy of the Program.  Ancillary propagation of a covered work
occurring solely as a consequence of using peer-to-peer transmission
to receive a copy likewise does not require acceptance.  However,
nothing other than this License grants you permission to propagate or
modify any covered work.  These actions infringe copyright if you do
not accept this License.  Therefore, by modifying or propagating a
covered work, you indicate your acceptance of this License to do so.

  10. Automatic Licensing of Downstream Recipients.

  Each time you convey a covered work, the recipient automatically
receives a license from the original licensors, to run, modify and
propagate that work, subject to this License.  You are not responsible
for enforcing compliance by third parties with this License.

  An "entity transaction" is a transaction transferring control of an
organization, or substantially all assets of one, or subdividing an
organization, or merging organizations.  If propagation of a covered
work results from an entity transaction, each party to that
transaction who receives a copy of the work also receives whatever
licenses to the work the party's predecessor in interest had or could
give under the previous paragraph, plus a right to possession of the
Corresponding Source of the work from the predecessor in interest, if
the predecessor has it or can get it with reasonable efforts.

  You may not impose any further restrictions on the exercise of the
rights granted or affirmed under this License.  For example, you may
not impose a license fee, royalty, or other charge for exercise of
rights granted under this License, and you may not initiate litigation
(including a cross-claim or counterclaim in a lawsuit) alleging that
any patent claim is infringed by making, using, selling, offering for
sale, or importing the Program or any portion of it.

  11. Patents.

  A "contributor" is a copyright holder who authorizes use under this
License of the Program or a work on which the Program is based.  The
work thus licensed is called the contributor's "contributor version".

  A contributor's "essential patent claims" are all patent claims
owned or controlled by the contributor, whether already acquired or
hereafter acquired, that would be infringed by some manner, permitted
by this License, of making, using, or selling its contributor version,
but do not include claims that would be infringed only as a
consequence of further modification of the contributor version.  For
purposes of this definition, "control" includes the right to grant
patent sublicenses in a manner consistent with the requirements of
this License.

  Each contributor grants you a non-exclusive, worldwide, royalty-free
patent license under the contributor's essential patent claims, to
make, use, sell, offer for sale, import and otherwise run, modify and
propagate the contents of its contributor version.

  In the following three paragraphs, a "patent license" is any express
agreement or commitment, however denominated, not to enforce a patent
(such as an express permission to practice a patent or covenant not to
sue for patent infringement).  To "grant" such a patent license to a
party means to make such an agreement or commitment not to enforce a
patent against the party.

  If you convey a covered work, knowingly relying on a patent license,
and the Corresponding Source of the work is not available for anyone
to copy, free of charge and under the terms of this License, through a
publicly available network server or other readily accessible means,
then you must either (1) cause the Corresponding Source to be so
available, or (2) arrange to deprive yourself of the benefit of the
patent license for this particular work, or (3) arrange, in a manner
consistent with the requirements of this License, to extend the patent
license to downstream recipients.  "Knowingly relying" means you have
actual knowledge that, but for the patent license, your conveying the
covered work in a country, or your recipient's use of the covered work
in a country, would infringe one or more identifiable patents in that
country that you have reason to believe are valid.

  If, pursuant to or in connection with a single transaction or
arrangement, you convey, or propagate by procuring conveyance of, a
covered work, and grant a patent license to some of the parties
receiving the covered work authorizing them to use, propagate, modify
or convey a specific copy of the covered work, then the patent license
you grant is automatically extended to all recipients of the covered
work and works based on it.

  A patent license is "discriminatory" if it does not include within
the scope of its coverage, prohibits the exercise of, or is
conditioned on the non-exercise of one or more of the rights that are
specifically granted under this License.  You may not convey a covered
work if you are a party to an arrangement with a third party that is
in the business of distributing software, under which you make payment
to the third party based on the extent of your activity of conveying
the work, and under which the third party grants, to any of the
parties who would receive the covered work from you, a discriminatory
patent license (a) in connection with copies of the covered work
conveyed by you (or copies made from those copies), or (b) primarily
for and in connection with specific products or compilations that
contain the covered work, unless you entered into that arrangement,
or that patent license was granted, prior to 28 March 2007.

  Nothing in this License shall be construed as excluding or limiting
any implied license or other defenses to infringement that may
otherwise be available to you under applicable patent law.

  12. No Surrender of Others' Freedom.

  If conditions are imposed on you (whether by court order, agreement or
otherwise) that contradict the conditions of this License, they do not
excuse you from the conditions of this License.  If you cannot convey a
covered work so as to satisfy simultaneously your obligations under this
License and any other pertinent obligations, then as a consequence you may
not convey it at all.  For example, if you agree to terms that obligate you
to collect a royalty for further conveying from those to whom you convey
the Program, the only way you could satisfy both those terms and this
License would be to refrain entirely from conveying the Program.

  13. Use with the GNU Affero General Public License.

  Notwithstanding any other provision of this License, you have
permission to link or combine any covered work with a work licensed
under version 3 of the GNU Affero General Public License into a single
combined work, and to convey the resulting work.  The terms of this
License will continue to apply to the part which is the covered work,
but the special requirements of the GNU Affero General Public License,
section 13, concerning interaction through a network will apply to the
combination as such.

  14. Revised Versions of this License.

  The Free Software Foundation may publish revised and/or new versions of
the GNU General Public License from time to time.  Such new versions will
be similar in spirit to the present version, but may differ in detail to
address new problems or concerns.

  Each version is given a distinguishing version number.  If the
Program specifies that a certain numbered version of the GNU General
Public License "or any later version" applies to it, you have the
option of following the terms and conditions either of that numbered
version or of any later version published by the Free Software
Foundation.  If the Program does not specify a version number of the
GNU General Public License, you may choose any version ever published
by the Free Software Foundation.

  If the Program specifies that a proxy can decide which future
versions of the GNU General Public License can be used, that proxy's
public statement of acceptance of a version permanently authorizes you
to choose that version for the Program.

  Later license versions may give you additional or different
permissions.  However, no additional obligations are imposed on any
author or copyright holder as a result of your choosing to follow a
later version.

  15. Disclaimer of Warranty.

  THERE IS NO WARRANTY FOR THE PROGRAM, TO THE EXTENT PERMITTED BY
APPLICABLE LAW.  EXCEPT WHEN OTHERWISE STATED IN WRITING THE COPYRIGHT
HOLDERS AND/OR OTHER PARTIES PROVIDE THE PROGRAM "AS IS" WITHOUT WARRANTY
OF ANY KIND, EITHER EXPRESSED OR IMPLIED, INCLUDING, BUT NOT LIMITED TO,
THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR
PURPOSE.  THE ENTIRE RISK AS TO THE QUALITY AND PERFORMANCE OF THE PROGRAM
IS WITH YOU.  SHOULD THE PROGRAM PROVE DEFECTIVE, YOU ASSUME THE COST OF
ALL NECESSARY SERVICING, REPAIR OR CORRECTION.

  16. Limitation of Liability.

  IN NO EVENT UNLESS REQUIRED BY APPLICABLE LAW OR AGREED TO IN WRITING
WILL ANY COPYRIGHT HOLDER, OR ANY OTHER PARTY WHO MODIFIES AND/OR CONVEYS
THE PROGRAM AS PERMITTED ABOVE, BE LIABLE TO YOU FOR DAMAGES, INCLUDING ANY
GENERAL, SPECIAL, INCIDENTAL OR CONSEQUENTIAL DAMAGES ARISING OUT OF THE
USE OR INABILITY TO USE THE PROGRAM (INCLUDING BUT NOT LIMITED TO LOSS OF
DATA OR DATA BEING RENDERED INACCURATE OR LOSSES SUSTAINED BY YOU OR THIRD
PARTIES OR A FAILURE OF THE PROGRAM TO OPERATE WITH ANY OTHER PROGRAMS),
EVEN IF SUCH HOLDER OR OTHER PARTY HAS BEEN ADVISED OF THE POSSIBILITY OF
SUCH DAMAGES.

  17. Interpretation of Sections 15 and 16.

  If the disclaimer of warranty and limitation of liability provided
above cannot be given local legal effect according to their terms,
reviewing courts shall apply local law that most closely approximates
an absolute waiver of all civil liability in connection with the
Program, unless a warranty or assumption of liability accompanies a
copy of the Program in return for a fee.

                     END OF TERMS AND CONDITIONS

            How to Apply These Terms to Your New Programs

  If you develop a new program, and you want it to be of the greatest
possible use to the public, the best way to achieve this is to make it
free software which everyone can redistribute and change under these terms.

  To do so, attach the following notices to the program.  It is safest
to attach them to the start of each source file to most effectively
state the exclusion of warranty; and each file should have at least
the "copyright" line and a pointer to where the full notice is found.

    <one line to give the program's name and a brief idea of what it does.>
    Copyright (C) <year>  <name of author>

    This program is free software: you can redistribute it and/or modify
    it under the terms of the GNU General Public License as published by
    the Free Software Foundation, either version 3 of the License, or
    (at your option) any later version.

    This program is distributed in the hope that it will be useful,
    but WITHOUT ANY WARRANTY; without even the implied warranty of
    MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
    GNU General Public License for more details.

    You should have received a copy of the GNU General Public License
    along with this program.  If not, see <https://www.gnu.org/licenses/>.

Also add information on how to contact you by electronic and paper mail.

  If the program does terminal interaction, make it output a short
notice like this when it starts in an interactive mode:

    <program>  Copyright (C) <year>  <name of author>
    This program comes with ABSOLUTELY NO WARRANTY; for details type \`show w'.
    This is free software, and you are welcome to redistribute it
    under certain conditions; type \`show c' for details.

The hypothetical commands \`show w' and \`show c' should show the appropriate
parts of the General Public License.  Of course, your program's commands
might be different; for a GUI interface, you would use an "about box".

  You should also get your employer (if you work as a programmer) or school,
if any, to sign a "copyright disclaimer" for the program, if necessary.
For more information on this, and how to apply and follow the GNU GPL, see
<https://www.gnu.org/licenses/>.

  The GNU General Public License does not permit incorporating your program
into proprietary programs.  If your program is a subroutine library, you
may consider it more useful to permit linking proprietary applications with
the library.  If this is what you want to do, use the GNU Lesser General
Public License instead of this License.  But first, please read
<https://www.gnu.org/licenses/why-not-lgpl.html>.
`, "licenca/APACHE-2.0.txt": `
                                 Apache License
                           Version 2.0, January 2004
                        http://www.apache.org/licenses/

   TERMS AND CONDITIONS FOR USE, REPRODUCTION, AND DISTRIBUTION

   1. Definitions.

      "License" shall mean the terms and conditions for use, reproduction,
      and distribution as defined by Sections 1 through 9 of this document.

      "Licensor" shall mean the copyright owner or entity authorized by
      the copyright owner that is granting the License.

      "Legal Entity" shall mean the union of the acting entity and all
      other entities that control, are controlled by, or are under common
      control with that entity. For the purposes of this definition,
      "control" means (i) the power, direct or indirect, to cause the
      direction or management of such entity, whether by contract or
      otherwise, or (ii) ownership of fifty percent (50%) or more of the
      outstanding shares, or (iii) beneficial ownership of such entity.

      "You" (or "Your") shall mean an individual or Legal Entity
      exercising permissions granted by this License.

      "Source" form shall mean the preferred form for making modifications,
      including but not limited to software source code, documentation
      source, and configuration files.

      "Object" form shall mean any form resulting from mechanical
      transformation or translation of a Source form, including but
      not limited to compiled object code, generated documentation,
      and conversions to other media types.

      "Work" shall mean the work of authorship, whether in Source or
      Object form, made available under the License, as indicated by a
      copyright notice that is included in or attached to the work
      (an example is provided in the Appendix below).

      "Derivative Works" shall mean any work, whether in Source or Object
      form, that is based on (or derived from) the Work and for which the
      editorial revisions, annotations, elaborations, or other modifications
      represent, as a whole, an original work of authorship. For the purposes
      of this License, Derivative Works shall not include works that remain
      separable from, or merely link (or bind by name) to the interfaces of,
      the Work and Derivative Works thereof.

      "Contribution" shall mean any work of authorship, including
      the original version of the Work and any modifications or additions
      to that Work or Derivative Works thereof, that is intentionally
      submitted to Licensor for inclusion in the Work by the copyright owner
      or by an individual or Legal Entity authorized to submit on behalf of
      the copyright owner. For the purposes of this definition, "submitted"
      means any form of electronic, verbal, or written communication sent
      to the Licensor or its representatives, including but not limited to
      communication on electronic mailing lists, source code control systems,
      and issue tracking systems that are managed by, or on behalf of, the
      Licensor for the purpose of discussing and improving the Work, but
      excluding communication that is conspicuously marked or otherwise
      designated in writing by the copyright owner as "Not a Contribution."

      "Contributor" shall mean Licensor and any individual or Legal Entity
      on behalf of whom a Contribution has been received by Licensor and
      subsequently incorporated within the Work.

   2. Grant of Copyright License. Subject to the terms and conditions of
      this License, each Contributor hereby grants to You a perpetual,
      worldwide, non-exclusive, no-charge, royalty-free, irrevocable
      copyright license to reproduce, prepare Derivative Works of,
      publicly display, publicly perform, sublicense, and distribute the
      Work and such Derivative Works in Source or Object form.

   3. Grant of Patent License. Subject to the terms and conditions of
      this License, each Contributor hereby grants to You a perpetual,
      worldwide, non-exclusive, no-charge, royalty-free, irrevocable
      (except as stated in this section) patent license to make, have made,
      use, offer to sell, sell, import, and otherwise transfer the Work,
      where such license applies only to those patent claims licensable
      by such Contributor that are necessarily infringed by their
      Contribution(s) alone or by combination of their Contribution(s)
      with the Work to which such Contribution(s) was submitted. If You
      institute patent litigation against any entity (including a
      cross-claim or counterclaim in a lawsuit) alleging that the Work
      or a Contribution incorporated within the Work constitutes direct
      or contributory patent infringement, then any patent licenses
      granted to You under this License for that Work shall terminate
      as of the date such litigation is filed.

   4. Redistribution. You may reproduce and distribute copies of the
      Work or Derivative Works thereof in any medium, with or without
      modifications, and in Source or Object form, provided that You
      meet the following conditions:

      (a) You must give any other recipients of the Work or
          Derivative Works a copy of this License; and

      (b) You must cause any modified files to carry prominent notices
          stating that You changed the files; and

      (c) You must retain, in the Source form of any Derivative Works
          that You distribute, all copyright, patent, trademark, and
          attribution notices from the Source form of the Work,
          excluding those notices that do not pertain to any part of
          the Derivative Works; and

      (d) If the Work includes a "NOTICE" text file as part of its
          distribution, then any Derivative Works that You distribute must
          include a readable copy of the attribution notices contained
          within such NOTICE file, excluding those notices that do not
          pertain to any part of the Derivative Works, in at least one
          of the following places: within a NOTICE text file distributed
          as part of the Derivative Works; within the Source form or
          documentation, if provided along with the Derivative Works; or,
          within a display generated by the Derivative Works, if and
          wherever such third-party notices normally appear. The contents
          of the NOTICE file are for informational purposes only and
          do not modify the License. You may add Your own attribution
          notices within Derivative Works that You distribute, alongside
          or as an addendum to the NOTICE text from the Work, provided
          that such additional attribution notices cannot be construed
          as modifying the License.

      You may add Your own copyright statement to Your modifications and
      may provide additional or different license terms and conditions
      for use, reproduction, or distribution of Your modifications, or
      for any such Derivative Works as a whole, provided Your use,
      reproduction, and distribution of the Work otherwise complies with
      the conditions stated in this License.

   5. Submission of Contributions. Unless You explicitly state otherwise,
      any Contribution intentionally submitted for inclusion in the Work
      by You to the Licensor shall be under the terms and conditions of
      this License, without any additional terms or conditions.
      Notwithstanding the above, nothing herein shall supersede or modify
      the terms of any separate license agreement you may have executed
      with Licensor regarding such Contributions.

   6. Trademarks. This License does not grant permission to use the trade
      names, trademarks, service marks, or product names of the Licensor,
      except as required for reasonable and customary use in describing the
      origin of the Work and reproducing the content of the NOTICE file.

   7. Disclaimer of Warranty. Unless required by applicable law or
      agreed to in writing, Licensor provides the Work (and each
      Contributor provides its Contributions) on an "AS IS" BASIS,
      WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or
      implied, including, without limitation, any warranties or conditions
      of TITLE, NON-INFRINGEMENT, MERCHANTABILITY, or FITNESS FOR A
      PARTICULAR PURPOSE. You are solely responsible for determining the
      appropriateness of using or redistributing the Work and assume any
      risks associated with Your exercise of permissions under this License.

   8. Limitation of Liability. In no event and under no legal theory,
      whether in tort (including negligence), contract, or otherwise,
      unless required by applicable law (such as deliberate and grossly
      negligent acts) or agreed to in writing, shall any Contributor be
      liable to You for damages, including any direct, indirect, special,
      incidental, or consequential damages of any character arising as a
      result of this License or out of the use or inability to use the
      Work (including but not limited to damages for loss of goodwill,
      work stoppage, computer failure or malfunction, or any and all
      other commercial damages or losses), even if such Contributor
      has been advised of the possibility of such damages.

   9. Accepting Warranty or Additional Liability. While redistributing
      the Work or Derivative Works thereof, You may choose to offer,
      and charge a fee for, acceptance of support, warranty, indemnity,
      or other liability obligations and/or rights consistent with this
      License. However, in accepting such obligations, You may act only
      on Your own behalf and on Your sole responsibility, not on behalf
      of any other Contributor, and only if You agree to indemnify,
      defend, and hold each Contributor harmless for any liability
      incurred by, or claims asserted against, such Contributor by reason
      of your accepting any such warranty or additional liability.

   END OF TERMS AND CONDITIONS

   APPENDIX: How to apply the Apache License to your work.

      To apply the Apache License to your work, attach the following
      boilerplate notice, with the fields enclosed by brackets "[]"
      replaced with your own identifying information. (Don't include
      the brackets!)  The text should be enclosed in the appropriate
      comment syntax for the file format. We also recommend that a
      file or class name and description of purpose be included on the
      same "printed page" as the copyright notice for easier
      identification within third-party archives.

   Copyright [yyyy] [name of copyright owner]

   Licensed under the Apache License, Version 2.0 (the "License");
   you may not use this file except in compliance with the License.
   You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
`, "licenca/PHOSPHOR-MIT.txt": 'MIT License\r\n\r\nCopyright (c) 2023 Phosphor Icons\r\n\r\nPermission is hereby granted, free of charge, to any person obtaining a copy\r\nof this software and associated documentation files (the "Software"), to deal\r\nin the Software without restriction, including without limitation the rights\r\nto use, copy, modify, merge, publish, distribute, sublicense, and/or sell\r\ncopies of the Software, and to permit persons to whom the Software is\r\nfurnished to do so, subject to the following conditions:\r\n\r\nThe above copyright notice and this permission notice shall be included in all\r\ncopies or substantial portions of the Software.\r\n\r\nTHE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR\r\nIMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,\r\nFITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE\r\nAUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER\r\nLIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,\r\nOUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE\r\nSOFTWARE.\r\n' };

  // js/store.js
  var store_exports = {};
  __export(store_exports, {
    ConflictError: () => ConflictError,
    DB_NAME: () => DB_NAME,
    DEVICE_DEFAULTS: () => DEVICE_DEFAULTS,
    PIN_ITERATIONS: () => PIN_ITERATIONS,
    Store: () => Store,
    Throttle: () => Throttle,
    hashPin: () => hashPin,
    loadDevice: () => loadDevice,
    pinValidFormat: () => pinValidFormat,
    saveDevice: () => saveDevice,
    verifyPin: () => verifyPin,
    wipeDevice: () => wipeDevice
  });
  var OWN = { enforceLimits: false };
  var DB_NAME = "finan-plus";
  var DB_VERSION = 1;
  var LS_PLAIN = "finanplus_plain";
  var LS_DEVICE = "finanplus_device";
  var LEGACY = ["mf_v2", "mf_txs"];
  var enc = new TextEncoder();
  var dec = new TextDecoder();
  var BILLPW_AD = "finan-plus/billpw/v1";
  var AUTOBACKUP_AD = "finan-plus/autobackup/v1";
  function b64e(u) {
    let s = "";
    for (let i = 0; i < u.length; i += 32768) s += String.fromCharCode.apply(null, u.subarray(i, i + 32768));
    return btoa(s);
  }
  var hasCrypto = () => typeof crypto !== "undefined" && !!crypto.subtle && typeof crypto.getRandomValues === "function";
  var hasIdb = () => typeof indexedDB !== "undefined";
  var ls = () => {
    try {
      return globalThis.localStorage || null;
    } catch {
      return null;
    }
  };
  function openDb() {
    return new Promise((res, rej) => {
      const r = indexedDB.open(DB_NAME, DB_VERSION);
      r.onupgradeneeded = () => {
        const db = r.result;
        if (!db.objectStoreNames.contains("kv")) db.createObjectStore("kv");
      };
      r.onsuccess = () => res(r.result);
      r.onerror = () => rej(r.error);
      r.onblocked = () => rej(new Error("Banco de dados bloqueado por outra aba"));
    });
  }
  var reqP = (r) => new Promise((res, rej) => {
    r.onsuccess = () => res(r.result);
    r.onerror = () => rej(r.error);
  });
  async function idbGet(db, k) {
    return reqP(db.transaction("kv").objectStore("kv").get(k));
  }
  function idbTx(db, fn) {
    return new Promise((res, rej) => {
      const t = db.transaction("kv", "readwrite");
      fn(t.objectStore("kv"));
      t.oncomplete = () => res();
      t.onerror = () => rej(t.error);
      t.onabort = () => rej(t.error || new Error("Gravação cancelada"));
    });
  }
  async function encrypt(key, text) {
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const ct = await crypto.subtle.encrypt({ name: "AES-GCM", iv, additionalData: enc.encode("finan-plus/v1") }, key, enc.encode(text));
    return { v: 1, iv, ct: new Uint8Array(ct), savedAt: Date.now() };
  }
  async function decrypt(key, box) {
    const pt = await crypto.subtle.decrypt({ name: "AES-GCM", iv: box.iv, additionalData: enc.encode("finan-plus/v1") }, key, box.ct);
    return dec.decode(pt);
  }
  var ConflictError = class extends Error {
  };
  var newRev = () => Array.from(crypto.getRandomValues(new Uint8Array(8)), (b) => b.toString(16).padStart(2, "0")).join("");
  var _Store_instances, problem_fn, ensureKey_fn, verify_fn, cleanupPlain_fn, billMap_fn;
  var Store = class {
    constructor() {
      __privateAdd(this, _Store_instances);
      this.db = null;
      this.key = null;
      this.mode = "none";
      this.locked = false;
      this.noDb = false;
      this.queue = Promise.resolve();
      this.savedAt = 0;
      this.rev = void 0;
    }
    get encrypted() {
      return this.mode === "idb";
    }
    async open() {
      const legacy = readLegacy();
      if (hasCrypto() && hasIdb()) {
        let dbErr = null;
        try {
          this.db = await openDb();
        } catch (e) {
          dbErr = e;
        }
        if (dbErr && globalThis.location?.protocol === "file:") this.db = null;
        else if (dbErr) {
          const e = dbErr;
          this.noDb = true;
          return __privateMethod(this, _Store_instances, problem_fn).call(this, "O navegador não permitiu abrir o armazenamento local (IndexedDB). Feche outras abas do Finan+ e recarregue a página. (" + (e?.message || e) + ")");
        }
        if (this.db) try {
          this.mode = "idb";
          let box = await idbGet(this.db, "data");
          let key = await idbGet(this.db, "key");
          if (box && !key) return __privateMethod(this, _Store_instances, problem_fn).call(this, "A chave que protege seus dados não foi encontrada neste navegador.");
          if (box) {
            let text;
            try {
              text = await decrypt(key, box);
            } catch {
              const prev = await idbGet(this.db, "previous");
              if (prev) {
                try {
                  text = await decrypt(key, prev);
                  box = prev;
                } catch {
                }
              }
              if (text == null) return __privateMethod(this, _Store_instances, problem_fn).call(this, "Os dados salvos não puderam ser abertos com a chave deste navegador.");
            }
            const cur = await idbGet(this.db, "data");
            this.key = key;
            this.savedAt = box.savedAt || 0;
            this.rev = cur?.rev;
            const n = normalize(JSON.parse(text), OWN);
            return { status: "ok", state: n.state, dropped: n.droppedTotal };
          }
          this.key = key || await __privateMethod(this, _Store_instances, ensureKey_fn).call(this);
          const plain2 = readPlain() ?? legacy;
          if (plain2) {
            const n = normalize(plain2.raw, OWN);
            await this.save(n.state);
            await __privateMethod(this, _Store_instances, verify_fn).call(this);
            __privateMethod(this, _Store_instances, cleanupPlain_fn).call(this, true);
            return { status: "ok", state: n.state, dropped: n.droppedTotal, migrated: plain2.from, legacyPin: plain2.pin };
          }
          return { status: "new", state: newState() };
        } catch (e) {
          return __privateMethod(this, _Store_instances, problem_fn).call(this, "Não foi possível ler o armazenamento do navegador: " + (e?.message || e));
        }
      }
      this.mode = ls() ? "plain" : "none";
      const plain = readPlain() ?? legacy;
      if (plain) {
        const n = normalize(plain.raw, OWN);
        return { status: "ok", state: n.state, dropped: n.droppedTotal, migrated: plain.from === LS_PLAIN ? null : plain.from, legacyPin: plain.pin };
      }
      return { status: "new", state: newState() };
    }
    /** relê os dados gravados (outra aba salvou). Devolve o estado. */
    async reload() {
      if (this.mode !== "idb") {
        const p = readPlain();
        return p ? normalize(p.raw, OWN).state : newState();
      }
      const key = await idbGet(this.db, "key"), box = await idbGet(this.db, "data");
      if (!box) {
        this.key = key || this.key;
        this.rev = void 0;
        return newState();
      }
      const text = await decrypt(key, box);
      const n = normalize(JSON.parse(text), OWN);
      this.key = key;
      this.rev = box.rev;
      this.savedAt = box.savedAt || 0;
      return n.state;
    }
    close() {
      try {
        this.db?.close();
      } catch {
      }
    }
    /** grava o estado (em fila: gravações nunca se sobrepõem) */
    save(state) {
      const json = toJson(state);
      const job = this.queue.then(async () => {
        if (this.locked) throw new Error("Os dados não foram abertos; nada foi gravado.");
        if (this.mode === "idb") {
          const box = await encrypt(this.key, json);
          box.rev = newRev();
          await new Promise((res, rej) => {
            const t = this.db.transaction("kv", "readwrite"), st2 = t.objectStore("kv");
            let conflict = false;
            const g = st2.get("data");
            g.onsuccess = () => {
              const cur = g.result;
              if (cur && cur.rev !== this.rev) {
                conflict = true;
                t.abort();
                return;
              }
              if (cur) st2.put(cur, "previous");
              st2.put(box, "data");
            };
            t.oncomplete = () => res();
            t.onabort = () => rej(conflict ? new ConflictError("Os dados foram alterados em outra aba.") : t.error || new Error("Gravação cancelada"));
            t.onerror = (e) => {
              if (conflict) e.preventDefault();
            };
          });
          this.savedAt = box.savedAt;
          this.rev = box.rev;
        } else if (this.mode === "plain") {
          ls().setItem(LS_PLAIN, json);
          this.savedAt = Date.now();
        } else throw new Error("Este navegador não permite guardar dados.");
      });
      this.queue = job.catch(() => {
      });
      return job;
    }
    /** "Começar do zero" na tela de problema: guarda os dados ilegíveis à parte (nada é apagado) e cria chave nova */
    async startOver() {
      if (this.noDb) {
        this.mode = ls() ? "plain" : "none";
        this.locked = false;
        return;
      }
      if (this.mode !== "idb") {
        this.locked = false;
        return;
      }
      const box = await idbGet(this.db, "data"), prev = await idbGet(this.db, "previous"), oldKey = await idbGet(this.db, "key");
      const key = await crypto.subtle.generateKey({ name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
      await idbTx(this.db, (s) => {
        s.put({ data: box || null, previous: prev || null, key: oldKey || null, at: Date.now() }, "unreadable-" + Date.now());
        s.delete("data");
        s.delete("previous");
        s.delete("billpw");
        s.put(key, "key");
      });
      this.key = key;
      this.locked = false;
      this.rev = void 0;
    }
    /** dados cifrados ilegíveis, para o usuário guardar (tela de problema) */
    async unreadableExport() {
      if (!this.db) return null;
      const box = await idbGet(this.db, "data");
      if (!box) return null;
      return JSON.stringify({ finanPlusEncrypted: 1, alg: "AES-GCM-256", iv: b64e(box.iv), ct: b64e(box.ct), savedAt: box.savedAt });
    }
    /** Apagar tudo: dados, versão anterior e chave (uma chave nova é criada na próxima gravação) */
    async wipe() {
      const l = ls();
      if (l) try {
        l.removeItem(LS_PLAIN);
        for (const k of LEGACY) l.removeItem(k);
      } catch {
      }
      if (this.mode === "idb") {
        const key = await crypto.subtle.generateKey({ name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
        await idbTx(this.db, (s) => {
          s.clear();
          s.put(key, "key");
        });
        this.key = key;
        this.rev = void 0;
      }
    }
    // ---------------------------------------------------------------- senhas de fatura (FATURAS.md)
    // Senhas de PDF de fatura que a pessoa pediu para lembrar, uma por cartão. Só com criptografia
    // (IndexedDB + WebCrypto): ficam cifradas com a mesma chave não extraível dos dados, num registro
    // à parte ("billpw"), e nunca vão para o backup. "Apagar tudo" as apaga junto (wipe limpa o banco).
    get canRememberBillPasswords() {
      return this.mode === "idb" && !!this.key && !!this.db;
    }
    async billPassword(cardId) {
      const m3 = await __privateMethod(this, _Store_instances, billMap_fn).call(this);
      return typeof m3[cardId] === "string" ? m3[cardId] : null;
    }
    async hasBillPassword(cardId) {
      return await this.billPassword(cardId) != null;
    }
    /** [password] vazio ou null esquece a senha do cartão */
    async setBillPassword(cardId, password) {
      if (!this.canRememberBillPasswords) return false;
      const m3 = await __privateMethod(this, _Store_instances, billMap_fn).call(this);
      if (password) m3[cardId] = String(password);
      else delete m3[cardId];
      if (!Object.keys(m3).length) {
        await idbTx(this.db, (st2) => st2.delete("billpw"));
        return true;
      }
      const iv = crypto.getRandomValues(new Uint8Array(12));
      const ct = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv, additionalData: enc.encode(BILLPW_AD) }, this.key, enc.encode(JSON.stringify(m3))));
      await idbTx(this.db, (st2) => st2.put({ v: 1, iv, ct }, "billpw"));
      return true;
    }
    // ---------------------------------------------------------------- backup automático (BACKUP-AUTOMATICO.md)
    // A pasta escolhida (FileSystemDirectoryHandle) e a senha das cópias ficam só neste navegador, num registro à
    // parte ("autobackup"): a senha cifrada com a mesma chave não extraível dos dados. Nunca vão para o backup.
    // "Apagar tudo" apaga junto (wipe limpa o banco). Só com criptografia (IndexedDB + WebCrypto).
    get canKeepSecrets() {
      return this.canRememberBillPasswords;
    }
    /** { dir, password } ou null */
    async autoBackupSecret() {
      if (!this.canKeepSecrets) return null;
      const box = await idbGet(this.db, "autobackup");
      if (!box?.dir || !box.iv || !box.ct) return null;
      try {
        const pt = await crypto.subtle.decrypt({ name: "AES-GCM", iv: box.iv, additionalData: enc.encode(AUTOBACKUP_AD) }, this.key, box.ct);
        return { dir: box.dir, password: dec.decode(pt) };
      } catch {
        return null;
      }
    }
    /** grava a pasta e a senha (null apaga as duas) */
    async setAutoBackupSecret(secret) {
      if (!this.canKeepSecrets) return false;
      if (!secret) {
        await idbTx(this.db, (st2) => st2.delete("autobackup"));
        return true;
      }
      const iv = crypto.getRandomValues(new Uint8Array(12));
      const ct = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv, additionalData: enc.encode(AUTOBACKUP_AD) }, this.key, enc.encode(String(secret.password))));
      await idbTx(this.db, (st2) => st2.put({ v: 1, dir: secret.dir, iv, ct }, "autobackup"));
      return true;
    }
    /** pede ao navegador para não apagar os dados quando faltar espaço */
    static async persist() {
      try {
        return navigator.storage?.persist ? await navigator.storage.persist() : false;
      } catch {
        return false;
      }
    }
  };
  _Store_instances = new WeakSet();
  problem_fn = function(message) {
    this.locked = true;
    return { status: "problem", message, state: newState() };
  };
  ensureKey_fn = async function() {
    const fresh2 = await crypto.subtle.generateKey({ name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
    return new Promise((res, rej) => {
      const t = this.db.transaction("kv", "readwrite"), st2 = t.objectStore("kv");
      let key = null;
      const g = st2.get("key");
      g.onsuccess = () => {
        if (g.result) key = g.result;
        else {
          key = fresh2;
          st2.put(fresh2, "key");
        }
      };
      t.oncomplete = () => res(key);
      t.onerror = () => rej(t.error);
    });
  };
  verify_fn = async function() {
    const box = await idbGet(this.db, "data");
    const text = await decrypt(this.key, box);
    normalize(JSON.parse(text), OWN);
  };
  cleanupPlain_fn = function(all = false) {
    const l = ls();
    if (!l) return;
    try {
      l.removeItem(LS_PLAIN);
      if (all) for (const k of LEGACY) l.removeItem(k);
    } catch {
    }
  };
  billMap_fn = async function() {
    if (!this.canRememberBillPasswords) return {};
    const box = await idbGet(this.db, "billpw");
    if (!box) return {};
    try {
      const pt = await crypto.subtle.decrypt({ name: "AES-GCM", iv: box.iv, additionalData: enc.encode(BILLPW_AD) }, this.key, box.ct);
      const m3 = JSON.parse(dec.decode(pt));
      return m3 && typeof m3 === "object" ? m3 : {};
    } catch {
      return {};
    }
  };
  function readPlain() {
    const l = ls();
    if (!l) return null;
    try {
      const t = l.getItem(LS_PLAIN);
      if (t) return { raw: JSON.parse(t), from: LS_PLAIN };
    } catch {
    }
    return null;
  }
  function readLegacy() {
    const l = ls();
    if (!l) return null;
    try {
      const o = l.getItem("mf_v2");
      if (o) {
        const raw = JSON.parse(o);
        return { raw, from: "mf_v2", pin: typeof raw?.pin === "string" ? raw.pin : "" };
      }
      const t = l.getItem("mf_txs");
      if (t) return { raw: { txs: JSON.parse(t) }, from: "mf_txs", pin: "" };
    } catch {
    }
    return null;
  }
  var DEVICE_DEFAULTS = {
    pinHash: "",
    notifications: false,
    lastNotified: "",
    assistCategory: true,
    assistTips: true,
    assistAsk: true,
    dismissedTips: [],
    pinFails: 0,
    pinWaitUntil: 0,
    notice: "",
    /** "Acumular saldo entre os meses" (Ajustes › Cálculo do saldo): saldo de Lançamentos, Resumo e PDF somando os meses anteriores */
    accumulateBalance: false,
    /** "Efeito vidro" (Ajustes › Aparência): cartões translúcidos sobre brilhos suaves, em todos os temas */
    glass: false,
    /** a apresentação de boas-vindas já foi vista (ou o app já tinha dados ao abrir) */
    welcomeSeen: false,
    /** backup automático: { enabled, keep, folder, lastAt, lastFile, lastError, lastDay } (autobackup.js); a pasta e a senha ficam no IndexedDB */
    autoBackup: null
  };
  function loadDevice() {
    const l = ls();
    try {
      const o = l && JSON.parse(l.getItem(LS_DEVICE) || "null");
      if (o && typeof o === "object") return { ...DEVICE_DEFAULTS, ...o, dismissedTips: Array.isArray(o.dismissedTips) ? o.dismissedTips.filter((x) => typeof x === "string").slice(-300) : [] };
    } catch {
    }
    return { ...DEVICE_DEFAULTS, dismissedTips: [] };
  }
  function saveDevice(d) {
    const l = ls();
    try {
      l?.setItem(LS_DEVICE, JSON.stringify(d));
      return true;
    } catch {
      return false;
    }
  }
  function wipeDevice() {
    try {
      ls()?.removeItem(LS_DEVICE);
    } catch {
    }
  }
  var PIN_ITERATIONS = 21e4;
  var pinValidFormat = (p) => /^\d{4,8}$/.test(String(p ?? ""));
  var b64d = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
  async function pbkdf2(pin, salt, iterations) {
    const base2 = await crypto.subtle.importKey("raw", enc.encode(pin), "PBKDF2", false, ["deriveBits"]);
    return new Uint8Array(await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt, iterations }, base2, 256));
  }
  var sameBytes = (a, b) => {
    if (a.length !== b.length) return false;
    let d = 0;
    for (let i = 0; i < a.length; i++) d |= a[i] ^ b[i];
    return d === 0;
  };
  async function hashPin(pin) {
    if (!hasCrypto()) throw new Error("Este navegador não tem as funções de segurança necessárias para o PIN.");
    const salt = crypto.getRandomValues(new Uint8Array(16));
    return `pbkdf2-sha256$${PIN_ITERATIONS}$${b64e(salt)}$${b64e(await pbkdf2(pin, salt, PIN_ITERATIONS))}`;
  }
  async function verifyPin(pin, stored) {
    if (!stored) return { ok: false, upgrade: false };
    if (stored.startsWith("pbkdf2-sha256$")) {
      const [, it, salt, hash] = stored.split("$");
      const n = parseInt(it, 10);
      if (!(n >= 1e3 && n <= 1e7)) return { ok: false, upgrade: false };
      return { ok: sameBytes(await pbkdf2(pin, b64d(salt), n), b64d(hash)), upgrade: n < PIN_ITERATIONS };
    }
    if (/^[0-9a-f]{64}$/.test(stored) && hasCrypto()) {
      const h = [...new Uint8Array(await crypto.subtle.digest("SHA-256", enc.encode("mf" + pin)))].map((b) => b.toString(16).padStart(2, "0")).join("");
      return { ok: sameBytes(enc.encode(h), enc.encode(stored)), upgrade: true };
    }
    if (stored.startsWith("p") && /^p\d+$/.test(stored)) return { ok: stored === "p" + pin, upgrade: true };
    return { ok: false, upgrade: false };
  }
  var Throttle = {
    waitSeconds(d, now = Date.now()) {
      return d.pinWaitUntil > now ? Math.ceil((d.pinWaitUntil - now) / 1e3) : 0;
    },
    fail(d, now = Date.now()) {
      const fails = (d.pinFails || 0) + 1;
      return { ...d, pinFails: fails, pinWaitUntil: fails >= 5 ? now + 3e4 * (fails - 4) : 0 };
    },
    reset: (d) => ({ ...d, pinFails: 0, pinWaitUntil: 0 })
  };

  // js/icons.js
  var ICONS = {
    "account-balance": '<path d="M24,104H48v64H32a8,8,0,0,0,0,16H224a8,8,0,0,0,0-16H208V104h24a8,8,0,0,0,4.19-14.81l-104-64a8,8,0,0,0-8.38,0l-104,64A8,8,0,0,0,24,104Zm40,0H96v64H64Zm80,0v64H112V104Zm48,64H160V104h32ZM128,41.39,203.74,88H52.26ZM248,208a8,8,0,0,1-8,8H16a8,8,0,0,1,0-16H240A8,8,0,0,1,248,208Z"/>',
    "account-balance-wallet": '<path d="M216,64H56a8,8,0,0,1,0-16H192a8,8,0,0,0,0-16H56A24,24,0,0,0,32,56V184a24,24,0,0,0,24,24H216a16,16,0,0,0,16-16V80A16,16,0,0,0,216,64Zm0,128H56a8,8,0,0,1-8-8V78.63A23.84,23.84,0,0,0,56,80H216Zm-48-60a12,12,0,1,1,12,12A12,12,0,0,1,168,132Z"/>',
    "add": '<path d="M224,128a8,8,0,0,1-8,8H136v80a8,8,0,0,1-16,0V136H40a8,8,0,0,1,0-16h80V40a8,8,0,0,1,16,0v80h80A8,8,0,0,1,224,128Z"/>',
    "arrow-back": '<path d="M224,128a8,8,0,0,1-8,8H59.31l58.35,58.34a8,8,0,0,1-11.32,11.32l-72-72a8,8,0,0,1,0-11.32l72-72a8,8,0,0,1,11.32,11.32L59.31,120H216A8,8,0,0,1,224,128Z"/>',
    "arrow-downward": '<path d="M205.66,149.66l-72,72a8,8,0,0,1-11.32,0l-72-72a8,8,0,0,1,11.32-11.32L120,196.69V40a8,8,0,0,1,16,0V196.69l58.34-58.35a8,8,0,0,1,11.32,11.32Z"/>',
    "arrow-upward": '<path d="M205.66,117.66a8,8,0,0,1-11.32,0L136,59.31V216a8,8,0,0,1-16,0V59.31L61.66,117.66a8,8,0,0,1-11.32-11.32l72-72a8,8,0,0,1,11.32,0l72,72A8,8,0,0,1,205.66,117.66Z"/>',
    "attach-money": '<path d="M184,89.57V84c0-25.08-37.83-44-88-44S8,58.92,8,84v40c0,20.89,26.25,37.49,64,42.46V172c0,25.08,37.83,44,88,44s88-18.92,88-44V132C248,111.3,222.58,94.68,184,89.57ZM232,132c0,13.22-30.79,28-72,28-3.73,0-7.43-.13-11.08-.37C170.49,151.77,184,139,184,124V105.74C213.87,110.19,232,122.27,232,132ZM72,150.25V126.46A183.74,183.74,0,0,0,96,128a183.74,183.74,0,0,0,24-1.54v23.79A163,163,0,0,1,96,152,163,163,0,0,1,72,150.25Zm96-40.32V124c0,8.39-12.41,17.4-32,22.87V123.5C148.91,120.37,159.84,115.71,168,109.93ZM96,56c41.21,0,72,14.78,72,28s-30.79,28-72,28S24,97.22,24,84,54.79,56,96,56ZM24,124V109.93c8.16,5.78,19.09,10.44,32,13.57v23.37C36.41,141.4,24,132.39,24,124Zm64,48v-4.17c2.63.1,5.29.17,8,.17,3.88,0,7.67-.13,11.39-.35A121.92,121.92,0,0,0,120,171.41v23.46C100.41,189.4,88,180.39,88,172Zm48,26.25V174.4a179.48,179.48,0,0,0,24,1.6,183.74,183.74,0,0,0,24-1.54v23.79a165.45,165.45,0,0,1-48,0Zm64-3.38V171.5c12.91-3.13,23.84-7.79,32-13.57V172C232,180.39,219.59,189.4,200,194.87Z"/>',
    "auto-awesome": '<path d="M197.58,129.06,146,110l-19-51.62a15.92,15.92,0,0,0-29.88,0L78,110l-51.62,19a15.92,15.92,0,0,0,0,29.88L78,178l19,51.62a15.92,15.92,0,0,0,29.88,0L146,178l51.62-19a15.92,15.92,0,0,0,0-29.88ZM137,164.22a8,8,0,0,0-4.74,4.74L112,223.85,91.78,169A8,8,0,0,0,87,164.22L32.15,144,87,123.78A8,8,0,0,0,91.78,119L112,64.15,132.22,119a8,8,0,0,0,4.74,4.74L191.85,144ZM144,40a8,8,0,0,1,8-8h16V16a8,8,0,0,1,16,0V32h16a8,8,0,0,1,0,16H184V64a8,8,0,0,1-16,0V48H152A8,8,0,0,1,144,40ZM248,88a8,8,0,0,1-8,8h-8v8a8,8,0,0,1-16,0V96h-8a8,8,0,0,1,0-16h8V72a8,8,0,0,1,16,0v8h8A8,8,0,0,1,248,88Z"/>',
    "backspace": '<path d="M216,40H68.53a16.08,16.08,0,0,0-13.72,7.77L9.14,123.88a8,8,0,0,0,0,8.24l45.67,76.11A16.08,16.08,0,0,0,68.53,216H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40ZM61.67,204.12,68.53,200h0ZM216,200H68.53l-43.2-72,43.2-72H216ZM106.34,146.34,124.69,128l-18.35-18.34a8,8,0,0,1,11.32-11.32L136,116.69l18.34-18.35a8,8,0,0,1,11.32,11.32L147.31,128l18.35,18.34a8,8,0,0,1-11.32,11.32L136,139.31l-18.34,18.35a8,8,0,0,1-11.32-11.32Z"/>',
    "bar-chart": '<path d="M224,200h-8V40a8,8,0,0,0-8-8H152a8,8,0,0,0-8,8V80H96a8,8,0,0,0-8,8v40H48a8,8,0,0,0-8,8v64H32a8,8,0,0,0,0,16H224a8,8,0,0,0,0-16ZM160,48h40V200H160ZM104,96h40V200H104ZM56,144H88v56H56Z"/>',
    "calendar-month": '<path d="M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM72,48v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24V80H48V48ZM208,208H48V96H208V208Zm-68-76a12,12,0,1,1-12-12A12,12,0,0,1,140,132Zm44,0a12,12,0,1,1-12-12A12,12,0,0,1,184,132ZM96,172a12,12,0,1,1-12-12A12,12,0,0,1,96,172Zm44,0a12,12,0,1,1-12-12A12,12,0,0,1,140,172Zm44,0a12,12,0,1,1-12-12A12,12,0,0,1,184,172Z"/>',
    "category": '<path d="M104,40H56A16,16,0,0,0,40,56v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,104,40Zm0,64H56V56h48v48Zm96-64H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,200,40Zm0,64H152V56h48v48Zm-96,32H56a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,104,136Zm0,64H56V152h48v48Zm96-64H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,200,136Zm0,64H152V152h48v48Z"/>',
    "check": '<path d="M229.66,77.66l-128,128a8,8,0,0,1-11.32,0l-56-56a8,8,0,0,1,11.32-11.32L96,188.69,218.34,66.34a8,8,0,0,1,11.32,11.32Z"/>',
    "checkroom": '<path d="M247.59,61.22,195.83,33A8,8,0,0,0,192,32H160a8,8,0,0,0-8,8,24,24,0,0,1-48,0,8,8,0,0,0-8-8H64a8,8,0,0,0-3.84,1L8.41,61.22A15.76,15.76,0,0,0,1.82,82.48l19.27,36.81A16.37,16.37,0,0,0,35.67,128H56v80a16,16,0,0,0,16,16H184a16,16,0,0,0,16-16V128h20.34a16.37,16.37,0,0,0,14.58-8.71l19.27-36.81A15.76,15.76,0,0,0,247.59,61.22ZM35.67,112a.62.62,0,0,1-.41-.13L16.09,75.26,56,53.48V112ZM184,208H72V48h16.8a40,40,0,0,0,78.38,0H184Zm36.75-96.14a.55.55,0,0,1-.41.14H200V53.48l39.92,21.78Z"/>',
    "chevron-left": '<path d="M165.66,202.34a8,8,0,0,1-11.32,11.32l-80-80a8,8,0,0,1,0-11.32l80-80a8,8,0,0,1,11.32,11.32L91.31,128Z"/>',
    "view-list": '<path d="M80,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H88A8,8,0,0,1,80,64Zm136,56H88a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,64H88a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16ZM44,52A12,12,0,1,0,56,64,12,12,0,0,0,44,52Zm0,64a12,12,0,1,0,12,12A12,12,0,0,0,44,116Zm0,64a12,12,0,1,0,12,12A12,12,0,0,0,44,180Z"/>',
    "chevron-right": '<path d="M181.66,133.66l-80,80a8,8,0,0,1-11.32-11.32L164.69,128,90.34,53.66a8,8,0,0,1,11.32-11.32l80,80A8,8,0,0,1,181.66,133.66Z"/>',
    "close": '<path d="M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z"/>',
    "code": '<path d="M69.12,94.15,28.5,128l40.62,33.85a8,8,0,1,1-10.24,12.29l-48-40a8,8,0,0,1,0-12.29l48-40a8,8,0,0,1,10.24,12.3Zm176,27.7-48-40a8,8,0,1,0-10.24,12.3L227.5,128l-40.62,33.85a8,8,0,1,0,10.24,12.29l48-40a8,8,0,0,0,0-12.29ZM162.73,32.48a8,8,0,0,0-10.25,4.79l-64,176a8,8,0,0,0,4.79,10.26A8.14,8.14,0,0,0,96,224a8,8,0,0,0,7.52-5.27l64-176A8,8,0,0,0,162.73,32.48Z"/>',
    "computer": '<path d="M208,40H48A24,24,0,0,0,24,64V176a24,24,0,0,0,24,24h72v16H96a8,8,0,0,0,0,16h64a8,8,0,0,0,0-16H136V200h72a24,24,0,0,0,24-24V64A24,24,0,0,0,208,40ZM48,56H208a8,8,0,0,1,8,8v80H40V64A8,8,0,0,1,48,56ZM208,184H48a8,8,0,0,1-8-8V160H216v16A8,8,0,0,1,208,184Z"/>',
    "credit-card": '<path d="M224,48H32A16,16,0,0,0,16,64V192a16,16,0,0,0,16,16H224a16,16,0,0,0,16-16V64A16,16,0,0,0,224,48Zm0,16V88H32V64Zm0,128H32V104H224v88Zm-16-24a8,8,0,0,1-8,8H168a8,8,0,0,1,0-16h32A8,8,0,0,1,208,168Zm-64,0a8,8,0,0,1-8,8H120a8,8,0,0,1,0-16h16A8,8,0,0,1,144,168Z"/>',
    "dark-mode": '<path d="M233.54,142.23a8,8,0,0,0-8-2,88.08,88.08,0,0,1-109.8-109.8,8,8,0,0,0-10-10,104.84,104.84,0,0,0-52.91,37A104,104,0,0,0,136,224a103.09,103.09,0,0,0,62.52-20.88,104.84,104.84,0,0,0,37-52.91A8,8,0,0,0,233.54,142.23ZM188.9,190.34A88,88,0,0,1,65.66,67.11a89,89,0,0,1,31.4-26A106,106,0,0,0,96,56,104.11,104.11,0,0,0,200,160a106,106,0,0,0,14.92-1.06A89,89,0,0,1,188.9,190.34Z"/>',
    "database": '<path d="M128,24C74.17,24,32,48.6,32,80v96c0,31.4,42.17,56,96,56s96-24.6,96-56V80C224,48.6,181.83,24,128,24Zm80,104c0,9.62-7.88,19.43-21.61,26.92C170.93,163.35,150.19,168,128,168s-42.93-4.65-58.39-13.08C55.88,147.43,48,137.62,48,128V111.36c17.06,15,46.23,24.64,80,24.64s62.94-9.68,80-24.64ZM69.61,53.08C85.07,44.65,105.81,40,128,40s42.93,4.65,58.39,13.08C200.12,60.57,208,70.38,208,80s-7.88,19.43-21.61,26.92C170.93,115.35,150.19,120,128,120s-42.93-4.65-58.39-13.08C55.88,99.43,48,89.62,48,80S55.88,60.57,69.61,53.08ZM186.39,202.92C170.93,211.35,150.19,216,128,216s-42.93-4.65-58.39-13.08C55.88,195.43,48,185.62,48,176V159.36c17.06,15,46.23,24.64,80,24.64s62.94-9.68,80-24.64V176C208,185.62,200.12,195.43,186.39,202.92Z"/>',
    "delete": '<path d="M216,48H176V40a24,24,0,0,0-24-24H104A24,24,0,0,0,80,40v8H40a8,8,0,0,0,0,16h8V208a16,16,0,0,0,16,16H192a16,16,0,0,0,16-16V64h8a8,8,0,0,0,0-16ZM96,40a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96Zm96,168H64V64H192ZM112,104v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Zm48,0v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Z"/>',
    "directions-car": '<path d="M240,104H229.2L201.42,41.5A16,16,0,0,0,186.8,32H69.2a16,16,0,0,0-14.62,9.5L26.8,104H16a8,8,0,0,0,0,16h8v80a16,16,0,0,0,16,16H64a16,16,0,0,0,16-16V184h96v16a16,16,0,0,0,16,16h24a16,16,0,0,0,16-16V120h8a8,8,0,0,0,0-16ZM69.2,48H186.8l24.89,56H44.31ZM64,200H40V184H64Zm128,0V184h24v16Zm24-32H40V120H216ZM56,144a8,8,0,0,1,8-8H80a8,8,0,0,1,0,16H64A8,8,0,0,1,56,144Zm112,0a8,8,0,0,1,8-8h16a8,8,0,0,1,0,16H176A8,8,0,0,1,168,144Z"/>',
    "donut-large": '<path d="M128,24a8,8,0,0,0-8,8V88a8,8,0,0,0,8,8,32,32,0,1,1-27.72,16,8,8,0,0,0-2.93-10.93l-48.5-28A8,8,0,0,0,37.92,76,104,104,0,1,0,128,24ZM48.09,91.1,83,111.26A48.09,48.09,0,0,0,80,128c0,1.53.08,3,.22,4.52L41.28,143A88.16,88.16,0,0,1,48.09,91.1Zm-2.67,67.31,39-10.44A48.1,48.1,0,0,0,120,175.32v40.31A88.2,88.2,0,0,1,45.42,158.41ZM136,215.63V175.32a48,48,0,0,0,0-94.65V40.36a88,88,0,0,1,0,175.27Z"/>',
    "download": '<path d="M224,144v64a8,8,0,0,1-8,8H40a8,8,0,0,1-8-8V144a8,8,0,0,1,16,0v56H208V144a8,8,0,0,1,16,0Zm-101.66,5.66a8,8,0,0,0,11.32,0l40-40a8,8,0,0,0-11.32-11.32L136,124.69V32a8,8,0,0,0-16,0v92.69L93.66,98.34a8,8,0,0,0-11.32,11.32Z"/>',
    "edit": '<path d="M227.31,73.37,182.63,28.68a16,16,0,0,0-22.63,0L36.69,152A15.86,15.86,0,0,0,32,163.31V208a16,16,0,0,0,16,16H92.69A15.86,15.86,0,0,0,104,219.31L227.31,96a16,16,0,0,0,0-22.63ZM92.69,208H48V163.31l88-88L180.69,120ZM192,108.68,147.31,64l24-24L216,84.68Z"/>',
    "expand-more": '<path d="M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,53.66,90.34L128,164.69l74.34-74.35a8,8,0,0,1,11.32,11.32Z"/>',
    "favorite": '<path d="M178,40c-20.65,0-38.73,8.88-50,23.89C116.73,48.88,98.65,40,78,40a62.07,62.07,0,0,0-62,62c0,70,103.79,126.66,108.21,129a8,8,0,0,0,7.58,0C136.21,228.66,240,172,240,102A62.07,62.07,0,0,0,178,40ZM128,214.8C109.74,204.16,32,155.69,32,102A46.06,46.06,0,0,1,78,56c19.45,0,35.78,10.36,42.6,27a8,8,0,0,0,14.8,0c6.82-16.67,23.15-27,42.6-27a46.06,46.06,0,0,1,46,46C224,155.61,146.24,204.15,128,214.8Z"/>',
    "hand-heart": '<path d="M230.33,141.06a24.34,24.34,0,0,0-18.61-4.77C230.5,117.33,240,98.48,240,80c0-26.47-21.29-48-47.46-48A47.58,47.58,0,0,0,156,48.75,47.58,47.58,0,0,0,119.46,32C93.29,32,72,53.53,72,80c0,11,3.24,21.69,10.06,33a31.87,31.87,0,0,0-14.75,8.4L44.69,144H16A16,16,0,0,0,0,160v40a16,16,0,0,0,16,16H120a7.93,7.93,0,0,0,1.94-.24l64-16a6.94,6.94,0,0,0,1.19-.4L226,182.82l.44-.2a24.6,24.6,0,0,0,3.93-41.56ZM119.46,48A31.15,31.15,0,0,1,148.6,67a8,8,0,0,0,14.8,0,31.15,31.15,0,0,1,29.14-19C209.59,48,224,62.65,224,80c0,19.51-15.79,41.58-45.66,63.9l-11.09,2.55A28,28,0,0,0,140,112H100.68C92.05,100.36,88,90.12,88,80,88,62.65,102.41,48,119.46,48ZM16,160H40v40H16Zm203.43,8.21-38,16.18L119,200H56V155.31l22.63-22.62A15.86,15.86,0,0,1,89.94,128H140a12,12,0,0,1,0,24H112a8,8,0,0,0,0,16h32a8.32,8.32,0,0,0,1.79-.2l67-15.41.31-.08a8.6,8.6,0,0,1,6.3,15.9Z"/>',
    "fingerprint": '<path d="M184,128a246.64,246.64,0,0,1-18.54,94.24,8,8,0,0,1-7.4,5,8.19,8.19,0,0,1-3-.6,8,8,0,0,1-4.36-10.45A230.67,230.67,0,0,0,168,128a8,8,0,0,1,16,0ZM128,88a40.06,40.06,0,0,1,29.81,13.33,8,8,0,1,0,11.92-10.67A56,56,0,0,0,72,128a136.06,136.06,0,0,1-17,65.85,8,8,0,1,0,14,7.76A152.14,152.14,0,0,0,88,128,40,40,0,0,1,128,88Zm0-64a103.75,103.75,0,0,0-34.67,5.92A8,8,0,0,0,98.67,45,88.05,88.05,0,0,1,216,128a281.31,281.31,0,0,1-6.94,62.23,8,8,0,0,0,6,9.57,7.77,7.77,0,0,0,1.78.2,8,8,0,0,0,7.8-6.23A298.11,298.11,0,0,0,232,128,104.11,104.11,0,0,0,128,24ZM69.34,62.42A8,8,0,1,0,58.67,50.49,104.16,104.16,0,0,0,24,128a87.29,87.29,0,0,1-8,36.66,8,8,0,0,0,14.54,6.68A103.17,103.17,0,0,0,40,128,88.13,88.13,0,0,1,69.34,62.42Zm44.58,138.32a8,8,0,0,0-10.61,3.93c-1.92,4.2-4,8.39-6.29,12.44A8,8,0,0,0,100.14,228a7.88,7.88,0,0,0,3.87,1,8,8,0,0,0,7-4.12c2.44-4.41,4.74-9,6.84-13.52A8,8,0,0,0,113.92,200.74ZM128,120a8,8,0,0,0-8,8,185.07,185.07,0,0,1-5.79,46,8,8,0,0,0,5.75,9.74,8.12,8.12,0,0,0,2,.25,8,8,0,0,0,7.74-6,200.68,200.68,0,0,0,6.3-50A8,8,0,0,0,128,120Z"/>',
    "fitness-center": '<path d="M248,120h-8V88a16,16,0,0,0-16-16H208V64a16,16,0,0,0-16-16H168a16,16,0,0,0-16,16v56H104V64A16,16,0,0,0,88,48H64A16,16,0,0,0,48,64v8H32A16,16,0,0,0,16,88v32H8a8,8,0,0,0,0,16h8v32a16,16,0,0,0,16,16H48v8a16,16,0,0,0,16,16H88a16,16,0,0,0,16-16V136h48v56a16,16,0,0,0,16,16h24a16,16,0,0,0,16-16v-8h16a16,16,0,0,0,16-16V136h8a8,8,0,0,0,0-16ZM32,168V88H48v80Zm56,24H64V64H88V192Zm104,0H168V64h24V175.82c0,.06,0,.12,0,.18s0,.12,0,.18V192Zm32-24H208V88h16Z"/>',
    "flag": '<path d="M42.76,50A8,8,0,0,0,40,56V224a8,8,0,0,0,16,0V179.77c26.79-21.16,49.87-9.75,76.45,3.41,16.4,8.11,34.06,16.85,53,16.85,13.93,0,28.54-4.75,43.82-18a8,8,0,0,0,2.76-6V56A8,8,0,0,0,218.76,50c-28,24.23-51.72,12.49-79.21-1.12C111.07,34.76,78.78,18.79,42.76,50ZM216,172.25c-26.79,21.16-49.87,9.74-76.45-3.41-25-12.35-52.81-26.13-83.55-8.4V59.79c26.79-21.16,49.87-9.75,76.45,3.4,25,12.35,52.82,26.13,83.55,8.4Z"/>',
    "help": '<path d="M140,180a12,12,0,1,1-12-12A12,12,0,0,1,140,180ZM128,72c-22.06,0-40,16.15-40,36v4a8,8,0,0,0,16,0v-4c0-11,10.77-20,24-20s24,9,24,20-10.77,20-24,20a8,8,0,0,0-8,8v8a8,8,0,0,0,16,0v-.72c18.24-3.35,32-17.9,32-35.28C168,88.15,150.06,72,128,72Zm104,56A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z"/>',
    "history": '<path d="M136,80v43.47l36.12,21.67a8,8,0,0,1-8.24,13.72l-40-24A8,8,0,0,1,120,128V80a8,8,0,0,1,16,0Zm-8-48A95.44,95.44,0,0,0,60.08,60.15C52.81,67.51,46.35,74.59,40,82V64a8,8,0,0,0-16,0v40a8,8,0,0,0,8,8H72a8,8,0,0,0,0-16H49c7.15-8.42,14.27-16.35,22.39-24.57a80,80,0,1,1,1.66,114.75,8,8,0,1,0-11,11.64A96,96,0,1,0,128,32Z"/>',
    "home": '<path d="M219.31,108.68l-80-80a16,16,0,0,0-22.62,0l-80,80A15.87,15.87,0,0,0,32,120v96a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V160h32v56a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V120A15.87,15.87,0,0,0,219.31,108.68ZM208,208H160V152a8,8,0,0,0-8-8H104a8,8,0,0,0-8,8v56H48V120l80-80,80,80Z"/>',
    "home-fill": '<path d="M224,120v96a8,8,0,0,1-8,8H160a8,8,0,0,1-8-8V164a4,4,0,0,0-4-4H108a4,4,0,0,0-4,4v52a8,8,0,0,1-8,8H40a8,8,0,0,1-8-8V120a16,16,0,0,1,4.69-11.31l80-80a16,16,0,0,1,22.62,0l80,80A16,16,0,0,1,224,120Z"/>',
    "info": '<path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm16-40a8,8,0,0,1-8,8,16,16,0,0,1-16-16V128a8,8,0,0,1,0-16,16,16,0,0,1,16,16v40A8,8,0,0,1,144,176ZM112,84a12,12,0,1,1,12,12A12,12,0,0,1,112,84Z"/>',
    "key": '<path d="M216.57,39.43A80,80,0,0,0,83.91,120.78L28.69,176A15.86,15.86,0,0,0,24,187.31V216a16,16,0,0,0,16,16H72a8,8,0,0,0,8-8V208H96a8,8,0,0,0,8-8V184h16a8,8,0,0,0,5.66-2.34l9.56-9.57A79.73,79.73,0,0,0,160,176h.1A80,80,0,0,0,216.57,39.43ZM224,98.1c-1.09,34.09-29.75,61.86-63.89,61.9H160a63.7,63.7,0,0,1-23.65-4.51,8,8,0,0,0-8.84,1.68L116.69,168H96a8,8,0,0,0-8,8v16H72a8,8,0,0,0-8,8v16H40V187.31l58.83-58.82a8,8,0,0,0,1.68-8.84A63.72,63.72,0,0,1,96,95.92c0-34.14,27.81-62.8,61.9-63.89A64,64,0,0,1,224,98.1ZM192,76a12,12,0,1,1-12-12A12,12,0,0,1,192,76Z"/>',
    "keyboard": '<path d="M224,48H32A16,16,0,0,0,16,64V192a16,16,0,0,0,16,16H224a16,16,0,0,0,16-16V64A16,16,0,0,0,224,48Zm0,144H32V64H224V192Zm-16-64a8,8,0,0,1-8,8H56a8,8,0,0,1,0-16H200A8,8,0,0,1,208,128Zm0-32a8,8,0,0,1-8,8H56a8,8,0,0,1,0-16H200A8,8,0,0,1,208,96ZM72,160a8,8,0,0,1-8,8H56a8,8,0,0,1,0-16h8A8,8,0,0,1,72,160Zm96,0a8,8,0,0,1-8,8H96a8,8,0,0,1,0-16h64A8,8,0,0,1,168,160Zm40,0a8,8,0,0,1-8,8h-8a8,8,0,0,1,0-16h8A8,8,0,0,1,208,160Z"/>',
    "light-mode": '<path d="M120,40V16a8,8,0,0,1,16,0V40a8,8,0,0,1-16,0Zm72,88a64,64,0,1,1-64-64A64.07,64.07,0,0,1,192,128Zm-16,0a48,48,0,1,0-48,48A48.05,48.05,0,0,0,176,128ZM58.34,69.66A8,8,0,0,0,69.66,58.34l-16-16A8,8,0,0,0,42.34,53.66Zm0,116.68-16,16a8,8,0,0,0,11.32,11.32l16-16a8,8,0,0,0-11.32-11.32ZM192,72a8,8,0,0,0,5.66-2.34l16-16a8,8,0,0,0-11.32-11.32l-16,16A8,8,0,0,0,192,72Zm5.66,114.34a8,8,0,0,0-11.32,11.32l16,16a8,8,0,0,0,11.32-11.32ZM48,128a8,8,0,0,0-8-8H16a8,8,0,0,0,0,16H40A8,8,0,0,0,48,128Zm80,80a8,8,0,0,0-8,8v24a8,8,0,0,0,16,0V216A8,8,0,0,0,128,208Zm112-88H216a8,8,0,0,0,0,16h24a8,8,0,0,0,0-16Z"/>',
    "local-gas-station": '<path d="M241,69.66,221.66,50.34a8,8,0,0,0-11.32,11.32L229.66,81A8,8,0,0,1,232,86.63V168a8,8,0,0,1-16,0V128a24,24,0,0,0-24-24H176V56a24,24,0,0,0-24-24H72A24,24,0,0,0,48,56V208H32a8,8,0,0,0,0,16H192a8,8,0,0,0,0-16H176V120h16a8,8,0,0,1,8,8v40a24,24,0,0,0,48,0V86.63A23.85,23.85,0,0,0,241,69.66ZM64,208V56a8,8,0,0,1,8-8h80a8,8,0,0,1,8,8V208Zm80-96a8,8,0,0,1-8,8H88a8,8,0,0,1,0-16h48A8,8,0,0,1,144,112Z"/>',
    "lock": '<path d="M208,80H176V56a48,48,0,0,0-96,0V80H48A16,16,0,0,0,32,96V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V96A16,16,0,0,0,208,80ZM96,56a32,32,0,0,1,64,0V80H96ZM208,208H48V96H208V208Z"/>',
    "lock-open": '<path d="M208,80H96V56a32,32,0,0,1,32-32c15.37,0,29.2,11,32.16,25.59a8,8,0,0,0,15.68-3.18C171.32,24.15,151.2,8,128,8A48.05,48.05,0,0,0,80,56V80H48A16,16,0,0,0,32,96V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V96A16,16,0,0,0,208,80Zm0,128H48V96H208V208Z"/>',
    "menu": '<path d="M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128ZM40,72H216a8,8,0,0,0,0-16H40a8,8,0,0,0,0,16ZM216,184H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Z"/>',
    "more-horiz": '<path d="M140,128a12,12,0,1,1-12-12A12,12,0,0,1,140,128Zm56-12a12,12,0,1,0,12,12A12,12,0,0,0,196,116ZM60,116a12,12,0,1,0,12,12A12,12,0,0,0,60,116Z"/>',
    "notifications": '<path d="M221.8,175.94C216.25,166.38,208,139.33,208,104a80,80,0,1,0-160,0c0,35.34-8.26,62.38-13.81,71.94A16,16,0,0,0,48,200H88.81a40,40,0,0,0,78.38,0H208a16,16,0,0,0,13.8-24.06ZM128,216a24,24,0,0,1-22.62-16h45.24A24,24,0,0,1,128,216ZM48,184c7.7-13.24,16-43.92,16-80a64,64,0,1,1,128,0c0,36.05,8.28,66.73,16,80Z"/>',
    "open-in-new": '<path d="M224,104a8,8,0,0,1-16,0V59.32l-66.33,66.34a8,8,0,0,1-11.32-11.32L196.68,48H152a8,8,0,0,1,0-16h64a8,8,0,0,1,8,8Zm-40,24a8,8,0,0,0-8,8v72H48V80h72a8,8,0,0,0,0-16H48A16,16,0,0,0,32,80V208a16,16,0,0,0,16,16H176a16,16,0,0,0,16-16V136A8,8,0,0,0,184,128Z"/>',
    "palette": '<path d="M200.77,53.89A103.27,103.27,0,0,0,128,24h-1.07A104,104,0,0,0,24,128c0,43,26.58,79.06,69.36,94.17A32,32,0,0,0,136,192a16,16,0,0,1,16-16h46.21a31.81,31.81,0,0,0,31.2-24.88,104.43,104.43,0,0,0,2.59-24A103.28,103.28,0,0,0,200.77,53.89Zm13,93.71A15.89,15.89,0,0,1,198.21,160H152a32,32,0,0,0-32,32,16,16,0,0,1-21.31,15.07C62.49,194.3,40,164,40,128a88,88,0,0,1,87.09-88h.9a88.35,88.35,0,0,1,88,87.25A88.86,88.86,0,0,1,213.81,147.6ZM140,76a12,12,0,1,1-12-12A12,12,0,0,1,140,76ZM96,100A12,12,0,1,1,84,88,12,12,0,0,1,96,100Zm0,56a12,12,0,1,1-12-12A12,12,0,0,1,96,156Zm88-56a12,12,0,1,1-12-12A12,12,0,0,1,184,100Z"/>',
    "payments": '<path d="M128,88a40,40,0,1,0,40,40A40,40,0,0,0,128,88Zm0,64a24,24,0,1,1,24-24A24,24,0,0,1,128,152ZM240,56H16a8,8,0,0,0-8,8V192a8,8,0,0,0,8,8H240a8,8,0,0,0,8-8V64A8,8,0,0,0,240,56ZM193.65,184H62.35A56.78,56.78,0,0,0,24,145.65v-35.3A56.78,56.78,0,0,0,62.35,72h131.3A56.78,56.78,0,0,0,232,110.35v35.3A56.78,56.78,0,0,0,193.65,184ZM232,93.37A40.81,40.81,0,0,1,210.63,72H232ZM45.37,72A40.81,40.81,0,0,1,24,93.37V72ZM24,162.63A40.81,40.81,0,0,1,45.37,184H24ZM210.63,184A40.81,40.81,0,0,1,232,162.63V184Z"/>',
    "pets": '<path d="M212,80a28,28,0,1,0,28,28A28,28,0,0,0,212,80Zm0,40a12,12,0,1,1,12-12A12,12,0,0,1,212,120ZM72,108a28,28,0,1,0-28,28A28,28,0,0,0,72,108ZM44,120a12,12,0,1,1,12-12A12,12,0,0,1,44,120ZM92,88A28,28,0,1,0,64,60,28,28,0,0,0,92,88Zm0-40A12,12,0,1,1,80,60,12,12,0,0,1,92,48Zm72,40a28,28,0,1,0-28-28A28,28,0,0,0,164,88Zm0-40a12,12,0,1,1-12,12A12,12,0,0,1,164,48Zm23.12,100.86a35.3,35.3,0,0,1-16.87-21.14,44,44,0,0,0-84.5,0A35.25,35.25,0,0,1,69,148.82,40,40,0,0,0,88,224a39.48,39.48,0,0,0,15.52-3.13,64.09,64.09,0,0,1,48.87,0,40,40,0,0,0,34.73-72ZM168,208a24,24,0,0,1-9.45-1.93,80.14,80.14,0,0,0-61.19,0,24,24,0,0,1-20.71-43.26,51.22,51.22,0,0,0,24.46-30.67,28,28,0,0,1,53.78,0,51.27,51.27,0,0,0,24.53,30.71A24,24,0,0,1,168,208Z"/>',
    "picture-as-pdf": '<path d="M224,152a8,8,0,0,1-8,8H192v16h16a8,8,0,0,1,0,16H192v16a8,8,0,0,1-16,0V152a8,8,0,0,1,8-8h32A8,8,0,0,1,224,152ZM92,172a28,28,0,0,1-28,28H56v8a8,8,0,0,1-16,0V152a8,8,0,0,1,8-8H64A28,28,0,0,1,92,172Zm-16,0a12,12,0,0,0-12-12H56v24h8A12,12,0,0,0,76,172Zm88,8a36,36,0,0,1-36,36H112a8,8,0,0,1-8-8V152a8,8,0,0,1,8-8h16A36,36,0,0,1,164,180Zm-16,0a20,20,0,0,0-20-20h-8v40h8A20,20,0,0,0,148,180ZM40,112V40A16,16,0,0,1,56,24h96a8,8,0,0,1,5.66,2.34l56,56A8,8,0,0,1,216,88v24a8,8,0,0,1-16,0V96H152a8,8,0,0,1-8-8V40H56v72a8,8,0,0,1-16,0ZM160,80h28.69L160,51.31Z"/>',
    "pie-chart": '<path d="M100,116.43a8,8,0,0,0,4-6.93v-72A8,8,0,0,0,93.34,30,104.06,104.06,0,0,0,25.73,147a8,8,0,0,0,4.52,5.81,7.86,7.86,0,0,0,3.35.74,8,8,0,0,0,4-1.07ZM88,49.62v55.26L40.12,132.51C40,131,40,129.48,40,128A88.12,88.12,0,0,1,88,49.62ZM128,24a8,8,0,0,0-8,8v91.82L41.19,169.73a8,8,0,0,0-2.87,11A104,104,0,1,0,128,24Zm0,192a88.47,88.47,0,0,1-71.49-36.68l75.52-44a8,8,0,0,0,4-6.92V40.36A88,88,0,0,1,128,216Z"/>',
    "pie-chart-fill": '<path d="M100,116.43a8,8,0,0,0,4-6.93v-72A8,8,0,0,0,93.34,30,104.06,104.06,0,0,0,25.73,147a8,8,0,0,0,4.52,5.81,7.86,7.86,0,0,0,3.35.74,8,8,0,0,0,4-1.07ZM88,49.62v55.26L40.12,132.51C40,131,40,129.48,40,128A88.12,88.12,0,0,1,88,49.62ZM232,128A104,104,0,0,1,38.32,180.7a8,8,0,0,1,2.87-11L120,123.83V32a8,8,0,0,1,8-8,104.05,104.05,0,0,1,89.74,51.48c.11.16.21.32.31.49s.2.37.29.55A103.34,103.34,0,0,1,232,128Z"/>',
    "receipt-long": '<path d="M72,104a8,8,0,0,1,8-8h96a8,8,0,0,1,0,16H80A8,8,0,0,1,72,104Zm8,40h96a8,8,0,0,0,0-16H80a8,8,0,0,0,0,16ZM232,56V208a8,8,0,0,1-11.58,7.15L192,200.94l-28.42,14.21a8,8,0,0,1-7.16,0L128,200.94,99.58,215.15a8,8,0,0,1-7.16,0L64,200.94,35.58,215.15A8,8,0,0,1,24,208V56A16,16,0,0,1,40,40H216A16,16,0,0,1,232,56Zm-16,0H40V195.06l20.42-10.22a8,8,0,0,1,7.16,0L96,199.06l28.42-14.22a8,8,0,0,1,7.16,0L160,199.06l28.42-14.22a8,8,0,0,1,7.16,0L216,195.06Z"/>',
    "redeem": '<path d="M216,72H180.92c.39-.33.79-.65,1.17-1A29.53,29.53,0,0,0,192,49.57,32.62,32.62,0,0,0,158.44,16,29.53,29.53,0,0,0,137,25.91a54.94,54.94,0,0,0-9,14.48,54.94,54.94,0,0,0-9-14.48A29.53,29.53,0,0,0,97.56,16,32.62,32.62,0,0,0,64,49.57,29.53,29.53,0,0,0,73.91,71c.38.33.78.65,1.17,1H40A16,16,0,0,0,24,88v32a16,16,0,0,0,16,16v64a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V136a16,16,0,0,0,16-16V88A16,16,0,0,0,216,72ZM149,36.51a13.69,13.69,0,0,1,10-4.5h.49A16.62,16.62,0,0,1,176,49.08a13.69,13.69,0,0,1-4.5,10c-9.49,8.4-25.24,11.36-35,12.4C137.7,60.89,141,45.5,149,36.51Zm-64.09.36A16.63,16.63,0,0,1,96.59,32h.49a13.69,13.69,0,0,1,10,4.5c8.39,9.48,11.35,25.2,12.39,34.92-9.72-1-25.44-4-34.92-12.39a13.69,13.69,0,0,1-4.5-10A16.6,16.6,0,0,1,84.87,36.87ZM40,88h80v32H40Zm16,48h64v64H56Zm144,64H136V136h64Zm16-80H136V88h80v32Z"/>',
    "remove": '<path d="M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128Z"/>',
    "repeat": '<path d="M24,128A72.08,72.08,0,0,1,96,56H204.69L194.34,45.66a8,8,0,0,1,11.32-11.32l24,24a8,8,0,0,1,0,11.32l-24,24a8,8,0,0,1-11.32-11.32L204.69,72H96a56.06,56.06,0,0,0-56,56,8,8,0,0,1-16,0Zm200-8a8,8,0,0,0-8,8,56.06,56.06,0,0,1-56,56H51.31l10.35-10.34a8,8,0,0,0-11.32-11.32l-24,24a8,8,0,0,0,0,11.32l24,24a8,8,0,0,0,11.32-11.32L51.31,200H160a72.08,72.08,0,0,0,72-72A8,8,0,0,0,224,120Z"/>',
    "restaurant": '<path d="M72,88V40a8,8,0,0,1,16,0V88a8,8,0,0,1-16,0ZM216,40V224a8,8,0,0,1-16,0V176H152a8,8,0,0,1-8-8,268.75,268.75,0,0,1,7.22-56.88c9.78-40.49,28.32-67.63,53.63-78.47A8,8,0,0,1,216,40ZM200,53.9c-32.17,24.57-38.47,84.42-39.7,106.1H200ZM119.89,38.69a8,8,0,1,0-15.78,2.63L112,88.63a32,32,0,0,1-64,0l7.88-47.31a8,8,0,1,0-15.78-2.63l-8,48A8.17,8.17,0,0,0,32,88a48.07,48.07,0,0,0,40,47.32V224a8,8,0,0,0,16,0V135.32A48.07,48.07,0,0,0,128,88a8.17,8.17,0,0,0-.11-1.31Z"/>',
    "savings": '<path d="M192,116a12,12,0,1,1-12-12A12,12,0,0,1,192,116ZM152,64H112a8,8,0,0,0,0,16h40a8,8,0,0,0,0-16Zm96,48v32a24,24,0,0,1-24,24h-2.36l-16.21,45.38A16,16,0,0,1,190.36,224H177.64a16,16,0,0,1-15.07-10.62L160.65,208h-57.3l-1.92,5.38A16,16,0,0,1,86.36,224H73.64a16,16,0,0,1-15.07-10.62L46,178.22a87.69,87.69,0,0,1-21.44-48.38A16,16,0,0,0,16,144a8,8,0,0,1-16,0,32,32,0,0,1,24.28-31A88.12,88.12,0,0,1,112,32H216a8,8,0,0,1,0,16H194.61a87.93,87.93,0,0,1,30.17,37c.43,1,.85,2,1.25,3A24,24,0,0,1,248,112Zm-16,0a8,8,0,0,0-8-8h-3.66a8,8,0,0,1-7.64-5.6A71.9,71.9,0,0,0,144,48H112A72,72,0,0,0,58.91,168.64a8,8,0,0,1,1.64,2.71L73.64,208H86.36l3.82-10.69A8,8,0,0,1,97.71,192h68.58a8,8,0,0,1,7.53,5.31L177.64,208h12.72l18.11-50.69A8,8,0,0,1,216,152h8a8,8,0,0,0,8-8Z"/>',
    "school": '<path d="M251.76,88.94l-120-64a8,8,0,0,0-7.52,0l-120,64a8,8,0,0,0,0,14.12L32,117.87v48.42a15.91,15.91,0,0,0,4.06,10.65C49.16,191.53,78.51,216,128,216a130,130,0,0,0,48-8.76V240a8,8,0,0,0,16,0V199.51a115.63,115.63,0,0,0,27.94-22.57A15.91,15.91,0,0,0,224,166.29V117.87l27.76-14.81a8,8,0,0,0,0-14.12ZM128,200c-43.27,0-68.72-21.14-80-33.71V126.4l76.24,40.66a8,8,0,0,0,7.52,0L176,143.47v46.34C163.4,195.69,147.52,200,128,200Zm80-33.75a97.83,97.83,0,0,1-16,14.25V134.93l16-8.53ZM188,118.94l-.22-.13-56-29.87a8,8,0,0,0-7.52,14.12L171,128l-43,22.93L25,96,128,41.07,231,96Z"/>',
    "search": '<path d="M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z"/>',
    "send": '<path d="M227.32,28.68a16,16,0,0,0-15.66-4.08l-.15,0L19.57,82.84a16,16,0,0,0-2.49,29.8L102,154l41.3,84.87A15.86,15.86,0,0,0,157.74,248q.69,0,1.38-.06a15.88,15.88,0,0,0,14-11.51l58.2-191.94c0-.05,0-.1,0-.15A16,16,0,0,0,227.32,28.68ZM157.83,231.85l-.05.14,0-.07-40.06-82.3,48-48a8,8,0,0,0-11.31-11.31l-48,48L24.08,98.25l-.07,0,.14,0L216,40Z"/>',
    "settings": '<path d="M128,80a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Zm109.94-52.79a8,8,0,0,0-3.89-5.4l-29.83-17-.12-33.62a8,8,0,0,0-2.83-6.08,111.91,111.91,0,0,0-36.72-20.67,8,8,0,0,0-6.46.59L128,41.85,97.88,25a8,8,0,0,0-6.47-.6A112.1,112.1,0,0,0,54.73,45.15a8,8,0,0,0-2.83,6.07l-.15,33.65-29.83,17a8,8,0,0,0-3.89,5.4,106.47,106.47,0,0,0,0,41.56,8,8,0,0,0,3.89,5.4l29.83,17,.12,33.62a8,8,0,0,0,2.83,6.08,111.91,111.91,0,0,0,36.72,20.67,8,8,0,0,0,6.46-.59L128,214.15,158.12,231a7.91,7.91,0,0,0,3.9,1,8.09,8.09,0,0,0,2.57-.42,112.1,112.1,0,0,0,36.68-20.73,8,8,0,0,0,2.83-6.07l.15-33.65,29.83-17a8,8,0,0,0,3.89-5.4A106.47,106.47,0,0,0,237.94,107.21Zm-15,34.91-28.57,16.25a8,8,0,0,0-3,3c-.58,1-1.19,2.06-1.81,3.06a7.94,7.94,0,0,0-1.22,4.21l-.15,32.25a95.89,95.89,0,0,1-25.37,14.3L134,199.13a8,8,0,0,0-3.91-1h-.19c-1.21,0-2.43,0-3.64,0a8.08,8.08,0,0,0-4.1,1l-28.84,16.1A96,96,0,0,1,67.88,201l-.11-32.2a8,8,0,0,0-1.22-4.22c-.62-1-1.23-2-1.8-3.06a8.09,8.09,0,0,0-3-3.06l-28.6-16.29a90.49,90.49,0,0,1,0-28.26L61.67,97.63a8,8,0,0,0,3-3c.58-1,1.19-2.06,1.81-3.06a7.94,7.94,0,0,0,1.22-4.21l.15-32.25a95.89,95.89,0,0,1,25.37-14.3L122,56.87a8,8,0,0,0,4.1,1c1.21,0,2.43,0,3.64,0a8.08,8.08,0,0,0,4.1-1l28.84-16.1A96,96,0,0,1,188.12,55l.11,32.2a8,8,0,0,0,1.22,4.22c.62,1,1.23,2,1.8,3.06a8.09,8.09,0,0,0,3,3.06l28.6,16.29A90.49,90.49,0,0,1,222.9,142.12Z"/>',
    "settings-fill": '<path d="M237.94,107.21a8,8,0,0,0-3.89-5.4l-29.83-17-.12-33.62a8,8,0,0,0-2.83-6.08,111.91,111.91,0,0,0-36.72-20.67,8,8,0,0,0-6.46.59L128,41.85,97.88,25a8,8,0,0,0-6.47-.6A111.92,111.92,0,0,0,54.73,45.15a8,8,0,0,0-2.83,6.07l-.15,33.65-29.83,17a8,8,0,0,0-3.89,5.4,106.47,106.47,0,0,0,0,41.56,8,8,0,0,0,3.89,5.4l29.83,17,.12,33.63a8,8,0,0,0,2.83,6.08,111.91,111.91,0,0,0,36.72,20.67,8,8,0,0,0,6.46-.59L128,214.15,158.12,231a7.91,7.91,0,0,0,3.9,1,8.09,8.09,0,0,0,2.57-.42,112.1,112.1,0,0,0,36.68-20.73,8,8,0,0,0,2.83-6.07l.15-33.65,29.83-17a8,8,0,0,0,3.89-5.4A106.47,106.47,0,0,0,237.94,107.21ZM128,168a40,40,0,1,1,40-40A40,40,0,0,1,128,168Z"/>',
    "shield": '<path d="M208,40H48A16,16,0,0,0,32,56v56c0,52.72,25.52,84.67,46.93,102.19,23.06,18.86,46,25.27,47,25.53a8,8,0,0,0,4.2,0c1-.26,23.91-6.67,47-25.53C198.48,196.67,224,164.72,224,112V56A16,16,0,0,0,208,40Zm0,72c0,37.07-13.66,67.16-40.6,89.42A129.3,129.3,0,0,1,128,223.62a128.25,128.25,0,0,1-38.92-21.81C61.82,179.51,48,149.3,48,112l0-56,160,0Z"/>',
    "shopping-bag": '<path d="M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40Zm0,160H40V56H216V200ZM176,88a48,48,0,0,1-96,0,8,8,0,0,1,16,0,32,32,0,0,0,64,0,8,8,0,0,1,16,0Z"/>',
    "shopping-cart": '<path d="M230.14,58.87A8,8,0,0,0,224,56H62.68L56.6,22.57A8,8,0,0,0,48.73,16H24a8,8,0,0,0,0,16h18L67.56,172.29a24,24,0,0,0,5.33,11.27,28,28,0,1,0,44.4,8.44h45.42A27.75,27.75,0,0,0,160,204a28,28,0,1,0,28-28H91.17a8,8,0,0,1-7.87-6.57L80.13,152h116a24,24,0,0,0,23.61-19.71l12.16-66.86A8,8,0,0,0,230.14,58.87ZM104,204a12,12,0,1,1-12-12A12,12,0,0,1,104,204Zm96,0a12,12,0,1,1-12-12A12,12,0,0,1,200,204Zm4-74.57A8,8,0,0,1,196.1,136H77.22L65.59,72H214.41Z"/>',
    "spa": '<path d="M245.83,121.63a15.53,15.53,0,0,0-9.52-7.33,73.51,73.51,0,0,0-22.17-2.22c4-19.85,1-35.55-2.06-44.86a16.15,16.15,0,0,0-18.79-10.88,85.53,85.53,0,0,0-28.55,12.12,94.58,94.58,0,0,0-27.11-33.25,16.05,16.05,0,0,0-19.26,0A94.48,94.48,0,0,0,91.26,68.46,85.53,85.53,0,0,0,62.71,56.34,16.15,16.15,0,0,0,43.92,67.22c-3,9.31-6,25-2.06,44.86a73.51,73.51,0,0,0-22.17,2.22,15.53,15.53,0,0,0-9.52,7.33,16,16,0,0,0-1.6,12.27c3.39,12.57,13.8,36.48,45.33,55.32S113.13,208,128.05,208s42.67,0,74-18.78c31.53-18.84,41.94-42.75,45.33-55.32A16,16,0,0,0,245.83,121.63ZM59.14,72.14a.2.2,0,0,1,.23-.15A70.43,70.43,0,0,1,85.18,83.66,118.65,118.65,0,0,0,80,119.17c0,18.74,3.77,34,9.11,46.28A123.59,123.59,0,0,1,69.57,140C51.55,108.62,55.3,84,59.14,72.14Zm3,103.35C35.47,159.57,26.82,140.05,24,129.7a59.82,59.82,0,0,1,22.5-1.17,129.08,129.08,0,0,0,9.15,19.41,142.28,142.28,0,0,0,34,39.56A114.92,114.92,0,0,1,62.1,175.49ZM128,190.4c-9.33-6.94-32-28.23-32-71.23C96,76.7,118.38,55.24,128,48c9.62,7.26,32,28.72,32,71.19C160,162.17,137.33,183.46,128,190.4ZM170.82,83.66A70.43,70.43,0,0,1,196.63,72a.2.2,0,0,1,.23.15C200.7,84,204.45,108.62,186.43,140a123.32,123.32,0,0,1-19.54,25.48c5.34-12.26,9.11-27.54,9.11-46.28A118.65,118.65,0,0,0,170.82,83.66ZM232,129.72c-2.77,10.25-11.4,29.81-38.09,45.77a114.92,114.92,0,0,1-27.55,12,142.28,142.28,0,0,0,34-39.56,129.08,129.08,0,0,0,9.15-19.41A59.69,59.69,0,0,1,232,129.71Z"/>',
    "subscriptions": '<path d="M208,40H48A24,24,0,0,0,24,64V176a24,24,0,0,0,24,24H208a24,24,0,0,0,24-24V64A24,24,0,0,0,208,40Zm8,136a8,8,0,0,1-8,8H48a8,8,0,0,1-8-8V64a8,8,0,0,1,8-8H208a8,8,0,0,1,8,8Zm-48,48a8,8,0,0,1-8,8H96a8,8,0,0,1,0-16h64A8,8,0,0,1,168,224Zm-3.56-110.66-48-32A8,8,0,0,0,104,88v64a8,8,0,0,0,12.44,6.66l48-32a8,8,0,0,0,0-13.32ZM120,137.05V103l25.58,17Z"/>',
    "swap-horiz": '<path d="M213.66,181.66l-32,32a8,8,0,0,1-11.32-11.32L188.69,184H48a8,8,0,0,1,0-16H188.69l-18.35-18.34a8,8,0,0,1,11.32-11.32l32,32A8,8,0,0,1,213.66,181.66Zm-139.32-64a8,8,0,0,0,11.32-11.32L67.31,88H208a8,8,0,0,0,0-16H67.31L85.66,53.66A8,8,0,0,0,74.34,42.34l-32,32a8,8,0,0,0,0,11.32Z"/>',
    "swap-horiz-fill": '<path d="M42.34,85.66a8,8,0,0,1,0-11.32l32-32A8,8,0,0,1,88,48V72H208a8,8,0,0,1,0,16H88v24a8,8,0,0,1-13.66,5.66Zm171.32,84.68-32-32A8,8,0,0,0,168,144v24H48a8,8,0,0,0,0,16H168v24a8,8,0,0,0,13.66,5.66l32-32A8,8,0,0,0,213.66,170.34Z"/>',
    "sync": '<path d="M224,48V96a8,8,0,0,1-8,8H168a8,8,0,0,1,0-16h28.69L182.06,73.37a79.56,79.56,0,0,0-56.13-23.43h-.45A79.52,79.52,0,0,0,69.59,72.71,8,8,0,0,1,58.41,61.27a96,96,0,0,1,135,.79L208,76.69V48a8,8,0,0,1,16,0ZM186.41,183.29a80,80,0,0,1-112.47-.66L59.31,168H88a8,8,0,0,0,0-16H40a8,8,0,0,0-8,8v48a8,8,0,0,0,16,0V179.31l14.63,14.63A95.43,95.43,0,0,0,130,222.06h.53a95.36,95.36,0,0,0,67.07-27.33,8,8,0,0,0-11.18-11.44Z"/>',
    "table-view": '<path d="M224,48H32a8,8,0,0,0-8,8V192a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A8,8,0,0,0,224,48ZM40,112H80v32H40Zm56,0H216v32H96ZM216,64V96H40V64ZM40,160H80v32H40Zm176,32H96V160H216v32Z"/>',
    "theaters": '<path d="M216,104H102.09L210,75.51a8,8,0,0,0,5.68-9.84l-8.16-30a15.93,15.93,0,0,0-19.42-11.13L35.81,64.74a15.75,15.75,0,0,0-9.7,7.4,15.51,15.51,0,0,0-1.55,12L32,111.56c0,.14,0,.29,0,.44v88a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V112A8,8,0,0,0,216,104ZM192.16,40l6,22.07-22.62,6L147.42,51.83Zm-66.69,17.6,28.12,16.24-36.94,9.75L88.53,67.37Zm-79.4,44.62-6-22.08,26.5-7L94.69,89.4ZM208,200H48V120H208v80Z"/>',
    "tune": '<path d="M40,88H73a32,32,0,0,0,62,0h81a8,8,0,0,0,0-16H135a32,32,0,0,0-62,0H40a8,8,0,0,0,0,16Zm64-24A16,16,0,1,1,88,80,16,16,0,0,1,104,64ZM216,168H199a32,32,0,0,0-62,0H40a8,8,0,0,0,0,16h97a32,32,0,0,0,62,0h17a8,8,0,0,0,0-16Zm-48,24a16,16,0,1,1,16-16A16,16,0,0,1,168,192Z"/>',
    "upload": '<path d="M224,144v64a8,8,0,0,1-8,8H40a8,8,0,0,1-8-8V144a8,8,0,0,1,16,0v56H208V144a8,8,0,0,1,16,0ZM93.66,77.66,120,51.31V144a8,8,0,0,0,16,0V51.31l26.34,26.35a8,8,0,0,0,11.32-11.32l-40-40a8,8,0,0,0-11.32,0l-40,40A8,8,0,0,0,93.66,77.66Z"/>',
    "visibility": '<path d="M247.31,124.76c-.35-.79-8.82-19.58-27.65-38.41C194.57,61.26,162.88,48,128,48S61.43,61.26,36.34,86.35C17.51,105.18,9,124,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208s66.57-13.26,91.66-38.34c18.83-18.83,27.3-37.61,27.65-38.4A8,8,0,0,0,247.31,124.76ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.47,133.47,0,0,1,25,128,133.33,133.33,0,0,1,48.07,97.25C70.33,75.19,97.22,64,128,64s57.67,11.19,79.93,33.25A133.46,133.46,0,0,1,231.05,128C223.84,141.46,192.43,192,128,192Zm0-112a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Z"/>',
    "visibility-off": '<path d="M53.92,34.62A8,8,0,1,0,42.08,45.38L61.32,66.55C25,88.84,9.38,123.2,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208a127.11,127.11,0,0,0,52.07-10.83l22,24.21a8,8,0,1,0,11.84-10.76Zm47.33,75.84,41.67,45.85a32,32,0,0,1-41.67-45.85ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.16,133.16,0,0,1,25,128c4.69-8.79,19.66-33.39,47.35-49.38l18,19.75a48,48,0,0,0,63.66,70l14.73,16.2A112,112,0,0,1,128,192Zm6-95.43a8,8,0,0,1,3-15.72,48.16,48.16,0,0,1,38.77,42.64,8,8,0,0,1-7.22,8.71,6.39,6.39,0,0,1-.75,0,8,8,0,0,1-8-7.26A32.09,32.09,0,0,0,134,96.57Zm113.28,34.69c-.42.94-10.55,23.37-33.36,43.8a8,8,0,1,1-10.67-11.92A132.77,132.77,0,0,0,231.05,128a133.15,133.15,0,0,0-23.12-30.77C185.67,75.19,158.78,64,128,64a118.37,118.37,0,0,0-19.36,1.57A8,8,0,1,1,106,49.79,134,134,0,0,1,128,48c34.88,0,66.57,13.26,91.66,38.35,18.83,18.83,27.3,37.62,27.65,38.41A8,8,0,0,1,247.31,131.26Z"/>',
    "warning": '<path d="M236.8,188.09,149.35,36.22h0a24.76,24.76,0,0,0-42.7,0L19.2,188.09a23.51,23.51,0,0,0,0,23.72A24.35,24.35,0,0,0,40.55,224h174.9a24.35,24.35,0,0,0,21.33-12.19A23.51,23.51,0,0,0,236.8,188.09ZM222.93,203.8a8.5,8.5,0,0,1-7.48,4.2H40.55a8.5,8.5,0,0,1-7.48-4.2,7.59,7.59,0,0,1,0-7.72L120.52,44.21a8.75,8.75,0,0,1,15,0l87.45,151.87A7.59,7.59,0,0,1,222.93,203.8ZM120,144V104a8,8,0,0,1,16,0v40a8,8,0,0,1-16,0Zm20,36a12,12,0,1,1-12-12A12,12,0,0,1,140,180Z"/>',
    "work": '<path d="M216,56H176V48a24,24,0,0,0-24-24H104A24,24,0,0,0,80,48v8H40A16,16,0,0,0,24,72V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V72A16,16,0,0,0,216,56ZM96,48a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96ZM216,72v41.61A184,184,0,0,1,128,136a184.07,184.07,0,0,1-88-22.38V72Zm0,128H40V131.64A200.19,200.19,0,0,0,128,152a200.25,200.25,0,0,0,88-20.37V200ZM104,112a8,8,0,0,1,8-8h32a8,8,0,0,1,0,16H112A8,8,0,0,1,104,112Z"/>',
    "south-west": '<path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm37.66-85.66a8,8,0,0,1,0,11.32l-32,32a8,8,0,0,1-11.32,0l-32-32a8,8,0,0,1,11.32-11.32L120,148.69V88a8,8,0,0,1,16,0v60.69l18.34-18.35A8,8,0,0,1,165.66,130.34Z"/>',
    "north-east": '<path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm37.66-101.66a8,8,0,0,1-11.32,11.32L136,107.31V168a8,8,0,0,1-16,0V107.31l-18.34,18.35a8,8,0,0,1-11.32-11.32l32-32a8,8,0,0,1,11.32,0Z"/>',
    "track-changes": '<path d="M221.87,83.16A104.1,104.1,0,1,1,195.67,49l22.67-22.68a8,8,0,0,1,11.32,11.32l-96,96a8,8,0,0,1-11.32-11.32l27.72-27.72a40,40,0,1,0,17.87,31.09,8,8,0,1,1,16-.9,56,56,0,1,1-22.38-41.65L184.3,60.39a87.88,87.88,0,1,0,23.13,29.67,8,8,0,0,1,14.44-6.9Z"/>',
    "group": '<path d="M244.8,150.4a8,8,0,0,1-11.2-1.6A51.6,51.6,0,0,0,192,128a8,8,0,0,1-7.37-4.89,8,8,0,0,1,0-6.22A8,8,0,0,1,192,112a24,24,0,1,0-23.24-30,8,8,0,1,1-15.5-4A40,40,0,1,1,219,117.51a67.94,67.94,0,0,1,27.43,21.68A8,8,0,0,1,244.8,150.4ZM190.92,212a8,8,0,1,1-13.84,8,57,57,0,0,0-98.16,0,8,8,0,1,1-13.84-8,72.06,72.06,0,0,1,33.74-29.92,48,48,0,1,1,58.36,0A72.06,72.06,0,0,1,190.92,212ZM128,176a32,32,0,1,0-32-32A32,32,0,0,0,128,176ZM72,120a8,8,0,0,0-8-8A24,24,0,1,1,87.24,82a8,8,0,1,0,15.5-4A40,40,0,1,0,37,117.51,67.94,67.94,0,0,0,9.6,139.19a8,8,0,1,0,12.8,9.61A51.6,51.6,0,0,1,64,128,8,8,0,0,0,72,120Z"/>',
    "share": '<path d="M176,160a39.89,39.89,0,0,0-28.62,12.09l-46.1-29.63a39.8,39.8,0,0,0,0-28.92l46.1-29.63a40,40,0,1,0-8.66-13.45l-46.1,29.63a40,40,0,1,0,0,55.82l46.1,29.63A40,40,0,1,0,176,160Zm0-128a24,24,0,1,1-24,24A24,24,0,0,1,176,32ZM64,152a24,24,0,1,1,24-24A24,24,0,0,1,64,152Zm112,72a24,24,0,1,1,24-24A24,24,0,0,1,176,224Z"/>',
    "attach-file": '<path d="M209.66,122.34a8,8,0,0,1,0,11.32l-82.05,82a56,56,0,0,1-79.2-79.21L147.67,35.73a40,40,0,1,1,56.61,56.55L105,193A24,24,0,1,1,71,159L154.3,74.38A8,8,0,1,1,165.7,85.6L82.39,170.31a8,8,0,1,0,11.27,11.36L192.93,81A24,24,0,1,0,159,47L59.76,147.68a40,40,0,1,0,56.53,56.62l82.06-82A8,8,0,0,1,209.66,122.34Z"/>',
    "archive": '<path d="M224,48H32A16,16,0,0,0,16,64V88a16,16,0,0,0,16,16v88a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V104a16,16,0,0,0,16-16V64A16,16,0,0,0,224,48ZM208,192H48V104H208ZM224,88H32V64H224V88ZM96,136a8,8,0,0,1,8-8h48a8,8,0,0,1,0,16H104A8,8,0,0,1,96,136Z"/>',
    "arrow-drop-down": '<path d="M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,53.66,90.34L128,164.69l74.34-74.35a8,8,0,0,1,11.32,11.32Z"/>',
    "calculate": '<path d="M80,120h96a8,8,0,0,0,8-8V64a8,8,0,0,0-8-8H80a8,8,0,0,0-8,8v48A8,8,0,0,0,80,120Zm8-48h80v32H88ZM200,24H56A16,16,0,0,0,40,40V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V40A16,16,0,0,0,200,24Zm0,192H56V40H200ZM100,148a12,12,0,1,1-12-12A12,12,0,0,1,100,148Zm40,0a12,12,0,1,1-12-12A12,12,0,0,1,140,148Zm40,0a12,12,0,1,1-12-12A12,12,0,0,1,180,148Zm-80,40a12,12,0,1,1-12-12A12,12,0,0,1,100,188Zm40,0a12,12,0,1,1-12-12A12,12,0,0,1,140,188Zm40,0a12,12,0,1,1-12-12A12,12,0,0,1,180,188Z"/>',
    "drag-indicator": '<path d="M104,60A12,12,0,1,1,92,48,12,12,0,0,1,104,60Zm60,12a12,12,0,1,0-12-12A12,12,0,0,0,164,72ZM92,116a12,12,0,1,0,12,12A12,12,0,0,0,92,116Zm72,0a12,12,0,1,0,12,12A12,12,0,0,0,164,116ZM92,184a12,12,0,1,0,12,12A12,12,0,0,0,92,184Zm72,0a12,12,0,1,0,12,12A12,12,0,0,0,164,184Z"/>',
    "request-quote": '<path d="M28,128a8,8,0,0,1,0-16H56a8,8,0,0,0,0-16H40a24,24,0,0,1,0-48,8,8,0,0,1,16,0h8a8,8,0,0,1,0,16H40a8,8,0,0,0,0,16H56a24,24,0,0,1,0,48,8,8,0,0,1-16,0ZM232,56V192a16,16,0,0,1-16,16H40a16,16,0,0,1-16-16V152a8,8,0,0,1,16,0v40H160V160H80a8,8,0,0,1,0-16h80V112H104a8,8,0,0,1,0-16H216V64H96a8,8,0,0,1,0-16H224A8,8,0,0,1,232,56Zm-56,88h40V112H176Zm40,48V160H176v32Z"/>',
    "science": '<path d="M221.69,199.77,160,96.92V40h8a8,8,0,0,0,0-16H88a8,8,0,0,0,0,16h8V96.92L34.31,199.77A16,16,0,0,0,48,224H208a16,16,0,0,0,13.72-24.23ZM110.86,103.25A7.93,7.93,0,0,0,112,99.14V40h32V99.14a7.93,7.93,0,0,0,1.14,4.11L183.36,167c-12,2.37-29.07,1.37-51.75-10.11-15.91-8.05-31.05-12.32-45.22-12.81ZM48,208l28.54-47.58c14.25-1.74,30.31,1.85,47.82,10.72,19,9.61,35,12.88,48,12.88a69.89,69.89,0,0,0,19.55-2.7L208,208Z"/>',
    "sell": '<path d="M243.31,136,144,36.69A15.86,15.86,0,0,0,132.69,32H40a8,8,0,0,0-8,8v92.69A15.86,15.86,0,0,0,36.69,144L136,243.31a16,16,0,0,0,22.63,0l84.68-84.68a16,16,0,0,0,0-22.63Zm-96,96L48,132.69V48h84.69L232,147.31ZM96,84A12,12,0,1,1,84,72,12,12,0,0,1,96,84Z"/>',
    "speed": '<path d="M207.06,72.67A111.24,111.24,0,0,0,128,40h-.4C66.07,40.21,16,91,16,153.13V176a16,16,0,0,0,16,16H224a16,16,0,0,0,16-16V152A111.25,111.25,0,0,0,207.06,72.67ZM224,176H119.71l54.76-75.3a8,8,0,0,0-12.94-9.42L99.92,176H32V153.13c0-3.08.15-6.12.43-9.13H56a8,8,0,0,0,0-16H35.27c10.32-38.86,44-68.24,84.73-71.66V80a8,8,0,0,0,16,0V56.33A96.14,96.14,0,0,1,221,128H200a8,8,0,0,0,0,16h23.67c.21,2.65.33,5.31.33,8Z"/>',
    "sports-esports": '<path d="M176,112H152a8,8,0,0,1,0-16h24a8,8,0,0,1,0,16ZM104,96H96V88a8,8,0,0,0-16,0v8H72a8,8,0,0,0,0,16h8v8a8,8,0,0,0,16,0v-8h8a8,8,0,0,0,0-16ZM241.48,200.65a36,36,0,0,1-54.94,4.81c-.12-.12-.24-.24-.35-.37L146.48,160h-37L69.81,205.09l-.35.37A36.08,36.08,0,0,1,44,216,36,36,0,0,1,8.56,173.75a.68.68,0,0,1,0-.14L24.93,89.52A59.88,59.88,0,0,1,83.89,40H172a60.08,60.08,0,0,1,59,49.25c0,.06,0,.12,0,.18l16.37,84.17a.68.68,0,0,1,0,.14A35.74,35.74,0,0,1,241.48,200.65ZM172,144a44,44,0,0,0,0-88H83.89A43.9,43.9,0,0,0,40.68,92.37l0,.13L24.3,176.59A20,20,0,0,0,58,194.3l41.92-47.59a8,8,0,0,1,6-2.71Zm59.7,32.59-8.74-45A60,60,0,0,1,172,160h-4.2L198,194.31a20.09,20.09,0,0,0,17.46,5.39,20,20,0,0,0,16.23-23.11Z"/>',
    "trending-up": '<path d="M240,56v64a8,8,0,0,1-16,0V75.31l-82.34,82.35a8,8,0,0,1-11.32,0L96,123.31,29.66,189.66a8,8,0,0,1-11.32-11.32l72-72a8,8,0,0,1,11.32,0L136,140.69,212.69,64H168a8,8,0,0,1,0-16h64A8,8,0,0,1,240,56Z"/>',
    "wifi": '<path d="M140,204a12,12,0,1,1-12-12A12,12,0,0,1,140,204ZM237.08,87A172,172,0,0,0,18.92,87,8,8,0,0,0,29.08,99.37a156,156,0,0,1,197.84,0A8,8,0,0,0,237.08,87ZM205,122.77a124,124,0,0,0-153.94,0A8,8,0,0,0,61,135.31a108,108,0,0,1,134.06,0,8,8,0,0,0,11.24-1.3A8,8,0,0,0,205,122.77Zm-32.26,35.76a76.05,76.05,0,0,0-89.42,0,8,8,0,0,0,9.42,12.94,60,60,0,0,1,70.58,0,8,8,0,1,0,9.42-12.94Z"/>',
    "transfer": '<path d="M224,48V152a16,16,0,0,1-16,16H99.31l10.35,10.34a8,8,0,0,1-11.32,11.32l-24-24a8,8,0,0,1,0-11.32l24-24a8,8,0,0,1,11.32,11.32L99.31,152H208V48H96v8a8,8,0,0,1-16,0V48A16,16,0,0,1,96,32H208A16,16,0,0,1,224,48ZM168,192a8,8,0,0,0-8,8v8H48V104H156.69l-10.35,10.34a8,8,0,0,0,11.32,11.32l24-24a8,8,0,0,0,0-11.32l-24-24a8,8,0,0,0-11.32,11.32L156.69,88H48a16,16,0,0,0-16,16V208a16,16,0,0,0,16,16H160a16,16,0,0,0,16-16v-8A8,8,0,0,0,168,192Z"/>'
  };
  var DUO = {
    "account-balance": '<path d="M232,96H24L128,32Z" opacity="0.2"/><path d="M24,104H48v64H32a8,8,0,0,0,0,16H224a8,8,0,0,0,0-16H208V104h24a8,8,0,0,0,4.19-14.81l-104-64a8,8,0,0,0-8.38,0l-104,64A8,8,0,0,0,24,104Zm40,0H96v64H64Zm80,0v64H112V104Zm48,64H160V104h32ZM128,41.39,203.74,88H52.26ZM248,208a8,8,0,0,1-8,8H16a8,8,0,0,1,0-16H240A8,8,0,0,1,248,208Z"/>',
    "account-balance-wallet": '<path d="M224,80V192a8,8,0,0,1-8,8H56a16,16,0,0,1-16-16V56A16,16,0,0,0,56,72H216A8,8,0,0,1,224,80Z" opacity="0.2"/><path d="M216,64H56a8,8,0,0,1,0-16H192a8,8,0,0,0,0-16H56A24,24,0,0,0,32,56V184a24,24,0,0,0,24,24H216a16,16,0,0,0,16-16V80A16,16,0,0,0,216,64Zm0,128H56a8,8,0,0,1-8-8V78.63A23.84,23.84,0,0,0,56,80H216Zm-48-60a12,12,0,1,1,12,12A12,12,0,0,1,168,132Z"/>',
    "add": '<path d="M216,56V200a16,16,0,0,1-16,16H56a16,16,0,0,1-16-16V56A16,16,0,0,1,56,40H200A16,16,0,0,1,216,56Z" opacity="0.2"/><path d="M224,128a8,8,0,0,1-8,8H136v80a8,8,0,0,1-16,0V136H40a8,8,0,0,1,0-16h80V40a8,8,0,0,1,16,0v80h80A8,8,0,0,1,224,128Z"/>',
    "arrow-back": '<path d="M112,56V200L40,128Z" opacity="0.2"/><path d="M216,120H120V56a8,8,0,0,0-13.66-5.66l-72,72a8,8,0,0,0,0,11.32l72,72A8,8,0,0,0,120,200V136h96a8,8,0,0,0,0-16ZM104,180.69,51.31,128,104,75.31Z"/>',
    "arrow-downward": '<path d="M200,144l-72,72L56,144Z" opacity="0.2"/><path d="M207.39,140.94A8,8,0,0,0,200,136H136V40a8,8,0,0,0-16,0v96H56a8,8,0,0,0-5.66,13.66l72,72a8,8,0,0,0,11.32,0l72-72A8,8,0,0,0,207.39,140.94ZM128,204.69,75.31,152H180.69Z"/>',
    "arrow-upward": '<path d="M200,112H56l72-72Z" opacity="0.2"/><path d="M205.66,106.34l-72-72a8,8,0,0,0-11.32,0l-72,72A8,8,0,0,0,56,120h64v96a8,8,0,0,0,16,0V120h64a8,8,0,0,0,5.66-13.66ZM75.31,104,128,51.31,180.69,104Z"/>',
    "attach-money": '<path d="M240,132c0,19.88-35.82,36-80,36-19.6,0-37.56-3.17-51.47-8.44h0C146.76,156.85,176,142,176,124V96.72h0C212.52,100.06,240,114.58,240,132ZM176,84c0-19.88-35.82-36-80-36S16,64.12,16,84s35.82,36,80,36S176,103.88,176,84Z" opacity="0.2"/><path d="M184,89.57V84c0-25.08-37.83-44-88-44S8,58.92,8,84v40c0,20.89,26.25,37.49,64,42.46V172c0,25.08,37.83,44,88,44s88-18.92,88-44V132C248,111.3,222.58,94.68,184,89.57ZM232,132c0,13.22-30.79,28-72,28-3.73,0-7.43-.13-11.08-.37C170.49,151.77,184,139,184,124V105.74C213.87,110.19,232,122.27,232,132ZM72,150.25V126.46A183.74,183.74,0,0,0,96,128a183.74,183.74,0,0,0,24-1.54v23.79A163,163,0,0,1,96,152,163,163,0,0,1,72,150.25Zm96-40.32V124c0,8.39-12.41,17.4-32,22.87V123.5C148.91,120.37,159.84,115.71,168,109.93ZM96,56c41.21,0,72,14.78,72,28s-30.79,28-72,28S24,97.22,24,84,54.79,56,96,56ZM24,124V109.93c8.16,5.78,19.09,10.44,32,13.57v23.37C36.41,141.4,24,132.39,24,124Zm64,48v-4.17c2.63.1,5.29.17,8,.17,3.88,0,7.67-.13,11.39-.35A121.92,121.92,0,0,0,120,171.41v23.46C100.41,189.4,88,180.39,88,172Zm48,26.25V174.4a179.48,179.48,0,0,0,24,1.6,183.74,183.74,0,0,0,24-1.54v23.79a165.45,165.45,0,0,1-48,0Zm64-3.38V171.5c12.91-3.13,23.84-7.79,32-13.57V172C232,180.39,219.59,189.4,200,194.87Z"/>',
    "auto-awesome": '<path d="M194.82,151.43l-55.09,20.3-20.3,55.09a7.92,7.92,0,0,1-14.86,0l-20.3-55.09-55.09-20.3a7.92,7.92,0,0,1,0-14.86l55.09-20.3,20.3-55.09a7.92,7.92,0,0,1,14.86,0l20.3,55.09,55.09,20.3A7.92,7.92,0,0,1,194.82,151.43Z" opacity="0.2"/><path d="M197.58,129.06,146,110l-19-51.62a15.92,15.92,0,0,0-29.88,0L78,110l-51.62,19a15.92,15.92,0,0,0,0,29.88L78,178l19,51.62a15.92,15.92,0,0,0,29.88,0L146,178l51.62-19a15.92,15.92,0,0,0,0-29.88ZM137,164.22a8,8,0,0,0-4.74,4.74L112,223.85,91.78,169A8,8,0,0,0,87,164.22L32.15,144,87,123.78A8,8,0,0,0,91.78,119L112,64.15,132.22,119a8,8,0,0,0,4.74,4.74L191.85,144ZM144,40a8,8,0,0,1,8-8h16V16a8,8,0,0,1,16,0V32h16a8,8,0,0,1,0,16H184V64a8,8,0,0,1-16,0V48H152A8,8,0,0,1,144,40ZM248,88a8,8,0,0,1-8,8h-8v8a8,8,0,0,1-16,0V96h-8a8,8,0,0,1,0-16h8V72a8,8,0,0,1,16,0v8h8A8,8,0,0,1,248,88Z"/>',
    "backspace": '<path d="M224,56V200a8,8,0,0,1-8,8H68.53a8,8,0,0,1-6.86-3.88L16,128,61.67,51.88A8,8,0,0,1,68.53,48H216A8,8,0,0,1,224,56Z" opacity="0.2"/><path d="M216,40H68.53a16.08,16.08,0,0,0-13.72,7.77L9.14,123.88a8,8,0,0,0,0,8.24l45.67,76.11A16.08,16.08,0,0,0,68.53,216H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40ZM61.67,204.12,68.53,200h0ZM216,200H68.53l-43.2-72,43.2-72H216ZM106.34,146.34,124.69,128l-18.35-18.34a8,8,0,0,1,11.32-11.32L136,116.69l18.34-18.35a8,8,0,0,1,11.32,11.32L147.31,128l18.35,18.34a8,8,0,0,1-11.32,11.32L136,139.31l-18.34,18.35a8,8,0,0,1-11.32-11.32Z"/>',
    "bar-chart": '<path d="M208,40V208H152V40Z" opacity="0.2"/><path d="M224,200h-8V40a8,8,0,0,0-8-8H152a8,8,0,0,0-8,8V80H96a8,8,0,0,0-8,8v40H48a8,8,0,0,0-8,8v64H32a8,8,0,0,0,0,16H224a8,8,0,0,0,0-16ZM160,48h40V200H160ZM104,96h40V200H104ZM56,144H88v56H56Z"/>',
    "calendar-month": '<path d="M216,48V88H40V48a8,8,0,0,1,8-8H208A8,8,0,0,1,216,48Z" opacity="0.2"/><path d="M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM72,48v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24V80H48V48ZM208,208H48V96H208V208Zm-68-76a12,12,0,1,1-12-12A12,12,0,0,1,140,132Zm44,0a12,12,0,1,1-12-12A12,12,0,0,1,184,132ZM96,172a12,12,0,1,1-12-12A12,12,0,0,1,96,172Zm44,0a12,12,0,1,1-12-12A12,12,0,0,1,140,172Zm44,0a12,12,0,1,1-12-12A12,12,0,0,1,184,172Z"/>',
    "category": '<path d="M112,56v48a8,8,0,0,1-8,8H56a8,8,0,0,1-8-8V56a8,8,0,0,1,8-8h48A8,8,0,0,1,112,56Zm88-8H152a8,8,0,0,0-8,8v48a8,8,0,0,0,8,8h48a8,8,0,0,0,8-8V56A8,8,0,0,0,200,48Zm-96,96H56a8,8,0,0,0-8,8v48a8,8,0,0,0,8,8h48a8,8,0,0,0,8-8V152A8,8,0,0,0,104,144Zm96,0H152a8,8,0,0,0-8,8v48a8,8,0,0,0,8,8h48a8,8,0,0,0,8-8V152A8,8,0,0,0,200,144Z" opacity="0.2"/><path d="M200,136H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,200,136Zm0,64H152V152h48v48ZM104,40H56A16,16,0,0,0,40,56v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,104,40Zm0,64H56V56h48v48Zm96-64H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,200,40Zm0,64H152V56h48v48Zm-96,32H56a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,104,136Zm0,64H56V152h48v48Z"/>',
    "check": '<path d="M232,56V200a16,16,0,0,1-16,16H40a16,16,0,0,1-16-16V56A16,16,0,0,1,40,40H216A16,16,0,0,1,232,56Z" opacity="0.2"/><path d="M205.66,85.66l-96,96a8,8,0,0,1-11.32,0l-40-40a8,8,0,0,1,11.32-11.32L104,164.69l90.34-90.35a8,8,0,0,1,11.32,11.32Z"/>',
    "checkroom": '<path d="M247.11,78.77l-19.27,36.81a8.44,8.44,0,0,1-7.5,4.42H192V40l51.78,28.25A7.81,7.81,0,0,1,247.11,78.77Zm-238.22,0,19.27,36.81a8.44,8.44,0,0,0,7.5,4.42H64V40L12.22,68.25A7.81,7.81,0,0,0,8.89,78.77Z" opacity="0.2"/><path d="M247.59,61.22,195.83,33A8,8,0,0,0,192,32H160a8,8,0,0,0-8,8,24,24,0,0,1-48,0,8,8,0,0,0-8-8H64a8,8,0,0,0-3.84,1L8.41,61.22A15.76,15.76,0,0,0,1.82,82.48l19.27,36.81A16.37,16.37,0,0,0,35.67,128H56v80a16,16,0,0,0,16,16H184a16,16,0,0,0,16-16V128h20.34a16.37,16.37,0,0,0,14.58-8.71l19.27-36.81A15.76,15.76,0,0,0,247.59,61.22ZM35.67,112a.62.62,0,0,1-.41-.13L16.09,75.26,56,53.48V112ZM184,208H72V48h16.8a40,40,0,0,0,78.38,0H184Zm36.75-96.14a.55.55,0,0,1-.41.14H200V53.48l39.92,21.78Z"/>',
    "chevron-left": '<path d="M160,48V208L80,128Z" opacity="0.2"/><path d="M163.06,40.61a8,8,0,0,0-8.72,1.73l-80,80a8,8,0,0,0,0,11.32l80,80A8,8,0,0,0,168,208V48A8,8,0,0,0,163.06,40.61ZM152,188.69,91.31,128,152,67.31Z"/>',
    "view-list": '<path d="M216,64V192H88V64Z" opacity="0.2"/><path d="M80,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H88A8,8,0,0,1,80,64Zm136,56H88a8,8,0,1,0,0,16H216a8,8,0,0,0,0-16Zm0,64H88a8,8,0,1,0,0,16H216a8,8,0,0,0,0-16ZM44,52A12,12,0,1,0,56,64,12,12,0,0,0,44,52Zm0,64a12,12,0,1,0,12,12A12,12,0,0,0,44,116Zm0,64a12,12,0,1,0,12,12A12,12,0,0,0,44,180Z"/>',
    "chevron-right": '<path d="M176,128,96,208V48Z" opacity="0.2"/><path d="M181.66,122.34l-80-80A8,8,0,0,0,88,48V208a8,8,0,0,0,13.66,5.66l80-80A8,8,0,0,0,181.66,122.34ZM104,188.69V67.31L164.69,128Z"/>',
    "close": '<path d="M216,56V200a16,16,0,0,1-16,16H56a16,16,0,0,1-16-16V56A16,16,0,0,1,56,40H200A16,16,0,0,1,216,56Z" opacity="0.2"/><path d="M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z"/>',
    "code": '<path d="M240,128l-48,40H64L16,128,64,88H192Z" opacity="0.2"/><path d="M69.12,94.15,28.5,128l40.62,33.85a8,8,0,1,1-10.24,12.29l-48-40a8,8,0,0,1,0-12.29l48-40a8,8,0,0,1,10.24,12.3Zm176,27.7-48-40a8,8,0,1,0-10.24,12.3L227.5,128l-40.62,33.85a8,8,0,1,0,10.24,12.29l48-40a8,8,0,0,0,0-12.29ZM162.73,32.48a8,8,0,0,0-10.25,4.79l-64,176a8,8,0,0,0,4.79,10.26A8.14,8.14,0,0,0,96,224a8,8,0,0,0,7.52-5.27l64-176A8,8,0,0,0,162.73,32.48Z"/>',
    "computer": '<path d="M224,64v88H32V64A16,16,0,0,1,48,48H208A16,16,0,0,1,224,64Z" opacity="0.2"/><path d="M208,40H48A24,24,0,0,0,24,64V176a24,24,0,0,0,24,24h72v16H96a8,8,0,0,0,0,16h64a8,8,0,0,0,0-16H136V200h72a24,24,0,0,0,24-24V64A24,24,0,0,0,208,40ZM48,56H208a8,8,0,0,1,8,8v80H40V64A8,8,0,0,1,48,56ZM208,184H48a8,8,0,0,1-8-8V160H216v16A8,8,0,0,1,208,184Z"/>',
    "credit-card": '<path d="M232,96v96a8,8,0,0,1-8,8H32a8,8,0,0,1-8-8V96Z" opacity="0.2"/><path d="M224,48H32A16,16,0,0,0,16,64V192a16,16,0,0,0,16,16H224a16,16,0,0,0,16-16V64A16,16,0,0,0,224,48Zm0,16V88H32V64Zm0,128H32V104H224v88Zm-16-24a8,8,0,0,1-8,8H168a8,8,0,0,1,0-16h32A8,8,0,0,1,208,168Zm-64,0a8,8,0,0,1-8,8H120a8,8,0,0,1,0-16h16A8,8,0,0,1,144,168Z"/>',
    "dark-mode": '<path d="M227.89,147.89A96,96,0,1,1,108.11,28.11,96.09,96.09,0,0,0,227.89,147.89Z" opacity="0.2"/><path d="M233.54,142.23a8,8,0,0,0-8-2,88.08,88.08,0,0,1-109.8-109.8,8,8,0,0,0-10-10,104.84,104.84,0,0,0-52.91,37A104,104,0,0,0,136,224a103.09,103.09,0,0,0,62.52-20.88,104.84,104.84,0,0,0,37-52.91A8,8,0,0,0,233.54,142.23ZM188.9,190.34A88,88,0,0,1,65.66,67.11a89,89,0,0,1,31.4-26A106,106,0,0,0,96,56,104.11,104.11,0,0,0,200,160a106,106,0,0,0,14.92-1.06A89,89,0,0,1,188.9,190.34Z"/>',
    "database": '<path d="M216,80c0,26.51-39.4,48-88,48S40,106.51,40,80s39.4-48,88-48S216,53.49,216,80Z" opacity="0.2"/><path d="M128,24C74.17,24,32,48.6,32,80v96c0,31.4,42.17,56,96,56s96-24.6,96-56V80C224,48.6,181.83,24,128,24Zm80,104c0,9.62-7.88,19.43-21.61,26.92C170.93,163.35,150.19,168,128,168s-42.93-4.65-58.39-13.08C55.88,147.43,48,137.62,48,128V111.36c17.06,15,46.23,24.64,80,24.64s62.94-9.68,80-24.64ZM69.61,53.08C85.07,44.65,105.81,40,128,40s42.93,4.65,58.39,13.08C200.12,60.57,208,70.38,208,80s-7.88,19.43-21.61,26.92C170.93,115.35,150.19,120,128,120s-42.93-4.65-58.39-13.08C55.88,99.43,48,89.62,48,80S55.88,60.57,69.61,53.08ZM186.39,202.92C170.93,211.35,150.19,216,128,216s-42.93-4.65-58.39-13.08C55.88,195.43,48,185.62,48,176V159.36c17.06,15,46.23,24.64,80,24.64s62.94-9.68,80-24.64V176C208,185.62,200.12,195.43,186.39,202.92Z"/>',
    "delete": '<path d="M200,56V208a8,8,0,0,1-8,8H64a8,8,0,0,1-8-8V56Z" opacity="0.2"/><path d="M216,48H176V40a24,24,0,0,0-24-24H104A24,24,0,0,0,80,40v8H40a8,8,0,0,0,0,16h8V208a16,16,0,0,0,16,16H192a16,16,0,0,0,16-16V64h8a8,8,0,0,0,0-16ZM96,40a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96Zm96,168H64V64H192ZM112,104v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Zm48,0v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Z"/>',
    "directions-car": '<path d="M184,176h40v24a8,8,0,0,1-8,8H192a8,8,0,0,1-8-8ZM32,200a8,8,0,0,0,8,8H64a8,8,0,0,0,8-8V176H32ZM194.11,44.75A8,8,0,0,0,186.8,40H69.2a8,8,0,0,0-7.31,4.75L32,112H224Z" opacity="0.2"/><path d="M240,104H229.2L201.42,41.5A16,16,0,0,0,186.8,32H69.2a16,16,0,0,0-14.62,9.5L26.8,104H16a8,8,0,0,0,0,16h8v80a16,16,0,0,0,16,16H64a16,16,0,0,0,16-16V184h96v16a16,16,0,0,0,16,16h24a16,16,0,0,0,16-16V120h8a8,8,0,0,0,0-16ZM69.2,48H186.8l24.89,56H44.31ZM64,200H40V184H64Zm128,0V184h24v16Zm24-32H40V120H216ZM56,144a8,8,0,0,1,8-8H80a8,8,0,0,1,0,16H64A8,8,0,0,1,56,144Zm112,0a8,8,0,0,1,8-8h16a8,8,0,0,1,0,16H176A8,8,0,0,1,168,144Z"/>',
    "donut-large": '<path d="M224,128a96,96,0,0,1-96,96V168a40,40,0,0,0,0-80V32A96,96,0,0,1,224,128Z" opacity="0.2"/><path d="M128,24a8,8,0,0,0-8,8V88a8,8,0,0,0,8,8,32,32,0,1,1-27.72,16,8,8,0,0,0-2.93-10.93l-48.5-28A8,8,0,0,0,37.92,76,104,104,0,1,0,128,24ZM48.09,91.1,83,111.26A48.09,48.09,0,0,0,80,128c0,1.53.08,3,.22,4.52L41.28,143A88.16,88.16,0,0,1,48.09,91.1Zm-2.67,67.31,39-10.44A48.1,48.1,0,0,0,120,175.32v40.31A88.2,88.2,0,0,1,45.42,158.41ZM136,215.63V175.32a48,48,0,0,0,0-94.65V40.36a88,88,0,0,1,0,175.27Z"/>',
    "download": '<path d="M216,48V208H40V48A16,16,0,0,1,56,32H200A16,16,0,0,1,216,48Z" opacity="0.2"/><path d="M224,144v64a8,8,0,0,1-8,8H40a8,8,0,0,1-8-8V144a8,8,0,0,1,16,0v56H208V144a8,8,0,0,1,16,0Zm-101.66,5.66a8,8,0,0,0,11.32,0l40-40a8,8,0,0,0-11.32-11.32L136,124.69V32a8,8,0,0,0-16,0v92.69L93.66,98.34a8,8,0,0,0-11.32,11.32Z"/>',
    "edit": '<path d="M221.66,90.34,192,120,136,64l29.66-29.66a8,8,0,0,1,11.31,0L221.66,79A8,8,0,0,1,221.66,90.34Z" opacity="0.2"/><path d="M227.31,73.37,182.63,28.68a16,16,0,0,0-22.63,0L36.69,152A15.86,15.86,0,0,0,32,163.31V208a16,16,0,0,0,16,16H92.69A15.86,15.86,0,0,0,104,219.31L227.31,96a16,16,0,0,0,0-22.63ZM92.69,208H48V163.31l88-88L180.69,120ZM192,108.68,147.31,64l24-24L216,84.68Z"/>',
    "expand-more": '<path d="M208,96l-80,80L48,96Z" opacity="0.2"/><path d="M215.39,92.94A8,8,0,0,0,208,88H48a8,8,0,0,0-5.66,13.66l80,80a8,8,0,0,0,11.32,0l80-80A8,8,0,0,0,215.39,92.94ZM128,164.69,67.31,104H188.69Z"/>',
    "favorite": '<path d="M232,102c0,66-104,122-104,122S24,168,24,102A54,54,0,0,1,78,48c22.59,0,41.94,12.31,50,32,8.06-19.69,27.41-32,50-32A54,54,0,0,1,232,102Z" opacity="0.2"/><path d="M178,40c-20.65,0-38.73,8.88-50,23.89C116.73,48.88,98.65,40,78,40a62.07,62.07,0,0,0-62,62c0,70,103.79,126.66,108.21,129a8,8,0,0,0,7.58,0C136.21,228.66,240,172,240,102A62.07,62.07,0,0,0,178,40ZM128,214.8C109.74,204.16,32,155.69,32,102A46.06,46.06,0,0,1,78,56c19.45,0,35.78,10.36,42.6,27a8,8,0,0,0,14.8,0c6.82-16.67,23.15-27,42.6-27a46.06,46.06,0,0,1,46,46C224,155.61,146.24,204.15,128,214.8Z"/>',
    "hand-heart": '<path d="M16,152H48v56H16a8,8,0,0,1-8-8V160A8,8,0,0,1,16,152ZM192.54,40A39.12,39.12,0,0,0,156,64a39.12,39.12,0,0,0-36.54-24C97.67,40,80,58.31,80,80c0,14.56,7,27.71,16.73,40H140a20,20,0,0,1,0,40h4l37.78-8.68C203.82,135.07,232,109.23,232,80,232,58.31,214.33,40,192.54,40Z" opacity="0.2"/><path d="M230.33,141.06a24.34,24.34,0,0,0-18.61-4.77C230.5,117.33,240,98.48,240,80c0-26.47-21.29-48-47.46-48A47.58,47.58,0,0,0,156,48.75,47.58,47.58,0,0,0,119.46,32C93.29,32,72,53.53,72,80c0,11,3.24,21.69,10.06,33a31.87,31.87,0,0,0-14.75,8.4L44.69,144H16A16,16,0,0,0,0,160v40a16,16,0,0,0,16,16H120a7.93,7.93,0,0,0,1.94-.24l64-16a6.94,6.94,0,0,0,1.19-.4L226,182.82l.44-.2a24.6,24.6,0,0,0,3.93-41.56ZM119.46,48A31.15,31.15,0,0,1,148.6,67a8,8,0,0,0,14.8,0,31.15,31.15,0,0,1,29.14-19C209.59,48,224,62.65,224,80c0,19.51-15.79,41.58-45.66,63.9l-11.09,2.55A28,28,0,0,0,140,112H100.68C92.05,100.36,88,90.12,88,80,88,62.65,102.41,48,119.46,48ZM16,160H40v40H16Zm203.43,8.21-38,16.18L119,200H56V155.31l22.63-22.62A15.86,15.86,0,0,1,89.94,128H140a12,12,0,0,1,0,24H112a8,8,0,0,0,0,16h32a8.32,8.32,0,0,0,1.79-.2l67-15.41.31-.08a8.6,8.6,0,0,1,6.3,15.9Z"/>',
    "fingerprint": '<path d="M224,128a96,96,0,1,1-96-96A96,96,0,0,1,224,128Z" opacity="0.2"/><path d="M184,128a246.64,246.64,0,0,1-18.54,94.24,8,8,0,0,1-7.4,5,8.19,8.19,0,0,1-3-.6,8,8,0,0,1-4.36-10.45A230.67,230.67,0,0,0,168,128a8,8,0,0,1,16,0ZM128,88a40.06,40.06,0,0,1,29.81,13.33,8,8,0,1,0,11.92-10.67A56,56,0,0,0,72,128a136.06,136.06,0,0,1-17,65.85,8,8,0,1,0,14,7.76A152.14,152.14,0,0,0,88,128,40,40,0,0,1,128,88Zm0-64a103.75,103.75,0,0,0-34.67,5.92A8,8,0,0,0,98.67,45,88.05,88.05,0,0,1,216,128a281.31,281.31,0,0,1-6.94,62.23,8,8,0,0,0,6,9.57,7.77,7.77,0,0,0,1.78.2,8,8,0,0,0,7.8-6.23A298.11,298.11,0,0,0,232,128,104.11,104.11,0,0,0,128,24ZM69.31,62.42A8,8,0,1,0,58.64,50.49,104.16,104.16,0,0,0,24,128a87.29,87.29,0,0,1-8,36.66,8,8,0,0,0,14.54,6.68A103.17,103.17,0,0,0,40,128,88.13,88.13,0,0,1,69.31,62.42Zm44.58,138.32a8,8,0,0,0-10.6,3.93c-1.93,4.2-4.05,8.39-6.3,12.44A8,8,0,0,0,100.11,228a7.88,7.88,0,0,0,3.87,1,8,8,0,0,0,7-4.12c2.44-4.41,4.74-9,6.84-13.52A8,8,0,0,0,113.89,200.74ZM128,120a8,8,0,0,0-8,8,185.07,185.07,0,0,1-5.79,46,8,8,0,0,0,5.75,9.74,8.12,8.12,0,0,0,2,.25,8,8,0,0,0,7.74-6,200.68,200.68,0,0,0,6.3-50A8,8,0,0,0,128,120Z"/>',
    "fitness-center": '<path d="M96,64V192a8,8,0,0,1-8,8H64a8,8,0,0,1-8-8V64a8,8,0,0,1,8-8H88A8,8,0,0,1,96,64Zm96-8H168a8,8,0,0,0-8,8V192a8,8,0,0,0,8,8h24a8,8,0,0,0,8-8V64A8,8,0,0,0,192,56Z" opacity="0.2"/><path d="M248,120h-8V88a16,16,0,0,0-16-16H208V64a16,16,0,0,0-16-16H168a16,16,0,0,0-16,16v56H104V64A16,16,0,0,0,88,48H64A16,16,0,0,0,48,64v8H32A16,16,0,0,0,16,88v32H8a8,8,0,0,0,0,16h8v32a16,16,0,0,0,16,16H48v8a16,16,0,0,0,16,16H88a16,16,0,0,0,16-16V136h48v56a16,16,0,0,0,16,16h24a16,16,0,0,0,16-16v-8h16a16,16,0,0,0,16-16V136h8a8,8,0,0,0,0-16ZM32,168V88H48v80Zm56,24H64V64H88V192Zm104,0H168V64h24V175.83c0,.06,0,.11,0,.17s0,.12,0,.17V192Zm32-24H208V88h16Z"/>',
    "flag": '<path d="M224,56V176c-64,55.43-112-55.43-176,0V56C112,.57,160,111.43,224,56Z" opacity="0.2"/><path d="M42.76,50A8,8,0,0,0,40,56V224a8,8,0,0,0,16,0V179.77c26.79-21.16,49.87-9.75,76.45,3.41,16.4,8.11,34.06,16.85,53,16.85,13.93,0,28.54-4.75,43.82-18a8,8,0,0,0,2.76-6V56A8,8,0,0,0,218.76,50c-28,24.23-51.72,12.49-79.21-1.12C111.07,34.76,78.78,18.79,42.76,50ZM216,172.25c-26.79,21.16-49.87,9.74-76.45-3.41-25-12.35-52.81-26.13-83.55-8.4V59.79c26.79-21.16,49.87-9.75,76.45,3.4,25,12.35,52.82,26.13,83.55,8.4Z"/>',
    "help": '<path d="M224,128a96,96,0,1,1-96-96A96,96,0,0,1,224,128Z" opacity="0.2"/><path d="M140,180a12,12,0,1,1-12-12A12,12,0,0,1,140,180ZM128,72c-22.06,0-40,16.15-40,36v4a8,8,0,0,0,16,0v-4c0-11,10.77-20,24-20s24,9,24,20-10.77,20-24,20a8,8,0,0,0-8,8v8a8,8,0,0,0,16,0v-.72c18.24-3.35,32-17.9,32-35.28C168,88.15,150.06,72,128,72Zm104,56A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z"/>',
    "history": '<path d="M216,128a88,88,0,1,1-88-88A88,88,0,0,1,216,128Z" opacity="0.2"/><path d="M136,80v43.47l36.12,21.67a8,8,0,0,1-8.24,13.72l-40-24A8,8,0,0,1,120,128V80a8,8,0,0,1,16,0Zm-8-48A95.44,95.44,0,0,0,60.08,60.15C52.81,67.51,46.35,74.59,40,82V64a8,8,0,0,0-16,0v40a8,8,0,0,0,8,8H72a8,8,0,0,0,0-16H49c7.15-8.42,14.27-16.35,22.39-24.57a80,80,0,1,1,1.66,114.75,8,8,0,1,0-11,11.64A96,96,0,1,0,128,32Z"/>',
    "home": '<path d="M216,120v96H152V152H104v64H40V120a8,8,0,0,1,2.34-5.66l80-80a8,8,0,0,1,11.32,0l80,80A8,8,0,0,1,216,120Z" opacity="0.2"/><path d="M219.31,108.68l-80-80a16,16,0,0,0-22.62,0l-80,80A15.87,15.87,0,0,0,32,120v96a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V160h32v56a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V120A15.87,15.87,0,0,0,219.31,108.68ZM208,208H160V152a8,8,0,0,0-8-8H104a8,8,0,0,0-8,8v56H48V120l80-80,80,80Z"/>',
    "info": '<path d="M224,128a96,96,0,1,1-96-96A96,96,0,0,1,224,128Z" opacity="0.2"/><path d="M144,176a8,8,0,0,1-8,8,16,16,0,0,1-16-16V128a8,8,0,0,1,0-16,16,16,0,0,1,16,16v40A8,8,0,0,1,144,176Zm88-48A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128ZM124,96a12,12,0,1,0-12-12A12,12,0,0,0,124,96Z"/>',
    "key": '<path d="M232,98.36C230.73,136.92,198.67,168,160.09,168a71.68,71.68,0,0,1-26.92-5.17h0L120,176H96v24H72v24H40a8,8,0,0,1-8-8V187.31a8,8,0,0,1,2.34-5.65l58.83-58.83h0A71.68,71.68,0,0,1,88,95.91c0-38.58,31.08-70.64,69.64-71.87A72,72,0,0,1,232,98.36Z" opacity="0.2"/><path d="M216.57,39.43A80,80,0,0,0,83.91,120.78L28.69,176A15.86,15.86,0,0,0,24,187.31V216a16,16,0,0,0,16,16H72a8,8,0,0,0,8-8V208H96a8,8,0,0,0,8-8V184h16a8,8,0,0,0,5.66-2.34l9.56-9.57A79.73,79.73,0,0,0,160,176h.1A80,80,0,0,0,216.57,39.43ZM224,98.1c-1.09,34.09-29.75,61.86-63.89,61.9H160a63.7,63.7,0,0,1-23.65-4.51,8,8,0,0,0-8.84,1.68L116.69,168H96a8,8,0,0,0-8,8v16H72a8,8,0,0,0-8,8v16H40V187.31l58.83-58.82a8,8,0,0,0,1.68-8.84A63.72,63.72,0,0,1,96,95.92c0-34.14,27.81-62.8,61.9-63.89A64,64,0,0,1,224,98.1ZM192,76a12,12,0,1,1-12-12A12,12,0,0,1,192,76Z"/>',
    "keyboard": '<path d="M232,64V192a8,8,0,0,1-8,8H32a8,8,0,0,1-8-8V64a8,8,0,0,1,8-8H224A8,8,0,0,1,232,64Z" opacity="0.2"/><path d="M224,48H32A16,16,0,0,0,16,64V192a16,16,0,0,0,16,16H224a16,16,0,0,0,16-16V64A16,16,0,0,0,224,48Zm0,144H32V64H224V192Zm-16-64a8,8,0,0,1-8,8H56a8,8,0,0,1,0-16H200A8,8,0,0,1,208,128Zm0-32a8,8,0,0,1-8,8H56a8,8,0,0,1,0-16H200A8,8,0,0,1,208,96ZM72,160a8,8,0,0,1-8,8H56a8,8,0,0,1,0-16h8A8,8,0,0,1,72,160Zm96,0a8,8,0,0,1-8,8H96a8,8,0,0,1,0-16h64A8,8,0,0,1,168,160Zm40,0a8,8,0,0,1-8,8h-8a8,8,0,0,1,0-16h8A8,8,0,0,1,208,160Z"/>',
    "light-mode": '<path d="M184,128a56,56,0,1,1-56-56A56,56,0,0,1,184,128Z" opacity="0.2"/><path d="M120,40V16a8,8,0,0,1,16,0V40a8,8,0,0,1-16,0Zm72,88a64,64,0,1,1-64-64A64.07,64.07,0,0,1,192,128Zm-16,0a48,48,0,1,0-48,48A48.05,48.05,0,0,0,176,128ZM58.34,69.66A8,8,0,0,0,69.66,58.34l-16-16A8,8,0,0,0,42.34,53.66Zm0,116.68-16,16a8,8,0,0,0,11.32,11.32l16-16a8,8,0,0,0-11.32-11.32ZM192,72a8,8,0,0,0,5.66-2.34l16-16a8,8,0,0,0-11.32-11.32l-16,16A8,8,0,0,0,192,72Zm5.66,114.34a8,8,0,0,0-11.32,11.32l16,16a8,8,0,0,0,11.32-11.32ZM48,128a8,8,0,0,0-8-8H16a8,8,0,0,0,0,16H40A8,8,0,0,0,48,128Zm80,80a8,8,0,0,0-8,8v24a8,8,0,0,0,16,0V216A8,8,0,0,0,128,208Zm112-88H216a8,8,0,0,0,0,16h24a8,8,0,0,0,0-16Z"/>',
    "local-gas-station": '<path d="M168,56V216H56V56A16,16,0,0,1,72,40h80A16,16,0,0,1,168,56Z" opacity="0.2"/><path d="M241,69.66,221.66,50.34a8,8,0,0,0-11.32,11.32L229.66,81A8,8,0,0,1,232,86.63V168a8,8,0,0,1-16,0V128a24,24,0,0,0-24-24H176V56a24,24,0,0,0-24-24H72A24,24,0,0,0,48,56V208H32a8,8,0,0,0,0,16H192a8,8,0,0,0,0-16H176V120h16a8,8,0,0,1,8,8v40a24,24,0,0,0,48,0V86.63A23.85,23.85,0,0,0,241,69.66ZM64,208V56a8,8,0,0,1,8-8h80a8,8,0,0,1,8,8V208Zm80-96a8,8,0,0,1-8,8H88a8,8,0,0,1,0-16h48A8,8,0,0,1,144,112Z"/>',
    "lock": '<path d="M216,96V208a8,8,0,0,1-8,8H48a8,8,0,0,1-8-8V96a8,8,0,0,1,8-8H208A8,8,0,0,1,216,96Z" opacity="0.2"/><path d="M208,80H176V56a48,48,0,0,0-96,0V80H48A16,16,0,0,0,32,96V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V96A16,16,0,0,0,208,80ZM96,56a32,32,0,0,1,64,0V80H96ZM208,208H48V96H208V208Z"/>',
    "lock-open": '<path d="M216,96V208a8,8,0,0,1-8,8H48a8,8,0,0,1-8-8V96a8,8,0,0,1,8-8H208A8,8,0,0,1,216,96Z" opacity="0.2"/><path d="M208,80H96V56a32,32,0,0,1,32-32c15.37,0,29.2,11,32.16,25.59a8,8,0,0,0,15.68-3.18C171.32,24.15,151.2,8,128,8A48.05,48.05,0,0,0,80,56V80H48A16,16,0,0,0,32,96V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V96A16,16,0,0,0,208,80Zm0,128H48V96H208V208Z"/>',
    "menu": '<path d="M216,64V192H40V64Z" opacity="0.2"/><path d="M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128ZM40,72H216a8,8,0,0,0,0-16H40a8,8,0,0,0,0,16ZM216,184H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Z"/>',
    "more-horiz": '<path d="M240,96v64a16,16,0,0,1-16,16H32a16,16,0,0,1-16-16V96A16,16,0,0,1,32,80H224A16,16,0,0,1,240,96Z" opacity="0.2"/><path d="M140,128a12,12,0,1,1-12-12A12,12,0,0,1,140,128Zm56-12a12,12,0,1,0,12,12A12,12,0,0,0,196,116ZM60,116a12,12,0,1,0,12,12A12,12,0,0,0,60,116Z"/>',
    "notifications": '<path d="M208,192H48a8,8,0,0,1-6.88-12C47.71,168.6,56,139.81,56,104a72,72,0,0,1,144,0c0,35.82,8.3,64.6,14.9,76A8,8,0,0,1,208,192Z" opacity="0.2"/><path d="M221.8,175.94C216.25,166.38,208,139.33,208,104a80,80,0,1,0-160,0c0,35.34-8.26,62.38-13.81,71.94A16,16,0,0,0,48,200H88.81a40,40,0,0,0,78.38,0H208a16,16,0,0,0,13.8-24.06ZM128,216a24,24,0,0,1-22.62-16h45.24A24,24,0,0,1,128,216ZM48,184c7.7-13.24,16-43.92,16-80a64,64,0,1,1,128,0c0,36.05,8.28,66.73,16,80Z"/>',
    "open-in-new": '<path d="M184,80V208a8,8,0,0,1-8,8H48a8,8,0,0,1-8-8V80a8,8,0,0,1,8-8H176A8,8,0,0,1,184,80Z" opacity="0.2"/><path d="M224,104a8,8,0,0,1-16,0V59.32l-66.33,66.34a8,8,0,0,1-11.32-11.32L196.68,48H152a8,8,0,0,1,0-16h64a8,8,0,0,1,8,8Zm-40,24a8,8,0,0,0-8,8v72H48V80h72a8,8,0,0,0,0-16H48A16,16,0,0,0,32,80V208a16,16,0,0,0,16,16H176a16,16,0,0,0,16-16V136A8,8,0,0,0,184,128Z"/>',
    "palette": '<path d="M224,127.17a96.48,96.48,0,0,1-2.39,22.18A24,24,0,0,1,198.21,168H152a24,24,0,0,0-24,24,24,24,0,0,1-32,22.61C58.73,201.44,32,169.81,32,128a96,96,0,0,1,95-96C179.84,31.47,223.55,74.35,224,127.17Z" opacity="0.2"/><path d="M200.77,53.89A103.27,103.27,0,0,0,128,24h-1.07A104,104,0,0,0,24,128c0,43,26.58,79.06,69.36,94.17A32,32,0,0,0,136,192a16,16,0,0,1,16-16h46.21a31.81,31.81,0,0,0,31.2-24.88,104.43,104.43,0,0,0,2.59-24A103.28,103.28,0,0,0,200.77,53.89Zm13,93.71A15.89,15.89,0,0,1,198.21,160H152a32,32,0,0,0-32,32,16,16,0,0,1-21.31,15.07C62.49,194.3,40,164,40,128a88,88,0,0,1,87.09-88h.9a88.35,88.35,0,0,1,88,87.25A88.86,88.86,0,0,1,213.81,147.6ZM140,76a12,12,0,1,1-12-12A12,12,0,0,1,140,76ZM96,100A12,12,0,1,1,84,88,12,12,0,0,1,96,100Zm0,56a12,12,0,1,1-12-12A12,12,0,0,1,96,156Zm88-56a12,12,0,1,1-12-12A12,12,0,0,1,184,100Z"/>',
    "payments": '<path d="M160,128a32,32,0,1,1-32-32A32,32,0,0,1,160,128Zm40-64a48.85,48.85,0,0,0,40,40V64Zm0,128h40V152A48.85,48.85,0,0,0,200,192ZM16,152v40H56A48.85,48.85,0,0,0,16,152Zm0-48A48.85,48.85,0,0,0,56,64H16Z" opacity="0.2"/><path d="M128,88a40,40,0,1,0,40,40A40,40,0,0,0,128,88Zm0,64a24,24,0,1,1,24-24A24,24,0,0,1,128,152ZM240,56H16a8,8,0,0,0-8,8V192a8,8,0,0,0,8,8H240a8,8,0,0,0,8-8V64A8,8,0,0,0,240,56ZM24,72H45.37A40.81,40.81,0,0,1,24,93.37Zm0,112V162.63A40.81,40.81,0,0,1,45.37,184Zm208,0H210.63A40.81,40.81,0,0,1,232,162.63Zm0-38.35A56.78,56.78,0,0,0,193.65,184H62.35A56.78,56.78,0,0,0,24,145.65v-35.3A56.78,56.78,0,0,0,62.35,72h131.3A56.78,56.78,0,0,0,232,110.35Zm0-52.28A40.81,40.81,0,0,1,210.63,72H232Z"/>',
    "pets": '<path d="M232,108a20,20,0,1,1-20-20A20,20,0,0,1,232,108ZM64,108a20,20,0,1,0-20,20A20,20,0,0,0,64,108ZM92,80A20,20,0,1,0,72,60,20,20,0,0,0,92,80Zm72,0a20,20,0,1,0-20-20A20,20,0,0,0,164,80Zm19.24,75.85A43.46,43.46,0,0,1,162.57,130a36,36,0,0,0-69.14,0,43.49,43.49,0,0,1-20.67,25.9,32,32,0,0,0,27.73,57.62,72.49,72.49,0,0,1,55,0,32,32,0,0,0,27.73-57.62Z" opacity="0.2"/><path d="M212,80a28,28,0,1,0,28,28A28,28,0,0,0,212,80Zm0,40a12,12,0,1,1,12-12A12,12,0,0,1,212,120ZM72,108a28,28,0,1,0-28,28A28,28,0,0,0,72,108ZM44,120a12,12,0,1,1,12-12A12,12,0,0,1,44,120ZM92,88A28,28,0,1,0,64,60,28,28,0,0,0,92,88Zm0-40A12,12,0,1,1,80,60,12,12,0,0,1,92,48Zm72,40a28,28,0,1,0-28-28A28,28,0,0,0,164,88Zm0-40a12,12,0,1,1-12,12A12,12,0,0,1,164,48Zm23.12,100.86a35.3,35.3,0,0,1-16.87-21.14,44,44,0,0,0-84.5,0A35.25,35.25,0,0,1,69,148.82,40,40,0,0,0,88,224a39.48,39.48,0,0,0,15.52-3.13,64.09,64.09,0,0,1,48.87,0,40,40,0,0,0,34.73-72ZM168,208a24,24,0,0,1-9.45-1.93,80.14,80.14,0,0,0-61.19,0,24,24,0,0,1-20.71-43.26,51.22,51.22,0,0,0,24.46-30.67,28,28,0,0,1,53.78,0,51.27,51.27,0,0,0,24.53,30.71A24,24,0,0,1,168,208Z"/>',
    "picture-as-pdf": '<path d="M208,88H152V32Z" opacity="0.2"/><path d="M224,152a8,8,0,0,1-8,8H192v16h16a8,8,0,0,1,0,16H192v16a8,8,0,0,1-16,0V152a8,8,0,0,1,8-8h32A8,8,0,0,1,224,152ZM92,172a28,28,0,0,1-28,28H56v8a8,8,0,0,1-16,0V152a8,8,0,0,1,8-8H64A28,28,0,0,1,92,172Zm-16,0a12,12,0,0,0-12-12H56v24h8A12,12,0,0,0,76,172Zm88,8a36,36,0,0,1-36,36H112a8,8,0,0,1-8-8V152a8,8,0,0,1,8-8h16A36,36,0,0,1,164,180Zm-16,0a20,20,0,0,0-20-20h-8v40h8A20,20,0,0,0,148,180ZM40,112V40A16,16,0,0,1,56,24h96a8,8,0,0,1,5.66,2.34l56,56A8,8,0,0,1,216,88v24a8,8,0,0,1-16,0V96H152a8,8,0,0,1-8-8V40H56v72a8,8,0,0,1-16,0ZM160,80h28.69L160,51.31Z"/>',
    "pie-chart": '<path d="M96,37.5v72l-62.4,36A96,96,0,0,1,96,37.5Z" opacity="0.2"/><path d="M100,116.43a8,8,0,0,0,4-6.93v-72A8,8,0,0,0,93.34,30,104.06,104.06,0,0,0,25.73,147a8,8,0,0,0,4.52,5.81,7.86,7.86,0,0,0,3.35.74,8,8,0,0,0,4-1.07ZM88,49.62v55.26L40.12,132.51C40,131,40,129.48,40,128A88.12,88.12,0,0,1,88,49.62ZM128,24a8,8,0,0,0-8,8v91.82L41.19,169.73a8,8,0,0,0-2.87,11A104,104,0,1,0,128,24Zm0,192a88.47,88.47,0,0,1-71.49-36.68l75.52-44a8,8,0,0,0,4-6.92V40.36A88,88,0,0,1,128,216Z"/>',
    "receipt-long": '<path d="M224,56V208l-32-16-32,16-32-16L96,208,64,192,32,208V56a8,8,0,0,1,8-8H216A8,8,0,0,1,224,56Z" opacity="0.2"/><path d="M72,104a8,8,0,0,1,8-8h96a8,8,0,0,1,0,16H80A8,8,0,0,1,72,104Zm8,40h96a8,8,0,0,0,0-16H80a8,8,0,0,0,0,16ZM232,56V208a8,8,0,0,1-11.58,7.15L192,200.94l-28.42,14.21a8,8,0,0,1-7.16,0L128,200.94,99.58,215.15a8,8,0,0,1-7.16,0L64,200.94,35.58,215.15A8,8,0,0,1,24,208V56A16,16,0,0,1,40,40H216A16,16,0,0,1,232,56Zm-16,0H40V195.06l20.42-10.22a8,8,0,0,1,7.16,0L96,199.06l28.42-14.22a8,8,0,0,1,7.16,0L160,199.06l28.42-14.22a8,8,0,0,1,7.16,0L216,195.06Z"/>',
    "redeem": '<path d="M208,128v72a8,8,0,0,1-8,8H56a8,8,0,0,1-8-8V128Z" opacity="0.2"/><path d="M216,72H180.92c.39-.33.79-.65,1.17-1A29.53,29.53,0,0,0,192,49.57,32.62,32.62,0,0,0,158.44,16,29.53,29.53,0,0,0,137,25.91a54.94,54.94,0,0,0-9,14.48,54.94,54.94,0,0,0-9-14.48A29.53,29.53,0,0,0,97.56,16,32.62,32.62,0,0,0,64,49.57,29.53,29.53,0,0,0,73.91,71c.38.33.78.65,1.17,1H40A16,16,0,0,0,24,88v32a16,16,0,0,0,16,16v64a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V136a16,16,0,0,0,16-16V88A16,16,0,0,0,216,72ZM149,36.51a13.69,13.69,0,0,1,10-4.5h.49A16.62,16.62,0,0,1,176,49.08a13.69,13.69,0,0,1-4.5,10c-9.49,8.4-25.24,11.36-35,12.4C137.7,60.89,141,45.5,149,36.51Zm-64.09.36A16.63,16.63,0,0,1,96.59,32h.49a13.69,13.69,0,0,1,10,4.5c8.39,9.48,11.35,25.2,12.39,34.92-9.72-1-25.44-4-34.92-12.39a13.69,13.69,0,0,1-4.5-10A16.6,16.6,0,0,1,84.87,36.87ZM40,88h80v32H40Zm16,48h64v64H56Zm144,64H136V136h64Zm16-80H136V88h80v32Z"/>',
    "remove": '<path d="M216,56V200a16,16,0,0,1-16,16H56a16,16,0,0,1-16-16V56A16,16,0,0,1,56,40H200A16,16,0,0,1,216,56Z" opacity="0.2"/><path d="M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128Z"/>',
    "repeat": '<path d="M224,64v64a64,64,0,0,1-64,64H32V128A64,64,0,0,1,96,64Z" opacity="0.2"/><path d="M24,128A72.08,72.08,0,0,1,96,56H204.69L194.34,45.66a8,8,0,0,1,11.32-11.32l24,24a8,8,0,0,1,0,11.32l-24,24a8,8,0,0,1-11.32-11.32L204.69,72H96a56.06,56.06,0,0,0-56,56,8,8,0,0,1-16,0Zm200-8a8,8,0,0,0-8,8,56.06,56.06,0,0,1-56,56H51.31l10.35-10.34a8,8,0,0,0-11.32-11.32l-24,24a8,8,0,0,0,0,11.32l24,24a8,8,0,0,0,11.32-11.32L51.31,200H160a72.08,72.08,0,0,0,72-72A8,8,0,0,0,224,120Z"/>',
    "restaurant": '<path d="M208,40V168H152S152,64,208,40Z" opacity="0.2"/><path d="M72,88V40a8,8,0,0,1,16,0V88a8,8,0,0,1-16,0ZM216,40V224a8,8,0,0,1-16,0V176H152a8,8,0,0,1-8-8,268.75,268.75,0,0,1,7.22-56.88c9.78-40.49,28.32-67.63,53.63-78.47A8,8,0,0,1,216,40ZM200,53.9c-32.17,24.57-38.47,84.42-39.7,106.1H200ZM119.89,38.69a8,8,0,1,0-15.78,2.63L112,88.63a32,32,0,0,1-64,0l7.88-47.31a8,8,0,1,0-15.78-2.63l-8,48A8.17,8.17,0,0,0,32,88a48.07,48.07,0,0,0,40,47.32V224a8,8,0,0,0,16,0V135.32A48.07,48.07,0,0,0,128,88a8.17,8.17,0,0,0-.11-1.31Z"/>',
    "savings": '<path d="M240,112v32a16,16,0,0,1-16,16h-8l-18.1,50.69a8,8,0,0,1-7.54,5.31H177.64a8,8,0,0,1-7.54-5.31L166.29,200H97.71L93.9,210.69A8,8,0,0,1,86.36,216H73.64a8,8,0,0,1-7.54-5.31L53,174a79.7,79.7,0,0,1-21-54h0a80,80,0,0,1,80-80h32a80,80,0,0,1,73.44,48.22,82.22,82.22,0,0,1,2.9,7.78H224A16,16,0,0,1,240,112Z" opacity="0.2"/><path d="M192,116a12,12,0,1,1-12-12A12,12,0,0,1,192,116ZM152,64H112a8,8,0,0,0,0,16h40a8,8,0,0,0,0-16Zm96,48v32a24,24,0,0,1-24,24h-2.36l-16.21,45.38A16,16,0,0,1,190.36,224H177.64a16,16,0,0,1-15.07-10.62L160.65,208h-57.3l-1.92,5.38A16,16,0,0,1,86.36,224H73.64a16,16,0,0,1-15.07-10.62L46,178.22a87.69,87.69,0,0,1-21.44-48.38A16,16,0,0,0,16,144a8,8,0,0,1-16,0,32,32,0,0,1,24.28-31A88.12,88.12,0,0,1,112,32H216a8,8,0,0,1,0,16H194.61a87.93,87.93,0,0,1,30.17,37c.43,1,.85,2,1.25,3A24,24,0,0,1,248,112Zm-16,0a8,8,0,0,0-8-8h-3.66a8,8,0,0,1-7.64-5.6A71.9,71.9,0,0,0,144,48H112A72,72,0,0,0,58.91,168.64a8,8,0,0,1,1.64,2.71L73.64,208H86.36l3.82-10.69A8,8,0,0,1,97.71,192h68.58a8,8,0,0,1,7.53,5.31L177.64,208h12.72l18.11-50.69A8,8,0,0,1,216,152h8a8,8,0,0,0,8-8Z"/>',
    "school": '<path d="M216,113.07v53.22a8,8,0,0,1-2,5.31c-11.3,12.59-38.9,36.4-86,36.4s-74.68-23.81-86-36.4a8,8,0,0,1-2-5.31V113.07L128,160Z" opacity="0.2"/><path d="M251.76,88.94l-120-64a8,8,0,0,0-7.52,0l-120,64a8,8,0,0,0,0,14.12L32,117.87v48.42a15.91,15.91,0,0,0,4.06,10.65C49.16,191.53,78.51,216,128,216a130,130,0,0,0,48-8.76V240a8,8,0,0,0,16,0V199.51a115.63,115.63,0,0,0,27.94-22.57A15.91,15.91,0,0,0,224,166.29V117.87l27.76-14.81a8,8,0,0,0,0-14.12ZM128,200c-43.27,0-68.72-21.14-80-33.71V126.4l76.24,40.66a8,8,0,0,0,7.52,0L176,143.47v46.34C163.4,195.69,147.52,200,128,200Zm80-33.75a97.83,97.83,0,0,1-16,14.25V134.93l16-8.53ZM188,118.94l-.22-.13-56-29.87a8,8,0,0,0-7.52,14.12L171,128l-43,22.93L25,96,128,41.07,231,96Z"/>',
    "search": '<path d="M192,112a80,80,0,1,1-80-80A80,80,0,0,1,192,112Z" opacity="0.2"/><path d="M229.66,218.34,179.6,168.28a88.21,88.21,0,1,0-11.32,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z"/>',
    "send": '<path d="M223.69,42.18l-58.22,192a8,8,0,0,1-14.92,1.25L108,148,20.58,105.45a8,8,0,0,1,1.25-14.92l192-58.22A8,8,0,0,1,223.69,42.18Z" opacity="0.2"/><path d="M227.32,28.68a16,16,0,0,0-15.66-4.08l-.15,0L19.57,82.84a16,16,0,0,0-2.49,29.8L102,154l41.3,84.87A15.86,15.86,0,0,0,157.74,248q.69,0,1.38-.06a15.88,15.88,0,0,0,14-11.51l58.2-191.94c0-.05,0-.1,0-.15A16,16,0,0,0,227.32,28.68ZM157.83,231.85l-.05.14,0-.07-40.06-82.3,48-48a8,8,0,0,0-11.31-11.31l-48,48L24.08,98.25l-.07,0,.14,0L216,40Z"/>',
    "settings": '<path d="M230.1,108.76,198.25,90.62c-.64-1.16-1.31-2.29-2-3.41l-.12-36A104.61,104.61,0,0,0,162,32L130,49.89c-1.34,0-2.69,0-4,0L94,32A104.58,104.58,0,0,0,59.89,51.25l-.16,36c-.7,1.12-1.37,2.26-2,3.41l-31.84,18.1a99.15,99.15,0,0,0,0,38.46l31.85,18.14c.64,1.16,1.31,2.29,2,3.41l.12,36A104.61,104.61,0,0,0,94,224l32-17.87c1.34,0,2.69,0,4,0L162,224a104.58,104.58,0,0,0,34.08-19.25l.16-36c.7-1.12,1.37-2.26,2-3.41l31.84-18.1A99.15,99.15,0,0,0,230.1,108.76ZM128,168a40,40,0,1,1,40-40A40,40,0,0,1,128,168Z" opacity="0.2"/><path d="M128,80a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Zm109.94-52.79a8,8,0,0,0-3.89-5.4l-29.83-17-.12-33.62a8,8,0,0,0-2.83-6.08,111.91,111.91,0,0,0-36.72-20.67,8,8,0,0,0-6.46.59L128,41.85,97.88,25a8,8,0,0,0-6.47-.6A111.92,111.92,0,0,0,54.73,45.15a8,8,0,0,0-2.83,6.07l-.15,33.65-29.83,17a8,8,0,0,0-3.89,5.4,106.47,106.47,0,0,0,0,41.56,8,8,0,0,0,3.89,5.4l29.83,17,.12,33.63a8,8,0,0,0,2.83,6.08,111.91,111.91,0,0,0,36.72,20.67,8,8,0,0,0,6.46-.59L128,214.15,158.12,231a7.91,7.91,0,0,0,3.9,1,8.09,8.09,0,0,0,2.57-.42,112.1,112.1,0,0,0,36.68-20.73,8,8,0,0,0,2.83-6.07l.15-33.65,29.83-17a8,8,0,0,0,3.89-5.4A106.47,106.47,0,0,0,237.94,107.21Zm-15,34.91-28.57,16.25a8,8,0,0,0-3,3c-.58,1-1.19,2.06-1.81,3.06a7.94,7.94,0,0,0-1.22,4.21l-.15,32.25a95.89,95.89,0,0,1-25.37,14.3L134,199.13a8,8,0,0,0-3.91-1h-.19c-1.21,0-2.43,0-3.64,0a8.1,8.1,0,0,0-4.1,1l-28.84,16.1A96,96,0,0,1,67.88,201l-.11-32.2a8,8,0,0,0-1.22-4.22c-.62-1-1.23-2-1.8-3.06a8.09,8.09,0,0,0-3-3.06l-28.6-16.29a90.49,90.49,0,0,1,0-28.26L61.67,97.63a8,8,0,0,0,3-3c.58-1,1.19-2.06,1.81-3.06a7.94,7.94,0,0,0,1.22-4.21l.15-32.25a95.89,95.89,0,0,1,25.37-14.3L122,56.87a8,8,0,0,0,4.1,1c1.21,0,2.43,0,3.64,0a8,8,0,0,0,4.1-1l28.84-16.1A96,96,0,0,1,188.12,55l.11,32.2a8,8,0,0,0,1.22,4.22c.62,1,1.23,2,1.8,3.06a8.09,8.09,0,0,0,3,3.06l28.6,16.29A90.49,90.49,0,0,1,222.9,142.12Z"/>',
    "shield": '<path d="M216,56v56c0,96-88,120-88,120S40,208,40,112V56a8,8,0,0,1,8-8H208A8,8,0,0,1,216,56Z" opacity="0.2"/><path d="M208,40H48A16,16,0,0,0,32,56v56c0,52.72,25.52,84.67,46.93,102.19,23.06,18.86,46,25.27,47,25.53a8,8,0,0,0,4.2,0c1-.26,23.91-6.67,47-25.53C198.48,196.67,224,164.72,224,112V56A16,16,0,0,0,208,40Zm0,72c0,37.07-13.66,67.16-40.6,89.42A129.3,129.3,0,0,1,128,223.62a128.25,128.25,0,0,1-38.92-21.81C61.82,179.51,48,149.3,48,112l0-56,160,0Z"/>',
    "shopping-bag": '<path d="M224,56V200a8,8,0,0,1-8,8H40a8,8,0,0,1-8-8V56a8,8,0,0,1,8-8H216A8,8,0,0,1,224,56Z" opacity="0.2"/><path d="M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40Zm0,160H40V56H216V200ZM176,88a48,48,0,0,1-96,0,8,8,0,0,1,16,0,32,32,0,0,0,64,0,8,8,0,0,1,16,0Z"/>',
    "shopping-cart": '<path d="M224,64l-12.16,66.86A16,16,0,0,1,196.1,144H70.55L56,64Z" opacity="0.2"/><path d="M230.14,58.87A8,8,0,0,0,224,56H62.68L56.6,22.57A8,8,0,0,0,48.73,16H24a8,8,0,0,0,0,16h18L67.56,172.29a24,24,0,0,0,5.33,11.27,28,28,0,1,0,44.4,8.44h45.42A27.75,27.75,0,0,0,160,204a28,28,0,1,0,28-28H91.17a8,8,0,0,1-7.87-6.57L80.13,152h116a24,24,0,0,0,23.61-19.71l12.16-66.86A8,8,0,0,0,230.14,58.87ZM104,204a12,12,0,1,1-12-12A12,12,0,0,1,104,204Zm96,0a12,12,0,1,1-12-12A12,12,0,0,1,200,204Zm4-74.57A8,8,0,0,1,196.1,136H77.22L65.59,72H214.41Z"/>',
    "spa": '<path d="M128,200c-15.37,0-40.77-.18-70-17.64S19.31,143,16.28,131.82A7.94,7.94,0,0,1,21.74,122a69.59,69.59,0,0,1,30.82-.64h0c-7.63-23.88-4-42.44-1-51.71A8.2,8.2,0,0,1,61,64.18C68.56,65.79,81.28,70,94.6,80.8v0A108.49,108.49,0,0,0,88,119.18C88,178,128,200,128,200Zm106.26-78a69.59,69.59,0,0,0-30.82-.64h0c7.63-23.88,4-42.44,1-51.71A8.2,8.2,0,0,0,195,64.18c-7.52,1.61-20.24,5.8-33.56,16.62v0A108.49,108.49,0,0,1,168,119.18C168,178,128,200,128,200c15.37,0,40.77-.18,70-17.64s38.69-39.34,41.72-50.54A7.94,7.94,0,0,0,234.26,122Z" opacity="0.2"/><path d="M245.83,121.63a15.53,15.53,0,0,0-9.52-7.33,73.51,73.51,0,0,0-22.17-2.22c4-19.85,1-35.55-2.06-44.86a16.15,16.15,0,0,0-18.79-10.88,85.53,85.53,0,0,0-28.55,12.12,94.58,94.58,0,0,0-27.11-33.25,16.05,16.05,0,0,0-19.26,0A94.48,94.48,0,0,0,91.26,68.46,85.53,85.53,0,0,0,62.71,56.34,16.15,16.15,0,0,0,43.92,67.22c-3,9.31-6,25-2.06,44.86a73.51,73.51,0,0,0-22.17,2.22,15.53,15.53,0,0,0-9.52,7.33,16,16,0,0,0-1.6,12.27c3.39,12.57,13.8,36.48,45.33,55.32S113.13,208,128.05,208s42.67,0,74-18.78c31.53-18.84,41.94-42.75,45.33-55.32A16,16,0,0,0,245.83,121.63ZM59.14,72.14a.2.2,0,0,1,.23-.15A70.43,70.43,0,0,1,85.18,83.66,118.65,118.65,0,0,0,80,119.17c0,18.74,3.77,34,9.11,46.28A123.59,123.59,0,0,1,69.57,140C51.55,108.62,55.3,84,59.14,72.14Zm3,103.35C35.47,159.57,26.82,140.05,24,129.7a59.82,59.82,0,0,1,22.5-1.17,129.08,129.08,0,0,0,9.15,19.41,142.28,142.28,0,0,0,34,39.56A114.92,114.92,0,0,1,62.1,175.49ZM128,190.4c-9.33-6.94-32-28.23-32-71.23C96,76.7,118.38,55.24,128,48c9.62,7.26,32,28.72,32,71.19C160,162.17,137.33,183.46,128,190.4ZM170.82,83.66A70.43,70.43,0,0,1,196.63,72a.2.2,0,0,1,.23.15C200.7,84,204.45,108.62,186.43,140a123.32,123.32,0,0,1-19.54,25.48c5.34-12.26,9.11-27.54,9.11-46.28A118.65,118.65,0,0,0,170.82,83.66ZM232,129.72c-2.77,10.25-11.4,29.81-38.09,45.77a114.92,114.92,0,0,1-27.55,12,142.28,142.28,0,0,0,34-39.56,129.08,129.08,0,0,0,9.15-19.41A59.69,59.69,0,0,1,232,129.71Z"/>',
    "subscriptions": '<path d="M208,48H48A16,16,0,0,0,32,64V176a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V64A16,16,0,0,0,208,48ZM112,152V88l48,32Z" opacity="0.2"/><path d="M208,40H48A24,24,0,0,0,24,64V176a24,24,0,0,0,24,24H208a24,24,0,0,0,24-24V64A24,24,0,0,0,208,40Zm8,136a8,8,0,0,1-8,8H48a8,8,0,0,1-8-8V64a8,8,0,0,1,8-8H208a8,8,0,0,1,8,8Zm-48,48a8,8,0,0,1-8,8H96a8,8,0,0,1,0-16h64A8,8,0,0,1,168,224Zm-3.56-110.66-48-32A8,8,0,0,0,104,88v64a8,8,0,0,0,12.44,6.66l48-32a8,8,0,0,0,0-13.32ZM120,137.05V103l25.58,17Z"/>',
    "swap-horiz": '<path d="M208,80v96H48V80Z" opacity="0.2"/><path d="M213.66,181.66l-32,32a8,8,0,0,1-11.32-11.32L188.69,184H48a8,8,0,0,1,0-16H188.69l-18.35-18.34a8,8,0,0,1,11.32-11.32l32,32A8,8,0,0,1,213.66,181.66Zm-139.32-64a8,8,0,0,0,11.32-11.32L67.31,88H208a8,8,0,0,0,0-16H67.31L85.66,53.66A8,8,0,0,0,74.34,42.34l-32,32a8,8,0,0,0,0,11.32Z"/>',
    "sync": '<path d="M216,128a88,88,0,1,1-88-88A88,88,0,0,1,216,128Z" opacity="0.2"/><path d="M224,48V96a8,8,0,0,1-8,8H168a8,8,0,0,1,0-16h28.69L182.06,73.37a79.56,79.56,0,0,0-56.13-23.43h-.45A79.52,79.52,0,0,0,69.59,72.71,8,8,0,0,1,58.41,61.27a96,96,0,0,1,135,.79L208,76.69V48a8,8,0,0,1,16,0ZM186.41,183.29a80,80,0,0,1-112.47-.66L59.31,168H88a8,8,0,0,0,0-16H40a8,8,0,0,0-8,8v48a8,8,0,0,0,16,0V179.31l14.63,14.63A95.43,95.43,0,0,0,130,222.06h.53a95.36,95.36,0,0,0,67.07-27.33,8,8,0,0,0-11.18-11.44Z"/>',
    "table-view": '<path d="M88,104v96H32V104Z" opacity="0.2"/><path d="M224,48H32a8,8,0,0,0-8,8V192a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A8,8,0,0,0,224,48ZM40,112H80v32H40Zm56,0H216v32H96ZM216,64V96H40V64ZM40,160H80v32H40Zm176,32H96V160H216v32Z"/>',
    "theaters": '<path d="M67.71,64.59l47.79,27.6L40.43,112,32.27,82a7.76,7.76,0,0,1,5.58-9.52ZM199.84,37.76a7.9,7.9,0,0,0-9.66-5.49L126.61,49.05,174.4,76.64,208,67.77Z" opacity="0.2"/><path d="M216,104H102.09L210,75.51a8,8,0,0,0,5.68-9.84l-8.16-30a15.93,15.93,0,0,0-19.42-11.13L35.81,64.74a15.75,15.75,0,0,0-9.7,7.4,15.51,15.51,0,0,0-1.55,12L32,111.56c0,.14,0,.29,0,.44v88a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V112A8,8,0,0,0,216,104ZM192.16,40l6,22.07-22.62,6L147.42,51.83Zm-66.69,17.6,28.12,16.24-36.94,9.75L88.53,67.37Zm-79.4,44.62-6-22.08,26.5-7L94.69,89.4ZM208,200H48V120H208v80Z"/>',
    "tune": '<path d="M128,80a24,24,0,1,1-24-24A24,24,0,0,1,128,80Zm40,72a24,24,0,1,0,24,24A24,24,0,0,0,168,152Z" opacity="0.2"/><path d="M40,88H73a32,32,0,0,0,62,0h81a8,8,0,0,0,0-16H135a32,32,0,0,0-62,0H40a8,8,0,0,0,0,16Zm64-24A16,16,0,1,1,88,80,16,16,0,0,1,104,64ZM216,168H199a32,32,0,0,0-62,0H40a8,8,0,0,0,0,16h97a32,32,0,0,0,62,0h17a8,8,0,0,0,0-16Zm-48,24a16,16,0,1,1,16-16A16,16,0,0,1,168,192Z"/>',
    "upload": '<path d="M216,48V208H40V48A16,16,0,0,1,56,32H200A16,16,0,0,1,216,48Z" opacity="0.2"/><path d="M224,144v64a8,8,0,0,1-8,8H40a8,8,0,0,1-8-8V144a8,8,0,0,1,16,0v56H208V144a8,8,0,0,1,16,0ZM93.66,77.66,120,51.31V144a8,8,0,0,0,16,0V51.31l26.34,26.35a8,8,0,0,0,11.32-11.32l-40-40a8,8,0,0,0-11.32,0l-40,40A8,8,0,0,0,93.66,77.66Z"/>',
    "visibility": '<path d="M128,56C48,56,16,128,16,128s32,72,112,72,112-72,112-72S208,56,128,56Zm0,112a40,40,0,1,1,40-40A40,40,0,0,1,128,168Z" opacity="0.2"/><path d="M247.31,124.76c-.35-.79-8.82-19.58-27.65-38.41C194.57,61.26,162.88,48,128,48S61.43,61.26,36.34,86.35C17.51,105.18,9,124,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208s66.57-13.26,91.66-38.34c18.83-18.83,27.3-37.61,27.65-38.4A8,8,0,0,0,247.31,124.76ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.47,133.47,0,0,1,25,128,133.33,133.33,0,0,1,48.07,97.25C70.33,75.19,97.22,64,128,64s57.67,11.19,79.93,33.25A133.46,133.46,0,0,1,231.05,128C223.84,141.46,192.43,192,128,192Zm0-112a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Z"/>',
    "visibility-off": '<path d="M128,56C48,56,16,128,16,128s32,72,112,72,112-72,112-72S208,56,128,56Zm0,112a40,40,0,1,1,40-40A40,40,0,0,1,128,168Z" opacity="0.2"/><path d="M53.92,34.62A8,8,0,1,0,42.08,45.38L61.32,66.55C25,88.84,9.38,123.2,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208a127.11,127.11,0,0,0,52.07-10.83l22,24.21a8,8,0,1,0,11.84-10.76Zm47.33,75.84,41.67,45.85a32,32,0,0,1-41.67-45.85ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.16,133.16,0,0,1,25,128c4.69-8.79,19.66-33.39,47.35-49.38l18,19.75a48,48,0,0,0,63.66,70l14.73,16.2A112,112,0,0,1,128,192Zm6-95.43a8,8,0,0,1,3-15.72,48.16,48.16,0,0,1,38.77,42.64,8,8,0,0,1-7.22,8.71,6.39,6.39,0,0,1-.75,0,8,8,0,0,1-8-7.26A32.09,32.09,0,0,0,134,96.57Zm113.28,34.69c-.42.94-10.55,23.37-33.36,43.8a8,8,0,1,1-10.67-11.92A132.77,132.77,0,0,0,231.05,128a133.15,133.15,0,0,0-23.12-30.77C185.67,75.19,158.78,64,128,64a118.37,118.37,0,0,0-19.36,1.57A8,8,0,1,1,106,49.79,134,134,0,0,1,128,48c34.88,0,66.57,13.26,91.66,38.35,18.83,18.83,27.3,37.62,27.65,38.41A8,8,0,0,1,247.31,131.26Z"/>',
    "warning": '<path d="M215.46,216H40.54C27.92,216,20,202.79,26.13,192.09L113.59,40.22c6.3-11,22.52-11,28.82,0l87.46,151.87C236,202.79,228.08,216,215.46,216Z" opacity="0.2"/><path d="M236.8,188.09,149.35,36.22h0a24.76,24.76,0,0,0-42.7,0L19.2,188.09a23.51,23.51,0,0,0,0,23.72A24.35,24.35,0,0,0,40.55,224h174.9a24.35,24.35,0,0,0,21.33-12.19A23.51,23.51,0,0,0,236.8,188.09ZM222.93,203.8a8.5,8.5,0,0,1-7.48,4.2H40.55a8.5,8.5,0,0,1-7.48-4.2,7.59,7.59,0,0,1,0-7.72L120.52,44.21a8.75,8.75,0,0,1,15,0l87.45,151.87A7.59,7.59,0,0,1,222.93,203.8ZM120,144V104a8,8,0,0,1,16,0v40a8,8,0,0,1-16,0Zm20,36a12,12,0,1,1-12-12A12,12,0,0,1,140,180Z"/>',
    "work": '<path d="M224,118.31V200a8,8,0,0,1-8,8H40a8,8,0,0,1-8-8V118.31h0A191.14,191.14,0,0,0,128,144,191.08,191.08,0,0,0,224,118.31Z" opacity="0.2"/><path d="M104,112a8,8,0,0,1,8-8h32a8,8,0,0,1,0,16H112A8,8,0,0,1,104,112ZM232,72V200a16,16,0,0,1-16,16H40a16,16,0,0,1-16-16V72A16,16,0,0,1,40,56H80V48a24,24,0,0,1,24-24h48a24,24,0,0,1,24,24v8h40A16,16,0,0,1,232,72ZM96,56h64V48a8,8,0,0,0-8-8H104a8,8,0,0,0-8,8ZM40,72v41.62A184.07,184.07,0,0,0,128,136a184,184,0,0,0,88-22.39V72ZM216,200V131.63A200.25,200.25,0,0,1,128,152a200.19,200.19,0,0,1-88-20.36V200H216Z"/>',
    "south-west": '<path d="M224,128a96,96,0,1,1-96-96A96,96,0,0,1,224,128Z" opacity="0.2"/><path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm37.66-85.66a8,8,0,0,1,0,11.32l-32,32a8,8,0,0,1-11.32,0l-32-32a8,8,0,0,1,11.32-11.32L120,148.69V88a8,8,0,0,1,16,0v60.69l18.34-18.35A8,8,0,0,1,165.66,130.34Z"/>',
    "north-east": '<path d="M224,128a96,96,0,1,1-96-96A96,96,0,0,1,224,128Z" opacity="0.2"/><path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm37.66-101.66a8,8,0,0,1-11.32,11.32L136,107.31V168a8,8,0,0,1-16,0V107.31l-18.34,18.35a8,8,0,0,1-11.32-11.32l32-32a8,8,0,0,1,11.32,0Z"/>',
    "track-changes": '<path d="M176,128a48,48,0,1,1-48-48A48,48,0,0,1,176,128Z" opacity="0.2"/><path d="M221.87,83.16A104.1,104.1,0,1,1,195.67,49l22.67-22.68a8,8,0,0,1,11.32,11.32l-96,96a8,8,0,0,1-11.32-11.32l27.72-27.72a40,40,0,1,0,17.87,31.09,8,8,0,1,1,16-.9,56,56,0,1,1-22.38-41.65L184.3,60.39a87.88,87.88,0,1,0,23.13,29.67,8,8,0,0,1,14.44-6.9Z"/>',
    "group": '<path d="M168,144a40,40,0,1,1-40-40A40,40,0,0,1,168,144ZM64,56A32,32,0,1,0,96,88,32,32,0,0,0,64,56Zm128,0a32,32,0,1,0,32,32A32,32,0,0,0,192,56Z" opacity="0.2"/><path d="M244.8,150.4a8,8,0,0,1-11.2-1.6A51.6,51.6,0,0,0,192,128a8,8,0,0,1,0-16,24,24,0,1,0-23.24-30,8,8,0,1,1-15.5-4A40,40,0,1,1,219,117.51a67.94,67.94,0,0,1,27.43,21.68A8,8,0,0,1,244.8,150.4ZM190.92,212a8,8,0,1,1-13.85,8,57,57,0,0,0-98.15,0,8,8,0,1,1-13.84-8,72.06,72.06,0,0,1,33.74-29.92,48,48,0,1,1,58.36,0A72.06,72.06,0,0,1,190.92,212ZM128,176a32,32,0,1,0-32-32A32,32,0,0,0,128,176ZM72,120a8,8,0,0,0-8-8A24,24,0,1,1,87.24,82a8,8,0,1,0,15.5-4A40,40,0,1,0,37,117.51,67.94,67.94,0,0,0,9.6,139.19a8,8,0,1,0,12.8,9.61A51.6,51.6,0,0,1,64,128,8,8,0,0,0,72,120Z"/>',
    "share": '<path d="M208,200a32,32,0,1,1-32-32A32,32,0,0,1,208,200ZM176,88a32,32,0,1,0-32-32A32,32,0,0,0,176,88Z" opacity="0.2"/><path d="M176,160a39.89,39.89,0,0,0-28.62,12.09l-46.1-29.63a39.8,39.8,0,0,0,0-28.92l46.1-29.63a40,40,0,1,0-8.66-13.45l-46.1,29.63a40,40,0,1,0,0,55.82l46.1,29.63A40,40,0,1,0,176,160Zm0-128a24,24,0,1,1-24,24A24,24,0,0,1,176,32ZM64,152a24,24,0,1,1,24-24A24,24,0,0,1,64,152Zm112,72a24,24,0,1,1,24-24A24,24,0,0,1,176,224Z"/>',
    "attach-file": '<path d="M180.75,104.75,204,128l-82.06,81.94a48,48,0,0,1-67.88-67.88L153.37,41.37a32,32,0,0,1,45.26,45.26Z" opacity="0.2"/><path d="M209.66,122.34a8,8,0,0,1,0,11.32l-82.05,82a56,56,0,0,1-79.2-79.21L147.67,35.73a40,40,0,1,1,56.61,56.55L105,193A24,24,0,1,1,71,159L154.3,74.38A8,8,0,1,1,165.7,85.6L82.39,170.31a8,8,0,1,0,11.27,11.36L192.93,81A24,24,0,1,0,159,47L59.76,147.68a40,40,0,1,0,56.53,56.62l82.06-82A8,8,0,0,1,209.66,122.34Z"/>',
    "archive": '<path d="M216,96v96a8,8,0,0,1-8,8H48a8,8,0,0,1-8-8V96Z" opacity="0.2"/><path d="M224,48H32A16,16,0,0,0,16,64V88a16,16,0,0,0,16,16v88a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V104a16,16,0,0,0,16-16V64A16,16,0,0,0,224,48ZM208,192H48V104H208ZM224,88H32V64H224V88ZM96,136a8,8,0,0,1,8-8h48a8,8,0,0,1,0,16H104A8,8,0,0,1,96,136Z"/>',
    "arrow-drop-down": '<path d="M208,96l-80,80L48,96Z" opacity="0.2"/><path d="M215.39,92.94A8,8,0,0,0,208,88H48a8,8,0,0,0-5.66,13.66l80,80a8,8,0,0,0,11.32,0l80-80A8,8,0,0,0,215.39,92.94ZM128,164.69,67.31,104H188.69Z"/>',
    "calculate": '<path d="M176,64v48H80V64Z" opacity="0.2"/><path d="M80,120h96a8,8,0,0,0,8-8V64a8,8,0,0,0-8-8H80a8,8,0,0,0-8,8v48A8,8,0,0,0,80,120Zm8-48h80v32H88ZM200,24H56A16,16,0,0,0,40,40V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V40A16,16,0,0,0,200,24Zm0,192H56V40H200ZM100,148a12,12,0,1,1-12-12A12,12,0,0,1,100,148Zm40,0a12,12,0,1,1-12-12A12,12,0,0,1,140,148Zm40,0a12,12,0,1,1-12-12A12,12,0,0,1,180,148Zm-80,40a12,12,0,1,1-12-12A12,12,0,0,1,100,188Zm40,0a12,12,0,1,1-12-12A12,12,0,0,1,140,188Zm40,0a12,12,0,1,1-12-12A12,12,0,0,1,180,188Z"/>',
    "drag-indicator": '<path d="M208,32V224a16,16,0,0,1-16,16H64a16,16,0,0,1-16-16V32A16,16,0,0,1,64,16H192A16,16,0,0,1,208,32Z" opacity="0.2"/><path d="M104,60A12,12,0,1,1,92,48,12,12,0,0,1,104,60Zm60,12a12,12,0,1,0-12-12A12,12,0,0,0,164,72ZM92,116a12,12,0,1,0,12,12A12,12,0,0,0,92,116Zm72,0a12,12,0,1,0,12,12A12,12,0,0,0,164,116ZM92,184a12,12,0,1,0,12,12A12,12,0,0,0,92,184Zm72,0a12,12,0,1,0,12,12A12,12,0,0,0,164,184Z"/>',
    "request-quote": '<path d="M224,104v88a8,8,0,0,1-8,8H168V104Z" opacity="0.2"/><path d="M28,128a8,8,0,0,1,0-16H56a8,8,0,0,0,0-16H40a24,24,0,0,1,0-48,8,8,0,0,1,16,0h8a8,8,0,0,1,0,16H40a8,8,0,0,0,0,16H56a24,24,0,0,1,0,48,8,8,0,0,1-16,0ZM232,56V192a16,16,0,0,1-16,16H40a16,16,0,0,1-16-16V152a8,8,0,0,1,16,0v40H160V160H80a8,8,0,0,1,0-16h80V112H104a8,8,0,0,1,0-16H216V64H96a8,8,0,0,1,0-16H224A8,8,0,0,1,232,56Zm-56,88h40V112H176Zm40,48V160H176v32Z"/>',
    "science": '<path d="M208,216H48a8,8,0,0,1-6.86-12.12l30.48-50.8h0c13.23-2.48,32-1.41,56.37,10.92,32.25,16.33,54.75,12.91,67.5,7.65h0l19.34,32.23A8,8,0,0,1,208,216Z" opacity="0.2"/><path d="M221.69,199.77,160,96.92V40h8a8,8,0,0,0,0-16H88a8,8,0,0,0,0,16h8V96.92L34.31,199.77A16,16,0,0,0,48,224H208a16,16,0,0,0,13.72-24.23ZM110.86,103.25A7.93,7.93,0,0,0,112,99.14V40h32V99.14a7.93,7.93,0,0,0,1.14,4.11L183.36,167c-12,2.37-29.07,1.37-51.75-10.11-15.91-8.05-31.05-12.32-45.22-12.81ZM48,208l28.54-47.58c14.25-1.73,30.31,1.85,47.82,10.72,19,9.61,35,12.88,48,12.88a69.89,69.89,0,0,0,19.55-2.7L208,208Z"/>',
    "sell": '<path d="M237.66,153,153,237.66a8,8,0,0,1-11.31,0L42.34,138.34A8,8,0,0,1,40,132.69V40h92.69a8,8,0,0,1,5.65,2.34l99.32,99.32A8,8,0,0,1,237.66,153Z" opacity="0.2"/><path d="M243.31,136,144,36.69A15.86,15.86,0,0,0,132.69,32H40a8,8,0,0,0-8,8v92.69A15.86,15.86,0,0,0,36.69,144L136,243.31a16,16,0,0,0,22.63,0l84.68-84.68a16,16,0,0,0,0-22.63Zm-96,96L48,132.69V48h84.69L232,147.31ZM96,84A12,12,0,1,1,84,72,12,12,0,0,1,96,84Z"/>',
    "speed": '<path d="M232,152v24a8,8,0,0,1-8,8H32a8,8,0,0,1-8-8V153.13C24,95.65,70.15,48.2,127.63,48A104,104,0,0,1,232,152Z" opacity="0.2"/><path d="M207.06,72.67A111.24,111.24,0,0,0,128,40h-.4C66.07,40.21,16,91,16,153.13V176a16,16,0,0,0,16,16H224a16,16,0,0,0,16-16V152A111.25,111.25,0,0,0,207.06,72.67ZM224,176H119.71l54.76-75.3a8,8,0,0,0-12.94-9.42L99.92,176H32V153.13c0-3.08.15-6.12.43-9.13H56a8,8,0,0,0,0-16H35.27c10.32-38.86,44-68.24,84.73-71.66V80a8,8,0,0,0,16,0V56.33A96.14,96.14,0,0,1,221,128H200a8,8,0,0,0,0,16h23.67c.21,2.65.33,5.31.33,8Z"/>',
    "sports-esports": '<path d="M216.86,207.57a28,28,0,0,1-24.66-7.77L150.09,152H172a51.94,51.94,0,0,0,51.2-61h0l16.36,84.17A28,28,0,0,1,216.86,207.57Z" opacity="0.2"/><path d="M176,112H152a8,8,0,0,1,0-16h24a8,8,0,0,1,0,16ZM104,96H96V88a8,8,0,0,0-16,0v8H72a8,8,0,0,0,0,16h8v8a8,8,0,0,0,16,0v-8h8a8,8,0,0,0,0-16ZM241.48,200.65a36,36,0,0,1-54.94,4.81c-.12-.12-.24-.24-.35-.37L146.48,160h-37L69.81,205.09l-.35.37A36.08,36.08,0,0,1,44,216,36,36,0,0,1,8.56,173.75a.68.68,0,0,1,0-.14L24.93,89.52A59.88,59.88,0,0,1,83.89,40H172a60.08,60.08,0,0,1,59,49.25c0,.06,0,.12,0,.18l16.37,84.17a.68.68,0,0,1,0,.14A35.74,35.74,0,0,1,241.48,200.65ZM172,144a44,44,0,0,0,0-88H83.89A43.9,43.9,0,0,0,40.68,92.37l0,.13L24.3,176.59A20,20,0,0,0,58,194.3l41.92-47.59a8,8,0,0,1,6-2.71Zm59.7,32.59-8.74-45A60,60,0,0,1,172,160h-4.2L198,194.31a20.09,20.09,0,0,0,17.46,5.39,20,20,0,0,0,16.23-23.11Z"/>',
    "trending-up": '<path d="M232,56v64L168,56Z" opacity="0.2"/><path d="M232,48H168a8,8,0,0,0-5.66,13.66L188.69,88,136,140.69l-34.34-34.35a8,8,0,0,0-11.32,0l-72,72a8,8,0,0,0,11.32,11.32L96,123.31l34.34,34.35a8,8,0,0,0,11.32,0L200,99.31l26.34,26.35A8,8,0,0,0,240,120V56A8,8,0,0,0,232,48Zm-8,52.69L187.31,64H224Z"/>',
    "wifi": '<path d="M238.2,87.69l-104,125.43a8,8,0,0,1-12.3,0L17.8,87.69a7.79,7.79,0,0,1,1.31-11.21,180.75,180.75,0,0,1,217.78,0A7.79,7.79,0,0,1,238.2,87.69Z" opacity="0.2"/><path d="M247.89,80.91a15.93,15.93,0,0,0-6.17-10.81A186.67,186.67,0,0,0,128,32,186.67,186.67,0,0,0,14.28,70.1,15.93,15.93,0,0,0,8.11,80.91,15.65,15.65,0,0,0,11.65,92.8l104,125.43A15.93,15.93,0,0,0,128,224h0a15.93,15.93,0,0,0,12.31-5.77l104-125.43A15.65,15.65,0,0,0,247.89,80.91ZM128,208,24.09,82.74A170.76,170.76,0,0,1,128,48,170.76,170.76,0,0,1,231.91,82.74Z"/>',
    "transfer": '<path d="M216,48V152a8,8,0,0,1-8,8H168v48a8,8,0,0,1-8,8H48a8,8,0,0,1-8-8V104a8,8,0,0,1,8-8H88V48a8,8,0,0,1,8-8H208A8,8,0,0,1,216,48Z" opacity="0.2"/><path d="M224,48V152a16,16,0,0,1-16,16H99.31l10.35,10.34a8,8,0,0,1-11.32,11.32l-24-24a8,8,0,0,1,0-11.32l24-24a8,8,0,0,1,11.32,11.32L99.31,152H208V48H96v8a8,8,0,0,1-16,0V48A16,16,0,0,1,96,32H208A16,16,0,0,1,224,48ZM168,192a8,8,0,0,0-8,8v8H48V104H156.69l-10.35,10.34a8,8,0,0,0,11.32,11.32l24-24a8,8,0,0,0,0-11.32l-24-24a8,8,0,0,0-11.32,11.32L156.69,88H48a16,16,0,0,0-16,16V208a16,16,0,0,0,16,16H160a16,16,0,0,0,16-16v-8A8,8,0,0,0,168,192Z"/>'
  };
  function icon(name, size = 22, cls = "") {
    const d = /(^|\s)duo(\s|$)/.test(cls) ? DUO[name] : null;
    const i = d ?? ICONS[name] ?? ICONS["help"];
    return `<svg class="ic${cls ? " " + cls : ""}" width="${size}" height="${size}" viewBox="0 0 256 256" aria-hidden="true" focusable="false">${i}</svg>`;
  }

  // js/ui.js
  var $ = (s, root = document) => root.querySelector(s);
  var $$ = (s, root = document) => [...root.querySelectorAll(s)];
  var ESC = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  var esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ESC[c]);
  var attr = esc;
  function toast(msg2, ms = 2600, o = {}) {
    const box = $("#toasts");
    if (!box) return;
    const t = document.createElement("div");
    t.className = "toast" + (o.action ? " withAction" : "");
    const txt = document.createElement("span");
    txt.textContent = msg2;
    t.append(txt);
    if (o.action) {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "toastAct";
      b.textContent = o.action;
      b.onclick = () => {
        b.disabled = true;
        t.classList.remove("show");
        setTimeout(() => t.remove(), 300);
        o.onAction?.();
      };
      t.append(b);
    }
    box.append(t);
    requestAnimationFrame(() => t.classList.add("show"));
    setTimeout(() => {
      t.classList.remove("show");
      setTimeout(() => t.remove(), 300);
    }, ms);
  }
  var dlgQueue = [];
  var dlgBusy = false;
  var blocked = () => false;
  var setDialogGuard = (fn) => {
    blocked = fn;
  };
  function runDialog(build) {
    if (blocked()) return Promise.resolve(null);
    return new Promise((resolve) => {
      dlgQueue.push({ build, resolve });
      pump();
    });
  }
  function pump() {
    if (dlgBusy || !dlgQueue.length) return;
    if (blocked()) {
      while (dlgQueue.length) dlgQueue.shift().resolve(null);
      return;
    }
    dlgBusy = true;
    const { build, resolve } = dlgQueue.shift();
    const d = $("#appDialog");
    const o = build();
    d.className = "appDialog" + (o.notice ? " notice" : "") + (o.danger ? " danger" : "");
    d.innerHTML = `<form method="dialog" novalidate>
    <div class="dialogHead"><div><h3 id="appDialogTitle">${esc(o.title)}</h3>${o.message ? `<p class="dlgMsg">${esc(o.message)}</p>` : ""}</div>
      <button type="button" class="icon closeX" data-x aria-label="Fechar">${icon("close", 20)}</button></div>
    ${o.input ? `<label class="field"><span>${esc(o.input.label || "")}</span><input id="appDialogInput" autocomplete="off" maxlength="${o.input.max || 60}" value="${attr(o.input.value || "")}" ${o.input.type ? `type="${o.input.type}" inputmode="${o.input.inputmode || ""}"` : ""}></label>` : ""}
    <div class="appDialogActions">${o.notice ? "" : `<button type="button" class="btn soft" data-cancel>${esc(o.cancel || "Cancelar")}</button>`}
      <button class="btn ${o.danger ? "danger" : "primary"}" data-ok value="ok">${esc(o.ok || "OK")}</button></div></form>`;
    let result2 = null;
    const done = (r) => {
      result2 = r;
      d.close();
    };
    d.querySelector("[data-x]").onclick = () => done(null);
    const c = d.querySelector("[data-cancel]");
    if (c) c.onclick = () => done("cancel");
    d.querySelector("form").onsubmit = (e) => {
      e.preventDefault();
      done(o.input ? d.querySelector("#appDialogInput").value : "ok");
    };
    d.onclose = () => {
      dlgBusy = false;
      resolve(result2);
      setTimeout(pump, 0);
    };
    d.oncancel = (e) => {
      e.preventDefault();
      done(null);
    };
    d.showModal();
    (d.querySelector("#appDialogInput") || d.querySelector("[data-ok]")).focus();
  }
  var notice = (title, message) => runDialog(() => ({ title, message, notice: true, ok: "OK" }));
  var confirmDlg = (title, message, o = {}) => runDialog(() => ({ title, message, ...o }));
  var ask = async (title, message, o = {}) => await confirmDlg(title, message, o) === "ok";
  var promptDlg = (title, message, input2, o = {}) => runDialog(() => ({ title, message, input: input2, ok: o.ok || "Salvar", cancel: o.cancel }));
  var dialogOpen = () => $("#appDialog")?.open || $("#sheet")?.open || $("#picker")?.open;
  function closeDialogs() {
    while (dlgQueue.length) dlgQueue.shift().resolve(null);
    const d = $("#appDialog");
    if (d?.open) d.close();
    closePicker();
    closeSheet();
  }
  var sheetOnClose = null;
  function openSheet(o) {
    const phantom = blocked();
    const d = phantom ? document.createElement("dialog") : $("#sheet");
    if (d.open) {
      sheetOnClose = null;
      d.close();
    }
    d.className = "sheet" + (o.wide ? " wide" : "") + (o.cls ? " " + o.cls : "");
    d.innerHTML = o.raw ? o.body : `<div class="sheetInner"><div class="handle" aria-hidden="true"></div>
    ${o.back ? backLink(o.back.label, { id: "sheetBack" }) : ""}
    <div class="dialogHead"><div><h3 id="sheetTitle">${esc(o.title)}</h3>${o.subtitle ? `<p class="dlgMsg">${esc(o.subtitle)}</p>` : ""}</div>
      <button type="button" class="icon closeX" data-close aria-label="Fechar">${icon("close", 20)}</button></div>
    <div class="sheetBody">${o.body}</div></div>`;
    if (phantom) return d;
    sheetOnClose = o.onClose || null;
    const tryClose = async () => {
      if (!o.canClose || await o.canClose()) closeSheet();
    };
    d.querySelector("[data-close]").onclick = tryClose;
    if (o.back) d.querySelector("#sheetBack").onclick = o.back.onClick;
    d.oncancel = (e) => {
      e.preventDefault();
      if (!$("#picker")?.open) tryClose();
    };
    d.showModal();
    o.onMount?.(d);
    const first = d.querySelector(o.focus || ".sheetBody input:not([type=hidden]):not([type=checkbox]):not([readonly]), .sheetBody select, .sheetBody textarea");
    if (first && (o.focus || window.matchMedia("(min-width: 900px)").matches)) first.focus();
    else d.querySelector("[data-close]").focus();
    return d;
  }
  function closeSheet() {
    const d = $("#sheet");
    if (!d?.open) return;
    const cb = sheetOnClose;
    sheetOnClose = null;
    d.close();
    cb?.();
  }
  var field = (label, inner, o = {}) => `<label class="field${o.cls ? " " + o.cls : ""}"${o.id ? ` id="${o.id}"` : ""}${o.hidden ? " hidden" : ""}><span>${esc(label)}</span>${inner}${o.hint ? `<small class="hint">${esc(o.hint)}</small>` : ""}</label>`;
  var input = (name, value = "", o = {}) => `<input name="${name}" value="${attr(value)}"${o.type ? ` type="${o.type}"` : ""}${o.placeholder ? ` placeholder="${attr(o.placeholder)}"` : ""}${o.max ? ` maxlength="${o.max}"` : ""}${o.inputmode ? ` inputmode="${o.inputmode}"` : ""}${o.required ? " required" : ""} autocomplete="off"${o.extra || ""}>`;
  var moneyInput = (name, value = "", placeholder = "0,00") => input(name, value, { inputmode: "decimal", placeholder, max: 20 });
  var select = (name, options, value) => `<select name="${name}">${options.map(([v, l]) => `<option value="${attr(v)}"${String(v) === String(value) ? " selected" : ""}>${esc(l)}</option>`).join("")}</select>`;
  var check = (name, label, on, o = {}) => `<label class="switchRow"><span><b>${esc(label)}</b>${o.sub ? `<small>${esc(o.sub)}</small>` : ""}</span><input type="checkbox" role="switch" name="${name}"${on ? " checked" : ""}${o.disabled ? " disabled" : ""}></label>`;
  var btn = (label, o = {}) => `<button type="${o.submit ? "submit" : "button"}" class="btn ${o.cls || "soft"}"${o.act ? ` data-act="${o.act}"` : ""}${o.id ? ` id="${o.id}"` : ""}${o.data ? Object.entries(o.data).map(([k, v]) => ` data-${k}="${attr(v)}"`).join("") : ""}${o.label ? ` aria-label="${attr(o.label)}"` : ""}${o.disabled ? " disabled" : ""}>${o.icon ? icon(o.icon, o.iconSize || 20) : ""}${label ? `<span>${esc(label)}</span>` : ""}</button>`;
  var eyebrow = (t) => `<small class="eyebrow">${esc(t)}</small>`;
  var pageTitle = (id, eyebrowText, title, sub) => `<div class="pageTitle"><small class="eyebrow">${esc(eyebrowText)}</small><h2 id="${id}">${esc(title)}</h2>${sub ? `<p>${esc(sub)}</p>` : ""}</div>`;
  var formData = (form) => Object.fromEntries([...new FormData(form).entries()]);
  var why = (text) => `<details class="why"><summary>${icon("help", 16)}<span>Por quê?</span></summary><p>${esc(text)}</p></details>`;
  var backLink = (label, o = {}) => `<button type="button" class="backLink"${o.act ? ` data-act="${o.act}"` : ""}${o.id ? ` id="${o.id}"` : ""}${o.data ? Object.entries(o.data).map(([k, v]) => ` data-${k}="${attr(v)}"`).join("") : ""} aria-label="Voltar para ${attr(label)}">${icon("chevron-left", 20)}<span>${esc(label)}</span></button>`;
  var segmented = (name, options, value, o = {}) => `<div class="segChoice${o.cls ? " " + o.cls : ""}" role="radiogroup" data-seg="${attr(name)}"${o.label ? ` aria-label="${attr(o.label)}"` : ""}>${options.map(([v, l, ic]) => `<button type="button" role="radio" data-v="${attr(v)}" aria-checked="${String(v) === String(value)}" tabindex="${String(v) === String(value) ? 0 : -1}">${ic ? icon(ic, 18) : ""}${esc(l)}</button>`).join("")}</div>`;
  function bindSegmented(root, name, onPick) {
    const box = root.querySelector(`[data-seg="${CSS.escape(name)}"]`);
    if (!box) return;
    const set = (v) => box.querySelectorAll("[role=radio]").forEach((b) => {
      const on = b.dataset.v === v;
      b.setAttribute("aria-checked", on);
      b.tabIndex = on ? 0 : -1;
    });
    box.querySelectorAll("[role=radio]").forEach((b) => {
      b.onclick = () => {
        set(b.dataset.v);
        onPick(b.dataset.v);
      };
      b.onkeydown = (e) => {
        if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key)) return;
        e.preventDefault();
        const all = [...box.querySelectorAll("[role=radio]")], i = all.indexOf(b), n = all[(i + (e.key === "ArrowLeft" || e.key === "ArrowUp" ? all.length - 1 : 1)) % all.length];
        n.focus();
        n.click();
      };
    });
    return set;
  }
  var stepper = (name, label, value, min, max, fmt = (v) => String(v)) => `<div class="stepper" data-step="${attr(name)}" data-min="${min}" data-max="${max}" data-value="${value}">
  <span class="stepLabel" id="st-${attr(name)}">${esc(label)}</span>
  <div class="stepBox" role="group" aria-labelledby="st-${attr(name)}"><button type="button" data-d="-1" aria-label="Diminuir ${attr(label.toLowerCase())}"${value <= min ? " disabled" : ""}>${icon("remove", 22)}</button>
  <output aria-live="polite">${esc(fmt(value))}</output><button type="button" data-d="1" aria-label="Aumentar ${attr(label.toLowerCase())}"${value >= max ? " disabled" : ""}>${icon("add", 22)}</button></div></div>`;
  function bindStepper(root, name, fmt, onChange) {
    const el = root.querySelector(`[data-step="${CSS.escape(name)}"]`);
    if (!el) return;
    const min = +el.dataset.min, max = +el.dataset.max;
    el.querySelectorAll("[data-d]").forEach((b) => b.onclick = () => {
      const v = Math.min(max, Math.max(min, +el.dataset.value + +b.dataset.d));
      el.dataset.value = v;
      el.querySelector("output").textContent = fmt(v);
      el.querySelector('[data-d="-1"]').disabled = v <= min;
      el.querySelector('[data-d="1"]').disabled = v >= max;
      if (b.disabled) el.querySelector(`[data-d="${-b.dataset.d}"]`).focus();
      onChange(v);
    });
  }
  var dangerText = (label, o = {}) => `<button type="button" class="dangerText"${o.act ? ` data-act="${o.act}"` : ""}${o.id ? ` id="${o.id}"` : ""}>${esc(label)}</button>`;
  var toneTile = (ic, tone = "accent", size = 42) => `<span class="toneTile t-${tone}" style="--ts:${size}px" aria-hidden="true">${icon(ic, Math.round(size * 0.5), "duo")}</span>`;
  var selectField = (name, label, options, value, o = {}) => {
    const cur = options.find((x) => String(x[0]) === String(value)) ?? options[0];
    return `<div class="field selectField${o.cls ? " " + o.cls : ""}"${o.id ? ` id="${o.id}"` : ""}${o.hidden ? " hidden" : ""}><span id="sf-${attr(name)}">${esc(label)}</span>
    <input type="hidden" name="${attr(name)}" value="${attr(cur?.[0] ?? "")}">
    <button type="button" class="selectBtn" data-select="${attr(name)}" data-title="${attr(o.title || label)}" data-options="${attr(JSON.stringify(options))}" aria-haspopup="dialog" aria-labelledby="sf-${attr(name)} sv-${attr(name)}"${o.disabled ? " disabled" : ""}>
      <span class="selVal" id="sv-${attr(name)}">${cur?.[2] ? icon(cur[2], 20) : ""}<span>${esc(cur?.[1] ?? "")}</span></span>${icon("expand-more", 20)}</button>${o.hint ? `<small class="hint">${esc(o.hint)}</small>` : ""}</div>`;
  };
  function setSelectOptions(root, name, options, value) {
    const b = root.querySelector(`[data-select="${CSS.escape(name)}"]`);
    if (!b) return;
    b.dataset.options = JSON.stringify(options);
    const v = options.some((x) => String(x[0]) === String(value)) ? value : options[0]?.[0] ?? "";
    setSelectValue(root, name, v, false);
  }
  function setSelectValue(root, name, value, fire = true) {
    const b = root.querySelector(`[data-select="${CSS.escape(name)}"]`), inp = root.querySelector(`input[type=hidden][name="${CSS.escape(name)}"]`);
    if (!b || !inp) return;
    const opt = JSON.parse(b.dataset.options).find((x) => String(x[0]) === String(value));
    inp.value = opt ? opt[0] : "";
    b.querySelector(".selVal").innerHTML = `${opt?.[2] ? icon(opt[2], 20) : ""}<span>${esc(opt?.[1] ?? "")}</span>`;
    if (fire) inp.dispatchEvent(new Event("change", { bubbles: true }));
  }
  if (typeof document !== "undefined") document.addEventListener("click", async (e) => {
    const b = e.target.closest?.("[data-select]");
    if (!b || b.disabled) return;
    e.preventDefault();
    const root = b.closest("form, dialog, section, body") || document;
    const inp = root.querySelector(`input[type=hidden][name="${CSS.escape(b.dataset.select)}"]`);
    const v = await pickOption({ title: b.dataset.title, options: JSON.parse(b.dataset.options).map(([value, label, ic, group]) => ({ value, label, icon: ic, group })), value: inp?.value });
    if (v != null) setSelectValue(root, b.dataset.select, v);
    b.focus();
  });
  var pickerDone = null;
  var CREATE_PREFIX = "\0new:";
  function pickOption(o) {
    if (blocked()) return Promise.resolve(null);
    closePicker();
    const d = $("#picker");
    const withSearch = o.search ?? o.options.length > 7;
    d.innerHTML = `<div class="sheetInner"><div class="handle" aria-hidden="true"></div>
    <div class="dialogHead"><div><h3 id="pickerTitle">${esc(o.title)}</h3></div><button type="button" class="icon closeX" data-close aria-label="Fechar">${icon("close", 20)}</button></div>
    ${withSearch ? `<div class="searchField pickSearch">${icon("search", 20)}<input type="search" id="pickQ" placeholder="Buscar" aria-label="Buscar ${attr(o.title.toLowerCase())}" autocomplete="off" maxlength="40"></div>` : ""}
    ${o.create ? `<button type="button" class="pickRow pickNew" data-new>${toneTile("add", "accent", 36)}<span class="meta"><b>${esc(o.create.newLabel)}</b>${o.create.newSub ? `<small>${esc(o.create.newSub)}</small>` : ""}</span></button>` : ""}
    <div class="pickList" role="listbox" aria-labelledby="pickerTitle"></div>
    ${o.footer ? `<button type="button" class="btn link pickFoot" data-foot>${o.footer.icon ? icon(o.footer.icon, 18) : ""}<span>${esc(o.footer.label)}</span>${icon("chevron-right", 18)}</button>` : ""}</div>`;
    const listEl = d.querySelector(".pickList");
    const fold3 = (t) => String(t).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
    const draw = (q) => {
      const f2 = fold3(q || "").trim();
      const items = o.options.filter((x) => !f2 || fold3(x.label).includes(f2));
      const newBtn = d.querySelector("[data-new]");
      if (newBtn) newBtn.hidden = !!f2;
      const typed = String(q || "").trim();
      const createRow = o.create && f2 && !o.options.some((x) => fold3(x.label).trim() === f2) ? `<button type="button" class="pickRow pickCreate" data-create="${attr(typed)}">${toneTile("add", "accent", 36)}<span class="meta"><b>${esc(o.create.label(typed))}</b></span></button>` : "";
      let lastGroup = null;
      listEl.innerHTML = createRow + (items.length ? items.map((x) => {
        const head = x.group && x.group !== lastGroup ? `<h4 class="pickGroup">${esc(x.group)}</h4>` : "";
        lastGroup = x.group;
        const on = String(x.value) === String(o.value);
        return `${head}<button type="button" role="option" class="pickRow${on ? " on" : ""}" aria-selected="${on}" data-v="${attr(x.value)}">${x.icon ? toneTile(x.icon, "accent", 36) : ""}<span class="meta"><b>${esc(x.label)}</b>${x.sub ? `<small>${esc(x.sub)}</small>` : ""}</span>${on ? icon("check", 22) : ""}</button>`;
      }).join("") : createRow ? "" : '<p class="muted center">Nada encontrado</p>');
    };
    draw("");
    return new Promise((resolve) => {
      pickerDone = (v) => {
        pickerDone = null;
        d.close();
        resolve(v);
      };
      listEl.onclick = (e) => {
        const c = e.target.closest("[data-create]");
        if (c) {
          pickerDone(CREATE_PREFIX + c.dataset.create);
          return;
        }
        const r = e.target.closest("[data-v]");
        if (r) pickerDone(o.options.find((x) => String(x.value) === r.dataset.v)?.value ?? r.dataset.v);
      };
      d.querySelector("[data-close]").onclick = () => pickerDone(null);
      d.querySelector("[data-foot]")?.addEventListener("click", () => pickerDone(o.footer.value));
      d.oncancel = (e) => {
        e.preventDefault();
        pickerDone?.(null);
      };
      const q = d.querySelector("#pickQ");
      if (q) q.oninput = () => draw(q.value);
      d.querySelector("[data-new]")?.addEventListener("click", () => {
        if (o.create.placeholder) q.placeholder = o.create.placeholder;
        q.focus();
      });
      d.showModal();
      (listEl.querySelector(".pickRow.on") || q || listEl.querySelector(".pickRow"))?.focus();
    });
  }
  function closePicker() {
    if (pickerDone) pickerDone(null);
    else if ($("#picker")?.open) $("#picker").close();
  }

  // js/ctx.js
  var APP_VERSION = "1.9.0";
  var ctx = {
    state: null,
    // dados (AppState do core)
    device: null,
    // configurações deste aparelho (store.js)
    store: null,
    dict: null,
    // dicionário do assistente
    today: todayStr(),
    view: "home",
    cols: 1,
    // colunas do layout (1 celular; 2 ou 3 no computador)
    locked: false,
    problem: false,
    moves: { from: null, to: null, q: "", kind: "", st: "", limit: 300 },
    /** Lançamentos: 'list' ou 'calendar' */
    movesView: "list",
    /** calendário: mês mostrado (ym) e dia escolhido (null = nenhum); preenchidos na primeira abertura */
    cal: { ym: null, day: null },
    /** página aberta dentro de Meu dinheiro e Ajustes (null = a tela principal); vem do endereço (#meu-dinheiro/contas) */
    page: { money: null, prefs: null },
    // preenchidos por app.js
    commit: null,
    replace: null,
    render: null,
    setDevice: null,
    go: null,
    openMoves: null,
    lockNow: null
  };
  var hidden = () => !!ctx.state?.privacy;
  var money = (c) => hidden() ? "R$ ••••" : Money.format(c);
  var CAT_ICONS = [
    ["shopping-cart", "|mercado|supermercado|feira|"],
    ["restaurant", "|alimentacao|comida|restaurante|delivery|lanche|lanches|"],
    ["directions-car", "|transporte|carro|uber|mobilidade|"],
    ["local-gas-station", "|combustivel|gasolina|posto|"],
    ["home", "|moradia|casa|aluguel|contas|"],
    ["favorite", "|saude|farmacia|medico|"],
    ["fitness-center", "|academia|esporte|esportes|"],
    ["sports-esports", "|lazer|jogos|games|"],
    ["theaters", "|diversao|entretenimento|viagem|cinema|"],
    ["subscriptions", "|assinaturas|assinatura|streaming|"],
    ["school", "|educacao|estudos|escola|faculdade|cursos|"],
    ["more-horiz", "|outros|outro|diversos|"],
    ["payments", "|salario|pagamento|pro labore|"],
    ["attach-money", "|extra|extras|renda extra|freela|bonus|"],
    ["trending-up", "|investimentos|investimento|rendimentos|"],
    ["savings", "|poupanca|reserva|"],
    ["pets", "|pets|pet|animais|"],
    ["checkroom", "|vestuario|roupas|roupa|"],
    ["shopping-bag", "|compras|shopping|"],
    ["spa", "|beleza|cuidados pessoais|estetica|"],
    ["receipt-long", "|impostos|taxas|tarifas|impostos e taxas|"],
    ["redeem", "|presentes|doacoes|presente|doacao|13o salario|13 salario|decimo terceiro|"],
    ["account-balance", "|emprestimo|emprestimos|financiamento|financiamentos|banco|dividas|divida|"],
    ["work", "|trabalho|adiantamento quinzenal|adiantamento|comissao|"]
  ];
  function categoryIcon(cat) {
    if (cat === CARD_PAYMENT_CAT) return "credit-card";
    const k = Text.fold(String(cat ?? "").replace(/(\d)\s?[°˚ºª]/g, "$1o")).trim();
    const key = `|${k}|`;
    const f2 = CAT_ICONS.find(([, names]) => names.includes(key));
    if (f2) return f2[0];
    if (/emprestimo|financiamento|divida/.test(k)) return "account-balance";
    if (/cartao|fatura/.test(k)) return "credit-card";
    if (/salario/.test(k)) return k.startsWith("13") ? "redeem" : "payments";
    if (/\bmeta/.test(k)) return "flag";
    return null;
  }
  var catIcon = (cat) => categoryIcon(cat) ?? "more-horiz";

  // js/simulator.js
  var Simulator = {
    /**
     * Base: média dos 3 meses completos antes do mês de hoje, só realizados, só meses com algum valor.
     * { income, expense, left, months } — months = quantos meses entraram (0 = sem histórico).
     */
    base(s, today2) {
      const flows = [1, 2, 3].map((i) => Finance.monthFlow(s, ymOf(today2) - i)).filter((f2) => f2.income > 0 || f2.expense > 0);
      if (!flows.length) return mkBase(0, 0, 0);
      const n = flows.length;
      return mkBase(Math.round(flows.reduce((a, f2) => a + f2.income, 0) / n), Math.round(flows.reduce((a, f2) => a + f2.expense, 0) / n), n);
    },
    mkBase: (income, expense, months = 0) => mkBase(income, expense, months),
    /** guardar perMonth por months meses */
    save(base2, perMonth, months) {
      return { perMonth, months, total: perMonth * months, newLeft: base2.left - perMonth, overLeft: perMonth > base2.left };
    },
    /** meses até juntar (a partir do mês que vem); null se nada a guardar e ainda falta dinheiro. doneYm = mês em que completa */
    buy(price, have, perMonth, today2) {
      const missing = Math.max(0, price - have);
      if (missing === 0) return { missing: 0, months: 0, doneYm: ymOf(today2) };
      if (perMonth <= 0) return null;
      const months = Math.ceil(missing / perMonth);
      return { missing, months, doneYm: ymOf(today2) + months };
    },
    /** renda muda percent% (ex.: −15) */
    income(base2, percent, goalsMonthly) {
      const newIncome = Math.round(base2.income * (1 + percent / 100));
      const diff = newIncome - base2.income;
      return { newIncome, diff, newLeft: base2.left + diff, yearDiff: diff * 12, goalsMonthly };
    },
    /** soma das contribuições mensais das metas não concluídas */
    goalsMonthly: (s) => s.goals.filter((g) => g.saved < g.target).reduce((n, g) => n + (g.monthly || 0), 0),
    /**
     * Parcelamentos com parcelas a pagar: na conta, as pendentes; no cartão, as com data depois de hoje.
     * Ordenados pelo que falta pagar (maior primeiro).
     */
    debts(s, today2) {
      const groups = /* @__PURE__ */ new Map();
      for (const t of s.txs) {
        if (!t.groupId || !(t.parcelTotal > 1) || t.kind !== "expense") continue;
        if (!groups.has(t.groupId)) groups.set(t.groupId, []);
        groups.get(t.groupId).push(t);
      }
      const out = [];
      for (const [groupId, l] of groups) {
        const rest = l.filter((t) => isCard(t) ? t.date > today2 : !t.paid);
        if (!rest.length) continue;
        const first = l.reduce((a, b) => b.parcelN < a.parcelN ? b : a);
        const name = first.desc.replace(/\s*\(?\d+\/\d+\)?\s*$/, "").trim() || first.desc;
        out.push({ groupId, name, parcel: Math.max(...rest.map((t) => t.value)), remaining: rest.length, total: first.parcelTotal, left: rest.reduce((n, t) => n + t.value, 0), card: isCard(first) });
      }
      return out.sort((a, b) => b.left - a.left);
    },
    /** quitar hoje por payNow: o app não conhece os juros, a economia é a diferença entre o que falta e o valor oferecido */
    payoff: (debt, payNow, balance) => ({ payNow, saved: Math.max(0, debt.left - payNow), freedPerMonth: debt.parcel, months: debt.remaining, balanceAfter: balance - payNow }),
    /** "janeiro de 2028" */
    monthYear: (ym) => `${MONTHS[ymMonth(ym) - 1]} de ${ymYear(ym)}`
  };
  function mkBase(income, expense, months) {
    return { income, expense, left: income - expense, months };
  }
  var PeriodCompare = {
    /**
     * mês atual inteiro → mês anterior até o mesmo dia; outro mês inteiro → mês anterior inteiro;
     * período livre → mesmo tamanho logo antes; sem início ou fim → null. { from, to, label }
     */
    of(from, to, today2) {
      const ym = Period.fullMonth(from, to);
      if (ym != null) {
        const prev = ym - 1;
        if (ym === ymOf(today2)) return { from: ymFirst(prev), to: ymDay(prev, Math.min(dom(today2), ymLen(prev))), label: `vs. ${MONTHS_SHORT[ymMonth(prev) - 1]} (mesmos dias)` };
        return { from: ymFirst(prev), to: ymLast(prev), label: `vs. ${MONTHS[ymMonth(prev) - 1]}` };
      }
      if (!from || !to || to < from) return null;
      const days = dayNum(to) - dayNum(from) + 1;
      return { from: addDays(from, -days), to: addDays(from, -1), label: "vs. período anterior" };
    },
    /** "+12% vs. …", "−9% vs. …"; sem valor na referência: "Sem base para comparar" */
    text(cur, prev, c) {
      if (prev <= 0) return "Sem base para comparar";
      const pct3 = Math.round((cur - prev) * 100 / prev);
      return (pct3 > 0 ? "+" : pct3 < 0 ? "−" : "") + Math.abs(pct3) + "% " + c.label;
    }
  };

  // js/editors.js
  var editors_exports = {};
  __export(editors_exports, {
    CARD_PAYMENT_CAT: () => CARD_PAYMENT_CAT,
    SHORTCUTS: () => SHORTCUTS,
    accountEditor: () => accountEditor,
    addChoiceSheet: () => addChoiceSheet,
    billImportSheet: () => billImportSheet,
    cardEditor: () => cardEditor,
    deleteCategory: () => deleteCategory,
    download: () => download,
    exportBackup: () => exportBackup,
    exportCsv: () => exportCsv,
    goalEditor: () => goalEditor,
    goalMoveView: () => goalMoveView,
    limitEditor: () => limitEditor,
    movesFiltersSheet: () => movesFiltersSheet,
    newState: () => newState,
    payInvoiceEditor: () => payInvoiceEditor,
    pdfDialog: () => pdfDialog,
    pickFile: () => pickFile,
    readBackupFile: () => readBackupFile,
    recurringEditor: () => recurringEditor,
    removePin: () => removePin,
    renameCategory: () => renameCategory,
    restoreBackup: () => restoreBackup,
    setPin: () => setPin,
    shortcutsDialog: () => shortcutsDialog,
    transferEditor: () => transferEditor,
    txEditor: () => txEditor,
    whatsNew: () => whatsNew,
    ymOf: () => ymOf
  });

  // js/report.js
  var TOP = 10;
  var MAX_CHART_MONTHS = 24;
  var sum2 = (l) => l.reduce((n, t) => n + t.value, 0);
  var cmp = (a, b) => a < b ? -1 : a > b ? 1 : 0;
  function buildReport(s, from, to, today2, accumulate = false) {
    if (to < from) throw new Error("período inválido");
    void today2;
    const days = dayNum(to) - dayNum(from) + 1;
    const inRange = (t, a, b) => t.date >= a && t.date <= b;
    const period2 = s.txs.filter((t) => inRange(t, from, to));
    const flows = period2.filter(isFlow), done = flows.filter((t) => t.paid);
    const inc = done.filter((t) => t.kind === "income"), exp = done.filter((t) => t.kind === "expense");
    const pending2 = flows.filter((t) => !t.paid);
    const prevTo = addDays(from, -1), prevFrom = addDays(prevTo, 1 - days);
    const prevDone = s.txs.filter((t) => isFlow(t) && t.paid && inRange(t, prevFrom, prevTo));
    let span = 0;
    for (let m3 = ymOf(from); m3 <= ymOf(to); m3++) {
      const a = from > ymFirst(m3) ? from : ymFirst(m3), b = to < ymLast(m3) ? to : ymLast(m3);
      span += (dayNum(b) - dayNum(a) + 1) / ymLen(m3);
    }
    const byCategory = (l, limits) => {
      const total = sum2(l), g = /* @__PURE__ */ new Map();
      for (const t of l) {
        const x = g.get(t.category);
        if (x) x.push(t);
        else g.set(t.category, [t]);
      }
      return [...g].map(([name, list2]) => {
        const value = sum2(list2);
        const monthlyLimit = limits?.has(name) ? limits.get(name) : null;
        const monthlyAverage = Math.round(value / Math.max(span, 1));
        return {
          name,
          value,
          percent: total > 0 ? value * 100 / total : 0,
          count: list2.length,
          monthlyAverage,
          monthlyLimit,
          overLimit: monthlyLimit != null && monthlyAverage > monthlyLimit
        };
      }).filter((r) => r.value > 0).sort((a, b) => b.value - a.value || cmp(a.name, b.name));
    };
    const months = [];
    for (let m3 = ymOf(from); m3 <= ymOf(to); m3++) {
      const l = done.filter((t) => ymOf(t.date) === m3);
      const income2 = sum2(l.filter((t) => t.kind === "income")), expense2 = sum2(l.filter((t) => t.kind === "expense"));
      months.push({
        ym: m3,
        income: income2,
        expense: expense2,
        balance: income2 - expense2,
        accumulated: accumulate ? Finance.balanceAt(s, to < ymLast(m3) ? to : ymLast(m3)) : null
      });
    }
    const income = sum2(inc), expense = sum2(exp);
    return {
      from,
      to,
      days,
      monthSpan: span,
      income,
      expense,
      balance: income - expense,
      savingsRate: income > 0 ? (income - expense) * 100 / income : null,
      dailyAverage: days > 0 ? Math.trunc(expense / days) : 0,
      pendingIncome: sum2(pending2.filter((t) => t.kind === "income")),
      pendingExpense: sum2(pending2.filter((t) => t.kind === "expense")),
      prevFrom,
      prevTo,
      prevIncome: sum2(prevDone.filter((t) => t.kind === "income")),
      prevExpense: sum2(prevDone.filter((t) => t.kind === "expense")),
      expenseByCategory: byCategory(exp, s.limits),
      incomeByCategory: byCategory(inc, null),
      months,
      topExpenses: [...exp].sort((a, b) => b.value - a.value || cmp(a.date, b.date)).slice(0, TOP),
      txs: [...period2].sort((a, b) => cmp(a.date, b.date) || (a.kind !== "income") - (b.kind !== "income") || cmp(a.desc, b.desc)),
      accounts: s.accounts.map((a) => [a.name, Finance.accountBalance(s, a)]),
      goals: s.goals.map((g) => ({
        name: g.name,
        saved: g.saved,
        target: g.target,
        deadline: g.deadline,
        percent: g.target > 0 ? Math.min(100, g.saved * 100 / g.target) : 0
      })),
      carried: accumulate ? Finance.balanceAt(s, addDays(from, -1)) : null,
      accumulated: accumulate ? Finance.balanceAt(s, to) : null
    };
  }
  function one(v) {
    const x = Math.round(v * 10) / 10;
    return x === Math.floor(x) ? String(x) : String(x).replace(".", ",");
  }
  function compact(c) {
    const r = Math.abs(c) / 100;
    const s = Math.round(r) < 1e3 ? "R$ " + Math.round(r) : Math.round(r / 100) < 1e4 ? `R$ ${one(r / 1e3)} mil` : `R$ ${one(r / 1e6)} mi`;
    return c < 0 ? "-" + s : s;
  }
  function niceStep(max, ticks = 4) {
    if (max <= 0) return 1e4;
    const raw = max / ticks, mag = 10 ** Math.floor(Math.log10(raw)), n = raw / mag;
    const f2 = n <= 1 ? 1 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 5 ? 5 : 10;
    return Math.max(Math.round(f2 * mag), 100);
  }
  var reportFileName = (from, to) => `relatorio-finan-plus-${from}-a-${to}.pdf`;
  var PRESETS = [["mes", "Este mês"], ["anterior", "Mês passado"], ["ano", "Este ano"], ["12m", "12 meses"], ["tudo", "Tudo"]];
  function preset(key, today2, first, last) {
    const ym = ymOf(today2), y = ymYear(ym);
    switch (key) {
      case "mes":
        return [ymFirst(ym), ymLast(ym)];
      case "anterior":
        return [ymFirst(ym - 1), ymLast(ym - 1)];
      case "ano":
        return [`${y}-01-01`, `${y}-12-31`];
      case "12m":
        return [ymFirst(ym - 11), ymLast(ym)];
      default: {
        const a = first && first < ymFirst(ym) ? first : ymFirst(ym);
        const b = last && last > today2 ? last : today2;
        return [a, b];
      }
    }
  }

  // js/words.js
  var Words = {
    /** "1 conta", "0 contas", "3 cartões" */
    count: (n, one2, many) => `${n} ${n === 1 ? one2 : many}`,
    /** Troca o símbolo de grau usado como ordinal ("13° Salário") pelo indicador ordinal ("13º Salário"). Só para exibir. */
    ordinal: (text) => String(text).replace(/(\d)\s?[°˚ᵒ]/g, "$1º")
  };

  // js/pdf-metrics.js
  var HELVETICA = [278, 278, 355, 556, 556, 889, 667, 191, 333, 333, 389, 584, 278, 333, 278, 278, 556, 556, 556, 556, 556, 556, 556, 556, 556, 556, 278, 278, 584, 584, 584, 556, 1015, 667, 667, 722, 722, 667, 611, 778, 722, 278, 500, 667, 556, 833, 722, 778, 667, 778, 722, 667, 611, 722, 667, 944, 667, 667, 611, 278, 278, 278, 469, 556, 333, 556, 556, 500, 556, 556, 278, 556, 556, 222, 222, 500, 222, 833, 556, 556, 556, 556, 333, 500, 278, 556, 500, 722, 500, 500, 500, 334, 260, 334, 584, 761, 556, 0, 222, 556, 333, 1e3, 556, 556, 333, 1e3, 667, 333, 1e3, 0, 611, 0, 0, 222, 222, 333, 333, 350, 556, 1e3, 333, 1e3, 500, 333, 944, 0, 500, 667, 278, 333, 556, 556, 556, 556, 260, 556, 333, 737, 370, 556, 584, 333, 737, 333, 400, 584, 333, 333, 333, 556, 537, 278, 333, 333, 365, 556, 834, 834, 834, 611, 667, 667, 667, 667, 667, 667, 1e3, 722, 667, 667, 667, 667, 278, 278, 278, 278, 722, 722, 778, 778, 778, 778, 778, 584, 778, 722, 722, 722, 722, 667, 667, 611, 556, 556, 556, 556, 556, 556, 889, 500, 556, 556, 556, 556, 278, 278, 278, 278, 556, 556, 556, 556, 556, 556, 556, 584, 611, 556, 556, 556, 556, 500, 556, 500];
  var HELVETICA_BOLD = [278, 333, 474, 556, 556, 889, 722, 238, 333, 333, 389, 584, 278, 333, 278, 278, 556, 556, 556, 556, 556, 556, 556, 556, 556, 556, 333, 333, 584, 584, 584, 611, 975, 722, 722, 722, 722, 667, 611, 778, 722, 278, 556, 722, 611, 833, 722, 778, 667, 778, 722, 667, 611, 722, 667, 944, 667, 667, 611, 333, 278, 333, 584, 556, 333, 556, 611, 556, 611, 556, 333, 611, 611, 278, 278, 556, 278, 889, 611, 611, 611, 611, 389, 556, 333, 611, 556, 778, 556, 556, 500, 389, 280, 389, 584, 761, 556, 0, 278, 556, 500, 1e3, 556, 556, 333, 1e3, 667, 333, 1e3, 0, 611, 0, 0, 278, 278, 500, 500, 350, 556, 1e3, 333, 1e3, 556, 333, 944, 0, 500, 667, 278, 333, 556, 556, 556, 556, 280, 556, 333, 737, 370, 556, 584, 333, 737, 333, 400, 584, 333, 333, 333, 611, 556, 278, 333, 333, 365, 556, 834, 834, 834, 611, 722, 722, 722, 722, 722, 722, 1e3, 722, 667, 667, 667, 667, 278, 278, 278, 278, 722, 722, 778, 778, 778, 778, 778, 584, 778, 722, 722, 722, 722, 667, 667, 611, 556, 556, 556, 556, 556, 556, 889, 556, 556, 556, 556, 556, 278, 278, 278, 278, 611, 611, 611, 611, 611, 611, 611, 584, 611, 611, 611, 611, 611, 556, 611, 556];

  // js/pdf.js
  var W2 = 595;
  var H = 842;
  var M = 36;
  var CW = W2 - 2 * M;
  var FOOTER = 28;
  var hex = (n) => [n >> 16 & 255, n >> 8 & 255, n & 255];
  var INK = hex(1581624);
  var MUTED = hex(5989753);
  var ACCENT = hex(3825608);
  var GREEN = hex(1798993);
  var RED = hex(11549263);
  var CARD = hex(15988477);
  var LINE = hex(14541806);
  var TRACK = hex(15133685);
  var WHITE = hex(16777215);
  var ZEBRA = hex(16317182);
  var SERIES = [3825608, 14711343, 1810039, 11549263, 8085961, 2792885, 12884506, 9080729].map(hex);
  var PDF_SERIES = [3825608, 14711343, 1810039, 11549263, 8085961, 2792885, 12884506, 9080729].map((n) => "#" + n.toString(16).toUpperCase().padStart(6, "0"));
  var over = (a, fg, bg) => fg.map((c, i) => Math.round(c * a + bg[i] * (1 - a)));
  var CP1252 = {
    8364: 128,
    8218: 130,
    402: 131,
    8222: 132,
    8230: 133,
    8224: 134,
    8225: 135,
    710: 136,
    8240: 137,
    352: 138,
    8249: 139,
    338: 140,
    381: 142,
    8216: 145,
    8217: 146,
    8220: 147,
    8221: 148,
    8226: 149,
    8211: 150,
    8212: 151,
    732: 152,
    8482: 153,
    353: 154,
    8250: 155,
    339: 156,
    382: 158,
    376: 159,
    8722: 150,
    160: 32
  };
  function winAnsi(s) {
    const out = [];
    for (const ch of String(s).normalize("NFC")) {
      const c = ch.codePointAt(0);
      if (c >= 32 && c < 127) out.push(c);
      else if (c >= 160 && c <= 255) out.push(c);
      else if (CP1252[c]) out.push(CP1252[c]);
      else if (c === 9 || c === 10 || c === 13) out.push(32);
      else out.push(63);
    }
    return out;
  }
  function textWidth(s, size, bold = false) {
    const t = bold ? HELVETICA_BOLD : HELVETICA;
    let w = 0;
    for (const c of winAnsi(s)) w += t[c - 32] || 556;
    return w * size / 1e3;
  }
  var pdfStr = (codes) => "(" + codes.map((c) => c === 40 || c === 41 || c === 92 ? "\\" + String.fromCharCode(c) : c < 32 || c > 126 ? "\\" + c.toString(8).padStart(3, "0") : String.fromCharCode(c)).join("") + ")";
  var n2 = (v) => {
    const r = Math.round(v * 100) / 100;
    return Object.is(r, -0) ? "0" : String(r);
  };
  var rgb = (c, op) => `${n2(c[0] / 255)} ${n2(c[1] / 255)} ${n2(c[2] / 255)} ${op}`;
  var Pen = class {
    constructor(total, r, draw) {
      this.total = total;
      this.r = r;
      this.draw = draw;
      this.pages = 0;
      this.y = 0;
      this.ops = null;
      this.out = [];
      this.size = 10;
      this.bold = false;
    }
    newPage() {
      this.finishPage();
      this.pages++;
      this.ops = [];
      if (this.pages === 1) this.y = 0;
      else {
        this.text(`Finan+ · Relatório financeiro · ${brDate(this.r.from)} a ${brDate(this.r.to)}`, M, M + 4, 8, MUTED);
        this.line(M, M + 12, W2 - M, M + 12);
        this.y = M + 26;
      }
    }
    finishPage() {
      if (this.pages === 0 || !this.ops) return;
      this.text("Gerado no navegador pelo Finan+ · os dados não saem do aparelho", M, H - 18, 7.5, MUTED);
      this.text(`Página ${this.pages} de ${this.total > 0 ? this.total : this.pages}`, W2 - M, H - 18, 7.5, MUTED, { align: "right" });
      this.out.push(this.ops.join("\n"));
      this.ops = null;
    }
    finish() {
      this.finishPage();
    }
    /** garante espaço vertical h; senão, nova página */
    need(h) {
      if (this.pages === 0 || this.y + h > H - M - FOOTER) this.newPage();
    }
    font(size, bold) {
      this.size = size;
      this.bold = bold;
    }
    measure(t) {
      return textWidth(t, this.size, this.bold);
    }
    fit(t, maxW) {
      if (this.measure(t) <= maxW) return t;
      let s = [...t];
      while (s.length > 1 && this.measure(s.join("") + "…") > maxW) s.pop();
      return s.join("") + "…";
    }
    text(t, x, base2, size, color, o = {}) {
      this.font(size, !!o.bold);
      const s = o.maxW > 0 ? this.fit(t, o.maxW) : t;
      if (!this.draw) return;
      const w = this.measure(s), xx = o.align === "right" ? x - w : o.align === "center" ? x - w / 2 : x;
      this.ops.push(`BT ${rgb(color, "rg")} /${o.bold ? "F2" : "F1"} ${n2(size)} Tf ${n2(xx)} ${n2(H - base2)} Td ${pdfStr(winAnsi(s))} Tj ET`);
    }
    rect(x, y0, w, h, color, radius = 0) {
      if (!this.draw || w <= 0 || h <= 0) return;
      const r = Math.min(radius, w / 2, h / 2);
      const X = x, Y = H - y0 - h;
      if (r <= 0) {
        this.ops.push(`${rgb(color, "rg")} ${n2(X)} ${n2(Y)} ${n2(w)} ${n2(h)} re f`);
        return;
      }
      const k = r * 0.5523;
      this.ops.push(`${rgb(color, "rg")} ${n2(X + r)} ${n2(Y)} m ${n2(X + w - r)} ${n2(Y)} l ${n2(X + w - r + k)} ${n2(Y)} ${n2(X + w)} ${n2(Y + r - k)} ${n2(X + w)} ${n2(Y + r)} c ${n2(X + w)} ${n2(Y + h - r)} l ${n2(X + w)} ${n2(Y + h - r + k)} ${n2(X + w - r + k)} ${n2(Y + h)} ${n2(X + w - r)} ${n2(Y + h)} c ${n2(X + r)} ${n2(Y + h)} l ${n2(X + r - k)} ${n2(Y + h)} ${n2(X)} ${n2(Y + h - r + k)} ${n2(X)} ${n2(Y + h - r)} c ${n2(X)} ${n2(Y + r)} l ${n2(X)} ${n2(Y + r - k)} ${n2(X + r - k)} ${n2(Y)} ${n2(X + r)} ${n2(Y)} c f`);
    }
    line(x0, y0, x1, y1, color = LINE, w = 0.7) {
      if (!this.draw) return;
      this.ops.push(`${rgb(color, "RG")} ${n2(w)} w ${n2(x0)} ${n2(H - y0)} m ${n2(x1)} ${n2(H - y1)} l S`);
    }
    /** arco (graus, sentido horário a partir das 3 h, como no Canvas do Android) com traço grosso */
    arc(cx, cy, rad, start, sweep, color, width) {
      if (!this.draw || sweep <= 0) return;
      const segs = Math.ceil(sweep / 90), step = sweep / segs, P = (deg) => {
        const a = deg * Math.PI / 180;
        return [cx + rad * Math.cos(a), cy + rad * Math.sin(a)];
      };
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
      this.ops.push(`${rgb(color, "RG")} ${n2(width)} w 0 J ${parts.join(" ")} S`);
    }
  };
  var money2 = (c) => Money.format(c);
  var pct2 = (v) => String(Math.round(v * 10) / 10).replace(".", ",") + "%";
  var changeText = (v, label) => v == null ? "sem base no período anterior" : (v >= 0 ? "+" : "−") + pct2(Math.abs(v)) + ` vs. ${label}`;
  var chg = (cur, prev) => prev > 0 ? (cur - prev) * 100 / prev : null;
  var cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  function layout(pen, r, s, opt) {
    pen.newPage();
    header(pen, r, opt.now);
    kpis(pen, r);
    section(pen, "Despesas por categoria", "Valores realizados. Média mensal comparada com o limite mensal definido em Meu dinheiro.", 160);
    if (!r.expenseByCategory.length) note(pen, "Sem despesas realizadas no período.");
    else {
      donut(pen, r.expenseByCategory, r.expense);
      categoryTable(pen, r.expenseByCategory, true);
    }
    section(pen, "Evolução mensal", r.months.length > 1 ? "Receitas e despesas realizadas por mês." : "Receitas e despesas realizadas no mês.", r.months.length > 1 ? 200 : 60);
    if (r.months.length > 1) monthChart(pen, r);
    monthTable(pen, r);
    section(pen, "Receitas por categoria", "Valores recebidos no período.");
    if (!r.incomeByCategory.length) note(pen, "Sem receitas recebidas no período.");
    else categoryTable(pen, r.incomeByCategory, false);
    section(pen, "Maiores despesas", `As ${TOP} maiores despesas realizadas do período.`);
    if (!r.topExpenses.length) note(pen, "Sem despesas realizadas no período.");
    else topTable(pen, r.topExpenses);
    section(pen, "Contas e metas", "Saldos e metas na data de hoje (não dependem do período).");
    accountsAndGoals(pen, r);
    if (opt.includeTransactions) {
      section(pen, "Lançamentos do período", `${Words.count(r.txs.length, "lançamento", "lançamentos")}, incluindo pendentes. Pagamentos de fatura aparecem, mas não contam como despesa.`);
      if (!r.txs.length) note(pen, "Nenhum lançamento no período.");
      else txTable(pen, r, s);
    }
    section(pen, "Como ler este relatório", "", 40);
    for (const l of [
      "Receitas e despesas consideram só o que foi pago ou recebido. O que está pendente aparece em “A receber” e “A pagar”.",
      "Compras no cartão contam na data da compra; o pagamento da fatura não é uma despesa nova.",
      `A comparação usa o período anterior com o mesmo número de dias (${brDate(r.prevFrom)} a ${brDate(r.prevTo)}).`,
      "Média mensal = valor da categoria ÷ meses do período (meses incompletos contam pela fração de dias)."
    ]) para(pen, `• ${l}`);
  }
  function header(pen, r, now) {
    pen.rect(0, 0, W2, 112, ACCENT);
    pen.text("FINAN+", M, 40, 10, over(0.8, WHITE, ACCENT), { bold: true });
    pen.text("Relatório financeiro", M, 68, 24, WHITE, { bold: true });
    pen.text(`${brDate(r.from)} a ${brDate(r.to)} · ${Words.count(r.days, "dia", "dias")}`, M, 92, 12, WHITE);
    const d = now || /* @__PURE__ */ new Date();
    const ds = `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
    pen.text(`Gerado em ${brDate(ds)} às ${pad2(d.getHours())}:${pad2(d.getMinutes())}`, W2 - M, 40, 9, over(0.87, WHITE, ACCENT), { align: "right" });
    pen.y = 132;
  }
  function kpis(pen, r) {
    pen.need(150);
    const gap = 10, w3 = (CW - 2 * gap) / 3;
    const big = [
      ["Receitas", r.income, GREEN, changeText(chg(r.income, r.prevIncome), "período anterior")],
      ["Despesas", r.expense, RED, changeText(chg(r.expense, r.prevExpense), "período anterior")],
      ["Saldo do período", r.balance, r.balance < 0 ? RED : ACCENT, r.savingsRate != null ? `${pct2(r.savingsRate)} das receitas` : "sem receitas no período"]
    ];
    big.forEach(([t, v, c, sub], i) => {
      const x = M + i * (w3 + gap);
      pen.rect(x, pen.y, w3, 72, CARD, 12);
      pen.text(t, x + 12, pen.y + 20, 9, MUTED);
      pen.text(money2(v), x + 12, pen.y + 44, 16, c, { bold: true, maxW: w3 - 24 });
      pen.text(sub, x + 12, pen.y + 61, 7.5, MUTED, { maxW: w3 - 24 });
    });
    pen.y += 82;
    if (r.carried != null && r.accumulated != null) {
      pen.need(70);
      const w2 = (CW - gap) / 2;
      [
        ["Saldo anterior (meses anteriores)", r.carried, `Saldo das contas em ${brDate(addDays(r.from, -1))}, com o saldo inicial`],
        ["Saldo acumulado", r.accumulated, `Saldo das contas em ${brDate(r.to)}, somando os meses anteriores`]
      ].forEach(([l, v, sub], i) => {
        const x = M + i * (w2 + gap);
        pen.rect(x, pen.y, w2, 58, CARD, 12);
        pen.text(l, x + 12, pen.y + 18, 9, MUTED, { maxW: w2 - 24 });
        pen.text(money2(v), x + 12, pen.y + 38, 14, v < 0 ? RED : ACCENT, { bold: true, maxW: w2 - 24 });
        pen.text(sub, x + 12, pen.y + 51, 7.5, MUTED, { maxW: w2 - 24 });
      });
      pen.y += 68;
    }
    const w4 = (CW - 3 * gap) / 4;
    [
      ["A receber (pendente)", money2(r.pendingIncome)],
      ["A pagar (pendente)", money2(r.pendingExpense)],
      ["Média diária de gastos", money2(r.dailyAverage)],
      ["Lançamentos", String(r.txs.length)]
    ].forEach(([l, v], i) => {
      const x = M + i * (w4 + gap);
      pen.rect(x, pen.y, w4, 48, CARD, 10);
      pen.text(l, x + 10, pen.y + 17, 8, MUTED, { maxW: w4 - 20 });
      pen.text(v, x + 10, pen.y + 36, 12, INK, { bold: true, maxW: w4 - 20 });
    });
    pen.y += 60;
  }
  function section(pen, title, sub, keep = 60) {
    pen.need(56 + keep);
    pen.y += 12;
    pen.text(title, M, pen.y + 14, 14, INK, { bold: true });
    pen.y += 22;
    if (sub) para(pen, sub);
    pen.y += 2;
  }
  function note(pen, t) {
    pen.need(20);
    pen.text(t, M, pen.y + 12, 9.5, MUTED);
    pen.y += 22;
  }
  function para(pen, t) {
    pen.font(8.5, false);
    let line2 = "";
    const flush = () => {
      pen.need(13);
      pen.text(line2, M, pen.y + 10, 8.5, MUTED);
      pen.y += 13;
    };
    for (const w of t.split(" ")) {
      const cand = line2 ? `${line2} ${w}` : w;
      pen.font(8.5, false);
      if (pen.measure(cand) > CW) {
        flush();
        line2 = w;
      } else line2 = cand;
    }
    if (line2) flush();
    pen.y += 3;
  }
  function donut(pen, rows, total) {
    pen.need(160);
    const rest = rows.slice(7);
    const slices = rows.slice(0, 7).map((x) => [x.name, x.value]);
    if (rest.length) slices.push([`Outras (${rest.length})`, rest.reduce((n, x) => n + x.value, 0)]);
    const d = 130, cx = M + d / 2 + 6, cy = pen.y + d / 2 + 6, rad = d / 2 - 11;
    let start = -90;
    slices.forEach(([, v], i) => {
      const sweep = total > 0 ? 360 * v / total : 0;
      if (sweep > 0) pen.arc(cx, cy, rad, start, Math.max(sweep - 0.8, 0.5), SERIES[i % SERIES.length], 22);
      start += sweep;
    });
    pen.text("Total", cx, cy - 4, 8, MUTED, { align: "center" });
    pen.text(compact(total), cx, cy + 11, 11, INK, { bold: true, align: "center" });
    const lx = M + d + 30;
    let ly = pen.y + 14;
    slices.forEach(([name, v], i) => {
      pen.rect(lx, ly - 8, 9, 9, SERIES[i % SERIES.length], 2);
      pen.text(name, lx + 16, ly, 9.5, INK, { maxW: 200 });
      pen.text(money2(v), W2 - M - 52, ly, 9.5, INK, { bold: true, align: "right" });
      pen.text(pct2(total > 0 ? v * 100 / total : 0), W2 - M, ly, 9, MUTED, { align: "right" });
      ly += 16;
    });
    pen.y += Math.max(d + 16, ly - pen.y + 4);
  }
  function tableHeader(pen, cols3, rightFrom) {
    pen.need(40);
    pen.rect(M, pen.y, CW, 18, CARD, 4);
    let x = M + 6;
    cols3.forEach(([t, w], i) => {
      if (i >= rightFrom) pen.text(t, x + w - 8, pen.y + 12.5, 8, MUTED, { bold: true, align: "right" });
      else pen.text(t, x, pen.y + 12.5, 8, MUTED, { bold: true });
      x += w;
    });
    pen.y += 22;
  }
  var rowBreak = (pen, h, cols3, right) => {
    if (pen.y + h > H - M - FOOTER) {
      pen.newPage();
      tableHeader(pen, cols3, right);
    }
  };
  function categoryTable(pen, rows, withLimit) {
    const cols3 = withLimit ? [["Categoria", 128], ["", 92], ["%", 46], ["Lanç.", 38], ["Média/mês", 74], ["Limite/mês", 70], ["Valor", CW - 448]] : [["Categoria", 150], ["", 150], ["%", 50], ["Lanç.", 50], ["Valor", CW - 400]];
    tableHeader(pen, cols3, 2);
    rows.forEach((row2, i) => {
      rowBreak(pen, 18, cols3, 2);
      const base2 = pen.y + 11, color = SERIES[Math.min(i, 7) % SERIES.length];
      let x = M + 6;
      pen.text(row2.name, x, base2, 9, INK, { maxW: cols3[0][1] - 8 });
      x += cols3[0][1];
      pen.rect(x, pen.y + 5, cols3[1][1] - 10, 6, TRACK, 3);
      pen.rect(x, pen.y + 5, Math.max(2, (cols3[1][1] - 10) * row2.percent / 100), 6, color, 3);
      x += cols3[1][1];
      pen.text(pct2(row2.percent), x + cols3[2][1] - 8, base2, 8.5, MUTED, { align: "right" });
      x += cols3[2][1];
      pen.text(String(row2.count), x + cols3[3][1] - 8, base2, 8.5, MUTED, { align: "right" });
      x += cols3[3][1];
      if (withLimit) {
        pen.text(money2(row2.monthlyAverage), x + cols3[4][1] - 8, base2, 8.5, row2.overLimit ? RED : INK, { align: "right" });
        x += cols3[4][1];
        pen.text(
          row2.monthlyLimit != null ? money2(row2.monthlyLimit) + (row2.overLimit ? " · acima" : "") : "—",
          x + cols3[5][1] - 8,
          base2,
          8,
          row2.overLimit ? RED : MUTED,
          { align: "right", maxW: cols3[5][1] - 6 }
        );
        x += cols3[5][1];
      }
      pen.text(money2(row2.value), x + cols3.at(-1)[1] - 8, base2, 9, INK, { bold: true, align: "right" });
      pen.line(M, pen.y + 17, W2 - M, pen.y + 17);
      pen.y += 18;
    });
    pen.y += 6;
  }
  var monthLabel = (ym) => MONTHS[ymMonth(ym) - 1].slice(0, 3) + "/" + pad2(ymYear(ym) % 100);
  function monthChart(pen, r) {
    const months = r.months.slice(-MAX_CHART_MONTHS), ch = 150;
    pen.need(ch + 40);
    const max = Math.max(...months.map((m3) => Math.max(m3.income, m3.expense)));
    const step = niceStep(max), top = Math.max(step, Math.ceil(max / step) * step);
    const left = M + 52, right = W2 - M, y0 = pen.y + 6, y1 = y0 + ch;
    for (let v = 0; v <= top; v += step) {
      const yy = y1 - ch * v / top;
      pen.line(left, yy, right, yy);
      pen.text(compact(v), left - 6, yy + 3, 7.5, MUTED, { align: "right" });
    }
    const slot = (right - left) / months.length, bw = Math.min(14, slot * 0.32);
    months.forEach((m3, i) => {
      const x = left + i * slot + slot / 2, hi = ch * m3.income / top, he = ch * m3.expense / top;
      if (hi > 0) pen.rect(x - bw - 1, y1 - hi, bw, hi, GREEN, 2);
      if (he > 0) pen.rect(x + 1, y1 - he, bw, he, RED, 2);
      if (months.length <= 12 || i % 2 === 0) pen.text(monthLabel(m3.ym), x, y1 + 12, 7.5, MUTED, { align: "center" });
    });
    pen.y = y1 + 22;
    pen.rect(left, pen.y - 7, 8, 8, GREEN, 2);
    pen.text("Receitas", left + 12, pen.y, 8, MUTED);
    pen.rect(left + 70, pen.y - 7, 8, 8, RED, 2);
    pen.text("Despesas", left + 82, pen.y, 8, MUTED);
    if (r.months.length > months.length) pen.text(`Gráfico com os últimos ${months.length} meses do período; a tabela abaixo traz todos.`, right, pen.y, 7.5, MUTED, { align: "right" });
    pen.y += 14;
  }
  function monthTable(pen, r) {
    const acc = r.months.some((m3) => m3.accumulated != null);
    const cols3 = acc ? [["Mês", 130], ["Receitas", 100], ["Despesas", 100], ["Saldo", 95], ["Acumulado", CW - 425]] : [["Mês", 160], ["Receitas", 120], ["Despesas", 120], ["Saldo", CW - 400]];
    tableHeader(pen, cols3, 1);
    for (const m3 of r.months) {
      rowBreak(pen, 18, cols3, 1);
      const base2 = pen.y + 11;
      let x = M + 6;
      pen.text(cap(brMonthYear(m3.ym)), x, base2, 9, INK);
      x += cols3[0][1];
      pen.text(money2(m3.income), x + cols3[1][1] - 8, base2, 9, GREEN, { align: "right" });
      x += cols3[1][1];
      pen.text(money2(m3.expense), x + cols3[2][1] - 8, base2, 9, RED, { align: "right" });
      x += cols3[2][1];
      pen.text(money2(m3.balance), x + cols3[3][1] - 8, base2, 9, m3.balance < 0 ? RED : INK, { bold: true, align: "right" });
      if (acc && m3.accumulated != null) {
        x += cols3[3][1];
        pen.text(money2(m3.accumulated), x + cols3[4][1] - 8, base2, 9, m3.accumulated < 0 ? RED : ACCENT, { bold: true, align: "right" });
      }
      pen.line(M, pen.y + 17, W2 - M, pen.y + 17);
      pen.y += 18;
    }
    pen.y += 6;
  }
  function topTable(pen, list2) {
    const cols3 = [["Data", 70], ["Descrição", 230], ["Categoria", 120], ["Valor", CW - 420]];
    tableHeader(pen, cols3, 3);
    for (const t of list2) {
      rowBreak(pen, 18, cols3, 3);
      const base2 = pen.y + 11;
      let x = M + 6;
      pen.text(brDate(t.date), x, base2, 8.5, MUTED);
      x += cols3[0][1];
      pen.text(t.desc, x, base2, 9, INK, { maxW: cols3[1][1] - 8 });
      x += cols3[1][1];
      pen.text(t.category, x, base2, 8.5, MUTED, { maxW: cols3[2][1] - 8 });
      x += cols3[2][1];
      pen.text(money2(t.value), x + cols3[3][1] - 8, base2, 9, RED, { bold: true, align: "right" });
      pen.line(M, pen.y + 17, W2 - M, pen.y + 17);
      pen.y += 18;
    }
    pen.y += 6;
  }
  function accountsAndGoals(pen, r) {
    const cols3 = [["Conta", 300], ["Saldo atual", CW - 300]];
    tableHeader(pen, cols3, 1);
    for (const [name, bal] of r.accounts) {
      rowBreak(pen, 18, cols3, 1);
      pen.text(name, M + 6, pen.y + 11, 9, INK, { maxW: 290 });
      pen.text(money2(bal), W2 - M - 8, pen.y + 11, 9, bal < 0 ? RED : INK, { bold: true, align: "right" });
      pen.line(M, pen.y + 17, W2 - M, pen.y + 17);
      pen.y += 18;
    }
    pen.y += 8;
    if (!r.goals.length) {
      note(pen, "Nenhuma meta cadastrada.");
      return;
    }
    for (const g of r.goals) {
      pen.need(34);
      pen.text(g.name, M, pen.y + 11, 9.5, INK, { bold: true, maxW: 260 });
      pen.text(`${money2(g.saved)} de ${money2(g.target)} · ${pct2(g.percent)}` + (g.deadline ? ` · até ${brDate(g.deadline)}` : ""), W2 - M, pen.y + 11, 8.5, MUTED, { align: "right", maxW: 260 });
      pen.rect(M, pen.y + 17, CW, 7, TRACK, 3.5);
      pen.rect(M, pen.y + 17, Math.max(3, CW * g.percent / 100), 7, ACCENT, 3.5);
      pen.y += 32;
    }
  }
  function txTable(pen, r, s) {
    const cols3 = [["Data", 58], ["Descrição", 150], ["Categoria", 90], ["Conta / cartão", 86], ["Situação", 62], ["Valor", CW - 446]];
    tableHeader(pen, cols3, 5);
    r.txs.forEach((t, i) => {
      rowBreak(pen, 17, cols3, 5);
      if (i % 2 === 1) pen.rect(M, pen.y, CW, 17, ZEBRA);
      const base2 = pen.y + 11.5, payment = !isFlow(t);
      let x = M + 6;
      const where = isCard(t) ? "Cartão " + (card(s, t.cardId)?.name ?? "") : account(s, t.accountId)?.name ?? "";
      const status = isGoal(t) ? t.kind === "expense" ? "Meta" : "Da meta" : isTransfer(t) ? "Transf." : isRefund(t) ? "Estorno" : payment ? "Pag. fatura" : isCard(t) ? "Cartão" : t.paid ? t.kind === "income" ? "Recebido" : "Pago" : t.kind === "income" ? "A receber" : "A pagar";
      pen.text(brDate(t.date), x, base2, 8, MUTED);
      x += cols3[0][1];
      pen.text(t.desc, x, base2, 8.5, payment ? MUTED : INK, { maxW: cols3[1][1] - 8 });
      x += cols3[1][1];
      pen.text(t.category, x, base2, 8, MUTED, { maxW: cols3[2][1] - 8 });
      x += cols3[2][1];
      pen.text(where, x, base2, 8, MUTED, { maxW: cols3[3][1] - 8 });
      x += cols3[3][1];
      pen.text(status, x, base2, 8, !t.paid && !payment ? ACCENT : MUTED, { maxW: cols3[4][1] - 6 });
      x += cols3[4][1];
      const color = payment ? MUTED : t.kind === "income" || isRefund(t) ? GREEN : RED;
      pen.text((t.kind === "income" || isRefund(t) ? "+ " : "− ") + money2(Math.abs(t.value)), x + cols3[5][1] - 8, base2, 8.5, color, { bold: !payment, align: "right" });
      pen.y += 17;
    });
    pen.line(M, pen.y, W2 - M, pen.y);
    pen.y += 8;
  }
  var pdfDate = (d) => `D:${d.getFullYear()}${pad2(d.getMonth() + 1)}${pad2(d.getDate())}${pad2(d.getHours())}${pad2(d.getMinutes())}${pad2(d.getSeconds())}`;
  function assemble(pages, info) {
    const objs = [];
    const add = (body) => {
      objs.push(body);
      return objs.length;
    };
    const catalog = add(null), pagesId = add(null);
    const f1 = add("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>");
    const f2 = add("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>");
    const kids = [];
    for (const content of pages) {
      const bytes2 = content.length;
      const c = add(`<< /Length ${bytes2} >>
stream
${content}
endstream`);
      kids.push(add(`<< /Type /Page /Parent ${pagesId} 0 R /MediaBox [0 0 ${W2} ${H}] /Resources << /Font << /F1 ${f1} 0 R /F2 ${f2} 0 R >> >> /Contents ${c} 0 R >>`));
    }
    objs[catalog - 1] = `<< /Type /Catalog /Pages ${pagesId} 0 R >>`;
    objs[pagesId - 1] = `<< /Type /Pages /Kids [${kids.map((k) => `${k} 0 R`).join(" ")}] /Count ${kids.length} >>`;
    const infoId = add(`<< /Title ${pdfStr(winAnsi(info.title))} /Producer ${pdfStr(winAnsi(info.producer))} /Creator (Finan+) /CreationDate (${pdfDate(info.now)}) >>`);
    let out = "%PDF-1.4\n%âãÏÓ\n";
    const offsets = [];
    objs.forEach((body, i) => {
      offsets.push(out.length);
      out += `${i + 1} 0 obj
${body}
endobj
`;
    });
    const xref = out.length;
    out += `xref
0 ${objs.length + 1}
0000000000 65535 f 
` + offsets.map((o) => String(o).padStart(10, "0") + " 00000 n \n").join("");
    out += `trailer
<< /Size ${objs.length + 1} /Root ${catalog} 0 R /Info ${infoId} 0 R >>
startxref
${xref}
%%EOF
`;
    const bytes = new Uint8Array(out.length);
    for (let i = 0; i < out.length; i++) bytes[i] = out.charCodeAt(i) & 255;
    return bytes;
  }
  function renderPdf(r, s, opt = {}) {
    const o = { includeTransactions: opt.includeTransactions !== false, now: opt.now || /* @__PURE__ */ new Date() };
    const count = new Pen(0, r, false);
    layout(count, r, s, o);
    count.finish();
    const pen = new Pen(count.pages, r, true);
    layout(pen, r, s, o);
    pen.finish();
    const bytes = assemble(pen.out, { title: `Relatório financeiro ${brDate(r.from)} a ${brDate(r.to)}`, producer: `Finan+ web ${opt.appVersion || ""}`.trim(), now: o.now });
    return { bytes, pages: pen.pages };
  }

  // js/billpdf.js
  var MAX_PAGES = 12;
  var MAX_BYTES = 25 * 1024 * 1024;
  var loading = null;
  function loadPdfJs() {
    if (globalThis.pdfjsLib) return Promise.resolve(globalThis.pdfjsLib);
    loading ?? (loading = new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = "js/vendor/pdfjs.js";
      s.onload = () => globalThis.pdfjsLib ? resolve(globalThis.pdfjsLib) : reject(new Error("PDF.js não carregou"));
      s.onerror = () => {
        loading = null;
        reject(new Error("Não foi possível carregar o leitor de PDF."));
      };
      document.head.append(s);
    }));
    return loading;
  }
  function linesFromItems(items) {
    const rows = [];
    for (const it of items) {
      if (!it || typeof it.str !== "string" || !it.str.trim()) continue;
      const x = it.transform?.[4] ?? 0, y = it.transform?.[5] ?? 0, h = Math.abs(it.height || it.transform?.[3] || 10);
      let row2 = rows.find((r) => Math.abs(r.y - y) <= Math.max(2, h * 0.4));
      if (!row2) {
        row2 = { y, parts: [] };
        rows.push(row2);
      }
      row2.parts.push({ x, s: it.str });
    }
    rows.sort((a, b) => b.y - a.y);
    return rows.map((r) => r.parts.sort((a, b) => a.x - b.x).map((p) => p.s.trim()).join(" ")).join("\n");
  }
  async function readPdfText(bytes, password = "", lib = null) {
    const data = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
    if (data.length > MAX_BYTES) return { status: "error", message: "O arquivo é grande demais para uma fatura (mais de 25 MB)." };
    if (String.fromCharCode(...data.subarray(0, 5)) !== "%PDF-") return { status: "error", message: "Este arquivo não é um PDF." };
    let pdfjs;
    try {
      pdfjs = lib || await loadPdfJs();
    } catch (e) {
      return { status: "error", message: e.message };
    }
    let doc = null;
    try {
      doc = await pdfjs.getDocument({ data: new Uint8Array(data), password: password || void 0, isEvalSupported: false, disableFontFace: true, useSystemFonts: false, stopAtErrors: false, verbosity: 0 }).promise;
      const parts = [];
      for (let p = 1; p <= Math.min(doc.numPages, MAX_PAGES); p++) {
        const page = await doc.getPage(p);
        const tc = await page.getTextContent();
        parts.push(linesFromItems(tc.items));
        page.cleanup();
      }
      const text = parts.join("\n");
      return text.trim() ? { status: "text", text } : { status: "noText" };
    } catch (e) {
      if (e?.name === "PasswordException") return { status: password ? "wrongPassword" : "needsPassword" };
      return { status: "error", message: "Não foi possível ler este PDF. Ele pode estar danificado." };
    } finally {
      try {
        await doc?.destroy();
      } catch {
      }
    }
  }

  // js/billsheet.js
  var canRemember = () => typeof ctx.store?.setBillPassword === "function" && !!ctx.store.canRememberBillPasswords;
  var note2 = (text, warn) => `<p class="infoBox${warn ? " warn" : ""}">${icon(warn ? "warning" : "check", 18)}<span>${esc(text)}</span></p>`;
  var privacy = () => `<p class="hint billPrivacy">${icon("shield", 16)}<span>Tudo acontece neste aparelho, sem internet. O PDF é lido só na memória e não fica guardado.</span></p>`;
  function billImportSheet(o = {}) {
    const st2 = { cardId: o.cardId && card(ctx.state, o.cardId) ? o.cardId : "", bytes: null, vaultFailed: false };
    chooseStep(st2);
  }
  function chooseStep(st2) {
    const s = ctx.state;
    const body = `<form id="billForm" novalidate>
    ${s.cards.length ? field("É a fatura de um cartão?", select("cardId", [["", "Não (boleto ou conta)"], ...s.cards.map((c) => [c.id, c.name])], st2.cardId)) : ""}
    <div class="sheetActions single">${btn("Escolher PDF", { act: "pick", cls: "primary", icon: "receipt-long" })}</div>
    ${field("Ou cole o código do boleto ou o Pix copia e cola", `<textarea name="code" rows="2" maxlength="600" autocomplete="off" spellcheck="false"></textarea>`)}
    <div class="sheetActions single">${btn("Ler código", { submit: true })}</div>
    ${privacy()}</form>`;
    const d = openSheet({ title: "Ler fatura ou boleto", subtitle: "O valor e o vencimento saem do PDF ou do código. Você confere antes de salvar.", body });
    const f2 = d.querySelector("#billForm");
    if (f2.cardId) f2.cardId.onchange = () => {
      st2.cardId = f2.cardId.value;
      st2.vaultFailed = false;
    };
    d.querySelector('[data-act="pick"]').onclick = async () => {
      const file = await pickFile("application/pdf,.pdf");
      if (!file) return;
      if (file.size > MAX_BYTES) return notice("Não foi possível ler", "O arquivo é grande demais para uma fatura (mais de 25 MB).");
      st2.bytes = new Uint8Array(await file.arrayBuffer());
      st2.vaultFailed = false;
      openPdf(st2, null, false);
    };
    f2.onsubmit = (e) => {
      e.preventDefault();
      const info = billFromCode(f2.code.value, ctx.today);
      if (!info) return notice("Código não reconhecido", "Confira se copiou a linha digitável inteira (47 ou 48 números) ou o Pix copia e cola completo. Um número errado não passa na conferência.");
      resultStep(st2, info);
    };
  }
  function busySheet() {
    openSheet({ title: "Ler fatura ou boleto", body: `<p class="billBusy" role="status"><span class="spinner" aria-hidden="true"></span>Lendo a fatura…</p>` });
  }
  async function openPdf(st2, password, fromVault) {
    busySheet();
    const r = await readPdfText(st2.bytes, password || "");
    if (ctx.locked) return;
    if (r.status === "text") {
      if (st2.cardId && !fromVault && password && canRemember()) {
        try {
          await ctx.store.setBillPassword(st2.cardId, st2.remember ? password : null);
        } catch {
        }
      }
      st2.bytes = null;
      return resultStep(st2, billFromText(r.text, ctx.today));
    }
    if (r.status === "needsPassword") {
      const saved = st2.cardId && !st2.vaultFailed && canRemember() ? await ctx.store.billPassword(st2.cardId).catch(() => null) : null;
      if (saved && password == null) return openPdf(st2, saved, true);
      st2.remember = !!(st2.cardId && saved);
      return passwordStep(st2, null);
    }
    if (r.status === "wrongPassword") {
      if (fromVault) {
        st2.vaultFailed = true;
        st2.remember = true;
        return passwordStep(st2, "A senha lembrada não abriu esta fatura. Digite a senha atual.");
      }
      return passwordStep(st2, "Senha incorreta. Confira e tente de novo.");
    }
    if (r.status === "noText") {
      st2.bytes = null;
      await notice("PDF sem texto", "Esta fatura parece ser uma imagem (escaneada). Digite o valor e o vencimento, ou cole o código do boleto.");
      return resultStep(st2, { amount: null, due: null, payee: null, segment: null, dynamicPix: false });
    }
    st2.bytes = null;
    chooseStep(st2);
    notice("Não foi possível ler", r.message);
  }
  function passwordStep(st2, error) {
    const c = card(ctx.state, st2.cardId);
    const remember = c && canRemember();
    const body = `<form id="pwForm" novalidate>
    <p>Esta fatura tem senha. Digite para abrir.</p>
    ${field("Senha do PDF", input("pw", "", { type: "password", max: 64 }), { hint: "Muitos bancos usam os primeiros dígitos do seu CPF." })}
    <p class="formError" role="alert"${error ? "" : " hidden"}>${esc(error || "")}</p>
    ${remember ? check("remember", `Lembrar a senha para ${c.name}`, !!st2.remember, { sub: "Fica cifrada só neste aparelho e não vai para o backup. Para esquecer, desmarque aqui ou use “Esquecer senha” no cartão." }) : ""}
    <div class="sheetActions">${btn("Voltar", { act: "back" })}${btn("Abrir", { submit: true, cls: "primary" })}</div></form>`;
    const d = openSheet({ title: "Ler fatura ou boleto", body });
    const f2 = d.querySelector("#pwForm");
    setTimeout(() => f2.pw.focus(), 0);
    d.querySelector('[data-act="back"]').onclick = () => {
      st2.bytes = null;
      chooseStep(st2);
    };
    f2.onsubmit = (e) => {
      e.preventDefault();
      const pw = f2.pw.value;
      if (!pw) {
        const p = f2.querySelector(".formError");
        p.textContent = "Digite a senha.";
        p.hidden = false;
        return;
      }
      st2.remember = !!f2.remember?.checked;
      openPdf(st2, pw, false);
    };
  }
  function resultStep(st2, info) {
    const s = ctx.state, c = card(s, st2.cardId), today2 = ctx.today;
    const from = (x, what) => x ? `<small class="hint billFrom">${what} do ${esc(SOURCE_LABEL[x.source])}: “${esc(x.excerpt)}”</small>` : "";
    const same = info.amount && info.due && info.amount.source === info.due.source && info.amount.excerpt === info.due.excerpt;
    const desc = c ? `Fatura ${c.name}` : info.segment || (info.payee && info.amount?.source === "pix" ? info.payee : "Boleto");
    const msg2 = isEmptyBill(info) && info.dynamicPix ? "Pix dinâmico: o valor fica no banco de quem cobra e não vem no código. Digite o valor." : isEmptyBill(info) ? "Não encontrei o valor nem o vencimento. Preencha abaixo." : !info.amount ? "Não encontrei o valor. Digite abaixo." : !info.due ? "Não encontrei o vencimento. Confira a data abaixo." : "";
    const payeeNote = !c && info.payee && info.amount?.source !== "pix" ? `<small class="hint billFrom">Boleto emitido pelo banco ${esc(info.payee)} (nem sempre é quem cobra).</small>` : "";
    const cats = s.cats.expense;
    const cat0 = info.segment && cats.includes("Moradia") ? "Moradia" : cats.find((x) => x.toLowerCase() === "outros") || cats[0];
    const body = `<form id="billRes" novalidate>
    ${msg2 ? note2(msg2, true) : ""}
    ${field("Descrição", input("desc", desc.slice(0, 200), { max: 200 }))}
    ${field("Valor (R$)", moneyInput("value", info.amount ? Money.input(info.amount.value) : ""))}${same ? "" : from(info.amount, "Valor")}
    ${field("Vencimento", input("due", info.due?.value || today2, { type: "date", required: true }))}${from(info.due, same ? "Valor e vencimento" : "Vencimento")}${payeeNote}
    ${c ? '<div id="cmp" class="billCompare" aria-live="polite"></div><p class="billFrom" id="cardHint"></p><div class="sheetActions" id="cardActs"></div>' : `<div id="catHint"></div>${field("Categoria", select("category", cats.map((x) => [x, x]), cat0))}
      ${field("Conta", select("accountId", s.accounts.map((a) => [a.id, a.name]), s.accounts[0].id))}
      ${check("paid", "Já paga", false)}
      <p class="billFrom" id="pendHint"></p>
      <div class="sheetActions">${btn("Ler outra", { act: "again" })}${btn("Salvar como conta a pagar", { submit: true, cls: "primary", id: "saveBill" })}</div>`}
    </form>`;
    const d = openSheet({ title: "Ler fatura ou boleto", subtitle: "Confira e ajuste antes de salvar.", body });
    const f2 = d.querySelector("#billRes");
    if (c) {
      const cmp8 = d.querySelector("#cmp"), acts = d.querySelector("#cardActs");
      const render2 = () => {
        const due2 = f2.due.value || null, ym = BillMatch.invoiceYm(s, c, due2, today2), app = BillMatch.appTotal(s, c, ym);
        const bank = Money.parse(f2.value.value), diff = bank == null ? null : bank - app, mes = brMonthLabel(ym);
        cmp8.innerHTML = `<b>Fatura de ${esc(mes)} · ${esc(c.name)}</b><span>No Finan+: ${money(app)}</span>${bank != null ? `<span>No PDF: ${money(bank)}</span>` : ""}
        <strong class="${diff === 0 ? "ok" : diff < 0 ? "bad" : ""}">${diff == null ? "Informe o valor para comparar." : diff === 0 ? "Confere com as compras lançadas." : diff > 0 && app === 0 ? "Nenhuma compra deste cartão lançada nesta fatura no Finan+." : diff > 0 ? `Faltam ${money(diff)} em compras no Finan+.` : `O Finan+ tem ${money(-diff)} a mais do que o banco. Confira as compras do cartão.`}</strong>`;
        acts.innerHTML = btn("Ler outra", { act: "again" }) + (diff != null && diff > 0 ? btn(app === 0 ? "Lançar a fatura no cartão" : "Lançar a diferença no cartão", { submit: true, cls: "primary" }) : btn("Fechar", { act: "close", cls: "primary" }));
        acts.querySelector('[data-act="again"]').onclick = () => chooseStep(st2);
        acts.querySelector('[data-act="close"]')?.addEventListener("click", () => closeSheet());
        d.querySelector("#cardHint").textContent = diff > 0 ? `Entra como uma compra na fatura de ${mes}, para o Finan+ bater com o banco.` : "";
        return { ym, app, diff, mes };
      };
      f2.value.oninput = render2;
      f2.due.onchange = render2;
      render2();
      f2.onsubmit = (e) => {
        e.preventDefault();
        const { ym, app, diff, mes } = render2();
        if (!(diff > 0)) return;
        const cat = s.cats.expense.find((x) => x.toLowerCase() === "outros") || s.cats.expense[0];
        const draft = {
          kind: "expense",
          desc: app === 0 ? f2.desc.value.trim() || `Fatura ${c.name}` : `Diferença da fatura ${c.name} (${mes})`,
          value: Money.input(diff),
          category: cat,
          date: BillMatch.dateInInvoice(c, ym),
          paid: true,
          accountId: s.accounts[0].id,
          cardId: c.id
        };
        save(Ops.saveTx(ctx.state, null, draft, ctx.today), app === 0 ? "Fatura lançada no cartão" : "Diferença lançada no cartão");
      };
      return;
    }
    const hintBox = d.querySelector("#catHint");
    const categorizer = ctx.device?.assistCategory ? new Categorizer(s, "expense", ctx.dict) : null;
    const hint = () => {
      const g = categorizer && f2.desc.value.trim().length >= 2 ? categorizer.suggest(f2.desc.value) : null;
      if (!g || g.category === f2.category.value) {
        hintBox.innerHTML = "";
        return;
      }
      hintBox.innerHTML = `<div class="catHint">${icon("auto-awesome", 16)}<div><b>Sugestão: ${esc(g.category)}</b></div>${btn("Usar", { act: "use-cat", cls: "primary small" })}</div>`;
      hintBox.querySelector('[data-act="use-cat"]').onclick = () => {
        f2.category.value = g.category;
        hint();
      };
    };
    const pend = () => {
      const paid = f2.paid.checked;
      d.querySelector("#saveBill span").textContent = paid ? "Salvar despesa" : "Salvar como conta a pagar";
      d.querySelector("#pendHint").textContent = !paid && f2.due.value ? `Fica pendente até ${brDate(f2.due.value)} e entra nos avisos de vencimento.` : "";
    };
    f2.desc.oninput = hint;
    f2.category.onchange = hint;
    f2.paid.onchange = pend;
    f2.due.onchange = pend;
    hint();
    pend();
    d.querySelector('[data-act="again"]').onclick = () => chooseStep(st2);
    f2.onsubmit = (e) => {
      e.preventDefault();
      const draft = { kind: "expense", desc: f2.desc.value, value: f2.value.value, category: f2.category.value, date: f2.due.value, paid: f2.paid.checked, accountId: f2.accountId.value };
      save(Ops.saveTx(ctx.state, null, draft, ctx.today), f2.paid.checked ? "Despesa salva" : "Conta a pagar salva");
    };
  }
  function save(o, msg2) {
    if (!o.ok) return notice(o.title, o.message);
    ctx.replace(o.state);
    closeSheet();
    toast(msg2);
  }
  async function cardHasBillPassword(cardId) {
    if (!canRemember()) return false;
    try {
      return await ctx.store.hasBillPassword(cardId);
    } catch {
      return false;
    }
  }
  async function forgetBillPassword(cardId) {
    if (!canRemember()) return;
    try {
      await ctx.store.setBillPassword(cardId, null);
    } catch {
    }
  }

  // js/shared.js
  var err2 = (message, title = "Revise os dados") => ({ ok: false, title, message });
  var fold2 = (s) => Text.fold(s);
  var clip = (s, max) => [...String(s ?? "").trim()].slice(0, max).join("");
  var isBlank = (s) => !String(s ?? "").trim();
  var cmp2 = (a, b) => a < b ? -1 : a > b ? 1 : 0;
  var PERSON_STATE = { NONE: "Pagou a despesa", PAID: "Quitado", PARTIAL: "Pagou parte", PENDING: "Pendente" };
  var SHARED_STATE = { OPEN: "Pendente", PARTIAL: "Parcialmente paga", SETTLED: "Quitada" };
  var SPLIT = { EQUAL: "equal", CUSTOM: "custom" };
  var Shared = {
    ...SHARED_LIMITS,
    person: (e, id) => e.people.find((p) => p.id === id) ?? null,
    payer: (e) => Shared.person(e, e.payerId),
    /** partes iguais: reaproveita a divisão das parcelas (o resto dos centavos fica com o primeiro) */
    equalShares: (total, n) => n <= 0 ? [] : Finance.splitInstallments(total, n),
    /**
     * Resumo: { people: [{ person, isPayer, owed, paid, remaining, state }], toReceive (o que os outros devem a quem
     * pagou), received, pending, state } — state do participante: NONE | PAID | PARTIAL | PENDING; da despesa:
     * OPEN | PARTIAL | SETTLED (textos em PERSON_STATE e SHARED_STATE).
     */
    summary(e) {
      const paidBy2 = /* @__PURE__ */ new Map();
      for (const p of e.payments) paidBy2.set(p.personId, (paidBy2.get(p.personId) ?? 0) + p.value);
      const people = e.people.map((p) => {
        const isPayer = p.id === e.payerId, owed = isPayer ? 0 : p.share, paid = paidBy2.get(p.id) ?? 0;
        const remaining = Math.max(0, owed - paid);
        const state2 = isPayer || owed === 0 ? "NONE" : remaining === 0 ? "PAID" : paid > 0 ? "PARTIAL" : "PENDING";
        return { person: p, isPayer, owed, paid, remaining, state: state2 };
      });
      const toReceive = people.reduce((n, x) => n + x.owed, 0);
      const received = people.reduce((n, x) => n + Math.min(x.paid, x.owed), 0);
      const pending2 = Math.max(0, toReceive - received);
      const state = toReceive === 0 || pending2 === 0 ? "SETTLED" : received > 0 ? "PARTIAL" : "OPEN";
      return { people, toReceive, received, pending: pending2, state };
    },
    /** totais de todas as despesas: [falta receber, já recebido] */
    totals(list2) {
      let pending2 = 0, received = 0;
      for (const e of list2) {
        const s = Shared.summary(e);
        pending2 += s.pending;
        received += s.received;
      }
      return [pending2, received];
    },
    /** nomes de todos os participantes já usados (para o filtro), sem repetir e em ordem alfabética */
    peopleNames(list2) {
      const seen = /* @__PURE__ */ new Map();
      for (const e of list2) for (const p of e.people) {
        const k = fold2(p.name);
        if (!seen.has(k)) seen.set(k, p.name);
      }
      return [...seen.values()].sort((a, b) => cmp2(fold2(a), fold2(b)));
    },
    /**
     * Histórico: mais recentes primeiro, com busca (nome, observação, participantes), período, pessoa e situação.
     * f = { query, from, to, person, state (OPEN|PARTIAL|SETTLED ou null = todas) }; [person] sem diferenciar maiúsculas.
     */
    filter(list2, f2 = {}) {
      const q = fold2(String(f2.query ?? "").trim()), who = fold2(String(f2.person ?? "").trim());
      return list2.filter((e) => (!f2.from || e.date >= f2.from) && (!f2.to || e.date <= f2.to) && (!who || e.people.some((p) => fold2(p.name) === who)) && (f2.state == null || Shared.summary(e).state === f2.state) && (!q || fold2(e.name + " " + e.note + " " + e.people.map((p) => p.name).join(" ")).includes(q))).sort((a, b) => cmp2(b.date, a.date) || cmp2(b.id, a.id));
    },
    // ---------------- alterações (validadas; o estado só muda com { ok: true, state })
    /**
     * Salva a partir do formulário. d = { name, total, date, split: 'equal'|'custom', people: [{ id ('' = novo), name,
     * share (texto, só na divisão personalizada) }], payerIndex (posição de quem pagou em people), note, receipt, receiptType }.
     */
    save(s, editId, d) {
      const name = clip(d.name, Shared.NAME_MAX);
      if (!name) return err2("Dê um nome para a despesa. Ex.: Mercado do mês", "Nome da despesa");
      const total = Money.parse(d.total);
      if (total == null || total <= 0) return err2("Informe o valor total, maior que zero. Ex.: 450,00", "Valor inválido");
      if (!validDate(d.date)) return err2("Informe a data da despesa.", "Data inválida");
      const date = d.date;
      const rows = (d.people ?? []).map((r) => ({ ...r, id: r.id ?? "", name: clip(r.name, Shared.PERSON_MAX), share: r.share ?? "" }));
      if (rows.some((r) => !r.name)) return err2("Preencha o nome de todos os participantes (ou remova a linha vazia).", "Participantes");
      if (rows.length < 2) return err2("Adicione pelo menos duas pessoas: quem pagou e quem vai dividir.", "Participantes");
      if (rows.length > Shared.PEOPLE_MAX) return err2(`Use no máximo ${Shared.PEOPLE_MAX} participantes.`, "Participantes");
      const names = /* @__PURE__ */ new Set();
      for (const r of rows) {
        const k = fold2(r.name);
        if (names.has(k)) return err2(`"${r.name}" aparece duas vezes. Use nomes diferentes (ex.: João S. e João P.).`, "Participantes");
        names.add(k);
      }
      if (!Number.isInteger(d.payerIndex) || d.payerIndex < 0 || d.payerIndex >= rows.length) return err2("Escolha quem pagou a despesa.", "Quem pagou");
      const split = d.split === SPLIT.CUSTOM ? SPLIT.CUSTOM : SPLIT.EQUAL;
      let shares;
      if (split === SPLIT.EQUAL) shares = Shared.equalShares(total, rows.length);
      else {
        shares = [];
        for (const r of rows) {
          const v = isBlank(r.share) ? 0 : Money.parse(r.share);
          if (v == null) return err2(`Valor inválido para ${r.name}. Ex.: 150,00`, "Valor inválido");
          shares.push(v);
        }
        if (shares.some((v) => v < 0)) return err2("Os valores não podem ser negativos.", "Valor inválido");
        const sum4 = shares.reduce((a, b) => a + b, 0);
        if (sum4 !== total) {
          const diff = total - sum4;
          return err2(`A soma das partes (${Money.format(sum4)}) precisa ser igual ao total (${Money.format(total)}). ` + (diff > 0 ? `Faltam ${Money.format(diff)}.` : `Passou ${Money.format(-diff)}.`), "Divisão não fecha");
        }
      }
      let old = null;
      if (editId != null) {
        old = (s.shared ?? []).find((e2) => e2.id === editId);
        if (!old) return err2("Despesa não encontrada.");
      }
      const oldIds = new Set(old ? old.people.map((p) => p.id) : []);
      const people = rows.map((r, i) => ({ id: oldIds.has(r.id) ? r.id : newId(), name: r.name, share: shares[i] }));
      const payments = old ? old.payments.map((p) => ({ ...p })) : [];
      const e = {
        id: old?.id ?? newId(),
        name,
        total,
        date,
        payerId: people[d.payerIndex].id,
        people,
        split,
        note: clip(d.note, Shared.NOTE_MAX),
        receipt: d.receipt ?? "",
        receiptType: d.receiptType ?? "",
        payments
      };
      if (old) {
        const st2 = Shared.summary(e);
        for (const pid of new Set(payments.map((p) => p.personId))) {
          const who = st2.people.find((x) => x.person.id === pid);
          const oldName = Shared.person(old, pid)?.name ?? "um participante";
          if (!who) return err2(`${oldName} tem pagamentos registrados. Exclua os pagamentos antes de remover essa pessoa.`, "Pagamentos registrados");
          if (who.isPayer) return err2(`${who.person.name} tem pagamentos registrados e não pode ser quem pagou. Exclua os pagamentos antes.`, "Pagamentos registrados");
          if (who.paid > who.owed) return err2(`${who.person.name} já devolveu ${Money.format(who.paid)}, mais do que a nova parte (${Money.format(who.owed)}). Exclua algum pagamento antes.`, "Pagamentos registrados");
        }
      }
      const list2 = s.shared ?? [];
      const next = { ...s, shared: old ? list2.map((x) => x.id === e.id ? e : x) : [...list2, e] };
      const g = growthError(s, next);
      return g ? err2(`${g} Exclua despesas antigas antes de criar novas.`, "Limite atingido") : { ok: true, state: next };
    },
    /** registra que [personId] devolveu [value] (texto; total ou parcial) a quem pagou, na data [date] */
    addPayment(s, expenseId, personId, value, date) {
      const e = (s.shared ?? []).find((x) => x.id === expenseId);
      if (!e) return err2("Despesa não encontrada.");
      const who = Shared.summary(e).people.find((x) => x.person.id === personId);
      if (!who) return err2("Participante não encontrado.");
      if (who.isPayer) return err2(`${who.person.name} pagou a despesa: não há o que devolver.`, "Quem pagou");
      const v = Money.parse(value);
      if (v == null || v <= 0) return err2("Informe um valor maior que zero. Ex.: 50,00", "Valor inválido");
      if (who.remaining === 0) return err2(`${who.person.name} já quitou a parte dele.`, "Já quitado");
      if (v > who.remaining) return err2(`${who.person.name} deve ${Money.format(who.remaining)}. Informe até esse valor.`, "Valor acima do devido");
      if (!validDate(date)) return err2("Informe a data do pagamento.", "Data inválida");
      if (e.payments.length >= Shared.PAYMENTS_MAX) return err2(`Limite de ${Shared.PAYMENTS_MAX} pagamentos nesta despesa.`, "Limite atingido");
      const pay = { id: newId(), personId, value: v, date };
      return { ok: true, state: { ...s, shared: s.shared.map((x) => x.id === expenseId ? { ...x, payments: [...x.payments, pay] } : x) } };
    },
    /** quita tudo o que [personId] ainda deve, na data [date] */
    settle(s, expenseId, personId, date) {
      const e = (s.shared ?? []).find((x) => x.id === expenseId);
      if (!e) return err2("Despesa não encontrada.");
      const who = Shared.summary(e).people.find((x) => x.person.id === personId);
      if (!who) return err2("Participante não encontrado.");
      return Shared.addPayment(s, expenseId, personId, Money.input(who.remaining), date);
    },
    deletePayment: (s, expenseId, paymentId) => ({ ...s, shared: (s.shared ?? []).map((x) => x.id === expenseId ? { ...x, payments: x.payments.filter((p) => p.id !== paymentId) } : x) }),
    delete: (s, id) => ({ ...s, shared: (s.shared ?? []).filter((x) => x.id !== id) }),
    /** troca (ou remove, com "") o comprovante de uma despesa já salva */
    setReceipt: (s, id, file, type) => ({ ...s, shared: (s.shared ?? []).map((x) => x.id === id ? { ...x, receipt: file, receiptType: file ? type : "" } : x) }),
    /** arquivos de comprovante em uso */
    receiptsInUse: (s) => new Set((s.shared ?? []).map((x) => x.receipt).filter(Boolean)),
    /** nome do PDF: "comprovante-mercado-do-mes-2026-11-02.pdf" */
    pdfName(e) {
      const slug = [...fold2(e.name).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "")].slice(0, 40).join("") || "despesa";
      return `comprovante-${slug}-${e.date}.pdf`;
    },
    /** nome da imagem: "finanplus-mercado-do-mes-2026-11-02.png" */
    imageName: (e) => `finanplus-${Shared.pdfName(e).replace(/^comprovante-/, "").replace(/\.pdf$/, "")}.png`
  };

  // js/sharedpdf.js
  var W3 = 595;
  var H2 = 842;
  var M2 = 40;
  var CW2 = W3 - 2 * M2;
  var BOTTOM = H2 - 48;
  var m = (c) => Money.format(c);
  var stamp = (d) => `${pad2(d.getDate())}/${pad2(d.getMonth() + 1)}/${d.getFullYear()} às ${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
  var SharedPen = class extends Pen {
    constructor(o) {
      super(0, null, true);
      this.o = o;
    }
    newPage() {
      this.finishPage();
      this.pages++;
      this.ops = [];
      this.y = M2;
    }
    finishPage() {
      if (this.pages === 0 || !this.ops) return;
      this.text(`Gerado pelo Finan+${this.o.appVersion ? " web " + this.o.appVersion : ""} em ${stamp(this.o.now)} · página ${this.pages}`, M2, H2 - 24, 8, MUTED);
      this.out.push(this.ops.join("\n"));
      this.ops = null;
    }
    /** garante [h] pontos livres na página (senão começa outra) */
    need(h) {
      if (!this.ops || this.y + h > BOTTOM) this.newPage();
    }
    box(top, h, color) {
      this.rect(M2, top, CW2, h, color, 10);
    }
    rule(at) {
      this.line(M2, at, W3 - M2, at, LINE, 0.8);
    }
  };
  function wrapText(s, max, size, bold = false) {
    const lines = [];
    for (const para2 of String(s).split("\n")) {
      let cur = "";
      for (const word of para2.split(" ")) {
        const next = cur ? `${cur} ${word}` : word;
        if (textWidth(next, size, bold) <= max || !cur) cur = next;
        else {
          lines.push(cur);
          cur = word;
        }
      }
      lines.push(cur);
    }
    return lines;
  }
  function layout2(p, e) {
    const st2 = Shared.summary(e), payer = Shared.payer(e);
    p.newPage();
    p.text("COMPROVANTE DE DESPESA COMPARTILHADA", M2, p.y + 10, 9, ACCENT, { bold: true });
    p.y += 34;
    for (const line2 of wrapText(e.name, CW2, 22, true)) {
      p.text(line2, M2, p.y, 22, INK, { bold: true });
      p.y += 26;
    }
    p.text(`Data da despesa: ${brDate(e.date)}`, M2, p.y, 11, MUTED);
    p.y += 22;
    const top = p.y, col = CW2 / 3;
    p.box(top, 92, CARD);
    const stat = (i, label, value) => {
      const x = M2 + 14 + i * col;
      p.text(label, x, top + 24, 9, MUTED);
      p.text(value, x, top + 44, 15, INK, { bold: true, maxW: col - 20 });
    };
    stat(0, "Valor total", m(e.total));
    stat(1, "Pago por", payer?.name ?? "—");
    stat(2, "Divisão", e.split === SPLIT.EQUAL ? `Igual (${e.people.length})` : "Personalizada");
    p.text(`Recebido: ${m(st2.received)}`, M2 + 14, top + 72, 11, GREEN, { bold: true, maxW: col - 20 });
    p.text(`Pendente: ${m(st2.pending)}`, M2 + 14 + col, top + 72, 11, st2.pending > 0 ? RED : GREEN, { bold: true, maxW: col - 20 });
    p.text(`Situação: ${SHARED_STATE[st2.state]}`, M2 + 14 + 2 * col, top + 72, 11, INK, { bold: true, maxW: col - 20 });
    p.y = top + 92 + 24;
    p.text("Participantes", M2, p.y, 13, INK, { bold: true });
    p.y += 16;
    const cols3 = [M2, M2 + 200, M2 + 290, M2 + 380, W3 - M2];
    const header2 = () => {
      p.text("Nome", cols3[0], p.y, 9, MUTED, { bold: true });
      p.text("Parte", cols3[2] - 8, p.y, 9, MUTED, { bold: true, align: "right" });
      p.text("Devolveu", cols3[3] - 8, p.y, 9, MUTED, { bold: true, align: "right" });
      p.text("Falta", cols3[4] - 92, p.y, 9, MUTED, { bold: true, align: "right" });
      p.text("Situação", cols3[4], p.y, 9, MUTED, { bold: true, align: "right" });
      p.y += 6;
      p.rule(p.y);
      p.y += 14;
    };
    header2();
    for (const ps of st2.people) {
      if (p.y + 20 > BOTTOM) {
        p.newPage();
        header2();
      }
      p.text(ps.person.name + (ps.isPayer ? " (pagou)" : ""), cols3[0], p.y, 10.5, INK, { bold: ps.isPayer, maxW: cols3[1] - cols3[0] - 8 });
      p.text(m(ps.person.share), cols3[2] - 8, p.y, 10.5, INK, { align: "right" });
      p.text(ps.isPayer ? "—" : m(ps.paid), cols3[3] - 8, p.y, 10.5, GREEN, { align: "right" });
      p.text(ps.isPayer ? "—" : m(ps.remaining), cols3[4] - 92, p.y, 10.5, ps.remaining > 0 ? RED : INK, { align: "right" });
      const c = ps.state === "PAID" ? GREEN : ps.state === "PENDING" ? RED : MUTED;
      p.text(PERSON_STATE[ps.state], cols3[4], p.y, 9.5, c, { bold: true, align: "right" });
      p.y += 6;
      p.rule(p.y);
      p.y += 14;
    }
    p.y += 8;
    const to = payer?.name ?? "quem pagou";
    const debtors = st2.people.filter((x) => x.remaining > 0);
    p.need(30 + 16 * Math.max(1, debtors.length));
    p.text("Quem deve e quanto", M2, p.y, 13, INK, { bold: true });
    p.y += 18;
    if (!debtors.length) {
      p.text("Ninguém deve nada: a despesa está quitada.", M2, p.y, 10.5, GREEN);
      p.y += 16;
    }
    for (const d of debtors) {
      p.need(16);
      p.text(`${d.person.name} deve ${m(d.remaining)} a ${to}`, M2, p.y, 10.5, INK, { maxW: CW2 });
      p.y += 16;
    }
    p.y += 6;
    p.need(20);
    p.text(`Total a receber: ${m(st2.toReceive)}   ·   Recebido: ${m(st2.received)}   ·   Pendente: ${m(st2.pending)}`, M2, p.y, 10.5, INK, { bold: true, maxW: CW2 });
    p.y += 26;
    if (e.payments.length) {
      p.need(40);
      p.text("Pagamentos registrados", M2, p.y, 13, INK, { bold: true });
      p.y += 18;
      const list2 = [...e.payments].sort((a, b) => a.date < b.date ? -1 : a.date > b.date ? 1 : a.id < b.id ? -1 : a.id > b.id ? 1 : 0);
      for (const pay of list2) {
        p.need(16);
        p.text(`${brDate(pay.date)}  ·  ${Shared.person(e, pay.personId)?.name ?? "Participante"}`, M2, p.y, 10.5, INK, { maxW: CW2 - 110 });
        p.text(m(pay.value), W3 - M2, p.y, 10.5, GREEN, { bold: true, align: "right" });
        p.y += 16;
      }
      p.y += 10;
    }
    if (String(e.note ?? "").trim()) {
      p.need(40);
      p.text("Observação", M2, p.y, 13, INK, { bold: true });
      p.y += 18;
      for (const line2 of wrapText(e.note, CW2, 10.5)) {
        p.need(15);
        p.text(line2, M2, p.y, 10.5, INK);
        p.y += 15;
      }
      p.y += 10;
    }
    if (e.receipt) {
      p.need(16);
      p.text("Há uma nota fiscal ou comprovante anexado a esta despesa no Finan+.", M2, p.y, 9.5, MUTED);
      p.y += 16;
    }
  }
  function renderSharedPdf(e, opt = {}) {
    const p = new SharedPen({ now: opt.now || /* @__PURE__ */ new Date(), appVersion: opt.appVersion || "" });
    layout2(p, e);
    p.finishPage();
    const bytes = assemble(p.out, { title: `Despesa compartilhada: ${e.name}`, producer: `Finan+ web ${opt.appVersion || ""}`.trim(), now: opt.now || /* @__PURE__ */ new Date() });
    return { bytes, pages: p.pages };
  }

  // js/sharedimage.js
  var W4 = 1080;
  var PAD = 64;
  var CARD_PAD = 56;
  var ROW_H = 132;
  var CARD_TOP = 300;
  var FOOTER_H = 340;
  var BG = "#EEF4FF";
  var INK2 = "#182238";
  var MUTED2 = "#5B6579";
  var ACCENT2 = "#3A5FC8";
  var GREEN2 = "#1B7351";
  var RED2 = "#B03A4F";
  var TRACK2 = "#E3E9F5";
  var LINE2 = "#E6EBF5";
  var AVATARS = ["#3A5FC8", "#7B61C9", "#1B9E77", "#E07A2F", "#2A9DB5", "#B03A4F"];
  var SITE = "finanplus-web.github.io";
  var FONT = 'Inter, "Segoe UI", system-ui, -apple-system, Roboto, sans-serif';
  var imageHeight = (titleLines, people) => CARD_TOP + (570 + titleLines * 70) + people * ROW_H + CARD_PAD + FOOTER_H;
  function shareText(e, st2 = Shared.summary(e)) {
    const lines = [`${e.name} — ${Money.format(e.total)} (${brDate(e.date)})`, `Pago por ${Shared.payer(e)?.name ?? "—"}`];
    const debtors = st2.people.filter((x) => x.remaining > 0);
    if (!debtors.length) lines.push("Tudo quitado. Obrigado!");
    else for (const d of debtors) lines.push(`• ${d.person.name}: falta ${Money.format(d.remaining)}`);
    return lines.join("\n");
  }
  var alpha = (hex2, a) => `rgba(${parseInt(hex2.slice(1, 3), 16)},${parseInt(hex2.slice(3, 5), 16)},${parseInt(hex2.slice(5, 7), 16)},${a / 255})`;
  function fit(c, s, max) {
    if (c.measureText(s).width <= max) return s;
    let t = [...s];
    while (t.length && c.measureText(t.join("") + "…").width > max) t.pop();
    return t.join("") + "…";
  }
  function wrapLines(measure, s, max, maxLines) {
    const lines = [];
    let cur = "";
    for (const w of String(s).split(" ").filter(Boolean)) {
      const next = cur ? `${cur} ${w}` : w;
      if (measure(next) <= max || !cur) cur = next;
      else {
        lines.push(cur);
        cur = w;
      }
    }
    if (cur) lines.push(cur);
    if (lines.length <= maxLines) return lines.length ? lines : [""];
    const keep = lines.slice(0, maxLines);
    let last = [...lines.slice(maxLines - 1).join(" ")];
    while (last.length && measure(last.join("") + "…") > max) last.pop();
    keep[maxLines - 1] = last.join("") + "…";
    return keep;
  }
  function loadIcon() {
    return new Promise((res) => {
      if (typeof Image === "undefined") return res(null);
      const img = new Image();
      img.onload = () => res(img);
      img.onerror = () => res(null);
      img.src = "icons/icon-512.png";
    });
  }
  function drawIcon(c, img, x, y, size) {
    const r = size * 0.26;
    c.save();
    c.beginPath();
    c.roundRect(x, y, size, size, r);
    c.clip();
    if (img) c.drawImage(img, x, y, size, size);
    else {
      c.fillStyle = ACCENT2;
      c.fillRect(x, y, size, size);
      c.fillStyle = "#fff";
      c.font = `800 ${size * 0.5}px ${FONT}`;
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.fillText("F+", x + size / 2, y + size / 2);
    }
    c.restore();
  }
  async function renderSharedImage(e) {
    const st2 = Shared.summary(e), payer = Shared.payer(e);
    const img = await loadIcon();
    const cardW = W4 - 2 * PAD, inner = cardW - 2 * CARD_PAD;
    const canvas = document.createElement("canvas");
    const c0 = canvas.getContext("2d");
    c0.font = `800 60px ${FONT}`;
    const title = wrapLines((s) => c0.measureText(s).width, e.name, inner, 2);
    const h = imageHeight(title.length, st2.people.length);
    canvas.width = W4;
    canvas.height = h;
    const c = canvas.getContext("2d");
    const text = (s, x, y2, size, weight, color, align = "left") => {
      c.font = `${weight} ${size}px ${FONT}`;
      c.fillStyle = color;
      c.textAlign = align;
      c.textBaseline = "alphabetic";
      c.fillText(s, x, y2);
    };
    const setFont = (size, weight) => {
      c.font = `${weight} ${size}px ${FONT}`;
    };
    c.fillStyle = BG;
    c.fillRect(0, 0, W4, h);
    const glow = (cx2, cy, r, color, a) => {
      const g = c.createRadialGradient(cx2, cy, 0, cx2, cy, r);
      g.addColorStop(0, alpha(color, a));
      g.addColorStop(1, alpha(color, 0));
      c.fillStyle = g;
      c.beginPath();
      c.arc(cx2, cy, r, 0, Math.PI * 2);
      c.fill();
    };
    glow(W4 * 0.95, 40, 700, ACCENT2, 90);
    glow(0, h * 0.35, 620, "#C9BBFF", 110);
    glow(W4 * 0.9, h * 0.75, 600, "#A9E5CF", 90);
    glow(W4 * 0.1, h, 560, ACCENT2, 60);
    const iconSize = 136;
    drawIcon(c, img, PAD, 78, iconSize);
    text("Finan+", PAD + iconSize + 32, 150, 64, 800, INK2);
    text("Despesa compartilhada", PAD + iconSize + 34, 198, 32, 400, MUTED2);
    const cardH = 570 + title.length * 70 + st2.people.length * ROW_H + CARD_PAD;
    c.fillStyle = "rgba(38,62,140,.14)";
    c.beginPath();
    c.roundRect(PAD, CARD_TOP + 14, cardW, cardH, 56);
    c.fill();
    c.fillStyle = "rgba(255,255,255,.96)";
    c.beginPath();
    c.roundRect(PAD, CARD_TOP, cardW, cardH, 56);
    c.fill();
    c.strokeStyle = "#fff";
    c.lineWidth = 3;
    c.stroke();
    const x0 = PAD + CARD_PAD, x1 = PAD + cardW - CARD_PAD;
    let y = CARD_TOP + CARD_PAD + 20;
    for (const line2 of title) {
      y += 52;
      text(line2, x0, y, 60, 800, INK2);
      y += 18;
    }
    y += 44;
    setFont(32, 400);
    text(fit(c, `${brDate(e.date)} · pago por ${payer?.name ?? "—"} · ${e.split === SPLIT.EQUAL ? "dividida igualmente" : "valor de cada um"}`, inner), x0, y, 32, 400, MUTED2);
    y += 40;
    y += 34;
    c.letterSpacing = "1.7px";
    text("TOTAL", x0, y, 28, 700, MUTED2);
    c.letterSpacing = "0px";
    y += 92;
    text(Money.format(e.total), x0, y, 92, 800, ACCENT2);
    y += 40;
    const colW = inner / 3;
    const stat = (i, label, value, color, size = 40) => {
      const x = x0 + i * colW;
      text(label, x, y + 30, 28, 400, MUTED2);
      setFont(size, 700);
      text(fit(c, value, colW - 8), x, y + 82, size, 700, color);
    };
    const stateColor = st2.state === "SETTLED" ? GREEN2 : st2.state === "PARTIAL" ? ACCENT2 : RED2;
    stat(0, "Recebido", Money.format(st2.received), GREEN2);
    stat(1, "Pendente", Money.format(st2.pending), st2.pending > 0 ? RED2 : GREEN2);
    stat(2, "Situação", { OPEN: "Pendente", PARTIAL: "Parcialmente paga", SETTLED: "Quitada" }[st2.state], stateColor, 32);
    y += 110;
    c.fillStyle = TRACK2;
    c.beginPath();
    c.roundRect(x0, y, x1 - x0, 18, 9);
    c.fill();
    if (st2.toReceive > 0 && st2.received > 0) {
      const f2 = Math.min(1, Math.max(0, st2.received / st2.toReceive));
      c.fillStyle = GREEN2;
      c.beginPath();
      c.roundRect(x0, y, (x1 - x0) * f2, 18, 9);
      c.fill();
    }
    y += 18 + 46;
    c.strokeStyle = LINE2;
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(x0, y);
    c.lineTo(x1, y);
    c.stroke();
    y += 70;
    text("Quem deve e quanto", x0, y - 16, 40, 800, INK2);
    st2.people.forEach((ps, i) => {
      row(c, ps, i, x0, x1, y, st2.toReceive, i === st2.people.length - 1, text, setFont);
      y += ROW_H;
    });
    const cx = W4 / 2, small = 72, iconTop = CARD_TOP + cardH + 60;
    drawIcon(c, img, cx - small / 2, iconTop, small);
    text("Feito com Finan+", cx, iconTop + small + 50, 34, 800, INK2, "center");
    text("Finanças pessoais livres e privadas", cx, iconTop + small + 90, 26, 400, MUTED2, "center");
    text(SITE, cx, iconTop + small + 142, 28, 700, ACCENT2, "center");
    return canvas;
  }
  function row(c, ps, i, x0, x1, top, toReceive, last, text, setFont) {
    const cy = top + ROW_H / 2, nameX = x0 + 104;
    const color = AVATARS[i % AVATARS.length];
    c.fillStyle = alpha(color, 40);
    c.beginPath();
    c.arc(x0 + 40, cy, 40, 0, Math.PI * 2);
    c.fill();
    const initial = [...ps.person.name.trim()][0]?.toUpperCase() || "?";
    setFont(36, 800);
    c.fillStyle = color;
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillText(initial, x0 + 40, cy + 2);
    const [label, fg] = { NONE: ["Pagou", ACCENT2], PAID: ["Quitado", GREEN2], PARTIAL: ["Pagou parte", ACCENT2], PENDING: ["Pendente", RED2] }[ps.state];
    setFont(26, 700);
    const pw = c.measureText(label).width + 44;
    c.fillStyle = alpha(fg, 30);
    c.beginPath();
    c.roundRect(x1 - pw, cy - 52, pw, 44, 22);
    c.fill();
    c.fillStyle = fg;
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillText(label, x1 - pw / 2, cy - 29);
    const amount = ps.isPayer ? `recebe ${Money.format(toReceive)}` : ps.remaining > 0 ? `falta ${Money.format(ps.remaining)}` : Money.format(ps.owed);
    text(amount, x1, cy + 36, 32, 700, !ps.isPayer && ps.remaining > 0 ? RED2 : INK2, "right");
    setFont(32, 700);
    const amountW = c.measureText(amount).width;
    setFont(36, 700);
    text(fit(c, ps.person.name, x1 - pw - 24 - nameX), nameX, cy - 10, 36, 700, INK2);
    const sub = ps.isPayer ? `Pagou a despesa · parte ${Money.format(ps.person.share)}` : `Parte ${Money.format(ps.owed)} · devolveu ${Money.format(ps.paid)}`;
    setFont(28, 400);
    text(fit(c, sub, x1 - amountW - 28 - nameX), nameX, cy + 34, 28, 400, MUTED2);
    if (!last) {
      c.strokeStyle = LINE2;
      c.lineWidth = 2;
      c.beginPath();
      c.moveTo(nameX, top + ROW_H - 1);
      c.lineTo(x1, top + ROW_H - 1);
      c.stroke();
    }
  }
  async function sharedImageBlob(e) {
    const canvas = await renderSharedImage(e);
    return new Promise((res, rej) => canvas.toBlob((b) => b ? res(b) : rej(new Error("Não foi possível gerar a imagem")), "image/png"));
  }

  // js/sharedview.js
  var isMe = (name) => ["eu", "voce"].includes(Text.fold(String(name ?? "").trim()));
  var list = () => ctx.state.shared ?? [];
  var find = (id) => list().find((e) => e.id === id) ?? null;
  var stateCls = (st2) => st2 === "SETTLED" ? "green" : "warnTxt";
  var paidBy = (e) => {
    const p = Shared.payer(e);
    return p && isMe(p.name) ? "você pagou" : `pago por ${p?.name ?? "—"}`;
  };
  function sharedCardSubtitle(s = ctx.state) {
    const all = s.shared ?? [];
    if (!all.length) return "Divida contas com amigos e família e acompanhe quem já pagou";
    const [pending2] = Shared.totals(all);
    const open = all.filter((e) => Shared.summary(e).state !== "SETTLED").length;
    return open === 0 ? `${Words.count(all.length, "despesa", "despesas")} · tudo quitado` : `${open} em aberto · a receber ${money(pending2)}`;
  }
  function refresh(d, html, bind) {
    const body = d.querySelector(".sheetBody");
    const top = d.scrollTop;
    body.innerHTML = html;
    bind(d);
    d.scrollTop = top;
  }
  var sheetTitle = (d, title, sub) => {
    d.querySelector("#sheetTitle").textContent = title;
    let p = d.querySelector(".dialogHead .dlgMsg");
    if (sub && !p) {
      p = document.createElement("p");
      p.className = "dlgMsg";
      d.querySelector("#sheetTitle").after(p);
    }
    if (p) {
      p.textContent = sub || "";
      p.hidden = !sub;
    }
  };
  var LF = { query: "", from: "", to: "", person: "", state: null, more: false };
  function sharedListSheet() {
    const d = openSheet({ title: "Despesas compartilhadas", subtitle: "Divida uma despesa e acompanhe quem já devolveu a parte dela.", body: listBody(), wide: false });
    bindList(d);
  }
  function listBody() {
    const all = list(), [pending2, received] = Shared.totals(all);
    const pill = (st2, label) => `<button type="button" class="chip${LF.state === st2 ? " on" : ""}" data-st="${st2 ?? ""}" aria-pressed="${LF.state === st2}">${label}</button>`;
    const filters = all.length ? `
    <div class="searchField sharedSearch">${icon("search", 20)}<input id="shQ" type="search" maxlength="60" placeholder="Nome, observação ou participante" aria-label="Pesquisar despesas compartilhadas" value="${attr(LF.query)}"></div>
    <div class="chips" role="group" aria-label="Situação">${pill(null, "Todas")}${pill("OPEN", "Pendentes")}${pill("PARTIAL", "Parciais")}${pill("SETTLED", "Quitadas")}
      <button type="button" class="chip${LF.from || LF.to || LF.person ? " on" : ""}" id="shMore" aria-expanded="${LF.more}" aria-controls="shMoreBox">${icon("tune", 16)} ${LF.more ? "Menos filtros" : "Período e pessoa"}</button></div>
    <div id="shMoreBox"${LF.more ? "" : " hidden"}>
      <div class="row2">${field("De", input("shFrom", LF.from, { type: "date" }))}${field("Até", input("shTo", LF.to, { type: "date" }))}</div>
      ${field("Participante", select("shPerson", [["", "Todos"], ...Shared.peopleNames(all).map((n) => [n, n])], LF.person))}</div>` : "";
    return `<div class="sharedTotals glass"><div><small>A receber</small><b class="${pending2 > 0 ? "red" : ""}">${money(pending2)}</b></div>
      <div><small>Já recebido</small><b class="green">${money(received)}</b></div></div>
    ${btn("Nova despesa compartilhada", { act: "sh-new", cls: "primary wide", icon: "add", iconSize: 18 })}
    ${filters}<div id="shList" class="list sharedList" aria-live="polite">${listRows()}</div>`;
  }
  function listRows() {
    const all = list();
    if (!all.length) return `<div class="empty glass"><b>Nenhuma despesa compartilhada ainda</b><span>Registre o mercado, o aluguel da casa de praia ou a conta do restaurante, diga quem pagou e o Finan+ calcula quanto cada pessoa deve devolver.</span></div>`;
    const rows = Shared.filter(all, { query: LF.query, from: LF.from || null, to: LF.to || null, person: LF.person, state: LF.state });
    if (!rows.length) return '<p class="muted">Nenhuma despesa encontrada com esses filtros.</p>';
    return rows.map((e) => {
      const st2 = Shared.summary(e);
      return `<button type="button" class="tx sharedRow" data-sh="${attr(e.id)}" aria-label="${attr(`${e.name}, ${money(e.total)}, ${SHARED_STATE[st2.state]}`)}">
      <span class="badge" aria-hidden="true">${icon("group", 20)}</span>
      <span class="meta"><b>${esc(e.name)}</b><small>${esc(`${brDate(e.date)} · ${paidBy(e)} · ${e.people.length} pessoas`)}</small>
        <small class="${stateCls(st2.state)} txStatus">${esc(SHARED_STATE[st2.state] + (st2.pending > 0 ? ` · falta ${money(st2.pending)}` : ""))}</small></span>
      <span class="amount">${money(e.total)}</span></button>`;
    }).join("");
  }
  function bindList(d) {
    const upd = () => {
      d.querySelector("#shList").innerHTML = listRows();
      bindRows(d);
    };
    const bindRows = (dd) => dd.querySelectorAll("[data-sh]").forEach((b) => b.onclick = () => sharedDetail(b.dataset.sh));
    d.querySelector('[data-act="sh-new"]').onclick = () => sharedEditor();
    const q = d.querySelector("#shQ");
    if (q) q.oninput = () => {
      LF.query = q.value;
      upd();
    };
    d.querySelectorAll("[data-st]").forEach((b) => b.onclick = () => {
      LF.state = b.dataset.st || null;
      d.querySelectorAll("[data-st]").forEach((x) => {
        const on = (x.dataset.st || null) === LF.state;
        x.classList.toggle("on", on);
        x.setAttribute("aria-pressed", on);
      });
      upd();
    });
    const more = d.querySelector("#shMore");
    if (more) more.onclick = () => {
      LF.more = !LF.more;
      d.querySelector("#shMoreBox").hidden = !LF.more;
      more.setAttribute("aria-expanded", LF.more);
      more.lastChild.textContent = LF.more ? " Menos filtros" : " Período e pessoa";
    };
    const f2 = d.querySelector("[name=shFrom]"), t = d.querySelector("[name=shTo]"), p = d.querySelector("[name=shPerson]");
    const markMore = () => more?.classList.toggle("on", !!(LF.from || LF.to || LF.person));
    if (f2) f2.onchange = () => {
      LF.from = f2.value;
      markMore();
      upd();
    };
    if (t) t.onchange = () => {
      LF.to = t.value;
      markMore();
      upd();
    };
    if (p) p.onchange = () => {
      LF.person = p.value;
      markMore();
      upd();
    };
    bindRows(d);
  }
  var seq2 = 0;
  function sharedEditor(id = null) {
    const old = id ? find(id) : null;
    if (id && !old) return notice("Despesa não encontrada", "Ela pode ter sido excluída.");
    const today2 = ctx.today;
    const st2 = {
      split: old?.split ?? SPLIT.EQUAL,
      rows: old ? old.people.map((p) => ({ id: p.id, name: p.name, share: Money.input(p.share) })) : [{ id: "n-me", name: "Você", share: "" }, { id: "n-0", name: "", share: "" }],
      payer: old?.payerId ?? "n-me"
    };
    const body = `<form id="shForm" novalidate>
    <div class="formCard">${field("Nome da despesa", input("name", old?.name ?? "", { placeholder: "Ex.: Mercado do mês", max: Shared.NAME_MAX }))}
      ${field("Valor total (R$)", moneyInput("total", old ? Money.input(old.total) : ""))}
      ${field("Data", input("date", old?.date ?? today2, { type: "date", required: true }))}</div>
    <div class="formCard"><h4 class="formHead" id="shPeopleHead">Participantes</h4>
      <div class="seg" role="tablist" aria-label="Forma de divisão">
        <button type="button" role="tab" data-split="${SPLIT.EQUAL}">Dividir igualmente</button><button type="button" role="tab" data-split="${SPLIT.CUSTOM}">Valor de cada um</button></div>
      <div id="shRows" role="group" aria-labelledby="shPeopleHead"></div>
      ${btn("Adicionar participante", { id: "shAdd", cls: "soft small", icon: "add", iconSize: 18 })}
      <small class="muted shHint" id="shHint" aria-live="polite"></small>
      <div id="shPayerWrap"></div></div>
    <div class="formCard">${field("Observação (opcional)", `<textarea name="note" rows="2" maxlength="${Shared.NOTE_MAX}" placeholder="Ex.: compra do churrasco">${esc(old?.note ?? "")}</textarea>`)}
      <p class="infoBox">${icon("attach-file", 18)}<span>${old?.receipt ? "Esta despesa tem uma nota ou comprovante anexado no Finan+ Android. Ele continua lá; no navegador não dá para abrir nem trocar o anexo." : "No Finan+ web não dá para anexar a nota fiscal ou o comprovante: o arquivo ficaria fora da criptografia dos dados. Para anexar, use o Finan+ Android."}</span></p></div>
    <div class="sheetActions">${old ? btn("Excluir despesa", { act: "sheet-delete", cls: "danger" }) : ""}${btn(old ? "Salvar alterações" : "Salvar despesa", { submit: true, cls: "primary" })}</div></form>`;
    const d = openSheet({ title: old ? "Editar despesa" : "Nova despesa compartilhada", subtitle: "Quem pagou, quem divide e quanto cada um deve.", body });
    const f2 = d.querySelector("#shForm"), rowsBox = d.querySelector("#shRows"), payerBox = d.querySelector("#shPayerWrap"), hint = d.querySelector("#shHint");
    const equal = () => {
      const t = Money.parse(f2.total.value);
      return st2.split === SPLIT.EQUAL && t != null && t > 0 ? Shared.equalShares(t, st2.rows.length) : [];
    };
    const renderPayer = () => {
      if (!st2.rows.some((r) => r.id === st2.payer)) st2.payer = st2.rows[0].id;
      payerBox.innerHTML = selectField("payer", "Quem pagou", st2.rows.map((r, i) => [r.id, r.name.trim() || `Pessoa ${i + 1}`, "group"]), st2.payer);
    };
    const renderHint = () => {
      const t = Money.parse(f2.total.value), eq = equal();
      hint.classList.remove("green", "red");
      if (st2.split === SPLIT.EQUAL) {
        hint.textContent = eq.length ? `${Words.count(st2.rows.length, "pessoa", "pessoas")} · cada uma com ${money(eq.at(-1))}${eq[0] !== eq.at(-1) ? " (os centavos que sobram ficam com a primeira)" : ""}` : "";
        rowsBox.querySelectorAll("[data-eq]").forEach((el, i) => {
          el.textContent = eq.length ? money(eq[i]) : "";
        });
      } else if (t != null && t > 0) {
        const sum4 = st2.rows.reduce((n, r) => {
          const v = Money.parse(r.share);
          return n + (v != null && v >= 0 ? v : 0);
        }, 0), diff = t - sum4;
        hint.textContent = diff === 0 ? "As partes somam o total." : diff > 0 ? `Soma ${money(sum4)} · faltam ${money(diff)}` : `Soma ${money(sum4)} · passou ${money(-diff)}`;
        hint.classList.add(diff === 0 ? "green" : "red");
      } else hint.textContent = "";
    };
    const renderRows = (focusIdx = -1) => {
      d.querySelectorAll("[data-split]").forEach((b) => {
        const on = b.dataset.split === st2.split;
        b.classList.toggle("selected", on);
        b.setAttribute("aria-selected", on);
      });
      rowsBox.innerHTML = st2.rows.map((r, i) => `<div class="shRow">
      <label class="field"><span>Pessoa ${i + 1}</span><input data-name="${i}" value="${attr(r.name)}" maxlength="${Shared.PERSON_MAX}" placeholder="Nome" autocomplete="off"></label>
      ${st2.split === SPLIT.CUSTOM ? `<label class="field shShare"><span>Valor (R$)</span><input data-share="${i}" value="${attr(r.share)}" inputmode="decimal" maxlength="20" placeholder="0,00" autocomplete="off"></label>` : `<b class="shEq" data-eq aria-label="Parte de ${attr(r.name.trim() || `pessoa ${i + 1}`)}"></b>`}
      ${st2.rows.length > 2 ? `<button type="button" class="btn icon tiny shDel" data-del="${i}" aria-label="${attr(`Remover ${r.name.trim() || `pessoa ${i + 1}`}`)}">${icon("remove", 20)}</button>` : ""}</div>`).join("");
      rowsBox.querySelectorAll("[data-name]").forEach((el) => el.oninput = () => {
        st2.rows[+el.dataset.name].name = el.value;
        renderPayer();
      });
      rowsBox.querySelectorAll("[data-share]").forEach((el) => el.oninput = () => {
        st2.rows[+el.dataset.share].share = el.value;
        renderHint();
      });
      rowsBox.querySelectorAll("[data-del]").forEach((el) => el.onclick = () => {
        const i = +el.dataset.del;
        st2.rows.splice(i, 1);
        renderRows(Math.min(i, st2.rows.length - 1));
      });
      renderPayer();
      renderHint();
      if (focusIdx >= 0) rowsBox.querySelector(`[data-name="${focusIdx}"]`)?.focus();
    };
    d.querySelectorAll("[data-split]").forEach((b) => b.onclick = () => {
      if (st2.split !== b.dataset.split) {
        st2.split = b.dataset.split;
        renderRows();
      }
    });
    d.querySelector("#shAdd").onclick = () => {
      if (st2.rows.length >= Shared.PEOPLE_MAX) return notice("Limite de participantes", `Use no máximo ${Shared.PEOPLE_MAX} pessoas por despesa.`);
      st2.rows.push({ id: `n${++seq2}`, name: "", share: "" });
      renderRows(st2.rows.length - 1);
    };
    payerBox.addEventListener("change", (e) => {
      if (e.target.name === "payer") st2.payer = e.target.value;
    });
    f2.total.oninput = renderHint;
    renderRows();
    let busy = false;
    f2.onsubmit = (e) => {
      e.preventDefault();
      if (busy) return;
      busy = true;
      setTimeout(() => {
        busy = false;
      }, 250);
      const payerIndex = Math.max(0, st2.rows.findIndex((r) => r.id === st2.payer));
      const before = new Set(list().map((x) => x.id));
      const o = Shared.save(ctx.state, old?.id ?? null, {
        name: f2.name.value,
        total: f2.total.value,
        date: f2.date.value,
        split: st2.split,
        people: st2.rows.map((r) => ({ id: r.id, name: r.name, share: r.share })),
        payerIndex,
        note: f2.note.value,
        receipt: old?.receipt ?? "",
        receiptType: old?.receiptType ?? ""
      });
      if (!o.ok) return notice(o.title, o.message);
      ctx.replace(o.state);
      toast(old ? "Despesa atualizada" : "Despesa salva");
      const nid = old?.id ?? (o.state.shared ?? []).find((x) => !before.has(x.id))?.id;
      if (nid) sharedDetail(nid);
      else closeSheet();
    };
    d.querySelector('[data-act="sheet-delete"]')?.addEventListener("click", () => confirmDelete(old));
  }
  async function confirmDelete(e) {
    if (!await ask("Excluir despesa", `Excluir “${e.name}”, com os pagamentos registrados${e.receipt ? " e o comprovante anexado no celular" : ""}? Isso não pode ser desfeito.`, { ok: "Excluir", danger: true })) return;
    const before = ctx.state;
    ctx.replace(Shared.delete(ctx.state, e.id));
    const after = ctx.state;
    closeSheet();
    toast("Despesa excluída", 6e3, { action: "Desfazer", onAction: () => {
      if (ctx.state === after) {
        ctx.replace(before);
        toast("Despesa restaurada");
      } else notice("Não foi possível desfazer", "Os dados mudaram depois da exclusão.");
    } });
  }
  function sharedDetail(id) {
    const e = find(id);
    if (!e) return notice("Despesa não encontrada", "Ela pode ter sido excluída.");
    const d = openSheet({ title: e.name, subtitle: detailSub(e), body: detailBody(e), back: { label: "Despesas compartilhadas", onClick: () => sharedListSheet() } });
    bindDetail(d, id);
  }
  function detailSub(e) {
    const when = MonthCalendar.dayTitle(e.date, ctx.today).split(", ").slice(1).join(", ") || brDate(e.date);
    return [when, paidBy(e), e.split === SPLIT.EQUAL ? "dividida igualmente" : "valor de cada um"].join(" · ");
  }
  function detailBody(e) {
    const st2 = Shared.summary(e);
    const me = st2.people.find((x) => isMe(x.person.name));
    const debtors = st2.people.filter((x) => !x.isPayer && x.remaining > 0).length;
    const frac = st2.toReceive > 0 ? Math.min(100, st2.received * 100 / st2.toReceive) : 0;
    const summary = `<section class="glass sharedSum" aria-label="Resumo da despesa">
    <div class="sharedSumTop"><div><small>${st2.pending > 0 ? "Falta receber" : "Tudo recebido"}</small><b class="big ${st2.pending > 0 ? "warnTxt" : "green"}">${money(st2.pending)}</b></div>
      <div class="right"><small>Total</small><b>${money(e.total)}</b></div></div>
    ${st2.toReceive > 0 ? `<div class="bar2 sharedBar${hidden() ? " sensitive" : ""}" role="progressbar" aria-label="Recebido" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(frac)}"><i style="width:${frac}%"></i></div>` : ""}
    <div class="sharedSumFoot"><small>${esc(me ? `Sua parte · ${money(me.person.share)}` : SHARED_STATE[st2.state])}</small><small>${esc(debtors === 0 ? "Ninguém deve" : Words.count(debtors, "pessoa deve", "pessoas devem"))}</small></div></section>`;
    const people = st2.people.map((ps) => {
      const mine = isMe(ps.person.name);
      const sub = mine ? `Sua parte: ${money(ps.person.share)}` : ps.isPayer ? `Pagou a despesa · parte: ${money(ps.person.share)}` : `Parte: ${money(ps.owed)} · devolveu ${money(ps.paid)}`;
      const [label, cls] = ps.isPayer || ps.state === "PAID" ? [ps.isPayer ? "Pagou tudo" : "Quitado", "ok"] : ps.remaining > 0 ? [`Deve ${money(ps.remaining)}`, "warn"] : [PERSON_STATE[ps.state], ""];
      const initial = [...ps.person.name.trim()][0]?.toUpperCase() || "?";
      return `<div class="sharedPerson">
      <div class="sharedPersonTop"><span class="avatar${ps.remaining > 0 ? " warn" : ""}" aria-hidden="true">${esc(initial)}</span>
        <span class="meta"><b>${esc(mine ? "Você" : ps.person.name)}</b><small>${esc(sub)}</small></span><span class="statePill ${cls}">${esc(label)}</span></div>
      ${!ps.isPayer && ps.remaining > 0 ? `<div class="sharedPersonActs">${btn("Registrar", { cls: "soft", data: { pay: ps.person.id }, label: `Registrar pagamento de ${mine ? "você" : ps.person.name}` })}
        ${btn("Quitar", { cls: "primary", icon: "check", iconSize: 18, data: { settle: ps.person.id }, label: `Quitar a parte de ${mine ? "você" : ps.person.name}` })}</div>` : ""}</div>`;
    }).join("");
    const pays = [...e.payments].sort((a, b) => a.date < b.date ? 1 : a.date > b.date ? -1 : a.id < b.id ? 1 : a.id > b.id ? -1 : 0).map((p) => {
      const who = Shared.person(e, p.personId)?.name ?? "Participante";
      return `<div class="sharedPay"><span class="meta"><b>${esc(isMe(who) ? "Você" : who)}</b><small>${brDate(p.date)}</small></span><b class="green">${money(p.value)}</b>
      <button type="button" class="btn icon tiny" data-delpay="${attr(p.id)}" aria-label="${attr(`Excluir pagamento de ${who}`)}">${icon("delete", 20)}</button></div>`;
    }).join("");
    const note3 = String(e.note ?? "").trim() || e.receipt ? `<section class="glass sharedBox">${String(e.note ?? "").trim() ? `<h4 class="formHead">Observação</h4><p class="pre">${esc(e.note)}</p>` : ""}
    ${e.receipt ? `<p class="infoBox">${icon("attach-file", 18)}<span>Há uma nota ou comprovante anexado a esta despesa no Finan+ Android. O arquivo fica só no celular, criptografado.</span></p>` : ""}</section>` : "";
    return `${summary}
    <h4 class="subhead">Quem participa</h4><section class="glass sharedPeople">${people}</section>
    ${pays ? `<h4 class="subhead">Pagamentos registrados</h4><section class="glass sharedBox">${pays}</section>` : ""}
    ${note3}
    <h4 class="subhead">Cobrar</h4><section class="glass sharedBox">
      <p class="muted small">Envie a parte de cada pessoa e o que falta. Os valores aparecem mesmo com “Ocultar valores” ligado.</p>
      <div class="btnGrid">${btn("Imagem", { id: "shImg", icon: "share", iconSize: 18, label: "Compartilhar como imagem" })}${btn("PDF", { id: "shPdf", icon: "receipt-long", iconSize: 18, label: "Comprovante em PDF" })}</div>
      <small class="muted">Sem a opção de compartilhar do aparelho, o arquivo é baixado na pasta de downloads do navegador.</small></section>
    <div class="footLinks">${btn("Editar despesa", { id: "shEdit", cls: "link" })}${dangerText("Excluir", { act: "sheet-delete" })}</div>`;
  }
  function bindDetail(d, id) {
    const again = () => {
      const e2 = find(id);
      if (!e2) {
        closeSheet();
        return;
      }
      sheetTitle(d, e2.name, detailSub(e2));
      refresh(d, detailBody(e2), (dd) => bindDetail(dd, id));
    };
    const e = find(id);
    d.querySelectorAll("[data-pay]").forEach((b) => b.onclick = () => sharedPaySheet(id, b.dataset.pay));
    d.querySelectorAll("[data-settle]").forEach((b) => b.onclick = async () => {
      const ps = Shared.summary(find(id)).people.find((x) => x.person.id === b.dataset.settle);
      if (!ps || !await ask("Quitar", `Registrar que ${ps.person.name} devolveu ${money(ps.remaining)} hoje?`, { ok: "Quitar" })) return;
      const o = Shared.settle(ctx.state, id, ps.person.id, ctx.today);
      if (!o.ok) return notice(o.title, o.message);
      ctx.replace(o.state);
      toast("Pagamento registrado");
      again();
    });
    d.querySelectorAll("[data-delpay]").forEach((b) => b.onclick = async () => {
      const cur = find(id), pay = cur?.payments.find((p) => p.id === b.dataset.delpay);
      if (!pay) return;
      const who = Shared.person(cur, pay.personId)?.name ?? "Participante";
      if (!await ask("Excluir pagamento", `Excluir o pagamento de ${money(pay.value)} de ${who}? O valor volta a ficar pendente.`, { ok: "Excluir", danger: true })) return;
      ctx.replace(Shared.deletePayment(ctx.state, id, pay.id));
      toast("Pagamento excluído");
      again();
    });
    d.querySelector("#shEdit").onclick = () => sharedEditor(id);
    d.querySelector('[data-act="sheet-delete"]').onclick = () => confirmDelete(find(id) ?? e);
    const busyBtn = (b, fn) => async () => {
      if (b.disabled) return;
      const label = b.querySelector("span").textContent;
      b.disabled = true;
      b.querySelector("span").textContent = "Gerando…";
      try {
        await fn();
      } catch (err3) {
        console.error(err3);
        notice("Não foi possível gerar o arquivo", "Tente de novo em instantes.");
      } finally {
        b.disabled = false;
        b.querySelector("span").textContent = label;
      }
    };
    const img = d.querySelector("#shImg"), pdf = d.querySelector("#shPdf");
    img.onclick = busyBtn(img, async () => {
      const cur = find(id);
      const blob = await sharedImageBlob(cur);
      await shareOrDownload(blob, Shared.imageName(cur), "image/png", shareText(cur), "Compartilhar despesa");
    });
    pdf.onclick = busyBtn(pdf, async () => {
      const cur = find(id);
      const { bytes } = renderSharedPdf(cur, { appVersion: APP_VERSION });
      await shareOrDownload(new Blob([bytes], { type: "application/pdf" }), Shared.pdfName(cur), "application/pdf", shareText(cur), "Enviar comprovante");
    });
  }
  async function shareOrDownload(blob, name, type, text, title) {
    const file = typeof File === "function" ? new File([blob], name, { type }) : null;
    if (file && navigator.canShare?.({ files: [file] })) {
      try {
        await navigator.share({ files: [file], text, title });
        return;
      } catch (e) {
        if (e?.name === "AbortError") return;
      }
    }
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = name;
    a.rel = "noopener";
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4e3);
    toast(type === "application/pdf" ? "PDF salvo na pasta de downloads" : "Imagem salva na pasta de downloads");
  }
  function sharedPaySheet(expenseId, personId) {
    const e = find(expenseId), ps = e && Shared.summary(e).people.find((x) => x.person.id === personId);
    if (!e || !ps) return notice("Pagamento", "A despesa ou o participante não existe mais.");
    const body = `<form id="payForm" novalidate>
    <p class="muted small">Falta ${money(ps.remaining)} de ${money(ps.owed)}</p>
    ${field("Valor pago (R$)", moneyInput("value", Money.input(ps.remaining)))}
    ${field("Data do pagamento", input("date", ctx.today, { type: "date", required: true }), { hint: "Pode ser parcial: o restante continua pendente." })}
    <div class="sheetActions">${btn("Voltar", { id: "payBack", cls: "soft" })}${btn("Salvar pagamento", { submit: true, cls: "primary" })}</div></form>`;
    const d = openSheet({ title: "Registrar pagamento", subtitle: `${ps.person.name} devolvendo a ${Shared.payer(e)?.name ?? "quem pagou"} · ${e.name}`, body });
    const f2 = d.querySelector("#payForm");
    d.querySelector("#payBack").onclick = () => sharedDetail(expenseId);
    f2.onsubmit = (ev) => {
      ev.preventDefault();
      const o = Shared.addPayment(ctx.state, expenseId, personId, f2.value.value, f2.date.value);
      if (!o.ok) return notice(o.title, o.message);
      ctx.replace(o.state);
      toast("Pagamento registrado");
      sharedDetail(expenseId);
    };
  }

  // js/backupcrypto.js
  var BackupCrypto = {
    FORMAT: "finanplus-backup-cifrado",
    ITER: 31e4,
    MIN_PASSWORD: 8,
    MIN_ITER: 1e5,
    MAX_ITER: 5e6,
    /** o texto é um backup criptografado do Finan+ (só olha o envelope; não precisa da senha) */
    isEncrypted(text) {
      try {
        const o = JSON.parse(String(text).replace(/^﻿/, ""));
        return !!o && typeof o === "object" && o.format === BackupCrypto.FORMAT;
      } catch {
        return false;
      }
    },
    async encrypt(plain, password, iter = BackupCrypto.ITER) {
      const salt = crypto.getRandomValues(new Uint8Array(16)), iv = crypto.getRandomValues(new Uint8Array(12));
      const key = await deriveKey(password, salt, iter);
      const data = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv, tagLength: 128 }, key, new TextEncoder().encode(plain)));
      return JSON.stringify({ format: BackupCrypto.FORMAT, v: 1, kdf: "PBKDF2-HMAC-SHA256", iter, salt: b64e2(salt), cipher: "AES-256-GCM", iv: b64e2(iv), data: b64e2(data) });
    },
    /** devolve o backup JSON de dentro; lança BackupCryptoError com senha errada ou arquivo danificado */
    async decrypt(text, password) {
      let o;
      try {
        o = JSON.parse(String(text).replace(/^﻿/, ""));
      } catch {
        o = null;
      }
      if (!o || typeof o !== "object") throw new BackupCryptoError("Arquivo danificado");
      if (o.format !== BackupCrypto.FORMAT) throw new BackupCryptoError("Não é um backup criptografado do Finan+");
      if (o.v !== 1) throw new BackupCryptoError("Este backup foi feito por uma versão mais nova do Finan+");
      const iter = o.iter;
      if (!Number.isInteger(iter) || iter < BackupCrypto.MIN_ITER || iter > BackupCrypto.MAX_ITER) throw new BackupCryptoError("Arquivo danificado");
      const salt = b64d2(o.salt), iv = b64d2(o.iv), data = b64d2(o.data);
      if (salt.length !== 16 || iv.length !== 12 || data.length < 16) throw new BackupCryptoError("Arquivo danificado");
      const key = await deriveKey(password, salt, iter);
      try {
        return new TextDecoder("utf-8", { fatal: true }).decode(await crypto.subtle.decrypt({ name: "AES-GCM", iv, tagLength: 128 }, key, data));
      } catch {
        throw new BackupCryptoError("Senha incorreta ou arquivo danificado");
      }
    }
  };
  var BackupCryptoError = class extends Error {
  };
  async function deriveKey(password, salt, iter) {
    const base2 = await crypto.subtle.importKey("raw", new TextEncoder().encode(String(password)), "PBKDF2", false, ["deriveKey"]);
    return crypto.subtle.deriveKey({ name: "PBKDF2", hash: "SHA-256", salt, iterations: iter }, base2, { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
  }
  function b64e2(u) {
    let s = "";
    for (let i = 0; i < u.length; i += 32768) s += String.fromCharCode.apply(null, u.subarray(i, i + 32768));
    return btoa(s);
  }
  function b64d2(s) {
    try {
      return typeof s === "string" ? Uint8Array.from(atob(s), (c) => c.charCodeAt(0)) : new Uint8Array(0);
    } catch {
      return new Uint8Array(0);
    }
  }

  // js/debts.js
  var NAMES = DEBT_NAMES;
  var SUFFIX = /\s*\((\d+)\/(\d+)\)\s*$/;
  var cmp3 = (a, b) => a < b ? -1 : a > b ? 1 : 0;
  var Debts = {
    CATEGORY: "Dívidas",
    isDebtCategory: (c) => NAMES.has(Text.fold(c).trim()),
    /** "Mercado Pago (3/10)" → "Mercado Pago" */
    baseName: (desc) => String(desc).replace(SUFFIX, "").trim(),
    /**
     * Dívidas: { name, parcels (por data), next (parcela pendente mais antiga ou null), pendingCount, pendingTotal,
     * paidCount, totalCount (o total do parcelamento quando o lançamento diz, senão o nº de lançamentos), done }.
     * Abertas primeiro, pela próxima parcela; depois pelo nome.
     */
    list(s) {
      const groups = /* @__PURE__ */ new Map();
      for (const t of s.txs) {
        if (t.kind !== "expense" || !isFlow(t) || isCard(t) || !Debts.isDebtCategory(t.category)) continue;
        const k = t.groupId ? "g:" + t.groupId : "d:" + Text.fold(Debts.baseName(t.desc));
        const g = groups.get(k);
        if (g) g.push(t);
        else groups.set(k, [t]);
      }
      const out = [...groups.values()].map((l) => {
        const sorted = l.map((t, i) => [t, i]).sort((a, b) => cmp3(a[0].date, b[0].date) || a[1] - b[1]).map((x) => x[0]);
        const pending2 = sorted.filter((t) => !t.paid);
        const pendingCount = pending2.length;
        return {
          name: Debts.baseName(sorted.at(-1).desc) || Debts.CATEGORY,
          parcels: sorted,
          next: pending2[0] ?? null,
          pendingCount,
          pendingTotal: pending2.reduce((n, t) => n + t.value, 0),
          paidCount: sorted.filter((t) => t.paid).length,
          totalCount: Math.max(sorted.length, ...sorted.map((t) => t.parcelTotal)),
          done: pendingCount === 0
        };
      });
      return out.sort((a, b) => a.done - b.done || cmp3(a.next?.date ?? "￿", b.next?.date ?? "￿") || cmp3(a.name, b.name));
    },
    /** "1 dívida · parcela de R$ 121,40 em 13/11"; sem dívidas abertas: null. */
    summary(s, hide) {
      const open = Debts.list(s).filter((d) => !d.done);
      if (!open.length) return null;
      const n = Words.count(open.length, "dívida", "dívidas");
      let next = null;
      for (const d of open) if (d.next && (!next || d.next.date < next.date)) next = d.next;
      if (!next) return n;
      const v = hide ? "R$ ••••" : Money.format(next.value);
      const dm5 = `${next.date.slice(8, 10)}/${next.date.slice(5, 7)}`;
      return open.length === 1 ? `${n} · parcela de ${v} em ${dm5}` : `${n} · próxima parcela de ${v} em ${dm5}`;
    }
  };

  // js/txform.js
  var digits = (s) => [...s].filter((c) => c >= "0" && c <= "9").join("");
  var AmountInput = {
    /** mais algarismos de reais que isto passam do limite de MAX_ABS_CENTS */
    MAX_INT_DIGITS: 13,
    /**
     * Texto digitado → texto formatado: milhar com ponto, vírgula decimal com até 2 casas.
     * "" → "", "0" → "0", "12,5" → "12,5", "1234,56" → "1.234,56", "1234" → "1.234".
     * Um ponto digitado no fim ("12.") vale como vírgula; os pontos do meio são o agrupamento de milhar
     * que a própria formatação põe, então saem e voltam.
     */
    format(raw) {
      let s = [...String(raw ?? "")].filter((c) => c >= "0" && c <= "9" || c === "," || c === ".").join("");
      if (s.endsWith(".") && !s.includes(",")) s = s.slice(0, -1) + ",";
      s = s.split(".").join("");
      const comma = s.indexOf(",");
      const intDigits = digits(comma >= 0 ? s.slice(0, comma) : s).slice(0, AmountInput.MAX_INT_DIGITS);
      const dec2 = comma >= 0 ? digits(s.slice(comma + 1)).slice(0, 2) : null;
      if (!intDigits && dec2 == null) return "";
      const clean2 = intDigits.replace(/^0+/, "") || "0";
      const grouped = clean2.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
      return dec2 != null ? `${grouped},${dec2}` : grouped;
    },
    /** valor em centavos do texto formatado (null se vazio) */
    cents: (text) => Money.parse(text),
    /** só valor maior que zero pode ser salvo (zero e vazio não) */
    isPositive: (text) => (AmountInput.cents(text) ?? 0) > 0,
    /** digitou algo, mas o valor é zero ("0", "0,00"): é quando o erro discreto aparece embaixo do valor */
    isZeroTyped: (text) => !!text && AmountInput.cents(text) === 0,
    /** valor guardado (centavos) → texto do campo, já formatado ("1.234,56") */
    fromCents: (c) => AmountInput.format(Money.input(c))
  };
  var PAYMENT_LIKE = PAYMENT_LIKE_NAMES;
  var isLegacyCard = (c) => PAYMENT_LIKE.has(Text.fold(String(c ?? "").trim()));
  var cmp4 = (a, b) => a < b ? -1 : a > b ? 1 : 0;
  var isBlank2 = (s) => !String(s ?? "").trim();
  var TxForm = {
    /** cartão é forma de pagamento (campo "Pagar com"), não categoria */
    LEGACY_CARD_CATEGORY: "Cartão de Crédito",
    OTHERS: "Outros",
    /** nome mostrado: lançamento antigo salvo como "Cartão de Crédito" ou "Limite Especial" aparece como "Outros" (o dado não muda) */
    displayCategory: (c) => isLegacyCard(c) ? TxForm.OTHERS : c,
    /** categorias da gaveta: as do tipo, sem as formas de pagamento antigas, sem repetir */
    choices: (cats) => [...new Set(cats.filter((c) => !isLegacyCard(c)))],
    isPaymentLike: (c) => isLegacyCard(c),
    /**
     * Migração das categorias (uma vez, ao abrir): "Cartão de Crédito" e "Limite Especial" saem da lista de despesas;
     * "Empréstimo" vira "Dívidas" (lançamentos, recorrências e limites acompanham o novo nome). Os lançamentos antigos
     * com cartão ou limite especial continuam com o nome salvo e aparecem como "Outros". null = nada a migrar.
     */
    migrate(s) {
      let exp = s.cats.expense, changed = false;
      const cleaned = exp.filter((c) => !isLegacyCard(c));
      if (cleaned.length !== exp.length && cleaned.length) {
        exp = cleaned;
        changed = true;
      }
      let st2 = { ...s, cats: { ...s.cats, expense: exp } };
      const D = Debts.CATEGORY;
      for (const old of exp.filter((c) => Debts.isDebtCategory(c) && c !== D)) {
        if (!st2.cats.expense.includes(D)) {
          const r = Ops.renameCategory(st2, "expense", old, D);
          if (r.ok) st2 = r.state;
        } else {
          let limits;
          if (st2.limits.has(old) && !st2.limits.has(D)) {
            limits = new Map(st2.limits);
            const v = limits.get(old);
            limits.delete(old);
            limits.set(D, v);
          } else {
            limits = new Map(st2.limits);
            limits.delete(old);
          }
          st2 = {
            ...st2,
            cats: { ...st2.cats, expense: st2.cats.expense.filter((c) => c !== old) },
            txs: st2.txs.map((t) => t.kind === "expense" && t.category === old ? { ...t, category: D } : t),
            recurring: st2.recurring.map((r) => r.kind === "expense" && r.category === old ? { ...r, category: D } : r),
            limits
          };
        }
        changed = true;
      }
      return changed ? st2 : null;
    },
    /** Ao trocar Receita/Despesa: a categoria continua se existir no novo tipo (sem diferenciar maiúsculas e acentos); senão "". */
    categoryAfterKindChange: (current, available) => available.find((c) => Text.fold(c) === Text.fold(current) && !isBlank2(current)) ?? "",
    /** busca na gaveta: contém o texto, sem diferenciar maiúsculas e acentos; busca vazia = tudo */
    filter(list2, query) {
      const q = Text.fold(String(query ?? "").trim());
      return q ? list2.filter((c) => Text.fold(c).includes(q)) : list2;
    },
    /**
     * "Usadas recentemente": até [n] categorias do tipo, da usada mais recentemente para a menos (data do lançamento;
     * empate: o gravado depois). Só as que ainda existem em [available]. Reservas para meta e pagamentos de fatura não contam.
     */
    recentCategories(txs, kind, available, n = 4) {
      const ok2 = /* @__PURE__ */ new Map();
      for (const c of available) ok2.set(Text.fold(c), c);
      const out = [];
      const list2 = txs.map((t, i) => [t, i]).filter(([t]) => t.kind === kind && isFlow(t) && !isBlank2(t.category)).sort((a, b) => cmp4(b[0].date, a[0].date) || b[1] - a[1]);
      for (const [t] of list2) {
        const c = ok2.get(Text.fold(t.category));
        if (c != null && !out.includes(c)) out.push(c);
        if (out.length >= n) break;
      }
      return out;
    },
    /**
     * Sugestões de descrição: as mais usadas do tipo (empate: a mais recente), sem repetir. Descrição igual à
     * categoria não entra (é o que o app grava quando a descrição fica em branco).
     */
    descriptionSuggestions(txs, kind, n = 8) {
      const groups = /* @__PURE__ */ new Map();
      txs.forEach((t, i) => {
        if (t.kind !== kind || !isFlow(t) || isRefund(t) || isBlank2(t.desc) || t.desc.trim() === String(t.category).trim()) return;
        const k = Text.fold(t.desc.trim());
        const g = groups.get(k);
        if (g) g.push([t, i]);
        else groups.set(k, [[t, i]]);
      });
      return [...groups.values()].map((g) => {
        let last = g[0];
        for (const x of g) if (cmp4(x[0].date, last[0].date) > 0 || x[0].date === last[0].date && x[1] > last[1]) last = x;
        return { desc: last[0].desc.trim(), count: g.length, date: last[0].date, index: last[1] };
      }).sort((a, b) => b.count - a.count || cmp4(b.date, a.date) || b.index - a.index).slice(0, n).map((x) => x.desc);
    }
  };

  // js/homeadvice.js
  var cmp5 = (a, b) => a < b ? -1 : a > b ? 1 : 0;
  var due = (title, amount, date, category, refId, invoice = false) => ({ title, amount, date, category, refId, invoice });
  var byDateTitle = (a, b) => cmp5(a.date, b.date) || cmp5(a.title, b.title);
  var HomeAdvice = {
    /**
     * Contas a pagar pendentes do mês [ym]: despesas fora do cartão ainda não pagas e faturas em aberto que vencem no
     * mês (no mês atual, também as atrasadas): as mesmas que formam o "A pagar" de Totals.
     */
    monthBills(s, ym, today2) {
      const current = ym === ymOf(today2), first = ymFirst(ym);
      const bills = s.txs.filter((t) => !t.paid && !isCard(t) && t.kind === "expense" && (ymOf(t.date) === ym || current && t.date < first)).map((t) => due(t.desc, t.value, t.date, t.category, t.id));
      const invs = current ? s.cards.flatMap((c) => Finance.cardStatus(s, c, today2).invoices.filter((i) => i.open > 0 && i.due <= ymLast(ym)).map((i) => due(`Fatura ${c.name}`, i.open, i.due, CARD_PAYMENT_CAT, c.id, true))) : MonthCalendar.invoicesDue(s, ym, today2).map((i) => due(`Fatura ${i.cardName}`, i.amount, i.due, CARD_PAYMENT_CAT, i.cardId, true));
      return [...bills, ...invs].sort(byDateTitle);
    },
    /** valores a receber pendentes do mês [ym] (os mesmos do "Falta receber"; com [today] no mês atual, também os atrasados), do mais antigo para o mais novo */
    monthIncome(s, ym, today2 = null) {
      const first = ymFirst(ym), current = today2 != null && ym === ymOf(today2);
      return s.txs.filter((t) => !t.paid && !isCard(t) && t.kind === "income" && (ymOf(t.date) === ym || current && t.date < first)).map((t) => due(t.desc, t.value, t.date, t.category, t.id)).sort((a, b) => cmp5(a.date, b.date) || b.amount - a.amount);
    },
    /** próximo recebimento pendente do mês, para o cartão "Falta receber" (null = tudo recebido) */
    nextIncome: (s, today2) => HomeAdvice.monthIncome(s, ymOf(today2), today2)[0] ?? null,
    /**
     * Risco no próximo dia com contas: soma as contas pendentes até esse dia (atrasadas contam como de hoje); se o
     * saldo de hoje não cobre, devolve { day, bills, balance, missing, income (o maior a receber até lá, ou null), sameDay }.
     * null = sem risco ou sem contas pendentes no mês.
     */
    risk(s, today2) {
      const ym = ymOf(today2);
      const bills = HomeAdvice.monthBills(s, ym, today2);
      if (!bills.length) return null;
      const eff = (d) => d < today2 ? today2 : d;
      const day = bills.map((b) => eff(b.date)).reduce((a, b) => b < a ? b : a);
      const c = bills.filter((b) => eff(b.date) <= day).reduce((n, b) => n + b.amount, 0);
      const balance = Finance.currentBalance(s);
      if (balance >= c) return null;
      let best = null;
      for (const i of HomeAdvice.monthIncome(s, ym, today2)) {
        if (eff(i.date) > day) continue;
        if (!best || i.amount > best.amount || i.amount === best.amount && i.date > best.date) best = i;
      }
      const income = best ? { ...best, date: eff(best.date) } : null;
      return { day, bills: c, balance, missing: c - balance, income, sameDay: income != null && income.date >= day };
    },
    /**
     * Próximos vencimentos do Início, agrupados por data: [{ date, nextMonth (de um mês seguinte: não entra no
     * "Falta pagar" do mês), overdue, items }].
     */
    upcoming(s, today2, limit = 4) {
      const bills = s.txs.filter((t) => !t.paid && !isCard(t) && t.kind === "expense").map((t) => due(t.desc, t.value, t.date, t.category, t.id));
      const invs = s.cards.flatMap((c) => Finance.cardStatus(s, c, today2).invoices.filter((i) => i.open > 0).map((i) => due(`Fatura ${c.name}`, i.open, i.due, CARD_PAYMENT_CAT, c.id, true)));
      const groups = /* @__PURE__ */ new Map();
      for (const d of [...bills, ...invs].sort(byDateTitle).slice(0, Math.max(0, limit))) {
        const g = groups.get(d.date);
        if (g) g.push(d);
        else groups.set(d.date, [d]);
      }
      return [...groups].map(([date, items]) => ({ date, nextMonth: ymOf(date) > ymOf(today2), overdue: date < today2, items }));
    },
    /** linhas do resumo que só repetem o que os cartões de cima já mostram ("faltam … a pagar", "a receber") */
    repeatsCards: (line2) => line2.startsWith("Ainda faltam ") || line2.startsWith("A receber neste mês")
  };

  // js/moneyview.js
  var HIDDEN = "R$ ••••";
  var dm = (d) => `${d.slice(8, 10)}/${d.slice(5, 7)}`;
  var cmp6 = (a, b) => a < b ? -1 : a > b ? 1 : 0;
  var MoneyView = {
    /** faixa da barra de uso do limite */
    BAND: { NORMAL: "NORMAL", ALERT: "ALERT", CRITICAL: "CRITICAL" },
    /** singular ou plural (pt-BR: só 1 é singular) */
    plural: (n, one2, many) => n === 1 ? one2 : many,
    /** % do limite usado, arredondado para baixo (0 quando o limite é zero) */
    pct: (used, limit) => limit <= 0 ? 0 : Math.min(Math.trunc(Math.max(used, 0) * 100 / limit), 2147483647),
    /** até 69%: primária; 70% a 89%: alerta; 90% ou mais: alerta com ícone e negrito */
    band: (pct3) => pct3 >= 90 ? "CRITICAL" : pct3 >= 70 ? "ALERT" : "NORMAL",
    /**
     * Linha de um cartão: { card, invoice (fatura aberta mostrada, a mesma do "Pagar fatura"; null sem fatura), used,
     * available, pct, band, daysToDue (negativo = vencida; null sem fatura), open, dueSoon (≤ 15 dias),
     * alert (vence em até 7 dias ou uso ≥ 90%) }.
     */
    cardRow(s, card2, today2) {
      const st2 = Finance.cardStatus(s, card2, today2);
      const invoice = st2.current && st2.current.open > 0 ? st2.current : null;
      const pct3 = MoneyView.pct(st2.used, card2.limit);
      const daysToDue = invoice ? dayNum(invoice.due) - dayNum(today2) : null;
      return {
        card: card2,
        invoice,
        used: st2.used,
        available: st2.available,
        pct: pct3,
        band: MoneyView.band(pct3),
        daysToDue,
        open: invoice?.open ?? 0,
        dueSoon: daysToDue != null && daysToDue <= 15,
        alert: daysToDue != null && daysToDue <= 7 || pct3 >= 90
      };
    },
    /** cartões pelo vencimento da fatura aberta mais próxima; os sem fatura vão para o fim (pelo nome) */
    cards: (s, today2) => s.cards.map((c) => MoneyView.cardRow(s, c, today2)).sort((a, b) => !a.invoice - !b.invoice || cmp6(a.invoice?.due ?? "", b.invoice?.due ?? "") || cmp6(a.card.name.toLowerCase(), b.card.name.toLowerCase())),
    /** { inAccounts, inGoals, openInvoices } */
    overview: (s, today2) => ({
      inAccounts: s.accounts.reduce((n, a) => n + Finance.accountBalance(s, a), 0),
      inGoals: s.goals.reduce((n, g) => n + g.saved, 0),
      openInvoices: MoneyView.cards(s, today2).reduce((n, r) => n + r.open, 0)
    }),
    /** quanto saiu desta conta para metas e ainda não voltou (lançamentos de reserva da conta) */
    reservedFrom: (s, account2) => Math.max(0, s.txs.filter((t) => isGoal(t) && t.accountId === account2.id).reduce((n, t) => n + (t.kind === "expense" ? t.value : -t.value), 0)),
    /** sufixo do vencimento quando faltam 15 dias ou menos: "· daqui a 12 dias", "· amanhã", "· vence hoje", "· vencida" */
    dueSuffix(days) {
      if (days == null || days > 15) return null;
      if (days < 0) return "· vencida";
      if (days === 0) return "· vence hoje";
      if (days === 1) return "· amanhã";
      return `· daqui a ${days} dias`;
    },
    /** resumo de Metas: "Notebook · R$ 100,00 guardado" ou "2 metas · R$ X guardados" */
    goalsSummary(goals, hide) {
      if (!goals.length) return null;
      const total = hide ? HIDDEN : Money.format(goals.reduce((n, g) => n + g.saved, 0));
      return goals.length === 1 ? `${goals[0].name} · ${total} guardado` : `${goals.length} metas · ${total} guardados`;
    },
    /** resumo de Limites: "3 limites · 1 perto do teto" (perto do teto = 80% ou mais). [limits]/[usage]: Map categoria → centavos */
    limitsSummary(limits, usage) {
      if (!limits.size) return null;
      let near = 0;
      for (const [c, l] of limits) if (l > 0 && (usage.get(c) ?? 0) * 100 >= l * 80) near++;
      return `${limits.size} ${MoneyView.plural(limits.size, "limite", "limites")} · ${near} perto do teto`;
    },
    /** cabeçalho recolhido de Contas: "Contas · R$ 266,88" (+ "· 2 contas" com mais de uma) */
    accountsCollapsed(s, hide) {
      const total = hide ? HIDDEN : Money.format(s.accounts.reduce((n, a) => n + Finance.accountBalance(s, a), 0));
      return `Contas · ${total}` + (s.accounts.length > 1 ? ` · ${s.accounts.length} contas` : "");
    },
    /** cabeçalho recolhido de Cartões: "Cartões · 3 · R$ 979,39 em faturas" */
    cardsCollapsed(s, today2, hide) {
      const total = hide ? HIDDEN : Money.format(MoneyView.cards(s, today2).reduce((n, r) => n + r.open, 0));
      return `Cartões · ${s.cards.length} · ${total} em faturas`;
    },
    /** linha de alerta: "Sofisa 6333 · vence 15/11 · 98% do limite" (só as partes que se aplicam) */
    alertLine(r, hide) {
      const parts = [r.card.name];
      if (r.invoice && r.daysToDue != null && r.daysToDue <= 7) parts.push(r.daysToDue < 0 ? `vencida em ${dm(r.invoice.due)}` : `vence ${dm(r.invoice.due)}`);
      if (r.pct >= 90) parts.push(hide ? "perto do limite" : `${r.pct}% do limite`);
      return parts.join(" · ");
    },
    /** descrição da barra para leitores de tela: "Sofisa 6333, 98% do limite usado, disponível R$ 11,49" */
    barDescription: (r, hide) => hide ? `${r.card.name}, uso do limite oculto` : `${r.card.name}, ${r.pct}% do limite usado, disponível ${Money.format(r.available)}`,
    dm
  };

  // js/screenrules.js
  var HIDDEN2 = "R$ ••••";
  var dm2 = (d) => `${d.slice(8, 10)}/${d.slice(5, 7)}`;
  var ScreenRules = {
    /**
     * A conta do botão "info" do previsto: "Hoje R$ X + R$ Y a receber − R$ Z a pagar = R$ W" (com "− R$ M para
     * metas" quando há aporte planejado). Só aparece quando fecha com os números da tela; null se não fechar.
     * [t] = Totals.month do mês atual.
     */
    forecastMath(t, fmt = Money.format) {
      if (t.opening + t.toReceive - t.toPay - t.goalsPlanned !== t.closing) return null;
      return t.goalsPlanned > 0 ? `Hoje ${fmt(t.opening)} + ${fmt(t.toReceive)} a receber − ${fmt(t.toPay)} a pagar − ${fmt(t.goalsPlanned)} para metas = ${fmt(t.closing)}` : `Hoje ${fmt(t.opening)} + ${fmt(t.toReceive)} a receber − ${fmt(t.toPay)} a pagar = ${fmt(t.closing)}`;
    },
    /** linha de apoio de "Falta receber": "Próximo: R$ X em dd/MM", "Tudo recebido este mês" ou "Nada a receber este mês" */
    receiveNote(s, today2, hide = false) {
      const n = HomeAdvice.nextIncome(s, today2);
      if (n) return `Próximo: ${hide ? HIDDEN2 : Money.format(n.amount)} em ${dm2(n.date < today2 ? today2 : n.date)}`;
      return Finance.monthFlow(s, ymOf(today2)).income > 0 ? "Tudo recebido este mês" : "Nada a receber este mês";
    },
    /** linha de apoio de "Falta pagar": "2 contas até 30/11" ou "Tudo pago neste mês" */
    payNote(s, today2) {
      const ym = ymOf(today2), n = HomeAdvice.monthBills(s, ym, today2).length;
      return n ? `${Words.count(n, "conta", "contas")} até ${dm2(ymLast(ym))}` : "Tudo pago neste mês";
    },
    /**
     * Partes do aviso de risco (o texto do HomeAdvice.risk com os valores marcados): [{ text, tone }] com tone
     * 'neg' (contas e o que falta), 'pos' (o recebimento) ou null. Com [hide], os valores viram "R$ ••••".
     */
    riskParts(r, hide = false) {
      const v = (c) => hide ? HIDDEN2 : Money.format(c);
      const day = String(+r.day.slice(8, 10));
      const P = (text, tone = null) => ({ text, tone });
      if (!r.income) return [P(`No dia ${day} vencem `), P(v(r.bills), "neg"), P(` e seu saldo hoje é ${v(r.balance)}. Faltam `), P(v(r.missing), "neg"), P(" para cobrir essas contas.")];
      const name = String(r.income.title ?? "").trim().toLowerCase() || "recebimento";
      const when = r.sameDay ? " cai no mesmo dia." : ` cai antes, no dia ${+r.income.date.slice(8, 10)}.`;
      return [
        P(`No dia ${day} vencem `),
        P(v(r.bills), "neg"),
        P(` e o ${name} de `),
        P(v(r.income.amount), "pos"),
        P(`${when} Se ele atrasar, seu saldo de ${v(r.balance)} não cobre: faltariam `),
        P(v(r.missing), "neg"),
        P(".")
      ];
    },
    /** rótulo do grupo dos próximos vencimentos: "SÁBADO, 14 DE NOVEMBRO", "EM ATRASO · …", "PRÓXIMO MÊS · 1 DE DEZEMBRO" */
    dueGroupLabel(g, today2) {
      if (g.nextMonth) return `Próximo mês · ${+g.date.slice(8, 10)} de ${MonthCalendar.dayTitle(g.date, today2).split(" de ").slice(1).join(" de ")}`.toUpperCase();
      const t = MonthCalendar.dayTitle(g.date, today2);
      return (g.overdue ? `Em atraso · ${t}` : t).toUpperCase();
    },
    /**
     * Valor do quadradinho do dia no calendário, sempre com sinal: { text, tone: 'red' | 'green' | 'goal' } ou null.
     * Dia só com reserva para meta mostra "−100" no âmbar das metas (retirada: "+100" em verde).
     */
    calDayValue(day) {
      if (!day) return null;
      const hasFlow = day.hasFlow ?? !!(day.income || day.expense), net = day.flowNet ?? day.net ?? 0;
      if (hasFlow) return { text: MonthCalendar.signed(net), tone: net < 0 ? "red" : "green" };
      if (day.goals) return { text: MonthCalendar.signed(-day.goals), tone: day.goals > 0 ? "goal" : "green" };
      return null;
    },
    /** resumo do card "Contas e cartões": "1 conta · 3 cartões" */
    accountsCardsSummary: (s) => [Words.count(s.accounts.length, "conta", "contas"), s.cards.length ? Words.count(s.cards.length, "cartão", "cartões") : null].filter(Boolean).join(" · "),
    /** resumo do card "Metas": "1 meta · R$ 100,00 guardados"; sem metas: null */
    goalsSummary(goals, hide = false) {
      if (!goals.length) return null;
      const total = hide ? HIDDEN2 : Money.format(goals.reduce((n, g) => n + g.saved, 0));
      return `${Words.count(goals.length, "meta", "metas")} · ${total} guardados`;
    },
    /** resumo do card "Limites mensais": "2 limites · 1 perto do teto"; sem limites: "Nenhum limite ainda" */
    limitsSummary: (s, today2) => MoneyView.limitsSummary(s.limits, Finance.budgetUsage(s, ymOf(today2))) ?? "Nenhum limite ainda",
    /** resumo do card "Dívidas" */
    debtsSummary: (s, hide = false) => Debts.summary(s, hide) ?? "Nenhuma dívida em aberto",
    /**
     * Alerta de Meu dinheiro: a primeira meta que vai passar do prazo (pela contribuição mensal) ou cujo prazo já
     * passou. { goal, title, text (ou null) } ou null.
     */
    goalAlert(s, today2, hide = false) {
      for (const g of s.goals) {
        const plan = Finance.goalPlan(g, today2);
        if (plan.done) continue;
        if (plan.pastDue) return { goal: g, title: `O prazo da meta ${g.name} já passou`, text: null };
        if (plan.late && plan.needed != null) return {
          goal: g,
          title: `A meta ${g.name} vai passar do prazo`,
          text: `Para chegar em ${brMonthYear(ymOf(g.deadline))}, guarde ${hide ? HIDDEN2 : Money.format(plan.needed)} por mês.`
        };
      }
      return null;
    },
    /** resumo de "Mais opções" da tela de lançamento: "Conta principal · já paga · à vista" */
    moreSummary({ payName, card: card2, paid, income, reps, refund }) {
      if (refund) return [payName, "estorno"].filter((x) => String(x ?? "").trim()).join(" · ");
      const status = card2 ? "no cartão" : paid ? income ? "já recebida" : "já paga" : income ? "a receber" : "a pagar";
      return [payName, status, reps > 1 ? `${reps}x` : "à vista"].filter((x) => String(x ?? "").trim()).join(" · ");
    },
    /** move o item [from] para a posição [to] (mesma lista, sem perder nenhum); fora dos limites: a lista igual */
    move(list2, from, to) {
      if (from === to || from < 0 || to < 0 || from >= list2.length || to >= list2.length) return list2;
      const out = [...list2];
      const [x] = out.splice(from, 1);
      out.splice(to, 0, x);
      return out;
    },
    /** "Despesas · 8" / "Receitas · 4" */
    catsTab: (kind, n) => `${kind === "income" ? "Receitas" : "Despesas"} · ${n}`
  };

  // js/txscreen.js
  function txScreen(kind = "expense", t = null, o = {}) {
    const s = ctx.state, today2 = ctx.today;
    const choicesOf = (k) => TxForm.choices(ctx.state.cats[k]);
    const recent1 = (k) => TxForm.recentCategories(s.txs, k, choicesOf(k), 1)[0] ?? "";
    const init = {
      kind: t?.kind ?? kind,
      amount: t ? AmountInput.fromCents(t.value) : "",
      date: t?.date ?? o.date ?? today2,
      desc: t?.desc ?? "",
      note: t?.note ?? "",
      accountId: t?.accountId ?? s.accounts[0].id,
      cardId: t?.cardId || s.cards[0]?.id || "",
      useCard: !!t?.cardId,
      refund: !!t && isRefund(t),
      // fatura escolhida à mão (FATURA-DA-COMPRA.md): null = automática pela data
      invoice: t?.invoice ?? null
    };
    const refundCard = !t && o.refundCard && s.cards.some((c) => c.id === o.refundCard) ? o.refundCard : null;
    if (refundCard) Object.assign(init, { cardId: refundCard, useCard: true, refund: true });
    init.category = t?.category ?? o.category ?? recent1(init.kind);
    init.paid = t ? t.paid : Ops.defaultPaid(init.date, today2);
    const st2 = { ...init, paidTouched: false, reps: 1, repsMode: "TOTAL", recurring: false, more: !!refundCard };
    const dirty = () => ["kind", "amount", "category", "date", "desc", "note", "paid", "accountId", "cardId", "useCard", "refund", "invoice"].some((k) => st2[k] !== init[k]) || !t && (st2.reps !== 1 || st2.repsMode !== "TOTAL" || st2.recurring);
    const canClose = async () => !dirty() || await ask("Descartar alterações?", "O que você digitou neste formulário será perdido.", { ok: "Descartar", cancel: "Continuar editando", danger: true });
    const isExp = () => st2.kind === "expense";
    const canCard = () => isExp() && s.cards.length > 0 && (Features.visible(s, "cartoes") || !!t?.cardId);
    const card2 = () => st2.useCard && canCard();
    const refund = () => st2.refund && card2();
    const title = () => t ? "Editar lançamento" : refund() ? "Estorno no cartão" : isExp() ? "Nova despesa" : "Nova receita";
    const payOptions = () => [
      ...s.accounts.map((a) => [`a:${a.id}`, a.name, "account-balance", canCard() ? "Contas" : void 0]),
      ...canCard() ? s.cards.map((c) => [`c:${c.id}`, c.name, "credit-card", "Cartões"]) : []
    ];
    const payValue = () => card2() ? `c:${st2.cardId}` : `a:${st2.accountId}`;
    const payName = () => card2() ? s.cards.find((c) => c.id === st2.cardId)?.name ?? "" : s.accounts.find((a) => a.id === st2.accountId)?.name ?? "";
    const body = `<div class="txScreen">
    <header class="txTop">
      <button type="button" class="txClose" data-close aria-label="Fechar">${icon("close", 24)}</button>
      <h2 id="sheetTitle" class="txTitle">${esc(title())}</h2>
      ${t ? "" : `<button type="button" class="txBill" id="txBill">${icon("receipt-long", 18)}<span>Ler boleto</span></button>`}
    </header>
    <form id="txForm" class="txBody" novalidate>
      ${segmented("kind", [["expense", "Despesa", "arrow-downward"], ["income", "Receita", "arrow-upward"]], st2.kind, { label: "Tipo do lançamento", cls: "txKind" })}
      <label class="amountBox" for="txAmount"><span class="fLabel">Valor</span>
        <span class="amountRow"><span class="cur" aria-hidden="true">R$</span><input id="txAmount" name="amount" inputmode="decimal" autocomplete="off" placeholder="0,00" maxlength="22" value="${attr(st2.amount)}" aria-label="Valor em reais" aria-describedby="txAmtErr"></span>
        <small class="amtErr" id="txAmtErr" role="alert"></small></label>
      <h3 class="fLabel" id="txCatLabel">Categoria</h3><div class="catTiles" id="txCats" role="group" aria-labelledby="txCatLabel"></div>
      <small class="muted catTip">Não achou a categoria? Toque em Todas para buscar ou criar uma nova.</small>
      <h3 class="fLabel" id="txDateLabel">Data</h3><div class="chipRow" id="txDates" role="group" aria-labelledby="txDateLabel"></div>
      <input type="date" id="txDate" class="txDateInput" value="${attr(st2.date)}" aria-label="Escolher a data" hidden>
      <label class="fLabel" for="txDesc">Descrição (opcional)</label>
      <input id="txDesc" name="desc" class="txDesc" maxlength="${Ops.TX_DESC_MAX ?? 200}" autocomplete="off" placeholder="Ex.: mercado da semana" value="${attr(st2.desc)}">
      <div class="sugRow" id="txSug" role="group" aria-label="Descrições mais usadas"></div>
      <div id="catHint"></div>
      <label class="fLabel" for="txNote">Anotações (opcional)</label>
      <textarea id="txNote" name="note" class="txDesc txNote" rows="2" maxlength="${NOTE_MAX}" placeholder="Ex.: troca combinada com a loja até 20/12" aria-describedby="txNoteCount">${esc(st2.note)}</textarea>
      <small class="muted small txNoteCount" id="txNoteCount" aria-live="polite"></small>
      <section class="moreCard glass">
        <button type="button" class="moreHead" id="txMoreBtn" aria-expanded="false" aria-controls="txMore"><span><b>Mais opções</b><small id="txMoreSum"></small></span>${icon("expand-more", 22)}</button>
        <div class="moreBody" id="txMore"${refundCard ? "" : " hidden"}>
          <div id="txPayWrap"></div>
          <label class="switchRow" id="txRefundRow"><span><b>Estorno no cartão</b><small class="muted">Valor devolvido na fatura (ex.: produto com defeito). Abate a fatura e o gasto da categoria.</small></span><input type="checkbox" role="switch" name="refund"${init.refund ? " checked" : ""}></label>
          <div id="txInvWrap"></div>
          <div id="txPaidWrap"><h4 class="fLabel" id="txPaidLabel"></h4><div id="txPaidSeg"></div></div>
          ${t?.scheduledDate ? `<p class="muted small">Data prevista original: ${brDate(t.scheduledDate)}. Ela será restaurada se o lançamento voltar a ficar pendente.</p>` : ""}
          ${t ? "" : `<div id="txRepsWrap">${stepper("reps", "Parcelas", 1, 1, 48, (v) => v === 1 ? "À vista" : `${v}x`)}
            <div id="txRepsMode" hidden>${segmented("repsMode", [["TOTAL", "Valor total"], ["EACH", "Valor de cada parcela"]], "TOTAL", { label: "O valor informado é" })}</div>
            <label class="switchRow"><span><b id="txRepeatLabel"></b></span><input type="checkbox" role="switch" name="recurring"></label></div>`}
        </div>
      </section>
      ${t ? `<div class="txDanger">${dangerText("Excluir lançamento", { id: "txDelete" })}</div>` : ""}
    </form>
    <footer class="txFoot"><button type="submit" form="txForm" class="btn primary txSave" id="txSave"></button></footer>
  </div>`;
    const d = openSheet({ raw: true, cls: "txSheet", body, canClose, focus: t ? ".txClose" : "#txAmount" });
    const f2 = d.querySelector("#txForm"), amt = d.querySelector("#txAmount"), descEl = d.querySelector("#txDesc");
    const drawCats = () => {
      const all = choicesOf(st2.kind), cur = TxForm.displayCategory(st2.category);
      const list2 = [...new Set([cur, ...TxForm.recentCategories(s.txs, st2.kind, all, 4), ...all].filter((c) => String(c ?? "").trim()))].slice(0, 4);
      d.querySelector("#txCats").innerHTML = list2.map((c) => `<button type="button" class="catTile${c === cur ? " on" : ""}" data-cat="${attr(c)}" aria-pressed="${c === cur}"><span class="catTileIc">${icon(catIcon(c), 24)}</span><span class="catTileName">${esc(Words.ordinal(c))}</span></button>`).join("") + `<button type="button" class="catTile" id="txAllCats" aria-haspopup="dialog"><span class="catTileIc">${icon("chevron-right", 24)}</span><span class="catTileName">Todas</span></button>`;
    };
    const drawDates = () => {
      const y = addDays(today2, -1), other = st2.date !== today2 && st2.date !== y;
      const chip = (id, label, on, ic = "") => `<button type="button" class="fchip${on ? " on" : ""}" data-date="${id}" aria-pressed="${on}">${ic ? icon(ic, 18) : ""}<span>${esc(label)}</span></button>`;
      d.querySelector("#txDates").innerHTML = chip("today", "Hoje", st2.date === today2) + chip("yesterday", "Ontem", st2.date === y) + chip("pick", other ? brDate(st2.date) : "Escolher", other, "calendar-month");
    };
    const drawSug = () => {
      const sug = TxForm.descriptionSuggestions(s.txs, st2.kind, 8);
      d.querySelector("#txSug").innerHTML = sug.map((x) => `<button type="button" class="sugChip" data-sug="${attr(x)}">${esc(Words.ordinal(x))}</button>`).join("");
    };
    const drawPay = () => {
      d.querySelector("#txPayWrap").innerHTML = selectField("pay", isExp() ? "Pagar com" : "Receber em", payOptions(), payValue());
      d.querySelector("#txPaidWrap").hidden = card2();
      d.querySelector("#txPaidLabel").textContent = isExp() ? "Situação da despesa" : "Situação da receita";
      d.querySelector("#txPaidSeg").innerHTML = segmented("paid", [["1", isExp() ? "Já paga" : "Já recebida"], ["0", isExp() ? "A pagar" : "A receber"]], st2.paid ? "1" : "0", { label: "Situação" });
      bindSegmented(d, "paid", (v) => {
        st2.paid = v === "1";
        st2.paidTouched = true;
        sync();
      });
    };
    const ymShort2 = (ym) => `${MONTHS_SHORT[ymMonth(ym) - 1]}/${ymYear(ym)}`;
    const drawInv = () => {
      const w = d.querySelector("#txInvWrap"), c = card2() ? card(ctx.state, st2.cardId) : null;
      if (!c || !st2.date) {
        w.innerHTML = "";
        return;
      }
      const auto = Finance.invoiceYm(c, st2.date), cur = st2.invoice ?? auto;
      const opts = [.../* @__PURE__ */ new Set([auto - 1, auto, auto + 1, ...st2.invoice != null ? [st2.invoice] : []])].sort((a2, b) => a2 - b);
      w.innerHTML = `<div class="invHead"><h4 class="fLabel">Fatura</h4>${st2.invoice != null ? '<button type="button" class="linkBtn" id="txInvAuto">Usar automático</button>' : ""}</div>
      <div class="invPick" role="radiogroup" aria-label="Fatura">${opts.map((ym) => {
        const on = ym === cur, due2 = Finance.invoiceDue(c, ym);
        return `<button type="button" class="invOpt${on ? " on" : ""}" role="radio" aria-checked="${on}" data-inv="${ym}"><b>${esc(ymShort2(ym))}</b><small>vence ${due2.slice(8, 10)}/${due2.slice(5, 7)}</small></button>`;
      }).join("")}</div>
      <small class="muted small">${esc(st2.invoice == null ? `Automática: pela data da compra e o fechamento no dia ${c.close}. Se o banco colocou a compra em outra fatura, toque nela.` : `Pela data, entraria na fatura de ${ymShort2(auto)}. O Finan+ vai manter a de ${ymShort2(st2.invoice)}.`)}</small>`;
      for (const b of w.querySelectorAll("[data-inv]")) b.onclick = () => {
        const ym = +b.dataset.inv;
        st2.invoice = ym === auto ? null : ym;
        sync();
      };
      const a = w.querySelector("#txInvAuto");
      if (a) a.onclick = () => {
        st2.invoice = null;
        sync();
      };
    };
    const sync = () => {
      drawInv();
      const pos = AmountInput.isPositive(st2.amount);
      d.querySelector("#txSave").disabled = !pos;
      d.querySelector("#txSave").textContent = refund() ? "Salvar estorno" : isExp() ? "Salvar despesa" : "Salvar receita";
      d.querySelector("#txAmtErr").textContent = AmountInput.isZeroTyped(st2.amount) ? "Informe um valor maior que zero." : "";
      d.querySelector(".amountBox").classList.toggle("inc", !isExp() || refund());
      d.querySelector("#sheetTitle").textContent = title();
      const bill = d.querySelector("#txBill");
      if (bill) bill.hidden = !isExp() || refund();
      d.querySelector("#txMoreSum").textContent = ScreenRules.moreSummary({ payName: payName(), card: card2(), paid: st2.paid, income: !isExp(), reps: st2.reps, refund: refund() });
      d.querySelector("#txRefundRow").hidden = !card2();
      const repsWrap = d.querySelector("#txRepsWrap");
      if (repsWrap) repsWrap.hidden = refund();
      const rl = d.querySelector("#txRepeatLabel");
      if (rl) rl.textContent = isExp() ? "Repetir esta despesa todo mês" : "Repetir esta receita todo mês";
      const rm = d.querySelector("#txRepsMode");
      if (rm) rm.hidden = st2.reps <= 1;
      amt.style.setProperty("--len", Math.max(4, st2.amount.length || 4));
    };
    const categorizers = {};
    const hint = () => {
      var _a;
      const box = d.querySelector("#catHint");
      const c = ctx.device.assistCategory ? categorizers[_a = st2.kind] ?? (categorizers[_a] = new Categorizer(s, st2.kind, ctx.dict)) : null;
      const enabled = !t || st2.desc !== t.desc;
      const g = c && enabled && st2.desc.trim().length >= 2 ? c.suggest(st2.desc) : null;
      if (!g || g.category === st2.category) {
        box.innerHTML = "";
        return;
      }
      const src = g.source === "SAME_DESCRIPTION" ? "pelo que você já lançou" : g.source === "LEARNED" ? "aprendido com seus lançamentos" : "pelo dicionário";
      box.innerHTML = `<div class="catHint">${icon("auto-awesome", 16)}<div><b>Sugestão: ${esc(g.category)}</b><small>${src}</small>${why(g.why)}</div>${btn("Usar", { cls: "primary small", id: "useCat" })}</div>`;
      box.querySelector("#useCat").onclick = () => {
        st2.category = g.category;
        drawCats();
        hint();
      };
    };
    bindSegmented(d, "kind", (v) => {
      if (v === st2.kind) return;
      st2.kind = v;
      st2.category = TxForm.categoryAfterKindChange(st2.category, choicesOf(v)) || recent1(v);
      if (!canCard()) st2.useCard = false;
      drawCats();
      drawSug();
      drawPay();
      hint();
      sync();
    });
    amt.oninput = () => {
      const before = amt.value, caretFromEnd = before.length - (amt.selectionStart ?? before.length);
      st2.amount = AmountInput.format(before);
      if (st2.amount !== before) {
        amt.value = st2.amount;
        const p = Math.max(0, st2.amount.length - caretFromEnd);
        amt.setSelectionRange(p, p);
      }
      sync();
    };
    d.querySelector("#txCats").onclick = async (e) => {
      const b = e.target.closest("[data-cat]");
      if (b) {
        st2.category = b.dataset.cat;
        drawCats();
        hint();
        return;
      }
      if (!e.target.closest("#txAllCats")) return;
      const all = [...new Set([...choicesOf(st2.kind), TxForm.displayCategory(st2.category)].filter((c) => String(c ?? "").trim()))];
      const v = await pickOption({
        title: "Escolher categoria",
        search: true,
        value: TxForm.displayCategory(st2.category),
        options: all.map((c) => ({ value: c, label: Words.ordinal(c), icon: catIcon(c) })),
        footer: { label: "Gerenciar categorias", icon: "sell", value: "\0manage" },
        create: { label: (n) => `Criar categoria “${n}”`, newLabel: "Nova categoria", newSub: "Crie aqui, sem perder o que você já preencheu", placeholder: "Nome da nova categoria" }
      });
      if (typeof v === "string" && v.startsWith(CREATE_PREFIX)) {
        const o2 = Ops.addCategory(ctx.state, st2.kind, v.slice(CREATE_PREFIX.length));
        if (!o2.ok) {
          notice(o2.title, o2.message);
          return;
        }
        ctx.replace(o2.state);
        st2.category = v.slice(CREATE_PREFIX.length).trim().slice(0, 40);
        drawCats();
        hint();
        toast("Categoria criada");
        d.querySelector("#txAllCats")?.focus();
        return;
      }
      if (v === "\0manage") {
        if (await canClose()) {
          closeSheet();
          ctx.catKind = st2.kind;
          ctx.go("money", { page: "categorias" });
        }
        return;
      }
      if (v != null) {
        st2.category = v;
        drawCats();
        hint();
      }
      d.querySelector("#txAllCats")?.focus();
    };
    const dateInput = d.querySelector("#txDate");
    const setDate = (v) => {
      if (!v) return;
      st2.date = v;
      if (!t && !st2.paidTouched) {
        st2.paid = Ops.defaultPaid(v, today2);
        drawPay();
      }
      drawDates();
      sync();
    };
    d.querySelector("#txDates").onclick = (e) => {
      const b = e.target.closest("[data-date]");
      if (!b) return;
      if (b.dataset.date === "today") {
        dateInput.hidden = true;
        setDate(today2);
      } else if (b.dataset.date === "yesterday") {
        dateInput.hidden = true;
        setDate(addDays(today2, -1));
      } else {
        dateInput.hidden = false;
        dateInput.focus();
        try {
          dateInput.showPicker?.();
        } catch {
        }
      }
    };
    dateInput.onchange = () => setDate(dateInput.value);
    descEl.oninput = () => {
      st2.desc = descEl.value;
      hint();
    };
    const noteEl = d.querySelector("#txNote"), noteCount = d.querySelector("#txNoteCount");
    const fitNote = () => {
      noteEl.style.height = "auto";
      noteEl.style.height = `${Math.min(noteEl.scrollHeight + 2, 240)}px`;
      const n = [...noteEl.value].length;
      noteCount.textContent = n >= NOTE_MAX * 0.8 ? `${n} de ${NOTE_MAX} caracteres` : "";
    };
    noteEl.oninput = () => {
      st2.note = noteEl.value;
      fitNote();
    };
    fitNote();
    d.querySelector("#txSug").onclick = (e) => {
      const b = e.target.closest("[data-sug]");
      if (b) {
        st2.desc = b.dataset.sug.slice(0, 200);
        descEl.value = st2.desc;
        hint();
        descEl.focus();
      }
    };
    const moreBtn = d.querySelector("#txMoreBtn");
    moreBtn.onclick = () => {
      st2.more = !st2.more;
      d.querySelector("#txMore").hidden = !st2.more;
      moreBtn.setAttribute("aria-expanded", st2.more);
      moreBtn.classList.toggle("open", st2.more);
    };
    f2.addEventListener("change", (e) => {
      if (e.target.name === "pay") {
        const v = e.target.value;
        if (v.startsWith("c:")) {
          st2.useCard = true;
          st2.cardId = v.slice(2);
        } else {
          st2.useCard = false;
          st2.accountId = v.slice(2);
        }
        d.querySelector("#txPaidWrap").hidden = card2();
        sync();
      } else if (e.target.name === "recurring") {
        st2.recurring = e.target.checked;
      } else if (e.target.name === "refund") {
        st2.refund = e.target.checked;
        sync();
      }
    });
    bindStepper(d, "reps", (v) => v === 1 ? "À vista" : `${v}x`, (v) => {
      st2.reps = v;
      sync();
    });
    bindSegmented(d, "repsMode", (v) => {
      st2.repsMode = v;
    });
    d.querySelector("#txBill")?.addEventListener("click", async () => {
      if (await canClose()) billImportSheet();
    });
    let busy = false;
    f2.onsubmit = (e) => {
      e.preventDefault();
      if (busy || !AmountInput.isPositive(st2.amount)) return;
      busy = true;
      setTimeout(() => {
        busy = false;
      }, 300);
      const cats = ctx.state.cats[st2.kind];
      const cat = String(st2.category ?? "").trim() ? st2.category : cats.find((c) => c === TxForm.OTHERS) ?? cats[0];
      const draft = {
        kind: st2.kind,
        desc: st2.desc,
        note: st2.note,
        value: st2.amount,
        category: cat,
        date: st2.date,
        paid: st2.paid,
        accountId: st2.accountId,
        cardId: card2() ? st2.cardId : "",
        reps: refund() ? 1 : st2.reps,
        repsMode: st2.repsMode,
        recurring: st2.recurring && !refund(),
        refund: refund(),
        invoice: st2.invoice,
        invoiceSet: card2() && st2.invoice !== init.invoice
      };
      const before = ctx.state;
      const r = Ops.saveTx(before, t?.id ?? null, draft, today2);
      if (!r.ok) {
        notice(r.title, r.message);
        return;
      }
      ctx.replace(r.state);
      const after = ctx.state;
      closeSheet();
      toast(draft.refund ? "Estorno salvo" : isExp() ? "Despesa salva" : "Receita salva", 6e3, { action: "Desfazer", onAction: () => {
        if (ctx.state === after) ctx.replace(before);
        else notice("Não foi possível desfazer", "Os dados mudaram depois de salvar.");
      } });
    };
    d.querySelector("#txDelete")?.addEventListener("click", async () => {
      if (!await ask("Excluir lançamento", "Excluir este lançamento?", { ok: "Excluir", danger: true })) return;
      const later = Ops.laterParcels(ctx.state, t.id);
      const before = ctx.state;
      let withLater = false;
      if (later.length) {
        const r = await confirmDlg("Parcelas", `Excluir também ${later.length === 1 ? "a parcela seguinte?" : `as ${later.length} parcelas seguintes?`}`, { ok: "Excluir também", cancel: "Só esta", danger: true });
        if (r == null) return;
        withLater = r === "ok";
      }
      ctx.replace(Ops.deleteTx(ctx.state, t.id, withLater));
      const after = ctx.state;
      closeSheet();
      toast("Lançamento excluído", 6e3, { action: "Desfazer", onAction: () => {
        if (ctx.state === after) ctx.replace(before);
      } });
    });
    drawCats();
    drawDates();
    drawSug();
    drawPay();
    hint();
    sync();
    return d;
  }
  var usesTxScreen = (t) => !t || isFlow(t) && !t.cardPayment;

  // js/editors.js
  var today = () => ctx.today;
  var accOpts = (s) => s.accounts.map((a) => [a.id, a.name, "account-balance"]);
  var cardOpts = (s) => s.cards.map((c) => [c.id, c.name, "credit-card"]);
  var catOpts = (list2) => list2.map((c) => [c, c, catIcon(c)]);
  function apply(o, msg2) {
    if (!o.ok) {
      notice(o.title, o.message);
      return false;
    }
    ctx.replace(o.state);
    closeSheet();
    if (msg2) toast(msg2);
    return true;
  }
  function guard(form, fn) {
    let busy = false;
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (busy) return;
      busy = true;
      try {
        await fn(formData(form), form);
      } finally {
        setTimeout(() => {
          busy = false;
        }, 250);
      }
    });
  }
  var actions = (save2, del) => `<div class="sheetActions">${btn(save2, { submit: true, cls: "primary" })}</div>${del ? `<div class="sheetDanger">${dangerText(del, { act: "sheet-delete" })}</div>` : ""}`;
  var onDelete = (d, fn) => d.querySelector('[data-act="sheet-delete"]')?.addEventListener("click", fn);
  function addChoiceSheet() {
    const row2 = (act, data, ic, cls, title, sub) => `<button type="button" class="choiceRow glass" data-choice="${act}"${data ? ` data-kind="${data}"` : ""}>
    <span class="tile ${cls}" aria-hidden="true">${icon(ic, 22)}</span><span class="meta"><b>${esc(title)}</b><small>${esc(sub)}</small></span>${icon("chevron-right", 20)}</button>`;
    const firstCard = Features.visible(ctx.state, "cartoes") ? ctx.state.cards[0] : null;
    const d = openSheet({ title: "Adicionar movimentação", subtitle: "Escolha o que deseja registrar. Dica: segure o + para lançar uma despesa direto.", body: `<div class="choiceList">
    ${row2("tx", "expense", "arrow-downward", "out", "Despesa", "Dinheiro que saiu")}
    ${row2("tx", "income", "arrow-upward", "in", "Receita", "Dinheiro que entrou")}
    ${firstCard ? row2("refund", "", "north-east", "", "Estorno no cartão", "Valor devolvido na fatura") : ""}
    ${row2("bill", "", "receipt-long", "", "Ler boleto ou fatura", "PDF, linha digitável ou Pix")}
    ${Features.visible(ctx.state, "recorrencias") ? row2("recurring", "", "repeat", "", "Nova recorrência", "Configure uma movimentação que se repete") : ""}
    ${row2("transfer", "", "transfer", "", "Transferência entre contas", "Mova dinheiro de uma conta para outra")}
    ${Features.visible(ctx.state, "compartilhadas") ? row2("shared", "", "group", "", "Despesa compartilhada", "Divida uma conta e veja quem já pagou") : ""}</div>` });
    d.querySelectorAll("[data-choice]").forEach((b) => b.onclick = () => {
      const c = b.dataset.choice;
      if (c === "recurring") recurringEditor();
      else if (c === "shared") sharedEditor();
      else if (c === "transfer") transferEditor();
      else if (c === "refund") txScreen("expense", null, { refundCard: firstCard.id });
      else if (c === "bill") billImportSheet();
      else txEditor(b.dataset.kind);
    });
  }
  function txEditor(kind = "expense", id = null, date = null, o = {}) {
    const s = ctx.state, t = id ? s.txs.find((x) => x.id === id) : null;
    if (id && !t) return;
    if (t && isGoal(t)) return goalMoveView(t);
    if (t && isTransfer(t)) return transferEditor(t.transferId);
    if (usesTxScreen(t)) return txScreen(kind, t, { date, category: o.category });
    const isPayment = !!t?.cardPayment;
    let k = t?.kind ?? kind;
    const startDate = t?.date ?? date ?? today();
    let paid = t ? t.paid : Ops.defaultPaid(startDate, today()), touched = false;
    const cats = (kk) => {
      const l = [...s.cats[kk]];
      if (t && t.kind === kk && !l.includes(t.category)) l.push(t.category);
      return l;
    };
    const titleOf = () => isPayment ? "Pagamento de fatura" : `${t ? "Editar" : "Nova"} ${k === "income" ? "receita" : "despesa"}`;
    const subOf = () => isPayment ? "" : k === "income" ? "Registre uma entrada de dinheiro" : "Registre uma saída de dinheiro";
    const body = `<form id="txForm" novalidate>
    ${isPayment ? `<p class="infoBox">${icon("credit-card", 18)}<span>Este pagamento abate o valor da fatura e da conta, sem registrar uma nova despesa.</span></p>` : `<div class="seg" role="tablist" aria-label="Tipo">${[["expense", "Despesa"], ["income", "Receita"]].map(([v, l]) => `<button type="button" role="tab" data-kind="${v}" class="${k === v ? "selected" : ""}" aria-selected="${k === v}">${l}</button>`).join("")}</div>`}
    ${t ? "" : `<div id="billWrap" class="billShortcut">${btn("Ler fatura ou boleto", { act: "bill", icon: "receipt-long" })}</div>`}
    <div class="formCard valueCard">${field(k === "income" ? "Valor da receita (R$)" : "Valor da despesa (R$)", moneyInput("value", t ? Money.input(t.value) : ""), { id: "valueField" })}</div>
    <div class="formCard">
      <div id="catHint"></div>
      ${selectField("category", "Categoria", catOpts(cats(k)), t?.category ?? s.cats[k][0])}
      ${field("Data", input("date", startDate, { type: "date", required: true }))}
      ${field("Descrição (opcional)", input("desc", t?.desc ?? "", { placeholder: k === "income" ? "Ex.: Salário" : "Ex.: Mercado", max: 200 }))}
      <button type="button" class="btn link moreToggle" id="moreBtn" aria-expanded="false" aria-controls="moreBox"><span>Mais opções</span>${icon("expand-more", 18)}</button>
    </div>
    <div id="moreBox" hidden>
      <div class="formCard"><h4 class="formHead">Detalhes adicionais</h4>
        <div id="payModeWrap">${field("Forma de pagamento", select("payMode", [["account", "Conta / dinheiro"], ["card", "Cartão de crédito"]], t?.cardId ? "card" : "account"))}</div>
        <div id="cardWrap">${selectField("cardId", "Cartão", cardOpts(s), t?.cardId || s.cards[0]?.id || "")}</div>
        <div id="accWrap">${selectField("accountId", isPayment ? "Pago com a conta" : "Conta", accOpts(s), t?.accountId ?? s.accounts[0].id)}</div>
        ${t?.scheduledDate ? `<p class="muted small">Data prevista original: ${brDate(t.scheduledDate)}. Ela será restaurada se o lançamento voltar a ficar pendente.</p>` : ""}
      </div>
      <div class="formCard" id="paidWrap" role="radiogroup" aria-labelledby="paidHead"><h4 class="formHead" id="paidHead"></h4>
        <label class="radioRow"><input type="radio" name="paidSel" value="1"><span id="paidYes"></span></label>
        <label class="radioRow"><input type="radio" name="paidSel" value="0"><span id="paidNo"></span></label>
        <small class="muted" id="paidNote"></small></div>
      ${t ? "" : `<div class="formCard"><h4 class="formHead">Parcelamento e repetição</h4>
        <div class="row2">${field("Número de parcelas", input("reps", "1", { inputmode: "numeric", max: 2 }), { hint: "Até 60" })}
        <div id="repsModeWrap" hidden>${field("O valor informado é", select("repsMode", [["TOTAL", "O total da compra (divide entre as parcelas)"], ["EACH", "O valor de cada parcela"]], "TOTAL"))}</div></div>
        ${check("recurring", "Repetir mensalmente", false, { sub: "Cria uma recorrência a partir desta data" })}</div>`}
    </div>
    <div class="sheetActions">${t ? btn("Excluir lançamento", { act: "sheet-delete", cls: "danger" }) : ""}${btn("", { submit: true, cls: "primary", id: "saveBtn" })}</div></form>`;
    const d = openSheet({ title: titleOf(), subtitle: subOf(), body });
    const f2 = d.querySelector("#txForm");
    const more = d.querySelector("#moreBox"), moreBtn = d.querySelector("#moreBtn");
    const setMore = (open) => {
      more.hidden = !open;
      moreBtn.setAttribute("aria-expanded", open);
      moreBtn.querySelector("span").textContent = open ? "Menos opções" : "Mais opções";
    };
    setMore(!!t);
    moreBtn.onclick = () => setMore(more.hidden);
    const categorizers = {};
    const sug = () => ctx.device.assistCategory && !isPayment ? categorizers[k] ?? (categorizers[k] = new Categorizer(s, k, ctx.dict)) : null;
    const sync = () => {
      const canCard = k === "expense" && s.cards.length > 0 && !isPayment;
      const useCard = canCard && f2.payMode.value === "card";
      d.querySelector("#payModeWrap").hidden = !canCard;
      d.querySelector("#cardWrap").hidden = !useCard;
      d.querySelector("#accWrap").hidden = useCard;
      d.querySelector("#paidWrap").hidden = useCard || isPayment;
      d.querySelector("#accWrap .selectField > span, #accWrap span").textContent = isPayment ? "Pago com a conta" : k === "income" ? "Conta de destino" : "Conta";
      d.querySelector("#paidHead").textContent = k === "income" ? "Situação da receita" : "Situação da despesa";
      d.querySelector("#paidYes").textContent = k === "income" ? "Já recebida" : "Já paga";
      d.querySelector("#paidNo").textContent = k === "income" ? "A receber" : "A pagar";
      f2.querySelector(`input[name=paidSel][value="${paid ? 1 : 0}"]`).checked = true;
      d.querySelector("#paidNote").textContent = paid ? "O valor será considerado no saldo realizado da conta." : "O valor ficará pendente até ser recebido ou pago.";
      d.querySelector("#valueField span").textContent = k === "income" ? "Valor da receita (R$)" : "Valor da despesa (R$)";
      d.querySelector("#saveBtn").innerHTML = `<span>${isPayment ? "Registrar pagamento" : k === "income" ? "Salvar receita" : "Salvar despesa"}</span>`;
      d.querySelector("#sheetTitle").textContent = titleOf();
      const sub = d.querySelector(".dialogHead .dlgMsg");
      if (sub) sub.textContent = subOf();
      f2.desc.placeholder = k === "income" ? "Ex.: Salário" : "Ex.: Mercado";
      const r = d.querySelector("#repsModeWrap");
      if (r) r.hidden = !(parseInt(f2.reps.value, 10) > 1);
      const b = d.querySelector("#billWrap");
      if (b) b.hidden = k !== "expense";
    };
    const hint = () => {
      const box = d.querySelector("#catHint"), c = sug(), desc = f2.desc.value;
      const enabled = !t || desc !== t.desc;
      const g = c && enabled && desc.trim().length >= 2 ? c.suggest(desc) : null;
      if (!g || g.category === f2.category.value) {
        box.innerHTML = "";
        return;
      }
      const src = g.source === "SAME_DESCRIPTION" ? "pelo que você já lançou" : g.source === "LEARNED" ? "aprendido com seus lançamentos" : "pelo dicionário";
      box.innerHTML = `<div class="catHint">${icon("auto-awesome", 16)}<div><b>Sugestão: ${esc(g.category)}</b><small>${src}</small>${why(g.why)}</div>${btn("Usar", { act: "use-cat", data: { cat: g.category }, cls: "primary small" })}</div>`;
      box.querySelector('[data-act="use-cat"]').onclick = () => {
        setSelectOptions(f2, "category", catOpts(cats(k)), g.category);
        hint();
      };
    };
    d.querySelectorAll(".seg button").forEach((b) => b.onclick = () => {
      if (b.dataset.kind === k) return;
      k = b.dataset.kind;
      d.querySelectorAll(".seg button").forEach((x) => {
        x.classList.toggle("selected", x === b);
        x.setAttribute("aria-selected", x === b);
      });
      setSelectOptions(f2, "category", catOpts(cats(k)), f2.category.value);
      sync();
      hint();
    });
    f2.querySelectorAll("input[name=paidSel]").forEach((i) => i.onchange = () => {
      paid = i.value === "1";
      touched = true;
      sync();
    });
    f2.date.onchange = () => {
      if (!t && !touched) {
        paid = Ops.defaultPaid(f2.date.value, today());
        sync();
      }
    };
    d.querySelector('[data-act="bill"]')?.addEventListener("click", () => billImportSheet());
    f2.payMode.onchange = sync;
    if (f2.reps) f2.reps.oninput = () => {
      f2.reps.value = f2.reps.value.replace(/\D/g, "");
      sync();
    };
    f2.desc.oninput = hint;
    f2.category.onchange = hint;
    sync();
    guard(f2, (v) => {
      const useCard = k === "expense" && s.cards.length > 0 && !isPayment && v.payMode === "card";
      const draft = {
        kind: k,
        desc: v.desc,
        value: v.value,
        category: v.category,
        date: v.date,
        paid,
        accountId: v.accountId,
        cardId: useCard ? v.cardId : "",
        reps: parseInt(v.reps || "1", 10) || 1,
        repsMode: v.repsMode || "TOTAL",
        recurring: !!f2.recurring?.checked
      };
      const label = k === "income" ? "Receita" : "Despesa";
      apply(Ops.saveTx(ctx.state, t?.id ?? null, draft, today()), t ? `${label} atualizada` : `${label} salva`);
    });
    onDelete(d, async () => {
      if (!await ask("Excluir lançamento", "Excluir este lançamento?", { ok: "Excluir", danger: true })) return;
      const later = Ops.laterParcels(ctx.state, t.id);
      if (!later.length) {
        ctx.replace(Ops.deleteTx(ctx.state, t.id, false));
        closeSheet();
        toast("Lançamento excluído");
        return;
      }
      const r = await confirmDlg("Parcelas", `Excluir também ${later.length === 1 ? "a parcela seguinte?" : `as ${later.length} parcelas seguintes?`}`, { ok: "Excluir também", cancel: "Só esta", danger: true });
      if (r == null) return;
      ctx.replace(Ops.deleteTx(ctx.state, t.id, r === "ok"));
      closeSheet();
      toast("Lançamento excluído");
    });
  }
  function movesFiltersSheet() {
    const f2 = ctx.moves;
    const body = `<form id="f" novalidate>
    <div class="row2">${field("De", input("from", f2.from || "", { type: "date" }))}${field("Até", input("to", f2.to || "", { type: "date" }))}</div>
    <div class="presetRow">${btn("Este mês", { act: "moves-preset", data: { p: "month" } })}${btn("30 dias", { act: "moves-preset", data: { p: "30" } })}${btn("Tudo", { act: "moves-preset", data: { p: "all" } })}</div>
    <h4 class="fLabel">Situação</h4>${segmented("st", [["", "Todos"], ["paid", "Realizados"], ["pending", "Pendentes"]], f2.st || "", { label: "Situação" })}
    <div class="sheetActions">${btn("Pronto", { submit: true, cls: "primary" })}</div></form>`;
    const d = openSheet({ title: "Período e filtros", subtitle: "O período também vale para o Resumo.", body });
    const form = d.querySelector("#f");
    const sync = () => {
      form.from.value = f2.from || "";
      form.to.value = f2.to || "";
    };
    form.from.onchange = () => {
      f2.from = form.from.value || null;
      f2.all = !f2.from && !f2.to;
      f2.limit = 300;
      ctx.render();
    };
    form.to.onchange = () => {
      f2.to = form.to.value || null;
      f2.all = !f2.from && !f2.to;
      f2.limit = 300;
      ctx.render();
    };
    bindSegmented(form, "st", (v) => {
      f2.st = v;
      f2.limit = 300;
      ctx.render();
    });
    d.addEventListener("click", (e) => {
      if (e.target.closest('[data-act="moves-preset"]')) setTimeout(sync);
    });
    form.onsubmit = (e) => {
      e.preventDefault();
      closeSheet();
    };
  }
  function goalEditor(id = null, pre = null) {
    const s = ctx.state, g = id ? s.goals.find((x) => x.id === id) : null;
    if (id && !g) return;
    let last = null;
    if (g) {
      for (const t of s.txs) if (t.goalId === g.id && t.kind === "expense" && (!last || t.date > last.date)) last = t;
    }
    const acc0 = last && account(s, last.accountId) ? last.accountId : s.accounts[0].id;
    const body = `<form id="f" novalidate>
    ${field("Nome", input("name", g?.name ?? pre?.name ?? "", { max: 60 }))}
    ${field("Valor da meta (R$)", moneyInput("target", g ? Money.input(g.target) : pre?.target > 0 ? Money.input(pre.target) : ""))}
    ${g ? `${field("Guardar ou retirar agora (R$)", moneyInput("move", "", "Ex.: 100 ou -50"), { hint: "Valor negativo retira da meta." })}
      <div class="formCard goalMoveBox" id="moveBox" hidden>
        <label class="switchRow"><span><b id="fromLabel">Tirar da conta</b><small id="fromSub"></small></span><input type="checkbox" role="switch" name="fromAccount" checked></label>
        <div id="goalAccWrap">${selectField("accountId", "Conta", accOpts(s), acc0)}</div></div>` : ""}
    ${field("Prazo (opcional)", input("deadline", g?.deadline ?? "", { type: "date" }))}
    ${field("Contribuição mensal planejada (opcional)", moneyInput("monthly", g?.monthly > 0 ? Money.input(g.monthly) : !g && pre?.monthly > 0 ? Money.input(pre.monthly) : ""))}
    ${actions("Salvar", g ? "Excluir meta" : null)}</form>`;
    const d = openSheet({ title: g ? "Editar meta" : "Nova meta", subtitle: g ? `Guardado até agora: ${money(g.saved)}` : "Dê um nome e um valor ao seu objetivo.", body });
    const f2 = d.querySelector("#f");
    const sync = () => {
      if (!g) return;
      const mv = Money.parse(f2.move.value), on = f2.fromAccount.checked, withdraw = mv != null && mv < 0;
      d.querySelector("#moveBox").hidden = !(mv != null && mv !== 0);
      d.querySelector("#fromLabel").textContent = withdraw ? "Devolver para a conta" : "Tirar da conta";
      d.querySelector("#fromSub").textContent = on ? withdraw ? "O valor volta para o saldo da conta." : "O valor sai do saldo da conta, mas não conta como despesa." : "Só o valor guardado na meta muda; o saldo da conta continua igual.";
      d.querySelector("#goalAccWrap").hidden = !on;
    };
    if (g) {
      f2.move.oninput = sync;
      f2.fromAccount.onchange = sync;
      sync();
    }
    guard(f2, (v) => {
      const mv = g ? Money.parse(v.move ?? "") : null, moving = mv != null && mv !== 0 && !!f2.fromAccount?.checked;
      apply(
        Ops.saveGoal(ctx.state, g?.id ?? null, v.name, v.target, v.move ?? "", v.deadline || null, v.monthly, !!f2.fromAccount?.checked, v.accountId || "", today()),
        moving ? mv > 0 ? "Valor guardado na meta" : "Valor devolvido para a conta" : "Meta salva"
      );
    });
    onDelete(d, async () => {
      const back = Ops.goalFromAccounts(ctx.state, g.id);
      const msg2 = back > 0 ? `Excluir a meta “${g.name}”? ${money(back)} que saíram das contas para ela voltam para a conta.` : `Excluir a meta “${g.name}”?`;
      if (!await ask("Excluir meta", msg2, { ok: "Excluir", danger: true })) return;
      const before = ctx.state;
      ctx.replace(Ops.deleteGoal(ctx.state, g.id, today()));
      const after = ctx.state;
      closeSheet();
      toast(back > 0 ? "Meta excluída · o valor voltou para a conta" : "Meta excluída", 6e3, { action: "Desfazer", onAction: () => {
        if (ctx.state === after) {
          ctx.replace(before);
          toast("Meta restaurada");
        } else notice("Não foi possível desfazer", "Os dados mudaram depois da exclusão.");
      } });
    });
  }
  function goalMoveView(t) {
    const s = ctx.state, goal = s.goals.find((x) => x.id === t.goalId), saved = t.kind === "expense";
    const body = `<div class="goalView">
    <div class="formCard"><b class="goalViewValue ${saved ? "goalTxt" : "green"}">${saved ? "" : "+ "}${money(t.value)}</b>
      <small class="muted">${esc(`${brDate(t.date)} · ${account(s, t.accountId)?.name ?? "Conta"}`)}</small>
      <p class="muted small">${saved ? "Este valor saiu do saldo da conta para a meta. Não conta como despesa, nem nos limites ou no assistente." : "Este valor voltou da meta para o saldo da conta. Não conta como receita."}</p></div>
    <p class="muted small">Para mudar o valor, guarde ou retire pela própria meta.</p>
    <div class="sheetActions">${btn("Excluir lançamento", { act: "sheet-delete", cls: "danger" })}${goal ? btn("Abrir a meta", { id: "openGoal", cls: "primary", icon: "flag", iconSize: 18 }) : ""}</div></div>`;
    const d = openSheet({ title: saved ? "Guardado na meta" : "Retirado da meta", subtitle: goal?.name ?? "Meta excluída", body });
    d.querySelector("#openGoal")?.addEventListener("click", () => goalEditor(goal.id));
    onDelete(d, async () => {
      const what = !goal ? "O saldo da conta volta ao que era antes deste lançamento." : saved ? `O valor guardado na meta diminui ${money(t.value)} e volta para o saldo da conta.` : `O valor guardado na meta aumenta ${money(t.value)} e sai de novo do saldo da conta.`;
      if (!await ask("Excluir lançamento", what, { ok: "Excluir", danger: true })) return;
      ctx.replace(Ops.deleteTx(ctx.state, t.id, false));
      closeSheet();
      toast("Lançamento excluído");
    });
  }
  function transferEditor(transferId = null, o = {}) {
    const s = ctx.state, l = transferId ? Transfers.legs(s, transferId) : null;
    if (transferId && !l) return notice("Transferência", "Transferência não encontrada.");
    if (!l && s.accounts.length < 2) return notice("Uma conta só", "Cadastre outra conta em Meu dinheiro para transferir entre elas.");
    const from = l?.fromId ?? o.fromId ?? s.accounts[0].id;
    const to = l?.toId ?? (s.accounts.find((a) => a.id !== from) ?? s.accounts[1]).id;
    const desc = l && l.out.desc !== "Transferência" ? l.out.desc : "";
    const body = `<form id="trForm" novalidate>
    <div class="formCard valueCard">${field("Valor (R$)", moneyInput("value", l ? Money.input(l.value) : ""))}</div>
    <div class="formCard transferAccounts">
      ${selectField("fromId", "De", accOpts(s), from, { title: "Conta de origem" })}
      <div class="transferSwap">${btn("", { id: "trSwap", icon: "swap-horiz", label: "Inverter as contas", cls: "icon small" })}</div>
      ${selectField("toId", "Para", accOpts(s), to, { title: "Conta de destino" })}
    </div>
    <div class="formCard">${field("Data", input("date", l?.date ?? today(), { type: "date", required: true }))}
      ${field("Descrição (opcional)", input("desc", desc, { max: 200, placeholder: "Transferência" }))}</div>
    <p class="infoBox">${icon("info", 18)}<span>O valor sai de uma conta e entra na outra. Não conta como receita nem despesa, nem nos limites, relatórios ou no assistente.</span></p>
    ${actions(l ? "Salvar" : "Transferir", l ? "Excluir transferência" : null)}</form>`;
    const d = openSheet({ title: l ? "Editar transferência" : "Transferência entre contas", subtitle: l ? Transfers.route(s, l) : "Mova dinheiro entre as suas contas.", body });
    d.querySelector("#trSwap").onclick = () => {
      const f2 = d.querySelector('input[name="fromId"]').value, t = d.querySelector('input[name="toId"]').value;
      setSelectValue(d, "fromId", t, false);
      setSelectValue(d, "toId", f2, false);
    };
    guard(d.querySelector("#trForm"), (v) => apply(Ops.saveTransfer(ctx.state, l?.id ?? null, v.fromId, v.toId, v.value, v.date, v.desc, today()), l ? "Transferência salva" : "Transferência registrada"));
    onDelete(d, async () => {
      if (!await ask("Excluir transferência", `Os dois lados (${Transfers.route(ctx.state, l)}, ${money(l.value)}) serão excluídos e os saldos voltam ao que eram.`, { ok: "Excluir", danger: true })) return;
      ctx.replace(Ops.deleteTx(ctx.state, l.out.id, false));
      closeSheet();
      toast("Transferência excluída");
    });
  }
  function accountEditor(id = null) {
    const s = ctx.state, a = id ? account(s, id) : null;
    const body = `<form id="f" novalidate>${field("Nome", input("name", a?.name ?? "", { max: 40 }))}
    ${field("Saldo inicial (R$)", moneyInput("initial", a ? Money.input(a.initial) : "0,00"))}${actions("Salvar", a && s.accounts.length > 1 ? "Excluir conta" : null)}</form>`;
    const d = openSheet({ title: a ? "Editar conta" : "Nova conta", subtitle: "O saldo inicial entra no saldo atual.", body });
    guard(d.querySelector("#f"), (v) => apply(Ops.saveAccount(ctx.state, a?.id ?? null, v.name, v.initial), "Conta salva"));
    onDelete(d, async () => {
      const o = Ops.deleteAccount(ctx.state, a.id);
      if (!o.ok) return notice(o.title, o.message);
      if (await ask("Excluir conta", `Excluir a conta “${a.name}”?`, { ok: "Excluir", danger: true })) {
        ctx.replace(o.state);
        closeSheet();
      }
    });
  }
  function cardEditor(id = null) {
    const c = id ? card(ctx.state, id) : null;
    const body = `<form id="f" novalidate>${field("Nome", input("name", c?.name ?? "", { max: 40 }))}
    ${field("Limite (R$)", moneyInput("limit", c ? Money.input(c.limit) : ""))}
    <div class="row2">${field("Fecha dia", input("close", String(c?.close ?? 5), { inputmode: "numeric", max: 2 }))}${field("Vence dia", input("due", String(c?.due ?? 12), { inputmode: "numeric", max: 2 }))}</div>
    ${c ? `<div class="billShortcut">${btn("Ler a fatura deste cartão (PDF)", { act: "bill", icon: "receipt-long" })}</div>
      <p class="hint billPw" hidden><span>Senha do PDF da fatura lembrada neste aparelho.</span>${btn("Esquecer senha", { act: "forget-pw", cls: "danger small" })}</p>` : ""}
    ${actions("Salvar", c ? "Excluir cartão" : null)}</form>`;
    const d = openSheet({ title: c ? "Editar cartão" : "Novo cartão", subtitle: "Compras feitas após o dia de fechamento entram na fatura seguinte.", body });
    guard(d.querySelector("#f"), (v) => apply(Ops.saveCard(ctx.state, c?.id ?? null, v.name, v.limit, v.close, v.due), "Cartão salvo"));
    if (c) {
      d.querySelector('[data-act="bill"]').onclick = () => billImportSheet({ cardId: c.id });
      const pwRow = d.querySelector(".billPw");
      cardHasBillPassword(c.id).then((has) => {
        pwRow.hidden = !has;
      });
      pwRow.querySelector('[data-act="forget-pw"]').onclick = async () => {
        await forgetBillPassword(c.id);
        pwRow.hidden = true;
        toast("Senha esquecida");
      };
    }
    onDelete(d, async () => {
      const o = Ops.deleteCard(ctx.state, c.id);
      if (!o.ok) return notice(o.title, o.message);
      if (await ask("Excluir cartão", `Excluir o cartão “${c.name}”?`, { ok: "Excluir", danger: true })) {
        ctx.replace(o.state);
        forgetBillPassword(c.id);
        closeSheet();
      }
    });
  }
  function payInvoiceEditor(cardId) {
    const s = ctx.state, c = card(s, cardId), cur = c && Finance.cardStatus(s, c, today()).current;
    if (!c || !cur) return notice("Fatura", "Não há fatura em aberto neste cartão.");
    const body = `<form id="f" novalidate>${field("Valor pago (R$)", moneyInput("value", Money.input(cur.open)))}
    ${selectField("accountId", "Pago com a conta", accOpts(s), s.accounts[0].id)}
    ${field("Data do pagamento", input("date", today(), { type: "date" }))}${actions("Registrar pagamento")}</form>`;
    const d = openSheet({ title: `Pagar fatura · ${c.name}`, subtitle: `Fatura de ${brMonthLabel(cur.ym)} · vence ${brDate(cur.due)} · em aberto ${money(cur.open)}`, body });
    guard(d.querySelector("#f"), (v) => apply(Ops.payInvoice(ctx.state, c.id, v.value, v.accountId, v.date), "Pagamento registrado"));
  }
  function recurringEditor(id = null) {
    const s = ctx.state, r = id ? s.recurring.find((x) => x.id === id) : null;
    let k = r?.kind ?? "expense";
    const cats = (kk) => {
      const l = [...s.cats[kk]];
      if (r && r.kind === kk && !l.includes(r.category)) l.push(r.category);
      return l;
    };
    const body = `<form id="f" novalidate>${field("Descrição", input("desc", r?.desc ?? "", { max: 120 }))}
    ${field("Valor (R$)", moneyInput("value", r ? Money.input(r.value) : ""))}
    ${segmented("kind", [["expense", "Despesa"], ["income", "Receita"]], k, { label: "Tipo" })}
    ${field("Dia do mês", input("day", String(r?.day ?? 1), { inputmode: "numeric", max: 2 }))}
    ${selectField("category", "Categoria", catOpts(cats(k)), r?.category ?? s.cats[k][0])}
    ${selectField("accountId", "Conta", accOpts(s), r?.accountId ?? s.accounts[0].id)}
    <div id="recCard">${s.cards.length ? selectField("cardId", "Cartão (opcional)", [["", "Nenhum (debita da conta)", "account-balance"], ...cardOpts(s)], r?.cardId ?? "") : ""}</div>
    ${r ? check("active", "Ativa", r.active, { sub: "Pausada não gera novos lançamentos" }) : field("Começa em", input("start", today(), { type: "date" }))}
    ${actions("Salvar", r ? "Excluir recorrência" : null)}</form>`;
    const d = openSheet({ title: r ? "Editar recorrência" : "Nova recorrência", subtitle: "Cria um lançamento pendente por mês, a partir da data de início.", body });
    const f2 = d.querySelector("#f");
    const sync = () => {
      const w = d.querySelector("#recCard");
      if (w) w.hidden = k !== "expense";
    };
    bindSegmented(f2, "kind", (v) => {
      k = v;
      setSelectOptions(f2, "category", catOpts(cats(k)), f2.category.value);
      sync();
    });
    sync();
    guard(f2, (v) => apply(Ops.saveRecurring(ctx.state, r?.id ?? null, k, v.desc, v.value, v.day, v.category, v.accountId, k === "expense" ? v.cardId ?? "" : "", r ? !!f2.active.checked : true, v.start || null, today()), "Recorrência salva"));
    onDelete(d, async () => {
      if (await ask("Excluir recorrência", "Excluir esta recorrência? Os lançamentos já criados serão mantidos.", { ok: "Excluir", danger: true })) {
        ctx.replace(Ops.deleteRecurring(ctx.state, r.id));
        closeSheet();
      }
    });
  }
  function limitEditor(current = null) {
    const s = ctx.state;
    const cats = current != null && !s.cats.expense.includes(current) ? [...s.cats.expense, current] : s.cats.expense;
    const body = `<form id="f" novalidate>${selectField("category", "Categoria", catOpts(cats), current ?? s.cats.expense[0])}
    ${field("Valor mensal (R$)", moneyInput("value", current != null && s.limits.has(current) ? Money.input(s.limits.get(current)) : ""))}${actions("Salvar", current != null ? "Excluir limite" : null)}</form>`;
    const d = openSheet({ title: current == null ? "Novo limite" : "Editar limite", subtitle: "Valor máximo mensal da categoria. Despesas pendentes do mês também contam.", body });
    guard(d.querySelector("#f"), (v) => apply(Ops.saveLimit(ctx.state, current, v.category, v.value), "Limite salvo"));
    onDelete(d, async () => {
      if (await ask("Excluir limite", `Excluir o limite de “${current}”?`, { ok: "Excluir", danger: true })) {
        ctx.replace(Ops.deleteLimit(ctx.state, current));
        closeSheet();
      }
    });
  }
  function download(name, data, type) {
    const blob = data instanceof Blob ? data : new Blob([data], { type });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = name;
    a.rel = "noopener";
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4e3);
  }
  function exportCsv() {
    download(`lancamentos-${today()}.csv`, Csv.build(ctx.state), "text/csv;charset=utf-8");
    toast("CSV exportado");
  }
  function exportBackup() {
    const meta = { app: "Finan+", version: BACKUP_VERSION, appVersion: `web ${APP_VERSION}`, createdAt: (/* @__PURE__ */ new Date()).toISOString() };
    download(`backup-finan-plus-${today()}.json`, toJson(ctx.state, meta), "application/json");
    toast("Backup salvo");
  }
  function pickFile(accept) {
    return new Promise((resolve) => {
      const i = document.createElement("input");
      i.type = "file";
      i.accept = accept;
      i.hidden = true;
      i.onchange = () => {
        resolve(i.files[0] || null);
        i.remove();
      };
      i.oncancel = () => {
        resolve(null);
        i.remove();
      };
      document.body.append(i);
      i.click();
    });
  }
  async function readBackupFile(file) {
    if (file.size > 30 * 1024 * 1024) throw new BackupError("Arquivo grande demais");
    let text = await file.text();
    if (BackupCrypto.isEncrypted(text)) {
      for (; ; ) {
        const pw = await promptDlg("Backup criptografado", "Esta é uma cópia do backup automático. Digite a senha do backup.", { label: "Senha do backup", type: "password", max: 128 }, { ok: "Abrir" });
        if (pw == null) return null;
        try {
          text = await BackupCrypto.decrypt(text, pw);
          break;
        } catch (e) {
          if (/Senha incorreta/.test(e?.message)) {
            await notice("Senha incorreta", "A senha não abre esta cópia (ou o arquivo está danificado). Tente de novo.");
            continue;
          }
          throw new BackupError(e?.message || "Arquivo danificado");
        }
      }
    }
    return parseBackup(text);
  }
  async function restoreBackup() {
    const file = await pickFile("application/json,.json");
    if (!file) return;
    let n;
    try {
      n = await readBackupFile(file);
      if (!n) return;
    } catch (e) {
      return notice("Não foi possível restaurar", "Arquivo de backup inválido ou danificado. Nada foi alterado." + (e instanceof BackupError ? `
(${e.message})` : ""));
    }
    const st2 = n.state, bad = n.droppedTotal;
    const ok2 = await ask("Revisar restauração", `Backup com ${st2.txs.length} lançamentos, ${st2.accounts.length} contas, ${st2.cards.length} cartões e ${st2.goals.length} metas.` + (bad > 0 ? `
${bad === 1 ? "1 item inválido será ignorado." : `${bad} itens inválidos serão ignorados.`}` : "") + "\nSubstituir os dados atuais? O PIN deste aparelho é mantido.", { ok: "Substituir", danger: true });
    if (!ok2 || ctx.locked) return;
    const [g] = Finance.generateRecurring(st2, today());
    ctx.replace(g);
    toast("Backup restaurado");
  }
  function pdfDialog() {
    const s = ctx.state, t = today();
    const dates = s.txs.map((x) => x.date).sort();
    const first = dates[0] ?? null, last = dates.at(-1) ?? null;
    let [from, to] = ctx.moves.from && ctx.moves.to ? [ctx.moves.from, ctx.moves.to] : preset("mes", t, first, last);
    const body = `<form id="f" novalidate>
    <p class="muted small">Resumo com receitas, despesas e saldo, gráfico por categoria, evolução mensal, maiores despesas, contas, metas e a lista de lançamentos do período.</p>
    <div class="presetRow" id="pdfPresets">${PRESETS.map(([k, l]) => `<button type="button" data-p="${k}">${l}</button>`).join("")}</div>
    <div class="row2">${field("De", input("from", from, { type: "date" }))}${field("Até", input("to", to, { type: "date" }))}</div>
    ${check("withTxs", "Incluir a lista de lançamentos", true, { sub: "Todos os lançamentos do período, inclusive pendentes" })}
    ${ctx.device.accumulateBalance ? '<p class="muted small">Com “Acumular saldo entre os meses” ligado, o PDF mostra o saldo anterior, o saldo acumulado e a coluna Acumulado.</p>' : ""}
    <p class="muted small" id="pdfPreview"></p>
    <p class="infoBox warnBox">${icon("warning", 18)}<span>O PDF mostra os valores mesmo com “Ocultar valores” ligado e não é criptografado: guarde em local seguro e cuidado ao compartilhar.</span></p>
    ${actions("Gerar PDF")}</form>`;
    const d = openSheet({ title: "Relatório em PDF", body });
    const f2 = d.querySelector("#f");
    const upd = () => {
      const a = f2.from.value, b = f2.to.value, p = d.querySelector("#pdfPreview");
      d.querySelectorAll("#pdfPresets button").forEach((x) => {
        const [pa, pb] = preset(x.dataset.p, t, first, last);
        x.setAttribute("aria-pressed", pa === a && pb === b);
        x.classList.toggle("selected", pa === a && pb === b);
      });
      if (!a || !b || b < a) {
        p.textContent = "";
        return;
      }
      const r = buildReport(ctx.state, a, b, t, !!ctx.device.accumulateBalance);
      p.textContent = `${Words.count(r.txs.length, "lançamento", "lançamentos")} · receitas ${money(r.income)} · despesas ${money(r.expense)} · saldo ${money(r.balance)}` + (r.accumulated != null ? ` · saldo acumulado ${money(r.accumulated)}` : "");
    };
    d.querySelectorAll("#pdfPresets button").forEach((b) => b.onclick = () => {
      [from, to] = preset(b.dataset.p, t, first, last);
      f2.from.value = from;
      f2.to.value = to;
      upd();
    });
    f2.from.onchange = f2.to.onchange = upd;
    upd();
    guard(f2, (v) => {
      if (!v.from || !v.to) return notice("Período incompleto", "Escolha as datas inicial e final.");
      if (v.to < v.from) return notice("Período inválido", "A data final deve ser igual ou posterior à inicial.");
      try {
        const r = buildReport(ctx.state, v.from, v.to, today(), !!ctx.device.accumulateBalance);
        const { bytes } = renderPdf(r, ctx.state, { includeTransactions: !!f2.withTxs.checked, appVersion: APP_VERSION });
        download(reportFileName(v.from, v.to), new Blob([bytes], { type: "application/pdf" }));
        closeSheet();
        notice("PDF gerado", `Relatório de ${brDate(v.from)} a ${brDate(v.to)} salvo na pasta de downloads do navegador.`);
      } catch (e) {
        console.error(e);
        notice("Não foi possível gerar o PDF", "Tente de novo com outro período.");
      }
    });
  }
  async function renameCategory(kind, cat) {
    const n = await promptDlg("Renomear categoria", `Lançamentos, recorrências e limites de “${cat}” passam a usar o novo nome.`, { label: "Novo nome", value: cat, max: 40 });
    if (n == null) return;
    const o = Ops.renameCategory(ctx.state, kind, cat, n);
    if (!o.ok) return notice(o.title, o.message);
    ctx.replace(o.state);
  }
  async function deleteCategory(kind, cat) {
    const chk = Ops.checkDeleteCategory(ctx.state, kind, cat);
    if (!chk.ok) return notice(chk.title, chk.message);
    const used = Ops.categoryUseCount(ctx.state, kind, cat);
    const msg2 = used > 0 ? `Excluir “${cat}” da lista de categorias? ${used === 1 ? "1 lançamento antigo continuará" : `${used} lançamentos antigos continuarão`} com essa categoria no histórico.` : `Excluir a categoria “${cat}”?`;
    if (await ask("Excluir categoria", msg2, { ok: "Excluir", danger: true })) ctx.replace(Ops.deleteCategory(ctx.state, kind, cat));
  }
  var pinInput = (label) => ({ label, type: "password", inputmode: "numeric", max: 8 });
  async function setPin() {
    const d = ctx.device;
    if (d.pinHash) {
      const cur = await promptDlg("Trocar PIN", "Digite o PIN atual.", pinInput("PIN atual"), { ok: "Continuar" });
      if (cur == null) return;
      if (!(await verifyPin(cur, d.pinHash)).ok) return notice("PIN incorreto", "O PIN não foi alterado.");
    }
    const p1 = await promptDlg("Definir PIN", "Use de 4 a 8 números.", pinInput("Novo PIN"), { ok: "Continuar" });
    if (p1 == null) return;
    if (!pinValidFormat(p1)) return notice("PIN inválido", "Use de 4 a 8 números.");
    const p2 = await promptDlg("Confirmar PIN", "Digite o PIN de novo.", pinInput("Repita o PIN"), { ok: "Ativar PIN" });
    if (p2 == null) return;
    if (p1 !== p2) return notice("PIN não definido", "Os PINs não conferem.");
    try {
      ctx.setDevice({ pinHash: await hashPin(p1), pinFails: 0, pinWaitUntil: 0 });
      notice("PIN ativado", "O PIN será pedido ao abrir o Finan+. Se esquecer o PIN, só será possível recuperar os dados com um backup.");
    } catch (e) {
      notice("PIN não definido", e.message);
    }
  }
  async function removePin() {
    const p = await promptDlg("Remover PIN", "Digite o PIN atual para confirmar.", pinInput("PIN atual"), { ok: "Remover" });
    if (p == null) return;
    if ((await verifyPin(p, ctx.device.pinHash)).ok) {
      ctx.setDevice({ pinHash: "" });
      ctx.replace({ ...ctx.state, autoLock: 0 });
      toast("PIN removido");
    } else notice("Não foi possível remover", "PIN incorreto.");
  }
  var SHORTCUTS = [
    ["Lançamentos", [["N  ·  Ctrl+N", "Nova despesa"], ["R  ·  Ctrl+Shift+N", "Nova receita"], ["M  ·  Ctrl+M", "Nova meta"], ["/  ·  Ctrl+F", "Buscar lançamentos"], ["K  ·  Ctrl+K", "Perguntar ao assistente"]]],
    ["Navegação", [["1 … 6  ·  Ctrl+1 … 6", "Início, Lançamentos, Meu dinheiro, Resumo, Assistente, Ajustes"], ["Ctrl+,", "Ajustes"], ["Esc", "Fechar a janela aberta"]]],
    ["Privacidade e dados", [["H  ·  Ctrl+H", "Ocultar ou mostrar valores"], ["Ctrl+L", "Bloquear agora (com PIN)"], ["Ctrl+P", "Relatório em PDF"], ["Ctrl+E", "Exportar CSV"], ["Ctrl+S", "Salvar backup JSON"], ["Ctrl+O", "Restaurar backup"]]],
    ["Geral", [["?  ·  Ctrl+/", "Atalhos de teclado"]]]
  ];
  function shortcutsDialog() {
    const mac = /Mac|iPhone|iPad/.test(navigator.platform || "");
    const k = (s) => esc(mac ? s.replace(/Ctrl/g, "⌘") : s);
    openSheet({
      title: "Atalhos de teclado",
      subtitle: "As teclas simples funcionam fora dos campos de texto. Numa aba comum do navegador, alguns atalhos com Ctrl são do próprio navegador; no app instalado, todos funcionam. Com uma janela aberta, os atalhos esperam até ela fechar.",
      wide: true,
      body: `<div class="shortcuts">${SHORTCUTS.map(([g, l]) => `<section><h4 class="subhead">${esc(g)}</h4>${l.map(([a, b]) => `<div class="sc"><span>${esc(b)}</span><kbd>${k(a)}</kbd></div>`).join("")}</section>`).join("")}</div>`
    });
  }
  function whatsNew() {
    const items = [
      "1.9.0 — visual novo (como no app Android 1.19): cartões mais arredondados, botões em pílula e, no Início, o saldo num cartão de vidro na cor de ação, com atalhos redondos para Despesa, Receita, Transferir e Ler boleto. Na tela de despesa e receita, as categorias viraram quadradinhos com ícone. Nenhuma função mudou de lugar.",
      "1.9.0 — criar categoria sem perder o lançamento: na lista Todas das categorias, busque um nome que não existe e toque em Criar categoria, ou use Nova categoria no topo. O valor, a data e o resto continuam preenchidos.",
      "1.9.0 — Ajustes abre com um círculo que cresce da engrenagem do Início, e o deslize entre abas para em Resumo. A doação por Pix virou um item próprio, Ajustes › Aplicativo › Apoiar o Finan+.",
      "1.8.0 — navegação com o + no centro (como no app Android 1.15): no celular, a barra tem Início, Lançamentos, o + no centro, Meu dinheiro e Resumo, e Ajustes vai para a engrenagem no topo do Início.",
      "1.8.0 — recursos do app (como no Android 1.16): em Ajustes › Recursos do app dá para ocultar o que você não usa, como Metas, Cartões ou Calendário. Ocultar só tira da tela: nada é apagado e nenhuma conta muda. A escolha vai no backup e vale nos dois apps.",
      "1.8.0 — apoiar o Finan+: em Ajustes › Sobre, uma seção discreta para doar por Pix de qualquer valor, com QR Code e botões para copiar o código ou a chave.",
      "1.7.0 — anotações nos lançamentos: um campo livre na tela de despesa e receita para observações além da descrição (aparecem na lista e entram na busca, no backup e no CSV).",
      '1.7.0 — paridade com o app Android 1.14: estorno no cartão (botão "Lançar estorno neste cartão" no detalhe do cartão ou interruptor "Estorno no cartão" na nova despesa; abate a fatura, volta para o limite e abate o gasto da categoria, sem mexer no saldo das contas) e aviso ao criar categoria de despesa com nome de dívida ou de cartão, que antes sumia sem explicação.',
      "1.6.0 — paridade com o app Android 1.12 e 1.13: transferência entre contas (pelo +, pelo menu ⋯ ou em Contas e cartões; muda o saldo de cada conta sem contar como receita nem despesa) e ícones Phosphor.",
      '1.5.0 — paridade com o redesign do app Android 1.10 e 1.11: um número, um nome, uma regra (Início, Lançamentos, calendário, Resumo e a barra lateral usam o mesmo cálculo de A receber, A pagar, Reservado para metas e Previsto, com a conta no botão "info"). Início com um aviso só do Assistente e próximos vencimentos agrupados; Resumo com selo do mês, fluxo "Entrou" e "Saiu ou foi para o cartão", até 5 categorias e evolução com o valor de cada mês; nova tela de lançamento (valor em destaque, categorias e data em chips, "Mais opções" recolhido e Desfazer ao salvar); Meu dinheiro com resumo, alerta de meta e páginas próprias (Contas e cartões, Dívidas, Limites, Metas e Categorias, com arrastar para ordenar e arquivar com Desfazer); Ajustes em listas que abrem páginas; seletores em folha, interruptores, stepper e sinal de menos nas reservas para meta, em âmbar.',
      '1.5.0 — paridade com o app Android 1.7 a 1.9: reserva para meta (guardar tira o dinheiro da conta, sem contar como despesa; "Guardado em metas" no Resumo), despesas compartilhadas (divisão igual ou por valor, pagamentos parciais, comprovante em PDF e imagem para compartilhar), "Acumular saldo entre os meses", efeito vidro opcional, apresentação de boas-vindas e backup automático criptografado numa pasta (Chrome e Edge no computador). Restaurar também abre as cópias criptografadas do backup automático do Android.',
      '1.4.0: o mesmo visual e as mesmas regras da versão 1.6.0 do app Android. Nova aba Meu dinheiro (contas, cartões, limites, metas e categorias); Relatórios virou Resumo, com o fluxo do dinheiro; no celular, o botão + abre Despesa, Receita ou Nova recorrência. Formulário mais simples, com descrição opcional e "Mais opções". Lançamento de outro dia começa pendente; ao confirmar, a data real e a prevista ficam guardadas, com Desfazer. Backup com valores exatos (sem perder centavos) e limites de tamanho.',
      '1.3.1: receitas e despesas fixas (recorrências) aparecem nos próximos meses como "Previsto" no calendário, na Lista e no saldo previsto. Clique num previsto para abrir a recorrência. Nada é gravado antes da hora: o lançamento real é criado quando o mês chega.',
      '1.3.0: simulador "E se…?" em Relatórios: economizar por mês, quanto tempo para comprar algo, mudança na renda e antecipar uma dívida, sem mudar seus dados (dá para transformar em meta). Relatórios com o mesmo ‹ mês › de Lançamentos e comparação justa (mês atual contra os mesmos dias do mês anterior).',
      "1.2.1: o assistente não avisa mais que as despesas vão passar das receitas com base em uma ou duas compras: a projeção precisa de pelo menos 5 despesas no mês (3 por categoria com limite), e uma compra grande isolada conta uma vez.",
      "1.2.0: calendário em Lançamentos (saldo de cada dia, faturas no vencimento, atrasos; toque de novo num dia, ou segure, para lançar nessa data). No celular, deslize para o lado para trocar de aba.",
      '1.2.0: Início e Lista mais enxutos: o que falta receber e pagar, assistente em 2 frases, "Comece por aqui", ‹ mês › com Período e filtros, filtros de um toque e lançamentos agrupados por dia.',
      "1.1.2: reativar uma recorrência pausada não cria mais os lançamentos dos meses parados; backups com valores gigantes são recusados.",
      "1.1.1: em Ajustes › Sobre, links para o código-fonte desta versão web e para baixar a versão Linux (.deb). Gráfico do relatório em PDF não trava mais com valores de centavos.",
      "Novo nome: Finan+, com o ícone do app Android.",
      "Layout para computador e notebook: barra lateral com saldo, telas em 2 ou 3 colunas, atalhos de teclado e janelas centrais.",
      "Dados criptografados (AES-256-GCM) com chave não extraível do navegador; os dados antigos são migrados automaticamente.",
      "PIN com hash PBKDF2 e espera crescente após erros; bloqueio automático por inatividade.",
      "Assistente no aparelho: sugestão de categoria, resumo do mês, 7 tipos de dica e perguntas rápidas.",
      "Relatório em PDF com escolha de período, gerado no próprio navegador.",
      "Data completa no Início, cartão de vencimentos dos próximos 30 dias e avisos de vencimento.",
      "Parcelas com valor total ou por parcela, exclusão das parcelas seguintes, recorrências recuperadas e categorias renomeáveis.",
      "Ajustes em cartões que abrem e fecham com + / −; somente ícones Material Symbols.",
      "Backup JSON versão 5, compatível com o app Android e a versão Linux."
    ];
    openSheet({ title: `Novidades da versão ${APP_VERSION}`, body: `<ul class="reportLines">${items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul><p class="muted small">Lista completa em CHANGELOG.md e FUNCIONALIDADES.md.</p>` });
  }

  // js/simsheet.js
  var SCEN = [
    ["save", "savings", "E se eu economizar…", "Ex.: R$ 200 por mês, por 12 meses"],
    ["buy", "shopping-bag", "Quanto tempo para comprar…", "Ex.: um computador de R$ 4.500"],
    ["income", "work", "E se minha renda mudar…", "Ex.: diminuir 15% a partir do mês que vem"],
    ["debt", "account-balance", "E se eu antecipar uma dívida…", "Parcelas que faltam, valor para quitar e quanto sobra"]
  ];
  var TITLES = { save: "E se eu economizar…?", buy: "Quanto tempo para comprar?", income: "E se minha renda mudar…?", debt: "E se eu antecipar uma dívida…?" };
  var st = null;
  var fresh = () => ({ inc: "", exp: "", adjust: null, save: { per: "200,00", months: 12 }, buy: { what: "", price: "", have: "", per: "" }, income: { pct: "-15" }, debt: { sel: null, pay: {} } });
  var m2 = (c) => hidden() ? "R$ ••••" : Money.format(c);
  var plural2 = (n, one2, many) => n === 1 ? `1 ${one2}` : `${n} ${many}`;
  var line = (l, v, cls = "") => `<div class="simLine"><span>${esc(l)}</span><b class="${cls}">${esc(v)}</b></div>`;
  var result = (big, sentence, cls = "accent") => `<small class="eyebrow">Resultado</small><div class="simBig ${cls}">${esc(big)}</div>${sentence ? `<p class="simSentence">${esc(sentence)}</p>` : ""}`;
  var whyText = (t) => `<p class="simWhy">${esc(t)}</p>`;
  var msg = (t) => `<p class="muted">${esc(t)}</p>`;
  var safe = `<div class="simSafe">${icon("shield", 16)}<span>Simulação: seus dados não mudam</span></div>`;
  function base() {
    const auto = Simulator.base(ctx.state, ctx.today);
    const inc = Money.parse(st.inc), exp = Money.parse(st.exp);
    return { auto, base: Simulator.mkBase(inc ?? auto.income, exp ?? auto.expense, auto.months) };
  }
  function simulatorSheet(scen = null, reset = true) {
    if (reset || !st) st = fresh();
    const cur = SCEN.find((x) => x[0] === scen);
    const body = `<div class="simWrap">${cur ? "" : '<p class="muted">Teste decisões antes de tomá-las.</p>'}${safe}
    ${cur ? `<form class="simForm" novalidate>${formFor(scen)}</form><div class="simBox" id="simOut" aria-live="polite"></div><div id="simGoal"></div>` : homeBody()}</div>`;
    const d = openSheet({ title: cur ? TITLES[scen] : "E se…?", body, back: cur ? { label: "E se…?", onClick: () => simulatorSheet(null, false) } : null });
    const inner = d.querySelector(".sheetInner") || d;
    inner.addEventListener("click", (e) => {
      const b = e.target.closest("[data-sim]");
      if (!b) return;
      const a = b.dataset.sim;
      if (a === "home") simulatorSheet(null, false);
      else if (a === "go") simulatorSheet(b.dataset.s, false);
      else if (a === "adjust") {
        st.adjust = !adjustOpen();
        simulatorSheet(null, false);
      } else if (a === "debt") {
        st.debt.sel = b.dataset.id;
        simulatorSheet("debt", false);
      } else if (a === "goal") {
        const g = goalFor(scen);
        if (g) {
          closeSheet();
          goalEditor(null, g);
        }
      } else if (a === "retry") {
        const { base: b2 } = base();
        st.save.per = b2.left > 0 ? Money.input(b2.left) : "";
        const per2 = inner.querySelector("[name=per]");
        if (per2) {
          per2.value = st.save.per;
          per2.focus();
          per2.select?.();
        }
        update(inner, scen);
      }
    });
    inner.addEventListener("input", (e) => {
      const el = e.target;
      if (!el.name) return;
      if (el.name === "inc" || el.name === "exp") {
        st[el.name] = el.value;
        refreshBase(inner);
        return;
      }
      if (scen === "debt") st.debt.pay[curDebt()?.groupId] = el.value;
      else st[scen][el.name] = el.value;
      update(inner, scen);
    });
    inner.addEventListener("submit", (e) => e.preventDefault());
    bindStepper(inner, "months", (v) => v === 1 ? "1 mês" : `${v} meses`, (v) => {
      st.save.months = v;
      update(inner, scen);
    });
    if (cur) update(inner, scen);
    return d;
  }
  var adjustOpen = () => st.adjust ?? Simulator.base(ctx.state, ctx.today).months === 0;
  function baseCard() {
    const { auto, base: b } = base();
    const mo = (n) => n === 1 ? "mês" : "meses";
    return `<small class="eyebrow">${auto.months > 1 ? `Sua base · média dos últimos ${auto.months} meses` : auto.months === 1 ? "Sua base · média do último mês" : "Sua base"}</small>
    ${auto.months === 0 && b.income === 0 && b.expense === 0 ? '<p class="muted small">Ainda não há meses completos com valores realizados. Informe abaixo quanto entra e sai num mês típico.</p>' : ""}
    <div class="simBase"><div><small>Entra</small><b class="green">${esc(m2(b.income))}</b></div><div><small>Sai</small><b class="red">${esc(m2(b.expense))}</b></div><div><small>Sobra</small><b class="${b.left < 0 ? "red" : "accent"}">${esc(m2(b.left))}</b></div></div>
    ${auto.months >= 1 && auto.months <= 2 ? `<small class="muted">Pouco histórico: a média usa só ${auto.months} ${mo(auto.months)}. Os resultados são aproximados.</small>` : ""}`;
  }
  function refreshBase(inner) {
    const el = inner.querySelector("#simBase");
    if (el) el.innerHTML = baseCard();
  }
  function homeBody() {
    const { auto } = base(), open = adjustOpen();
    return `<div class="simBox" id="simBase">${baseCard()}</div>
    <button type="button" class="btn link simAdjust" data-sim="adjust" aria-expanded="${open}">${open ? "Ocultar ajuste da base" : "Ajustar a base"}</button>
    ${open ? `<div class="row2">${field("Entra por mês", input("inc", st.inc, { inputmode: "decimal", placeholder: Money.input(auto.income), max: 20 }))}${field("Sai por mês", input("exp", st.exp, { inputmode: "decimal", placeholder: Money.input(auto.expense), max: 20 }))}</div>
      <small class="muted">Vazio = usa a média. Vale só para esta simulação.</small>` : ""}
    <h4 class="simH">Escolha uma pergunta</h4>
    ${SCEN.map(([k, ic, t, sub]) => `<button type="button" class="simScen" data-sim="go" data-s="${k}"><span class="simIco">${icon(ic, 22)}</span><span class="simTxt"><b>${esc(t)}</b><small>${esc(sub)}</small></span>${icon("chevron-right", 20)}</button>`).join("")}`;
  }
  function formFor(scen) {
    if (scen === "save") return field("Guardar por mês (R$)", moneyInput("per", st.save.per)) + stepper("months", "Por quantos meses", st.save.months, 1, 600, (v) => v === 1 ? "1 mês" : `${v} meses`);
    if (scen === "buy") return field("O que", input("what", st.buy.what, { placeholder: "Ex.: Computador", max: 40 })) + `<div class="row2">${field("Preço (R$)", moneyInput("price", st.buy.price))}${field("Já tenho (R$)", moneyInput("have", st.buy.have))}</div>` + field("Guardar por mês (R$)", moneyInput("per", st.buy.per)) + '<small class="muted" id="simShare"></small>';
    if (scen === "income") return field("Mudança na renda (%)", input("pct", st.income.pct, { inputmode: "decimal", placeholder: "Ex.: -15 ou 10", max: 6 }));
    const debts = Simulator.debts(ctx.state, ctx.today);
    if (!debts.length) return "";
    const d = curDebt();
    return `<h4 class="simH">Qual parcelamento</h4><div role="radiogroup">${debts.map((x) => `<button type="button" role="radio" aria-checked="${x.groupId === d.groupId}" class="simDebt${x.groupId === d.groupId ? " on" : ""}" data-sim="debt" data-id="${attr(x.groupId)}">
      <span><b>${esc(x.name)}</b><small>${esc(plural2(x.remaining, "parcela restante", "parcelas restantes"))} de ${esc(m2(x.parcel))}${x.card ? " · cartão" : ""}</small></span><b>${esc(m2(x.left))}</b></button>`).join("")}</div>
    ${field("Valor para quitar hoje (R$)", moneyInput("pay", st.debt.pay[d.groupId] ?? Money.input(d.left)), { hint: "Use o valor que o credor ou o banco oferecer para quitar." })}`;
  }
  function curDebt() {
    const debts = Simulator.debts(ctx.state, ctx.today);
    return debts.find((x) => x.groupId === st.debt.sel) || debts[0] || null;
  }
  function update(inner, scen) {
    const out = inner.querySelector("#simOut"), goal = inner.querySelector("#simGoal");
    const { base: b } = base();
    let html = "", canGoal = false;
    let over2 = false;
    if (scen === "save") {
      const v = posMoney(st.save.per), n = st.save.months;
      if (v == null) html = msg("Informe quanto guardar por mês.");
      else {
        const r = Simulator.save(b, v, n);
        over2 = r.overLeft;
        html = `<small class="eyebrow">${esc(`Em ${plural2(n, "mês", "meses")} você juntaria`)}</small><div class="simBig goalTxt num">${esc(m2(r.total))}</div>` + [6, 12, 24].filter((k) => k !== n).map((k) => line(`Em ${k} meses`, m2(v * k))).join("") + line("Sobra por mês guardando", m2(r.newLeft), r.newLeft < 0 ? "red" : "") + (r.overLeft ? `<div class="simAlert" role="note">${icon("warning", 20)}<p>${esc((b.left < 0 ? "Hoje já sai mais do que entra. " : "Esse valor é maior do que sobra por mês. ") + `Para guardar ${m2(v)}, seria preciso reduzir ${m2(v - b.left)} nas saídas do mês.`)}</p></div>` : "") + whyText("Não considera rendimento do dinheiro guardado.");
      }
      canGoal = v != null;
    } else if (scen === "buy") {
      const pr = posMoney(st.buy.price), hv = Math.max(0, Money.parse(st.buy.have) ?? 0), pm = Money.parse(st.buy.per) ?? 0;
      const share = inner.querySelector("#simShare");
      if (share) share.textContent = pm > 0 && b.left > 0 && !hidden() ? `${Math.round(pm * 100 / b.left)}% do que sobra por mês (${Money.format(b.left)})` : "";
      const r = pr == null ? null : Simulator.buy(pr, hv, pm, ctx.today);
      if (pr == null) html = msg("Informe o preço.");
      else if (r == null) html = msg("Informe quanto dá para guardar por mês.");
      else if (r.months === 0) html = result("Já dá", "Você já tem o valor.");
      else {
        const bars = Math.min(r.months, 36);
        const chart = `<div class="simChart${hidden() ? " sensitive" : ""}" role="img" aria-label="Gráfico do valor juntado mês a mês">${Array.from({ length: bars }, (_, i) => `<i class="${i === bars - 1 ? "done" : ""}" style="height:${(12 + 88 * (i + 1) / bars).toFixed(1)}%"></i>`).join("")}</div>`;
        html = result(plural2(r.months, "mês", "meses"), `Você teria o valor em ${Simulator.monthYear(r.doneYm)}.`) + chart + [pm * 2, Math.trunc(pm / 2)].filter((x) => x > 0).map((alt) => {
          const a = Simulator.buy(pr, hv, alt, ctx.today);
          return a ? line(`Guardando ${m2(alt)}/mês`, `${plural2(a.months, "mês", "meses")} · ${Simulator.monthYear(a.doneYm)}`) : "";
        }).join("") + whyText(`Conta: falta ${m2(r.missing)} ÷ ${m2(pm)} por mês = ${plural2(r.months, "mês", "meses")} (arredondado para cima), começando no mês que vem. Não considera rendimento nem mudança de preço.`);
      }
      canGoal = pr != null && pm > 0;
    } else if (scen === "income") {
      const raw = String(st.income.pct).replace(",", ".").trim(), v = /^[-+]?\d+(\.\d+)?$/.test(raw) ? +raw : NaN;
      if (!(v > -100 && v <= 1e3)) html = msg("Informe a mudança em porcentagem (ex.: -15 para diminuir 15%).");
      else if (b.income === 0) html = msg('Sem renda na base: ajuste a base em "E se…?".');
      else {
        const r = Simulator.income(b, v, Simulator.goalsMonthly(ctx.state));
        const sign = (x) => (x >= 0 ? "+ " : "− ") + m2(Math.abs(x));
        html = result(m2(r.newLeft), r.newLeft >= 0 ? "passaria a sobrar por mês." : "faltariam por mês.", r.newLeft < 0 ? "red" : "accent") + line("Renda por mês", `${m2(b.income)} → ${m2(r.newIncome)}`) + line("Diferença por mês", sign(r.diff), r.diff < 0 ? "red" : "green") + line("Em 12 meses", sign(r.yearDiff), r.yearDiff < 0 ? "red" : "green") + (r.goalsMonthly > 0 ? r.newLeft >= r.goalsMonthly ? `<p class="muted small">Suas metas pedem ${esc(m2(r.goalsMonthly))} por mês: ainda cabe no que sobra.</p>` : `<p class="red small">Suas metas pedem ${esc(m2(r.goalsMonthly))} por mês: não cabe no que sobraria. Os prazos das metas atrasariam.</p>` : "") + whyText(`Conta: renda da base × (1 ${v >= 0 ? "+" : "−"} ${String(Math.abs(v)).replace(".", ",")}%), com as despesas da base iguais. Começa a valer no mês que vem.`);
      }
    } else {
      const d = curDebt();
      if (!d) html = msg('Nenhuma compra parcelada com parcelas a pagar. As parcelas aparecem aqui quando um lançamento é feito com "Parcelas" maior que 1.');
      else {
        const pay = posMoney(st.debt.pay[d.groupId] ?? Money.input(d.left));
        if (pay == null) html = msg("Informe o valor para quitar.");
        else {
          const r = Simulator.payoff(d, pay, Finance.currentBalance(ctx.state));
          html = result(r.saved > 0 ? m2(r.saved) : "Sem desconto", r.saved > 0 ? `a menos do que pagar as ${plural2(r.months, "parcela", "parcelas")}.` : "Pagar hoje o mesmo valor só adianta a saída do dinheiro.", r.saved > 0 ? "green" : "muted") + line("Pagaria hoje", m2(r.payNow)) + line("Deixaria de pagar", `${plural2(r.months, "parcela", "parcelas")} de ${m2(d.parcel)}`) + line("A partir do mês que vem, sobra a mais", `+ ${m2(r.freedPerMonth)} por mês`, "green") + line("Saldo das contas depois de pagar", m2(r.balanceAfter), r.balanceAfter < 0 ? "red" : "") + (r.balanceAfter < 0 ? '<p class="red small">O saldo atual não cobre esse pagamento.</p>' : "") + whyText(`O Finan+ não conhece os juros do parcelamento: a economia é só a diferença entre o que falta (${m2(d.left)}) e o valor para quitar. ${d.card ? "No cartão, a antecipação é feita com o banco do cartão." : "Confirme o valor com o credor."}`);
        }
      }
    }
    out.innerHTML = html;
    goal.innerHTML = !canGoal ? "" : over2 ? btn("Testar outro valor", { cls: "primary wide" }).replace("<button ", '<button data-sim="retry" ') + btn("Transformar em meta mesmo assim", { cls: "link wide" }).replace("<button ", '<button data-sim="goal" ') : btn("Transformar em meta", { cls: "primary wide", icon: "flag" }).replace("<button ", '<button data-sim="goal" ');
  }
  function goalFor(scen) {
    if (scen === "save") {
      const v = posMoney(st.save.per);
      if (v == null) return null;
      return { name: "Reserva", target: v * st.save.months, monthly: v };
    }
    if (scen === "buy") {
      const pr = posMoney(st.buy.price), pm = Money.parse(st.buy.per) ?? 0;
      if (pr == null || pm <= 0) return null;
      return { name: st.buy.what.trim() || "Compra", target: pr, monthly: pm };
    }
    return null;
  }
  function posMoney(t) {
    const v = Money.parse(t);
    return v != null && v > 0 ? v : null;
  }

  // js/totals.js
  var Totals = {
    /** quando o mês está em relação a hoje */
    WHEN: { PAST: "PAST", CURRENT: "CURRENT", FUTURE: "FUTURE" },
    /** Aportes planejados (meta.monthly) ainda não feitos no mês [ym]; 0 em meses passados. Limitado ao que falta para a meta. */
    goalsPlanned(s, ym, today2) {
      const cur = ymOf(today2);
      if (ym < cur) return 0;
      let total = 0;
      for (const g of s.goals) {
        if (!(g.monthly > 0)) continue;
        let left = Math.max(0, g.target - g.saved);
        if (!left) continue;
        const doneNow = s.txs.filter((t) => t.goalId === g.id && t.paid && ymOf(t.date) === cur).reduce((n, t) => n + (t.kind === "expense" ? t.value : -t.value), 0);
        for (let m3 = cur; m3 <= ym && left > 0; m3++) {
          const want = m3 === cur ? Math.max(0, g.monthly - doneNow) : g.monthly;
          const take = Math.min(want, left);
          if (m3 === ym) total += take;
          left -= take;
        }
      }
      return total;
    },
    /** Previsto ao fim do dia [d]: Finance.futureBalance − aportes planejados dos meses já encerrados até [d] (contam no último dia do mês). */
    forecastAt(s, d, today2) {
      let c = Finance.futureBalance(s, d, today2);
      for (let m3 = ymOf(today2); ymLast(m3) <= d; m3++) c -= Totals.goalsPlanned(s, m3, today2);
      return c;
    },
    /**
     * Os números de um mês: { ym, whenIs, opening, realizedIn, realizedOut, goalsSaved, toReceive, toPay, goalsPlanned,
     * closing, result, resultForecast }.
     * opening: saldo atual (mês atual), previsto no fim do mês anterior (futuro), saldo no fim do mês anterior (passado);
     * closing: previsto no fim do mês (atual e futuro) ou saldo no fim do mês (passado);
     * result = entrou − saiu − guardado; resultForecast = result + a receber − a pagar − reservado para metas.
     */
    month(s, ym, today2) {
      const cur = ymOf(today2), W5 = Totals.WHEN;
      const whenIs = ym < cur ? W5.PAST : ym === cur ? W5.CURRENT : W5.FUTURE;
      const ids = new Set(s.accounts.map((a) => a.id));
      let realizedIn = 0, realizedOut = 0, goalsSaved = 0;
      for (const t of s.txs) {
        if (!t.paid || isCard(t) || !ids.has(t.accountId) || ymOf(t.date) !== ym) continue;
        if (isTransfer(t)) continue;
        if (isGoal(t)) goalsSaved += t.kind === "expense" ? t.value : -t.value;
        else if (t.kind === "income") realizedIn += t.value;
        else realizedOut += t.value;
      }
      const end = ymLast(ym);
      let toReceive = 0, toPay = 0;
      for (const t of s.txs) {
        if (t.paid || isCard(t)) continue;
        const counts = whenIs === W5.CURRENT ? t.date <= end : ymOf(t.date) === ym;
        if (!counts) continue;
        if (t.kind === "income") toReceive += t.value;
        else toPay += t.value;
      }
      for (const c of s.cards) for (const inv of Finance.cardStatus(s, c, today2).invoices) {
        if (inv.open <= 0) continue;
        const counts = whenIs === W5.CURRENT ? inv.due <= end : ymOf(inv.due) === ym;
        if (counts) toPay += inv.open;
      }
      if (whenIs !== W5.PAST) for (const t of Projection.between(s, ymFirst(ym), end, today2)) {
        if (isCard(t)) continue;
        if (t.kind === "income") toReceive += t.value;
        else toPay += t.value;
      }
      const goalsPlanned = Totals.goalsPlanned(s, ym, today2);
      const opening = whenIs === W5.CURRENT ? Finance.currentBalance(s) : whenIs === W5.FUTURE ? Totals.forecastAt(s, ymLast(ym - 1), today2) : Finance.balanceAt(s, ymLast(ym - 1));
      const closing = whenIs === W5.PAST ? Finance.balanceAt(s, end) : opening + toReceive - toPay - goalsPlanned;
      const result2 = realizedIn - realizedOut - goalsSaved;
      return {
        ym,
        whenIs,
        opening,
        realizedIn,
        realizedOut,
        goalsSaved,
        toReceive,
        toPay,
        goalsPlanned,
        closing,
        result: result2,
        resultForecast: result2 + toReceive - toPay - goalsPlanned
      };
    }
  };

  // js/summaryview.js
  var cmp7 = (a, b) => a < b ? -1 : a > b ? 1 : 0;
  var sum3 = (l) => l.reduce((n, t) => n + t.value, 0);
  var SummaryView = {
    PHASE: { IN_PROGRESS: "IN_PROGRESS", CLOSED: "CLOSED", FUTURE: "FUTURE" },
    MAX_CATEGORIES: 5,
    OTHERS: "Outras",
    NO_CATEGORY: "Sem categoria",
    /** Selo do mês, só para mês inteiro: { phase, day, length } (day/length só em IN_PROGRESS; senão 0). Período livre: null. */
    status(from, to, today2) {
      const ym = Period.fullMonth(from, to);
      if (ym == null) return null;
      const cur = ymOf(today2);
      if (ym === cur) return { phase: "IN_PROGRESS", day: dom(today2), length: ymLen(ym) };
      return { phase: ym < cur ? "CLOSED" : "FUTURE", day: 0, length: 0 };
    },
    /**
     * Percentuais inteiros que somam sempre 100 (método do maior resto): 126/226 e 100/226 viram 56% e 44%.
     * Valores negativos contam como zero. Sem total, tudo 0.
     */
    percents(values) {
      const v = values.map((x) => Math.max(0, x));
      const total = v.reduce((a, b) => a + b, 0);
      if (total <= 0) return v.map(() => 0);
      const base2 = v.map((x) => Math.trunc(x * 100 / total));
      let left = 100 - base2.reduce((a, b) => a + b, 0);
      const order = v.map((_, i) => i).sort((a, b) => v[b] * 100 % total - v[a] * 100 % total || v[b] - v[a] || a - b);
      for (let i = 0; left > 0; i++, left--) base2[order[i % order.length]]++;
      return base2;
    },
    /**
     * Diferença em relação ao período anterior: { amount, up } — só existe se o período anterior tiver dados
     * ([prev] = { income, expense } com algo realizado). Sem comparação possível ou sem dados: null.
     */
    delta: (cur, prev, prevValue) => prev == null || prev.income === 0 && prev.expense === 0 ? null : { amount: cur - prevValue, up: cur - prevValue >= 0 },
    /** próxima entrada pendente do período (a mais antiga; empate: a de maior valor) como Due; null = nada pendente */
    nextIncome(list2) {
      let best = null;
      for (const t of list2) {
        if (t.kind !== "income" || t.paid || !isFlow(t) || isCard(t)) continue;
        if (!best || t.date < best.date || t.date === best.date && t.value > best.value) best = t;
      }
      return best && { title: best.desc, amount: best.value, date: best.date, category: best.category, refId: best.id, invoice: false };
    },
    /**
     * Compras no cartão do período (já contam como despesa, na data da compra) e a data da fatura em que entram:
     * { amount, invoiceDue } — a mais próxima de hoje em diante; se todas já venceram, a última. null = sem compras.
     */
    cardSpend(s, list2, today2) {
      const buys = list2.filter((t) => isCard(t) && isFlow(t) && t.paid && t.kind === "expense");
      if (!buys.length) return null;
      const dues = [...new Set(buys.map((t) => {
        const c = card(s, t.cardId);
        return c ? Finance.invoiceDue(c, Finance.txInvoiceYm(c, t)) : null;
      }).filter(Boolean))].sort();
      const amount = sum3(buys);
      if (amount <= 0) return null;
      return { amount, invoiceDue: dues.find((d) => d >= today2) ?? dues.at(-1) ?? null };
    },
    /**
     * Despesas realizadas por categoria da compra (cartão só como subtítulo; sem categoria = "Sem categoria"; categorias
     * antigas de cartão e limite especial aparecem como "Outros"), da maior para a menor. Pagamento de fatura e reserva
     * para meta ficam fora. { total, top (até [max]), others ("Outras" com a soma do resto, ou null), othersCount, all };
     * cada linha: { name, value, cards (nomes dos cartões usados), percent }.
     */
    categories(s, list2, max = SummaryView.MAX_CATEGORIES) {
      const groups = /* @__PURE__ */ new Map();
      for (const t of list2) {
        if (t.kind !== "expense" || !t.paid || !isFlow(t)) continue;
        const name = TxForm.displayCategory(String(t.category ?? "").trim()) || SummaryView.NO_CATEGORY;
        const g = groups.get(name);
        if (g) g.push(t);
        else groups.set(name, [t]);
      }
      const rows = [...groups].map(([name, g]) => ({
        name,
        value: sum3(g),
        cards: [...new Set(g.filter(isCard).map((t) => card(s, t.cardId)?.name).filter((n) => n != null))].sort(cmp7)
      })).filter((r) => r.value > 0).sort((a, b) => b.value - a.value || cmp7(a.name, b.name));
      const total = rows.reduce((n, r) => n + r.value, 0);
      const pct3 = SummaryView.percents(rows.map((r) => r.value));
      const all = rows.map((r, i) => ({ ...r, percent: pct3[i] }));
      const top = all.slice(0, max), rest = all.slice(max);
      const others = rest.length ? { name: SummaryView.OTHERS, value: rest.reduce((n, r) => n + r.value, 0), cards: [], percent: 0 } : null;
      return { total, top, others, othersCount: rest.length, all };
    },
    /**
     * Últimos [n] meses até o de [today], só os que têm lançamentos (receita ou despesa realizada, ou reserva para meta):
     * [{ ym, income, expense, goals (guardado − retirado), current }].
     */
    evolution(s, today2, n = 6) {
      const out = [], cur = ymOf(today2);
      for (let i = n - 1; i >= 0; i--) {
        const ym = cur - i;
        const txs = s.txs.filter((t) => ymOf(t.date) === ym);
        const fl = Finance.flow(txs), g = Finance.goalMoves(txs);
        if (fl.income === 0 && fl.expense === 0 && g.saved === 0 && g.withdrawn === 0) continue;
        out.push({ ym, income: fl.income, expense: fl.expense, goals: g.net, current: ym === cur });
      }
      return out;
    },
    /** valor curto sobre as barras, sem "R$": "950", "1,2 mil", "3,4 mi" */
    short: (c) => compact(c).replace("R$ ", "")
  };

  // js/calendarview.js
  function calDefaults() {
    if (ctx.cal.ym == null) {
      ctx.cal.ym = ymOf(ctx.today);
      ctx.cal.day = ctx.today;
    }
  }
  function calendarView() {
    calDefaults();
    const s = ctx.state, today2 = ctx.today, ym = ctx.cal.ym;
    const days = MonthCalendar.build(s, ym, today2);
    const grid = calCard(days, ym, today2);
    const totals = monthTotals(Totals.month(s, ym, today2));
    const sel = ctx.cal.day && ymOf(ctx.cal.day) === ym ? ctx.cal.day : null;
    const day = sel ? dayBox(sel, days.get(sel), today2) : `<div class="empty glass"><span>Toque num dia para ver os lançamentos dele.</span></div>`;
    return ctx.cols === 1 ? grid + totals + day : `<div class="calLayout"><div>${grid}${totals}</div><div>${day}</div></div>`;
  }
  function calCard(days, ym, today2) {
    const cells = MonthCalendar.cells(ym).map((d) => d ? dayCell(d, days.get(d), today2) : '<span class="calEmpty" aria-hidden="true"></span>').join("");
    return `<section class="calCard glass" aria-label="Calendário de ${attr(MonthCalendar.monthTitle(ym))}">
    <div class="calHead">
      ${roundBtn("chevron-left", "Mês anterior", "cal-shift", { d: -1 })}
      <div class="calTitle"><h3 aria-live="polite">${esc(MonthCalendar.monthTitle(ym))}</h3>
        ${ym !== ymOf(today2) ? btn("Voltar para hoje", { act: "cal-today", cls: "link small" }) : ""}</div>
      ${roundBtn("chevron-right", "Próximo mês", "cal-shift", { d: 1 })}
    </div>
    <div class="calWeek" aria-hidden="true">${MonthCalendar.WEEK_HEADER.map((w) => `<span>${w}</span>`).join("")}</div>
    <div class="calGrid">${cells}</div>
    <div class="calLegend" aria-hidden="true"><span><i class="dot income"></i>Receita</span><span><i class="dot expense"></i>Despesa</span>
      <span><i class="dot card"></i>Cartão</span><span><i class="dot goal"></i>Meta</span><span>${icon("warning", 13, "red")}Em atraso</span></div>
    <p class="srOnly">Toque num dia para ver os lançamentos. Toque de novo no dia escolhido, ou toque e segure, para lançar nessa data.</p>
  </section>`;
  }
  var roundBtn = (ic, label, act, data = {}, cls = "") => `<button type="button" class="roundBtn${cls ? " " + cls : ""}" data-act="${act}"${Object.entries(data).map(([k, v]) => ` data-${k}="${attr(v)}"`).join("")} aria-label="${attr(label)}">${icon(ic, 22)}</button>`;
  function dayCell(d, day, today2) {
    const sel = d === ctx.cal.day, cls = ["calDay", sel && "sel", d === today2 && "today", d < today2 && "past"].filter(Boolean).join(" ");
    const dv = hidden() ? null : ScreenRules.calDayValue(day);
    const val = dv ? `<span class="v num ${dv.tone === "goal" ? "goalTxt" : dv.tone}">${esc(dv.text)}</span>` : "";
    const dots = day?.marks.length ? `<span class="dots">${day.marks.map((m3) => `<i class="dot ${m3}"></i>`).join("")}</span>` : "";
    return `<button type="button" class="${cls}" data-act="cal-day" data-date="${d}" data-id="${d}" aria-pressed="${sel}"
    aria-label="${attr(MonthCalendar.describe(d, day, today2, hidden()) + (sel ? ". Toque de novo para lançar nesta data" : ""))}">
    ${day?.overdue ? `<span class="warn">${icon("warning", 11)}</span>` : ""}<span class="n">${+d.slice(8, 10)}</span>${val}${dots}</button>`;
  }
  function monthTotals(t) {
    const past = t.whenIs === Totals.WHEN.PAST;
    const cell = (l, v, cls) => `<div><small>${esc(l)}</small><b class="num ${cls}">${money(v)}</b></div>`;
    const cells = past ? cell("Entrou", t.realizedIn, "green") + cell("Saiu", t.realizedOut + t.goalsSaved, "red") + cell("Saldo final", t.closing, t.closing < 0 ? "red" : "accent") : cell("A receber", t.toReceive, "green") + cell(t.goalsPlanned > 0 ? "A pagar + metas" : "A pagar", t.toPay + t.goalsPlanned, "red") + cell("Previsto", t.closing, t.closing < 0 ? "red" : "accent");
    return `<section class="calTotals glass" aria-label="Totais do mês">${cells}</section>
    <p class="muted small calNote">Inclui o que ainda está pendente, as faturas no vencimento e, nos próximos meses, as recorrências previstas. Compras no cartão aparecem no dia, mas só contam na fatura.</p>`;
  }
  function dayBox(d, day, today2) {
    const n = day?.count || 0;
    const count = n === 0 ? "Sem lançamentos" : n === 1 ? "1 lançamento" : `${n} lançamentos`;
    const net = day?.flowNet ?? day?.net ?? 0, hasFlow = day && (day.hasFlow ?? !!(day.income || day.expense));
    const netTxt = hidden() || !day || !hasFlow ? "" : ` · resultado das movimentações ${net > 0 ? "+ " : net < 0 ? "− " : ""}${Money.format(Math.abs(net))}`;
    const goalsTxt = hidden() || !day?.goals ? "" : `<small class="dayGoals ${day.goals > 0 ? "goalTxt" : "green"}">${icon("flag", 14)}${esc(day.goals > 0 ? `${Money.format(day.goals)} em metas` : `${Money.format(-day.goals)} retirados de metas`)}</small>`;
    const forecast = d >= today2 ? (() => {
      const f2 = Totals.forecastAt(ctx.state, d, today2);
      return `<div class="forecastRow glass"><span>Saldo previsto ao fim do dia</span><b class="${f2 < 0 ? "negative" : ""}">${money(f2)}</b></div>`;
    })() : "";
    const rows = day && n ? day.txs.map((t) => txRow(t, { noDate: true })).join("") + day.invoices.map(invoiceRow).join("") : `<div class="empty glass"><b>Nada neste dia</b><span>Use Receita ou Despesa para lançar algo com esta data.</span></div>`;
    return `<section class="section calDayBox" aria-label="Lançamentos do dia">
    <div class="sectionHead"><div>${eyebrow(d === today2 ? "Hoje" : d < today2 ? "Dia escolhido" : "Previsto")}<h3>${esc(MonthCalendar.dayTitle(d, today2))}</h3>
      <small class="muted">${esc(count + netTxt)}</small>${goalsTxt}</div></div>
    <div class="dayBtns">${btn("Receita", { act: "new-tx", data: { kind: "income", date: d }, icon: "add", iconSize: 18 })}${btn("Despesa", { act: "new-tx", data: { kind: "expense", date: d }, icon: "remove", iconSize: 18 })}</div>
    ${forecast}<div class="list">${rows}</div></section>`;
  }
  function invoiceRow(i) {
    return `<button type="button" class="tx expense invoiceRow" data-act="pay-invoice" data-id="${attr(i.cardId)}">
    ${toneTile("credit-card", "card", 42)}
    <span class="meta"><b>Fatura ${esc(i.cardName)}</b><small>${i.overdue ? '<span class="red">Vencida · em aberto</span>' : "Vence neste dia · toque para pagar"}</small></span>
    <span class="amount num red">− ${money(i.amount)}</span></button>`;
  }

  // js/autobackup.js
  var KEEP_OPTIONS = [7, 14, 30, 60];
  var DEFAULT_KEEP = 14;
  var PREFIX = "finan-plus-auto-";
  var NAME_RE = /^finan-plus-auto-\d{4}-\d{2}-\d{2}\.json$/;
  var fileName = (day) => `${PREFIX}${day}.json`;
  function config(d = ctx.device) {
    const c = d?.autoBackup && typeof d.autoBackup === "object" ? d.autoBackup : {};
    return {
      enabled: c.enabled === true,
      keep: KEEP_OPTIONS.includes(c.keep) ? c.keep : DEFAULT_KEEP,
      folder: typeof c.folder === "string" ? c.folder : "",
      lastAt: Number(c.lastAt) || 0,
      lastFile: typeof c.lastFile === "string" ? c.lastFile : "",
      lastError: typeof c.lastError === "string" ? c.lastError : "",
      lastDay: typeof c.lastDay === "string" ? c.lastDay : ""
    };
  }
  var setConfig = (patch) => ctx.setDevice((d) => ({ ...d, autoBackup: { ...config(d), ...patch } }));
  function toPrune(names, keep) {
    return names.filter((n) => NAME_RE.test(n)).sort().reverse().slice(keep);
  }
  function unavailable() {
    if (ctx.remote) return "No acesso pela rede, os dados ficam no celular: use o backup automático do Finan+ Android.";
    if (typeof globalThis.showDirectoryPicker !== "function") return "Este navegador não permite que um site grave numa pasta do computador. Funciona no Chrome, Edge e outros navegadores baseados no Chromium, no computador. Use o Backup JSON.";
    if (!ctx.store?.canKeepSecrets) return "Precisa da criptografia do navegador para guardar a senha das cópias, e ela não está disponível aqui.";
    return null;
  }
  async function permission(dir, ask2) {
    const o = { mode: "readwrite" };
    try {
      if (typeof dir.queryPermission !== "function") return true;
      if (await dir.queryPermission(o) === "granted") return true;
      return ask2 ? await dir.requestPermission?.(o) === "granted" : false;
    } catch {
      return false;
    }
  }
  async function needsPermission() {
    if (!config().enabled || unavailable()) return false;
    const sec = await ctx.store.autoBackupSecret();
    return !!sec && !await permission(sec.dir, false);
  }
  async function pickFolder() {
    try {
      return await globalThis.showDirectoryPicker({ id: "finanplus-backup", mode: "readwrite", startIn: "documents" });
    } catch (e) {
      if (e?.name === "AbortError") return null;
      throw e;
    }
  }
  var running = null;
  function backupNow(ask2 = false) {
    running ?? (running = (async () => {
      try {
        return await write(ask2);
      } finally {
        running = null;
      }
    })());
    return running;
  }
  async function write(ask2) {
    if (!config().enabled) return "O backup automático está desligado.";
    if (!ctx.state || ctx.problem) return "Os dados do Finan+ não foram abertos; nenhuma cópia foi feita.";
    const sec = await ctx.store.autoBackupSecret();
    if (!sec) {
      setConfig({ lastError: "A pasta ou a senha não foram encontradas neste navegador. Ligue o backup automático de novo." });
      return config().lastError;
    }
    if (!await permission(sec.dir, ask2)) {
      const msg2 = "O navegador pediu de novo a permissão da pasta. Toque em “Permitir acesso à pasta” em Ajustes › Dados.";
      setConfig({ lastError: msg2 });
      return msg2;
    }
    const today2 = todayStr(), name = fileName(today2);
    try {
      const meta = { app: "Finan+", version: BACKUP_VERSION, appVersion: `web ${APP_VERSION}`, createdAt: (/* @__PURE__ */ new Date()).toISOString(), auto: true };
      const text = await BackupCrypto.encrypt(toJson(ctx.state, meta), sec.password);
      const fh = await sec.dir.getFileHandle(name, { create: true });
      const w = await fh.createWritable();
      await w.write(new Blob([text], { type: "application/json" }));
      await w.close();
      if (ctx.state.txs.length > 0) {
        const names = [];
        for await (const [n, h] of sec.dir.entries()) if (h.kind === "file") names.push(n);
        for (const n of toPrune(names, config().keep)) {
          try {
            await sec.dir.removeEntry(n);
          } catch {
          }
        }
      }
      setConfig({ lastAt: Date.now(), lastFile: name, lastError: "", lastDay: today2, folder: sec.dir.name || config().folder });
      return null;
    } catch (e) {
      const msg2 = `Não foi possível gravar a cópia na pasta “${sec.dir.name || "escolhida"}” (${e?.message || e}). Confira se ela ainda existe e se há espaço.`;
      setConfig({ lastError: msg2 });
      return msg2;
    }
  }
  async function maybeRun() {
    const c = config();
    if (!c.enabled || unavailable() || c.lastDay === todayStr() || ctx.locked || ctx.problem) return null;
    return backupNow(false);
  }
  async function enable(password) {
    const dir = await pickFolder();
    if (!dir) return "cancel";
    await ctx.store.setAutoBackupSecret({ dir, password });
    setConfig({ enabled: true, folder: dir.name || "", lastError: "", lastDay: "" });
    return backupNow(true);
  }
  async function changeFolder() {
    const sec = await ctx.store.autoBackupSecret();
    if (!sec) return "A senha não foi encontrada neste navegador. Desligue e ligue o backup automático de novo.";
    const dir = await pickFolder();
    if (!dir) return "cancel";
    await ctx.store.setAutoBackupSecret({ dir, password: sec.password });
    setConfig({ folder: dir.name || "", lastError: "", lastDay: "" });
    return backupNow(true);
  }
  async function setPassword(password) {
    const sec = await ctx.store.autoBackupSecret();
    if (!sec) return "A pasta não foi encontrada neste navegador. Desligue e ligue o backup automático de novo.";
    await ctx.store.setAutoBackupSecret({ dir: sec.dir, password });
    setConfig({ lastDay: "" });
    return backupNow(true);
  }
  var setKeep = (keep) => setConfig({ keep: KEEP_OPTIONS.includes(keep) ? keep : DEFAULT_KEEP });
  async function disable() {
    await ctx.store.setAutoBackupSecret(null);
    ctx.setDevice((d) => ({ ...d, autoBackup: null }));
  }

  // js/moneyscreens.js
  var pct0 = (v) => String(Math.round(v));
  var dm3 = (d) => `${d.slice(8, 10)}/${d.slice(5, 7)}`;
  var cols2 = (a, b) => ctx.cols === 1 ? a + b : `<div class="cols cols2"><div class="col">${a}</div><div class="col">${b}</div></div>`;
  var pageHead = (title, sub = "") => `${backLink("Meu dinheiro", { act: "page", data: { view: "money", page: "" } })}
  <div class="pageTitle"><h2 id="moneyTitle" class="pageH" tabindex="-1">${esc(title)}</h2>${sub ? `<p>${esc(sub)}</p>` : ""}</div>`;
  var groupHead = (title, action = "") => `<div class="groupHead"><h3>${esc(title)}</h3>${action}</div>`;
  var MONEY_PAGES = ["contas", "dividas", "limites", "metas", "categorias"];
  function moneyView() {
    const p = ctx.page.money;
    if (p === "contas") return accountsPage();
    if (p === "dividas") return debtsPage();
    if (p === "limites") return limitsPage();
    if (p === "metas") return goalsPage();
    if (p === "categorias") return categoriesPage();
    const s = ctx.state, today2 = ctx.today, o = MoneyView.overview(s, today2);
    const on = (id) => Features.visible(s, id);
    const head = `<div class="pageTitle"><h2 id="moneyTitle">Meu dinheiro</h2><p>Contas, metas e planos em um só lugar.</p></div>`;
    const summary = `<section class="glass moneySum" aria-label="Resumo">
    <small class="muted">Saldo nas contas</small><b class="moneyBig num${o.inAccounts < 0 ? " negative" : ""}">${money(o.inAccounts)}</b>
    <div class="moneyTiles">
      ${on("cartoes") || o.openInvoices ? `<div class="mTile card"><small>Fatura aberta</small><b class="num">${money(o.openInvoices)}</b></div>` : ""}
      ${on("metas") || o.inGoals ? `<div class="mTile goal"><small>Guardado em metas</small><b class="num">${money(o.inGoals)}</b></div>` : ""}</div></section>`;
    const a = on("metas") ? ScreenRules.goalAlert(s, today2, hidden()) : null;
    const alert = a ? `<section class="goalAlert" role="note">${icon("warning", 24)}<div><b>${esc(a.title)}</b>${a.text ? `<p>${esc(a.text)}</p>` : ""}
    <button type="button" class="btn link" data-act="edit-goal" data-id="${attr(a.goal.id)}">Ajustar contribuição</button></div></section>` : "";
    const P = (page, ic, title, sub) => navRow({ act: "page", data: { view: "money", page }, icon: ic, title, sub });
    const cards = [
      P("contas", "account-balance", on("cartoes") ? "Contas e cartões" : "Contas", on("cartoes") ? ScreenRules.accountsCardsSummary(s) : Words.count(s.accounts.length, "conta", "contas")),
      on("dividas") && P("dividas", "request-quote", "Dívidas", ScreenRules.debtsSummary(s, hidden())),
      on("limites") && P("limites", "speed", "Limites mensais", ScreenRules.limitsSummary(s, today2)),
      on("metas") && P("metas", "flag", "Metas", ScreenRules.goalsSummary(s.goals, hidden()) ?? "Organize objetivos como viagens e reservas"),
      on("compartilhadas") && navRow({ act: "shared-list", icon: "group", title: "Despesas compartilhadas", sub: sharedCardSubtitle(s) }),
      on("simulador") && navRow({ act: "simulator", icon: "science", title: "E se…?", sub: "Teste decisões sem mudar seus dados" }),
      P("categorias", "sell", "Categorias", `${Words.count(s.cats.expense.length, "de despesa", "de despesa")} · ${Words.count(s.cats.income.length, "de receita", "de receita")}`)
    ].filter(Boolean).map((x) => x.replace('class="navRow"', 'class="navRow navCard glass"'));
    const nHidden = Features.hidden(s).length;
    const hint = `<button type="button" class="btn link featHint" data-act="features-page">${icon("tune", 18)}<span>Escolher o que aparece no app${nHidden ? ` · ${Words.count(nHidden, "recurso oculto", "recursos ocultos")}` : ""}</span></button>`;
    return head + (ctx.cols === 1 ? summary + alert + cards.join("") + hint : `<div class="moneyTop${alert ? " withAlert" : ""}">${summary}${alert}</div><div class="navGrid">${cards.join("")}</div>${hint}`);
  }
  function accountsPage() {
    const s = ctx.state, today2 = ctx.today;
    const accRows = s.accounts.map((a) => {
      const bal = Finance.accountBalance(s, a), res = MoneyView.reservedFrom(s, a);
      return navRow({
        act: "edit-account",
        data: { id: a.id },
        icon: "account-balance",
        title: a.name,
        sub: res > 0 ? `+ ${money(res)} guardados em metas` : "Saldo atual",
        right: `<b class="num rowAmt${bal < 0 ? " red" : ""}">${money(bal)}</b>`
      }).replace('class="navRow"', 'class="navRow navCard glass"');
    }).join("");
    const rows = MoneyView.cards(s, today2);
    const firstDue = rows.find((r) => r.invoice)?.card.id;
    const cardCards = rows.map((r) => {
      const c = r.card, suffix = MoneyView.dueSuffix(r.daysToDue);
      const sub = r.invoice ? `Fatura vence em ${dm3(r.invoice.due)}${suffix ? " " + suffix : ""}` : "Sem fatura em aberto";
      const band = r.band.toLowerCase();
      return `<article class="ccCard glass">
      <button type="button" class="ccMain" data-act="card-detail" data-id="${attr(c.id)}" aria-label="${attr(`${c.name}, ${sub}${r.invoice ? `, ${money(r.open)}` : ""}. Abrir o cartão`)}">
        <span class="ccTop">${toneTile("credit-card", "card", 44)}<span class="meta"><b>${esc(c.name)}</b><small class="${r.dueSoon ? "red" : ""}">${esc(sub)}</small></span>
          ${r.invoice ? `<b class="num ccOpen red">${money(r.open)}</b>` : ""}</span>
        <span class="usage ${band}${hidden() ? " sensitive" : ""}" role="img" aria-label="${attr(MoneyView.barDescription(r, hidden()))}"><i style="width:${Math.min(100, r.pct)}%"></i></span>
        <span class="usageLine ${band}"><small>${r.band === "CRITICAL" ? icon("warning", 16) : ""}${esc(hidden() ? "Uso do limite oculto" : `${r.pct}% do limite · disponível ${Money.format(r.available)}`)}</small><small class="num">de ${money(c.limit)}</small></span>
      </button>
      <div class="ccFoot"><small class="muted">Fecha dia ${c.close} · vence dia ${c.due}</small>
        ${r.invoice ? btn("Pagar fatura", { act: "pay-invoice", data: { id: c.id }, cls: c.id === firstDue ? "primary" : "soft" }) : ""}</div></article>`;
    }).join("");
    const accounts = `<section class="section">${groupHead("Contas", btn("Conta", { act: "new-account", cls: "pill", icon: "add", iconSize: 18, label: "Adicionar conta" }))}
    <div class="list">${accRows || '<p class="muted small">Adicione uma conta para acompanhar seu saldo.</p>'}</div>
    ${s.accounts.length >= 2 ? `<div class="sheetActions">${btn("Transferir entre contas", { act: "new-transfer", icon: "transfer", iconSize: 18 })}</div>` : ""}</section>`;
    const cardsSec = `<section class="section">${groupHead("Cartões", btn("Cartão", { act: "new-card", cls: "pill", icon: "add", iconSize: 18, label: "Adicionar cartão" }))}
    <div class="list">${cardCards || '<p class="muted small">Adicione um cartão para acompanhar faturas e vencimentos.</p>'}</div></section>`;
    if (!Features.visible(s, "cartoes")) return pageHead("Contas") + accounts;
    return pageHead("Contas e cartões") + cols2(accounts, cardsSec);
  }
  var ymShort = (ym) => `${MONTHS_SHORT[ymMonth(ym) - 1]}/${ymYear(ym)}`;
  function cardDetailSheet(id, shownYm = null) {
    const s = ctx.state, c = card(s, id);
    if (!c) return;
    const r = MoneyView.cardRow(s, c, ctx.today), st2 = Finance.cardStatus(s, c, ctx.today);
    const inv = r.invoice;
    const ym = shownYm ?? (inv ?? st2.invoices.at(-1))?.ym ?? Finance.invoiceYm(c, ctx.today);
    const buys = s.txs.filter((t) => t.cardId === c.id && t.kind === "expense" && Finance.txInvoiceYm(c, t) === ym).sort((a, b) => a.date < b.date ? 1 : -1);
    const buyRows = buys.map((t) => `<div class="invBuy">${txRow(t)}${t.invoice != null ? '<small class="muted invPicked">Fatura escolhida à mão</small>' : ""}
      <div class="invMove">${btn(`Para ${ymShort(ym - 1)}`, { cls: "soft small", data: { move: -1, id: t.id }, icon: "chevron-left", iconSize: 16 })}${btn(`Para ${ymShort(ym + 1)}`, { cls: "soft small", data: { move: 1, id: t.id }, icon: "chevron-right", iconSize: 16 })}</div></div>`).join("");
    const hist = [...st2.invoices].reverse().slice(0, 12).map((i) => `<div class="msLine"><span>${esc(brMonthLabel(i.ym))} · vence ${dm3(i.due)}</span><b class="num ${i.open > 0 ? "red" : "green"}">${i.open > 0 ? esc(`Em aberto: ${money(i.open)}`) : `Paga · ${money(i.total)}`}</b></div>`).join("");
    const body = `<section class="glass cdOpen"><small class="muted">Fatura aberta</small>
      ${inv ? `<b class="num moneyBig red">${money(inv.open)}</b><small class="muted">${esc(`${brMonthLabel(inv.ym)} · vence em ${brDate(inv.due)}`)}</small>
        <div class="sheetActions">${btn("Pagar fatura", { cls: "primary", id: "cdPay" })}</div>` : '<p class="muted">Sem fatura em aberto</p>'}</section>
    <h4 class="subhead">Compras por fatura</h4>
    <div class="glass invNav">${btn("", { cls: "icon", id: "cdPrev", icon: "chevron-left", iconSize: 20, label: "Fatura anterior" })}
      <span><b>${esc(`Fatura de ${ymShort(ym)}`)}</b><small class="muted">${esc(`fecha ${brDate(Finance.invoiceClose(c, ym))} · vence ${brDate(Finance.invoiceDue(c, ym))}`)}</small></span>
      ${btn("", { cls: "icon", id: "cdNext", icon: "chevron-right", iconSize: 20, label: "Próxima fatura" })}</div>
    <div class="list">${buys.length ? buyRows : '<p class="muted small">Nenhuma compra nesta fatura.</p>'}</div>
    <p class="muted small">Se o banco colocou uma compra em outra fatura, mova para a anterior ou a seguinte. A data da compra não muda; numa compra parcelada, as parcelas seguintes vão junto.</p>
    ${hist ? `<h4 class="subhead">Histórico de faturas</h4><section class="glass monthSummary">${hist}</section>` : ""}
    <div class="sheetActions">${btn("Lançar estorno neste cartão", { cls: "soft", id: "cdRefund", icon: "north-east", iconSize: 18 })}${btn("Editar cartão", { cls: "soft", id: "cdEdit", icon: "edit", iconSize: 18 })}</div>`;
    openSheet({ title: c.name, subtitle: `Fecha dia ${c.close} · vence dia ${c.due}`, body, onMount: (d) => {
      d.querySelector("#cdPay")?.addEventListener("click", () => ctx.actions["pay-invoice"]({ dataset: { id: c.id } }));
      d.querySelector("#cdEdit").onclick = () => ctx.actions["edit-card"]({ dataset: { id: c.id } });
      d.querySelector("#cdRefund").onclick = () => {
        closeSheet();
        txScreen("expense", null, { refundCard: c.id });
      };
      d.querySelector("#cdPrev").onclick = () => cardDetailSheet(c.id, ym - 1);
      d.querySelector("#cdNext").onclick = () => cardDetailSheet(c.id, ym + 1);
      for (const b of d.querySelectorAll("[data-move]")) b.onclick = (e) => {
        e.stopPropagation();
        const by = +b.dataset.move, before = ctx.state, t = before.txs.find((x) => x.id === b.dataset.id);
        if (!ctx.commit(Ops.moveInvoice(before, b.dataset.id, by))) return;
        cardDetailSheet(c.id, ym);
        toast(
          `${t ? Debts.baseName(t.desc) : "Compra"} foi para a fatura de ${ymShort(ym + by)}`,
          5e3,
          { action: "Desfazer", onAction: () => {
            ctx.replace(before);
            cardDetailSheet(c.id, ym);
          } }
        );
      };
    } });
  }
  function debtsPage() {
    const s = ctx.state, list2 = Debts.list(s);
    const rows = list2.map((d) => {
      const paidPct = d.totalCount > 0 ? d.paidCount * 100 / d.totalCount : 0;
      return `<button type="button" class="debtCard glass" data-act="${d.next ? "edit-tx" : "open-moves"}" data-id="${attr(d.next?.id ?? "")}" data-q="${attr(d.name)}">
      <span class="ccTop">${toneTile("request-quote", d.done ? "neutral" : "exp", 44)}<span class="meta"><b>${esc(Words.ordinal(d.name))}</b>
        <small>${esc(d.done ? "Quitada" : d.next ? `Próxima parcela: ${money(d.next.value)} em ${dm3(d.next.date)}` : "")}</small></span>
        ${d.done ? "" : `<b class="num red">${money(d.pendingTotal)}</b>`}</span>
      <span class="usage${hidden() ? " sensitive" : ""}" aria-hidden="true"><i style="width:${paidPct}%"></i></span>
      <span class="usageLine"><small>${esc(`${d.paidCount} de ${d.totalCount} parcelas pagas`)}</small>${d.done ? "" : `<small class="num">faltam ${money(d.pendingTotal)}</small>`}</span></button>`;
    }).join("");
    return pageHead("Dívidas", "Empréstimos e financiamentos em parcelas, montados a partir dos lançamentos da categoria Dívidas.") + `<div class="pageTools">${btn("Nova dívida", { act: "new-tx", data: { kind: "expense", category: Debts.CATEGORY }, cls: "primary", icon: "add", iconSize: 18 })}</div>
    <div class="list narrow">${rows || '<div class="empty glass"><span>Nenhuma dívida por aqui. Ao lançar uma parcela de empréstimo ou financiamento, use a categoria Dívidas.</span></div>'}</div>`;
  }
  function limitsPage() {
    const s = ctx.state, usage = Finance.budgetUsage(s, ymOf(ctx.today));
    const rows = [...s.limits].map(([cat, lim]) => {
      const u = usage.get(cat) || 0, p = lim > 0 ? u * 100 / lim : 0;
      const cls = u > lim ? "over" : p >= 80 ? "warn" : "";
      const status = u > lim ? "Limite ultrapassado" : p >= 100 ? "Limite atingido" : hidden() ? p >= 80 ? "Atenção: perto do limite" : "Dentro do limite" : p >= 80 ? `Atenção: ${pct0(p)}% usado` : `${pct0(p)}% usado`;
      return `<button type="button" class="budgetLine glass ${cls}" data-act="edit-limit" data-cat="${attr(cat)}">
      <div>${toneTile(catIcon(cat), "accent", 36)}<b>${esc(Words.ordinal(cat))}</b><span class="num">${money(u)} / ${money(lim)}</span></div>
      <div class="budgetTrack${hidden() ? " sensitive" : ""}"><i style="width:${Math.min(100, p)}%"></i></div><small>${status}</small></button>`;
    }).join("");
    return pageHead("Limites mensais", "Inclui lançamentos pendentes deste mês.") + `<div class="pageTools">${btn("Adicionar limite", { act: "new-limit", cls: "primary", icon: "add", iconSize: 18 })}</div>
    <div class="list narrow">${rows || '<div class="empty glass"><span>Defina quanto deseja gastar por categoria para acompanhar seus gastos do mês.</span></div>'}</div>`;
  }
  function goalsPage() {
    const s = ctx.state, today2 = ctx.today;
    const rows = s.goals.map((g) => {
      const p = g.target > 0 ? Math.min(100, g.saved * 100 / g.target) : 0, plan = Finance.goalPlan(g, today2);
      const planTxt = plan.done ? "Meta atingida" : [
        plan.needed != null ? `Precisa de ${money(plan.needed)}/mês` : null,
        plan.eta != null ? `Conclui em ${brMonthLabel(plan.eta)}${plan.late ? " (após o prazo)" : ""}` : null
      ].filter(Boolean).join(" · ");
      return `<button type="button" class="tx goal glass" data-act="edit-goal" data-id="${attr(g.id)}">
      <div class="goalTop">${toneTile("flag", "goal", 36)}<b>${esc(g.name)}</b><span class="num">${money(g.saved)} / ${money(g.target)}</span></div>
      <div class="bar2 goalBar${hidden() ? " sensitive" : ""}"><i style="width:${p}%"></i></div>
      <div class="goalInfo"><span>${g.deadline ? `Até ${brDate(g.deadline)}` : "Sem prazo"}${plan.pastDue ? " · prazo vencido" : ""}</span><span class="${plan.late || plan.pastDue ? "red" : ""}">${esc(planTxt)}</span></div></button>`;
    }).join("");
    return pageHead("Metas", "Toque numa meta para editar, guardar ou retirar.") + `<div class="pageTools">${btn("Criar meta", { act: "new-goal", cls: "primary", icon: "add", iconSize: 18 })}</div>
    <div class="list narrow">${rows || '<div class="empty glass"><span>Uma meta ajuda a acompanhar um objetivo, como uma viagem ou uma reserva.</span></div>'}</div>`;
  }
  function categoriesPage() {
    const s = ctx.state, kind = ctx.catKind === "income" ? "income" : "expense", list2 = s.cats[kind];
    const rows = list2.map((c, i) => `<li class="catItem" data-i="${i}" data-cat="${attr(c)}">
    <button type="button" class="dragHandle" data-handle="${i}" aria-label="${attr(`Reordenar ${c}. Use as setas para cima e para baixo`)}" aria-describedby="catsHelp">${icon("drag-indicator", 22)}</button>
    <button type="button" class="catName" data-act="cat-edit" data-kind="${kind}" data-cat="${attr(c)}">${toneTile(catIcon(c), "accent", 40)}<span>${esc(Words.ordinal(c))}</span></button>
    <span class="catActs">
      <button type="button" class="btn icon tiny" data-act="cat-move" data-kind="${kind}" data-i="${i}" data-d="-1" aria-label="${attr(`Mover ${c} para cima`)}"${i === 0 ? " disabled" : ""}>${icon("arrow-upward", 18)}</button>
      <button type="button" class="btn icon tiny" data-act="cat-move" data-kind="${kind}" data-i="${i}" data-d="1" aria-label="${attr(`Mover ${c} para baixo`)}"${i === list2.length - 1 ? " disabled" : ""}>${icon("arrow-downward", 18)}</button>
      <button type="button" class="btn icon tiny" data-act="cat-archive" data-kind="${kind}" data-cat="${attr(c)}" aria-label="${attr(`Arquivar ${c}`)}">${icon("archive", 18)}</button></span></li>`).join("");
    return pageHead("Categorias", "Toque para editar, arraste para ordenar.") + `<div class="narrow">${segmented("catKind", [["expense", ScreenRules.catsTab("expense", s.cats.expense.length)], ["income", ScreenRules.catsTab("income", s.cats.income.length)]], kind, { label: "Tipo de categoria" })}
    <ul class="catList glass" id="catList" aria-label="${kind === "income" ? "Categorias de receita" : "Categorias de despesa"}">${rows}</ul>
    <p class="srOnly" id="catsHelp">Arraste pela alça ou use as setas do teclado para mudar a ordem. No celular, deslize a categoria para o lado para arquivar.</p>
    <div class="infoBox">${icon("info", 18)}<p>Cartões e limite especial agora ficam em Contas e cartões. Empréstimos ficam em Dívidas.</p></div>
    ${btn("Nova categoria", { act: "cat-new", data: { kind }, cls: "primary wide" })}</div>`;
  }
  function bindCategories(root) {
    bindSegmented(root, "catKind", (v) => {
      ctx.catKind = v;
      ctx.render();
    });
    const listEl = root.querySelector("#catList");
    if (!listEl) return;
    const kind = ctx.catKind === "income" ? "income" : "expense";
    listEl.querySelectorAll("[data-handle]").forEach((h) => {
      h.onkeydown = (e) => {
        if (e.key !== "ArrowUp" && e.key !== "ArrowDown") return;
        e.preventDefault();
        const i = +h.dataset.handle;
        if (moveCategory(kind, i, i + (e.key === "ArrowUp" ? -1 : 1))) requestAnimationFrame(() => document.querySelector(`[data-handle="${i + (e.key === "ArrowUp" ? -1 : 1)}"]`)?.focus());
      };
      h.onpointerdown = (e) => {
        if (e.button > 0) return;
        e.preventDefault();
        const item = h.closest(".catItem"), items = [...listEl.querySelectorAll(".catItem")], from = +h.dataset.handle;
        const rects = items.map((x) => x.getBoundingClientRect()), startY = e.clientY;
        let to = from;
        item.classList.add("dragging");
        h.setPointerCapture(e.pointerId);
        const move = (ev) => {
          const dy = ev.clientY - startY;
          item.style.transform = `translateY(${dy}px)`;
          const y = rects[from].top + rects[from].height / 2 + dy;
          to = rects.findIndex((r) => y < r.bottom);
          if (to < 0) to = items.length - 1;
          items.forEach((x, k) => {
            if (k === from) return;
            const shift = from < to ? k > from && k <= to ? -rects[from].height : 0 : k < from && k >= to ? rects[from].height : 0;
            x.style.transform = shift ? `translateY(${shift}px)` : "";
          });
        };
        const up = () => {
          h.removeEventListener("pointermove", move);
          h.removeEventListener("pointerup", up);
          h.removeEventListener("pointercancel", up);
          items.forEach((x) => {
            x.style.transform = "";
            x.classList.remove("dragging");
          });
          if (to !== from) moveCategory(kind, from, to);
        };
        h.addEventListener("pointermove", move);
        h.addEventListener("pointerup", up);
        h.addEventListener("pointercancel", up);
      };
    });
    listEl.querySelectorAll(".catName").forEach((b) => {
      let sx = null, sy = null, dx = 0;
      b.addEventListener("touchstart", (e) => {
        sx = e.touches[0].clientX;
        sy = e.touches[0].clientY;
        dx = 0;
      }, { passive: true });
      b.addEventListener("touchmove", (e) => {
        if (sx == null) return;
        dx = e.touches[0].clientX - sx;
        if (Math.abs(e.touches[0].clientY - sy) > Math.abs(dx)) {
          sx = null;
          b.style.transform = "";
          return;
        }
        b.style.transform = `translateX(${Math.min(0, dx)}px)`;
        b.classList.toggle("swiping", dx < -30);
      }, { passive: true });
      b.addEventListener("touchend", () => {
        b.style.transform = "";
        b.classList.remove("swiping");
        if (sx != null && dx < -90) {
          suppressClick = true;
          setTimeout(() => {
            suppressClick = false;
          }, 400);
          archiveCategory(kind, b.dataset.cat);
        }
        sx = null;
      });
    });
  }
  var suppressClick = false;
  var catClickSuppressed = () => suppressClick;
  function moveCategory(kind, from, to) {
    const s = ctx.state, next = ScreenRules.move(s.cats[kind], from, to);
    if (next === s.cats[kind]) return false;
    ctx.replace({ ...s, cats: { ...s.cats, [kind]: next } });
    return true;
  }
  function moveCategoryBy(kind, i, d) {
    if (moveCategory(kind, i, i + d)) requestAnimationFrame(() => document.querySelector(`[data-act="cat-move"][data-i="${i + d}"][data-d="${d}"]`)?.focus() ?? document.querySelector(`[data-handle="${i + d}"]`)?.focus());
  }
  function archiveCategory(kind, cat) {
    const chk = Ops.checkDeleteCategory(ctx.state, kind, cat);
    if (!chk.ok) return notice(chk.title, chk.message);
    const before = ctx.state;
    ctx.replace(Ops.deleteCategory(ctx.state, kind, cat));
    const after = ctx.state;
    toast(`Categoria “${cat}” arquivada`, 6e3, { action: "Desfazer", onAction: () => {
      if (ctx.state === after) ctx.replace(before);
      else notice("Não foi possível desfazer", "Os dados mudaram depois de arquivar.");
    } });
  }
  function categoryEditSheet(kind, cat) {
    const used = Ops.categoryUseCount(ctx.state, kind, cat);
    openSheet({
      title: "Editar categoria",
      subtitle: used ? `${Words.count(used, "lançamento usa", "lançamentos usam")} esta categoria. Ao renomear, lançamentos, recorrências e limites acompanham.` : "Ao renomear, recorrências e limites acompanham.",
      body: `<form id="catF" novalidate><label class="field"><span>Nome</span><input name="name" value="${attr(cat)}" maxlength="40" autocomplete="off"></label>
      <div class="sheetActions">${btn("Salvar", { submit: true, cls: "primary" })}</div><div class="sheetDanger">${dangerText("Arquivar", { id: "catArch" })}</div></form>`,
      onMount: (d) => {
        const f2 = d.querySelector("#catF");
        f2.onsubmit = (e) => {
          e.preventDefault();
          const n = f2.name.value;
          if (n.trim() === cat) {
            closeSheet();
            return;
          }
          const o = Ops.renameCategory(ctx.state, kind, cat, n);
          if (!o.ok) return notice(o.title, o.message);
          ctx.replace(o.state);
          closeSheet();
          toast("Categoria renomeada");
        };
        d.querySelector("#catArch").onclick = () => {
          closeSheet();
          archiveCategory(kind, cat);
        };
      }
    });
  }
  async function newCategory(kind) {
    const n = await promptDlg("Nova categoria", kind === "income" ? "Categoria de receita." : "Categoria de despesa.", { label: "Nome", max: 40 }, { ok: "Adicionar" });
    if (n == null) return;
    const o = Ops.addCategory(ctx.state, kind, n);
    if (!o.ok) return notice(o.title, o.message);
    ctx.replace(o.state);
    toast("Categoria adicionada");
  }

  // js/screens.js
  var pct1 = (v) => (Math.round(v * 10) / 10).toFixed(1).replace(".", ",");
  var pct02 = (v) => String(Math.round(v));
  var cap2 = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  var cols = (...c) => ctx.cols === 1 ? c.flat().join("") : `<div class="cols cols${c.length}">${c.map((x) => `<div class="col">${x.join("")}</div>`).join("")}</div>`;
  var sectionHead = (eb, title, action = "") => `<div class="sectionHead"><div>${eb ? eyebrow(eb) : ""}<h3>${esc(title)}</h3></div>${action}</div>`;
  var assistOn = () => ctx.device.assistTips || ctx.device.assistAsk;
  var visibleTips = (all) => all.filter((t) => !ctx.device.dismissedTips.includes(t.id));
  var signedMoney = (c) => (c >= 0 ? "+" : "−") + Money.format(Math.abs(c));
  var dm4 = (d) => `${d.slice(8, 10)}/${d.slice(5, 7)}`;
  function prevMonthEnd(s, ym) {
    const first = ymFirst(ym);
    return s.txs.some((t) => t.date < first) ? Finance.balanceAt(s, ymLast(ym - 1)) : null;
  }
  var txTone = (t, neutral = false) => neutral || isTransfer(t) ? "neutral" : isGoal(t) ? "goal" : isCard(t) || t.cardPayment ? "card" : t.kind === "income" ? "inc" : "exp";
  var txIcon = (t) => isGoal(t) ? "flag" : isTransfer(t) ? "transfer" : t.cardPayment ? "credit-card" : catIcon(TxForm.displayCategory(t.category));
  function homeView() {
    const s = ctx.state, today2 = ctx.today, ym = ymOf(today2);
    const t = Totals.month(s, ym, today2);
    const bal = t.opening, fut = t.closing;
    const fl = Finance.monthFlow(s, ym);
    const used = fl.income > 0 ? fl.expense * 100 / fl.income : 0;
    const saved = fl.income > 0 ? Math.max(0, (fl.income - fl.expense) * 100 / fl.income) : 0;
    const prevEnd = prevMonthEnd(s, ym);
    const chip = hidden() || prevEnd === null ? "" : `<span class="compareChip ${fut - prevEnd >= 0 ? "up" : "down"}">${esc(signedMoney(fut - prevEnd))} vs. ${MONTHS[(ym - 1) % 12]}</span>`;
    const hero = `<section class="hero glass" aria-label="Saldo">
    ${ctx.cols > 1 ? `<div class="heroTop"><span class="todayLabel" id="todayLabel">${esc(MonthCalendar.dayTitle(today2, today2))}</span><span class="statusPill">${icon("shield", 14)}Privado</span></div>` : ""}
    <div class="balanceMain">${toneTile("account-balance-wallet", "accent", 46)}<span>Saldo atual</span></div>
    <b class="balanceBig num${bal < 0 ? " negative" : ""}">${money(bal)}</b>
    <div class="heroDiv" role="presentation"></div>
    <div class="forecastLine"><div class="fcMain"><span class="fcLabel">Previsto em ${dm4(ymLast(ym))}
      <button type="button" class="infoBtn" data-act="forecast-info" aria-label="Como o saldo previsto é calculado">${icon("info", 20)}</button></span>
      <b class="fcValue num${fut < 0 ? " negative" : ""}">${money(fut)}</b></div>${chip}</div>
    ${fl.income > 0 ? `<div class="progress${hidden() ? " sensitive" : ""}" role="progressbar" aria-label="Despesas sobre as receitas" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(Math.min(100, used))}"><i style="width:${Math.min(100, used)}%"${used > 100 ? ' class="over"' : ""}></i></div>
    <div class="monthProgressText"><small>${esc(hidden() ? "Valores ocultos." : `Despesas equivalem a ${pct1(used)}% das receitas recebidas.`)}</small>${hidden() ? "" : `<b class="savedPill">${pct02(saved)}% economizado</b>`}</div>` : ""}
  </section>`;
    const frac = fl.income > 0 && t.toReceive > 0 ? fl.income * 100 / (fl.income + t.toReceive) : 0;
    const recvFoot = `${frac > 0 ? `<span class="flowBar${hidden() ? " sensitive" : ""}" aria-hidden="true"><i style="width:${frac}%"></i></span><small class="flowPct">${hidden() ? "Progresso oculto" : `${pct02(frac)}% recebido`}</small>` : ""}
    <small class="flowPct">${esc(ScreenRules.receiveNote(s, today2, hidden()))}</small>`;
    const month = { from: ymFirst(ym), to: ymLast(ym), st: "pending" };
    const flow = `<div class="flowGrid">
    <button type="button" class="flowCard in" data-act="open-moves" data-from="${month.from}" data-to="${month.to}" data-kind="income" data-st="pending" aria-label="Falta receber ${attr(money(t.toReceive))}. Abrir os valores a receber deste mês em Lançamentos">
      <span class="flowTop">${toneTile("arrow-upward", "inc", 36)}<span class="flowLabel">Falta receber</span></span><b class="num">${money(t.toReceive)}</b><span class="flowFill"></span>${recvFoot}</button>
    <button type="button" class="flowCard out" data-act="open-moves" data-from="${month.from}" data-to="${month.to}" data-kind="expense" data-st="pending" aria-label="Falta pagar ${attr(money(t.toPay))}. Abrir as contas a pagar deste mês em Lançamentos">
      <span class="flowTop">${toneTile("arrow-downward", "exp", 36)}<span class="flowLabel">Falta pagar</span></span><b class="num">${money(t.toPay)}</b><span class="flowFill"></span><small class="flowPct">${esc(ScreenRules.payNote(s, today2))}</small></button>
  </div>`;
    const sc = (attrs, ic, tone, label) => `<button type="button" class="shortcut" ${attrs}><span class="shortcutIc t-${tone}" aria-hidden="true">${icon(ic, 24)}</span><span>${esc(label)}</span></button>`;
    const shortcuts = `<nav class="shortcuts" aria-label="Atalhos">
    ${sc('data-act="new-tx" data-kind="expense"', "arrow-downward", "exp", "Despesa")}${sc('data-act="new-tx" data-kind="income"', "arrow-upward", "inc", "Receita")}
    ${sc('data-act="new-transfer"', "transfer", "accent", "Transferir")}${sc('data-act="bill-import"', "receipt-long", "accent", "Ler boleto")}</nav>`;
    const top = hero + shortcuts + flow, due2 = dueCard(), assist = homeAssistCard();
    const body = ctx.cols >= 3 ? cols([top], [assist], [due2]) : ctx.cols === 2 ? cols([top, assist], [due2]) : top + assist + due2;
    return `<h2 id="homeTitle" class="srOnly">Início</h2>${body}`;
  }
  function forecastInfo() {
    const s = ctx.state, today2 = ctx.today, ym = ymOf(today2), t = Totals.month(s, ym, today2);
    const math = hidden() ? null : ScreenRules.forecastMath(t);
    openSheet({
      title: `Saldo previsto em ${dm4(ymLast(ym))}`,
      body: `<b class="infoBig num${t.closing < 0 ? " negative" : " accent"}">${money(t.closing)}</b>
    <p class="muted">Considera valores pendentes (inclusive atrasados), faturas, recorrências e os aportes planejados nas metas que ainda faltam neste mês. O que você já guardou numa meta já saiu do saldo e não é descontado de novo.</p>
    ${math ? `<h4 class="subhead">Como chegamos a esse valor</h4><p class="mathLine num">${esc(math)}</p>` : ""}
    <div class="sheetActions">${btn("Entendi", { cls: "primary", id: "infoOk" })}</div>`,
      onMount: (d) => {
        d.querySelector("#infoOk").onclick = () => closeSheet();
      }
    });
  }
  function dueCard() {
    const s = ctx.state, today2 = ctx.today, ym = ymOf(today2), groups = HomeAdvice.upcoming(s, today2, 4);
    const more = `<button type="button" class="btn link seeAll" data-act="open-moves" data-from="${ymFirst(ym)}" data-to="${ymLast(ym)}">Ver todos${icon("chevron-right", 18)}</button>`;
    const rows = groups.map((g) => `<h4 class="dueGroup${g.overdue ? " red" : ""}">${esc(ScreenRules.dueGroupLabel(g, today2))}</h4>${g.items.map((r) => {
      const tone = g.nextMonth ? "neutral" : "exp";
      const sub = r.invoice ? "Fatura do cartão" : Words.ordinal(TxForm.displayCategory(r.category));
      return `<button type="button" class="dueRow" data-act="${r.invoice ? "pay-invoice" : "edit-tx"}" data-id="${attr(r.refId)}" aria-label="${attr(`${Words.ordinal(r.title)}, ${money(r.amount)}, ${brDate(r.date)}. Abrir o pagamento`)}">
      ${toneTile(r.invoice ? "credit-card" : catIcon(TxForm.displayCategory(r.category)), tone, 44)}
      <span class="meta"><b>${esc(Words.ordinal(r.title))}</b><small>${esc(sub)}</small></span>
      <span class="amount num ${g.nextMonth ? "muted" : "red"}">${money(r.amount)}</span>${icon("chevron-right", 18)}</button>`;
    }).join("")}`).join("");
    return `<section class="section">${sectionHead(null, "Próximos vencimentos", groups.length ? more : "")}
    <div class="dueCard glass">${rows || `<div class="dueEmpty">${toneTile("check", "inc", 40)}<span class="meta"><b>Nenhum pagamento pendente</b><small>Quando houver uma conta ou fatura, ela aparecerá aqui.</small></span></div>`}</div></section>`;
  }
  function homeAssistCard() {
    if (!Features.visible(ctx.state, "assistente")) return "";
    const d = ctx.device;
    if (!assistOn()) return "";
    const s = ctx.state, today2 = ctx.today;
    let inner = "";
    if (d.assistTips) {
      const risk = HomeAdvice.risk(s, today2);
      if (risk) {
        const txt = ScreenRules.riskParts(risk, hidden()).map((p) => p.tone ? `<b class="${p.tone === "neg" ? "red" : "green"}">${esc(p.text)}</b>` : esc(p.text)).join("");
        inner = `<div class="adviceBox" role="note" aria-label="Atenção ao dia ${+risk.day.slice(8, 10)}">${toneTile("warning", "exp", 40)}<p>${txt}</p></div>`;
      } else {
        const rep = Insights.report(s, today2, money);
        const line2 = [...rep.highlights, ...rep.lines].find((l) => !HomeAdvice.repeatsCards(l));
        const tips = visibleTips(Insights.tips(s, today2, money));
        inner = line2 ? `<div class="adviceBox">${toneTile("receipt-long", "accent", 40)}<p>${esc(line2)}</p></div>` : tips[0] ? tipItem(tips[0]) : "";
      }
    } else inner = '<p class="assistAskTxt">Pergunte sobre seus gastos.</p>';
    return `<section class="glass assistCard" aria-label="Assistente">
    <div class="assistHead">${icon("auto-awesome", 22)}<h3 class="assistTitle">Assistente</h3>${featureMenu("assistente")}</div>${inner}
    <button type="button" class="btn link moreLink" data-act="go" data-view="assist"${d.assistTips ? "" : ' data-focus="ask"'}><span>${d.assistTips ? "Abrir assistente" : "Perguntar"}</span>${icon("chevron-right", 18)}</button></section>`;
  }
  function tipItem(t, o = {}) {
    const canOpen = t.query != null || t.from != null;
    return `<article class="tip${o.dismissed ? " dismissed" : ""}">
    <div class="tipHead"><span class="tipType">${esc(INSIGHT_LABELS[t.type])}</span>
      ${o.dismissed ? btn("Mostrar de novo", { act: "restore-tip", data: { id: t.id }, cls: "link small" }) : btn("", { act: "dismiss-tip", data: { id: t.id }, cls: "icon tiny", icon: "close", iconSize: 16, label: "Dispensar dica" })}</div>
    <b>${esc(t.title)}</b><p>${esc(t.text)}</p>
    <div class="tipFoot">${why(t.why)}${canOpen && !o.dismissed ? btn("Ver lançamentos", { act: "open-moves", data: { q: t.query ?? "", from: t.from ?? "", to: t.to ?? "" }, cls: "link small", icon: "chevron-right", iconSize: 16 }) : ""}</div></article>`;
  }
  function movesDefaults() {
    const ym = ymOf(ctx.today);
    if (!ctx.moves.from && !ctx.moves.to && !ctx.moves.all) {
      ctx.moves.from = ymFirst(ym);
      ctx.moves.to = ymLast(ym);
    }
  }
  function filteredTxs() {
    const f2 = ctx.moves, q = Text.fold(f2.q);
    const projected = f2.to ? Projection.between(ctx.state, f2.from || ctx.today, f2.to, ctx.today) : [];
    return [...ctx.state.txs, ...projected].filter((t) => (!f2.from || t.date >= f2.from) && (!f2.to || t.date <= f2.to) && (!f2.kind || t.kind === f2.kind) && (!f2.st || (f2.st === "paid" ? t.paid : !t.paid)) && (!q || Text.fold(t.desc + " " + t.category + " " + (t.note ?? "")).includes(q))).sort((a, b) => a.date < b.date ? 1 : a.date > b.date ? -1 : 0);
  }
  function viewSwitch() {
    const v = ctx.movesView;
    const b = (id, label, ic) => `<button type="button" role="tab" data-act="moves-view" data-v="${id}" aria-selected="${v === id}" aria-label="${label}" class="${v === id ? "selected" : ""}">${icon(ic, 19)}</button>`;
    return `<div class="viewSwitch" role="tablist" aria-label="Modo de exibição">${b("list", "Lista", "view-list")}${b("calendar", "Calendário", "calendar-month")}</div>`;
  }
  function periodBar() {
    const f2 = ctx.moves, custom = Period.fullMonth(f2.from, f2.to) == null || f2.st === "paid";
    return `<div class="periodBar"><div class="monthPill">${roundBtn("chevron-left", "Mês anterior", "moves-shift", { d: -1 })}
    <h3 class="periodLabel" aria-live="polite">${esc(Period.label(f2.from, f2.to))}</h3>
    ${roundBtn("chevron-right", "Próximo mês", "moves-shift", { d: 1 })}</div>
    <button type="button" class="filterPill${custom ? " on" : ""}" data-act="moves-filters" aria-label="Período e filtros"${custom ? ' aria-pressed="true"' : ""}>${icon("tune", 18)}<span>Filtros</span></button></div>`;
  }
  function filterChips() {
    const f2 = ctx.moves;
    const chip = (c, label, on) => `<button type="button" class="chip${on ? " on" : ""}" data-act="moves-chip" data-c="${c}" aria-pressed="${on}">${label}</button>`;
    return `<div class="chips" role="group" aria-label="Filtros">${chip("all", "Todos", !f2.kind && !f2.st)}${chip("income", "Receitas", f2.kind === "income")}${chip("expense", "Despesas", f2.kind === "expense")}${chip("pending", "Pendentes", f2.st === "pending")}</div>`;
  }
  function movesView() {
    movesDefaults();
    const f2 = ctx.moves;
    const calOn = Features.visible(ctx.state, "calendario");
    const title = `<div class="pageTitle movesHead"><h2 id="movesTitle">Lançamentos</h2>${calOn ? viewSwitch() : ""}</div>`;
    if (calOn && ctx.movesView === "calendar") return title + calendarView();
    const panel = `${periodBar()}
    <div class="searchField">${icon("search", 20)}<input id="q" type="search" placeholder="Buscar descrição, categoria ou anotação" aria-label="Buscar lançamentos (descrição, categoria ou anotação)" value="${attr(f2.q)}" maxlength="60"></div>
    ${filterChips()}<div id="movesTotals"></div>`;
    const list2 = `<section class="section listSection" aria-label="Lançamentos do período"><div id="periodTransactions" class="list"></div></section>`;
    return title + (ctx.cols === 1 ? panel + list2 : `<div class="movesGrid"><aside class="movesAside">${panel}</aside><div>${list2}</div></div>`);
  }
  function movesData() {
    const all = filteredTxs(), f2 = ctx.moves, today2 = ctx.today;
    const filtered = !!(f2.kind || f2.st || String(f2.q || "").trim());
    const ym = Period.fullMonth(f2.from, f2.to);
    const totals = ym != null && !filtered ? monthSummaryHtml(Totals.month(ctx.state, ym, today2), !!ctx.device.accumulateBalance) : periodSummaryHtml(all);
    const shown = all.slice(0, f2.limit), groups = [];
    for (const t of shown) {
      const g = groups.at(-1);
      if (g && g.date === t.date) g.txs.push(t);
      else groups.push({ date: t.date, txs: [t] });
    }
    const rows = groups.map((g) => `<h4 class="dayHead"><span>${esc((g.date === today2 ? "Hoje · " : "") + MonthCalendar.dayTitle(g.date, today2))}</span>${dayTotalHtml(Period.dayTotal(g.txs))}</h4>${g.txs.map((t) => txRow(t, { noDate: true })).join("")}`).join("");
    return {
      totals,
      count: all.length,
      list: rows ? rows + (all.length > shown.length ? btn(`Mostrar mais (${all.length - shown.length} restantes)`, { act: "moves-more", cls: "soft wide" }) : "") : String(f2.q || "").trim() ? `<div class="empty glass"><b>Nenhum lançamento encontrado</b><span>Tente outra palavra ou troque o mês. A busca procura na descrição, na categoria e nas anotações.</span></div>` : `<div class="empty glass"><b>Nenhum lançamento neste período</b><span>Troque o mês ou ajuste os filtros. Você também pode começar por aqui:</span>
        <div class="btnGrid">${btn("Despesa", { act: "new-tx", data: { kind: "expense" }, icon: "arrow-downward", iconSize: 18 })}${btn("Receita", { act: "new-tx", data: { kind: "income" }, icon: "arrow-upward", iconSize: 18 })}</div></div>`
    };
  }
  function monthSummaryHtml(t, accumulate) {
    const past = t.whenIs === Totals.WHEN.PAST;
    const [title, main] = accumulate && past ? ["Saldo no fim do mês", t.closing] : accumulate ? ["Previsto no fim do mês", t.closing] : past ? ["Resultado do mês", t.result] : ["Resultado previsto do mês", t.resultForecast];
    const line2 = (label, v, sign, cls) => `<div class="msLine"><span>${esc(label)}</span><b class="num ${cls}">${sign ? sign + " " : ""}${money(v)}</b></div>`;
    let lines = "";
    if (accumulate) lines += line2(t.whenIs === "CURRENT" ? "Saldo atual" : t.whenIs === "FUTURE" ? "Previsto no início do mês" : "Saldo no início do mês", t.opening, "", t.opening < 0 ? "red" : "");
    if (past || !accumulate) {
      lines += line2("Entrou", t.realizedIn, "+", "green") + line2("Saiu", t.realizedOut, "−", "red");
      if (t.goalsSaved !== 0) lines += line2("Guardado em metas", t.goalsSaved, "−", "goalTxt");
    }
    if (!past) {
      lines += line2("A receber", t.toReceive, "+", "green") + line2("A pagar", t.toPay, "−", "red");
      if (t.goalsPlanned > 0) lines += line2("Reservado para metas", t.goalsPlanned, "−", "goalTxt");
    } else {
      if (t.toReceive > 0) lines += line2("Ficou a receber", t.toReceive, "", "muted");
      if (t.toPay > 0) lines += line2("Ficou a pagar", t.toPay, "", "muted");
    }
    const F = Money.format;
    const note3 = !hidden() && !past && (t.realizedOut > 0 || t.goalsSaved > 0) ? (t.realizedOut > 0 && t.goalsSaved > 0 ? `Já saíram ${F(t.realizedOut)} este mês e ${F(t.goalsSaved)} foram para metas.` : t.realizedOut > 0 ? `Já saíram ${F(t.realizedOut)} este mês.` : `${F(t.goalsSaved)} foram para metas este mês.`) + " As compras no cartão contam pela fatura." : "";
    const once = accumulate && !past && t.goalsPlanned === 0 && t.goalsSaved > 0 ? "O que já foi guardado em metas já está fora do saldo atual." : "";
    return `<section class="monthSummary glass" aria-label="Resumo do mês"><small class="msTitle">${esc(title)}</small>
    <b class="msMain num${main < 0 ? " negative" : ""}">${money(main)}</b>${lines}
    ${note3 || once ? `<p class="msNote">${esc(note3)}${note3 && once ? "<br>" : ""}${esc(once)}</p>` : ""}</section>`;
  }
  function periodSummaryHtml(all) {
    const fl = Finance.flow(all), pend = Period.pending(all);
    const acc = movesAccumulated();
    const bal = acc ? acc.balance : fl.income - fl.expense;
    const forecast = acc ? acc.forecast : bal + pend.toReceive - pend.toPay, hasPend = acc ? forecast !== bal : pend.toReceive > 0 || pend.toPay > 0;
    const col = (label, v, cls, subL, sv, scls, show) => `<div><small>${label}</small><b class="num ${cls}">${money(v)}</b>${show ? `<small class="statSub">${subL} <b class="num ${scls}">${money(sv)}</b></small>` : ""}</div>`;
    return `<section class="periodSummary glass" aria-label="Resumo do período"><div class="sumGrid">
      ${col("Receitas", fl.income, "green", "a receber", pend.toReceive, "green", pend.toReceive > 0)}
      ${col("Despesas", fl.expense, "red", "a pagar", pend.toPay, "red", pend.toPay > 0)}
      ${col("Saldo", bal, bal < 0 ? "negative" : "", "previsto", forecast, forecast < 0 ? "negative" : "accent", hasPend)}</div>
    ${acc ? '<small class="muted sumNote">Saldo acumulado: inclui o saldo das contas que vem dos meses anteriores.</small>' : ctx.device.accumulateBalance ? '<small class="muted sumNote">Com filtro, o saldo mostra só este período (sem acumular).</small>' : ""}</section>`;
  }
  function movesAccumulated() {
    const f2 = ctx.moves, s = ctx.state, today2 = ctx.today;
    if (!ctx.device.accumulateBalance || f2.kind || f2.st || String(f2.q || "").trim()) return null;
    const lastTx = s.txs.reduce((m3, t) => t.date > m3 ? t.date : m3, today2);
    const until = f2.to || lastTx;
    return { balance: Finance.balanceAt(s, until), forecast: Finance.forecastAt(s, until, today2, !!f2.to) };
  }
  function dayTotalHtml(t) {
    if (hidden() || !t.hasFlow && !t.goals) return "";
    const net = t.net;
    const flow = t.hasFlow ? `<b class="${net < 0 ? "red" : "green"}" title="Resultado das movimentações deste dia" aria-label="Resultado das movimentações deste dia: ${net > 0 ? "mais " : net < 0 ? "menos " : ""}${attr(Money.format(Math.abs(net)))}">${net > 0 ? "+ " : net < 0 ? "− " : ""}${Money.format(Math.abs(net))}</b>` : "";
    const goals = t.goals ? `<small class="dayGoals ${t.goals > 0 ? "goalTxt" : "green"}${t.hasFlow ? "" : " only"}">${icon("flag", 14)}${esc(t.goals > 0 ? `${Money.format(t.goals)} em metas` : `${Money.format(-t.goals)} retirados de metas`)}</small>` : "";
    return `<span class="dayTotal">${flow}${goals}</span>`;
  }
  function txRow(t, o = {}) {
    const s = ctx.state, goalT = isGoal(t), payment = !!t.cardPayment, cardT = isCard(t), prev = isProjected(t), trT = isTransfer(t), refT = isRefund(t);
    const late = !t.paid && !cardT && t.date < ctx.today;
    const legs = trT ? Transfers.legsOf(s, t) : null;
    const trTxt = !trT ? "" : !legs ? "Transferência" : t.kind === "expense" ? `Enviada para ${account(s, legs.toId)?.name ?? "Conta"}` : `Recebida de ${account(s, legs.fromId)?.name ?? "Conta"}`;
    const statusTxt = prev ? "Prevista · recorrência" : goalT ? t.kind === "expense" ? "Guardado na meta" : "Retirado da meta" : trT ? trTxt : payment ? "Pagamento de fatura" : refT ? "Estorno no cartão" : cardT ? "No cartão" : !t.paid ? late ? t.kind === "income" ? "Vencida · a receber" : "Vencida · a pagar" : t.kind === "income" ? "A receber" : "A pagar" : t.kind === "income" ? "Recebida" : "Paga";
    const stCls = goalT ? "goalTxt" : trT ? "muted" : late ? "red" : cardT ? "cardTxt" : t.paid && !prev ? "green" : "muted";
    const when = [o.noDate ? "" : brDate(t.date), t.paid && t.scheduledDate ? `previsto ${brDate(t.scheduledDate)}` : ""].filter(Boolean).join(" · ");
    const where = cardT ? `Cartão ${card(s, t.cardId)?.name ?? ""}` : s.accounts.length > 1 ? account(s, t.accountId)?.name ?? "Conta" : null;
    const sub = [Words.ordinal(TxForm.displayCategory(t.category)), where].filter(Boolean).join(" · ");
    const noteLine = String(t.note ?? "").split("\n").find((l) => l.trim())?.trim() ?? "";
    const toggle = prev ? `<span class="chk ghost" title="Previsto: o lançamento é criado quando o mês chegar">${icon("repeat", 18)}</span>` : goalT ? `<span class="chk ghost" title="${t.kind === "expense" ? "Guardado na meta" : "Retirado da meta"}">${icon("flag", 18)}</span>` : trT ? `<span class="chk ghost" title="Transferência entre contas: não conta como receita nem despesa">${icon("transfer", 18)}</span>` : cardT || payment ? `<span class="chk ghost" title="${payment ? "Pagamento de fatura" : refT ? "Estorno no cartão" : "Compra no cartão"}">${icon("credit-card", 18)}</span>` : `<button type="button" class="chk${t.paid ? " on" : ""}" data-act="toggle-paid" data-id="${attr(t.id)}" aria-label="${t.paid ? `Desfazer confirmação: ${t.kind === "income" ? "recebido" : "pago"}` : t.kind === "income" ? "Marcar como recebido" : "Marcar como pago"}: ${attr(t.desc)}">${icon("check", 16)}</button>`;
    const what = goalT ? t.kind === "expense" ? "guardado na meta" : "retirado da meta" : trT ? t.kind === "expense" ? "transferência enviada" : "transferência recebida" : refT ? "estorno no cartão" : t.kind === "income" ? "receita" : "despesa";
    const sign = t.kind === "expense" && !refT ? "−" : "+";
    const amtCls = trT ? "" : refT ? "green" : goalT && t.kind === "expense" ? "goalTxt" : t.kind === "expense" ? "red" : "green";
    return `<div class="tx ${t.kind}${goalT ? " goalMove" : ""}${trT ? " transfer" : ""}${t.paid ? "" : " pending"}${payment ? " payment" : ""}${prev ? " projected" : ""}" data-act="${prev ? "edit-recurring" : "edit-tx"}" data-id="${attr(prev ? t.recurringId : t.id)}" role="button" tabindex="0" aria-label="${attr(Words.ordinal(t.desc))}, ${prev ? "previsto, " : ""}${what}${goalT ? "," : " de"} ${attr(money(Math.abs(t.value)))} em ${brDate(t.date)}${noteLine ? `, anotação: ${attr(noteLine)}` : ""}">
    ${toneTile(txIcon(t), txTone(t, prev), 42)}<span class="meta"><b class="txName">${esc(Words.ordinal(t.desc))}</b>${sub ? `<small>${esc(sub)}</small>` : ""}${noteLine ? `<small class="txNoteLine" title="${attr(t.note)}">${esc(noteLine)}</small>` : ""}<small class="txStatus ${stCls}">${esc(statusTxt)}${when ? ` · ${esc(when)}` : ""}</small></span>
    <span class="amount num ${amtCls}">${sign} ${money(Math.abs(t.value))}</span>${toggle}</div>`;
  }
  function summaryInfo() {
    const items = [
      "Só valores realizados (pagos ou recebidos), do período escolhido, o mesmo da aba Lançamentos.",
      "Despesas entram na data da compra, compras no cartão incluídas. A fatura só aparece como pagamento de conta, sem contar de novo.",
      "Reservas para meta não são despesa: ficam à parte, em “Guardado em metas”.",
      "Os valores são do mês selecionado. Para mudar, use as setas ao lado do mês."
    ];
    openSheet({ title: "O que entra neste resumo", body: `<ul class="reportLines">${items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>
    <div class="sheetActions">${btn("Entendi", { cls: "primary", id: "infoOk" })}</div>`, onMount: (d) => {
      d.querySelector("#infoOk").onclick = () => closeSheet();
    } });
  }
  function allCategoriesSheet() {
    const s = ctx.state, f2 = ctx.moves;
    const inRange = s.txs.filter((t) => (!f2.from || t.date >= f2.from) && (!f2.to || t.date <= f2.to));
    const c = SummaryView.categories(s, inRange, 1e3);
    openSheet({ title: "Todas as categorias", subtitle: Period.label(f2.from, f2.to), body: `<div class="catRows">${c.all.map((r) => catRowHtml(r, c.all[0]?.value || 1)).join("")}</div>` });
  }
  function monthDetailSheet(ym) {
    const s = ctx.state, today2 = ctx.today;
    const m3 = SummaryView.evolution(s, today2, 6).find((x) => x.ym === +ym);
    if (!m3) return;
    const res = m3.income - m3.expense - m3.goals;
    const line2 = (l, v, cls) => `<div class="msLine"><span>${esc(l)}</span><b class="num ${cls}">${money(v)}</b></div>`;
    openSheet({
      title: cap2(brMonthYear(m3.ym)),
      body: `<section class="glass monthSummary">${line2("Receitas", m3.income, "green")}${line2("Despesas", m3.expense, "red")}
      ${m3.goals ? line2("Guardado em metas", m3.goals, "goalTxt") : ""}${line2("Resultado", res, res < 0 ? "red" : "accent")}</section>
    ${m3.current ? `<p class="muted small">Até o dia ${dom(today2)}, o mês ainda está em andamento.</p>` : ""}
    <div class="sheetActions">${btn("Ver os lançamentos do mês", { cls: "primary", id: "mdOpen", icon: "view-list", iconSize: 18 })}</div>`,
      onMount: (d) => {
        d.querySelector("#mdOpen").onclick = () => {
          closeSheet();
          ctx.movesView = "list";
          ctx.openMoves("", ymFirst(m3.ym), ymLast(m3.ym));
        };
      }
    });
  }
  function catRowHtml(r, max) {
    const lim = ctx.state.limits.get(r.name);
    const sub = r.cards.length ? r.cards.length === 1 ? `No cartão ${r.cards[0]}` : `Nos cartões ${r.cards.join(", ")}` : "";
    return `<div class="catRow">${toneTile(r.name === SummaryView.NO_CATEGORY ? "more-horiz" : catIcon(r.name), "exp", 40)}<div class="catMain">
    <div class="catTop"><b>${esc(Words.ordinal(r.name))}</b><span class="num">${money(r.value)}</span></div>
    <div class="budgetTrack${hidden() ? " sensitive" : ""}"><i class="expBar" style="width:${Math.max(2, r.value * 100 / max)}%"></i></div>
    ${sub ? `<small class="muted">${esc(sub)}</small>` : ""}
    ${lim != null ? `<small class="${r.value > lim ? "red" : "muted"}">${r.value > lim ? `${icon("warning", 13)} Acima do` : "Dentro do"} limite mensal de ${esc(money(lim))}</small>` : ""}</div></div>`;
  }
  function reportsView() {
    movesDefaults();
    const s = ctx.state, f2 = ctx.moves, today2 = ctx.today;
    const inRange = s.txs.filter((t) => (!f2.from || t.date >= f2.from) && (!f2.to || t.date <= f2.to));
    const fl = Finance.flow(inRange), gm = Finance.goalMoves(inRange);
    const ym = Period.fullMonth(f2.from, f2.to), status = SummaryView.status(f2.from, f2.to, today2);
    const head = `<div class="pageTitle reportsHead"><h2 id="reportsTitle">Resumo</h2><span class="headBtns">
      <button type="button" class="infoBtn big" data-act="summary-info" aria-label="O que entra neste resumo">${icon("info", 24)}</button>
      ${btn("PDF", { act: "pdf", cls: "pill", icon: "receipt-long", iconSize: 18, label: "Exportar relatório em PDF" })}</span></div>
    ${periodBar()}
    ${status ? `<span class="statusBadge">${icon("calendar-month", 16)}${esc(status.phase === "IN_PROGRESS" ? `Mês em andamento · dia ${status.day} de ${status.length}` : status.phase === "CLOSED" ? "Mês encerrado" : "Mês futuro")}</span>` : ""}`;
    let accBox = "";
    if (ctx.device.accumulateBalance) {
      const carried = f2.from ? Finance.balanceAt(s, addDays(f2.from, -1)) : s.accounts.reduce((n, a) => n + a.initial, 0);
      const until = f2.to || s.txs.reduce((m3, t) => t.date > m3 ? t.date : m3, today2);
      const closing = Finance.balanceAt(s, until);
      accBox = `<section class="glass resultBox accBox"><small class="muted">Saldo acumulado</small><b class="num ${closing < 0 ? "negative" : "accent"}">${money(closing)}</b>
      <div class="accRow"><small class="muted">Vindo dos meses anteriores</small><b class="num ${closing < 0 && carried < 0 ? "negative" : ""}">${money(carried)}</b></div>
      <small class="muted">Saldo das contas ao fim do período, com o saldo inicial e o que sobrou dos meses anteriores (opção em Ajustes › Cálculo do saldo).</small></section>`;
    }
    if (!inRange.length) {
      const name = ym != null ? MONTHS[ym % 12] : "este período";
      const empty = `<section class="comparison glass reportsEmpty"><b>Nada lançado em ${esc(name)} ainda</b>
      <p class="muted small">O resumo mostra o que já foi pago ou recebido. Troque o período ou lance uma receita ou despesa.</p>
      ${Features.visible(ctx.state, "calendario") ? btn("Ver no calendário", { act: "reports-calendar", cls: "link", icon: "calendar-month", iconSize: 18 }) : ""}</section>`;
      return head + accBox + empty;
    }
    const res = fl.income - fl.expense;
    const resLabel = status == null ? "Resultado do período" : status.phase === "IN_PROGRESS" ? "Resultado até agora" : "Resultado do mês";
    const showFc = ym != null && ym >= ymOf(today2);
    const fc = showFc ? Totals.month(s, ym, today2).closing : 0;
    const goalsRow = gm.saved > 0 || gm.withdrawn > 0 ? `<div class="goalsSaved"><span class="goalTxt">${icon("flag", 20)}</span><span class="meta"><b>Guardado em metas</b><small>Não entra nas despesas</small></span><b class="num goalTxt">${money(gm.net)}</b></div>` : "";
    const result2 = `<section class="glass resultCard" aria-label="Resultado"><div class="resTop">
      <div><small class="muted">${resLabel}</small><b class="resMain num ${res < 0 ? "negative" : "green"}">${money(res)}</b></div>
      ${showFc ? `<div class="resFc"><small class="muted">Saldo previsto em ${dm4(ymLast(ym))}</small><b class="num ${fc < 0 ? "negative" : "accent"}">${money(fc)}</b></div>` : ""}</div>${goalsRow}</section>`;
    const c = PeriodCompare.of(f2.from, f2.to, today2);
    const prev = c ? Finance.flow(s.txs.filter((t) => t.date >= c.from && t.date <= c.to)) : null;
    const vs = status == null ? "vs. período anterior" : status.phase === "IN_PROGRESS" ? "vs. mês anterior (mesmos dias)" : "vs. mês anterior";
    const deltaTxt = (cur, pv) => {
      const dl = SummaryView.delta(cur, prev, pv);
      return dl == null ? "" : hidden() ? "Variação oculta" : `${signedMoney(dl.amount)} ${vs}`;
    };
    const notes = (...l) => l.filter(Boolean).map((x) => `<small>${esc(x)}</small>`).join("");
    const nx = fl.income === 0 ? SummaryView.nextIncome(inRange) : null;
    const incNote = fl.income === 0 ? nx ? `Próxima: ${money(nx.amount)} em ${dm4(nx.date)}` : "Nada pendente" : "";
    const cs = SummaryView.cardSpend(s, inRange, today2);
    const cardNote = cs ? cs.invoiceDue ? `Inclui ${money(cs.amount)} no cartão · fatura em ${dm4(cs.invoiceDue)}` : `Inclui ${money(cs.amount)} no cartão` : "";
    const sums = `<section class="reportSum" aria-label="Receitas e despesas">
    <div class="glass"><small class="lbl">${icon("arrow-upward", 15)}Receitas</small><b class="num green">${money(fl.income)}</b>${notes(deltaTxt(fl.income, prev?.income), incNote)}</div>
    <div class="glass"><small class="lbl">${icon("arrow-downward", 15)}Despesas</small><b class="num red">${money(fl.expense)}</b>${notes(deltaTxt(fl.expense, prev?.expense), cardNote)}</div></section>`;
    const goalsOut = Math.max(0, gm.net), outTotal = fl.expense + goalsOut, scale = Math.max(fl.income, outTotal, 1);
    const by = /* @__PURE__ */ new Map();
    for (const t of inRange) if (t.kind === "income" && t.paid && isFlow(t)) {
      const k = String(t.category ?? "").trim() || "Sem categoria";
      by.set(k, (by.get(k) || 0) + t.value);
    }
    const ins = [...by].sort((x, y) => y[1] - x[1]);
    const pctIn = SummaryView.percents(ins.map((x) => x[1]));
    const [pE, pG] = SummaryView.percents([fl.expense, goalsOut]);
    const lg = (name, v, color, p) => `<li><i style="background:${color}"></i><span>${esc(name)}</span><b class="num">${money(v)}<small>${hidden() ? "••%" : p + "%"}</small></b></li>`;
    const inPart = fl.income > 0 ? `<div class="flowSeg${hidden() ? " sensitive" : ""}" aria-hidden="true"><i style="width:${fl.income * 100 / scale}%;background:var(--green)"></i></div>
      <ul class="flowLegend">${ins.map(([n, v], i) => lg(Words.ordinal(n), v, "var(--green)", pctIn[i])).join("")}</ul>` : `<p class="muted">${esc(nx ? `Nada recebido ainda. Próximo: ${money(nx.amount)} em ${dm4(nx.date)}` : ym != null ? "Nada pendente neste mês" : "Nada pendente neste período")}</p>`;
    const outPart = outTotal > 0 ? `<div class="flowSeg${hidden() ? " sensitive" : ""}" aria-hidden="true"><i style="width:${fl.expense * 100 / scale}%;background:var(--red)"></i>${goalsOut ? `<i style="width:${goalsOut * 100 / scale}%;background:var(--goal)"></i>` : ""}</div>
      <ul class="flowLegend">${lg("Despesas", fl.expense, "var(--red)", pE)}${goalsOut ? lg("Guardado em metas", goalsOut, "var(--goal)", pG) : ""}</ul>` : '<p class="muted small">Nenhuma despesa realizada; todo o valor recebido permaneceu disponível.</p>';
    const flowDesc = `Fluxo do dinheiro. Entrou ${hidden() ? "valor oculto" : Money.format(fl.income)}. Saiu ou foi para o cartão ${hidden() ? "valor oculto" : Money.format(outTotal)}.`;
    const flow = `<section class="comparison glass flowBox" role="group" aria-label="${attr(flowDesc)}">${eyebrow("Análises")}<h3>Fluxo do dinheiro</h3>
    <div class="flowHead"><b>Entrou</b>${fl.income > 0 ? `<b class="num">${money(fl.income)}</b>` : ""}</div>${inPart}
    <div class="flowHead"><b>Saiu ou foi para o cartão</b>${outTotal > 0 ? `<b class="num">${money(outTotal)}</b>` : ""}</div>${outPart}</section>`;
    const cat = SummaryView.categories(s, inRange);
    const max = cat.all[0]?.value || 1;
    const catCard = `<section class="comparison glass">${eyebrow("Despesas")}<h3>Despesas por categoria</h3>
    ${cat.all.length ? `<div class="catRows">${cat.top.map((r) => catRowHtml(r, max)).join("")}
      ${cat.others ? `<button type="button" class="catRow othersRow" data-act="all-categories">${toneTile("more-horiz", "exp", 40)}<div class="catMain"><div class="catTop"><b>Outras</b><span class="num">${money(cat.others.value)}</span></div>
        <small class="muted">${esc(Words.count(cat.othersCount, "categoria", "categorias"))} · toque para ver todas</small></div>${icon("chevron-right", 18)}</button>` : ""}</div>` : '<p class="muted small">Sem despesas realizadas no período.</p>'}</section>`;
    const evo = SummaryView.evolution(s, today2, 6);
    const emax = Math.max(1, ...evo.map((m3) => Math.max(m3.income, m3.expense)));
    const evoDesc = evo.map((m3) => brMonthYear(m3.ym) + (hidden() ? "" : `: receitas ${Money.format(m3.income)}, despesas ${Money.format(m3.expense)}`)).join("; ");
    const evoCard = `<section class="comparison glass">${eyebrow("Evolução")}<h3>Últimos 6 meses</h3>
    ${evo.length ? `<div class="evo${hidden() ? " sensitive" : ""}" role="group" aria-label="${attr(`Gráfico de receitas e despesas dos meses com lançamentos. Toque em um mês para ver o detalhe. ${evoDesc}`)}">${evo.map((m3) => `<button type="button" class="evoCol" data-act="month-detail" data-ym="${m3.ym}" aria-label="${attr(hidden() ? `${brMonthYear(m3.ym)}. Abrir o detalhe` : `${brMonthYear(m3.ym)}: receitas ${Money.format(m3.income)}, despesas ${Money.format(m3.expense)}. Abrir o detalhe`)}">
        <span class="evoVals" aria-hidden="true">${hidden() ? "" : `<i class="vInc">${esc(SummaryView.short(m3.income))}</i><i class="vExp">${esc(SummaryView.short(m3.expense))}</i>`}</span>
        <span class="pair" aria-hidden="true"><i class="inc" style="height:${m3.income * 100 / emax}%"></i><i class="exp" style="height:${m3.expense * 100 / emax}%"></i></span>
        <span class="evoM">${MONTHS_SHORT[m3.ym % 12]}${m3.current ? `<small>até dia ${dom(today2)}</small>` : ""}</span></button>`).join("")}</div>
    <small class="legendLine"><i class="dot inc"></i>Receitas <i class="dot exp"></i>Despesas</small>` : '<p class="muted small">Aparece quando houver pelo menos um mês com valores realizados.</p>'}</section>`;
    const left = [accBox, result2, sums, flow], right = [catCard, evoCard];
    return head + (ctx.cols === 1 ? [...left, ...right].join("") : cols(left, right));
  }
  function assistView() {
    const d = ctx.device, s = ctx.state, today2 = ctx.today;
    const back = ctx.cols === 1 ? btn("Início", { act: "go", data: { view: "home" }, cls: "link back", icon: "arrow-back", iconSize: 18 }) : "";
    const head = back + pageTitle("assistTitle", "No aparelho, sem internet", "Assistente", "Tudo é calculado neste aparelho, sem internet, a partir dos seus lançamentos. Toque em “Por quê?” para ver a regra usada.");
    const askBox = d.assistAsk ? `<section class="comparison glass" aria-label="Perguntas">${eyebrow("Pergunte")}
    <form id="askForm" class="askForm" novalidate><div class="searchField">${icon("search", 20)}<input id="askInput" type="search" maxlength="120" placeholder="Ex.: quanto gastei com mercado em agosto?" aria-label="Sua pergunta" value="${attr(ctx.lastQuestion || "")}"></div>
    ${btn("Perguntar", { submit: true, cls: "primary", icon: "send", iconSize: 18 })}</form>
    <div class="examples">${ASK_EXAMPLES.map((x) => btn(x, { act: "ask-example", data: { q: x }, cls: "pill small" })).join("")}</div>
    <div id="askAnswer">${ctx.lastQuestion ? answerHtml(ctx.lastQuestion) : ""}</div></section>` : "";
    let summary = "", tipsBox = "";
    if (d.assistTips) {
      const rep = Insights.report(s, today2, money);
      summary = `<section class="comparison glass">${eyebrow("Resumo")}<h3>${esc(rep.title)}</h3><ul class="reportLines">${rep.lines.map((l) => `<li>${esc(l)}</li>`).join("")}</ul>${why(rep.why)}</section>`;
      const all = Insights.tips(s, today2, money), vis = visibleTips(all), dis = all.filter((t) => d.dismissedTips.includes(t.id));
      tipsBox = `<section class="comparison glass">${eyebrow("Dicas")}<h3>Dicas de economia</h3>
      ${vis.length ? vis.map((t) => tipItem(t)).join("") : '<p class="muted small">Nenhuma dica no momento: nada fora do padrão nos seus lançamentos.</p>'}
      ${dis.length ? `<details class="dismissedBox"><summary>${icon("expand-more", 18)}Mostrar dispensadas (${dis.length})</summary>${dis.map((t) => tipItem(t, { dismissed: true })).join("")}</details>` : ""}</section>`;
    }
    const off = !d.assistAsk && !d.assistTips ? `<section class="comparison glass"><p class="muted">O resumo, as dicas e as perguntas estão desligados em Ajustes › Assistente.</p>${btn("Abrir Ajustes", { act: "go", data: { view: "prefs", fold: "assistente" }, cls: "soft" })}</section>` : "";
    return head + off + (ctx.cols === 1 ? askBox + summary + tipsBox : cols([askBox, summary], [tipsBox]));
  }
  function answerHtml(q) {
    const a = Ask.answer(q, ctx.state, ctx.today, money);
    const p = a.parsed;
    return `<div class="answer"><b>${esc(a.text)}</b><small>${esc(a.understood)}</small>
    ${a.matches.length ? btn("Ver lançamentos", { act: "open-moves", data: { q: p.category ?? p.words[0] ?? "", from: p.period.from, to: p.period.to, kind: p.kind ?? "" }, cls: "pill small", icon: "chevron-right", iconSize: 16 }) : ""}</div>`;
  }
  var manage = (title, sub, actions2) => `<div class="manageItem"><div><b>${esc(title)}</b><small>${esc(sub)}</small></div><div class="manageActions">${actions2}</div></div>`;
  function prefsPages(env2) {
    const s = ctx.state, d = ctx.device, hasPin = !!d.pinHash;
    const nperm = typeof Notification === "undefined" ? "unsupported" : Notification.permission;
    const n = [d.assistCategory, d.assistTips, d.assistAsk].filter(Boolean).length;
    const P = {};
    P.aparencia = { title: "Aparência", icon: "palette", sub: `Tema: ${themeLabel(s.theme)}${d.glass ? " · efeito vidro" : ""}`, body: () => `
    ${check("glass", "Efeito vidro", d.glass, { sub: "Cartões translúcidos sobre um fundo com brilhos suaves nas cores do tema. Vale para todos os temas e fica só neste aparelho." })}
    <h4 class="fLabel">Tema</h4><div class="themeChoices" role="radiogroup" aria-label="Tema">${THEMES.map(([id, label]) => `<button type="button" role="radio" class="themeChoice${s.theme === id ? " active" : ""}" data-act="theme" data-id="${id}" aria-checked="${s.theme === id}">
      <span>${esc(label)}${s.theme === id ? icon("check", 16) : ""}</span><span class="swatches t-${id}"><i></i><i></i><i></i><i></i></span></button>`).join("")}</div>
    <p class="muted small">“Sistema” acompanha o modo claro/escuro do aparelho.</p>` };
    P.avisos = { title: "Avisos de vencimento", icon: "notifications", sub: env2.remote ? "Feitos pelo celular" : d.notifications && nperm === "granted" ? "Avisos de vencimento ligados" : "Avisos de vencimento desligados", body: () => env2.remote ? `
    <p class="muted small">No modo remoto, os avisos de vencimento chegam pelo próprio celular.</p>
    ${btn("Ver vencimentos agora", { act: "notify-now", cls: "soft", icon: "notifications", iconSize: 18 })}` : `
    ${check("notifications", "Avisar vencimentos", d.notifications && nperm === "granted", { sub: "Contas a pagar, valores a receber e faturas, uma vez por dia a partir das 9h, com o Finan+ aberto", disabled: nperm === "unsupported" })}
    ${nperm === "denied" ? '<p class="muted small">As notificações estão bloqueadas para este site. Libere nas configurações do navegador.</p>' : ""}
    ${nperm === "unsupported" ? '<p class="muted small">Este navegador não oferece notificações.</p>' : ""}
    ${btn("Avisar agora", { act: "notify-now", cls: "soft", icon: "notifications", iconSize: 18 })}
    <p class="muted small">Sites não podem rodar com o navegador fechado sem um servidor. Para manter tudo no aparelho, os avisos aparecem quando o Finan+ é aberto (ou fica aberto) a partir das 9h. O Início mostra os próximos vencimentos.</p>` };
    P.saldo = { title: "Cálculo do saldo", icon: "calculate", sub: d.accumulateBalance ? "Saldo acumulado entre os meses" : "Cada mês com o seu saldo", body: () => `
    ${check("accumulateBalance", "Acumular saldo entre os meses", d.accumulateBalance, { sub: "Ligado, o resumo de cada mês em Lançamentos parte do saldo das contas e mostra o previsto no fim do mês; o Resumo e o relatório em PDF mostram o saldo acumulado. Desligado, cada mês mostra o resultado do que entrou e saiu nele." })}
    <p class="muted small">Fica só neste aparelho (não vai para o backup). Receitas e despesas continuam sendo só as do período.</p>` };
    P.assistente = { title: "Assistente", icon: "auto-awesome", sub: `${n} de 3 funções ligadas`, body: () => `
    <p class="muted small">Funciona só neste aparelho, sem internet e sem enviar dados. Cada função pode ser desligada.</p>
    ${check("assistCategory", "Sugerir categoria", d.assistCategory, { sub: "Ao digitar a descrição de um lançamento novo" })}
    ${check("assistTips", "Resumo e dicas", d.assistTips, { sub: "No Início: um aviso do mês, gastos fora do padrão, fixos, duplicados" })}
    ${check("assistAsk", "Perguntas rápidas", d.assistAsk, { sub: "Ex.: “quanto gastei com mercado em agosto?”" })}
    ${d.dismissedTips.length ? btn(`Restaurar ${Words.count(d.dismissedTips.length, "dica dispensada", "dicas dispensadas")}`, { act: "restore-all-tips", cls: "soft small" }) : ""}
    <details class="learned"><summary>${icon("expand-more", 18)}Ver o que o assistente aprendeu</summary>${learnedHtml()}</details>` };
    P.recorrencias = { title: "Recorrências", icon: "repeat", sub: s.recurring.length ? Words.count(s.recurring.length, "recorrência cadastrada", "recorrências cadastradas") : "Nenhuma recorrência cadastrada", body: () => `
    <div class="foldTools">${btn("Nova", { act: "new-recurring", icon: "add", iconSize: 18, cls: "soft small" })}</div>
    ${s.recurring.length ? `<div class="navList">${s.recurring.map((r) => {
      const where = r.cardId ? `Cartão ${card(s, r.cardId)?.name ?? ""}` : s.accounts.length > 1 ? account(s, r.accountId)?.name ?? "" : "";
      return navRow({
        act: "edit-recurring",
        data: { id: r.id },
        icon: catIcon(r.category),
        tone: r.kind === "income" ? "inc" : "exp",
        title: Words.ordinal(r.desc),
        sub: [`${money(r.value)} · dia ${r.day}`, Words.ordinal(r.category), where, r.active ? "" : "pausada"].filter(Boolean).join(" · ")
      });
    }).join("")}</div>` : '<p class="muted small">Você também pode ligar “Repetir” em Mais opções ao criar um lançamento.</p>'}` };
    P.privacidade = { title: "Privacidade e segurança", icon: "shield", sub: (hasPin ? "Bloqueio ativo" : "Bloqueio desativado") + (s.privacy ? " · valores ocultos" : ""), body: () => `
    <div class="manageItem"><div><b>Bloqueio por PIN</b><small>${hasPin ? "Ativo: o PIN é pedido ao abrir o Finan+" : "Desativado. Defina um PIN de 4 a 8 números."}</small></div>
      <div class="manageActions">${btn(hasPin ? "Trocar" : "Definir PIN", { act: "pin-set", cls: hasPin ? "soft small" : "primary small" })}</div></div>
    ${check("privacy", "Ocultar valores", s.privacy, { sub: "Esconde os valores em reais na tela e nos avisos (Ctrl+H)" })}
    ${selectField("autoLock", "Bloqueio automático", AUTOLOCK_OPTIONS.map((m3) => [String(m3), m3 === 0 ? "Desativado" : `${m3} ${m3 > 1 ? "minutos" : "minuto"} sem usar`, "lock"]), String(s.autoLock || 0), { disabled: !hasPin, hint: hasPin ? "" : "Precisa de um PIN." })}
    ${env2.remote ? `<div class="manageItem"><div><b>Conectado ao celular</b><small>Acesso pela rede do Finan+ Android</small></div><div class="manageActions">${btn("Desconectar", { act: "remote-logout", cls: "soft small" })}</div></div>` : ""}
    <div class="infoBox">${icon("lock", 18)}<p>${env2.remote ? "Modo remoto: os dados ficam no celular (criptografados lá) e chegam por conexão criptografada (HTTPS). Nada financeiro é gravado neste navegador; o PIN abaixo vale só para ele." : env2.encrypted ? "Os dados ficam criptografados (AES-256-GCM) neste navegador, com uma chave que não pode ser lida nem pelo próprio site. Nada é enviado para servidores." : "Atenção: este navegador não oferece as funções de criptografia necessárias. Os dados ficam neste aparelho, mas sem criptografia."} O PIN nunca vai para o backup.</p></div>
    <p class="muted small">Navegadores não permitem bloquear capturas de tela. Ao compartilhar a tela, ligue “Ocultar valores”.</p>
    ${hasPin ? `<div class="sheetDanger">${dangerText("Remover PIN", { act: "pin-remove" })}</div>` : ""}` };
    P.dados = { title: "Dados e backup", icon: "database", sub: "Backup, backup automático, restauração, CSV e PDF", body: () => `
    <div class="btnGrid">${btn("Exportar CSV", { act: "csv", icon: "table-view", iconSize: 18 })}${btn("Backup JSON", { act: "backup", icon: "download", iconSize: 18 })}
    ${btn("Restaurar", { act: "restore", icon: "upload", iconSize: 18 })}${btn("Relatório em PDF", { act: "pdf", icon: "picture-as-pdf", iconSize: 18 })}</div>
    <p class="muted small">O backup JSON é compatível com o app Android e com a versão Linux do Finan+: dá para levar os dados de um para o outro. O arquivo de backup não é criptografado; guarde-o em local seguro. Restaurar também abre as cópias criptografadas do backup automático (pede a senha).</p>
    ${autoBackupHtml()}
    ${env2.remote ? "" : `<div class="sheetDanger">${dangerText("Apagar tudo", { act: "wipe" })}</div>`}` };
    P.recursos = { title: "Recursos do app", icon: "tune", sub: Features.hidden(s).length ? Words.count(Features.hidden(s).length, "recurso oculto", "recursos ocultos") : "Tudo visível", body: () => `
    <p class="muted small">Escolha o que aparece no Finan+. Ocultar só tira da tela: nada é apagado, e as contas continuam certas. Itens ocultos somem do Início, de Meu dinheiro, do menu do + e das dicas do Assistente. A escolha vai no backup e vale também no app Android.</p>
    ${Features.groups.map((g) => `<h4 class="subhead">${esc(g)}</h4>${FEATURES.filter((f2) => f2.group === g).map((f2) => check(`feature:${f2.id}`, f2.title, Features.visible(s, f2.id), { sub: f2.desc })).join("")}`).join("")}` };
    P.apoiar = { title: "Apoiar o Finan+", icon: "hand-heart", sub: "Doação por Pix, de qualquer valor", body: donateHtml };
    P.sobre = { title: "Sobre", icon: "info", sub: `Conheça o Finan+ · versão ${APP_VERSION}`, body: () => aboutHtml(env2) };
    return P;
  }
  var PREF_GROUPS = [["Personalização", ["aparencia", "recursos", "avisos"]], ["Planejamento e automação", ["saldo", "assistente", "recorrencias"]], ["Segurança e dados", ["privacidade", "dados"]], ["Aplicativo", ["apoiar", "sobre"]]];
  var PREF_PAGES = PREF_GROUPS.flatMap((g) => g[1]);
  function featureMenu(id) {
    const f2 = Features.byId?.(id) ?? FEATURES.find((x) => x.id === id);
    return `<details class="featMenu"><summary aria-label="Opções do card ${attr(f2.title)}">${icon("tune", 20)}</summary>
    <div class="featMenuList" role="menu">${btn(`Ocultar ${f2.title} do app`, { act: "hide-feature", data: { id }, cls: "link", icon: "close", iconSize: 18 })}${btn("Escolher recursos…", { act: "features-page", cls: "link", icon: "tune", iconSize: 18 })}</div></details>`;
  }
  var navRow = (o) => `<button type="button" class="navRow" data-act="${o.act}"${Object.entries(o.data || {}).map(([k, v]) => ` data-${k}="${attr(v)}"`).join("")}>
  ${toneTile(o.icon, o.tone || "accent", 44)}<span class="meta"><b>${esc(o.title)}</b>${o.sub ? `<small>${esc(o.sub)}</small>` : ""}</span>${o.right ?? ""}${icon("chevron-right", 20)}</button>`;
  function prefsView(env2) {
    const P = prefsPages(env2), page = P[ctx.page.prefs] ? ctx.page.prefs : null;
    if (page) {
      const p = P[page];
      return `${backLink("Ajustes", { act: "page", data: { view: "prefs", page: "" } })}<div class="pageTitle"><h2 id="prefsTitle" class="pageH" tabindex="-1">${esc(p.title)}</h2></div>
      <section class="glass prefsPage">${p.body()}</section>`;
    }
    const head = `<div class="pageTitle"><h2 id="prefsTitle">Ajustes</h2><p class="lockLine">${icon("lock", 16, "green")}<span>${env2.remote ? "Tudo é salvo no celular, pela rede local." : env2.encrypted ? "Tudo fica criptografado neste aparelho." : "Tudo fica salvo neste aparelho."}</span></p></div>`;
    const invite = !ctx.device.pinHash && !env2.remote ? `<div class="inviteBox"><span>Proteja o app com um PIN.</span>${btn("Ativar", { act: "pin-set", cls: "primary small" })}</div>` : "";
    const prefOff = { assistente: !Features.visible(ctx.state, "assistente"), recorrencias: !Features.visible(ctx.state, "recorrencias") };
    const groups = PREF_GROUPS.map(([title, ids]) => `<h3 class="prefsGroup">${esc(title)}</h3><div class="navList glass">${ids.filter((id) => !prefOff[id]).map((id) => navRow({ act: "page", data: { view: "prefs", page: id }, icon: P[id].icon, title: P[id].title, sub: P[id].sub }) + (id === "privacidade" ? invite : "")).join("")}</div>`);
    return head + (ctx.cols === 1 ? groups.join("") : cols(groups.slice(0, 2), groups.slice(2)));
  }
  function autoBackupHtml() {
    const why2 = unavailable(), c = config();
    const head = '<h4 class="subhead" id="autoBackup">Backup automático</h4>';
    if (why2) return `${head}<p class="muted small">${esc(why2)}</p>`;
    if (!c.enabled) return `${head}<p class="muted small">Uma cópia criptografada por dia numa pasta sua (por exemplo, uma pasta sincronizada com o Google Drive, o Syncthing ou o Nextcloud). A cópia do dia é feita quando o Finan+ está aberto. Só o Finan+ com a senha consegue abrir.</p>
    ${btn("Definir senha e escolher pasta", { act: "ab-enable", cls: "soft", icon: "sync", iconSize: 18 })}`;
    const when = c.lastAt ? (() => {
      const t = new Date(c.lastAt);
      return `Última cópia: ${brDate(`${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, "0")}-${String(t.getDate()).padStart(2, "0")}`)} às ${String(t.getHours()).padStart(2, "0")}:${String(t.getMinutes()).padStart(2, "0")}${c.lastFile ? ` (${c.lastFile})` : ""}`;
    })() : "Nenhuma cópia ainda.";
    return `${head}<div class="manageItem"><div><b>Pasta: ${esc(c.folder || "escolhida")}</b><small>${esc(when)}</small></div></div>
    ${c.lastError ? `<p class="small red" role="alert">${esc(c.lastError)}</p>` : ""}
    ${btn("Permitir acesso à pasta", { act: "ab-permit", cls: "primary wide", icon: "lock-open", iconSize: 18, id: "abPermit" }).replace("<button", "<button hidden")}
    ${selectField("abKeep", "Guardar", KEEP_OPTIONS.map((k) => [String(k), `As últimas ${k} cópias`, "history"]), String(c.keep), { hint: "Cópias mais antigas com o nome finan-plus-auto-… são apagadas. Os outros arquivos da pasta não são tocados." })}
    <div class="btnGrid">${btn("Fazer agora", { act: "ab-now", icon: "download", iconSize: 18 })}${btn("Trocar pasta", { act: "ab-folder", icon: "sync", iconSize: 18 })}
      ${btn("Trocar senha", { act: "ab-password", icon: "key", iconSize: 18 })}</div>
    <div class="sheetDanger">${dangerText("Desligar o backup automático", { act: "ab-disable" })}</div>`;
  }
  function learnedHtml() {
    const s = ctx.state;
    const part = (k) => {
      const c = new Categorizer(s, k, ctx.dict), w = c.learnedWords();
      return `<small class="eyebrow">${k === "expense" ? "Despesas" : "Receitas"} · ${Words.count(c.trainingSize, "lançamento analisado", "lançamentos analisados")}</small>
      ${w.length ? `<div class="manageList">${w.map(([cat, ws]) => manage(cat, ws.map(([x, n]) => `${x} (${n})`).join(", "), "")).join("")}</div>` : '<p class="muted small">Ainda não há palavras repetidas o suficiente.</p>'}`;
    };
    return `<p class="muted small">O aprendizado vem dos seus próprios lançamentos (que ficam criptografados no aparelho). Não existe uma cópia separada: corrigir a categoria de um lançamento corrige o aprendizado, e apagar o lançamento apaga o que ele ensinou.</p>
    ${part("expense")}${part("income")}
    <p class="muted small">Dicionário inicial: ${ctx.dict ? ctx.dict.sections.length : 0} seções, arquivo aberto assistente/dicionario.txt. As regras de cada função estão descritas em ASSISTENTE.md no código-fonte.</p>`;
  }
  var REPO_WEB = "https://github.com/finanplus-web/finan_plus";
  var REPO_LINUX = "https://github.com/finanplus-web/finan_plus_linux";
  var LINUX_DOWNLOAD = "https://github.com/finanplus-web/finan_plus_linux/releases/latest";
  var extLink = (href, ic, title, sub) => `<a class="extLink" href="${attr(href)}" target="_blank" rel="noopener noreferrer">${icon(ic, 22)}<span><b>${esc(title)}</b><small>${esc(sub)}</small></span>${icon("open-in-new", 18)}</a>`;
  var donateHtml = () => `
    <p class="muted">O Finan+ é gratuito, sem anúncios e sem coleta de dados. Se ele ajuda você, dá para apoiar o desenvolvimento com um Pix de qualquer valor. É opcional e nada muda no app.</p>
    <div class="pixDonate">${qrSvg()}<div class="pixDonateActs">
      ${btn("Copiar Pix copia e cola", { act: "copy-pix", cls: "primary", icon: "favorite", iconSize: 18 })}
      ${btn("Copiar chave Pix", { act: "copy-pix-key" })}
      <small class="muted">No celular, aponte a câmera do app do banco para o QR Code, ou copie o código e cole na área Pix. Você escolhe o valor.</small></div></div>`;
  function aboutHtml(env2) {
    const paras = [
      "Finan+ é um aplicativo para gerenciamento financeiro pessoal, desenvolvido com foco em simplicidade, privacidade, leveza e funcionamento offline.",
      "O aplicativo permite organizar receitas, despesas, contas, cartões, categorias, limites mensais, metas e lançamentos recorrentes, além de acompanhar saldos e relatórios financeiros.",
      "Esta é a versão web (PWA): funciona no navegador do celular ou do computador, pode ser instalada como aplicativo e continua funcionando sem internet. Os dados ficam no aparelho, criptografados com AES-256-GCM e chave não extraível guardada pelo próprio navegador, sem conta, cadastro ou servidor.",
      "Inclui avisos de vencimento, bloqueio por PIN, relatório em PDF e backup em JSON compatível com o app Android e com a versão Linux.",
      "O assistente (sugestão de categoria, resumo do mês, dicas de economia e perguntas rápidas) funciona inteiro no aparelho, sem internet e sem modelo de IA externo: são regras e um classificador simples, com código aberto e explicação em cada resposta.",
      "A interface combina conceitos do Material 3 com elementos visuais inspirados em Liquid Glass, com layout próprio para computador e notebook e os temas Gruvbox, OLED, Gruvbox OLED, Tokyo Night e Nord."
    ];
    return `${paras.map((p) => `<p class="muted">${esc(p)}</p>`).join("")}
    <p><b>Privacidade em primeiro lugar: seus dados financeiros permanecem no seu dispositivo.</b></p>
    <h4 class="subhead">Desenvolvimento</h4>
    <p class="muted">Finan+ é um projeto independente desenvolvido de forma colaborativa com auxílio de inteligência artificial. A concepção, as decisões de produto, os testes e o direcionamento da experiência são realizados por Juscelino Be, autor e idealizador do projeto, enquanto a inteligência artificial auxilia na implementação, revisão e evolução do código.</p>
    <div class="soft">${eyebrow("Idealizado e desenvolvido por")}<b class="big">Juscelino Be</b></div>
    <h4 class="subhead">Licença</h4>
    <p class="muted pre">Finan+ — Copyright (C) 2026 Juscelino Be.

Este programa é software livre: você pode redistribuí-lo e/ou modificá-lo sob os termos da Licença Pública Geral GNU (GNU GPL), publicada pela Free Software Foundation, na versão 3 da licença ou (a seu critério) qualquer versão posterior.

Este programa é distribuído na esperança de que seja útil, mas SEM NENHUMA GARANTIA, nem mesmo a garantia implícita de COMERCIABILIDADE ou de ADEQUAÇÃO A UMA FINALIDADE ESPECÍFICA. Veja a licença completa para mais detalhes.</p>
    <details class="license" data-src="licenca/LICENSE.txt"><summary>${icon("expand-more", 18)}Ver licença completa (GNU GPL v3)</summary><pre class="licenseText">Carregando…</pre></details>
    <p class="muted">Ícones: Phosphor Icons, © Phosphor Icons, sob a licença MIT (compatível com a GPL v3).</p>
    <details class="license" data-src="licenca/PHOSPHOR-MIT.txt"><summary>${icon("expand-more", 18)}Ver licença dos ícones (MIT)</summary><pre class="licenseText">Carregando…</pre></details>
    <p class="muted">Leitura de faturas em PDF: PDF.js da Mozilla, sob a Licença Apache 2.0.</p>
    <details class="license" data-src="licenca/APACHE-2.0.txt"><summary>${icon("expand-more", 18)}Ver licença do PDF.js (Apache 2.0)</summary><pre class="licenseText">Carregando…</pre></details>
    <h4 class="subhead">Código-fonte e outras versões</h4>
    <p class="muted">O código do Finan+ é aberto. Aqui estão o repositório desta versão web e a versão para computadores Linux, com os mesmos recursos e backup compatível.</p>
    <div class="linkList">
      ${extLink(REPO_WEB, "code", "Código-fonte do Finan+ web (PWA)", "github.com/finanplus-web/finan_plus")}
      ${extLink(LINUX_DOWNLOAD, "computer", "Baixar para Linux (.deb)", "Ubuntu 24.04+, Linux Mint 22, Debian 13, KDE neon")}
      ${extLink(REPO_LINUX, "code", "Código-fonte do Finan+ para Linux", "github.com/finanplus-web/finan_plus_linux")}
    </div>
    <p class="muted small">Também publicado junto com o app, na pasta js/ (módulos legíveis; js/app.bundle.js é a junção deles, sem minificar). ${env2.storageNote || ""}</p>
    <div class="btnGrid">${btn("Atalhos de teclado", { act: "shortcuts", icon: "keyboard", iconSize: 18 })}${btn("Novidades desta versão", { act: "whatsnew", icon: "history", iconSize: 18 })}
      ${btn("Ver apresentação", { act: "welcome", icon: "auto-awesome", iconSize: 18 })}</div>`;
  }
  var NAV = [
    ["home", "Início", "home", "home-fill"],
    ["moves", "Lançamentos", "swap-horiz", "swap-horiz-fill"],
    ["money", "Meu dinheiro", "account-balance-wallet", "account-balance-wallet"],
    ["reports", "Resumo", "pie-chart", "pie-chart-fill"],
    ["assist", "Assistente", "auto-awesome", "auto-awesome"],
    ["prefs", "Ajustes", "settings", "settings-fill"]
  ];
  var VIEW_TITLES = { home: "Início", moves: "Lançamentos", money: "Meu dinheiro", reports: "Resumo", assist: "Assistente", prefs: "Ajustes" };
  function sideNavHtml() {
    return NAV.map(([id, label, ic, icOn], i) => `<button type="button" class="${ctx.view === id ? "active" : ""}" data-act="go" data-view="${id}" aria-current="${ctx.view === id ? "page" : "false"}">
    ${icon(ctx.view === id ? icOn : ic, 22)}<span>${label}</span><kbd>${i + 1}</kbd></button>`).join("");
  }
  function sideFootHtml() {
    const s = ctx.state, today2 = ctx.today, ym = ymOf(today2);
    const t = Totals.month(s, ym, today2), bal = t.opening, fut = t.closing;
    return `<div class="sideBal"><small>Saldo atual</small><b class="num ${bal < 0 ? "negative" : ""}">${money(bal)}</b>
    <small>Previsto em ${dm4(ymLast(ym))}</small><b class="num future ${fut < 0 ? "negative" : ""}">${money(fut)}</b></div>
    <div class="sideTools">${btn("", { act: "toggle-privacy", cls: "icon small", icon: s.privacy ? "visibility" : "visibility-off", label: s.privacy ? "Mostrar valores (Ctrl+H)" : "Ocultar valores (Ctrl+H)" })}
    ${ctx.device.pinHash ? btn("", { act: "lock", cls: "icon small", icon: "lock", label: "Bloquear agora (Ctrl+L)" }) : ""}
    ${btn("", { act: "shortcuts", cls: "icon small", icon: "keyboard", label: "Atalhos de teclado (?)" })}</div>
    <small class="sideNote">${icon("shield", 12)} ${ctx.remote ? "Dados no celular (conexão segura)" : "Dados só neste aparelho"}</small>`;
  }
  function topbarHtml() {
    const s = ctx.state;
    const title = ctx.view === "home" ? `<div><small class="eyebrow">Controle financeiro</small><h1>Finan+</h1></div>` : `<div><small class="eyebrow">Finan+</small><h1>${VIEW_TITLES[ctx.view]}</h1></div>`;
    return `<div class="topTitle">${title}</div><div class="topActions">
    ${btn("Despesa", { act: "new-tx", data: { kind: "expense" }, cls: "soft", icon: "remove", iconSize: 18 })}
    ${btn("Receita", { act: "new-tx", data: { kind: "income" }, cls: "primary", icon: "add", iconSize: 18 })}
    ${btn("", { act: "search", cls: "icon", icon: "search", label: "Buscar lançamentos (Ctrl+F)" })}
    ${btn("", { act: "toggle-privacy", cls: "icon", icon: s.privacy ? "visibility" : "visibility-off", label: s.privacy ? "Mostrar valores (Ctrl+H)" : "Ocultar valores (Ctrl+H)" })}
    ${ctx.device.pinHash ? btn("", { act: "lock", cls: "icon", icon: "lock", label: "Bloquear agora (Ctrl+L)" }) : ""}
    <div class="menuWrap">${btn("", { act: "menu", cls: "icon", icon: "more-horiz", label: "Mais opções", id: "menuBtn" })}
      <div class="menu glass" id="menu" role="menu" hidden>
        ${[["new-transfer", "Transferência entre contas", "transfer", ""], ["shared-list", "Despesas compartilhadas", "group", ""], ["pdf", "Relatório em PDF", "picture-as-pdf", "Ctrl+P"], ["csv", "Exportar CSV", "table-view", "Ctrl+E"], ["backup", "Salvar backup JSON", "download", "Ctrl+S"], ["restore", "Restaurar backup", "upload", "Ctrl+O"], ["shortcuts", "Atalhos de teclado", "keyboard", "Ctrl+/"], ["about", "Sobre o Finan+", "info", ""]].map(([a, l, ic, k]) => `<button type="button" role="menuitem" data-act="${a}">${icon(ic, 18)}<span>${l}</span>${k ? `<kbd>${k}</kbd>` : ""}</button>`).join("")}
      </div></div></div>`;
  }
  function mobileHeaderHtml() {
    const s = ctx.state;
    return `<div><h1>Finan+</h1><small class="headDate">${esc(MonthCalendar.dayTitle(ctx.today, ctx.today))}</small></div><div class="headTools">
    <button type="button" class="privacyPill${s.privacy ? " on" : ""}" data-act="toggle-privacy" aria-label="${s.privacy ? "Mostrar valores financeiros" : "Ocultar valores financeiros"}">${icon("shield", 15)}<span>${s.privacy ? "Mostrar valores" : "Ocultar valores"}</span></button>
    <button type="button" class="headGear" data-act="go" data-view="prefs" aria-label="Ajustes">${icon("settings", 20)}</button></div>`;
  }
  function bottomNavHtml() {
    const item = (id) => {
      const [, label, ic, icOn] = NAV.find((n) => n[0] === id);
      const on = ctx.view === id || id === "home" && ctx.view === "assist";
      return `<button type="button" class="${on ? "active" : ""}" data-act="go" data-view="${id}" aria-current="${on ? "page" : "false"}">${icon(on ? icOn : ic, 22)}<span>${label}</span></button>`;
    };
    const plus = `<button type="button" class="fab navFab" data-act="add-choice" aria-label="Adicionar movimentação (segure para nova despesa)">${icon("add", 28)}</button>`;
    const top = `<button type="button" class="navTop" data-act="scroll-top" aria-label="Voltar ao topo">${icon("arrow-upward", 22)}</button>`;
    return `${item("home")}${item("moves")}${plus}${item("money")}${item("reports")}${top}`;
  }
  function fabHtml() {
    return "";
  }

  // js/remote.js
  var isRemote = () => typeof document !== "undefined" && !!document.querySelector('meta[name="finanplus-remote"]');
  var TOKEN_KEY = "finanplus-lan-token";
  var ss = () => {
    try {
      return globalThis.sessionStorage || null;
    } catch {
      return null;
    }
  };
  var getToken = () => {
    try {
      return ss()?.getItem(TOKEN_KEY) || null;
    } catch {
      return null;
    }
  };
  var setToken = (t) => {
    try {
      t ? ss()?.setItem(TOKEN_KEY, t) : ss()?.removeItem(TOKEN_KEY);
    } catch {
    }
  };
  var RemoteError = class extends Error {
    constructor(status, title, message, body) {
      super(message);
      this.status = status;
      this.title = title;
      this.body = body;
    }
  };
  async function call(method, path, body, fetchImpl = globalThis.fetch) {
    const t = getToken();
    let res;
    try {
      res = await fetchImpl(path, {
        method,
        cache: "no-store",
        headers: { "Content-Type": "application/json", ...t ? { Authorization: "Bearer " + t } : {} },
        body: body === void 0 ? void 0 : JSON.stringify(body)
      });
    } catch {
      throw new RemoteError(0, "Sem conexão com o celular", "Confira se o acesso pela rede continua ligado no celular e se os dois estão no mesmo Wi-Fi.");
    }
    let j = null;
    try {
      j = await res.json();
    } catch {
    }
    if (!res.ok) throw new RemoteError(res.status, j?.title || "Erro", j?.message || "Erro " + res.status, j);
    return j;
  }
  var _RemoteStore_instances, call_fn, take_fn;
  var RemoteStore = class {
    constructor(fetchImpl = globalThis.fetch) {
      __privateAdd(this, _RemoteStore_instances);
      this.fetch = fetchImpl;
      this.mode = "remote";
      this.locked = false;
      this.noDb = false;
      this.savedAt = 0;
      this.rev = void 0;
      this.themeRev = void 0;
      this.palette = null;
      this.queue = Promise.resolve();
      this.onUnauthorized = null;
    }
    get encrypted() {
      return true;
    }
    // HTTPS, e nada gravado neste navegador
    get remote() {
      return true;
    }
    async open() {
      const n = __privateMethod(this, _RemoteStore_instances, take_fn).call(this, await __privateMethod(this, _RemoteStore_instances, call_fn).call(this, "GET", "/api/remote/state"));
      return { status: "ok", state: n.state, dropped: n.droppedTotal };
    }
    async reload() {
      return __privateMethod(this, _RemoteStore_instances, take_fn).call(this, await __privateMethod(this, _RemoteStore_instances, call_fn).call(this, "GET", "/api/remote/state")).state;
    }
    /** grava no celular (em fila: gravações nunca se sobrepõem) */
    save(state) {
      const data = JSON.parse(toJson(state, void 0, { alwaysShared: true }));
      const job = this.queue.then(async () => {
        try {
          const j = await __privateMethod(this, _RemoteStore_instances, call_fn).call(this, "PUT", "/api/remote/state", { rev: this.rev, data });
          if (!Number.isSafeInteger(j?.rev)) throw new RemoteError(502, "Resposta inválida do celular", "Confirmação de gravação sem versão.");
          this.rev = j.rev;
          this.savedAt = Date.now();
        } catch (e) {
          if (e.status === 409) throw new ConflictError("Os dados foram alterados no celular.");
          throw e;
        }
      });
      this.queue = job.catch(() => {
      });
      return job;
    }
    /**
     * Algo mudou no celular desde a última leitura? Consulta leve, que não conta como uso
     * (o servidor continua desligando sozinho após 10 min parado).
     */
    async changed() {
      const j = await __privateMethod(this, _RemoteStore_instances, call_fn).call(this, "GET", "/api/rev");
      if (!Number.isSafeInteger(j?.data) || typeof j.rev !== "string") throw new RemoteError(502, "Resposta inválida do celular", "Versão em formato inesperado.");
      const theme = j.rev.split("-")[1] || "";
      const themeChanged = this.themeRev !== void 0 && theme !== this.themeRev;
      this.themeRev = theme;
      return themeChanged || j.data !== this.rev;
    }
    async logout() {
      try {
        await __privateMethod(this, _RemoteStore_instances, call_fn).call(this, "POST", "/api/logout");
      } catch {
      }
      setToken(null);
    }
    // o restante do Store não se aplica: os dados não ficam aqui
    async startOver() {
      this.locked = false;
    }
    async unreadableExport() {
      return null;
    }
    async wipe() {
      throw new Error("Apague os dados pelo celular.");
    }
    close() {
    }
    static async persist() {
      return false;
    }
  };
  _RemoteStore_instances = new WeakSet();
  call_fn = function(method, path, body) {
    return call(method, path, body, this.fetch).catch((e) => {
      if (e.status === 401) this.onUnauthorized?.();
      throw e;
    });
  };
  /** Resposta do celular validada antes de usar: versão inteira, dados num objeto, cores num objeto (ou nada). */
  take_fn = function(j) {
    if (!j || !Number.isSafeInteger(j.rev) || j.rev < 0 || !j.data || typeof j.data !== "object" || Array.isArray(j.data)) {
      throw new RemoteError(502, "Resposta inválida do celular", "Os dados recebidos não estão no formato esperado. Nada foi alterado.");
    }
    this.rev = j.rev;
    this.palette = j.palette && typeof j.palette === "object" ? j.palette : null;
    return normalize(j.data, { enforceLimits: false });
  };
  var sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  function pairFlow(el, message = "") {
    return new Promise((resolve) => {
      const shell = document.getElementById("shell");
      if (shell) shell.inert = true;
      el.hidden = false;
      let waiting = null;
      const form = (err3 = "") => {
        waiting = null;
        el.innerHTML = `<div class="lockBox glass pairBox" role="dialog" aria-modal="true" aria-labelledby="pairTitle">
        <img src="icons/icon-192.png" alt="" width="64" height="64">
        <h2 id="pairTitle">Conectar ao celular</h2>
        <p class="muted">No celular, abra <b>Ajustes › Acesso pela rede</b> e digite o código de 6 dígitos mostrado lá.</p>
        <form id="pairForm" novalidate autocomplete="off">
          <input id="pairCode" class="pairCode" inputmode="numeric" maxlength="7" aria-label="Código de pareamento" placeholder="000 000">
          <button type="submit" class="btn primary wide">Conectar</button>
        </form>
        <small id="pairErr" class="pinErr" role="alert">${esc(err3)}</small>
        <p class="muted small">Conexão criptografada. Os dados ficam no celular; nada é gravado neste navegador.</p>
      </div>`;
        const inp = el.querySelector("#pairCode");
        inp.oninput = () => {
          const d = inp.value.replace(/\D/g, "").slice(0, 6);
          inp.value = d.length > 3 ? d.slice(0, 3) + " " + d.slice(3) : d;
        };
        el.querySelector("#pairForm").onsubmit = async (e) => {
          e.preventDefault();
          const code = inp.value.replace(/\s/g, "");
          const errEl = el.querySelector("#pairErr");
          if (!/^\d{6}$/.test(code)) {
            errEl.textContent = "O código tem 6 dígitos.";
            return;
          }
          errEl.textContent = "Conectando…";
          try {
            const j = await call("POST", "/api/pair", { code });
            if (j?.token) return done(j.token);
            if (j?.pending) return wait(j.pending, j.label, j.timeout);
            errEl.textContent = "Resposta inesperada do celular.";
          } catch (err4) {
            errEl.textContent = err4.message;
          }
        };
        inp.focus();
      };
      const wait = async (id, label, timeoutS) => {
        const me = {};
        waiting = me;
        el.innerHTML = `<div class="lockBox glass pairBox" role="dialog" aria-modal="true" aria-labelledby="pairTitle">
        <div class="pairSpinner" aria-hidden="true"></div>
        <h2 id="pairTitle">Confirme no celular</h2>
        <p class="muted" role="status">O celular está perguntando se permite <b>${esc(label || "este navegador")}</b>. Toque em <b>Permitir</b> lá.</p>
        <button type="button" class="btn soft" id="pairCancel">Cancelar</button>
      </div>`;
        el.querySelector("#pairCancel").onclick = () => form("Pedido cancelado.");
        const until = Date.now() + (timeoutS || 120) * 1e3;
        while (waiting === me && Date.now() < until) {
          await sleep(1500);
          if (waiting !== me) return;
          try {
            const j = await call("GET", "/api/pair/" + encodeURIComponent(id));
            if (j.status === "approved") return done(j.token);
            if (j.status === "denied") return form("O acesso foi recusado no celular.");
          } catch (err3) {
            if (err3.status === 410) return form("O pedido expirou. Digite o novo código do celular.");
            return form(err3.message);
          }
        }
        if (waiting === me) form("Sem resposta do celular. Digite o novo código e tente de novo.");
      };
      const done = (token) => {
        waiting = null;
        setToken(token);
        el.hidden = true;
        el.innerHTML = "";
        if (shell) shell.inert = false;
        resolve(token);
      };
      form(message);
    });
  }

  // js/welcome.js
  var PAGES = [
    {
      icon: "account-balance-wallet",
      eyebrow: "Bem-vindo",
      title: "Seu dinheiro, sem complicação.",
      lead: "O Finan+ mostra quanto você tem, quanto vai pagar e quanto vai sobrar no mês.",
      points: [
        ["add", "Registre receitas e despesas em poucos toques"],
        ["bar-chart", "Veja o saldo de hoje e o previsto até o fim do mês"],
        ["calendar-month", "Acompanhe vencimentos na lista ou no calendário"],
        ["tune", "Veja cada mês isolado ou com o saldo acumulado dos meses anteriores"]
      ]
    },
    {
      icon: "credit-card",
      eyebrow: "Contas e cartões",
      title: "Tudo num lugar só.",
      lead: "Contas, dinheiro e cartões de crédito juntos, com as faturas organizadas.",
      points: [
        ["account-balance", "Várias contas, cada uma com seu saldo"],
        ["credit-card", "Cartões com fatura, limite, parcelas e vencimento"],
        ["receipt-long", "Leia uma fatura ou boleto em PDF para preencher o lançamento"],
        ["repeat", "Salário, aluguel e assinaturas como recorrências"]
      ]
    },
    {
      icon: "flag",
      eyebrow: "Planejamento",
      title: "Saiba para onde vai o dinheiro.",
      lead: "Resumos claros e ferramentas para decidir com calma.",
      points: [
        ["pie-chart", "Resumo do mês por categoria, com relatório em PDF"],
        ["track-changes", "Limites por categoria, com aviso antes de passar"],
        ["flag", "Metas para guardar dinheiro com prazo"],
        ["group", "Despesas compartilhadas: divida com amigos e família e veja quem já pagou"],
        ["auto-awesome", 'Assistente e simulador "E se…?", sem enviar nada para fora']
      ]
    },
    {
      icon: "shield",
      eyebrow: "Privacidade",
      title: "Seus dados ficam com você.",
      lead: "Sem cadastro, sem anúncios e sem servidor. Código aberto (GPL-3.0).",
      points: [
        ["shield", "Tudo criptografado neste navegador"],
        ["lock", 'Bloqueio com PIN e "Ocultar valores"'],
        ["palette", "Temas claros e escuros, com efeito vidro opcional"],
        ["sync", "Backup automático criptografado numa pasta sua (no Chrome e no Edge do computador)"],
        ["download", "Backup em arquivo, que também abre no Finan+ Android e no Linux"]
      ]
    }
  ];
  var shouldShowWelcome = (device, state, remote = false) => !remote && !device.welcomeSeen && state.txs.length === 0;
  function showWelcome(host, onDone) {
    let page = 0, startX = null;
    const last = () => page === PAGES.length - 1;
    host.hidden = false;
    host.className = "welcome";
    host.setAttribute("role", "dialog");
    host.setAttribute("aria-modal", "true");
    host.setAttribute("aria-labelledby", "wTitle");
    const draw = (focus) => {
      const pg = PAGES[page];
      host.innerHTML = `<div class="welcomeBox">
      <div class="welcomeTop"><b class="welcomeBrand">Finan+</b>${last() ? "" : '<button type="button" class="btn link" data-w="skip">Pular</button>'}</div>
      <div class="welcomePage" aria-live="polite">
        <span class="welcomeTile" aria-hidden="true">${icon(pg.icon, 36)}</span>
        <small class="eyebrow welcomeEyebrow">${esc(pg.eyebrow)}</small>
        <h2 id="wTitle" tabindex="-1">${esc(pg.title)}</h2>
        <p class="welcomeLead">${esc(pg.lead)}</p>
        <ul class="welcomePoints glass">${pg.points.map(([ic, t]) => `<li><span class="tile" aria-hidden="true">${icon(ic, 19)}</span><span>${esc(t)}</span></li>`).join("")}</ul>
        ${last() ? '<p class="muted small center">Desenvolvido de forma independente por Juscelino Be.</p>' : ""}
      </div>
      <div class="welcomeDots" aria-hidden="true">${PAGES.map((_, i) => `<i class="${i === page ? "on" : ""}"></i>`).join("")}</div>
      <div class="welcomeActs">${last() ? '<button type="button" class="btn primary wide" data-w="done">Começar</button><button type="button" class="btn link wide" data-w="restore">Já tenho um backup</button>' : `<button type="button" class="btn primary wide" data-w="next" aria-label="Continuar, página ${page + 1} de ${PAGES.length}">Continuar</button>`}
        ${page > 0 ? '<button type="button" class="btn link wide" data-w="prev">Voltar</button>' : ""}</div></div>`;
      if (focus) (host.querySelector(`[data-w="${focus}"]`) || host.querySelector("#wTitle"))?.focus();
    };
    const go = (to, focus) => {
      if (to < 0 || to >= PAGES.length || to === page) return;
      page = to;
      draw(focus ?? (last() ? "done" : "next"));
    };
    const close = (restore) => {
      cleanup();
      onDone(restore);
    };
    host.onclick = (e) => {
      const a = e.target.closest("[data-w]")?.dataset.w;
      if (a === "next") go(page + 1);
      else if (a === "prev") go(page - 1, page - 1 === 0 ? "next" : "prev");
      else if (a === "skip" || a === "done") close(false);
      else if (a === "restore") close(true);
    };
    host.onkeydown = (e) => {
      if (e.key === "ArrowRight") {
        e.preventDefault();
        go(page + 1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        go(page - 1);
      } else if (e.key === "Escape") {
        e.preventDefault();
        close(false);
      } else if (e.key === "Tab") {
        const f2 = [...host.querySelectorAll("button")];
        if (!f2.length) return;
        if (e.shiftKey && document.activeElement === f2[0]) {
          e.preventDefault();
          f2.at(-1).focus();
        } else if (!e.shiftKey && document.activeElement === f2.at(-1)) {
          e.preventDefault();
          f2[0].focus();
        }
      }
    };
    host.ontouchstart = (e) => {
      startX = e.touches.length === 1 ? e.touches[0].clientX : null;
    };
    host.ontouchend = (e) => {
      if (startX == null) return;
      const dx = e.changedTouches[0].clientX - startX;
      startX = null;
      if (Math.abs(dx) > 60) go(page + (dx < 0 ? 1 : -1));
    };
    function cleanup() {
      host.hidden = true;
      host.innerHTML = "";
      host.onclick = host.onkeydown = host.ontouchstart = host.ontouchend = null;
    }
    draw("next");
    return cleanup;
  }

  // js/app.js
  var env = { encrypted: false, remote: false };
  var REMOTE = isRemote();
  var VIEWS = { home: "inicio", moves: "lancamentos", money: "meu-dinheiro", reports: "relatorios", assist: "assistente", prefs: "ajustes" };
  var HASH_TO_VIEW = Object.fromEntries(Object.entries(VIEWS).map(([k, v]) => [v, k]));
  var channel = null;
  var migrated = (state) => TxForm.migrate(state) ?? state;
  ctx.replace = (state, o = {}) => {
    if (!ctx.state || state.cats !== ctx.state.cats) state = migrated(state);
    ctx.state = state;
    if (!o.noSave) persist();
    render();
  };
  ctx.commit = (outcome) => {
    if (!outcome.ok) {
      notice(outcome.title, outcome.message);
      return false;
    }
    ctx.replace(outcome.state);
    return true;
  };
  function updateDevice(patch) {
    const fresh2 = loadDevice();
    ctx.device = typeof patch === "function" ? patch(fresh2) : { ...fresh2, ...patch };
    saveDevice(ctx.device);
    return ctx.device;
  }
  ctx.setDevice = (patch) => {
    updateDevice(patch);
    render();
  };
  setDialogGuard(() => ctx.locked);
  window.addEventListener("storage", (e) => {
    if (e.key !== "finanplus_device" || !ctx.device) return;
    const before = ctx.device.pinHash;
    ctx.device = loadDevice();
    if (ctx.device.pinHash && ctx.device.pinHash !== before && !ctx.locked && !ctx.problem) lockNow();
    else render();
  });
  async function persist() {
    try {
      await ctx.store.save(ctx.state);
      channel?.postMessage({ type: "saved" });
    } catch (e) {
      if (e instanceof ConflictError) {
        try {
          ctx.state = await ctx.store.reload();
          render();
        } catch (e2) {
          console.error(e2);
        }
        notice("Alteração não salva", REMOTE ? "Os dados foram alterados no celular (ou em outro navegador) ao mesmo tempo. A tela foi atualizada com a versão mais recente; refaça a última alteração." : "Os dados foram alterados em outra aba ou janela do Finan+ ao mesmo tempo. A tela foi atualizada com a versão mais recente; refaça a última alteração.");
        return;
      }
      console.error(e);
      if (REMOTE) {
        if (e?.status === 401) return;
        notice("Não foi possível salvar no celular", (e?.message || e) + "\nA alteração aparece aqui, mas não foi gravada. Ao reconectar, a tela volta aos dados do celular.");
        return;
      }
      notice("Não foi possível salvar", "Verifique o espaço livre do aparelho e tente de novo. Faça um backup JSON para não perder dados.\n(" + (e?.message || e) + ")");
    }
  }
  var THEME_COLORS = {
    light: "#d9e5ff",
    dark: "#0f1524",
    oledGray: "#181a1f",
    lavanda: "#f5f4fc",
    salvia: "#f3f7f3",
    pessego: "#fcf7f3",
    ceu: "#f3f7fb",
    lavandaOled: "#000000",
    salviaOled: "#000000",
    pessegoOled: "#000000",
    ceuOled: "#000000"
  };
  var darkMq = matchMedia("(prefers-color-scheme: dark)");
  function applyTheme(theme) {
    const t = themeOf(theme);
    let eff = t === "auto" ? darkMq.matches ? REMOTE ? "oledGray" : "dark" : "light" : t;
    const root = document.documentElement;
    if (PASTEL_BASE[eff]) {
      root.dataset.theme = PASTEL_BASE[eff];
      root.dataset.palette = eff;
    } else {
      root.dataset.theme = eff;
      delete root.dataset.palette;
    }
    document.querySelector("meta[name=theme-color]")?.setAttribute("content", THEME_COLORS[eff] || "#d9e5ff");
    if (ctx.device && ctx.device.themeCache !== theme) updateDevice({ themeCache: theme });
  }
  darkMq.addEventListener?.("change", () => ctx.state && applyTheme(ctx.state.theme));
  var mq2 = matchMedia("(min-width: 900px)");
  var mq3 = matchMedia("(min-width: 1360px)");
  function colsFor(view) {
    if (!mq2.matches) return 1;
    if (view === "home" && mq3.matches) return 3;
    return 2;
  }
  mq2.addEventListener?.("change", () => render());
  mq3.addEventListener?.("change", () => render());
  var PAGES2 = { money: MONEY_PAGES, prefs: PREF_PAGES };
  ctx.go = (view, o = {}) => {
    if (!VIEWS[view]) view = "home";
    let page = o.page ?? o.fold ?? null;
    if (page && !(PAGES2[view] || []).includes(page)) page = null;
    if (PAGES2[view]) ctx.page[view] = page || null;
    const h = "#" + VIEWS[view] + (page ? "/" + page : "");
    if (location.hash !== h) {
      history.pushState(null, "", view === "home" ? location.pathname + location.search : h);
    }
    showView(view, { ...o, page });
  };
  function viewFromHash() {
    const [v, page] = location.hash.slice(1).split("/");
    const view = HASH_TO_VIEW[v] || "home";
    if (PAGES2[view]) ctx.page[view] = page && PAGES2[view].includes(page) ? page : null;
    return view;
  }
  var lastReveal = null;
  window.addEventListener("popstate", () => {
    closeSheet();
    showView(viewFromHash(), { pageNav: true });
  });
  function settingsReveal(from, to) {
    if (ctx.cols !== 1 || !document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) return null;
    const open = from === "home" && to === "prefs", close = from === "prefs" && to === "home";
    if (!open && !close) return null;
    if (close) return lastReveal ? { ...lastReveal, open: false } : null;
    const gear = $("#appHeader .headGear");
    if (!gear || $("#appHeader").hidden) return null;
    const r = gear.getBoundingClientRect();
    if (!r.width) return null;
    const x = r.left + r.width / 2, y = r.top + r.height / 2;
    const far = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    return { open, x, y, far };
  }
  function showView(view, o = {}) {
    const rv = o.noReveal ? null : settingsReveal(ctx.view, view);
    if (rv) {
      const c = rv;
      if (rv.open) lastReveal = rv;
      document.documentElement.classList.add("revealing", rv.open ? "revealOpen" : "revealClose");
      const t = document.startViewTransition(() => showView(view, { ...o, noReveal: true }));
      t.ready.then(() => {
        const small = `circle(0px at ${c.x}px ${c.y}px)`, big = `circle(${c.far}px at ${c.x}px ${c.y}px)`;
        document.documentElement.animate(
          { clipPath: rv.open ? [small, big] : [big, small] },
          { duration: rv.open ? 460 : 320, easing: "cubic-bezier(.4,0,.2,1)", pseudoElement: rv.open ? "::view-transition-new(root)" : "::view-transition-old(root)" }
        );
      }).catch(() => {
      });
      t.finished.finally(() => document.documentElement.classList.remove("revealing", "revealOpen", "revealClose"));
      return;
    }
    const changed = ctx.view !== view || o.page !== void 0 || o.pageNav;
    ctx.view = view;
    document.body.classList.remove("navCollapsed");
    render();
    if (changed) window.scrollTo({ top: 0 });
    if (o.focus === "ask") $("#askInput")?.focus();
    if (o.focus === "search") $("#q")?.focus();
    if (changed && !o.focus) ($(".activeView .pageH") || $("#main"))?.focus({ preventScroll: true });
  }
  ctx.openMoves = (q = "", from = "", to = "", kind = "", st2 = "") => {
    Object.assign(ctx.moves, { q: q || "", from: from || null, to: to || null, kind: kind || "", st: st2 || "", limit: 300, all: !from && !to });
    ctx.go("moves");
  };
  var applyGlass = () => document.documentElement.classList.toggle("glassy", !!ctx.device?.glass);
  function render() {
    if (!ctx.state || ctx.locked || ctx.problem) return;
    applyTheme(ctx.state.theme);
    applyGlass();
    ctx.cols = colsFor(ctx.view);
    const act = document.activeElement;
    const keep = act && act.dataset ? { act: act.dataset.act, id: act.dataset.id, view: act.dataset.view, el: act.id } : null;
    document.body.classList.toggle("privacy", !!ctx.state.privacy);
    document.body.dataset.view = ctx.view;
    $("#sideNav").innerHTML = sideNavHtml();
    $("#sideFoot").innerHTML = sideFootHtml();
    $("#topbar").innerHTML = topbarHtml();
    $("#appHeader").innerHTML = mobileHeaderHtml();
    $("#appHeader").hidden = ctx.view !== "home";
    $("#bottomNav").innerHTML = bottomNavHtml();
    $("#fabSlot").innerHTML = fabHtml();
    for (const v of Object.keys(VIEWS)) {
      const el = $(`#${v}View`);
      el.classList.toggle("activeView", v === ctx.view);
      if (v !== ctx.view) {
        el.innerHTML = "";
        continue;
      }
      el.innerHTML = v === "home" ? homeView() : v === "moves" ? movesView() : v === "money" ? moneyView() : v === "reports" ? reportsView() : v === "assist" ? assistView() : prefsView(env);
    }
    bindView();
    if (keep && (keep.act || keep.el)) {
      const sel = keep.el && !keep.act ? `#${CSS.escape(keep.el)}` : `[data-act="${keep.act}"]${keep.id ? `[data-id="${CSS.escape(keep.id)}"]` : ""}${keep.view ? `[data-view="${keep.view}"]` : ""}`;
      const el = document.querySelector(sel);
      if (el && el !== document.activeElement && !dialogOpen()) el.focus({ preventScroll: true });
    }
  }
  ctx.render = render;
  function renderMovesData() {
    const d = movesData();
    $("#movesTotals") && ($("#movesTotals").innerHTML = d.totals);
    $("#periodTransactions") && ($("#periodTransactions").innerHTML = d.list);
    $("#periodCount") && ($("#periodCount").textContent = d.count);
  }
  function bindView() {
    if (ctx.view === "moves" && $("#q")) {
      renderMovesData();
      const f2 = ctx.moves;
      const upd = () => {
        f2.limit = 300;
        renderMovesData();
      };
      $("#q").oninput = (e) => {
        f2.q = e.target.value;
        upd();
      };
    }
    if (ctx.view === "assist") {
      const form = $("#askForm");
      if (form) form.onsubmit = (e) => {
        e.preventDefault();
        askQuestion($("#askInput").value);
      };
    }
    if (ctx.view === "money" && ctx.page.money === "categorias") bindCategories($("#moneyView"));
    if (ctx.view === "prefs") {
      $$("#prefsView input[type=checkbox][role=switch]").forEach((i) => i.onchange = () => onSwitch(i));
      const keep = $("#prefsView input[name=abKeep]");
      if (keep) keep.onchange = () => setKeep(parseInt(keep.value, 10));
      if ($("#abPermit")) needsPermission().then((n) => {
        const b = $("#abPermit");
        if (b) b.hidden = !n;
      }).catch(() => {
      });
      const al = $("#prefsView input[name=autoLock]");
      if (al) al.onchange = () => ctx.replace({ ...ctx.state, autoLock: parseInt(al.value, 10) || 0 });
      $$("details.license").forEach((d) => d.addEventListener("toggle", async () => {
        const pre = d.querySelector("pre");
        if (!d.open || pre.dataset.loaded) return;
        pre.textContent = LICENSES[d.dataset.src] || "O texto está no arquivo " + d.dataset.src + ".";
        pre.dataset.loaded = "1";
      }));
    }
  }
  function askQuestion(q) {
    q = String(q || "").trim();
    ctx.lastQuestion = q;
    const box = $("#askAnswer");
    if (box) box.innerHTML = q ? answerHtml(q) : "";
  }
  async function onSwitch(i) {
    const v = i.checked;
    if (i.name.startsWith("feature:")) {
      const id = i.name.slice(8), f2 = Features.byId(id);
      if (!f2) return;
      if (v) {
        ctx.replace(Features.set(ctx.state, id, true));
        return;
      }
      const warn = Features.hideWarning(ctx.state, id, ctx.today);
      if (warn && !await ask(`Ocultar ${f2.title}?`, `${warn} Nada é apagado: dá para mostrar de novo aqui quando quiser.`, { ok: "Ocultar" })) {
        i.checked = true;
        return;
      }
      ctx.replace(Features.set(ctx.state, id, false));
      return;
    }
    switch (i.name) {
      case "privacy":
        ctx.replace({ ...ctx.state, privacy: v });
        break;
      case "assistCategory":
      case "assistTips":
      case "assistAsk":
        ctx.setDevice({ [i.name]: v });
        break;
      case "glass":
        ctx.setDevice({ glass: v });
        toast(v ? "Efeito vidro ligado" : "Efeito vidro desligado");
        break;
      case "accumulateBalance":
        ctx.setDevice({ accumulateBalance: v });
        toast(v ? "Saldo acumulado entre os meses" : "Cada mês com o seu saldo");
        break;
      case "notifications": {
        if (!v) {
          ctx.setDevice({ notifications: false });
          break;
        }
        if (typeof Notification === "undefined") {
          i.checked = false;
          return notice("Avisos", "Este navegador não oferece notificações.");
        }
        let p = Notification.permission;
        if (p === "default") p = await Notification.requestPermission();
        if (p !== "granted") {
          i.checked = false;
          ctx.setDevice({ notifications: false });
          return notice("Notificações desativadas", "Para receber avisos de vencimento, permita as notificações do Finan+ nas configurações do navegador.");
        }
        ctx.setDevice({ notifications: true, lastNotified: "" });
        checkNotifications();
        break;
      }
    }
  }
  var ACTIONS = {
    "new-tx": (el) => txEditor(el.dataset.kind || "expense", null, el.dataset.date || null, { category: el.dataset.category || void 0 }),
    // páginas de Meu dinheiro e Ajustes (‹ volta com page vazio)
    page: (el) => ctx.go(el.dataset.view, { page: el.dataset.page || null }),
    "forecast-info": () => forecastInfo(),
    "summary-info": () => summaryInfo(),
    "all-categories": () => allCategoriesSheet(),
    "month-detail": (el) => monthDetailSheet(el.dataset.ym),
    "card-detail": (el) => cardDetailSheet(el.dataset.id),
    "cat-edit": (el) => {
      if (!catClickSuppressed()) categoryEditSheet(el.dataset.kind, el.dataset.cat);
    },
    "cat-archive": (el) => archiveCategory(el.dataset.kind, el.dataset.cat),
    "cat-move": (el) => moveCategoryBy(el.dataset.kind, +el.dataset.i, +el.dataset.d),
    "cat-new": (el) => newCategory(el.dataset.kind),
    "edit-tx": (el) => txEditor("expense", el.dataset.id),
    // confirmar pede confirmação e oferece Desfazer logo depois (a mesma operação, de novo, volta ao que era)
    "toggle-paid": async (el) => {
      const id = el.dataset.id, t = ctx.state.txs.find((x) => x.id === id);
      if (!t || !Ops.canTogglePaid(t)) return;
      const action = t.kind === "income" ? "recebido" : "pago";
      const ok2 = await ask(
        t.paid ? "Desfazer confirmação?" : t.kind === "income" ? "Confirmar recebimento?" : "Confirmar pagamento?",
        t.paid ? `Marcar “${t.desc}” como pendente novamente?` : `Marcar “${t.desc}” como ${action}?`,
        { ok: t.paid ? "Marcar pendente" : "Confirmar", danger: t.paid }
      );
      if (!ok2) return;
      ctx.replace(Ops.togglePaid(ctx.state, id, ctx.today));
      toast(
        t.paid ? "Movimentação voltou para pendente." : `Movimentação marcada como ${action}.`,
        6e3,
        { action: "Desfazer", onAction: () => ctx.replace(Ops.togglePaid(ctx.state, id, ctx.today)) }
      );
    },
    "bill-import": () => billImportSheet(),
    "add-choice": () => {
      if (suppressPlusClick) return;
      addChoiceSheet();
    },
    // ocultar um recurso pelo card (Assistente no Início), com Desfazer
    "hide-feature": (el) => {
      const id = el.dataset.id, f2 = Features.byId(id);
      if (!f2) return;
      ctx.replace(Features.set(ctx.state, id, false));
      toast(`${f2.title} oculto. Reative em Ajustes › Recursos do app.`, 6e3, { action: "Desfazer", onAction: () => ctx.replace(Features.set(ctx.state, id, true)) });
    },
    "features-page": () => ctx.go("prefs", { page: "recursos" }),
    // Ajustes › Sobre › Apoiar o Finan+ (Pix sem valor fixo, montado no app)
    "copy-pix": () => copyText(pixCode(), "Pix copiado. Cole no app do seu banco e escolha o valor."),
    "copy-pix-key": () => copyText(PIX_KEY, "Chave Pix (aleatória) copiada."),
    "scroll-top": () => {
      document.body.classList.remove("navCollapsed");
      window.scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    },
    "new-goal": () => goalEditor(),
    "edit-goal": (el) => goalEditor(el.dataset.id),
    // despesas compartilhadas (Meu dinheiro, botão + e menu ⋯)
    "shared-list": () => sharedListSheet(),
    "shared-new": () => sharedEditor(),
    // boas-vindas (Ajustes › Sobre › Ver apresentação)
    welcome: () => openWelcome(),
    // backup automático (Ajustes › Dados)
    "ab-enable": () => autoBackupEnable(),
    "ab-now": () => autoBackupRun(() => backupNow(true), "Cópia gravada"),
    "ab-folder": () => autoBackupRun(() => changeFolder(), "Pasta trocada. A cópia de hoje foi gravada nela."),
    "ab-password": async () => {
      const pw = await askBackupPassword("Trocar senha", "A nova senha vale para as próximas cópias. As antigas continuam abrindo com a senha antiga.");
      if (pw) autoBackupRun(() => setPassword(pw), "Senha trocada. A cópia de hoje já usa a nova senha.");
    },
    "ab-permit": () => autoBackupRun(() => backupNow(true), "Acesso à pasta permitido. Cópia gravada."),
    "ab-disable": async () => {
      if (!await ask("Desligar o backup automático", "As cópias já gravadas continuam na pasta. O Finan+ esquece a pasta e a senha.", { ok: "Desligar", danger: true })) return;
      await disable();
      toast("Backup automático desligado");
    },
    "new-transfer": (el) => transferEditor(null, { fromId: el.dataset.from }),
    "new-account": () => accountEditor(),
    "edit-account": (el) => accountEditor(el.dataset.id),
    "new-card": () => cardEditor(),
    "edit-card": (el) => cardEditor(el.dataset.id),
    "pay-invoice": (el) => payInvoiceEditor(el.dataset.id),
    "new-recurring": () => recurringEditor(),
    "edit-recurring": (el) => recurringEditor(el.dataset.id),
    "new-limit": () => limitEditor(),
    "edit-limit": (el) => limitEditor(el.dataset.cat),
    go: (el) => ctx.go(el.dataset.view, { fold: el.dataset.fold, focus: el.dataset.focus }),
    "open-moves": (el) => ctx.openMoves(el.dataset.q, el.dataset.from, el.dataset.to, el.dataset.kind, el.dataset.st),
    "moves-preset": (el) => {
      const p = el.dataset.p, f2 = ctx.moves, ym = ymOf(ctx.today);
      if (p === "month") {
        f2.from = ymFirst(ym);
        f2.to = ymLast(ym);
        f2.all = false;
      } else if (p === "30") {
        f2.to = ctx.today;
        f2.from = addDays(ctx.today, -29);
        f2.all = false;
      } else {
        const ds = ctx.state.txs.map((t) => t.date).sort();
        f2.from = ds[0] ?? null;
        f2.to = ds.at(-1) ?? null;
        f2.all = true;
      }
      f2.limit = 300;
      render();
    },
    "moves-more": () => {
      ctx.moves.limit += 300;
      renderMovesData();
    },
    // Lançamentos: Lista | Calendário, setas do mês, período e filtros, filtros de um toque
    "moves-view": (el) => {
      ctx.movesView = el.dataset.v === "calendar" ? "calendar" : "list";
      render();
    },
    "moves-shift": (el) => {
      const f2 = ctx.moves;
      [f2.from, f2.to] = Period.shift(f2.from, f2.to, +el.dataset.d, ctx.today);
      f2.all = false;
      f2.limit = 300;
      render();
    },
    "moves-filters": () => movesFiltersSheet(),
    // Relatórios: simulador "E se…?" (nada é gravado) e "Ver no calendário" quando nada foi realizado no período
    simulator: (el) => simulatorSheet(el.dataset.s || null, true),
    "reports-calendar": () => {
      ctx.movesView = "calendar";
      ctx.cal.ym = ymOf(ctx.moves.from || ctx.today);
      ctx.cal.day = null;
      ctx.go("moves");
    },
    "moves-chip": (el) => {
      const f2 = ctx.moves, c = el.dataset.c;
      if (c === "all") {
        f2.kind = "";
        f2.st = "";
      } else if (c === "pending") f2.st = f2.st === "pending" ? "" : "pending";
      else f2.kind = f2.kind === c ? "" : c;
      f2.limit = 300;
      render();
    },
    // calendário: 1º toque escolhe o dia; tocar de novo no dia escolhido abre um lançamento novo nessa data
    "cal-day": (el) => {
      if (suppressCalClick) {
        suppressCalClick = false;
        return;
      }
      const d = el.dataset.date;
      if (ctx.cal.day === d) {
        txEditor("expense", null, d);
        return;
      }
      ctx.cal.day = d;
      render();
    },
    "cal-shift": (el) => calShift(+el.dataset.d),
    "cal-today": () => {
      ctx.cal.ym = ymOf(ctx.today);
      ctx.cal.day = ctx.today;
      render();
    },
    "dismiss-tip": (el) => ctx.setDevice({ dismissedTips: [...ctx.device.dismissedTips, el.dataset.id] }),
    "restore-tip": (el) => ctx.setDevice({ dismissedTips: ctx.device.dismissedTips.filter((x) => x !== el.dataset.id) }),
    "restore-all-tips": () => ctx.setDevice({ dismissedTips: [] }),
    "ask-example": (el) => {
      const i = $("#askInput");
      if (i) i.value = el.dataset.q;
      askQuestion(el.dataset.q);
    },
    "toggle-privacy": () => {
      ctx.replace({ ...ctx.state, privacy: !ctx.state.privacy });
      toast(ctx.state.privacy ? "Valores ocultos" : "Valores visíveis");
    },
    lock: () => lockNow(),
    "remote-logout": async () => {
      if (!await ask("Desconectar do celular", "Este navegador deixa de acessar os dados do celular. Para voltar, digite um novo código.", { ok: "Desconectar" })) return;
      await ctx.store.logout();
      location.reload();
    },
    pdf: () => pdfDialog(),
    csv: () => exportCsv(),
    backup: () => exportBackup(),
    restore: () => restoreBackup(),
    wipe: () => wipeAll(),
    theme: (el) => ctx.replace({ ...ctx.state, theme: el.dataset.id }),
    "pin-set": () => setPin(),
    "pin-remove": () => removePin(),
    "notify-now": () => checkNotifications(true),
    "rename-cat": (el) => renameCategory(el.dataset.kind, el.dataset.cat),
    "delete-cat": (el) => deleteCategory(el.dataset.kind, el.dataset.cat),
    search: () => ctx.go("moves", { focus: "search" }),
    menu: () => {
      const m3 = $("#menu");
      m3.hidden = !m3.hidden;
      if (!m3.hidden) m3.querySelector("button")?.focus();
    },
    shortcuts: () => shortcutsDialog(),
    whatsnew: () => whatsNew(),
    about: () => ctx.go("prefs", { page: "sobre" })
  };
  ctx.actions = ACTIONS;
  document.addEventListener("click", (e) => {
    const el = e.target.closest("[data-act]");
    const menu = $("#menu");
    if (menu && !menu.hidden && !e.target.closest(".menuWrap")) menu.hidden = true;
    if (!el) return;
    const fn = ACTIONS[el.dataset.act];
    if (!fn) return;
    if (el.closest("#menu")) menu.hidden = true;
    e.preventDefault();
    fn(el);
  });
  document.addEventListener("keydown", (e) => {
    if ((e.key === "Enter" || e.key === " ") && e.target.matches?.(".tx[role=button]")) {
      e.preventDefault();
      ACTIONS[e.target.dataset.act || "edit-tx"](e.target);
    }
    if (e.key === "Escape") {
      const m3 = $("#menu");
      if (m3 && !m3.hidden) {
        m3.hidden = true;
        $("#menuBtn")?.focus();
      }
    }
  });
  function calShift(delta) {
    const ym = (ctx.cal.ym ?? ymOf(ctx.today)) + delta;
    ctx.cal.ym = ym;
    ctx.cal.day = ym === ymOf(ctx.today) ? ctx.today : null;
    render();
  }
  var plusHold = null;
  var suppressPlusClick = false;
  document.addEventListener("pointerdown", (e) => {
    const el = e.target.closest?.(".navFab");
    clearTimeout(plusHold);
    plusHold = null;
    if (!el || e.button > 0) return;
    plusHold = setTimeout(() => {
      plusHold = null;
      suppressPlusClick = true;
      navigator.vibrate?.(15);
      txEditor("expense");
      setTimeout(() => {
        suppressPlusClick = false;
      }, 800);
    }, 500);
  }, { passive: true });
  ["pointerup", "pointercancel", "pointerleave"].forEach((ev) => document.addEventListener(ev, () => {
    clearTimeout(plusHold);
    plusHold = null;
  }, { passive: true }));
  document.addEventListener("contextmenu", (e) => {
    if (e.target.closest?.(".navFab")) e.preventDefault();
  });
  var lastScrollY = window.scrollY;
  window.addEventListener("scroll", () => {
    const y = window.scrollY, dy = y - lastScrollY;
    if (Math.abs(dy) < 8) return;
    lastScrollY = y;
    if (dialogOpen()) return;
    document.body.classList.toggle("navCollapsed", dy > 0 && y > 80);
  }, { passive: true });
  var calHold = null;
  var suppressCalClick = false;
  document.addEventListener("pointerdown", (e) => {
    const el = e.target.closest?.(".calDay");
    clearTimeout(calHold);
    calHold = null;
    if (!el || e.button > 0) return;
    calHold = setTimeout(() => {
      calHold = null;
      suppressCalClick = true;
      ctx.cal.day = el.dataset.date;
      render();
      txEditor("expense", null, el.dataset.date);
      setTimeout(() => {
        suppressCalClick = false;
      }, 800);
    }, 550);
  }, { passive: true });
  ["pointerup", "pointercancel", "pointerleave"].forEach((ev) => document.addEventListener(ev, () => {
    clearTimeout(calHold);
    calHold = null;
  }, { passive: true }));
  document.addEventListener("pointermove", (e) => {
    if (calHold && (Math.abs(e.movementX) > 4 || Math.abs(e.movementY) > 4)) {
      clearTimeout(calHold);
      calHold = null;
    }
  }, { passive: true });
  document.addEventListener("contextmenu", (e) => {
    if (e.target.closest?.(".calDay")) e.preventDefault();
  });
  var SWIPE_TABS = ["home", "moves", "money", "reports"];
  var swipe = null;
  document.addEventListener("touchstart", (e) => {
    swipe = null;
    if (ctx.cols !== 1 || e.touches.length !== 1 || ctx.locked || ctx.problem || ctx.welcome || dialogOpen()) return;
    const t = e.target;
    if (!t.closest?.("#main") || t.closest("input, select, textarea, .hscroll, details")) return;
    swipe = { x: e.touches[0].clientX, y: e.touches[0].clientY, at: Date.now(), cal: !!t.closest(".calCard") };
  }, { passive: true });
  document.addEventListener("touchend", (e) => {
    const s = swipe;
    swipe = null;
    if (!s || dialogOpen()) return;
    const p = e.changedTouches[0], dx = p.clientX - s.x, dy = p.clientY - s.y;
    if (Date.now() - s.at > 700 || Math.abs(dx) < 70 || Math.abs(dx) < 1.6 * Math.abs(dy)) return;
    clearTimeout(calHold);
    calHold = null;
    if (s.cal) {
      calShift(dx < 0 ? 1 : -1);
      return;
    }
    const i = SWIPE_TABS.indexOf(ctx.view);
    if (i < 0) return;
    const next = SWIPE_TABS[i + (dx < 0 ? 1 : -1)];
    if (next) ctx.go(next);
  }, { passive: true });
  document.addEventListener("pointerdown", (e) => {
    const el = e.target.closest("button,.tx,.chk");
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--tap-x", `${e.clientX - r.left}px`);
    el.style.setProperty("--tap-y", `${e.clientY - r.top}px`);
    el.classList.remove("tapFx");
    void el.offsetWidth;
    el.classList.add("tapFx");
    setTimeout(() => el.classList.remove("tapFx"), 360);
  }, { passive: true });
  var SIMPLE = { n: "n", r: "N", m: "m", "/": "f", k: "k", h: "h", "1": "1", "2": "2", "3": "3", "4": "4", "5": "5", "6": "6", "?": "/" };
  document.addEventListener("keydown", (e) => {
    if (ctx.locked || ctx.problem || !ctx.state || ctx.welcome) return;
    if (dialogOpen()) return;
    const mod = e.ctrlKey || e.metaKey;
    if (e.altKey) return;
    if (!mod) {
      const typing = e.target.closest?.("input, select, textarea, [contenteditable]");
      const sk = SIMPLE[e.key];
      if (typing || !sk || e.repeat) return;
      e.preventDefault();
      if (sk === "N") return txEditor("income");
      return runShortcut(sk, false, e);
    }
    runShortcut(e.key.toLowerCase(), e.shiftKey, e);
  });
  function runShortcut(k, shift, e) {
    const map = {
      n: () => txEditor(shift ? "income" : "expense"),
      m: () => goalEditor(),
      f: () => ctx.go("moves", { focus: "search" }),
      k: () => ctx.go("assist", { focus: "ask" }),
      h: () => ACTIONS["toggle-privacy"](),
      l: () => ctx.device.pinHash && lockNow(),
      p: () => pdfDialog(),
      e: () => exportCsv(),
      s: () => exportBackup(),
      o: () => restoreBackup(),
      "1": () => ctx.go("home"),
      "2": () => ctx.go("moves"),
      "3": () => ctx.go("money"),
      "4": () => ctx.go("reports"),
      "5": () => ctx.go("assist"),
      "6": () => ctx.go("prefs"),
      ",": () => ctx.go("prefs"),
      "/": () => shortcutsDialog(),
      "?": () => shortcutsDialog()
    };
    const fn = map[k];
    if (!fn) return;
    if (k === "l" && !ctx.device.pinHash) return;
    e.preventDefault();
    fn();
  }
  var lastActivity = Date.now();
  ["pointerdown", "keydown", "wheel", "touchstart"].forEach((ev) => document.addEventListener(ev, () => {
    lastActivity = Date.now();
  }, { passive: true, capture: true }));
  function lockNow() {
    if (!ctx.device.pinHash) return;
    closeDialogs();
    ctx.locked = true;
    showLock();
  }
  ctx.lockNow = lockNow;
  function showLock() {
    const el = $("#lock");
    $("#shell").inert = true;
    el.hidden = false;
    el.innerHTML = `<div class="lockBox glass" role="dialog" aria-modal="true" aria-labelledby="lockTitle">
    <img src="icons/icon-192.png" alt="" width="64" height="64">
    <h2 id="lockTitle">Finan+</h2><p class="muted">Digite seu PIN para entrar.</p>
    <form id="lockForm" novalidate><input id="pinIn" type="password" inputmode="none" autocomplete="off" maxlength="8" aria-label="PIN" placeholder="PIN">
    <div class="pinDots" aria-hidden="true">${"<i></i>".repeat(8)}</div>
    <div class="keypad">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => `<button type="button" data-k="${n}">${n}</button>`).join("")}
      <button type="button" data-k="back" aria-label="Apagar">${icon("backspace", 22)}</button><button type="button" data-k="0">0</button>
      <button type="submit" class="ok" aria-label="Entrar">${icon("lock-open", 22)}</button></div></form>
    <small id="pinErr" class="pinErr" role="alert"></small></div>`;
    const inp = $("#pinIn"), err3 = $("#pinErr");
    const dots = () => $$(".pinDots i").forEach((d, i) => d.classList.toggle("on", i < inp.value.length));
    inp.oninput = () => {
      inp.value = inp.value.replace(/\D/g, "").slice(0, 8);
      dots();
    };
    el.querySelectorAll("[data-k]").forEach((b) => b.onclick = () => {
      if (b.dataset.k === "back") inp.value = inp.value.slice(0, -1);
      else if (inp.value.length < 8) inp.value += b.dataset.k;
      dots();
      inp.focus();
    });
    let busy = false;
    $("#lockForm").onsubmit = async (e) => {
      e.preventDefault();
      if (busy) return;
      const dev = loadDevice();
      const wait = Throttle.waitSeconds(dev);
      if (wait > 0) {
        err3.textContent = `Muitas tentativas. Aguarde ${wait} s.`;
        return;
      }
      if (!inp.value) return;
      busy = true;
      err3.textContent = "Verificando…";
      const r = await verifyPin(inp.value, dev.pinHash);
      busy = false;
      if (r.ok) {
        let newHash = null;
        if (r.upgrade) {
          try {
            newHash = await hashPin(inp.value);
          } catch {
          }
        }
        updateDevice((d) => ({ ...Throttle.reset(d), ...newHash ? { pinHash: newHash } : {} }));
        ctx.locked = false;
        el.hidden = true;
        el.innerHTML = "";
        $("#shell").inert = false;
        lastActivity = Date.now();
        render();
        launchParams();
        flushPending();
        checkNotifications();
        afterReady();
        return;
      }
      updateDevice((d) => Throttle.fail(d));
      inp.value = "";
      dots();
      const w = Throttle.waitSeconds(ctx.device);
      err3.textContent = w > 0 ? `PIN incorreto. Aguarde ${w} s para tentar de novo.` : "PIN incorreto.";
      el.querySelector(".lockBox").classList.remove("shake");
      void el.offsetWidth;
      el.querySelector(".lockBox").classList.add("shake");
      inp.focus();
    };
    el.onkeydown = (e) => {
      if (e.target === inp) return;
      if (/^\d$/.test(e.key)) {
        e.preventDefault();
        if (inp.value.length < 8) inp.value += e.key;
        dots();
        inp.focus();
      } else if (e.key === "Backspace") {
        e.preventDefault();
        inp.value = inp.value.slice(0, -1);
        dots();
        inp.focus();
      } else if (e.key === "Enter" && e.target.type !== "submit") {
        e.preventDefault();
        $("#lockForm").requestSubmit();
      }
    };
    inp.focus();
  }
  function autoLockCheck() {
    const m3 = ctx.state?.autoLock || 0;
    if (!m3 || !ctx.device?.pinHash || ctx.locked || ctx.problem) return;
    if (Date.now() - lastActivity >= m3 * 6e4) lockNow();
  }
  function showProblem(message) {
    ctx.problem = true;
    $("#shell").inert = true;
    const el = $("#problem");
    el.hidden = false;
    el.innerHTML = `<div class="lockBox glass wideBox" role="alertdialog" aria-modal="true" aria-labelledby="pbTitle">
    ${icon("warning", 40, "red")}<h2 id="pbTitle">Não foi possível abrir seus dados</h2>
    <p>${esc(message)}</p><p class="muted small">Nada foi apagado nem sobrescrito. Isso pode acontecer se os dados do site foram limpos parcialmente pelo navegador.</p>
    <div class="btnCol"><button type="button" class="btn soft" id="pbSave">${icon("download", 18)}<span>Guardar os dados ilegíveis (arquivo)</span></button>
    <button type="button" class="btn soft" id="pbRestore">${icon("upload", 18)}<span>Restaurar um backup JSON</span></button>
    <button type="button" class="btn danger" id="pbFresh">${icon("delete", 18)}<span>Começar do zero</span></button></div></div>`;
    $("#pbSave").onclick = async () => {
      const t = await ctx.store.unreadableExport();
      if (t) download(`finan-plus-dados-ilegiveis-${todayStr()}.json`, t, "application/json");
      else notice("Nada para guardar", "Não há dados salvos.");
    };
    const fresh2 = async (state) => {
      await ctx.store.startOver();
      env.encrypted = ctx.store.encrypted;
      ctx.problem = false;
      el.hidden = true;
      el.innerHTML = "";
      $("#shell").inert = false;
      afterOpen({ status: "new", state });
      persist();
    };
    const askHere = (title, msg2, ok2) => ask(title, msg2, { ok: ok2, danger: true });
    $("#pbFresh").onclick = async () => {
      if (await askHere("Começar do zero", ctx.store.noDb ? "O Finan+ vai funcionar sem criptografia neste navegador, guardando os dados no armazenamento simples do site. Continuar?" : "Os dados ilegíveis ficam guardados à parte neste navegador (até “Apagar tudo”), e o Finan+ recomeça vazio. Continuar?", "Começar do zero")) fresh2(newState());
    };
    $("#pbRestore").onclick = async () => {
      const file = await pickFile("application/json,.json");
      if (!file) return;
      let n;
      try {
        n = await readBackupFile(file);
      } catch {
        notice("Não foi possível restaurar", "Arquivo de backup inválido ou danificado.");
        return;
      }
      if (!n) return;
      await fresh2(n.state);
      toast("Backup restaurado");
    };
  }
  async function wipeAll() {
    if (REMOTE) return notice("Apagar tudo", "Pelo navegador não é possível apagar os dados do celular. Se quiser mesmo apagar, use Ajustes › Dados › Apagar tudo no próprio celular.");
    if (!await ask("Apagar todos os dados", "Apagar TODOS os dados deste aparelho, inclusive o PIN? Faça um backup antes.", { ok: "Apagar tudo", danger: true })) return;
    await ctx.store.wipe();
    wipeDevice();
    ctx.device = loadDevice();
    ctx.page.money = null;
    ctx.page.prefs = null;
    ctx.state = newState();
    await persist();
    ctx.go("home");
    toast("Dados apagados");
  }
  async function checkNotifications(force = false) {
    const d = ctx.device;
    if (!ctx.state || ctx.locked || ctx.problem) return;
    if (REMOTE && !force) return;
    const today2 = ctx.today, list2 = Finance.reminders(ctx.state, today2, 2);
    if (force) {
      if (!list2.length) return notice("Nenhum vencimento", "Nada vence nos próximos 2 dias, e não há contas em atraso.");
      if (typeof Notification === "undefined" || Notification.permission !== "granted") return notice("Vencimentos", list2.map(remText).join("\n"));
    } else {
      if (!d.notifications || typeof Notification === "undefined" || Notification.permission !== "granted") return;
      if ((/* @__PURE__ */ new Date()).getHours() < 9 || d.lastNotified === today2) return;
      ctx.setDevice({ lastNotified: today2 });
      if (!list2.length) return;
    }
    const title = list2.length === 1 ? "Finan+ · 1 vencimento" : `Finan+ · ${list2.length} vencimentos`;
    const body = list2.slice(0, 5).map(remText).join("\n") + (list2.length > 5 ? `
e mais ${list2.length - 5}` : "");
    try {
      const reg = await navigator.serviceWorker?.getRegistration();
      if (reg?.showNotification) await reg.showNotification(title, { body, icon: "icons/icon-192.png", badge: "icons/badge-96.png", tag: "finan-vencimentos", data: { url: "./#lancamentos" } });
      else new Notification(title, { body, icon: "icons/icon-192.png", tag: "finan-vencimentos" });
    } catch (e) {
      console.warn(e);
      notice("Vencimentos", body);
    }
  }
  function remText(r) {
    const v = ctx.state.privacy ? "R$ ••••" : Money.format(r.amount);
    const when = r.date === ctx.today ? "hoje" : r.date < ctx.today ? "em atraso" : r.date === addDays(ctx.today, 1) ? "amanhã" : r.date.slice(8, 10) + "/" + r.date.slice(5, 7);
    return r.type === "INCOME_DUE" ? `A receber: ${r.title} (${v}) · ${when}` : `${r.title} (${v}) · ${when}`;
  }
  function dayTick() {
    const t = todayStr();
    if (t === ctx.today || !ctx.state) return;
    if (ctx.cal.day === ctx.today && ctx.cal.ym === ymOf(ctx.today)) {
      ctx.cal.day = t;
      ctx.cal.ym = ymOf(t);
    }
    if (Period.fullMonth(ctx.moves.from, ctx.moves.to) === ymOf(ctx.today) && ymOf(t) !== ymOf(ctx.today)) {
      ctx.moves.from = ymFirst(ymOf(t));
      ctx.moves.to = ymLast(ymOf(t));
    }
    ctx.today = t;
    const [s, n] = Finance.generateRecurring(ctx.state, t);
    if (n > 0) ctx.replace(s);
    else render();
    checkNotifications();
    autoBackupTick();
  }
  async function boot() {
    ctx.device = loadDevice();
    ctx.remote = env.remote = REMOTE;
    if (ctx.device.themeCache) applyTheme(ctx.device.themeCache);
    applyGlass();
    if (REMOTE) {
      navigator.serviceWorker?.getRegistrations?.().then((rs) => rs.forEach((r2) => r2.unregister())).catch(() => {
      });
    } else if ("serviceWorker" in navigator && location.protocol !== "file:") navigator.serviceWorker.register("sw.js").catch((e) => console.warn("SW", e));
    try {
      ctx.dict = Dictionary.parse(DICT_TEXT);
    } catch {
      ctx.dict = null;
    }
    let r;
    if (REMOTE) {
      ctx.store = new RemoteStore();
      ctx.store.onUnauthorized = () => reconnect("A conexão com o celular expirou (o servidor foi reiniciado ou este navegador foi desconectado). Digite o novo código.");
      $("#shell").classList.add("ready");
      r = await openRemote();
    } else {
      ctx.store = new Store();
      r = await ctx.store.open();
    }
    env.encrypted = ctx.store.encrypted;
    $("#shell").classList.add("ready");
    if (r.status === "problem") {
      showProblem(r.message);
      return;
    }
    afterOpen(r);
  }
  var started = false;
  function afterOpen(r) {
    if (r.legacyPin && !loadDevice().pinHash) updateDevice({ pinHash: r.legacyPin });
    const [g0, n] = Finance.generateRecurring(r.state, ctx.today);
    const g = migrated(g0);
    ctx.state = g;
    if (n > 0 || r.status === "new" || r.migrated || g !== g0) persist();
    ctx.view = viewFromHash();
    if (ctx.device.pinHash) {
      ctx.locked = true;
      applyTheme(ctx.state.theme);
      showLock();
    } else {
      render();
      launchParams();
      afterReady();
    }
    if (r.migrated && r.migrated !== "finanplus_plain") pending.push(["Bem-vindo ao Finan+", "Seus dados do “Minhas Finanças” foram trazidos para o Finan+" + (env.encrypted ? " e agora ficam criptografados neste aparelho." : ".") + (r.dropped ? `
${r.dropped === 1 ? "1 item inválido foi ignorado." : `${r.dropped} itens inválidos foram ignorados.`}` : "")]);
    else if (r.dropped) pending.push(["Itens ignorados", `${r.dropped === 1 ? "1 item inválido nos dados salvos foi ignorado" : `${r.dropped} itens inválidos nos dados salvos foram ignorados`} ao abrir. Se notar algo faltando, restaure um backup JSON recente (Ajustes › Dados).`]);
    if (!env.encrypted) toast("Este navegador não permite criptografar os dados. Eles ficam só neste aparelho.", 5e3);
    flushPending();
    checkNotifications();
    if (started) return;
    started = true;
    if (!REMOTE) Store.persist();
    try {
      channel = new BroadcastChannel("finan-plus");
      channel.onmessage = onPeer;
    } catch {
      channel = null;
    }
    setInterval(() => {
      dayTick();
      autoLockCheck();
    }, 15e3);
    if (REMOTE) setInterval(pollRemote, 4e3);
    setInterval(() => checkNotifications(), 5 * 6e4);
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "visible") {
        dayTick();
        autoLockCheck();
        checkNotifications();
        autoBackupTick();
      }
    });
  }
  function afterReady() {
    if (shouldShowWelcome(ctx.device, ctx.state, REMOTE)) openWelcome();
    else if (!ctx.device.welcomeSeen) updateDevice({ welcomeSeen: true });
    autoBackupTick();
  }
  function openWelcome() {
    if (ctx.welcome || ctx.locked || ctx.problem) return;
    closeDialogs();
    ctx.welcome = true;
    $("#shell").inert = true;
    showWelcome($("#welcome"), (restore) => {
      ctx.welcome = false;
      $("#shell").inert = false;
      updateDevice({ welcomeSeen: true });
      if (restore) {
        ctx.go("prefs", { page: "dados" });
        setTimeout(() => $('[data-act="restore"]')?.focus(), 50);
        toast("Toque em Restaurar e escolha o arquivo de backup.", 5e3);
      } else {
        render();
        $("#main")?.focus({ preventScroll: true });
      }
    });
  }
  var backupWarned = "";
  async function autoBackupTick() {
    try {
      const err3 = await maybeRun();
      if (ctx.view === "prefs") render();
      if (err3 && backupWarned !== ctx.today) {
        backupWarned = ctx.today;
        toast("Backup automático: a cópia de hoje não foi gravada. Veja em Ajustes › Dados.", 6e3);
      }
    } catch (e) {
      console.warn("backup automático", e);
    }
  }
  async function askBackupPassword(title, message) {
    const pw = await promptDlg(title, message || `Use pelo menos ${BackupCrypto.MIN_PASSWORD} caracteres. Guarde essa senha fora deste aparelho: sem ela, nenhuma cópia pode ser aberta, e o Finan+ não consegue recuperá-la.`, { label: "Senha do backup", type: "password", max: 128 }, { ok: "Continuar" });
    if (pw == null) return null;
    if (pw.length < BackupCrypto.MIN_PASSWORD) {
      notice("Senha curta", `Use pelo menos ${BackupCrypto.MIN_PASSWORD} caracteres.`);
      return null;
    }
    const again = await promptDlg("Repita a senha", "Digite a mesma senha de novo.", { label: "Repita a senha", type: "password", max: 128 }, { ok: "Escolher pasta" });
    if (again == null) return null;
    if (again !== pw) {
      notice("Senhas diferentes", "As senhas não são iguais. Nada foi alterado.");
      return null;
    }
    return pw;
  }
  async function autoBackupEnable() {
    const why2 = unavailable();
    if (why2) return notice("Backup automático", why2);
    const pw = await askBackupPassword("Backup automático");
    if (!pw) return;
    autoBackupRun(() => enable(pw), "A primeira cópia foi gravada. As próximas são feitas uma vez por dia, quando o Finan+ estiver aberto. Para restaurar: Ajustes › Dados › Restaurar, escolha o arquivo e digite a senha.", "Backup automático ligado");
  }
  async function autoBackupRun(fn, okMsg, okTitle = "Backup automático") {
    let err3;
    try {
      err3 = await fn();
    } catch (e) {
      err3 = "O navegador não permitiu usar essa pasta. Escolha outra (por exemplo, Documentos). (" + (e?.message || e) + ")";
    }
    render();
    if (err3 === "cancel") return;
    if (err3) notice("Não foi possível gravar", err3);
    else notice(okTitle, okMsg);
  }
  async function openRemote(message = "") {
    for (; ; ) {
      if (!getToken()) await pairFlow($("#lock"), message);
      try {
        return await ctx.store.open();
      } catch (e) {
        if (e?.status === 401) {
          setToken(null);
          message = "Digite o novo código mostrado no celular.";
          continue;
        }
        if (e?.status === 0) {
          await pairFlowRetry(e.message);
          continue;
        }
        throw e;
      }
    }
  }
  function pairFlowRetry(msg2) {
    return new Promise((res) => {
      const el = $("#lock");
      el.hidden = false;
      el.innerHTML = `<div class="lockBox glass pairBox" role="alertdialog" aria-modal="true" aria-labelledby="offTitle">${icon("warning", 40, "red")}
      <h2 id="offTitle">Sem conexão com o celular</h2><p class="muted">${esc(msg2)}</p>
      <button type="button" class="btn primary" id="retryBtn">Tentar de novo</button></div>`;
      $("#retryBtn").onclick = () => {
        el.hidden = true;
        el.innerHTML = "";
        res();
      };
      $("#retryBtn").focus();
    });
  }
  var reconnecting = false;
  async function reconnect(message) {
    if (reconnecting) return;
    reconnecting = true;
    closeDialogs();
    closeSheet();
    setToken(null);
    try {
      await pairFlow($("#lock"), message);
      ctx.state = await ctx.store.reload();
      render();
      toast("Conectado de novo ao celular. Confira se a última alteração aparece na lista.", 5e3);
    } catch (e) {
      console.warn(e);
    } finally {
      reconnecting = false;
    }
  }
  var offline = false;
  var polling = false;
  async function pollRemote() {
    if (polling || document.hidden || ctx.locked || ctx.problem || reconnecting || !ctx.state) return;
    polling = true;
    try {
      const changed = await ctx.store.changed();
      if (offline) {
        offline = false;
        toast("Conexão com o celular restabelecida");
      }
      if (!changed) return;
      ctx.state = await ctx.store.reload();
      render();
    } catch (e) {
      if (e?.status === 0 && !offline) {
        offline = true;
        toast("Sem conexão com o celular. As alterações não serão salvas até reconectar.", 6e3);
      } else if (e?.status !== 0 && e?.status !== 401) console.warn("poll", e?.status);
    } finally {
      polling = false;
    }
  }
  var pending = [];
  function flushPending() {
    if (ctx.locked || ctx.problem) return;
    while (pending.length) notice(...pending.shift());
  }
  function launchParams() {
    const p = new URLSearchParams(location.search), n = p.get("novo");
    if (!n) return;
    history.replaceState(null, "", location.pathname + location.hash);
    txEditor(n === "receita" ? "income" : "expense");
  }
  async function onPeer(m3) {
    if (m3.data?.type !== "saved" || ctx.problem || !ctx.store) return;
    try {
      ctx.state = await ctx.store.reload();
      if (!ctx.locked) {
        render();
        toast("Dados atualizados em outra aba");
      }
    } catch (e) {
      console.warn("reload", e);
    }
  }
  globalThis.FinanPlus = { ctx, core: core_exports, store: store_exports, editors: editors_exports };
  boot().catch((e) => {
    console.error(e);
    document.body.insertAdjacentHTML("beforeend", `<div class="fatal">Não foi possível iniciar o Finan+: ${esc(e?.message || e)}. Seus dados não foram alterados.</div>`);
  });
  document.addEventListener("click", (e) => {
    for (const d of document.querySelectorAll("details.featMenu[open]")) if (!d.contains(e.target)) d.open = false;
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") for (const d of document.querySelectorAll("details.featMenu[open]")) {
      d.open = false;
      d.querySelector("summary")?.focus();
    }
  });
  async function copyText(text, msg2) {
    try {
      await navigator.clipboard.writeText(text);
      toast(msg2);
      return;
    } catch {
    }
    const t = document.createElement("textarea");
    t.value = text;
    t.setAttribute("readonly", "");
    t.style.position = "fixed";
    t.style.opacity = "0";
    document.body.append(t);
    t.select();
    const ok2 = document.execCommand?.("copy");
    t.remove();
    toast(ok2 ? msg2 : "Não deu para copiar. Toque e segure no código para copiar.");
  }
})();
