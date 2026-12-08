import { Box, Button, Typography } from '@mui/material';
import React from 'react';
import { OverlayMode, OverlayPayload, SupportedGame } from '../../types';

import { invoke } from '@tauri-apps/api/core';

interface FooterProps {
  overlayPayload: OverlayPayload | null;
  active_game: SupportedGame | null;
  handleSwapScene: (newMode: OverlayMode) => void;
}

export function Footer({
  overlayPayload,
  active_game,
  handleSwapScene,
}: FooterProps): React.JSX.Element {
  const mode = overlayPayload?.mode

  if (!mode) return <></>;

  let formattedSceneName: string = ''
  switch (mode) {
    case 'map_pool':
      formattedSceneName = 'map pool'
      break
    case 'roster1':
      formattedSceneName = 'roster 1'
      break
    case 'roster2':
      formattedSceneName = 'roster 2'
      break
    default:
      formattedSceneName = mode
  }

  const isQuickAccess = [
    'starting_soon', 'map_screen', 'in_game', 'caster_camera',
    'bans', 'winner'
  ].includes(mode)

  return (
    <Box sx={{ height: '100%', display: 'flex', alignItems: 'center', ml: 3, gap: 1 }}>
      <Typography sx={{ fontSize: 12, color: 'var(--colour-text-mute)', mr: 2 }}>FAST SCENES</Typography>

      <Button 
        variant="scene" color={ mode=='starting_soon' ? 'live' : undefined } 
        onClick={() => handleSwapScene("starting_soon")}
      > STARTING SOON </Button>

      <Button 
        variant="scene" color={ mode=='map_screen' ? 'live' : undefined }
        onClick={() => handleSwapScene("map_screen")}
      > MAP SCREEN </Button>

      <Button 
        variant="scene" color={ mode=='in_game' ? 'live' : undefined } 
        onClick={() => handleSwapScene("in_game")}
      > IN GAME </Button>

      <Button
        variant="scene" color={ mode=='caster_camera' ? 'live' : undefined } 
        onClick={() => handleSwapScene("caster_camera")}
      > Cameras </Button>

      <Button 
        variant="scene" color={ mode=='bans' ? 'live' : undefined } 
        onClick={() => handleSwapScene("bans")}
        disabled={[null, "ROCKET_LEAGUE"].includes(active_game)}
      > BANS </Button>

      <Button 
        variant="scene" color={ mode=='winner' ? 'live' : undefined } 
        onClick={() => handleSwapScene("winner")}
      > WINNER </Button>

      <Typography sx={{ fontSize: 12, color: 'var(--colour-text-mute)', mx: 1, textAlign: 'center' }}>|</Typography>

      <Button 
        variant="scene" color={'live' } 
        sx={{ mr: 1.4, transform: isQuickAccess ? 'translateX(150px)' : 'translateX(0px)', transition: 'transform 0.2s ease-in-out' }} 
      > { isQuickAccess ? "" :formattedSceneName} </Button>

    </Box>
  )
}