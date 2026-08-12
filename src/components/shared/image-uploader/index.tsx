'use client';

import Image from 'next/image';
import useText from '@/hooks/useText';
import { useNotification } from '@/hooks/useNotification';
import { useEffect, useMemo, useRef, useState } from 'react';
import UploadRoundedIcon from '@mui/icons-material/UploadRounded';
import { Box, Typography, IconButton, Stack, alpha } from '@mui/material';
import DeleteOutlineRoundedIcon from '@mui/icons-material/DeleteOutlineRounded';
import { useLang } from '@/hooks/LanContext';

type Props = {
  value?: File | null;
  defaultValueUrl?: string;
  onChange?: (file: File | null) => void;
  width?: number | string;
  height?: number | string;
  accept?: string;
  disabled?: boolean;
  variant?: 'default' | 'compact';
  maxFileSizeBytes?: number;
  maxFileSizeBytesErrorMessage?: string;
  supportedSizeText?: string;
};

const ACCEPT_DEFAULT = 'image/jpeg,image/jpg,image/jp2,image/jpx,image/png';
const MAX_FILE_SIZE_BYTES = 1024 * 1024; // 1 MB

export default function ImageUploader({
  value,
  defaultValueUrl,
  onChange,
  width,
  height,
  accept = ACCEPT_DEFAULT,
  disabled = false,
  variant = 'default',
  maxFileSizeBytes = 1024 * 1024,
  maxFileSizeBytesErrorMessage = 'سایز فایل انتخابی حداکثر یک مگابایت باشد.',
  supportedSizeText = 'حجم هر فایل: حداکثر ۱ مگابایت',
}: Props) {
  const { lang } = useLang();
  const { t } = useText('base', lang);
  const { showNotification } = useNotification();
  const [internalFile, setInternalFile] = useState<File | null>(null);
  const file = value ?? internalFile;

  const isCompact = variant === 'compact';
  const resolvedWidth = width ?? (isCompact ? 40 : '100%');
  const resolvedHeight = height ?? (isCompact ? 40 : 260);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const [boxSize, setBoxSize] = useState<{ w: number; h: number }>({ w: 0, h: 0 });
  const [imgNatural, setImgNatural] = useState<{ w: number; h: number } | null>(null);
  const [dragOver, setDragOver] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      const r = entry.contentRect;
      setBoxSize({ w: r.width, h: r.height });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const previewUrl = useMemo(() => {
    if (file) return URL.createObjectURL(file);
    if (defaultValueUrl) return defaultValueUrl;
    return null;
  }, [file, defaultValueUrl]);

  useEffect(() => {
    return () => {
      if (previewUrl && file && previewUrl.startsWith('blob:')) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl, file]);

  const inputRef = useRef<HTMLInputElement | null>(null);
  const pick = () => !disabled && inputRef.current?.click();

  const setFile = (f: File | null) => {
    if (!f) return;

    if (f.size > maxFileSizeBytes) {
      showNotification(maxFileSizeBytesErrorMessage, 'warning');
      return;
    }

    if (!f.type.startsWith('image/')) return;

    setInternalFile(f);
    onChange?.(f);
  };

  const onInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0] ?? null;
    if (f) setFile(f);
    e.currentTarget.value = '';
  };

  const onDelete = () => {
    setInternalFile(null);
    onChange?.(null);
    setImgNatural(null);
  };

  return (
    <Box
      ref={containerRef}
      role="button"
      tabIndex={disabled ? -1 : 0}
      aria-disabled={disabled}
      onClick={pick}
      onKeyDown={(e) => {
        if (disabled) return;
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          pick();
        }
      }}
      sx={{
        width: resolvedWidth,
        height: resolvedHeight,
        minHeight: resolvedHeight,
        borderRadius: isCompact ? 1 : 2,
        border: (t) =>
          `${isCompact ? 1 : 2}px dashed ${
            dragOver ? t.palette.primary.main : alpha(t.palette.text.primary, 0.25)
          }`,
        bgcolor: (t) => alpha(t.palette.primary.main, isCompact ? 0.01 : 0.02),
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
        cursor: disabled ? 'not-allowed' : 'pointer',
        p: isCompact ? 0 : 0,
        outline: 'none',
      }}
      onDragOver={(e: React.DragEvent) => {
        e.preventDefault();
        if (!disabled) setDragOver(true);
      }}
      onDragLeave={() => setDragOver(false)}
      onDrop={(e: React.DragEvent) => {
        e.preventDefault();
        setDragOver(false);
        if (disabled) return;
        const f = e.dataTransfer.files?.[0] ?? null;
        if (f) setFile(f);
      }}
    >
      <input
        ref={inputRef}
        hidden
        type="file"
        accept={accept}
        onChange={onInputChange}
        disabled={disabled}
      />

      {!previewUrl ? (
        isCompact ? (
          <UploadRoundedIcon fontSize="small" />
        ) : (
          <Box sx={{ textAlign: 'center', px: 2, userSelect: 'none' }}>
            <UploadRoundedIcon fontSize="large" />
            <Typography variant="body1" fontSize={12} fontWeight={600} mt={1}>
              {t('image_uploader.drop_your_image_here_or_browse')}
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column' }}>
              <Typography variant="caption" fontSize={10} color="text.secondary">
                {t('image_uploader.supported_formats')}
              </Typography>
              <Typography variant="caption" fontSize={10} color="text.secondary">
                {supportedSizeText}
              </Typography>
            </Box>
          </Box>
        )
      ) : (
        <>
          <Box
            sx={{
              display: 'grid',
              placeItems: 'center',
              width: '100%',
              height: '100%',
              p: isCompact ? 0 : '10px',
            }}
          >
            <Box
              sx={{
                position: 'relative',
                width: '100%',
                height: '100%',
                borderRadius: 1,
                boxShadow: (t) => `0 0 0 1px ${alpha(t.palette.common.black, 0.06)}`,
                overflow: 'hidden',
              }}
            >
              <Image
                key={previewUrl ?? 'empty'}
                src={previewUrl || '/__placeholder__.png'}
                alt="Selected"
                fill
                sizes="100vw"
                loader={
                  !!previewUrl && (previewUrl.startsWith('blob:') || previewUrl.startsWith('data:'))
                    ? ({ src }) => src
                    : undefined
                }
                style={{ objectFit: 'contain', pointerEvents: 'none', userSelect: 'none' }}
                onLoadingComplete={(img) =>
                  setImgNatural({ w: img.naturalWidth, h: img.naturalHeight })
                }
                priority
              />
            </Box>
          </Box>

          {!disabled && !isCompact && (
            <Stack
              direction="row"
              spacing={1}
              sx={{
                position: 'absolute',
                top: 14,
                right: 12,
                bgcolor: (t) => alpha(t.palette.background.paper, 0.7),
                backdropFilter: 'blur(6px)',
                borderRadius: 999,
                px: 0.5,
              }}
            >
              <IconButton
                size="small"
                onClick={(e) => {
                  e.stopPropagation();
                  onDelete();
                }}
                aria-label="Delete image"
              >
                <DeleteOutlineRoundedIcon fontSize="small" />
              </IconButton>
            </Stack>
          )}
        </>
      )}
    </Box>
  );
}
