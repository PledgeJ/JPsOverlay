import { Box, Typography } from '@mui/material';
import React from 'react';
import { Team, TeamColour } from '../../../types';

interface Props {
  team: Team;
  colour: TeamColour;
  logo: string;   // already checked to be a served URL, or ''
}

// One side of the matchup: big logo with the team name underneath
export function MatchupTeam({ team, colour, logo }: Props): React.JSX.Element {
  const dark = `color-mix(in srgb, ${colour.main}, black 25%)`;

  return (
    <Box sx={{ width: 520, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2.5 }}>
      <Box sx={{
        width: 240, height: 240, borderRadius: '16px', overflow: 'hidden',
        border: `6px solid ${colour.main}`, bgcolor: dark, boxSizing: 'border-box',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        {logo ? (
          <Box component="img" src={logo} alt=""
            sx={{ width: '100%', height: '100%', objectFit: 'cover', p: 1.5 }} />
        ) : (
          <Typography sx={{ fontSize: 64, fontWeight: 800, color: colour.text }}>
            {team.short_name}
          </Typography>
        )}
      </Box>

      <Box sx={{
        maxWidth: '100%', height: 64, px: 4, borderRadius: '10px',
        bgcolor: colour.main, display: 'flex', alignItems: 'center',
      }}>
        <Typography noWrap sx={{ fontSize: 36, fontWeight: 800, color: colour.text }}>
          {team.name}
        </Typography>
      </Box>
    </Box>
  );
}
