import React from 'react'
import HeadingSection from '../components/Main/HeadingSection'
import ShopTable from '../components/Cart/CartTable'
import CartTable from '../components/Cart/CartTable'

function Cart() {
  return (
    <>
    
    <HeadingSection title="Cart" paragraph="Home/ Shopping Cart" ></HeadingSection>
    <CartTable></CartTable>
    </>
  )
}

export default Cart
