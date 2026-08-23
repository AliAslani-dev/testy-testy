'use client';

import { Box, ToggleButton, ToggleButtonGroup } from '@mui/material';
import PublicRoundedIcon from '@mui/icons-material/PublicRounded';
import LocationCityRoundedIcon from '@mui/icons-material/LocationCityRounded';
import WorkspacePremiumRoundedIcon from '@mui/icons-material/WorkspacePremiumRounded';
import { ShopFilterMode } from '../types';
import { filterContainerStyles, toggleButtonGroupStyles } from '../styles';

interface FilterButtonsProps {
  filterMode: ShopFilterMode;
  onFilterChange: (mode: ShopFilterMode) => void;
  t: (key: string) => string;
}

export default function FilterButtons({ filterMode, onFilterChange, t }: FilterButtonsProps) {
  const handleChange = (_: any, v: ShopFilterMode | null) => {
    if (!v) return;
    onFilterChange(v);
  };

  return (
    <Box sx={{ width: '100%', display: 'flex', justifyContent: 'center' }}>
      <Box sx={filterContainerStyles}>
        <ToggleButtonGroup
          exclusive
          value={filterMode}
          onChange={handleChange}
          aria-label={t('wholesalers_filters')}
          sx={toggleButtonGroupStyles}
        >
          <ToggleButton value="moreSales">
            <WorkspacePremiumRoundedIcon />
            {t('wholesalers')}
          </ToggleButton>

          <ToggleButton value="tehran">
            <LocationCityRoundedIcon />
            {t('capital_wholesalers')}
          </ToggleButton>

          <ToggleButton value="other">
            <PublicRoundedIcon />
            {t('other_cities')}
          </ToggleButton>
        </ToggleButtonGroup>
      </Box>
    </Box>
  );
}
