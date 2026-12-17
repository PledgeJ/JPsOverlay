import { Box } from '@mui/material';
import React from 'react';
import { buildTheme, Side } from './theme';
import { MapStrip } from './MapStrip';
import { CameraGrid } from './CameraGrid';
import { TeamBar } from './TeamBar';
import { CasterPayload, ColourPayload, OverlayPayload, OverwatchMatchData, SetupPayload } from '../../../types';

interface Props {
  matchData: OverwatchMatchData;
  colourData: ColourPayload;
  casterData: CasterPayload;
  overlayData: OverlayPayload;
  setupData: SetupPayload;
}

const safeLogo = (l: string) => (l?.startsWith('http') ? l : '');

export default function OWCasterScreen({
  matchData, colourData, casterData, overlayData, setupData,
}: Props): React.JSX.Element {
  if (!matchData || !colourData || !setupData || !overlayData) {
    return <h1>Loading...</h1>;
  }

  const theme = buildTheme(colourData);

  // Main colours belong to the team, so they move with it when sides are flipped
  const team1: Side = {
    team: setupData.team_1, score: matchData.scores.team_1, ban: matchData.curr.team_1_ban,
    logo: safeLogo(setupData.team_1.logo), colour: colourData.main.team_1,
  };
  const team2: Side = {
    team: setupData.team_2, score: matchData.scores.team_2, ban: matchData.curr.team_2_ban,
    logo: safeLogo(setupData.team_2.logo), colour: colourData.main.team_2,
  };


  return (
    <Box sx={{ width: 1920, height: 1080, position: 'relative', overflow: 'hidden' }}>
      <MapStrip matchData={matchData} ft={setupData.ft} team1={team1} team2={team2} theme={theme} />
      <CameraGrid casterData={casterData} frameColour={theme.frame} />
      <TeamBar left={team1} right={team2} theme={theme} ft={setupData.ft} popup={overlayData.pop_up} />
    </Box>
  );
}
