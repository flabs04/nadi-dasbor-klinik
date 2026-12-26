import React, { useState } from 'react';
import { StatusPill } from '../components/DataTable';
import { Icon } from '../components/Icon';
import { Initials } from '../components/Initials';
import { SERVICES } from '../data/mockData';
import { formatNumber } from '../utils/format';

const ALL_METHODS = 'Semua metode';
const ALL_DATES = 'Semua tanggal';
const TABS = ['Semua', 'Lunas', 'Menunggu'];

const sumOf = (list) => list.reduce((s, i) => s + i.amount, 0);
const unique = (list) => [...new Set(list)];

function Money({ value }) {
  return (
    <strong className="finMoney">
      <small>Rp</small>
      {formatNumber(value)}
    </strong>
  );
}

function SelectField({ label, value, options, onChange, icon = 'down' }) {
  return (
    <div className="finField">
      <select aria-label={label} value={value} onChange={(e) => onChange(e.target.value)}>
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
      <Icon name={icon} size={15} />
    </div>
  );
}

function InvoiceDetail({ invoice, onOpenInvoice, onMarkPaid }) {
  return (
    <section className="invDetail" aria-label={'Rincian faktur ' + invoice.id}>
      <div className="invDetailTop">
        <div>
          <span className="finLabel">Rincian faktur</span>
          <div className="invNumber">
            {invoice.id} <StatusPill text={invoice.status} />
          </div>
        </div>
        <div>
          <span className="finLabel">Layanan</span>
          <div className="invService">{invoice.service}</div>
        </div>
        <div>
          <span className="finLabel">Pasien</span>
          <div className="invPerson">
            <Initials name={invoice.patient} />
            {invoice.patient}
          </div>
        </div>
      </div>

      <div className="invTiles">
        <div className="invTile">
          {invoice.method}
          <small>Metode</small>
        </div>
        <div className="invTile">
          {invoice.date}
          <small>Tanggal</small>
        </div>
        <div className="invTile">
          {invoice.status}
          <small>Status</small>
        </div>
        <button className="invTile" onClick={() => onOpenInvoice(invoice)}>
          <Icon name="arrowUpRight" size={18} />
          Buka rincian
        </button>
      </div>

      <div className="invFoot">
        <div>
          <span className="finLabel">Total</span>
          <Money value={invoice.amount} />
        </div>
        <div>
          <span className="finLabel">Sisa tagihan</span>
          <Money value={invoice.status === 'Lunas' ? 0 : invoice.amount} />
        </div>
        {invoice.status === 'Menunggu' ? (
          <button className="primary" onClick={() => onMarkPaid(invoice.id)}>
            Tandai lunas
          </button>
        ) : (
          <span className="invPaid">
            <Icon name="check" size={16} /> Sudah dibayar
          </span>
        )}
      </div>
    </section>
  );
}

/**
 * Halaman Keuangan: ringkasan tagihan, porsi lunas per tanggal, metode pembayaran,
 * serta daftar faktur dengan panel rincian.
 */
