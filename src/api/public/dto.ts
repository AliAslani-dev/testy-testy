import { toNumArray } from '@/utils';

export interface ProviderDTO {
  id: number;
  bucketName: string;
  address: string;
  logo: string;
  showcase: string;
  province: number;
  city: number;
  fullName: string;
  mobile: string;
  sellerFullName: string;
  sellerMobile: string;
  domain: string;
  description: string;
}

export interface FrameDTO {
  model: string;
  covers: string[];
  bucketName: string;
  carat: string;
  genderCategory: number | null;
  category: number | null;
}

export interface FrameGenderCategoryDTO {
  id: number;
  enName: string;
  faName: string;
}

export interface FrameCategoryDTO {
  id: number;
  enName: string;
  faName: string;
}

export type ServerSideFrameCaratDTO = Record<string, string | undefined>;
export interface FrameCaratDTO {
  amount: string;
  value: string;
}

export const getProvidersDTO = (response: any): ProviderDTO[] => {
  return response.map((shop: any) => ({
    id: shop.id,
    bucketName: shop.bucket_name ?? '',
    logo: shop.logo ?? '',
    province: shop.province ?? '',
    city: shop.city ?? '',
    address: shop.address ?? '',
    showcase: shop.showcase ?? '',
    domain: shop.domain ?? '',
    fullName: shop.full_name ?? '',
    mobile: shop.mobile ?? '',
    sellerFullName: shop.seller_full_name ?? '',
    sellerMobile: shop.seller_mobile ?? '',
    description: shop.description ?? '',
  }));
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
export const getProviderFramesDTO = (response: any): FrameDTO[] => {
  return response.map((frame: any) => {
    const { category, genderCategory } = splitCategories(frame.categories);

    return {
      bucketName: frame.bucket_name ?? '',
      model: frame.model ?? '',
      covers: frame.covers ?? [],
      carat: frame.carat ?? '',
      category,
      genderCategory,
    };
  });
};

export function getFrameCaratsDTO(response: ServerSideFrameCaratDTO): FrameCaratDTO[] {
  return Object.entries(response)
    .filter(([, v]) => v != null && String(v).trim() !== '')
    .map(([amount, value]) => ({ amount, value: String(value) }));
}

export const getFrameCategoriesDTO = (response: any): FrameCategoryDTO[] => {
  return response.map((category: any) => ({
    id: category.id,
    enName: category.en_name,
    faName: category.fa_name,
    fields: category.fields ?? null,
  }));
};

export const getFrameGenderCategoriesDTO = (response: any): FrameGenderCategoryDTO[] => {
  return response.map((category: any) => ({
    id: category.id,
    enName: category.en_name,
    faName: category.fa_name,
  }));
};

export interface StatisticsDTO {
  activeShops: number;
  activeWholesalers: number;
  productsCount: number;
  wageAverage: number;
}

export interface ProvinceDTO {
  id: number;
  name: string;
  slug: string;
  telPrefix: string;
}

export interface CityDTO {
  id: number;
  name: string;
  slug: string;
  telPrefix: string;
}

export interface RegionDTO {
  provinces: string[];
  cities: Record<string, string[]>;
}

export const getStatisticsDTO = (response: any): StatisticsDTO => {
  return {
    activeWholesalers: response.active_wholesalers,
    activeShops: response.active_shops,
    productsCount: response.products_count,
    wageAverage: response.wage_average,
  };
};

export const getProvincesDTO = (response: any): ProvinceDTO[] => {
  return response.map((item: any, inx: number) => ({
    id: inx + 1,
    name: item.province,
    slug: item.province,
    telPrefix: '',
  }));
};

export const getCitiesDTO = (response: any, province_name: string): CityDTO[] => {
  let cities: string[] = [];
  response.forEach((item: any) => {
    if (item.province) {
      if (item.province === province_name) {
        cities = item.cities;
      }
    }
  });
  return cities.map((city: any, inx: number) => ({
    id: inx + 1,
    name: city,
    slug: city,
    telPrefix: '',
  }));
};

export const getRegionDTO = (response: any): RegionDTO => {
  const provinces: string[] = [];
  const cities: Record<string, string[]> = {};

  response.forEach((item: any) => {
    if (item.province) {
      provinces.push(item.province);
      cities[item.province] = item.cities || [];
    }
  });

  return { provinces, cities };
};
