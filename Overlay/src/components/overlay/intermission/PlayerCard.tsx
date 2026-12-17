import { Box, Typography } from '@mui/material';
import React from 'react';
import { RosterPlayer } from '../../../types';
import { EASE, ROSTER_CARD_HEIGHT, Side, TIMING, stagger, timing } from '../theme';

interface Props {
  player: RosterPlayer;
  side: Side;
  index: number;
  active: boolean;
}

const CARD_HEIGHT = ROSTER_CARD_HEIGHT;
const BORDER = 6;
const HEAD_GAP = 28;      // space between the top of the card and the top of the hero image
const FADE_HEIGHT = 140;  // how far the colour fade reaches up the image above the name
const NAME_HEIGHT = 120;

// One player. The card rises up out of the bottom bar when its roster screen is shown.
export function PlayerCard({ player, side, index, active }: Props): React.JSX.Element {
  const t = timing(active);
  const delay = stagger(index, active);
  const dark = `color-mix(in srgb, ${side.colour.main}, black 25%)`;

  return (
    // Outer box grows from the bottom up and clips the card inside it
    <Box sx={{
      position: 'relative', flex: 1, minWidth: 0, maxWidth: 320,
      height: active ? CARD_HEIGHT : 0,
      borderRadius: '12px', overflow: 'hidden',
      transition: `height ${TIMING.open}ms ${EASE} ${t.container + delay}ms`,
    }}>
      <Box sx={{
        position: 'absolute', left: 0, right: 0, bottom: 0, height: CARD_HEIGHT,
        borderRadius: '12px', overflow: 'hidden',
        // Thick frame in the team colour, like the camera frames
        border: `${BORDER}px solid ${side.colour.main}`, bgcolor: dark, boxSizing: 'border-box',
        opacity: active ? 1 : 0,
        transition: `opacity ${TIMING.fade}ms ease ${t.content + delay}ms`,
      }}>

        {/* Hero portrait: fills the whole card, pinned to the top with a gap above the head.
            The bottom of the image runs underneath the name. */}
        <Box sx={{
          position: 'absolute', left: 0, right: 0, top: HEAD_GAP, bottom: 0,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          {player.hero ? (
            <Box component="img" src={encodeURI(player.hero)} alt=""
              sx={{
                width: '100%', height: '100%', display: 'block',
                objectFit: 'cover', objectPosition: 'center top',
              }} />
          ) : side.logo ? (
            <Box component="img" src={side.logo} alt=""
              sx={{ width: '60%', objectFit: 'contain', opacity: 0.35, mb: `${NAME_HEIGHT}px` }} />
          ) : (
            <Typography sx={{ fontSize: 48, fontWeight: 800, color: side.colour.text, opacity: 0.35, mb: `${NAME_HEIGHT}px` }}>
              {side.team.short_name}
            </Typography>
          )}
        </Box>

        {/* Role and name, on top of the image. The fade keeps the text readable over the hero's legs. */}
        <Box sx={{
          position: 'absolute', left: 0, right: 0, bottom: 0, height: NAME_HEIGHT + FADE_HEIGHT,
          px: 2.5, pb: 2.5, zIndex: 1,
          display: 'flex', flexDirection: 'column', justifyContent: 'flex-end',
          background: `linear-gradient(to bottom, transparent, color-mix(in srgb, ${side.colour.main} 85%, transparent) ${FADE_HEIGHT}px, ${side.colour.main})`,
        }}>
          {player.role && (
            <Typography noWrap sx={{
              fontSize: 13, letterSpacing: '0.14em', textTransform: 'uppercase',
              color: side.colour.text, opacity: 0.75,
            }}>
              {player.role}
            </Typography>
          )}
          <Typography noWrap sx={{ fontSize: 34, fontWeight: 800, color: side.colour.text, lineHeight: 1.15 }}>
            {player.name}
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}
