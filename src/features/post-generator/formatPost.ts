import type { GeneratedPost } from './schema';

/** Text ready to paste in the social network: the post, a blank line and the hashtags. */
export const formatPostForSharing = ({ content, hashtags }: GeneratedPost) =>
  hashtags.length > 0 ? `${content}\n\n${hashtags.join(' ')}` : content;

export const countCharacters = (text: string) => Array.from(text).length;

/** "post-linkedin-2026-12-22.txt" */
export const buildPostFileName = (platform: string, generatedAt: string) =>
  `post-${platform}-${generatedAt.slice(0, 10)}.txt`;

export const downloadTextFile = (fileName: string, text: string) => {
  const url = URL.createObjectURL(new Blob([text], { type: 'text/plain;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = fileName;
  link.click();
  URL.revokeObjectURL(url);
};
