import { Box } from "@mui/material";
import React from 'react'
import { MatchData, OverwatchMatchData, TeamColours } from "../../../../../types";
import { OWMapPick } from "./OWMapPick";
import { OWBansAndReset } from "./OWBansAndReset";
import { OWHistory } from "./OWHistory";

interface SetupProps {
  matchData: OverwatchMatchData;
  teamColours: TeamColours
  updateMatch: (payload: MatchData) => void;
  names: {team_1: string, team_2: string }
  ft: number
}

export function OverwatchMatch({
  matchData, updateMatch, teamColours, names, ft
}: SetupProps): React.JSX.Element {

  const disable = matchData.scores.team_1 === ft || matchData.scores.team_2 === ft

  return (
    <Box sx={{
      display: 'flex', flexDirection: 'column', gap: 2, width: '100%'
    }}>
      <Box sx={{ display: 'flex', gap: 2, width: '100%' }}>
        <OWMapPick matchData={matchData} updateMatch={updateMatch} teamColours={teamColours} names={names} disable={disable}/>
        <OWBansAndReset matchData={matchData} updateMatch={updateMatch} names={names} teamColours={teamColours} disable={disable}/>
      </Box>
      
      <OWHistory prev={matchData.prev} cols={teamColours} names={names}/>
    </Box>
  )
}
