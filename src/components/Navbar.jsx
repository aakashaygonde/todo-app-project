import React from 'react'

const Navbar = () => {
  return (
    <nav className='flex justify-between md:justify-around bg-blue-900 text-white py-2'>
      <div className="logo flex gap-2">
        <img src="./src/assets/logo.png" className='w-8' alt="" />
        <span className='font-bold text-xl '>iTask</span>
      </div>
      <ul className="flex gap-10 mx-9">
        <li className='cursor-pointer hover:underline underline-offset-2 transition-all'>Home</li>
        <li className='cursor-pointer hover:underline underline-offset-2 transition-all'>Your Tasks</li>
      </ul>
    </nav>
  )
}

export default Navbar
