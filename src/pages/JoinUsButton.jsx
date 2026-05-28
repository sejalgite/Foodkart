import React from 'react'
import { FaStore } from "react-icons/fa"
import { useNavigate } from 'react-router-dom'

import './JoinUsButton.css'

const JoinUsButton = () => {

  const navigate = useNavigate()

  return (
    <>

      <div
        className="join-btn"

        onClick={() => navigate('/vendor-register')}
      >

        <FaStore className="me-2" />

        Register Your Food Cart

      </div>

    </>
  )
}

export default JoinUsButton