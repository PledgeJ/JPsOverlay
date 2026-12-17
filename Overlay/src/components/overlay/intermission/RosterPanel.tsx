import { Box } from '@mui/material';
import React from 'react';
import { BAR_HEIGHT, EDGE, ROSTER_GAP, Side } from '../theme';
import { PlayerCard } from './PlayerCard';

interface Props {
  side: Side;
  active: boolean;
}

// A row of player cards filling the space above the bottom bar,
// with the same gap to the top of the screen as to the bar
export function RosterPanel({ side, active }: Props): React.JSX.Element {
  const players = (side.team.roster?.active ?? []).slice(0, 8);

  return (
    <Box sx={{
      position: 'absolute', left: 24, right: 24, top: ROSTER_GAP, bottom: EDGE + BAR_HEIGHT + ROSTER_GAP, zIndex: 1,
      display: 'flex', alignItems: 'flex-end', justifyContent: 'center', gap: 3,
      pointerEvents: 'none',
    }}>
      {players.map((p, i) => (
        <PlayerCard key={i} player={p} side={side} index={i} active={active} />
      ))}
    </Box>
  );
}
