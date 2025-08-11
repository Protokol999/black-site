import { AppBar, Stack, Toolbar, Typography } from '@mui/material';
import { logo } from '../assets/index';
export const Navbar = () => {
  return (
    <>
      <AppBar
        position='static'
        sx={{
          backgroundColor: '#141619'
        }}
      >
        <Toolbar sx={{ justifyContent: 'space-between', flexWrap: 'wrap' }}>
          <img src={logo} alt='' />
          <Stack direction='row' spacing={2}>
            <Typography
              sx={{
                fontWeight: '400',
                fontSize: '15px'
              }}
              variant='body2'
            >
              ABOUT US
            </Typography>
            <Typography
              sx={{
                fontWeight: '400',
                fontSize: '15px'
              }}
              variant='body2'
            >
              OUR SERVICES
            </Typography>
            <Typography
              sx={{
                fontWeight: '400',
                fontSize: '15px'
              }}
              variant='body2'
            >
              WORK WITH US
            </Typography>
            <Typography
              sx={{
                fontWeight: '400',
                fontSize: '15px'
              }}
              variant='body2'
            >
              BLOG
            </Typography>
          </Stack>
        </Toolbar>
      </AppBar>
    </>
  );
};
