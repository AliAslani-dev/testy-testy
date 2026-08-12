import React from 'react';

import HomeOutlinedIcon from '@mui/icons-material/HomeOutlined';
import HomeRoundedIcon from '@mui/icons-material/HomeRounded';

import AppRegistrationOutlinedIcon from '@mui/icons-material/AppRegistrationOutlined';
import AppRegistrationRoundedIcon from '@mui/icons-material/AppRegistrationRounded';

import LoginOutlinedIcon from '@mui/icons-material/LoginOutlined';
import LoginRoundedIcon from '@mui/icons-material/LoginRounded';

import StorefrontOutlinedIcon from '@mui/icons-material/StorefrontOutlined';
import StorefrontRoundedIcon from '@mui/icons-material/StorefrontRounded';

export type BottomNavActionType = 'link' | 'notify' | 'external' | 'register';

export type BottomNavigationItem = {
  title: {
    fa: string;
    en: string;
    tu: string;
  };
  icon: {
    inactive: React.ElementType;
    active: React.ElementType;
  };
  action: BottomNavActionType;
  link?: string;
  externalUrl?: string;
};

export const bottomNavigationMobileList: BottomNavigationItem[] = [
  {
    title: {
      fa: 'خانه',
      en: 'Home',
      tu: 'Anasayfa',
    },
    action: 'link',
    link: '/',
    icon: { inactive: HomeOutlinedIcon, active: HomeRoundedIcon },
  },
  {
    title: {
      fa: 'بنکداری‌ها',
      en: 'Wholesalers',
      tu: 'Toptancılar',
    },
    action: 'link',
    link: '/stores',
    icon: { inactive: StorefrontOutlinedIcon, active: StorefrontRoundedIcon },
  },
  {
    title: {
      fa: 'ثبت بنکداری',
      en: 'Wholesaler Registration',
      tu: 'Toptancı Kaydı',
    },
    action: 'register',
    icon: { inactive: AppRegistrationOutlinedIcon, active: AppRegistrationRoundedIcon },
  },
];

export const bottomNavigationDesktopList: BottomNavigationItem[] = [
  ...bottomNavigationMobileList,
  {
    title: {
      fa: 'ورود به پنل',
      en: 'Panel Login',
      tu: 'Panele Giriş',
    },
    action: 'external',
    externalUrl: 'https://admin.zarhub.net',
    icon: { inactive: LoginOutlinedIcon, active: LoginRoundedIcon },
  },
];
