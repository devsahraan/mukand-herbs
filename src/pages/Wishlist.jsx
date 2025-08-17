import React from 'react'
import WishlistTable from '../components/Wishlist/WishlistTable'
import HeadingSection from '../components/Main/HeadingSection'

function Wishlist() {
  return (
    <>
    <HeadingSection title="Wishlist" paragraph="Home/ Wishlist"></HeadingSection>
    <WishlistTable></WishlistTable>
    </>
  )
}

export default Wishlist
