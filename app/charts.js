// HomeLedger charts: small hand-drawn SVG charts, no library. Every chart
// is built from the numbers in data.js, so the pictures always match the
// tables beside them.

// Vertical bar chart. values: [{label, value, color?}]. Returns SVG text.
export function barChart(values, { width = 640, height = 260, format = (v) => '$' + Math.round(v).toLocaleString('en-US'), maxLabel = null } = {}) {
  const max = Math.max(...values.map((v) => v.value), 1);
  const padL = 58, padB = 28, padT = 14;
  const plotW = width - padL - 12;
  const plotH = height - padT - padB;
  const bw = Math.min(46, (plotW / values.length) * 0.6);
  const step = plotW / values.length;
  let s = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Bar chart">`;
  for (let i = 0; i <= 4; i++) {
    const y = padT + (plotH * i) / 4;
    const val = (max * (4 - i)) / 4;
    s += `<line x1="${padL}" y1="${y}" x2="${width - 12}" y2="${y}" stroke="#e3ddd0" stroke-width="1"/>`;
    s += `<text x="${padL - 8}" y="${y + 4}" text-anchor="end" font-size="11" fill="#6b6257">${format(val)}</text>`;
  }
  values.forEach((v, i) => {
    const h = (v.value / max) * plotH;
    const x = padL + step * i + (step - bw) / 2;
    const y = padT + plotH - h;
    const color = v.color || '#2e6b4f';
    s += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${bw.toFixed(1)}" height="${h.toFixed(1)}" rx="3" fill="${color}"><title>${v.label}: ${format(v.value)}</title></rect>`;
    s += `<text x="${(x + bw / 2).toFixed(1)}" y="${(padT + plotH + 18).toFixed(1)}" text-anchor="middle" font-size="12" fill="#22312a">${v.label}</text>`;
    s += `<text x="${(x + bw / 2).toFixed(1)}" y="${(y - 6).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="600" fill="#22312a">${format(v.value)}</text>`;
  });
  s += '</svg>';
  return s;
}

// Line chart with two series (income and spending). points: [{label, a, b}].
export function lineChart(points, { width = 640, height = 280 } = {}) {
  const max = Math.max(...points.flatMap((p) => [p.a, p.b]), 1);
  const padL = 58, padB = 30, padT = 16;
  const plotW = width - padL - 16;
  const plotH = height - padT - padB;
  const x = (i) => padL + (plotW * i) / (points.length - 1);
  const y = (v) => padT + plotH - (v / max) * plotH;
  const line = (key) => points.map((p, i) => `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)},${y(p[key]).toFixed(1)}`).join(' ');
  const fmt = (v) => '$' + Math.round(v).toLocaleString('en-US');
  let s = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Line chart of income and spending">`;
  for (let i = 0; i <= 4; i++) {
    const yy = padT + (plotH * i) / 4;
    const val = (max * (4 - i)) / 4;
    s += `<line x1="${padL}" y1="${yy}" x2="${width - 16}" y2="${yy}" stroke="#e3ddd0" stroke-width="1"/>`;
    s += `<text x="${padL - 8}" y="${yy + 4}" text-anchor="end" font-size="11" fill="#6b6257">${fmt(val)}</text>`;
  }
  s += `<path d="${line('a')}" fill="none" stroke="#2e6b4f" stroke-width="3" stroke-linejoin="round"/>`;
  s += `<path d="${line('b')}" fill="none" stroke="#c05a2e" stroke-width="3" stroke-linejoin="round"/>`;
  points.forEach((p, i) => {
    s += `<circle cx="${x(i).toFixed(1)}" cy="${y(p.a).toFixed(1)}" r="4" fill="#2e6b4f"><title>${p.label} income ${fmt(p.a)}</title></circle>`;
    s += `<circle cx="${x(i).toFixed(1)}" cy="${y(p.b).toFixed(1)}" r="4" fill="#c05a2e"><title>${p.label} spending ${fmt(p.b)}</title></circle>`;
    s += `<text x="${x(i).toFixed(1)}" y="${(padT + plotH + 20).toFixed(1)}" text-anchor="middle" font-size="12" fill="#22312a">${p.label}</text>`;
  });
  s += '</svg>';
  return s;
}

// Donut chart for a three-way split. parts: [{label, value, color}].
export function donutChart(parts, { size = 220 } = {}) {
  const total = parts.reduce((s, p) => s + p.value, 0) || 1;
  const r = 80, cx = size / 2, cy = size / 2;
  const circ = 2 * Math.PI * r;
  let offset = 0;
  let s = `<svg viewBox="0 0 ${size} ${size}" role="img" aria-label="Donut chart">`;
  for (const p of parts) {
    const frac = p.value / total;
    const len = frac * circ;
    s += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${p.color}" stroke-width="34" stroke-dasharray="${len.toFixed(1)} ${(circ - len).toFixed(1)}" stroke-dashoffset="${(-offset).toFixed(1)}" transform="rotate(-90 ${cx} ${cy})"><title>${p.label}: ${Math.round(frac * 1000) / 10}%</title></circle>`;
    offset += len;
  }
  s += `<text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="26" font-weight="700" fill="#22312a">$${Math.round(total).toLocaleString('en-US')}</text>`;
  s += `<text x="${cx}" y="${cy + 18}" text-anchor="middle" font-size="12" fill="#6b6257">November income</text>`;
  s += '</svg>';
  return s;
}

// Horizontal progress bar: value against a max, with a label row.
export function progressBar(value, max, { color = '#2e6b4f', overColor = '#c0392b' } = {}) {
  const pct = Math.min(100, Math.max(0, (value / max) * 100));
  const over = value > max;
  return `<div class="bar" role="img" aria-label="${Math.round(pct)} percent of budget used"><div class="bar-fill" style="width:${pct.toFixed(1)}%;background:${over ? overColor : color}"></div></div>`;
}
