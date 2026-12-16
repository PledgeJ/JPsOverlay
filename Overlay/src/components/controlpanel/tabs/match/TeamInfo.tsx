import { Box, Typography } from "@mui/material";
import React from 'react'
import { FaMicrophone } from "react-icons/fa";


interface SetupProps {
  team1: {score: number, name: string, colourMain: string, colourText: string, listenin: boolean}
  team2: {score: number, name: string, colourMain: string, colourText: string, listenin: boolean}
  isFlipped: boolean
}

export function TeamInfo({
  team1, team2, isFlipped
}: SetupProps): React.JSX.Element {
  const left = isFlipped ? team2 : team1
  const right = isFlipped ? team1 : team2

  return (
    <Box sx={{margin: 3.5, display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
      <Box sx={{ display: 'flex', alignItems: 'center' }}>
        {/* Team1 Name */}
        <Box
          sx={{
            backgroundColor: left.colourMain,
            height: 55,
            display: 'flex',
            alignItems: 'center',
            pl: 2,
            borderRadius: 1,
            mr: 1
          }}
        >
          <Typography variant='h5' sx={{width: 303, color: left.colourText, transition: 'width 0.5s ease',}}>{left.name}</Typography>
        </Box>

        {/* Team1 Score */}
        <Box
          sx={{
            backgroundColor: `color-mix(in srgb, ${left.colourMain}, black 25%)`,
            height: 55,
            display: 'flex',
            alignItems: 'center',
            borderRadius: 1,
            mr: 1,
            zIndex: 1
          }}
        >
          <Typography variant='h5' sx={{width: 55, color: left.colourText, textAlign: 'center', fontSize: 40}}>{left.score}</Typography>
        </Box>
        
        {/* Team1 listen in */}
        <Box sx={{
          display: 'flex', 
          justifyContent: 'center',
          alignItems: 'center', 
          padding: 1, 
          backgroundColor: left.colourMain, 
          borderRadius: 1,
          transform: left.listenin ? 'translateX(0)' : 'translateX(-50px)',
          transition: 'transform 0.3s ease',
        }}>
          <FaMicrophone size={25}/>
        </Box>
      </Box>

      <Box sx={{ display: 'flex', alignItems: 'center' }}>
        {/* Team2 listen in */}
        <Box sx={{
          display: 'flex', 
          justifyContent: 'center',
          alignItems: 'center', 
          padding: 1, 
          backgroundColor: right.colourMain, 
          borderRadius: 1,
          transform: right.listenin ? 'translateX(0)' : 'translateX(50px)',
          transition: 'transform 0.3s ease',
        }}>
          <FaMicrophone size={25}/>
        </Box>

        {/* Team2 Score */}
        <Box
          sx={{
            backgroundColor: `color-mix(in srgb, ${right.colourMain}, black 25%)`,
            height: 55,
            display: 'flex',
            alignItems: 'center',
            borderRadius: 1,
            ml: 1,
            zIndex: 1
          }}
        >
          <Typography variant='h5' sx={{width: 55, color: right.colourText, textAlign: 'center', fontSize: 40}}>{right.score}</Typography>
        </Box>

        {/* Team2 Name */}
        <Box
          sx={{
            backgroundColor: right.colourMain,
            height: 55,
            display: 'flex',
            alignItems: 'center',
            pr: 2,
            borderRadius: 1,
            ml: 1
          }}
        >
          <Typography variant='h5' sx={{width: 303, color: right.colourText, textAlign: 'right', transition: 'width 0.5s ease',}}>{right.name}</Typography>
        </Box>
      </Box>
    </Box>
  )
}
