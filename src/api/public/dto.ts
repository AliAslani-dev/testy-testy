import { toNumArray, toStringArray } from '@/utils';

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
  bucketId?: number | null;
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
  fields?: any;
}

export type ServerSideFrameCaratDTO = Record<string, string | undefined>;

export interface FrameCaratDTO {
  amount: string;
  value: string;
}

export const getProvidersDTO = (response: any): ProviderDTO[] => {
  if (!Array.isArray(response)) return [];

  return response.map((shop: any) => ({
    id: Number(shop.id ?? 0),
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

function splitCategories(raw: any): {
  category: number | null;
  genderCategory: number | null;
} {
  const arr = toNumArray(raw);

  if (!Array.isArray(arr) || arr.length === 0) {
    return {
      category: null,
      genderCategory: null,
    };
  }

  const genderCategory = arr.find((id) => GENDER_IDS.has(id)) ?? null;
  const category = arr.find((id) => !GENDER_IDS.has(id)) ?? null;

  return {
    category,
    genderCategory,
  };
}

export const getProviderFramesDTO = (response: any): FrameDTO[] => {
  if (!Array.isArray(response)) return [];

  return response.map((frame: any) => {
    const { category, genderCategory } = splitCategories(frame.categories);

    return {
      bucketId: frame.bucket_id ?? null,
      bucketName: frame.bucket_name ?? '',
      model: String(frame.model ?? ''),
      covers: frame.covers === null ? [] : toStringArray(frame.covers),
      carat: String(frame.carat ?? ''),
      category,
      genderCategory,
    };
  });
};

export function getFrameCaratsDTO(response: ServerSideFrameCaratDTO): FrameCaratDTO[] {
  return Object.entries(response)
    .filter(([, value]) => value != null && String(value).trim() !== '')
    .map(([amount, value]) => ({
      amount,
      value: String(value),
    }));
}

export const getFrameCategoriesDTO = (response: any): FrameCategoryDTO[] => {
  if (!Array.isArray(response)) return [];

  return response.map((category: any) => ({
    id: Number(category.id ?? 0),
    enName: category.en_name ?? '',
    faName: category.fa_name ?? '',
    fields: category.fields ?? null,
  }));
};

export const getFrameGenderCategoriesDTO = (response: any): FrameGenderCategoryDTO[] => {
  if (!Array.isArray(response)) return [];

  return response.map((category: any) => ({
    id: Number(category.id ?? 0),
    enName: category.en_name ?? '',
    faName: category.fa_name ?? '',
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
    if (item.province && item.province === province_name) {
      cities = item.cities;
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

  return {
    provinces,
    cities,
  };
};

/* -------------------------------------------------------------------------- */
/*                                    Tags                                    */
/* -------------------------------------------------------------------------- */

export type FrameBundle = {
  id: number;
  frame: FrameDTO;
};

export interface TagDTO {
  id: number;
  name: string;
  position: number;
  banners: string[];
  categoryEnName: string;
  categoryFaName: string;
  categoryId: number;
  bundles: FrameBundle[];
  enabled: boolean;
  sellerId: number;
}

export const getTagsDTO = (response: any): TagDTO[] => {
  if (!Array.isArray(response)) return [];

  return response.map((tag: any) => ({
    id: Number(tag.id ?? 0),

    sellerId: Number(tag.seller_id ?? 0),

    name: String(tag.name ?? ''),

    categoryEnName: String(tag.category_en_name ?? ''),

    categoryFaName: String(tag.category_fa_name ?? ''),

    categoryId: Number(tag.category_id ?? 0),

    position: Number(tag.position ?? 0),

    banners: tag.banners === null || tag.banners === undefined ? [] : toStringArray(tag.banners),

    enabled: tag.enabled === 1 || tag.enabled === true || tag.enabled === '1',

    bundles: Array.isArray(tag.bundles)
      ? tag.bundles
          .map((bundle: any) => {
            if (!bundle?.frame) {
              return null;
            }

            const frame = bundle.frame;

            const rawCategories = bundle.categories ?? frame.categories ?? [];

            const { category, genderCategory } = splitCategories(rawCategories);

            return {
              id: Number(bundle.id ?? 0),

              frame: {
                model: String(frame.model ?? ''),

                covers:
                  frame.covers === null || frame.covers === undefined
                    ? []
                    : toStringArray(frame.covers),

                bucketId:
                  frame.bucket_id === null || frame.bucket_id === undefined
                    ? null
                    : Number(frame.bucket_id),

                bucketName: String(frame.bucket_name ?? ''),

                carat: String(frame.carat ?? ''),

                category,

                genderCategory,
              },
            } satisfies FrameBundle;
          })
          .filter((bundle: any): bundle is FrameBundle => bundle !== null)
      : [],
  }));
};

export interface AvailableCategoryDTO {
  id: number;
  enName: string;
  faName: string;
}

export const getAvailableCategoriesDTO = (response: any): AvailableCategoryDTO[] => {
  if (!Array.isArray(response)) return [];

  return response.map((category: any) => ({
    id: Number(category.id ?? 0),
    enName: String(category.en_name ?? ''),
    faName: String(category.fa_name ?? ''),
  }));
};
