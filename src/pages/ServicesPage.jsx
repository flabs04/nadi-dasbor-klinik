import React from 'react';
import { Icon } from '../components/Icon';
import { SERVICE_CATALOG } from '../data/mockData';
import { formatIDR, formatNumber } from '../utils/format';

/**
 * Halaman katalog layanan klinik dengan ringkasan prospek & konversi per unit.
 */
export function ServicesPage({ onSelectService }) {
  return (
    <div className="services">
      {SERVICE_CATALOG.map((svc) => (
        <button
          className="service"
          key={svc.name}
          onClick={() => onSelectService(svc.name)}
        >
          <div className="serviceTop">
            <span className="serviceIcon">
              <Icon name={svc.icon} size={17} />
            </span>
            <span className="serviceArrow" aria-hidden="true">
              <Icon name="arrowUpRight" size={15} />
            </span>
          </div>
          <h2>{svc.name}</h2>
          <p>{svc.description}</p>
          <strong>{formatNumber(svc.leadsCount)} prospek</strong>
          <small>
            Rata-rata transaksi {formatIDR(svc.avgTicket)} · Konversi {svc.conversionRate}
          </small>
        </button>
      ))}
    </div>
  );
}
