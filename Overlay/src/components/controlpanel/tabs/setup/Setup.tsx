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
  const changeName = async (type: 'name'|'short_name', name: string, team: 1|2) => {
    updateSetup(type, team, name)
  }

  const changeLogo = async (url: string, team: 1 | 2) => {
    updateSetup('logo', team, url)
  }

  const updateSetup = async (type: 'logo'|'name'|'short_name', team: 1|2, value: string) => {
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

  const updateColours = async (newPayload: ColourPayload) => {
    if (!newPayload) return;

    try {
      await invoke('set_colours', { payload: newPayload })
    } catch (err) {
      console.error('Failed to update colours: ', err)
    }
  }

  const changeColour = async (hex: string, team: 1|2, type: 'main' | 'text') => {
    if (!colourData) return;

    const teamKey = team === 1 ? 'team_1' : 'team_2'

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
    
    updateColours(newPayload)
  }

  const resetTeamColour = async (team: 1|2) => {
    if (!colourData) return;

    let newPayload: ColourPayload;

    if (team === 1) {
       newPayload = {
        ...colourData,
        main: {
          ...colourData.main,
          team_1: {
            main: '#ec8dce',
            text: '#e0e0e0'
          }
        }
      }
    } else {
      newPayload = {
        ...colourData,
        main: {
          ...colourData.main,
          team_2: {
            main: '#c21e3f',
            text: '#e0e0e0'
          }
        }
      }
    }
    
    updateColours(newPayload)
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
      display: 'grid', height: '35%', m: 2,
      gridTemplateColumns: 'repeat(2, 1fr)', gap: 3, 
    }}>
      <Format setupData={setupData}/>
      <TeamConfig teamNumber={1} team={setupData.team_1} colours={colourData.main.team_1} 
        onLogoChange={changeLogo} onNameChange={changeName} onColourChange={changeColour} onColourReset={resetTeamColour}/>
      <TeamConfig teamNumber={2} team={setupData.team_2} colours={colourData.main.team_2} 
        onLogoChange={changeLogo} onNameChange={changeName} onColourChange={changeColour} onColourReset={resetTeamColour}/>
    </Box>
  )
}