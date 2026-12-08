import { FormControl, MenuItem, Select } from '@mui/material';
import React from 'react';
import { SupportedGame } from '../../../types';
import { OW_HEROES } from '../../../models/OVERWATCH/OWHeroList';

interface SelectProps {
  onChange: (hero: string) => void;
  game: SupportedGame;
  hero: string;
}

export function HeroSelect({
  hero,
  onChange,
  game,
}: SelectProps): React.JSX.Element {
  return (
    <FormControl fullWidth>
      <Select
        id="hero-select"
        value={hero}
        onChange={(e) => onChange(e.target.value)}
      >
        {game == "OVERWATCH" && 
          OW_HEROES.map((i) => (
            <MenuItem key={i} value={`/OVERWATCH/heroPortrait/${i}.webp`}>{i}</MenuItem>
          ))
        }
      </Select>
    </FormControl>
  )
}
