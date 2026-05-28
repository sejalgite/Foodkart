import React from 'react'

const VendorOrders = () => {
  return (
    <>

      <div className="container mt-5">

        <div className="card shadow p-4">

          <h2 className="mb-4">
            Party Orders 🎉
          </h2>

          {/* ORDER 1 */}

          <div className="card p-3 mb-3">

            <h5>
              Birthday Party Order
            </h5>

            <p>
              50 Burgers + 50 Cold Drinks
            </p>

            <p>
              Location: Aurangabad
            </p>

          </div>

          {/* ORDER 2 */}

          <div className="card p-3">

            <h5>
              College Fest Order
            </h5>

            <p>
              100 Sandwiches
            </p>

            <p>
              Location: Pune
            </p>

          </div>

        </div>

      </div>

    </>
  )
}

export default VendorOrders