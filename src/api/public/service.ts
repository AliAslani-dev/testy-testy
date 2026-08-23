import { formatJalaliDate } from '@/utils';
import { userApi } from '..';
import {
  getCitiesDTO,
  getProvincesDTO,
  getRegionDTO,
  getProvidersDTO,
  getStatisticsDTO,
  getProviderFramesDTO,
  getFrameCaratsDTO,
  getFrameGenderCategoriesDTO,
  getFrameCategoriesDTO,
  getAvailableCategoriesDTO,
  getTagsDTO,
} from './dto';

export const getProviders = async () => {
  try {
    const response = await userApi.getProvidersAPI();
    if (response && response.status === 200) {
      return getProvidersDTO(response.data);
    }
  } catch (err) {
    console.error('Getting shops failed.', err);
    return getProvidersDTO([]);
  }
};

export const getProviderFrames = async (domain: string) => {
  try {
    const response = await userApi.getProviderFramesAPI(domain);
    if (response && response.status === 200) {
      return getProviderFramesDTO(response.data);
    }
  } catch (err) {
    console.error('Getting frames failed.', err);
    return getProviderFramesDTO([]);
  }
};

export const getFrameCategories = async () => {
  try {
    const response = await userApi.getFrameCategoriesAPI();
    if (response && response.status === 200) {
      return getFrameCategoriesDTO(response.data);
    }
  } catch (err) {
    console.error('Getting frame categories failed.', err);
    return getFrameCategoriesDTO([]);
  }
};

export const getFrameGenderCategories = async () => {
  try {
    const response = await userApi.getFrameGenderCategoriesAPI();
    if (response && response.status === 200) {
      return getFrameGenderCategoriesDTO(response.data);
    }
  } catch (err) {
    console.error('Getting frame gender categories failed.', err);
    return getFrameGenderCategoriesDTO([]);
  }
};

export const getFrameCarats = async () => {
  try {
    const response = await userApi.getFrameCaratsAPI();
    if (response && response.status === 200) {
      return getFrameCaratsDTO(response.data);
    }
  } catch (err) {
    console.error('Getting frame carats failed.', err);
    return [];
  }
};

export const getStatistics = async () => {
  try {
    const response = await userApi.getStatisticsAPI();
    if (response && response.status === 200) {
      return getStatisticsDTO(response.data);
    }
  } catch (err) {
    console.error('Getting statistics failed.', err);
    return getStatisticsDTO([]);
  }
};

export const getProvinces = async () => {
  try {
    const response = await userApi.getRegionAPI();
    if (response && response.status === 200) {
      return getProvincesDTO(response.data);
    }
  } catch (err) {
    console.error('Getting provinces failed.', err);
    return [];
  }
};

export const getCities = async (province: string) => {
  try {
    const response = await userApi.getRegionAPI();
    if (response && response.status === 200) {
      return getCitiesDTO(response.data, province);
    }
  } catch (err) {
    console.error('Getting cities failed.', err);
    return [];
  }
};

export const getRegion = async () => {
  try {
    const response = await userApi.getRegionAPI();
    if (response && response.status === 200) {
      return getRegionDTO(response.data);
    }
  } catch (err) {
    console.error('Getting region failed.', err);
    return getRegionDTO({ provinces: [], cities: {} });
  }
};

export const wholesalerAdviceRequest = async (
  full_name: string,
  mobile: string,
  gallery_name: string | null,
  province: string | null,
  city: string | null,
) => {
  try {
    const response = await userApi.wholesalerAdviceRequestAPI(
      full_name,
      mobile,
      gallery_name,
      province,
      city,
    );
    return response.data;
  } catch (err) {
    console.error('Adding advice request failed.', err);
    throw err;
  }
};

export const galleryAdviceRequest = async (
  full_name: string,
  mobile: string,
  gallery_name: string | null,
  province: string | null,
  city: string | null,
) => {
  try {
    const response = await userApi.galleryAdviceRequestAPI(
      full_name,
      mobile,
      gallery_name,
      province,
      city,
    );
    return response.data;
  } catch (err) {
    console.error('Adding advice request failed.', err);
    throw err;
  }
};

export const userStatusCall = async (mobile: string, nationalCode: string) => {
  try {
    const response = await userApi.userStatusAPI(mobile, nationalCode);
    return response.data;
  } catch (err) {
    console.error('User status request failed.', err);
    throw err;
  }
};

