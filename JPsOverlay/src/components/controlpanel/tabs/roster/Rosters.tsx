import React from 'react';

import { invoke } from '@tauri-apps/api/core';
import { Roster, SetupPayload, SupportedGame } from '../../../../types';
import { Box, Typography } from '@mui/material';
import { RosterPage } from './RosterPage';

interface RosterProps {
  setupData: SetupPayload | null
  currentGame: SupportedGame | null
  team: 1|2
}

export function Rosters({
  setupData, currentGame, team
}: RosterProps): React.JSX.Element {
  if (!setupData || !currentGame) 
  {
    return (
      <Typography>NO DATA FROM BACKEND</Typography>
    )
  }

  const updateRoster = async (updatedRoster: Roster, team: 1|2) => {
    try {
      const teamKey = team === 1 ? 'team_1' : 'team_2'

      const newPayload: SetupPayload = {
        ...setupData,
        [teamKey]: {...setupData[teamKey], roster: updatedRoster}
      };

      await invoke('set_setup', { payload: newPayload });
    } catch (err) {
      console.error('Failed to update roster:', err);
    }
  }

  return (
    <Box sx={{ 
      display: 'grid', width: '100%',
    }}>
      <RosterPage roster={team === 1 ? setupData.team_1.roster : setupData.team_2.roster} onRosterUpdate={(e) => updateRoster(e, team)} currentGame={currentGame}/>
    </Box>
  )
}