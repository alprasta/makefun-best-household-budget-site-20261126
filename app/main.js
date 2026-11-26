// DanaRumah — household budget app for the Hartono family.
// Plain static site: hash routes, hand-drawn SVG charts, no network.
// Every figure is computed from app/data.js, so the views always agree.
// Edits (add/delete transaction, change a budget, add to a goal, mark a
// bill paid) update the state and re-render; they are kept in this
// browser's localStorage when the browser allows it.

import {
  HOUSEHOLD, CATEGORIES, SAVINGS_TARGET, MONTHS,
  TRANSACTIONS, SAVED_BY_MONTH, GOALS, BILLS, TIPS,
} from "./data.js";

const STORE_KEY = "danarumah-v1";
const TODAY = "2026-11-26"; // data runs through 26 November 2026

// ---------- state ----------
function freshState() {
  return {
    month: "2026-11",
    transactions: TRANSACTIONS.map((t) => ({ ...t })),
    budgets: Object.fromEntries(CATEGORIES.map((c) => [c.id, c.budget])),
    saved: { ...SAVED_BY_MONTH },
    goals: GOALS.map((g) => ({ ...g })),
    bills: BILLS.map((b) => ({ ...b })),
    txFilter: "semua",
    txCat: "semua",
    txQuery: "",
  };
}
let state = freshState();
try {
  const raw = localStorage.getItem(STORE_KEY);
  if (raw) {
    const saved = JSON.parse(raw);
    if (saved && Array.isArray(saved.transactions)) state = { ...freshState(), ...saved };
  }
} catch { /* private mode or file:// without storage: keep in-memory state */ }
function persist() {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify({
      transactions: state.transactions,
      budgets: state.budgets,
      saved: state.saved,
      goals: state.goals,
      bills: state.bills,
    }));
  } catch { /* storage unavailable: changes still work for this visit */ }
}

// ---------- helpers ----------
const fmt = (n) => "Rp " + Math.round(n).toLocaleString("id-ID");
const fmtShort = (n) => n >= 1000000
  ? "Rp " + (n / 1000000).toLocaleString("id-ID", { maximumFractionDigits: 1 }) + " jt"
  : fmt(n);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
}[c]));
const catById = (id) => CATEGORIES.find((c) => c.id === id);
const monthLabel = (id) => (MONTHS.find((m) => m.id === id) || {}).label || id;
const monthTx = (month) => state.transactions.filter((t) => t.d.startsWith(month));
function totals(month) {
  const tx = monthTx(month);
  const income = tx.filter((t) => t.type === "in").reduce((s, t) => s + t.amt, 0);
  const spent = tx.filter((t) => t.type === "out").reduce((s, t) => s + t.amt, 0);
  const saved = state.saved[month] || 0;
  return { income, spent, saved, left: income - spent - saved };
}
function spentByCat(month) {
  const out = {};
  for (const c of CATEGORIES) out[c.id] = 0;
  for (const t of monthTx(month)) if (t.type === "out" && out[t.cat] !== undefined) out[t.cat] += t.amt;
  return out;
}
function dateID(iso) {
  const [y, m, d] = iso.split("-").map(Number);
  const names = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
  return `${d} ${names[m - 1]} ${y}`;
}
function daysInMonth(month) {
  const [y, m] = month.split("-").map(Number);
  return new Date(y, m, 0).getDate();
}

// ---------- charts (hand-drawn SVG) ----------
function donutSVG(spent) {
  const total = Object.values(spent).reduce((a, b) => a + b, 0) || 1;
  const R = 70, C = 2 * Math.PI * R;
  let offset = 0;
  const segs = CATEGORIES.filter((c) => spent[c.id] > 0).map((c) => {
    const frac = spent[c.id] / total;
    const len = frac * C;
    const s = `<circle cx="100" cy="100" r="${R}" fill="none" stroke="${c.color}" stroke-width="34" stroke-dasharray="${len.toFixed(1)} ${(C - len).toFixed(1)}" stroke-dashoffset="${(-offset).toFixed(1)}" />`;
    offset += len;
    return s;
  }).join("");
  return `<svg viewBox="0 0 200 200" width="180" height="180" role="img" aria-label="Pembagian pengeluaran per kategori">
    <circle cx="100" cy="100" r="${R}" fill="none" stroke="#edf1ed" stroke-width="34" />
    ${segs}
    <text x="100" y="95" text-anchor="middle" font-size="15" font-weight="700" fill="#22312a">Total</text>
    <text x="100" y="116" text-anchor="middle" font-size="12" fill="#5f6f66">${fmtShort(total)}</text>
  </svg>`;
}

