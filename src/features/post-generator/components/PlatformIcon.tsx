import type { SvgIconProps } from '@mui/material/SvgIcon';
import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import XIcon from '@mui/icons-material/X';
import type { PlatformId } from '../constants';

const ICONS = {
  linkedin: LinkedInIcon,
  x: XIcon,
  instagram: InstagramIcon,
  facebook: FacebookIcon,
} satisfies Record<PlatformId, unknown>;

export default function PlatformIcon({ platform, ...props }: { platform: PlatformId } & SvgIconProps) {
  const Icon = ICONS[platform];
  return <Icon {...props} />;
}
