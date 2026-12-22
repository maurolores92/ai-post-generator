import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import HeroSection from '@/features/landing/HeroSection';
import HowItWorksSection from '@/features/landing/HowItWorksSection';
import PostGenerator from '@/features/post-generator/components/PostGenerator';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <Box component="section" id="generador" aria-label="Generador de posts" sx={{ scrollMarginTop: 80 }}>
        <Container maxWidth="lg">
          <PostGenerator />
        </Container>
      </Box>
      <HowItWorksSection />
    </>
  );
}
