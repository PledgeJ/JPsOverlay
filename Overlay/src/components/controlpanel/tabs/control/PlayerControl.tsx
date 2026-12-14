import { Autocomplete, Box, Button, Checkbox, FormControl, Select, TextField, Typography } from "@mui/material";
import { OverlayMode, OverlayPayload, Roster, RosterPlayer, SupportedGame } from "../../../../types";
import React, { useState } from 'react'
import { PlayerConfig } from "../roster/PlayerConfig";


interface SetupProps {
  currentGame: SupportedGame
  overlayData: OverlayPayload
  changePlayer: (value: string | boolean, type: 'name'|'role'|'hero'|'mvp') => void
  players: RosterPlayer[]
  handleSwapScene: (newMode: OverlayMode) => void;
}

export function PlayerControl({
  currentGame, overlayData, changePlayer, players, handleSwapScene
}: SetupProps): React.JSX.Element {
  return (
    <Box sx={{ 
      bgcolor: 'var(--colour-card)', borderRadius: 3, border: '1px solid var(--colour-border-line)',
      display: 'flex', flexDirection: 'column', alignItems: 'left'
    }}>
      <PlayerConfig i={-1} player={overlayData.player} currentGame={currentGame}
        nameChange={(n) => changePlayer(n, 'name')}
        heroChange={(h) => changePlayer(h, 'hero')}
        roleChange={(r) => changePlayer(r, 'role')}
        removeBorder
      />

      <Box sx={{display: 'flex', alignItems: 'center', ml: 1, mr: 2, my: 1.5, justifyContent: 'space-between'}}>
        <Box sx={{display: 'flex', alignItems: 'center'}}>
          <Checkbox value={overlayData.player.mvp} onChange={(_, checked) => changePlayer(checked, 'mvp')}/>
          <Typography>MVP</Typography>
        </Box>

        {/* <FormControl fullWidth>
          <Select
            id="hero-select"
            value={}
            onChange={(e) => set}
          >
            {game == "OVERWATCH" && 
              OW_HEROES.map((i) => (
                <MenuItem key={i} value={`/OVERWATCH/heroPortrait/${i}.webp`}>{i}</MenuItem>
              ))
            }
          </Select>
        </FormControl> */}
        <Box>
          <Button 
            variant="scene" color={ overlayData.mode=='player' ? 'live' : undefined } 
            onClick={() => handleSwapScene("player")}
          > SHOW PLAYER SCREEN </Button>
        </Box>
      </Box>
    </Box>
  )
}
