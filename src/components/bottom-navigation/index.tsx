'use client';

import React from 'react';
import Link from 'next/link';
import theme from '@/styles/Theme';
import useText from '@/hooks/useText';
import { usePathname } from 'next/navigation';
import { useNotification } from '@/hooks/useNotification';
import {
  bottomNavigationDesktopList,
  bottomNavigationMobileList,
  BottomNavigationItem,
} from './data';
import {
  Box,
  Paper,
  useMediaQuery,
  BottomNavigationAction,
  BottomNavigation as MuiBottomNavigation,
} from '@mui/material';
import { useRegisterDialog } from '@/hooks/useRegisterDialog';
import { useLang } from '@/hooks/LanContext';

const BottomNavigation: React.FC = () => {
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const pathname = usePathname();
  const { lang } = useLang();
  const { t } = useText('navbar', lang);
  const { showNotification } = useNotification();

  const { setOpenRegisterDialog } = useRegisterDialog();

  const items = isMobile ? bottomNavigationMobileList : bottomNavigationDesktopList;

  const active = React.useMemo(() => {
    const idx = items.findIndex((x) => x.action === 'link' && x.link === pathname);
    return idx >= 0 ? idx : 0;
  }, [items, pathname]);

  const handleNotify = React.useCallback(() => {
    showNotification(t('register_information'), 'info');
  }, [showNotification]);

  const buildActionProps = (item: BottomNavigationItem) => {
    if (item.action === 'register') {
      return {
        component: 'button' as const,
        type: 'button' as const,
        onClick: (e: React.MouseEvent) => {
          e.preventDefault();
          e.stopPropagation();
          setOpenRegisterDialog(true); // Open the dialog
        },
      };
    }

    if (item.action === 'notify') {
      return {
        component: 'button' as const,
        type: 'button' as const,
        onClick: (e: React.MouseEvent) => {
          e.preventDefault();
          e.stopPropagation();
          handleNotify();
        },
      };
    }

    if (item.action === 'external') {
      return {
        component: 'a' as const,
        href: item.externalUrl!,
        target: '_blank' as const,
        rel: 'noopener noreferrer' as const,
      };
    }

    // link
    return {
      component: Link,
      href: item.link!,
    };
  };

  return (
    <Box
      sx={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        display: 'flex',
        justifyContent: 'center',
        zIndex: 1100,
      }}
    >
      <Paper
        sx={{
          width: { xs: '90%', sm: '80%', md: '70%', lg: '60%' },
          maxWidth: '520px',
          height: '70px',
          borderRadius: '100px',
          mb: '16px',
          backgroundColor: 'rgba(255, 255, 255, 0.2)',
          backdropFilter: 'blur(10px) saturate(150%)',
          border: '1px solid rgba(255, 255, 255, 0.4)',
          boxShadow: '0 8px 32px 0 rgba(26, 27, 32, 0.37), 0 4px 6px rgba(0, 0, 0, 0.1)',
          display: 'flex',
          justifyContent: 'space-around',
          alignItems: 'center',
          overflow: 'hidden',
        }}
      >
        <MuiBottomNavigation
          showLabels
          value={active}
          onChange={() => {}}
          sx={{ width: '100%', height: '100%', bgcolor: 'transparent' }}
        >
          {items.map((item, index) => {
            const Icon = active === index ? item.icon.active : item.icon.inactive;

            return (
              <BottomNavigationAction
                key={item.title.en}
                label={item.title.fa}
                icon={
                  <Box sx={{ mb: '4px', display: 'flex' }}>
                    <Icon />
                  </Box>
                }
                {...buildActionProps(item)}
                sx={{
                  m: '4px',
                  minWidth: 0,
                  flex: 1,

                  color: 'black',
                  borderRadius: '50px',
                  transition: 'all 0.2s ease',
                  textDecoration: 'none',
                  cursor: 'pointer',

                  '&:visited': { color: 'black' },

                  '&.Mui-selected': {
                    color: 'rgb(250, 179, 55)',
                    backgroundColor: 'rgba(0,0,0,0.06)',
                  },

                  '& .MuiSvgIcon-root': {
                    borderRadius: '50%',
                  },
                }}
              />
            );
          })}
        </MuiBottomNavigation>
      </Paper>
    </Box>
  );
};

export default BottomNavigation;
