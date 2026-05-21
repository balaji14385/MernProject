import React from 'react'
import {NavLink} from 'react-router-dom'
function Header() {
  return (
   <nav className='flex gap-4 justify-center p-4 items-center w-full h-1/2 bg-gray-200 rounded-md text-lg text-black'>
    <NavLink className={({isActive}) => isActive ? 'text-red-600' : 'text-black'} to='/'>Home</NavLink>
    <NavLink className={({isActive})=>isActive ?'text-red-600':'text-black'} to='/about'>About</NavLink>
    <NavLink className={({isActive})=>isActive ?'text-red-600':'text-black'} to='/register'>Register</NavLink>
    <NavLink className={({isActive})=>isActive ?'text-red-600':'text-black'} to='/login'>Login</NavLink>
   </nav>
  )
}

export default Header