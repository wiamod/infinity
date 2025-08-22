import React from 'react'
import "../styles/artikalbir.css"
import artikal_arrow from "../images/small arrow.svg"
import { NavLink } from 'react-router-dom'
import artikal_img_1 from "../images/artikalbir-img1.svg"
function Artikalbir() {
  return (
    <section className='artikalbir'>
      <div className="container">
        <div className="artikalbir__wrapper">
          <NavLink className="artikalbir_a" to="/blog" > <p className='artikal_p'><img src={artikal_arrow} alt="" />Blog Overview</p></NavLink>

          <div className="atikalbir_arachi_brataishka">
            <h1 className='artikalbir_h1' >A day in the woods</h1>
          </div>
        </div>
      </div>
      <img className='artikalimg_1' src={artikal_img_1} alt="" />
    </section>
  )
}

export default Artikalbir
