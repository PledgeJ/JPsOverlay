import { Box } from '@mui/material';
import React from 'react';
import { PopUpMode, IntermissionPage, buildTheme, Side } from '../theme';
import { CameraGrid } from './CameraGrid';
import { RosterPanel } from './RosterPanel';
import { TeamBar } from './TeamBar';
import { CasterPayload, ColourPayload, OverlayPayload, OverwatchMatchData, SetupPayload } from '../../../types';
import { MapStrip } from './OVERWATCH/MapStrip';

interface Props {
  view: IntermissionPage;
  matchData: OverwatchMatchData;
  colourData: ColourPayload;
  casterData: CasterPayload;
  overlayData: OverlayPayload;
  setupData: SetupPayload;
}

const safeLogo = (l: string) => (l?.startsWith('http') ? l : '');

export default function OWIntermission({
  view, matchData, colourData, casterData, overlayData, setupData,
}: Props): React.JSX.Element {
  if (!matchData || !colourData || !setupData || !overlayData) {
    return <h1>Loading...</h1>;
  }

  const theme = buildTheme(colourData);

  const team1: Side = {
    team: setupData.team_1, score: matchData.scores.team_1, ban: matchData.curr.team_1_ban,
    logo: safeLogo(setupData.team_1.logo), colour: colourData.main.team_1,
  };
  const team2: Side = {
    team: setupData.team_2, score: matchData.scores.team_2, ban: matchData.curr.team_2_ban,
    logo: safeLogo(setupData.team_2.logo), colour: colourData.main.team_2,
  };

  // The pop-up takes over the bar on any of these screens, then a roster title, otherwise the teams
  const popup = overlayData.pop_up;
  const popUpMode: PopUpMode =
    popup?.show ? 'message' :
    view === 'roster1' ? 'roster1' :
    view === 'roster2' ? 'roster2' :
    'teams';

  return (
    <Box sx={{ width: 1920, height: 1080, position: 'relative', overflow: 'hidden' }}>
      <CameraGrid casterData={casterData} frameColour={theme.frame} view={view} />
      <MapStrip
        matchData={matchData} ft={setupData.ft} team1={team1} team2={team2}
        theme={theme} view={view}
      />
      <RosterPanel side={team1} active={view === 'roster1'} />
      <RosterPanel side={team2} active={view === 'roster2'} />
      <TeamBar
        left={team1} right={team2} theme={theme} ft={setupData.ft}
        popUp={popUpMode} roster1={team1} roster2={team2} popUpMessage={popup?.message ?? ''}
      />
    </Box>
  );
}
