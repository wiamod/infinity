import React from 'react'
import "../styles/dumbbell.css"
import pdp_gantel from "../images/pdp-gantel.png"
import star from "../images/star.svg"
import afirm from "../images/affirm.svg"
import sport_balonchasi from "../images/sport-baloni.svg"
function Dumbbell() {

  function adBorder(e) {
    e.target.classList.toggle("addbordercha")



  }




  return (
    <section className='drumbbell'>
      <div className="container">
        <div className="drumbell__wrapeer">
          <img className='pdp_gantel' src={pdp_gantel} alt="" />

          <div className="dumbbell_content">
            <h1 className='dumbell'>Dumbbell Singles</h1>
            <span className='course'>$4.00</span>
            <span className='pdp_starcha'><img src={star} alt="" />18 reviews</span>
            <div className="birgacha">
              <img src={afirm} alt="" /><span className='pay_a_slow'>pay as low as 56/mo Learn More</span>
            </div>
            <p className='again_dumbbell'>Again Faster Dumbbells offer the ability to target specific muscle groups or attain a full body workout. Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam.</p>




            <div className="pdp_lbslar">
              <div onClick={(e) => adBorder(e)} className="pdp_card">3lb Single</div>
              <div onClick={(e) => adBorder(e)} className="pdp_card">10lb Single</div>
              <div onClick={(e) => adBorder(e)} className="pdp_card">12lb Single</div>
              <div onClick={(e) => adBorder(e)} className="pdp_card">15lb Single</div>
              <div onClick={(e) => adBorder(e)} className="pdp_card">20lb Single</div>
              <div onClick={(e) => adBorder(e)} className="pdp_card">25lb Single</div>
              <div onClick={(e) => adBorder(e)} className="pdp_card">15lb Single</div>
              <div onClick={(e) => adBorder(e)} className="pdp_card">20lb Single</div>
              <div onClick={(e) => adBorder(e)} className="pdp_card">25lb Single</div>
              <div onClick={(e) => adBorder(e)} className="pdp_card">30lb Single</div>
              <div onClick={(e) => adBorder(e)} className="pdp_card">35lb Single</div>
              <div onClick={(e) => adBorder(e)} className="pdp_card">40lb Single</div>
              <div onClick={(e) => adBorder(e)} className="pdp_card">3lb Single</div>
              <div onClick={(e) => adBorder(e)} className="pdp_card">10lb Single</div>
              <div onClick={(e) => adBorder(e)} className="pdp_card">12lb Single</div>
              <div onClick={(e) => adBorder(e)} className="pdp_card">15lb Single</div>
              <div onClick={(e) => adBorder(e)} className="pdp_card">20lb Single</div>
              <div onClick={(e) => adBorder(e)} className="pdp_card">25lb Single</div>
              <div onClick={(e) => adBorder(e)} className="pdp_card">15lb Single</div>
              <div onClick={(e) => adBorder(e)} className="pdp_card">20lb Single</div>
              <div onClick={(e) => adBorder(e)} className="pdp_card">25lb Single</div>
              <div onClick={(e) => adBorder(e)} className="pdp_card">30lb Single</div>
              <div onClick={(e) => adBorder(e)} className="pdp_card">35lb Single</div>
              <div onClick={(e) => adBorder(e)} className="pdp_card">40lb Single</div>
            </div>

            <p className='available'>Available for Free shipping!</p>
            <button className='carga_qosh'>Add to Cart</button>
            <div className="Frequentl">
              <h2 className='Frequently'>Frequently bought with</h2>
              <div className="iki_div_orasi">   <div className="topchalar">
                <img className='sport_baloni_uz' src={sport_balonchasi} alt="" />
                <div className="qismcha">
                  <h1 className='product_name'>Product Name</h1>
                  <p className='add_to_card'>Add to Cart</p>
                </div>
              </div>
                <div className="topchalar">
                  <img className='sport_baloni_uz' src={sport_balonchasi} alt="" />
                  <div className="qismcha">
                    <h1 className='product_name'>Product Name</h1>
                    <p className='add_to_card'>Add to Cart</p>
                  </div>
                </div></div>



            </div>
          </div>
        </div>

      </div>
    </section>
  )
}

export default Dumbbell
