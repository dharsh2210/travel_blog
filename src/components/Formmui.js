import { Box, Button, Container, TextField, Typography } from '@mui/material'
import React from 'react'

const Formmui = () => {
  return (
    <Container maxWidth='sm'sx={{mt:4}} >
        <Typography variant='h4'>
            Contact Form
        </Typography> <br />
        <Box sx={{display:'flex',flexDirection:'column'}}>
            <TextField label='Name' variant='outlined' /> <br />
            <TextField label='Email' variant='outlined' /><br />
            <TextField label='Message' multiline rows={4} variant='outlined' /><br />
            <Button variant='contained'color='secondary'>Send</Button> <br />
        </Box>
    </Container>
  )
}

export default Formmui
