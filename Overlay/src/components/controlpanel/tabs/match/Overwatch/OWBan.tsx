import { Box, Typography } from "@mui/material";
import React from 'react'
import { HeroSelect } from "../../../utilities/HeroSelect";


interface SetupProps {
  name: string;
  ban: string;
  colour: string
  onSelectBan: (ban: string) => void;
  disable: boolean
}

function Preview({ path, name, col }: { path?: string | null, name: string, col: string }) {
  return (
    <Box
      sx={{
        aspectRatio: '1/1', height: 54, flexShrink: 0,
        borderRadius: '7px', overflowX: 'hidden',
        border: `${path ? 'solid' : 'dashed'} 2px ${col}`,
        display: 'flex', alignItems: 'center', justifyContent: 'center'
      }}
    >
      {path ? (
        <img
          src={path}
          alt="Hero ban"
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      ) : (
      <Box sx={{display: 'flex', flexDirection: 'column'}}>
        <Typography sx={{color: col, textAlign: 'center'}} variant="caption">{name}</Typography>
        <Typography sx={{color: col, textAlign: 'center'}} variant="caption">BAN</Typography>
      </Box>
      )}
    </Box>
  );
}

export function OWBan({
  name, ban, colour, onSelectBan, disable
}: SetupProps): React.JSX.Element {

  return (
    <Box sx={{display: 'flex', flex: 1, gap: 2}}>
      <Preview path={ban} name={name} col={colour}/>
      <HeroSelect portrait onChange={onSelectBan} hero={ban} game={"OVERWATCH"} disabled={disable}/>
    </Box>
  )
}
