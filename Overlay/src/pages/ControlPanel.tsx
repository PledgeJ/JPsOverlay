import { useAppState } from '../hooks/useAppState';
import { Box, Typography } from "@mui/material";
import { Footer } from "../components/controlpanel/Footer";
import { Header } from "../components/controlpanel/Header";
import { Sidebar } from '../components/controlpanel/Sidebar';
import { useState } from 'react';
import { OverlayMode, OverlayPayload } from '../types';
import { invoke } from '@tauri-apps/api/core';
import { MenuTab } from '../types/menu_tab';
import { Casters } from '../components/controlpanel/tabs/caster/Casters';
import { Setup } from '../components/controlpanel/tabs/setup/Setup';
import { Match } from '../components/controlpanel/tabs/match/Match';
import { Rosters } from '../components/controlpanel/tabs/roster/Rosters';
import { Control } from '../components/controlpanel/tabs/control/Control';

export default function ControlPanel() {
  const [page, setPage] = useState<MenuTab>("SETUP");
  const { appState } = useAppState();

  if (!appState) return <div>Loading broadcast state...</div>;

  const activeGame = appState.active_game;
  const activeMatch = activeGame ? appState.match_data[activeGame] : null;

  // const addScore = async () => {
  //   try {
  //     const currentOverwatchData = appState.match_data["OVERWATCH"]

  //     const newMatchState: OverwatchMatchData = {
  //       ...currentOverwatchData,
  //       scores: { team_1: currentOverwatchData.scores.team_1 + 1, team_2: 0 },
  //     };

  //     await invoke('set_match_data', {
  //       payload: { game: 'overwatch', ...newMatchState }
  //     });
  //   } catch (err) {
  //     console.error('Failed to add score:', err);
  //   }
  // }

  const handleSwapScene = async (newMode: OverlayMode) => {
    if (!appState.overlay_mode) return;

    try {
      const newOverlayPayload: OverlayPayload = {
        ...appState.overlay_mode,
        mode: newMode
      };

      await invoke('set_overlay_mode', { payload: newOverlayPayload });
    } catch (err) {
      console.error('Failed to swap scene:', err);
    }
  };

  if (!appState || !activeGame || !appState.setup) {
    return (
      <Box sx={{
        width: '100vw', height: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center'
      }}>
        <Typography sx={{fontSize: 20, backgroundColor: 'var(--colour-bg)', p: 2, borderRadius: 3 }}>LOADING...</Typography>
      </Box>
    )
  }

  const renderMainPage = () => {
    if (!appState || !appState.colours || !appState.setup || !appState.overlay_mode) return;

    switch (page) {
      case "SETUP":
        return <Setup setupData={appState.setup} colourData={appState.colours}/>

      case "MATCH":
        return <Match 
                game={activeGame} 
                matchData={activeMatch}
                setupData={appState.setup}
                colourData={appState.colours}
                overlayData={appState.overlay_mode}
              />

      case "CONTROL":
        return <Control 
                overlayData={appState.overlay_mode} 
                handleSwapScene={handleSwapScene} 
                currentGame={activeGame}
                players={[...appState.setup.team_1.roster.active, ...appState.setup.team_2.roster.active]}
                teamColours={appState.colours.main}
                names={{team_1: appState.setup.team_1.short_name, team_2: appState.setup.team_2.short_name}}
              />

      case "ROSTER1":
        return <Rosters setupData={appState.setup} currentGame={appState.active_game} team={1}/>
      case "ROSTER2":
        return <Rosters setupData={appState.setup} currentGame={appState.active_game} team={2}/>
      case "CASTERS":
        return <Casters casterData={appState.casters}/>
      case "COLOURS":
        return <></>
      case "MAP_POOL":
        return <></>
        
      default:
        return <Typography>Somehow you've made it here :O</Typography>
    }
  }

  return (
    <Box sx={{ 
      bgcolor: 'var(--colour-border-line)', 
      width: '100vw', height: '100vh', display: 'grid', gap: '3px',
      gridTemplateColumns: '170px 1fr 200px',
      gridTemplateRows: '70px 1fr 70px',
      gridTemplateAreas: `
        "header  header header"
        "sidebar main   main "
        "footer  footer footer"
      `,
    }}>

      {/* HEADER */}
      <Box sx={{ width: '100%', height: '100%', gridArea: 'header', bgcolor: 'var(--colour-bg)' }}>
        <Header active_game={activeGame} handleSwapScene={handleSwapScene}/>
      </Box>

      {/* MAIN */}
      <Box sx={{ width: '100%', height: '100%', gridArea: 'main', bgcolor: 'var(--colour-bg)', overflowY: 'scroll' }}>
        {renderMainPage()}
      </Box>

      {/* SIDEBAR */}
      <Box sx={{ width: '100%', height: '100%', gridArea: 'sidebar', bgcolor: 'var(--colour-bg)' }}>
        <Sidebar page={page} setPage={setPage} />
      </Box>

      {/* FOOTER */}
      <Box sx={{ width: '100%', height: '100%', gridArea: 'footer', bgcolor: 'var(--colour-bg)' }}>
        <Footer overlayPayload={appState.overlay_mode} active_game={activeGame} handleSwapScene={handleSwapScene}/>
      </Box>

    </Box>
  )
}
