import { Box, Typography } from '@mui/material';
import { TeamPicture } from '../TeamPicture';
import { ListenIn } from './ListenIn';
import { InGameCameraGrid } from './InGameCameraGrid';
import { shortenMap } from '../../../models/OVERWATCH/OWMapList';
import { CasterPayload, ColourPayload, OverlayPayload, OverwatchMatchData, SetupPayload, Team, TeamColour } from '../../../types';
import { getNameFromPath } from '../../controlpanel/utilities/HandleNames';

interface Side {
  team: Team;
  score: number;
  ban: string;
  colour: TeamColour;
  listenin: boolean;
  logo: string;
}

interface SetupProps {
  matchData: OverwatchMatchData;
  colourData: ColourPayload
  casterData: CasterPayload
  overlayData: OverlayPayload
  setupData: SetupPayload
}

function getColours(left: TeamColour, right: TeamColour, winner: number, isFlipped: boolean): {col: string, textCol: string} {
  const winningSide = (winner === 1 !== isFlipped) ? left : right;
  const col = winner === -1 ? '#1a1a1a' : winningSide.main;
  const textCol = winner === -1 ? '#c0c0c0' : winningSide.text;

  return {col, textCol}
}

function setSlots(matchData: OverwatchMatchData, ft: number, left: TeamColour, right: TeamColour, isFlipped: boolean): React.ReactNode[] {
  const slots: React.ReactNode[] = [];

  for (let i = 0; i < ft * 2 - 1; i++) {
    const item = matchData.prev?.[i];
    const winner = item?.winner ?? -1;

    const { col, textCol } = getColours(left, right, winner, isFlipped);

    let map = '';
    if (item) { map = item.map }
    if (matchData.prev.length === i) { map = matchData.curr.map }

    if (map != '') {
      map = shortenMap(getNameFromPath(map));

      slots.push(
        <Box sx={{ fontSize: 14, backgroundColor: col, width: '100%', textAlign: 'center', borderRadius: 1, color: textCol, opacity: winner !== -1 || matchData.prev.length === i ? 1 : 0.4 }}>
          {map}
        </Box>
      );
    } else {
      slots.push(
        <Box key={i} sx={{ fontSize: 14, backgroundColor: col, width: '100%', textAlign: 'center', borderRadius: 1, color: textCol, opacity: winner !== -1 ? 1 : 0.4 }}>
          MAP{i + 1}
        </Box>
      );
    }
  }

  return slots
}

