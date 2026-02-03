import React from 'react'
import 'remixicon/fonts/remixicon.css'

const Header = () => {
  return (
    <div className='fixed w-full z-50 p-20 flex justify-end items-center text-white'>
      <button className='px-8 py-4 border-4 rounded-full bg-black hover:bg-gray-400 cursor-pointer'>Hire me</button>
      <i className="ri-menu-fill text-4xl ml-5 text-gray-800"></i>

    </div>
  )
}

export default Header
