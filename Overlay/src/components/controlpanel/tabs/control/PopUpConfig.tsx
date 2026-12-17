import { Box, Button, Typography } from "@mui/material";
import { PopUp } from "../../../../types";
import React from 'react'
import { UserInput } from "../../utilities/UserInput";


interface SetupProps {
  popup: PopUp
  handleSetPopUp: (msg: string, show: boolean) => void;
}

export function PopUpConfig({
  popup, handleSetPopUp,
}: SetupProps): React.JSX.Element {
  return (
    <Box sx={{ 
      bgcolor: 'var(--colour-card)', height: 120, borderRadius: 3, border: '1px solid var(--colour-border-line)',
      display: 'flex', flexDirection: 'column', alignItems: 'left', pb: 2
    }}>

      <Typography sx={{
        color: 'var(--colour-text-mute)', m: 2, fontSize: 12
      }}>POP UP</Typography>
      
      <Box sx={{display: 'flex', justifyContent: 'center', alignItems: 'center', px: 3, gap: 2}}>
        <UserInput label="Message" value={popup.message} onChange={(s) => handleSetPopUp(s, popup.show)} maxLength={85} width={885}/>

        <Button 
          variant="scene" color={ popup.show ? 'active' : undefined } 
          onClick={() =>  handleSetPopUp(popup.message, !popup.show)}
        > {popup.show ? 'Hide' : 'Show'} </Button>
      </Box>

    </Box>
  )
}
