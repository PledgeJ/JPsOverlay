import { Box, Typography } from '@mui/material';
import React from 'react';
import { Side } from './theme';
import { TeamPicture } from '../TeamPicture';

const SCALE = 1.3;

interface Props {
  side: Side;
  align: 'left' | 'right';
}

// Same team block as OWGameOverlay: logo, name, ban, score (mirrored on the right)
export function TeamPanel({ side, align }: Props): React.JSX.Element {
  const isLeft = align === 'left';

  const name = (
    <Box
      sx={{
        backgroundColor: side.colour.main,
        height: 55,
        display: 'flex',
        alignItems: 'center',
        px: 2,
        borderRadius: 1,
        ...(isLeft ? { mr: 1 } : { ml: 1 }),
      }}
    >
      <Typography variant='h5'
        sx={{
          width: 303 + (side.ban === '' ? 63 : 0) + (side.logo === '' ? 63 : 0),
          color: side.colour.text, textAlign: isLeft ? 'left' : 'right',
          transition: 'width 0.5s ease', fontWeight: 800,
        }}>
        {side.team.name}
      </Typography>
    </Box>
  );

  const score = (
    <Box
      sx={{
        backgroundColor: `color-mix(in srgb, ${side.colour.main}, black 25%)`,
        height: 55,
        display: 'flex',
        alignItems: 'center',
        borderRadius: 1,
      }}
    >
      <Typography variant='h5' sx={{ width: 55, color: side.colour.text, textAlign: 'center', fontSize: 40 }}>
        {side.score}
      </Typography>
    </Box>
  );

  const logo = <TeamPicture path={side.logo} colour={side.colour.main} side={align} />;
  const ban = <TeamPicture path={side.ban} colour={side.colour.main} side={align} />;

  return (
    <Box sx={{
      display: 'flex', alignItems: 'center',
      // Scale everything (including TeamPicture's fixed sizes) from the outer edge so it stays inside the bar
      transform: `scale(${SCALE})`,
      transformOrigin: isLeft ? 'left center' : 'right center',
    }}>
      {isLeft ? (
        <>{logo}{name}{ban}{score}</>
      ) : (
        <>{score}{ban}{name}{logo}</>
      )}
    </Box>
  );
}
