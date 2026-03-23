(() => {
  async function loadTopGenes() {
    const tableBody = document.querySelector('#topGenesTable tbody');
    if (!tableBody) return;

    try {
      const response = await fetch('results/Differential_Expression_Results_mapped_provisional.csv');
      if (!response.ok) throw new Error(`HTTP ${response.status}`);

      const text = await response.text();
      const rows = parseCsv(text);
      const sorted = rows
        .filter(r => r.padj !== '' && r.padj !== 'NA')
        .sort((a, b) => Number(a.padj) - Number(b.padj))
        .slice(0, 10);

      tableBody.innerHTML = '';

      sorted.forEach((r) => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
          <td>${escapeHtml(r.synthetic_id)}</td>
          <td>${escapeHtml(r.geneid)}</td>
          <td>${Number(r.log2FoldChange).toFixed(3)}</td>
          <td>${formatSci(r.padj)}</td>
          <td>${escapeHtml(r.Chr)}</td>
          <td>${escapeHtml(r.Start)}</td>
          <td>${escapeHtml(r.End)}</td>
        `;
        tableBody.appendChild(tr);
      });

      if (sorted.length === 0) {
        tableBody.innerHTML = '<tr><td colspan="7">No rows available.</td></tr>';
      }
    } catch (err) {
      tableBody.innerHTML = `<tr><td colspan="7">Could not load mapped results automatically. Open <a href="results/Differential_Expression_Results_mapped_provisional.csv">the CSV file</a> directly.</td></tr>`;
      console.error(err);
    }
  }

  function parseCsv(csvText) {
    const lines = csvText.trim().split(/\r?\n/);
    if (lines.length < 2) return [];

    const headers = splitCsvLine(lines[0]).map(stripQuotes);
    const rows = [];

    for (let i = 1; i < lines.length; i++) {
      const values = splitCsvLine(lines[i]).map(stripQuotes);
      const row = {};
      headers.forEach((h, idx) => {
        row[h] = values[idx] ?? '';
      });
      rows.push(row);
    }

    return rows;
  }

  function splitCsvLine(line) {
    const result = [];
    let current = '';
    let inQuotes = false;

    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (ch === '"') {
        inQuotes = !inQuotes;
        current += ch;
      } else if (ch === ',' && !inQuotes) {
        result.push(current);
        current = '';
      } else {
        current += ch;
      }
    }
    result.push(current);
    return result;
  }

  function stripQuotes(v) {
    return (v || '').replace(/^"|"$/g, '');
  }

  function formatSci(value) {
    const n = Number(value);
    if (!Number.isFinite(n)) return value;
    if (n >= 0.001) return n.toFixed(4);
    return n.toExponential(2);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  loadTopGenes();
})();
