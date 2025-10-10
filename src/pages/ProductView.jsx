import React from 'react'
import HeadingSection from '../components/Main/HeadingSection'
import Section1 from '../components/Product_View/Section1'
import Section2 from '../components/Product_View/Section2'
import Section3 from '../components/Product_View/Section3'

function ProductView({setProgress}) {
  return (
    <>
    <HeadingSection title="Product View" paragraph="Home / Product Details" ></HeadingSection>
    <Section1></Section1>
    <Section2></Section2>
    <Section3></Section3>
    </>
  )
}

export default ProductView