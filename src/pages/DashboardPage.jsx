import React from 'react';
import { Icon } from '../components/Icon';
import { Mini } from '../components/Charts';
import { KPI_METRICS, CHART_TITLES, PIPELINE_STAGES } from '../data/mockData';
import { formatIDR, formatNumber, formatPercent } from '../utils/format';

/**
 * Halaman ringkasan eksekutif CRM: KPI cards, 5 grafik analitik, serta strip ringkas
 * Pipeline & Follow-up mendesak dengan tautan cepat ke modul CRM.
 */
export function DashboardPage({
  product,
  period,
  scale,
  leads,
  followUps,
  onDetail,
  onOpenChart,
  renderChart,
  onGoPage,
  onOpenLead,
}) {
  const openTasks = followUps.filter((t) => !t.done);
  const pipelineTotal = leads.reduce((sum, l) => sum + l.estimatedValue, 0);

  const renderCard = (i, icon) => (
    <article className={'panel panel' + i} key={i}>
      <header>
        {icon && (
          <span className="headIcon">
            <Icon name={icon} size={15} />
          </span>
        )}
        <h2>{CHART_TITLES[i]}</h2>
        <button
          className="more"
          title="Buka rincian"
          aria-label={'Rincian ' + CHART_TITLES[i]}
          onClick={() => onOpenChart(i)}
        >
          <Icon name="dots" size={14} />
        </button>
      </header>
      {renderChart(i)}
    </article>
  );

  return (
    <>
      <div className="metrics">
        {KPI_METRICS.map((m, i) => {
          const computed = m.isPercent
            ? formatPercent(m.base * (0.8 + 0.2 * scale))
            : formatNumber(Math.round(m.base * scale));

          return (
            <button
              className={'metric metric' + i}
              key={m.label}
              onClick={() =>
                onDetail(m.label, [
                  ['Layanan', product],
                  ['Periode', period],
                  ['Total', computed],
                  ['Pertumbuhan', m.growth + '%'],
                ])
              }
            >
              <span className="metricTop">
                <i>
                  <Icon name={m.icon} size={16} />
                </i>
                <span>{m.label}</span>
              </span>
              <span className="metricFoot">
                <strong>{computed}</strong>
                <small>
                  <Icon name="trend" size={12} />
                  <b>{m.growth}%</b> {period.toLowerCase()}
                </small>
              </span>
              <Mini index={i} />
            </button>
          );
        })}
      </div>

      <div className="crmStrip">
        <div className="stripCard">
          <div className="stripHead">
            <div>
              <h3>Ringkasan Pipeline Aktif</h3>
              <p>
                {leads.length} prospek aktif · Nilai potensi <strong>{formatIDR(pipelineTotal)}</strong>
              </p>
            </div>
            <button className="secondary" onClick={() => onGoPage('Pipeline')}>
              <Icon name="kanban" size={14} />
              <span>Buka Pipeline</span>
            </button>
          </div>
          <div className="funnelMini">
            {PIPELINE_STAGES.map((st) => {
              const count = leads.filter((l) => l.stage === st.id).length;
              return (
                <button
                  key={st.id}
                  className="funnelChip"
                  onClick={() => onGoPage('Pipeline')}
                >
                  <i style={{ background: st.accent }} />
                  <span>{st.label}</span>
                  <b>{count}</b>
                </button>
              );
            })}
          </div>
        </div>

        <div className="stripCard">
          <div className="stripHead">
            <div>
              <h3>Follow-up Prioritas</h3>
              <p>{openTasks.length} tugas menunggu tindakan tim CRM</p>
            </div>
            <button className="secondary" onClick={() => onGoPage('Follow-up')}>
              <Icon name="checkSquare" size={14} />
              <span>Semua Tugas</span>
            </button>
          </div>
          <div className="quickTasks">
            {leads.slice(0, 2).map((lead) => (
              <button
                key={lead.id}
                className="quickTaskRow"
                onClick={() => onOpenLead(lead)}
              >
                <span className="quickTaskName">{lead.name}</span>
                <span className="quickTaskMeta">{lead.service} · {lead.agent}</span>
                <Icon name="arrowRight" size={14} />
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="midgrid">
        {[0, 1, 2].map((i) => renderCard(i, ['mic', 'chart', 'users'][i]))}
      </div>
      <div className="lowgrid">
        {[3, 4].map((i) => renderCard(i, i === 3 ? 'trend' : 'calendar'))}
      </div>
    </>
  );
}
