/* ===== STATE ===== */
const state = {
  page: 1,
  perPage: 15,
  sortKey: 'price',
  sortDir: 'asc',
  filterNet: [],
  filterPrefix: [],
  filterPriceRange: null,
  filterType: '',
  search: '',
};

/* ===== FORMAT ===== */
function fmtPrice(n) {
  if (n >= 1000000) return (n / 1000000).toLocaleString('vi', {maximumFractionDigits:2}) + 'tr';
  return (n / 1000).toLocaleString('vi') + 'k';
}
function fmtPriceFull(n) {
  return n.toLocaleString('vi') + '₫';
}
function savePct(orig, price) {
  return Math.round((orig - price) / orig * 100);
}
function getPrefix(num) {
  const clean = num.replace(/\D/g, '');
  return clean.slice(0, 4);
}

/* ===== FILTER & SORT ===== */
function getFiltered() {
  let list = [...SIM_DATA];
  if (state.search) {
    const q = state.search.replace(/\D/g, '');
    list = list.filter(s => s.num.replace(/\D/g, '').includes(q));
  }
  if (state.filterNet.length) list = list.filter(s => state.filterNet.includes(s.net));
  if (state.filterPrefix.length) list = list.filter(s => state.filterPrefix.some(p => s.num.replace(/\D/g,'').startsWith(p)));
  if (state.filterPriceRange) {
    const [lo, hi] = state.filterPriceRange;
    list = list.filter(s => s.price >= lo && (hi === Infinity || s.price <= hi));
  }
  if (state.filterType) list = list.filter(s => s.type === state.filterType);
  list.sort((a, b) => {
    let va = a[state.sortKey], vb = b[state.sortKey];
    if (typeof va === 'string') va = va.replace(/\D/g,''); vb = vb.replace ? vb.replace(/\D/g,'') : vb;
    return state.sortDir === 'asc' ? va - vb : vb - va;
  });
  return list;
}

/* ===== RENDER SIM TABLE ===== */
function renderTable() {
  const filtered = getFiltered();
  const totalPages = Math.ceil(filtered.length / state.perPage);
  state.page = Math.min(state.page, Math.max(1, totalPages));
  const slice = filtered.slice((state.page - 1) * state.perPage, state.page * state.perPage);

  document.getElementById('result-count').innerHTML = `Tìm thấy <strong>${filtered.length}</strong> sim`;

  const tbody = document.getElementById('sim-tbody');
  tbody.innerHTML = '';

  slice.forEach((s, idx) => {
    const net = NETWORKS[s.net] || {};
    const type = SIM_TYPES[s.type] || {};
    const pct = savePct(s.origPrice, s.price);
    const ptsClass = s.pts >= 50 ? 'high' : s.pts >= 35 ? 'medium' : 'low';
    const rowClass = s.badge === 'HOT' || s.badge === 'VIP' ? (s.badge === 'VIP' ? 'is-vip' : 'is-hot') : '';

    const badgesHtml = (() => {
      let h = '';
      if (s.badge === 'HOT')  h += `<span class="badge badge-hot">🔥 HOT</span>`;
      if (s.badge === 'SALE') h += `<span class="badge badge-sale">🏷️ SALE</span>`;
      if (s.badge === 'VIP')  h += `<span class="badge badge-vip">⭐ VIP</span>`;
      if (s.isNew)             h += `<span class="badge badge-new">✨ MỚI</span>`;
      return h;
    })();

    const tr = document.createElement('tr');
    tr.className = rowClass;
    tr.dataset.id = s.id;
    tr.innerHTML = `
      <td>${(state.page - 1) * state.perPage + idx + 1}</td>
      <td>
        <div class="sim-num-row">
          <span class="sim-num ${s.type}">${s.num}</span>
        </div>
        <div class="mt-4" style="display:flex;align-items:center;gap:5px;flex-wrap:wrap;">
          <span class="sim-type-tag" style="background:${type.color}22;color:${type.color};border:1px solid ${type.color}44">${type.label || ''}</span>
          ${badgesHtml}
        </div>
      </td>
      <td class="price-cell">
        <div class="price-main">
          <span>${fmtPrice(s.price)}</span>
          <span class="currency">₫</span>
        </div>
        <div class="price-orig">${fmtPrice(s.origPrice)}₫</div>
        <span class="price-save">🎁 Giảm ${pct}%</span>
      </td>
      <td class="pts-cell">
        <div class="pts-ring ${ptsClass}">${s.pts}</div>
      </td>
      <td>
        <span class="net-badge" style="background:${net.bg};color:${net.color};border:1px solid ${net.color}33">
          ${net.name || s.net}
        </span>
      </td>
      <td>
        <button class="btn-buy" onclick="openDetail(${s.id}, event)">
          🛒 Mua ngay
        </button>
      </td>
    `;
    tr.addEventListener('click', (e) => {
      if (e.target.closest('.btn-buy')) return;
      window.location.href = `sim.html?id=${s.id}`;
    });
    tbody.appendChild(tr);
  });

  renderPagination(totalPages);
  renderMobileCards(slice);
}

