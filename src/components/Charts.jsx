import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { CHANNELS, CHANNEL_COLORS, CHANNEL_SHARES } from '../data/mockData';
import { formatNumber } from '../utils/format';

export const lime = '#dbfc80';
export const violet = '#9b83fc';
export const days = ['Sab', 'Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum'];

export function Spark({ i = 0, color = lime }) {
  const d = [
    'M2 39C15 39 16 39 22 29S35 17 41 22 53 28 59 19 70 18 76 13 83 3 94 3',
    'M2 39C16 40 15 37 23 28S36 18 42 23 52 27 59 19 70 20 78 12 87 3 94 3',
    'M2 39C16 40 17 36 23 27S35 18 43 24 56 26 61 19 73 19 80 11 86 4 94 3',
  ][i % 3];
  const id = React.useId().replace(/:/g, '');
  return (
    <svg className="spark" viewBox="0 0 96 47" aria-hidden="true">
      <defs>
        <linearGradient id={id} x2="0" y2="1">
          <stop stopColor={color} stopOpacity=".18" />
          <stop offset="1" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={d + 'L94 47H2Z'} fill={'url(#' + id + ')'} />
      <path className="draw" d={d} stroke={color} fill="none" strokeWidth="1.5" />
    </svg>
  );
}

export function Mini({ index }) {
  if (index === 2) {
    return (
      <svg className="mini" viewBox="0 0 100 73" aria-hidden="true">
        <rect x="64" y="7" width="20" height="62" rx="6" fill="#d5fa80" opacity=".14" />
        <path d="M2 58 20 51 46 59 76 36 99 33" stroke={lime} fill="none" strokeWidth="2" />
        {[
          [20, 51],
          [46, 59],
          [76, 36],
        ].map(([x, y]) => (
          <circle key={x} cx={x} cy={y} r="3" fill={lime} stroke="#303031" />
        ))}
        <path d="M76 13V70" stroke={lime} strokeDasharray="3 3" opacity=".6" />
      </svg>
    );
  }
  const vals = [
    [18, 26, 38, 54, 39, 26, 18],
    [35, 59, 42, 80],
    [],
    [14, 23, 32, 42, 67, 45, 32, 22, 13],
  ][index];
  return (
    <div className={'mini sticks m' + index} aria-hidden="true">
      {vals.map((v, i) => (
        <i key={i} style={{ height: v + '%', animationDelay: i * 35 + 'ms' }} />
      ))}
    </div>
  );
}

const heat = [
  [1, 1, 2, 0, 2, 1, 0],
  [2, 2, 3, 1, 3, 1, 1],
  [2, 3, 3, 3, 2, 3, 2],
  [1, 2, 2, 2, 1, 2, 1],
  [0, 1, 0, 2, 0, 1, 0],
];

export function Heat({ scale, detail }) {
  return (
    <>
      <div className="heatlegend">
        {['300', '500', '700', '900'].map((a, i) => (
          <span key={a}>
            <i className={'c' + i} />≥{a}
          </span>
        ))}
      </div>
      <div className="heat">
        <div className="ylabels">
          {['7,4%', '2,1%', '6,1%', '8,1%', '1,8%'].map((x) => (
            <span key={x}>{x}</span>
          ))}
        </div>
        <div className="matrix">
          {heat.flatMap((row, r) =>
            row.map((v, c) => {
              const val = Math.round((300 + v * 200 + 17 * r + 5 * c) * scale);
              return (
                <button
                  key={r + ':' + c}
                  className={'c' + (scale === 1 ? v : (v + Math.round(scale * 4)) % 4)}
                  title={days[c] + ' · ' + formatNumber(val) + ' pesan'}
                  aria-label={days[c] + ', pukul ' + (8 + r * 2) + ', ' + val + ' pesan'}
                  onClick={() =>
                    detail('Pesan suara', [
                      ['Hari', days[c]],
                      ['Waktu', 8 + r * 2 + '.00 WIB'],
                      ['Jumlah pesan', formatNumber(val)],
                    ])
                  }
                />
              );
            })
          )}
        </div>
        <div className="xlabels">
          {days.map((d) => (
            <span key={d}>{d}</span>
          ))}
        </div>
      </div>
    </>
  );
}

