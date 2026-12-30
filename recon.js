'use strict';
// Strict CSV reader. Quoted fields can include commas, quotes and line breaks.
function parse(text) {
  const rows = [];
  let row = [], field = '', quoted = false, closed = false;
  text = text.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n') + '\n';
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c !== '"') field += c;
      else if (text[i+1] === '"') { field += '"'; i++; }
      else { quoted = false; closed = true; }
    } else if (c === ',' || c === '\n') {
      row.push(field.trim());
      field = '';
      closed = false;
      if (c === '\n') {
        if (row.length > 1 || row[0]) rows.push(row);
        row = [];
      }
    } else if (closed) throw Error('Unexpected text after closing quote.');
    else if (c === '"') {
      if (field) throw Error('Unexpected quote.');
      quoted = true;
    } else field += c;
  }
  if (quoted) throw Error('Unclosed quote.');
  const header = (rows.shift() || []).map(x => x.toLowerCase());
  const ref = header.indexOf('reference'), amt = header.indexOf('amount');
  if (ref < 0 || amt < 0 || new Set(header).size !== header.length)
    throw Error('Use unique headers including Reference and Amount.');
  if (!rows.length) throw Error('No records found.');
  return rows.map((r,i) => {
    const value = r[amt] || '';
    if (r.length !== header.length || !r[ref] || !/^[+-]?\d+(\.\d{1,2})?$/.test(value))
      throw Error('Check data record ' + (i+1) + ' for missing fields or invalid amount.');
    const [units, fraction = ''] = value.replace(/^[+-]/,'').split('.');
    const cents = BigInt(units + fraction.padEnd(2,'0'));
    return [r[ref], value.startsWith('-') ? -cents : cents];
  });
}

function reconcile(a,b) {
  const groups = new Map();
  for (const [side, rows] of [a,b].entries()) {
    for (const [key, amount] of rows) {
      if (!groups.has(key)) groups.set(key, [[0,0n],[0,0n]]);
      const item = groups.get(key)[side];
      item[0]++;
      item[1] += amount;
    }
  }
  return Array.from(groups, ([key, [[na,x],[nb,y]]]) => {
    const status = na > 1 || nb > 1 ? 'Repeated' : !na ? 'Only B' :
      !nb ? 'Only A' : x === y ? 'Matched' : 'Difference';
    return [key,status,na,nb,na ? money(x) : '',nb ? money(y) : '',money(x-y)];
  });
}

function money(n) {
  const s = (n < 0n ? -n : n).toString().padStart(3,'0');
  return (n < 0n ? '-' : '') + s.slice(0,-2) + '.' + s.slice(-2);
}

const columns = ['Reference','Status','Rows A','Rows B','Amount A','Amount B','A minus B'];
function csv(rows) {
  return [columns.join(','), ...rows.map(([ref,...rest]) => {
    const safe = /^[=+@-]/.test(ref) ? "'" + ref : ref;
    return ['"' + safe.replace(/"/g,'""') + '"',...rest].join(',');
  })].join('\r\n');
}
if (typeof module !== 'undefined') module.exports = {parse,reconcile,money,csv};
