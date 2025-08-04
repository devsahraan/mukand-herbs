import React from 'react'
import Carousel from '../components/Carousel'
import Section1 from '../components/Home/Section1'
import Section2 from '../components/Home/Section2'
import Section3 from '../components/Home/Section3'

function Home({setProgress}) {
  return (
    <>
    <Carousel setProgress={setProgress}></Carousel>
    <Section1 ></Section1>
    <Section2 setProgress={setProgress}></Section2>
    <Section3></Section3>
    </>
  )
}

export default Home