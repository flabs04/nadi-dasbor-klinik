import React, { useState } from 'react';
import { Icon } from '../components/Icon';
import { StatusPill } from '../components/DataTable';

/**
 * Halaman Tugas & Follow-up CRM untuk mengelola aktivitas kontak pasien via WhatsApp, Telepon, SMS, dan Email.
 */
export function FollowUpPage({ followUps, onToggleFollowUp, onOpenAddFollowUp }) {
  const [filter, setFilter] = useState('Semua');

  const filtered = followUps.filter((t) => {
    if (filter === 'Menunggu') return !t.done;
    if (filter === 'Selesai') return t.done;
    return true;
  });

  const pendingCount = followUps.filter((t) => !t.done).length;

  return (
    <article className="tablePanel">
      <div className="sectionHead">
        <div>
          <h2>Antrean Tugas Follow-up</h2>
          <p className="sectionSub">{pendingCount} tugas aktif menunggu tindak lanjut tim layanan.</p>
        </div>
        <button className="primary" onClick={onOpenAddFollowUp}>
          <Icon name="plus" size={14} />
          Tambah tugas
        </button>
      </div>

      <div className="tableToolbar">
        <div className="chipGroup" role="group" aria-label="Filter status tugas">
          {['Semua', 'Menunggu', 'Selesai'].map((f) => (
            <button
              key={f}
              className={'filterChip ' + (filter === f ? 'active' : '')}
              onClick={() => setFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="taskList">
        {filtered.map((item) => (
          <div key={item.id} className={'taskRow ' + (item.done ? 'isDone' : '')}>
            <label className="taskCheckWrap">
              <input
                type="checkbox"
                checked={item.done}
                onChange={() => onToggleFollowUp(item.id)}
                aria-label={'Tandai selesai: ' + item.task}
              />
            </label>
            <div className="taskContent">
              <div className="taskTop">
                <strong>{item.leadName}</strong>
                <span className="channelTag">{item.channel}</span>
                <StatusPill text={item.priority} />
              </div>
              <p>{item.task}</p>
              <small>
                Tenggat: {item.due} · PIC: {item.assignee}
              </small>
            </div>
          </div>
        ))}
        {!filtered.length && <p className="emptyState">Tidak ada tugas pada filter ini.</p>}
      </div>
    </article>
  );
}
