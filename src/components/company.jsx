import {
  Container,
  Stack,
  Typography,
  useTheme,
  useMediaQuery
} from '@mui/material';
import { leftf, right } from '../assets/index';

export const Company = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm')); // <600px

  return (
    <Container
      sx={{
        mt: { xs: '64px', md: '127px' },
        display: 'flex',
        justifyContent: 'center',
        textAlign: 'center',
        px: { xs: 2, sm: 4 }
      }}
    >
      <Stack direction='column' alignItems='center'>
        <Typography
          variant='h2'
          sx={{
            fontSize: { xs: '28px', md: '40px' },
            fontWeight: 600
          }}
        >
          We are in a good company
        </Typography>

        <Typography
          sx={{
            mt: '20px',
            width: { xs: '100%', md: '603px' },
            fontSize: { xs: '16px', md: '18px' }
          }}
        >
          Our partnerships have delivered great value to our projects and we’re
          happy to share some of their feedback below
        </Typography>

        <Stack
          sx={{
            mt: '27px',
            justifyContent: 'center',
            textAlign: 'center',
            flexDirection: 'row',
            gap: 4
          }}
        >
          <img
            src={leftf}
            alt='left'
            style={{ width: isMobile ? 32 : 48, height: 'auto' }}
          />
          <img
            src={right}
            alt='right'
            style={{ width: isMobile ? 32 : 48, height: 'auto' }}
          />
        </Stack>

        <Typography
          variant='h5'
          sx={{
            mt: '36px',
            width: { xs: '100%', md: '678px' },
            fontSize: { xs: '14px', md: '18px' },
            lineHeight: 1.6
          }}
        >
          Since 2019, Gravity team has been an astounding market maker for
          Bitkub. They have proven themselves to be one of the most consistent,
          committed and driven market makers on our exchange. Gravity Team has
          contributed high-quality volume and has proven to be very reliable and
          trustworthy partner. We strongly advocate Gravity Team as they have
          been an indispensable part of our market-making team.
        </Typography>

        <Typography
          sx={{
            mt: '38px',
            mb: { xs: '100px', md: '209px' },
            fontSize: { xs: '14px', md: '16px' },
            fontWeight: 500
          }}
        >
          Atthakrit Chimplapibul
        </Typography>
      </Stack>
    </Container>
  );
};
