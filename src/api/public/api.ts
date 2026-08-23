import { axiosPublic, axiosPublicZarPlus } from '@/api/axios';

const getProvidersAPI = () => {
  return axiosPublic.get('/api/public/providers');
};

const getProviderFramesAPI = (domain: string) => {
  return axiosPublic.get(`/api/public/provider_frames?domain=${domain}`);
};

const getFrameCategoriesAPI = () => {
  const route = `/api/public/categories`;
  const response = axiosPublic.get(route);
  return response;
};

const getFrameGenderCategoriesAPI = () => {
  const route = `/api/public/gender_categories`;
  const response = axiosPublic.get(route);
  return response;
};

const getFrameCaratsAPI = () => {
  const route = `/api/public/carats`;
  const response = axiosPublic.get(route);
  return response;
};

const getStatisticsAPI = () => {
  return axiosPublic.get('/api/wallet/statistics');
};

const getProvincesAPI = () => {
  return axiosPublic.get('/api/public/provinces');
};

const getCitiesAPI = (province_id: number) => {
  return axiosPublic.get(`/api/public/cities/${province_id}`);
};

const getRegionAPI = () => {
  return axiosPublic.get('/api/public/region');
};

const wholesalerAdviceRequestAPI = (
  full_name: string,
  mobile: string,
  gallery_name: string | null,
  province: string | null,
  city: string | null,
) => {
  const data: any = {
    full_name,
    mobile,
  };
  if (gallery_name !== null) data.gallery_name = gallery_name;
  if (province !== null) data.province = province;
  if (city !== null) data.city = city;
  const response = axiosPublic.post('/api/public/advice_request', data);
  return response;
};

const galleryAdviceRequestAPI = (
  full_name: string,
  mobile: string,
  gallery_name: string | null,
  province: string | null,
  city: string | null,
) => {
  const data: any = {
    flag: 'zarhub',
    full_name,
    mobile,
  };
  if (gallery_name !== null) data.gallery_name = gallery_name;
  if (province !== null) data.province = province;
  if (city !== null) data.city = city;
  const response = axiosPublicZarPlus.post('/api/public/advice_request', data);
  return response;
};

const userStatusAPI = (mobile: string, national_code: string) => {
  const response = axiosPublic.post('/api/public/user_status', {
    mobile,
    national_code,
  });
  return response;
};

const validateUserAPI = (mobile: string, national_code: string, code: number) => {
  const response = axiosPublic.post('/api/public/validate_user', {
    mobile,
    national_code,
    code,
  });
  return response;
};

const signContractAPI = (
  mobile: string,
  national_code: string,
  code: number,
  signed_contract: number,
) => {
  const response = axiosPublic.post('/api/public/sign_contract', {
    mobile,
    national_code,
    code,
    signed_contract,
  });
  return response;
};

const setDomainAPI = (mobile: string, national_code: string, code: number, domain: string) => {
  const response = axiosPublic.post('/api/public/set_domain', {
    mobile,
    national_code,
    code,
    domain,
  });
  return response;
};

const completeInformationAPI = (fd: FormData) => {
  return axiosPublic.post('/api/public/complete_information', fd, {
    headers: { 'Content-Type': undefined },
  });
};

const getAvailableCategoriesAPI = () => {
  return axiosPublic.get(`/api/public/available_categories`);
};

const getTagsAPI = (category_id: number) => {
  return axiosPublic.get(`/api/public/tags/${category_id}`);
};

const getLatestTagsAPI = (limit: number) => {
  return axiosPublic.get(`/api/public/latest_tags`, { params: { limit } });
};

export {
  getProvidersAPI,
  getProviderFramesAPI,
  getFrameCategoriesAPI,
  getFrameGenderCategoriesAPI,
  getFrameCaratsAPI,
  getStatisticsAPI,
  getProvincesAPI,
  getCitiesAPI,
  wholesalerAdviceRequestAPI,
  galleryAdviceRequestAPI,
  getRegionAPI,
  userStatusAPI,
  validateUserAPI,
  signContractAPI,
  setDomainAPI,
  completeInformationAPI,
  getTagsAPI,
  getLatestTagsAPI,
  getAvailableCategoriesAPI,
};
