import theme from '@/styles/Theme';

const SX = {
  select: {
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'start',
  },
  select_title: {
    fontSize: '12px',
    fontWeight: 600,
    marginBottom: '8px',
    color: theme.palette.grey[500],
  },
  uploader_wrapper: {
    position: 'relative',
    width: 'calc(100% - 34px)',
    border: '1px solid #E7E6E6',
    borderRadius: '8px',
    padding: '12px 16px',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  uploader_wrapper_header: {
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
  },
  uploader_title: {
    fontSize: '12px',
    fontWeight: 600,
    marginBottom: '4px',
    color: theme.palette.grey[500],
  },
  star: {
    fontSize: '12px',
    fontWeight: 600,
    color: '#EB1B35',
  },
};

export default SX;