/* ===== RENDER MOBILE CARDS ===== */
function renderMobileCards(slice) {
  const container = document.getElementById('sim-cards-mobile');
  if (!container) return;
  if (!slice.length) {
    container.innerHTML = '<div style="grid-column:1/-1;text-align:center;padding:30px;color:#999">Không tìm thấy sim nào.</div>';
    return;
  }
  container.innerHTML = slice.map(s => {
    const net = NETWORKS[s.net] || {};
    const type = SIM_TYPES[s.type] || {};
    const pct = savePct(s.origPrice, s.price);
    let badgeHtml = '';
    if (s.badge === 'HOT') badgeHtml = `<span class="scm-badge-abs badge-hot">${s.badge}</span>`;
    else if (s.badge === 'VIP') badgeHtml = `<span class="scm-badge-abs badge-vip">${s.badge}</span>`;
    else if (s.badge === 'SALE') badgeHtml = `<span class="scm-badge-abs badge-sale">${s.badge}</span>`;
    return `<div class="sim-card-m" onclick="window.location='sim.html?id=${s.id}'">
      ${badgeHtml}
      <span class="scm-net" style="color:${net.color}">${net.name || s.net}</span>
      <span class="scm-num ${s.type}">${s.num}</span>
      <span class="scm-price">${fmtPrice(s.price)}₫</span>
      <span class="scm-orig">${fmtPrice(s.origPrice)}₫</span>
      <span class="scm-save">Giảm ${pct}%</span>
      <button class="scm-buy" onclick="openDetail(${s.id}, event)">🛒 Mua ngay</button>
    </div>`;
  }).join('');
}

function renderPagination(total) {
  const el = document.getElementById('pagination');
  el.innerHTML = '';
  if (total <= 1) return;

  const prev = document.createElement('button');
  prev.className = 'page-btn prev';
  prev.textContent = '‹ Trước';
  prev.disabled = state.page <= 1;
  prev.onclick = () => { state.page--; renderTable(); window.scrollTo({top: 300, behavior:'smooth'}); };
  el.appendChild(prev);

  const pages = [];
  for (let i = 1; i <= total; i++) {
    if (i === 1 || i === total || Math.abs(i - state.page) <= 2) pages.push(i);
    else if (pages[pages.length - 1] !== '...') pages.push('...');
  }

  pages.forEach(p => {
    const btn = document.createElement('button');
    btn.className = 'page-btn' + (p === state.page ? ' active' : '');
    btn.textContent = p;
    if (p !== '...') {
      btn.onclick = () => { state.page = p; renderTable(); window.scrollTo({top:300,behavior:'smooth'}); };
    } else { btn.style.cursor = 'default'; }
    el.appendChild(btn);
  });

  const next = document.createElement('button');
  next.className = 'page-btn next';
  next.textContent = 'Tiếp ›';
  next.disabled = state.page >= total;
  next.onclick = () => { state.page++; renderTable(); window.scrollTo({top:300,behavior:'smooth'}); };
  el.appendChild(next);
}

/* ===== SORT ===== */
function setSort(key) {
  if (state.sortKey === key) state.sortDir = state.sortDir === 'asc' ? 'desc' : 'asc';
  else { state.sortKey = key; state.sortDir = 'asc'; }
  state.page = 1;
  document.querySelectorAll('.sim-table thead th[data-sort]').forEach(th => {
    const icon = th.querySelector('.sort-icon');
    th.classList.toggle('sorted', th.dataset.sort === state.sortKey);
    if (icon) icon.textContent = th.dataset.sort === state.sortKey ? (state.sortDir === 'asc' ? ' ↑' : ' ↓') : ' ↕';
  });
  renderTable();
}

