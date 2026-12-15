import { Typography } from "@mui/material";
import React from 'react'
import { OverwatchMatchData } from "../../../../../types";


interface SetupProps {
  matchData: OverwatchMatchData;
}

export function OWHistory({
  matchData
}: SetupProps): React.JSX.Element {

  return (
    <Typography>History</Typography>
  )
}