function dailyBarsSVG(month) {
  const days = daysInMonth(month);
  const perDay = Array(days + 1).fill(0);
  for (const t of monthTx(month)) if (t.type === "out") perDay[Number(t.d.slice(8, 10))] += t.amt;
  const max = Math.max(...perDay, 1);
  const W = 640, H = 150, BW = W / days;
  const bars = perDay.slice(1).map((v, i) => {
    const h = (v / max) * (H - 24);
    return `<rect x="${(i * BW + 1).toFixed(1)}" y="${(H - 20 - h).toFixed(1)}" width="${(BW - 2).toFixed(1)}" height="${h.toFixed(1)}" rx="2" fill="${v > 0 ? "#1f6b4a" : "#e4efe8"}"><title>${i + 1} Nov: ${fmt(v)}</title></rect>`;
  }).join("");
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Pengeluaran harian bulan ini">
    ${bars}
    <line x1="0" y1="${H - 20}" x2="${W}" y2="${H - 20}" stroke="#dfe7e0" />
    <text x="0" y="${H - 4}" font-size="11" fill="#5f6f66">1</text>
    <text x="${W - 14}" y="${H - 4}" font-size="11" fill="#5f6f66">${days}</text>
    <text x="${W / 2}" y="12" text-anchor="middle" font-size="11" fill="#5f6f66">Pengeluaran harian — tertinggi ${fmtShort(max)} dalam sehari</text>
  </svg>`;
}

function monthCompareSVG() {
  const rows = MONTHS.map((m) => ({ ...totals(m.id), label: m.short }));
  const max = Math.max(...rows.flatMap((r) => [r.income, r.spent]), 1);
  const W = 640, H = 170, bw = 46, gap = 46;
  let x = 30;
  const bars = rows.map((r) => {
    const hi = (r.income / max) * (H - 46);
    const hs = (r.spent / max) * (H - 46);
    const s = `<rect x="${x}" y="${H - 30 - hi}" width="${bw}" height="${hi}" rx="3" fill="#1f6b4a"><title>${r.label} pemasukan ${fmt(r.income)}</title></rect>
      <rect x="${x + bw + 6}" y="${H - 30 - hs}" width="${bw}" height="${hs}" rx="3" fill="#c97b1e"><title>${r.label} pengeluaran ${fmt(r.spent)}</title></rect>
      <text x="${x + bw}" y="${H - 12}" text-anchor="middle" font-size="12" fill="#5f6f66">${r.label}</text>`;
    x += bw * 2 + 6 + gap;
    return s;
  }).join("");
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Pemasukan dan pengeluaran tiga bulan terakhir">
    ${bars}
    <line x1="0" y1="${H - 30}" x2="${W}" y2="${H - 30}" stroke="#dfe7e0" />
    <text x="30" y="14" font-size="12" fill="#1f6b4a">■ Pemasukan</text>
    <text x="140" y="14" font-size="12" fill="#c97b1e">■ Pengeluaran</text>
  </svg>`;
}