/* ===== FILTER MODAL ===== */
const filterModal = {
  selectedNets: [],
  selectedPrefixes: [],
  selectedPrice: null,

  open() {
    this.selectedNets = [...state.filterNet];
    this.selectedPrefixes = [...state.filterPrefix];
    this.selectedPrice = state.filterPriceRange;
    document.getElementById('filter-modal').classList.add('open');
    document.getElementById('modal-overlay').classList.add('open');
    document.body.style.overflow = 'hidden';
    this.syncUI();
  },
  close() {
    document.getElementById('filter-modal').classList.remove('open');
    document.getElementById('modal-overlay').classList.remove('open');
    document.body.style.overflow = '';
  },
  syncUI() {
    document.querySelectorAll('.net-card').forEach(el => {
      el.classList.toggle('selected', this.selectedNets.includes(el.dataset.net));
    });
    document.querySelectorAll('.prefix-btn').forEach(el => {
      el.classList.toggle('selected', this.selectedPrefixes.includes(el.dataset.prefix));
    });
    document.querySelectorAll('.price-btn').forEach(el => {
      const [lo, hi] = JSON.parse(el.dataset.range);
      const sel = this.selectedPrice;
      el.classList.toggle('selected', sel && sel[0] === lo && (sel[1] === hi || (!isFinite(sel[1]) && hi === null)));
    });
  },
  toggleNet(net) {
    const idx = this.selectedNets.indexOf(net);
    idx === -1 ? this.selectedNets.push(net) : this.selectedNets.splice(idx, 1);
    this.syncUI();
  },
  togglePrefix(p) {
    const idx = this.selectedPrefixes.indexOf(p);
    idx === -1 ? this.selectedPrefixes.push(p) : this.selectedPrefixes.splice(idx, 1);
    this.syncUI();
  },
  setPrice(lo, hi) {
    this.selectedPrice = (this.selectedPrice && this.selectedPrice[0] === lo) ? null : [lo, hi ?? Infinity];
    this.syncUI();
  },
  apply() {
    state.filterNet = [...this.selectedNets];
    state.filterPrefix = [...this.selectedPrefixes];
    state.filterPriceRange = this.selectedPrice;
    state.page = 1;
    this.close();
    renderTable();
    updateFilterBadge();
  },
  reset() {
    this.selectedNets = [];
    this.selectedPrefixes = [];
    this.selectedPrice = null;
    this.syncUI();
  },
};

function updateFilterBadge() {
  const count = state.filterNet.length + state.filterPrefix.length + (state.filterPriceRange ? 1 : 0) + (state.filterType ? 1 : 0);
  const badge = document.getElementById('filter-count');
  badge.textContent = count;
  badge.classList.toggle('show', count > 0);
}

