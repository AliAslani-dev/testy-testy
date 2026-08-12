import { axiosPublicZarPlus } from '@/api/axios';

const userStatusAPI = (mobile: string, national_code: string) => {
  const response = axiosPublicZarPlus.post('/api/public/user_status', {
    mobile,
    national_code,
  });
  return response;
};

const validateUserAPI = (mobile: string, national_code: string, code: number) => {
  const response = axiosPublicZarPlus.post('/api/public/validate_user', {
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
  const response = axiosPublicZarPlus.post('/api/public/sign_contract', {
    mobile,
    national_code,
    code,
    signed_contract,
  });
  return response;
};

const setDomainAPI = (
  mobile: string,
  national_code: string,
  code: number,
  domain_prefix: string,
) => {
  const response = axiosPublicZarPlus.post('/api/public/set_domain', {
    mobile,
    national_code,
    code,
    domain_prefix,
    from_zarhub: 1,
  });
  return response;
};

const completeInformationAPI = (fd: FormData) => {
  return axiosPublicZarPlus.post('/api/public/complete_information', fd, {
    headers: { 'Content-Type': undefined },
  });
};

export { userStatusAPI, validateUserAPI, signContractAPI, setDomainAPI, completeInformationAPI };
