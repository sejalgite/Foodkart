import React from 'react'
import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';
import c1 from '../assets/c1.png'
import c2 from '../assets/c2.png'
import c3 from '../assets/c3.png'



const Kart = () => {
  return (
    <>
     <div className='mt-5 ms-5 me-5 d-flex  gap-5 justify-content-center'>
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

    <br>
    </br>
     <div className='mt-5 ms-5 me-5 d-flex  gap-5 justify-content-center'>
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

export default Kart
