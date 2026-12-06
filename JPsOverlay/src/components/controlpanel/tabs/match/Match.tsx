import { Box } from "@mui/material";
import { MatchPayload, SetupPayload } from "../../../../types";
import React from 'react'


interface SetupProps {
  matchData: MatchPayload | null
}

export function Match({
  matchData,
}: SetupProps): React.JSX.Element {
  return (
    <Box>
      MATCH
    </Box>
  )
}
