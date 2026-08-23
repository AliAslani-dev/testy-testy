'use client';

import { useEffect, useMemo, useState } from 'react';

import { useParams, useRouter } from 'next/navigation';

import { Box, IconButton, Stack, Typography } from '@mui/material';

import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';

import { AvailableCategoryDTO, TagDTO } from '@/api/public/dto';

import { getAvailableCategories, getTags } from '@/api/public/service';

import { useLang } from '@/hooks/LanContext';
import useText from '@/hooks/useText';

import TagSection from './TagSection';
import TagsLoading from './TagsLoading';

export default function TagsCategoryClient() {
  const params = useParams();
  const router = useRouter();

  const { lang } = useLang();
  const { t } = useText('tags', lang);

  const isRtl = lang === 'Fa';

  const categoryId = useMemo(() => {
    const raw = params?.category_id;

    const value = Array.isArray(raw) ? raw[0] : raw;

    const parsed = Number(value);

    return Number.isFinite(parsed) ? parsed : 0;
  }, [params]);

  const [tags, setTags] = useState<TagDTO[]>([]);

  const [category, setCategory] = useState<AvailableCategoryDTO | null>(null);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!categoryId) {
      setTags([]);
      setCategory(null);
      setLoading(false);
      return;
    }

    let mounted = true;

    const loadData = async () => {
      setLoading(true);

      try {
        const [tagsResult, categoriesResult] = await Promise.all([
          getTags(categoryId),
          getAvailableCategories(),
        ]);

        if (!mounted) return;

        const safeTags = Array.isArray(tagsResult) ? tagsResult : [];

        const safeCategories = Array.isArray(categoriesResult) ? categoriesResult : [];

        // Do not render tags without frames.
        const nonEmptyTags = safeTags.filter(
          (tag) => Array.isArray(tag.bundles) && tag.bundles.length > 0,
        );

        setTags(nonEmptyTags);

        setCategory(safeCategories.find((item) => item.id === categoryId) ?? null);
      } catch (error) {
        console.error('Loading category tags failed.', error);

        if (mounted) {
          setTags([]);
          setCategory(null);
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    };

    loadData();

    return () => {
      mounted = false;
    };
  }, [categoryId]);

  const categoryName = category
    ? lang === 'Fa'
      ? category.faName
      : category.enName
    : tags.length > 0
      ? lang === 'Fa'
        ? tags[0].categoryFaName
        : tags[0].categoryEnName
      : '';

  return (
    <Box
      component="main"
      aria-label={t('category_page_aria_label')}
      sx={{
        position: 'relative',

        width: {
          xs: 'calc(100% - 48px)',
          sm: 'calc(100% - 120px)',
          md: 'calc(100% - 240px)',
          lg: '100%',
        },

        paddingX: {
          xs: '24px',
          sm: '60px',
          md: '120px',
          lg: 0,
        },

        bgcolor: '#f2f3f6',

        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',

        gap: '18px',

        marginBottom: '100px',

        pb: {
          xs: 6,
          md: 8,
        },

        direction: isRtl ? 'rtl' : 'ltr',
      }}
    >
      {/* Main fixed-width content container */}
      <Box
        sx={{
          width: {
            xs: '100%',
            lg: '1100px',
          },

          minWidth: 0,
        }}
      >
        {/* Header */}
        <Stack
          direction="row"
          alignItems="flex-start"
          gap={{
            xs: 1,
            md: 1.5,
          }}
          sx={{
            pt: {
              xs: 3,
              md: 5,
            },

            mb: {
              xs: 3,
              md: 4,
            },

            width: '100%',
            minWidth: 0,
          }}
        >
          <Box
            sx={{
              minWidth: 0,
            }}
          >
            <Typography
              component="h1"
              sx={{
                color: '#171717',

                fontWeight: 950,

                fontSize: {
                  xs: '1.4rem',
                  sm: '1.7rem',
                  md: '2.1rem',
                },

                lineHeight: 1.45,
              }}
            >
              {categoryName || t('category_tags_title')}
            </Typography>
          </Box>
        </Stack>

        {/* Tags */}
        {loading ? (
          <TagsLoading />
        ) : tags.length > 0 ? (
          <Stack
            spacing={{
              xs: 4,
              md: 5,
            }}
            sx={{
              width: '100%',
              minWidth: 0,
            }}
          >
            {tags.map((tag) => (
              <TagSection key={tag.id} tag={tag} />
            ))}
          </Stack>
        ) : (
          <Box
            sx={{
              width: '100%',

              py: {
                xs: 7,
                md: 10,
              },

              textAlign: 'center',
            }}
          >
            <Typography
              sx={{
                color: '#999',

                fontWeight: 650,

                fontSize: {
                  xs: '0.85rem',
                  md: '0.95rem',
                },
              }}
            >
              {t('no_category_tags')}
            </Typography>
          </Box>
        )}
      </Box>
    </Box>
  );
}