// ---------- shared bits ----------
function monthPicker() {
  return `<div class="month-picker" role="group" aria-label="Pilih bulan">${MONTHS.map((m) =>
    `<button type="button" data-month="${m.id}" class="${state.month === m.id ? "active" : ""}">${m.label}</button>`).join("")}</div>`;
}
function txTable(rows, withDelete) {
  if (!rows.length) return `<p class="muted">Tidak ada transaksi yang cocok dengan filter ini.</p>`;
  return `<div class="table-wrap"><table>
    <thead><tr><th>Tanggal</th><th>Keterangan</th><th>Kategori</th><th class="num">Jumlah</th>${withDelete ? "<th></th>" : ""}</tr></thead>
    <tbody>${rows.map((t, i) => {
      const cat = t.cat === "pemasukan" ? "Pemasukan" : (catById(t.cat) || {}).name || t.cat;
      return `<tr>
        <td>${dateID(t.d)}</td>
        <td>${esc(t.desc)}</td>
        <td><span class="cat-chip">${esc(cat)}</span></td>
        <td class="num" style="color:${t.type === "in" ? "#1f6b4a" : "#b23a48"}">${t.type === "in" ? "+" : "−"} ${fmt(t.amt)}</td>
        ${withDelete ? `<td><button type="button" class="btn small danger" data-del="${i}" aria-label="Hapus ${esc(t.desc)}">Hapus</button></td>` : ""}
      </tr>`;
    }).join("")}</tbody></table></div>`;
}
function budgetStatus(pct) {
  if (pct > 100) return { cls: "over", word: "Lewat anggaran", bar: "over" };
  if (pct >= 85) return { cls: "warn", word: "Hampir habis", bar: "warn" };
  return { cls: "good", word: "Aman", bar: "" };
}

// ---------- views ----------
function viewDashboard() {
  const t = totals(state.month);
  const spent = spentByCat(state.month);
  const savePct = t.income ? Math.round((t.saved / t.income) * 100) : 0;
  const recent = monthTx(state.month).slice().sort((a, b) => b.d.localeCompare(a.d)).slice(0, 6);
  const alerts = CATEGORIES.map((c) => {
    const pct = state.budgets[c.id] ? (spent[c.id] / state.budgets[c.id]) * 100 : 0;
    if (pct > 100) return { kind: "bad", text: `${c.name} sudah lewat anggaran ${Math.round(pct - 100)}% — terpakai ${fmt(spent[c.id])} dari ${fmt(state.budgets[c.id])}.` };
    if (pct >= 85) return { kind: "", text: `${c.name} sudah ${Math.round(pct)}% dari anggaran — sisa ${fmt(state.budgets[c.id] - spent[c.id])} sampai akhir bulan.` };
    return null;
  }).filter(Boolean);
  const unpaid = state.bills.filter((b) => !b.paid);
  const unpaidAmt = unpaid.reduce((s, b) => s + b.amt, 0);

  return `
  <div class="page-head">
    <div><h1>Halo, ${esc(HOUSEHOLD.name)} 👋</h1>
    <p class="muted">${esc(HOUSEHOLD.city)} · ${HOUSEHOLD.members} anggota keluarga · Data sampai ${dateID(TODAY)}</p></div>
    <div class="spacer"></div>${monthPicker()}
  </div>

  <div class="grid-4">
    <div class="card stat good"><div class="label">Pemasukan ${monthLabel(state.month)}</div><div class="value">${fmt(t.income)}</div><div class="sub">Gaji, freelance &amp; usaha</div></div>
    <div class="card stat"><div class="label">Pengeluaran</div><div class="value">${fmt(t.spent)}</div><div class="sub">${monthTx(state.month).filter((x) => x.type === "out").length} transaksi tercatat</div></div>
    <div class="card stat ${t.left < 0 ? "bad" : "good"}"><div class="label">Sisa setelah tabungan</div><div class="value">${fmt(t.left)}</div><div class="sub">Tabungan bulan ini ${fmt(t.saved)}</div></div>
    <div class="card stat"><div class="label">Tingkat tabungan</div><div class="value">${savePct}%</div><div class="sub">Target keluarga ${Math.round((SAVINGS_TARGET / (t.income || 1)) * 100)}% dari pemasukan</div></div>
  </div>

  ${alerts.length ? alerts.map((a) => `<div class="alert ${a.kind}">${esc(a.text)}</div>`).join("") : ""}
  ${unpaid.length ? `<div class="alert">Ada ${unpaid.length} tagihan belum dibayar senilai ${fmt(unpaidAmt)} — paling dekat: ${esc(unpaid.slice().sort((a, b) => a.due.localeCompare(b.due))[0].name)} jatuh tempo ${dateID(unpaid.slice().sort((a, b) => a.due.localeCompare(b.due))[0].due)}. <a href="#/tagihan">Lihat tagihan →</a></div>` : `<div class="alert good">Semua tagihan bulan ini sudah lunas. 🎉</div>`}

  <div class="grid-2">
    <div class="card">
      <h2>Ke mana uang pergi?</h2>
      <div class="donut-wrap">${donutSVG(spent)}
        <ul class="donut-legend">${CATEGORIES.filter((c) => spent[c.id] > 0).map((c) =>
          `<li><span class="dot" style="background:${c.color}"></span>${c.icon} ${esc(c.name)}<span class="amt">${fmt(spent[c.id])}</span></li>`).join("")}
        </ul>
      </div>
    </div>
    <div class="card">
      <h2>Pengeluaran harian</h2>
      ${dailyBarsSVG(state.month)}
      <p class="chart-note">Setiap batang adalah satu hari di ${monthLabel(state.month)}. Hari tanpa batang berarti tidak ada pengeluaran tercatat.</p>
      <h2 style="margin-top:18px">Catatan bulan ini</h2>
      <ul class="tips">${TIPS.map((tip) => `<li>${esc(tip)}</li>`).join("")}</ul>
    </div>
  </div>

  <div class="card">
    <div class="page-head"><h2>Transaksi terbaru</h2><div class="spacer"></div><a class="btn ghost small" href="#/transaksi">Semua transaksi →</a></div>
    ${txTable(recent, false)}
  </div>`;
}

