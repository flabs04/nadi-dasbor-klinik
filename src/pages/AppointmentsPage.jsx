import React, { useState } from 'react';
import { Icon } from '../components/Icon';
import { DataTable, StatusPill } from '../components/DataTable';

/**
 * Halaman Jadwal Janji Temu pasien dengan filter status & aksi tambah/konfirmasi janji.
 */
export function AppointmentsPage({
  appointments,
  product,
  onOpenAppointment,
  onOpenAddAppointment,
}) {
  const [statusFilter, setStatusFilter] = useState('Semua');

  const filtered = appointments.filter((a) => {
    const matchService = product === 'Semua layanan' || a.service === product;
    const matchStatus = statusFilter === 'Semua' || a.status === statusFilter;
    return matchService && matchStatus;
  });

  return (
    <DataTable
      title="Daftar Janji Temu & Konsultasi"
      subtitle="Klik nama pasien untuk melihat detail atau mengonfirmasi jadwal yang masih menunggu."
      toolbar={
        <div className="chipGroup" role="group" aria-label="Filter status janji temu">
          {['Semua', 'Terkonfirmasi', 'Menunggu'].map((st) => (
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
      headers={['Pasien', 'Layanan', 'Dokter', 'Metode', 'Pukul (WIB)', 'Status']}
      rows={filtered.map((a) => [
        a.name,
        a.service,
        a.doctor,
        a.method,
        a.time,
        <StatusPill key={a.id} text={a.status} />,
      ])}
      onRow={(i) => onOpenAppointment(filtered[i])}
      action={
        <button className="primary" onClick={onOpenAddAppointment}>
          <Icon name="plus" size={14} />
          Tambah janji
        </button>
      }
    />
  );
}
