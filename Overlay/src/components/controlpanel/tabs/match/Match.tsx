import { Box, Typography } from "@mui/material";
import { ColourPayload, MatchData, MatchPayload, OverlayPayload, OverwatchMatchData, SetupPayload, SupportedGame } from "../../../../types";
import React from 'react'
import { OverwatchMatch } from "./Overwatch/OverwatchMatch";
import { invoke } from "@tauri-apps/api/core";
import { TeamInfo } from "./TeamInfo";


interface SetupProps {
  game: SupportedGame
  matchData: MatchPayload
  colourData: ColourPayload
  setupData: SetupPayload
  overlayData: OverlayPayload
}

export function Match({
  matchData, game, colourData, setupData, overlayData
}: SetupProps): React.JSX.Element {
  const updateMatch = async (payload: MatchData, game: SupportedGame) => {
    try {
      console.log()
      await invoke('set_match_data', { payload });
    } catch (err) {
      console.error(`Failed to update matchData (${game}): ${err}`);
    }
  }

  const fetchMatchPage = () => {
    switch (game) {
      case "OVERWATCH":
        return <OverwatchMatch
                 matchData={matchData as OverwatchMatchData} 
                 updateMatch={(p) => updateMatch(p, "OVERWATCH")}
                 teamColours={colourData.main}
                 names={{ team_1: setupData.team_1.short_name, team_2: setupData.team_2.short_name }}
                 ft={setupData.ft}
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
      <TeamInfo
        team1={{
          score: matchData.scores.team_1, 
          name: setupData.team_1.name,
          colourMain: colourData.main.team_1.main,
          colourText: colourData.main.team_1.text,
          listenin: overlayData.modifier.listenin.team_1
        }}
        team2={{
          score: matchData.scores.team_2, 
          name: setupData.team_2.name,
          colourMain: colourData.main.team_2.main,
          colourText: colourData.main.team_2.text,
          listenin: overlayData.modifier.listenin.team_2
        }}
        isFlipped={overlayData.modifier.in_game_flipped}
      />
      <Box sx={{m: 2, flex: 1}}>
        {fetchMatchPage()}
      </Box>
    </Box>
  )
  
}
