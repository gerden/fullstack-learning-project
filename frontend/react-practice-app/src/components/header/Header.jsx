import React from 'react'
import { Link } from 'react-router-dom'
import './Header.css'

const header = () => {
  return (
    <div className='header-bar'>
      <Link to = "/"><li>Home</li></Link>
      <Link to = "/about"><li>About</li></Link>
    </div>
  )
}

export default header