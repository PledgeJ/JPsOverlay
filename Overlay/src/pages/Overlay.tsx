import { useState, useCallback } from 'react';
import { useOverlaySocket } from '../hooks/useOverlaySocket';
import { AppState, MatchPayload, OverlayMode, SupportedGame, WSPacket } from '../types';
import { PageWipe } from '../components/overlay/PageWipe';

import { Box, Typography } from '@mui/material';
import { InGame } from '../components/overlay/inGame/inGame';
import OWIntermission from '../components/overlay/intermission/OWIntermission';
import { IntermissionPage } from '../components/overlay/theme';
import StartingSoon from '../components/overlay/startingSoon/StartingSoon';
import { usePageWipe } from '../components/overlay/usePageWipe';

const INTERMISSION_SCREENS: Partial<Record<string, IntermissionPage>> = {
  caster_camera: 'cameras',
  map_screen: 'maps',
  roster1: 'roster1',
  roster2: 'roster2',
};

const pageGroup = (mode: OverlayMode): string => (INTERMISSION_SCREENS[mode] ? 'intermission' : mode);

export default function Overlay() {
  const [appState, setState] = useState<AppState>({
    active_game: null,
    overlay_mode: null,
    setup: null,
    colours: null,
    casters: null,
    match_data: {} as Record<SupportedGame, MatchPayload>,
  });

  const handlePacket = useCallback((packet: WSPacket) => {
    console.log('[Overlay] WS Packet received: ', packet.packet_type)

    setState((prev) => {
      switch (packet.packet_type) {
        case 'match_packet': {
          const payload = packet.payload;
          const game = payload.game.toUpperCase() as SupportedGame;
          return {
            ...prev,
            active_game: game,
            match_data: {
              ...(prev.match_data ?? ({} as Record<SupportedGame, MatchPayload>)),
              [game]: payload,
            },
          };
        }
        case 'setup_packet':
          return { ...prev, setup: packet.payload };
        case 'colour_packet':
          return { ...prev, colours: packet.payload };
        case 'caster_packet':
          return { ...prev, casters: packet.payload };
        case 'overlay_packet':
          return { ...prev, overlay_mode: packet.payload };
        default:
          return prev;
      }
    })
  }, [])

  const { isConnected } = useOverlaySocket(handlePacket);

  const { shownMode, wipeId } = usePageWipe(appState.overlay_mode?.mode, pageGroup);

  if (!isConnected) {
    return (
      <Box sx={{
        width: '100vw', height: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center'
      }}>
        <Typography sx={{fontSize: 20, backgroundColor: 'var(--colour-bg)', p: 2, borderRadius: 3 }}>OVERLAY DISCONNECTED</Typography>
      </Box>
    )
  }

  if (!appState || !appState.active_game) return <div>Loading state...</div>;

  const activeGame: SupportedGame = appState.active_game;
  const activeMatch = activeGame ? appState.match_data[activeGame] : null;

  const renderMainPage = () => {
    if (!appState || !appState.colours || !appState.setup || !appState.overlay_mode || !appState.casters || !shownMode) return;

    switch (shownMode) {
      case "starting_soon":
        return <StartingSoon 
                setupData={appState.setup}
                colourData={appState.colours}
                overlayData={appState.overlay_mode}
              />
      case "in_game":
        return <InGame 
                matchData={activeMatch}
                game={activeGame}
                colourData={appState.colours}
                setupData={appState.setup}
                overlayData={appState.overlay_mode}
                casterData={appState.casters}
              />
      case 'caster_camera':
      case 'map_screen':
      case 'roster1':
      case 'roster2':
        return (
          <OWIntermission
            view={INTERMISSION_SCREENS[shownMode] ?? 'cameras'}
            matchData={activeMatch} colourData={appState.colours} casterData={appState.casters}
            overlayData={appState.overlay_mode} setupData={appState.setup}
          />
        );
      case "bans":
        return <></>
      case "map_pool":
        return <></>
      case "winner":
        return <></>
      case "player":
        return <></>
        
      default:
        return <Typography>Somehow you've made it here :O</Typography>
    }
  }

  return (
    <Box>
      {renderMainPage()}
      {appState.colours && <PageWipe wipeId={wipeId} colours={appState.colours.background} />}
    </Box>
  );
}