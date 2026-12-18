import { Box } from '@mui/material';
import { keyframes } from '@emotion/react';
import React from 'react';
import { BackgroundColour } from '../../types';
import { WIPE_DURATION } from './usePageWipe';

interface Props {
  wipeId: number;   
  colours: BackgroundColour;
}

const SKEW = -20;

function stripes(c: BackgroundColour) {
  return [
    { width: 40, colour: c.tertiary },
    { width: 20, colour: 'transparent' },
    { width: 80, colour: c.secondary },
    { width: 20, colour: 'transparent' },
    { width: 140, colour: c.accent },
    { width: 20, colour: 'transparent' },
    { width: 2600, colour: c.main },
    { width: 20, colour: 'transparent' },
    { width: 140, colour: c.accent },
    { width: 20, colour: 'transparent' },
    { width: 80, colour: c.secondary },
    { width: 20, colour: 'transparent' },
    { width: 40, colour: c.tertiary },
  ];
}

const sweep = keyframes`
  0%   { transform: translateX(-3500px) skewX(${SKEW}deg); animation-timing-function: cubic-bezier(0.7, 0, 0.3, 1); }
  40%  { transform: translateX(-660px)  skewX(${SKEW}deg); }
  55%  { transform: translateX(-660px)  skewX(${SKEW}deg); animation-timing-function: cubic-bezier(0.7, 0, 0.3, 1); }
  100% { transform: translateX(2200px)  skewX(${SKEW}deg); }
`;

export function PageWipe({ wipeId, colours }: Props): React.JSX.Element | null {
  if (wipeId === 0) return null;

  return (
    <Box sx={{ position: 'fixed', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 1000 }}>
      <Box
        key={wipeId}
        sx={{
          position: 'absolute', top: 0, left: 0, height: 1080,
          display: 'flex', transformOrigin: 'center',
          animation: `${sweep} ${WIPE_DURATION}ms both`,
        }}
      >
        {stripes(colours).map((s, i) => (
          <Box key={i} sx={{ width: s.width, height: '100%', flexShrink: 0, bgcolor: s.colour }} />
        ))}
      </Box>
    </Box>
  );
}
