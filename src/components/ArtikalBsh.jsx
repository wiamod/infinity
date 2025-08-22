import React from 'react'
import "../styles/artikalbesh.css"
import againfaster_kiymi from "../images/againfasterkiymi.svg"
import again_faster_aylanasi from "../images/againfaster-aylanasi.png"
import again_faster_taqinchoqi from "../images/againfaster-taqinchoqi.png"
import star from "../images/star.svg"
function ArtikalBsh() {
    return (
        <section className='artikalbesh'>
            <div className="container">
                <div className="ourfavoraites__wrapper">
                    <div className="best_sellers">
                        <h3 className='Best_sellers'>Don’t miss</h3>
                        <h2 className='ourfavoraites'>
                            Recommended product
                        </h2>
                        <p className='Lorem_ipsum'>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
                    </div>


















                    <div className="tekinga_harid_qilish">
                        <div className="card_nazoratchisi">
                            <div className="card">
                                <span className='Artikalbesh_span01'>Free Shipping</span>
                                <img className='Artikalbesh_img1'  src={againfaster_kiymi} alt="" />
                                <h4 className='tavar_noomlari' >Performance tee</h4>
                                <img className='yulduz_bln_baholash' src={star} alt="" />
                                <span className='narxcha_dollir'>$34.00</span>
                            </div>


                            <div className="card">
                            <span className='Artikalbesh_span01'>Free Shipping</span>
                                <img  className='Artikalbesh_img1' src={again_faster_aylanasi} alt="" />
                                <h4 className='tavar_noomlari' >Performance tee</h4>
                                <img className='yulduz_bln_baholash' src={star} alt="" />
                                <span className='narxcha_dollir'>$34.00</span>
                            </div>
                        </div>



                        <div className="card" id='close_cardcha' >
                        <span className='Artikalbesh_span01'>Free Shipping</span>
                            <img  className='Artikalbesh_img1' src={again_faster_taqinchoqi} alt="" />
                            <h4 className='tavar_noomlari' >Performance tee</h4>
                            <img className='yulduz_bln_baholash' src={star} alt="" />
                            <span className='narxcha_dollir'>$34.00</span>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    )
}

export default ArtikalBsh
