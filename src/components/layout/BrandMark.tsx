'use client';

import Box from '@mui/material/Box';
import AutoAwesomeRoundedIcon from '@mui/icons-material/AutoAwesomeRounded';

/** Gradient tile with the sparkles icon, used as the app logo. */
export default function BrandMark({ size = 34 }: { size?: number }) {
  return (
    <Box
      aria-hidden
      sx={(theme) => ({
        width: size,
        height: size,
        borderRadius: '10px',
        display: 'grid',
        placeItems: 'center',
        color: '#FFFFFF',
        background: `linear-gradient(135deg, ${theme.vars.palette.primary.main}, ${theme.vars.palette.secondary.main})`,
        boxShadow: `0 6px 18px rgba(${theme.vars.palette.primary.mainChannel} / 0.35)`,
      })}
    >
      <AutoAwesomeRoundedIcon sx={{ fontSize: size * 0.55 }} />
    </Box>
  );
}
