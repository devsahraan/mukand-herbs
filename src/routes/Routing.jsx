import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from '../pages/home'
import Blogs from '../pages/Blogs'
import Contactus from '../pages/Contactus'
import Aboutus from '../pages/Aboutus'
import Shop from '../pages/Shop'
import Cart from '../pages/Cart'
import Wishlist from '../pages/Wishlist'
import ProductView from '../pages/ProductView'
import MyAccount from '../pages/MyAccount'
import CheckOut from '../pages/CheckOut'
import BlogView from '../pages/BlogView'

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
        <Route path='/product-details' element={<ProductView setProgress={setProgress}></ProductView>}></Route>
        <Route path='/my-account' element={<MyAccount setProgress={setProgress}></MyAccount>}></Route>
        <Route path='/checkout' element={<CheckOut setProgress={setProgress}></CheckOut>}></Route>
        <Route path='/blog-view' element={<BlogView setProgress={setProgress}></BlogView>}></Route>
    </Routes>
  )
}

export default Routing