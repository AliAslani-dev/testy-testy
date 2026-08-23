'use client';

import Image from 'next/image';
import { Box, Typography } from '@mui/material';
import { useState, useEffect } from 'react';
import { trim } from '../utils';
import { logoBadgeContainerStyles, logoBadgeFallbackStyles } from '../styles';

interface LogoBadgeProps {
  src?: string | null;
  title: string;
}

export default function LogoBadge({ src, title }: LogoBadgeProps) {
  const s = trim(src);
  const [fit, setFit] = useState<'byWidth' | 'byHeight'>('byWidth');
  const [broken, setBroken] = useState(false);

  useEffect(() => {
    setBroken(false);
    setFit('byWidth');
  }, [s]);

  if (!s || broken) {
    return <Typography sx={logoBadgeFallbackStyles}>{title?.trim()?.[0] ?? '•'}</Typography>;
  }

  return (
    <Box sx={logoBadgeContainerStyles}>
      <Image
        src={s}
        alt={`لوگوی ${title}`}
        width={46}
        height={46}
        sizes="46px"
        unoptimized
        onLoadingComplete={(img) => {
          const w = (img as HTMLImageElement).naturalWidth || 1;
          const h = (img as HTMLImageElement).naturalHeight || 1;
          setFit(w >= h ? 'byWidth' : 'byHeight');
        }}
        onError={() => setBroken(true)}
        style={{
          width: fit === 'byWidth' ? '100%' : 'auto',
          height: fit === 'byHeight' ? '100%' : 'auto',
          maxWidth: '100%',
          maxHeight: '100%',
          objectFit: 'contain',
          display: 'block',
        }}
      />
    </Box>
  );
}
