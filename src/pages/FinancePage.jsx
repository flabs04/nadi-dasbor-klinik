import React, { useState } from 'react';
import { DataTable, StatusPill } from '../components/DataTable';
import { formatIDR } from '../utils/format';

/**
 * Halaman Keuangan CRM dengan ringkasan pemasukan terbayar vs tertunda serta tabel faktur.
 */
export function FinancePage({ invoices, product, onOpenInvoice }) {
  const [statusFilter, setStatusFilter] = useState('Semua');

  const serviceFiltered = invoices.filter(
    (inv) => product === 'Semua layanan' || inv.service === product
  );
  const visible = serviceFiltered.filter(
    (inv) => statusFilter === 'Semua' || inv.status === statusFilter
  );

  const paidTotal = serviceFiltered
    .filter((i) => i.status === 'Lunas')
    .reduce((s, i) => s + i.amount, 0);
  const pendingTotal = serviceFiltered
    .filter((i) => i.status === 'Menunggu')
    .reduce((s, i) => s + i.amount, 0);

  return (
    <div className="crmPage">
      <div className="financeSummary">
        <div className="financeBox">
          <span>Pendapatan Lunas</span>
          <strong>{formatIDR(paidTotal)}</strong>
        </div>
        <div className="financeBox">
          <span>Menunggu Pembayaran</span>
          <strong className="warnText">{formatIDR(pendingTotal)}</strong>
        </div>
        <div className="financeBox">
          <span>Total Faktur</span>
          <strong>{serviceFiltered.length} transaksi</strong>
        </div>
      </div>

      <DataTable
        title="Riwayat Pembayaran & Faktur"
        subtitle="Klik nomor faktur untuk melihat rincian transaksi atau menandai pembayaran lunas."
        toolbar={
          <div className="chipGroup" role="group" aria-label="Filter status pembayaran">
            {['Semua', 'Lunas', 'Menunggu'].map((st) => (
              <button
                key={st}
                className={'filterChip ' + (statusFilter === st ? 'active' : '')}
                onClick={() => setStatusFilter(st)}
              >
                {st}
              </button>
            ))}
          </div>
        }
        headers={['Faktur', 'Pasien', 'Layanan', 'Metode', 'Tanggal', 'Jumlah', 'Status']}
        rows={visible.map((inv) => [
          inv.id,
          inv.patient,
          inv.service,
          inv.method,
          inv.date,
          formatIDR(inv.amount),
          <StatusPill key={inv.id} text={inv.status} />,
        ])}
        onRow={(i) => onOpenInvoice(visible[i])}
      />
    </div>
  );
}