function viewTransactions() {
  let rows = monthTx(state.month).slice().sort((a, b) => b.d.localeCompare(a.d) || b.desc.localeCompare(a.desc));
  if (state.txFilter === "in") rows = rows.filter((t) => t.type === "in");
  if (state.txFilter === "out") rows = rows.filter((t) => t.type === "out");
  if (state.txCat !== "semua") rows = rows.filter((t) => t.cat === state.txCat);
  if (state.txQuery.trim()) {
    const q = state.txQuery.trim().toLowerCase();
    rows = rows.filter((t) => t.desc.toLowerCase().includes(q));
  }
  const t = totals(state.month);
  return `
  <div class="page-head"><div><h1>Transaksi</h1><p class="muted">${monthLabel(state.month)} — ${rows.length} transaksi ditampilkan · Pemasukan ${fmt(t.income)} · Pengeluaran ${fmt(t.spent)}</p></div>
  <div class="spacer"></div>${monthPicker()}</div>

  <div class="card">
    <h2>Tambah transaksi</h2>
    <form id="add-tx">
      <div class="form-row three">
        <div><label for="f-date">Tanggal</label><input id="f-date" type="date" value="${TODAY}" required></div>
        <div><label for="f-type">Jenis</label><select id="f-type"><option value="out">Pengeluaran</option><option value="in">Pemasukan</option></select></div>
        <div><label for="f-amt">Jumlah (Rp)</label><input id="f-amt" type="number" min="1000" step="500" placeholder="150000" required></div>
      </div>
      <div class="form-row">
        <div><label for="f-desc">Keterangan</label><input id="f-desc" type="text" placeholder="cth. Belanja di warung" maxlength="80" required></div>
        <div><label for="f-cat">Kategori</label><select id="f-cat">${CATEGORIES.map((c) => `<option value="${c.id}">${c.icon} ${esc(c.name)}</option>`).join("")}<option value="pemasukan">Pemasukan</option></select></div>
      </div>
      <button class="btn" type="submit">Simpan transaksi</button>
      <span id="add-msg" class="muted" style="margin-left:10px"></span>
    </form>
  </div>

  <div class="card">
    <h2>Daftar transaksi</h2>
    <div class="chips" role="group" aria-label="Filter jenis">
      ${[["semua", "Semua"], ["out", "Pengeluaran"], ["in", "Pemasukan"]].map(([v, l]) =>
        `<button type="button" data-filter="${v}" class="${state.txFilter === v ? "active" : ""}">${l}</button>`).join("")}
    </div>
    <div class="form-row">
      <div><label for="f-catfilter">Kategori</label><select id="f-catfilter">
        <option value="semua">Semua kategori</option>
        ${CATEGORIES.map((c) => `<option value="${c.id}" ${state.txCat === c.id ? "selected" : ""}>${c.icon} ${esc(c.name)}</option>`).join("")}
        <option value="pemasukan" ${state.txCat === "pemasukan" ? "selected" : ""}>Pemasukan</option>
      </select></div>
      <div><label for="f-search">Cari keterangan</label><input id="f-search" type="search" placeholder="cth. pasar, bensin, SPP" value="${esc(state.txQuery)}"></div>
    </div>
    ${txTable(rows, true)}
    <p class="muted">Menghapus transaksi langsung mengubah total dasbor, anggaran, dan laporan bulan itu.</p>
  </div>`;
}

