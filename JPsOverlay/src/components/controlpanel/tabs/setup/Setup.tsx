import { Box, Typography } from "@mui/material";
import { ColourPayload, SetupPayload } from "../../../../types";
import React from 'react'
import { TeamConfig } from "./TeamConfig";
import { invoke } from "@tauri-apps/api/core";
import { Format } from "./Format";


interface SetupProps {
  setupData: SetupPayload | null
  colourData: ColourPayload | null
}

export function Setup({
  setupData,
  colourData,
}: SetupProps): React.JSX.Element {
  const changeName = async (name: string, team: 1|2) => {
    updateSetup('name', team, name)
  }

  const changeLogo = async (url: string, team: 1 | 2) => {
    updateSetup('logo', team, url)
  }

  const updateSetup = async (type: 'logo'|'name', team: 1|2, value: string) => {
    if (!setupData) return;
    const teamKey = team === 1 ? 'team_1' : 'team_2'

    try {
      const newPayload: SetupPayload = {
        ...setupData,
        [teamKey]: {...setupData[teamKey], [type]: value},
      }
      
      await invoke('set_setup', { payload: newPayload });
    } catch (err) {
      console.error('Failed to update setup: ', err)
    }
  }

  const changeColour = async (hex: string, team: 1|2, type: 'main' | 'text') => {
    if (!colourData) return;

    const teamKey = team === 1 ? 'team_1' : 'team_2'

    try {
      const newPayload: ColourPayload = {
        ...colourData,
        main: {
          ...colourData.main,
          [teamKey]: {
            ...colourData.main[teamKey],
            [type]: hex
          }
        }
      }

      await invoke('set_colours', { payload: newPayload })
    } catch (err) {
      console.error('Failed to update colours: ', err)
    }
  }

  if (!setupData || !colourData) 
  {
    return (
      <Typography>NO DATA FROM BACKEND</Typography>
    )
  }

  return (
    <Box 
    sx={{
      display: 'grid', height: '35%', m: 3,
      gridTemplateColumns: 'repeat(2, 1fr)', gap: 3, 
    }}>
      <Format setupData={setupData}/>
      <TeamConfig teamNumber={1} team={setupData.team_1} colours={colourData.main.team_1} 
        onLogoChange={changeLogo} onNameChange={changeName} onColourChange={changeColour}/>
      <TeamConfig teamNumber={2} team={setupData.team_2} colours={colourData.main.team_2} 
        onLogoChange={changeLogo} onNameChange={changeName} onColourChange={changeColour}/>
    </Box>
  )
}