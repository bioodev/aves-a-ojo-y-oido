/* ---------- utilidades ---------- */

function esc(s) {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function rich(text) {
  return esc(text).replace(/\*([^*\n]+)\*/g, '<em>$1</em>');
}

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function familyOf(b) {
  return FAMILY_FIX[b.family] || b.family || 'Sin familia';
}

function fmtKhz(n) {
  if (n == null) return '';
  const v = Number(n);
  return (Number.isInteger(v) ? String(v) : String(v).replace('.', ','));
}

function statusText(code) {
  return STATUS[code] || '';
}

function statusClass(code) {
  if (code === 'EN' || code === 'CR') return 'badge badge-danger';
  if (code === 'NT' || code === 'VU') return 'badge badge-warn';
  return 'badge';
}

function freqText(b) {
  if (b.frequency_min == null || b.frequency_max == null) return '';
  return fmtKhz(b.frequency_min) + ' a ' + fmtKhz(b.frequency_max) + ' kHz';
}

function imgAlt(b) {
  return 'Foto de ' + b.common_name + ' (' + b.scientific_name + ')';
}

function creditText(b) {
  const img = b.image || {};
  const parts = ['Foto: ' + (img.author || 'autor desconocido')];
  if (img.license) parts.push(img.license);
  if (img.platform) parts.push(img.platform);
  return parts.join(' · ');
}

function photoCreditHTML(b) {
  const img = b.image || {};
  const author = esc(img.author || 'autor desconocido');
  const authorHtml = img.source_page
    ? '<a href="' + esc(img.source_page) + '" target="_blank" rel="noopener">' + author + '</a>'
    : author;
  let lic = esc(img.license || '');
  if (lic && img.license_url) lic = '<a href="' + esc(img.license_url) + '" target="_blank" rel="noopener">' + lic + '</a>';
  const srcName = esc(img.source_name || img.platform || '');
  const srcHtml = srcName
    ? (img.source_page ? '<a href="' + esc(img.source_page) + '" target="_blank" rel="noopener">' + srcName + '</a>' : srcName)
    : '';
  return 'Foto: ' + authorHtml + (lic ? ' · ' + lic : '') + (srcHtml ? ' · ' + srcHtml : '');
}

function currentCreditFor(b, idx) {
  const img = b.image || {};
  return 'Foto ' + (idx + 1) + ': ' + (img.author || 'autor desconocido') + ' · ' + (img.license || 'sin licencia') + ' · ' + (img.source_name || img.platform || '');
}

function loadMastery() {
  try {
    const raw = JSON.parse(localStorage.getItem('cac:mastery') || '{}');
    for (const g of GAME_KEYS) {
      if (raw && raw[g] && typeof raw[g] === 'object') mastery[g] = raw[g];
    }
  } catch (e) {
    mastery = { ojo: {}, oido: {}, pistas: {} };
  }
}

function saveMastery() {
  try {
    localStorage.setItem('cac:mastery', JSON.stringify(mastery));
  } catch (e) {
    /* sin persistencia: la app sigue funcionando */
  }
}

function gameCount(g) {
  return Object.keys(mastery[g] || {}).filter((slug) => (mastery[g][slug] || 0) > 0).length;
}

function totalMastery(slug) {
  return GAME_KEYS.reduce((n, g) => n + ((mastery[g][slug] || 0) > 0 ? 1 : 0), 0);
}

function anyMastery(slug) {
  return totalMastery(slug) > 0;
}

function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem('cac:theme', theme);
  } catch (e) {
    /* nada */
  }
}

