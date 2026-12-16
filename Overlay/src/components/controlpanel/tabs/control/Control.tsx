import { Box, Typography } from "@mui/material";
import { OverlayMode, OverlayPayload, RosterPlayer, SupportedGame, TeamColours } from "../../../../types";
import React from 'react'
import { ScenePanel } from "./ScenePanel";
import { InGameControlPanel } from "./InGameControlPanel";
import { invoke } from "@tauri-apps/api/core";
import { PlayerControl } from "./PlayerControl";
import { PopUpConfig } from "./PopUpConfig";


interface SetupProps {
  overlayData: OverlayPayload | null
  handleSwapScene: (newMode: OverlayMode) => void;
  currentGame: SupportedGame
  players: RosterPlayer[]
  teamColours: TeamColours
  names: {team_1: string, team_2: string}
}

export function Control({
  overlayData, handleSwapScene, currentGame, players, teamColours, names
}: SetupProps): React.JSX.Element {
  
  if (!overlayData) {
    return (
      <Typography>No data from backend</Typography>
    )
  }

  const updateOverlayPacket = async (newPayload: OverlayPayload) => {
    try {
      await invoke('set_overlay_mode', { payload: newPayload });
    } catch (err) {
      console.error('Failed to update overlay_mode:', err);
    }
  }

  const setListenIn = async (team: 1|2) => {
    const teamKey = team === 1 ? 'team_1' : 'team_2'

    const newPayload: OverlayPayload = {
      ...overlayData,
      modifier: {
        ...overlayData.modifier,
        listenin: {
          ...overlayData.modifier.listenin,
          [teamKey]: !overlayData.modifier.listenin[teamKey]
        }
      } 
    };

    updateOverlayPacket(newPayload)
  }

  const toggleModifier = async (mod: 'sides'|'cam') => {
    const key = mod === 'sides' ? 'in_game_flipped' : 'in_game_camera'

    const newPayload: OverlayPayload = {
      ...overlayData,
      modifier: {
        ...overlayData.modifier,
        [key]: !overlayData.modifier[key]
      } 
    };

    updateOverlayPacket(newPayload)
  }

  const changePlayer = async (value: string | boolean | number, type: 'name'|'role'|'hero'|'mvp'|'team') => {
    if (!overlayData) return;

    const newPayload: OverlayPayload = {
      ...overlayData,
      player: {
        ...overlayData.player,
        [type]: value
      }
    }

    updateOverlayPacket(newPayload)
  }

  const setPopUp = async (msg: string, show: boolean) => {
    if (!overlayData) return;

    const newPayload: OverlayPayload = {
      ...overlayData,
      pop_up: {
        message: msg,
        show: show
      }
    }

    updateOverlayPacket(newPayload)
  }

  return (
    <Box sx={{
      display: 'flex', flexDirection: 'column', gap: 2, pt: 2.2, px: 2
    }}>
      <InGameControlPanel 
        modifiers={overlayData.modifier}
        handleListenIn={setListenIn}
        toggleModifier={toggleModifier}
      />

      <Box sx={{
        display: 'flex', gap: 2, width: '100%'
      }}>
        <Box sx={{ flex: 1, minWidth: 0 }}>
          <PlayerControl 
            currentGame={currentGame} 
            overlayData={overlayData} 
            changePlayer={changePlayer}
            players={players}
            handleSwapScene={handleSwapScene}
            team1Colour={teamColours.team_1.main}
            team2Colour={teamColours.team_2.main}
            names={names}
          />
        </Box>

        <Box sx={{ flex: 1, minWidth: 0 }}>
          <ScenePanel 
            mode={overlayData.mode}
            handleSwapScene={handleSwapScene}
          />
        </Box>
      </Box>

      <PopUpConfig popup={overlayData.pop_up} handleSetPopUp={setPopUp} />
    </Box>
  )
}
