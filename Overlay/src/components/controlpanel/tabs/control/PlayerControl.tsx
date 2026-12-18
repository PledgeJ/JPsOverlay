import { Box, Button, Checkbox, Typography } from "@mui/material";
import { OverlayMode, OverlayPayload, RosterPlayer, SupportedGame } from "../../../../types"; 
import { PlayerConfig } from "../roster/PlayerConfig";


interface SetupProps {
  currentGame: SupportedGame
  overlayData: OverlayPayload
  changePlayer: (value: string | boolean | number, type: 'name'|'role'|'hero'|'mvp'|'team') => void
  players: RosterPlayer[]
  handleSwapScene: (newMode: OverlayMode) => void;
  team1Colour: string
  team2Colour: string
  names: {team_1: string, team_2: string}
}

export function PlayerControl({
  currentGame, overlayData, changePlayer, players, handleSwapScene, team1Colour, team2Colour, names
}: SetupProps): React.JSX.Element {
  const handleTeamChange = (value: number) => (e: React.ChangeEvent<HTMLInputElement>) => {
    changePlayer(e.target.checked ? value : 0, 'team')
  }

  return (
    <Box sx={{ 
      bgcolor: 'var(--colour-card)', borderRadius: 3, border: '1px solid var(--colour-border-line)',
      display: 'flex', flexDirection: 'column', alignItems: 'left'
    }}>
      <PlayerConfig i={-1} player={overlayData.player} currentGame={currentGame}
        nameChange={(n) => changePlayer(n, 'name')}
        heroChange={(h) => changePlayer(h, 'hero')}
        roleChange={(r) => changePlayer(r, 'role')}
        removeBorder
      />

      <Box sx={{display: 'flex', alignItems: 'center', ml: 1, mr: 2, my: 1.5, justifyContent: 'space-between'}}>
        <Box sx={{display: 'flex', alignItems: 'center'}}>
          <Checkbox checked={overlayData.player.mvp} onChange={(_, checked) => changePlayer(checked, 'mvp')}/>
          <Typography>MVP</Typography>
        </Box>

        <Box sx={{display: 'flex', alignItems: 'center'}}>
          <Checkbox checked={overlayData.player.team === 1} onChange={handleTeamChange(1)}/>
          <Typography sx={{ color: team1Colour }}>{names.team_1}</Typography>
        </Box>

        <Box sx={{display: 'flex', alignItems: 'center'}}>
          <Checkbox checked={overlayData.player.team === 2} onChange={handleTeamChange(2)}/>
          <Typography sx={{ color: team2Colour }}>{names.team_2}</Typography>
        </Box>

        {/* <FormControl fullWidth>
          <Select
            id="hero-select"
            value={}
            onChange={(e) => set}
          >
            {game == "OVERWATCH" && 
              OW_HEROES.map((i) => (
                <MenuItem key={i} value={`/OVERWATCH/heroPortrait/${i}.webp`}>{i}</MenuItem>
              ))
            }
          </Select>
        </FormControl> */}
        <Box>
          <Button 
            variant="scene" color={ overlayData.mode=='player' ? 'live' : undefined } 
            onClick={() => handleSwapScene("player")}
            sx={{width: 100}}
            disabled
          > {overlayData.mode === 'player' ? 'SHOWING ': 'SHOW'} </Button>
        </Box>
      </Box>
    </Box>
  )
}
