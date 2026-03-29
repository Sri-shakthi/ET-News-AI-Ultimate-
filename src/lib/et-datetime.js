const IST_TIME_ZONE = 'Asia/Kolkata';

const getPart = (parts, type) => parts.find((p) => p.type === type)?.value ?? '';

export function formatEtDateTime(date = new Date()) {
  const formatter = new Intl.DateTimeFormat('en-IN', {
    timeZone: IST_TIME_ZONE,
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });

  const parts = formatter.formatToParts(date);
  const day = getPart(parts, 'day');
  const month = getPart(parts, 'month');
  const year = getPart(parts, 'year');
  const hour = getPart(parts, 'hour');
  const minute = getPart(parts, 'minute');
  const dayPeriod = getPart(parts, 'dayPeriod').toUpperCase();

  return `${day} ${month}, ${year}, ${hour}:${minute} ${dayPeriod} IST`;
}

export function formatEtShortDate(date = new Date()) {
  return new Intl.DateTimeFormat('en-IN', {
    timeZone: IST_TIME_ZONE,
    weekday: 'short',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(date);
}

