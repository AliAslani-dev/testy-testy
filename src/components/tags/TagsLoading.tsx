'use client';

import { Box, Skeleton, Stack } from '@mui/material';

export default function TagsLoading() {
  return (
    <Stack
      spacing={{
        xs: 4,
        md: 5,
      }}
      sx={{
        width: '100%',
      }}
    >
      {[1, 2, 3].map((section) => (
        <Box
          key={section}
          sx={{
            width: '100%',
            minWidth: 0,
          }}
        >
          <Skeleton variant="text" width="28%" height={38} />

          <Skeleton variant="text" width="15%" height={22} />

          <Skeleton
            variant="rounded"
            width="100%"
            sx={{
              mt: 1.5,

              aspectRatio: '4 / 1',

              borderRadius: 3,
            }}
          />

          <Box
            sx={{
              mt: 2,

              width: '100%',

              overflow: 'hidden',
            }}
          >
            <Stack direction="row" spacing={2}>
              {[1, 2, 3, 4].map((card) => (
                <Box
                  key={card}
                  sx={{
                    flex: '0 0 auto',

                    width: {
                      xs: 210,
                      sm: 235,
                      md: 260,
                    },
                  }}
                >
                  <Skeleton
                    variant="rounded"
                    width="100%"
                    sx={{
                      aspectRatio: '1 / 1',

                      borderRadius: 5,
                    }}
                  />

                  <Skeleton
                    variant="text"
                    width="70%"
                    sx={{
                      mt: 1,
                    }}
                  />

                  <Skeleton variant="text" width="45%" />
                </Box>
              ))}
            </Stack>
          </Box>
        </Box>
      ))}
    </Stack>
  );
}
