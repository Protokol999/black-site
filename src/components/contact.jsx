import {
  Button,
  Container,
  Dialog,
  DialogActions,
  DialogContent,
  Typography
} from '@mui/material';
import { useState } from 'react';
import { FormContact } from './formContact';

export const Contact = () => {
  const [open, setOpen] = useState(false);
  const handleOpen = () => {
    setOpen(true);
  };
  const handleClose = () => {
    setOpen(false);
  };
  return (
    <Container
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        p: '100px 192px 128px 192px'
      }}
    >
      <Typography
        variant='h2'
        sx={{ fontSize: { xs: '28px', md: '56px' }, fontWeight: '500' }}
      >
        Contact US
      </Typography>
      <Typography sx={{ width: { xs: '350px', md: '624px' }, mt: '24px' }}>
        We are always open to discuss new value-adding partnerships. Do reach
        out if you are an exchange or a project looking for liquidity; an
        algorithmic trader or a software developer looking to improve the
        markets with us or just have a great idea you can’t wait to share with
        us!
      </Typography>
      <Button
        onClick={handleOpen}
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
      <Dialog sx={{ borderRadius: '50px' }} open={open} onClose={handleClose}>
        <DialogContent>
          <FormContact />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Закрыть</Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};
