import { Box } from '@mui/material';
import React from 'react';
import { IntermissionPage, EASE, TIMING, timing } from '../theme';
import { CasterPayload } from '../../../types';
import { Camera } from '../Camera';

interface Props {
  casterData: CasterPayload;
  frameColour: string;
  view: IntermissionPage;
}

const GAP = 24;
const SLIDE_DISTANCE = 2000;   // far enough to leave a 1920px screen from any position

// Camera width and columns for 1–6 casters, sized to fit between the map strip and the team bar
function gridFor(n: number): { cols: number; width: number } {
  switch (n) {
    case 1: return { cols: 1, width: 1100 };
    case 2: return { cols: 2, width: 820 };
    case 3: return { cols: 3, width: 570 };
    case 4: return { cols: 2, width: 600 };
    default: return { cols: 3, width: 560 };   // 5 = 3 + 2 centred, 6 = 3 x 2
  }
}

// Left column slides left, right column slides right, a middle column alternates by row
function slideDirection(i: number, cols: number): number {
  const col = i % cols;
  const row = Math.floor(i / cols);
  const mid = (cols - 1) / 2;
  if (col < mid) return -1;
  if (col > mid) return 1;
  return row % 2 === 0 ? -1 : 1;
}

export function CameraGrid({ casterData, frameColour, view }: Props): React.JSX.Element | null {
  const casters = (casterData?.casters ?? []).slice(0, 6);
  if (casters.length === 0) return null;

  const { cols, width } = gridFor(casters.length);
  const out = view !== 'cameras';
  const { camera } = timing(!out);

  return (
    <Box sx={{
      position: 'absolute', top: 96, bottom: 176, left: 0, right: 0,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
    }}>
      <Box sx={{
        display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: `${GAP}px`,
        maxWidth: cols * (width + 14) + (cols - 1) * GAP, 
      }}>
        {casters.map((c, i) => (
          <Box key={i} sx={{
            transform: out ? `translateX(${slideDirection(i, cols) * SLIDE_DISTANCE}px)` : 'translateX(0)',
            transition: `transform ${TIMING.cameraSlide}ms ${EASE} ${camera + i * TIMING.stagger}ms`,
          }}>
            <Camera
              index={i}
              width={width}
              colour={frameColour}
              showText
              caster={{
                url: c.camera.camera_source_url,
                image: c.camera.camera_image_url,
                name: c.name,
                handle: c.handle,
              }}
            />
          </Box>
        ))}
      </Box>
    </Box>
  );
}
