import React from 'react';

const TONES = ['#ffd08a', '#a8d4ff', '#c9f58a', '#ffb8a6', '#d3c6ff', '#9fe6d3'];

/** Avatar inisial pasien; warnanya tetap untuk nama yang sama. */
export function Initials({ name }) {
  const letters = name
    .split(' ')
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();
  const tone = [...name].reduce((sum, c) => sum + c.charCodeAt(0), 0) % TONES.length;
  return (
    <span className="initials" style={{ background: TONES[tone] }} title={name} aria-hidden="true">
      {letters}
    </span>
  );
}
