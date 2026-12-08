import { Box, Button, FormControl, IconButton, MenuItem, Select, Typography } from '@mui/material';
import React from 'react';
import { open } from '@tauri-apps/plugin-dialog';
import { convertFileSrc } from '@tauri-apps/api/core';
import { Caster, RosterPlayer, SupportedGame } from '../../../../types';
import { UserInput } from '../../utilities/UserInput';

import { ImCross } from "react-icons/im";
import { HeroSelect } from '../../utilities/HeroSelect';

interface Props {
  player: RosterPlayer
  i: number;
  nameChange: (name: string, index: number) => void
  heroChange: (hero: string, index: number) => void
  roleChange: (role: string, index: number) => void
  currentGame: SupportedGame
  onRemove: (index: number) => void
}

function Preview({ path, game }: { path?: string | null, game: SupportedGame }) {
  // let formattedPath = `/${game}/heroPortrait/${path}.webp`
  console.log(path)
  return (
    <Box
      sx={{
        width: '35%', height: '183px', flexShrink: 0,
        borderRadius: '7px', overflowX: 'hidden',
        border: `${path ? 'solid' : 'dashed'} 1px var(--colour-text-main)`,
        display: 'flex', alignItems: 'center', justifyContent: 'center'
      }}
    >
      {path ? (
        <img
          src={path}
          alt="Hero"
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      ) : 
      // url ? (
      //   <iframe
      //     src={url}
      //     allow="autoplay; fullscreen; picture-in-picture"
      //     style={{ width: '100%', height: '100%', border: 'none' }}
      //   />
      // ) : 
      (
        <Typography variant="caption">No hero</Typography>
      )}
    </Box>
  );
}

export function PlayerConfig({
  player, 
  nameChange, heroChange, 
  roleChange,
  i, onRemove, currentGame
}: Props): React.JSX.Element {
  return (
    <Box sx={{
      border: 'solid 1.5px var(--colour-border-line)', borderRadius: 3, position: 'relative',
      p: 1.5, display: 'flex', flexDirection: 'column', gap: 1.5, bgcolor: 'var(--colour-card)', height: '188px'
    }}>
      <Box sx={{ display: 'flex', gap: 1.5 }}>
        <Preview path={player.hero} game={currentGame}/>

        <Box sx={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 1 }}>
          <UserInput label="Name" value={player.name} onChange={(value) => nameChange(value, i)} width={270}/>
          <UserInput label="Role" value={player.role} onChange={(value) => roleChange(value, i)} width={270}/>
          <Box sx={{ minWidth: 156}}>
            <HeroSelect hero={player.hero} onChange={(value) => heroChange(value, i)} game={currentGame}/>
          </Box>
        </Box>
      </Box>

      <IconButton
        aria-label="Remove caster"
        onClick={() => onRemove(i)}
        size="small"
        sx={{
          position: 'absolute', top: -12, right: -12,
          width: 24, height: 24, fontSize: 14,
          bgcolor: 'var(--colour-background, #0f1117)',
          border: 'solid 1.5px var(--colour-text-main)',
          color: 'var(--colour-text-main)',
          '&:hover': { bgcolor: 'error.main', borderColor: 'error.main', color: '#fff' },
        }}
      >
        <ImCross/>
      </IconButton>

    </Box>
  );
}