import React from 'react'
import "../styles/sizham.css"
import sport_orindig from "../images/sport-orindigi.svg"
import sport_baloni_pdp from "../images/sport-baloni-pdp.svg"
import sport_taqinchoqi_kulgu from "../images/againfaster-taqinchoqi.png"
import sport_veligi from "../images/sport-veligi-pdp.svg"
import star from "../images/star.svg"

function SizgaHam() {
    return (
        <section className='sizgaham'>
            <div className="container">
                <div className="sizgaham_wrapper">
                    <h1 className='you_might_also'>You might also like</h1>
                    <div className="gridbekjon">
                        <div className="card_nuqta_uz">
                            <button className='pdp_free_shipping'></button>
                            <img className='sport_orindigi' src={sport_orindig} alt="" />
                            <p className='pdp_Product'>Product Name</p>
                            <img src={star} alt="" />
                            <span className='narx_xoja'>$34.00</span>
                        </div>
                        <div className="card_nuqta_uz">
                            <button className='pdp_free_shipping'></button>
                            <img className='sport_orindigi' src={sport_baloni_pdp} alt="" />
                            <p className='pdp_Product'>Product Name</p>
                            <img src={star} alt="" />
                            <span className='narx_xoja'>$34.00</span>
                        </div>
                        <div className="card_nuqta_uz">
                            <button className='pdp_free_shipping'></button>
                            <img className='sport_orindigi' src={sport_taqinchoqi_kulgu} alt="" />
                            <p className='pdp_Product'>Product Name</p>
                            <img src={star} alt="" />
                            <span className='narx_xoja'>$34.00</span>
                        </div>
                        <div className="card_nuqta_uz">
                            <button className='pdp_free_shipping'></button>
                            <img className='sport_orindigi' src={sport_veligi} alt="" />
                            <p className='pdp_Product'>Product Name</p>
                            <img className='star_xoja' src={star} alt="" />
                            <span className='narx_xoja'>$34.00</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default SizgaHam
