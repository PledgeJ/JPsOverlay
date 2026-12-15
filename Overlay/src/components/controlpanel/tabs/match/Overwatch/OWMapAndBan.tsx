import { Typography } from "@mui/material";
import React from 'react'
import { OverwatchMatchData } from "../../../../../types";


interface SetupProps {
  matchData: OverwatchMatchData;
}

export function OWMapAndBan({
  matchData
}: SetupProps): React.JSX.Element {

  return (
    <Typography>Map and Ban</Typography>
  )
}
