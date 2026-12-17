import { Box, Typography } from '@mui/material';
import React from 'react';
import { Side } from '../theme';

interface Props {
  side: Side;
}

export function WinnerBadge({ side }: Props): React.JSX.Element {
  return (
    <Box sx={{
      width: '55%', maxWidth: 200, aspectRatio: '1 / 1',
      borderRadius: '12px', overflow: 'hidden',
      border: `3px solid ${side.colour.main}`,
      bgcolor: `color-mix(in srgb, ${side.colour.main}, black 25%)`,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
    }}>
      {side.logo ? (
        <Box component="img" src={side.logo} alt=""
          sx={{ width: '100%', height: '100%', objectFit: 'contain', p: 1 }} />
      ) : (
        <Typography sx={{ fontSize: 40, fontWeight: 800, color: side.colour.text }}>
          {side.team.short_name}
        </Typography>
      )}
    </Box>
  );
}
