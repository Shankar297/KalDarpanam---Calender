/**
 * Helpers for calendar date calculations and month layouts.
 */

export const MONTH_NAMES_EN = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

export const MONTH_NAMES_MR = [
  "जानेवारी", "फेब्रुवारी", "मार्च", "एप्रिल", "मे", "जून",
  "जुलै", "ऑगस्ट", "सप्टेंबर", "ऑक्टोबर", "नोव्हेंबर", "डिसेंबर"
];

export const MONTH_NAMES_HI = [
  "जनवरी", "फरवरी", "मार्च", "अप्रैल", "मई", "जून",
  "जुलाई", "अगस्त", "सितंबर", "अक्टूबर", "नवंबर", "दिसंबर"
];

export const WEEKDAYS_MR = ["र", "सो", "मं", "बु", "गु", "शु", "श"];
export const WEEKDAYS_HI = ["रवि", "सोम", "मंगल", "बुध", "गुरु", "शुक्र", "शनि"];
export const WEEKDAYS_EN = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export const getMonthName = (monthIndex, lang = "mr") => {
  if (lang === "mr") return MONTH_NAMES_MR[monthIndex] || "";
  if (lang === "hi") return MONTH_NAMES_HI[monthIndex] || "";
  return MONTH_NAMES_EN[monthIndex] || "";
};

export const getWeekdayHeaders = (lang = "mr") => {
  if (lang === "mr") return WEEKDAYS_MR;
  if (lang === "hi") return WEEKDAYS_HI;
  return WEEKDAYS_EN;
};

/**
 * Returns complete matrix of days for a given year and month (0..11).
 * Includes padding empty cells before the 1st day of the month.
 */
export const getMonthGridDays = (year, monthIndex) => {
  const firstDay = new Date(year, monthIndex, 1);
  const startingWeekday = firstDay.getDay(); // 0=Sunday, ..., 6=Saturday

  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();

  const cells = [];

  // Empty leading cells
  for (let i = 0; i < startingWeekday; i++) {
    cells.push({ isPadding: true, key: `pad-start-${i}` });
  }

  // Actual day cells
  for (let d = 1; d <= daysInMonth; d++) {
    const monthStr = String(monthIndex + 1).padStart(2, '0');
    const dayStr = String(d).padStart(2, '0');
    const dateStr = `${year}-${monthStr}-${dayStr}`;
    const dayOfWeek = new Date(year, monthIndex, d).getDay();

    cells.push({
      isPadding: false,
      dayNumber: d,
      dateStr,
      dayOfWeek,
      key: dateStr
    });
  }

  // Optional padding trailing cells to fill 35 or 42 grid boxes
  const totalCells = cells.length;
  const targetTotal = totalCells <= 35 ? 35 : 42;
  for (let i = totalCells; i < targetTotal; i++) {
    cells.push({ isPadding: true, key: `pad-end-${i}` });
  }

  return cells;
};
