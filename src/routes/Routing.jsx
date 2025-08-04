import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from '../pages/home'
import Blogs from '../pages/Blogs'
import Contactus from '../pages/Contactus'
import Aboutus from '../pages/Aboutus'
import Shop from '../pages/Shop'
import Cart from '../pages/Cart'
import Wishlist from '../pages/Wishlist'

function Routing({setProgress}) {
  return (
    <Routes>
        <Route path='/' element={<Home setProgress={setProgress}></Home>}></Route>
        <Route path='/blogs' element={<Blogs setProgress={setProgress}></Blogs>}></Route>
        <Route path='/contactus' element={<Contactus setProgress={setProgress}></Contactus>}></Route>
        <Route path='/aboutus' element={<Aboutus setProgress={setProgress}></Aboutus>}></Route>
        <Route path='/shop' element={<Shop setProgress={setProgress}></Shop>}></Route>
        <Route path='/cart' element={<Cart setProgress={setProgress}></Cart>}></Route>
        <Route path='/wishlist' element={<Wishlist setProgress={setProgress}></Wishlist>}></Route>
    </Routes>
  )
}

export default Routing