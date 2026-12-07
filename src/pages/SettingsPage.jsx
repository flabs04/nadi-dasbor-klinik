import React from 'react';
import { Icon } from '../components/Icon';

/**
 * Halaman Pengaturan CRM: profil admin, preferensi UI, dan reset data demo ke kondisi awal.
 */
export function SettingsPage({ settings, onChangeSettings, onResetDemoData, onNotify }) {
  return (
    <article className="tablePanel prefs">
      <h2>Preferensi Sistem CRM</h2>
      <p className="sectionSub">
        Semua perubahan data CRM (prospek, janji temu, follow-up, dan faktur) disimpan secara lokal di peramban.
      </p>

      <label>
        <span>Nama administrator</span>
        <input
          key={settings.name}
          defaultValue={settings.name}
          maxLength="38"
          onBlur={(e) => {
            const name = e.target.value.trim() || settings.name;
            if (name !== settings.name) {
              onChangeSettings({ ...settings, name });
              onNotify('Preferensi tersimpan');
            }
            e.target.value = name;
          }}
        />
      </label>

      {[
        ['motion', 'Animasi antarmuka'],
        ['notify', 'Indikator notifikasi belum dibaca'],
      ].map(([k, l]) => (
        <label className="switchrow" key={k}>
          <span>{l}</span>
          <input
            type="checkbox"
            checked={settings[k]}
            onChange={(e) => {
              onChangeSettings({ ...settings, [k]: e.target.checked });
              onNotify('Preferensi tersimpan');
            }}
          />
        </label>
      ))}

      <div className="resetBox">
        <div>
          <strong>Reset Data Demo</strong>
          <p>Kembalikan seluruh data Pipeline, Pasien, Follow-up, Janji Temu, dan Faktur ke kondisi awal.</p>
        </div>
        <button className="secondary dangerBtn" type="button" onClick={onResetDemoData}>
          <Icon name="reset" size={14} />
          <span>Reset Demo</span>
        </button>
      </div>
    </article>
  );
}
