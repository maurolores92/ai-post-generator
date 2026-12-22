'use client';

import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Paper from '@mui/material/Paper';
import Skeleton from '@mui/material/Skeleton';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import CheckRoundedIcon from '@mui/icons-material/CheckRounded';
import ContentCopyRoundedIcon from '@mui/icons-material/ContentCopyRounded';
import DownloadRoundedIcon from '@mui/icons-material/DownloadRounded';
import RefreshRoundedIcon from '@mui/icons-material/RefreshRounded';
import EditNoteRoundedIcon from '@mui/icons-material/EditNoteRounded';
import { useCopyToClipboard } from '@/hooks/useCopyToClipboard';
import { PLATFORMS, TONES } from '../constants';
import { buildPostFileName, countCharacters, downloadTextFile, formatPostForSharing } from '../formatPost';
import type { GeneratePostResponse } from '../schema';
import CharacterMeter from './CharacterMeter';
import PlatformIcon from './PlatformIcon';

type PostPreviewProps = {
  post: GeneratePostResponse | null;
  isLoading: boolean;
  onRegenerate: (post: GeneratePostResponse) => void;
};

const EmptyState = () => (
  <Box sx={{ textAlign: 'center', py: 8, px: 3, color: 'text.secondary' }}>
    <EditNoteRoundedIcon sx={{ fontSize: 56, opacity: 0.5, mb: 1 }} />
    <Typography variant="h6" component="p" color="text.primary" gutterBottom>
      Tu post aparecerá aquí
    </Typography>
    <Typography variant="body2">
      Escribe un tema, elige la plataforma y el tono, y genera un post listo para publicar.
    </Typography>
  </Box>
);

const LoadingState = () => (
  <Box sx={{ p: 3 }} aria-busy="true" aria-label="Generando el post">
    <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center', mb: 3 }}>
      <Skeleton variant="circular" width={44} height={44} />
      <Box sx={{ flex: 1 }}>
        <Skeleton width="40%" />
        <Skeleton width="25%" />
      </Box>
    </Stack>
    {[100, 95, 98, 70, 90, 60].map((width, index) => (
      <Skeleton key={index} width={`${width}%`} sx={{ mb: 0.5 }} />
    ))}
  </Box>
);

export default function PostPreview({ post, isLoading, onRegenerate }: PostPreviewProps) {
  const { copy, copiedKey } = useCopyToClipboard();

  if (isLoading) return <PreviewFrame><LoadingState /></PreviewFrame>;
  if (!post) return <PreviewFrame><EmptyState /></PreviewFrame>;

  const platform = PLATFORMS[post.input.platform];
  const shareText = formatPostForSharing(post);
  const isCopied = copiedKey === 'post';

  return (
    <PreviewFrame>
      <Box sx={{ p: { xs: 2.5, sm: 3 } }}>
        <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center', mb: 2.5 }}>
          <Avatar sx={{ bgcolor: 'primary.main', color: 'primary.contrastText', fontWeight: 700 }}>TM</Avatar>
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Typography sx={{ fontWeight: 700, lineHeight: 1.3 }}>Tu marca</Typography>
            <Typography variant="caption" color="text.secondary">
              Vista previa · {TONES[post.input.tone]}
            </Typography>
          </Box>
          <Chip
            icon={<PlatformIcon platform={post.input.platform} fontSize="small" />}
            label={platform.label}
            size="small"
            variant="outlined"
          />
        </Stack>

        <Typography component="div" sx={{ whiteSpace: 'pre-wrap', lineHeight: 1.75, wordBreak: 'break-word' }}>
          {post.content}
        </Typography>

        {post.hashtags.length > 0 && (
          <Stack direction="row" useFlexGap sx={{ flexWrap: 'wrap', gap: 1, mt: 2 }}>
            {post.hashtags.map((hashtag) => (
              <Chip
                key={hashtag}
                label={copiedKey === hashtag ? 'Copiado' : hashtag}
                size="small"
                color="primary"
                variant="outlined"
                onClick={() => copy(hashtag, hashtag)}
                aria-label={`Copiar ${hashtag}`}
              />
            ))}
          </Stack>
        )}

        <Box sx={{ mt: 3 }}>
          <CharacterMeter count={countCharacters(shareText)} max={platform.maxChars} platformLabel={platform.label} />
        </Box>
      </Box>

      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        spacing={1}
        sx={{ p: 2, borderTop: 1, borderColor: 'divider', bgcolor: 'action.hover' }}
      >
        <Button
          variant="contained"
          startIcon={isCopied ? <CheckRoundedIcon /> : <ContentCopyRoundedIcon />}
          color={isCopied ? 'success' : 'primary'}
          onClick={() => copy(shareText, 'post')}
          sx={{ flex: 1 }}
        >
          {isCopied ? 'Copiado' : 'Copiar post'}
        </Button>
        <Button
          variant="outlined"
          startIcon={<DownloadRoundedIcon />}
          onClick={() => downloadTextFile(buildPostFileName(post.input.platform, post.generatedAt), shareText)}
          sx={{ flex: 1 }}
        >
          Descargar .txt
        </Button>
        <Button variant="text" startIcon={<RefreshRoundedIcon />} onClick={() => onRegenerate(post)} sx={{ flex: 1 }}>
          Otra versión
        </Button>
      </Stack>
    </PreviewFrame>
  );
}

function PreviewFrame({ children }: { children: React.ReactNode }) {
  return (
    <Paper variant="outlined" sx={{ overflow: 'hidden', borderRadius: 3 }} aria-live="polite">
      {children}
    </Paper>
  );
}
