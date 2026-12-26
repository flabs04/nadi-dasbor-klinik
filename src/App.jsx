import React, { useState, useEffect, useRef } from 'react';
import { Icon } from './components/Icon';
import { Spark, Heat, Leads, Donut, Reasons, lime } from './components/Charts';
import { Modal } from './components/Modal';
import { DashboardPage } from './pages/DashboardPage';
import { PipelinePage } from './pages/PipelinePage';
import { ContactsPage } from './pages/ContactsPage';
import { FollowUpPage } from './pages/FollowUpPage';
import { AppointmentsPage } from './pages/AppointmentsPage';
import { ServicesPage } from './pages/ServicesPage';
import { AnalyticsPage } from './pages/AnalyticsPage';
import { FinancePage } from './pages/FinancePage';
import { TeamPage } from './pages/TeamPage';
import { SettingsPage } from './pages/SettingsPage';
import { useLocalStorage } from './hooks/useLocalStorage';
import {
  CHART_TITLES,
  INITIAL_APPOINTMENTS,
  INITIAL_FOLLOWUPS,
  INITIAL_INVOICES,
  INITIAL_LEADS,
  INITIAL_PATIENTS,
  NAV_ITEMS,
  PERIODS,
  PIPELINE_STAGES,
  SERVICES,
  TOP_AGENTS,
} from './data/mockData';
import { formatIDR } from './utils/format';

/**
 * Root shell aplikasi Nadi CRM.
 * Mengelola navigasi halaman, state terpersisten via useLocalStorage,
 * pencarian global, serta modal interaktif CRM.
 */
