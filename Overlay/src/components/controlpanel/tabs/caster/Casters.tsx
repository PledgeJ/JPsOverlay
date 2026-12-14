import React from 'react';

import { invoke } from '@tauri-apps/api/core';
import { Caster, CasterPayload } from '../../../../types';
import { Box, Typography } from '@mui/material';
import { AddSection } from '../../utilities/AddSection';
import { CasterConfig } from './CasterConfig';

interface CasterProps {
  casterData: CasterPayload | null
}

export function Casters({
  casterData,
}: CasterProps): React.JSX.Element {
  if (casterData == null) {casterData = {casters: []}}

  const updateCaster = async (updatedCasters: Caster[]) => {
    try {
      const newPayload: CasterPayload = {
        ...casterData,
        casters: [...updatedCasters]
      };

      await invoke('set_casters', { payload: newPayload });
    } catch (err) {
      console.error('Failed to add caster:', err);
    }
  }

  const changeCasterName = async (value: string, index: number, type:'name'|'handle') => {
    if (!casterData) return;

    const updatedCasters = casterData.casters.map((c, i) => {
      if (i == index) {
        return { ...c, [type]: value }
      }
      return c
    })

    updateCaster(updatedCasters)
  }

  const changeCasterSource = async (value: string, index: number, type:'url'|'img') => {
    if (!casterData) return;

    const field: string = type == 'url' ? 'camera_source_url' : 'camera_image_url'

    const updatedCasters = casterData.casters.map((c, i) => {
      if (i == index) {
        return { ...c, camera: {...c.camera, [field]: value} }
      }
      return c
    })

    updateCaster(updatedCasters)
  }

  const handleAdd = async () => {
    if (!casterData) return;
    if (casterData.casters.length >= 6) return;

    const updatedCasters = [...casterData.casters, {name: "", handle: "", camera: {camera_image_url: '', camera_source_url: ''}}]

    updateCaster(updatedCasters)
  };

  const handleRemove = async (index: number) => {
    if (!casterData) return;

    const updatedCasters = casterData.casters.filter((_, i) => i !== index)

    updateCaster(updatedCasters)
  };

  return (
    <Box>
      <Typography sx={{
        color: 'var(--colour-text-mute)', m: 2
      }}>CASTERS</Typography>

      <Box sx={{ 
        display: 'grid', m: 2,
        gridTemplateColumns: 'repeat(2, 1fr)', gridTemplateRows: 'repeat(3, 214px)', gap: 3, 
      }}>
        {casterData.casters.map((caster, index) => (
          <Box key={index} sx={{width: '100%', height: '100%' }}>
            <CasterConfig 
              caster={caster} i={index} 
              nameChange={(n, i) => changeCasterName(n, i, 'name')} 
              handleChange={(h, i) => changeCasterName(h, i, 'handle')}
              urlChange={(u, i) => changeCasterSource(u, i, 'url')} 
              imageChange={(p, i) => changeCasterSource(p, i, 'img')}
              onRemove={handleRemove}
            />
          </Box>
        ))}
        {casterData.casters.length !== 6 && <AddSection onClick={handleAdd} height={'212px'}/>}
      </Box>
    </Box>
  )
}