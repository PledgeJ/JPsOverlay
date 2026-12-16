import { Box, Button, Typography } from "@mui/material";
import React from 'react'
import { MatchData, OverwatchMatchData, TeamColours } from "../../../../../types";
import { OWBan } from "./OWBan";
import { lstat } from "@tauri-apps/plugin-fs";

interface SetupProps {
  matchData: OverwatchMatchData;
  updateMatch: (payload: MatchData) => void;
  names: {team_1: string, team_2: string}
  teamColours: TeamColours
  disable: boolean
}

export function OWBansAndReset({
  matchData, updateMatch, names, teamColours, disable
}: SetupProps): React.JSX.Element {

  const clearMap = () => {
    const newPayload: OverwatchMatchData = {
      ...matchData,
      curr: { map: '', team_1_ban: '', team_2_ban: '', winner: 0 }
    }

    updateMatch(newPayload)
  }

  const reset = () => {
    const newPayload: OverwatchMatchData = {
      ...matchData,
      current_map_index: 1,
      scores: {team_1: 0, team_2: 0},
      curr: { map: '', team_1_ban: '', team_2_ban: '', winner: 0 },
      prev: []
    }

    updateMatch(newPayload)
  }

  const onSelectBan = (ban: string, team: 1|2) => {
    const teamKey = team === 1 ? 'team_1_ban' : 'team_2_ban'

    const newPayload: OverwatchMatchData = {
      ...matchData,
      curr: { ...matchData.curr, [teamKey]: ban }
    }

    updateMatch(newPayload)
  }

  const undo = () => {
    const last = matchData.prev.at(-1); 

    if (!last) return

    const newPayload: OverwatchMatchData = {
      ...matchData,
      scores: {
        team_1: matchData.scores.team_1 - (last.winner === 1 ? 1 : 0), 
        team_2: matchData.scores.team_2 - (last.winner === 2 ? 1 : 0)
      },
      current_map_index: matchData.current_map_index - 1,
      curr: { ...last, winner: 0 },
      prev: [...matchData.prev.slice(0, -1)]
    }

    updateMatch(newPayload)
  }

  return (
    <Box sx={{ 
      bgcolor: 'var(--colour-card)', borderRadius: 3, border: '1px solid var(--colour-border-line)',
      display: 'flex', flexDirection: 'column', alignItems: 'left', pb: 2, width: '80%'
    }}>
      <Typography sx={{
        color: 'var(--colour-text-mute)', m: 2, fontSize: 12
      }}> BANS + RESET </Typography>

      <Box sx={{display: 'flex', flexDirection: 'column', px: 2, gap: 2}}>
        <OWBan name={names.team_1} ban={matchData.curr.team_1_ban} colour={teamColours.team_1.main} onSelectBan={(b: string) => onSelectBan(b, 1)} disable={disable}/>
        <OWBan name={names.team_2} ban={matchData.curr.team_2_ban} colour={teamColours.team_2.main} onSelectBan={(b: string) => onSelectBan(b, 2)} disable={disable}/>

        <Box sx={{width: '100%', height: '100%', display: 'flex', gap: 2}}>
          <Button 
            variant="scene"
            onClick={undo}
            sx={{ height: '100%'}}
            disabled={matchData.scores.team_1 === 0 && matchData.scores.team_2 === 0}
          > UNDO </Button>

          <Button 
            variant="scene"
            onClick={clearMap}
            sx={{ height: '100%', bgcolor: '#9c1010', border: '2px solid #c02222' }}
            disabled={disable}
          > Clear Map </Button>

          <Button 
            variant="scene"
            onClick={reset}
            sx={{ height: '100%', bgcolor: '#9c1010', border: '2px solid #c02222' }}
          > Reset Series </Button>
        </Box>
      </Box>
    </Box>
  )
}