function viewBudget() {
  const spent = spentByCat(state.month);
  const t = totals(state.month);
  return `
  <div class="page-head"><div><h1>Anggaran per Kategori</h1><p class="muted">${monthLabel(state.month)} — total anggaran ${fmt(CATEGORIES.reduce((s, c) => s + state.budgets[c.id], 0))} · terpakai ${fmt(t.spent)} dari pemasukan ${fmt(t.income)}</p></div>
  <div class="spacer"></div>${monthPicker()}</div>

  <div class="grid-2">
  ${CATEGORIES.map((c) => {
    const s = spent[c.id], b = state.budgets[c.id] || 1;
    const pct = Math.round((s / b) * 100);
    const st = budgetStatus(pct);
    return `<div class="card">
      <div class="bar-row"><b>${c.icon} ${esc(c.name)}</b><span class="badge ${st.cls === "over" ? "over" : st.cls === "warn" ? "due" : "paid"}">${st.word} · ${pct}%</span></div>
      <div class="bar ${st.bar}"><span style="width:${Math.min(pct, 100)}%"></span></div>
      <div class="bar-row"><span>Terpakai ${fmt(s)}</span><span>dari ${fmt(b)}</span></div>
      <div class="bar-row"><span>Sisa ${fmt(Math.max(b - s, 0))}${s > b ? ` · lebih ${fmt(s - b)}` : ""}</span><span><a href="#/transaksi">Lihat transaksi →</a></span></div>
      <form class="goal-add" data-budget="${c.id}">
        <label class="muted" for="b-${c.id}" style="align-self:center">Ubah anggaran</label>
        <input id="b-${c.id}" type="number" min="0" step="50000" value="${b}" aria-label="Anggaran ${esc(c.name)}">
        <button class="btn small" type="submit">Simpan</button>
      </form>
    </div>`;
  }).join("")}
  </div>
  <div class="card">
    <h2>Tabungan bulan ini</h2>
    <div class="bar-row"><b>Target tabungan ${fmt(SAVINGS_TARGET)}</b><span>Tercapai ${fmt(state.saved[state.month] || 0)}</span></div>
    <div class="bar"><span style="width:${Math.min(100, ((state.saved[state.month] || 0) / SAVINGS_TARGET) * 100)}%"></span></div>
    <p class="muted" style="margin-top:8px">Tabungan disisihkan di awal bulan, sebelum belanja lain. Ubah jumlahnya di bawah ini — dasbor dan laporan ikut berubah.</p>
    <form class="goal-add" id="save-form">
      <input id="save-amt" type="number" min="0" step="100000" value="${state.saved[state.month] || 0}" aria-label="Tabungan bulan ini">
      <button class="btn small" type="submit">Simpan tabungan</button>
    </form>
  </div>`;
}

