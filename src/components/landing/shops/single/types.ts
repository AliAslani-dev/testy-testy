// components/landing/shops/single/types.ts
import { ProviderDTO, FrameDTO, FrameCategoryDTO, FrameGenderCategoryDTO, FrameCaratDTO } from '@/api/public/dto';

export interface WholesalerData {
  frames: FrameDTO[];
  categories: FrameCategoryDTO[];
  genders: FrameGenderCategoryDTO[];
  carats: FrameCaratDTO[];
}

export interface WholesalerClientProps {
  provider: ProviderDTO;
  domain: string;
  initialData: WholesalerData;
}