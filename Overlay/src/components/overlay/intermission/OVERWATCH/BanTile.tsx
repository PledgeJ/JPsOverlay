import { Box, Typography } from '@mui/material';
import React from 'react';
import { Side } from '../../theme';

interface Props {
  side: Side;
  hero: string;
}

export function BanTile({ side, hero }: Props): React.JSX.Element {
  return (
    <Box sx={{
      aspectRatio: '1/1', width: 70, flexShrink: 0,
      borderRadius: '8px',
      border: `2px ${hero ? 'solid' : 'dashed'} ${side.colour.main}`,
      bgcolor: `color-mix(in srgb, ${side.colour.main}, black 25%)`,
    }}>
      {hero ? (
        <Box component="img" src={encodeURI(hero)} alt=""
          sx={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
      ) : (
        <Box
          sx={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
      )}

      <Box sx={{
        bgcolor: side.colour.main, textAlign: 'center',
      }}>
        <Typography noWrap sx={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.06em', color: side.colour.text }}>
          {side.team.short_name}
        </Typography>
      </Box>
    </Box>
  );
}
