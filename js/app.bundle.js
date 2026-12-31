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
    GoalMonths: () => GoalMonths,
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
    isIsolated: () => isIsolated,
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
  var pad2 = (n3) => String(n3).padStart(2, "0");
  var dayNum = (s) => Date.UTC(+s.slice(0, 4), +s.slice(5, 7) - 1, +s.slice(8, 10)) / 864e5;
  var fromDayNum = (n3) => {
    const d = new Date(n3 * 864e5);
    return `${String(d.getUTCFullYear()).padStart(4, "0")}-${pad2(d.getUTCMonth() + 1)}-${pad2(d.getUTCDate())}`;
  };
  var addDays = (s, n3) => fromDayNum(dayNum(s) + n3);
  var ymOf = (s) => +s.slice(0, 4) * 12 + +s.slice(5, 7) - 1;
  var ymYear = (ym) => Math.floor(ym / 12);
  var ymMonth = (ym) => ym - ymYear(ym) * 12 + 1;
  var ymStr = (ym) => `${String(ymYear(ym)).padStart(4, "0")}-${pad2(ymMonth(ym))}`;
  var ymLen = (ym) => new Date(Date.UTC(ymYear(ym), ymMonth(ym), 0)).getUTCDate();
  var ymFirst = (ym) => `${ymStr(ym)}-01`;
  var ymLast = (ym) => `${ymStr(ym)}-${pad2(ymLen(ym))}`;
  var ymDay = (ym, day) => `${ymStr(ym)}-${pad2(Math.min(Math.max(day, 1), ymLen(ym)))}`;
  var dom = (s) => +s.slice(8, 10);
  var plusMonths = (s, n3) => ymDay(ymOf(s) + n3, dom(s));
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
    const n3 = MONTHS[+s.slice(5, 7) - 1];
    return `${s.slice(8, 10)} de ${n3[0].toUpperCase()}${n3.slice(1)} de ${+s.slice(0, 4)}`;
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
      const count2 = (str2, ch) => str2.split(ch).length - 1;
      if (lc >= 0 && ld >= 0) {
        const dec2 = lc > ld ? "," : ".", thou = dec2 === "," ? "." : ",";
        s = s.split(thou).join("");
        if (count2(s, dec2) > 1) return null;
        s = s.replace(dec2, ".");
      } else if (lc >= 0) {
        if (count2(s, ",") > 1) return null;
        s = s.replace(",", ".");
      } else if (ld >= 0 && /^[1-9]\d{0,2}(\.\d{3})+$/.test(s)) {
        s = s.split(".").join("");
      }
      if (count2(s, ".") > 1) return null;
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
  function newState(over = {}) {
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
      /** simulações salvas do "E se…?" (SIMULADOR.md): não entram em nenhuma conta do app
       *  { id, name, start, per, months, target, created, buy } */
      sims: [],
      /** recursos ocultos pelo usuário (Features, igual ao Android 1.16, RECURSOS.md de lá): só esconde da tela */
      hiddenFeatures: [],
      ...over
    };
  }
  var cloneShared = (e) => ({ ...e, people: e.people.map((p) => ({ ...p })), payments: e.payments.map((p) => ({ ...p })) });
  var clone = (s) => ({
    ...s,
    txs: s.txs.map((t) => ({ ...t })),
    goals: s.goals.map((g) => ({ ...g, ...g.marks ? { marks: { ...g.marks } } : {}, ...g.closed ? { closed: [...g.closed] } : {} })),
    accounts: s.accounts.map((a) => ({ ...a })),
    cards: s.cards.map((c) => ({ ...c })),
    recurring: s.recurring.map((r) => ({ ...r })),
    cats: { expense: [...s.cats.expense], income: [...s.cats.income] },
    limits: new Map(s.limits),
    shared: (s.shared ?? []).map(cloneShared),
    sims: (s.sims ?? []).map((x) => ({ ...x })),
    hiddenFeatures: [...s.hiddenFeatures ?? []]
  });
  var account = (s, id) => s.accounts.find((a) => a.id === id);
  var isIsolated = (a) => a.inTotal === false;
  var card = (s, id) => s.cards.find((c) => c.id === id);
  var sumOf = (l) => l.reduce((n3, t) => n3 + t.value, 0);
  var LIMITS = { txs: 5e4, accounts: 100, cards: 100, recurring: 1e3, goals: 1e3, shared: 1e3, sims: 200, categoriesPerKind: 500 };
  function hasSafeMoneyTotals(s) {
    let total = 0;
    const add = (v) => {
      const a = Math.abs(v);
      if (!Number.isSafeInteger(v) || a > MAX_ABS_CENTS) return false;
      total += a;
      return total <= Number.MAX_SAFE_INTEGER;
    };
    return s.txs.every((t) => add(t.value)) && s.accounts.every((a) => add(a.initial)) && s.cards.every((c) => add(c.limit)) && s.goals.every((g) => add(g.target) && add(g.saved) && add(g.monthly)) && s.recurring.every((r) => add(r.value)) && [...s.limits.values()].every(add) && (s.sims ?? []).every((x) => add(x.target) && add(x.per) && add(x.start));
  }
  function growthError(s, next) {
    const grew = (a, b, max) => b > max && b > a;
    if (grew(s.txs.length, next.txs.length, LIMITS.txs)) return `Limite de ${LIMITS.txs.toLocaleString("pt-BR")} lançamentos atingido.`;
    if (grew(s.accounts.length, next.accounts.length, LIMITS.accounts)) return `Limite de ${LIMITS.accounts} contas atingido.`;
    if (grew(s.cards.length, next.cards.length, LIMITS.cards)) return `Limite de ${LIMITS.cards} cartões atingido.`;
    if (grew(s.recurring.length, next.recurring.length, LIMITS.recurring)) return `Limite de ${LIMITS.recurring.toLocaleString("pt-BR")} recorrências atingido.`;
    if (grew(s.goals.length, next.goals.length, LIMITS.goals)) return `Limite de ${LIMITS.goals.toLocaleString("pt-BR")} metas atingido.`;
    if (grew((s.shared ?? []).length, (next.shared ?? []).length, LIMITS.shared)) return `Limite de ${LIMITS.shared.toLocaleString("pt-BR")} despesas compartilhadas atingido.`;
    if (grew((s.sims ?? []).length, (next.sims ?? []).length, LIMITS.sims)) return `Limite de ${LIMITS.sims} simulações salvas atingido.`;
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
    /**
     * Limite usado inclui parcelas futuras. Um pagamento com fatura escolhida (t.invoice, ADIANTAR-FATURA.md) abate
     * primeiro dela; o que passar do total dela e os pagamentos sem fatura escolhida abatem da mais antiga em aberto.
     */
    cardStatus(s, c, today2) {
      const purchases = s.txs.filter((t) => t.cardId === c.id && t.kind === "expense");
      const payments = s.txs.filter((t) => t.cardPayment === c.id && t.paid), paid = sumOf(payments), chosen = /* @__PURE__ */ new Map();
      for (const p of payments) if (p.invoice != null) chosen.set(p.invoice, (chosen.get(p.invoice) || 0) + p.value);
      const by = /* @__PURE__ */ new Map();
      for (const p of purchases) {
        const k = Finance.txInvoiceYm(c, p);
        by.set(k, (by.get(k) || 0) + p.value);
      }
      let carry = 0;
      const totals = [...by.keys()].sort((a, b) => a - b).map((ym) => {
        const sum4 = by.get(ym) + carry, total = Math.max(0, sum4);
        carry = Math.min(0, sum4);
        return { ym, total, own: Math.min(chosen.get(ym) || 0, total) };
      });
      let left = paid - totals.reduce((n3, i) => n3 + i.own, 0);
      const invoices = totals.map(({ ym, total, own }) => {
        const extra = Math.min(left, total - own), pay = own + extra;
        left -= extra;
        const close = Finance.invoiceClose(c, ym);
        return { ym, total, paid: pay, open: total - pay, close, due: Finance.invoiceDue(c, ym), closed: today2 > close };
      });
      const spent = sumOf(purchases), used = Math.max(0, spent - paid);
      const current = invoices.find((i) => i.open > 0 && i.closed) || invoices.find((i) => i.open > 0 && !i.closed) || null;
      return { used, available: Math.max(0, c.limit - used), credit: Math.max(0, paid - spent), invoices, current };
    },
    /** como o cartão e a fatura [ym] ficam depois de pagar [value] dela: o que a folha mostra antes de confirmar */
    payPreview(s, c, ym, value, today2) {
      const pay = { id: "", kind: "expense", value, date: today2, paid: true, accountId: "", cardId: "", cardPayment: c.id, invoice: ym };
      const st2 = Finance.cardStatus({ ...s, txs: [...s.txs, pay] }, c, today2);
      return { available: st2.available, open: st2.invoices.find((i) => i.ym === ym)?.open ?? 0 };
    },
    /** data do pagamento, quando um só pagamento escolhido para a fatura [inv] é tudo o que foi pago dela */
    paidOn(s, c, inv) {
      const l = s.txs.filter((t) => t.cardPayment === c.id && t.paid && t.invoice === inv.ym);
      return l.length === 1 && l[0].value === inv.paid ? l[0].date : null;
    },
    // ---- saldos
    accountBalance: (s, a) => a.initial + s.txs.filter((t) => t.accountId === a.id && !isCard(t) && t.paid).reduce((n3, t) => t.kind === "income" ? n3 + t.value : n3 - t.value, 0),
    /**
     * O que o Início enxerga (SALDO-ISOLADO.md): sem as contas isoladas (inTotal: false) e sem os lançamentos e as
     * recorrências fora do cartão delas. Pagamentos de fatura feitos por elas ficam, para a fatura não parecer em
     * aberto, e as reservas para meta também, para o mês não parecer por guardar. Uma meta que sai de uma conta isolada
     * não desconta do Previsto: o dinheiro dela não está no Saldo atual. Sem conta isolada, devolve o próprio estado.
     */
    homeView(s) {
      const out = new Set(s.accounts.filter(isIsolated).map((a) => a.id));
      if (!out.size) return s;
      return {
        ...s,
        accounts: s.accounts.filter((a) => !out.has(a.id)),
        txs: s.txs.filter((t) => isCard(t) || !out.has(t.accountId) || (!!t.cardPayment || isGoal(t)) && t.paid),
        goals: s.goals.filter((g) => g.outside || !out.has(GoalMonths.account(s, g).id)),
        recurring: s.recurring.filter((r) => !!r.cardId || !out.has(r.accountId))
      };
    },
    /** soma do saldo das contas que ficam fora do Saldo atual */
    isolatedBalance: (s) => s.accounts.filter(isIsolated).reduce((n3, a) => n3 + Finance.accountBalance(s, a), 0),
    currentBalance: (s) => s.accounts.reduce((n3, a) => n3 + Finance.accountBalance(s, a), 0),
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
      let c = s.accounts.reduce((n3, a) => n3 + a.initial, 0);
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
    splitInstallments(total, n3) {
      const base2 = Math.trunc(total / n3), rest = total - base2 * n3;
      return Array.from({ length: n3 }, (_, i) => base2 + (i === 0 ? rest : 0));
    },
    // ---- metas
    /**
     * Quanto falta, o que o prazo pede por mês e quando a meta termina. O que já foi guardado neste mês conta: com o mês
     * resolvido (guardado ou pulado), a conta do fim começa no mês que vem (METAS.md).
     */
    goalPlan(s, g, today2) {
      const now = g.monthly > 0 ? GoalMonths.want(s, g, today2) : 0, cur = ymOf(today2);
      const remaining = Math.max(0, g.target - g.saved);
      if (remaining === 0) return { remaining: 0, done: true, needed: null, eta: null, late: false, pastDue: false };
      let needed = null, pastDue = false;
      if (g.deadline) {
        if (g.deadline < today2) pastDue = true;
        else {
          const months = Math.max(1, ymOf(g.deadline) - cur + (g.monthly > 0 && now <= 0 ? 0 : 1));
          needed = Math.floor((remaining + months - 1) / months);
        }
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
    lastMonths: (s, today2, n3 = 6) => Array.from({ length: n3 }, (_, i) => {
      const ym = ymOf(today2) - (n3 - 1 - i);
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
  var MARKS_MAX = 600;
  var withClosed = (g, ym, on) => {
    const rest = (g.closed ?? []).filter((m3) => m3 !== ym);
    return on ? [...rest, ym].sort((a, b) => a - b) : rest;
  };
  var withMark = (g, ym, v) => {
    const m3 = { ...g.marks ?? {} };
    if (v > 0) m3[ym] = v;
    else delete m3[ym];
    return m3;
  };
  var GoalMonths = {
    mark: (g, ym) => g.marks?.[ym] ?? 0,
    isClosed: (g, ym) => (g.closed ?? []).includes(ym),
    /** guardado na meta no mês: o que saiu das contas (menos o que voltou) mais o que foi guardado por fora */
    saved(s, g, ym) {
      let n3 = GoalMonths.mark(g, ym);
      for (const t of s.txs) if (t.goalId === g.id && t.paid && ymOf(t.date) === ym) n3 += t.kind === "expense" ? t.value : -t.value;
      return n3;
    },
    /** quanto falta guardar neste mês (0 = já guardou, pulou, não tem valor por mês ou a meta terminou) */
    want(s, g, today2) {
      const left = Math.max(0, g.target - g.saved), cur = ymOf(today2);
      if (!(g.monthly > 0) || !left || GoalMonths.isClosed(g, cur)) return 0;
      return Math.min(Math.max(0, g.monthly - GoalMonths.saved(s, g, cur)), left);
    },
    /** conta de onde sai o dinheiro: a escolhida na meta; sem escolha, a do último depósito; senão, a primeira */
    account(s, g) {
      const own = g.account && account(s, g.account);
      if (own) return own;
      let last = null;
      for (const t of s.txs) if (t.goalId === g.id && t.kind === "expense" && (!last || t.date > last.date)) last = t;
      return last && account(s, last.accountId) || s.accounts[0];
    },
    /**
     * Guarda [value] no mês [ym]. [close] = o mês fica resolvido mesmo com menos do que o combinado (o que faltou vai para
     * o fim da meta). Mês passado leva a data do último dia dele; mês que ainda não chegou é recusado.
     */
    save(s, id, ym, value, today2, close = false) {
      const g = s.goals.find((x) => x.id === id), cur = ymOf(today2);
      if (!g) return err("Meta não encontrada.", "Meta");
      if (ym > cur) return err("Dá para guardar neste mês ou em um que já passou.", "Mês que ainda não chegou");
      const v = Math.min(value, g.target - g.saved);
      if (!(v > 0)) return err("Não há valor para guardar neste mês.", "Meta");
      const next = { ...g, saved: g.saved + v, closed: withClosed(g, ym, close) };
      if (g.outside) next.marks = withMark(g, ym, GoalMonths.mark(g, ym) + v);
      const goals = s.goals.map((x) => x.id === id ? next : x);
      if (g.outside) return ok({ ...s, goals });
      return okGrow(s, { ...s, goals, txs: [...s.txs, goalTx(g.name, id, v, GoalMonths.account(s, g).id, ym === cur ? today2 : ymLast(ym))] });
    },
    /** pular o mês: nada é guardado, e ele deixa de contar no previsto e no "falta guardar" */
    skip: (s, id, ym) => ({ ...s, goals: s.goals.map((g) => g.id === id ? { ...g, closed: withClosed(g, ym, true) } : g) }),
    /** desmarca o mês: o que foi guardado nele sai da meta e volta para a conta (o lançamento some) */
    undo(s, id, ym) {
      const g = s.goals.find((x) => x.id === id);
      if (!g) return err("Meta não encontrada.", "Meta");
      const txs = s.txs.filter((t) => t.goalId === id && ymOf(t.date) === ym);
      if (txs.some((t) => t.kind === "income")) return err("Você guardou e retirou dinheiro neste mês. Para acertar, abra Editar meta ou exclua o lançamento em Lançamentos.", "Este mês tem retirada");
      const v = sumOf(txs) + GoalMonths.mark(g, ym);
      if (v > g.saved) return err("Parte desse dinheiro já foi retirada da meta.", "Não dá para desmarcar");
      const ids = new Set(txs.map((t) => t.id));
      return ok({
        ...s,
        txs: s.txs.filter((t) => !ids.has(t.id)),
        goals: s.goals.map((x) => x.id === id ? { ...x, saved: x.saved - v, closed: withClosed(x, ym, false), marks: withMark(x, ym, 0) } : x)
      });
    }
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
          const open = s.cards.reduce((n3, c) => n3 + Finance.cardStatus(s, c, today2).invoices.filter((i) => i.open > 0).length, 0);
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
        if (t.cardPayment) upd = {
          ...t,
          desc,
          value,
          category,
          date: d.date,
          accountId,
          paid: true,
          invoice: d.invoiceSet ? d.invoice ?? null : t.invoice ?? null
        };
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
      const n3 = Math.min(60, Math.max(1, d.reps || 1));
      if (n3 > 1 && d.recurring) return err("Escolha parcelas ou repetição mensal, não os dois.", "Revise o lançamento");
      const [entryDate, scheduledDate] = transactionDates(null, d.date, paid, isC, today2);
      const cc = isC ? card(s, cardId) : null;
      const invShift = cc && d.invoiceSet && d.invoice != null ? d.invoice - Finance.invoiceYm(cc, entryDate) : 0;
      const invoiceFor = (day) => cc && invShift ? Finance.invoiceYm(cc, day) + invShift : null;
      const base2 = tx({ id: newId(), kind: d.kind, value: signed, date: entryDate, desc, category, paid, accountId, cardId, scheduledDate, note: note3 ?? "", invoice: invoiceFor(entryDate) });
      let added;
      if (n3 > 1) {
        const values = d.repsMode === "EACH" ? Array(n3).fill(value) : Finance.splitInstallments(value, n3);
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
            desc: Ops.parcelDesc(desc, i + 1, n3),
            groupId: group,
            parcelN: i + 1,
            parcelTotal: n3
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
    parcelDesc(desc, n3, total) {
      const suffix = ` (${n3}/${total})`;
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
    /** marca no começo da descrição das parcelas antecipadas */
    ANTICIPATED: "Antecipada · ",
    /** Parcelas de uma compra no cartão que ainda não chegaram à fatura aberta, por data (ANTECIPAR.md). */
    futureParcels(s, id, today2 = todayStr()) {
      const t = s.txs.find((x) => x.id === id), c = t && isCard(t) && card(s, t.cardId);
      if (!c || !t.groupId || t.value <= 0) return [];
      const open = Finance.invoiceYm(c, today2);
      return s.txs.filter((x) => x.groupId === t.groupId && x.cardId === t.cardId && x.value > 0 && Finance.txInvoiceYm(c, x) > open).sort((a, b) => a.date < b.date ? -1 : a.date > b.date ? 1 : a.parcelN - b.parcelN);
    },
    /**
     * Antecipar as últimas [count] parcelas futuras: como no app do banco, elas vão para a fatura aberta (data de hoje), e o
     * [discount] (opcional) entra como estorno no mesmo cartão e na mesma categoria. O parcelamento acaba antes.
     * [payNow]: o valor (parcelas − desconto) sai hoje da conta [accountId] como pagamento da fatura, e o limite volta na
     * hora. Desligado, ele fica na fatura aberta, como os outros gastos.
     */
    anticipateParcels(s, id, count2, discount, today2 = todayStr(), payNow = false, accountId = "") {
      const future = Ops.futureParcels(s, id, today2), T = "Antecipar parcelas", D = "Desconto inválido";
      if (!future.length) return err("Esta compra não tem parcelas em faturas futuras para antecipar.", T);
      if (!Number.isInteger(count2) || count2 < 1 || count2 > future.length) return err(`Escolha de 1 a ${future.length} parcelas.`, T);
      const chosen = future.slice(-count2), sum4 = sumOf(chosen);
      const off = blank(discount) ? 0 : Money.parse(discount);
      if (off == null) return err("Informe o desconto em reais. Ex.: 12,34", D);
      if (off < 0) return err("O desconto não pode ser negativo.", D);
      if (off >= sum4) return err(`O desconto precisa ser menor que o valor das parcelas antecipadas (${Money.format(sum4)}).`, D);
      const ids = new Set(chosen.map((x) => x.id)), first = chosen[0], cut = (d) => [...d].slice(0, Ops.TX_DESC_MAX).join("").trimEnd();
      const txs = s.txs.map((x) => !ids.has(x.id) ? x : {
        ...x,
        date: today2,
        scheduledDate: null,
        invoice: null,
        desc: x.desc.startsWith(Ops.ANTICIPATED) ? x.desc : cut(Ops.ANTICIPATED + x.desc)
      });
      const name = Ops.parcelBase(first.desc);
      if (off > 0) txs.push(tx({
        id: newId(),
        kind: "expense",
        value: -off,
        date: today2,
        desc: cut(`Desconto da antecipação · ${name}`),
        category: first.category,
        paid: true,
        accountId: first.accountId,
        cardId: first.cardId
      }));
      if (payNow) {
        const acc = (account(s, accountId) ?? account(s, first.accountId) ?? s.accounts[0]).id;
        txs.push(tx({
          id: newId(),
          kind: "expense",
          value: sum4 - off,
          date: today2,
          desc: cut(`Antecipação · ${name}`),
          category: CARD_PAYMENT_CAT,
          paid: true,
          accountId: acc,
          cardPayment: first.cardId,
          // paga as parcelas que acabaram de entrar na fatura aberta, e não uma fatura anterior
          invoice: card(s, first.cardId) ? Finance.invoiceYm(card(s, first.cardId), today2) : null
        }));
      }
      return okGrow(s, { ...s, txs });
    },
    /** "Notebook (3/10)" → "Notebook" */
    parcelBase: (desc) => String(desc ?? "").replace(/\s*\(?\d+\/\d+\)?\s*$/, "").trim() || String(desc ?? ""),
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
        goals = goals.map((g) => g.id !== t.goalId ? g : { ...g, saved: Math.max(0, t.kind === "expense" ? g.saved - t.value : g.saved + t.value), closed: withClosed(g, ymOf(t.date), false) });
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
     * Sem [fromAccount], só o valor guardado na meta muda, anotado no mês (g.marks).
     * [outside]: a meta é guardada fora das contas (true) ou sai de [accountId] (false); null = fica como está.
     * Numa meta nova, [move] é o valor para começar.
     */
    saveGoal(s, id, name, target, move, deadline, monthly, fromAccount = false, accountId = "", today2 = todayStr(), outside = null) {
      const n3 = clean(name, 60), t = Money.parse(target), m3 = blank(monthly) ? 0 : Money.parse(monthly);
      if (!n3) return err("Informe o nome da meta.");
      if (t == null || t <= 0) return err("Informe um valor de meta maior que zero. Ex.: 1500,50");
      if (m3 == null || m3 < 0) return err("Contribuição mensal inválida.");
      const mv = blank(move) ? 0 : Money.parse(move);
      if (mv == null) return err("Valor a guardar inválido.");
      if (deadline && !validDate(deadline)) return err("Informe um prazo válido ou deixe em branco.");
      const keep = outside === false && account(s, accountId) ? accountId : "", cur = ymOf(today2);
      if (id == null) {
        if (mv < 0) return err("Valor a guardar inválido.");
        if (mv > t) return err("O valor para começar é maior do que a meta.");
        const g = { id: newId(), name: n3, target: t, saved: 0, deadline: deadline || null, monthly: m3, account: keep, outside: outside === true, marks: {}, closed: [] };
        const created = { ...s, goals: [...s.goals, g] };
        if (!mv) return okGrow(s, created);
        const o = GoalMonths.save(created, g.id, cur, mv, today2);
        return o.ok ? okGrow(s, o.state) : o;
      }
      const old = s.goals.find((g) => g.id === id);
      if (!old) return err("Meta não encontrada.");
      const sum4 = old.saved + mv;
      if (!Number.isSafeInteger(sum4)) return err("O valor guardado excede o limite seguro.", "Limite financeiro excedido");
      const saved = Math.max(0, sum4);
      if (saved > MAX_ABS_CENTS) return err("O valor guardado excede o limite seguro.", "Limite financeiro excedido");
      const moved = saved - old.saved;
      const marks = fromAccount || !moved ? old.marks ?? {} : withMark(old, cur, GoalMonths.mark(old, cur) + moved);
      const goals = s.goals.map((g) => g.id === id ? {
        ...g,
        name: n3,
        target: t,
        deadline: deadline || null,
        monthly: m3,
        saved,
        marks,
        outside: outside ?? !!g.outside,
        account: outside == null ? g.account ?? "" : keep || g.account || ""
      } : g);
      if (!fromAccount || moved === 0) return ok({ ...s, goals });
      const acc = account(s, accountId) ? accountId : s.accounts[0].id;
      return okGrow(s, { ...s, goals, txs: [...s.txs, goalTx(n3, id, moved, acc, today2)] });
    },
    /** Quanto desta meta saiu das contas pelo Finan+ e ainda não voltou (o que volta ao excluir a meta). */
    goalFromAccounts(s, id) {
      const g = s.goals.find((x) => x.id === id);
      if (!g) return 0;
      const net = s.txs.filter((t) => t.goalId === id).reduce((n3, t) => n3 + (t.kind === "expense" ? t.value : -t.value), 0);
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
    /** Guarda uma simulação do "E se…?" para rever depois. Não muda nenhum número do app. */
    saveSimulation(s, id, name, start, per2, months, target, buy, today2 = todayStr()) {
      if (!(per2 > 0) || !Number.isInteger(months) || months < 1 || months > 600 || !(target > 0) || !(start >= 0)) return err("Complete a simulação antes de salvar.");
      const sims = s.sims ?? [];
      const sim = { id: id ?? newId(), name: clean(name, 40) || Ops.simulationName(per2, buy), start, per: per2, months, target, created: today2, buy: !!buy };
      return okGrow(s, { ...s, sims: sims.some((x) => x.id === sim.id) ? sims.map((x) => x.id === sim.id ? sim : x) : [sim, ...sims] });
    },
    simulationName: (per2, buy) => buy ? "Compra" : `Guardar ${Money.format(per2)} por mês`,
    deleteSimulation: (s, id) => ({ ...s, sims: (s.sims ?? []).filter((x) => x.id !== id) }),
    /** [inTotal] false = conta isolada: fica fora do Saldo atual e do Previsto do Início (SALDO-ISOLADO.md) */
    saveAccount(s, id, name, initial, inTotal = true) {
      const n3 = clean(name, 40), ini = blank(initial) ? 0 : Money.parse(initial);
      if (!n3) return err("Informe o nome da conta.");
      if (ini == null) return err("Saldo inicial inválido. Ex.: 1.250,00 ou -300");
      if (!inTotal && !s.accounts.some((a) => a.id !== id && !isIsolated(a))) return err("Deixe pelo menos uma conta contando no Saldo atual.", "Saldo atual");
      const extra = inTotal ? {} : { inTotal: false };
      if (id == null) return okGrow(s, { ...s, accounts: [...s.accounts, { id: newId(), name: n3, initial: ini, ...extra }] });
      return ok({ ...s, accounts: s.accounts.map((a) => {
        if (a.id !== id) return a;
        const { inTotal: _, ...rest } = a;
        return { ...rest, name: n3, initial: ini, ...extra };
      }) });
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
        recurring: s.recurring.map((r) => r.accountId === id ? { ...r, accountId: first } : r),
        goals: s.goals.map((g) => g.account === id ? { ...g, account: "" } : g)
      });
    },
    saveCard(s, id, name, limit, close, due2) {
      const n3 = clean(name, 40), lim = blank(limit) ? 0 : Money.parse(limit), c = intOf(close), d = intOf(due2);
      if (!n3) return err("Informe o nome do cartão.");
      if (lim == null || lim < 0) return err("Limite inválido.");
      if (c == null || d == null || c < 1 || c > 31 || d < 1 || d > 31) return err("Os dias de fechamento e vencimento devem estar entre 1 e 31.");
      if (id == null) return okGrow(s, { ...s, cards: [...s.cards, { id: newId(), name: n3, limit: lim, close: c, due: d }] });
      return ok({ ...s, cards: s.cards.map((x) => x.id === id ? { ...x, name: n3, limit: lim, close: c, due: d } : x) });
    },
    deleteCard(s, id) {
      if (s.txs.some((t) => t.cardId === id || t.cardPayment === id)) return err("Este cartão tem compras ou pagamentos registrados. Exclua esses lançamentos antes de excluir o cartão.", "Cartão em uso");
      if (s.recurring.some((r) => r.cardId === id)) return err("Há recorrências usando este cartão. Edite ou exclua essas recorrências antes.", "Cartão em uso");
      return ok({ ...s, cards: s.cards.filter((c) => c.id !== id) });
    },
    /** [invoice]: a fatura paga, que pode ser uma futura (ADIANTAR-FATURA.md); null = a mais antiga em aberto */
    payInvoice(s, cardId, value, accountId, date, invoice = null) {
      const c = card(s, cardId);
      if (!c) return err("Cartão não encontrado.");
      const v = Money.parse(value);
      if (v == null || v <= 0) return err("Informe um valor maior que zero.");
      if (!validDate(date)) return err("Informe uma data válida.");
      const acc = account(s, accountId) ? accountId : s.accounts[0].id;
      return okGrow(s, { ...s, txs: [...s.txs, tx({ id: newId(), kind: "expense", value: v, date, desc: `Pagamento fatura ${c.name}`, category: CARD_PAYMENT_CAT, paid: true, accountId: acc, cardPayment: c.id, invoice })] });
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
      const n3 = clean(name, 40);
      if (!n3) return err("Digite o nome da categoria.", "Nome vazio");
      const reserved = Ops.reservedCategoryName(kind, n3);
      if (reserved) return reserved;
      if (catsOf(s, kind).some((c) => sameName(c, n3))) return err("Essa categoria já existe.", "Categoria duplicada");
      return okGrow(s, withCats(s, kind, [...catsOf(s, kind), n3]));
    },
    renameCategory(s, kind, old, name) {
      const n3 = clean(name, 40);
      if (!n3) return err("Informe um nome.", "Nome vazio");
      if (n3 === old) return ok(s);
      const reserved = Ops.reservedCategoryName(kind, n3);
      if (reserved) return reserved;
      if (catsOf(s, kind).some((c) => c !== old && sameName(c, n3))) return err("Essa categoria já existe.", "Categoria duplicada");
      let limits = s.limits;
      if (kind === "expense" && s.limits.has(old)) {
        limits = new Map(s.limits);
        const v = limits.get(old);
        limits.delete(old);
        limits.set(n3, v);
      }
      return ok({
        ...withCats(s, kind, catsOf(s, kind).map((c) => c === old ? n3 : c)),
        txs: s.txs.map((t) => t.kind === kind && t.category === old ? { ...t, category: n3 } : t),
        recurring: s.recurring.map((r) => r.kind === kind && r.category === old ? { ...r, category: n3 } : r),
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
      const n3 = parseFloat(t);
      return Number.isFinite(n3) ? n3 : null;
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
    const n3 = num(v);
    if (n3 == null) return def;
    const r = Math.round(n3);
    return r >= a && r <= b ? r : def;
  };
  var safeId = (v) => {
    const s = typeof v === "number" && Number.isFinite(v) ? numToString(v) : typeof v === "string" ? v : "";
    return ID_RE.test(s) ? s : "";
  };
  var parseDate = (v) => validDate(v) ? v : null;
  var parseYm = (v) => typeof v === "string" && YM_RE.test(v) ? ymOf(v + "-01") : null;
  function monthMarks(v) {
    const out = {};
    if (isObj(v)) for (const [k, x] of Object.entries(v).slice(0, MARKS_MAX)) {
      const ym = parseYm(k), c = cents(x);
      if (ym != null && c > 0) out[ym] = c;
    }
    return out;
  }
  var monthList = (v) => Array.isArray(v) ? [...new Set(v.slice(0, MARKS_MAX).map(parseYm).filter((m3) => m3 != null))].sort((a, b) => a - b) : [];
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
        const n3 = str(x, 40);
        if (n3 && !seen.has(n3.toLowerCase())) {
          seen.add(n3.toLowerCase());
          out.push(n3);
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
      accounts.push({ id, name: str(x.name, 40), initial: cents(x.initial), ...x.inTotal === false ? { inTotal: false } : {} });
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
        // fatura escolhida: da compra no cartão (FATURA-DA-COMPRA.md) ou do pagamento de fatura (ADIANTAR-FATURA.md)
        invoice: cardId || cardPayment ? parseYm(o.invoice) : null
      }));
    }
    const goals = [];
    if (Array.isArray(raw.goals)) for (const g of raw.goals) {
      const target = isObj(g) ? cents(g.target) : 0;
      if (!isObj(g) || !str(g.name, 60) || target <= 0) {
        d.goals++;
        continue;
      }
      goals.push({
        id: idFor(g.id),
        name: str(g.name, 60),
        target,
        saved: Math.max(0, cents(g.saved)),
        deadline: parseDate(g.deadline),
        monthly: Math.max(0, cents(g.monthly)),
        account: rawId(g.account) && accMap.has(rawId(g.account)) ? accMap.get(rawId(g.account)) : "",
        outside: g.outside === true,
        marks: monthMarks(g.marks),
        closed: monthList(g.closed)
      });
    }
    const shared = [];
    if (Array.isArray(raw.shared)) for (const x of raw.shared) {
      const e = normalizeShared(isObj(x) ? x : null, idFor);
      if (e) shared.push(e);
      else d.shared++;
    }
    const sims = [];
    if (Array.isArray(raw.sims)) for (const x of raw.sims.slice(0, LIMITS.sims)) {
      if (!isObj(x)) continue;
      const name = str(x.name, 40), per2 = cents(x.per), target = cents(x.target), months = intIn(x.months, 1, 600, 0), created = parseDate(x.created);
      if (!name || per2 <= 0 || target <= 0 || !months || !created) continue;
      sims.push({ id: idFor(x.id), name, start: Math.max(0, cents(x.start)), per: per2, months, target, created, buy: x.buy === true });
    }
    const limits = /* @__PURE__ */ new Map();
    if (isObj(raw.limits)) for (const [k, v] of Object.entries(raw.limits)) {
      const c = [...k.trim()].slice(0, 40).join(""), n3 = cents(v);
      if (c && n3 > 0) limits.set(c, n3);
    }
    const al = num(raw.autoLock), autoLock = al != null && AUTOLOCK_OPTIONS.includes(Math.round(al)) ? Math.round(al) : 0;
    const hiddenFeatures = Features.sanitize(Array.isArray(raw.hiddenFeatures) ? raw.hiddenFeatures : []);
    const state = { txs: Transfers.sanitize(txs), goals, accounts, cards, recurring, cats, limits, privacy: raw.privacy === true, autoLock, theme: themeOf(raw.theme), shared, sims, hiddenFeatures };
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
    const L2 = SHARED_LIMITS;
    const name = str(o.name, L2.NAME_MAX), total = cents(o.total), date = parseDate(o.date);
    if (!name || total <= 0 || !date) return null;
    if (!Array.isArray(o.people)) return null;
    const idMap = /* @__PURE__ */ new Map(), people = [];
    for (const x of o.people.slice(0, L2.PEOPLE_MAX)) {
      if (!isObj(x)) return null;
      const pn = str(x.name, L2.PERSON_MAX), share = cents(x.share);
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
      note: str(o.note, L2.NOTE_MAX),
      receipt,
      receiptType: receipt ? str(o.receiptType, 60) : "",
      payments: []
    };
    const left = new Map(people.map((p) => [p.id, p.id === payerId ? 0 : p.share]));
    for (const x of Array.isArray(o.payments) ? o.payments.slice(0, L2.PAYMENTS_MAX) : []) {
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
    const R2 = (c) => `\0R${Money.reaisJson(c)}\0`;
    const o = {
      txs: s.txs.map((t) => {
        const x = { id: t.id, kind: t.kind, value: R2(t.value), date: t.date, desc: t.desc, category: t.category, paid: t.paid, accountId: t.accountId, cardId: t.cardId };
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
      goals: s.goals.map((g) => ({
        id: g.id,
        name: g.name,
        target: R2(g.target),
        saved: R2(g.saved),
        deadline: g.deadline || "",
        monthly: R2(g.monthly),
        // só o que foi usado: um backup sem nada disso continua igual ao das versões antigas
        ...g.account ? { account: g.account } : {},
        ...g.outside ? { outside: true } : {},
        ...Object.keys(g.marks ?? {}).length ? { marks: Object.fromEntries(Object.entries(g.marks).sort((a, b) => a[0] - b[0]).map(([m3, v]) => [ymStr(+m3), R2(v)])) } : {},
        ...g.closed?.length ? { closed: g.closed.map(ymStr) } : {}
      })),
      accounts: s.accounts.map((a) => ({ id: a.id, name: a.name, initial: R2(a.initial), ...isIsolated(a) ? { inTotal: false } : {} })),
      cards: s.cards.map((c) => ({ id: c.id, name: c.name, limit: R2(c.limit), close: c.close, due: c.due })),
      recurring: s.recurring.map((r) => ({
        id: r.id,
        kind: r.kind,
        desc: r.desc,
        value: R2(r.value),
        category: r.category,
        accountId: r.accountId,
        cardId: r.cardId,
        day: r.day,
        active: r.active,
        start: r.start || "",
        last: r.last != null ? ymStr(r.last) : ""
      })),
      cats: { expense: s.cats.expense, income: s.cats.income },
      limits: Object.fromEntries([...s.limits].map(([k, v]) => [k, R2(v)])),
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
        total: R2(e.total),
        date: e.date,
        payer: e.payerId,
        split: e.split,
        note: e.note,
        people: e.people.map((p) => ({ id: p.id, name: p.name, share: R2(p.share) })),
        payments: e.payments.map((p) => ({ id: p.id, person: p.personId, value: R2(p.value), date: p.date }))
      };
      if (e.receipt) {
        x.receipt = e.receipt;
        x.receiptType = e.receiptType;
      }
      return x;
    });
    const sims = s.sims ?? [];
    if (sims.length || opts.alwaysShared) o.sims = sims.map((x) => ({ id: x.id, name: x.name, start: R2(x.start), per: R2(x.per), months: x.months, target: R2(x.target), created: x.created, ...x.buy ? { buy: true } : {} }));
    if (opts.alwaysShared) o.paymentInvoices = true;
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
          const n3 = norm[i + k];
          if (n3 == null) break;
          const m3 = moneyAt(n3, 0);
          if (!m3) continue;
          if (!skips(n3.slice(0, m3.index))) v = [moneyOf(m3), lines[i] + " " + lines[i + k]];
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
          const n3 = lines[i + k];
          if (n3 == null) break;
          if (fold(n3).includes("proxim")) break;
          const d = dateIn(n3, today2);
          if (d) return { value: d, source: "text", excerpt: short(raw + " " + n3) };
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
    appTotal: (s, c, ym) => s.txs.filter((t) => t.cardId === c.id && t.kind === "expense" && Finance.txInvoiceYm(c, t) === ym).reduce((n3, t) => n3 + t.value, 0),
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
    cashNet: (txs) => txs.reduce((n3, t) => isCard(t) ? n3 : t.kind === "income" ? n3 + t.value : n3 - t.value, 0)
  };

  // js/assist.js
  var sum = (l) => l.reduce((n3, t) => n3 + t.value, 0);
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
  var plural = (n3, one2, many) => n3 === 1 ? `1 ${one2}` : `${n3} ${many}`;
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
    match(desc, kind, categories2) {
      const folded = Text.fold(desc), padded = ` ${folded} `, words = folded.split(" ");
      const found = [];
      for (const s of this.sections) {
        if (s.kind !== kind) continue;
        let cat = null;
        for (const n3 of s.names) {
          cat = categories2.find((c) => Text.same(c, n3)) ?? null;
          if (cat) break;
        }
        if (!cat) continue;
        const hits = s.terms.filter((t) => padded.includes(` ${t} `) || t.length >= 5 && !t.includes(" ") && words.some((w) => w.startsWith(t) && w.length - t.length <= 2));
        if (hits.length) found.push({ category: cat, terms: hits, section: s });
      }
      if (!found.length) return null;
      const weight = (m3) => m3.terms.reduce((n3, t) => n3 + t.split(" ").length, 0);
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
          const n3 = m3.get(c);
          if (n3 >= MIN_WORD_DOCS) words.push([w, n3]);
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
    const [cat, [n3]] = [...m3].sort((a, b) => b[1][0] - a[1][0] || b[1][1] - a[1][1])[0];
    const share = n3 / total;
    if (share < 0.6) return null;
    return {
      category: cat,
      source: "SAME_DESCRIPTION",
      confidence: share,
      why: `Você já lançou esta descrição ${n3 === 1 ? "1 vez" : `${n3} vezes`} como ${cat}` + (total > n3 ? ` (e ${total - n3} vez(es) em outra categoria).` : ".")
    };
  };
  learned_fn = function(toks) {
    if (this.docs < MIN_DOCS || this.catDocs.size < 2) return null;
    const known = [...new Set(toks)].filter((w) => this.wordDocs.has(w));
    if (!known.length) return null;
    const vocab = this.wordDocs.size, k = this.catDocs.size;
    const scores = /* @__PURE__ */ new Map();
    for (const [c, n3] of this.catDocs) {
      let sc = Math.log((n3 + 1) / (this.docs + k));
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
      const total = subs.reduce((n3, m3) => n3 + m3.last.value, 0);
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
      const month2 = list2.filter((t) => ymOf(t.date) === ym);
      const committed = sum(month2.filter((t) => isFixed(t) || !t.paid));
      const vars = month2.filter((t) => !isFixed(t) && t.paid && dom(t.date) <= day);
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
      const month2 = expenses(s).filter((t) => t.paid && ymOf(t.date) === ym && t.date <= today2);
      const small = month2.filter((t) => t.value > 0 && t.value <= SMALL_VALUE);
      if (small.length < SMALL_MIN_COUNT) return null;
      const total = sum(small), all = sum(month2);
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
      const n3 = Math.min(366, Math.max(1, +m3[1]));
      used.add(m3[1]);
      return per(addDays(today2, 1 - n3), today2, `últimos ${n3} dias`);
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
            const n3 = normalize(JSON.parse(text), OWN);
            return { status: "ok", state: n3.state, dropped: n3.droppedTotal };
          }
          this.key = key || await __privateMethod(this, _Store_instances, ensureKey_fn).call(this);
          const plain2 = readPlain() ?? legacy;
          if (plain2) {
            const n3 = normalize(plain2.raw, OWN);
            await this.save(n3.state);
            await __privateMethod(this, _Store_instances, verify_fn).call(this);
            __privateMethod(this, _Store_instances, cleanupPlain_fn).call(this, true);
            return { status: "ok", state: n3.state, dropped: n3.droppedTotal, migrated: plain2.from, legacyPin: plain2.pin };
          }
          return { status: "new", state: newState() };
        } catch (e) {
          return __privateMethod(this, _Store_instances, problem_fn).call(this, "Não foi possível ler o armazenamento do navegador: " + (e?.message || e));
        }
      }
      this.mode = ls() ? "plain" : "none";
      const plain = readPlain() ?? legacy;
      if (plain) {
        const n3 = normalize(plain.raw, OWN);
        return { status: "ok", state: n3.state, dropped: n3.droppedTotal, migrated: plain.from === LS_PLAIN ? null : plain.from, legacyPin: plain.pin };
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
      const n3 = normalize(JSON.parse(text), OWN);
      this.key = key;
      this.rev = box.rev;
      this.savedAt = box.savedAt || 0;
      return n3.state;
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
    /** o que avisar, com quanta antecedência e em que dias (NotifyRules.options); null = o padrão */
    notify: null,
    /** cartões em que a última antecipação de parcelas foi paga na hora com o saldo da conta: { [cardId]: true } */
    payNowCards: {},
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
      const [, it, salt, hash2] = stored.split("$");
      const n3 = parseInt(it, 10);
      if (!(n3 >= 1e3 && n3 <= 1e7)) return { ok: false, upgrade: false };
      return { ok: sameBytes(await pbkdf2(pin, b64d(salt), n3), b64d(hash2)), upgrade: n3 < PIN_ITERATIONS };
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
    "transfer": '<path d="M224,48V152a16,16,0,0,1-16,16H99.31l10.35,10.34a8,8,0,0,1-11.32,11.32l-24-24a8,8,0,0,1,0-11.32l24-24a8,8,0,0,1,11.32,11.32L99.31,152H208V48H96v8a8,8,0,0,1-16,0V48A16,16,0,0,1,96,32H208A16,16,0,0,1,224,48ZM168,192a8,8,0,0,0-8,8v8H48V104H156.69l-10.35,10.34a8,8,0,0,0,11.32,11.32l24-24a8,8,0,0,0,0-11.32l-24-24a8,8,0,0,0-11.32,11.32L156.69,88H48a16,16,0,0,0-16,16V208a16,16,0,0,0,16,16H160a16,16,0,0,0,16-16v-8A8,8,0,0,0,168,192Z"/>',
    "barcode": '<path d="M232,48V88a8,8,0,0,1-16,0V56H184a8,8,0,0,1,0-16h40A8,8,0,0,1,232,48ZM72,200H40V168a8,8,0,0,0-16,0v40a8,8,0,0,0,8,8H72a8,8,0,0,0,0-16Zm152-40a8,8,0,0,0-8,8v32H184a8,8,0,0,0,0,16h40a8,8,0,0,0,8-8V168A8,8,0,0,0,224,160ZM32,96a8,8,0,0,0,8-8V56H72a8,8,0,0,0,0-16H32a8,8,0,0,0-8,8V88A8,8,0,0,0,32,96ZM80,80a8,8,0,0,0-8,8v80a8,8,0,0,0,16,0V88A8,8,0,0,0,80,80Zm104,88V88a8,8,0,0,0-16,0v80a8,8,0,0,0,16,0ZM144,80a8,8,0,0,0-8,8v80a8,8,0,0,0,16,0V88A8,8,0,0,0,144,80Zm-32,0a8,8,0,0,0-8,8v80a8,8,0,0,0,16,0V88A8,8,0,0,0,112,80Z"/>'
  };
  var FILL = {
    "account-balance": '<path d="M248,208a8,8,0,0,1-8,8H16a8,8,0,0,1,0-16H240A8,8,0,0,1,248,208ZM16.3,98.18a8,8,0,0,1,3.51-9l104-64a8,8,0,0,1,8.38,0l104,64A8,8,0,0,1,232,104H208v64h16a8,8,0,0,1,0,16H32a8,8,0,0,1,0-16H48V104H24A8,8,0,0,1,16.3,98.18ZM144,160a8,8,0,0,0,16,0V112a8,8,0,0,0-16,0Zm-48,0a8,8,0,0,0,16,0V112a8,8,0,0,0-16,0Z"/>',
    "account-balance-wallet": '<path d="M216,64H56a8,8,0,0,1,0-16H192a8,8,0,0,0,0-16H56A24,24,0,0,0,32,56V184a24,24,0,0,0,24,24H216a16,16,0,0,0,16-16V80A16,16,0,0,0,216,64Zm-36,80a12,12,0,1,1,12-12A12,12,0,0,1,180,144Z"/>',
    "add": '<path d="M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM184,136H136v48a8,8,0,0,1-16,0V136H72a8,8,0,0,1,0-16h48V72a8,8,0,0,1,16,0v48h48a8,8,0,0,1,0,16Z"/>',
    "arrow-back": '<path d="M224,128a8,8,0,0,1-8,8H120v64a8,8,0,0,1-13.66,5.66l-72-72a8,8,0,0,1,0-11.32l72-72A8,8,0,0,1,120,56v64h96A8,8,0,0,1,224,128Z"/>',
    "arrow-downward": '<path d="M205.66,149.66l-72,72a8,8,0,0,1-11.32,0l-72-72A8,8,0,0,1,56,136h64V40a8,8,0,0,1,16,0v96h64a8,8,0,0,1,5.66,13.66Z"/>',
    "arrow-upward": '<path d="M207.39,115.06A8,8,0,0,1,200,120H136v96a8,8,0,0,1-16,0V120H56a8,8,0,0,1-5.66-13.66l72-72a8,8,0,0,1,11.32,0l72,72A8,8,0,0,1,207.39,115.06Z"/>',
    "attach-money": '<path d="M184,89.57V84c0-25.08-37.83-44-88-44S8,58.92,8,84v40c0,20.89,26.25,37.49,64,42.46V172c0,25.08,37.83,44,88,44s88-18.92,88-44V132C248,111.3,222.58,94.68,184,89.57ZM56,146.87C36.41,141.4,24,132.39,24,124V109.93c8.16,5.78,19.09,10.44,32,13.57Zm80-23.37c12.91-3.13,23.84-7.79,32-13.57V124c0,8.39-12.41,17.4-32,22.87Zm-16,71.37C100.41,189.4,88,180.39,88,172v-4.17c2.63.1,5.29.17,8,.17,3.88,0,7.67-.13,11.39-.35A121.92,121.92,0,0,0,120,171.41Zm0-44.62A163,163,0,0,1,96,152a163,163,0,0,1-24-1.75V126.46A183.74,183.74,0,0,0,96,128a183.74,183.74,0,0,0,24-1.54Zm64,48a165.45,165.45,0,0,1-48,0V174.4a179.48,179.48,0,0,0,24,1.6,183.74,183.74,0,0,0,24-1.54ZM232,172c0,8.39-12.41,17.4-32,22.87V171.5c12.91-3.13,23.84-7.79,32-13.57Z"/>',
    "auto-awesome": '<path d="M208,144a15.78,15.78,0,0,1-10.42,14.94L146,178l-19,51.62a15.92,15.92,0,0,1-29.88,0L78,178l-51.62-19a15.92,15.92,0,0,1,0-29.88L78,110l19-51.62a15.92,15.92,0,0,1,29.88,0L146,110l51.62,19A15.78,15.78,0,0,1,208,144ZM152,48h16V64a8,8,0,0,0,16,0V48h16a8,8,0,0,0,0-16H184V16a8,8,0,0,0-16,0V32H152a8,8,0,0,0,0,16Zm88,32h-8V72a8,8,0,0,0-16,0v8h-8a8,8,0,0,0,0,16h8v8a8,8,0,0,0,16,0V96h8a8,8,0,0,0,0-16Z"/>',
    "backspace": '<path d="M216,40H68.53a16.12,16.12,0,0,0-13.72,7.77L9.14,123.88a8,8,0,0,0,0,8.24l45.67,76.11h0A16.11,16.11,0,0,0,68.53,216H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40ZM165.66,146.34a8,8,0,0,1-11.32,11.32L136,139.31l-18.35,18.35a8,8,0,0,1-11.31-11.32L124.69,128l-18.35-18.34a8,8,0,1,1,11.31-11.32L136,116.69l18.34-18.35a8,8,0,0,1,11.32,11.32L147.31,128Z"/>',
    "bar-chart": '<path d="M232,208a8,8,0,0,1-8,8H32a8,8,0,0,1,0-16h8V136a8,8,0,0,1,8-8H72a8,8,0,0,1,8,8v64H96V88a8,8,0,0,1,8-8h32a8,8,0,0,1,8,8V200h16V40a8,8,0,0,1,8-8h40a8,8,0,0,1,8,8V200h8A8,8,0,0,1,232,208Z"/>',
    "calendar-month": '<path d="M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM84,184a12,12,0,1,1,12-12A12,12,0,0,1,84,184Zm44,0a12,12,0,1,1,12-12A12,12,0,0,1,128,184Zm0-40a12,12,0,1,1,12-12A12,12,0,0,1,128,144Zm44,40a12,12,0,1,1,12-12A12,12,0,0,1,172,184Zm0-40a12,12,0,1,1,12-12A12,12,0,0,1,172,144Zm36-64H48V48H72v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24Z"/>',
    "category": '<path d="M120,56v48a16,16,0,0,1-16,16H56a16,16,0,0,1-16-16V56A16,16,0,0,1,56,40h48A16,16,0,0,1,120,56Zm80-16H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,200,40Zm-96,96H56a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,104,136Zm96,0H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,200,136Z"/>',
    "check": '<path d="M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40ZM205.66,85.66l-96,96a8,8,0,0,1-11.32,0l-40-40a8,8,0,0,1,11.32-11.32L104,164.69l90.34-90.35a8,8,0,0,1,11.32,11.32Z"/>',
    "checkroom": '<path d="M247.59,61.22,195.83,33A8,8,0,0,0,192,32H160a8,8,0,0,0-8,8,24,24,0,0,1-48,0,8,8,0,0,0-8-8H64a8,8,0,0,0-3.84,1L8.41,61.22A15.76,15.76,0,0,0,1.82,82.48l19.27,36.81A16.37,16.37,0,0,0,35.67,128H56v80a16,16,0,0,0,16,16H184a16,16,0,0,0,16-16V128h20.34a16.37,16.37,0,0,0,14.58-8.71l19.27-36.81A15.76,15.76,0,0,0,247.59,61.22ZM35.67,112a.62.62,0,0,1-.41-.13L16.09,75.26,56,53.48V112Zm185.07-.14a.55.55,0,0,1-.41.14H200V53.48l39.92,21.78Z"/>',
    "chevron-left": '<path d="M168,48V208a8,8,0,0,1-13.66,5.66l-80-80a8,8,0,0,1,0-11.32l80-80A8,8,0,0,1,168,48Z"/>',
    "view-list": '<path d="M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM68,188a12,12,0,1,1,12-12A12,12,0,0,1,68,188Zm0-48a12,12,0,1,1,12-12A12,12,0,0,1,68,140Zm0-48A12,12,0,1,1,80,80,12,12,0,0,1,68,92Zm124,92H104a8,8,0,0,1,0-16h88a8,8,0,0,1,0,16Zm0-48H104a8,8,0,0,1,0-16h88a8,8,0,0,1,0,16Zm0-48H104a8,8,0,0,1,0-16h88a8,8,0,0,1,0,16Z"/>',
    "chevron-right": '<path d="M181.66,133.66l-80,80A8,8,0,0,1,88,208V48a8,8,0,0,1,13.66-5.66l80,80A8,8,0,0,1,181.66,133.66Z"/>',
    "close": '<path d="M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM181.66,170.34a8,8,0,0,1-11.32,11.32L128,139.31,85.66,181.66a8,8,0,0,1-11.32-11.32L116.69,128,74.34,85.66A8,8,0,0,1,85.66,74.34L128,116.69l42.34-42.35a8,8,0,0,1,11.32,11.32L139.31,128Z"/>',
    "code": '<path d="M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40ZM92.8,145.6a8,8,0,1,1-9.6,12.8l-32-24a8,8,0,0,1,0-12.8l32-24a8,8,0,0,1,9.6,12.8L69.33,128Zm58.89-71.4-32,112a8,8,0,1,1-15.38-4.4l32-112a8,8,0,0,1,15.38,4.4Zm53.11,60.2-32,24a8,8,0,0,1-9.6-12.8L186.67,128,163.2,110.4a8,8,0,1,1,9.6-12.8l32,24a8,8,0,0,1,0,12.8Z"/>',
    "computer": '<path d="M208,40H48A24,24,0,0,0,24,64V176a24,24,0,0,0,24,24h72v16H96a8,8,0,0,0,0,16h64a8,8,0,0,0,0-16H136V200h72a24,24,0,0,0,24-24V64A24,24,0,0,0,208,40Zm0,144H48a8,8,0,0,1-8-8V160H216v16A8,8,0,0,1,208,184Z"/>',
    "credit-card": '<path d="M224,48H32A16,16,0,0,0,16,64V192a16,16,0,0,0,16,16H224a16,16,0,0,0,16-16V64A16,16,0,0,0,224,48ZM136,176H120a8,8,0,0,1,0-16h16a8,8,0,0,1,0,16Zm64,0H168a8,8,0,0,1,0-16h32a8,8,0,0,1,0,16ZM32,88V64H224V88Z"/>',
    "dark-mode": '<path d="M235.54,150.21a104.84,104.84,0,0,1-37,52.91A104,104,0,0,1,32,120,103.09,103.09,0,0,1,52.88,57.48a104.84,104.84,0,0,1,52.91-37,8,8,0,0,1,10,10,88.08,88.08,0,0,0,109.8,109.8,8,8,0,0,1,10,10Z"/>',
    "database": '<path d="M128,24C74.17,24,32,48.6,32,80v96c0,31.4,42.17,56,96,56s96-24.6,96-56V80C224,48.6,181.83,24,128,24Zm80,104c0,9.62-7.88,19.43-21.61,26.92C170.93,163.35,150.19,168,128,168s-42.93-4.65-58.39-13.08C55.88,147.43,48,137.62,48,128V111.36c17.06,15,46.23,24.64,80,24.64s62.94-9.68,80-24.64Zm-21.61,74.92C170.93,211.35,150.19,216,128,216s-42.93-4.65-58.39-13.08C55.88,195.43,48,185.62,48,176V159.36c17.06,15,46.23,24.64,80,24.64s62.94-9.68,80-24.64V176C208,185.62,200.12,195.43,186.39,202.92Z"/>',
    "delete": '<path d="M216,48H176V40a24,24,0,0,0-24-24H104A24,24,0,0,0,80,40v8H40a8,8,0,0,0,0,16h8V208a16,16,0,0,0,16,16H192a16,16,0,0,0,16-16V64h8a8,8,0,0,0,0-16ZM112,168a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Zm48,0a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Zm0-120H96V40a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8Z"/>',
    "directions-car": '<path d="M240,104H229.2L201.42,41.5A16,16,0,0,0,186.8,32H69.2a16,16,0,0,0-14.62,9.5L26.8,104H16a8,8,0,0,0,0,16h8v80a16,16,0,0,0,16,16H64a16,16,0,0,0,16-16v-8h96v8a16,16,0,0,0,16,16h24a16,16,0,0,0,16-16V120h8a8,8,0,0,0,0-16ZM80,152H56a8,8,0,0,1,0-16H80a8,8,0,0,1,0,16Zm120,0H176a8,8,0,0,1,0-16h24a8,8,0,0,1,0,16ZM44.31,104,69.2,48H186.8l24.89,56Z"/>',
    "donut-large": '<path d="M120,161.94v65.34a4,4,0,0,1-4.46,4,104.28,104.28,0,0,1-84-64.5,4,4,0,0,1,2.69-5.34L97.32,144.5a4,4,0,0,1,4.35,1.66,32.25,32.25,0,0,0,15.59,12A4,4,0,0,1,120,161.94ZM128.06,24A8,8,0,0,0,120,32V88a7.94,7.94,0,0,0,7.87,8,32,32,0,0,1,10.86,62.15,4,4,0,0,0-2.73,3.79v65.34a4,4,0,0,0,4.45,4A104,104,0,0,0,128.06,24Zm-32,101.49a32,32,0,0,1,4.15-13.42l0-.07a8,8,0,0,0-.57-8.87A8.36,8.36,0,0,0,97.18,101L48.85,73.06A8,8,0,0,0,37.92,76,104.12,104.12,0,0,0,25,142.68,4,4,0,0,0,30,146L93.22,129A3.94,3.94,0,0,0,96.1,125.49Z"/>',
    "download": '<path d="M224,144v64a8,8,0,0,1-8,8H40a8,8,0,0,1-8-8V144a8,8,0,0,1,16,0v56H208V144a8,8,0,0,1,16,0Zm-101.66,5.66a8,8,0,0,0,11.32,0l40-40A8,8,0,0,0,168,96H136V32a8,8,0,0,0-16,0V96H88a8,8,0,0,0-5.66,13.66Z"/>',
    "edit": '<path d="M227.31,73.37,182.63,28.68a16,16,0,0,0-22.63,0L36.69,152A15.86,15.86,0,0,0,32,163.31V208a16,16,0,0,0,16,16H92.69A15.86,15.86,0,0,0,104,219.31L227.31,96a16,16,0,0,0,0-22.63ZM192,108.68,147.31,64l24-24L216,84.68Z"/>',
    "expand-more": '<path d="M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,48,88H208a8,8,0,0,1,5.66,13.66Z"/>',
    "favorite": '<path d="M240,102c0,70-103.79,126.66-108.21,129a8,8,0,0,1-7.58,0C119.79,228.66,16,172,16,102A62.07,62.07,0,0,1,78,40c20.65,0,38.73,8.88,50,23.89C139.27,48.88,157.35,40,178,40A62.07,62.07,0,0,1,240,102Z"/>',
    "hand-heart": '<path d="M230.33,141.06a24.34,24.34,0,0,0-18.61-4.77C230.5,117.33,240,98.48,240,80c0-26.47-21.29-48-47.46-48A47.58,47.58,0,0,0,156,48.75,47.58,47.58,0,0,0,119.46,32C93.29,32,72,53.53,72,80c0,11,3.24,21.69,10.06,33a31.87,31.87,0,0,0-14.75,8.4L44.69,144H16A16,16,0,0,0,0,160v40a16,16,0,0,0,16,16H120a7.93,7.93,0,0,0,1.94-.24l64-16a6.94,6.94,0,0,0,1.19-.4L226,182.82l.44-.2a24.6,24.6,0,0,0,3.93-41.56Zm-10.9,27.15-38,16.18L119,200H56V155.31l22.63-22.62A15.86,15.86,0,0,1,89.94,128H140a12,12,0,0,1,0,24H112a8,8,0,0,0,0,16h32a8.32,8.32,0,0,0,1.79-.2l67-15.41.31-.08a8.6,8.6,0,0,1,6.3,15.9Z"/>',
    "fingerprint": '<path d="M126.41,24C70.72,24.85,25.21,70.07,24,125.75a103.48,103.48,0,0,0,13.51,53.5,4,4,0,0,0,7.1-.29A119.29,119.29,0,0,0,56,128,71.93,71.93,0,0,1,73.74,80.67a8.22,8.22,0,0,1,10.8-1.59A8,8,0,0,1,86,91a55.92,55.92,0,0,0-14,37,135.12,135.12,0,0,1-18.44,68.31,4,4,0,0,0,.61,4.85A104.33,104.33,0,0,0,67,212.21,4,4,0,0,0,72.82,211,159.58,159.58,0,0,0,84,189a8,8,0,1,1,14.8,6.1,176.9,176.9,0,0,1-11.85,23.54,4,4,0,0,0,1.89,5.74,103.46,103.46,0,0,0,25,6.7,4,4,0,0,0,4.07-2,206.86,206.86,0,0,0,25.57-85.61,8,8,0,1,1,15.95,1.16,222.83,222.83,0,0,1-21.58,80.75,4,4,0,0,0,4.08,5.74,103.72,103.72,0,0,0,20.6-4.95,4,4,0,0,0,2.35-2.23A247.29,247.29,0,0,0,184,129.76c.22-30.64-23.4-56.67-54-57.73a56.72,56.72,0,0,0-16,1.73,8,8,0,0,1-9.84-6.21,8.23,8.23,0,0,1,6.29-9.39A72.05,72.05,0,0,1,200,128a264.82,264.82,0,0,1-10.66,74.63,4,4,0,0,0,6.47,4.15A104,104,0,0,0,126.41,24ZM128,96a32.05,32.05,0,0,1,23.85,10.67,8,8,0,0,1-1.24,11.79,8.26,8.26,0,0,1-10.88-1.34,16,16,0,0,0-16.78-4.3,16.39,16.39,0,0,0-11,15.67,176.89,176.89,0,0,1-3.19,33A8,8,0,0,1,101,168a7.69,7.69,0,0,1-1.5-.14,8.3,8.3,0,0,1-6.31-9.66A161.12,161.12,0,0,0,96,128,32,32,0,0,1,128,96Z"/>',
    "fitness-center": '<path d="M200,64V192a16,16,0,0,1-16,16H168a16,16,0,0,1-16-16V136H104v56a16,16,0,0,1-16,16H72a16,16,0,0,1-16-16V64A16,16,0,0,1,72,48H88a16,16,0,0,1,16,16v56h48V64a16,16,0,0,1,16-16h16A16,16,0,0,1,200,64ZM36,72H32A16,16,0,0,0,16,88v32H8.27A8.18,8.18,0,0,0,0,127.47,8,8,0,0,0,8,136h8v32a16,16,0,0,0,16,16h4a4,4,0,0,0,4-4V76A4,4,0,0,0,36,72Zm220,55.47a8.18,8.18,0,0,0-8.25-7.47H240V88a16,16,0,0,0-16-16h-4a4,4,0,0,0-4,4V180a4,4,0,0,0,4,4h4a16,16,0,0,0,16-16V136h8A8,8,0,0,0,256,127.47Z"/>',
    "flag": '<path d="M232,56V176a8,8,0,0,1-2.76,6c-15.28,13.23-29.89,18-43.82,18-18.91,0-36.57-8.74-53-16.85C105.87,170,82.79,158.61,56,179.77V224a8,8,0,0,1-16,0V56a8,8,0,0,1,2.77-6h0c36-31.18,68.31-15.21,96.79-1.12C167,62.46,190.79,74.2,218.76,50A8,8,0,0,1,232,56Z"/>',
    "help": '<path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,168a12,12,0,1,1,12-12A12,12,0,0,1,128,192Zm8-48.72V144a8,8,0,0,1-16,0v-8a8,8,0,0,1,8-8c13.23,0,24-9,24-20s-10.77-20-24-20-24,9-24,20v4a8,8,0,0,1-16,0v-4c0-19.85,17.94-36,40-36s40,16.15,40,36C168,125.38,154.24,139.93,136,143.28Z"/>',
    "history": '<path d="M224,128A96,96,0,0,1,62.11,197.82a8,8,0,1,1,11-11.64A80,80,0,1,0,71.43,71.43C67.9,75,64.58,78.51,61.35,82L77.66,98.34A8,8,0,0,1,72,112H32a8,8,0,0,1-8-8V64a8,8,0,0,1,13.66-5.66L50,70.7c3.22-3.49,6.54-7,10.06-10.55A96,96,0,0,1,224,128ZM128,72a8,8,0,0,0-8,8v48a8,8,0,0,0,3.88,6.86l40,24a8,8,0,1,0,8.24-13.72L136,123.47V80A8,8,0,0,0,128,72Z"/>',
    "home": '<path d="M224,120v96a8,8,0,0,1-8,8H160a8,8,0,0,1-8-8V164a4,4,0,0,0-4-4H108a4,4,0,0,0-4,4v52a8,8,0,0,1-8,8H40a8,8,0,0,1-8-8V120a16,16,0,0,1,4.69-11.31l80-80a16,16,0,0,1,22.62,0l80,80A16,16,0,0,1,224,120Z"/>',
    "info": '<path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm-4,48a12,12,0,1,1-12,12A12,12,0,0,1,124,72Zm12,112a16,16,0,0,1-16-16V128a8,8,0,0,1,0-16,16,16,0,0,1,16,16v40a8,8,0,0,1,0,16Z"/>',
    "key": '<path d="M216.57,39.43A80,80,0,0,0,83.91,120.78L28.69,176A15.86,15.86,0,0,0,24,187.31V216a16,16,0,0,0,16,16H72a8,8,0,0,0,8-8V208H96a8,8,0,0,0,8-8V184h16a8,8,0,0,0,5.66-2.34l9.56-9.57A79.73,79.73,0,0,0,160,176h.1A80,80,0,0,0,216.57,39.43ZM180,92a16,16,0,1,1,16-16A16,16,0,0,1,180,92Z"/>',
    "keyboard": '<path d="M224,48H32A16,16,0,0,0,16,64V192a16,16,0,0,0,16,16H224a16,16,0,0,0,16-16V64A16,16,0,0,0,224,48ZM64,168H48a8,8,0,0,1,0-16H64a8,8,0,0,1,0,16Zm96,0H96a8,8,0,0,1,0-16h64a8,8,0,0,1,0,16Zm48,0H192a8,8,0,0,1,0-16h16a8,8,0,0,1,0,16Zm0-32H48a8,8,0,0,1,0-16H208a8,8,0,0,1,0,16Zm0-32H48a8,8,0,0,1,0-16H208a8,8,0,0,1,0,16Z"/>',
    "light-mode": '<path d="M120,40V16a8,8,0,0,1,16,0V40a8,8,0,0,1-16,0Zm8,24a64,64,0,1,0,64,64A64.07,64.07,0,0,0,128,64ZM58.34,69.66A8,8,0,0,0,69.66,58.34l-16-16A8,8,0,0,0,42.34,53.66Zm0,116.68-16,16a8,8,0,0,0,11.32,11.32l16-16a8,8,0,0,0-11.32-11.32ZM192,72a8,8,0,0,0,5.66-2.34l16-16a8,8,0,0,0-11.32-11.32l-16,16A8,8,0,0,0,192,72Zm5.66,114.34a8,8,0,0,0-11.32,11.32l16,16a8,8,0,0,0,11.32-11.32ZM48,128a8,8,0,0,0-8-8H16a8,8,0,0,0,0,16H40A8,8,0,0,0,48,128Zm80,80a8,8,0,0,0-8,8v24a8,8,0,0,0,16,0V216A8,8,0,0,0,128,208Zm112-88H216a8,8,0,0,0,0,16h24a8,8,0,0,0,0-16Z"/>',
    "local-gas-station": '<path d="M241,69.66,221.66,50.34a8,8,0,0,0-11.32,11.32L229.66,81A8,8,0,0,1,232,86.63V168a8,8,0,0,1-16,0V128a24,24,0,0,0-24-24H176V56a24,24,0,0,0-24-24H72A24,24,0,0,0,48,56V208H32a8,8,0,0,0,0,16H192a8,8,0,0,0,0-16H176V120h16a8,8,0,0,1,8,8v40a24,24,0,0,0,48,0V86.63A23.85,23.85,0,0,0,241,69.66ZM144,120H80a8,8,0,0,1,0-16h64a8,8,0,0,1,0,16Z"/>',
    "lock": '<path d="M208,80H176V56a48,48,0,0,0-96,0V80H48A16,16,0,0,0,32,96V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V96A16,16,0,0,0,208,80ZM96,56a32,32,0,0,1,64,0V80H96Z"/>',
    "lock-open": '<path d="M224,96V208a16,16,0,0,1-16,16H48a16,16,0,0,1-16-16V96A16,16,0,0,1,48,80H80V56A48.05,48.05,0,0,1,128,8c23.2,0,43.32,16.15,47.84,38.41a8,8,0,0,1-15.68,3.18C157.2,35,143.37,24,128,24A32,32,0,0,0,96,56V80H208A16,16,0,0,1,224,96Z"/>',
    "menu": '<path d="M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM192,184H64a8,8,0,0,1,0-16H192a8,8,0,0,1,0,16Zm0-48H64a8,8,0,0,1,0-16H192a8,8,0,0,1,0,16Zm0-48H64a8,8,0,0,1,0-16H192a8,8,0,0,1,0,16Z"/>',
    "more-horiz": '<path d="M224,80H32A16,16,0,0,0,16,96v64a16,16,0,0,0,16,16H224a16,16,0,0,0,16-16V96A16,16,0,0,0,224,80ZM60,140a12,12,0,1,1,12-12A12,12,0,0,1,60,140Zm68,0a12,12,0,1,1,12-12A12,12,0,0,1,128,140Zm68,0a12,12,0,1,1,12-12A12,12,0,0,1,196,140Z"/>',
    "notifications": '<path d="M221.8,175.94C216.25,166.38,208,139.33,208,104a80,80,0,1,0-160,0c0,35.34-8.26,62.38-13.81,71.94A16,16,0,0,0,48,200H88.81a40,40,0,0,0,78.38,0H208a16,16,0,0,0,13.8-24.06ZM128,216a24,24,0,0,1-22.62-16h45.24A24,24,0,0,1,128,216Z"/>',
    "open-in-new": '<path d="M192,136v72a16,16,0,0,1-16,16H48a16,16,0,0,1-16-16V80A16,16,0,0,1,48,64h72a8,8,0,0,1,0,16H48V208H176V136a8,8,0,0,1,16,0Zm32-96a8,8,0,0,0-8-8H152a8,8,0,0,0-5.66,13.66L172.69,72l-42.35,42.34a8,8,0,0,0,11.32,11.32L184,83.31l26.34,26.35A8,8,0,0,0,224,104Z"/>',
    "palette": '<path d="M200.77,53.89A103.27,103.27,0,0,0,128,24h-1.07A104,104,0,0,0,24,128c0,43,26.58,79.06,69.36,94.17A32,32,0,0,0,136,192a16,16,0,0,1,16-16h46.21a31.81,31.81,0,0,0,31.2-24.88,104.43,104.43,0,0,0,2.59-24A103.28,103.28,0,0,0,200.77,53.89ZM84,168a12,12,0,1,1,12-12A12,12,0,0,1,84,168Zm0-56a12,12,0,1,1,12-12A12,12,0,0,1,84,112Zm44-24a12,12,0,1,1,12-12A12,12,0,0,1,128,88Zm44,24a12,12,0,1,1,12-12A12,12,0,0,1,172,112Z"/>',
    "payments": '<path d="M168,128a40,40,0,1,1-40-40A40,40,0,0,1,168,128Zm80-64V192a8,8,0,0,1-8,8H16a8,8,0,0,1-8-8V64a8,8,0,0,1,8-8H240A8,8,0,0,1,248,64Zm-16,46.35A56.78,56.78,0,0,1,193.65,72H62.35A56.78,56.78,0,0,1,24,110.35v35.3A56.78,56.78,0,0,1,62.35,184h131.3A56.78,56.78,0,0,1,232,145.65Z"/>',
    "pets": '<path d="M240,108a28,28,0,1,1-28-28A28,28,0,0,1,240,108ZM72,108a28,28,0,1,0-28,28A28,28,0,0,0,72,108ZM92,88A28,28,0,1,0,64,60,28,28,0,0,0,92,88Zm72,0a28,28,0,1,0-28-28A28,28,0,0,0,164,88Zm23.12,60.86a35.3,35.3,0,0,1-16.87-21.14,44,44,0,0,0-84.5,0A35.25,35.25,0,0,1,69,148.82,40,40,0,0,0,88,224a39.48,39.48,0,0,0,15.52-3.13,64.09,64.09,0,0,1,48.87,0,40,40,0,0,0,34.73-72Z"/>',
    "picture-as-pdf": '<path d="M44,120H212a4,4,0,0,0,4-4V88a8,8,0,0,0-2.34-5.66l-56-56A8,8,0,0,0,152,24H56A16,16,0,0,0,40,40v76A4,4,0,0,0,44,120ZM152,44l44,44H152Zm72,108.53a8.18,8.18,0,0,1-8.25,7.47H192v16h15.73a8.17,8.17,0,0,1,8.25,7.47,8,8,0,0,1-8,8.53H192v15.73a8.17,8.17,0,0,1-7.47,8.25,8,8,0,0,1-8.53-8V152a8,8,0,0,1,8-8h32A8,8,0,0,1,224,152.53ZM64,144H48a8,8,0,0,0-8,8v55.73A8.17,8.17,0,0,0,47.47,216,8,8,0,0,0,56,208v-8h7.4c15.24,0,28.14-11.92,28.59-27.15A28,28,0,0,0,64,144Zm-.35,40H56V160h8a12,12,0,0,1,12,13.16A12.25,12.25,0,0,1,63.65,184ZM128,144H112a8,8,0,0,0-8,8v56a8,8,0,0,0,8,8h15.32c19.66,0,36.21-15.48,36.67-35.13A36,36,0,0,0,128,144Zm-.49,56H120V160h8a20,20,0,0,1,20,20.77C147.58,191.59,138.34,200,127.51,200Z"/>',
    "pie-chart": '<path d="M100,116.43a8,8,0,0,0,4-6.93v-72A8,8,0,0,0,93.34,30,104.06,104.06,0,0,0,25.73,147a8,8,0,0,0,4.52,5.81,7.86,7.86,0,0,0,3.35.74,8,8,0,0,0,4-1.07ZM88,49.62v55.26L40.12,132.51C40,131,40,129.48,40,128A88.12,88.12,0,0,1,88,49.62ZM232,128A104,104,0,0,1,38.32,180.7a8,8,0,0,1,2.87-11L120,123.83V32a8,8,0,0,1,8-8,104.05,104.05,0,0,1,89.74,51.48c.11.16.21.32.31.49s.2.37.29.55A103.34,103.34,0,0,1,232,128Z"/>',
    "receipt-long": '<path d="M216,40H40A16,16,0,0,0,24,56V208a8,8,0,0,0,11.58,7.15L64,200.94l28.42,14.21a8,8,0,0,0,7.16,0L128,200.94l28.42,14.21a8,8,0,0,0,7.16,0L192,200.94l28.42,14.21A8,8,0,0,0,232,208V56A16,16,0,0,0,216,40ZM176,144H80a8,8,0,0,1,0-16h96a8,8,0,0,1,0,16Zm0-32H80a8,8,0,0,1,0-16h96a8,8,0,0,1,0,16Z"/>',
    "redeem": '<path d="M216,72H180.92c.39-.33.79-.65,1.17-1A29.53,29.53,0,0,0,192,49.57,32.62,32.62,0,0,0,158.44,16,29.53,29.53,0,0,0,137,25.91a54.94,54.94,0,0,0-9,14.48,54.94,54.94,0,0,0-9-14.48A29.53,29.53,0,0,0,97.56,16,32.62,32.62,0,0,0,64,49.57,29.53,29.53,0,0,0,73.91,71c.38.33.78.65,1.17,1H40A16,16,0,0,0,24,88v32a16,16,0,0,0,16,16v64a16,16,0,0,0,16,16h60a4,4,0,0,0,4-4V120H40V88h80v32h16V88h80v32H136v92a4,4,0,0,0,4,4h60a16,16,0,0,0,16-16V136a16,16,0,0,0,16-16V88A16,16,0,0,0,216,72ZM84.51,59a13.69,13.69,0,0,1-4.5-10A16.62,16.62,0,0,1,96.59,32h.49a13.69,13.69,0,0,1,10,4.5c8.39,9.48,11.35,25.2,12.39,34.92C109.71,70.39,94,67.43,84.51,59Zm87,0c-9.49,8.4-25.24,11.36-35,12.4C137.7,60.89,141,45.5,149,36.51a13.69,13.69,0,0,1,10-4.5h.49A16.62,16.62,0,0,1,176,49.08,13.69,13.69,0,0,1,171.49,59Z"/>',
    "remove": '<path d="M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM184,136H72a8,8,0,0,1,0-16H184a8,8,0,0,1,0,16Z"/>',
    "repeat": '<path d="M24,128A72.08,72.08,0,0,1,96,56h96V40a8,8,0,0,1,13.66-5.66l24,24a8,8,0,0,1,0,11.32l-24,24A8,8,0,0,1,192,88V72H96a56.06,56.06,0,0,0-56,56,8,8,0,0,1-16,0Zm200-8a8,8,0,0,0-8,8,56.06,56.06,0,0,1-56,56H64V168a8,8,0,0,0-13.66-5.66l-24,24a8,8,0,0,0,0,11.32l24,24A8,8,0,0,0,64,216V200h96a72.08,72.08,0,0,0,72-72A8,8,0,0,0,224,120Z"/>',
    "restaurant": '<path d="M216,40V224a8,8,0,0,1-16,0V176H152a8,8,0,0,1-8-8,268.75,268.75,0,0,1,7.22-56.88c9.78-40.49,28.32-67.63,53.63-78.47A8,8,0,0,1,216,40Zm-96.11-1.31a8,8,0,1,0-15.78,2.63L111.89,88H88V40a8,8,0,0,0-16,0V88H48.11l7.78-46.68a8,8,0,1,0-15.78-2.63l-8,48A8.17,8.17,0,0,0,32,88a48.07,48.07,0,0,0,40,47.32V224a8,8,0,0,0,16,0V135.32A48.07,48.07,0,0,0,128,88a8.17,8.17,0,0,0-.11-1.31Z"/>',
    "savings": '<path d="M226,88.08c-.4-1-.82-2-1.25-3a87.93,87.93,0,0,0-30.17-37H216a8,8,0,0,0,0-16H112a88.12,88.12,0,0,0-87.72,81A32,32,0,0,0,0,144a8,8,0,0,0,16,0,16,16,0,0,1,8.57-14.16A87.69,87.69,0,0,0,46,178.22l12.56,35.16A16,16,0,0,0,73.64,224H86.36a16,16,0,0,0,15.07-10.62l1.92-5.38h57.3l1.92,5.38A16,16,0,0,0,177.64,224h12.72a16,16,0,0,0,15.07-10.62L221.64,168H224a24,24,0,0,0,24-24V112A24,24,0,0,0,226,88.08ZM152,72H112a8,8,0,0,1,0-16h40a8,8,0,0,1,0,16Zm28,56a12,12,0,1,1,12-12A12,12,0,0,1,180,128Z"/>',
    "school": '<path d="M176,207.24a119,119,0,0,0,16-7.73V240a8,8,0,0,1-16,0Zm11.76-88.43-56-29.87a8,8,0,0,0-7.52,14.12L171,128l17-9.06Zm64-29.87-120-64a8,8,0,0,0-7.52,0l-120,64a8,8,0,0,0,0,14.12L32,117.87v48.42a15.91,15.91,0,0,0,4.06,10.65C49.16,191.53,78.51,216,128,216a130,130,0,0,0,48-8.76V130.67L171,128l-43,22.93L43.83,106l0,0L25,96,128,41.07,231,96l-18.78,10-.06,0L188,118.94a8,8,0,0,1,4,6.93v73.64a115.63,115.63,0,0,0,27.94-22.57A15.91,15.91,0,0,0,224,166.29V117.87l27.76-14.81a8,8,0,0,0,0-14.12Z"/>',
    "search": '<path d="M168,112a56,56,0,1,1-56-56A56,56,0,0,1,168,112Zm61.66,117.66a8,8,0,0,1-11.32,0l-50.06-50.07a88,88,0,1,1,11.32-11.31l50.06,50.06A8,8,0,0,1,229.66,229.66ZM112,184a72,72,0,1,0-72-72A72.08,72.08,0,0,0,112,184Z"/>',
    "send": '<path d="M231.4,44.34s0,.1,0,.15l-58.2,191.94a15.88,15.88,0,0,1-14,11.51q-.69.06-1.38.06a15.86,15.86,0,0,1-14.42-9.15L107,164.15a4,4,0,0,1,.77-4.58l57.92-57.92a8,8,0,0,0-11.31-11.31L96.43,148.26a4,4,0,0,1-4.58.77L17.08,112.64a16,16,0,0,1,2.49-29.8l191.94-58.2.15,0A16,16,0,0,1,231.4,44.34Z"/>',
    "settings": '<path d="M237.94,107.21a8,8,0,0,0-3.89-5.4l-29.83-17-.12-33.62a8,8,0,0,0-2.83-6.08,111.91,111.91,0,0,0-36.72-20.67,8,8,0,0,0-6.46.59L128,41.85,97.88,25a8,8,0,0,0-6.47-.6A111.92,111.92,0,0,0,54.73,45.15a8,8,0,0,0-2.83,6.07l-.15,33.65-29.83,17a8,8,0,0,0-3.89,5.4,106.47,106.47,0,0,0,0,41.56,8,8,0,0,0,3.89,5.4l29.83,17,.12,33.63a8,8,0,0,0,2.83,6.08,111.91,111.91,0,0,0,36.72,20.67,8,8,0,0,0,6.46-.59L128,214.15,158.12,231a7.91,7.91,0,0,0,3.9,1,8.09,8.09,0,0,0,2.57-.42,112.1,112.1,0,0,0,36.68-20.73,8,8,0,0,0,2.83-6.07l.15-33.65,29.83-17a8,8,0,0,0,3.89-5.4A106.47,106.47,0,0,0,237.94,107.21ZM128,168a40,40,0,1,1,40-40A40,40,0,0,1,128,168Z"/>',
    "shield": '<path d="M224,56v56c0,52.72-25.52,84.67-46.93,102.19-23.06,18.86-46,25.27-47,25.53a8,8,0,0,1-4.2,0c-1-.26-23.91-6.67-47-25.53C57.52,196.67,32,164.72,32,112V56A16,16,0,0,1,48,40H208A16,16,0,0,1,224,56Z"/>',
    "shopping-bag": '<path d="M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40Zm-88,96A48.05,48.05,0,0,1,80,88a8,8,0,0,1,16,0,32,32,0,0,0,64,0,8,8,0,0,1,16,0A48.05,48.05,0,0,1,128,136Z"/>',
    "shopping-cart": '<path d="M230.14,58.87A8,8,0,0,0,224,56H62.68L56.6,22.57A8,8,0,0,0,48.73,16H24a8,8,0,0,0,0,16h18L67.56,172.29a24,24,0,0,0,5.33,11.27,28,28,0,1,0,44.4,8.44h45.42A27.75,27.75,0,0,0,160,204a28,28,0,1,0,28-28H91.17a8,8,0,0,1-7.87-6.57L80.13,152h116a24,24,0,0,0,23.61-19.71l12.16-66.86A8,8,0,0,0,230.14,58.87ZM104,204a12,12,0,1,1-12-12A12,12,0,0,1,104,204Zm96,0a12,12,0,1,1-12-12A12,12,0,0,1,200,204Z"/>',
    "spa": '<path d="M245.83,121.63a15.53,15.53,0,0,0-9.52-7.33,73.55,73.55,0,0,0-22.17-2.22c4-19.85,1-35.55-2-44.86a16.17,16.17,0,0,0-18.8-10.88,85.53,85.53,0,0,0-28.55,12.12,94.58,94.58,0,0,0-27.11-33.25,16.05,16.05,0,0,0-19.26,0A94.58,94.58,0,0,0,91.26,68.46,85.53,85.53,0,0,0,62.71,56.34,16.14,16.14,0,0,0,43.92,67.22c-3,9.31-6,25-2.06,44.86a73.55,73.55,0,0,0-22.17,2.22,15.53,15.53,0,0,0-9.52,7.33,16,16,0,0,0-1.6,12.26c3.39,12.58,13.8,36.49,45.33,55.33S113.13,208,128.05,208s42.67,0,74-18.78c31.53-18.84,41.94-42.75,45.33-55.33A16,16,0,0,0,245.83,121.63ZM62.1,175.49C35.47,159.57,26.82,140.05,24,129.7a59.61,59.61,0,0,1,22.5-1.17,129.08,129.08,0,0,0,9.15,19.41,142.28,142.28,0,0,0,34,39.56A114.92,114.92,0,0,1,62.1,175.49ZM128,190.4c-9.33-6.94-32-28.23-32-71.23C96,76.7,118.38,55.24,128,48c9.62,7.26,32,28.72,32,71.19C160,162.17,137.33,183.46,128,190.4Zm104-60.68c-2.77,10.24-11.4,29.81-38.09,45.77a114.92,114.92,0,0,1-27.55,12,142.28,142.28,0,0,0,34-39.56,129.08,129.08,0,0,0,9.15-19.41A59.69,59.69,0,0,1,232,129.71Z"/>',
    "subscriptions": '<path d="M168,224a8,8,0,0,1-8,8H96a8,8,0,0,1,0-16h64A8,8,0,0,1,168,224ZM232,64V176a24,24,0,0,1-24,24H48a24,24,0,0,1-24-24V64A24,24,0,0,1,48,40H208A24,24,0,0,1,232,64Zm-68,56a8,8,0,0,0-3.41-6.55l-40-28A8,8,0,0,0,108,92v56a8,8,0,0,0,12.59,6.55l40-28A8,8,0,0,0,164,120Z"/>',
    "swap-horiz": '<path d="M42.34,85.66a8,8,0,0,1,0-11.32l32-32A8,8,0,0,1,88,48V72H208a8,8,0,0,1,0,16H88v24a8,8,0,0,1-13.66,5.66Zm171.32,84.68-32-32A8,8,0,0,0,168,144v24H48a8,8,0,0,0,0,16H168v24a8,8,0,0,0,13.66,5.66l32-32A8,8,0,0,0,213.66,170.34Z"/>',
    "sync": '<path d="M224,48V96a8,8,0,0,1-8,8H168a8,8,0,0,1-5.66-13.66L180.65,72a79.48,79.48,0,0,0-54.72-22.09h-.45A79.52,79.52,0,0,0,69.59,72.71,8,8,0,0,1,58.41,61.27,96,96,0,0,1,192,60.7l18.36-18.36A8,8,0,0,1,224,48ZM186.41,183.29A80,80,0,0,1,75.35,184l18.31-18.31A8,8,0,0,0,88,152H40a8,8,0,0,0-8,8v48a8,8,0,0,0,13.66,5.66L64,195.3a95.42,95.42,0,0,0,66,26.76h.53a95.36,95.36,0,0,0,67.07-27.33,8,8,0,0,0-11.18-11.44Z"/>',
    "table-view": '<path d="M224,48H32a8,8,0,0,0-8,8V192a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A8,8,0,0,0,224,48ZM40,112H80v32H40Zm56,0H216v32H96ZM40,160H80v32H40Zm176,32H96V160H216v32Z"/>',
    "theaters": '<path d="M216,104H102.09L210,75.51a8,8,0,0,0,5.68-9.84l-8.16-30a15.93,15.93,0,0,0-19.42-11.13L35.81,64.74a15.75,15.75,0,0,0-9.7,7.4,15.51,15.51,0,0,0-1.55,12L32,111.56c0,.14,0,.29,0,.44v88a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V112A8,8,0,0,0,216,104ZM192.16,40l6,22.07L164.57,71,136.44,54.72ZM77.55,70.27l28.12,16.24-59.6,15.73-6-22.08Z"/>',
    "tune": '<path d="M32,80a8,8,0,0,1,8-8H77.17a28,28,0,0,1,53.66,0H216a8,8,0,0,1,0,16H130.83a28,28,0,0,1-53.66,0H40A8,8,0,0,1,32,80Zm184,88H194.83a28,28,0,0,0-53.66,0H40a8,8,0,0,0,0,16H141.17a28,28,0,0,0,53.66,0H216a8,8,0,0,0,0-16Z"/>',
    "upload": '<path d="M224,144v64a8,8,0,0,1-8,8H40a8,8,0,0,1-8-8V144a8,8,0,0,1,16,0v56H208V144a8,8,0,0,1,16,0ZM88,80h32v64a8,8,0,0,0,16,0V80h32a8,8,0,0,0,5.66-13.66l-40-40a8,8,0,0,0-11.32,0l-40,40A8,8,0,0,0,88,80Z"/>',
    "visibility": '<path d="M247.31,124.76c-.35-.79-8.82-19.58-27.65-38.41C194.57,61.26,162.88,48,128,48S61.43,61.26,36.34,86.35C17.51,105.18,9,124,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208s66.57-13.26,91.66-38.34c18.83-18.83,27.3-37.61,27.65-38.4A8,8,0,0,0,247.31,124.76ZM128,168a40,40,0,1,1,40-40A40,40,0,0,1,128,168Z"/>',
    "visibility-off": '<path d="M96.68,57.87a4,4,0,0,1,2.08-6.6A130.13,130.13,0,0,1,128,48c34.88,0,66.57,13.26,91.66,38.35,18.83,18.83,27.3,37.62,27.65,38.41a8,8,0,0,1,0,6.5c-.35.79-8.82,19.57-27.65,38.4q-4.28,4.26-8.79,8.07a4,4,0,0,1-5.55-.36ZM213.92,210.62a8,8,0,1,1-11.84,10.76L180,197.13A127.21,127.21,0,0,1,128,208c-34.88,0-66.57-13.26-91.66-38.34C17.51,150.83,9,132.05,8.69,131.26a8,8,0,0,1,0-6.5C9,124,17.51,105.18,36.34,86.35a135,135,0,0,1,25-19.78L42.08,45.38A8,8,0,1,1,53.92,34.62Zm-65.49-48.25-52.69-58a40,40,0,0,0,52.69,58Z"/>',
    "warning": '<path d="M236.8,188.09,149.35,36.22h0a24.76,24.76,0,0,0-42.7,0L19.2,188.09a23.51,23.51,0,0,0,0,23.72A24.35,24.35,0,0,0,40.55,224h174.9a24.35,24.35,0,0,0,21.33-12.19A23.51,23.51,0,0,0,236.8,188.09ZM120,104a8,8,0,0,1,16,0v40a8,8,0,0,1-16,0Zm8,88a12,12,0,1,1,12-12A12,12,0,0,1,128,192Z"/>',
    "work": '<path d="M152,112a8,8,0,0,1-8,8H112a8,8,0,0,1,0-16h32A8,8,0,0,1,152,112Zm80-40V200a16,16,0,0,1-16,16H40a16,16,0,0,1-16-16V72A16,16,0,0,1,40,56H80V48a24,24,0,0,1,24-24h48a24,24,0,0,1,24,24v8h40A16,16,0,0,1,232,72ZM96,56h64V48a8,8,0,0,0-8-8H104a8,8,0,0,0-8,8Zm120,57.61V72H40v41.61A184,184,0,0,0,128,136,184,184,0,0,0,216,113.61Z"/>',
    "south-west": '<path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm37.66,117.66-32,32a8,8,0,0,1-11.32,0l-32-32a8,8,0,0,1,11.32-11.32L120,148.69V88a8,8,0,0,1,16,0v60.69l18.34-18.35a8,8,0,0,1,11.32,11.32Z"/>',
    "north-east": '<path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm37.66,101.66a8,8,0,0,1-11.32,0L136,107.31V168a8,8,0,0,1-16,0V107.31l-18.34,18.35a8,8,0,0,1-11.32-11.32l32-32a8,8,0,0,1,11.32,0l32,32A8,8,0,0,1,165.66,125.66Z"/>',
    "track-changes": '<path d="M221.87,83.16A104.1,104.1,0,1,1,195.67,49l22.67-22.68a8,8,0,0,1,11.32,11.32L167.6,99.71h0l-37.71,37.71-23.95,23.95a40,40,0,0,0,62-35.67,8,8,0,1,1,16-.9,56,56,0,0,1-95.5,42.79h0a56,56,0,0,1,73.13-84.43L184.3,60.39a87.88,87.88,0,1,0,23.13,29.67,8,8,0,0,1,14.44-6.9Z"/>',
    "group": '<path d="M64.12,147.8a4,4,0,0,1-4,4.2H16a8,8,0,0,1-7.8-6.17,8.35,8.35,0,0,1,1.62-6.93A67.79,67.79,0,0,1,37,117.51a40,40,0,1,1,66.46-35.8,3.94,3.94,0,0,1-2.27,4.18A64.08,64.08,0,0,0,64,144C64,145.28,64,146.54,64.12,147.8Zm182-8.91A67.76,67.76,0,0,0,219,117.51a40,40,0,1,0-66.46-35.8,3.94,3.94,0,0,0,2.27,4.18A64.08,64.08,0,0,1,192,144c0,1.28,0,2.54-.12,3.8a4,4,0,0,0,4,4.2H240a8,8,0,0,0,7.8-6.17A8.33,8.33,0,0,0,246.17,138.89Zm-89,43.18a48,48,0,1,0-58.37,0A72.13,72.13,0,0,0,65.07,212,8,8,0,0,0,72,224H184a8,8,0,0,0,6.93-12A72.15,72.15,0,0,0,157.19,182.07Z"/>',
    "share": '<path d="M212,200a36,36,0,1,1-69.85-12.25l-53-34.05a36,36,0,1,1,0-51.4l53-34a36.09,36.09,0,1,1,8.67,13.45l-53,34.05a36,36,0,0,1,0,24.5l53,34.05A36,36,0,0,1,212,200Z"/>',
    "attach-file": '<path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm37.66,50.34a8,8,0,0,0-11.32,0L87.09,143A24,24,0,1,0,121,177l49.32-50.32a8,8,0,1,1,11.42,11.2l-49.37,50.38a40,40,0,1,1-56.62-56.51L143,63.09A24,24,0,1,1,177,97L109.71,165.6a8,8,0,1,1-11.42-11.2L165.6,85.71a8,8,0,0,0,.06-11.37Z"/>',
    "archive": '<path d="M224,48H32A16,16,0,0,0,16,64V88a16,16,0,0,0,16,16v88a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V104a16,16,0,0,0,16-16V64A16,16,0,0,0,224,48Zm-72,96H104a8,8,0,0,1,0-16h48a8,8,0,0,1,0,16Zm72-56H32V64H224V88Z"/>',
    "arrow-drop-down": '<path d="M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,48,88H208a8,8,0,0,1,5.66,13.66Z"/>',
    "calculate": '<path d="M200,24H56A16,16,0,0,0,40,40V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V40A16,16,0,0,0,200,24ZM88,200a12,12,0,1,1,12-12A12,12,0,0,1,88,200Zm0-40a12,12,0,1,1,12-12A12,12,0,0,1,88,160Zm40,40a12,12,0,1,1,12-12A12,12,0,0,1,128,200Zm0-40a12,12,0,1,1,12-12A12,12,0,0,1,128,160Zm40,40a12,12,0,1,1,12-12A12,12,0,0,1,168,200Zm0-40a12,12,0,1,1,12-12A12,12,0,0,1,168,160Zm16-56a8,8,0,0,1-8,8H80a8,8,0,0,1-8-8V64a8,8,0,0,1,8-8h96a8,8,0,0,1,8,8Z"/>',
    "drag-indicator": '<path d="M192,16H64A16,16,0,0,0,48,32V224a16,16,0,0,0,16,16H192a16,16,0,0,0,16-16V32A16,16,0,0,0,192,16ZM100,200a12,12,0,1,1,12-12A12,12,0,0,1,100,200Zm0-60a12,12,0,1,1,12-12A12,12,0,0,1,100,140Zm0-60a12,12,0,1,1,12-12A12,12,0,0,1,100,80Zm56,120a12,12,0,1,1,12-12A12,12,0,0,1,156,200Zm0-60a12,12,0,1,1,12-12A12,12,0,0,1,156,140Zm0-60a12,12,0,1,1,12-12A12,12,0,0,1,156,80Z"/>',
    "request-quote": '<path d="M28,128a8,8,0,0,1,0-16H56a8,8,0,0,0,0-16H40a24,24,0,0,1,0-48,8,8,0,0,1,16,0h8a8,8,0,0,1,0,16H40a8,8,0,0,0,0,16H56a24,24,0,0,1,0,48,8,8,0,0,1-16,0ZM224,48H96a8,8,0,0,0,0,16H216V96H104a8,8,0,0,0,0,16h56v32H80a8,8,0,0,0,0,16h80v32H40V152a8,8,0,0,0-16,0v40a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A8,8,0,0,0,224,48Z"/>',
    "science": '<path d="M221.69,199.77,160,96.92V40h8a8,8,0,0,0,0-16H88a8,8,0,0,0,0,16h8V96.92L34.31,199.77A16,16,0,0,0,48,224H208a16,16,0,0,0,13.72-24.23Zm-90.08-42.91c-15.91-8.05-31.05-12.32-45.22-12.81l24.47-40.8A7.93,7.93,0,0,0,112,99.14V40h32V99.14a7.93,7.93,0,0,0,1.14,4.11L183.36,167C171.4,169.34,154.29,168.34,131.61,156.86Z"/>',
    "sell": '<path d="M243.31,136,144,36.69A15.86,15.86,0,0,0,132.69,32H40a8,8,0,0,0-8,8v92.69A15.86,15.86,0,0,0,36.69,144L136,243.31a16,16,0,0,0,22.63,0l84.68-84.68a16,16,0,0,0,0-22.63ZM84,96A12,12,0,1,1,96,84,12,12,0,0,1,84,96Z"/>',
    "speed": '<path d="M240,152v24a16,16,0,0,1-16,16H115.93a4,4,0,0,1-3.24-6.35L174.27,101a8.21,8.21,0,0,0-1.37-11.3,8,8,0,0,0-11.37,1.61l-72,99.06A4,4,0,0,1,86.25,192H32a16,16,0,0,1-16-16V153.13c0-1.79,0-3.57.13-5.33a4,4,0,0,1,4-3.8H48a8,8,0,0,0,8-8.53A8.17,8.17,0,0,0,47.73,128H23.92a4,4,0,0,1-3.87-5c12-43.84,49.66-77.13,95.52-82.28a4,4,0,0,1,4.43,4V72a8,8,0,0,0,8.53,8A8.17,8.17,0,0,0,136,71.73V44.67a4,4,0,0,1,4.43-4A112.18,112.18,0,0,1,236.23,123a4,4,0,0,1-3.88,5H208.27a8.17,8.17,0,0,0-8.25,7.47,8,8,0,0,0,8,8.53h27.92a4,4,0,0,1,4,3.86C240,149.23,240,150.61,240,152Z"/>',
    "sports-esports": '<path d="M247.44,173.75a.68.68,0,0,0,0-.14L231.05,89.44c0-.06,0-.12,0-.18A60.08,60.08,0,0,0,172,40H83.89a59.88,59.88,0,0,0-59,49.52L8.58,173.61a.68.68,0,0,0,0,.14,36,36,0,0,0,60.9,31.71l.35-.37L109.52,160h37l39.71,45.09c.11.13.23.25.35.37A36.08,36.08,0,0,0,212,216a36,36,0,0,0,35.43-42.25ZM104,112H96v8a8,8,0,0,1-16,0v-8H72a8,8,0,0,1,0-16h8V88a8,8,0,0,1,16,0v8h8a8,8,0,0,1,0,16Zm40-8a8,8,0,0,1,8-8h24a8,8,0,0,1,0,16H152A8,8,0,0,1,144,104Zm84.37,87.47a19.84,19.84,0,0,1-12.9,8.23A20.09,20.09,0,0,1,198,194.31L167.8,160H172a60,60,0,0,0,51-28.38l8.74,45A19.82,19.82,0,0,1,228.37,191.47Z"/>',
    "trending-up": '<path d="M240,56v64a8,8,0,0,1-13.66,5.66L200,99.31l-58.34,58.35a8,8,0,0,1-11.32,0L96,123.31,29.66,189.66a8,8,0,0,1-11.32-11.32l72-72a8,8,0,0,1,11.32,0L136,140.69,188.69,88,162.34,61.66A8,8,0,0,1,168,48h64A8,8,0,0,1,240,56Z"/>',
    "wifi": '<path d="M244.35,92.8l-104,125.43A15.93,15.93,0,0,1,128,224h0a15.93,15.93,0,0,1-12.31-5.77L11.65,92.8A15.65,15.65,0,0,1,8.11,80.91,15.93,15.93,0,0,1,14.28,70.1,186.67,186.67,0,0,1,128,32,186.67,186.67,0,0,1,241.72,70.1a15.93,15.93,0,0,1,6.17,10.81A15.65,15.65,0,0,1,244.35,92.8Z"/>',
    "transfer": '<path d="M224,48V152a16,16,0,0,1-16,16H112v16a8,8,0,0,1-13.66,5.66l-24-24a8,8,0,0,1,0-11.32l24-24A8,8,0,0,1,112,136v16h96V48H96v8a8,8,0,0,1-16,0V48A16,16,0,0,1,96,32H208A16,16,0,0,1,224,48ZM168,192a8,8,0,0,0-8,8v8H48V104h96v16a8,8,0,0,0,13.66,5.66l24-24a8,8,0,0,0,0-11.32l-24-24A8,8,0,0,0,144,72V88H48a16,16,0,0,0-16,16V208a16,16,0,0,0,16,16H160a16,16,0,0,0,16-16v-8A8,8,0,0,0,168,192Z"/>',
    "barcode": '<path d="M224,40H32a8,8,0,0,0-8,8V208a8,8,0,0,0,8,8H224a8,8,0,0,0,8-8V48A8,8,0,0,0,224,40ZM40,64a8,8,0,0,1,8-8H80a8,8,0,0,1,0,16H56V96a8,8,0,0,1-16,0ZM80,200H48a8,8,0,0,1-8-8V160a8,8,0,0,1,16,0v24H80a8,8,0,0,1,0,16Zm24-48a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Zm32,0a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Zm24,8a8,8,0,0,1-8-8V104a8,8,0,0,1,16,0v48A8,8,0,0,1,160,160Zm56,32a8,8,0,0,1-8,8H176a8,8,0,0,1,0-16h24V160a8,8,0,0,1,16,0Zm0-96a8,8,0,0,1-16,0V72H176a8,8,0,0,1,0-16h32a8,8,0,0,1,8,8Z"/>'
  };
  function icon(name, size = 22, cls = "") {
    const d = /(^|\s)fill(\s|$)/.test(cls) ? FILL[name] : null;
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
    const before = d.querySelector("#sheetTitle")?.textContent;
    d.dataset.ground = o.ground || "base";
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
    if (before !== d.querySelector("#sheetTitle")?.textContent) {
      for (const el of [d, d.querySelector(".sheetInner"), d.querySelector(".sheetBody")]) if (el) el.scrollTop = 0;
    }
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
  var formData = (form) => Object.fromEntries([...new FormData(form).entries()]);
  var why = (text) => `<details class="why"><summary>${icon("help", 16)}<span>Por quê?</span></summary><p>${esc(text)}</p></details>`;
  var backLink = (label, o = {}) => `<button type="button" class="backLink"${o.act ? ` data-act="${o.act}"` : ""}${o.id ? ` id="${o.id}"` : ""}${o.data ? Object.entries(o.data).map(([k, v]) => ` data-${k}="${attr(v)}"`).join("") : ""} aria-label="Voltar para ${attr(label)}">${icon("chevron-left", 22)}<span>${esc(label)}</span></button>`;
  var choice = (name, value, on, title, text) => `<label class="choice"><input type="radio" name="${name}" value="${attr(value)}"${on ? " checked" : ""}><span><b>${esc(title)}</b><small>${esc(text)}</small></span></label>`;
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
        const all = [...box.querySelectorAll("[role=radio]")], i = all.indexOf(b), n3 = all[(i + (e.key === "ArrowLeft" || e.key === "ArrowUp" ? all.length - 1 : 1)) % all.length];
        n3.focus();
        n3.click();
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
  var toneTile = (ic, tone = "accent", size = 40) => `<span class="toneTile t-${tone}" style="--ts:${size}px" aria-hidden="true">${icon(ic, Math.round(size * 0.5), "fill")}</span>`;
  var dataAttrs = (o = {}) => Object.entries(o).map(([k, v]) => ` data-${k}="${attr(v)}"`).join("");
  var giant = (label, value, o = {}) => `<div class="giant${o.center ? " center" : ""}">
  <div class="giantTop"><span class="giantLabel">${esc(label)}</span>${o.side ?? ""}</div>
  <b class="giantNum num${o.cls ? " " + o.cls : ""}" style="--len:${Math.max(8, [...String(value)].length)}">${esc(value)}</b>
  ${o.support ? `<div class="giantSup">${o.support}</div>` : ""}</div>`;
  var stat = (ic, tone, label, value, o = {}) => {
    const tag = o.act ? "button" : "div";
    return `<${tag}${o.act ? ` type="button" data-act="${o.act}"${dataAttrs(o.data)}` : ""} class="stat">${`<span class="statIc t-${tone}" aria-hidden="true">${icon(ic, 20)}</span>`}
    <span class="statTxt"><small>${esc(label)}</small><b class="num${o.cls ? " " + o.cls : ""}">${esc(value)}</b></span></${tag}>`;
  };
  var statGrid = (cells, cls = "") => {
    const c = cells.filter(Boolean);
    return c.length ? `<div class="statGrid${cls ? " " + cls : ""}">${c.join("")}</div>` : "";
  };
  var ring = (pct3, ic, tone, size = 52) => {
    const p = Math.max(0, Math.min(100, pct3));
    return `<span class="ring t-${tone}" style="--ts:${size}px" aria-hidden="true"><svg viewBox="0 0 52 52" focusable="false"><circle cx="26" cy="26" r="22.5"/>${p > 0 ? `<circle class="on" cx="26" cy="26" r="22.5" pathLength="100" stroke-dasharray="${p.toFixed(1)} 100"/>` : ""}</svg>${icon(ic, Math.round(size * 0.4), "fill")}</span>`;
  };
  var tile = (o) => {
    const tag = o.act ? "button" : "div", has = o.pct != null;
    return `<${tag}${o.act ? ` type="button" data-act="${o.act}"${dataAttrs(o.data)}` : ""} class="tile2 w-${o.tone}${o.cls ? " " + o.cls : ""}"${o.aria ? ` aria-label="${attr(o.aria)}"` : ""}>
    <span class="tileTop">${has ? ring(o.hide ? 0 : o.pct, o.icon, o.tone) : `<span class="tileDot t-${o.tone}" aria-hidden="true">${icon(o.icon, 20, "fill")}</span>`}${has && !o.hide ? `<b class="tilePct num">${Math.round(o.pct)}%</b>` : ""}</span>
    <span class="tileTxt"><small>${esc(o.label)}</small>${o.value != null ? `<b class="num${o.valueCls ? " " + o.valueCls : ""}">${esc(o.value)}</b>` : ""}${o.sub ? `<small>${esc(o.sub)}</small>` : ""}</span></${tag}>`;
  };
  var tileGrid = (tiles) => `<div class="tileGrid">${tiles.filter(Boolean).join("")}</div>`;
  var panelRow = (o) => {
    const tag = o.act ? "button" : "div";
    return `<${tag}${o.act ? ` type="button" data-act="${o.act}"${dataAttrs(o.data)}` : ""} class="pRow${o.cls ? " " + o.cls : ""}"${o.aria ? ` aria-label="${attr(o.aria)}"` : ""}>${o.icon ? toneTile(o.icon, o.tone || "accent", 40) : ""}
    <span class="meta"><b>${esc(o.title)}</b>${o.sub ? `<small>${esc(o.sub)}</small>` : ""}</span>${o.right ?? ""}${o.chevron ? icon("chevron-right", 18, "chev") : ""}</${tag}>`;
  };
  var panel = (rows, o = {}) => `<section class="panel${o.cls ? " " + o.cls : ""}"${o.label ? ` aria-label="${attr(o.label)}"` : ""}>${o.title ? `<div class="panelHead"><h3>${esc(o.title)}</h3>${o.action ?? ""}</div>` : ""}${Array.isArray(rows) ? rows.filter(Boolean).join("") : rows}</section>`;
  var screenHead = (id, title, sub = "", pill = "") => `<div class="screenHead"><div><h2 id="${id}" class="screenTitle" tabindex="-1">${esc(title)}</h2>${sub ? `<p class="screenSub">${sub}</p>` : ""}</div>${pill}</div>`;
  var topPill = (items, id = "") => `<div class="topPill"${id ? ` id="${id}"` : ""}>${items.filter(Boolean).map(([act, ic, label, data, cls]) => `<button type="button" data-act="${act}"${dataAttrs(data)}${cls ? ` class="${cls}"` : ""} aria-label="${attr(label)}">${icon(ic, 22)}</button>`).join("")}</div>`;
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
    d.dataset.ground = $("#sheet")?.open ? $("#sheet").dataset.ground : document.body.dataset.ground || "base";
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
      const typed2 = String(q || "").trim();
      const createRow = o.create && f2 && !o.options.some((x) => fold3(x.label).trim() === f2) ? `<button type="button" class="pickRow pickCreate" data-create="${attr(typed2)}">${toneTile("add", "accent", 36)}<span class="meta"><b>${esc(o.create.label(typed2))}</b></span></button>` : "";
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
  var APP_VERSION = "1.11.0";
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
    /** meta aberta em #meu-dinheiro/meta/<id> */
    goalId: null,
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
  var ICON_TONES = {
    flag: "goal",
    "credit-card": "card",
    school: "card",
    spa: "card",
    pets: "card",
    "directions-car": "goal",
    "local-gas-station": "goal",
    restaurant: "goal",
    work: "goal",
    checkroom: "goal",
    favorite: "exp",
    redeem: "exp",
    "account-balance": "exp",
    "receipt-long": "exp",
    "sports-esports": "inc",
    theaters: "inc",
    subscriptions: "inc",
    payments: "inc",
    "trending-up": "inc",
    savings: "inc",
    "fitness-center": "inc",
    home: "accent",
    "shopping-cart": "accent",
    "shopping-bag": "accent",
    "attach-money": "accent",
    "more-horiz": "neutral"
  };
  var TONES = ["accent", "inc", "goal", "card", "exp"];
  var hash = (t) => [...t].reduce((h, c) => Math.imul(h, 31) + c.charCodeAt(0) | 0, 0);
  var catTone = (cat) => {
    const ic = categoryIcon(cat);
    return ic ? ICON_TONES[ic] ?? "accent" : TONES[Math.abs(hash(Text.fold(String(cat ?? "")))) % 5];
  };
  var BAR_BY_ICON = { home: 0, "shopping-cart": 1, restaurant: 1, school: 2, "sports-esports": 3, theaters: 3, favorite: 4, subscriptions: 5, "directions-car": 6 };
  function catColors(names) {
    const used = /* @__PURE__ */ new Set(), out = /* @__PURE__ */ new Map();
    for (const n3 of [...names].sort()) {
      const want = BAR_BY_ICON[categoryIcon(n3)] ?? Math.abs(hash(n3)) % 10;
      let k = want;
      for (let i = 0; i < 10 && used.has(k); i++) k = (want + i) % 10;
      used.add(k);
      out.set(n3, `var(--cat${k})`);
    }
    return out;
  }

  // js/homeadvice.js
  var cmp = (a, b) => a < b ? -1 : a > b ? 1 : 0;
  var due = (title, amount, date, category, refId, invoice = false) => ({ title, amount, date, category, refId, invoice });
  var byDateTitle = (a, b) => cmp(a.date, b.date) || cmp(a.title, b.title);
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
      return s.txs.filter((t) => !t.paid && !isCard(t) && t.kind === "income" && (ymOf(t.date) === ym || current && t.date < first)).map((t) => due(t.desc, t.value, t.date, t.category, t.id)).sort((a, b) => cmp(a.date, b.date) || b.amount - a.amount);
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
      const c = bills.filter((b) => eff(b.date) <= day).reduce((n3, b) => n3 + b.amount, 0);
      const balance = Finance.currentBalance(Finance.homeView(s));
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

  // js/goalmonths.js
  var MAX_CELLS = 24;
  var GoalView = {
    /**
     * O que sobra na conta depois das contas que ainda vencem neste mês (e das atrasadas). As faturas não têm conta até
     * serem pagas: contam na primeira, que é a que "Pagar fatura" sugere.
     */
    free(s, accountId, today2) {
      const acc = account(s, accountId);
      if (!acc) return 0;
      const byId = new Map(s.txs.map((t) => [t.id, t]));
      const bills = HomeAdvice.monthBills(s, ymOf(today2), today2).filter((b) => b.invoice ? acc.id === s.accounts[0].id : byId.get(b.refId)?.accountId === acc.id).reduce((n3, b) => n3 + b.amount, 0);
      return Finance.accountBalance(s, acc) - bills;
    },
    /** o mesmo, somando as contas do Saldo atual: é o que dá para usar numa simulação sem faltar para o mês */
    freeTotal: (s, today2) => Finance.currentBalance(Finance.homeView(s)) - HomeAdvice.monthBills(s, ymOf(today2), today2).reduce((n3, b) => n3 + b.amount, 0),
    /**
     * Os meses da meta: { cells: [{ ym, amount, state }], done, left, more }.
     * state: DONE (guardado), CURRENT (este mês, ainda falta), MISSED (passou sem guardar), SKIPPED, FUTURE.
     * done = meses guardados; left = quantos ainda faltam; more = meses que não couberam em cells.
     */
    grid(s, g, today2) {
      const cur = ymOf(today2), amounts = /* @__PURE__ */ new Map();
      const add = (ym, v) => amounts.set(ym, (amounts.get(ym) || 0) + v);
      for (const t of s.txs) if (t.goalId === g.id && t.paid) add(ymOf(t.date), t.kind === "expense" ? t.value : -t.value);
      for (const [ym, v] of Object.entries(g.marks ?? {})) add(+ym, v);
      const complete = g.saved >= g.target, closed = new Set(g.closed ?? []);
      const touched = [...[...amounts].filter((e) => e[1] > 0).map((e) => e[0]), ...closed].filter((m3) => m3 <= cur);
      const first = Math.max(touched.length ? Math.min(...touched) : cur, cur - 11);
      const end = complete ? touched.length ? Math.max(...touched) : cur : Math.max(Finance.goalPlan(s, g, today2).eta ?? cur, cur);
      const cells = [];
      let more = 0;
      for (let m3 = first; m3 <= end; m3++) {
        const a = amounts.get(m3) || 0;
        const state = m3 > cur ? "FUTURE" : a > 0 && (m3 < cur || a >= g.monthly || closed.has(m3) || complete) ? "DONE" : closed.has(m3) ? "SKIPPED" : m3 === cur ? "CURRENT" : "MISSED";
        if (cells.length < MAX_CELLS) cells.push({ ym: m3, amount: Math.max(0, a), state });
        else more++;
      }
      const left = cells.filter((c) => c.state === "CURRENT" || c.state === "FUTURE").length + more;
      return { cells, done: cells.filter((c) => c.state === "DONE").length, left: complete ? 0 : left, more };
    }
  };

  // js/simulator.js
  var Simulator = {
    /**
     * Base: média dos 3 meses completos antes do mês de hoje, só realizados, só meses com algum valor.
     * { income, expense, left, months } — months = quantos meses entraram (0 = sem histórico).
     */
    base(s, today2) {
      const flows = [1, 2, 3].map((i) => Finance.monthFlow(s, ymOf(today2) - i)).filter((f2) => f2.income > 0 || f2.expense > 0);
      if (!flows.length) return mkBase(0, 0, 0);
      const n3 = flows.length;
      return mkBase(Math.round(flows.reduce((a, f2) => a + f2.income, 0) / n3), Math.round(flows.reduce((a, f2) => a + f2.expense, 0) / n3), n3);
    },
    mkBase: (income, expense, months = 0) => mkBase(income, expense, months),
    /** guardar perMonth por months meses */
    save(base2, perMonth, months) {
      return { perMonth, months, total: perMonth * months, newLeft: base2.left - perMonth, overLeft: perMonth > base2.left };
    },
    /**
     * O plano salvo ainda cabe no mês? { ok, spare (o que sobra hoje), missing (quanto falta por mês),
     * alt e altMonths (o que caberia, em valor redondo de R$ 50, e em quantos meses) }
     */
    fit(base2, sim) {
      if (sim.per <= base2.left) return { ok: true, spare: base2.left, missing: 0, alt: 0, altMonths: 0 };
      const alt = base2.left >= 5e3 ? Math.floor(base2.left / 5e3) * 5e3 : 0;
      return { ok: false, spare: base2.left, missing: sim.per - base2.left, alt, altMonths: alt > 0 ? Math.ceil(Math.max(0, sim.target - sim.start) / alt) : 0 };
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
    goalsMonthly: (s) => s.goals.filter((g) => g.saved < g.target).reduce((n3, g) => n3 + (g.monthly || 0), 0),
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
        out.push({ groupId, name, parcel: Math.max(...rest.map((t) => t.value)), remaining: rest.length, total: first.parcelTotal, left: rest.reduce((n3, t) => n3 + t.value, 0), card: isCard(first) });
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
  var sum2 = (l) => l.reduce((n3, t) => n3 + t.value, 0);
  var cmp2 = (a, b) => a < b ? -1 : a > b ? 1 : 0;
  function buildReport(s, from, to, today2, accumulate = false) {
    if (to < from) throw new Error("período inválido");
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
      }).filter((r) => r.value > 0).sort((a, b) => b.value - a.value || cmp2(a.name, b.name));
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
      topExpenses: [...exp].sort((a, b) => b.value - a.value || cmp2(a.date, b.date)).slice(0, TOP),
      txs: [...period2].sort((a, b) => cmp2(a.date, b.date) || (a.kind !== "income") - (b.kind !== "income") || cmp2(a.desc, b.desc)),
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
    const raw = max / ticks, mag = 10 ** Math.floor(Math.log10(raw)), n3 = raw / mag;
    const f2 = n3 <= 1 ? 1 : n3 <= 2 ? 2 : n3 <= 2.5 ? 2.5 : n3 <= 5 ? 5 : 10;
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
    count: (n3, one2, many) => `${n3} ${n3 === 1 ? one2 : many}`,
    /** Troca o símbolo de grau usado como ordinal ("13° Salário") pelo indicador ordinal ("13º Salário"). Só para exibir. */
    ordinal: (text) => String(text).replace(/(\d)\s?[°˚ᵒ]/g, "$1º")
  };

  // js/pdf-art.js
  var n = (v) => String(Math.round(v * 100) / 100);
  function arcToCurves(x0, y0, rx, ry, rot, large, sweep, x, y) {
    if (!rx || !ry || x0 === x && y0 === y) return [[x0, y0, x, y, x, y]];
    const phi = rot * Math.PI / 180, cos = Math.cos(phi), sin = Math.sin(phi);
    const dx = (x0 - x) / 2, dy = (y0 - y) / 2, xp = cos * dx + sin * dy, yp = -sin * dx + cos * dy;
    rx = Math.abs(rx);
    ry = Math.abs(ry);
    const l = xp * xp / (rx * rx) + yp * yp / (ry * ry);
    if (l > 1) {
      rx *= Math.sqrt(l);
      ry *= Math.sqrt(l);
    }
    const den = rx * rx * yp * yp + ry * ry * xp * xp;
    const k = (large === sweep ? -1 : 1) * Math.sqrt(Math.max(0, (rx * rx * ry * ry - den) / den));
    const cxp = k * rx * yp / ry, cyp = -k * ry * xp / rx;
    const cx = cos * cxp - sin * cyp + (x0 + x) / 2, cy = sin * cxp + cos * cyp + (y0 + y) / 2;
    const a0 = Math.atan2((yp - cyp) / ry, (xp - cxp) / rx);
    let da = Math.atan2((-yp - cyp) / ry, (-xp - cxp) / rx) - a0;
    if (sweep && da < 0) da += 2 * Math.PI;
    else if (!sweep && da > 0) da -= 2 * Math.PI;
    const segs = Math.max(1, Math.ceil(Math.abs(da) / (Math.PI / 2) - 1e-6)), step = da / segs, t = 4 / 3 * Math.tan(step / 4);
    const at = (u, v) => [cos * rx * u - sin * ry * v + cx, sin * rx * u + cos * ry * v + cy];
    const out = [];
    for (let i = 0; i < segs; i++) {
      const a = a0 + i * step, b = a + step, ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
      out.push([...at(ca - t * sa, sa + t * ca), ...at(cb + t * sb, sb - t * cb), ...at(cb, sb)]);
    }
    return out;
  }
  var ARGS = { M: 2, L: 2, H: 1, V: 1, C: 6, S: 4, Q: 4, T: 2, A: 7, Z: 0 };
  function numbers(s, arc) {
    const out = [], re = /[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?/gy;
    let i = 0;
    while (i < s.length) {
      if (/[\s,]/.test(s[i])) {
        i++;
        continue;
      }
      if (arc && (out.length % 7 === 3 || out.length % 7 === 4)) {
        out.push(+s[i++]);
        continue;
      }
      re.lastIndex = i;
      const m3 = re.exec(s);
      if (!m3) break;
      out.push(+m3[0]);
      i = re.lastIndex;
    }
    return out;
  }
  var cache = /* @__PURE__ */ new Map();
  function svgToPdf(svg) {
    if (cache.has(svg)) return cache.get(svg);
    const out = [];
    for (const [, d] of svg.matchAll(/\bd="([^"]+)"/g)) {
      let x = 0, y = 0, sx = 0, sy = 0, px = 0, py = 0, prev = "";
      const curve = (c) => {
        out.push(c.map(n).join(" ") + " c");
        px = c[2];
        py = c[3];
        x = c[4];
        y = c[5];
      };
      for (const [, op, rest] of d.matchAll(/([MLHVCSQTAZ])([^MLHVCSQTAZ]*)/gi)) {
        let O = op.toUpperCase();
        const rel = op !== O, a = numbers(rest, O === "A"), size = ARGS[O];
        if (O === "Z") {
          out.push("h");
          x = sx;
          y = sy;
          prev = "Z";
          continue;
        }
        for (let i = 0; i + size <= a.length; i += size) {
          const v = a.slice(i, i + size), ox = rel ? x : 0, oy = rel ? y : 0;
          if (O === "H") {
            x = v[0] + ox;
            out.push(`${n(x)} ${n(y)} l`);
          } else if (O === "V") {
            y = v[0] + oy;
            out.push(`${n(x)} ${n(y)} l`);
          } else if (O === "A") {
            for (const c of arcToCurves(x, y, v[0], v[1], v[2], v[3], v[4], v[5] + ox, v[6] + oy)) curve(c);
          } else {
            const p = v.map((q, j) => q + (j % 2 ? oy : ox));
            if (O === "M") {
              [x, y] = p;
              sx = x;
              sy = y;
              out.push(`${n(x)} ${n(y)} m`);
              prev = "M";
              O = "L";
              continue;
            }
            if (O === "L") {
              [x, y] = p;
              out.push(`${n(x)} ${n(y)} l`);
            } else if (O === "C") curve(p);
            else if (O === "S") curve([.../[CS]/.test(prev) ? [2 * x - px, 2 * y - py] : [x, y], ...p]);
            else {
              const q = O === "Q" ? p.slice(0, 2) : /[QT]/.test(prev) ? [2 * x - px, 2 * y - py] : [x, y], e = p.slice(-2);
              curve([x + 2 / 3 * (q[0] - x), y + 2 / 3 * (q[1] - y), e[0] + 2 / 3 * (q[0] - e[0]), e[1] + 2 / 3 * (q[1] - e[1]), ...e]);
              [px, py] = q;
            }
          }
          prev = O;
        }
      }
    }
    const s = out.join(" ");
    cache.set(svg, s);
    return s;
  }
  var hex = (v) => [v >> 16 & 255, v >> 8 & 255, v & 255];
  var GROUND_PDF = {
    inicio: { id: "GInicio", a: hex(12176639), b: hex(16762064), m: hex(14471163), h: 540 },
    verde: { id: "GVerde", a: hex(11855563), b: hex(12901887), m: hex(13692639), h: 480 }
  };
  function groundColor(g, x, y, w) {
    const mix = (c2, d, t) => c2.map((v, i) => v * t + d[i] * (1 - t));
    let c = mix(g.m, [255, 255, 255], Math.max(0, 1 - y / g.h));
    c = mix(g.b, c, Math.max(0, 1 - Math.hypot((x - w) / w, y / (g.h * 0.97))));
    return mix(g.a, c, Math.max(0, 1 - Math.hypot(x / (w * 1.15), y / (g.h * 0.96))));
  }
  function groundMesh(g, W4, H2) {
    const cols3 = 24, rows = 32;
    let data = "";
    const u16 = (v) => {
      const k = Math.max(0, Math.min(65535, Math.round(v * 65535)));
      return String.fromCharCode(k >> 8, k & 255);
    };
    for (let j = 0; j <= rows; j++) for (let i = 0; i <= cols3; i++) {
      const x = i / cols3, y = g.h * j / rows;
      data += u16(x) + u16(1 - y / H2) + String.fromCharCode(...groundColor(g, x * W4, y, W4).map(Math.round));
    }
    return { dict: `/ShadingType 5 /ColorSpace /DeviceRGB /BitsPerCoordinate 16 /BitsPerComponent 8 /VerticesPerRow ${cols3 + 1} /Decode [0 ${W4} 0 ${H2} 0 1 0 1 0 1]`, data };
  }

  // js/pdf-logo.js
  var LOGO_SIZE = 176;
  var LOGO_JPEG = "/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAQDAwMDAgQDAwMEBAQFBgoGBgUFBgwICQcKDgwPDg4MDQ0PERYTDxAVEQ0NExoTFRcYGRkZDxIbHRsYHRYYGRj/2wBDAQQEBAYFBgsGBgsYEA0QGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBj/wAARCACwALADASIAAhEBAxEB/8QAHQAAAQUBAQEBAAAAAAAAAAAAAQACAwQHCAYFCf/EAE0QAAEDAgIFBgcMCAMJAAAAAAEAAgMEEQUxBgcSIUETFFFTYZIiMjNxcnOBFSNCUmSRk6GxwtHiCBdGYnSCpMFF4fAWGCQ0Q0RUlPH/xAAbAQABBQEBAAAAAAAAAAAAAAACAAEDBAUGB//EADYRAAIBAwEEBggGAwEAAAAAAAABAgMEEQUSITFRBhNBcaGxFDIzUmGBwdEVIiM0U/AkQpFD/9oADAMBAAIRAxEAPwDuZJJJzo4IBUVAu0+JH8f/ACV4hHNjLo+ULmsjGb3mw9nSoJK2iju1jJKg9JOy1UKmrmqpduV27g0ZBQXU8aOfWInU5F92JuJ8Gkpm/wAl0PdOXqKb6NUboo+qjyB22XhiUp/6FN9GnDEZeop/o1QCcEzpR5D7TL3ujL1NP9Gj7oSdTT9xUhwRTOnHkLbZd5/J1NP3EefydTB3FTCchdOPIW0y3z6TqYO4nCtkt5KDuKnwThkmdOPILaZb54/qoe4jz1/VQ9xVRkihcI8h9ploVj7eSh7icKq/jQQn+WyqjJOCFwQtplxppZd3hRO7TcJskL4j4Qu05OGRVdTQzujGwRtRnNpQuLXAJSzxGpKaWJoaJYjeM/V2KFJPI45jWveTIbRsG089nR/rtXyqupfVVLpXZZNHQFerJOTwxrQd8zyT6I/19a+VxU9GP+xHN9guCanIEKyiECchZFJiEnhMGaeELCHDJFAIoWIcMk5NGScmY4eCcE3gnDJCxxwRQCKBhDhknDgmjJOCFiHIhBEJh0T08oY4tfvjducEJYzFKWHeMwekKMZKwffKIO+FGbE9ije55DXA+diRJdTt6IWqiQr2I+Xi9U1UiFbpeqiGXEYknEIWUmQQJI2VeqqqeipJaqqmZFDE0vfI82DWjeSU637kNwLATgQshxLXnQQ1ro8MwSergabCaWYRbfaG2JA86pfr6cP2Y/rPyLUWh30lnq/FfcrO8op+sbaCErhYh+v1w/Zf+s/Ih/vAOH7Lf1n5EvwG+/j8V9xem0fe8zcwd6NwsKP6Qbh+yv8AW/kQH6Q5BG1oobdlb+RN+A338fivuP6bR97zN4HBOGS8doTrCwTTejkfh5kgqoQDNRz222A5OBG5ze0e2y9i03Cyq9GdGbp1Fhoswmprai9w4ZIpJKBkg4ZJwQCcELEFEZIJwyTDoIyVin3iVh4sKgGSmpvKP9AqOfAJcShiI9/i9U1U1dxDy8XqmqmrVN/lRFPiNsknWSUgJG7cFnGuGqlh1bzRxvLRLURRvA4tuTb5wFo8nilZdrmNtXxv/wCXF95X9Lw7ul3oguPZS7jA3OUTnJOco3OXppzwnOUbnJOco3OSEJzlG5yTioyU4j2eqqunotb+CmCQtE0roJAPhMc03B+YH2LrinftMBXIeqqjnrdbmDmBhcKeR1RIfisa03J9pA9q65pAeTF1wfSrZ9Jjjjs/Vm1puerfeXEQN6Q3NRC5Zs00hwCIQF0QEOR0h1x0IhNTgEGQkg8VPTeUf6BUACnpvKP9AoJcAkiliHlovVNVOyu1/lo/VNVSyt0/VRBLiNshYp9krIwSF48ErLNdG7V6T8rh+8tVkHglZVrr3auj/GQ/eWhpX7yl3ogufZS7jntzlG5yTnKNzl6cc6eg0PwCHSbShuFVFRLAwwvk24gCbtt0+daK3Uphb/8AGcQ+jj/BeS1RPjGs2MyvaxvNZt7iAMh0ro2CShLf+apvpW/iuP13ULm3udijLCwvqatnQpzp5kt+TIDqPws/41iH0cf4JzdRWEuI2sbxK3ZHH+C2uGGnmaXRPjkaNxLHBw+pTtpGcAsR63er/wBH4fYuqzo+6eQ0N0GwXRKmfFhdO7lJbcrUTHakktkCeA7BuXuoGWaEI6cN4Kw0WCyq1adWTnUeWy1CmoLEVuHIhAWRuFA2SpBRCA7E5C2EkIJwyQCKHIWBXU9MbyP9AqBT03lH+gUEnuHwVa/y0fqmqrYq3XD36P1bVVsrdP1UVZLeNSTt6G/sRgkcnilZRru3auD/ABkP3lrEl9k5LJteG7VsT8th+8tDSv3lLvRXufZS7jnRzlG5yTnKMleonOicQc9/nUTtn4rfmRJUbinEfVwDSPGNGMZixPBKySnnjNy0HwJB8V7cnNK7N0axqLH9F8OxqFhjZWU7Jww79naG8ew3C4aLrFdkasWSQ6qNHY5WlrhQR3Bz3i/2ELj+llGCpwq4/NnHywa2lye1KPYe3FgLlAv/APijdJZtybLnbWVraqcXmqsL0fxGWgwKF5hnr6c2mrnjOOE/BZ0u4+awPKWGn1b2psU/m+X97EatevGhHaka/pDrO0I0YqXUuK49TiqbnS04M8o87WXt7bLzg196FbdnUmkLY+tOGu2ftuuXHY1PCDHhcTKCI9Vvkd2ued5PzKPnuNNhbWGqxEROdsiYvfsE9AdkT2LsaXRO3Uf1G2+/Hhj6sx5atUb/ACpHaOjesjQzSqUQYLj1NNUn/tZLxTdx1ifZdera8FcEMxqWZzW4pE2ta03bIfAmYelsg33891u2rDW1U09ZR4DpNiLq7DqpwhocWm3SRScIZ+3gHfaMsfVOjE7eLqW7yl2dvye7PdhfDJdtNUjUezUWDoUdiKijeCO3oUl+xcibOAqal8o/0CofYpqXyj/QKFvcJohrReWP1bVVsrdaPfY/VtVZW4eqinLiNslZOSRgkMg8ErJNee7VmT8th+8tek8UrIde27Vkf42H7y0dJ/eUu9EF17KXcc2Fyjc5JzlGXL1M5s+5oro5NpXpG3CIKqOme6J8vKSMLh4Nt1h517waiMVdlpFR/wDrv/FfI1KN5TWxE35HP9jV1DT0ILQSFx2u6vdWlz1dGWFhPgvia1laU6tPaku0w7R/UJTw4rHUY9i4radjg7m1PEYxJ2OcSTbsGfSt5o4BDC1rWhrWgAACwAGQCljow3gpyzYYuTvdRr3klKtLOP72GtRt4UliCM21y6RVOE6BtwvD5TFXYxMKCN4NixhF5Hd3d/MuVMUqmVFaIqYbNJTjkYGDg0cfOTvPnW869Z5P9qtHowTsx0dbM30w0BZFq0wLCtJta2B4FjcxioKqfYls7ZMlmlwZfhtEBvTv3LuOj0adtYde12OT+WV5LzMTUXKpX6tfBeX3PO0EDKnF6SmlBMcs8cbgN25zwD9RX6EYno5glXoNUaNy4bT+5ZpnQClDAGNaG2GyOBGYPAi6+VT6rdXFNyXI6FYE10RBY40jC4EbwbkXv2r1zmtc0tcAQRYg8VyWu69HUJU3STjs5+nLuNOxsXbqSm08n5rAGwzK+jhE7OdOoKl3/C1dopP3T8F47Qbey67mqNU+rOppZIH6EYGGvbskxUrWOHmc2xB7QuJNMsJo9H9YWN4LhlSailoaySGGUm5LWncCeJGRPSF3Gla5R1Vypwi01v3mLc2U7XEpPOTq/VHpPU6RauKZ2ISF+I0L3UFU45ufHuDj52lp891oTXXCwvUTM8YhpXDfwOd08tv3nRHa+wLcoyNkLznWKMaN5UhHhnP/AFJ/U6iym6lGMn/cbiS5U9KffH+gVBu6FNS25V/oFZjZaa3DKwe+x+raq1irVWPfWeraq9lahwRQlxGoJ9uxL2IxiF+RWQ6+d2rA/wAbB95bC8eCdyyXXpRz1OqmpfBGXinqIZ5LcGAkE+zaC0NJaV5Sz7y8yC59lLuOXiVGSk4qMlerHNmlajDfXBCPkU/2NXWVM0cmFyjqEppp9bDqhjCYqehlMjuDdota35z9i6wpwdhec9Kn/m7vdX1Og0xfpfMnDVHKLtU9tyY8XC5jJqpGIa88OIw3B9IdgmKgqjDUkcIZm7JPsIHzrmyqp5sOxKSnLi2SB9g5psd28OB+YgruHSHCKTGMGqsMr4RLTVMZilYeLT/fiO1coaYaH12B4wMFxJwE7Bs0Fc/wY62IZMccmyNy3/gV3vRbUYOn6NN71w7uPg85+D+DMHVrZqXWrg/MOE61dZHutQUztN8ZdCaiJha+YOu3bAIJIudy7qqHFlFK8OsQxxB6Ny/N6eCelqHQVET4ZW5seNkhaZUa/tYtVoMdGZa2ks6LkH4gITzl7LWILr2vbdtWv7d6n17o/K9lSlaqMcZz2ccb93Egsb9UVJVW3yPPza1tZNRTPgm04xp0b27LgJ9m4PaACPYvNYdSmuxaGBxs1ztqRx+C0b3E+y6hpqWerqG09JC+WQ5NYL2H9gveaE6E1GkmKOwiieTT3AxTEY97I2XvyEZ4uPE/2G/frSt7KnKaSiu3CS8vDnwKVONSvJR3s2fUdh8keh9ZjksZY7F619TGD1TfAZ9hK2GPxQvjYPQQUNBBSUsLYYIWNjjjbk1oFgB7F9tm4LyC+ufSa863DL8OzwO2tqPVU4w5Drqel8q/0CoLqeltyr/VlU2SyW4NWPfGegFXsrNSLiJ+YLAq6tw4GdLiCyVkUkQIxzbhfJxKijqqaSCaJssUjSx7Hi7XNIsQRxC+zwUb4w7MJ08bxYOeMb1A4bPiT5sIxieghcb83kh5YM7GuuDbz3XzY/0enOkHKaUu2eOzR7/reuj5KRrj4qYKJoOS149IL+MdlVPBfYr+g0W87PmeQ0F0FwfQzCXUWFRPLpCHT1EpvJM4ZXIyA4AbgvdQss1NjgDeCnDbblj1q0603Oo8tl6nBQWIrcI3SsijkoGydIqzwh7TuXl9IdGsMx7C5MOxahiq6Z+8skGR6Qcwe0L2BF1DJAHDJKFSUGpReGh3BSWGc7YzqYr4rswPGIKmlHiUeMQ8qGDobI3eB7F50aoNK+Vt7h6OD981cpHdXT8lEHHJRe57b5LcpdJb2nHZyn3r7Y8SjLSqEnnGDC8G1L1MoazSHGGClzdQYTFyDH9jnnwitfwLAKDB8OioMNo4qWliFmRRNsB+J7TvX2o6JreCtMiDeCzb3U7i79tLK5cF/wAXnxLtvZ06PqIUMQY3JToAWRWcXEhKxSeVf6BVdWKUb5ndEZSBmsIkA5WiLfhRm48xVdSxSGKUPG8ZEdITpogxwczfG7e0q0tzwZjINyVgnJIsgjbBKyclxSbEhhaEtkWTkiELZIhoACSKRQMkQLJdKKHBCyRASOaIzQQskQ0gFAtF04IJiRAsEUkDkhDSEShvKICRPQhJEhWKtRjYw9zjnK6w8wUMETp5gxvtPQFPM9r5AGeI0bLUdOOWVrmeysEamhla1pilF4z9XaoUlaayZ5LLCYxtNO0w5OCiUkUz4j4Ju05tORUhNNJv3xH5wmy1xFjkV0lNzcHxZoz7UubO+PH3knJCSZCgclPzZ/x4+8gaZ1vKRd5C5INIg4pKfmzusi7yXNX9ZF3kLaJEQIHIKxzV/WRd5Dmr7eUi7yFtBpkAyKHBWOav6yLvIc1f1kXeQthpor8CgrHNH9ZF3kuaP6yLvJmyRSRXQKsc0f1kXeS5pc+FUQt/mQsNTjzK/BPhgknfssHnJyCsCOkYLue6U9AFgk+Zz27DQGM+K1FGm5ATuYx4Bc5kURggNwfHf8b/ACUSSSsxiorCKE5uTyz/2Q==";

  // js/pdf-metrics.js
  var HELVETICA = [278, 278, 355, 556, 556, 889, 667, 191, 333, 333, 389, 584, 278, 333, 278, 278, 556, 556, 556, 556, 556, 556, 556, 556, 556, 556, 278, 278, 584, 584, 584, 556, 1015, 667, 667, 722, 722, 667, 611, 778, 722, 278, 500, 667, 556, 833, 722, 778, 667, 778, 722, 667, 611, 722, 667, 944, 667, 667, 611, 278, 278, 278, 469, 556, 333, 556, 556, 500, 556, 556, 278, 556, 556, 222, 222, 500, 222, 833, 556, 556, 556, 556, 333, 500, 278, 556, 500, 722, 500, 500, 500, 334, 260, 334, 584, 761, 556, 0, 222, 556, 333, 1e3, 556, 556, 333, 1e3, 667, 333, 1e3, 0, 611, 0, 0, 222, 222, 333, 333, 350, 556, 1e3, 333, 1e3, 500, 333, 944, 0, 500, 667, 278, 333, 556, 556, 556, 556, 260, 556, 333, 737, 370, 556, 584, 333, 737, 333, 400, 584, 333, 333, 333, 556, 537, 278, 333, 333, 365, 556, 834, 834, 834, 611, 667, 667, 667, 667, 667, 667, 1e3, 722, 667, 667, 667, 667, 278, 278, 278, 278, 722, 722, 778, 778, 778, 778, 778, 584, 778, 722, 722, 722, 722, 667, 667, 611, 556, 556, 556, 556, 556, 556, 889, 500, 556, 556, 556, 556, 278, 278, 278, 278, 556, 556, 556, 556, 556, 556, 556, 584, 611, 556, 556, 556, 556, 500, 556, 500];
  var HELVETICA_BOLD = [278, 333, 474, 556, 556, 889, 722, 238, 333, 333, 389, 584, 278, 333, 278, 278, 556, 556, 556, 556, 556, 556, 556, 556, 556, 556, 333, 333, 584, 584, 584, 611, 975, 722, 722, 722, 722, 667, 611, 778, 722, 278, 556, 722, 611, 833, 722, 778, 667, 778, 722, 667, 611, 722, 667, 944, 667, 667, 611, 333, 278, 333, 584, 556, 333, 556, 611, 556, 611, 556, 333, 611, 611, 278, 278, 556, 278, 889, 611, 611, 611, 611, 389, 556, 333, 611, 556, 778, 556, 556, 500, 389, 280, 389, 584, 761, 556, 0, 278, 556, 500, 1e3, 556, 556, 333, 1e3, 667, 333, 1e3, 0, 611, 0, 0, 278, 278, 500, 500, 350, 556, 1e3, 333, 1e3, 556, 333, 944, 0, 500, 667, 278, 333, 556, 556, 556, 556, 280, 556, 333, 737, 370, 556, 584, 333, 737, 333, 400, 584, 333, 333, 333, 611, 556, 278, 333, 333, 365, 556, 834, 834, 834, 611, 722, 722, 722, 722, 722, 722, 1e3, 722, 667, 667, 667, 667, 278, 278, 278, 278, 722, 722, 778, 778, 778, 778, 778, 584, 778, 722, 722, 722, 722, 667, 667, 611, 556, 556, 556, 556, 556, 556, 889, 556, 556, 556, 556, 556, 278, 278, 278, 278, 611, 611, 611, 611, 611, 611, 611, 584, 611, 611, 611, 611, 611, 556, 611, 556];

  // js/pdf.js
  var W2 = 595;
  var H = 842;
  var M = 36;
  var CW = W2 - 2 * M;
  var BOTTOM = H - 48;
  var IN = 15;
  var hex2 = (n3) => [n3 >> 16 & 255, n3 >> 8 & 255, n3 & 255];
  var INK = hex2(1581624);
  var MUTED = hex2(5660794);
  var SOFT = hex2(4410470);
  var ACCENT = hex2(3825608);
  var GREEN = hex2(1202750);
  var RED = hex2(9839674);
  var PANEL = hex2(16054012);
  var LINE = hex2(14475755);
  var TRACK = hex2(14673393);
  var WHITE = hex2(16777215);
  var BAR_GREEN = hex2(1798993);
  var BAR_RED = hex2(11351884);
  var AMBER = hex2(10768136);
  var WASH = { accent: hex2(14411262), inc: hex2(14086114), exp: hex2(16507365), card: hex2(15129851), goal: hex2(16377802), neutral: hex2(15002099) };
  var TONE = { accent: ACCENT, inc: BAR_GREEN, exp: BAR_RED, card: hex2(7620304), goal: AMBER, neutral: MUTED };
  var BARS = [5995488, 4103796, 9134808, 13928763, 13656698, 4035752, 12092696, 11558840, 7313980, 12871743].map(hex2);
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
  var n4 = (v) => String(Math.round(v * 1e5) / 1e5);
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
      if (this.pages === 1) {
        this.y = 30;
        return;
      }
      this.logo(M, 30, 18);
      this.text("Finan+", M + 24, 43, 10.5, INK, { bold: true });
      this.text("Relatório financeiro", M + 63, 43, 10.5, MUTED);
      this.text(`${brDate(this.r.from)} a ${brDate(this.r.to)}`, W2 - M, 43, 10.5, MUTED, { align: "right" });
      this.y = 62;
    }
    finishPage() {
      if (this.pages === 0 || !this.ops) return;
      this.text("Gerado no navegador pelo Finan+ · os dados não saem do aparelho", M, H - 24, 8.5, MUTED);
      this.text(`Página ${this.pages} de ${this.total > 0 ? this.total : this.pages}`, W2 - M, H - 24, 8.5, MUTED, { align: "right" });
      this.out.push(this.ops.join("\n"));
      this.ops = null;
    }
    finish() {
      this.finishPage();
    }
    /** garante espaço vertical h; senão, nova página */
    need(h) {
      if (this.pages === 0 || this.y + h > BOTTOM) this.newPage();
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
      this.ops.push(`BT ${rgb(color, "rg")} /${o.bold ? "F2" : "F1"} ${n2(size)} Tf ${o.track ? n2(o.track) + " Tc " : ""}${n2(xx)} ${n2(H - base2)} Td ${pdfStr(winAnsi(s))} Tj ${o.track ? "0 Tc " : ""}ET`);
    }
    /** número gigante: a letra diminui quando o valor é longo. Devolve o tamanho usado. */
    giant(t, x, base2, max, color, size = 57) {
      this.font(size, true);
      const w = this.measure(t) - 0.03 * size * [...t].length, z = w > max ? size * max / w : size;
      this.text(t, x, base2, z, color, { bold: true, track: -0.03 * z });
      return z;
    }
    /** retângulo branco (ou escuro, no trilho) translúcido sobre o fundo colorido */
    veil(x, y0, w, h, radius, dark = false) {
      if (!this.draw) return;
      this.ops.push(`q /${dark ? "A12" : "A66"} gs`);
      this.rect(x, y0, w, h, dark ? INK : WHITE, radius);
      this.ops.push("Q");
    }
    /** fundo na cor do assunto, no topo da página: 'inicio' ou 'verde' */
    ground(name) {
      if (this.draw) this.ops.push(`/${GROUND_PDF[name].id} sh`);
    }
    logo(x, y0, size) {
      if (!this.draw) return;
      this.ops.push(`q ${this.path(x, y0, size, size, size * 0.24)} W n ${n2(size)} 0 0 ${n2(size)} ${n2(x)} ${n2(H - y0 - size)} cm /Logo Do Q`);
    }
    icon(name, x, y0, size, color, fill = true) {
      if (!this.draw) return;
      const svg = (fill ? FILL[name] : null) ?? ICONS[name] ?? ICONS["more-horiz"];
      this.ops.push(`q ${rgb(color, "rg")} ${n4(size / 256)} 0 0 ${n4(-size / 256)} ${n2(x)} ${n2(H - y0)} cm ${svgToPdf(svg)} f Q`);
    }
    /** bolinha com o ícone cheio no meio */
    dot(name, x, y0, d, color, wash) {
      this.rect(x, y0, d, d, wash, d / 2);
      this.icon(name, x + d * 0.24, y0 + d * 0.24, d * 0.52, color);
    }
    bar(x, y0, w, h, pct3, color, track = TRACK) {
      if (track) this.rect(x, y0, w, h, track, h / 2);
      else this.veil(x, y0, w, h, h / 2, true);
      if (pct3 > 0) this.rect(x, y0, Math.max(h, w * Math.min(100, pct3) / 100), h, color, h / 2);
    }
    chip(t, right, base2, size, color, wash) {
      this.font(size, true);
      const w = this.measure(t) + size * 1.6;
      this.rect(right - w, base2 - size * 1.12, w, size * 1.6, wash, size * 0.8);
      this.text(t, right - w / 2, base2, size, color, { bold: true, align: "center" });
    }
    rect(x, y0, w, h, color, radius = 0) {
      if (!this.draw || w <= 0 || h <= 0) return;
      this.ops.push(`${rgb(color, "rg")} ${this.path(x, y0, w, h, radius)} f`);
    }
    path(x, y0, w, h, radius = 0) {
      const r = Math.min(radius, w / 2, h / 2), X = x, Y = H - y0 - h;
      if (r <= 0) return `${n2(X)} ${n2(Y)} ${n2(w)} ${n2(h)} re`;
      const k = r * 0.5523;
      return `${n2(X + r)} ${n2(Y)} m ${n2(X + w - r)} ${n2(Y)} l ${n2(X + w - r + k)} ${n2(Y)} ${n2(X + w)} ${n2(Y + r - k)} ${n2(X + w)} ${n2(Y + r)} c ${n2(X + w)} ${n2(Y + h - r)} l ${n2(X + w)} ${n2(Y + h - r + k)} ${n2(X + w - r + k)} ${n2(Y + h)} ${n2(X + w - r)} ${n2(Y + h)} c ${n2(X + r)} ${n2(Y + h)} l ${n2(X + r - k)} ${n2(Y + h)} ${n2(X)} ${n2(Y + h - r + k)} ${n2(X)} ${n2(Y + h - r)} c ${n2(X)} ${n2(Y + r)} l ${n2(X)} ${n2(Y + r - k)} ${n2(X + r - k)} ${n2(Y)} ${n2(X + r)} ${n2(Y)} c h`;
    }
    line(x0, y0, x1, y1, color = LINE, w = 0.7) {
      if (!this.draw) return;
      this.ops.push(`${rgb(color, "RG")} ${n2(w)} w ${n2(x0)} ${n2(H - y0)} m ${n2(x1)} ${n2(H - y1)} l S`);
    }
    /** arco (graus, sentido horário a partir das 3 h, como no Canvas do Android) com traço grosso e pontas redondas */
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
      this.ops.push(`${rgb(color, "RG")} ${n2(width)} w 1 J ${parts.join(" ")} S 0 J`);
    }
    ring(x, y0, d, width, pct3, color, track) {
      const r = (d - width) / 2, c = d / 2;
      this.arc(x + c, y0 + c, r, 0, 360, track, width);
      if (pct3 > 0) this.arc(x + c, y0 + c, r, -90, 360 * Math.min(100, pct3) / 100, color, width);
    }
  };
  var money2 = (c) => Money.format(c);
  var pct2 = (v) => String(Math.round(v * 10) / 10).replace(".", ",") + "%";
  var changeText = (cur, prev) => {
    if (!(prev > 0)) return "Sem base no período anterior";
    const v = (cur - prev) * 100 / prev;
    return Math.round(Math.abs(v) * 10) === 0 ? "Igual ao período anterior" : `${pct2(Math.abs(v))} a ${v > 0 ? "mais" : "menos"} que no período anterior`;
  };
  var cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  var count = (n3) => Words.count(n3, "lançamento", "lançamentos");
  function layout(pen, r, s, opt) {
    pen.newPage();
    cover(pen, r, opt.now);
    section(pen, "Para onde foi", "Despesas pagas no período, por categoria.");
    if (!r.expenseByCategory.length) note(pen, "Sem despesas realizadas no período.");
    else categories(pen, r.expenseByCategory, false);
    section(pen, "Mês a mês", r.months.length > 1 ? "Receitas recebidas e despesas pagas em cada mês." : "Receitas recebidas e despesas pagas no mês.", r.months.length > 1 ? 240 : 60);
    if (r.months.length > 1) monthChart(pen, r);
    monthTable(pen, r);
    section(pen, "De onde veio", "Receitas recebidas no período, por categoria.");
    if (!r.incomeByCategory.length) note(pen, "Sem receitas recebidas no período.");
    else categories(pen, r.incomeByCategory, true);
    section(pen, "Maiores despesas", `As ${TOP} maiores despesas pagas do período.`, 100);
    if (!r.topExpenses.length) note(pen, "Sem despesas realizadas no período.");
    else topTable(pen, r.topExpenses);
    section(pen, "Contas e metas", "Saldos de hoje. Não dependem do período.");
    accountsAndGoals(pen, r);
    if (opt.includeTransactions) {
      section(pen, "Lançamentos", `${count(r.txs.length)}, incluindo os pendentes. Pagamentos de fatura aparecem, mas não contam como despesa.`, 90);
      if (!r.txs.length) note(pen, "Nenhum lançamento no período.");
      else txTables(pen, r, s);
    }
    howTo(pen, [
      "Receitas e despesas consideram só o que foi pago ou recebido. O que está pendente aparece em “A receber” e “A pagar”.",
      "Compras no cartão contam na data da compra; o pagamento da fatura não é uma despesa nova.",
      `A comparação usa o período anterior com o mesmo número de dias (${brDate(r.prevFrom)} a ${brDate(r.prevTo)}).`,
      "Média por mês é o valor da categoria dividido pelos meses do período. Meses incompletos contam pela fração de dias."
    ]);
  }
  function cover(pen, r, now) {
    pen.ground("inicio");
    const d = now || /* @__PURE__ */ new Date();
    const ds = `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
    pen.logo(M, 30, 33);
    pen.text("Finan+", M + 42, 52, 15, INK, { bold: true });
    pen.text(`Gerado em ${brDate(ds)} às ${pad2(d.getHours())}:${pad2(d.getMinutes())}`, W2 - M, 50, 9.5, SOFT, { align: "right" });
    pen.text("Relatório financeiro", M + 3, 101, 23, INK, { bold: true });
    pen.text(`${brDate(r.from)} a ${brDate(r.to)} · ${Words.count(r.days, "dia", "dias")}`, M + 3, 120, 11, SOFT);
    pen.text("Saldo do período", M + 3, 152, 12, INK, { bold: true });
    pen.giant(money2(r.balance), M + 2, 209, CW - 6, r.balance < 0 ? RED : INK);
    const rate = r.savingsRate;
    pen.text(rate == null ? "Sem receitas no período." : r.balance < 0 ? "As despesas passaram das receitas." : `Sobraram ${pct2(rate)} do que entrou.`, M + 3, 233, 12, SOFT);
    pen.y = 251;
    const gap = 8, w2 = (CW - gap) / 2, w4 = (CW - 3 * gap) / 4;
    [["Receitas", r.income, changeText(r.income, r.prevIncome), "arrow-upward", GREEN], ["Despesas", r.expense, changeText(r.expense, r.prevExpense), "arrow-downward", RED]].forEach(([l, v, sub, ic, c], i) => {
      const x = M + i * (w2 + gap);
      pen.veil(x, pen.y, w2, 72, 17);
      pen.icon(ic, x + 12, pen.y + 10, 14, c, false);
      pen.text(l, x + 31, pen.y + 21, 10.5, SOFT);
      pen.text(money2(v), x + 12, pen.y + 43, 18, INK, { bold: true, maxW: w2 - 24 });
      pen.text(sub, x + 12, pen.y + 60, 9.5, SOFT, { maxW: w2 - 24 });
    });
    pen.y += 72 + gap;
    if (r.carried != null && r.accumulated != null) {
      [
        ["Saldo anterior", r.carried, `Contas em ${brDate(addDays(r.from, -1))}, com o saldo inicial`],
        ["Saldo acumulado", r.accumulated, `Contas em ${brDate(r.to)}, somando os meses anteriores`]
      ].forEach(([l, v, sub], i) => {
        const x = M + i * (w2 + gap);
        pen.veil(x, pen.y, w2, 64, 17);
        pen.text(l, x + 12, pen.y + 18, 9.5, SOFT);
        pen.text(money2(v), x + 12, pen.y + 37, 15, v < 0 ? RED : INK, { bold: true, maxW: w2 - 24 });
        pen.text(sub, x + 12, pen.y + 53, 9, SOFT, { maxW: w2 - 24 });
      });
      pen.y += 64 + gap;
    }
    [["A receber", money2(r.pendingIncome)], ["A pagar", money2(r.pendingExpense)], ["Média por dia", money2(r.dailyAverage)], ["Lançamentos", String(r.txs.length)]].forEach(([l, v], i) => {
      const x = M + i * (w4 + gap);
      pen.veil(x, pen.y, w4, 50, 17);
      pen.text(l, x + 12, pen.y + 19, 9.5, SOFT);
      pen.text(v, x + 12, pen.y + 37, 13, INK, { bold: true, maxW: w4 - 20 });
    });
    pen.y += 54;
  }
  function section(pen, title, sub, keep = 60) {
    pen.need(52 + keep);
    pen.y += 14;
    pen.text(title, M + 3, pen.y + 16, 15.5, INK, { bold: true });
    pen.y += 22;
    if (sub) {
      pen.text(sub, M + 3, pen.y + 10, 9.5, MUTED, { maxW: CW - 6 });
      pen.y += 15;
    }
    pen.y += 7;
  }
  function note(pen, t) {
    pen.need(44);
    pen.rect(M, pen.y, CW, 40, PANEL, 20);
    pen.text(t, M + IN, pen.y + 24, 10.5, MUTED);
    pen.y += 48;
  }
  function rowsPanel(pen, n3, rowH, row2, o = {}) {
    const pad = o.pad ?? 6, headH = o.head?.h ?? 0;
    for (let i = 0; i < n3; ) {
      pen.need(2 * pad + headH + rowH * Math.min(2, n3 - i));
      const bottom = o.bottom ?? BOTTOM, k = Math.max(1, Math.min(n3 - i, Math.floor((bottom - pen.y - 2 * pad - headH) / rowH)));
      const y = pen.y;
      pen.rect(M, y, CW, 2 * pad + headH + k * rowH, PANEL, Math.min(20, (2 * pad + headH + k * rowH) / 2));
      if (headH) o.head.draw(y + pad, i > 0);
      for (let j = 0; j < k; j++) {
        const ry = y + pad + headH + j * rowH;
        if (j || headH) pen.line(M + IN, ry, W2 - M - IN, ry);
        row2(i + j, ry);
      }
      i += k;
      pen.y = y + 2 * pad + headH + k * rowH + 9;
      if (i < n3) pen.newPage();
    }
  }
  var tableHead = (pen, cols3) => ({ h: 19, draw: (y) => cols3.forEach(([t, x, right]) => pen.text(t, x, y + 13, 8.8, MUTED, { bold: true, align: right ? "right" : "left" })) });
  function categories(pen, rows, income) {
    const colors = catColors(rows.map((x2) => x2.name)), max = rows[0].value;
    const right = W2 - M - IN, x = M + IN + 41;
    rowsPanel(pen, rows.length, 52, (i, y) => {
      const c = rows[i], tone = income ? "inc" : catTone(c.name);
      pen.dot(catIcon(c.name), M + IN, y + 11, 30, TONE[tone], WASH[tone]);
      pen.text(c.name, x, y + 18, 11, INK, { bold: true, maxW: 220 });
      pen.text(money2(c.value), right, y + 18, 11, INK, { bold: true, align: "right" });
      pen.text(pct2(c.percent), right - 88, y + 18, 9.5, MUTED, { align: "right" });
      pen.bar(x, y + 25, right - x, 6, c.value * 100 / max, income ? BAR_GREEN : BARS[+/\d+/.exec(colors.get(c.name))[0]]);
      const sub = `${count(c.count)} · média de ${money2(c.monthlyAverage)} por mês`;
      pen.text(sub, x, y + 43, 9, MUTED);
      if (c.monthlyLimit != null) {
        pen.font(9, false);
        pen.text(` · limite de ${money2(c.monthlyLimit)}${c.overLimit ? ", acima" : ""}`, x + pen.measure(sub), y + 43, 9, c.overLimit ? RED : MUTED, { bold: true });
      }
    });
  }
  var shortMonth = (ym) => MONTHS[ymMonth(ym) - 1].slice(0, 3) + "/" + pad2(ymYear(ym) % 100);
  function monthChart(pen, r) {
    const months = r.months.slice(-MAX_CHART_MONTHS), ch = 150, few = months.length <= 3, cut = r.months.length > months.length;
    const h = ch + (cut ? 84 : 72);
    pen.need(h);
    const max = Math.max(...months.map((m3) => Math.max(m3.income, m3.expense)));
    const step = niceStep(max), top = Math.max(step, Math.ceil(max / step) * step);
    pen.rect(M, pen.y, CW, h, PANEL, 20);
    const left = M + IN, right = W2 - M - IN, y0 = pen.y + 24, y1 = y0 + ch;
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
      pen.rect(x, y1 - foot, bw, foot, color);
      if (few) pen.text(money2(v), x + bw / 2, y1 - bh - 5, 8.5, text, { bold: true, align: "center" });
    };
    months.forEach((m3, i) => {
      const x = x0 + i * slot + slot / 2;
      column(x - bw - gap / 2, m3.income, BAR_GREEN, GREEN);
      column(x + gap / 2, m3.expense, BAR_RED, RED);
      if (months.length <= 12 || i % 2 === 0) pen.text(months.length <= 6 ? cap(MONTHS[ymMonth(m3.ym) - 1]) : shortMonth(m3.ym), x, y1 + 16, months.length <= 6 ? 10 : 7.5, INK, { align: "center" });
    });
    const ly = y1 + 36;
    pen.rect(left, ly - 7, 8, 8, BAR_GREEN, 4);
    pen.text("Receitas", left + 12, ly, 9.5, MUTED);
    pen.rect(left + 70, ly - 7, 8, 8, BAR_RED, 4);
    pen.text("Despesas", left + 82, ly, 9.5, MUTED);
    if (cut) pen.text(`O gráfico mostra os últimos ${months.length} meses. A tabela traz todos.`, left, ly + 13, 8.5, MUTED);
    pen.y += h + 9;
  }
  function monthTable(pen, r) {
    const acc = r.months.some((m3) => m3.accumulated != null), R2 = W2 - M - IN, many = r.months.length > 1;
    const xs = acc ? [R2 - 294, R2 - 196, R2 - 98, R2] : [R2 - 220, R2 - 110, R2];
    const cols3 = [["Mês", M + IN], ["Receitas", xs[0], true], ["Despesas", xs[1], true], ["Saldo", xs[2], true], ...acc ? [["Acumulado", xs[3], true]] : []];
    const rows = r.months.map((m3) => ({ name: cap(brMonthYear(m3.ym)), ...m3 }));
    if (many) rows.push({ name: "Total", income: r.income, expense: r.expense, balance: r.balance, accumulated: null, total: true });
    rowsPanel(pen, rows.length, 27, (i, y) => {
      const m3 = rows[i], b = y + 17.5, bold = !!m3.total;
      pen.text(m3.name, M + IN, b, 10.5, INK, { bold: true });
      pen.text(money2(m3.income), xs[0], b, 10.5, GREEN, { bold, align: "right" });
      pen.text(money2(m3.expense), xs[1], b, 10.5, RED, { bold, align: "right" });
      pen.text(money2(m3.balance), xs[2], b, 10.5, m3.balance < 0 ? RED : INK, { bold: true, align: "right" });
      if (acc && m3.accumulated != null) pen.text(money2(m3.accumulated), xs[3], b, 10.5, m3.accumulated < 0 ? RED : INK, { bold: true, align: "right" });
    }, { head: tableHead(pen, cols3) });
  }
  function topTable(pen, list2) {
    const x = [M + IN, M + 222, M + 325, W2 - M - IN];
    rowsPanel(pen, list2.length, 29, (i, y) => {
      const t = list2[i], b = y + 18.5;
      pen.text(t.desc, x[0], b, 10.5, INK, { bold: true, maxW: 200 });
      pen.text(t.category, x[1], b, 10.5, MUTED, { maxW: 97 });
      pen.text(brDate(t.date), x[2], b, 10.5, MUTED);
      pen.text(money2(t.value), x[3], b, 10.5, INK, { bold: true, align: "right" });
    }, { head: tableHead(pen, [["Descrição", x[0]], ["Categoria", x[1]], ["Data", x[2]], ["Valor", x[3], true]]) });
  }
  function pairs(pen, items, h, draw) {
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
      pen.dot("account-balance", x + 13, y + 13, 32, ACCENT, WHITE);
      pen.text(name, x + 56, y + 23, 10.5, SOFT, { maxW: w - 68 });
      pen.text(money2(bal), x + 56, y + 42, 15, bal < 0 ? RED : INK, { bold: true, maxW: w - 68 });
    });
    if (!r.goals.length) {
      note(pen, "Nenhuma meta cadastrada.");
      return;
    }
    pairs(pen, r.goals, 71, (g, x, y, w) => {
      pen.rect(x, y, w, 71, WASH.goal, 20);
      pen.ring(x + 13, y + 13, 45, 5, g.percent, AMBER, hex2(14667704));
      pen.text(`${g.percent < 100 ? Math.min(99, Math.round(g.percent)) : 100}%`, x + 35.5, y + 39, 9.5, INK, { bold: true, align: "center" });
      pen.text(g.name, x + 69, y + 22, 10.5, SOFT, { maxW: w - 81 });
      pen.text(money2(g.saved), x + 69, y + 41, 15, INK, { bold: true, maxW: w - 81 });
      pen.text(`de ${money2(g.target)}` + (g.deadline ? ` · até ${brDate(g.deadline)}` : ""), x + 69, y + 57, 9.5, SOFT, { maxW: w - 81 });
    });
  }
  function txTables(pen, r, s) {
    const byMonth = /* @__PURE__ */ new Map();
    for (const t of r.txs) {
      const k = ymOf(t.date);
      if (byMonth.has(k)) byMonth.get(k).push(t);
      else byMonth.set(k, [t]);
    }
    const x = [M + 14, M + 53, M + 196, M + 291, M + 371, W2 - M - 14];
    for (const [ym, list2] of byMonth) {
      const balance = r.months.find((m3) => m3.ym === ym)?.balance ?? 0, cols3 = tableHead(pen, [["Data", x[0]], ["Descrição", x[1]], ["Categoria", x[2]], ["Conta ou cartão", x[3]], ["Situação", x[4]], ["Valor", x[5], true]]);
      const head = { h: 36, draw: (y, more) => {
        pen.text(cap(brMonthYear(ym)) + (more ? ", continuação" : ""), x[0], y + 13, 11, INK, { bold: true });
        pen.text(`${count(list2.length)} · saldo de ${money2(balance)}`, x[5], y + 13, 9, MUTED, { align: "right" });
        cols3.draw(y + 18);
      } };
      rowsPanel(pen, list2.length, 16.5, (i, y) => {
        const t = list2[i], b = y + 11.5, payment = !isFlow(t);
        const where = isCard(t) ? card(s, t.cardId)?.name ?? "" : account(s, t.accountId)?.name ?? "";
        const status = isGoal(t) ? t.kind === "expense" ? "Meta" : "Da meta" : isTransfer(t) ? "Transf." : isRefund(t) ? "Estorno" : payment ? "Pag. fatura" : isCard(t) ? "Cartão" : t.paid ? t.kind === "income" ? "Recebido" : "Pago" : t.kind === "income" ? "A receber" : "A pagar";
        pen.text(brDate(t.date).slice(0, 5), x[0], b, 9, MUTED);
        pen.text(t.desc, x[1], b, 9, payment ? MUTED : INK, { bold: !payment, maxW: 138 });
        pen.text(t.category, x[2], b, 9, MUTED, { maxW: 90 });
        pen.text(where, x[3], b, 9, MUTED, { maxW: 75 });
        if (!t.paid && !payment) {
          pen.font(8.2, true);
          pen.chip(status, x[4] + pen.measure(status) + 8.2 * 1.6 - 5, b, 8.2, ACCENT, WASH.accent);
        } else pen.text(status, x[4], b, 9, MUTED, { maxW: 58 });
        const plus = t.kind === "income" || isRefund(t);
        pen.text((plus ? "+ " : "− ") + money2(Math.abs(t.value)), x[5], b, 9, payment ? MUTED : plus ? GREEN : INK, { bold: !payment, align: "right" });
      }, { head });
    }
  }
  function wrapText(s, max, size, bold = false) {
    const lines = [];
    for (const para of String(s).split("\n")) {
      let cur = "";
      for (const word of para.split(" ")) {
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
  function howTo(pen, items) {
    const all = items.map((t) => wrapText(t, CW - 2 * IN - 12, 9.5)), h = 40 + all.reduce((n3, l) => n3 + l.length * 14, 0);
    pen.need(h + 8);
    pen.y += 8;
    pen.rect(M, pen.y, CW, h, WASH.accent, 20);
    pen.text("Como ler este relatório", M + IN, pen.y + 22, 12, INK, { bold: true });
    let y = pen.y + 40;
    for (const lines of all) {
      pen.text("•", M + IN, y, 9.5, SOFT);
      for (const l of lines) {
        pen.text(l, M + IN + 12, y, 9.5, SOFT);
        y += 14;
      }
    }
    pen.y += h;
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
    const uses = (k) => pages.some((p) => p.includes(k));
    const a66 = add("<< /Type /ExtGState /ca 0.66 >>"), a12 = add("<< /Type /ExtGState /ca 0.12 >>");
    const shades = Object.values(GROUND_PDF).filter((g) => uses(`/${g.id} sh`)).map((g) => {
      const m3 = groundMesh(g, W2, H);
      return `/${g.id} ${add(`<< ${m3.dict} /Length ${m3.data.length} >>
stream
${m3.data}
endstream`)} 0 R`;
    });
    const jpeg = atob(LOGO_JPEG);
    const logo = add(`<< /Type /XObject /Subtype /Image /Width ${LOGO_SIZE} /Height ${LOGO_SIZE} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpeg.length} >>
stream
${jpeg}
endstream`);
    const res = `<< /Font << /F1 ${f1} 0 R /F2 ${f2} 0 R >> /ExtGState << /A66 ${a66} 0 R /A12 ${a12} 0 R >> /XObject << /Logo ${logo} 0 R >>${shades.length ? ` /Shading << ${shades.join(" ")} >>` : ""} >>`;
    const kids = [];
    for (const content of pages) {
      const bytes2 = content.length;
      const c = add(`<< /Length ${bytes2} >>
stream
${content}
endstream`);
      kids.push(add(`<< /Type /Page /Parent ${pagesId} 0 R /MediaBox [0 0 ${W2} ${H}] /Resources ${res} /Contents ${c} 0 R >>`));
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
    const count2 = new Pen(0, r, false);
    layout(count2, r, s, o);
    count2.finish();
    const pen = new Pen(count2.pages, r, true);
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
    const d = openSheet({ ground: "gray", title: "Ler fatura ou boleto", subtitle: "O valor e o vencimento saem do PDF ou do código. Você confere antes de salvar.", body });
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
    openSheet({ ground: "gray", title: "Ler fatura ou boleto", body: `<p class="billBusy" role="status"><span class="spinner" aria-hidden="true"></span>Lendo a fatura…</p>` });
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
    const d = openSheet({ ground: "gray", title: "Ler fatura ou boleto", body });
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
    const d = openSheet({ ground: "gray", title: "Ler fatura ou boleto", subtitle: "Confira e ajuste antes de salvar.", body });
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
  var cmp3 = (a, b) => a < b ? -1 : a > b ? 1 : 0;
  var PERSON_STATE = { NONE: "Pagou a despesa", PAID: "Quitado", PARTIAL: "Pagou parte", PENDING: "Pendente" };
  var SHARED_STATE = { OPEN: "Pendente", PARTIAL: "Parcialmente paga", SETTLED: "Quitada" };
  var SPLIT = { EQUAL: "equal", CUSTOM: "custom" };
  var Shared = {
    ...SHARED_LIMITS,
    person: (e, id) => e.people.find((p) => p.id === id) ?? null,
    payer: (e) => Shared.person(e, e.payerId),
    /** partes iguais: reaproveita a divisão das parcelas (o resto dos centavos fica com o primeiro) */
    equalShares: (total, n3) => n3 <= 0 ? [] : Finance.splitInstallments(total, n3),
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
      const toReceive = people.reduce((n3, x) => n3 + x.owed, 0);
      const received = people.reduce((n3, x) => n3 + Math.min(x.paid, x.owed), 0);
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
      return [...seen.values()].sort((a, b) => cmp3(fold2(a), fold2(b)));
    },
    /**
     * Histórico: mais recentes primeiro, com busca (nome, observação, participantes), período, pessoa e situação.
     * f = { query, from, to, person, state (OPEN|PARTIAL|SETTLED ou null = todas) }; [person] sem diferenciar maiúsculas.
     */
    filter(list2, f2 = {}) {
      const q = fold2(String(f2.query ?? "").trim()), who = fold2(String(f2.person ?? "").trim());
      return list2.filter((e) => (!f2.from || e.date >= f2.from) && (!f2.to || e.date <= f2.to) && (!who || e.people.some((p) => fold2(p.name) === who)) && (f2.state == null || Shared.summary(e).state === f2.state) && (!q || fold2(e.name + " " + e.note + " " + e.people.map((p) => p.name).join(" ")).includes(q))).sort((a, b) => cmp3(b.date, a.date) || cmp3(b.id, a.id));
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
  var m = (c) => Money.format(c);
  var R = W2 - M - 15;
  var L = M + 15;
  var stamp = (d) => `${pad2(d.getDate())}/${pad2(d.getMonth() + 1)}/${d.getFullYear()} às ${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
  var TONES2 = ["accent", "card", "inc", "goal"];
  var SharedPen = class extends Pen {
    constructor(o, total, draw) {
      super(total, null, draw);
      this.o = o;
    }
    newPage() {
      this.finishPage();
      this.pages++;
      this.ops = [];
      const first = this.pages === 1, size = first ? 33 : 18;
      if (first) this.ground("verde");
      this.logo(M, 30, size);
      this.text("Finan+", M + size * 1.28, first ? 52 : 43, first ? 15 : 10.5, INK, { bold: true });
      this.text("Comprovante de despesa compartilhada", W2 - M, first ? 50 : 43, 10.5, SOFT, { align: "right" });
      this.y = first ? 78 : 62;
    }
    finishPage() {
      if (this.pages === 0 || !this.ops) return;
      this.text(`Gerado pelo Finan+${this.o.appVersion ? " web " + this.o.appVersion : ""} em ${stamp(this.o.now)}`, M, H - 24, 8.5, MUTED);
      this.text(`Página ${this.pages} de ${this.total || this.pages}`, W2 - M, H - 24, 8.5, MUTED, { align: "right" });
      this.out.push(this.ops.join("\n"));
      this.ops = null;
    }
  };
  function heading(p, t, keep) {
    p.need(34 + keep);
    p.y += 10;
    p.text(t, M + 3, p.y + 14, 15.5, INK, { bold: true });
    p.y += 24;
  }
  function layout2(p, e) {
    const st2 = Shared.summary(e), payer = Shared.payer(e), open = st2.pending > 0;
    p.newPage();
    p.y += 22;
    for (const line2 of wrapText(e.name, CW - 6, 23, true)) {
      p.text(line2, M + 3, p.y, 23, INK, { bold: true, maxW: CW - 6 });
      p.y += 26;
    }
    p.y -= 8;
    p.text(`Data da despesa: ${brDate(e.date)}`, M + 3, p.y, 11, SOFT);
    p.y += 31;
    p.text(open ? "Falta receber" : "Total da despesa", M + 3, p.y, 12, INK, { bold: true });
    p.y += 56;
    p.giant(m(open ? st2.pending : e.total), M + 2, p.y, CW - 6, INK);
    p.y += 18;
    p.bar(M + 3, p.y, CW - 6, 7.5, st2.toReceive > 0 ? st2.received * 100 / st2.toReceive : 100, BAR_GREEN, null);
    p.y += 24;
    p.text(open ? `Já voltaram ${m(st2.received)} de ${m(st2.toReceive)} · ${SHARED_STATE[st2.state]}` : "Quitada: todo mundo já devolveu a sua parte.", M + 3, p.y, 11, SOFT, { maxW: CW - 6 });
    p.y += 13;
    const w = (CW - 16) / 3;
    [["Valor total", m(e.total)], ["Pago por", payer?.name ?? "—"], ["Divisão", e.split === SPLIT.EQUAL ? `Igual, ${e.people.length} pessoas` : "Personalizada"]].forEach(([l, v], i) => {
      const x = M + i * (w + 8);
      p.veil(x, p.y, w, 50, 17);
      p.text(l, x + 12, p.y + 19, 9.5, SOFT);
      p.text(v, x + 12, p.y + 37, 13, INK, { bold: true, maxW: w - 24 });
    });
    p.y += 54;
    heading(p, "Participantes", 80);
    const xs = [L, M + 230, M + 314, M + 398, R];
    rowsPanel(p, st2.people.length, 27, (i, y) => {
      const ps = st2.people[i], b = y + 17.5;
      p.text(ps.person.name, xs[0], b, 10.5, INK, { bold: true, maxW: 140 });
      p.text(m(ps.person.share), xs[1], b, 10.5, INK, { align: "right" });
      p.text(ps.isPayer ? "—" : m(ps.paid), xs[2], b, 10.5, ps.paid > 0 && !ps.isPayer ? GREEN : INK, { align: "right" });
      p.text(ps.isPayer ? "—" : m(ps.remaining), xs[3], b, 10.5, ps.remaining > 0 ? RED : INK, { bold: ps.remaining > 0, align: "right" });
      const [c, wash] = ps.state === "PAID" ? [GREEN, WASH.inc] : ps.state === "PENDING" ? [RED, WASH.exp] : [ACCENT, WASH.accent];
      p.chip(PERSON_STATE[ps.state], xs[4], b, 9, c, wash);
    }, { head: tableHead(p, [["Nome", xs[0]], ["Parte", xs[1], true], ["Devolveu", xs[2], true], ["Falta", xs[3], true], ["Situação", xs[4], true]]) });
    const to = payer?.name ?? "quem pagou";
    const debtors = st2.people.map((x, i) => [x, i]).filter(([x]) => x.remaining > 0);
    heading(p, "Quem deve e quanto", 55);
    if (!debtors.length) {
      p.rect(M, p.y, CW, 40, WASH.inc, 20);
      p.text("Ninguém deve nada: a despesa está quitada.", L, p.y + 24, 10.5, GREEN, { bold: true });
      p.y += 48;
    }
    pairs(p, debtors, 55, ([d, i], x, y, bw) => {
      p.rect(x, y, bw, 55, WASH.exp, 20);
      p.rect(x + 13, y + 14, 27, 27, WHITE, 13.5);
      p.text([...d.person.name.trim()][0]?.toUpperCase() || "?", x + 26.5, y + 32, 12, TONE[TONES2[i % TONES2.length]], { bold: true, align: "center" });
      p.text(`${d.person.name} deve a ${to}`, x + 50, y + 22, 10.5, SOFT, { maxW: bw - 62 });
      p.text(m(d.remaining), x + 50, y + 41, 15, INK, { bold: true, maxW: bw - 62 });
    });
    if (e.payments.length) {
      heading(p, "Pagamentos registrados", 70);
      const list2 = [...e.payments].sort((a, b) => a.date < b.date ? -1 : a.date > b.date ? 1 : a.id < b.id ? -1 : a.id > b.id ? 1 : 0);
      rowsPanel(p, list2.length, 25.5, (i, y) => {
        const pay = list2[i], b = y + 16.5;
        p.text(Shared.person(e, pay.personId)?.name ?? "Participante", L, b, 10.5, INK, { bold: true, maxW: 185 });
        p.text(brDate(pay.date), M + 212, b, 10.5, MUTED);
        p.text(m(pay.value), R, b, 10.5, GREEN, { bold: true, align: "right" });
      }, { head: tableHead(p, [["Quem", L], ["Data", M + 212], ["Valor", R, true]]) });
    }
    if (String(e.note ?? "").trim()) {
      p.need(40);
      p.y += 6;
      p.text("Observação", M + 3, p.y + 10, 11.5, INK, { bold: true });
      p.y += 25;
      for (const line2 of wrapText(e.note, CW - 6, 10.5)) {
        p.need(15);
        p.text(line2, M + 3, p.y, 10.5, SOFT);
        p.y += 15;
      }
      p.y += 6;
    }
    if (e.receipt) {
      p.need(20);
      p.text("Há uma nota fiscal ou comprovante anexado a esta despesa no Finan+.", M + 3, p.y + 8, 9.5, MUTED);
      p.y += 16;
    }
  }
  function renderSharedPdf(e, opt = {}) {
    const o = { now: opt.now || /* @__PURE__ */ new Date(), appVersion: opt.appVersion || "" };
    const count2 = new SharedPen(o, 0, false);
    layout2(count2, e);
    count2.finishPage();
    const p = new SharedPen(o, count2.pages, true);
    layout2(p, e);
    p.finishPage();
    const bytes = assemble(p.out, { title: `Despesa compartilhada: ${e.name}`, producer: `Finan+ web ${o.appVersion}`.trim(), now: o.now });
    return { bytes, pages: p.pages };
  }

  // js/sharedimage.js
  var W3 = 1080;
  var PAD = 56;
  var IN2 = 40;
  var ROW_H = 156;
  var TITLE_H = 71;
  var CARD_TOP = 794;
  var BG = "#F1F4FB";
  var INK2 = "#182238";
  var SOFT2 = "#434C66";
  var MUTED2 = "#56607A";
  var ACCENT2 = "#3A5FC8";
  var GREEN2 = "#125A3E";
  var BAR = "#1B7351";
  var RED2 = "#96243A";
  var TRACK2 = "#DFE5F1";
  var LINE2 = "rgba(24,34,56,.10)";
  var WASH2 = { accent: "#DBE5FE", card: "#E6DCFB", inc: "#D6EFE2", goal: "#F9E7CA", exp: "#FBE1E5" };
  var AVATARS = [[ACCENT2, WASH2.accent], ["#7446D0", WASH2.card], [BAR, WASH2.inc], ["#A44F08", WASH2.goal]];
  var SITE = "finanplus-web.github.io";
  var FONT = 'Roboto, Inter, "Segoe UI", system-ui, -apple-system, sans-serif';
  var imageHeight = (titleLines, people) => CARD_TOP + titleLines * TITLE_H + 83 + people * ROW_H + 218;
  function shareText(e, st2 = Shared.summary(e)) {
    const lines = [`${e.name} — ${Money.format(e.total)} (${brDate(e.date)})`, `Pago por ${Shared.payer(e)?.name ?? "—"}`];
    const debtors = st2.people.filter((x) => x.remaining > 0);
    if (!debtors.length) lines.push("Tudo quitado. Obrigado!");
    else for (const d of debtors) lines.push(`• ${d.person.name}: falta ${Money.format(d.remaining)}`);
    return lines.join("\n");
  }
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
    const st2 = Shared.summary(e), payer = Shared.payer(e), open = st2.pending > 0;
    const img = await loadIcon();
    const canvas = document.createElement("canvas");
    const c0 = canvas.getContext("2d");
    c0.font = `700 62px ${FONT}`;
    const x0 = PAD + 8, x1 = W3 - PAD - 8, inner = x1 - x0;
    const title = wrapLines((s) => c0.measureText(s).width, e.name, inner, 2);
    const h = imageHeight(title.length, st2.people.length);
    canvas.width = W3;
    canvas.height = h;
    const c = canvas.getContext("2d");
    const setFont = (size, weight) => {
      c.font = `${weight} ${size}px ${FONT}`;
    };
    const text = (s, x, y, size, weight, color, align = "left") => {
      setFont(size, weight);
      c.fillStyle = color;
      c.textAlign = align;
      c.textBaseline = "alphabetic";
      c.fillText(s, x, y);
    };
    const box = (x, y, w, bh, r, color) => {
      c.fillStyle = color;
      c.beginPath();
      c.roundRect(x, y, w, bh, r);
      c.fill();
    };
    c.fillStyle = BG;
    c.fillRect(0, 0, W3, h);
    const base2 = c.createLinearGradient(0, 0, 0, 1200);
    base2.addColorStop(0, "#D0EEDF");
    base2.addColorStop(1, BG);
    c.fillStyle = base2;
    c.fillRect(0, 0, W3, 1200);
    const glow = (cx, rx, ry, from, to) => {
      c.save();
      c.translate(cx, 0);
      c.scale(rx, ry);
      const g = c.createRadialGradient(0, 0, 0, 0, 0, 1);
      g.addColorStop(0, from);
      g.addColorStop(1, to);
      c.fillStyle = g;
      c.fillRect(-1, 0, 2, 1);
      c.restore();
    };
    glow(W3, 1080, 1150, "rgba(196,221,255,1)", "rgba(196,221,255,0)");
    glow(0, 1250, 1120, "rgba(180,230,203,1)", "rgba(180,230,203,0)");
    drawIcon(c, img, PAD, 64, 100);
    text("Finan+", PAD + 126, 113, 44, 700, INK2);
    text("Despesa compartilhada", PAD + 126, 150, 30, 400, SOFT2);
    title.forEach((line2, i) => text(line2, x0, 273 + i * TITLE_H, 62, 700, INK2));
    const d = (title.length - 1) * TITLE_H;
    setFont(31, 400);
    text(fit(c, `${brDate(e.date)} · pago por ${payer?.name ?? "—"} · ${e.split === SPLIT.EQUAL ? "dividida igualmente" : "valor de cada um"}`, inner), x0, 323 + d, 31, 400, SOFT2);
    text(open ? "Falta receber" : "Total da despesa", x0, 401 + d, 36, 500, INK2);
    const value = Money.format(open ? st2.pending : e.total);
    setFont(156, 700);
    c.letterSpacing = "-5.4px";
    const big2 = Math.min(156, 156 * inner / c.measureText(value).width);
    c.letterSpacing = `${-0.035 * big2}px`;
    text(value, x0 - 4, 552 + d, big2, 700, INK2);
    c.letterSpacing = "0px";
    const share = st2.toReceive > 0 ? Math.min(1, st2.received / st2.toReceive) : 1;
    box(x0, 603 + d, inner, 20, 10, "rgba(24,34,56,.12)");
    if (share > 0) box(x0, 603 + d, Math.max(20, inner * share), 20, 10, BAR);
    text(open ? `Já voltaram ${Money.format(st2.received)} de ${Money.format(st2.toReceive)}` : "Todo mundo já devolveu a sua parte.", x0, 665 + d, 31, 400, SOFT2);
    const bw = (W3 - 2 * PAD - 40) / 3;
    [
      open ? ["Total", Money.format(e.total)] : ["Recebido", Money.format(st2.received)],
      open ? ["Recebido", Money.format(st2.received)] : ["Pendente", Money.format(st2.pending)],
      ["Situação", SHARED_STATE[st2.state]]
    ].forEach(([l, v], i) => {
      const x = PAD + i * (bw + 20);
      box(x, 698 + d, bw, 140, 40, "rgba(255,255,255,.66)");
      text(l, x + 30, 751 + d, 29, 400, SOFT2);
      setFont(42, 700);
      const size = Math.max(26, Math.min(42, 42 * (bw - 60) / c.measureText(v).width));
      setFont(size, 700);
      text(fit(c, v, bw - 44), x + 30, 804 + d, size, 700, INK2);
    });
    const top = CARD_TOP + title.length * TITLE_H, cardH = 83 + st2.people.length * ROW_H;
    box(PAD, top, W3 - 2 * PAD, cardH, 56, "#fff");
    text(open ? "Quem deve e quanto" : "Quem participou", PAD + IN2, top + 65, 38, 700, INK2);
    st2.people.forEach((ps, i) => row({ c, text, box, setFont }, ps, i, PAD + IN2, W3 - PAD - IN2, top + 73 + i * ROW_H, st2, open));
    const f2 = top + cardH + 86;
    drawIcon(c, img, x0, f2, 76);
    text("Feito com Finan+", x0 + 98, f2 + 31, 32, 700, INK2);
    text("Finanças pessoais livres e privadas", x0 + 98, f2 + 65, 27, 400, MUTED2);
    text(SITE, x1, f2 + 48, 29, 500, ACCENT2, "right");
    return canvas;
  }
  function row({ c, text, box, setFont }, ps, i, x0, x1, top, st2, open) {
    const cx = x0 + 52, cy = top + ROW_H / 2, nameX = x0 + 130;
    if (i) {
      c.strokeStyle = LINE2;
      c.lineWidth = 2;
      c.beginPath();
      c.moveTo(x0, top);
      c.lineTo(x1, top);
      c.stroke();
    }
    const [fg, wash] = AVATARS[i % AVATARS.length];
    c.fillStyle = wash;
    c.beginPath();
    c.arc(cx, cy, 38, 0, Math.PI * 2);
    c.fill();
    if (!ps.isPayer) {
      const part = ps.owed > 0 ? Math.min(1, ps.paid / ps.owed) : 1;
      c.lineWidth = 8;
      c.lineCap = "round";
      c.strokeStyle = TRACK2;
      c.beginPath();
      c.arc(cx, cy, 48, 0, Math.PI * 2);
      c.stroke();
      if (part > 0) {
        c.strokeStyle = BAR;
        c.beginPath();
        c.arc(cx, cy, 48, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * part);
        c.stroke();
      }
      c.lineCap = "butt";
    }
    text([...ps.person.name.trim()][0]?.toUpperCase() || "?", cx, cy + 13, 36, 700, fg, "center");
    const [label, color, pill] = { NONE: ["Pagou", ACCENT2, WASH2.accent], PAID: ["Quitado", GREEN2, WASH2.inc], PARTIAL: ["Pagou parte", ACCENT2, WASH2.accent], PENDING: ["Pendente", RED2, WASH2.exp] }[ps.state];
    setFont(27, 500);
    const pw = c.measureText(label).width + 44;
    box(x1 - pw, cy - 47, pw, 48, 24, pill);
    text(label, x1 - pw / 2, cy - 14, 27, 500, color, "center");
    const amount = ps.isPayer ? `${open ? "recebe" : "recebeu"} ${Money.format(st2.toReceive)}` : ps.remaining > 0 ? `falta ${Money.format(ps.remaining)}` : Money.format(ps.owed);
    text(amount, x1, cy + 40, 34, 700, ps.remaining > 0 ? RED2 : INK2, "right");
    const amountW = c.measureText(amount).width;
    setFont(40, 700);
    text(fit(c, ps.person.name, x1 - pw - 24 - nameX), nameX, cy - 8, 40, 700, INK2);
    const room = x1 - amountW - 24 - nameX, back = `devolveu ${Money.format(ps.paid)}`;
    let sub = ps.isPayer ? `Parte ${Money.format(ps.person.share)}` : `Parte ${Money.format(ps.owed)} · ${back}`;
    setFont(29, 400);
    if (!ps.isPayer && c.measureText(sub).width * 23 / 29 > room) sub = back;
    const size = Math.min(29, 29 * room / c.measureText(sub).width);
    text(sub, nameX, cy + 35, size, 400, MUTED2);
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
    const d = openSheet({ title: "Despesas compartilhadas", subtitle: "Divida uma despesa e acompanhe quem já devolveu a parte dela.", ground: "green", body: listBody(), wide: false });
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
      ${field("Participante", select("shPerson", [["", "Todos"], ...Shared.peopleNames(all).map((n3) => [n3, n3])], LF.person))}</div>` : "";
    return `${giant("A receber", money(pending2), { support: `${money(received)} já recebidos` })}
    ${btn("Nova despesa compartilhada", { act: "sh-new", cls: "primary wide", icon: "add", iconSize: 18 })}
    ${filters}<div id="shList" class="list sharedList" aria-live="polite">${listRows()}</div>`;
  }
  function listRows() {
    const all = list();
    if (!all.length) return `<div class="empty panel"><b>Nenhuma despesa compartilhada ainda</b><span>Registre o mercado, o aluguel da casa de praia ou a conta do restaurante, diga quem pagou e o Finan+ calcula quanto cada pessoa deve devolver.</span></div>`;
    const rows = Shared.filter(all, { query: LF.query, from: LF.from || null, to: LF.to || null, person: LF.person, state: LF.state });
    if (!rows.length) return '<p class="panel pad muted">Nenhuma despesa encontrada com esses filtros.</p>';
    return `<div class="panel txPanel">${rows.map((e) => {
      const st2 = Shared.summary(e);
      return `<button type="button" class="tx sharedRow" data-sh="${attr(e.id)}" aria-label="${attr(`${e.name}, ${money(e.total)}, ${SHARED_STATE[st2.state]}`)}">
      ${toneTile("group", st2.state === "SETTLED" ? "inc" : "goal", 40)}
      <span class="meta"><b>${esc(e.name)}</b><small>${esc(`${brDate(e.date)} · ${paidBy(e)} · ${e.people.length} pessoas`)}</small>
        <small class="${stateCls(st2.state)} txStatus">${esc(SHARED_STATE[st2.state] + (st2.pending > 0 ? ` · falta ${money(st2.pending)}` : ""))}</small></span>
      <span class="amount num">${money(e.total)}</span></button>`;
    }).join("")}</div>`;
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
    const d = openSheet({ title: old ? "Editar despesa" : "Nova despesa compartilhada", subtitle: "Quem pagou, quem divide e quanto cada um deve.", ground: "green", body });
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
        const sum4 = st2.rows.reduce((n3, r) => {
          const v = Money.parse(r.share);
          return n3 + (v != null && v >= 0 ? v : 0);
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
    const d = openSheet({ title: e.name, subtitle: detailSub(e), ground: "green", body: detailBody(e), back: { label: "Despesas compartilhadas", onClick: () => sharedListSheet() } });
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
    const summary = `<section class="sharedSum" aria-label="Resumo da despesa">
    ${giant(st2.pending > 0 ? "Falta receber" : "Tudo recebido", money(st2.pending), { side: `<small>Total <b class="num">${money(e.total)}</b></small>` })}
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
      return `<div class="sharedPay"><span class="meta"><b>${esc(isMe(who) ? "Você" : who)}</b><small>${brDate(p.date)}</small></span><b class="green num">${money(p.value)}</b>
      <button type="button" class="btn icon tiny" data-delpay="${attr(p.id)}" aria-label="${attr(`Excluir pagamento de ${who}`)}">${icon("delete", 20)}</button></div>`;
    }).join("");
    const note3 = String(e.note ?? "").trim() || e.receipt ? `<section class="panel sharedBox">${String(e.note ?? "").trim() ? `<h4 class="formHead">Observação</h4><p class="pre">${esc(e.note)}</p>` : ""}
    ${e.receipt ? `<p class="infoBox">${icon("attach-file", 18)}<span>Há uma nota ou comprovante anexado a esta despesa no Finan+ Android. O arquivo fica só no celular, criptografado.</span></p>` : ""}</section>` : "";
    return `${summary}
    <h4 class="subhead">Quem participa</h4><section class="panel sharedPeople">${people}</section>
    ${pays ? `<h4 class="subhead">Pagamentos registrados</h4><section class="panel sharedBox">${pays}</section>` : ""}
    ${note3}
    <h4 class="subhead">Cobrar</h4><section class="panel sharedBox">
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
  var cmp4 = (a, b) => a < b ? -1 : a > b ? 1 : 0;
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
        const sorted = l.map((t, i) => [t, i]).sort((a, b) => cmp4(a[0].date, b[0].date) || a[1] - b[1]).map((x) => x[0]);
        const pending2 = sorted.filter((t) => !t.paid);
        const pendingCount = pending2.length;
        return {
          name: Debts.baseName(sorted.at(-1).desc) || Debts.CATEGORY,
          parcels: sorted,
          next: pending2[0] ?? null,
          pendingCount,
          pendingTotal: pending2.reduce((n3, t) => n3 + t.value, 0),
          paidCount: sorted.filter((t) => t.paid).length,
          totalCount: Math.max(sorted.length, ...sorted.map((t) => t.parcelTotal)),
          done: pendingCount === 0
        };
      });
      return out.sort((a, b) => a.done - b.done || cmp4(a.next?.date ?? "￿", b.next?.date ?? "￿") || cmp4(a.name, b.name));
    },
    /** "1 dívida · parcela de R$ 121,40 em 13/11"; sem dívidas abertas: null. */
    summary(s, hide) {
      const open = Debts.list(s).filter((d) => !d.done);
      if (!open.length) return null;
      const n3 = Words.count(open.length, "dívida", "dívidas");
      let next = null;
      for (const d of open) if (d.next && (!next || d.next.date < next.date)) next = d.next;
      if (!next) return n3;
      const v = hide ? "R$ ••••" : Money.format(next.value);
      const dm6 = `${next.date.slice(8, 10)}/${next.date.slice(5, 7)}`;
      return open.length === 1 ? `${n3} · parcela de ${v} em ${dm6}` : `${n3} · próxima parcela de ${v} em ${dm6}`;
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
  var cmp5 = (a, b) => a < b ? -1 : a > b ? 1 : 0;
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
    recentCategories(txs, kind, available, n3 = 4) {
      const ok2 = /* @__PURE__ */ new Map();
      for (const c of available) ok2.set(Text.fold(c), c);
      const out = [];
      const list2 = txs.map((t, i) => [t, i]).filter(([t]) => t.kind === kind && isFlow(t) && !isBlank2(t.category)).sort((a, b) => cmp5(b[0].date, a[0].date) || b[1] - a[1]);
      for (const [t] of list2) {
        const c = ok2.get(Text.fold(t.category));
        if (c != null && !out.includes(c)) out.push(c);
        if (out.length >= n3) break;
      }
      return out;
    },
    /**
     * Sugestões de descrição: as mais usadas do tipo (empate: a mais recente), sem repetir. Descrição igual à
     * categoria não entra (é o que o app grava quando a descrição fica em branco).
     */
    descriptionSuggestions(txs, kind, n3 = 8) {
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
        for (const x of g) if (cmp5(x[0].date, last[0].date) > 0 || x[0].date === last[0].date && x[1] > last[1]) last = x;
        return { desc: last[0].desc.trim(), count: g.length, date: last[0].date, index: last[1] };
      }).sort((a, b) => b.count - a.count || cmp5(b.date, a.date) || b.index - a.index).slice(0, n3).map((x) => x.desc);
    }
  };

  // js/moneyview.js
  var HIDDEN = "R$ ••••";
  var dm = (d) => `${d.slice(8, 10)}/${d.slice(5, 7)}`;
  var cmp6 = (a, b) => a < b ? -1 : a > b ? 1 : 0;
  var MoneyView = {
    /** faixa da barra de uso do limite */
    BAND: { NORMAL: "NORMAL", ALERT: "ALERT", CRITICAL: "CRITICAL" },
    /** singular ou plural (pt-BR: só 1 é singular) */
    plural: (n3, one2, many) => n3 === 1 ? one2 : many,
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
      inAccounts: s.accounts.reduce((n3, a) => n3 + Finance.accountBalance(s, a), 0),
      inGoals: s.goals.reduce((n3, g) => n3 + g.saved, 0),
      openInvoices: MoneyView.cards(s, today2).reduce((n3, r) => n3 + r.open, 0)
    }),
    /** quanto saiu desta conta para metas e ainda não voltou (lançamentos de reserva da conta) */
    reservedFrom: (s, account2) => Math.max(0, s.txs.filter((t) => isGoal(t) && t.accountId === account2.id).reduce((n3, t) => n3 + (t.kind === "expense" ? t.value : -t.value), 0)),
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
      const total = hide ? HIDDEN : Money.format(goals.reduce((n3, g) => n3 + g.saved, 0));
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
      const total = hide ? HIDDEN : Money.format(s.accounts.reduce((n3, a) => n3 + Finance.accountBalance(s, a), 0));
      return `Contas · ${total}` + (s.accounts.length > 1 ? ` · ${s.accounts.length} contas` : "");
    },
    /** cabeçalho recolhido de Cartões: "Cartões · 3 · R$ 979,39 em faturas" */
    cardsCollapsed(s, today2, hide) {
      const total = hide ? HIDDEN : Money.format(MoneyView.cards(s, today2).reduce((n3, r) => n3 + r.open, 0));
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
      const n3 = HomeAdvice.nextIncome(s, today2);
      if (n3) return `Próximo: ${hide ? HIDDEN2 : Money.format(n3.amount)} em ${dm2(n3.date < today2 ? today2 : n3.date)}`;
      return Finance.monthFlow(s, ymOf(today2)).income > 0 ? "Tudo recebido este mês" : "Nada a receber este mês";
    },
    /** linha de apoio de "Falta pagar": "2 contas até 30/11" ou "Tudo pago neste mês" */
    payNote(s, today2) {
      const ym = ymOf(today2), n3 = HomeAdvice.monthBills(s, ym, today2).length;
      return n3 ? `${Words.count(n3, "conta", "contas")} até ${dm2(ymLast(ym))}` : "Tudo pago neste mês";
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
      const total = hide ? HIDDEN2 : Money.format(goals.reduce((n3, g) => n3 + g.saved, 0));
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
        const plan = Finance.goalPlan(s, g, today2);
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
    catsTab: (kind, n3) => `${kind === "income" ? "Receitas" : "Despesas"} · ${n3}`
  };

  // js/anticipatesheet.js
  function anticipateSheet(txId) {
    const s = ctx.state, today2 = ctx.today, future = Ops.futureParcels(s, txId, today2), t = s.txs.find((x) => x.id === txId), c = t && card(s, t.cardId);
    if (!future.length || !c) return notice("Antecipar parcelas", "Esta compra não tem parcelas em faturas futuras para antecipar.");
    const max = future.length, open = brMonthYear(Finance.invoiceYm(c, today2)), name = Ops.parcelBase(t.desc);
    const fmt = (n3) => `${n3} de ${max}`;
    let count2 = max;
    const body = `<form id="f" novalidate><div id="antOut" aria-live="polite"></div>
    <div class="formCard">${stepper("count", "Parcelas a antecipar", count2, 1, max, fmt)}<p class="muted small" id="antWhich"></p></div>
    ${field("Desconto recebido (R$)", moneyInput("discount"), { hint: "O app do banco mostra o desconto ao antecipar. Ele entra como estorno no cartão, na mesma categoria. Deixe em branco se não teve desconto." })}
    <div class="formCard">${check("payNow", "Pagar agora com o saldo da conta", !!ctx.device.payNowCards?.[c.id], { sub: " " })}</div>
    <div id="antAcc">${selectField("accountId", "Pago com a conta", s.accounts.map((a) => [a.id, a.name, "account-balance"]), (account(s, t.accountId) ?? s.accounts[0]).id)}</div>
    <div class="sheetActions">${btn(" ", { submit: true, cls: "primary", id: "antOk" })}</div></form>`;
    const d = openSheet({ ground: "card", title: "Antecipar parcelas", subtitle: `${name} · ${c.name}. Como no app do banco: as últimas parcelas vão para a fatura aberta e o desconto entra junto.`, body, focus: "[data-close]" });
    const f2 = d.querySelector("#f");
    const sync = () => {
      const chosen = future.slice(-count2), sum4 = chosen.reduce((n3, x) => n3 + x.value, 0), typed2 = Money.parse(f2.discount.value);
      const off = typed2 != null && typed2 >= 0 && typed2 < sum4 ? typed2 : 0, now = f2.payNow.checked, nums = chosen.map((x) => x.parcelN).filter((n3) => n3 > 0);
      d.querySelector("#antOut").innerHTML = giant(now ? "Sai da conta hoje" : `Na fatura de ${open}`, money(sum4 - off), { support: off > 0 ? esc(`${money(sum4)} − ${money(off)} de desconto`) : "" });
      d.querySelector("#antWhich").textContent = nums.length ? `${nums.length === 1 ? `Parcela ${nums[0]}` : `Parcelas ${nums[0]} a ${nums.at(-1)}`} de ${t.parcelTotal} · ${money(sum4)}` : "";
      d.querySelector(".switchRow small").textContent = now ? "Sai da conta hoje e o limite do cartão volta." : `Fica na fatura de ${open} e sai da conta quando você pagar a fatura.`;
      d.querySelector("#antAcc").hidden = !now || s.accounts.length < 2;
      d.querySelector("#antOk span").textContent = count2 === 1 ? "Antecipar 1 parcela" : `Antecipar ${count2} parcelas`;
    };
    bindStepper(d, "count", fmt, (v) => {
      count2 = v;
      sync();
    });
    f2.addEventListener("input", sync);
    f2.addEventListener("change", sync);
    sync();
    f2.onsubmit = (e) => {
      e.preventDefault();
      const before = ctx.state, now = f2.payNow.checked;
      const r = Ops.anticipateParcels(before, txId, count2, f2.discount.value, ctx.today, now, f2.accountId.value);
      if (!r.ok) return notice(r.title, r.message);
      ctx.setDevice({ payNowCards: { ...ctx.device.payNowCards, [c.id]: now } });
      ctx.replace(r.state);
      const after = ctx.state;
      closeSheet();
      toast(count2 === 1 ? "1 parcela antecipada" : `${count2} parcelas antecipadas`, 6e3, ctx.remote ? {} : { action: "Desfazer", onAction: () => {
        if (ctx.state === after) ctx.replace(before);
        else notice("Não foi possível desfazer", "Os dados mudaram depois da antecipação.");
      } });
    };
  }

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
      <h2 id="sheetTitle" class="txTitle">${esc(title())}</h2>
      <div class="topPill">${t ? "" : `<button type="button" class="txBill" id="txBill" aria-label="Ler boleto">${icon("barcode", 22)}</button>`}<button type="button" class="txClose" data-close aria-label="Fechar">${icon("close", 22)}</button></div>
    </header>
    <form id="txForm" class="txBody" novalidate>
      ${segmented("kind", [["expense", "Despesa", "arrow-downward"], ["income", "Receita", "arrow-upward"]], st2.kind, { label: "Tipo do lançamento", cls: "txKind" })}
      <label class="amountBox" for="txAmount"><span class="fLabel" id="txAsk">Quanto foi?</span>
        <span class="amountRow"><span class="cur" aria-hidden="true">R$</span><input id="txAmount" name="amount" inputmode="decimal" autocomplete="off" placeholder="0,00" maxlength="22" value="${attr(st2.amount)}" aria-label="Valor em reais" aria-describedby="txAmtErr"></span>
        <small class="amtErr" id="txAmtErr" role="alert"></small></label>
      <section class="panel pad txCard"><h3 class="fLabel" id="txCatLabel">Categoria</h3><div class="catTiles" id="txCats" role="group" aria-labelledby="txCatLabel"></div>
      <small class="muted catTip">Não achou a categoria? Toque em Todas para buscar ou criar uma nova.</small></section>
      <section class="panel pad txCard">
      <h3 class="fLabel" id="txDateLabel">Data</h3><div class="chipRow" id="txDates" role="group" aria-labelledby="txDateLabel"></div>
      <input type="date" id="txDate" class="txDateInput" value="${attr(st2.date)}" aria-label="Escolher a data" hidden>
      <label class="fLabel" for="txDesc">Descrição (opcional)</label>
      <input id="txDesc" name="desc" class="txDesc" maxlength="${Ops.TX_DESC_MAX ?? 200}" autocomplete="off" placeholder="Ex.: mercado da semana" value="${attr(st2.desc)}">
      <div class="sugRow" id="txSug" role="group" aria-label="Descrições mais usadas"></div>
      <div id="catHint"></div>
      <label class="fLabel" for="txNote">Anotações (opcional)</label>
      <textarea id="txNote" name="note" class="txDesc txNote" rows="2" maxlength="${NOTE_MAX}" placeholder="Ex.: troca combinada com a loja até 20/12" aria-describedby="txNoteCount">${esc(st2.note)}</textarea>
      <small class="muted small txNoteCount" id="txNoteCount" aria-live="polite"></small></section>
      <section class="moreCard panel">
        <button type="button" class="moreHead" id="txMoreBtn" aria-expanded="false" aria-controls="txMore">${toneTile("tune", "neutral", 40)}<span><b>Mais opções</b><small id="txMoreSum"></small></span>${icon("expand-more", 22)}</button>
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
      ${t && Ops.futureParcels(s, t.id, today2).length ? btn("Antecipar parcelas", { id: "txAnticipate", cls: "quiet wide", icon: "credit-card", iconSize: 18 }) : ""}
      ${t ? `<div class="txDanger">${dangerText("Excluir lançamento", { id: "txDelete" })}</div>` : ""}
    </form>
    <footer class="txFoot"><button type="submit" form="txForm" class="btn primary txSave" id="txSave"></button></footer>
  </div>`;
    const d = openSheet({ raw: true, cls: "txSheet", ground: refundCard ? "card" : init.kind === "income" ? "green" : "red", body, canClose, focus: t ? ".txClose" : "#txAmount" });
    const f2 = d.querySelector("#txForm"), amt = d.querySelector("#txAmount"), descEl = d.querySelector("#txDesc");
    const drawCats = () => {
      const all = choicesOf(st2.kind), cur = TxForm.displayCategory(st2.category);
      const list2 = [...new Set([cur, ...TxForm.recentCategories(s.txs, st2.kind, all, 4), ...all].filter((c) => String(c ?? "").trim()))].slice(0, 4);
      d.querySelector("#txCats").innerHTML = list2.map((c) => `<button type="button" class="catTile${c === cur ? " on" : ""}" data-cat="${attr(c)}" aria-pressed="${c === cur}"><span class="catTileIc t-${catTone(c)}">${icon(catIcon(c), 24, "fill")}</span><span class="catTileName">${esc(Words.ordinal(c))}</span></button>`).join("") + `<button type="button" class="catTile" id="txAllCats" aria-haspopup="dialog"><span class="catTileIc t-neutral">${icon("more-horiz", 24)}</span><span class="catTileName">Todas</span></button>`;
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
      d.dataset.ground = refund() ? "card" : isExp() ? "red" : "green";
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
        create: { label: (n3) => `Criar categoria “${n3}”`, newLabel: "Nova categoria", newSub: "Crie aqui, sem perder o que você já preencheu", placeholder: "Nome da nova categoria" }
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
      const n3 = [...noteEl.value].length;
      noteCount.textContent = n3 >= NOTE_MAX * 0.8 ? `${n3} de ${NOTE_MAX} caracteres` : "";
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
    d.querySelector("#txAnticipate")?.addEventListener("click", async () => {
      if (await canClose()) anticipateSheet(t.id);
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
    const firstCard = Features.visible(ctx.state, "cartoes") ? ctx.state.cards[0] : null;
    const due2 = firstCard ? MoneyView.cards(ctx.state, ctx.today).find((r) => r.invoice) : null;
    const attrs = (act, kind) => `data-choice="${act}"${kind ? ` data-kind="${kind}"` : ""}`;
    const block = (act, kind, ic, tone, title, sub) => `<button type="button" class="tile2 w-${tone}" ${attrs(act, kind)}><span class="tileTop"><span class="tileDot t-${tone}" aria-hidden="true">${icon(ic, 20, "fill")}</span></span><span class="tileTxt"><b>${esc(title)}</b><small>${esc(sub)}</small></span></button>`;
    const row2 = (act, ic, tone, title, sub) => `<button type="button" class="pRow" ${attrs(act)}>${toneTile(ic, tone, 40)}<span class="meta"><b>${esc(title)}</b><small>${esc(sub)}</small></span>${icon("chevron-right", 18, "chev")}</button>`;
    const d = openSheet({ title: "Adicionar", subtitle: "Dica: segure o + para lançar uma despesa direto.", body: `<div class="stack"><div class="tileGrid">
    ${block("tx", "expense", "arrow-downward", "exp", "Despesa", "Dinheiro que saiu")}${block("tx", "income", "arrow-upward", "inc", "Receita", "Dinheiro que entrou")}
    ${block("transfer", "", "transfer", "accent", "Transferência", "De uma conta para outra")}${block("bill", "", "barcode", "neutral", "Ler boleto ou fatura", "PDF, linha digitável ou Pix")}</div>
    <section class="panel">${due2 ? row2("invoice", "credit-card", "card", "Pagar fatura", due2.card.name) : ""}
    ${firstCard ? row2("refund", "north-east", "card", "Estorno no cartão", "Valor devolvido na fatura") : ""}
    ${Features.visible(ctx.state, "recorrencias") ? row2("recurring", "repeat", "accent", "Nova recorrência", "Configure uma movimentação que se repete") : ""}
    ${Features.visible(ctx.state, "compartilhadas") ? row2("shared", "group", "inc", "Despesa compartilhada", "Divida uma conta e veja quem já pagou") : ""}</section></div>` });
    d.querySelectorAll("[data-choice]").forEach((b) => b.onclick = () => {
      const c = b.dataset.choice;
      if (c === "recurring") recurringEditor();
      else if (c === "shared") sharedEditor();
      else if (c === "transfer") transferEditor();
      else if (c === "invoice") payInvoiceEditor(due2.card.id);
      else if (c === "refund") txScreen("expense", null, { refundCard: firstCard.id });
      else if (c === "bill") billImportSheet();
      else txEditor(b.dataset.kind);
    });
  }
  function paidInvoiceField(s, t) {
    const c = card(s, t.cardPayment);
    if (!c) return "";
    const months = new Set(Finance.cardStatus(s, c, today()).invoices.map((i) => i.ym));
    if (t.invoice != null) months.add(t.invoice);
    return selectField("paidInvoice", "Fatura paga", [
      ["", "Automática (a mais antiga em aberto)"],
      ...[...months].sort((a, b) => b - a).map((ym) => [ym, `${monthAndYear(ym)} · vence ${brDate(Finance.invoiceDue(c, ym))}`])
    ], t.invoice ?? "");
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
        ${isPayment ? paidInvoiceField(s, t) : ""}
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
    const d = openSheet({ ground: isPayment ? "card" : "blue", title: titleOf(), subtitle: subOf(), body });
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
        recurring: !!f2.recurring?.checked,
        ...v.paidInvoice === void 0 ? {} : { invoice: v.paidInvoice ? +v.paidInvoice : null, invoiceSet: true }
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
    const d = openSheet({ ground: "blue", title: "Período e filtros", subtitle: "O período também vale para o Resumo.", body });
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
    const s = ctx.state, g = id ? s.goals.find((x) => x.id === id) : null, many = s.accounts.length > 1;
    if (id && !g) return;
    const acc0 = g ? GoalMonths.account(s, g).id : s.accounts[0].id;
    const fixed = !!(g && ctx.remote), canMove = g && !(fixed && g.outside);
    const start0 = !g && pre?.start > 0 ? Money.input(pre.start) : "";
    const body = `<form id="f" novalidate>
    <div class="formCard valueCard">${field("Quanto quer juntar (R$)", moneyInput("target", g ? Money.input(g.target) : pre?.target > 0 ? Money.input(pre.target) : ""))}</div>
    ${field("Nome", input("name", g?.name ?? pre?.name ?? "", { max: 60 }))}
    <div class="row2">${field("Por mês (R$)", moneyInput("monthly", g?.monthly > 0 ? Money.input(g.monthly) : !g && pre?.monthly > 0 ? Money.input(pre.monthly) : ""))}
    ${field("Prazo (opcional)", input("deadline", g?.deadline ?? "", { type: "date" }))}</div>
    <div${fixed ? " hidden" : ""}><h4 class="fLabel" id="whereLabel">Onde você guarda</h4><div class="choices" role="radiogroup" aria-labelledby="whereLabel">
      ${choice("where", "in", !g?.outside, many ? "Sai da conta" : `Sai de ${s.accounts[0].name}`, "Ao marcar o mês, o valor sai do saldo.")}
      ${choice("where", "out", !!g?.outside, "Guardo por fora", "Cofrinho ou outro banco. O saldo não muda.")}</div></div>
    <div id="goalAccWrap"${many ? "" : " hidden"}>${selectField("accountId", "Conta", accOpts(s), acc0)}</div>
    ${g ? "" : field("Começar com (opcional)", moneyInput("move", start0)) + '<p class="muted small" id="startNote" hidden></p>'}
    <div id="goalEnd" aria-live="polite"></div>
    ${canMove ? `<div class="formCard"><h4 class="formHead">Guardar ou retirar agora</h4>${field("Valor (R$)", moneyInput("move", "", "Ex.: 100 ou -50"), { hint: "Valor negativo retira da meta." })}
      <div id="moveBox" hidden><label class="switchRow"><span><b id="fromLabel">Tirar da conta</b><small id="fromSub"></small></span><input type="checkbox" role="switch" name="fromAccount"${g.outside ? "" : " checked"}></label></div></div>` : ""}
    ${actions(g ? "Salvar" : "Criar meta", g ? "Excluir meta" : null)}</form>`;
    const d = openSheet({ ground: "goal", title: g ? "Editar meta" : "Criar meta", subtitle: g ? `Guardado até agora: ${money(g.saved)}` : "Dê um nome e um valor ao seu objetivo.", body });
    const f2 = d.querySelector("#f"), out = () => f2.where.value === "out";
    const accName = () => (account(s, f2.accountId.value) ?? s.accounts[0]).name;
    const sync = () => {
      const mv = f2.move ? Money.parse(f2.move.value) : null;
      let showAcc = !out();
      if (g && f2.fromAccount) {
        const on = f2.fromAccount.checked, withdraw = mv != null && mv < 0, moving = mv != null && mv !== 0;
        d.querySelector("#moveBox").hidden = !moving;
        d.querySelector("#fromLabel").textContent = withdraw ? "Devolver para a conta" : "Tirar da conta";
        d.querySelector("#fromSub").textContent = on ? withdraw ? "O valor volta para o saldo da conta." : "O valor sai do saldo da conta, mas não conta como despesa." : "Só o valor guardado na meta muda; o saldo da conta continua igual.";
        showAcc = showAcc || moving && on;
      }
      d.querySelector("#goalAccWrap").hidden = !many || !showAcc;
      const note3 = d.querySelector("#startNote");
      if (note3) {
        note3.hidden = !(mv > 0);
        note3.textContent = out() ? "A meta já começa com esse valor." : `Esse valor sai de ${accName()} ao criar a meta.`;
      }
      const t = Money.parse(f2.target.value) || 0, m3 = Money.parse(f2.monthly.value) || 0, begin = g ? g.saved : Math.max(0, mv || 0);
      let html = "";
      if (t > begin && m3 > 0) {
        const draft = g ? { ...g, target: t, monthly: m3, deadline: f2.deadline.value || null } : { id: "-", target: t, saved: begin, monthly: m3, deadline: f2.deadline.value || null, marks: begin > 0 ? { [ymOf(today())]: begin } : {} };
        const plan = Finance.goalPlan(s, draft, today());
        if (plan.eta != null) html = `<section class="panel pad w-goal goalEnd"><small>Termina em</small><b>${esc(Simulator.monthYear(plan.eta))}</b><small class="${plan.late ? "red" : ""}">${plan.late ? "Passa do prazo. " : ""}${out() ? "Marcar o mês não mexe no saldo." : `Cada mês marcado tira ${esc(money(m3))} do saldo.`}</small></section>`;
      }
      d.querySelector("#goalEnd").innerHTML = html;
    };
    f2.addEventListener("input", sync);
    f2.addEventListener("change", (e) => {
      if (e.target.name === "where" && f2.fromAccount) f2.fromAccount.checked = !out();
      sync();
    });
    sync();
    guard(f2, async (v) => {
      const mv = Money.parse(v.move ?? ""), outside = v.where === "out", from = !!f2.fromAccount?.checked, moving = !!mv && from;
      if (!g && !outside && mv > 0) {
        const acc = account(s, v.accountId) ?? s.accounts[0], balance = Finance.accountBalance(s, acc), free = GoalView.free(s, acc.id, today());
        const warn = mv > balance ? ` A conta ficaria negativa em ${money(mv - balance)}.` : mv > free ? ` Vão faltar ${money(mv - free)} para as contas que ainda vencem neste mês.` : "";
        if (!await ask(`Guardar ${money(mv)} agora?`, `O valor sai de ${acc.name} e vai para a meta.${warn}`, { ok: "Guardar e criar", danger: mv > balance })) return;
      }
      const before = ctx.state;
      if (!apply(
        Ops.saveGoal(before, g?.id ?? null, v.name, v.target, v.move ?? "", v.deadline || null, v.monthly, from, v.accountId || "", today(), fixed ? null : outside),
        g && moving ? mv > 0 ? "Valor guardado na meta" : "Valor devolvido para a conta" : g ? "Meta salva" : "Meta criada"
      )) return;
      const made = g ? null : ctx.state.goals.find((x) => !before.goals.some((y) => y.id === x.id));
      if (made) ctx.go("money", { page: "meta", id: made.id });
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
    const d = openSheet({ ground: "goal", title: saved ? "Guardado na meta" : "Retirado da meta", subtitle: goal?.name ?? "Meta excluída", body });
    d.querySelector("#openGoal")?.addEventListener("click", () => {
      closeSheet();
      ctx.go("money", { page: "meta", id: goal.id });
    });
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
    const d = openSheet({ ground: "blue", title: l ? "Editar transferência" : "Transferência entre contas", subtitle: l ? Transfers.route(s, l) : "Mova dinheiro entre as suas contas.", body });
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
  var IN_TOTAL = {
    true: "O saldo desta conta entra no Saldo atual e no Previsto do Início.",
    false: "Isolada: o saldo desta conta fica fora do Saldo atual e do Previsto do Início. Ela continua em Meu dinheiro, e os lançamentos dela contam normalmente."
  };
  function accountEditor(id = null) {
    const s = ctx.state, a = id ? account(s, id) : null, on0 = !(a && isIsolated(a));
    const body = `<form id="f" novalidate>${field("Nome", input("name", a?.name ?? "", { max: 40 }))}
    ${field("Saldo inicial (R$)", moneyInput("initial", a ? Money.input(a.initial) : "0,00"))}
    <div class="formCard">${check("inTotal", "Contar no Saldo atual", on0, { sub: IN_TOTAL[on0] })}</div>
    <p class="muted small">Bom para reserva, investimento, vale-refeição ou dinheiro de outra pessoa. Ligar de novo volta a somar, sem mudar nada. Para juntar com um objetivo, use as metas.</p>${actions("Salvar", a && s.accounts.length > 1 ? "Excluir conta" : null)}</form>`;
    const d = openSheet({ ground: "blue", title: a ? "Editar conta" : "Nova conta", subtitle: "O saldo inicial entra no saldo atual.", body });
    const sw = d.querySelector("input[name=inTotal]");
    sw.onchange = () => {
      d.querySelector(".switchRow small").textContent = IN_TOTAL[sw.checked];
    };
    guard(d.querySelector("#f"), (v) => apply(Ops.saveAccount(ctx.state, a?.id ?? null, v.name, v.initial, sw.checked), "Conta salva"));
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
    const d = openSheet({ ground: "card", title: c ? "Editar cartão" : "Novo cartão", subtitle: "Compras feitas após o dia de fechamento entram na fatura seguinte.", body });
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
  var PAY_SHOWN = 3;
  var monthAndYear = (ym) => `${brMonth(ym)[0].toUpperCase()}${brMonth(ym).slice(1)} de ${ymYear(ym)}`;
  var dm3 = (d) => brDate(d).slice(0, 5);
  function payInvoiceEditor(cardId, due2 = null) {
    const s = ctx.state, c = card(s, cardId), st2 = c && Finance.cardStatus(s, c, today());
    if (!st2?.current) return notice("Fatura", "Não há fatura em aberto neste cartão.");
    const open = st2.invoices.filter((i) => i.open > 0), several = open.length > 1;
    let inv = open.find((i) => i.due === due2) ?? st2.current, all = open.length <= PAY_SHOWN + 1;
    const rows = () => open.filter((i, n3) => all || n3 < PAY_SHOWN || i === inv).map((i) => `<label class="payPick"><input type="radio" name="invoice" value="${i.ym}"${i === inv ? " checked" : ""}>
      <span><b>${esc(monthAndYear(i.ym))}</b><small>vence ${dm3(i.due)} · ${i.closed ? "fechou" : "fecha"} ${dm3(i.close)}</small></span><b class="num">${money(i.open)}</b></label>`).join("") + (all ? "" : btn(`Mostrar as ${open.length} faturas`, { cls: "quiet wide", id: "payAll" }));
    const body = `<form id="f" novalidate>
    ${several ? `<h4 class="fLabel" id="whichLabel">Qual fatura?</h4><div class="panel payPicks" id="payRows" role="radiogroup" aria-labelledby="whichLabel"></div>` : ""}
    <h4 class="fLabel">Quanto vai pagar?</h4>${segmented("howMuch", [["whole", "Valor integral"], ["other", "Outro valor"]], "whole", { label: "Quanto vai pagar?" })}
    <div class="formCard valueCard">${field("Valor pago (R$)", moneyInput("value", Money.input(inv.open)))}</div>
    <div id="payBefore"></div>
    ${selectField("accountId", "Pago com a conta", accOpts(s), s.accounts[0].id)}
    ${field("Data do pagamento", input("date", today(), { type: "date" }))}
    <div id="payAfter" aria-live="polite"></div>${actions("Registrar pagamento")}</form>`;
    const d = openSheet({ ground: "card", title: "Pagar fatura", subtitle: several ? c.name : `${c.name} · fatura de ${brMonthLabel(inv.ym)} · vence ${brDate(inv.due)} · em aberto ${money(inv.open)}`, body });
    const f2 = d.querySelector("#f");
    let whole = true;
    const setWhole = (on) => {
      whole = on;
      d.querySelectorAll('[data-seg="howMuch"] [role=radio]').forEach((b) => {
        const v = b.dataset.v === "whole" === on;
        b.setAttribute("aria-checked", v);
        b.tabIndex = v ? 0 : -1;
      });
    };
    const draw = () => {
      const before = open.filter((i) => i.ym < inv.ym), month2 = brMonth(inv.ym), value = Money.parse(f2.value.value);
      d.querySelector("#payBefore").innerHTML = !before.length ? "" : `<p class="infoBox warn">${icon("warning", 18)}<span>${esc((before.length === 1 ? `A fatura de ${brMonth(before[0].ym)} continua em aberto: ${money(before[0].open)}, vencimento em ${dm3(before[0].due)}.` : `As faturas anteriores continuam em aberto: ${money(before.reduce((n3, i) => n3 + i.open, 0))}.`).replace(/R\$ /g, "R$ "))}</span></p>`;
      if (!(value > 0)) {
        d.querySelector("#payAfter").innerHTML = "";
        return;
      }
      const p = Finance.payPreview(s, c, inv.ym, value, today());
      const note3 = value > inv.open ? "Você está pagando mais do que o total desta fatura. O que sobrar abate a mais antiga em aberto." : p.open > 0 ? `O que faltar continua na fatura de ${month2}, com o mesmo vencimento.` : inv.closed ? "Abate o valor da fatura e da conta, sem registrar uma nova despesa." : "O fechamento não muda. Se você não comprar mais nada nessa fatura, ela chega zerada.";
      const line2 = (l, v, cls = "") => `<div class="msLine${cls}"><span>${esc(l)}</span><b class="num">${money(v)}</b></div>`;
      d.querySelector("#payAfter").innerHTML = `<div class="panel pad">${line2("Sai da conta", value)}${c.limit > 0 ? line2("Limite disponível depois", p.available, " payLimit") : ""}${line2(`Fatura de ${month2} depois`, p.open, " total")}</div><p class="muted small">${esc(note3)}</p>`;
    };
    const drawRows = () => {
      const box = d.querySelector("#payRows");
      if (!box) return;
      box.innerHTML = rows();
      box.querySelectorAll("input").forEach((i) => i.onchange = () => {
        inv = open.find((x) => x.ym === +i.value);
        if (whole) f2.value.value = Money.input(inv.open);
        draw();
      });
      const more = box.querySelector("#payAll");
      if (more) more.onclick = () => {
        all = true;
        drawRows();
        box.querySelector("input:checked").focus();
      };
    };
    bindSegmented(f2, "howMuch", (v) => {
      if (v === "whole" === whole) return;
      whole = v === "whole";
      f2.value.value = whole ? Money.input(inv.open) : "";
      draw();
      if (!whole) f2.value.focus();
    });
    f2.value.addEventListener("input", () => {
      if (whole) setWhole(false);
      draw();
    });
    drawRows();
    draw();
    guard(f2, (v) => apply(Ops.payInvoice(ctx.state, c.id, v.value, v.accountId, v.date, inv.ym), "Pagamento registrado"));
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
    const d = openSheet({ ground: "blue", title: r ? "Editar recorrência" : "Nova recorrência", subtitle: "Cria um lançamento pendente por mês, a partir da data de início.", body });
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
    const d = openSheet({ ground: "blue", title: current == null ? "Novo limite" : "Editar limite", subtitle: "Valor máximo mensal da categoria. Despesas pendentes do mês também contam.", body });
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
    let n3;
    try {
      n3 = await readBackupFile(file);
      if (!n3) return;
    } catch (e) {
      return notice("Não foi possível restaurar", "Arquivo de backup inválido ou danificado. Nada foi alterado." + (e instanceof BackupError ? `
(${e.message})` : ""));
    }
    const st2 = n3.state, bad = n3.droppedTotal;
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
    const d = openSheet({ ground: "green", title: "Relatório em PDF", body });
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
    const n3 = await promptDlg("Renomear categoria", `Lançamentos, recorrências e limites de “${cat}” passam a usar o novo nome.`, { label: "Novo nome", value: cat, max: 40 });
    if (n3 == null) return;
    const o = Ops.renameCategory(ctx.state, kind, cat, n3);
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
      "1.11.0 — adiantar fatura: em Pagar fatura, escolha a fatura, até a dos próximos meses, e pague o valor integral ou outro valor. O pagamento fica na fatura escolhida.",
      "1.10.0 — metas mês a mês: diga quanto quer guardar por mês e marque os meses em Meu dinheiro › Metas. O valor sai da conta escolhida, ou de nenhuma, se você guarda por fora.",
      "1.10.0 — simulações salvas: em E se…?, toque em Salvar para rever depois. A lista mostra se cada plano ainda cabe no seu mês.",
      "1.10.0 — antecipar parcelas do cartão: abra uma parcela em Lançamentos e toque em Antecipar parcelas. O desconto do banco entra junto.",
      "1.10.0 — conta fora do Saldo atual: na conta, desligue Contar no Saldo atual. Serve para reserva, investimento ou vale-refeição.",
      "1.10.0 — avisos de vencimento: em Ajustes, escolha o que avisar, com quantos dias de antecedência e em quais dias. O + ganhou Pagar fatura.",
      "1.10.0 — visual novo: cada tela abre com um número grande sobre um fundo na cor do assunto. O PDF e o comprovante das despesas compartilhadas seguem o mesmo desenho, e há oito temas pastel.",
      "1.10.0 — fatura da compra: ao lançar no cartão, Mais opções › Fatura deixa escolher em qual fatura a compra entra.",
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
  var typed = (c) => Money.format(c).replace(/[^\d.,]/g, "");
  var ownName = (x) => x.name === Ops.simulationName(x.per, x.buy) ? "" : x.name;
  var freshSave = (x) => ({ id: x?.id ?? null, name: x ? ownName(x) : "", start: typed(x?.start ?? 0), per: typed(x?.per ?? 2e4), months: String(x?.months ?? 12) });
  var freshBuy = (x) => ({ id: x?.id ?? null, what: x?.name ?? "", price: x ? Money.input(x.target) : "", have: x?.start > 0 ? Money.input(x.start) : "", per: x ? Money.input(x.per) : "" });
  var fresh = () => ({ inc: "", exp: "", adjust: null, save: freshSave(), buy: freshBuy(), income: { pct: "-15" }, debt: { sel: null, pay: {} } });
  var m2 = (c) => hidden() ? "R$ ••••" : Money.format(c);
  var plural2 = (n3, one2, many) => n3 === 1 ? `1 ${one2}` : `${n3} ${many}`;
  var line = (l, v, cls = "") => `<div class="simLine"><span>${esc(l)}</span><b class="${cls}">${esc(v)}</b></div>`;
  var big = (label, value, sentence, cls = "") => giant(label, value, { cls: cls === "accent" || cls === "muted" ? "" : cls, support: sentence ? esc(sentence) : "" });
  var result = (value, sentence, cls = "") => big("Resultado", value, sentence, cls);
  var whyText = (t) => `<p class="simWhy">${esc(t)}</p>`;
  var msg = (t) => `<p class="muted">${esc(t)}</p>`;
  var TONE2 = { save: "inc", buy: "accent", income: "goal", debt: "exp" };
  var GROUND = { save: "green", buy: "card", income: "red", debt: "green" };
  var safe = `<div class="simSafe">${icon("shield", 16)}<span>Simulação: seus dados não mudam</span></div>`;
  function base() {
    const auto = Simulator.base(ctx.state, ctx.today);
    const inc = Money.parse(st.inc), exp = Money.parse(st.exp);
    return { auto, base: Simulator.mkBase(inc ?? auto.income, exp ?? auto.expense, auto.months) };
  }
  function simulatorSheet(scen = null, reset = true) {
    if (reset || !st) st = fresh();
    if (scen === "saved") return savedSheet();
    const cur = SCEN.find((x) => x[0] === scen);
    const body = `<div class="simWrap">${scen === "save" ? "" : safe}
    ${cur ? `<div id="simOut" class="simOut" aria-live="polite"></div><form class="simForm panel pad" novalidate>${formFor(scen)}</form><div id="simGoal"></div>` : homeBody()}</div>`;
    const d = openSheet({ title: cur ? TITLES[scen] : "E se…?", ground: cur ? GROUND[scen] : "card", body, back: cur ? { label: "E se…?", onClick: () => simulatorSheet(null, false) } : null });
    const inner = d.querySelector(".sheetInner") || d;
    inner.addEventListener("click", (e) => {
      const b = e.target.closest("[data-sim]");
      if (!b) return;
      const a = b.dataset.sim;
      if (a === "go") simulatorSheet(b.dataset.s, false);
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
      } else if (a === "keep") saveSim(scen);
      else if (a === "step") {
        stepSave(b.dataset.f, +b.dataset.d);
        update(inner, scen);
      } else if (a === "free") {
        const f2 = GoalView.freeTotal(ctx.state, ctx.today);
        st.save.start = typed(saveNums().start === f2 ? 0 : f2);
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
    if (cur) update(inner, scen);
    return d;
  }
  var adjustOpen = () => st.adjust ?? Simulator.base(ctx.state, ctx.today).months === 0;
  function baseCard() {
    const { auto, base: b } = base();
    const mo = (n3) => n3 === 1 ? "mês" : "meses";
    return `${giant("Sobra por mês", m2(b.left), { cls: b.left < 0 ? "negative" : "", support: esc(auto.months > 1 ? `Sua base: média dos últimos ${auto.months} meses` : auto.months === 1 ? "Sua base: média do último mês" : "Sua base") })}
    ${auto.months === 0 && b.income === 0 && b.expense === 0 ? '<p class="muted small">Ainda não há meses completos com valores realizados. Informe abaixo quanto entra e sai num mês típico.</p>' : ""}
    ${statGrid([stat("arrow-upward", "inc", "Entra", m2(b.income)), stat("arrow-downward", "exp", "Sai", m2(b.expense))])}
    ${auto.months >= 1 && auto.months <= 2 ? `<small class="muted">Pouco histórico: a média usa só ${auto.months} ${mo(auto.months)}. Os resultados são aproximados.</small>` : ""}`;
  }
  function refreshBase(inner) {
    const el = inner.querySelector("#simBase");
    if (el) el.innerHTML = baseCard();
  }
  function homeBody() {
    const { auto } = base(), open = adjustOpen(), n3 = (ctx.state.sims ?? []).length;
    return `<div class="stack" id="simBase">${baseCard()}</div>
    <button type="button" class="btn link simAdjust" data-sim="adjust" aria-expanded="${open}">${open ? "Ocultar ajuste da base" : "Ajustar a base"}</button>
    ${open ? `<div class="row2 panel pad">${field("Entra por mês", input("inc", st.inc, { inputmode: "decimal", placeholder: Money.input(auto.income), max: 20 }))}${field("Sai por mês", input("exp", st.exp, { inputmode: "decimal", placeholder: Money.input(auto.expense), max: 20 }))}</div>
      <small class="muted">Vazio = usa a média. Vale só para esta simulação.</small>` : ""}
    <h4 class="groupTitle">Escolha uma pergunta</h4>
    <div class="tileGrid">${SCEN.map(([k, ic, t, sub]) => `<button type="button" class="tile2 w-${TONE2[k]}" data-sim="go" data-s="${k}"><span class="tileTop"><span class="tileDot t-${TONE2[k]}">${icon(ic, 20, "fill")}</span></span><span class="tileTxt"><b>${esc(t)}</b><small>${esc(sub)}</small></span></button>`).join("")}</div>
    ${n3 ? panel([panelRow({ icon: "archive", tone: "neutral", title: "Simulações salvas", sub: plural2(n3, "simulação", "simulações"), chevron: true, act: "none" })]).replace('data-act="none"', 'data-sim="go" data-s="saved"') : ""}`;
  }
  function formFor(scen) {
    if (scen === "save") return field("Para quê? (opcional)", input("name", st.save.name, { placeholder: "Ex.: Computador", max: 40 })) + stepRow("start", "Começar com", true) + stepRow("per", "Guardar por mês", true) + stepRow("months", "Por quanto tempo", false) + '<div id="simFree"></div>';
    if (scen === "buy") return field("O que", input("what", st.buy.what, { placeholder: "Ex.: Computador", max: 40 })) + `<div class="row2">${field("Preço (R$)", moneyInput("price", st.buy.price))}${field("Já tenho (R$)", moneyInput("have", st.buy.have))}</div>` + field("Guardar por mês (R$)", moneyInput("per", st.buy.per)) + '<small class="muted" id="simShare"></small>';
    if (scen === "income") return field("Mudança na renda (%)", input("pct", st.income.pct, { inputmode: "decimal", placeholder: "Ex.: -15 ou 10", max: 6 }));
    const debts = Simulator.debts(ctx.state, ctx.today);
    if (!debts.length) return "";
    const d = curDebt();
    return `<h4 class="simH">Qual parcelamento</h4><div role="radiogroup">${debts.map((x) => `<button type="button" role="radio" aria-checked="${x.groupId === d.groupId}" class="simDebt${x.groupId === d.groupId ? " on" : ""}" data-sim="debt" data-id="${attr(x.groupId)}">
      <span><b>${esc(x.name)}</b><small>${esc(plural2(x.remaining, "parcela restante", "parcelas restantes"))} de ${esc(m2(x.parcel))}${x.card ? " · cartão" : ""}</small></span><b>${esc(m2(x.left))}</b></button>`).join("")}</div>
    ${field("Valor para quitar hoje (R$)", moneyInput("pay", st.debt.pay[d.groupId] ?? Money.input(d.left)), { hint: "Use o valor que o credor ou o banco oferecer para quitar." })}`;
  }
  function stepRow(name, label, isMoney) {
    const b = (d, ic, say) => `<button type="button" class="btn icon" data-sim="step" data-f="${name}" data-d="${d}" aria-label="${say}: ${esc(label.toLowerCase())}">${icon(ic, 22)}</button>`;
    return `<div class="simStep"><label><small>${esc(label)}</small><span class="simStepVal">${isMoney ? "<i>R$</i>" : ""}${input(name, st.save[name], { inputmode: isMoney ? "decimal" : "numeric", max: isMoney ? 15 : 3 })}${isMoney ? "" : '<i id="simUnit"></i>'}</span></label>${b(-1, "remove", "Diminuir")}${b(1, "add", "Aumentar")}</div>`;
  }
  function saveNums() {
    const start = Math.max(0, Money.parse(st.save.start) ?? 0), per2 = Math.max(0, Money.parse(st.save.per) ?? 0), months = int(st.save.months, 0, 600) ?? 0;
    return { start, per: per2, months, total: start + per2 * months };
  }
  function stepSave(f2, d) {
    const n3 = saveNums(), clamp = (c) => typed(Math.min(MAX_ABS_CENTS, Math.max(0, c)));
    if (f2 === "months") st.save.months = String(Math.min(600, Math.max(1, n3.months + d)));
    else if (f2 === "start") st.save.start = clamp(n3.start + d * 1e4);
    else st.save.per = clamp(d > 0 ? n3.per + 5e3 : Math.max(n3.per - 5e3, Math.min(n3.per, 5e3)));
  }
  function freeHtml(start) {
    const s = ctx.state, free = GoalView.freeTotal(s, ctx.today), balance = Finance.currentBalance(Finance.homeView(s));
    if (free <= 0) return '<p class="muted small">As contas deste mês usam todo o saldo de hoje.</p>';
    return `<button type="button" class="simDebt${start === free ? " on" : ""}" data-sim="free" aria-pressed="${start === free}"><span><b>Usar o que está livre</b><small>${esc(balance > free ? `Saldo de ${m2(balance)} menos ${m2(balance - free)} de contas a pagar` : "Seu saldo de hoje, sem contas a pagar neste mês")}</small></span><b class="num">${esc(m2(free))}</b></button>`;
  }
  function saveSim(scen) {
    const x = scen === "save" ? st.save : st.buy, id = (ctx.state.sims ?? []).some((k) => k.id === x.id) ? x.id : null;
    let o;
    if (scen === "save") {
      const n3 = saveNums();
      o = Ops.saveSimulation(ctx.state, id, x.name, n3.start, n3.per, n3.months, n3.total, false, ctx.today);
    } else {
      const b = buyNums();
      o = Ops.saveSimulation(ctx.state, id, x.what, b.have, b.per, b.r?.months ?? 0, b.price ?? 0, true, ctx.today);
    }
    if (!ctx.commit(o)) return;
    if (scen === "save") st.save = freshSave();
    else st.buy = freshBuy();
    savedSheet();
    toast(id ? "Simulação atualizada" : "Simulação salva");
  }
  var noBase = (b) => b.income === 0 && b.expense === 0;
  function savedSheet() {
    const { base: b } = base(), sims = ctx.state.sims ?? [];
    const date = (d2) => `${dom(d2)} de ${MONTHS[ymMonth(ymOf(d2)) - 1]} de ${ymYear(ymOf(d2))}`;
    const card2 = (x) => {
      const f2 = Simulator.fit(b, x), none = noBase(b);
      const text = none ? "Ainda não há um mês completo para dizer se cabe." : f2.ok ? `Cabe no seu mês. Hoje sobram ${m2(f2.spare)} por mês.` : `Não cabe no seu mês de hoje: faltam ${m2(f2.missing)}.${f2.alt > 0 ? ` Com ${m2(f2.alt)} por mês, leva ${plural2(f2.altMonths, "mês", "meses")}.` : ""}`;
      const b2 = (a, label, cls) => btn(label, { cls, label: `${label}: ${x.name}` }).replace("<button ", `<button data-saved="${a}" data-id="${attr(x.id)}" `);
      return `<article class="panel pad simSaved"><div class="simSavedTop"><span><b>${esc(x.name)}</b><small class="muted">${esc(date(x.created))}</small></span>
        <button type="button" class="btn icon small" data-saved="del" data-id="${attr(x.id)}" aria-label="${attr(`Excluir a simulação ${x.name}`)}">${icon("delete", 20)}</button></div>
      <b class="simSavedNum num">${esc(m2(x.target))}</b><p class="muted">${esc(`${m2(x.per)} por mês, por ${plural2(x.months, "mês", "meses")}${x.start > 0 ? `, começando com ${m2(x.start)}` : ""}`)}</p>
      <p class="simFit${none ? "" : f2.ok ? " ok" : " bad"}">${esc(text)}</p>
      <div class="btnGrid">${b2("open", "Rever", "quiet")}${b2("goal", "Criar meta", "ink")}</div></article>`;
    };
    const d = openSheet({
      title: "Simulações salvas",
      subtitle: "O app confere se cada plano ainda cabe no seu mês.",
      ground: "green",
      back: { label: "E se…?", onClick: () => simulatorSheet(null, false) },
      body: `<div class="stack">${sims.map(card2).join("") || '<p class="panel pad muted">Nenhuma simulação salva.</p>'}</div>`
    });
    d.querySelector(".sheetInner")?.addEventListener("click", async (e) => {
      const el = e.target.closest("[data-saved]"), x = el && (ctx.state.sims ?? []).find((k) => k.id === el.dataset.id);
      if (!x) return;
      if (el.dataset.saved === "open") {
        if (x.buy) st.buy = freshBuy(x);
        else st.save = freshSave(x);
        simulatorSheet(x.buy ? "buy" : "save", false);
      } else if (el.dataset.saved === "goal") {
        closeSheet();
        goalEditor(null, { name: ownName(x), target: x.target, monthly: x.per, start: x.start < x.target ? x.start : 0 });
      } else if (await ask("Excluir esta simulação?", `${x.name}: some da lista e não dá para desfazer. Seu saldo, suas metas e seus lançamentos continuam iguais.`, { ok: "Excluir", danger: true })) {
        ctx.replace(Ops.deleteSimulation(ctx.state, x.id));
        savedSheet();
      }
    });
  }
  function buyNums() {
    const price = posMoney(st.buy.price), have = Math.max(0, Money.parse(st.buy.have) ?? 0), per2 = Money.parse(st.buy.per) ?? 0;
    return { price, have, per: per2, r: price == null ? null : Simulator.buy(price, have, per2, ctx.today) };
  }
  function curDebt() {
    const debts = Simulator.debts(ctx.state, ctx.today);
    return debts.find((x) => x.groupId === st.debt.sel) || debts[0] || null;
  }
  function update(inner, scen) {
    const out = inner.querySelector("#simOut"), goal = inner.querySelector("#simGoal");
    const { base: b } = base();
    let html = "", canGoal = false, canKeep = false;
    if (scen === "save") {
      const n3 = saveNums(), ok2 = n3.per > 0 && n3.months > 0;
      if (!ok2) html = msg("Informe quanto guardar por mês e por quanto tempo.");
      else {
        const fits = n3.per <= b.left;
        html = big(`Em ${plural2(n3.months, "mês", "meses")} você teria`, m2(n3.total)) + `<p class="simFitLine${noBase(b) || fits ? "" : " bad"}">${esc(noBase(b) ? "Ainda não há um mês completo para dizer se cabe." : fits ? `Cabe no seu mês: ainda sobram ${m2(b.left - n3.per)}.` : `Não cabe no seu mês: faltam ${m2(n3.per - b.left)}.`)}</p>`;
      }
      for (const k of ["start", "per", "months"]) {
        const el = inner.querySelector(`[name=${k}]`);
        if (el && el !== document.activeElement) el.value = st.save[k];
      }
      inner.querySelector("[name=months]").style.setProperty("--len", Math.max(1, st.save.months.length));
      inner.querySelector("#simUnit").textContent = n3.months === 1 ? "mês" : "meses";
      inner.querySelector("#simFree").innerHTML = freeHtml(n3.start);
      canGoal = canKeep = ok2;
    } else if (scen === "buy") {
      const { price: pr, have: hv, per: pm, r } = buyNums();
      const share = inner.querySelector("#simShare");
      if (share) share.textContent = pm > 0 && b.left > 0 && !hidden() ? `${Math.round(pm * 100 / b.left)}% do que sobra por mês (${Money.format(b.left)})` : "";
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
      canKeep = canGoal && r.months >= 1 && r.months <= 600;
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
    const sim = (a, label, o) => btn(label, o).replace("<button ", `<button data-sim="${a}" `);
    const editing = (ctx.state.sims ?? []).some((x) => x.id === st[scen]?.id);
    goal.innerHTML = (scen === "save" ? '<p class="msNote">É só uma simulação: seu dinheiro continua onde está. Não considera rendimento.</p>' : "") + (canGoal ? sim("goal", "Criar meta com isso", { cls: "primary wide", icon: "flag" }) : "") + (canKeep ? sim("keep", editing ? "Salvar mudanças" : "Salvar para rever depois", { cls: "quiet wide" }) : "");
  }
  function goalFor(scen) {
    if (scen === "save") {
      const n3 = saveNums();
      return n3.per > 0 && n3.months > 0 ? { name: st.save.name.trim(), target: n3.total, monthly: n3.per, start: n3.start } : null;
    }
    if (scen === "buy") {
      const b = buyNums();
      return b.price == null || b.per <= 0 ? null : { name: st.buy.what.trim() || "Compra", target: b.price, monthly: b.per, start: b.have < b.price ? b.have : 0 };
    }
    return null;
  }
  function posMoney(t) {
    const v = Money.parse(t);
    return v != null && v > 0 ? v : null;
  }
  function int(t, lo, hi) {
    const s = String(t ?? "").trim();
    if (!/^\d+$/.test(s)) return null;
    const n3 = +s;
    return n3 >= lo && n3 <= hi ? n3 : null;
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
        if (!(g.monthly > 0) || g.outside) continue;
        let left = Math.max(0, g.target - g.saved);
        if (!left) continue;
        for (let m3 = cur; m3 <= ym && left > 0; m3++) {
          const want = m3 === cur ? GoalMonths.want(s, g, today2) : g.monthly;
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
      const cur = ymOf(today2), W4 = Totals.WHEN;
      const whenIs = ym < cur ? W4.PAST : ym === cur ? W4.CURRENT : W4.FUTURE;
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
        const counts = whenIs === W4.CURRENT ? t.date <= end : ymOf(t.date) === ym;
        if (!counts) continue;
        if (t.kind === "income") toReceive += t.value;
        else toPay += t.value;
      }
      for (const c of s.cards) for (const inv of Finance.cardStatus(s, c, today2).invoices) {
        if (inv.open <= 0) continue;
        const counts = whenIs === W4.CURRENT ? inv.due <= end : ymOf(inv.due) === ym;
        if (counts) toPay += inv.open;
      }
      if (whenIs !== W4.PAST) for (const t of Projection.between(s, ymFirst(ym), end, today2)) {
        if (isCard(t)) continue;
        if (t.kind === "income") toReceive += t.value;
        else toPay += t.value;
      }
      const goalsPlanned = Totals.goalsPlanned(s, ym, today2);
      const opening = whenIs === W4.CURRENT ? Finance.currentBalance(s) : whenIs === W4.FUTURE ? Totals.forecastAt(s, ymLast(ym - 1), today2) : Finance.balanceAt(s, ymLast(ym - 1));
      const closing = whenIs === W4.PAST ? Finance.balanceAt(s, end) : opening + toReceive - toPay - goalsPlanned;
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
  var sum3 = (l) => l.reduce((n3, t) => n3 + t.value, 0);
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
        cards: [...new Set(g.filter(isCard).map((t) => card(s, t.cardId)?.name).filter((n3) => n3 != null))].sort(cmp7)
      })).filter((r) => r.value > 0).sort((a, b) => b.value - a.value || cmp7(a.name, b.name));
      const total = rows.reduce((n3, r) => n3 + r.value, 0);
      const pct3 = SummaryView.percents(rows.map((r) => r.value));
      const all = rows.map((r, i) => ({ ...r, percent: pct3[i] }));
      const top = all.slice(0, max), rest = all.slice(max);
      const others = rest.length ? { name: SummaryView.OTHERS, value: rest.reduce((n3, r) => n3 + r.value, 0), cards: [], percent: 0 } : null;
      return { total, top, others, othersCount: rest.length, all };
    },
    /**
     * Últimos [n] meses até o de [today], só os que têm lançamentos (receita ou despesa realizada, ou reserva para meta):
     * [{ ym, income, expense, goals (guardado − retirado), current }].
     */
    evolution(s, today2, n3 = 6) {
      const out = [], cur = ymOf(today2);
      for (let i = n3 - 1; i >= 0; i--) {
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

  // js/notifyrules.js
  var ALL = [1, 2, 3, 4, 5, 6, 7];
  var SHORT = ["", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"];
  var KIND = { BILL_DUE: "bills", BILL_OVERDUE: "overdue", INCOME_DUE: "income", INVOICE_DUE: "invoices" };
  var weekday2 = (date) => (/* @__PURE__ */ new Date(date + "T12:00:00Z")).getUTCDay() || 7;
  var NotifyRules = {
    DAYS_BEFORE: [0, 1, 2, 3, 5, 7],
    DEFAULTS: { bills: true, overdue: true, income: true, invoices: true, daysBefore: 2, weekdays: ALL, dueTodayAnyDay: true },
    /** completa e confere o que está gravado no aparelho */
    options(o) {
      const D = NotifyRules.DEFAULTS, out = { ...D };
      if (!o || typeof o !== "object") return out;
      for (const k of ["bills", "overdue", "income", "invoices", "dueTodayAnyDay"]) if (typeof o[k] === "boolean") out[k] = o[k];
      if (NotifyRules.DAYS_BEFORE.includes(o.daysBefore)) out.daysBefore = o.daysBefore;
      if (Array.isArray(o.weekdays)) out.weekdays = ALL.filter((d) => o.weekdays.includes(d));
      return out;
    },
    /** os vencimentos do aviso de hoje; fora dos dias escolhidos, só o que vence hoje (se a pessoa quiser) */
    select(s, today2, o) {
      const all = Finance.reminders(s, today2, o.daysBefore).filter((r) => o[KIND[r.type]]);
      return o.weekdays.includes(weekday2(today2)) ? all : o.dueTodayAnyDay ? all.filter((r) => r.date === today2) : [];
    },
    dayShort: (d) => SHORT[d],
    /** "Todos os dias", "Dias úteis", "Fins de semana", "Seg, Qua, Sex" ou "Nenhum dia" */
    daysLabel(days) {
      const k = [...days].sort().join("");
      return { 1234567: "Todos os dias", 12345: "Dias úteis", 67: "Fins de semana", "": "Nenhum dia" }[k] ?? [...days].sort().map((d) => SHORT[d]).join(", ");
    },
    daysBeforeLabel: (n3) => n3 === 0 ? "Só no dia do vencimento" : n3 === 1 ? "1 dia antes" : `${n3} dias antes`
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
    const T = Totals.month(s, ym, today2), grid = calCard(days, ym, today2);
    const totals = monthTotals(T);
    const sel = ctx.cal.day && ymOf(ctx.cal.day) === ym ? ctx.cal.day : null;
    const day = sel ? dayBox(sel, days.get(sel), today2) : `<div class="empty panel"><span>Toque num dia para ver os lançamentos dele.</span></div>`;
    return ctx.cols === 1 ? `<div class="stack">${totals}${grid}${day}</div>` : `<div class="calLayout"><div class="stack">${totals}${grid}</div><div>${day}</div></div>`;
  }
  function calCard(days, ym, today2) {
    const cells = MonthCalendar.cells(ym).map((d) => d ? dayCell(d, days.get(d), today2) : '<span class="calEmpty" aria-hidden="true"></span>').join("");
    return `<section class="calCard panel" aria-label="Calendário de ${attr(MonthCalendar.monthTitle(ym))}">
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
    const cells = past ? [stat("arrow-upward", "inc", "Entrou", money(t.realizedIn)), stat("arrow-downward", "exp", "Saiu da conta", money(t.realizedOut + t.goalsSaved))] : [stat("arrow-upward", "inc", "Falta receber", money(t.toReceive)), stat("arrow-downward", "exp", t.goalsPlanned > 0 ? "Falta pagar + metas" : "Falta pagar", money(t.toPay + t.goalsPlanned))];
    return `<section class="stack" aria-label="Totais do mês">${giant(past ? "Saldo no fim do mês" : "Previsto no fim do mês", money(t.closing), { center: true, cls: t.closing < 0 ? "negative" : "" })}${statGrid(cells)}</section>`;
  }
  function dayBox(d, day, today2) {
    const n3 = day?.count || 0;
    const count2 = n3 === 0 ? "Sem lançamentos" : n3 === 1 ? "1 lançamento" : `${n3} lançamentos`;
    const net = day?.flowNet ?? day?.net ?? 0, hasFlow = day && (day.hasFlow ?? !!(day.income || day.expense));
    const netTxt = hidden() || !day || !hasFlow ? "" : ` · resultado das movimentações ${net > 0 ? "+ " : net < 0 ? "− " : ""}${Money.format(Math.abs(net))}`;
    const goalsTxt = hidden() || !day?.goals ? "" : `<small class="dayGoals ${day.goals > 0 ? "goalTxt" : "green"}">${icon("flag", 14)}${esc(day.goals > 0 ? `${Money.format(day.goals)} em metas` : `${Money.format(-day.goals)} retirados de metas`)}</small>`;
    const forecast = d >= today2 ? (() => {
      const f2 = Totals.forecastAt(ctx.state, d, today2);
      return `<div class="forecastRow"><span>Saldo previsto ao fim do dia</span><b class="num${f2 < 0 ? " negative" : ""}">${money(f2)}</b></div>`;
    })() : "";
    const rows = day && n3 ? day.txs.map((t) => txRow(t, { noDate: true })).join("") + day.invoices.map(invoiceRow).join("") : "";
    return `<section class="calDayBox stack" aria-label="Lançamentos do dia"><div class="dayBlock w-accent">
    <h3>${esc(d === today2 ? "Hoje, " + MonthCalendar.dayTitle(d, today2).toLowerCase() : MonthCalendar.dayTitle(d, today2))}</h3><small>${esc(n3 ? count2 + netTxt : "Nada neste dia. Use Receita ou Despesa para lançar algo com esta data.")}</small>${goalsTxt}${forecast}
    <div class="dayBtns">${btn("Receita", { act: "new-tx", data: { kind: "income", date: d }, icon: "arrow-upward", iconSize: 18, cls: "ink" })}${btn("Despesa", { act: "new-tx", data: { kind: "expense", date: d }, icon: "arrow-downward", iconSize: 18, cls: "ink" })}</div></div>
    ${rows ? `<div class="panel txPanel">${rows}</div>` : ""}
    <p class="msNote">Inclui o que ainda está pendente, as faturas no vencimento e, nos próximos meses, as recorrências previstas. Compras no cartão aparecem no dia, mas só contam na fatura.</p></section>`;
  }
  function invoiceRow(i) {
    return `<button type="button" class="tx expense invoiceRow" data-act="pay-invoice" data-id="${attr(i.cardId)}" data-due="${attr(i.due)}">
    ${toneTile("credit-card", "card", 40)}
    <span class="meta"><b>Fatura ${esc(i.cardName)}</b><small>${i.overdue ? '<span class="red">Vencida · em aberto</span>' : "Vence neste dia · toque para pagar"}</small></span>
    <span class="amount num">− ${money(i.amount)}</span></button>`;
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
    return names.filter((n3) => NAME_RE.test(n3)).sort().reverse().slice(keep);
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
        for await (const [n3, h] of sec.dir.entries()) if (h.kind === "file") names.push(n3);
        for (const n3 of toPrune(names, config().keep)) {
          try {
            await sec.dir.removeEntry(n3);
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

  // js/goalscreens.js
  var month = (ym) => MONTHS[ymMonth(ym) - 1];
  var cap2 = (t) => t.charAt(0).toUpperCase() + t.slice(1);
  function phoneOnly(what) {
    if (!ctx.remote) return false;
    notice("Faça no celular", `${what} ainda não funciona pelo navegador conectado ao celular. Abra a meta no Finan+ do celular.`);
    return true;
  }
  async function saveGoalMonth(id, ym) {
    const s = ctx.state, g = s.goals.find((x) => x.id === id), today2 = ctx.today, cur = ymOf(today2);
    if (!g || g.outside && phoneOnly("Marcar uma meta guardada por fora")) return;
    const value = ym === cur ? GoalMonths.want(s, g, today2) : Math.min(g.monthly, g.target - g.saved);
    const acc = GoalMonths.account(s, g);
    if (ym !== cur) {
      const text = g.outside ? `${money(value)} entram na meta como guardados em ${month(ym)}. O saldo não muda.` : `${money(value)} saem de ${acc.name} e vão para a meta, com a data de ${brDate(ymLast(ym))}.`;
      if (!await ask(`Guardar ${month(ym)}?`, text, { ok: "Guardar" })) return;
    } else if (!g.outside && GoalView.free(s, acc.id, today2) < value) return goalShortSheet(id);
    if (ctx.commit(GoalMonths.save(ctx.state, id, ym, value, today2))) toast(`${money(value)} guardados em ${g.name}`);
  }
  async function undoGoalMonth(id, ym) {
    const s = ctx.state, g = s.goals.find((x) => x.id === id);
    if (!g || phoneOnly("Desmarcar um mês")) return;
    const v = GoalMonths.saved(s, g, ym);
    if (v > 0) {
      const accs = [...new Set(s.txs.filter((t) => t.goalId === id && ymOf(t.date) === ym).map((t) => t.accountId))];
      const name = accs.length === 1 ? account(s, accs[0])?.name : null;
      const ok2 = await ask(
        `Desmarcar ${month(ym)}?`,
        accs.length ? `${money(v)} saem da meta e voltam para ${name ?? "a conta"}.` : `${money(v)} saem da meta. O saldo da conta não muda.`,
        { ok: accs.length ? "Devolver para a conta" : "Desmarcar", cancel: "Deixar na meta" }
      );
      if (!ok2) return;
    }
    ctx.commit(GoalMonths.undo(ctx.state, id, ym));
  }
  function goalShortSheet(id) {
    const s = ctx.state, g = s.goals.find((x) => x.id === id), today2 = ctx.today, ym = ymOf(today2);
    const want = GoalMonths.want(s, g, today2), acc = GoalMonths.account(s, g);
    const balance = Finance.accountBalance(s, acc), free = GoalView.free(s, acc.id, today2), fits = Math.min(Math.max(free, 0), want);
    let pick = fits > 0 ? "cabe" : "pular";
    const later = (now) => `A meta termina em ${Simulator.monthYear(ym + Math.ceil(Math.max(0, g.target - g.saved - now) / g.monthly))}.`;
    const NOTE = { cabe: `O que faltou entra no fim da meta. ${later(fits)}`, tudo: later(want), pular: later(0) };
    const OK = { cabe: `Guardar ${money(fits)}`, tudo: `Guardar ${money(want)}`, pular: `Pular ${month(ym)}` };
    const body = `<form id="f" novalidate><div class="choices" role="radiogroup" aria-label="O que fazer neste mês">
      ${fits > 0 ? choice("pick", "cabe", true, OK.cabe, "O que cabe sem faltar para as contas.") : ""}
      ${choice("pick", "tudo", false, `Guardar os ${money(want)}`, balance < want ? `A conta fica negativa em ${money(want - balance)}.` : `Vão faltar ${money(want - free)} para as contas.`)}
      ${choice("pick", "pular", fits <= 0, OK.pular, "Nada sai da conta.")}</div>
    <p class="muted" id="shortNote" aria-live="polite">${esc(NOTE[pick])}</p>
    <div class="sheetActions">${btn("Cancelar", { cls: "quiet", id: "shortNo" })}${btn(OK[pick], { submit: true, cls: "primary", id: "shortOk" })}</div></form>`;
    openSheet({
      ground: "goal",
      title: `${money(want)} não cabem neste mês`,
      focus: "input[name=pick]:checked",
      subtitle: free > 0 ? `Depois das contas que ainda vencem, sobram ${money(free)} em ${acc.name}.` : `${acc.name} tem ${money(balance)}, e as contas que ainda vencem usam tudo.`,
      body,
      onMount: (d) => {
        d.querySelectorAll("input[name=pick]").forEach((i) => i.onchange = () => {
          pick = i.value;
          d.querySelector("#shortNote").textContent = NOTE[pick];
          d.querySelector("#shortOk span").textContent = OK[pick];
        });
        d.querySelector("#shortNo").onclick = () => closeSheet();
        d.querySelector("#f").onsubmit = (e) => {
          e.preventDefault();
          if (pick !== "tudo" && phoneOnly(pick === "pular" ? "Pular um mês" : "Fechar o mês com menos")) return;
          if (pick === "pular") {
            closeSheet();
            ctx.replace(GoalMonths.skip(ctx.state, id, ym));
            return;
          }
          const v = pick === "cabe" ? fits : want;
          if (ctx.commit(GoalMonths.save(ctx.state, id, ym, v, today2, pick === "cabe"))) {
            closeSheet();
            toast(`${money(v)} guardados em ${g.name}`);
          }
        };
      }
    });
  }
  function endText(s, g) {
    const plan = Finance.goalPlan(s, g, ctx.today);
    return plan.done ? "meta atingida" : plan.eta != null ? `termina em ${Simulator.monthYear(plan.eta)}${plan.late ? " (após o prazo)" : ""}` : g.deadline ? `prazo ${brDate(g.deadline)}` : "sem valor por mês";
  }
  var goalPct = (g) => MoneyView.pct(g.saved, g.target);
  function monthRow({ g, want, got, skipped }, ym) {
    const label = want > 0 ? "Guardar" : skipped ? "Pulado" : "Guardado";
    const sub = (want > 0 && got > 0 ? `faltam ${money(want)}` : want > 0 ? money(want) : skipped ? "nada neste mês" : money(got)) + (g.outside ? " · por fora" : "");
    return `<div class="pRow goalMonth"><span class="meta"><b>${esc(g.name)}</b><small class="num">${esc(sub)}</small></span>
    ${btn(label, { act: want > 0 ? "goal-save" : "goal-undo", data: { id: g.id, ym }, cls: want > 0 ? "ink" : skipped ? "soft" : "done", label: want > 0 ? `Guardar ${g.name}` : `${label}: ${g.name}. Desfazer` })}</div>`;
  }
  function goalsPage() {
    const s = ctx.state, today2 = ctx.today, ym = ymOf(today2);
    const rows = s.goals.filter((g) => g.monthly > 0).map((g) => {
      const want = GoalMonths.want(s, g, today2), got = GoalMonths.saved(s, g, ym), closed = GoalMonths.isClosed(g, ym);
      return { g, want, got, closed, skipped: closed && got <= 0 };
    }).filter((r) => r.want > 0 || r.got > 0 || r.closed);
    const left = rows.reduce((n3, r) => n3 + r.want, 0);
    const now = !rows.length ? "" : giant(`${left > 0 ? "Falta guardar" : "Guardado"} em ${month(ym)}`, money(left > 0 ? left : rows.reduce((n3, r) => n3 + r.got, 0))) + panel(rows.map((r) => monthRow(r, ym)), { label: `Guardar em ${month(ym)}` }) + `<p class="msNote">${left > 0 ? rows.some((r) => !r.g.outside) ? "O valor sai da conta e vai para a meta. Não conta como despesa." : "Você guarda por fora: marcar não mexe no saldo." : "Tudo certo neste mês. Toque em Guardado para desfazer."}</p>`;
    const list2 = s.goals.map((g) => `<button type="button" class="ringRow w-goal" data-act="goal-open" data-id="${attr(g.id)}">
      ${ring(hidden() ? 0 : goalPct(g), "flag", "goal", 56)}<span class="meta"><small>${esc(g.name)}</small><b class="num">${money(g.saved)}</b><small>${esc(endText(s, g))}</small></span>
      ${hidden() ? "" : `<b class="tilePct num t-goal">${goalPct(g)}%</b>`}${icon("chevron-right", 18, "chev")}</button>`).join("");
    return `${backLink("Meu dinheiro", { act: "page", data: { view: "money", page: "" } })}<div class="pageTitle"><h2 id="moneyTitle" class="pageH" tabindex="-1">Metas</h2></div>
    <div class="stack narrow">${now}${list2 || '<p class="panel pad muted">Uma meta ajuda a acompanhar um objetivo, como uma viagem ou uma reserva.</p>'}
    ${btn("Criar meta", { act: "new-goal", cls: "primary wide", icon: "add", iconSize: 18 })}
    ${Features.visible(s, "simulador") ? panel([panelRow({ act: "simulator", data: { s: "save" }, icon: "science", tone: "neutral", title: "E se…?", sub: "Teste antes de criar uma meta", chevron: true })]) : ""}</div>`;
  }
  var SAY = { MISSED: "não guardado", SKIPPED: "pulado", FUTURE: "ainda não chegou" };
  function monthCell(c, g, cur) {
    const say = `${month(c.ym)} de ${ymYear(c.ym)}, ${c.state === "DONE" ? `guardado, ${hidden() ? "valor oculto" : money(c.amount)}` : c.state === "CURRENT" ? c.amount > 0 ? "guardado em parte" : "falta guardar" : SAY[c.state]}`;
    const name = month(c.ym), short2 = (name.length <= 4 ? name : `${name.slice(0, 3)}.`) + (ymMonth(c.ym) === 1 && ymYear(c.ym) !== ymYear(cur) ? ` ${ymYear(c.ym) % 100}` : "");
    const inner = `<span class="mDot">${c.state === "DONE" ? icon("check", 15) : c.state === "SKIPPED" ? icon("remove", 13) : ""}</span><span>${esc(short2)}</span>`;
    const cls = `mCell ${c.state.toLowerCase()}`;
    return c.state === "FUTURE" ? `<li><span class="${cls}" role="img" aria-label="${attr(say)}">${inner}</span></li>` : `<li><button type="button" class="${cls}" data-act="${c.state === "DONE" || c.state === "SKIPPED" ? "goal-undo" : "goal-save"}" data-id="${attr(g.id)}" data-ym="${c.ym}" aria-label="${attr(say)}">${inner}</button></li>`;
  }
  function goalPage(g) {
    const s = ctx.state, today2 = ctx.today, ym = ymOf(today2), id = { id: g.id };
    const plan = Finance.goalPlan(s, g, today2), grid = GoalView.grid(s, g, today2), want = GoalMonths.want(s, g, today2), got = GoalMonths.saved(s, g, ym);
    const acc = GoalMonths.account(s, g), pct3 = goalPct(g);
    const due2 = plan.done || !g.deadline ? "" : plan.pastDue ? `O prazo era ${brDate(g.deadline)}.` : plan.late && plan.needed != null ? `Para o prazo de ${brDate(g.deadline)}, precisa de ${money(plan.needed)} por mês.` : `Prazo: ${brDate(g.deadline)}.`;
    const line2 = [plan.eta != null ? `Termina em ${Simulator.monthYear(plan.eta)}.` : "", due2].filter(Boolean).join(" ");
    const head = giant("Guardado na meta", money(g.saved), { side: hidden() ? "" : `<b class="num">${pct3}%</b>`, support: esc(plan.done ? `Meta atingida: ${money(g.target)}.` : `Faltam ${money(plan.remaining)} de ${money(g.target)}`) }) + `<div><span class="usage goalBar${hidden() ? " sensitive" : ""}" role="img" aria-label="${hidden() ? "Progresso da meta oculto" : `${pct3}% da meta`}"><i style="width:${Math.min(100, pct3)}%"></i></span>
      ${line2 ? `<p class="msNote${plan.late || plan.pastDue ? " warn" : ""}">${esc(line2)}</p>` : ""}</div>`;
    const from = panel([g.outside ? panelRow({ act: "edit-goal", data: id, icon: "savings", tone: "goal", title: "Guardo por fora", sub: "Marcar um mês não mexe no saldo", chevron: true }) : panelRow({ act: "edit-goal", data: id, icon: "account-balance", tone: "accent", title: acc.name, sub: "O valor sai desta conta", right: `<b class="amount num">${money(Finance.accountBalance(s, acc))}</b>` })]);
    const months = g.monthly > 0 ? `<section class="panel pad" aria-label="Meses da meta"><div class="mHead"><b>${money(g.monthly)} por mês</b><small class="muted">${plan.done ? `${grid.done} guardados` : `${grid.done} de ${grid.done + grid.left}`}</small></div>
      <ul class="mGrid">${grid.cells.map((c) => monthCell(c, g, ym)).join("")}</ul>${grid.more ? `<p class="muted small">e mais ${Words.count(grid.more, "mês", "meses")}</p>` : ""}</section>` : plan.done ? "" : `<section class="panel pad"><p class="muted">Diga quanto quer guardar por mês para marcar os meses aqui.</p>${btn("Escolher o valor por mês", { act: "edit-goal", data: id, cls: "ink wide" })}</section>`;
    const data = { id: g.id, ym };
    const main = want > 0 ? `<p class="msNote">${g.outside ? "Marque quando guardar. O saldo da conta não muda." : "Ao marcar, o dinheiro sai da conta e vai para a meta. Não conta como despesa."}</p>
      ${btn(`Guardar ${money(want)} de ${month(ym)}`, { act: "goal-save", data, cls: "primary wide" })}` : g.monthly > 0 && (got > 0 || GoalMonths.isClosed(g, ym)) ? `<p class="msNote">${got <= 0 ? "Você pulou este mês." : g.outside ? `${money(got)} guardados neste mês.` : `${money(got)} foram para a meta neste mês. O lançamento está em Lançamentos.`}</p>
      ${btn(got > 0 ? `${cap2(month(ym))} guardado · desfazer` : "Voltar a guardar neste mês", { act: "goal-undo", data, cls: "done wide" })}` : "";
    return `<div class="goalTop">${backLink("Metas", { act: "page", data: { view: "money", page: "metas" } })}${topPill([["edit-goal", "edit", "Editar meta", id]])}</div>
    <div class="pageTitle"><h2 id="moneyTitle" class="pageH" tabindex="-1">${esc(g.name)}</h2></div><div class="stack narrow">${head}${from}${months}${main}</div>`;
  }

  // js/moneyscreens.js
  var pct0 = (v) => String(Math.round(v));
  var dm4 = (d) => `${d.slice(8, 10)}/${d.slice(5, 7)}`;
  var cols2 = (a, b) => ctx.cols === 1 ? a + b : `<div class="cols cols2"><div class="col">${a}</div><div class="col">${b}</div></div>`;
  var pageHead = (title, sub = "") => `${backLink("Meu dinheiro", { act: "page", data: { view: "money", page: "" } })}
  <div class="pageTitle"><h2 id="moneyTitle" class="pageH" tabindex="-1">${esc(title)}</h2>${sub ? `<p>${esc(sub)}</p>` : ""}</div>`;
  var groupHead = (title, action = "") => `<div class="groupHead"><h3>${esc(title)}</h3>${action}</div>`;
  var MONEY_PAGES = ["contas", "dividas", "limites", "metas", "meta", "categorias"];
  var inDays = (d) => d < 0 ? "vencida" : d === 0 ? "hoje" : d === 1 ? "amanhã" : `em ${d} dias`;
  function moneyView() {
    const p = ctx.page.money;
    if (p === "contas") return accountsPage();
    if (p === "dividas") return debtsPage();
    if (p === "limites") return limitsPage();
    if (p === "metas") return goalsPage();
    if (p === "meta") {
      const g = ctx.state.goals.find((x) => x.id === ctx.goalId);
      return g ? goalPage(g) : goalsPage();
    }
    if (p === "categorias") return categoriesPage();
    const s = ctx.state, today2 = ctx.today, o = MoneyView.overview(s, today2);
    const on = (id) => Features.visible(s, id);
    const head = screenHead("moneyTitle", "Meu dinheiro", "Contas, metas e planos em um só lugar.", ctx.cols === 1 ? topPill([["toggle-privacy", s.privacy ? "visibility-off" : "visibility", s.privacy ? "Mostrar valores financeiros" : "Ocultar valores financeiros"]]) : "");
    const summary = giant("Saldo nas contas", money(o.inAccounts), { cls: o.inAccounts < 0 ? "negative" : "" }) + statGrid(s.accounts.map((a2, i) => {
      const v = Finance.accountBalance(s, a2);
      return stat(i === 0 ? "account-balance" : "attach-money", i === 0 ? "accent" : "inc", isIsolated(a2) ? `${a2.name} · fora do Saldo atual` : a2.name, money(v), { act: "edit-account", data: { id: a2.id }, cls: v < 0 ? "red" : "" });
    })) + btn(on("cartoes") ? "Contas e cartões" : "Contas", { act: "page", data: { view: "money", page: "contas" }, cls: "quiet wide" });
    const a = on("metas") ? ScreenRules.goalAlert(s, today2, hidden()) : null;
    const alert = a ? `<section class="goalAlert" role="note">${icon("warning", 22, "fill")}<div><b>${esc(a.title)}</b>${a.text ? `<p>${esc(a.text)}</p>` : ""}
    <button type="button" class="btn link" data-act="edit-goal" data-id="${attr(a.goal.id)}">Ajustar contribuição</button></div></section>` : "";
    const cardList = on("cartoes") ? MoneyView.cards(s, today2) : [];
    const cardBlocks = !on("cartoes") ? "" : cardList.length ? cardList.map((r) => cardBlock(r)).join("") : panel([panelRow({ act: "new-card", icon: "credit-card", tone: "card", title: "Cadastrar um cartão", sub: "Para acompanhar fatura, limite e vencimento", chevron: true })]);
    const pg = (page) => ({ act: "page", data: { view: "money", page } });
    const usage = Finance.budgetUsage(s, ymOf(today2)), lims = [...s.limits].filter(([, l]) => l > 0);
    const over = lims.filter(([c, l]) => (usage.get(c) || 0) > l).length, near = lims.filter(([c, l]) => {
      const u = usage.get(c) || 0;
      return u >= l * 0.8 && u <= l;
    }).length;
    const target = s.goals.reduce((n3, g) => n3 + g.target, 0), debts = Debts.list(s).filter((d) => !d.done), shared = s.shared ?? [];
    const tiles = tileGrid([
      on("metas") && tile({ ...pg("metas"), icon: "flag", tone: "goal", label: `Metas${s.goals.length ? ` · ${s.goals.length}` : ""}`, value: s.goals.length ? money(o.inGoals) : "Criar", sub: s.goals.length ? "guardados" : "Organize objetivos como viagens e reservas", hide: hidden(), pct: target > 0 ? Math.min(100, o.inGoals * 100 / target) : null }),
      on("limites") && tile({
        ...pg("limites"),
        icon: "speed",
        tone: over ? "exp" : "accent",
        label: `Limites${s.limits.size ? ` · ${s.limits.size}` : ""}`,
        value: !s.limits.size ? "Definir" : over ? Words.count(over, "categoria", "categorias") : near ? Words.count(near, "categoria", "categorias") : "Tudo dentro",
        sub: !s.limits.size ? "Nenhum limite ainda" : over ? "acima do limite" : near ? "perto do limite" : "nenhum perto do teto",
        hide: hidden(),
        pct: lims.length ? Math.max(...lims.map(([c, l]) => Math.max(0, (usage.get(c) || 0) * 100 / l))) : null
      }),
      on("dividas") && tile({ ...pg("dividas"), icon: "request-quote", tone: "exp", label: "Dívidas", value: debts.length ? money(debts.reduce((n3, d) => n3 + d.pendingTotal, 0)) : "Nenhuma", sub: debts.length ? `${debts.length} em aberto` : "em aberto" }),
      on("compartilhadas") && tile({ act: "shared-list", icon: "group", tone: "inc", label: "Compartilhadas", value: shared.length ? null : "Dividir", sub: shared.length ? sharedCardSubtitle(s) : "e ver quem já pagou" }),
      on("simulador") && tile({ act: "simulator", icon: "science", tone: "neutral", label: "E se…?", value: "Testar", sub: "antes de decidir" }),
      tile({ ...pg("categorias"), icon: "sell", tone: "neutral", label: "Categorias", value: String(s.cats.expense.length + s.cats.income.length), sub: `${s.cats.expense.length} de despesa · ${s.cats.income.length} de receita` })
    ]);
    const nHidden = Features.hidden(s).length;
    const hint = `<button type="button" class="btn link featHint" data-act="features-page">${icon("tune", 18)}<span>Escolher o que aparece no app${nHidden ? ` · ${Words.count(nHidden, "recurso oculto", "recursos ocultos")}` : ""}</span></button>`;
    return head + `<div class="stack">${ctx.cols === 1 ? summary + alert + cardBlocks + tiles + hint : cols2(summary + alert + cardBlocks, tiles + hint)}</div>`;
  }
  function cardBlock(r) {
    const c = r.card, h = hidden(), days = r.invoice ? `, ${inDays(r.daysToDue)}` : "";
    const use = h ? "Uso do limite oculto" : `${r.pct}% do limite · disponível ${Money.format(r.available)}`;
    return `<article class="cardBlock w-card"><div class="cardTop">
      <button type="button" class="cardInfo" data-act="card-detail" data-id="${attr(c.id)}" aria-label="${attr(`${c.name}, ${r.invoice ? `fatura de ${money(r.open)}, vence em ${dm4(r.invoice.due)}` : "sem fatura em aberto"}. ${MoneyView.barDescription(r, h)}. Abrir o cartão`)}">
        ${ring(h ? 0 : r.pct, "credit-card", "card")}<span class="meta"><small>${esc(c.name)}</small><b class="num">${r.invoice ? money(r.open) : "Sem fatura"}</b></span></button>
      ${r.invoice ? btn("Pagar fatura", { act: "pay-invoice", data: { id: c.id }, cls: "ink", label: `Pagar fatura ${c.name}` }) : ""}</div>
    <small class="cardLine${r.band === "CRITICAL" ? " strong" : ""}">${r.band === "CRITICAL" ? icon("warning", 15) + " " : ""}${esc(use)}</small>
    <small class="cardLine${r.dueSoon && r.daysToDue <= 1 ? " red" : ""}">Fecha dia ${c.close} · vence dia ${c.due}${days}</small></article>`;
  }
  function accountsPage() {
    const s = ctx.state, today2 = ctx.today;
    const few = s.accounts.length >= 1 && s.accounts.length <= 4;
    const accNote = (a) => {
      if (isIsolated(a)) return "Fora do Saldo atual";
      const res = MoneyView.reservedFrom(s, a);
      return res > 0 ? `+ ${money(res)} guardados em metas` : "Saldo atual";
    };
    const accTone = (i) => i === 0 ? "accent" : "inc", accIcon = (i) => i === 0 ? "account-balance" : "attach-money";
    const accRows = few ? tileGrid(s.accounts.map((a, i) => {
      const v = Finance.accountBalance(s, a);
      return tile({ act: "edit-account", data: { id: a.id }, icon: accIcon(i), tone: accTone(i), label: a.name, value: money(v), valueCls: v < 0 ? "red" : "", sub: accNote(a) });
    })) : s.accounts.length ? panel(s.accounts.map((a, i) => {
      const v = Finance.accountBalance(s, a);
      return panelRow({ act: "edit-account", data: { id: a.id }, icon: accIcon(i), tone: accTone(i), title: a.name, sub: accNote(a), right: `<b class="amount num${v < 0 ? " red" : ""}">${money(v)}</b>` });
    })) : '<p class="panel pad muted">Adicione uma conta para acompanhar seu saldo.</p>';
    const cardCards = MoneyView.cards(s, today2).map(cardBlock).join("") || '<p class="panel pad muted">Adicione um cartão para acompanhar faturas e vencimentos.</p>';
    const accounts = `<section class="stack">${groupHead("Contas", btn("Conta", { act: "new-account", cls: "quiet small", icon: "add", iconSize: 18, label: "Adicionar conta" }))}${accRows}
    ${s.accounts.length >= 2 ? btn("Transferir entre contas", { act: "new-transfer", icon: "transfer", iconSize: 18, cls: "quiet wide" }) : ""}</section>`;
    const cardsSec = `<section class="stack">${groupHead("Cartões", btn("Cartão", { act: "new-card", cls: "quiet small", icon: "add", iconSize: 18, label: "Adicionar cartão" }))}${cardCards}</section>`;
    const total = MoneyView.overview(s, today2).inAccounts, big2 = giant("Saldo nas contas", money(total), { cls: total < 0 ? "negative" : "" });
    if (!Features.visible(s, "cartoes")) return pageHead("Contas") + `<div class="stack">${big2}${accounts}</div>`;
    return pageHead("Contas e cartões") + `<div class="stack">${big2}${cols2(accounts, cardsSec)}</div>`;
  }
  var ymShort = (ym) => `${MONTHS_SHORT[ymMonth(ym) - 1]}/${ymYear(ym)}`;
  function invoiceState(s, c, i, currentYm) {
    if (!i || i.total <= 0 || i.ym === currentYm && !i.paid) return "";
    const on = Finance.paidOn(s, c, i), paid = esc(`${money(i.paid)}${on ? ` em ${brDate(on)}` : ""}`);
    if (i.open <= 0) return `<div class="panel invState w-inc">${icon("check", 24)}<span><b>Fatura paga</b><small class="num">${paid}</small></span></div>`;
    return `<div class="panel invState w-card"><span><small>Em aberto nesta fatura</small><b class="num big">${money(i.open)}</b>${i.paid ? `<small class="num">Já pago: ${paid}</small>` : ""}</span>
    ${i.ym === currentYm ? "" : btn(i.closed ? "Pagar" : "Adiantar", { cls: "ink", id: "cdAdvance", label: `${i.closed ? "Pagar" : "Adiantar"} a fatura de ${ymShort(i.ym)}` })}</div>`;
  }
  function cardDetailSheet(id, shownYm = null) {
    const s = ctx.state, c = card(s, id);
    if (!c) return;
    const r = MoneyView.cardRow(s, c, ctx.today), st2 = Finance.cardStatus(s, c, ctx.today);
    const inv = r.invoice;
    const ym = shownYm ?? (inv ?? st2.invoices.at(-1))?.ym ?? Finance.invoiceYm(c, ctx.today);
    const buys = s.txs.filter((t) => t.cardId === c.id && t.kind === "expense" && Finance.txInvoiceYm(c, t) === ym).sort((a, b) => a.date < b.date ? 1 : -1);
    const buyRows = buys.map((t) => `<div class="invBuy">${txRow(t)}${t.invoice != null ? '<small class="muted invPicked">Fatura escolhida à mão</small>' : ""}
      <div class="invMove">${btn(`Para ${ymShort(ym - 1)}`, { cls: "soft small", data: { move: -1, id: t.id }, icon: "chevron-left", iconSize: 16 })}${btn(`Para ${ymShort(ym + 1)}`, { cls: "soft small", data: { move: 1, id: t.id }, icon: "chevron-right", iconSize: 16 })}</div></div>`).join("");
    const hist = [...st2.invoices].reverse().slice(0, 12).map((i) => `<div class="msLine"><span>${esc(brMonthLabel(i.ym))} · vence ${dm4(i.due)}</span><b class="num ${i.open > 0 ? "red" : "green"}">${i.open > 0 ? esc(`Em aberto: ${money(i.open)}`) : `Paga · ${money(i.total)}`}</b></div>`).join("");
    const body = `${inv ? giant(`Fatura vence em ${dm4(inv.due)}`, money(inv.open), {
      side: `<small>${esc(r.daysToDue < 0 ? "vencida" : r.daysToDue === 0 ? "vence hoje" : r.daysToDue === 1 ? "amanhã" : `daqui a ${r.daysToDue} dias`)}</small>`,
      support: esc(hidden() ? "Uso do limite oculto" : `${r.pct}% do limite · disponível ${Money.format(r.available)}`)
    }) + `<span class="usage${hidden() ? " sensitive" : ""}" role="img" aria-label="${attr(MoneyView.barDescription(r, hidden()))}"><i style="width:${Math.min(100, r.pct)}%"></i></span>
        ${btn("Pagar fatura", { cls: "ink wide", id: "cdPay" })}` : giant("Fatura aberta", money(0), { support: "Sem fatura em aberto" })}
    <h4 class="subhead">Compras por fatura</h4>
    <div class="panel invNav">${btn("", { cls: "icon", id: "cdPrev", icon: "chevron-left", iconSize: 20, label: "Fatura anterior" })}
      <span><b>${esc(`Fatura de ${ymShort(ym)}`)}</b><small class="muted">${esc(`fecha ${brDate(Finance.invoiceClose(c, ym))} · vence ${brDate(Finance.invoiceDue(c, ym))}`)}</small></span>
      ${btn("", { cls: "icon", id: "cdNext", icon: "chevron-right", iconSize: 20, label: "Próxima fatura" })}</div>
    ${invoiceState(s, c, st2.invoices.find((i) => i.ym === ym), inv?.ym)}
    <div class="panel txPanel">${buys.length ? buyRows : '<p class="muted padIn">Nenhuma compra nesta fatura.</p>'}</div>
    <p class="muted small">Se o banco colocou uma compra em outra fatura, mova para a anterior ou a seguinte. A data da compra não muda; numa compra parcelada, as parcelas seguintes vão junto.</p>
    ${hist ? `<h4 class="subhead">Histórico de faturas</h4><section class="panel pad">${hist}</section>` : ""}
    <div class="sheetActions">${btn("Lançar estorno neste cartão", { cls: "quiet", id: "cdRefund", icon: "north-east", iconSize: 18 })}${btn("Editar cartão", { cls: "quiet", id: "cdEdit", icon: "edit", iconSize: 18 })}</div>`;
    openSheet({ title: c.name, subtitle: `Fecha dia ${c.close} · vence dia ${c.due}`, ground: "card", body, onMount: (d) => {
      d.querySelector("#cdPay")?.addEventListener("click", () => ctx.actions["pay-invoice"]({ dataset: { id: c.id } }));
      d.querySelector("#cdAdvance")?.addEventListener("click", () => ctx.actions["pay-invoice"]({ dataset: { id: c.id, due: Finance.invoiceDue(c, ym) } }));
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
    const openD = list2.filter((d) => !d.done), total = openD.reduce((n3, d) => n3 + d.pendingTotal, 0);
    const rows = list2.map((d) => {
      const paidPct = d.totalCount > 0 ? d.paidCount * 100 / d.totalCount : 0;
      return `<button type="button" class="ringRow${d.done ? "" : " w-exp"}" data-act="${d.next ? "edit-tx" : "open-moves"}" data-id="${attr(d.next?.id ?? "")}" data-q="${attr(d.name)}">
      ${ring(paidPct, "request-quote", d.done ? "inc" : "exp", 56)}<span class="meta"><small>${esc(Words.ordinal(d.name))}</small><b class="num">${d.done ? "Quitada" : money(d.pendingTotal)}</b>
        <small>${esc([`${d.paidCount} de ${d.totalCount} parcelas pagas`, d.next ? `próxima: ${money(d.next.value)} em ${dm4(d.next.date)}` : ""].filter(Boolean).join(" · "))}</small></span>${icon("chevron-right", 18, "chev")}</button>`;
    }).join("");
    return pageHead("Dívidas", "Empréstimos e financiamentos em parcelas, montados a partir dos lançamentos da categoria Dívidas.") + `<div class="stack narrow">${giant("Falta pagar", money(total), { support: openD.length ? `${Words.count(openD.length, "dívida", "dívidas")} em aberto` : "Nenhuma dívida em aberto" })}
    ${rows || '<p class="panel pad muted">Ao lançar uma parcela de empréstimo ou financiamento, use a categoria Dívidas.</p>'}
    ${btn("Nova dívida", { act: "new-tx", data: { kind: "expense", category: Debts.CATEGORY }, cls: "quiet wide", icon: "add", iconSize: 18 })}</div>`;
  }
  function limitsPage() {
    const s = ctx.state, usage = Finance.budgetUsage(s, ymOf(ctx.today));
    const rows = [...s.limits].map(([cat, lim]) => {
      const u = usage.get(cat) || 0, p = lim > 0 ? u * 100 / lim : 0, left = lim - u;
      const tone = left < 0 ? "exp" : p >= 80 ? "goal" : "accent";
      const status = u > lim ? "Limite ultrapassado" : p >= 100 ? "Limite atingido" : p >= 80 ? "Atenção: perto do limite" : "Dentro do limite";
      return `<button type="button" class="ringRow${p >= 80 ? ` w-${tone}` : ""}" data-act="edit-limit" data-cat="${attr(cat)}" aria-label="${attr(`${Words.ordinal(cat)}: ${money(u)} de ${money(lim)}. ${status}${hidden() ? "" : `, ${pct0(p)}% usado`}. Editar o limite`)}">
      ${ring(hidden() ? 0 : p, catIcon(cat), tone, 56)}<span class="meta"><small>${esc(Words.ordinal(cat))}</small>
        <b class="num">${left < 0 ? `passou ${money(-left)}` : `${p >= 80 ? "só " : ""}${money(left)} livres`}</b><small class="num">${money(u)} de ${money(lim)}</small></span>
      ${hidden() ? "" : `<b class="tilePct num t-${tone}">${pct0(p)}%</b>`}</button>`;
    }).join("");
    const lims = [...s.limits], total = lims.reduce((n3, [, l]) => n3 + l, 0), used = lims.reduce((n3, [c]) => n3 + (usage.get(c) || 0), 0), free = total - used;
    return pageHead("Limites mensais", "Inclui lançamentos pendentes deste mês.") + `<div class="stack narrow">${lims.length ? giant(free < 0 ? "Passou neste mês" : "Livres neste mês", money(Math.abs(free)), { cls: free < 0 ? "negative" : "", support: `${money(used)} usados de ${money(total)}` }) : ""}
    ${rows || '<p class="panel pad muted">Defina quanto deseja gastar por categoria para acompanhar seus gastos do mês.</p>'}
    ${btn("Adicionar limite", { act: "new-limit", cls: "quiet wide", icon: "add", iconSize: 18 })}</div>`;
  }
  function categoriesPage() {
    const s = ctx.state, kind = ctx.catKind === "income" ? "income" : "expense", list2 = s.cats[kind];
    const rows = list2.map((c, i) => `<li class="catItem" data-i="${i}" data-cat="${attr(c)}">
    <button type="button" class="dragHandle" data-handle="${i}" aria-label="${attr(`Reordenar ${c}. Use as setas para cima e para baixo`)}" aria-describedby="catsHelp">${icon("drag-indicator", 22)}</button>
    <button type="button" class="catName" data-act="cat-edit" data-kind="${kind}" data-cat="${attr(c)}">${toneTile(catIcon(c), catTone(c), 40)}<span>${esc(Words.ordinal(c))}</span></button>
    <span class="catActs">
      <button type="button" class="btn icon tiny" data-act="cat-move" data-kind="${kind}" data-i="${i}" data-d="-1" aria-label="${attr(`Mover ${c} para cima`)}"${i === 0 ? " disabled" : ""}>${icon("arrow-upward", 18)}</button>
      <button type="button" class="btn icon tiny" data-act="cat-move" data-kind="${kind}" data-i="${i}" data-d="1" aria-label="${attr(`Mover ${c} para baixo`)}"${i === list2.length - 1 ? " disabled" : ""}>${icon("arrow-downward", 18)}</button>
      <button type="button" class="btn icon tiny" data-act="cat-archive" data-kind="${kind}" data-cat="${attr(c)}" aria-label="${attr(`Arquivar ${c}`)}">${icon("archive", 18)}</button></span></li>`).join("");
    return pageHead("Categorias", "Toque para editar, arraste para ordenar.") + `<div class="stack narrow">${segmented("catKind", [["expense", ScreenRules.catsTab("expense", s.cats.expense.length)], ["income", ScreenRules.catsTab("income", s.cats.income.length)]], kind, { label: "Tipo de categoria" })}
    <ul class="catList panel" id="catList" aria-label="${kind === "income" ? "Categorias de receita" : "Categorias de despesa"}">${rows}</ul>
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
          const n3 = f2.name.value;
          if (n3.trim() === cat) {
            closeSheet();
            return;
          }
          const o = Ops.renameCategory(ctx.state, kind, cat, n3);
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
    const n3 = await promptDlg("Nova categoria", kind === "income" ? "Categoria de receita." : "Categoria de despesa.", { label: "Nome", max: 40 }, { ok: "Adicionar" });
    if (n3 == null) return;
    const o = Ops.addCategory(ctx.state, kind, n3);
    if (!o.ok) return notice(o.title, o.message);
    ctx.replace(o.state);
    toast("Categoria adicionada");
  }

  // js/screens.js
  var cap3 = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  var cols = (...c) => ctx.cols === 1 ? c.flat().join("") : `<div class="cols cols${c.length}">${c.map((x) => `<div class="col">${x.join("")}</div>`).join("")}</div>`;
  var assistOn = () => ctx.device.assistTips || ctx.device.assistAsk;
  var visibleTips = (all) => all.filter((t) => !ctx.device.dismissedTips.includes(t.id));
  var signedMoney = (c) => (c >= 0 ? "+" : "−") + Money.format(Math.abs(c));
  var dm5 = (d) => `${d.slice(8, 10)}/${d.slice(5, 7)}`;
  function prevMonthEnd(s, ym) {
    const first = ymFirst(ym);
    return s.txs.some((t) => t.date < first) ? Finance.balanceAt(s, ymLast(ym - 1)) : null;
  }
  var txTone = (t, neutral = false) => neutral ? "neutral" : isTransfer(t) ? "accent" : isGoal(t) ? "goal" : t.cardPayment ? "card" : catTone(TxForm.displayCategory(t.category));
  var txIcon = (t) => isGoal(t) ? "flag" : isTransfer(t) ? "transfer" : t.cardPayment ? "credit-card" : catIcon(TxForm.displayCategory(t.category));
  var eye = () => ["toggle-privacy", ctx.state.privacy ? "visibility-off" : "visibility", ctx.state.privacy ? "Mostrar valores financeiros" : "Ocultar valores financeiros"];
  function homeView() {
    const s = ctx.state, today2 = ctx.today, ym = ymOf(today2);
    const t = Totals.month(Finance.homeView(s), ym, today2), bal = t.opening, fut = t.closing, fl = Finance.monthFlow(s, ym);
    const firstDay = !s.txs.length;
    const forecast = `<span class="fcLine">Previsto em ${dm5(ymLast(ym))}: <b class="num${fut < 0 ? " negative" : ""}">${money(fut)}</b><button type="button" class="infoBtn" data-act="forecast-info" aria-label="Como o saldo previsto é calculado">${icon("info", 18)}</button></span>`;
    const hero = `<section class="stack" aria-label="Saldo">${giant("Saldo atual", money(bal), { cls: bal < 0 ? "negative" : "", support: firstDay ? "Lance o que entrou ou saiu e o Finan+ faz as contas." : forecast })}
    ${firstDay ? "" : statGrid([stat("arrow-upward", "inc", "Recebidos", money(fl.income)), stat("arrow-downward", "exp", "Gastos", money(fl.expense))])}${isolatedStrip(s)}</section>`;
    const start = firstDay ? panel([
      panelRow({ act: "new-tx", data: { kind: "income" }, icon: "arrow-upward", tone: "inc", title: "Lançar uma receita", sub: "Por exemplo, o salário", chevron: true }),
      panelRow({ act: "new-tx", data: { kind: "expense" }, icon: "arrow-downward", tone: "exp", title: "Lançar uma despesa", sub: "Por exemplo, o mercado", chevron: true }),
      !s.cards.length && Features.visible(s, "cartoes") && panelRow({ act: "new-card", icon: "credit-card", tone: "card", title: "Cadastrar um cartão", sub: "Para acompanhar a fatura", chevron: true })
    ]) : "";
    const groups = HomeAdvice.upcoming(s, today2, 4);
    const attention = groups.length ? attentionBlock(groups[0]) : "";
    const tiles = homeTiles(), due2 = dueCard(groups, Totals.goalsPlanned(s, ym, today2)), assist = homeAssistCard();
    const body = ctx.cols === 1 ? hero + attention + start + tiles + due2 + assist : cols([hero, attention, start, tiles], [due2, assist]);
    return `<h2 id="homeTitle" class="srOnly">Início</h2><div class="stack">${body}</div>`;
  }
  function isolatedStrip(s) {
    const n3 = s.accounts.filter(isIsolated).length;
    return n3 ? `<button type="button" class="isoStrip" data-act="page" data-view="money" data-page="contas">${icon("savings", 20, "fill")}<span>${esc(`${money(Finance.isolatedBalance(s))} em ${Words.count(n3, "conta", "contas")} fora do saldo`)}</span>${icon("chevron-right", 18, "chev")}</button>` : "";
  }
  var dayName = (d) => `${dom(d)} de ${MONTHS[ymOf(d) % 12]}`;
  function attentionBlock(g) {
    const r = g.items[0], today2 = ctx.today, tx2 = r.invoice ? null : ctx.state.txs.find((x) => x.id === r.refId);
    const when = g.date < today2 ? `Venceu em ${dayName(g.date)}` : g.date === today2 ? "Vence hoje" : g.date === addDays(today2, 1) ? "Vence amanhã" : `Vence em ${dayName(g.date)}`;
    const pay = r.invoice ? btn("Pagar fatura", { act: "pay-invoice", data: { id: r.refId, due: r.date }, cls: "ink" }) : tx2 ? btn("Já paguei", { act: "toggle-paid", data: { id: tx2.id }, cls: "ink", label: `Já paguei: ${Words.ordinal(r.title)}` }) : "";
    return `<section class="panel attention" aria-label="Conta mais urgente"><button type="button" class="attInfo" data-act="${r.invoice ? "pay-invoice" : "edit-tx"}" data-id="${attr(r.refId)}"${r.invoice ? ` data-due="${attr(r.date)}"` : ""}>
    <small class="${g.date <= today2 ? "red" : ""}">${esc(when)}</small><b>${esc(Words.ordinal(r.title))}</b><span class="num">${money(r.amount)}</span></button>${pay}</section>`;
  }
  function homeTiles() {
    const s = ctx.state, today2 = ctx.today, h = hidden(), on = (id) => Features.visible(s, id), out = [];
    const inv = on("cartoes") ? MoneyView.cards(s, today2).find((r) => r.invoice) : null;
    if (inv) {
      const d = inv.daysToDue;
      out.push(tile({
        act: "card-detail",
        data: { id: inv.card.id },
        icon: "credit-card",
        tone: "card",
        label: `Fatura ${inv.card.name}`,
        value: money(inv.open),
        hide: h,
        pct: inv.card.limit > 0 ? inv.pct : null,
        sub: d < 0 ? "vencida" : d === 0 ? "vence hoje" : d === 1 ? "vence amanhã" : `vence em ${d} dias`
      }));
    }
    if (on("limites") && s.limits.size) {
      const usage = Finance.budgetUsage(s, ymOf(today2));
      const [cat, lim] = [...s.limits].filter(([, l]) => l > 0).sort((a, b) => (usage.get(b[0]) || 0) / b[1] - (usage.get(a[0]) || 0) / a[1])[0] ?? [];
      if (cat != null) {
        const u = usage.get(cat) || 0, left = lim - u;
        out.push(tile({ act: "page", data: { view: "money", page: "limites" }, icon: "speed", tone: left < 0 ? "exp" : "accent", label: "Limite", value: Words.ordinal(cat), hide: h, pct: Math.max(0, u * 100 / lim), sub: left < 0 ? `passou ${money(-left)}` : `${money(left)} livres` }));
      }
    }
    if (on("metas")) for (const g of s.goals) {
      const left = Math.max(0, g.target - g.saved);
      out.push(tile({ act: "goal-open", data: { id: g.id }, icon: "flag", tone: "goal", label: g.name, value: money(left === 0 ? g.target : left), hide: h, pct: g.target > 0 ? Math.min(100, g.saved * 100 / g.target) : null, sub: left === 0 ? "meta completa" : "para completar" }));
    }
    return out.length ? `<div class="carousel n${Math.min(3, out.length)}" role="group" aria-label="Fatura, limite e metas">${out.join("")}</div>` : "";
  }
  function forecastInfo() {
    const s = Finance.homeView(ctx.state), today2 = ctx.today, ym = ymOf(today2), t = Totals.month(s, ym, today2);
    const math = hidden() ? null : ScreenRules.forecastMath(t);
    const prev = prevMonthEnd(s, ym), diff = t.closing - (prev ?? 0);
    const row2 = (l, v, sign = "", cls = "") => `<div class="msLine"><span>${esc(l)}</span><b class="num ${cls}">${sign}${money(v)}</b></div>`;
    openSheet({
      title: `Previsto em ${dm5(ymLast(ym))}`,
      subtitle: "A conta, passo a passo.",
      body: `${giant("Previsto", money(t.closing), { cls: t.closing < 0 ? "negative" : "", support: prev === null || hidden() ? "" : esc(`${signedMoney(diff)} comparado ao fim de ${MONTHS[(ym - 1) % 12]}`) })}
    ${math ? `<section class="panel pad">${row2("Saldo de hoje", t.opening)}${row2("A receber", t.toReceive, "+ ", "green")}${row2("A pagar", t.toPay, "− ", "red")}${t.goalsPlanned > 0 ? row2("Para as metas", t.goalsPlanned, "− ", "goalTxt") : ""}
      <div class="msLine total"><span>Previsto</span><b class="num${t.closing < 0 ? " red" : ""}">${money(t.closing)}</b></div></section>` : ""}
    <p class="muted">Considera valores pendentes (inclusive atrasados), faturas, recorrências e os aportes planejados nas metas que ainda faltam neste mês. O que você já guardou numa meta já saiu do saldo e não é descontado de novo.</p>
    <div class="sheetActions">${btn("Entendi", { cls: "primary", id: "infoOk" })}</div>`,
      onMount: (d) => {
        d.querySelector("#infoOk").onclick = () => closeSheet();
      }
    });
  }
  var dueSub = (label) => {
    const t = label.toLowerCase().replace(/^próximo mês · /, "");
    return t[0].toUpperCase() + t.slice(1);
  };
  function dueCard(groups, goalsPlanned) {
    const s = ctx.state, today2 = ctx.today, ym = ymOf(today2), planned = Features.visible(s, "metas") ? goalsPlanned : 0;
    const rest = groups.flatMap((g) => g.items.map((r) => [r, g])).slice(1);
    if (!groups.length && !planned) return `<section class="panel pad emptyDue"><p class="okLine">${icon("check", 20, "green")}<b>Nenhum pagamento pendente</b></p><p class="muted">Quando houver uma conta ou fatura, ela aparecerá aqui.</p></section>`;
    if (!rest.length && !planned) return "";
    const row2 = ([r, g]) => panelRow({
      act: r.invoice ? "pay-invoice" : "edit-tx",
      data: r.invoice ? { id: r.refId, due: r.date } : { id: r.refId },
      icon: r.invoice ? "credit-card" : catIcon(TxForm.displayCategory(r.category)),
      tone: r.invoice ? "card" : g.overdue ? "exp" : catTone(TxForm.displayCategory(r.category)),
      title: Words.ordinal(r.title),
      sub: dueSub(ScreenRules.dueGroupLabel(g, today2)),
      right: `<b class="amount num${g.overdue ? " red" : ""}">${money(r.amount)}</b>`,
      aria: `${Words.ordinal(r.title)}, ${money(r.amount)}, ${brDate(r.date)}. Abrir o pagamento`
    });
    const goals = planned ? panelRow({ act: "page", data: { view: "money", page: "metas" }, icon: "flag", tone: "goal", title: "Guardar nas metas", sub: MonthCalendar.dayTitle(ymLast(ym), today2), right: `<b class="amount num">${money(planned)}</b>` }) : "";
    const more = `<button type="button" class="btn link" data-act="open-moves" data-from="${ymFirst(ym)}" data-to="${ymLast(ym)}">Ver todos</button>`;
    return panel([...rest.filter((x) => !x[1].nextMonth).map(row2), goals, ...rest.filter((x) => x[1].nextMonth).map(row2)], { title: "Próximos vencimentos", action: more });
  }
  function homeAssistCard() {
    if (!Features.visible(ctx.state, "assistente")) return "";
    const d = ctx.device;
    if (!assistOn()) return "";
    const s = ctx.state, today2 = ctx.today;
    let txt = "Pergunte sobre seus gastos.", tone = "accent";
    if (d.assistTips) {
      const risk = HomeAdvice.risk(s, today2);
      if (risk) {
        tone = "exp";
        txt = ScreenRules.riskParts(risk, hidden()).map((p) => p.tone ? `<b class="${p.tone === "neg" ? "red" : "green"}">${esc(p.text)}</b>` : esc(p.text)).join("");
      } else {
        const rep = Insights.report(s, today2, money), line2 = [...rep.highlights, ...rep.lines].find((l) => !HomeAdvice.repeatsCards(l));
        const tip = visibleTips(Insights.tips(s, today2, money))[0];
        txt = esc(line2 ?? (tip ? `${tip.title}: ${tip.text}` : "Veja o resumo do mês e as dicas."));
      }
    }
    return `<section class="panel assistRow" aria-label="Assistente"><button type="button" class="pRow" data-act="go" data-view="assist"${d.assistTips ? "" : ' data-focus="ask"'}>
    ${toneTile(tone === "exp" ? "warning" : "auto-awesome", tone, 40)}<span class="meta"><b>Assistente</b><small>${txt}</small></span></button>${featureMenu("assistente")}</section>`;
  }
  function tipItem(t, o = {}) {
    const canOpen = t.query != null || t.from != null;
    return `<article class="tip w-goal${o.dismissed ? " dismissed" : ""}">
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
    const b = (id, label) => `<button type="button" role="tab" data-act="moves-view" data-v="${id}" aria-selected="${v === id}" aria-label="Visualização em ${label.toLowerCase()}" class="${v === id ? "selected" : ""}">${label}</button>`;
    return `<div class="viewSwitch" role="tablist" aria-label="Modo de exibição">${b("list", "Lista")}${b("calendar", "Calendário")}</div>`;
  }
  var monthArrows = (label, act = "moves-shift") => `<div class="monthArrows">${roundBtn("chevron-left", "Mês anterior", act, { d: -1 })}
  <h3 class="periodLabel" aria-live="polite">${esc(label)}</h3>${roundBtn("chevron-right", "Próximo mês", act, { d: 1 })}</div>`;
  function filterChips() {
    const f2 = ctx.moves;
    const chip = (c, label, on) => `<button type="button" class="chip${on ? " on" : ""}" data-act="moves-chip" data-c="${c}" aria-pressed="${on}">${label}</button>`;
    return `<div class="chips" role="group" aria-label="Filtros">${chip("all", "Todos", !f2.kind && !f2.st)}${chip("income", "Receitas", f2.kind === "income")}${chip("expense", "Despesas", f2.kind === "expense")}${chip("pending", "Pendentes", f2.st === "pending")}</div>`;
  }
  function movesView() {
    movesDefaults();
    const f2 = ctx.moves;
    const calOn = Features.visible(ctx.state, "calendario"), cal = calOn && ctx.movesView === "calendar";
    const custom = Period.fullMonth(f2.from, f2.to) == null || f2.st === "paid";
    const tools = cal ? "" : topPill([ctx.cols === 1 && ["moves-search", "search", "Buscar", {}, f2.searchOpen || f2.q ? "on" : ""], ["moves-filters", "tune", custom ? "Período e filtros (filtro ativo)" : "Período e filtros", {}, custom ? "on" : ""]]);
    const title = `<div class="movesHead"><h2 id="movesTitle" class="${calOn ? "srOnly" : "screenTitle"}">Lançamentos</h2>${calOn ? viewSwitch() : ""}${tools}</div>`;
    if (cal) return title + calendarView();
    const search = `<div class="searchField" id="movesSearch"${ctx.cols === 1 && !f2.searchOpen && !f2.q ? " hidden" : ""}>${icon("search", 20)}<input id="q" type="search" placeholder="Buscar descrição, categoria ou anotação" aria-label="Buscar lançamentos (descrição, categoria ou anotação)" value="${attr(f2.q)}" maxlength="60">
    <button type="button" class="searchX" data-act="moves-search-clear" aria-label="Limpar a busca">${icon("close", 20)}</button></div>`;
    const head = `${ctx.cols === 1 ? search : ""}${monthArrows(Period.label(f2.from, f2.to))}<div id="movesTotals"></div>${ctx.cols === 1 ? "" : search}${filterChips()}`;
    const list2 = `<section class="listSection" aria-label="Lançamentos do período"><div id="periodTransactions"></div></section>`;
    return title + (ctx.cols === 1 ? head + list2 : `<div class="movesGrid"><aside class="movesAside">${head}</aside><div>${list2}</div></div>`);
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
    const lead = (d) => {
      const t = MonthCalendar.dayTitle(d, today2), w = d === today2 ? "Hoje" : d === addDays(today2, -1) ? "Ontem" : d === addDays(today2, 1) ? "Amanhã" : "";
      return w ? `${w}, ${t.charAt(0).toLowerCase()}${t.slice(1)}` : t;
    };
    const rows = groups.map((g) => `<h4 class="dayHead"><span>${esc(lead(g.date))}</span>${dayTotalHtml(Period.dayTotal(g.txs))}</h4>${g.txs.map((t) => txRow(t, { noDate: true })).join("")}`).join("");
    return {
      totals,
      count: all.length,
      list: rows ? `<div class="panel txPanel">${rows}</div>` + (all.length > shown.length ? btn(`Mostrar mais (${all.length - shown.length} restantes)`, { act: "moves-more", cls: "soft wide" }) : "") : String(f2.q || "").trim() ? `<div class="empty panel">${toneTile("search", "accent", 60)}<b>Nenhum lançamento encontrado</b><span>Tente outra palavra ou troque o mês. A busca procura na descrição, na categoria e nas anotações.</span></div>` : f2.st === "pending" ? `<div class="empty panel">${toneTile("check", "inc", 60)}<b>Nada pendente neste período</b><span>Tudo o que está lançado já foi pago ou recebido.</span></div>` : `<div class="empty panel">${toneTile("view-list", "accent", 60)}<b>Nenhum lançamento neste período</b><span>Troque o mês ou ajuste os filtros. Você também pode começar por aqui:</span>
        <div class="btnGrid">${btn("Receita", { act: "new-tx", data: { kind: "income" }, icon: "arrow-upward", iconSize: 18, cls: "ink" })}${btn("Despesa", { act: "new-tx", data: { kind: "expense" }, icon: "arrow-downward", iconSize: 18, cls: "ink" })}</div></div>`
    };
  }
  function monthSummaryHtml(t, accumulate) {
    const past = t.whenIs === Totals.WHEN.PAST;
    const [title, main] = accumulate && past ? ["Saldo no fim do mês", t.closing] : accumulate ? ["Previsto no fim do mês", t.closing] : past ? ["Resultado do mês", t.result] : [t.resultForecast < 0 ? "Deve faltar no mês" : "Deve sobrar no mês", t.resultForecast];
    const cells = [];
    if (accumulate) cells.push(stat("account-balance", "accent", t.whenIs === "CURRENT" ? "Saldo atual" : t.whenIs === "FUTURE" ? "Previsto no início do mês" : "Saldo no início do mês", money(t.opening), { cls: t.opening < 0 ? "red" : "" }));
    if (past || !accumulate) {
      cells.push(stat("arrow-upward", "inc", "Entrou", money(t.realizedIn)), stat("arrow-downward", "exp", "Saiu da conta", money(t.realizedOut)));
      if (t.goalsSaved !== 0) cells.push(stat("flag", "goal", "Guardado em metas", money(t.goalsSaved)));
    }
    if (t.toReceive > 0) cells.push(stat("payments", past ? "neutral" : "inc", past ? "Ficou a receber" : "Falta receber", money(t.toReceive)));
    if (t.toPay > 0) cells.push(stat("receipt-long", past ? "neutral" : "exp", past ? "Ficou a pagar" : "Falta pagar", money(t.toPay)));
    if (!past && t.goalsPlanned > 0) cells.push(stat("flag", "goal", "Para as metas", money(t.goalsPlanned)));
    const F = Money.format;
    const note3 = accumulate && !hidden() && !past && (t.realizedOut > 0 || t.goalsSaved > 0) ? (t.realizedOut > 0 && t.goalsSaved > 0 ? `Já saíram ${F(t.realizedOut)} este mês e ${F(t.goalsSaved)} foram para metas.` : t.realizedOut > 0 ? `Já saíram ${F(t.realizedOut)} este mês.` : `${F(t.goalsSaved)} foram para metas este mês.`) + " As compras no cartão contam pela fatura." : "";
    const once = accumulate && !past && t.goalsPlanned === 0 && t.goalsSaved > 0 ? "O que já foi guardado em metas já está fora do saldo atual." : "";
    return `<section class="stack" aria-label="Resumo do mês">${giant(title, money(main), { center: true, cls: main < 0 ? "negative" : "" })}${statGrid(cells)}
    ${note3 || once ? `<p class="msNote">${esc(note3)}${note3 && once ? "<br>" : ""}${esc(once)}</p>` : ""}</section>`;
  }
  function periodSummaryHtml(all) {
    const fl = Finance.flow(all), pend = Period.pending(all);
    const acc = movesAccumulated();
    const bal = acc ? acc.balance : fl.income - fl.expense;
    const forecast = acc ? acc.forecast : bal + pend.toReceive - pend.toPay, hasPend = acc ? forecast !== bal : pend.toReceive > 0 || pend.toPay > 0;
    return `<section class="stack" aria-label="Resumo do período">${giant("Saldo", money(bal), { center: true, cls: bal < 0 ? "negative" : "", support: hasPend ? `previsto <b class="num">${money(forecast)}</b>` : "" })}
    ${statGrid([
      stat("arrow-upward", "inc", "Receitas", money(fl.income)),
      stat("arrow-downward", "exp", "Despesas", money(fl.expense)),
      pend.toReceive > 0 && stat("payments", "inc", "Falta receber", money(pend.toReceive)),
      pend.toPay > 0 && stat("receipt-long", "exp", "Falta pagar", money(pend.toPay))
    ])}
    ${!hidden() && (fl.income > 0 || fl.expense > 0) ? `<p class="msNote">${esc(resultText(fl))}</p>` : ""}
    ${acc ? '<p class="msNote">Saldo acumulado: inclui o saldo das contas que vem dos meses anteriores.</p>' : ctx.device.accumulateBalance ? '<p class="msNote">Com filtro, o saldo mostra só este período (sem acumular).</p>' : ""}</section>`;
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
    const flow = t.hasFlow ? `<b title="Resultado das movimentações deste dia" aria-label="Resultado das movimentações deste dia: ${net > 0 ? "mais " : net < 0 ? "menos " : ""}${attr(Money.format(Math.abs(net)))}">${net > 0 ? "+ " : net < 0 ? "− " : ""}${Money.format(Math.abs(net))}</b>` : "";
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
    const amtCls = trT ? "" : refT ? "green" : goalT && t.kind === "expense" ? "goalTxt" : t.kind === "expense" ? "" : "green";
    const showSt = prev || goalT || trT || payment || refT || late || !t.paid || !!when;
    return `<div class="tx ${t.kind}${goalT ? " goalMove" : ""}${trT ? " transfer" : ""}${t.paid ? "" : " pending"}${payment ? " payment" : ""}${prev ? " projected" : ""}" data-act="${prev ? "edit-recurring" : "edit-tx"}" data-id="${attr(prev ? t.recurringId : t.id)}" role="button" tabindex="0" aria-label="${attr(Words.ordinal(t.desc))}, ${prev ? "previsto, " : ""}${what}${goalT ? "," : " de"} ${attr(money(Math.abs(t.value)))} em ${brDate(t.date)}${noteLine ? `, anotação: ${attr(noteLine)}` : ""}">
    ${toneTile(txIcon(t), txTone(t, prev), 40)}<span class="meta"><b class="txName">${esc(Words.ordinal(t.desc))}</b>${sub && !goalT && !trT && !payment ? `<small>${esc(sub)}</small>` : ""}${noteLine ? `<small class="txNoteLine" title="${attr(t.note)}">${esc(noteLine)}</small>` : ""}${showSt ? `<small class="txStatus ${stCls}">${esc(cardT && !refT && !prev ? when : [statusTxt, when].filter(Boolean).join(" · "))}</small>` : `<small class="srOnly">${esc(statusTxt)}</small>`}</span>
    <span class="amount num ${amtCls}">${sign} ${money(Math.abs(t.value))}</span>${toggle}</div>`;
  }
  function resultText(fl) {
    if (fl.income === fl.expense) return "Neste período, você gastou o mesmo valor que recebeu.";
    if (fl.expense > fl.income) return `Você gastou ${Money.format(fl.expense - fl.income)} a mais do que recebeu.`;
    return `Depois das despesas, sobraram ${Money.format(fl.income - fl.expense)}.`;
  }
  function summaryInfo() {
    const items = [
      "Só valores realizados (pagos ou recebidos), do período escolhido, o mesmo da aba Lançamentos.",
      "Despesas entram na data da compra, compras no cartão incluídas. A fatura só aparece como pagamento de conta, sem contar de novo.",
      "Reservas para meta não são despesa: ficam à parte, em “Guardado em metas”.",
      "Os valores são do mês selecionado. Para mudar, use as setas ao lado do mês."
    ];
    openSheet({ title: "O que entra neste resumo", ground: "green", body: `${panel(items.map((t, i) => `<div class="pRow">${toneTile(["check", "credit-card", "flag", "calendar-month"][i], ["inc", "card", "goal", "accent"][i], 40)}<span class="meta"><span>${esc(t)}</span></span></div>`))}
    <div class="sheetActions">${btn("Entendi", { cls: "primary", id: "infoOk" })}</div>`, onMount: (d) => {
      d.querySelector("#infoOk").onclick = () => closeSheet();
    } });
  }
  function allCategoriesSheet() {
    const s = ctx.state, f2 = ctx.moves;
    const inRange = s.txs.filter((t) => (!f2.from || t.date >= f2.from) && (!f2.to || t.date <= f2.to));
    const c = SummaryView.categories(s, inRange, 1e3);
    const colors = catColors(c.all.map((r) => r.name));
    openSheet({ title: "Todas as categorias", subtitle: Period.label(f2.from, f2.to), ground: "green", body: `<section class="panel pad catRows">${c.all.map((r) => catRowHtml(r, c.all[0]?.value || 1, colors.get(r.name), true)).join("")}</section>` });
  }
  function monthDetailSheet(ym) {
    const s = ctx.state, today2 = ctx.today;
    const m3 = SummaryView.evolution(s, today2, 6).find((x) => x.ym === +ym);
    if (!m3) return;
    const res = m3.income - m3.expense - m3.goals;
    openSheet({
      title: cap3(brMonthYear(m3.ym)),
      subtitle: m3.current ? `Até o dia ${dom(today2)}, o mês ainda está em andamento.` : "Mês encerrado",
      ground: "green",
      body: `${giant("Resultado", money(res), { cls: res < 0 ? "negative" : "" })}${statGrid([stat("arrow-upward", "inc", "Receitas", money(m3.income)), stat("arrow-downward", "exp", "Despesas", money(m3.expense)), m3.goals ? stat("flag", "goal", "Guardado em metas", money(m3.goals)) : ""])}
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
  function catRowHtml(r, max, color, detailed = false) {
    const lim = ctx.state.limits.get(r.name), over = lim != null && r.value > lim;
    const sub = detailed && r.cards.length ? r.cards.length === 1 ? `No cartão ${r.cards[0]}` : `Nos cartões ${r.cards.join(", ")}` : "";
    const limTxt = lim != null && (over || detailed) ? `${over ? "Acima do" : "Dentro do"} limite mensal de ${money(lim)}` : "";
    return `<div class="catRow"><div class="catTop"><span>${esc(Words.ordinal(r.name))}</span><b class="num">${money(r.value)}</b></div>
    <div class="catBar2${hidden() ? " sensitive" : ""}"><i style="width:${Math.max(3, r.value * 100 / max)}%;background:${color}"></i></div>
    ${sub || limTxt ? `<small class="${over ? "red" : "muted"}">${esc([sub, limTxt].filter(Boolean).join(" · "))}</small>` : ""}</div>`;
  }
  function reportsView() {
    movesDefaults();
    const s = ctx.state, f2 = ctx.moves, today2 = ctx.today;
    const inRange = s.txs.filter((t) => (!f2.from || t.date >= f2.from) && (!f2.to || t.date <= f2.to));
    const fl = Finance.flow(inRange), gm = Finance.goalMoves(inRange);
    const ym = Period.fullMonth(f2.from, f2.to), status = SummaryView.status(f2.from, f2.to, today2);
    const title = ym != null ? cap3(MONTHS[ym % 12]) : Period.label(f2.from, f2.to), yr = ym != null && Math.floor(ym / 12) !== Math.floor(ymOf(today2) / 12) ? ` · ${brMonthYear(ym).split(" ").at(-1)}` : "";
    const sub = status == null ? "Período escolhido" : status.phase === "IN_PROGRESS" ? `Dia ${status.day} de ${status.length}` : (status.phase === "CLOSED" ? "Mês encerrado" : "Mês futuro") + yr;
    const head = screenHead("reportsTitle", title, esc(sub), topPill([["moves-shift", "chevron-left", "Mês anterior", { d: -1 }], ["moves-shift", "chevron-right", "Próximo mês", { d: 1 }], ["pdf", "picture-as-pdf", "Exportar relatório em PDF"]]));
    let accBox = "";
    if (ctx.device.accumulateBalance) {
      const carried = f2.from ? Finance.balanceAt(s, addDays(f2.from, -1)) : s.accounts.reduce((n3, a) => n3 + a.initial, 0);
      const until = f2.to || s.txs.reduce((m3, t) => t.date > m3 ? t.date : m3, today2);
      const closing = Finance.balanceAt(s, until);
      accBox = `<section class="insetBox accBox"><span>Saldo acumulado</span><b class="midNum num ${closing < 0 ? "negative" : ""}">${money(closing)}</b>
      <div class="accRow"><small class="muted">Vindo dos meses anteriores</small><b class="num ${closing < 0 && carried < 0 ? "negative" : ""}">${money(carried)}</b></div>
      <small class="muted">Saldo das contas ao fim do período, com o saldo inicial e o que sobrou dos meses anteriores (opção em Ajustes › Cálculo do saldo).</small></section>`;
    }
    const infoB = `<button type="button" class="infoBtn" data-act="summary-info" aria-label="O que entra neste resumo">${icon("info", 20)}</button>`;
    const evo = SummaryView.evolution(s, today2, 6);
    const emax = Math.max(1, ...evo.map((m3) => Math.max(m3.income, m3.expense)));
    const evoDesc = evo.map((m3) => brMonthYear(m3.ym) + (hidden() ? "" : `: receitas ${Money.format(m3.income)}, despesas ${Money.format(m3.expense)}`)).join("; ");
    const evoCard = evo.length ? `<section class="panel pad"><h3>${evo.length > 1 ? `Últimos ${evo.length} meses` : "Seu primeiro mês"}</h3>
    <div class="evo${hidden() ? " sensitive" : ""}" role="group" aria-label="${attr(`Gráfico de receitas e despesas dos meses com lançamentos. Toque em um mês para ver o detalhe. ${evoDesc}`)}">${evo.map((m3) => `<button type="button" class="evoCol${m3.current ? " cur" : ""}" data-act="month-detail" data-ym="${m3.ym}" aria-label="${attr(hidden() ? `${brMonthYear(m3.ym)}. Abrir o detalhe` : `${brMonthYear(m3.ym)}: receitas ${Money.format(m3.income)}, despesas ${Money.format(m3.expense)}. Abrir o detalhe`)}">
        <span class="pair" aria-hidden="true"><i class="inc" style="height:${m3.income * 100 / emax}%"></i><i class="exp" style="height:${m3.expense * 100 / emax}%"></i></span>
        <span class="evoM">${MONTHS_SHORT[m3.ym % 12]}</span></button>`).join("")}</div>
    <small class="legendLine"><i class="dot inc"></i>Receitas <i class="dot exp"></i>Despesas</small></section>` : "";
    const wrap = (left, right) => head + `<div class="stack">${ctx.cols === 1 ? [...left, ...right].join("") : cols(left, right)}</div>`;
    const nx = SummaryView.nextIncome(inRange);
    if (fl.income === 0 && fl.expense === 0) {
      const pend = Period.pending(inRange), waiting = pend.toReceive > 0 || pend.toPay > 0;
      const empty = `<div class="bigSay"><h3>Nada realizado em ${esc(ym != null ? MONTHS[ym % 12] : "este período")} ainda</h3><p>${waiting ? "O Resumo mostra o que já foi pago ou recebido. Por enquanto, está pendente:" : "O Resumo mostra o que já foi pago ou recebido. Troque o período ou marque lançamentos como pagos."}</p></div>
      ${waiting ? tileGrid([tile({ icon: "arrow-upward", tone: "inc", label: "A receber", value: money(pend.toReceive), sub: nx ? `Próximo em ${dm5(nx.date)}` : "" }), tile({ icon: "arrow-downward", tone: "exp", label: "A pagar", value: money(pend.toPay) })]) : ""}
      ${Features.visible(s, "calendario") ? btn("Ver no calendário", { act: "reports-calendar", cls: "quiet wide", icon: "calendar-month", iconSize: 18 }) : ""}`;
      return wrap([accBox, empty], [evoCard]);
    }
    const res = fl.income - fl.expense, short2 = res < 0 ? "Faltou" : "Sobrou";
    const used = fl.income > 0 ? Math.round(fl.expense * 100 / fl.income) : null;
    const result2 = giant(status?.phase === "IN_PROGRESS" ? `${short2} até agora` : ym != null ? `${short2} no mês` : `${short2} no período`, money(Math.abs(res)), {
      cls: res < 0 ? "negative" : "",
      side: infoB,
      support: hidden() ? "Valores ocultos." : used == null ? "Nada foi recebido neste período." : fl.expense === 0 ? "Nenhum gasto registrado." : `Você gastou ${used}% do que entrou.`
    });
    const c = PeriodCompare.of(f2.from, f2.to, today2);
    const prev = c ? Finance.flow(s.txs.filter((t) => t.date >= c.from && t.date <= c.to)) : null;
    const than = c == null || ym == null ? "que no período anterior" : `que em ${MONTHS[(ym - 1) % 12]}${ym === ymOf(today2) ? ", nos mesmos dias" : ""}`;
    const deltaTxt = (cur, pv) => {
      const dl = SummaryView.delta(cur, prev, pv);
      return dl == null ? "" : hidden() ? "Variação oculta" : `${Money.format(Math.abs(dl.amount))} ${dl.up ? "a mais" : "a menos"} ${than}`;
    };
    const open = (kind) => ({ kind, from: f2.from ?? "", to: f2.to ?? "", st: "paid" });
    const sums = tileGrid([
      tile({ act: "open-moves", data: open("income"), cls: "plain", icon: "arrow-upward", tone: "inc", label: "Entrou", value: money(fl.income), sub: fl.income === 0 ? nx ? `Próxima: ${money(nx.amount)} em ${dm5(nx.date)}` : "Nada pendente" : deltaTxt(fl.income, prev?.income) }),
      tile({ act: "open-moves", data: open("expense"), cls: "plain", icon: "arrow-downward", tone: "exp", label: "Gastou", value: money(fl.expense), sub: deltaTxt(fl.expense, prev?.expense) })
    ]);
    const cat = SummaryView.categories(s, inRange), colors = catColors(cat.all.map((r) => r.name));
    const max = Math.max(1, cat.top[0]?.value ?? 0, cat.others?.value ?? 0);
    const catCard = cat.all.length ? `<section class="panel pad"><div class="panelHead"><h3>Para onde foi</h3>${btn("Ver todas", { act: "all-categories", cls: "link" })}</div>
    <div class="catRows">${cat.top.map((r) => catRowHtml(r, max, colors.get(r.name))).join("")}
      ${cat.others ? `<button type="button" class="catRow othersRow" data-act="all-categories" aria-label="${attr(`Outras: ${Words.count(cat.othersCount, "categoria", "categorias")}, ${money(cat.others.value)}. Ver todas`)}"><span class="catTop"><span>Outras</span><b class="num">${money(cat.others.value)}</b></span>
        <span class="catBar2${hidden() ? " sensitive" : ""}"><i style="width:${Math.max(3, cat.others.value * 100 / max)}%;background:var(--catOthers)"></i></span></button>` : ""}</div></section>` : "";
    const cs = SummaryView.cardSpend(s, inRange, today2);
    const apart = [
      (gm.saved > 0 || gm.withdrawn > 0) && panelRow({ icon: "flag", tone: "goal", title: "Guardado em metas", sub: "Não entra nas despesas", right: `<b class="amount num">${money(gm.net)}</b>` }),
      cs && panelRow({ icon: "credit-card", tone: "card", title: "No cartão", sub: cs.invoiceDue ? `Dos gastos, entra na fatura de ${dm5(cs.invoiceDue)}` : "Parte dos gastos do período", right: `<b class="amount num">${money(cs.amount)}</b>` })
    ].filter(Boolean);
    return wrap([accBox, result2, sums, catCard], [apart.length ? panel(apart) : "", evoCard]);
  }
  function assistView() {
    const d = ctx.device, s = ctx.state, today2 = ctx.today;
    const back = ctx.cols === 1 ? backLink("Início", { act: "go", data: { view: "home" } }) : "";
    const head = back + screenHead("assistTitle", "Assistente", "Tudo é calculado neste aparelho, sem internet, a partir dos seus lançamentos. Toque em “Por quê?” para ver a regra usada.");
    const askBox = d.assistAsk ? `<section class="stack" aria-label="Perguntas">
    <form id="askForm" class="askForm" novalidate><div class="searchField">${icon("search", 20)}<input id="askInput" type="search" maxlength="120" placeholder="Ex.: quanto gastei com mercado em agosto?" aria-label="Sua pergunta" value="${attr(ctx.lastQuestion || "")}"></div>
    <div class="examples">${ASK_EXAMPLES.map((x) => `<button type="button" class="chip" data-act="ask-example" data-q="${attr(x)}">${esc(x)}</button>`).join("")}</div>
    ${btn("Perguntar", { submit: true, cls: "primary wide" })}</form>
    <div id="askAnswer">${ctx.lastQuestion ? answerHtml(ctx.lastQuestion) : ""}</div></section>` : "";
    let summary = "", tipsBox = "";
    if (d.assistTips) {
      const rep = Insights.report(s, today2, money);
      summary = `<section class="stack"><h3 class="groupTitle">${esc(rep.title)}</h3><div class="panel pad reportLines">${rep.lines.map((l) => `<p>${esc(l)}</p>`).join("")}${why(rep.why)}</div></section>`;
      const all = Insights.tips(s, today2, money), vis = visibleTips(all), dis = all.filter((t) => d.dismissedTips.includes(t.id));
      tipsBox = `<section class="stack"><h3 class="groupTitle">Dicas de economia</h3>
      ${vis.length ? vis.map((t) => tipItem(t)).join("") : '<p class="panel pad muted">Nenhuma dica no momento: nada fora do padrão nos seus lançamentos.</p>'}
      ${dis.length ? `<details class="dismissedBox"><summary>${icon("expand-more", 18)}Mostrar dispensadas (${dis.length})</summary>${dis.map((t) => tipItem(t, { dismissed: true })).join("")}</details>` : ""}</section>`;
    }
    const off = !d.assistAsk && !d.assistTips ? `<section class="panel pad"><p class="muted">O resumo, as dicas e as perguntas estão desligados em Ajustes › Assistente.</p>${btn("Abrir Ajustes", { act: "go", data: { view: "prefs", fold: "assistente" }, cls: "soft" })}</section>` : "";
    return head + `<div class="stack">${off}${ctx.cols === 1 ? askBox + summary + tipsBox : cols([askBox, summary], [tipsBox])}</div>`;
  }
  function answerHtml(q) {
    const a = Ask.answer(q, ctx.state, ctx.today, money);
    const p = a.parsed;
    return `<div class="answer panel pad"><b>${esc(a.text)}</b><small>${esc(a.understood)}</small>
    ${a.matches.length ? btn("Ver lançamentos", { act: "open-moves", data: { q: p.category ?? p.words[0] ?? "", from: p.period.from, to: p.period.to, kind: p.kind ?? "" }, cls: "pill small", icon: "chevron-right", iconSize: 16 }) : ""}</div>`;
  }
  var manage = (title, sub, actions2) => `<div class="manageItem"><div><b>${esc(title)}</b><small>${esc(sub)}</small></div><div class="manageActions">${actions2}</div></div>`;
  var notifyChoices = (o) => `<h4 class="fLabel">Avisar sobre</h4>
    ${check("notify:bills", "Contas a pagar", o.bills, { sub: "Despesas pendentes que vencem em breve" })}
    ${check("notify:overdue", "Contas atrasadas", o.overdue, { sub: "Despesas vencidas que ainda não foram pagas" })}
    ${check("notify:income", "Valores a receber", o.income, { sub: "Receitas previstas para o dia" })}
    ${check("notify:invoices", "Faturas do cartão", o.invoices, { sub: "Faturas fechadas com valor a pagar" })}
    ${selectField("daysBefore", "Avisar com antecedência", NotifyRules.DAYS_BEFORE.map((n3) => [String(n3), NotifyRules.daysBeforeLabel(n3), "calendar-month"]), String(o.daysBefore))}
    <h4 class="fLabel" id="wdLabel">Dias da semana</h4><div class="weekdays" role="group" aria-labelledby="wdLabel">${[1, 2, 3, 4, 5, 6, 7].map((d) => `<label><input type="checkbox" role="switch" name="weekday:${d}"${o.weekdays.includes(d) ? " checked" : ""}><span>${NotifyRules.dayShort(d)}</span></label>`).join("")}</div>
    <p class="muted small">${esc(NotifyRules.daysLabel(o.weekdays))}</p>
    ${o.weekdays.length < 7 ? check("notify:dueTodayAnyDay", "Nos outros dias, avisar o que vence hoje", o.dueTodayAnyDay, { sub: "Fora dos dias escolhidos, o aviso sai só se alguma conta, fatura ou receita vencer no próprio dia" }) : ""}`;
  function prefsPages(env2) {
    const s = ctx.state, d = ctx.device, hasPin = !!d.pinHash;
    const nperm = typeof Notification === "undefined" ? "unsupported" : Notification.permission;
    const nopt = NotifyRules.options(d.notify), lower = (t) => t.charAt(0).toLowerCase() + t.slice(1);
    const n3 = [d.assistCategory, d.assistTips, d.assistAsk].filter(Boolean).length;
    const P = {};
    P.aparencia = { tone: "card", title: "Aparência", icon: "palette", sub: `Tema: ${themeLabel(s.theme)}${d.glass ? " · efeito vidro" : ""}`, body: () => `
    ${check("glass", "Efeito vidro", d.glass, { sub: "Cartões translúcidos sobre um fundo com brilhos suaves nas cores do tema. Vale para todos os temas e fica só neste aparelho." })}
    <h4 class="fLabel">Tema</h4><div class="themeChoices" role="radiogroup" aria-label="Tema">${THEMES.map(([id, label]) => `<button type="button" role="radio" class="themeChoice${s.theme === id ? " active" : ""}" data-act="theme" data-id="${id}" aria-checked="${s.theme === id}">
      <span>${esc(label)}${s.theme === id ? icon("check", 16) : ""}</span><span class="swatches t-${id}"><i></i><i></i><i></i><i></i></span></button>`).join("")}</div>
    <p class="muted small">“Sistema” acompanha o modo claro/escuro do aparelho.</p>` };
    P.avisos = { tone: "goal", title: "Avisos de vencimento", icon: "notifications", sub: env2.remote ? "Feitos pelo celular" : d.notifications && nperm === "granted" ? `Avisos: ${lower(NotifyRules.daysLabel(nopt.weekdays))} · ${lower(NotifyRules.daysBeforeLabel(nopt.daysBefore))}` : "Avisos de vencimento desligados", body: () => env2.remote ? `
    <p class="muted small">No modo remoto, os avisos de vencimento chegam pelo próprio celular.</p>
    ${btn("Ver vencimentos agora", { act: "notify-now", cls: "soft", icon: "notifications", iconSize: 18 })}` : `
    ${check("notifications", "Avisar vencimentos", d.notifications && nperm === "granted", { sub: "Contas a pagar, valores a receber e faturas, uma vez por dia a partir das 9h, com o Finan+ aberto", disabled: nperm === "unsupported" })}
    ${nperm === "denied" ? '<p class="muted small">As notificações estão bloqueadas para este site. Libere nas configurações do navegador.</p>' : ""}
    ${nperm === "unsupported" ? '<p class="muted small">Este navegador não oferece notificações.</p>' : ""}
    ${d.notifications && nperm === "granted" ? notifyChoices(nopt) : ""}
    ${btn("Avisar agora", { act: "notify-now", cls: "soft", icon: "notifications", iconSize: 18 })}
    <p class="muted small">Sites não podem rodar com o navegador fechado sem um servidor. Para manter tudo no aparelho, os avisos aparecem quando o Finan+ é aberto (ou fica aberto) a partir das 9h. O Início mostra os próximos vencimentos.</p>` };
    P.saldo = { tone: "accent", title: "Cálculo do saldo", icon: "calculate", sub: d.accumulateBalance ? "Saldo acumulado entre os meses" : "Cada mês com o seu saldo", body: () => `
    ${check("accumulateBalance", "Acumular saldo entre os meses", d.accumulateBalance, { sub: "Ligado, o resumo de cada mês em Lançamentos parte do saldo das contas e mostra o previsto no fim do mês; o Resumo e o relatório em PDF mostram o saldo acumulado. Desligado, cada mês mostra o resultado do que entrou e saiu nele." })}
    <p class="muted small">Fica só neste aparelho (não vai para o backup). Receitas e despesas continuam sendo só as do período.</p>` };
    P.assistente = { tone: "card", title: "Assistente", icon: "auto-awesome", sub: `${n3} de 3 funções ligadas`, body: () => `
    <p class="muted small">Funciona só neste aparelho, sem internet e sem enviar dados. Cada função pode ser desligada.</p>
    ${check("assistCategory", "Sugerir categoria", d.assistCategory, { sub: "Ao digitar a descrição de um lançamento novo" })}
    ${check("assistTips", "Resumo e dicas", d.assistTips, { sub: "No Início: um aviso do mês, gastos fora do padrão, fixos, duplicados" })}
    ${check("assistAsk", "Perguntas rápidas", d.assistAsk, { sub: "Ex.: “quanto gastei com mercado em agosto?”" })}
    ${d.dismissedTips.length ? btn(`Restaurar ${Words.count(d.dismissedTips.length, "dica dispensada", "dicas dispensadas")}`, { act: "restore-all-tips", cls: "soft small" }) : ""}
    <details class="learned"><summary>${icon("expand-more", 18)}Ver o que o assistente aprendeu</summary>${learnedHtml()}</details>` };
    P.recorrencias = { tone: "inc", title: "Recorrências", icon: "repeat", sub: s.recurring.length ? Words.count(s.recurring.length, "recorrência cadastrada", "recorrências cadastradas") : "Nenhuma recorrência cadastrada", body: () => `
    <div class="foldTools">${btn("Nova", { act: "new-recurring", icon: "add", iconSize: 18, cls: "soft small" })}</div>
    ${s.recurring.length ? `<div class="rowList">${s.recurring.map((r) => {
      const where = r.cardId ? `Cartão ${card(s, r.cardId)?.name ?? ""}` : s.accounts.length > 1 ? account(s, r.accountId)?.name ?? "" : "";
      return navRow({
        act: "edit-recurring",
        data: { id: r.id },
        icon: catIcon(r.category),
        tone: r.active ? catTone(r.category) : "neutral",
        title: Words.ordinal(r.desc),
        sub: [`${money(r.value)} · dia ${r.day}`, Words.ordinal(r.category), where, r.active ? "" : "pausada"].filter(Boolean).join(" · ")
      });
    }).join("")}</div>` : '<p class="muted small">Você também pode ligar “Repetir” em Mais opções ao criar um lançamento.</p>'}` };
    P.privacidade = { tone: "inc", title: "Privacidade e segurança", icon: "shield", sub: (hasPin ? "Bloqueio ativo" : "Bloqueio desativado") + (s.privacy ? " · valores ocultos" : ""), body: () => `
    <div class="manageItem"><div><b>Bloqueio por PIN</b><small>${hasPin ? "Ativo: o PIN é pedido ao abrir o Finan+" : "Desativado. Defina um PIN de 4 a 8 números."}</small></div>
      <div class="manageActions">${btn(hasPin ? "Trocar" : "Definir PIN", { act: "pin-set", cls: hasPin ? "soft small" : "primary small" })}</div></div>
    ${check("privacy", "Ocultar valores", s.privacy, { sub: "Esconde os valores em reais na tela e nos avisos (Ctrl+H)" })}
    ${selectField("autoLock", "Bloqueio automático", AUTOLOCK_OPTIONS.map((m3) => [String(m3), m3 === 0 ? "Desativado" : `${m3} ${m3 > 1 ? "minutos" : "minuto"} sem usar`, "lock"]), String(s.autoLock || 0), { disabled: !hasPin, hint: hasPin ? "" : "Precisa de um PIN." })}
    ${env2.remote ? `<div class="manageItem"><div><b>Conectado ao celular</b><small>Acesso pela rede do Finan+ Android</small></div><div class="manageActions">${btn("Desconectar", { act: "remote-logout", cls: "soft small" })}</div></div>` : ""}
    <div class="infoBox">${icon("lock", 18)}<p>${env2.remote ? "Modo remoto: os dados ficam no celular (criptografados lá) e chegam por conexão criptografada (HTTPS). Nada financeiro é gravado neste navegador; o PIN abaixo vale só para ele." : env2.encrypted ? "Os dados ficam criptografados (AES-256-GCM) neste navegador, com uma chave que não pode ser lida nem pelo próprio site. Nada é enviado para servidores." : "Atenção: este navegador não oferece as funções de criptografia necessárias. Os dados ficam neste aparelho, mas sem criptografia."} O PIN nunca vai para o backup.</p></div>
    <p class="muted small">Navegadores não permitem bloquear capturas de tela. Ao compartilhar a tela, ligue “Ocultar valores”.</p>
    ${hasPin ? `<div class="sheetDanger">${dangerText("Remover PIN", { act: "pin-remove" })}</div>` : ""}` };
    P.dados = { tone: "goal", title: "Dados e backup", icon: "database", sub: "Backup, backup automático, restauração, CSV e PDF", body: () => `
    <div class="btnGrid">${btn("Exportar CSV", { act: "csv", icon: "table-view", iconSize: 18 })}${btn("Backup JSON", { act: "backup", icon: "download", iconSize: 18 })}
    ${btn("Restaurar", { act: "restore", icon: "upload", iconSize: 18 })}${btn("Relatório em PDF", { act: "pdf", icon: "picture-as-pdf", iconSize: 18 })}</div>
    <p class="muted small">O backup JSON é compatível com o app Android e com a versão Linux do Finan+: dá para levar os dados de um para o outro. O arquivo de backup não é criptografado; guarde-o em local seguro. Restaurar também abre as cópias criptografadas do backup automático (pede a senha).</p>
    ${autoBackupHtml()}
    ${env2.remote ? "" : `<div class="sheetDanger">${dangerText("Apagar tudo", { act: "wipe" })}</div>`}` };
    P.recursos = { tone: "accent", title: "Recursos do app", icon: "tune", sub: Features.hidden(s).length ? Words.count(Features.hidden(s).length, "recurso oculto", "recursos ocultos") : "Tudo visível", body: () => `
    <p class="muted small">Escolha o que aparece no Finan+. Ocultar só tira da tela: nada é apagado, e as contas continuam certas. Itens ocultos somem do Início, de Meu dinheiro, do menu do + e das dicas do Assistente. A escolha vai no backup e vale também no app Android.</p>
    ${Features.groups.map((g) => `<h4 class="subhead">${esc(g)}</h4>${FEATURES.filter((f2) => f2.group === g).map((f2) => check(`feature:${f2.id}`, f2.title, Features.visible(s, f2.id), { sub: f2.desc })).join("")}`).join("")}` };
    P.apoiar = { tone: "exp", title: "Apoiar o Finan+", icon: "hand-heart", sub: "Doação por Pix, de qualquer valor", body: donateHtml };
    P.sobre = { tone: "neutral", title: "Sobre", icon: "info", sub: `Conheça o Finan+ · versão ${APP_VERSION}`, body: () => aboutHtml(env2) };
    return P;
  }
  var PREF_GROUPS = [["Personalização", ["aparencia", "recursos", "avisos"]], ["Planejamento e automação", ["saldo", "assistente", "recorrencias"]], ["Segurança e dados", ["privacidade", "dados"]], ["Aplicativo", ["apoiar", "sobre"]]];
  var PREF_PAGES = PREF_GROUPS.flatMap((g) => g[1]);
  function featureMenu(id) {
    const f2 = Features.byId?.(id) ?? FEATURES.find((x) => x.id === id);
    return `<details class="featMenu"><summary aria-label="Opções do card ${attr(f2.title)}">${icon("tune", 20)}</summary>
    <div class="featMenuList" role="menu">${btn(`Ocultar ${f2.title} do app`, { act: "hide-feature", data: { id }, cls: "link", icon: "close", iconSize: 18 })}${btn("Escolher recursos…", { act: "features-page", cls: "link", icon: "tune", iconSize: 18 })}</div></details>`;
  }
  var navRow = (o) => panelRow({ ...o, chevron: true });
  function prefsView(env2) {
    const P = prefsPages(env2), page = P[ctx.page.prefs] ? ctx.page.prefs : null;
    if (page) {
      const p = P[page];
      return `${backLink("Ajustes", { act: "page", data: { view: "prefs", page: "" } })}<h2 id="prefsTitle" class="pageH" tabindex="-1">${esc(p.title)}</h2>
      <section class="panel pad prefsPage">${p.body()}</section>`;
    }
    const back = ctx.cols === 1 ? backLink("Início", { act: "go", data: { view: "home" } }) : "";
    const head = back + screenHead("prefsTitle", "Ajustes", env2.remote ? "Tudo é salvo no celular, pela rede local." : env2.encrypted ? "Tudo fica criptografado neste aparelho." : "Tudo fica salvo neste aparelho.");
    const invite = !ctx.device.pinHash && !env2.remote ? `<div class="insetBox inviteBox">${toneTile("lock", "accent", 40)}<b>Proteja o app com um PIN.</b>${btn("Ativar", { act: "pin-set", cls: "ink" })}</div>` : "";
    const prefOff = { assistente: !Features.visible(ctx.state, "assistente"), recorrencias: !Features.visible(ctx.state, "recorrencias") };
    const groups = PREF_GROUPS.map(([title, ids]) => `<div class="stack"><h3 class="groupTitle">${esc(title)}</h3><section class="panel">${ids.filter((id) => !prefOff[id]).map((id) => navRow({ act: "page", data: { view: "prefs", page: id }, icon: P[id].icon, tone: P[id].tone, title: P[id].title, sub: P[id].sub })).join("")}</section></div>`);
    return head + `<div class="stack">${invite}${ctx.cols === 1 ? groups.join("") : cols(groups.slice(0, 2), groups.slice(2))}</div>`;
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
      ${w.length ? `<div class="manageList">${w.map(([cat, ws]) => manage(cat, ws.map(([x, n3]) => `${x} (${n3})`).join(", "), "")).join("")}</div>` : '<p class="muted small">Ainda não há palavras repetidas o suficiente.</p>'}`;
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
      "A interface mostra um número grande por tela, sobre um fundo na cor do assunto, com layout próprio para computador e notebook, temas claros e OLED e efeito vidro opcional."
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
    ${icon(ctx.view === id ? icOn : ic, 22, ctx.view === id ? "fill" : "")}<span>${label}</span><kbd>${i + 1}</kbd></button>`).join("");
  }
  function sideFootHtml() {
    const s = ctx.state, today2 = ctx.today, ym = ymOf(today2);
    const t = Totals.month(Finance.homeView(s), ym, today2), bal = t.opening, fut = t.closing;
    return `<div class="sideBal"><small>Saldo atual</small><b class="num ${bal < 0 ? "negative" : ""}">${money(bal)}</b>
    <small>Previsto em ${dm5(ymLast(ym))}</small><b class="num future ${fut < 0 ? "negative" : ""}">${money(fut)}</b></div>
    <div class="sideTools">${btn("", { act: "toggle-privacy", cls: "icon small", icon: s.privacy ? "visibility" : "visibility-off", label: s.privacy ? "Mostrar valores (Ctrl+H)" : "Ocultar valores (Ctrl+H)" })}
    ${ctx.device.pinHash ? btn("", { act: "lock", cls: "icon small", icon: "lock", label: "Bloquear agora (Ctrl+L)" }) : ""}
    ${btn("", { act: "shortcuts", cls: "icon small", icon: "keyboard", label: "Atalhos de teclado (?)" })}</div>
    <small class="sideNote">${icon("shield", 12)} ${ctx.remote ? "Dados no celular (conexão segura)" : "Dados só neste aparelho"}</small>`;
  }
  function topbarHtml() {
    const s = ctx.state;
    const title = ctx.view === "home" ? `<div><h1>${esc(MonthCalendar.dayTitle(ctx.today, ctx.today).split(", ")[0])}</h1><small>${esc(MonthCalendar.dayTitle(ctx.today, ctx.today).split(", ").slice(1).join(", "))}</small></div>` : `<div><h1>${VIEW_TITLES[ctx.view]}</h1></div>`;
    return `<div class="topTitle">${title}</div><div class="topActions">
    ${btn("Despesa", { act: "new-tx", data: { kind: "expense" }, cls: "primary", icon: "arrow-downward", iconSize: 18 })}
    ${btn("Receita", { act: "new-tx", data: { kind: "income" }, cls: "quiet", icon: "arrow-upward", iconSize: 18 })}
    ${btn("", { act: "search", cls: "icon", icon: "search", label: "Buscar lançamentos (Ctrl+F)" })}
    ${btn("", { act: "toggle-privacy", cls: "icon", icon: s.privacy ? "visibility" : "visibility-off", label: s.privacy ? "Mostrar valores (Ctrl+H)" : "Ocultar valores (Ctrl+H)" })}
    ${ctx.device.pinHash ? btn("", { act: "lock", cls: "icon", icon: "lock", label: "Bloquear agora (Ctrl+L)" }) : ""}
    <div class="menuWrap">${btn("", { act: "menu", cls: "icon", icon: "more-horiz", label: "Mais opções", id: "menuBtn" })}
      <div class="menu" id="menu" role="menu" hidden>
        ${[["new-transfer", "Transferência entre contas", "transfer", ""], ["shared-list", "Despesas compartilhadas", "group", ""], ["pdf", "Relatório em PDF", "picture-as-pdf", "Ctrl+P"], ["csv", "Exportar CSV", "table-view", "Ctrl+E"], ["backup", "Salvar backup JSON", "download", "Ctrl+S"], ["restore", "Restaurar backup", "upload", "Ctrl+O"], ["shortcuts", "Atalhos de teclado", "keyboard", "Ctrl+/"], ["about", "Sobre o Finan+", "info", ""]].map(([a, l, ic, k]) => `<button type="button" role="menuitem" data-act="${a}">${icon(ic, 18)}<span>${l}</span>${k ? `<kbd>${k}</kbd>` : ""}</button>`).join("")}
      </div></div></div>`;
  }
  function mobileHeaderHtml() {
    const [week, ...rest] = MonthCalendar.dayTitle(ctx.today, ctx.today).split(", ");
    return `<div><h1>${esc(week)}</h1><small class="headDate">${esc(rest.join(", "))}</small></div>${topPill([
      Features.visible(ctx.state, "calendario") && ["open-calendar", "calendar-month", "Calendário"],
      eye(),
      ["go", "settings", "Ajustes", { view: "prefs" }]
    ])}`;
  }
  function bottomNavHtml() {
    const item = (id) => {
      const [, label, ic, icOn] = NAV.find((n3) => n3[0] === id);
      const on = ctx.view === id || id === "home" && ["assist", "prefs"].includes(ctx.view);
      return `<button type="button" class="${on ? "active" : ""}" data-act="go" data-view="${id}" aria-label="${label}" aria-current="${ctx.view === id ? "page" : "false"}">${icon(on ? icOn : ic, 22, on ? "fill" : "")}<span>${id === "money" ? "Dinheiro" : label}</span></button>`;
    };
    const top = `<button type="button" class="navTop" data-act="scroll-top" aria-label="Voltar ao topo">${icon("arrow-upward", 22)}</button>`;
    return `<div class="navBar">${item("home")}${item("moves")}${item("money")}${item("reports")}${top}</div>
    <button type="button" class="fab navFab" data-act="add-choice" aria-label="Adicionar movimentação (segure para nova despesa)">${icon("add", 28)}</button>`;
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
      const n3 = __privateMethod(this, _RemoteStore_instances, take_fn).call(this, await __privateMethod(this, _RemoteStore_instances, call_fn).call(this, "GET", "/api/remote/state"));
      return { status: "ok", state: n3.state, dropped: n3.droppedTotal };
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
      ground: "base",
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
      ground: "card",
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
      ground: "goal",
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
      ground: "green",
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
      host.dataset.ground = pg.ground;
      host.innerHTML = `<div class="welcomeBox">
      <div class="welcomeTop"><b class="welcomeBrand">Finan+</b>${last() ? "" : '<button type="button" class="btn link" data-w="skip">Pular</button>'}</div>
      <div class="welcomePage" aria-live="polite">
        <span class="welcomeTile" aria-hidden="true">${icon(pg.icon, 36, "fill")}</span>
        <small class="eyebrow welcomeEyebrow">${esc(pg.eyebrow)}</small>
        <h2 id="wTitle" tabindex="-1">${esc(pg.title)}</h2>
        <p class="welcomeLead">${esc(pg.lead)}</p>
        <ul class="welcomePoints panel">${pg.points.map(([ic, t], i) => `<li>${toneTile(ic, ["accent", "inc", "goal", "card", "exp"][i % 5], 40)}<span>${esc(t)}</span></li>`).join("")}</ul>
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
    light: "#b9ccff",
    dark: "#1e3473",
    oledGray: "#1e3473",
    lavanda: "#bfc3f3",
    salvia: "#b7dcc3",
    pessego: "#f6cdb6",
    ceu: "#bbd8ee",
    lavandaOled: "#2b2e66",
    salviaOled: "#1f4a31",
    pessegoOled: "#54301e",
    ceuOled: "#1d4058"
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
    document.querySelector("meta[name=theme-color]")?.setAttribute("content", THEME_COLORS[eff] || "#b9ccff");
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
    if (page === "meta") ctx.goalId = o.id ?? ctx.goalId;
    const h = "#" + VIEWS[view] + (page ? "/" + page : "") + (page === "meta" ? "/" + ctx.goalId : "");
    if (location.hash !== h) {
      history.pushState(null, "", view === "home" ? location.pathname + location.search : h);
    }
    showView(view, { ...o, page });
  };
  function viewFromHash() {
    const [v, page, id] = location.hash.slice(1).split("/");
    ctx.goalId = page === "meta" ? id || null : null;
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
        const small = `circle(0px at ${c.x}px ${c.y}px)`, big2 = `circle(${c.far}px at ${c.x}px ${c.y}px)`;
        document.documentElement.animate(
          { clipPath: rv.open ? [small, big2] : [big2, small] },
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
  var GROUNDS = {
    moves: "blue",
    reports: "green",
    money: { "": "blue", contas: "blue", limites: "blue", dividas: "red", metas: "goal", meta: "goal", categorias: "base" },
    prefs: { "": "base", aparencia: "card", recursos: "blue", avisos: "goal", saldo: "blue", assistente: "card", recorrencias: "green", privacidade: "green", dados: "goal", apoiar: "red", sobre: "base" }
  };
  function groundOf(view, page) {
    const g = GROUNDS[view];
    return typeof g === "string" ? g : g?.[page?.[view] || ""] ?? "base";
  }
  function render() {
    if (!ctx.state || ctx.locked || ctx.problem) return;
    applyTheme(ctx.state.theme);
    applyGlass();
    ctx.cols = colsFor(ctx.view);
    const act = document.activeElement;
    const keep = act && act.dataset ? { act: act.dataset.act, id: act.dataset.id, view: act.dataset.view, el: act.id } : null;
    document.body.classList.toggle("privacy", !!ctx.state.privacy);
    document.body.dataset.view = ctx.view;
    document.body.dataset.ground = groundOf(ctx.view, ctx.page);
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
      if ($("#abPermit")) needsPermission().then((n3) => {
        const b = $("#abPermit");
        if (b) b.hidden = !n3;
      }).catch(() => {
      });
      const nb = $("#prefsView input[name=daysBefore]");
      if (nb) nb.onchange = () => ctx.setDevice({ notify: { ...NotifyRules.options(ctx.device.notify), daysBefore: parseInt(nb.value, 10) } });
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
    if (i.name.startsWith("notify:") || i.name.startsWith("weekday:")) {
      const o = NotifyRules.options(ctx.device.notify), [k, id] = i.name.split(":");
      ctx.setDevice({ notify: NotifyRules.options(k === "notify" ? { ...o, [id]: v } : { ...o, weekdays: v ? [...o.weekdays, +id] : o.weekdays.filter((d) => d !== +id) }) });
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
  function goSearch() {
    ctx.moves.searchOpen = true;
    ctx.movesView = "list";
    ctx.go("moves", { focus: "search" });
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
    // metas mês a mês (METAS.md)
    "goal-open": (el) => ctx.go("money", { page: "meta", id: el.dataset.id }),
    "goal-save": (el) => saveGoalMonth(el.dataset.id, +el.dataset.ym),
    "goal-undo": (el) => undoGoalMonth(el.dataset.id, +el.dataset.ym),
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
    "pay-invoice": (el) => payInvoiceEditor(el.dataset.id, el.dataset.due || null),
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
    search: () => goSearch(),
    // busca recolhível no celular: o texto fica nos filtros; tocar de novo só recolhe o campo quando está vazio
    "moves-search": () => {
      ctx.moves.searchOpen = !ctx.moves.searchOpen;
      render();
      if (ctx.moves.searchOpen) $("#q")?.focus();
    },
    "moves-search-clear": () => {
      ctx.moves.q = "";
      ctx.moves.searchOpen = false;
      ctx.moves.limit = 300;
      render();
      if (ctx.cols > 1) $("#q")?.focus();
    },
    "open-calendar": () => {
      ctx.movesView = "calendar";
      ctx.go("moves");
    },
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
      f: () => goSearch(),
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
    el.innerHTML = `<div class="lockBox" role="dialog" aria-modal="true" aria-labelledby="lockTitle">
    <img src="icons/icon-192.png" alt="" width="64" height="64">
    <h2 id="lockTitle">Finan+</h2><p>Digite seu PIN para entrar.</p>
    <form id="lockForm" novalidate><input id="pinIn" type="password" inputmode="none" autocomplete="off" maxlength="8" aria-label="PIN" placeholder="PIN">
    <div class="pinDots" aria-hidden="true">${"<i></i>".repeat(8)}</div>
    <div class="keypad">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n3) => `<button type="button" data-k="${n3}">${n3}</button>`).join("")}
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
    el.innerHTML = `<div class="lockBox wideBox" role="alertdialog" aria-modal="true" aria-labelledby="pbTitle">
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
      let n3;
      try {
        n3 = await readBackupFile(file);
      } catch {
        notice("Não foi possível restaurar", "Arquivo de backup inválido ou danificado.");
        return;
      }
      if (!n3) return;
      await fresh2(n3.state);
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
    const opt = NotifyRules.options(d.notify), today2 = ctx.today;
    const list2 = NotifyRules.select(ctx.state, today2, force ? { ...opt, weekdays: [1, 2, 3, 4, 5, 6, 7] } : opt);
    if (force) {
      if (!list2.length) return notice("Nenhum vencimento", "Não há nada a avisar com as escolhas atuais.");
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
    const [s, n3] = Finance.generateRecurring(ctx.state, t);
    if (n3 > 0) ctx.replace(s);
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
    const [g0, n3] = Finance.generateRecurring(r.state, ctx.today);
    const g = migrated(g0);
    ctx.state = g;
    if (n3 > 0 || r.status === "new" || r.migrated || g !== g0) persist();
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
      el.innerHTML = `<div class="lockBox pairBox" role="alertdialog" aria-modal="true" aria-labelledby="offTitle">${icon("warning", 40, "red")}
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
    const p = new URLSearchParams(location.search), n3 = p.get("novo");
    if (!n3) return;
    history.replaceState(null, "", location.pathname + location.hash);
    txEditor(n3 === "receita" ? "income" : "expense");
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
