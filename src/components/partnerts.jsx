import { Box, Container, Typography, Stack } from '@mui/material';
import { solana, near, mena, icons } from '../assets';

const images = [solana, near, mena];

export const Partnerts = () => {
  return (
    <Container sx={{ py: 8 }}>
      <Box
        sx={{
          perspective: '1200px',
          width: 300,
          height: 300,
          mx: 'auto'
        }}
      >
        <Box
          sx={{
            width: '100%',
            height: '100%',
            position: 'relative',
            transformStyle: 'preserve-3d',
            animation: 'spin3d 12s linear infinite'
          }}
        >
          {images.map((src, i) => (
            <Box
              key={i}
              component='img'
              src={src}
              alt={`icon-${i}`}
              sx={{
                width: 100,
                height: 100,
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: `rotateY(${
                  i * (360 / images.length)
                }deg) translateZ(250px) translateY(-50%) translateX(-50%)`
              }}
            />
          ))}
        </Box>
      </Box>

      <style>
        {`
          @keyframes spin3d {
            from {
              transform: rotateY(0deg);
            }
            to {
              transform: rotateY(360deg);
            }
          }
        `}
      </style>

      <Stack
        spacing={{ xs: 4, md: 8, lg: 10 }}
        direction={{ xs: 'column', lg: 'row' }}
        alignItems={{ xs: 'center', lg: 'flex-start' }}
        justifyContent='space-between'
        sx={{
          mt: { xs: 4, md: 8 },
          textAlign: { xs: 'center', lg: 'left' },
          px: { xs: 2, md: 4 }
        }}
      >
        <Typography
          variant='h2'
          sx={{
            fontWeight: 600,
            mb: { xs: 2, md: 0 }
          }}
        >
          Our Partners & Friends
        </Typography>

        <Box
          component='img'
          src={icons}
          alt='icons'
          sx={{ maxWidth: '100%', height: 'auto' }}
        />
      </Stack>
    </Container>
  );
};
