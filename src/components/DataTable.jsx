import React from 'react';

/**
 * Tabel data responsif yang otomatis berubah menjadi kartu bertumpuk di layar mobile.
 */
export function DataTable({ title, subtitle, headers, rows, onRow, action, toolbar, emptyText = 'Belum ada data.' }) {
  return (
    <article className="tablePanel">
      <div className="sectionHead">
        <div>
          <h2>{title}</h2>
          {subtitle && <p className="sectionSub">{subtitle}</p>}
        </div>
        {action}
      </div>
      {toolbar && <div className="tableToolbar">{toolbar}</div>}
      <div className="scrollTable">
        <table>
          <thead>
            <tr>
              {headers.map((x) => (
                <th key={x}>{x}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i}>
                {r.map((v, k) => (
                  <td key={k} data-label={headers[k]}>
                    {k === 0 && onRow ? (
                      <button className="rowlink" onClick={() => onRow(i)}>
                        {v}
                      </button>
                    ) : (
                      v
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        {!rows.length && <p className="emptyState">{emptyText}</p>}
      </div>
    </article>
  );
}

/**
 * Badge status umum untuk tabel & kartu CRM.
 */
export function StatusPill({ text }) {
  const lower = text.toLowerCase();
  const variant =
    lower.includes('menunggu') || lower.includes('sedang')
      ? 'pending'
      : lower.includes('vip') || lower.includes('tinggi')
      ? 'highlight'
      : '';
  return <span className={'status ' + variant}>{text}</span>;
}
