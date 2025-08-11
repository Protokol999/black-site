import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import {
  Button,
  Container,
  Stack,
  Typography,
  useMediaQuery,
  useTheme
} from '@mui/material';
import { blob, div, exchange } from '../assets/index';

export const Crypto = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  return (
    <Container
      sx={{
        position: 'relative',
        maxWidth: '1100px',
        px: { xs: 2, md: 0 },
        mb: 10
      }}
    >
      <img
        src={blob}
        alt='blob background'
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          zIndex: 0,
          pointerEvents: 'none'
        }}
      />

      <Stack
        direction='column'
        sx={{
          alignItems: 'center',
          textAlign: 'center',
          mt: { xs: 6, md: 10 },
          position: 'relative',
          zIndex: 1
        }}
        spacing={2}
      >
        <Typography
          variant='h2'
          sx={{
            fontWeight: '500',
            fontSize: { xs: '28px', sm: '32px', md: '48px' }
          }}
        >
          Crypto Market Making
        </Typography>
        <Typography
          sx={{
            width: { xs: '100%', sm: '90%', md: '620px' },
            fontSize: { xs: '14px', sm: '16px', md: '18px' },
            color: 'text.secondary',
            px: { xs: 1, md: 0 }
          }}
        >
          We are a global crypto liquidity provider and algorithmic market
          maker. We trade digital assets listed on Centralized Exchanges in over
          15 countries worldwide.
        </Typography>
      </Stack>

      <Stack
        direction={{ xs: 'column', md: 'row' }}
        sx={{
          mt: { xs: 6, md: '122px' },
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: { xs: 6, md: 0 },
          position: 'relative',
          zIndex: 1
        }}
      >
        <Stack
          direction='column'
          sx={{
            width: { xs: '100%', md: '422px' },
            textAlign: { xs: 'center', md: 'left' },
            alignItems: { xs: 'center', md: 'flex-start' }
          }}
          spacing={2}
        >
          <Typography
            variant='h4'
            sx={{ fontSize: { xs: '22px', md: '32px' } }}
          >
            Market Making for Crypto Projects
          </Typography>
          <Typography
            variant='h5'
            sx={{
              fontSize: { xs: '16px', md: '24px' },
              fontWeight: 500,
              mt: 0
            }}
          >
            Accelerate your token’s journey by boosting its liquidity
          </Typography>
          <Typography
            variant='body2'
            sx={{
              fontSize: { xs: '14px', md: '16px' },
              maxWidth: { xs: '100%', md: '500px' },
              mt: 1
            }}
          >
            We invest in building long-term, sustainable relationships and
            support our projects in their growth journey with our services,
            industry expertise and network.
          </Typography>

          <Button
            endIcon={
              <ArrowForwardIcon
                sx={{
                  fontSize: '32px',
                  background:
                    'linear-gradient(90deg, #665DCD, #5FA4E6 45%, #D2AB67)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  transition: 'transform 0.3s ease'
                }}
              />
            }
            variant='text'
            sx={{
              mt: '32px',
              p: 0,
              color: 'white',
              fontSize: { xs: '20px', md: '24px' },
              fontWeight: 400,
              textTransform: 'none',
              position: 'relative',
              alignSelf: { xs: 'center', md: 'flex-start' },
              '&:hover .MuiSvgIcon-root': {
                transform: 'translateX(6px)'
              },
              '&::after': {
                content: '""',
                position: 'absolute',
                left: 0,
                bottom: '-8px',
                width: '100%',
                height: '4px',
                background:
                  'linear-gradient(90deg, #665DCD, #5FA4E6 45%, #D2AB67)',
                borderRadius: '2px',
                transition: 'width 0.3s ease'
              },
              '&:hover::after': {
                width: '100%'
              }
            }}
          >
            Learn more
          </Button>
        </Stack>

        <img
          src={div}
          alt='div'
          style={{
            maxWidth: '100%',
            width: isMobile ? '100%' : 'auto',
            height: 'auto',
            objectFit: 'contain'
          }}
        />
      </Stack>

      <Stack
        sx={{ mt: { xs: 12, md: '160px' }, px: { xs: 0, md: 2 } }}
        direction={{ xs: 'column', md: 'row' }}
        spacing={{ xs: 4, md: 10 }}
        alignItems='center'
        justifyContent='space-between'
        position='relative'
        zIndex={1}
      >
        <img
          src={exchange}
          alt='exchange'
          style={{
            maxWidth: '100%',
            width: isMobile ? '100%' : 'auto',
            height: 'auto',
            objectFit: 'contain'
          }}
        />
        <Stack
          direction='column'
          sx={{
            maxWidth: { xs: '100%', md: '480px' },
            textAlign: { xs: 'center', md: 'left' },
            alignItems: { xs: 'center', md: 'flex-start' }
          }}
          spacing={2}
        >
          <Typography
            variant='h4'
            sx={{ fontSize: { xs: '24px', md: '32px' } }}
          >
            Market Making for Crypto Exchanges
          </Typography>
          <Typography
            variant='h5'
            sx={{
              fontSize: { xs: '18px', md: '24px' },
              fontWeight: 500,
              mt: 0
            }}
          >
            Attract more traders and projects with deep order books & liquidity
          </Typography>
          <Typography
            sx={{
              mt: 1,
              fontSize: { xs: '14px', md: '16px' }
            }}
          >
            Our world-class market making services are proven to help local and
            emerging exchanges win traders and gain market-leading positions of
            up to 90% market dominance.
          </Typography>
          <Button
            endIcon={
              <ArrowForwardIcon
                sx={{
                  fontSize: '32px',
                  background:
                    'linear-gradient(90deg, #665DCD, #5FA4E6 45%, #D2AB67)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  transition: 'transform 0.3s ease'
                }}
              />
            }
            variant='text'
            sx={{
              mt: '32px',
              p: 0,
              color: 'white',
              fontSize: { xs: '20px', md: '24px' },
              fontWeight: 400,
              textTransform: 'none',
              position: 'relative',
              alignSelf: { xs: 'center', md: 'flex-start' },
              '&:hover .MuiSvgIcon-root': {
                transform: 'translateX(6px)'
              },
              '&::after': {
                content: '""',
                position: 'absolute',
                left: 0,
                bottom: '-8px',
                width: '100%',
                height: '4px',
                background:
                  'linear-gradient(90deg, #665DCD, #5FA4E6 45%, #D2AB67)',
                borderRadius: '2px',
                transition: 'width 0.3s ease'
              },
              '&:hover::after': {
                width: '100%'
              }
            }}
          >
            Learn more
          </Button>
        </Stack>
      </Stack>
    </Container>
  );
};
