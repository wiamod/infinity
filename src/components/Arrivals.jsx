import React from 'react'
import "../styles/arrivals.css"
import strelkacha from "../images/white-arrow.png"
function Arrivals() {
  return (
    <section className='Arrivals'>
      <div className="container">
        <div className="arrivals__wrapper">
          <div className="ogam_mashqqilyapti">
            <h1 className='New_arrivals'>New Arrivals</h1>
            <button className='shop_qilasanmi_brat'>SHOP NOW <img src={strelkacha} alt="" /></button>
          </div>
        </div>
      </div>

    </section>
  )
}

export default Arrivals
