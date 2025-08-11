import { Box, Container, Grid, Typography } from '@mui/material';

export const About = () => {
  const stats = [
    { value: '~$100 billion', label: 'cumulative trading volume to date' },
    {
      value: '0.8%',
      label: 'of the global crypto spot trading volume',
      gradient: true
    },
    { value: '~30', label: 'Gravity Teammates (& growing)' },
    { value: '25+', label: 'leading global and local crypto exchanges' },
    { value: '2017', label: 'start, crypto-natives' },
    { value: '1,200+', label: 'crypto-asset pairs' },
    { value: '24/7', label: 'liquidity' },
    { value: '5 billion+', label: 'trades done to date' }
  ];

  return (
    <Container sx={{ mt: '128px', textAlign: 'center' }}>
      <Typography variant='h2' sx={{ fontWeight: 500 }}>
        About Gravity Team
      </Typography>
      <Typography
        sx={{
          maxWidth: '612px',
          mt: '24px',
          fontWeight: 400,
          mx: 'auto'
        }}
      >
        At Gravity Team, we are on the mission to balance the supply and demand
        across crypto markets worldwide. We are a crypto native market maker
        founded by traders, developers, and innovators who are strong believers
        and supporters of the future of decentralization and digital assets.
      </Typography>

      {/* Сетка */}
      <Box sx={{ mt: 10, mb: '128px', maxWidth: '1100px' }}>
        <Grid container spacing={1}>
          {stats.map((item, index) => (
            <Grid
              item
              xs={12}
              sm={6}
              md={3}
              key={index}
              sx={{
                height: '180px',
                width: '264px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexDirection: 'column',
                px: 2,
                textAlign: 'center',
                background: item.gradient
                  ? 'linear-gradient(135deg, rgba(102, 93, 205, 1), rgba(95, 164, 230, 1) 45%, rgba(210, 171, 103, 1) 100%)'
                  : 'rgba(255,255,255,0.02)',
                color: '#fff',
                borderRadius: '12px',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                transition: 'all 0.3s ease',
                boxShadow: item.gradient
                  ? '0 0 20px rgba(210, 171, 103, 0.4)'
                  : 'none',

                '&:hover': {
                  transform: 'scale(1.03)',
                  boxShadow: item.gradient
                    ? '0 0 30px rgba(210, 171, 103, 0.7)'
                    : '0 0 20px rgba(255, 255, 255, 0.15)',
                  borderColor: 'rgba(255, 255, 255, 0.3)'
                }
              }}
            >
              <Typography variant='h6' sx={{ fontWeight: 600 }}>
                {item.value}
              </Typography>
              <Typography
                variant='body2'
                sx={{
                  opacity: 0.8,
                  mt: 1,
                  maxWidth: '200px'
                }}
              >
                {item.label}
              </Typography>
            </Grid>
          ))}
        </Grid>
      </Box>
    </Container>
  );
};
