import React from 'react'

function Navbar() {
  return (
   <nav className='navbar p-0'>
      <div className="top-place">
         <div className="topleft-side">
            <img src="/logo.png" alt="" id='logo' height={65} />
         </div>
      </div>
      <div className="bottom-place"></div>
   </nav>
  )
}

export default Navbar