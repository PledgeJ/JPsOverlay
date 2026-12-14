import { Box, Button, Typography } from "@mui/material";
import { Modifier } from "../../../../types";
import React from 'react'


interface SetupProps {
  modifiers: Modifier
  handleListenIn: (team: 1|2) => void
  toggleModifier: (mod: 'sides'|'cam') => void
}

export function InGameControlPanel({
  modifiers, handleListenIn, toggleModifier
}: SetupProps): React.JSX.Element {
  return (
    <Box sx={{ 
      bgcolor: 'var(--colour-card)', height: 120, borderRadius: 3, border: '1px solid var(--colour-border-line)',
      display: 'flex', flexDirection: 'column', alignItems: 'left'
    }}>

      <Typography sx={{
        color: 'var(--colour-text-mute)', m: 2, fontSize: 12
      }}>IN GAME</Typography>

      <Box sx={{display: 'flex', justifyContent: 'center', alignItems: 'center', px: 3, gap: 2}}>
        <Button 
          variant="scene" color={ modifiers.listenin.team_1 ? 'active' : undefined } 
          onClick={() => handleListenIn(1)}
        > Team 1 listenin </Button>

        <Button 
          variant="scene" color={ modifiers.listenin.team_2 ? 'active' : undefined } 
          onClick={() => handleListenIn(2)}
        > Team 2 listenin </Button>

        <Button 
          variant="scene" color={ modifiers.in_game_flipped ? 'active' : undefined } 
          onClick={() => toggleModifier('sides')}
        > SWAP SIDES </Button>

        <Button 
          variant="scene" color={ modifiers.in_game_camera ? 'active' : undefined } 
          onClick={() => toggleModifier('cam')}
        > SHOW CASTER CAMERAS </Button>
      </Box>

    </Box>
  )
}
