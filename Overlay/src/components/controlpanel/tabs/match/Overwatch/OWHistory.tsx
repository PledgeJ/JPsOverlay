import { Box, Typography } from "@mui/material";
import React from 'react'
import { MatchMap, TeamColours } from "../../../../../types";
import { getNameFromPath } from "../../../utilities/HandleNames";
import { SiNamesilo } from "react-icons/si";


interface SetupProps {
  prev: MatchMap[]
  cols: TeamColours
  names: {team_1: string, team_2: string}
}

function Preview({ path, col, map }: { path?: string | null, col: string, map?: boolean }) {
  return (
    <Box
      sx={{
        aspectRatio: map ? '16/9' : '1/1', height: 54, flexShrink: 0,
        borderRadius: '7px', overflowX: 'hidden',
        border: `${path ? 'solid' : 'dashed'} 2px ${col}`,
        display: 'flex', alignItems: 'center', justifyContent: 'center'
      }}
    >
      {path ? (
        <img
          src={path}
          alt="Map"
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      ) : (
        <Typography sx={{color: col, textAlign: 'center'}} variant="caption">BAN</Typography>
      )}
    </Box>
  );
}

export function OWHistory({
  prev, cols, names
}: SetupProps): React.JSX.Element {

  return (
     <Box sx={{ 
      bgcolor: 'var(--colour-card)', borderRadius: 3, border: '1px solid var(--colour-border-line)',
      display: 'flex', flexDirection: 'column', alignItems: 'left', width: '100%', pb: 0.3
    }}>
      <Typography sx={{
        color: 'var(--colour-text-mute)', m: 2, fontSize: 12
      }}> HISTORY </Typography>

      <Box sx={{display: 'flex', flexDirection: 'column', px: 2, gap: 3, height: 155, overflowY: 'scroll'}}>
        {prev.length === 0 && (
          <Box sx={{color: 'var(--colour-text-mute)', width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', pb: 2}}>
            <Typography>No History</Typography>
          </Box>
        )}

        {prev.toReversed().map((map, index) => (
          <Box sx={{display: 'flex', alignItems: 'center', justifyContent: 'space-evenly', my: 1}}>
            <Typography 
              sx={{
                width: 20, bgcolor: map.winner === 1 ? cols.team_1.main : cols.team_2.main,
                p: 2, borderRadius: 3, color: map.winner === 1 ? cols.team_1.text : cols.team_2.text, mr: 3
              }}>
              #{prev.length - index}
            </Typography>
            
            <Box sx={{display: 'flex', alignItems: 'center'}}> 
              <Preview path={map.map} col={map.winner === 1 ? cols.team_1.main : cols.team_2.main} map/>
              <Typography sx={{width: 170, ml: 2}}>{getNameFromPath(map.map)}</Typography>
            </Box>

            <Box
              sx={{
                bgcolor: 'var(--colour-text-mute)', width: 2, height: 50, mx: 2, opacity: 0.4
              }}
            />
            
            <Box sx={{display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
              <Box sx={{display: 'flex', alignItems: 'center', mr: 7, gap: 2}}> 
                <Typography>{names.team_1} Ban:</Typography>
                <Preview path={map.team_1_ban} col={cols.team_1.main} />
              </Box>

              <Box sx={{display: 'flex', alignItems: 'center', gap: 2}}> 
                <Typography>{names.team_2} Ban:</Typography>
                <Preview path={map.team_2_ban} col={cols.team_2.main} />
              </Box>
            </Box>

            <Box
              sx={{
                bgcolor: 'var(--colour-text-mute)', width: 2, height: 50, mx: 2, opacity: 0.4
              }}
            />

            <Typography sx={{width: 80, mr: 2, bgcolor: map.winner === 1 ? cols.team_1.main : cols.team_2.main, p: 1, borderRadius: 3, textAlign: 'center' }}
            >{map.winner === 1 ? names.team_1 : names.team_2} Won</Typography>
          </Box>
        ))}
      </Box>
    </Box>
  )
}
