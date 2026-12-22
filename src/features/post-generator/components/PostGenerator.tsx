'use client';

import { useCallback, useState } from 'react';
import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { useGeneratePost } from '../hooks/useGeneratePost';
import { usePostHistory } from '../hooks/usePostHistory';
import type { GeneratePostResponse } from '../schema';
import GeneratorForm from './GeneratorForm';
import HistoryList from './HistoryList';
import PostPreview from './PostPreview';

/** Form on the left, live preview and history on the right. */
export default function PostGenerator() {
  const [currentPost, setCurrentPost] = useState<GeneratePostResponse | null>(null);
  const { history, addPost, removePost, clearHistory } = usePostHistory();

  const handleSuccess = useCallback(
    (post: GeneratePostResponse) => {
      setCurrentPost(post);
      addPost(post);
    },
    [addPost],
  );
  const { generate, isLoading, error, clearError } = useGeneratePost(handleSuccess);

  const handleRemove = (id: string) => {
    removePost(id);
    if (currentPost?.id === id) setCurrentPost(null);
  };

  const handleClear = () => {
    clearHistory();
    setCurrentPost(null);
  };

  return (
    <Grid container spacing={3} sx={{ alignItems: 'flex-start' }}>
      <Grid size={{ xs: 12, md: 6 }}>
        <Paper variant="outlined" sx={{ p: { xs: 2.5, sm: 3.5 }, borderRadius: 3 }}>
          <Typography variant="h5" component="h2" gutterBottom>
            Configura tu post
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            Cuanto más concreto sea el tema, mejor será el resultado.
          </Typography>
          <GeneratorForm onSubmit={generate} isLoading={isLoading} error={error} onDismissError={clearError} />
        </Paper>
      </Grid>

      <Grid size={{ xs: 12, md: 6 }} sx={{ position: { md: 'sticky' }, top: { md: 88 } }}>
        <Stack spacing={2}>
          <PostPreview post={currentPost} isLoading={isLoading} onRegenerate={(post) => generate(post.input)} />
          <HistoryList
            history={history}
            selectedId={currentPost?.id ?? null}
            onSelect={setCurrentPost}
            onRemove={handleRemove}
            onClear={handleClear}
          />
        </Stack>
      </Grid>
    </Grid>
  );
}
