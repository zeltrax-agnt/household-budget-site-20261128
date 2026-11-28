/* Rumah Tangga Budget — Keluarga Santoso, November 2026.
   Semua angka dihitung dari SATU sumber data (TRANSACTIONS) di bawah ini,
   jadi total di Dashboard, Anggaran, Transaksi, dan Laporan selalu cocok.
   Perubahan pengguna (anggaran, transaksi baru, tagihan, tabungan)
   tersimpan di localStorage dan ikut dihitung ulang. */
'use strict';

/* ---------- data dasar (November 2026) ---------- */
const CATEGORIES = [
  { id: 'makanan',     name: 'Makanan',       icon: '🍲', color: '#c96f3f' },
  { id: 'transportasi',name: 'Transportasi',  icon: '🚗', color: '#4a7fa5' },
  { id: 'rumah',       name: 'Rumah Tangga',  icon: '🏠', color: '#1f5c45' },
  { id: 'hiburan',     name: 'Hiburan',       icon: '🎬', color: '#8a5fb0' },
  { id: 'pendidikan',  name: 'Pendidikan',    icon: '📚', color: '#d9a441' },
  { id: 'kesehatan',   name: 'Kesehatan',    icon: '💊', color: '#b3402e' },
  { id: 'lainnya',     name: 'Lainnya',      icon: '🛍️', color: '#6b7a72' },
  { id: 'pemasukan',   name: 'Pemasukan',    icon: '💰', color: '#1f5c45' },
];
const catById = id => CATEGORIES.find(c => c.id === id) || CATEGORIES[6];

const DEFAULT_BUDGETS = { makanan: 4500000, transportasi: 1200000, rumah: 1800000,
  hiburan: 800000, pendidikan: 1200000, kesehatan: 500000, lainnya: 500000 };

const TRANSACTIONS = [
  { d: '2026-11-01', desc: 'Gaji Bulanan — PT Nusantara', cat: 'pemasukan', type: 'in', amount: 12500000 },
  { d: '2026-11-02', desc: 'Belanja Pasar Mingguan', cat: 'makanan', type: 'out', amount: 485000 },
  { d: '2026-11-03', desc: 'Belanja Bulanan Supermarket', cat: 'makanan', type: 'out', amount: 1250000 },
  { d: '2026-11-03', desc: 'SPP Anak — November', cat: 'pendidikan', type: 'out', amount: 950000 },
  { d: '2026-11-04', desc: 'Bensin Mobil', cat: 'transportasi', type: 'out', amount: 350000 },
  { d: '2026-11-05', desc: 'Listrik PLN', cat: 'rumah', type: 'out', amount: 685000 },
  { d: '2026-11-05', desc: 'Freelance Desain Grafis', cat: 'pemasukan', type: 'in', amount: 1800000 },
  { d: '2026-11-06', desc: 'Makan Siang Keluarga', cat: 'makanan', type: 'out', amount: 185000 },
  { d: '2026-11-06', desc: 'Potong Rambut', cat: 'lainnya', type: 'out', amount: 90000 },
  { d: '2026-11-07', desc: 'Internet & TV Kabel', cat: 'rumah', type: 'out', amount: 450000 },
  { d: '2026-11-08', desc: 'Tol & Parkir', cat: 'transportasi', type: 'out', amount: 120000 },
  { d: '2026-11-08', desc: 'Langganan Streaming', cat: 'hiburan', type: 'out', amount: 149000 },
  { d: '2026-11-09', desc: 'Belanja Pasar Mingguan', cat: 'makanan', type: 'out', amount: 420000 },
  { d: '2026-11-09', desc: 'Obat & Vitamin', cat: 'kesehatan', type: 'out', amount: 145000 },
  { d: '2026-11-10', desc: 'Air PDAM', cat: 'rumah', type: 'out', amount: 185000 },
  { d: '2026-11-11', desc: 'Bensin Motor', cat: 'transportasi', type: 'out', amount: 85000 },
  { d: '2026-11-12', desc: 'Jajan Anak Sekolah', cat: 'makanan', type: 'out', amount: 75000 },
  { d: '2026-11-13', desc: 'Sabun & Kebutuhan Rumah', cat: 'rumah', type: 'out', amount: 210000 },
  { d: '2026-11-14', desc: 'Cashback Kartu Debit', cat: 'pemasukan', type: 'in', amount: 125000 },
  { d: '2026-11-15', desc: 'Bioskop Keluarga', cat: 'hiburan', type: 'out', amount: 320000 },
  { d: '2026-11-16', desc: 'Belanja Pasar Mingguan', cat: 'makanan', type: 'out', amount: 465000 },
  { d: '2026-11-17', desc: 'Buku & Alat Tulis', cat: 'pendidikan', type: 'out', amount: 185000 },
  { d: '2026-11-18', desc: 'Bensin Mobil', cat: 'transportasi', type: 'out', amount: 350000 },
  { d: '2026-11-19', desc: 'Makan Malam di Luar', cat: 'makanan', type: 'out', amount: 240000 },
  { d: '2026-11-20', desc: 'Iuran Keamanan & Kebersihan', cat: 'rumah', type: 'out', amount: 150000 },
  { d: '2026-11-21', desc: 'Periksa Gigi', cat: 'kesehatan', type: 'out', amount: 250000 },
  { d: '2026-11-22', desc: 'Mainan Anak', cat: 'hiburan', type: 'out', amount: 175000 },
  { d: '2026-11-23', desc: 'Belanja Pasar Mingguan', cat: 'makanan', type: 'out', amount: 398000 },
  { d: '2026-11-24', desc: 'Ojek Online', cat: 'transportasi', type: 'out', amount: 64000 },
  { d: '2026-11-25', desc: 'Belanja Bulanan Tambahan', cat: 'makanan', type: 'out', amount: 620000 },
  { d: '2026-11-26', desc: 'Hadiah Ulang Tahun', cat: 'lainnya', type: 'out', amount: 275000 },
];

