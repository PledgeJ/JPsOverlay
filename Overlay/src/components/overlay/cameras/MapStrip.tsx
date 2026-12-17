import { Box, Typography } from '@mui/material';
import React from 'react';
import { ScreenTheme, Side } from './theme';
import { OverwatchMatchData } from '../../../types';
import { shortenMap } from '../../../models/OVERWATCH/OWMapList';
import { getNameFromPath } from '../../controlpanel/utilities/HandleNames';

interface Props {
  matchData: OverwatchMatchData;
  ft: number;
  team1: Side;
  team2: Side;
  theme: ScreenTheme;
}

export function MapStrip({ matchData, ft, team1, team2, theme }: Props): React.JSX.Element {
  const slots: React.ReactNode[] = [];

  for (let i = 0; i < ft * 2 - 1; i++) {
    const done = matchData.prev[i];
    const isCurrent = i === matchData.prev.length;
    const rawMap = done?.map || (isCurrent ? matchData.curr.map : '');

    let label = rawMap ? (ft < 4 ? getNameFromPath(rawMap) : shortenMap(getNameFromPath(rawMap))) : `MAP ${i + 1}`;

    let sx: object;

    if (done) {
      const winner = done.winner === 1 ? team1 : team2;
      sx = { bgcolor: winner.colour.main, color: winner.colour.text, border: '2px solid transparent' };
      label += `  ||  ${winner.team.short_name}`
    } else if (isCurrent) {
      sx = { bgcolor: theme.panel, color: theme.text, border: `2px solid ${theme.accent}` };
    } else {
      sx = { bgcolor: theme.panel, color: theme.muted, border: '2px solid transparent', opacity: 0.55 };
    }

    slots.push(
      <Box key={i} sx={{
        flex: 1, height: 44, borderRadius: '10px', px: 2,
        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1.25,
        transition: 'background-color 0.4s ease, border-color 0.4s ease, opacity 0.4s ease',
        ...sx,
      }}>
        <Typography sx={{ fontSize: 18, fontWeight: 500 }} noWrap>{label}</Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ position: 'absolute', top: 28, left: 24, right: 24, display: 'flex', gap: 2 }}>
      {slots}
    </Box>
  );
}
