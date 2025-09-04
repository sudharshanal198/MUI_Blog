import { Box, Button, Container, TextField, Typography } from '@mui/material'
import React from 'react'

const Formsmui = () => {
  return (
    <Container maxWidth="sm" sx={{mt:4}}>
        <Typography variant='h5' sx={{color:'red'}}>
            Contact Form
        </Typography>
        <Box sx={{display:'flex' ,flexDirection:'column',gap:'2'}}>
            <TextField label='Name' variant='outlined'  />
            <TextField label='Email' variant='outlined' />
            <TextField label='Message'  multiline rows={4} variant='outlined'  />

            <Button variant='contained' color='primary'>Send</Button>
        </Box>
    </Container>
  )
}

export default Formsmui
