import React from 'react'
import "../styles/mashqishonchi.css"
import mashqishonchi from "../images/mashq-tayoqchasi.png"
import arrow from "../images/Arrow 1.svg"
function MahqIshonchi() {
  return (
    <section className='mashqishonchi'>
      <div className="container">
        <div className="mashqishonchi_wrapper">
            <img className='mashqtayoqchasi' src={mashqishonchi} alt="" />
            <div className="ishonch_mashquchun">
              <h2 className='mashqqa_bolgan_ishonch'>We believe in training with intention.</h2>
              <p className='sines2006'>Since 2006, Again Faster has produced top-quality gear for commercial gyms, CrossFit boxes, weekend warriors, and everyday athletes. But we’re also redefining what customers expect from a fitness company. We offer expert advice and inspiring stories of fitness and beyond to share with your friends. <br /> <button className='About_us'>About us <img src={arrow} alt="" /></button></p>
              
            </div>
        </div>
      </div>
    </section>
  )
}

export default MahqIshonchi
