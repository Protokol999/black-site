import { Container, Stack, Typography } from '@mui/material';
import { logo } from '../assets';

export const Footer = () => {
  return (
    <Container
      sx={{
        p: '97px 160px 64px 160px',
        borderTop: '1px solid rgba(255, 255, 255, 0.25)'
      }}
    >
      <Stack direction={{ xs: 'column', md: 'row' }}>
        <Stack direction='column' sx={{ width: { xs: 'auto', md: '1056px ' } }}>
          <Typography>Gravity Team</Typography>
          <Typography variant='body2' sx={{ mt: '16px' }}>
            About Us
          </Typography>
          <Typography variant='body2' color='' sx={{ mt: '10px' }}>
            Work With US
          </Typography>
        </Stack>
        <img src={logo} alt='logo' />
      </Stack>
    </Container>
  );
};