/* ===== DETAIL MODAL ===== */
function openDetail(id, e) {
  if (e) e.stopPropagation();
  const s = SIM_DATA.find(x => x.id === id);
  if (!s) return;
  const net = NETWORKS[s.net] || {};
  const type = SIM_TYPES[s.type] || {};
  const pct = savePct(s.origPrice, s.price);

  const similar = SIM_DATA
    .filter(x => x.id !== id && (x.net === s.net || x.type === s.type))
    .sort(() => Math.random() - .5)
    .slice(0, 5);

  document.getElementById('d-num').textContent = s.num;
  document.getElementById('d-price').innerHTML = `${fmtPriceFull(s.price)} <small>${fmtPriceFull(s.origPrice)}</small>`;
  document.getElementById('d-net').innerHTML = `<span class="net-badge" style="background:${net.bg};color:${net.color};border:1px solid ${net.color}44">${net.name}</span>`;
  document.getElementById('d-type').innerHTML = `<span class="tag-pill">${type.label}</span>`;
  document.getElementById('d-save').innerHTML = `<span class="price-save">🎁 Tiết kiệm ${pct}% — ${fmtPriceFull(s.origPrice - s.price)}</span>`;
  document.getElementById('d-total').textContent = fmtPriceFull(s.price);

  const simList = document.getElementById('similar-list');
  simList.innerHTML = similar.map(x => {
    const xnet = NETWORKS[x.net] || {};
    return `<div class="similar-item" onclick="openDetail(${x.id})">
      <div>
        <div class="similar-num">${x.num}</div>
        <div class="similar-net">${xnet.name}</div>
      </div>
      <div class="similar-price">${fmtPriceFull(x.price)}</div>
    </div>`;
  }).join('');

  document.getElementById('detail-modal').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeDetail() {
  document.getElementById('detail-modal').classList.remove('open');
  document.body.style.overflow = '';
}

/* ===== COUNTDOWN TIMER ===== */
function updateCountdown() {
  const now = new Date();
  const end = new Date(now);
  end.setHours(23, 59, 59, 999);
  const diff = end - now;
  const h = Math.floor(diff / 3600000);
  const m = Math.floor((diff % 3600000) / 60000);
  const s = Math.floor((diff % 60000) / 1000);
  const pad = n => String(n).padStart(2, '0');
  const el = document.getElementById('countdown');
  if (el) el.innerHTML = `<span class="flash-unit">${pad(h)}</span><span class="flash-sep">:</span><span class="flash-unit">${pad(m)}</span><span class="flash-sep">:</span><span class="flash-unit">${pad(s)}</span>`;
}
setInterval(updateCountdown, 1000);
updateCountdown();

/* ===== SEARCH ===== */
document.getElementById('search-input').addEventListener('input', e => {
  state.search = e.target.value.trim();
  state.page = 1;
  renderTable();
});
document.getElementById('search-btn').addEventListener('click', () => {
  state.search = document.getElementById('search-input').value.trim();
  state.page = 1;
  renderTable();
});
document.getElementById('search-input').addEventListener('keydown', e => {
  if (e.key === 'Enter') { state.search = e.target.value.trim(); state.page = 1; renderTable(); }
});

/* ===== SORT DROPDOWNS ===== */
document.getElementById('sort-select').addEventListener('change', e => {
  const val = e.target.value;
  if (val === 'price_asc')  { state.sortKey = 'price'; state.sortDir = 'asc'; }
  if (val === 'price_desc') { state.sortKey = 'price'; state.sortDir = 'desc'; }
  if (val === 'pts_desc')   { state.sortKey = 'pts';   state.sortDir = 'desc'; }
  if (val === 'new')        { state.sortKey = 'id';    state.sortDir = 'desc'; }
  state.page = 1;
  renderTable();
});

document.getElementById('net-filter').addEventListener('change', e => {
  state.filterNet = e.target.value ? [e.target.value] : [];
  state.page = 1;
  renderTable();
  updateFilterBadge();
});

document.getElementById('type-filter').addEventListener('change', e => {
  state.filterType = e.target.value;
  state.page = 1;
  renderTable();
  updateFilterBadge();
});

/* ===== FLASH SALE SECTION ===== */
function renderFlashSims() {
  const container = document.getElementById('flash-sims-list');
  if (!container) return;
  const flashSims = SIM_DATA.filter(s => s.isFlashSale)
    .sort((a, b) => b.pts - a.pts)
    .slice(0, 10);
  container.innerHTML = flashSims.map(s => {
    const net = NETWORKS[s.net] || {};
    const pct = savePct(s.origPrice, s.price);
    const badgeCls = s.badge === 'VIP' ? 'badge-vip' : s.badge === 'HOT' ? 'badge-hot' : 'badge-sale';
    return `<div class="flash-sim-card" onclick="window.location='sim.html?id=${s.id}'">
      <span class="badge ${badgeCls}" style="position:absolute;top:6px;right:6px;font-size:9px">${s.badge || 'SALE'}</span>
      <div class="flash-sim-num ${s.type}">${s.num}</div>
      <div class="flash-sim-net" style="color:${net.color};font-size:11px;font-weight:700;margin:3px 0">${net.name}</div>
      <div class="flash-sim-price" style="font-size:14px;font-weight:900;color:var(--red)">${fmtPrice(s.price)}₫</div>
      <div class="flash-sim-orig" style="font-size:11px;color:var(--muted)"><s>${fmtPrice(s.origPrice)}₫</s> <span style="color:var(--green);font-weight:700">-${pct}%</span></div>
      <button class="btn-buy" style="width:100%;padding:6px;font-size:11px;margin-top:6px" onclick="openDetail(${s.id}, event)">🛒 Mua ngay</button>
    </div>`;
  }).join('');
}

/* ===== INIT ===== */
renderTable();
renderFlashSims();