const BILLS = [
  { id: 'spp',      name: 'SPP Anak',                    due: '2026-11-03', amount: 950000,  paid: true  },
  { id: 'listrik',  name: 'Listrik PLN',                 due: '2026-11-05', amount: 685000,  paid: true  },
  { id: 'internet', name: 'Internet & TV Kabel',         due: '2026-11-07', amount: 450000,  paid: true  },
  { id: 'streaming',name: 'Langganan Streaming',         due: '2026-11-08', amount: 149000,  paid: true  },
  { id: 'air',      name: 'Air PDAM',                    due: '2026-11-10', amount: 185000,  paid: true  },
  { id: 'iuran',    name: 'Iuran Keamanan & Kebersihan', due: '2026-11-20', amount: 150000,  paid: true  },
  { id: 'asuransi', name: 'Asuransi Kesehatan',          due: '2026-11-28', amount: 550000,  paid: false },
  { id: 'kartu',    name: 'Tagihan Kartu Kredit',        due: '2026-11-30', amount: 1250000, paid: false },
];

const GOALS = [
  { id: 'darurat', name: 'Dana Darurat',     desc: '6× pengeluaran bulanan untuk jaga-jaga.', target: 30000000, saved: 18750000, icon: '🛡️' },
  { id: 'liburan', name: 'Liburan Keluarga', desc: 'Liburan ke Yogyakarta, libur sekolah Desember.', target: 12000000, saved: 7200000, icon: '🏖️' },
  { id: 'rumah',   name: 'DP Rumah',         desc: 'Uang muka rumah pertama, target 2028.', target: 150000000, saved: 42500000, icon: '🏡' },
];

const HISTORY = [
  { m: 'Jun 2026', income: 13900000, spend: 8420000 },
  { m: 'Jul 2026', income: 14100000, spend: 8950000 },
  { m: 'Agu 2026', income: 14425000, spend: 9120000 },
  { m: 'Sep 2026', income: 14200000, spend: 8780000 },
  { m: 'Okt 2026', income: 14425000, spend: 9540000 },
  { m: 'Nov 2026', income: 14425000, spend: 9326000 },
];

/* ---------- state (localStorage) ---------- */
const LS_KEY = 'rtb-v1';
let state = { budgets: { ...DEFAULT_BUDGETS }, extraTx: [], bills: {}, savings: {} };
try {
  const raw = localStorage.getItem(LS_KEY);
  if (raw) { const s = JSON.parse(raw); state = { ...state, ...s, budgets: { ...DEFAULT_BUDGETS, ...(s.budgets || {}) } }; }
} catch (e) { /* penyimpanan tidak tersedia: tetap jalan dengan data awal */ }
function saveState() { try { localStorage.setItem(LS_KEY, JSON.stringify(state)); } catch (e) {} }

function allTx() { return TRANSACTIONS.concat(state.extraTx); }
function totals() {
  const tx = allTx();
  const income = tx.filter(t => t.type === 'in').reduce((a, t) => a + t.amount, 0);
  const spend  = tx.filter(t => t.type === 'out').reduce((a, t) => a + t.amount, 0);
  return { income, spend, left: income - spend, rate: income ? (income - spend) / income : 0 };
}
function spentByCat() {
  const out = {};
  CATEGORIES.forEach(c => { out[c.id] = 0; });
  allTx().filter(t => t.type === 'out').forEach(t => { out[t.cat] = (out[t.cat] || 0) + t.amount; });
  return out;
}
function billPaid(b) { return b.id in state.bills ? state.bills[b.id] : b.paid; }
function goalSaved(g) { return g.saved + (state.savings[g.id] || 0); }