export function App() {
  const [page, setPage] = useState('Dasbor');
  const [sideOpen, setSideOpen] = useState(false);
  const [activePopover, setActivePopover] = useState('');
  const [modal, setModal] = useState(null);
  const [query, setQuery] = useState('');
  const [product, setProduct] = useState(SERVICES[0]);
  const [period, setPeriod] = useState(PERIODS[0]);
  const [flash, setFlash] = useState('');

  const [leads, setLeads, resetLeads] = useLocalStorage('leads', INITIAL_LEADS);
  const [patients, setPatients, resetPatients] = useLocalStorage('patients', INITIAL_PATIENTS);
  const [appointments, setAppointments, resetAppointments] = useLocalStorage('appointments', INITIAL_APPOINTMENTS);
  const [followUps, setFollowUps, resetFollowUps] = useLocalStorage('followups', INITIAL_FOLLOWUPS);
  const [invoices, setInvoices, resetInvoices] = useLocalStorage('invoices', INITIAL_INVOICES);
  const [settings, setSettings] = useLocalStorage('settings', {
    name: 'Alya Ramadhani',
    motion: true,
    notify: true,
  });
  const [unread, setUnread] = useLocalStorage('unread', true);
  const [replies, setReplies, resetReplies] = useLocalStorage('replies', []);

  const searchRef = useRef();

  const scale =
    [1, 0.86, 0.24][PERIODS.indexOf(period)] *
    [1, 0.53, 0.29, 0.18][SERVICES.indexOf(product)];

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setModal(null);
        setActivePopover('');
        setSideOpen(false);
      }
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        searchRef.current?.focus();
      }
    };
    const onOutside = (e) => {
      if (!e.target.closest('[data-pop]')) setActivePopover('');
    };
    const mq = window.matchMedia('(min-width: 1040px)');
    const onBp = (e) => {
      if (e.matches) setSideOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onOutside);
    mq.addEventListener('change', onBp);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onOutside);
      mq.removeEventListener('change', onBp);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = sideOpen || modal ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [sideOpen, modal]);

  useEffect(() => {
    if (!flash) return;
    const t = setTimeout(() => setFlash(''), 2400);
    return () => clearTimeout(t);
  }, [flash]);

  function goPage(nextPage) {
    setPage(nextPage);
    setSideOpen(false);
    setActivePopover('');
    setModal(null);
    setQuery('');
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function openDetail(title, rows) {
    setActivePopover('');
    setModal({ title, rows });
  }

  function openLeadModal(lead) {
    setActivePopover('');
    setModal({
      title: `${lead.name} · ${lead.id}`,
      leadId: lead.id,
      lead,
    });
  }

  function handleMoveStage(leadId, nextStage) {
    const stageLabel = PIPELINE_STAGES.find((s) => s.id === nextStage)?.label || nextStage;
    setLeads((prev) =>
      prev.map((l) =>
        l.id === leadId
          ? {
              ...l,
              stage: nextStage,
              lastContact: 'Baru saja',
              notes: [
                {
                  id: 'n-' + Date.now(),
                  author: settings.name,
                  time: 'Baru saja',
                  text: `Tahap pipeline dipindahkan ke "${stageLabel}".`,
                },
                ...(l.notes || []),
              ],
            }
          : l
      )
    );
    setFlash(`Prospek dipindahkan ke ${stageLabel}`);
  }

  function handleAddLeadNote(leadId, text) {
    setLeads((prev) =>
      prev.map((l) =>
        l.id === leadId
          ? {
              ...l,
              lastContact: 'Baru saja',
              notes: [
                { id: 'n-' + Date.now(), author: settings.name, time: 'Baru saja', text },
                ...(l.notes || []),
              ],
            }
          : l
      )
    );
    setFlash('Catatan follow-up ditambahkan');
  }

  function handleAddLead(payload) {
    const nextNum = 101 + leads.length;
    const newLead = {
      id: 'LD-' + nextNum,
      name: payload.name,
      phone: payload.phone,
      email: payload.email,
      service: payload.service,
      channel: payload.channel,
      stage: 'baru',
      priority: payload.priority,
      estimatedValue: payload.estimatedValue,
      agent: payload.agent,
      lastContact: 'Baru saja',
      notes: [
        {
          id: 'n-' + Date.now(),
          author: settings.name,
          time: 'Baru saja',
          text: payload.note || 'Prospek baru ditambahkan ke Pipeline CRM.',
        },
      ],
    };
    setLeads((prev) => [newLead, ...prev]);
    setModal(null);
    setFlash('Prospek baru ditambahkan ke Pipeline');
  }

  function handleAddAppointment(payload) {
    const newAppt = {
      id: 'APT-' + String(appointments.length + 1).padStart(2, '0'),
      ...payload,
      status: 'Menunggu',
    };
    setAppointments((prev) => [newAppt, ...prev]);
    setProduct(SERVICES[0]);
    setModal(null);
    setFlash('Janji temu baru tersimpan');
  }

  function handleConfirmAppointment(apptId) {
    setAppointments((prev) =>
      prev.map((a) => (a.id === apptId ? { ...a, status: 'Terkonfirmasi' } : a))
    );
    setModal(null);
    setFlash('Janji temu berhasil dikonfirmasi');
  }

  function handleToggleFollowUp(taskId) {
    setFollowUps((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, done: !t.done } : t))
    );
  }

  function handleAddFollowUp(payload) {
    const newTask = {
      id: 'FU-' + String(followUps.length + 1).padStart(2, '0'),
      ...payload,
      done: false,
    };
    setFollowUps((prev) => [newTask, ...prev]);
    setModal(null);
    setFlash('Tugas follow-up ditambahkan');
  }

  function handleMarkInvoicePaid(invoiceId) {
    setInvoices((prev) =>
      prev.map((inv) => (inv.id === invoiceId ? { ...inv, status: 'Lunas' } : inv))
    );
    setModal(null);
    setFlash(`Faktur ${invoiceId} ditandai lunas`);
  }

  function handleResetDemoData() {
    resetLeads();
    resetPatients();
    resetAppointments();
    resetFollowUps();
    resetInvoices();
    resetReplies();
    setUnread(true);
    setFlash('Data demo CRM dikembalikan ke kondisi awal');
  }

  function renderChart(i) {
    return [
      <Heat key="heat" scale={scale} detail={openDetail} />,
      <Leads key="leads" scale={scale} period={period} />,
      <div className="rank" key="rank">
        {TOP_AGENTS.map((ag, idx) => (
          <button
            key={ag.metric}
            onClick={() =>
              openDetail(ag.name, [
                ['Indikator', ag.metric],
                ['Capaian', Math.round(ag.score * (0.8 + 0.2 * scale)) + '%'],
                ['Periode', period],
              ])
            }
          >
            <span>
              {ag.metric}
              <small>
                {ag.name} {Math.round(ag.score * (0.8 + 0.2 * scale))}%
              </small>
            </span>
            <Spark i={idx} color={[lime, '#ffffff', '#3987e5'][idx]} />
          </button>
        ))}
      </div>,
      <Donut key="donut" scale={scale} detail={openDetail} />,
      <Reasons key="reasons" scale={scale} detail={openDetail} />,
    ][i];
  }

  function renderDropdown(id, value, list, onChange, icon) {
    return (
      <div data-pop="" className={'dropdown dropdown-' + id}>
        <button
          className={'pill ' + (id === 'period' ? 'limepill' : '')}
          aria-expanded={activePopover === id}
          onClick={() => setActivePopover(activePopover === id ? '' : id)}
        >
          {icon && (
            <span className="pillIcon">
              <Icon name={icon} size={14} />
            </span>
          )}
          <span className="pillLabel">{value}</span>
          <Icon name={id === 'period' ? 'down' : 'grid'} size={12} />
        </button>
        {activePopover === id && (
          <div className="popup">
            {list.map((x) => (
              <button
                key={x}
                className={value === x ? 'selected' : ''}
                onClick={() => {
                  onChange(x);
                  setActivePopover('');
                }}
              >
                <span>{x}</span>
                {value === x && <Icon name="check" size={14} />}
              </button>
            ))}
          </div>
        )}
      </div>
    );
  }

  const globalResults = [
    ...NAV_ITEMS.map((t) => ({ name: `${t.label} (Halaman)`, act: () => goPage(t.id) })),
    ...leads.map((l) => ({
      name: `${l.name} · ${l.id} (Prospek)`,
      act: () => openLeadModal(l),
    })),
    ...patients.map((p) => ({
      name: `${p.name} · ${p.segment} (Pasien)`,
      act: () => {
        setActivePopover('');
        setModal({ title: `Profil 360° · ${p.name}`, patient: p });
      },
    })),
    ...CHART_TITLES.map((t, i) => ({
      name: t,
      act: () => {
        setActivePopover('');
        setModal({ title: t, chart: i });
      },
    })),
  ]
    .filter((x) => x.name.toLowerCase().includes(query.trim().toLowerCase()))
    .slice(0, 7);

  const renderPage = () => {
    switch (page) {
      case 'Dasbor':
        return (
          <DashboardPage
            product={product}
            period={period}
            scale={scale}
            leads={leads}
            followUps={followUps}
            onDetail={openDetail}
            onOpenChart={(i) => setModal({ title: CHART_TITLES[i], chart: i })}
            renderChart={renderChart}
            onGoPage={goPage}
            onOpenLead={openLeadModal}
          />
        );
      case 'Pipeline':
        return (
          <PipelinePage
            leads={leads}
            product={product}
            onMoveStage={handleMoveStage}
            onOpenLead={openLeadModal}
            onOpenAddLead={() => setModal({ title: 'Tambah Prospek Baru', form: 'lead' })}
          />
        );
      case 'Pasien':
        return (
          <ContactsPage
            patients={patients}
            product={product}
            onOpenPatient={(p) =>
              setModal({ title: `Profil 360° · ${p.name}`, patient: p })
            }
          />
        );
      case 'Follow-up':
        return (
          <FollowUpPage
            followUps={followUps}
            onToggleFollowUp={handleToggleFollowUp}
            onOpenAddFollowUp={() => setModal({ title: 'Tambah Tugas Follow-up', form: 'followup' })}
          />
        );
      case 'Janji Temu':
        return (
          <AppointmentsPage
            appointments={appointments}
            product={product}
            onOpenAppointment={(a) =>
              setModal({
                title: a.name,
                rows: [
                  ['Layanan', a.service],
                  ['Dokter', a.doctor],
                  ['Metode', a.method],
                  ['Waktu', a.time + ' WIB'],
                  ['Status', a.status],
                ],
                appointment: a,
              })
            }
            onOpenAddAppointment={() => setModal({ title: 'Tambah Janji Temu', form: 'janji' })}
          />
        );
      case 'Layanan':
        return (
          <ServicesPage
            onSelectService={(svc) => {
              setProduct(svc);
              goPage('Pipeline');
            }}
          />
        );
      case 'Analitik':
        return (
          <AnalyticsPage
            leads={leads}
            onOpenChart={(i) => setModal({ title: CHART_TITLES[i], chart: i })}
            renderChart={renderChart}
          />
        );
      case 'Keuangan':
        return (
          <FinancePage
            invoices={invoices}
            product={product}
            onChangeProduct={setProduct}
            onMarkPaid={handleMarkInvoicePaid}
            onOpenInvoice={(inv) =>
              setModal({
                title: `Rincian Faktur ${inv.id}`,
                rows: [
                  ['Pasien', inv.patient],
                  ['Layanan', inv.service],
                  ['Metode', inv.method],
                  ['Tanggal', inv.date],
                  ['Jumlah', formatIDR(inv.amount)],
                  ['Status', inv.status],
                ],
                invoice: inv,
              })
            }
          />
        );
      case 'Tim':
        return (
          <TeamPage
            onOpenMember={(m) =>
              openDetail(m.name, [
                ['Peran', m.role],
                ['Bagian', m.division],
                ['Email', m.email],
                ['Ekstensi', m.ext],
                ['Beban Aktif', m.activeDeals + ' aktif'],
              ])
            }
          />
        );
      case 'Pengaturan':
        return (
          <SettingsPage
            settings={settings}
            onChangeSettings={setSettings}
            onResetDemoData={handleResetDemoData}
            onNotify={setFlash}
          />
        );
      default:
        return null;
    }
  };

  const renderNavBtn = (item) => (
    <button
      key={item.id}
      aria-label={item.label}
      aria-current={page === item.id ? 'page' : undefined}
      className={'navbtn ' + (item.id === page ? 'active' : '')}
      onClick={() => goPage(item.id)}
    >
      <Icon name={item.icon} size={17} />
      <span>{item.label}</span>
    </button>
  );

  const renderNavCircle = (item, extra = '') => (
    <button
      key={item.id}
      title={item.label}
      aria-label={item.label}
      aria-current={page === item.id ? 'page' : undefined}
      className={`circle ${page === item.id ? 'active' : ''} ${extra}`}
      onClick={() => goPage(item.id)}
    >
      <Icon name={item.icon} size={16} />
    </button>
  );

  const currentNav = NAV_ITEMS.find((n) => n.id === page);
  const currentLead = modal?.leadId ? leads.find((l) => l.id === modal.leadId) : null;
  const showServiceFilter = ['Dasbor', 'Pipeline', 'Pasien', 'Janji Temu', 'Analitik'].includes(page);
  const showPeriodFilter = ['Dasbor', 'Analitik'].includes(page);

  return (
    <div className={'shell ' + (!settings.motion ? 'still' : '')}>
      <header className="top">
        <button
          className="brand"
          aria-label="Beranda Nadi CRM"
          title="Nadi · Sistem CRM Klinik"
          onClick={() => goPage('Dasbor')}
        >
          <Icon name="bolt" size={26} />
          <span>Nadi</span>
        </button>

        <button
          className="mobilemenu circle"
          aria-label="Buka navigasi"
          aria-expanded={sideOpen}
          onClick={() => setSideOpen(!sideOpen)}
        >
          <Icon name="menu" size={18} />
        </button>

        <nav className="topnav" aria-label="Navigasi utama">
          <div className="navCapsule">
            <i>
              <Icon name={currentNav?.icon} size={17} />
            </i>
            {NAV_ITEMS.filter((n) => n.top === 'text').map((n) => (
              <button
                key={n.id}
                className={page === n.id ? 'active' : ''}
                aria-current={page === n.id ? 'page' : undefined}
                onClick={() => goPage(n.id)}
              >
                {n.short || n.label}
              </button>
            ))}
          </div>
          <div className="navIcons">{NAV_ITEMS.filter((n) => n.top === 'icon').map((n) => renderNavCircle(n))}</div>
        </nav>

        <div className="headTools">
          <button
            className="circle"
            title="Pesan tim"
            aria-label="Pesan tim"
            onClick={() => setModal({ title: 'Pesan Tim CRM', form: 'pesan' })}
          >
            <Icon name="message" size={16} />
          </button>
          <button
            className={'circle ' + (unread && settings.notify ? 'unread' : '')}
            title="Notifikasi"
            aria-label="Notifikasi"
            onClick={() => {
              setModal({ title: 'Notifikasi CRM', form: 'notif' });
              setUnread(false);
            }}
          >
            <Icon name="bell" size={16} />
          </button>
          {renderNavCircle(NAV_ITEMS.find((n) => n.id === 'Pengaturan'), 'settingsBtn')}
          <button
            className="avatar"
            aria-label="Profil pengguna"
            onClick={() =>
              openDetail('Profil Pengguna', [
                ['Nama', settings.name],
                ['Peran', 'Administrator CRM Klinik'],
                ['Workspace', 'Nadi Clinic CRM'],
              ])
            }
          >
            <svg viewBox="0 0 32 32" aria-hidden="true">
              <defs>
                <clipPath id="ava">
                  <circle cx="16" cy="16" r="15" />
                </clipPath>
              </defs>
              <g clipPath="url(#ava)">
                <path fill="#c8c8a6" d="M0 0h32v32H0z" />
                <path fill="#42443d" d="M0 35q1-13 12-15h8q10 1 14 15" />
                <path fill="#694b37" d="M7 21Q4 5 13 4q13-4 13 17l-5 4-11-1z" />
                <path fill="#deaf89" d="M13 17h7v8q-3 4-8-1z" />
                <path fill="#edc4a3" d="M10 11q5-1 8-5 1 5 5 5 0 10-6 11-7-1-7-11z" />
                <path fill="#faf0d5" d="m10 23 6 6 6-6-2 10h-8z" />
              </g>
            </svg>
          </button>
        </div>
      </header>

      {sideOpen && (
        <button aria-label="Tutup navigasi" className="navshade" onClick={() => setSideOpen(false)} />
      )}

      <nav className={'rail ' + (sideOpen ? 'shown' : '')} aria-label="Navigasi seluler">
        <div className="railHead">
          <span className="railBrand">
            <Icon name="bolt" size={20} />
            <span>Nadi CRM</span>
          </span>
          <button className="circle" aria-label="Tutup navigasi" onClick={() => setSideOpen(false)}>
            <Icon name="close" size={16} />
          </button>
        </div>
        <div className="railGroup">
          {NAV_ITEMS.filter((n) => n.group === 'main').map(renderNavBtn)}
        </div>
        <div className="railGroup railFoot">
          {NAV_ITEMS.filter((n) => n.group === 'foot').map(renderNavBtn)}
        </div>
      </nav>

      <main>
        <div className="titlebar">
          <div className="titleGroup">
            {page !== 'Dasbor' && (
              <button className="circle" aria-label="Kembali ke Dasbor" onClick={() => goPage('Dasbor')}>
                <Icon name="arrowLeft" size={17} />
              </button>
            )}
            <h1>{currentNav?.label || page}</h1>
          </div>
          <div className="titleTools">
            <div className="searchwrap" data-pop="">
              <Icon name="search" size={15} />
              <input
                ref={searchRef}
                value={query}
                placeholder="Cari pasien, halaman (Ctrl+K)"
                aria-label="Cari halaman, prospek, atau pasien"
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActivePopover('cari');
                }}
                onFocus={() => setActivePopover('cari')}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && globalResults[0]) {
                    globalResults[0].act();
                    setActivePopover('');
                  }
                }}
              />
              {activePopover === 'cari' && (
                <div className="popup searchresults">
                  {globalResults.map((x) => (
                    <button
                      key={x.name}
                      onClick={() => {
                        x.act();
                        setActivePopover('');
                      }}
                    >
                      {x.name}
                    </button>
                  ))}
                  {!globalResults.length && <small>Tidak ada hasil.</small>}
                </div>
              )}
            </div>
            {(showServiceFilter || showPeriodFilter) && (
              <div className="filters">
                {showServiceFilter && renderDropdown('layanan', product, SERVICES, setProduct, 'layers')}
                {showPeriodFilter && renderDropdown('period', period, PERIODS, setPeriod)}
              </div>
            )}
          </div>
        </div>
        <div key={page} className="page">
          {renderPage()}
        </div>
      </main>

      <Modal
        modal={modal}
        currentLead={currentLead}
        onClose={() => setModal(null)}
        onConfirmAppointment={handleConfirmAppointment}
        onAddAppointment={handleAddAppointment}
        onAddLead={handleAddLead}
        onUpdateLeadStage={handleMoveStage}
        onAddLeadNote={handleAddLeadNote}
        onAddFollowUp={handleAddFollowUp}
        onMarkInvoicePaid={handleMarkInvoicePaid}
        onGoPage={goPage}
        replies={replies}
        onSendReply={(text) => setReplies((prev) => [...prev, text])}
        product={product}
        period={period}
        renderChart={renderChart}
      />

      {flash && (
        <div className="toast" role="status">
          {flash}
        </div>
      )}
    </div>
  );
}
export default App;
