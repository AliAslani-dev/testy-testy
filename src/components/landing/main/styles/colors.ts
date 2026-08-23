import { alpha } from '@mui/material';
import { MAIN_COLOR, SECONDARY_COLOR } from '@/constants';

export interface ColorScheme {
  main: string;
  bg: string;
  dark: string;
  light: string;
  hover: string;
}

export const getColorScheme = (id: string): ColorScheme => {
  if (id === 'wholesaler') {
    return {
      main: MAIN_COLOR,
      bg: 'rgb(254, 251, 245)',
      dark: '#cc9e11',
      light: alpha(MAIN_COLOR, 0.12),
      hover: alpha(MAIN_COLOR, 0.2),
    };
  } else {
    // gallery
    return {
      main: SECONDARY_COLOR,
      bg: 'rgb(247, 251, 247)',
      dark: '#159224',
      light: alpha(SECONDARY_COLOR, 0.12),
      hover: alpha(SECONDARY_COLOR, 0.2),
    };
  }
};
