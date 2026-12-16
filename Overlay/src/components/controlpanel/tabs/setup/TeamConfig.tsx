import { Box, Button, Typography } from "@mui/material";
import { Team, TeamColour } from "../../../../types";
import React from 'react'
import { UserInput } from "../../utilities/UserInput";
import { invoke } from "@tauri-apps/api/core";
import { open } from '@tauri-apps/plugin-dialog';

interface SetupProps {
  team: Team
  colours: TeamColour
  teamNumber: 1 | 2
  onNameChange: (type: 'name'|'short_name', name: string, team: 1|2) => void
  onLogoChange: (url: string, team: 1|2) => void
  onColourChange: (hex: string, team: 1|2, type: 'main' | 'text') => void
  onColourReset: (team: 1|2) => void
}

export function TeamConfig({
  team,
  colours,
  teamNumber,
  onNameChange,
  onLogoChange,
  onColourChange,
  onColourReset,
}: SetupProps): React.JSX.Element {
  const browse = async () => {
    const selected = await open({
      multiple: false,
      directory: false,
      filters: [{ name: 'Images', extensions: ['png', 'jpg', 'jpeg', 'webp', 'gif'] }],
    });
    if (typeof selected !== 'string') return; 

    try {
      const url = await invoke<string>('save_logo', {
        src: selected,
        name: `team_${teamNumber}`,
      });
      onLogoChange(url, teamNumber); 
    } catch (e) {
      console.error('Failed to save logo:', e);
    }
  };

  return (
    <Box sx={{
      bgcolor: 'var(--colour-card)', p: 3, display: 'flex', flexDirection: 'column', gap: 3, borderRadius: 3,
      border: `3px solid ${colours.main}`
    }}>
      <Box sx={{display: 'flex', gap: 2}}>
        <UserInput label="Name" value={team.name} onChange={(value) => onNameChange('name', value, teamNumber)} width={'100%'}/>
        <UserInput label="Short" value={team.short_name} onChange={(value) => onNameChange('short_name', value, teamNumber)} width={'22%'} maxLength={5}/>
      </Box>

      <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
        <Box
          sx={{
            width: '20%', flexShrink: 0, aspectRatio: '1/1',
            borderRadius: '7px', overflowX: 'hidden', height: '100%',
            border: `${team.logo ? 'solid' : 'dashed'} 2px var(--colour-text-main)`,
            display: 'flex', alignItems: 'center', justifyContent: 'center', mr: 1
          }}
        >
          {team.logo ? (
            <img
              src={team.logo}
              alt={`${team.name} logo`}
              style={{ width: '100%', height: '100%', objectFit: 'contain' }}
            />
          ) : (
            <Typography variant="caption">LOGO</Typography>
          )}
        </Box>
        
        <Button size="small" variant="scene" onClick={browse} sx={{flex: 'none', minWidth: 0, width: 90}}>
          BROWSE
        </Button>
        <Button
          size="small" variant="scene" color={team.logo ? 'live' : undefined}
          disabled={!(team.logo)}
          onClick={() => onLogoChange("", teamNumber)}
          sx={{flex: 'none', minWidth: 0, width: 90}}
        >
          CLEAR
        </Button>
      </Box>
      
      <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
        <Box
          component="label"
          aria-label="Caster colour"
          sx={{
            width: 40, height: 40, flexShrink: 0, cursor: 'pointer',
            borderRadius: 1, border: 'solid 1.5px var(--colour-text-main)',
            overflow: 'hidden', position: 'relative', bgcolor: colours.main,
          }}
        >
          <input
            type="color"
            value={colours.main}
            onChange={(e) => {onColourChange(e.target.value, teamNumber, 'main')}}
            style={{ position: 'absolute', inset: 0, opacity: 0, cursor: 'pointer' }}
          />
        </Box>

        <Typography>{colours.main}</Typography>

        <Box
          component="label"
          aria-label="Caster colour"
          sx={{
            width: 40, height: 40, flexShrink: 0, cursor: 'pointer',
            borderRadius: 1, border: 'solid 1.5px var(--colour-text-main)',
            overflow: 'hidden', position: 'relative', bgcolor: colours.text, ml: 3,
          }}
        >
          <input
            type="color"
            value={colours.text}
            onChange={(e) => {onColourChange(e.target.value, teamNumber, 'text')}}
            style={{ position: 'absolute', inset: 0, opacity: 0, cursor: 'pointer' }}
          />
        </Box>

        <Typography sx={{mr: 4}}>{colours.text}</Typography>
        
        <Button size="small" variant="scene" onClick={() => onColourReset(teamNumber)}>
          RESET COLOURS
        </Button>
      </Box>

    </Box>
  )
}
