import React from 'react'
import HeadingSection from '../components/Main/HeadingSection'
import Contact from '../components/Contact/contact'

function Contactus() {
  return (
    <>
    <HeadingSection title="Contact Us" paragraph="Home / Contact Us" ></HeadingSection>
    <iframe className="mt-5" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3604.6138977933642!2d68.34714717438362!3d25.38425352410065!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x394c7091dbec9a17%3A0xda868aa47bcd1e33!2sAptech%20Defence%20Hyderabad!5e0!3m2!1sen!2s!4v1716379561210!5m2!1sen!2s" width="100%" height="450" style={{border:"0px"}} allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade" spellcheck="false" aria-label="To enrich screen reader interactions, please activate Accessibility in Grammarly extension settings"></iframe>
    <Contact></Contact>
    </>
  )
}

export default Contactus