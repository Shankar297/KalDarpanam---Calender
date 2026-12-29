/**
 * Utilities for numeral conversion between English and Devanagari scripts.
 */

const EN_TO_HI = {
  '0': '०', '1': '१', '2': '२', '3': '३', '4': '४',
  '5': '५', '6': '६', '7': '७', '8': '८', '9': '९'
};

export const toDevanagariDigits = (num) => {
  if (num === null || num === undefined) return '';
  const str = num.toString();
  return str.replace(/[0-9]/g, (match) => EN_TO_HI[match] || match);
};

export const formatNum = (num, useDevanagari = false) => {
  if (useDevanagari) {
    return toDevanagariDigits(num);
  }
  return num?.toString() || '';
};
