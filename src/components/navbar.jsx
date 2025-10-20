import React from 'react'
import { Link } from 'react-router-dom'
import './navbar.css'

export const Navbar = () => {
  return (
    <>
      <div className='navbar'>
        <div className="head">
          <div className="logo">
            <h3>LOGO</h3>
          </div>
          <div className="navbar-head">
            <div className='links'>
            {/* <ul>
              <li><Link to='/'>Shop</Link></li>
              <li><Link>Menu</Link></li>
              <li><Link>About</Link></li>
              <li><Link>Explore</Link></li>
            </ul> */}
          </div>
          </div>
        </div>
        {/* <div className='navbutton headerbtn'>
          <button className='yellowbtn'>Order</button>
          <button className='brownbtn'>Join</button>
        </div> */}
      </div>
    </>
  )
}
