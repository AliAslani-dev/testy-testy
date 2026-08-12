const toNumArray = (v: unknown): number[] => {
  if (Array.isArray(v)) return v.map(Number).filter((n) => !Number.isNaN(n));
  if (typeof v === 'string' && v.trim() !== '') {
    try {
      const parsed = JSON.parse(v);
      if (Array.isArray(parsed)) return parsed.map(Number).filter((n) => !Number.isNaN(n));
    } catch {
      return v
        .split(',')
        .map((s) => Number(s.trim()))
        .filter((n) => !Number.isNaN(n));
    }
  }
  return [];
};

const toStringArray = (v: unknown): string[] => {
  if (Array.isArray(v)) return v.map(String);
  if (typeof v === 'string' && v.trim() !== '') {
    try {
      const parsed = JSON.parse(v);
      if (Array.isArray(parsed)) return parsed.map(String);
    } catch {
      return v
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
    }
  }
  return [];
};

const tPD = (str: string | number): string => {
  return String(str).replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[parseInt(d, 10)]);
};

const fWC = (amount: number): string => {
  return amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
};

const GENDER_IDS = new Set([48, 51, 54]);

function splitCategories(raw: any): { category: number | null; genderCategory: number | null } {
  const arr = toNumArray(raw);
  if (!Array.isArray(arr) || arr.length === 0) {
    return { category: null, genderCategory: null };
  }

  const genderCategory = arr.find((id) => GENDER_IDS.has(id)) ?? null;
  const category = arr.find((id) => !GENDER_IDS.has(id)) ?? null;

  return { category: category ?? null, genderCategory: genderCategory ?? null };
}

const persianToEnglishNumber = (input: string): string => {
  return input.replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 1776));
};

function roundTo5(num: number): number {
  return Math.round((num + Number.EPSILON) * 100000) / 100000;
}

function getRandomInt(min: number = 0, max: number = 50000): number {
  min = Math.ceil(min);
  max = Math.floor(max);
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function formatJalaliDate(dateStr: string): string {
  let normalized = dateStr.trim().replace(/\//g, '-');

  const parts = normalized.split('-');
  if (parts.length !== 3) {
    throw new Error('Invalid date format. Expected YYYY-M-D or YYYY/M/D');
  }

  const [year, month, day] = parts;
  const paddedMonth = month.padStart(2, '0');
  const paddedDay = day.padStart(2, '0');

  return `${year}-${paddedMonth}-${paddedDay}`;
}

export {
  toNumArray,
  toStringArray,
  tPD,
  fWC,
  GENDER_IDS,
  splitCategories,
  persianToEnglishNumber,
  roundTo5,
  getRandomInt,
  formatJalaliDate,
};
