import React from 'react'
import { Container, Row, Col } from 'react-bootstrap';
const Footer1 = () => {
  return (
    <>

<footer
        style={{
          backgroundColor: "#fffaf5",
          minHeight: "320px"
        }}
        className="mt-5 pt-5 pb-4 text-dark"
      >
        <Container>
          <Row className="g-4">

            <Col md={3} sm={6}>
              <h4 className="fw-bold">FoodKart</h4>
              <p className="mt-3">
                FoodKart connects local food stalls, carts, and food vans
                on one platform to help food lovers discover delicious
                street food near them.
              </p>
            </Col>

            <Col md={3} sm={6}>
              <h5 className="fw-bold">Our Services</h5>
              <ul className="list-unstyled mt-3">
                <li className="mb-2">Food Stall Listings</li>
                <li className="mb-2">Live Location Tracking</li>
                <li className="mb-2">Online Ordering</li>
                <li className="mb-2">Vendor Registration</li>
              </ul>
            </Col>

            <Col md={3} sm={6}>
              <h5 className="fw-bold">Quick Links</h5>
              <ul className="list-unstyled mt-3">
                <li className="mb-2">Home</li>
                <li className="mb-2">Explore Vendors</li>
                <li className="mb-2">About Us</li>
                <li className="mb-2">Contact</li>
              </ul>
            </Col>

            <Col md={3} sm={6}>
              <h5 className="fw-bold">Contact Us</h5>
              <p className="mt-3 mb-2">📍 Nashik, Maharashtra</p>
              <p className="mb-2">📞 +91 9876543210</p>
              <p>✉ support@foodkart.com</p>
            </Col>

          </Row>

          <hr />

          <Row>
            <Col className="text-center">
              <p className="mb-0">
                © {new Date().getFullYear()} FoodKart. All Rights Reserved.
              </p>
            </Col>
          </Row>
        </Container>
      </footer>

    </>
  )
}

export default Footer1
