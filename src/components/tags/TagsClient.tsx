'use client';

import { useEffect, useState } from 'react';

import { Box, Stack, Typography } from '@mui/material';

import { AvailableCategoryDTO, TagDTO } from '@/api/public/dto';

import { getAvailableCategories, getLatestTags } from '@/api/public/service';

import { useLang } from '@/hooks/LanContext';
import useText from '@/hooks/useText';

import TagSection from '@/components/tags/TagSection';
import TagsLoading from '@/components/tags/TagsLoading';
import AvailableCategories from '@/components/tags/AvailableCategories';

export default function TagsClient() {
  const { lang } = useLang();
  const { t } = useText('tags', lang);

  const isRtl = lang === 'Fa';

  const [categories, setCategories] = useState<AvailableCategoryDTO[]>([]);
  const [latestTags, setLatestTags] = useState<TagDTO[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    const loadData = async () => {
      setLoading(true);

      try {
        const [categoriesResult, latestTagsResult] = await Promise.all([
          getAvailableCategories(),

          getLatestTags(3),
        ]);

        if (!mounted) return;

        const safeCategories = Array.isArray(categoriesResult) ? categoriesResult : [];

        const safeLatestTags = Array.isArray(latestTagsResult) ? latestTagsResult : [];

        const nonEmptyTags = safeLatestTags.filter(
          (tag) => Array.isArray(tag.bundles) && tag.bundles.length > 0,
        );

        setCategories(safeCategories);

        setLatestTags(nonEmptyTags.slice(0, 3));
      } catch (error) {
        console.error('Loading tags page failed.', error);

        if (mounted) {
          setCategories([]);
          setLatestTags([]);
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
  }, []);

  return (
    <Box
      component="main"
      aria-label={t('page_aria_label')}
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

          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* Page header */}
        <Box
          sx={{
            width: '100%',

            pt: {
              xs: 3,
              md: 5,
            },

            mb: {
              xs: 3,
              md: 4,
            },

            textAlign: isRtl ? 'right' : 'left',
          }}
        >
          <Typography
            component="h1"
            sx={{
              color: '#171717',

              fontWeight: 950,

              fontSize: {
                xs: '1.55rem',
                sm: '1.8rem',
                md: '2.25rem',
              },

              lineHeight: 1.45,
            }}
          >
            {t('title')}
          </Typography>

          <Typography
            sx={{
              mt: 0.75,

              color: '#777',

              maxWidth: 720,

              fontWeight: 500,

              fontSize: {
                xs: '0.85rem',
                md: '1rem',
              },

              lineHeight: 1.9,
            }}
          >
            {t('description')}
          </Typography>
        </Box>

        {/* Latest tags */}
        <Box
          component="section"
          sx={{
            width: '100%',
            minWidth: 0,
          }}
        >
          <Box
            sx={{
              mb: {
                xs: 2,
                md: 2.5,
              },
            }}
          >
            <Typography
              component="h2"
              sx={{
                color: '#242424',

                fontWeight: 900,

                fontSize: {
                  xs: '1.15rem',
                  md: '1.4rem',
                },
              }}
            >
              {t('latest_tags_title')}
            </Typography>
          </Box>

          {loading ? (
            <TagsLoading />
          ) : latestTags.length > 0 ? (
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
              {latestTags.map((tag) => (
                <TagSection key={tag.id} tag={tag} />
              ))}
            </Stack>
          ) : (
            <Typography
              sx={{
                color: '#999',
                fontWeight: 600,
                py: 3,
              }}
            >
              {t('no_tags')}
            </Typography>
          )}
        </Box>

        {/* Available categories */}
        <Box
          sx={{
            width: '100%',
            minWidth: 0,

            mt: {
              xs: 6,
              md: 8,
            },
          }}
        >
          <AvailableCategories categories={categories} loading={loading} />
        </Box>
      </Box>
    </Box>
  );
}
