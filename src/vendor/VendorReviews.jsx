import React from 'react'

const VendorReviews = () => {
  return (
    <>

      <div className="container mt-5">

        <div className="card shadow p-4">

          <h2 className="mb-4">
            Reviews & Ratings ⭐
          </h2>

          {/* REVIEW 1 */}

          <div className="card p-3 mb-3">

            <h5>
              Rahul Patil
            </h5>

            <p>
              Amazing food quality and fast service.
            </p>

            <h6>
              ⭐⭐⭐⭐⭐
            </h6>

          </div>

          {/* REVIEW 2 */}

          <div className="card p-3 mb-3">

            <h5>
              Sneha Sharma
            </h5>

            <p>
              Best street food in the area.
            </p>

            <h6>
              ⭐⭐⭐⭐
            </h6>

          </div>

          {/* REVIEW 3 */}

          <div className="card p-3">

            <h5>
              Aditya Joshi
            </h5>

            <p>
              Good taste and affordable prices.
            </p>

            <h6>
              ⭐⭐⭐⭐⭐
            </h6>

          </div>

        </div>

      </div>

    </>
  )
}

export default VendorReviews