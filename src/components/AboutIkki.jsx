import React from 'react'
import "../styles/aboutikki.css"
import about_ikki_ayo from "../images/aboutikki-opa.svg"
function AboutIkki() {
  return (
    <section className=''>
      <div className="container">
        <div className="aboutikki__wrapper">
          <div className="aboutikki__oragich">
            <h5 className='aboutikki_h5'>At Again Faster, we believe in the power of movement. We believe a strong connection exists between physical activity, health, and well-being. We believe in training with intention.</h5>
            <p className='aboutikki_p'>Since 2006, Again Faster has produced top-quality gear for commercial gyms, CrossFit boxes, weekend warriors, and everyday athletes. But we’re also redefining what customers expect from a fitness company. We offer expert advice and inspiring stories of fitness and beyond to share with your friends.
            </p>
          </div>
          <img className='aboutikki_opa' src={about_ikki_ayo} alt="" />

        </div>
      </div>
    </section>
  )
}

export default AboutIkki
