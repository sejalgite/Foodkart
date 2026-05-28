import React, { useState } from 'react'

import { useNavigate } from 'react-router-dom'

const VendorRegister = () => {

  const navigate = useNavigate()

  const [vendorData, setVendorData] = useState({
    stallName: "",
    ownerName: "",
    contact: "",
    category: "",
    location: "",
    openingTime: "",
    closingTime: ""
  })

  const handleChange = (e) => {

    setVendorData({
      ...vendorData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {

    e.preventDefault()

    /* SAVE DATA */

    localStorage.setItem(
      "vendorData",
      JSON.stringify(vendorData)
    )

    /* REDIRECT */

    navigate('/vendor-dashboard')
  }

  return (
    <>

      <div className="container mt-5 mb-5">

        <div
          className="card p-4 shadow mx-auto"
          style={{ maxWidth: "600px" }}
        >

          <h2 className="text-center mb-4">
            Vendor Registration
          </h2>

          <form onSubmit={handleSubmit}>

            {/* Stall Name */}

            <div className="mb-3">

              <label className="form-label">
                Food Cart / Stall Name
              </label>

              <input
                type="text"
                className="form-control"
                placeholder="Enter stall name"
                name="stallName"
                onChange={handleChange}
                required
              />

            </div>

            {/* Owner Name */}

            <div className="mb-3">

              <label className="form-label">
                Owner Name
              </label>

              <input
                type="text"
                className="form-control"
                placeholder="Enter owner name"
                name="ownerName"
                onChange={handleChange}
                required
              />

            </div>

            {/* Contact */}

            <div className="mb-3">

              <label className="form-label">
                Contact Number
              </label>

              <input
                type="text"
                className="form-control"
                placeholder="Enter mobile number"
                name="contact"
                onChange={handleChange}
                required
              />

            </div>

            {/* Category */}

            <div className="mb-3">

              <label className="form-label">
                Food Category
              </label>

              <select
                className="form-select"
                name="category"
                onChange={handleChange}
                required
              >

                <option value="">
                  Select Category
                </option>

                <option>Burger</option>
                <option>Sandwich</option>
                <option>Chinese</option>
                <option>Tea & Coffee</option>
                <option>Pizza</option>

              </select>

            </div>

            {/* Location */}

            <div className="mb-3">

              <label className="form-label">
                Location
              </label>

              <input
                type="text"
                className="form-control"
                placeholder="Enter location"
                name="location"
                onChange={handleChange}
                required
              />

            </div>

            {/* Opening Time */}

            <div className="mb-3">

              <label className="form-label">
                Opening Time
              </label>

              <input
                type="time"
                className="form-control"
                name="openingTime"
                onChange={handleChange}
              />

            </div>

            {/* Closing Time */}

            <div className="mb-4">

              <label className="form-label">
                Closing Time
              </label>

              <input
                type="time"
                className="form-control"
                name="closingTime"
                onChange={handleChange}
              />

            </div>

            <button
              type="submit"
              className="btn btn-warning w-100"
            >
              Register Vendor
            </button>

          </form>

        </div>

      </div>

    </>
  )
}

export default VendorRegister