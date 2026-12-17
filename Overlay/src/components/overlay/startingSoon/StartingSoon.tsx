import { Box, Typography } from '@mui/material';
import React from 'react';
import { CasterPayload, ColourPayload, OverlayPayload, SetupPayload } from '../../../types';
import { BAR_HEIGHT, buildTheme, EDGE } from '../theme';
import { PopUp } from '../intermission/PopUp';
import { MatchupTeam } from './MatchupTeam';

interface Props {
  setupData: SetupPayload;
  colourData: ColourPayload;
  overlayData: OverlayPayload;
}

const safeLogo = (l: string) => (l?.startsWith('http') ? l : '');

// Not game-specific: works for any game, only uses setup, colours, casters and the pop-up
export default function StartingSoon({
  setupData, colourData, overlayData,
}: Props): React.JSX.Element {
  if (!setupData || !colourData) {
    return <h1>Loading...</h1>;
  }

  const theme = buildTheme(colourData);
  const popup = overlayData?.pop_up;

  return (
    <Box sx={{ width: 1920, height: 1080, position: 'relative', overflow: 'hidden' }}>

      <Box sx={{
        position: 'absolute', top: 0, left: 0, right: 0, bottom: EDGE + BAR_HEIGHT + EDGE,
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 20,
      }}>
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1.5, bgcolor: theme.panel, p:3, px: 10, width: 1450, borderRadius: 3 }}>
          {setupData.title && (
            <Typography sx={{
              fontSize: 84, fontWeight: 800, color: theme.text,
              lineHeight: 1.05, textAlign: 'center', maxWidth: 1600,
            }}>
              {setupData.title}
            </Typography>
          )}

          <Typography sx={{ fontSize: 22, letterSpacing: '0.2em', color: theme.muted }}>
            FIRST TO {setupData.ft}
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <MatchupTeam team={setupData.team_1} colour={colourData.main.team_1} logo={safeLogo(setupData.team_1.logo)} />

          <Box sx={{
            width: 96, height: 96, borderRadius: '50%', flexShrink: 0, mb: 11,
            bgcolor: theme.panel, border: `2px solid ${theme.border}`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Typography sx={{ fontSize: 32, fontWeight: 800, color: theme.text }}>VS</Typography>
          </Box>

          <MatchupTeam team={setupData.team_2} colour={colourData.main.team_2} logo={safeLogo(setupData.team_2.logo)} />
        </Box>
      </Box>

      <Box sx={{
        position: 'absolute', left: 24, right: 24, bottom: EDGE, height: BAR_HEIGHT, px: 5,
        bgcolor: theme.panel, border: `1px solid ${theme.border}`, borderRadius: '16px',
        display: 'flex', alignItems: 'center',
      }}>
        <PopUp title={popup?.show ? popup.message : 'STARTING SOON'} theme={theme} />
      </Box>
    </Box>
  );
}
