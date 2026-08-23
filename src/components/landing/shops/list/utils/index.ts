import { persianToEnglishNumber } from '@/utils';
import { ModifiedShopDTO } from '../types';

export const trim = (v?: string | null) => (v ?? '').trim();

export function isHttpUrl(v: string) {
  return /^https?:\/\//i.test(v);
}

export function toShopUrl(domain: string) {
  const p = trim(domain);
  if (!p) return '';
  if (isHttpUrl(p)) return p;
  return `/stores/${p}`;
}

export function normalizeSearchText(v: string) {
  return persianToEnglishNumber(trim(v)).toLowerCase();
}

export function convertRawToDto(rawList: any[]): ModifiedShopDTO[] {
  return (rawList ?? []).map((row: any) => ({
    bucketName: row.bucketName,
    address: row.address,
    logo: row.logo,
    province: row.province,
    city: row.city,
    showcase: row.showcase,
    domain: row.domain,
  }));
}