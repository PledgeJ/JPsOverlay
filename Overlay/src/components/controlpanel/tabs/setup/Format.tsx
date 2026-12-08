import { Box, Button, Typography } from "@mui/material";
import { SetupPayload } from "../../../../types";
import React from 'react'
import { UserInput } from "../../utilities/UserInput";
import { invoke } from "@tauri-apps/api/core";


interface SetupProps {
  setupData: SetupPayload | null
}

export function Format({
  setupData,
}: SetupProps): React.JSX.Element {
  if (!setupData) {
    return (
      <Typography>No data from backend</Typography>
    )
  }

  const updateSetup = async (value: string | number, type: 'title'|'ft') => {
    try {
      const newPayload: SetupPayload = {
        ...setupData,
        [type]: value
      }
      
      await invoke('set_setup', { payload: newPayload });
    } catch (err) {
      console.error('Failed to set title: ', err)
    }
  }

  const handleNum = async (value: number) => {
    if (value < 1 || value > 4) return;

    updateSetup(value, 'ft');
  }
  
  return (
    <Box sx={{
      gridColumn: 'span 2', borderRadius: 3,
      display: 'flex', alignItems: 'center', gap: 2
    }}>
      <Box sx={{ 
        bgcolor: 'var(--colour-card)', height: 130, width: '66%', borderRadius: 3, border: '1px solid var(--colour-border-line)',
        display: 'flex', justifyContent: 'center', alignItems: 'center'
      }}>
        <UserInput label="Title" value={setupData.title} onChange={(e) => updateSetup(e, 'title')} width={480}/>
      </Box>

      <Box sx={{ 
        bgcolor: 'var(--colour-card)', p: 5, borderRadius: 3, border: '1px solid var(--colour-border-line)',
        display: 'flex', alignItems: 'center', justifyContent: 'space-evenly', width: '34%'
      }}>
        <Button variant="scene" sx={{fontSize: 20}} onClick={() => handleNum(setupData.ft - 1)}>-</Button>
        <Typography sx={{ fontSize: 27, width: 130, textAlign: 'center' }}>FT{setupData.ft}</Typography>
        <Button variant="scene" sx={{fontSize: 20}} onClick={() => handleNum(setupData.ft + 1)}>+</Button>
      </Box>
    </Box>
  )
}
