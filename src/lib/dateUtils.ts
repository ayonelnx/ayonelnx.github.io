export interface MinskDateInfo {
  year: number;
  month: number; // 1-12
  day: number; // 1-31
  timeString: string; // HH:MM:SS
  shortTime: string; // HH:MM
}

export const BIRTH_DATE = {
  year: 2013,
  month: 1,
  day: 25,
} as const;

export function getMinskDateInfo(now: Date = new Date()): MinskDateInfo {
  try {
    const formatter = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Europe/Minsk',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    });

    const parts = formatter.formatToParts(now);
    const get = (type: string) => parts.find((p) => p.type === type)?.value ?? '00';

    const year = Number(get('year'));
    const month = Number(get('month'));
    const day = Number(get('day'));
    const rawHour = get('hour');
    const hour = rawHour === '24' ? '00' : rawHour;
    const minute = get('minute');
    const second = get('second');

    return {
      year,
      month,
      day,
      timeString: `${hour}:${minute}:${second}`,
      shortTime: `${hour}:${minute}`,
    };
  } catch {
    // Fallback to UTC+3 manual offset
    const utcMs = now.getTime() + now.getTimezoneOffset() * 60000;
    const minsk = new Date(utcMs + 3 * 3600000);
    const pad = (n: number) => String(n).padStart(2, '0');
    return {
      year: minsk.getFullYear(),
      month: minsk.getMonth() + 1,
      day: minsk.getDate(),
      timeString: `${pad(minsk.getHours())}:${pad(minsk.getMinutes())}:${pad(minsk.getSeconds())}`,
      shortTime: `${pad(minsk.getHours())}:${pad(minsk.getMinutes())}`,
    };
  }
}

export function calculateAge(info: MinskDateInfo = getMinskDateInfo()): number {
  let age = info.year - BIRTH_DATE.year;
  if (
    info.month < BIRTH_DATE.month ||
    (info.month === BIRTH_DATE.month && info.day < BIRTH_DATE.day)
  ) {
    age -= 1;
  }
  return age;
}

export function isNaturalBirthday(info: MinskDateInfo = getMinskDateInfo()): boolean {
  return info.month === BIRTH_DATE.month && info.day === BIRTH_DATE.day;
}
