import React from 'react';
import { DataTable, StatusPill } from '../components/DataTable';
import { TEAM_DIRECTORY } from '../data/mockData';

/**
 * Halaman Direktori Tim Layanan & Dokter Klinik.
 */
export function TeamPage({ onOpenMember }) {
  return (
    <DataTable
      title="Direktori Tim CRM & Dokter"
      subtitle="Agen layanan pasien dan tim medis yang terhubung ke alur pipeline serta jadwal."
      headers={['Nama', 'Peran', 'Bagian', 'Email', 'Beban Aktif']}
      rows={TEAM_DIRECTORY.map((m) => [
        m.name,
        m.role,
        <StatusPill key={m.ext} text={m.division} />,
        m.email,
        m.activeDeals + ' aktif',
      ])}
      onRow={(i) => onOpenMember(TEAM_DIRECTORY[i])}
    />
  );
}
