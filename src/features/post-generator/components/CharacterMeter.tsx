import Box from '@mui/material/Box';
import LinearProgress from '@mui/material/LinearProgress';
import Typography from '@mui/material/Typography';

type CharacterMeterProps = { count: number; max: number; platformLabel: string };

/** Characters used against the platform limit; turns red when the post does not fit. */
export default function CharacterMeter({ count, max, platformLabel }: CharacterMeterProps) {
  const ratio = count / max;
  const color = ratio > 1 ? 'error' : ratio > 0.9 ? 'warning' : 'primary';

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.75 }}>
        <Typography variant="caption" color="text.secondary">
          Límite de {platformLabel}
        </Typography>
        <Typography variant="caption" color={ratio > 1 ? 'error' : 'text.secondary'} sx={{ fontVariantNumeric: 'tabular-nums' }}>
          {count.toLocaleString('es-AR')} / {max.toLocaleString('es-AR')}
        </Typography>
      </Box>
      <LinearProgress
        variant="determinate"
        value={Math.min(ratio * 100, 100)}
        color={color}
        aria-label={`${count} de ${max} caracteres`}
        sx={{ height: 6, borderRadius: 3 }}
      />
    </Box>
  );
}
