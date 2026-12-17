import { Box, Typography } from '@mui/material';
import React from 'react';
import { TeamPanel } from './TeamPanel';
import { PopUp } from './PopUp';
import { BAR_HEIGHT, EDGE, PopUpMode, EASE, ScreenTheme, Side, TIMING } from '../theme';

interface Props {
  left: Side;
  right: Side;
  theme: ScreenTheme;
  ft: number;
  popUp: PopUpMode;
  roster1: Side;
  roster2: Side;
  popUpMessage: string;
}

// Each thing the bar can show is its own layer. Only the active one is visible, and swapping
// fades the old layer out and then the new one in, so any change animates the same way.
function popUpLayerSx(active: boolean) {
  const delay = active ? TIMING.popUp : 0;
  return {
    position: 'absolute', inset: 0, px: 5,
    display: 'flex', alignItems: 'center',
    opacity: active ? 1 : 0,
    transform: active ? 'translateY(0)' : 'translateY(16px)',
    transition: `opacity ${TIMING.popUp}ms ease ${delay}ms, transform ${TIMING.popUp}ms ${EASE} ${delay}ms`,
  } as const;
}

function rosterPopUp(side: Side, theme: ScreenTheme) {
  const subs = side.team.roster?.subs?.trim();
  return (
    <PopUp
      title={`${side.team.name} ROSTER`}
      subtitle={subs ? `SUBS · ${subs}` : undefined}
      colour={side.colour}
      logo={side.logo}
      theme={theme}
    />
  );
}

export function TeamBar({ left, right, theme, ft, popUp, roster1, roster2, popUpMessage }: Props): React.JSX.Element {
  return (
    <Box sx={{
      position: 'absolute', left: 24, right: 24, bottom: EDGE, height: BAR_HEIGHT, zIndex: 3,
      bgcolor: theme.panel, border: `1px solid ${theme.border}`, borderRadius: '16px',
    }}>
      <Box sx={{ ...popUpLayerSx(popUp === 'teams'), justifyContent: 'space-between' }}>
        <TeamPanel side={left} align="left" />
        <Typography sx={{ fontSize: 35 }}>FT{ft}</Typography>
        <TeamPanel side={right} align="right" />
      </Box>

      <Box sx={popUpLayerSx(popUp === 'roster1')}>{rosterPopUp(roster1, theme)}</Box>
      <Box sx={popUpLayerSx(popUp === 'roster2')}>{rosterPopUp(roster2, theme)}</Box>

      <Box sx={popUpLayerSx(popUp === 'message')}>
        <PopUp title={popUpMessage} theme={theme} />
      </Box>
    </Box>
  );
}
