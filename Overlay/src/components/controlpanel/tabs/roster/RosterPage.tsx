import React from 'react';

import { Roster, SupportedGame } from '../../../../types';
import { Box, Typography } from '@mui/material';
import { AddSection } from '../../utilities/AddSection';
import { PlayerConfig } from './PlayerConfig';
import { UserInput } from '../../utilities/UserInput';

interface RosterProps {
  roster: Roster
  onRosterUpdate: (updatedRoster: Roster) => void
  currentGame: SupportedGame
}

export function RosterPage({
  roster,
  onRosterUpdate,
  currentGame,
}: RosterProps): React.JSX.Element {
  if (roster == null) {roster = {active: [], subs: ""}}

  const changeRoster = async (name: string, index: number, type:'name'|'hero'|'role') => {
    if (!roster) return;

    let updatedRoster: Roster = {active: [], subs: roster.subs};
    updatedRoster.active = roster.active.map((c, i) => {
      if (i == index) {
        return { ...c, [type]: name }
      }
      return c
    })

    onRosterUpdate(updatedRoster)
  }

  const changeSubs = async (value: string) => {
    if (!roster) return;

    let updatedRoster: Roster = {active: roster.active, subs: value};
    onRosterUpdate(updatedRoster)
  }

  const handleAddActive = async () => {
    if (!roster) return;
    if (roster.active.length >= 6) return;

    let updatedRoster: Roster = {active: [], subs: roster.subs};
    updatedRoster.active = [...roster.active, {name: "", hero: "", role: ""}]

    onRosterUpdate(updatedRoster)
  };

  const handleRemoveActive = async (index: number) => {
    if (!roster) return;

    let updatedRoster: Roster = {active: [], subs: roster.subs};
    updatedRoster.active = roster.active.filter((_, i) => i !== index)

    onRosterUpdate(updatedRoster)
  };

  return (
    <Box>
      <Typography sx={{
        color: 'var(--colour-text-mute)', m: 2
      }}>ROSTER</Typography>

      <Box sx={{ 
        display: 'grid', m: 2,
        gridTemplateColumns: 'repeat(2, 1fr)', gap: 3, 
      }}>
        {roster.active.map((player, index) => (
          <Box key={index} sx={{width: '100%', height: '100%' }}>
            <PlayerConfig 
              player={player} currentGame={currentGame}
              nameChange={(n, i) => changeRoster(n, i, 'name')}
              heroChange={(h, i) => changeRoster(h, i, 'hero')}
              roleChange={(r, i) => changeRoster(r, i, 'role')}
              onRemove={handleRemoveActive} i={index}
            />
          </Box>
        ))}
        {roster.active.length !== 6 && <AddSection onClick={handleAddActive} height={'212px'} />}
      </Box>

      <Box sx={{display: 'flex', alignItems: 'center', mt: 5, mb: 5, ml: 2}}>
        <Typography sx={{ fontSize: 12, color: 'var(--colour-text-mute)', mr: 2, textAlign: 'center' }}>SUBS:</Typography>
        <UserInput label="Subs" value={roster.subs} onChange={changeSubs} width={885}/>
      </Box>
    </Box>
  )
}