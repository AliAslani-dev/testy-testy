export type { SeoPagePreset } from './types';
export { homePreset } from './home.preset';
export { galleriesPreset } from './galleries.preset';
export { storesPreset } from './stores.preset';
export { wholesalersPreset } from './wholesalers.preset';
export { howPreset } from './how.preset';

import { SeoPagePreset } from './types';
import {
  homePreset,
  galleriesPreset,
  storesPreset,
  wholesalersPreset,
  howPreset,
} from './index';

type PageKey =
  | 'home'
  | 'galleries'
  | 'stores'
  | 'wholesalers'
  | 'how';

const presetMap: Record<PageKey, SeoPagePreset> = {
  home: homePreset,
  galleries: galleriesPreset,
  stores: storesPreset,
  wholesalers: wholesalersPreset,
  how: howPreset,
};

export function getPagePreset(key: PageKey): SeoPagePreset {
  return presetMap[key];
}