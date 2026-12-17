import { Box, Typography } from '@mui/material';
import React from 'react';
import { TeamPanel } from './TeamPanel';
import { ScreenTheme, Side } from './theme';
import { PopUp } from '../../../types';

interface Props {
  left: Side;
  right: Side;
  theme: ScreenTheme;
  ft: number;
  popup: PopUp
}

export function TeamBar({ left, right, theme, ft, popup }: Props): React.JSX.Element {
  return (
    <>
      <Box sx={{
        position: 'absolute', left: 24, right: 24, bottom: 28, height: 120,
        bgcolor: theme.panel, border: `1px solid ${theme.border}`, borderRadius: '16px', px: 5,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between', transform: popup.show ? 'translateY(150px)' : 0, transition: 'transform 0.3s ease-in-out'
      }}>
        <TeamPanel side={left} align="left" />
        <Typography sx={{ fontSize: 30 }}>FT{ft}</Typography>
        <TeamPanel side={right} align="right" />
      </Box>

      <Box sx={{
        position: 'absolute', left: 24, right: 24, bottom: 28, height: 120,
        bgcolor: theme.panel, border: `1px solid ${theme.border}`, borderRadius: '16px', px: 5,
        display: 'flex', alignItems: 'center', justifyContent: 'center', transform: popup.show ? 0 : 'translateY(150px)', transition: 'transform 0.3s ease-in-out'
      }}>
        <Typography sx={{ fontSize: 35 }}>{popup.message}</Typography>
      </Box>
    </>
  );
}
