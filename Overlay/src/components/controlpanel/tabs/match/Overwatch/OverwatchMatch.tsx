import { Box } from "@mui/material";
import React from 'react'
import { MatchData, OverwatchMatchData } from "../../../../../types";
import { OWMapAndBan } from "./OWMapAndBan";

interface SetupProps {
  matchData: OverwatchMatchData;
  updateMatch: (payload: MatchData) => void;
}

export function OverwatchMatch({
  matchData, updateMatch
}: SetupProps): React.JSX.Element {

  return (
    <Box>
      
      <OWMapAndBan matchData={matchData} />
    </Box>
  )
}
