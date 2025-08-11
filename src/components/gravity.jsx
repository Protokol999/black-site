import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { Button, Container, Stack, Typography } from '@mui/material';

export const Gravity = () => {
  return (
    <Container sx={{ mt: { xs: 6, md: 12 } }}>
      <Stack
        spacing={{ xs: 4, md: 10 }}
        direction={{ xs: 'column', sm: 'row' }}
        alignItems='center'
        justifyContent='center'
      >
        <Stack
          direction='column'
          alignItems={{ xs: 'center', sm: 'flex-start' }}
          textAlign={{ xs: 'center', sm: 'left' }}
        >
          <Typography
            sx={{
              fontSize: { xs: '26px', sm: '53px' },
              fontWeight: 500,
              lineHeight: 1.2
            }}
            variant='h2'
          >
            Join
            <br />
            Gravity Team
          </Typography>
        </Stack>

        <Stack
          direction='column'
          alignItems={{ xs: 'center', lg: 'flex-start' }}
          textAlign={{ xs: 'center', lg: 'left' }}
          width={{ xs: '100%', md: '505px' }}
        >
          <Typography>
            Join our community of innovators, problem solvers and owners who
            apply scientific discovery techniques to make crypto markets a
            better place for everyone.
          </Typography>
          <Typography sx={{ mt: '24px' }}>
            As we emphasize it in our name – Gravity Team, we are a team. A team
            of bright, talented people, each masters of their specialty, curious
            about the world and eager to solve the new exciting cryptocurrency
            market problems, build cool stuff and have fun whilst doing so!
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
              mb: '128px',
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
