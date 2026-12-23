import { useEffect, useState } from 'react';
import { OFFICE_HOURS } from '../data/siteData';

export interface OfficeStatus {
  isOpen: boolean;
  label: 'Open now' | 'Closed';
  detail: string;
  currentDay: string;
  istTimeFormatted: string;
}

const DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const SHORT_TO_INDEX: Record<string, number> = {
  Sun: 0,
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6,
};

/**
 * Computes real-time office status in India time (Asia/Kolkata)
 * using the single OFFICE_HOURS config object.
 */
export function getOfficeStatus(now: Date = new Date()): OfficeStatus {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: OFFICE_HOURS.timeZone,
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(now);

  const getPart = (type: string) => parts.find((p) => p.type === type)?.value ?? '';
  const weekdayShort = getPart('weekday');
  const dayIndex = SHORT_TO_INDEX[weekdayShort] ?? 0;
  const hour = Number.parseInt(getPart('hour'), 10) || 0;
  const minute = Number.parseInt(getPart('minute'), 10) || 0;
  const minutesOfDay = hour * 60 + minute;

  const openMinutes = OFFICE_HOURS.openHour * 60 + OFFICE_HOURS.openMinute;
  const closeMinutes = OFFICE_HOURS.closeHour * 60 + OFFICE_HOURS.closeMinute;

  const istTimeFormatted = new Intl.DateTimeFormat('en-IN', {
    timeZone: OFFICE_HOURS.timeZone,
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  }).format(now);

  const isWorkday = OFFICE_HOURS.openDays.includes(dayIndex);
  const isOpen = isWorkday && minutesOfDay >= openMinutes && minutesOfDay < closeMinutes;

  let detail = '';
  if (isOpen) {
    detail = `Open now · Closes 7:00 PM ${OFFICE_HOURS.timeZoneLabel}`;
  } else if (isWorkday && minutesOfDay < openMinutes) {
    detail = `Closed · Opens today at 10:00 AM ${OFFICE_HOURS.timeZoneLabel}`;
  } else if (dayIndex >= 1 && dayIndex <= 5 && minutesOfDay >= closeMinutes) {
    detail = `Closed · Opens tomorrow at 10:00 AM ${OFFICE_HOURS.timeZoneLabel}`;
  } else {
    detail = `Closed · Opens Monday at 10:00 AM ${OFFICE_HOURS.timeZoneLabel}`;
  }

  return {
    isOpen,
    label: isOpen ? 'Open now' : 'Closed',
    detail,
    currentDay: DAY_NAMES[dayIndex],
    istTimeFormatted,
  };
}

export function useOfficeStatus(): OfficeStatus {
  const [status, setStatus] = useState<OfficeStatus>(() => getOfficeStatus());

  useEffect(() => {
    const sync = () => setStatus(getOfficeStatus());
    sync();
    const id = window.setInterval(sync, 30_000);
    return () => window.clearInterval(id);
  }, []);

  return status;
}
