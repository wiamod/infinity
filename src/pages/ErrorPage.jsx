import React from 'react'
import "../styles/error.css"
import error_img1 from "../images/eror-img1.svg"
import error_img2 from "../images/eror-img2.svg"
import error_img3 from "../images/eroro-img3.svg"
import arrow from "../images/Arrow 1.svg"
import { NavLink } from 'react-router-dom'
function ErrorPage() {
  return (
    <section className='error'>
     <div className="error_wrappe">
      <img className='error_img1' src={error_img1} alt="" />
      <img className='error_img2' src={error_img2} alt="" />
      <div className="error_divcha">
        <h1 className='error_h1'>
          404
        </h1>
        <p className='error_p'>
        Page not found
        </p>
        <NavLink to="/" >
        <button className='error_btn'>
        Back to home <img src={arrow} alt="" />
        </button>
        </NavLink>
      </div>
      <img className='error_img3' src={error_img3} alt="" />
     </div>
    </section>
  )
}

export default ErrorPage