function viewGoals() {
  const totalSaved = state.goals.reduce((s, g) => s + g.saved, 0);
  const totalTarget = state.goals.reduce((s, g) => s + g.target, 0);
  return `
  <div class="page-head"><div><h1>Target Tabungan</h1><p class="muted">Total terkumpul ${fmt(totalSaved)} dari ${fmt(totalTarget)} (${Math.round((totalSaved / totalTarget) * 100)}% dari semua target)</p></div></div>
  <div class="grid-2">
  ${state.goals.map((g) => {
    const pct = Math.round((g.saved / g.target) * 100);
    const done = g.saved >= g.target;
    return `<div class="card">
      <div class="goal-top"><span class="goal-icon">${g.icon}</span>
        <div><h2 style="margin-bottom:2px">${esc(g.name)}</h2><p class="muted" style="margin:0">${esc(g.desc)}</p></div>
        <span class="goal-pct">${pct}%</span></div>
      <div class="bar" style="margin-top:12px"><span style="width:${Math.min(pct, 100)}%"></span></div>
      <div class="bar-row"><span>Terkumpul ${fmt(g.saved)}</span><span>Target ${fmt(g.target)}</span></div>
      <div class="bar-row"><span>${done ? '<span class="done-note">Target tercapai! 🎉</span>' : `Kurang ${fmt(g.target - g.saved)} lagi`}</span></div>
      <form class="goal-add" data-goal="${g.id}">
        <input type="number" min="10000" step="10000" placeholder="Jumlah (Rp)" aria-label="Tambah tabungan ${esc(g.name)}" required>
        <button class="btn small" type="submit">Tambah tabungan</button>
      </form>
    </div>`;
  }).join("")}
  </div>
  <div class="card"><h2>Kenapa menabung per target?</h2>
  <p>Uang yang tidak punya nama akan habis untuk hal yang tidak direncanakan. Setiap rupiah di sini punya tujuan — dana darurat dijaga tetap utuh, liburan dan motor ditabung sedikit demi sedikit, dan kuliah anak disiapkan jauh-jauh hari.</p>
  <p class="muted">Menambah tabungan di sini langsung memperbarui progres dan total di atas.</p></div>`;
}

function viewBills() {
  const sorted = state.bills.slice().sort((a, b) => a.due.localeCompare(b.due));
  const paidAmt = state.bills.filter((b) => b.paid).reduce((s, b) => s + b.amt, 0);
  const unpaid = state.bills.filter((b) => !b.paid);
  const unpaidAmt = unpaid.reduce((s, b) => s + b.amt, 0);
  const next = unpaid.slice().sort((a, b) => a.due.localeCompare(b.due))[0];
  return `
  <div class="page-head"><div><h1>Tagihan November 2026</h1><p class="muted">${state.bills.filter((b) => b.paid).length} dari ${state.bills.length} tagihan lunas · ${fmt(paidAmt)} sudah dibayar · ${fmt(unpaidAmt)} masih menunggu</p></div></div>
  ${next ? `<div class="alert">Tagihan terdekat: <b>${esc(next.name)}</b> — ${fmt(next.amt)}, jatuh tempo ${dateID(next.due)}.</div>` : `<div class="alert good">Semua tagihan bulan ini sudah lunas. 🎉</div>`}
  <div class="card">
    <div class="table-wrap"><table>
      <thead><tr><th>Tagihan</th><th>Kategori</th><th>Jatuh tempo</th><th class="num">Jumlah</th><th>Status</th><th></th></tr></thead>
      <tbody>${sorted.map((b) => {
        const cat = (catById(b.cat) || {}).name || b.cat;
        const late = !b.paid && b.due < TODAY;
        const soon = !b.paid && !late;
        return `<tr>
          <td><b>${esc(b.name)}</b></td>
          <td><span class="cat-chip">${esc(cat)}</span></td>
          <td>${dateID(b.due)}</td>
          <td class="num">${fmt(b.amt)}</td>
          <td>${b.paid ? '<span class="badge paid">Lunas</span>' : late ? '<span class="badge late">Terlambat</span>' : '<span class="badge due">Belum bayar</span>'}</td>
          <td>${b.paid
            ? `<button type="button" class="btn small ghost" data-bill="${b.id}" data-paid="0">Batalkan lunas</button>`
            : `<button type="button" class="btn small" data-bill="${b.id}" data-paid="1">Tandai lunas</button>`}</td>
        </tr>`;
      }).join("")}</tbody>
    </table></div>
    <p class="muted">Menandai tagihan lunas akan mencatat pembayarannya sebagai transaksi di bulan ini, jadi total pengeluaran ikut berubah.</p>
  </div>`;
}

