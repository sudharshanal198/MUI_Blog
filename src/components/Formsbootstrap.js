import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import { Container, Form, FormLabel } from 'react-bootstrap';
import { Button } from 'react-bootstrap';

const Formsbootstrap = () => {
  return (
    <Container>
        <h3>Registration Form</h3>
        <Form style={{maxWidth:'500px'}}>
            <Form.Group className='mb-3'>
                <Form.Label>Name</Form.Label>
                <Form.Control type='text' placeholder='Enter you name'></Form.Control>
            </Form.Group>
             <Form.Group className='mb-3'>
                <Form.Label>Phone</Form.Label>
                <Form.Control type='number' placeholder='Enter you phone'></Form.Control>
            </Form.Group>
            <Button type='submit' variant='outline-danger'>submit</Button>
        </Form>
    </Container>
  )
}

export default Formsbootstrap
