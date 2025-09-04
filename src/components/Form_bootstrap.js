import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import { Button, Container, Form} from 'react-bootstrap';
const Formbootstrap = () => {
  return (
    <div>
      <Container className='mt-4' style={{maxwidth:'500px'}}>
        <h3>Contact Form</h3>
        <Form>
            <Form.Group className='mb-3'>
                <Form.Label>Name</Form.Label>
                <Form.Control type='text'placeholder='Enter your Name'></Form.Control>
            </Form.Group>
            <Form.Group className='mb-3'>
                <Form.Label>Phone</Form.Label>
                <Form.Control type='number'placeholder='91+'></Form.Control>
            </Form.Group>
            <Form.Group className='mb-3'>
                <Form.Label>Address</Form.Label>
                <Form.Control as='textarea'rows={4} placeholder='Enter your Name'></Form.Control>
            </Form.Group>
            <Button type='submit'variant='secondary'>Submit</Button>
        </Form>
      </Container>
    </div>
  )
}

export default Formbootstrap
