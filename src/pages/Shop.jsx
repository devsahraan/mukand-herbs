import React, { useEffect } from 'react'
import HeadingSection from '../components/Main/HeadingSection'
import Section1 from '../components/Shop/Section1'
import Section2 from '../components/Shop/Section2'

function Shop({setProgress}) {

  

  return (
    <>
    <HeadingSection title="Shop" paragraph="Home / Shop" ></HeadingSection>
    <Section1></Section1>
    <Section2></Section2>
    </>
  )
}

export default Shop