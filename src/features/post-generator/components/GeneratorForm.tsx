'use client';

import { Controller, useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';
import FormControlLabel from '@mui/material/FormControlLabel';
import MenuItem from '@mui/material/MenuItem';
import Stack from '@mui/material/Stack';
import Switch from '@mui/material/Switch';
import TextField from '@mui/material/TextField';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import Typography from '@mui/material/Typography';
import AutoAwesomeRoundedIcon from '@mui/icons-material/AutoAwesomeRounded';
import {
  LENGTHS,
  LENGTH_IDS,
  PLATFORMS,
  PLATFORM_IDS,
  TONES,
  TONE_IDS,
  TOPIC_MAX_LENGTH,
} from '../constants';
import { DEFAULT_INPUT, generatePostInputSchema, type GeneratePostInput } from '../schema';
import PlatformIcon from './PlatformIcon';

type GeneratorFormProps = {
  onSubmit: (input: GeneratePostInput) => void;
  isLoading: boolean;
  error: string | null;
  onDismissError: () => void;
};

const TOPIC_EXAMPLES = [
  'Cómo la IA está cambiando la atención al cliente',
  'Lanzamiento de mi nuevo curso de React',
  '5 errores comunes al pedir un aumento',
];

const FieldLabel = ({ children }: { children: string }) => (
  <Typography variant="subtitle2" component="p" sx={{ mb: 1 }}>
    {children}
  </Typography>
);

export default function GeneratorForm({ onSubmit, isLoading, error, onDismissError }: GeneratorFormProps) {
  const { control, handleSubmit, setValue } = useForm<GeneratePostInput>({
    resolver: zodResolver(generatePostInputSchema),
    defaultValues: DEFAULT_INPUT,
    mode: 'onTouched',
  });
  const topicLength = useWatch({ control, name: 'topic' }).length;

  return (
    <Box component="form" noValidate onSubmit={handleSubmit(onSubmit)}>
      <Stack spacing={3}>
        <Box>
          <Controller
            name="topic"
            control={control}
            render={({ field, fieldState }) => (
              <TextField
                {...field}
                label="¿Sobre qué quieres publicar?"
                placeholder="Ej: Cómo la IA está cambiando la atención al cliente"
                multiline
                minRows={3}
                required
                error={Boolean(fieldState.error)}
                helperText={fieldState.error?.message ?? `${topicLength}/${TOPIC_MAX_LENGTH}`}
                slotProps={{ htmlInput: { maxLength: TOPIC_MAX_LENGTH } }}
              />
            )}
          />
          <Stack direction="row" useFlexGap sx={{ flexWrap: 'wrap', gap: 1, mt: 1.5 }}>
            {TOPIC_EXAMPLES.map((example) => (
              <Button
                key={example}
                size="small"
                variant="outlined"
                color="inherit"
                onClick={() => setValue('topic', example, { shouldValidate: true })}
                sx={{ borderRadius: 99, borderColor: 'divider', color: 'text.secondary', fontWeight: 500 }}
              >
                {example}
              </Button>
            ))}
          </Stack>
        </Box>

        <Box>
          <FieldLabel>Plataforma</FieldLabel>
          <Controller
            name="platform"
            control={control}
            render={({ field }) => (
              <ToggleButtonGroup
                exclusive
                fullWidth
                value={field.value}
                onChange={(_, value: GeneratePostInput['platform'] | null) => value && field.onChange(value)}
                aria-label="Plataforma"
                sx={{ flexWrap: { xs: 'wrap', sm: 'nowrap', md: 'wrap', lg: 'nowrap' } }}
              >
                {PLATFORM_IDS.map((platform) => (
                  <ToggleButton key={platform} value={platform} sx={{ gap: 1, flex: { xs: '1 1 45%', sm: 1, md: '1 1 45%', lg: 1 } }}>
                    <PlatformIcon platform={platform} fontSize="small" />
                    {PLATFORMS[platform].label}
                  </ToggleButton>
                ))}
              </ToggleButtonGroup>
            )}
          />
        </Box>

        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
          <Controller
            name="tone"
            control={control}
            render={({ field }) => (
              <TextField {...field} select label="Tono">
                {TONE_IDS.map((tone) => (
                  <MenuItem key={tone} value={tone}>
                    {TONES[tone]}
                  </MenuItem>
                ))}
              </TextField>
            )}
          />
          <Controller
            name="audience"
            control={control}
            render={({ field, fieldState }) => (
              <TextField
                {...field}
                label="Público objetivo (opcional)"
                placeholder="Ej: líderes de RR. HH."
                error={Boolean(fieldState.error)}
                helperText={fieldState.error?.message}
              />
            )}
          />
        </Stack>

        <Box>
          <FieldLabel>Extensión</FieldLabel>
          <Controller
            name="length"
            control={control}
            render={({ field }) => (
              <ToggleButtonGroup
                exclusive
                fullWidth
                value={field.value}
                onChange={(_, value: GeneratePostInput['length'] | null) => value && field.onChange(value)}
                aria-label="Extensión"
              >
                {LENGTH_IDS.map((length) => (
                  <ToggleButton key={length} value={length}>
                    {LENGTHS[length].label}
                  </ToggleButton>
                ))}
              </ToggleButtonGroup>
            )}
          />
        </Box>

        <Stack direction="row" spacing={3}>
          <Controller
            name="includeEmojis"
            control={control}
            render={({ field }) => (
              <FormControlLabel
                control={<Switch checked={field.value} onChange={(event) => field.onChange(event.target.checked)} />}
                label="Emojis"
              />
            )}
          />
          <Controller
            name="includeHashtags"
            control={control}
            render={({ field }) => (
              <FormControlLabel
                control={<Switch checked={field.value} onChange={(event) => field.onChange(event.target.checked)} />}
                label="Hashtags"
              />
            )}
          />
        </Stack>

        {error && (
          <Alert severity="error" onClose={onDismissError}>
            {error}
          </Alert>
        )}

        <Button
          type="submit"
          variant="contained"
          size="large"
          disabled={isLoading}
          startIcon={isLoading ? <CircularProgress size={18} color="inherit" /> : <AutoAwesomeRoundedIcon />}
          sx={(theme) => ({
            py: 1.5,
            color: '#FFFFFF',
            background: `linear-gradient(135deg, ${theme.vars.palette.primary.dark}, ${theme.vars.palette.secondary.dark})`,
            '&.Mui-disabled': { color: '#FFFFFF', opacity: 0.7 },
          })}
        >
          {isLoading ? 'Generando…' : 'Generar post'}
        </Button>
      </Stack>
    </Box>
  );
}
