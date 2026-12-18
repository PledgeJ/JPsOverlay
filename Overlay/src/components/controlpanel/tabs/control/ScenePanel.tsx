import { Box, Button, Typography } from "@mui/material";
import { OverlayMode } from "../../../../types";
import React from 'react'


interface SetupProps {
  mode: OverlayMode | null
  handleSwapScene: (newMode: OverlayMode) => void;
}

export function ScenePanel({
  mode, handleSwapScene
}: SetupProps): React.JSX.Element {
  return (
    <Box sx={{ 
      bgcolor: 'var(--colour-card)', height: '100%', borderRadius: 3, border: '1px solid var(--colour-border-line)',
      display: 'flex', flexDirection: 'column', alignItems: 'left'
    }}>

      <Typography sx={{
        color: 'var(--colour-text-mute)', m: 2, fontSize: 12
      }}>SCENES</Typography>

      <Box sx={{display: 'flex', flexDirection: 'column', height: '100%', px: 3, pb: 3, gap: 2}}>
        <Button 
          variant="scene" color={ mode=='roster1' ? 'live' : undefined } 
          onClick={() => handleSwapScene("roster1")}
        > ROSTER 1 </Button>

        <Button 
          variant="scene" color={ mode=='roster2' ? 'live' : undefined } 
          onClick={() => handleSwapScene("roster2")}
        > ROSTER 2 </Button>

        <Button 
          variant="scene" color={ mode=='map_pool' ? 'live' : undefined } 
          onClick={() => handleSwapScene("map_pool")}
          disabled
        > MAP POOL </Button>
      </Box>

    </Box>
  )
}
