import { Box, Skeleton, Stack } from '@mui/material';
import {
  productSkeletonContainerStyles,
  productSkeletonImageStyles,
  productSkeletonContentStyles,
  productSkeletonChipStyles,
  productSkeletonDividerStyles,
} from '../styles';

export default function ProductSkeleton() {
  return (
    <Box sx={productSkeletonContainerStyles}>
      <Box sx={productSkeletonImageStyles}>
        <Skeleton
          variant="rounded"
          sx={{ pt: '100%', width: '100%', borderRadius: 5, bgcolor: '#f8f8f8' }}
        />
      </Box>
      <Box sx={productSkeletonContentStyles}>
        <Stack direction="row" spacing={0.5} sx={{ mb: 1.2 }}>
          <Skeleton variant="rounded" width={50} height={22} sx={productSkeletonChipStyles} />
          <Skeleton variant="rounded" width={40} height={22} sx={productSkeletonChipStyles} />
          <Box sx={{ flexGrow: 1 }} />
          <Skeleton variant="text" width={40} height={20} />
        </Stack>
        <Box sx={{ minHeight: { xs: '2.7rem', md: '3.15rem' } }}>
          <Skeleton variant="text" width="90%" height={25} />
          <Skeleton variant="text" width="60%" height={25} />
        </Box>
        <Box sx={productSkeletonDividerStyles}>
          <Stack direction="row" alignItems="center" spacing={1}>
            <Skeleton variant="text" width={80} height={20} />
            <Skeleton variant="circular" width={15} height={15} />
          </Stack>
        </Box>
      </Box>
    </Box>
  );
}