export const validateUserCall = async (mobile: string, nationalCode: string, code: number) => {
  try {
    const response = await userApi.validateUserAPI(mobile, nationalCode, code);
    const date = response.data;
    return {
      fullName: date.full_name ?? null,
      name: date.name ?? null,
      mobile: date.mobile ?? null,
      nationalCode:
        date.national_code === null ||
        date.national_code === 'null' ||
        date.national_code === undefined ||
        date.national_code === ''
          ? null
          : date.national_code,
      sellerMobile: date.seller_mobile ?? null,
      sellerFullName: date.seller_full_name ?? null,
      refererName: date.referer_name ?? null,
      province: date.province ?? null,
      city: date.city ?? null,
      bucketName: date.bucket_name ?? null,
      address: date.address ?? null,
      description: date.description ?? null,
      showcase: date.showcase ?? null, // img url or null
      logo: date.logo ?? null, // img url or null
      businessLicense: date.business_license ?? null,
      businessLicense_image: date.business_license_image ?? null, // img url or null
      signedContract: date.signed_contract ?? null,
      domain: date.domain ?? null,
      birhDate:
        date.birth_date === null ||
        date.birth_date === 'null' ||
        date.birth_date === undefined ||
        date.birth_date === ''
          ? null
          : date.birth_date,
    };
  } catch (err) {
    console.error('Validate user request failed.', err);
    throw err;
  }
};

export const signContractCall = async (
  mobile: string,
  nationalCode: string,
  code: number,
  signedContract: number,
) => {
  try {
    const response = await userApi.signContractAPI(mobile, nationalCode, code, signedContract);
    return response.data;
  } catch (err) {
    console.error('Sign contract request failed.', err);
    throw err;
  }
};

export const setDomainCall = async (
  mobile: string,
  nationalCode: string,
  code: number,
  domain: string,
) => {
  try {
    const response = await userApi.setDomainAPI(mobile, nationalCode, code, domain);
    return response.data;
  } catch (err) {
    console.error('Sign contract request failed.', err);
    throw err;
  }
};

export const completeInformationCall = async (
  code: number,
  name: string | null,
  logo: File | null,
  sellerMobile: string | null,
  sellerFullName: string | null,
  fullName: string | null,
  mobile: string | null,
  nationalCode: string | null,
  refererName: string | null,
  province: string | null,
  city: string | null,
  address: string | null,
  description: string | null,
  showcase: File | null,
  businessLicense: number | null,
  businessLicenseImage: File | null,
  birthDate: string | null,
) => {
  const fd = new FormData();
  fd.append('code', JSON.stringify(code));
  if (name !== null) fd.append('name', name);
  if (logo !== null) fd.append('logo', logo, logo.name);
  if (sellerMobile !== null) fd.append('seller_mobile', sellerMobile);
  if (sellerFullName !== null) fd.append('seller_full_name', sellerFullName);
  if (fullName !== null) fd.append('full_name', fullName);
  if (mobile !== null) fd.append('mobile', mobile);
  if (nationalCode !== null) fd.append('national_code', nationalCode);
  if (refererName !== null) fd.append('referer_name', refererName);
  if (province !== null) fd.append('province', province);
  if (city !== null) fd.append('city', city);
  if (address !== null) fd.append('address', address);
  if (description !== null) fd.append('description', description);
  if (showcase !== null) fd.append('showcase', showcase, showcase.name);
  if (businessLicense !== null) fd.append('business_license', JSON.stringify(businessLicense));
  if (businessLicenseImage !== null)
    fd.append('business_license_image', businessLicenseImage, businessLicenseImage.name);
  if (birthDate !== null) {
    const formatedDate = formatJalaliDate(birthDate);
    fd.append('birth_date', formatedDate);
  }

  return userApi.completeInformationAPI(fd).then((response) => response.data ?? response);
};

export const getAvailableCategories = async () => {
  try {
    const response = await userApi.getAvailableCategoriesAPI();

    if (response && response.status === 200) {
      return getAvailableCategoriesDTO(response.data);
    }

    return getAvailableCategoriesDTO([]);
  } catch (err) {
    console.error('Getting available categories failed.', err);
    return getAvailableCategoriesDTO([]);
  }
};

export const getTags = async (categoryId: number) => {
  try {
    const response = await userApi.getTagsAPI(categoryId);

    if (response && response.status === 200) {
      return getTagsDTO(response.data);
    }

    return getTagsDTO([]);
  } catch (err) {
    console.error('Getting tags failed.', err);
    return getTagsDTO([]);
  }
};

export const getLatestTags = async (limit: number) => {
  try {
    const response = await userApi.getLatestTagsAPI(limit);

    if (response && response.status === 200) {
      return getTagsDTO(response.data);
    }

    return getTagsDTO([]);
  } catch (err) {
    console.error('Getting latest tags failed.', err);
    return getTagsDTO([]);
  }
};
