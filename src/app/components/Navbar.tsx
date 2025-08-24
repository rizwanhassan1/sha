import React from 'react'
import Link from 'next/link'
const Navbar = () => {
  return (
    <div className='flex bg-blue-500 text-white p-5 justify-between'>
        <Link href="./">Home Page</Link>
        <Link href="about/">About US</Link>
        <Link href="contact/">Contact US</Link>
    </div>
  )
}

export default Navbar