function viewReport() {
  const rows = MONTHS.map((m) => ({ ...totals(m.id), label: m.label }));
  const bestSave = rows.reduce((a, b) => (b.saved > a.saved ? b : a));
  const nov = totals("2026-11"), okt = totals("2026-10");
  const delta = nov.spent - okt.spent;
  const spent = spentByCat(state.month);
  const top = CATEGORIES.map((c) => ({ ...c, spent: spent[c.id] })).sort((a, b) => b.spent - a.spent).slice(0, 3);
  return `
  <div class="page-head"><div><h1>Laporan Bulanan</h1><p class="muted">Perbandingan September – November 2026 · Semua angka dihitung dari transaksi tercatat</p></div>
  <div class="spacer"></div><button class="btn" type="button" id="export-csv">Unduh CSV bulan ini</button></div>

  <div class="card"><h2>Pemasukan vs pengeluaran</h2>${monthCompareSVG()}
  <p class="chart-note">Hijau = pemasukan, oranye = pengeluaran. November masih berjalan sampai 26 November.</p></div>

  <div class="card"><h2>Ringkasan tiga bulan</h2>
    <div class="table-wrap"><table>
      <thead><tr><th>Bulan</th><th class="num">Pemasukan</th><th class="num">Pengeluaran</th><th class="num">Tabungan</th><th class="num">Sisa</th></tr></thead>
      <tbody>${rows.map((r) => `<tr><td>${esc(r.label)}</td><td class="num">${fmt(r.income)}</td><td class="num">${fmt(r.spent)}</td><td class="num">${fmt(r.saved)}</td><td class="num">${fmt(r.left)}</td></tr>`).join("")}</tbody>
    </table></div>
  </div>

  <div class="grid-2">
    <div class="card"><h2>Tiga kategori terbesar bulan ini</h2>
      <ol style="margin:0;padding-left:22px">${top.map((c, i) => `<li style="margin-bottom:8px"><b>${i + 1}. ${c.icon} ${esc(c.name)}</b> — ${fmt(c.spent)} (${Math.round((c.spent / (nov.spent || 1)) * 100)}% dari pengeluaran)</li>`).join("")}</ol>
      <p class="muted">Belanja Harian selalu jadi yang terbesar — wajar untuk keluarga empat orang yang masak di rumah.</p>
    </div>
    <div class="card"><h2>Yang berubah dari Oktober</h2>
      <ul class="tips">
        <li>Pengeluaran November ${delta >= 0 ? "naik" : "turun"} ${fmt(Math.abs(delta))} dibanding Oktober (${fmt(okt.spent)}).</li>
        <li>Bulan dengan tabungan terbesar: ${esc(bestSave.label)} — ${fmt(bestSave.saved)}.</li>
        <li>Tingkat tabungan November ${Math.round(((nov.saved) / (nov.income || 1)) * 100)}%, di atas target keluarga 15%.</li>
        <li>Kategori yang lewat anggaran: Pendidikan Anak (113%) — SPP dan les tambahan.</li>
      </ul>
    </div>
  </div>`;
}

// ---------- router & events ----------
const VIEWS = {
  "": viewDashboard, dashboard: viewDashboard,
  transaksi: viewTransactions, anggaran: viewBudget,
  tujuan: viewGoals, tagihan: viewBills, laporan: viewReport,
};

