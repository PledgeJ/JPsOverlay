import { Box } from '@mui/material';
import React from 'react';
import { IntermissionPage, EASE, EDGE, ENTER_AT, isRoster, ScreenTheme, Side, TIMING } from './theme';
import { MapSlot, SlotState } from './MapSlot';
import { MatchMap, OverwatchMatchData } from '../../../types';
import { shortenMap } from '../../../models/OVERWATCH/OWMapList';
import { getNameFromPath } from '../../controlpanel/utilities/HandleNames';

interface Props {
  matchData: OverwatchMatchData;
  ft: number;
  team1: Side;
  team2: Side;
  theme: ScreenTheme;
  view: IntermissionPage;
}

export function MapStrip({ matchData, ft, team1, team2, theme, view }: Props): React.JSX.Element {
  const sides: [Side, keyof Pick<MatchMap, 'team_1_ban' | 'team_2_ban'>][] = [[team2, 'team_2_ban'], [team1, 'team_1_ban']]

  const seriesOver = matchData.scores.team_1 >= ft || matchData.scores.team_2 >= ft;
  const slots: React.ReactNode[] = [];

  for (let i = 0; i < ft * 2 - 1; i++) {
    const done = matchData.prev[i];
    const isCurrent = !seriesOver && i === matchData.prev.length;
    const source = done ?? (isCurrent ? matchData.curr : undefined);

    const mapPath = source?.map ?? '';
    const label = mapPath ? shortenMap(getNameFromPath(mapPath)) : `MAP ${i + 1}`;
    const state: SlotState = done ? 'done' : isCurrent ? 'current' : 'future';
    const winner = done ? (done.winner === 1 ? team1 : team2) : null;

    const hasBans = !!source && (source.team_1_ban !== '' || source.team_2_ban !== '');
    const bans = hasBans ? sides.map(([side, key]) => ({ side, hero: source[key] })) : [];

    slots.push(
      <MapSlot
        key={i}
        index={i}
        label={label}
        mapPath={mapPath}
        state={state}
        winner={winner}
        bans={bans}
        theme={theme}
        view={view}
      />
    );
  }

  // On the roster screens the strip slides up off the top, out of the way of the player cards.
  // Leaving goes straight away, coming back waits for the cards to close.
  const hidden = isRoster(view);

  return (
    <Box sx={{
      position: 'absolute', top: EDGE, left: 24, right: 24, zIndex: 2,
      display: 'flex', alignItems: 'flex-start', gap: 2,
      transform: hidden ? 'translateY(-120px)' : 'translateY(0)',
      transition: `transform ${TIMING.cameraSlide}ms ${EASE} ${hidden ? 0 : ENTER_AT}ms`,
    }}>
      {slots}
    </Box>
  );
}
