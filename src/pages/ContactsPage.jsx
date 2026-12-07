import React, { useState } from 'react';
import { Icon } from '../components/Icon';
import { DataTable, StatusPill } from '../components/DataTable';
import { formatIDR } from '../utils/format';

/**
 * Halaman Direktori Pasien & Kontak CRM 360° dengan filter segmen & pencarian cepat.
 */
export function ContactsPage({ patients, product, onOpenPatient }) {
  const [segment, setSegment] = useState('Semua');
  const [searchTerm, setSearchTerm] = useState('');

  const filtered = patients.filter((p) => {
    const matchService = product === 'Semua layanan' || p.service === product;
    const matchSeg = segment === 'Semua' || p.segment === segment;
    const q = searchTerm.trim().toLowerCase();
    const matchQuery =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.phone.toLowerCase().includes(q) ||
      p.doctor.toLowerCase().includes(q);
    return matchService && matchSeg && matchQuery;
  });

  const toolbar = (
    <div className="crmActions">
      <div className="chipGroup" role="group" aria-label="Filter segmen pasien">
        {['Semua', 'Pasien Aktif', 'VIP', 'Prospek'].map((seg) => (
          <button
            key={seg}
            className={'filterChip ' + (segment === seg ? 'active' : '')}
            onClick={() => setSegment(seg)}
          >
            {seg}
          </button>
        ))}
      </div>
      <div className="inlineSearchWrap">
        <Icon name="search" size={14} />
        <input
          className="inlineSearch"
          placeholder="Filter nama, telepon, dokter..."
          aria-label="Filter daftar pasien"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
    </div>
  );

  return (
    <DataTable
      title="Direktori Pasien & Kontak 360°"
      subtitle="Klik nama pasien untuk membuka riwayat kunjungan, dokter pilihan, dan total nilai transaksi."
      toolbar={toolbar}
      headers={['Pasien', 'Kontak', 'Layanan', 'Segmen', 'Kunjungan', 'Total LTV']}
      rows={filtered.map((p) => [
        p.name,
        p.phone,
        p.service,
        <StatusPill key={p.id} text={p.segment} />,
        p.visitsCount + 'x · ' + p.lastVisit,
        formatIDR(p.lifetimeValue),
      ])}
      onRow={(i) => onOpenPatient(filtered[i])}
    />
  );
}
