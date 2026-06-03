import React from 'react'
import './About.css'

const About = () => {
  return (
    <>
      <header className="about-hero">
        <div className="about-hero-inner">
          <h1>About FoodKart</h1>
          <p className="lead">Connecting local vendors with hungry customers — fresh, fast and friendly.</p>
        </div>
      </header>

      <main className="about-content container mt-5">
        <section className="row align-items-center mb-5">
          <div className="col-md-6">
            <h2>Our Mission</h2>
            <p>
              FoodKart helps small food vendors reach more customers by offering a
              simple platform to showcase menus, accept orders, and build trust through reviews.
            </p>
            <ul>
              <li>Support local businesses</li>
              <li>Deliver fresh food options</li>
              <li>Simple vendor tools</li>
            </ul>
          </div>
          <div className="col-md-6 text-center">
            <div className="about-visual">🍔</div>
          </div>
        </section>

        <section className="team-section mb-5">
          <h3>Meet Our Team</h3>
          <div className="row">
            <div className="col-sm-6 col-md-4 mb-3">
              <div className="team-card p-3">
                <div className="avatar">AG</div>
                <h5>Aarav G.</h5>
                <p className="small">Product & Partnerships</p>
              </div>
            </div>
            <div className="col-sm-6 col-md-4 mb-3">
              <div className="team-card p-3">
                <div className="avatar">SS</div>
                <h5>Sneha S.</h5>
                <p className="small">Design</p>
              </div>
            </div>
            <div className="col-sm-6 col-md-4 mb-3">
              <div className="team-card p-3">
                <div className="avatar">RK</div>
                <h5>Rohit K.</h5>
                <p className="small">Engineering</p>
              </div>
            </div>
          </div>
        </section>

        <section className="cta-section text-center mb-5">
          <h4>Want to join as a vendor?</h4>
          <p>We make onboarding simple — get started in minutes.</p>
          <button className="btn btn-primary">Become a Vendor</button>
        </section>
      </main>
    </>
  )
}

export default About
