import React, { useRef } from 'react'
import "../styles/homehero.css"
import arrow2 from "../images/white-arrow.png"
import ayol_mashq from "../images/mashqilayotganayol.svg"
import closeX from "../images/X.svg"
function HomeHero() {

  let newslaterr = useRef()
  let x_bek = useRef()

  setTimeout(() => {
    newslaterr.current.classList.add("show_newslatter")
  }, 3000);
  setTimeout(() => {
    newslaterr.current.classList.remove("show_newslatter")
  }, 11113000);
  function removenews() {
    newslaterr.current.classList.remove("show_newslatter")
  }
  function openAlertcha() {
    x_bek.current.classList.add("show_h4")
  }
  function xBek() {
    x_bek.current.classList.remove("show_h4")
  }



  return (
    <section className='homeHero'>
      <div ref={newslaterr} className="newslatter">
        <img className='homeherobir_img1' src={ayol_mashq} alt="" />
        <div className="oragich">
          <img className='homehero_xbek' onClick={removenews} src={closeX} alt="" />
          <h2>Newsletter</h2>
          <h4>Get notified of deals and new products before anybody else!</h4>
          <input type="email" placeholder='Email address' />
          <button onClick={openAlertcha} className='sign_UP' type="submit">SIGN UP</button>
        </div>
      </div>





      <div className="container">
        <div className="homehero_content">
          <h1>Team barbell</h1>
          <p>Team Barbell was to design a piece of equipment that matches the performance and quality of other elite level competition bars.</p>
          <button>EXPLORE <img className='arrow_white' src={arrow2} alt="" /></button>
        </div>
        <h4 ref={x_bek} className='h4'>
          <h5 onClick={xBek} className='X_bek'>X</h5>
          This site uses cookies to remember some of your preferences and to help us improve the site. Cookies are small text files that are download on your computer or device. By Continuing to use this site you agree to our use of cookies. You can find out more by reading our privacy policy.</h4>
      </div>
    </section>
  )
}

export default HomeHero
