import React from 'react'
import Carousel from '../components/Main/Carousel'
import Section1 from '../components/Home/Section1'
import Section2 from '../components/Home/Section2'
import Section3 from '../components/Home/Section3'
import Section4 from '../components/Home/Section4.jsx'
import Section5 from '../components/Home/Section5.jsx'
import Section6 from '../components/Home/Section6.jsx'

function Home({setProgress}) {
  return (
    <>
    <Carousel setProgress={setProgress}></Carousel>
    <Section1 ></Section1>
    <Section2 setProgress={setProgress}></Section2>
    <Section3></Section3>
    <Section4 setProgress={setProgress}></Section4>
    <Section5></Section5>
    <Section6></Section6>
    </>
  )
}

export default Home