export function Leads({ scale, period }) {
  const [hover, set] = useState(3);
  const vals = [8, 15, 10.5, 21, 12.5, 17];
  return (
    <div className="leadplot">
      <div className="axis">
        {[25, 20, 15, 10, 5, 0].map((v) => (
          <span key={v}>{v}%</span>
        ))}
      </div>
      <div className="bararea">
        {vals.map((n, i) => {
          const heightPct = Math.min(86, n * 3.6 * (0.8 + 0.2 * scale));
          const isShort = heightPct < 45;
          return (
            <div className="barcol" key={i}>
              <button
                aria-label={days[i] + ' ' + formatNumber(Math.round(n * 12.25 * scale)) + ' prospek'}
                onFocus={() => set(i)}
                onMouseEnter={() => set(i)}
                onClick={() => set(i)}
                className={'leadbar ' + (hover === i ? 'lit ' : '') + (isShort ? 'short' : '')}
                style={{ height: heightPct + '%' }}
              >
                <i />
                {hover === i && (
                  <>
                    <span className="boost">
                      <ArrowUpRight size={10} strokeWidth={2.2} aria-hidden="true" />
                      {Math.round(60 * scale)}%
                    </span>
                    <span className="valuebubble">
                      <small>{period}</small>
                      <b>{formatNumber(Math.round(n * 12.25 * scale))}</b>
                    </span>
                  </>
                )}
              </button>
              <small>{days[i]}</small>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function seg(start, end) {
  const p = (r, a) => [100 + r * Math.cos((a * Math.PI) / 180), 100 + r * Math.sin((a * Math.PI) / 180)].join(' ');
  return 'M' + p(94, start) + 'A94 94 0 0 1 ' + p(94, end) + 'L' + p(56, end) + 'A56 56 0 0 0 ' + p(56, start) + 'Z';
}

export function Donut({ scale, detail }) {
  const [sel, set] = useState(null);
  let start = 22;
  return (
    <div className="donutarea">
      <div className="donut">
        <svg viewBox="0 0 200 200">
          {CHANNEL_SHARES.map((s, i) => {
            const a = start;
            start += s * 3.6;
            return (
              <path
                key={i}
                d={seg(a, start)}
                fill={CHANNEL_COLORS[i]}
                stroke="#333332"
                strokeWidth="4"
                strokeLinejoin="round"
                opacity={sel === null || sel === i ? 1 : 0.48}
                onMouseEnter={() => set(i)}
                onMouseLeave={() => set(null)}
                onClick={() =>
                  detail(CHANNELS[i], [
                    ['Prospek', formatNumber(Math.round((4556 * scale * s) / 100))],
                    ['Kontribusi', s + '%'],
                  ])
                }
              />
            );
          })}
        </svg>
        <span>{sel === null ? 'Prospek' : CHANNEL_SHARES[sel] + '%'}</span>
      </div>
      <div className="channel">
        <b>Total prospek</b>
        {CHANNELS.map((c, i) => (
          <button
            key={c}
            onFocus={() => set(i)}
            onBlur={() => set(null)}
            onMouseEnter={() => set(i)}
            onMouseLeave={() => set(null)}
            onClick={() =>
              detail(c, [
                ['Prospek', formatNumber(Math.round((4556 * scale * CHANNEL_SHARES[i]) / 100))],
                ['Kontribusi', CHANNEL_SHARES[i] + '%'],
              ])
            }
          >
            <i style={{ background: CHANNEL_COLORS[i] }} />
            <span>{c}</span>
            <strong>{CHANNEL_SHARES[i]}%</strong>
          </button>
        ))}
      </div>
    </div>
  );
}

export function Reasons({ scale, detail }) {
  const [active, setActive] = useState(null);
  const data = [
    [14, 70, 1],
    [61, 16],
    [38, 16],
    [15, 16],
    [25, 57, 1],
    [82, 16],
    [62, 16],
    [14, 56, 1],
  ];
  const reasons = [
    'Jadwal penuh',
    'Menunda',
    'Biaya',
    'Lokasi',
    'Belum siap',
    'Jadwal bentrok',
    'Lainnya',
    'Tanpa respons',
  ];
  return (
    <div className="reasonplot">
      <div className="axis">
        {['34,6%', '24,6%', '19,2%', '15,4%', '12,5%'].map((v) => (
          <span key={v}>{v}</span>
        ))}
      </div>
      <div className="reasonarea">
        {active !== null && (
          <div className="reasontip" role="status">
            <span>{reasons[active]}</span>
            <strong>{formatNumber(Math.round((data[active][1] + 5) * scale))}</strong>
          </div>
        )}
        {data.map(([y, h, solid], i) => (
          <button
            key={i}
            title={reasons[i]}
            aria-label={reasons[i]}
            onMouseEnter={() => setActive(i)}
            onMouseLeave={() => setActive(null)}
            onFocus={() => setActive(i)}
            onBlur={() => setActive(null)}
            onClick={() =>
              detail(reasons[i], [
                ['Calon pasien', formatNumber(Math.round((h + 5) * scale))],
                ['Kategori', 'Belum membuat janji'],
              ])
            }
            className={'reasonbar ' + (solid ? 'solid' : '') + (active === i ? ' lit' : '')}
            style={{ left: i * 12.5 + '%', bottom: y - 10 + '%', height: h * (0.9 + 0.1 * scale) + '%' }}
          />
        ))}
        <div className="reasonlabels">
          {days.slice(0, 6).map((d) => (
            <span key={d}>{d}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
