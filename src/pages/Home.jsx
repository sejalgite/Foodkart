import React from 'react'
import hero from '../assets/hero.png'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Carousel from 'react-bootstrap/Carousel';
import c1 from '../assets/c1.png'
import c2 from '../assets/c2.png'
import c3 from '../assets/c3.png'
import bg1 from '../assets/bg1.png'
import bg2 from '../assets/bg2.png'
import bg3 from '../assets/bg3.png'


const Home = () => {
  return (
    <>

 <Carousel>
      <Carousel.Item>
        <img src={bg1} width="100%" height="500vh" alt="First slide" /> 
        
        <Carousel.Caption>
          <h3>First slide label</h3>
          <p>Nulla vitae elit libero, a pharetra augue mollis interdum.</p>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
        <img src={bg2} width="100%" height="500vh" alt="First slide" /> 
 
        <Carousel.Caption>
          <h3>Second slide label</h3>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
        <img src={bg3} width="100%" height="500vh" alt="First slide" /> 
        <Carousel.Caption>
          <h3>Third slide label</h3>
          <p>
            Praesent commodo cursus magna, vel scelerisque nisl consectetur.
          </p>
        </Carousel.Caption>
      </Carousel.Item>
    </Carousel>

    <div className='mt-5 ms-5 d-flex  gap-5 justify-content-center'>
       <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src={c1}  style={{ height: "250px", objectFit: "cover" }}/>
      <Card.Body>
        <Card.Title>The Foodie Tribes</Card.Title>
        <Card.Text>
          Fresh burgers and chilled drinks served hot and fast at your favorite food cart.
        </Card.Text>
        <Button variant="primary">Go somewhere</Button>
      </Card.Body>
    </Card>

    <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src={c2}  style={{ height: "250px", objectFit: "cover" }}/>
      <Card.Body>
        <Card.Title>Food Market</Card.Title>
        <Card.Text>
          Explore a vibrant food market filled with authentic local street food flavors.
        </Card.Text>
        <Button variant="primary">Go somewhere</Button>
      </Card.Body>
    </Card>

    <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src={c3}  style={{ height: "250px", objectFit: "cover" }}/>
      <Card.Body>
        <Card.Title>Sandwich spot</Card.Title>
        <Card.Text>
          Delicious grilled sandwiches made fresh with tasty fillings and crunchy veggies.


        </Card.Text>
        <Button variant="primary">Go somewhere</Button>
      </Card.Body>
    </Card>
    </div>
    </>
  )
}

export default Home
