import React from 'react';
import { Icon } from '../components/Icon';
import { CHART_TITLES, PIPELINE_STAGES } from '../data/mockData';
import { formatIDR } from '../utils/format';

/**
 * Halaman Analitik CRM: menampilkan konversi tahap pipeline serta seluruh panel grafik.
 */
export function AnalyticsPage({ leads, onOpenChart, renderChart }) {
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
      <div className="funnelCards">
        {PIPELINE_STAGES.map((st) => {
          const items = leads.filter((l) => l.stage === st.id);
          const sum = items.reduce((acc, item) => acc + item.estimatedValue, 0);
          return (
            <div className="funnelStatCard" key={st.id}>
              <div className="funnelStatTop">
                <i style={{ background: st.accent }} />
                <span>{st.label}</span>
              </div>
              <strong>{items.length} prospek</strong>
              <small>{formatIDR(sum)}</small>
            </div>
          );
        })}
      </div>
      <div className="midgrid analysis">
        {[0, 1, 2].map((i) => renderCard(i, ['mic', 'chart', 'users'][i]))}
      </div>
      <div className="lowgrid">
        {[3, 4].map((i) => renderCard(i, i === 3 ? 'trend' : 'calendar'))}
      </div>
    </>
  );
}
