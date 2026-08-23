
import { Box, Card, Skeleton } from '@mui/material';
import { skeletonCardStyles, skeletonContentStyles } from '../styles';

export default function SkeletonCard() {
  return (
    <Card elevation={0} sx={skeletonCardStyles}>
      <Skeleton variant="rectangular" height={220} />
      <Box sx={skeletonContentStyles}>
        <Skeleton width="55%" />
        <Skeleton width="90%" />
        <Skeleton width="70%" />
      </Box>
    </Card>
  );
}