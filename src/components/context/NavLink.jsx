import React from 'react'
import UserDetails from './UserDetails'

const NavLink = () => {
  return (
    <div className='d-flex'>
      <ul className='list-unstyled d-flex gap-2'>
        <li>
            <a href='#'>Home</a>
        </li>
        <li>
            <a href='#'>About</a>
        </li>
      </ul>
      <UserDetails/>
    </div>
  )
}

export default NavLink
