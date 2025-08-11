import { Button, Container, Typography } from '@mui/material';

export const Main = () => {
  return (
    <Container
      sx={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        textAlign: 'center',
        mt: '28px'
      }}
    >
      <Typography
        variant='h1'
        sx={{ fontSize: { xs: '70px' }, fontWeight: '500' }}
      >
        {' '}
        Balancing
      </Typography>
      <Typography variant='h1' sx={{ mt: '129px', fontWeight: '500' }}>
        Crypto Markets
      </Typography>
      <Typography
        sx={{
          width: {
            xs: '90%',
            sm: '80%',
            md: '584px'
          },
          mt: '31px',
          alignItems: 'center',
          alignSelf: 'center'
        }}
      >
        Our fully automated proprietary quantitative trading software provides
        24/7 liquidity to 170+ crypto assets across 25+ centralized spot and
        derivative crypto exchanges.
      </Typography>
      <Button
        onClick={() => alert('I love you baby')}
        variant='contained'
        sx={{
          alignSelf: 'center',
          textAlign: 'center',
          width: '150px',
          mt: '41px',
          borderRadius: '2px',
          mb: '249px',
          background:
            ' linear-gradient(135.00deg, rgba(102, 93, 205, 1),rgba(95, 164, 230, 1) 45%,rgba(210, 171, 103, 1) 100%)'
        }}
      >
        Get In Touch
      </Button>
    </Container>
  );
};
