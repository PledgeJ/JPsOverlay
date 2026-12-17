/* eslint-disable prettier/prettier */
import { Box } from '@mui/material';
import React from 'react'
import { CasterPayload } from '../../../types';
import { Camera } from '../Camera'

interface cameraProp {
  casterData: CasterPayload;
  colour: string;
  showCam: boolean;
  camSize: number;
}

export function InGameCameraGrid({
  casterData,
  colour,
  showCam,
  camSize,
}: cameraProp): React.JSX.Element {

  return (
    <>
      <Box
        sx={{
          width: 'auto', px: 2,
          height: '100%', pt: 30,
          display: 'grid', gridTemplateRows: 'repeat(3, auto)', gridTemplateColumns: 'repeat(2, auto)',
          justifyContent: 'space-between', gap: 2,
          transition: 'all 0.5s ease'
        }}
      >
        {casterData.casters.map((caster, index) => {
          const isLeft = index % 2 === 0; 
          const row = Math.floor(index / 2);
          
          return (
            <Box
              key={index}
              sx={{
                transform: showCam
                ? 'translateX(0)'
                : `translateX(${isLeft ? 'calc(-100% - 40px)' : 'calc(100% + 40px)'})`,
                transition: `transform 0.5s cubic-bezier(0.65, 0, 0.35, 1) ${row * 0.08}s`,
              }}
            >
              <Camera
                caster={{
                  url: caster.camera.camera_source_url,
                  image: caster.camera.camera_image_url,
                  name: caster.name,
                  handle: caster.handle,
                }}
                width={camSize}
                colour={colour}
                index={index}
              />
            </Box>
          )
        })}
      </Box>
    </>
  )
}
