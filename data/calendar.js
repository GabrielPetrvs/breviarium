// ============================================================
//  CALENDAR.JS — Auxiliares litúrgicos
//  Determina hora canônica atual e nome do dia litúrgico
// ============================================================

const DAYS_LA = [
  'Dominica', 'Feria Secunda', 'Feria Tertia', 'Feria Quarta',
  'Feria Quinta', 'Feria Sexta', 'Sabbatum'
];

const MONTHS_PT = [
  'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
  'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
];

// Horas canônicas por rito
const HOURS_1962 = [
  { id: 'matutinum',   label: 'Matutinum',   range: [0,  4]  },
  { id: 'laudes',      label: 'Laudes',      range: [4,  7]  },
  { id: 'prima',       label: 'Prima',       range: [7,  8]  },
  { id: 'tertia',      label: 'Tertia',      range: [8,  10] },
  { id: 'sexta',       label: 'Sexta',       range: [10, 13] },
  { id: 'nona',        label: 'Nona',        range: [13, 15] },
  { id: 'vesperae',    label: 'Vesperae',    range: [15, 18] },
  { id: 'completorium',label: 'Completorium',range: [18, 24] },
];

const HOURS_NOVUS = [
  { id: 'officium_lect', label: 'Officium Lectionis', range: [0,  5]  },
  { id: 'laudes',        label: 'Laudes',              range: [5,  8]  },
  { id: 'tertia',        label: 'Hora Tertia',         range: [8,  10] },
  { id: 'sexta',         label: 'Hora Sexta',          range: [10, 13] },
  { id: 'nona',          label: 'Hora Nona',           range: [13, 15] },
  { id: 'vesperae',      label: 'Vesperae',            range: [15, 19] },
  { id: 'completorium',  label: 'Completorium',        range: [19, 24] },
];

function getCurrentHourId(rite) {
  const h = new Date().getHours();
  const hours = rite === '1962' ? HOURS_1962 : HOURS_NOVUS;
  for (const hour of hours) {
    if (h >= hour.range[0] && h < hour.range[1]) return hour.id;
  }
  return hours[hours.length - 1].id;
}

function getHoursForRite(rite) {
  return rite === '1962' ? HOURS_1962 : HOURS_NOVUS;
}

function formatDateLabel(date) {
  const d = date.getDate();
  const m = MONTHS_PT[date.getMonth()];
  const y = date.getFullYear();
  const dow = DAYS_LA[date.getDay()];
  return { civil: `${d} ${m} ${y}`, liturgical: dow };
}
