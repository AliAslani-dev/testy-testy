const SX = {
  dialog: {
    '& .MuiPaper-root': {
      borderRadius: '16px',
      padding: 0,
      height: { xs: 'auto', md: '600px' },
      width: { xs: '100%', sm: '600px', md: '850px', lg: '1250px' },
      maxWidth: '100% !important',
      overflow: 'hidden',
    },
  },
  bottom_sheet_dialog: {
    '& .MuiDialog-container': {
      alignItems: 'flex-end',
    },
    '& .MuiPaper-root': {
      width: '100%',
      borderTopLeftRadius: '20px',
      borderTopRightRadius: '20px',
      borderBottomLeftRadius: 0,
      borderBottomRightRadius: 0,
      margin: 0,
      paddingBottom: 'env(safe-area-inset-bottom)',
      height: 'auto',
      maxHeight: '100vh',
      overflowY: 'auto',
    },
  },
  dialog_content: {
    display: 'flex',
    flexDirection: 'row',
    padding: 0,
    height: { xs: 'auto', md: '100%' },
    width: '100%',
    overflow: 'hidden',
  },
  inputs_container: {
    position: 'relative',
    width: { xs: '100%', sm: '100%', md: '100%', lg: 'calc(100% - 400px)' },
    height: { xs: 'auto', md: '100%' },
    padding: { xs: '20px', md: '30px' },
    display: 'flex',
    flexDirection: 'column',
    overflow: { xs: 'visible', md: 'hidden' },
  },
  image_container: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    height: '100%',
    width: '400px',
    bgcolor: 'rgb(36,27,25)',
  },
  image_fader: {
    position: 'absolute',
    inset: 0,
    background: 'rgba(255, 255, 255, 0.04)',
  },
  image_content: {
    position: 'absolute',
    bottom: 40,
    right: 40,
    zIndex: 2,
  },
  image_content_title: {
    fontSize: '42px',
    fontWeight: 900,
    color: '#b69b63',
    lineHeight: 1.1,
  },
  image_content_description: {
    mt: 1.5,
    fontSize: '15px',
    color: 'rgb(233, 233, 233)',
  },
  close_icon: {
    position: 'absolute',
    top: '20px',
    left: '31px',
    backgroundColor: '#fff',
    zIndex: 10,
    '&:hover': {
      backgroundColor: '#f5f5f5',
    },
  },
};

export default SX;