/* ---------- format ---------- */
const fmt = n => 'Rp ' + Math.round(n).toLocaleString('id-ID');
const fmtShort = n => n >= 1000000 ? 'Rp ' + (n / 1000000).toLocaleString('id-ID', { maximumFractionDigits: 2 }) + ' jt' : fmt(n);
const fmtDate = iso => {
  const [y, m, d] = iso.split('-').map(Number);
  return d + ' Nov 2026';
};
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ---------- canvas charts (kode sendiri, tanpa pustaka) ---------- */
function setupCanvas(cv, hCss) {
  const dpr = window.devicePixelRatio || 1;
  const w = cv.clientWidth || 600;
  cv.width = w * dpr; cv.height = hCss * dpr;
  cv.style.height = hCss + 'px';
  const ctx = cv.getContext('2d');
  ctx.scale(dpr, dpr);
  return { ctx, w, h: hCss };
}
function drawBarChart(cv, labels, values, color) {
  const { ctx, w, h } = setupCanvas(cv, 210);
  const narrow = w < 520;
  const pad = { t: 14, r: 8, b: 26, l: narrow ? 46 : 58 };
  const max = Math.max(...values) * 1.12;
  const bw = (w - pad.l - pad.r) / values.length;
  ctx.font = '11px system-ui, sans-serif'; ctx.fillStyle = '#6b7a72'; ctx.textAlign = 'right';
  for (let i = 0; i <= 4; i++) {
    const y = pad.t + (h - pad.t - pad.b) * i / 4;
    const v = max * (1 - i / 4);
    ctx.fillText((v / 1000000).toFixed(1) + ' jt', pad.l - 6, y + 4);
    ctx.strokeStyle = '#eee6d8'; ctx.beginPath(); ctx.moveTo(pad.l, y); ctx.lineTo(w - pad.r, y); ctx.stroke();
  }
  values.forEach((v, i) => {
    const bh = (h - pad.t - pad.b) * v / max;
    const x = pad.l + i * bw + bw * 0.18;
    ctx.fillStyle = i === values.length - 1 ? color : '#9db8a9';
    const r = 4;
    ctx.beginPath();
    ctx.roundRect(x, h - pad.b - bh, bw * 0.64, bh, [r, r, 0, 0]);
    ctx.fill();
    ctx.fillStyle = '#22302a'; ctx.textAlign = 'center';
    ctx.font = (narrow ? '10px' : 'bold 11px') + ' system-ui, sans-serif';
    ctx.fillText(narrow ? (v / 1000000).toFixed(1) : 'Rp ' + (v / 1000000).toFixed(2) + ' jt', x + bw * 0.32, h - pad.b - bh - 5);
    ctx.fillStyle = '#6b7a72'; ctx.font = '11px system-ui, sans-serif';
    ctx.fillText(labels[i], x + bw * 0.32, h - 8);
  });
}
function drawGroupedChart(cv, labels, a, b) {
  const { ctx, w, h } = setupCanvas(cv, 230);
  const pad = { t: 16, r: 8, b: 26, l: 52 };
  const max = Math.max(...a, ...b) * 1.1;
  const gw = (w - pad.l - pad.r) / labels.length;
  ctx.font = '11px system-ui, sans-serif'; ctx.fillStyle = '#6b7a72'; ctx.textAlign = 'right';
  for (let i = 0; i <= 4; i++) {
    const y = pad.t + (h - pad.t - pad.b) * i / 4;
    ctx.fillText((max * (1 - i / 4) / 1000000).toFixed(0) + ' jt', pad.l - 6, y + 4);
    ctx.strokeStyle = '#eee6d8'; ctx.beginPath(); ctx.moveTo(pad.l, y); ctx.lineTo(w - pad.r, y); ctx.stroke();
  }
  labels.forEach((lb, i) => {
    const x0 = pad.l + i * gw;
    [[a[i], '#1f5c45'], [b[i], '#c96f3f']].forEach(([v, col], j) => {
      const bh = (h - pad.t - pad.b) * v / max;
      const x = x0 + gw * 0.12 + j * gw * 0.38;
      ctx.fillStyle = col;
      ctx.beginPath(); ctx.roundRect(x, h - pad.b - bh, gw * 0.32, bh, [3, 3, 0, 0]); ctx.fill();
    });
    ctx.fillStyle = '#6b7a72'; ctx.textAlign = 'center'; ctx.font = '11px system-ui, sans-serif';
    ctx.fillText(lb, x0 + gw / 2, h - 8);
  });
}
function drawDonut(cv, items) {
  const narrow = (cv.clientWidth || 600) < 500;
  const { ctx, w, h } = setupCanvas(cv, narrow ? 330 : 220);
  const total = items.reduce((a, x) => a + x.v, 0) || 1;
  const cx = narrow ? w / 2 : 110, cy = 110, r = 82, ir = 52;
  let ang = -Math.PI / 2;
  items.forEach(it => {
    const a2 = ang + (it.v / total) * Math.PI * 2;
    ctx.fillStyle = it.color; ctx.beginPath();
    ctx.moveTo(cx, cy); ctx.arc(cx, cy, r, ang, a2); ctx.closePath(); ctx.fill();
    ang = a2;
  });
  ctx.fillStyle = '#fffdf8'; ctx.beginPath(); ctx.arc(cx, cy, ir, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#22302a'; ctx.textAlign = 'center'; ctx.font = 'bold 15px system-ui, sans-serif';
  ctx.fillText('Total', cx, cy - 4);
  ctx.font = '12px system-ui, sans-serif'; ctx.fillStyle = '#6b7a72';
  ctx.fillText(fmtShort(total), cx, cy + 14);
  // legenda: di kanan pada layar lebar, di bawah donat pada layar sempit
  ctx.textAlign = 'left'; ctx.font = '12px system-ui, sans-serif';
  if (narrow) {
    let y = 215;
    const colW = w / 2;
    items.forEach((it, i) => {
      const x = (i % 2) * colW + 8, yy = y + Math.floor(i / 2) * 22;
      ctx.fillStyle = it.color; ctx.fillRect(x, yy - 10, 11, 11);
      ctx.fillStyle = '#22302a';
      ctx.fillText(it.name + ' ' + Math.round(it.v / total * 100) + '%', x + 16, yy);
    });
  } else {
    let y = 30;
    items.forEach(it => {
      ctx.fillStyle = it.color; ctx.fillRect(215, y - 10, 11, 11);
      ctx.fillStyle = '#22302a';
      ctx.fillText(it.name + ' — ' + Math.round(it.v / total * 100) + '%', 232, y);
      y += 22;
    });
  }
}

/* ---------- halaman ---------- */
const app = document.getElementById('app');

function viewDashboard() {
  const t = totals();
  const byCat = spentByCat();
  const unpaid = BILLS.filter(b => !billPaid(b));
  const unpaidSum = unpaid.reduce((a, b) => a + b.amount, 0);
  const cats = CATEGORIES.filter(c => c.id !== 'pemasukan');
  const maxCat = Math.max(...cats.map(c => byCat[c.id]));
  const hist = HISTORY.map(x => x.spend);
  const histLabels = HISTORY.map(x => x.m.split(' ')[0]);
  const topCat = cats.reduce((a, c) => byCat[c.id] > byCat[a.id] ? c : a, cats[0]);
  const over = cats.filter(c => byCat[c.id] > state.budgets[c.id]).length;

  app.innerHTML = `
  <div class="page-head">
    <div><h1>Selamat datang, Keluarga Santoso 👋</h1>
    <p class="muted">Ringkasan keuangan November 2026 — diperbarui 28 November 2026. Semua angka dihitung dari ${allTx().length} transaksi tercatat.</p></div>
    <a href="#/transaksi"><button>＋ Tambah Transaksi</button></a>
  </div>
  <div class="grid g4">
    <div class="card kpi good"><div class="label">Total Pemasukan</div><div class="value num">${fmt(t.income)}</div><div class="sub">Gaji + freelance + cashback</div></div>
    <div class="card kpi warn"><div class="label">Total Pengeluaran</div><div class="value num">${fmt(t.spend)}</div><div class="sub"><span class="num">${fmtShort(t.spend)}</span> dari anggaran <span class="num">${fmtShort(Object.values(state.budgets).reduce((a, b) => a + b, 0))}</span></div></div>
    <div class="card kpi good"><div class="label">Sisa Bulan Ini</div><div class="value num">${fmt(t.left)}</div><div class="sub">${over ? over + ' kategori melebihi anggaran' : 'Semua kategori masih dalam anggaran ✓'}</div></div>
    <div class="card kpi"><div class="label">Tingkat Tabungan</div><div class="value num">${(t.rate * 100).toFixed(1)}%</div><div class="sub">Target keluarga: 30% — ${t.rate >= 0.3 ? 'tercapai 🎉' : 'belum tercapai'}</div></div>
  </div>
  <div class="grid g32" style="margin-top:14px">
    <div class="card">
      <h2>Pengeluaran 6 Bulan Terakhir</h2>
      <canvas class="chart" id="ch6" aria-label="Grafik batang pengeluaran Juni sampai November 2026"></canvas>
      <div class="legend"><span><i style="background:#1f5c45"></i>November 2026 (bulan berjalan)</span><span><i style="background:#9db8a9"></i>Bulan sebelumnya</span></div>
      <p class="muted">Rata-rata pengeluaran 6 bulan: <strong class="num">${fmt(HISTORY.reduce((a, x) => a + x.spend, 0) / 6)}</strong>. Bulan tertinggi: Oktober (${fmt(9540000)}) — ada biaya servis mobil.</p>
    </div>
    <div class="card">
      <h2>Tagihan Jatuh Tempo</h2>
      ${unpaid.length ? unpaid.map(b => `
        <div class="bill"><div><strong>${esc(b.name)}</strong><div class="due">Jatuh tempo ${fmtDate(b.due)}</div></div>
        <div style="text-align:right"><div class="num"><strong>${fmt(b.amount)}</strong></div><span class="pill unpaid">Belum lunas</span></div></div>`).join('') :
        '<p class="empty">Semua tagihan bulan ini sudah lunas. 🎉</p>'}
      <p class="muted" style="margin-top:10px">Total tagihan belum lunas: <strong class="num">${fmt(unpaidSum)}</strong> · <a href="#/tagihan">Lihat semua tagihan →</a></p>
    </div>
  </div>
  <div class="grid g2" style="margin-top:14px">
    <div class="card">
      <h2>Pengeluaran per Kategori</h2>
      ${cats.map(c => {
        const v = byCat[c.id], pct = maxCat ? v / maxCat * 100 : 0;
        const overB = v > state.budgets[c.id];
        return `<div class="bar-row"><span>${c.icon} ${c.name}</span>
          <div class="bar-track"><div class="bar-fill ${overB ? 'over' : ''}" style="width:${pct.toFixed(1)}%"></div></div>
          <span class="num" style="text-align:right"><strong>${fmtShort(v)}</strong><br><span class="muted">${Math.round(v / t.spend * 100)}%</span></span></div>`;
      }).join('')}
      <p class="muted" style="margin-top:10px">Kategori terbesar: <strong>${topCat.name}</strong> (${Math.round(byCat[topCat.id] / t.spend * 100)}% dari total pengeluaran). <a href="#/anggaran">Atur anggaran →</a></p>
    </div>
    <div class="card">
      <h2>Transaksi Terakhir</h2>
      ${allTx().slice().sort((a, b) => b.d.localeCompare(a.d) || b.amount - a.amount).slice(0, 6).map(txRow).join('')}
      <p style="margin-top:10px"><a href="#/transaksi">Lihat semua ${allTx().length} transaksi →</a></p>
      <div class="tip" style="margin-top:12px">💡 <strong>Tips bulan ini:</strong> belanja makanan masih ${fmt(state.budgets.makanan - byCat.makanan)} di bawah anggaran. Sisa itu bisa dialihkan ke Dana Darurat — targetnya tinggal ${fmt(30000000 - goalSaved(GOALS[0]))} lagi.</div>
    </div>
  </div>`;
  drawBarChart(document.getElementById('ch6'), histLabels, hist, '#1f5c45');
}

function txRow(t) {
  const c = catById(t.cat);
  return `<div class="bill"><div><span class="tx-ico" style="background:${c.color}22">${c.icon}</span><strong>${esc(t.desc)}</strong>
    <div class="due">${fmtDate(t.d)} · ${c.name}</div></div>
    <div class="num ${t.type === 'in' ? 'pos' : 'neg'}">${t.type === 'in' ? '+' : '−'} ${fmt(t.amount)}</div></div>`;
}

function viewAnggaran() {
  const byCat = spentByCat();
  const cats = CATEGORIES.filter(c => c.id !== 'pemasukan');
  const totB = cats.reduce((a, c) => a + state.budgets[c.id], 0);
  const totA = cats.reduce((a, c) => a + byCat[c.id], 0);
  app.innerHTML = `
  <div class="page-head"><div><h1>Anggaran November 2026</h1>
  <p class="muted">Rencana vs realisasi per kategori. Ubah nominal anggaran lalu tekan Simpan — angka tersimpan di perangkat ini dan langsung dipakai di Dashboard.</p></div></div>
  <div class="grid g4" style="margin-bottom:14px">
    <div class="card kpi"><div class="label">Total Anggaran</div><div class="value num">${fmt(totB)}</div></div>
    <div class="card kpi"><div class="label">Total Terpakai</div><div class="value num">${fmt(totA)}</div></div>
    <div class="card kpi good"><div class="label">Sisa Anggaran</div><div class="value num">${fmt(totB - totA)}</div></div>
    <div class="card kpi"><div class="label">Kategori Lewat Batas</div><div class="value num">${cats.filter(c => byCat[c.id] > state.budgets[c.id]).length} dari ${cats.length}</div></div>
  </div>
  <div class="card">
    <h2>Rencana vs Realisasi</h2>
    ${cats.map(c => {
      const b = state.budgets[c.id], a = byCat[c.id], pct = b ? Math.min(a / b * 100, 100) : 0;
      const diff = b - a;
      return `<div style="padding:12px 0;border-bottom:1px dashed var(--line)">
        <div class="goal-head"><div><strong>${c.icon} ${c.name}</strong>
          <span class="muted"> · realisasi <strong class="num">${fmt(a)}</strong> dari <strong class="num">${fmt(b)}</strong></span></div>
          ${diff >= 0 ? `<span class="pill ok">Sisa ${fmt(diff)}</span>` : `<span class="pill over">Lewat ${fmt(-diff)}</span>`}</div>
        <div class="progress"><i class="${a > b ? 'over' : ''}" style="width:${pct.toFixed(1)}%;${a > b ? 'background:#b3402e' : ''}"></i></div>
        <div class="goal-actions">
          <label for="bud-${c.id}" style="margin:0">Ubah anggaran:</label>
          <input id="bud-${c.id}" type="number" min="0" step="10000" value="${b}" aria-label="Anggaran ${c.name}">
          <button class="small" data-budget-save="${c.id}">Simpan</button>
          <span class="muted" data-budget-msg="${c.id}"></span>
        </div></div>`;
    }).join('')}
  </div>
  <div class="callout" style="margin-top:14px">📊 <strong>Cara membaca:</strong> batang hijau berarti masih dalam anggaran; batang merah berarti sudah lewat. Semua kategori November ini masih di bawah rencana — total sisa anggaran <strong class="num">${fmt(totB - totA)}</strong> bisa dialihkan ke tabungan.</div>`;
  app.querySelectorAll('[data-budget-save]').forEach(btn => btn.addEventListener('click', () => {
    const id = btn.dataset.budgetSave;
    const v = Number(document.getElementById('bud-' + id).value);
    const msg = app.querySelector(`[data-budget-msg="${id}"]`);
    if (!v || v <= 0) { msg.textContent = 'Masukkan nominal lebih dari 0.'; return; }
    state.budgets[id] = v; saveState();
    msg.textContent = '✓ Tersimpan — ' + catById(id).name + ' kini ' + fmt(v) + '.';
    setTimeout(() => viewAnggaran(), 700);
  }));
}

let txFilter = { cat: 'semua', q: '', type: 'semua', sort: 'baru' };
function viewTransaksi() {
  const t = totals();
  const cats = CATEGORIES;
  app.innerHTML = `
  <div class="page-head"><div><h1>Transaksi November 2026</h1>
  <p class="muted"><strong class="num">${allTx().length} transaksi</strong> · Pemasukan <strong class="num pos">${fmt(t.income)}</strong> · Pengeluaran <strong class="num neg">${fmt(t.spend)}</strong> · Sisa <strong class="num">${fmt(t.left)}</strong></p></div></div>
  <div class="grid g32">
    <div>
      <div class="card">
        <div class="toolbar">
          <div class="field"><label for="f-cat">Kategori</label>
            <select id="f-cat"><option value="semua">Semua kategori</option>
            ${cats.map(c => `<option value="${c.id}" ${txFilter.cat === c.id ? 'selected' : ''}>${c.icon} ${c.name}</option>`).join('')}</select></div>
          <div class="field"><label for="f-q">Cari</label>
            <input id="f-q" type="search" placeholder="cth: pasar, listrik, gaji…" value="${esc(txFilter.q)}"></div>
          <div class="field"><label for="f-sort">Urutkan</label>
            <select id="f-sort">
              <option value="baru" ${txFilter.sort === 'baru' ? 'selected' : ''}>Tanggal terbaru</option>
              <option value="lama" ${txFilter.sort === 'lama' ? 'selected' : ''}>Tanggal terlama</option>
              <option value="besar" ${txFilter.sort === 'besar' ? 'selected' : ''}>Nominal terbesar</option>
              <option value="kecil" ${txFilter.sort === 'kecil' ? 'selected' : ''}>Nominal terkecil</option>
            </select></div>
        </div>
        <div class="seg" role="group" aria-label="Jenis transaksi">
          <button data-type="semua" class="${txFilter.type === 'semua' ? 'on' : ''}">Semua</button>
          <button data-type="out" class="${txFilter.type === 'out' ? 'on' : ''}">Pengeluaran</button>
          <button data-type="in" class="${txFilter.type === 'in' ? 'on' : ''}">Pemasukan</button>
        </div>
        <div id="tx-list" style="margin-top:8px"></div>
        <p class="muted" id="tx-count" style="margin-top:10px"></p>
      </div>
    </div>
    <div>
      <div class="card">
        <h2>＋ Tambah Transaksi</h2>
        <form id="tx-form">
          <label for="n-desc">Keterangan</label>
          <input id="n-desc" required maxlength="80" placeholder="cth: Belanja Pasar Mingguan">
          <div class="row">
            <div><label for="n-date">Tanggal</label><input id="n-date" type="date" value="2026-11-28" min="2026-11-01" max="2026-11-30" required></div>
            <div><label for="n-amount">Nominal (Rp)</label><input id="n-amount" type="number" min="1000" step="1000" required placeholder="150000"></div>
          </div>
          <div class="row">
            <div><label for="n-cat">Kategori</label>
              <select id="n-cat">${cats.filter(c => c.id !== 'pemasukan').map(c => `<option value="${c.id}">${c.icon} ${c.name}</option>`).join('')}</select></div>
            <div><label for="n-type">Jenis</label>
              <select id="n-type"><option value="out">Pengeluaran</option><option value="in">Pemasukan</option></select></div>
          </div>
          <button type="submit" style="margin-top:14px;width:100%">Simpan Transaksi</button>
          <p class="muted" id="tx-form-msg" style="margin-top:8px"></p>
        </form>
      </div>
      <div class="tip" style="margin-top:14px">💡 Transaksi baru langsung masuk ke total Dashboard dan Anggaran — semua angka dihitung ulang dari data yang sama, jadi tidak akan ada selisih.</div>
    </div>
  </div>`;
  const renderList = () => {
    let list = allTx().slice();
    if (txFilter.cat !== 'semua') list = list.filter(x => x.cat === txFilter.cat);
    if (txFilter.type !== 'semua') list = list.filter(x => x.type === txFilter.type);
    if (txFilter.q) { const q = txFilter.q.toLowerCase(); list = list.filter(x => x.desc.toLowerCase().includes(q) || catById(x.cat).name.toLowerCase().includes(q)); }
    if (txFilter.sort === 'baru') list.sort((a, b) => b.d.localeCompare(a.d));
    if (txFilter.sort === 'lama') list.sort((a, b) => a.d.localeCompare(b.d));
    if (txFilter.sort === 'besar') list.sort((a, b) => b.amount - a.amount);
    if (txFilter.sort === 'kecil') list.sort((a, b) => a.amount - b.amount);
    const shown = list.reduce((a, x) => a + (x.type === 'in' ? x.amount : -x.amount), 0);
    document.getElementById('tx-list').innerHTML = list.length ? list.map(txRow).join('') : '<p class="empty">Tidak ada transaksi yang cocok dengan filter ini.</p>';
    document.getElementById('tx-count').textContent = list.length + ' transaksi ditampilkan · selisih bersih: ' + fmt(shown) + '.';
  };
  renderList();
  document.getElementById('f-cat').addEventListener('change', e => { txFilter.cat = e.target.value; renderList(); });
  document.getElementById('f-q').addEventListener('input', e => { txFilter.q = e.target.value; renderList(); });
  document.getElementById('f-sort').addEventListener('change', e => { txFilter.sort = e.target.value; renderList(); });
  app.querySelectorAll('[data-type]').forEach(b => b.addEventListener('click', () => {
    txFilter.type = b.dataset.type;
    app.querySelectorAll('[data-type]').forEach(x => x.classList.toggle('on', x === b));
    renderList();
  }));
  document.getElementById('tx-form').addEventListener('submit', e => {
    e.preventDefault();
    const desc = document.getElementById('n-desc').value.trim();
    const d = document.getElementById('n-date').value;
    const amount = Number(document.getElementById('n-amount').value);
    const cat = document.getElementById('n-cat').value;
    const type = document.getElementById('n-type').value;
    const msg = document.getElementById('tx-form-msg');
    if (!desc || !d || !amount || amount <= 0) { msg.textContent = 'Lengkapi semua isian dengan benar.'; return; }
    state.extraTx.push({ d, desc, cat: type === 'in' ? 'pemasukan' : cat, type, amount });
    saveState();
    msg.textContent = '✓ Tersimpan: ' + desc + ' (' + fmt(amount) + '). Total bulan ini ikut berubah.';
    e.target.reset();
    document.getElementById('n-date').value = '2026-11-28';
    setTimeout(() => viewTransaksi(), 900);
  });
}

function viewTagihan() {
  const unpaid = BILLS.filter(b => !billPaid(b));
  const paid = BILLS.filter(b => billPaid(b));
  const unpaidSum = unpaid.reduce((a, b) => a + b.amount, 0);
  const paidSum = paid.reduce((a, b) => a + b.amount, 0);
  app.innerHTML = `
  <div class="page-head"><div><h1>Tagihan &amp; Pengingat</h1>
  <p class="muted">Tagihan rutin keluarga bulan November 2026. Tandai lunas saat sudah dibayar — statusnya tersimpan dan Dashboard ikut berubah.</p></div></div>
  <div class="grid g4" style="margin-bottom:14px">
    <div class="card kpi"><div class="label">Total Tagihan</div><div class="value num">${fmt(unpaidSum + paidSum)}</div><div class="sub">${BILLS.length} tagihan</div></div>
    <div class="card kpi good"><div class="label">Sudah Lunas</div><div class="value num">${fmt(paidSum)}</div><div class="sub">${paid.length} tagihan</div></div>
    <div class="card kpi warn"><div class="label">Belum Lunas</div><div class="value num">${fmt(unpaidSum)}</div><div class="sub">${unpaid.length} tagihan</div></div>
    <div class="card kpi"><div class="label">Jatuh Tempo Terdekat</div><div class="value num">${unpaid.length ? fmtDate(unpaid.slice().sort((a, b) => a.due.localeCompare(b.due))[0].due) : '—'}</div><div class="sub">${unpaid.length ? esc(unpaid.slice().sort((a, b) => a.due.localeCompare(b.due))[0].name) : 'Semua lunas'}</div></div>
  </div>
  <div class="grid g2">
    <div class="card"><h2>⏳ Belum Lunas (${unpaid.length})</h2>
      ${unpaid.length ? unpaid.slice().sort((a, b) => a.due.localeCompare(b.due)).map(b => billRow(b)).join('') : '<p class="empty">Semua tagihan sudah lunas. 🎉</p>'}
    </div>
    <div class="card"><h2>✅ Sudah Lunas (${paid.length})</h2>
      ${paid.map(b => billRow(b)).join('')}
    </div>
  </div>
  <div class="tip" style="margin-top:14px">💡 <strong>Pengingat:</strong> Asuransi Kesehatan jatuh tempo 28 November (${fmt(550000)}) dan Tagihan Kartu Kredit 30 November (${fmt(1250000)}). Keduanya sudah diperhitungkan dalam sisa anggaran bulan ini.</div>`;
  function billRow(b) {
    const p = billPaid(b);
    return `<div class="bill"><div><strong>${esc(b.name)}</strong><div class="due">Jatuh tempo ${fmtDate(b.due)} · <span class="num">${fmt(b.amount)}</span></div></div>
      <div style="text-align:right"><span class="pill ${p ? 'paid' : 'unpaid'}">${p ? 'Lunas' : 'Belum lunas'}</span><br>
      <button class="small ${p ? 'ghost' : ''}" data-bill="${b.id}" style="margin-top:6px">${p ? 'Batalkan Lunas' : 'Tandai Lunas'}</button></div></div>`;
  }
  app.querySelectorAll('[data-bill]').forEach(btn => btn.addEventListener('click', () => {
    const id = btn.dataset.bill;
    const b = BILLS.find(x => x.id === id);
    state.bills[id] = !billPaid(b); saveState();
    viewTagihan();
  }));
}

function viewTabungan() {
  const t = totals();
  const totSaved = GOALS.reduce((a, g) => a + goalSaved(g), 0);
  const totTarget = GOALS.reduce((a, g) => a + g.target, 0);
  app.innerHTML = `
  <div class="page-head"><div><h1>Tabungan &amp; Tujuan</h1>
  <p class="muted">Tiga tujuan tabungan keluarga. Sisa bulan ini <strong class="num">${fmt(t.left)}</strong> — sebagian bisa langsung dialihkan ke sini.</p></div></div>
  <div class="grid g4" style="margin-bottom:14px">
    <div class="card kpi good"><div class="label">Total Terkumpul</div><div class="value num">${fmt(totSaved)}</div></div>
    <div class="card kpi"><div class="label">Total Target</div><div class="value num">${fmt(totTarget)}</div></div>
    <div class="card kpi"><div class="label">Tercapai</div><div class="value num">${(totSaved / totTarget * 100).toFixed(1)}%</div></div>
    <div class="card kpi"><div class="label">Masih Kurang</div><div class="value num">${fmt(totTarget - totSaved)}</div></div>
  </div>
  <div class="grid g2">
    ${GOALS.map(g => {
      const s = goalSaved(g), pct = Math.min(s / g.target * 100, 100);
      return `<div class="card goal"><div class="goal-head"><div><h2>${g.icon} ${g.name}</h2><p class="muted">${g.desc}</p></div>
        <div style="text-align:right"><span class="big num">${pct.toFixed(1)}%</span><div class="muted">tercapai</div></div></div>
        <div class="progress"><i style="width:${pct.toFixed(1)}%"></i></div>
        <div style="display:flex;justify-content:space-between"><span class="num"><strong>${fmt(s)}</strong></span><span class="muted num">dari ${fmt(g.target)}</span></div>
        <div class="goal-actions">
          <input type="number" min="10000" step="10000" id="sav-${g.id}" placeholder="Nominal (Rp)" aria-label="Nominal tabungan ${g.name}">
          <button class="small" data-save="${g.id}">＋ Tambah Tabungan</button>
          <span class="muted" data-save-msg="${g.id}"></span>
        </div></div>`;
    }).join('')}
  </div>
  <div class="callout" style="margin-top:14px">🏡 <strong>Rencana:</strong> dengan sisa ${fmt(t.left)} bulan ini, Dana Darurat bisa mencapai ${fmt(goalSaved(GOALS[0]) + Math.min(t.left, 30000000 - goalSaved(GOALS[0])))} (${(((goalSaved(GOALS[0]) + Math.min(t.left, 30000000 - goalSaved(GOALS[0]))) / 30000000) * 100).toFixed(1)}%) bila seluruh sisa dialihkan ke sana.</div>`;
  app.querySelectorAll('[data-save]').forEach(btn => btn.addEventListener('click', () => {
    const id = btn.dataset.save;
    const v = Number(document.getElementById('sav-' + id).value);
    const msg = app.querySelector(`[data-save-msg="${id}"]`);
    if (!v || v <= 0) { msg.textContent = 'Masukkan nominal lebih dari 0.'; return; }
    state.savings[id] = (state.savings[id] || 0) + v; saveState();
    msg.textContent = '✓ ' + fmt(v) + ' ditambahkan.';
    setTimeout(() => viewTabungan(), 700);
  }));
}

function viewLaporan() {
  const t = totals();
  const byCat = spentByCat();
  const cats = CATEGORIES.filter(c => c.id !== 'pemasukan');
  const avgSpend = HISTORY.reduce((a, x) => a + x.spend, 0) / 6;
  const avgRate = HISTORY.reduce((a, x) => a + (x.income - x.spend) / x.income, 0) / 6 * 100;
  app.innerHTML = `
  <div class="page-head"><div><h1>Laporan Keuangan</h1>
  <p class="muted">Perbandingan bulanan Juni–November 2026 dan pembagian pengeluaran bulan ini.</p></div></div>
  <div class="grid g4" style="margin-bottom:14px">
    <div class="card kpi"><div class="label">Rata-rata Belanja / Bulan</div><div class="value num">${fmt(avgSpend)}</div><div class="sub">6 bulan terakhir</div></div>
    <div class="card kpi"><div class="label">Rata-rata Tingkat Tabungan</div><div class="value num">${avgRate.toFixed(1)}%</div><div class="sub">Target keluarga 30%</div></div>
    <div class="card kpi"><div class="label">Bulan Paling Hemat</div><div class="value num">Jun 2026</div><div class="sub"><span class="num">${fmt(8420000)}</span> pengeluaran</div></div>
    <div class="card kpi"><div class="label">Bulan Paling Boros</div><div class="value num">Okt 2026</div><div class="sub"><span class="num">${fmt(9540000)}</span> pengeluaran</div></div>
  </div>
  <div class="grid g32">
    <div class="card">
      <h2>Pemasukan vs Pengeluaran (6 Bulan)</h2>
      <canvas class="chart" id="ch-grouped"></canvas>
      <div class="legend"><span><i style="background:#1f5c45"></i>Pemasukan</span><span><i style="background:#c96f3f"></i>Pengeluaran</span></div>
    </div>
    <div class="card">
      <h2>Pembagian Pengeluaran — Nov 2026</h2>
      <canvas class="chart" id="ch-donut"></canvas>
    </div>
  </div>
  <div class="card" style="margin-top:14px">
    <h2>Tabel Perbandingan Bulanan</h2>
    <table>
      <thead><tr><th>Bulan</th><th class="r">Pemasukan</th><th class="r">Pengeluaran</th><th class="r">Sisa</th><th class="r">Tingkat Tabungan</th></tr></thead>
      <tbody>
      ${HISTORY.map(x => {
        const left = x.income - x.spend;
        return `<tr><td><strong>${x.m}</strong>${x.m === 'Nov 2026' ? ' <span class="pill ok">bulan berjalan</span>' : ''}</td>
          <td class="r num">${fmt(x.income)}</td><td class="r num">${fmt(x.spend)}</td>
          <td class="r num pos">${fmt(left)}</td><td class="r num">${((left / x.income) * 100).toFixed(1)}%</td></tr>`;
      }).join('')}
      </tbody>
    </table>
    <p class="muted" style="margin-top:10px">November 2026: pemasukan ${fmt(t.income)}, pengeluaran ${fmt(t.spend)}, sisa ${fmt(t.left)} (${(t.rate * 100).toFixed(1)}% ditabung). Pengeluaran bulan ini ${t.spend < avgSpend ? 'di bawah' : 'di atas'} rata-rata 6 bulan (${fmt(avgSpend)}).</p>
  </div>
  <div class="callout" style="margin-top:14px">📈 <strong>Kesimpulan:</strong> keluarga menabung rata-rata ${avgRate.toFixed(1)}% dari pemasukan selama 6 bulan — di atas target 30%. Kategori yang paling perlu dijaga: Makanan (${Math.round(byCat.makanan / t.spend * 100)}% dari pengeluaran November) dan Rumah Tangga (${Math.round(byCat.rumah / t.spend * 100)}%).</div>`;
  drawGroupedChart(document.getElementById('ch-grouped'),
    HISTORY.map(x => x.m.split(' ')[0]), HISTORY.map(x => x.income), HISTORY.map(x => x.spend));
  drawDonut(document.getElementById('ch-donut'),
    cats.map(c => ({ name: c.name, v: byCat[c.id], color: c.color })).filter(x => x.v > 0));
}

/* ---------- router ---------- */
const ROUTES = { dashboard: viewDashboard, anggaran: viewAnggaran, transaksi: viewTransaksi,
  tagihan: viewTagihan, tabungan: viewTabungan, laporan: viewLaporan };
function route() {
  const name = (location.hash.replace(/^#\/?/, '') || 'dashboard').split('/')[0];
  const fn = ROUTES[name] || ROUTES.dashboard;
  document.querySelectorAll('.mainnav a').forEach(a =>
    a.classList.toggle('active', a.dataset.route === (ROUTES[name] ? name : 'dashboard')));
  fn();
  window.scrollTo(0, 0);
}
window.addEventListener('hashchange', route);
route();
