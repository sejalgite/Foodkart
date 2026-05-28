import React, { useEffect, useState } from 'react'

import {
  Link,
  useNavigate
} from 'react-router-dom'
const VendorDashboard = () => {

  const [vendor, setVendor] = useState({})

  const [editMode, setEditMode] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {

    const data =
      JSON.parse(localStorage.getItem("vendorData"))

    if (data) {
      setVendor(data)
    }

  }, [])

  const handleChange = (e) => {

    setVendor({
      ...vendor,
      [e.target.name]: e.target.value
    })
  }

  const handleUpdate = () => {

    localStorage.setItem(
      "vendorData",
      JSON.stringify(vendor)
    )

    alert("Profile Updated Successfully")

    setEditMode(false)
  }

  return (
    <>

      {/* NAVBAR */}

      <div className="navbar bg-dark text-white p-3 text-center fixed-top">

        <h4 className="m-0">
  {vendor.stallName || "FoodKart Vendor"}
</h4>

      </div>

      <div
        className="d-flex"
        style={{ marginTop: "60px" }}
      >

        {/* SIDEBAR */}

       <div
  className="bg-secondary text-white p-4"
  style={{
    width: "220px",
    minHeight: "100vh"
  }}
>

  <h4 className="mb-4">
    Menu
  </h4>

  {/* PROFILE */}

  <Link
    to="/vendor-dashboard"
    className="d-block text-white text-decoration-none mb-4"
  >
    Profile
  </Link>

  {/* REVIEWS & RATINGS */}

  <Link
    to="/vendor-reviews"
    className="d-block text-white text-decoration-none mb-4"
  >
    Dashboard
  </Link>

  {/* ORDERS */}

  <Link
    to="/vendor-orders"
    className="d-block text-white text-decoration-none mb-4"
  >
    Orders
  </Link>

  {/* LOGOUT */}

  <button
    className="btn btn-danger mt-3"
    onClick={() => navigate('/')}
  >
    Logout
  </button>

</div>

        {/* CONTENT */}

        <div className="container mt-4">

          <div className="card shadow p-4">

            <div className="d-flex justify-content-between">

              <h2>
                My Profile
              </h2>

              <button
                className="btn btn-warning"
                onClick={() => setEditMode(!editMode)}
              >
                {editMode ? "Cancel" : "Edit Profile"}
              </button>

            </div>

            <hr />

            {/* PROFILE DETAILS */}

            <div className="row">

              <div className="col-md-6 mb-3">

                <label className="form-label">
                  Stall Name
                </label>

                <input
                  type="text"
                  className="form-control"
                  value={vendor.stallName || ""}
                  name="stallName"
                  onChange={handleChange}
                  disabled={!editMode}
                />

              </div>

              <div className="col-md-6 mb-3">

                <label className="form-label">
                  Owner Name
                </label>

                <input
                  type="text"
                  className="form-control"
                  value={vendor.ownerName || ""}
                  name="ownerName"
                  onChange={handleChange}
                  disabled={!editMode}
                />

              </div>

              <div className="col-md-6 mb-3">

                <label className="form-label">
                  Contact Number
                </label>

                <input
                  type="text"
                  className="form-control"
                  value={vendor.contact || ""}
                  name="contact"
                  onChange={handleChange}
                  disabled={!editMode}
                />

              </div>

              <div className="col-md-6 mb-3">

                <label className="form-label">
                  Food Category
                </label>

                <input
                  type="text"
                  className="form-control"
                  value={vendor.category || ""}
                  name="category"
                  onChange={handleChange}
                  disabled={!editMode}
                />

              </div>

              <div className="col-md-6 mb-3">

                <label className="form-label">
                  Location
                </label>

                <input
                  type="text"
                  className="form-control"
                  value={vendor.location || ""}
                  name="location"
                  onChange={handleChange}
                  disabled={!editMode}
                />

              </div>

              <div className="col-md-6 mb-3">

                <label className="form-label">
                  Opening Time
                </label>

                <input
                  type="text"
                  className="form-control"
                  value={vendor.openingTime || ""}
                  name="openingTime"
                  onChange={handleChange}
                  disabled={!editMode}
                />

              </div>

              <div className="col-md-6 mb-3">

                <label className="form-label">
                  Closing Time
                </label>

                <input
                  type="text"
                  className="form-control"
                  value={vendor.closingTime || ""}
                  name="closingTime"
                  onChange={handleChange}
                  disabled={!editMode}
                />

              </div>

            </div>

            {/* UPDATE BUTTON */}

            {editMode && (

              <button
                className="btn btn-success mt-3"
                onClick={handleUpdate}
              >
                Save Changes
              </button>

            )}

          </div>

        </div>

      </div>

    </>
  )
}

export default VendorDashboard