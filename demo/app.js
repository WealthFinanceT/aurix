/* AURIX static demo. In-memory state only, resets on reload. All money is simulated. */
(function () {
  "use strict";

  var NGN = new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN" });
  function fmt(n) { return NGN.format(n); }

  var state = {
    user: null,
    balance: 842750,
    income: 420000,
    expenses: 290250,
    cardFrozen: false,
    cardLimit: 100000,
    cardSpent: 42500,
    txns: [
      { id: "AUR-9F31C204", name: "Salary Credit", detail: "Today, 9:15 AM", cat: "Income", amount: 320000 },
      { id: "AUR-9F31C1E8", name: "Money Transfer to Alex B", detail: "Today, 2:30 PM", cat: "Transfer", amount: -50000 },
      { id: "AUR-9F31C1A2", name: "Netflix Subscription", detail: "Yesterday, 8:20 PM", cat: "Bills", amount: -7500 },
      { id: "AUR-9F31C190", name: "Shoprite Lekki", detail: "Yesterday, 1:05 PM", cat: "Shopping", amount: -28400 },
      { id: "AUR-9F31C177", name: "Bolt Ride", detail: "Mon, 6:40 PM", cat: "Transport", amount: -4200 },
      { id: "AUR-9F31C15C", name: "Transfer from Fatima Bello", detail: "Mon, 11:02 AM", cat: "Income", amount: 100000 },
      { id: "AUR-9F31C141", name: "DSTV Subscription", detail: "Sun, 9:00 AM", cat: "Bills", amount: -18500 },
      { id: "AUR-9F31C12D", name: "Jumia Order", detail: "Sat, 4:12 PM", cat: "Shopping", amount: -31200 },
      { id: "AUR-9F31C118", name: "Fuel Station", detail: "Sat, 8:30 AM", cat: "Transport", amount: -15000 },
      { id: "AUR-9F31C0F9", name: "Transfer to Chidi O.", detail: "Fri, 7:22 PM", cat: "Transfer", amount: -25000 }
    ],
    beneficiaries: [
      { name: "Alex Johnson", handle: "@alex_john" },
      { name: "Fatima Bello", handle: "@fatima_b" },
      { name: "Chidi Okafor", handle: "@chidi_o" }
    ],
    budgets: [
      { cat: "Shopping", spent: 98685, limit: 120000 },
      { cat: "Transport", spent: 81270, limit: 90000 },
      { cat: "Bills", spent: 63855, limit: 80000 }
    ],
    goals: [
      { name: "Emergency fund", saved: 150000, target: 500000 },
      { name: "Lagos apartment deposit", saved: 85000, target: 300000 }
    ],
    idem: {},
    page: 1
  };

  var views = ["landing", "login", "app"];
  function show(view) {
    views.forEach(function (v) {
      var el = document.getElementById("view-" + v);
      if (el) el.classList.toggle("hidden", v !== view);
    });
    document.getElementById("nav-auth").classList.toggle("hidden", view === "app");
    document.getElementById("nav-app").classList.toggle("hidden", view !== "app");
    window.scrollTo(0, 0);
  }

  function el(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function ref() {
    var chars = "0123456789ABCDEF", out = "";
    for (var i = 0; i < 8; i++) out += chars[Math.floor(Math.random() * 16)];
    return "AUR-" + out;
  }
  function toast(msg, kind) {
    var n = el("notice");
    n.textContent = msg;
    n.className = "notice" + (kind ? " " + kind : "");
    n.classList.remove("hidden");
  }

  /* ---------- Auth ---------- */
  function login(e) {
    e.preventDefault();
    var email = el("login-email").value.trim().toLowerCase();
    var pass = el("login-pass").value;
    if (email === "demo@aurix.ng" && pass === "Demo1234!") {
      state.user = { name: "Adaeze Okafor", email: email, role: "Customer" };
      el("login-error").classList.add("hidden");
      renderApp();
      show("app");
    } else {
      var err = el("login-error");
      err.textContent = "Those demo credentials do not match. Use demo@aurix.ng and Demo1234!.";
      err.classList.remove("hidden");
    }
  }
  function logout() {
    state.user = null;
    show("landing");
  }

  /* ---------- App navigation ---------- */
  var tabs = ["dashboard", "transfers", "cards", "analytics", "transactions"];
  function goTab(tab) {
    tabs.forEach(function (t) {
      el("tab-" + t).classList.toggle("hidden", t !== tab);
      el("nav-" + t).classList.toggle("active", t === tab);
    });
    if (tab === "dashboard") renderDashboard();
    if (tab === "transfers") renderTransfers();
    if (tab === "cards") renderCards();
    if (tab === "analytics") renderAnalytics();
    if (tab === "transactions") renderTransactions();
  }

  function renderApp() {
    el("who-name").textContent = state.user.name;
    el("who-email").textContent = state.user.email;
    goTab("dashboard");
  }

  function renderDashboard() {
    el("dash-balance").textContent = fmt(state.balance);
    el("dash-usd").textContent = "About $" + (state.balance / 1550).toFixed(2) + " USD at the labelled demo rate of N1,550 per $1. Display only, not an exchange.";
    el("dash-income").textContent = fmt(state.income);
    el("dash-expenses").textContent = fmt(state.expenses);
    var rows = state.txns.slice(0, 4).map(function (t) {
      return "<li><div class='meta'><strong>" + esc(t.name) + "</strong><small>" + esc(t.detail) + " . " + esc(t.cat) + "</small></div>" +
        "<span class='num " + (t.amount < 0 ? "amt-neg" : "amt-pos") + "'>" + (t.amount < 0 ? "-" : "+") + fmt(Math.abs(t.amount)) + "</span></li>";
    }).join("");
    el("dash-txns").innerHTML = rows;
    var split = [
      { label: "Shopping", pct: 34, amount: 98685 },
      { label: "Transport", pct: 28, amount: 81270 },
      { label: "Bills", pct: 22, amount: 63855 },
      { label: "Others", pct: 16, amount: 46440 }
    ];
    el("dash-donut").innerHTML = split.map(function (s) {
      return "<div class='donut-row'><span class='dot'></span><span style='width:90px'>" + s.label + "</span>" +
        "<span class='bar'><i style='width:" + s.pct + "%'></i></span><strong class='num'>" + s.pct + "%</strong>" +
        "<span class='muted num'>" + fmt(s.amount) + "</span></div>";
    }).join("");
  }

  function renderTransfers() {
    el("ben-list").innerHTML = state.beneficiaries.map(function (b) {
      return "<li><div class='meta'><strong>" + esc(b.name) + "</strong><small>" + esc(b.handle) + "</small></div>" +
        "<button class='btn small ghost' data-ben='" + esc(b.name) + "'>Send</button></li>";
    }).join("");
    Array.prototype.forEach.call(document.querySelectorAll("[data-ben]"), function (btn) {
      btn.addEventListener("click", function () {
        el("tx-to").value = btn.getAttribute("data-ben");
        el("tx-amount").focus();
      });
    });
    var hist = state.txns.filter(function (t) { return t.cat === "Transfer"; }).slice(0, 5);
    el("tx-history").innerHTML = hist.map(function (t) {
      return "<li><div class='meta'><strong>" + esc(t.name) + "</strong><small>" + esc(t.id) + " . " + esc(t.detail) + "</small></div>" +
        "<span class='num " + (t.amount < 0 ? "amt-neg" : "amt-pos") + "'>" + fmt(t.amount) + "</span></li>";
    }).join("") || "<li class='muted'>No transfers yet.</li>";
  }

  function doTransfer(e) {
    e.preventDefault();
    var to = el("tx-to").value.trim();
    var amount = Math.round(Number(el("tx-amount").value));
    var note = el("tx-note").value.trim();
    var out = el("tx-result");
    if (!to) { toast("Choose or type a recipient first.", "error"); return; }
    if (!amount || amount <= 0) { toast("Enter an amount above zero.", "error"); return; }
    if (amount > state.balance) {
      toast("Insufficient funds. Your simulated balance is " + fmt(state.balance) + ".", "error");
      return;
    }
    var key = "tx-" + to + "-" + amount + "-" + note;
    if (state.idem[key]) {
      out.textContent = "Already sent. This transfer was already posted with reference " + state.idem[key] + ". No second debit was made.";
      out.classList.remove("hidden");
      return;
    }
    var r = ref();
    state.idem[key] = r;
    state.balance -= amount;
    state.expenses += amount;
    state.txns.unshift({
      id: r, name: "Money Transfer to " + to, detail: "Just now", cat: "Transfer", amount: -amount
    });
    out.textContent = "SIMULATED TRANSFER COMPLETE\nReference: " + r + "\nTo: " + to + "\nAmount: " + fmt(amount) + "\nNote: " + (note || "None") + "\nNew balance: " + fmt(state.balance) + "\nNo real money moved.";
    out.classList.remove("hidden");
    el("tx-amount").value = "";
    renderTransfers();
  }

  function renderCards() {
    el("card-status").textContent = state.cardFrozen ? "Frozen" : "Active";
    el("card-status").className = "pill " + (state.cardFrozen ? "frozen" : "");
    el("card-limit-label").textContent = fmt(state.cardLimit);
    el("card-spent").textContent = fmt(state.cardSpent) + " spent of " + fmt(state.cardLimit) + " limit";
    el("card-spent-bar").style.width = Math.min(100, Math.round(state.cardSpent / state.cardLimit * 100)) + "%";
    el("freeze-btn").textContent = state.cardFrozen ? "Unfreeze card" : "Freeze card";
    var cardTxns = state.txns.filter(function (t) { return t.cat === "Shopping" || t.cat === "Bills"; }).slice(0, 4);
    el("card-txns").innerHTML = cardTxns.map(function (t) {
      return "<li><div class='meta'><strong>" + esc(t.name) + "</strong><small>" + esc(t.detail) + "</small></div>" +
        "<span class='num amt-neg'>" + fmt(t.amount) + "</span></li>";
    }).join("");
  }

  function toggleFreeze() {
    state.cardFrozen = !state.cardFrozen;
    renderCards();
    toast(state.cardFrozen ? "Card frozen. Simulated spends will now decline." : "Card unfrozen. Simulated spends will now succeed.", state.cardFrozen ? "" : "ok");
  }

  function trySpend() {
    var out = el("spend-result");
    if (state.cardFrozen) {
      out.textContent = "DECLINED. Card is frozen. Simulated spend declined, no money moved.";
      out.className = "notice error";
    } else if (state.cardSpent + 5000 > state.cardLimit) {
      out.textContent = "DECLINED. This simulated spend of " + fmt(5000) + " would exceed your card limit.";
      out.className = "notice error";
    } else {
      state.cardSpent += 5000;
      state.balance -= 5000;
      state.expenses += 5000;
      state.txns.unshift({ id: ref(), name: "Simulated card spend", detail: "Just now", cat: "Shopping", amount: -5000 });
      out.textContent = "APPROVED (simulated). " + fmt(5000) + " spent on the demo card. New balance: " + fmt(state.balance) + ".";
      out.className = "notice ok";
      renderCards();
    }
    out.classList.remove("hidden");
  }

  function renderAnalytics() {
    el("analytics-budgets").innerHTML = state.budgets.map(function (b) {
      var pct = Math.round(b.spent / b.limit * 100);
      return "<div style='margin-bottom:16px'><div style='display:flex;justify-content:space-between'><strong>" + esc(b.cat) + "</strong>" +
        "<span class='num muted'>" + fmt(b.spent) + " of " + fmt(b.limit) + " (" + pct + "%)</span></div>" +
        "<div class='progress'><i style='width:" + Math.min(100, pct) + "%'></i></div></div>";
    }).join("");
    el("analytics-goals").innerHTML = state.goals.map(function (g) {
      var pct = Math.round(g.saved / g.target * 100);
      return "<div style='margin-bottom:16px'><div style='display:flex;justify-content:space-between'><strong>" + esc(g.name) + "</strong>" +
        "<span class='num muted'>" + fmt(g.saved) + " of " + fmt(g.target) + " (" + pct + "%)</span></div>" +
        "<div class='progress'><i style='width:" + Math.min(100, pct) + "%'></i></div></div>";
    }).join("");
  }

  function addToGoal(i) {
    var g = state.goals[i];
    if (state.balance < 10000) { toast("Insufficient funds for a simulated goal contribution.", "error"); return; }
    g.saved += 10000;
    state.balance -= 10000;
    state.txns.unshift({ id: ref(), name: "Savings goal: " + g.name, detail: "Just now", cat: "Savings", amount: -10000 });
    renderAnalytics();
    toast("Added " + fmt(10000) + " to " + g.name + " (simulated). New balance: " + fmt(state.balance) + ".", "ok");
  }

  function renderTransactions() {
    var q = el("txn-search").value.trim().toLowerCase();
    var cat = el("txn-cat").value;
    var filtered = state.txns.filter(function (t) {
      var okQ = !q || t.name.toLowerCase().indexOf(q) !== -1 || t.id.toLowerCase().indexOf(q) !== -1;
      var okC = !cat || t.cat === cat;
      return okQ && okC;
    });
    var per = 5;
    var pages = Math.max(1, Math.ceil(filtered.length / per));
    if (state.page > pages) state.page = pages;
    var slice = filtered.slice((state.page - 1) * per, state.page * per);
    el("txn-list").innerHTML = slice.map(function (t) {
      return "<li><button data-txn='" + t.id + "' style='width:100%;display:flex;justify-content:space-between;gap:12px;align-items:center'>" +
        "<span class='meta' style='text-align:left'><strong>" + esc(t.name) + "</strong><small>" + esc(t.id) + " . " + esc(t.detail) + " . " + esc(t.cat) + "</small></span>" +
        "<span class='num " + (t.amount < 0 ? "amt-neg" : "amt-pos") + "'>" + fmt(t.amount) + "</span></button></li>";
    }).join("") || "<li class='muted'>No transactions match. Clear the search or filter to see all.</li>";
    el("txn-page-label").textContent = "Page " + state.page + " of " + pages + " (" + filtered.length + " transactions)";
    Array.prototype.forEach.call(document.querySelectorAll("[data-txn]"), function (btn) {
      btn.addEventListener("click", function () {
        var t = null;
        state.txns.forEach(function (x) { if (x.id === btn.getAttribute("data-txn")) t = x; });
        if (!t) return;
        var d = el("txn-detail");
        d.textContent = "RECEIPT (SIMULATED)\nReference: " + t.id + "\nDescription: " + t.name + "\nCategory: " + t.cat + "\nDate: " + t.detail + "\nAmount: " + fmt(t.amount) + "\nStatus: Completed (simulated)\nNo real money moved.";
        d.classList.remove("hidden");
      });
    });
  }

  /* ---------- Wire up ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    el("login-form").addEventListener("submit", login);
    el("transfer-form").addEventListener("submit", doTransfer);
    el("freeze-btn").addEventListener("click", toggleFreeze);
    el("spend-btn").addEventListener("click", trySpend);
    el("logout-btn").addEventListener("click", logout);
    el("logout-btn-2").addEventListener("click", logout);
    el("txn-search").addEventListener("input", function () { state.page = 1; renderTransactions(); });
    el("txn-cat").addEventListener("change", function () { state.page = 1; renderTransactions(); });
    el("txn-prev").addEventListener("click", function () { if (state.page > 1) { state.page--; renderTransactions(); } });
    el("txn-next").addEventListener("click", function () { state.page++; renderTransactions(); });
    el("goal-btn-0").addEventListener("click", function () { addToGoal(0); });
    el("goal-btn-1").addEventListener("click", function () { addToGoal(1); });
    el("card-limit").addEventListener("input", function () {
      state.cardLimit = Number(el("card-limit").value);
      renderCards();
    });
    tabs.forEach(function (t) {
      el("nav-" + t).addEventListener("click", function () { goTab(t); });
    });
    show("landing");
  });
})();