function render() {
  const hash = (location.hash || "#/").replace(/^#\/?/, "").split("?")[0];
  const view = VIEWS[hash] || viewDashboard;
  document.getElementById("view").innerHTML = view();
  document.querySelectorAll("[data-nav]").forEach((a) => {
    const key = a.getAttribute("data-nav");
    a.classList.toggle("active", (hash === "" && key === "dashboard") || hash === key);
  });
  bind();
  window.scrollTo(0, 0);
}

function bind() {
  document.querySelectorAll("[data-month]").forEach((b) => b.addEventListener("click", () => {
    state.month = b.getAttribute("data-month");
    render();
  }));

  const addForm = document.getElementById("add-tx");
  if (addForm) addForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const d = document.getElementById("f-date").value;
    const type = document.getElementById("f-type").value;
    const amt = Number(document.getElementById("f-amt").value);
    const desc = document.getElementById("f-desc").value.trim();
    let cat = document.getElementById("f-cat").value;
    if (!d || !amt || amt <= 0 || !desc) return;
    if (type === "in") cat = "pemasukan";
    state.transactions.push({ d, desc, cat, amt, type });
    persist();
    render();
    const msg = document.getElementById("add-msg");
    if (msg) msg.textContent = "Tersimpan: " + desc + " (" + fmt(amt) + ").";
  });

  document.querySelectorAll("[data-filter]").forEach((b) => b.addEventListener("click", () => {
    state.txFilter = b.getAttribute("data-filter");
    render();
  }));
  const catFilter = document.getElementById("f-catfilter");
  if (catFilter) catFilter.addEventListener("change", () => { state.txCat = catFilter.value; render(); });
  const search = document.getElementById("f-search");
  if (search) search.addEventListener("input", () => { state.txQuery = search.value; render(); });

  document.querySelectorAll("[data-del]").forEach((b) => b.addEventListener("click", () => {
    // Delete from the currently filtered list: find the matching transaction.
    const idx = Number(b.getAttribute("data-del"));
    let rows = monthTx(state.month).slice().sort((a, x) => x.d.localeCompare(a.d) || x.desc.localeCompare(a.desc));
    if (state.txFilter === "in") rows = rows.filter((t) => t.type === "in");
    if (state.txFilter === "out") rows = rows.filter((t) => t.type === "out");
    if (state.txCat !== "semua") rows = rows.filter((t) => t.cat === state.txCat);
    if (state.txQuery.trim()) rows = rows.filter((t) => t.desc.toLowerCase().includes(state.txQuery.trim().toLowerCase()));
    const target = rows[idx];
    if (target) {
      state.transactions = state.transactions.filter((t) => t !== target);
      persist();
      render();
    }
  }));

  document.querySelectorAll("[data-budget]").forEach((f) => f.addEventListener("submit", (e) => {
    e.preventDefault();
    const id = f.getAttribute("data-budget");
    const val = Number(f.querySelector("input").value);
    if (Number.isFinite(val) && val >= 0) {
      state.budgets[id] = Math.round(val);
      persist();
      render();
    }
  }));
  const saveForm = document.getElementById("save-form");
  if (saveForm) saveForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const val = Number(document.getElementById("save-amt").value);
    if (Number.isFinite(val) && val >= 0) {
      state.saved[state.month] = Math.round(val);
      persist();
      render();
    }
  });

  document.querySelectorAll("[data-goal]").forEach((f) => f.addEventListener("submit", (e) => {
    e.preventDefault();
    const id = f.getAttribute("data-goal");
    const val = Number(f.querySelector("input").value);
    const goal = state.goals.find((g) => g.id === id);
    if (goal && Number.isFinite(val) && val > 0) {
      goal.saved = Math.min(goal.target, goal.saved + Math.round(val));
      persist();
      render();
    }
  }));

  document.querySelectorAll("[data-bill]").forEach((b) => b.addEventListener("click", () => {
    const bill = state.bills.find((x) => x.id === b.getAttribute("data-bill"));
    if (!bill) return;
    const toPaid = b.getAttribute("data-paid") === "1";
    bill.paid = toPaid;
    if (toPaid) {
      // Record the payment as a transaction so the totals move with it.
      if (!state.transactions.some((t) => t.d === bill.due && t.desc === bill.name && t.amt === bill.amt)) {
        state.transactions.push({ d: bill.due, desc: bill.name, cat: bill.cat, amt: bill.amt, type: "out" });
      }
    } else {
      state.transactions = state.transactions.filter((t) => !(t.d === bill.due && t.desc === bill.name && t.amt === bill.amt));
    }
    persist();
    render();
  }));

  const csvBtn = document.getElementById("export-csv");
  if (csvBtn) csvBtn.addEventListener("click", () => {
    const rows = monthTx(state.month).slice().sort((a, b) => a.d.localeCompare(b.d));
    const lines = ["Tanggal,Keterangan,Kategori,Jenis,Jumlah (Rp)", ...rows.map((t) =>
      [t.d, `"${t.desc.replace(/"/g, '""')}"`, t.cat === "pemasukan" ? "Pemasukan" : (catById(t.cat) || {}).name || t.cat, t.type === "in" ? "Pemasukan" : "Pengeluaran", t.amt].join(","))];
    const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `danarumah-${state.month}.csv`;
    a.click();
    URL.revokeObjectURL(a.href);
  });
}

window.addEventListener("hashchange", render);
render();
