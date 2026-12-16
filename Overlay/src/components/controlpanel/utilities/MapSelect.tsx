import { FormControl, InputLabel, MenuItem, Select } from '@mui/material';
import React from 'react';
import { SupportedGame } from '../../../types';
import { OW_MAPS } from '../../../models/OVERWATCH/OWMapList';

interface SelectProps {
  onChange: (map: string) => void;
  game: SupportedGame;
  map: string;
  disabled?: boolean
}

export function MapSelect({
  map,
  onChange,
  game,
  disabled
}: SelectProps): React.JSX.Element {
  return (
    <FormControl fullWidth disabled={disabled}>
      <InputLabel id="label">Map</InputLabel>
      <Select
        labelId="label"
        label="Map"
        id="map-select"
        value={map}
        onChange={(e) => onChange(e.target.value)}
      >
        <MenuItem value={""}>None</MenuItem>

        {game == "OVERWATCH" && 
          OW_MAPS.map((i) => (
            <MenuItem key={i} value={`/OVERWATCH/maps/${i}.webp`}>{i}</MenuItem>
          ))
        }
      </Select>
    </FormControl>
  )
}
