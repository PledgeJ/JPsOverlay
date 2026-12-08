import { Box, Typography } from '@mui/material';
import React from 'react';

interface AddProps {
  onClick: () => void;
  height: number | string;
}

export function AddSection({
  onClick,
  height,
}: AddProps): React.JSX.Element {
  return (
    <Box 
      component="a"
      onClick={onClick}
      sx={{ 
        width: '100%', height: height, border: 'dashed 1.5px var(--colour-text-mute)', borderRadius: 3,
        display: 'flex', justifyContent: 'center', alignItems: 'center',
      }}
    >
      <Typography sx={{fontSize: 100, color: 'var(--colour-text-mute)', opacity: 0.65}}>+</Typography>
    </Box>
  )
}