

// * Converts a Date object or a valid date string for show in date inputs

const toDateInput = (date) => {
  if (!date) return '';
  const d = new Date(date);
  if (isNaN(d.getTime())) return '';
  return d.toISOString().slice(0, 10); // YYYY-MM-DD
}

module.exports = toDateInput;

