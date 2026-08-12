import axios from 'axios';

export const axiosPublic = axios.create({
  baseURL: 'https://api.zarhub.net',
  headers: {
    'Content-Type': 'application/json',
  },
});

export const axiosPublicZarPlus = axios.create({
  baseURL: 'https://api.admin.zar.plus',
  headers: {
    'Content-Type': 'application/json',
  },
});
