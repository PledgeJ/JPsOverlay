import { Box } from "@mui/material";
import { SetupPayload } from "../../../types";
import React from 'react'


interface SetupProps {
  setupData: SetupPayload | null
}

export function Control({
  setupData,
}: SetupProps): React.JSX.Element {
  return (
    <Box>
      SETUP
    </Box>
  )
}
