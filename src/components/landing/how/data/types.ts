import { SvgIconComponent } from '@mui/icons-material';

export type UploadStep = {
  title: {
    fa: string;
    en: string;
    tu: string;
  };
  desc: {
    fa: string;
    en: string;
    tu: string;
  };
  bg: string;
  color: string;
  Icon: SvgIconComponent;
};

export type FAQItem = {
  q: {
    fa: string;
    en: string;
    tu: string;
  };
  a: {
    fa: string;
    en: string;
    tu: string;
  };
};
