'use client';

import './styles.css';
import { DatePicker } from 'zaman';
import useText from '@/hooks/useText';
import { FunctionComponent } from 'react';
import { Box, Typography } from '@mui/material';
import SX from '@/components/shared/day-picker/styles';
import JDate from 'jalali-date';

interface DayPickerProps {
  value: Date | undefined;
  setValue: (value: Date | undefined) => void;
  title: string;
  hasStar?: boolean;
  extraTitle?: string;
}

const DayPicker: FunctionComponent<DayPickerProps> = ({
  value,
  setValue,
  title,
  hasStar = false,
  extraTitle,
}) => {
  return (
    <Box sx={SX.wrapper}>
      <Box sx={SX.titles_container}>
        <Typography sx={SX.title}>{title}</Typography>
        {extraTitle && <Typography sx={SX.extra_title}>{extraTitle}</Typography>}
        {hasStar && <Typography sx={SX.star}>*</Typography>}
      </Box>

      {/* DatePicker with styled input */}
      <DatePicker
        defaultValue={value}
        inputClass="date_picker_input"
        round="x4"
        position="center"
        onChange={(e) => {
          setValue(e.value);
        }}
      />
    </Box>
  );
};

export default DayPicker;
