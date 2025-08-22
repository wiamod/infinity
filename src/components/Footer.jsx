import React from 'react'
import "../styles/footer.css"
import strelka_t from "../images/Arrow 1.svg"
import Facebook from "../images/Facebook.svg"
import Instagram from "../images/Instagram.svg"
import mail from "../images/mail.svg"
import { NavLink } from 'react-router-dom'
function Footer() {
  function openYozuvcha() {

    alert("To'gri email yozing!")

  }
  return (
    <section className='Footer'>
      <div className="container">
        <div className="footer__wrapper">
          <div className="asosoiy_footer_div">
            <div className="asosiy_footer_divcha1">
              <h2 className='Footer_neewslatter'>Newsletter</h2>
              <form onClick={openYozuvcha} className='footer_email' >
                <input type="email" name="" id="" placeholder='Email' />
                <img className='Arrow_10' src={strelka_t} alt="" />
              </form>
              <img className='footer_logos' src={Facebook} alt="" />
              <NavLink to="https://www.instagram.com/cda.wscarol/</div>">    <img className='footer_logos' src={Instagram} alt="" /></NavLink>
              <img className='footer_logos' src={mail} alt="" />
            </div>





            <div className="asosiy_footer_divcha2">
              <ul>
                <h4 className='footer_againfaster'>Again faster</h4>




                <NavLink to="/about">
                  <li>
                    About Us
                  </li>
                </NavLink>


                <NavLink to="blog">
                  <li>
                    Blog
                  </li>
                </NavLink>


                <NavLink>
                  <li>
                    Gift Cards
                  </li>
                </NavLink>



                <NavLink>
                  <li>
                    Military/LEO Discount
                  </li>
                </NavLink>



                <NavLink>
                  <li>
                    Financing
                  </li>
                </NavLink>



                <NavLink>
                  <li>
                    Retail Store
                  </li>
                </NavLink>




              </ul>

              <ul>

                <h4 className="footer_gethelp">GET HELP</h4>

                <NavLink>
                  <li>
                    Introductions
                  </li>
                </NavLink>

                <NavLink>
                  <li>
                    Shipping
                  </li>
                </NavLink>

                <NavLink>
                  <li>
                    Returns and Warranty
                  </li>
                </NavLink>

                <NavLink>
                  <li>
                    Contact Us
                  </li>
                </NavLink>

                <NavLink>
                  <li>
                    Shop in Store
                  </li>
                </NavLink>




              </ul>

            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Footer
