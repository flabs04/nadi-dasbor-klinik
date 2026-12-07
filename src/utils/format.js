/**
 * Format angka ke format ribuan lokal Indonesia (contoh: 4556 -> "4.556").
 * @param {number} n
 * @returns {string}
 */
export const formatNumber = (n) => new Intl.NumberFormat('id-ID').format(n);

/**
 * Format nominal rupiah (contoh: 450000 -> "Rp450.000").
 * @param {number} amount
 * @returns {string}
 */
export const formatIDR = (amount) => 'Rp' + formatNumber(Math.round(amount));

/**
 * Format nilai persentase lokal Indonesia (contoh: 28.56 -> "28,56%").
 * @param {number} value
 * @returns {string}
 */
export const formatPercent = (value) =>
  value.toLocaleString('id-ID', { maximumFractionDigits: 2 }) + '%';
