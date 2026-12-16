import { Box, Button, Typography } from "@mui/material";
import React from 'react'
import { MatchData, OverwatchMatchData, TeamColours } from "../../../../../types";
import { MapSelect } from "../../../utilities/MapSelect";

interface SetupProps {
  matchData: OverwatchMatchData;
  updateMatch: (payload: MatchData) => void;
  teamColours: TeamColours,
  names: {team_1: string, team_2: string}
  disable: boolean
}

function Preview({ path }: { path?: string | null }) {
  return (
    <Box
      sx={{
        width: '35%', height: '183px', flexShrink: 0,
        borderRadius: '7px', overflowX: 'hidden',
        border: `${path ? 'solid' : 'dashed'} 2px var(--colour-text-main)`,
        display: 'flex', alignItems: 'center', justifyContent: 'center'
      }}
    >
      {path ? (
        <img
          src={path}
          alt="Hero"
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      ) : (
        <Typography variant="caption">No map selected</Typography>
      )}
    </Box>
  );
}

export function OWMapPick({
  matchData, updateMatch, teamColours, names, disable
}: SetupProps): React.JSX.Element {

  const selectMap = (map: string) => {
    const newPayload: OverwatchMatchData = {
      ...matchData,
      curr: { ...matchData.curr, map: map }
    }

    updateMatch(newPayload)
  }

  const setWinner = (winner: 1|2) => {
    if (!matchData.curr.map) return;

    const teamKey = winner === 1 ? 'team_1' : 'team_2'

    const newPayload: OverwatchMatchData = {
      ...matchData,
      current_map_index: matchData.current_map_index + 1,
      scores: {
        ...matchData.scores,
        [teamKey]: matchData.scores[teamKey] + 1
      },
      prev: [...matchData.prev, {...matchData.curr, winner: winner} ],
      curr: { map: '', team_1_ban: '', team_2_ban: '', winner: 0 }
    }

    console.log("Incremented index to: ", newPayload.current_map_index)
    console.log(newPayload)

    updateMatch(newPayload)
  }

  return (
    <Box sx={{ 
      bgcolor: 'var(--colour-card)', borderRadius: 3, border: '1px solid var(--colour-border-line)',
      display: 'flex', flexDirection: 'column', alignItems: 'left', pb: 2, width: '100%', position: 'relative'
    }}>
      <Typography sx={{
        color: 'var(--colour-text-mute)', m: 2, fontSize: 12
      }}> MAP {matchData.current_map_index} - CURRENT </Typography>

        <Box sx={{ display: 'flex', gap: 1.5, mx: 2 }}>
          <Preview path={matchData.curr.map} />

          <Box sx={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 1, justifyContent: 'space-evenly' }}>
            <MapSelect map={matchData.curr.map} onChange={selectMap} game={"OVERWATCH"} disabled={disable}/>

            <Box sx={{width: '100%', height: '100%', display: 'flex', gap: 2}}>
              <Button 
                variant="scene"
                onClick={() => setWinner(1)}
                sx={{ height: '100%',border: `3px solid ${teamColours.team_1.main}` }}
                disabled={disable}
              > {names.team_1} Wins </Button>

              <Button 
                variant="scene"
                onClick={() => setWinner(2)}
                sx={{ height: '100%', border: `3px solid ${teamColours.team_2.main}` }}
                disabled={disable}
              > {names.team_2} Wins </Button>
            </Box>
          </Box>
        </Box>
      
    </Box>
  )
}
