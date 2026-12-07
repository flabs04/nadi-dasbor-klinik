import React, { useEffect, useRef, useState } from 'react';
import { Icon } from './Icon';
import { CHANNELS, PIPELINE_STAGES, SERVICES } from '../data/mockData';
import { formatIDR } from '../utils/format';

/**
 * Modal aksesibel dengan focus trap untuk detail 360°, form tambah data CRM,
 * pratinjau grafik, notifikasi, dan pesan tim.
 */
export function Modal({
  modal,
  onClose,
  onConfirmAppointment,
  onAddAppointment,
  onAddLead,
  onUpdateLeadStage,
  onAddLeadNote,
  onAddFollowUp,
  onMarkInvoicePaid,
  onGoPage,
  replies,
  onSendReply,
  product,
  period,
  renderChart,
  currentLead,
}) {
  const dialogRef = useRef();
  const prevFocusRef = useRef();
  const [replyText, setReplyText] = useState('');
  const [noteText, setNoteText] = useState('');

  useEffect(() => {
    if (!modal) return;
    prevFocusRef.current = document.activeElement;
    dialogRef.current?.focus();

    const trap = (e) => {
      if (e.key !== 'Tab') return;
      const focusable = dialogRef.current?.querySelectorAll('button,input,select,textarea,[tabindex="0"]');
      if (!focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && (document.activeElement === first || document.activeElement === dialogRef.current)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', trap);
    return () => {
      document.removeEventListener('keydown', trap);
      prevFocusRef.current?.focus();
    };
  }, [!!modal]);

  if (!modal) return null;

  const activeLead = currentLead || modal.lead;

  return (
    <div
      className="overlay"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <section
        className={'dialog ' + (activeLead || modal.patient ? 'dialog-wide' : '')}
        role="dialog"
        aria-modal="true"
        aria-labelledby="dialogtitle"
        ref={dialogRef}
        tabIndex="-1"
      >
        <header>
          <h2 id="dialogtitle">{modal.title}</h2>
          <button className="circle" title="Tutup" aria-label="Tutup" onClick={onClose}>
            <Icon name="close" size={16} />
          </button>
        </header>

        {modal.rows && (
          <dl>
            {modal.rows.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        )}

        {modal.appointment && modal.appointment.status === 'Menunggu' && (
          <button
            className="primary modalAction"
            onClick={() => onConfirmAppointment(modal.appointment.id)}
          >
            Konfirmasi janji temu
          </button>
        )}

        {modal.invoice && modal.invoice.status === 'Menunggu' && (
          <button
            className="primary modalAction"
            onClick={() => onMarkInvoicePaid(modal.invoice.id)}
          >
            Tandai sebagai lunas
          </button>
        )}

        {activeLead && (
          <div className="crm360">
            <div className="crmMetaGrid">
              <div>
                <span>Layanan</span>
                <strong>{activeLead.service}</strong>
              </div>
              <div>
                <span>Estimasi Nilai</span>
                <strong>{formatIDR(activeLead.estimatedValue)}</strong>
              </div>
              <div>
                <span>Sumber</span>
                <strong>{activeLead.channel}</strong>
              </div>
              <div>
                <span>Agen PIC</span>
                <strong>{activeLead.agent}</strong>
              </div>
            </div>

            <div className="stageSwitch">
              <span>Tahap Pipeline</span>
              <div className="stageButtons">
                {PIPELINE_STAGES.map((st) => (
                  <button
                    key={st.id}
                    type="button"
                    className={'stageChip ' + (activeLead.stage === st.id ? 'active' : '')}
                    onClick={() => onUpdateLeadStage(activeLead.id, st.id)}
                  >
                    {st.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="activityTimeline">
              <h3>Riwayat Catatan & Follow-up</h3>
              <ul>
                {(activeLead.notes || []).map((n) => (
                  <li key={n.id}>
                    <div className="noteHead">
                      <b>{n.author}</b>
                      <small>{n.time}</small>
                    </div>
                    <p>{n.text}</p>
                  </li>
                ))}
              </ul>
            </div>

            <form
              className="reply"
              onSubmit={(e) => {
                e.preventDefault();
                if (!noteText.trim()) return;
                onAddLeadNote(activeLead.id, noteText.trim());
                setNoteText('');
              }}
            >
              <input
                aria-label="Catatan follow-up"
                placeholder="Tambah catatan follow-up pasien..."
                value={noteText}
                onChange={(e) => setNoteText(e.target.value)}
              />
              <button className="primary" disabled={!noteText.trim()}>
                Catat
              </button>
            </form>
          </div>
        )}

        {modal.patient && (
          <div className="crm360">
            <div className="crmMetaGrid">
              <div>
                <span>ID Pasien</span>
                <strong>{modal.patient.id}</strong>
              </div>
              <div>
                <span>Segmen</span>
                <strong>{modal.patient.segment}</strong>
              </div>
              <div>
                <span>Dokter Pilihan</span>
                <strong>{modal.patient.doctor}</strong>
              </div>
              <div>
                <span>Total Nilai (LTV)</span>
                <strong>{formatIDR(modal.patient.lifetimeValue)}</strong>
              </div>
            </div>
            <dl>
              <div>
                <dt>Telepon / WhatsApp</dt>
                <dd>{modal.patient.phone}</dd>
              </div>
              <div>
                <dt>Email</dt>
                <dd>{modal.patient.email}</dd>
              </div>
              <div>
                <dt>Kunjungan Terakhir</dt>
                <dd>{modal.patient.lastVisit} ({modal.patient.visitsCount}x)</dd>
              </div>
              <div>
                <dt>Catatan Medis / CRM</dt>
                <dd>{modal.patient.notes}</dd>
              </div>
            </dl>
            <button
              className="primary modalAction"
              onClick={() => onGoPage('Janji Temu')}
            >
              Lihat jadwal janji temu
            </button>
          </div>
        )}

        {modal.chart != null && (
          <div className={'detailchart detail' + modal.chart}>
            <p>
              {product} · {period}
            </p>
            {renderChart(modal.chart)}
          </div>
        )}

        {modal.form === 'notif' && (
          <div className="notice">
            <span className="serviceIcon">
              <Icon name="check" />
            </span>
            <div>
              <b>Ringkasan CRM harian siap</b>
              <p>3 prospek baru menunggu follow-up dan 2 janji temu membutuhkan konfirmasi.</p>
              <button className="primary" onClick={() => onGoPage('Pipeline')}>
                <span>Buka Pipeline CRM</span>
                <Icon name="arrowRight" size={14} />
              </button>
            </div>
          </div>
        )}

        {modal.form === 'pesan' && (
          <>
            <div className="conversation">
              <b>Kelsey · Tim layanan</b>
              <p>Rekap prospek dan janji hari ini sudah masuk ke Pipeline CRM. Silakan cek prioritas tinggi.</p>
              {replies.map((r, i) => (
                <p className="sent" key={i}>
                  {r}
                </p>
              ))}
            </div>
            <form
              className="reply"
              onSubmit={(e) => {
                e.preventDefault();
                if (replyText.trim()) {
                  onSendReply(replyText.trim());
                  setReplyText('');
                }
              }}
            >
              <input
                aria-label="Balasan"
                placeholder="Tulis balasan..."
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
              />
              <button className="primary" disabled={!replyText.trim()}>
                Kirim
              </button>
            </form>
          </>
        )}

        {modal.form === 'janji' && (
          <form
            className="apptform"
            onSubmit={(e) => {
              e.preventDefault();
              const d = new FormData(e.currentTarget);
              if (!d.get('nama').trim()) return;
              onAddAppointment({
                name: d.get('nama').trim(),
                service: d.get('layanan'),
                doctor: d.get('dokter'),
                time: d.get('jam').replace(':', '.'),
                method: d.get('metode'),
              });
            }}
          >
            <label>
              <span>Nama pasien</span>
              <input name="nama" required maxLength="60" placeholder="Contoh: Rina Kusuma" />
            </label>
            <label>
              <span>Layanan</span>
              <select name="layanan" defaultValue={product === SERVICES[0] ? SERVICES[1] : product}>
                {SERVICES.slice(1).map((p) => (
                  <option key={p}>{p}</option>
                ))}
              </select>
            </label>
            <label>
              <span>Dokter</span>
              <select name="dokter" defaultValue="dr. Intan">
                <option>dr. Intan</option>
                <option>drg. Arif</option>
                <option>dr. Nisa</option>
              </select>
            </label>
            <label>
              <span>Metode</span>
              <select name="metode" defaultValue="Tatap muka">
                <option>Tatap muka</option>
                <option>Video</option>
              </select>
            </label>
            <label>
              <span>Waktu (WIB)</span>
              <input name="jam" type="time" required defaultValue="10:30" />
            </label>
            <button className="primary">Simpan janji temu</button>
          </form>
        )}

        {modal.form === 'lead' && (
          <form
            className="apptform"
            onSubmit={(e) => {
              e.preventDefault();
              const d = new FormData(e.currentTarget);
              if (!d.get('nama').trim()) return;
              onAddLead({
                name: d.get('nama').trim(),
                phone: d.get('telepon').trim() || '0812-0000-0000',
                email: d.get('email').trim() || 'pasien@contoh.test',
                service: d.get('layanan'),
                channel: d.get('kanal'),
                priority: d.get('prioritas'),
                estimatedValue: Number(d.get('nilai')) || 350000,
                agent: d.get('agen'),
                note: d.get('catatan').trim(),
              });
            }}
          >
            <label>
              <span>Nama calon pasien</span>
              <input name="nama" required maxLength="60" placeholder="Contoh: Fajar Nugraha" />
            </label>
            <label>
              <span>No. WhatsApp / Telepon</span>
              <input name="telepon" maxLength="25" placeholder="0812-xxxx-xxxx" />
            </label>
            <label>
              <span>Email</span>
              <input name="email" type="email" maxLength="60" placeholder="nama@email.com" />
            </label>
            <label>
              <span>Layanan diminati</span>
              <select name="layanan" defaultValue={SERVICES[1]}>
                {SERVICES.slice(1).map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </label>
            <label>
              <span>Kanal sumber</span>
              <select name="kanal" defaultValue={CHANNELS[0]}>
                {CHANNELS.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </label>
            <label>
              <span>Prioritas & Agen PIC</span>
              <div className="twoCol">
                <select name="prioritas" defaultValue="Tinggi">
                  <option>Tinggi</option>
                  <option>Sedang</option>
                  <option>Normal</option>
                </select>
                <select name="agen" defaultValue="Kelsey">
                  <option>Kelsey</option>
                  <option>Marsha</option>
                </select>
              </div>
            </label>
            <label>
              <span>Estimasi nilai layanan (Rp)</span>
              <input name="nilai" type="number" min="50000" step="25000" defaultValue="450000" />
            </label>
            <label>
              <span>Catatan awal</span>
              <input name="catatan" maxLength="140" placeholder="Kebutuhan pasien..." />
            </label>
            <button className="primary">Tambah ke Pipeline</button>
          </form>
        )}

        {modal.form === 'followup' && (
          <form
            className="apptform"
            onSubmit={(e) => {
              e.preventDefault();
              const d = new FormData(e.currentTarget);
              if (!d.get('tugas').trim()) return;
              onAddFollowUp({
                leadName: d.get('pasien').trim() || 'Pasien Umum',
                channel: d.get('kanal'),
                task: d.get('tugas').trim(),
                due: d.get('tenggat').trim() || 'Hari ini, 16.00',
                priority: d.get('prioritas'),
                assignee: d.get('agen'),
              });
            }}
          >
            <label>
              <span>Nama pasien / prospek</span>
              <input name="pasien" required maxLength="60" placeholder="Contoh: Raka Wijaya" />
            </label>
            <label>
              <span>Deskripsi tugas follow-up</span>
              <input name="tugas" required maxLength="140" placeholder="Contoh: Konfirmasi jadwal pemeriksaan via WhatsApp" />
            </label>
            <label>
              <span>Kanal & Prioritas</span>
              <div className="twoCol">
                <select name="kanal" defaultValue="WhatsApp">
                  <option>WhatsApp</option>
                  <option>Telepon</option>
                  <option>SMS</option>
                  <option>Email</option>
                </select>
                <select name="prioritas" defaultValue="Tinggi">
                  <option>Tinggi</option>
                  <option>Sedang</option>
                  <option>Normal</option>
                </select>
              </div>
            </label>
            <label>
              <span>Tenggat & Agen PIC</span>
              <div className="twoCol">
                <input name="tenggat" defaultValue="Hari ini, 16.00" />
                <select name="agen" defaultValue="Kelsey">
                  <option>Kelsey</option>
                  <option>Marsha</option>
                </select>
              </div>
            </label>
            <button className="primary">Simpan tugas follow-up</button>
          </form>
        )}
      </section>
    </div>
  );
}
