import { FormControl, InputLabel, MenuItem, Select } from '@mui/material';
import React from 'react';
import { SupportedGame } from '../../../types';
import { OW_HEROES } from '../../../models/OVERWATCH/OWHeroList';

interface SelectProps {
  onChange: (hero: string) => void;
  game: SupportedGame;
  hero: string;
  disabled?: boolean
  portrait?: boolean
}

export function HeroSelect({
  hero,
  onChange,
  game,
  disabled,
  portrait
}: SelectProps): React.JSX.Element {
  return (
    <FormControl fullWidth disabled={disabled}>
      <InputLabel id="label">Hero</InputLabel>
      <Select
        labelId="label"
        label="Hero"
        value={hero}
        onChange={(e) => onChange(e.target.value)}
      >
        <MenuItem value={""}>None</MenuItem>

        {game == "OVERWATCH" && 
          OW_HEROES.map((i) => (
            <MenuItem key={i} value={portrait ? `/OVERWATCH/heroPortrait/${i}.webp` : `/OVERWATCH/characters/${i}.webp`}>{i}</MenuItem>
          ))
        }
      </Select>
    </FormControl>
  )
}