export function FinancePage({ invoices, product, onChangeProduct, onOpenInvoice, onMarkPaid }) {
  const [tab, setTab] = useState('Semua');
  const [method, setMethod] = useState(ALL_METHODS);
  const [date, setDate] = useState(ALL_DATES);
  const [search, setSearch] = useState('');
  const [selectedId, setSelectedId] = useState(null);

  const byService = invoices.filter((i) => product === SERVICES[0] || i.service === product);
  const q = search.trim().toLowerCase();
  const filtered = byService.filter(
    (i) =>
      (method === ALL_METHODS || i.method === method) &&
      (date === ALL_DATES || i.date === date) &&
      (!q || i.id.toLowerCase().includes(q) || i.patient.toLowerCase().includes(q))
  );
  const inTab = (t) => filtered.filter((i) => t === 'Semua' || i.status === t);
  const visible = inTab(tab);
  const selected = visible.find((i) => i.id === selectedId) || visible[0];

  const pending = byService.filter((i) => i.status === 'Menunggu');
  const paid = byService.filter((i) => i.status === 'Lunas');

  // Invoices are stored newest first, so reversing gives chronological order.
  const days = unique(byService.map((i) => i.date))
    .reverse()
    .map((d) => {
      const items = byService.filter((i) => i.date === d);
      const share = sumOf(items.filter((i) => i.status === 'Lunas')) / sumOf(items);
      return { date: d, items, share: Math.round(share * 100) };
    });

  const methods = unique(byService.map((i) => i.method))
    .map((name) => ({ name, total: sumOf(byService.filter((i) => i.method === name)) }))
    .sort((a, b) => b.total - a.total);
  const shownMethods = methods.slice(0, 3);
  const picked = methods.find((m) => m.name === method);
  if (picked && !shownMethods.includes(picked)) shownMethods[2] = picked;
  // Largest method sits in the middle.
  if (shownMethods.length === 3) shownMethods.unshift(shownMethods.splice(1, 1)[0]);
  const litMethod = picked || methods[0];

  const activeFilters = [
    product !== SERVICES[0],
    method !== ALL_METHODS,
    date !== ALL_DATES,
    !!q,
  ].filter(Boolean).length;

  function resetFilters() {
    onChangeProduct(SERVICES[0]);
    setMethod(ALL_METHODS);
    setDate(ALL_DATES);
    setSearch('');
  }

  function pickInvoice(inv) {
    setSelectedId(inv.id);
    // The side panel is hidden on small screens (see finance.css).
    if (window.matchMedia('(max-width: 760px)').matches) onOpenInvoice(inv);
  }

  return (
    <div className="crmPage">
      <div className="finTop">
        <section className="finCard" aria-label="Ringkasan tagihan">
          <div className="finStats">
            <div>
              <span className="finLabel">Menunggu pembayaran</span>
              <Money value={sumOf(pending)} />
            </div>
            <div>
              <span className="finLabel">Pendapatan lunas</span>
              <Money value={sumOf(paid)} />
            </div>
            <div>
              <span className="finLabel">Total faktur</span>
              <strong className="finMoney">
                {byService.length}
                <small className="unit">transaksi</small>
              </strong>
            </div>
          </div>
          <div className="finTimeline">
            {days.map((d) => (
              <div className="finDay" key={d.date} style={{ flex: d.items.length }}>
                <div className="finDayHead">
                  <span>{d.date.slice(0, 6)}</span>
                  <span>{d.share}% lunas</span>
                </div>
                <div className="finTrack" role="img" aria-label={`${d.date}: ${d.share}% lunas`}>
                  <i style={{ width: d.share + '%' }} />
                </div>
                <div className="avatarStack">
                  {d.items.map((i) => (
                    <Initials key={i.id} name={i.patient} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="finCard finMethods" aria-label="Metode pembayaran">
          <div>
            <span className="finLabel">
              {picked ? 'Transaksi ' + picked.name : 'Transaksi semua metode'}
            </span>
            <Money value={picked ? picked.total : sumOf(byService)} />
          </div>
          <div className="finMethodRow">
            {shownMethods.map((m) => (
              <button
                key={m.name}
                className={'finMethod ' + (m === litMethod ? 'lit' : '')}
                aria-pressed={method === m.name}
                onClick={() => setMethod(method === m.name ? ALL_METHODS : m.name)}
              >
                <b>{formatNumber(m.total)}</b>
                <span>{m.name}</span>
              </button>
            ))}
            <button className="whiteBtn" onClick={() => setTab('Menunggu')}>
              Lihat tertunda
            </button>
          </div>
        </section>
      </div>

      <div className="finFilters" role="group" aria-label="Filter faktur">
        <div className="finFilterTitle">
          Filter aktif <b>{activeFilters}</b>
          {activeFilters > 0 && <button onClick={resetFilters}>Hapus</button>}
        </div>
        <SelectField label="Layanan" value={product} options={SERVICES} onChange={onChangeProduct} />
        <SelectField
          label="Metode pembayaran"
          value={method}
          options={[ALL_METHODS, ...unique(invoices.map((i) => i.method))]}
          onChange={setMethod}
        />
        <SelectField
          label="Tanggal faktur"
          icon="calendar"
          value={date}
          options={[ALL_DATES, ...unique(invoices.map((i) => i.date))]}
          onChange={setDate}
        />
        <div className="finField">
          <input
            aria-label="Cari nomor faktur atau pasien"
            placeholder="No. faktur / pasien"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <Icon name="search" size={15} />
        </div>
      </div>

      <section className="sheet">
        <div className="sheetTabs" role="group" aria-label="Filter status pembayaran">
          {TABS.map((t) => (
            <button
              key={t}
              className={tab === t ? 'active' : ''}
              aria-pressed={tab === t}
              onClick={() => setTab(t)}
            >
              {t} <b>{inTab(t).length}</b>
            </button>
          ))}
        </div>
        <div className="sheetHead">
          <h2>{tab === 'Semua' ? 'Semua faktur' : 'Faktur ' + tab.toLowerCase()}</h2>
        </div>

        {selected ? (
          <div className="sheetBody">
            <ul className="invList">
              {visible.map((inv) => (
                <li key={inv.id}>
                  <button
                    className={'invRow ' + (inv === selected ? 'selected' : '')}
                    aria-current={inv === selected ? 'true' : undefined}
                    onClick={() => pickInvoice(inv)}
                  >
                    <Initials name={inv.patient} />
                    <span className="invWho">
                      <strong>{inv.id}</strong>
                      <small>{inv.date}</small>
                    </span>
                    <StatusPill text={inv.status} />
                    <span className="invAmount">Rp{formatNumber(inv.amount)}</span>
                  </button>
                </li>
              ))}
            </ul>
            <InvoiceDetail invoice={selected} onOpenInvoice={onOpenInvoice} onMarkPaid={onMarkPaid} />
          </div>
        ) : (
          <p className="sheetEmpty">Tidak ada faktur yang cocok. Ubah atau hapus filter di atas.</p>
        )}
      </section>
    </div>
  );
}
