import { Box, Typography } from '@mui/material';
import React from 'react';
import { TeamColour } from '../../../types';
import { ScreenTheme } from '../theme';
import { TeamPicture } from '../TeamPicture';

interface Props {
  title: string;
  subtitle?: string;
  colour?: TeamColour;   // team colours for a roster, none for the pop-up
  logo?: string;
  theme: ScreenTheme;
}

// Pop-up that replaces the team info in the bottom bar (used for the pop-up message and roster titles)
export function PopUp({ title, subtitle, colour, logo, theme }: Props): React.JSX.Element {
  return (
    <Box sx={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 2.5 }}>
      {logo && colour && (
        <Box sx={{
          scale: 1.2
        }}>
          <TeamPicture path={logo} colour={colour.main} />
        </Box>
      )}

      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 0.5, minWidth: 0 }}>
        <Box sx={{
          height: 64, px: 4, borderRadius: 1, maxWidth: 1500,
          display: 'flex', alignItems: 'center',
          ...(colour
            ? { bgcolor: colour.main }
            : { border: `none` }),
        }}>
          <Typography noWrap sx={{
            fontSize: 40, fontWeight: 800, letterSpacing: '0.02em',
            color: colour ? colour.text : theme.text,
          }}>
            {title}
          </Typography>
        </Box>

        {subtitle && (
          <Typography noWrap sx={{ fontSize: 16, letterSpacing: '0.12em', color: theme.muted }}>
            {subtitle}
          </Typography>
        )}
      </Box>

      {logo && colour && (
        <Box sx={{
          scale: 1.2
        }}>
          <TeamPicture path={logo} colour={colour.main} />
        </Box>
      )}
    </Box>
  );
}