export default function OWGameOverlay({
  matchData, colourData, casterData, overlayData, setupData
}: SetupProps): React.JSX.Element {
  if (!matchData || !colourData || !casterData || !setupData) {
    return <h1>Loading...</h1>
  }

  const ft = setupData.ft

  const left: Side = overlayData.modifier.in_game_flipped ? 
  { team: setupData.team_2, score: matchData.scores.team_2, ban: matchData.curr.team_2_ban, colour: colourData.in_game.team_1, listenin: overlayData.modifier.listenin.team_2, logo: setupData.team_2.logo } : 
  { team: setupData.team_1, score: matchData.scores.team_1, ban: matchData.curr.team_1_ban, colour: colourData.in_game.team_1, listenin: overlayData.modifier.listenin.team_1, logo: setupData.team_1.logo }; 

  const right: Side = overlayData.modifier.in_game_flipped ? 
  { team: setupData.team_1, score: matchData.scores.team_1, ban: matchData.curr.team_1_ban, colour: colourData.in_game.team_2, listenin: overlayData.modifier.listenin.team_1, logo: setupData.team_1.logo } :
  { team: setupData.team_2, score: matchData.scores.team_2, ban: matchData.curr.team_2_ban, colour: colourData.in_game.team_2, listenin: overlayData.modifier.listenin.team_2, logo: setupData.team_2.logo }; 

  const slots = setSlots(matchData, ft, left.colour, right.colour, overlayData.modifier.in_game_flipped);

  return (
    <>
      <Box sx={{width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>


        {/* LHS */}
        <Box sx={{ mt: 4, ml: 5.4 }}>

          {/* Title */}
          <Box
            sx={{
              height: 30,
              width: 525,
              borderRadius: 1,
              mb: 0.5,
              backgroundColor: '#000000EB',
              display: 'flex', alignItems: 'center', gap: 1, justifyContent: 'space-between'
            }}
          >
            <Typography sx={{ pl: 1.5 }}>{setupData.title}</Typography>
            <Typography sx={{ pr: 1.5 }}>FT{ft}</Typography>
          </Box>

          <Box sx={{display: 'flex', alignItems: 'center'}}>

            {/* Team1 Picture */}
            <TeamPicture path={left.logo} colour={left.colour.main} side={'left'}/>

            {/* Team1 Name */}
            <Box
              sx={{
                backgroundColor: left.colour.main,
                height: 55,
                display: 'flex',
                alignItems: 'center',
                px: 2,
                borderRadius: 1,
                mr: 1
              }}
            >
              <Typography variant='h5' 
                sx={{width: 303 + (left.ban === '' ? 63 : 0) + (left.logo === '' ? 63 : 0), 
                color: left.colour.text, transition: 'width 0.5s ease', fontWeight: 800,
              }}>
                {left.team.name}
              </Typography>
            </Box>

            {/* Team1 Ban */}
            <TeamPicture path={left.ban} colour={left.colour.main} side={'left'}/>

            {/* Team1 Score */}
            <Box
              sx={{
                backgroundColor: `color-mix(in srgb, ${left.colour.main}, black 25%)`,
                height: 55,
                display: 'flex',
                alignItems: 'center',
                borderRadius: 1
              }}
            >
              <Typography variant='h5' sx={{width: 55, color: left.colour.text, textAlign: 'center', fontSize: 40}}>{left.score}</Typography>
            </Box>

            {/* Team1 listen in */}
            <ListenIn colour={left.colour.main} side={'left'} show={left.listenin}/>


          </Box>
        </Box>



        {/* ####################################################################################################### */}


        {/* RHS */}
        <Box sx={{mt: 4, mr: 5.4}}>

          {/* Maps */}
          <Box
            sx={{
              height: 30,
              width: 525,
              borderRadius: 1,
              mb: 0.5,
              display: 'flex', alignItems: 'center', flexDirection: 'row', gap: 1,
              ml: 'auto'
            }}
          >
            {slots}
          </Box>

          <Box sx={{display: 'flex', alignItems: 'center'}}>

            {/* Team2 listen in */}
            <ListenIn colour={right.colour.main} side={'right'} show={right.listenin}/>

            {/* Team2 Score */}
            <Box
              sx={{
                backgroundColor: `color-mix(in srgb, ${right.colour.main}, black 25%)`,
                height: 55,
                display: 'flex',
                alignItems: 'center',
                borderRadius: 1
              }}
            >
              <Typography variant='h5' sx={{width: 55, color: right.colour.text, textAlign: 'center', fontSize: 40}}>{right.score}</Typography>
            </Box>

            {/* Team2 Ban */}
            <TeamPicture path={right.ban} colour={right.colour.main} side={'right'}/>

            {/* Team2 Name */}
            <Box
              sx={{
                backgroundColor: right.colour.main,
                height: 55,
                display: 'flex',
                alignItems: 'center',
                px: 2,
                borderRadius: 1,
                ml: 1
              }}
            >
              <Typography variant='h5' 
                sx={{
                  width: 303 + (right.ban === '' ? 63 : 0) + (right.logo === '' ? 63 : 0), 
                  color: right.colour.text, textAlign: 'right', transition: 'width 0.5s ease', fontWeight: 800
              }}>
                {right.team.name}
              </Typography>
            </Box>

            {/* Team2picture */}
            <TeamPicture path={right.logo} colour={right.colour.main} side={'right'}/>
          </Box>
        </Box>

      </Box>

      <InGameCameraGrid casterData={casterData} colour={colourData.background.tertiary} showCam={overlayData.modifier.in_game_camera} camSize={250}/>
    </>
  )
}