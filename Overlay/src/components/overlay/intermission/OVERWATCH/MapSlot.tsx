import { Box, Typography } from '@mui/material';
import React from 'react';
import { IntermissionPage, EASE, ScreenTheme, Side, TIMING, stagger as staggerFor, timing } from '../../theme';
import { WinnerBadge } from '../WinnerBadge';
import { BanTile } from './BanTile';

export type SlotState = 'done' | 'current' | 'future';

interface Props {
  index: number;
  label: string;
  mapPath: string;
  state: SlotState;
  winner: Side | null;
  bans: { side: Side; hero: string }[];
  theme: ScreenTheme;
  view: IntermissionPage;
}

const HEADER_HEIGHT = 40;
const BODY_HEIGHT = 800; 

export function MapSlot({ index, label, mapPath, state, winner, bans, theme, view }: Props): React.JSX.Element {
  const open = view === 'maps';
  const t = timing(open);
  const stagger = staggerFor(index, open);

  const border =
    winner ? winner.colour.main :
    state === 'current' ? theme.accent :
    theme.border;

  const header =
    winner ? { bgcolor: winner.colour.main, color: winner.colour.text } :
    state === 'current' ? { bgcolor: theme.panel, color: theme.text } :
    { bgcolor: theme.panel, color: theme.muted };

  const tint =
    winner
      ? `linear-gradient(to bottom, color-mix(in srgb, ${winner.colour.main} 30%, transparent), color-mix(in srgb, ${winner.colour.main} 75%, transparent))`
      : `linear-gradient(to bottom, transparent 45%, ${theme.panel})`;

  return (
    <Box sx={{
      flex: 1, minWidth: 0, borderRadius: '10px', overflow: 'hidden',
      border: `2px solid ${border}`,
      opacity: state === 'future' ? 0.55 : 1,
      display: 'flex', flexDirection: 'column',
      transition: 'border-color 0.4s ease, opacity 0.4s ease',
    }}>

      <Box sx={{
        height: HEADER_HEIGHT, flexShrink: 0, px: 2,
        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1.25,
        transition: 'background-color 0.4s ease, color 0.4s ease',
        ...header,
      }}>
        <Typography noWrap sx={{ fontSize: 18, fontWeight: 500 }}>{label}</Typography>
        {winner && <Typography sx={{ fontSize: 18, fontWeight: 800 }}> || {winner.team.short_name}</Typography>}
      </Box>

      <Box sx={{
        height: open ? BODY_HEIGHT : 0,
        position: 'relative', overflow: 'hidden', bgcolor: theme.panel,
        transition: `height ${TIMING.open}ms ${EASE} ${t.container + stagger}ms`,
      }}>
        <Box sx={{
          position: 'absolute', inset: 0,
          opacity: open ? 1 : 0,
          transition: `opacity ${TIMING.fade}ms ease ${t.content + stagger}ms`,
        }}>
          {mapPath && (
            <Box sx={{
              position: 'absolute', inset: 0,
              backgroundImage: `url("${encodeURI(mapPath)}")`,
              backgroundSize: 'cover', backgroundPosition: 'center',
            }} />
          )}

          {state !== 'future' && <Box sx={{ position: 'absolute', inset: 0, background: tint }} />}

          <Box sx={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {winner && <WinnerBadge side={winner} />}
          </Box>

          {bans.length > 0 && (
            <Box sx={{
              position: 'absolute', left: 0, right: 0, bottom: 16,
              display: 'flex', justifyContent: 'center', gap: 1.5,
            }}>
              {bans.map(({ side, hero }) => <BanTile key={side.team.name + hero} side={side} hero={hero} />)}
            </Box>
          )}
        </Box>
      </Box>
    </Box>
  );
}
