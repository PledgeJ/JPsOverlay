import { Box, Typography } from "@mui/material";
import React from 'react'
import { CasterPayload, ColourPayload, MatchPayload, OverlayPayload, OverwatchMatchData, SetupPayload, SupportedGame } from "../../../types";
import OWGameOverlay from "./OWGameOverlay";


interface SetupProps {
  game: SupportedGame
  matchData: MatchPayload
  colourData: ColourPayload
  setupData: SetupPayload
  overlayData: OverlayPayload
  casterData: CasterPayload
}

export function InGame({
  matchData, game, colourData, setupData, overlayData, casterData
}: SetupProps): React.JSX.Element {
  const fetchInGameOverlay = () => {
    switch (game) {
      case "OVERWATCH":
        return <OWGameOverlay 
                matchData={matchData as OverwatchMatchData}
                colourData={colourData}
                casterData={casterData}
                overlayData={overlayData}
                setupData={setupData}
              />
      default:
        return <Typography>Somehow you've made it here :O</Typography>
    }
  }

  if (!game) {
    return (
      <Typography>Cannot fetch specific game data</Typography>
    )
  }
  
  return (
    <Box>
      {fetchInGameOverlay()}
    </Box>
  )
  
}
