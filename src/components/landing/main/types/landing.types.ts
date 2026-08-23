import { SvgIconProps } from '@mui/material';

export interface LandingItem {
  id: string;
  title: { fa: string; en: string; tu: string };
  description: { fa: string; en: string; tu: string };
  icon: React.ComponentType<SvgIconProps>;
  buttonText: { fa: string; en: string; tu: string };
  buttonLink: string;
}

export interface ColorScheme {
  main: string;
  bg: string;
  dark: string;
  light: string;
  hover: string;
}
