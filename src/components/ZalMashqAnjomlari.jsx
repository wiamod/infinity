import React from 'react'
import "../styles/zalmashqanjomlari.css"
import zaluchun_ogirtosh from "../images/16kilolik-tosh.svg"
import kilolik_dona_tosh from "../images/16kilolik-dona-tosh.svg"
import kollektion_turnik from "../images/kollection-turnik.svg"
import kilolik_bitta_qol_tosh from "../images/16kilolik-bittaqol-tosh.svg"
import sport_baloni from "../images/sport-baloni.svg"
import sport_veligi from "../images/sport-veligi.svg"
import sport_tosh_jamlanmasi from "../images/sport-tosh-jamlanmasi.svg"
import qol_uchun_mashq_anjomi from "../images/qol-uchun-mashqanjomi.svg"
function ZalMashqAnjomlari() {
  return (
    <section className='zalmashqanjomlari'>
      <div className="container">
        <div className="zalmashq__wrapper">
            <div className="card">
                <img className='Kollection_TURNIK' src={zaluchun_ogirtosh} alt="" />
                <span className='collection_span'>Barbells</span>
            </div>


            <div className="card">
                <img className='Kollection_TURNIK' src={kilolik_dona_tosh} alt="" />
                <span className='collection_span'>Bumper plates</span>
            </div>


            <div className="card">
                <img className='Kollection_TURNIK' src={kollektion_turnik} alt="" />
                <span className='collection_span'>Squat stand & racks</span>
            </div>


            <div className="card">
                <img className='Kollection_TURNIK' src={kilolik_bitta_qol_tosh} alt="" />
                <span className='collection_span'>weights</span>
            </div>


            <div className="card">
                <img className='Kollection_TURNIK' src={sport_baloni} alt="" />
                <span className='collection_span'>Medicine balls</span>
            </div>


            <div className="card">
                <img className='Kollection_TURNIK' src={sport_veligi} alt="" />
                <span className='collection_span'>GDC</span>
            </div>


            <div className="card">
                <img className='Kollection_TURNIK' src={sport_tosh_jamlanmasi} alt="" />
                <span className='collection_span'>Jerk block set</span>
            </div>

            <div className="card">
                <img className='Kollection_TURNIK' src={qol_uchun_mashq_anjomi} alt="" />
                <span className='collection_span'>Accessories</span>
            </div>
        </div>
      </div>
    </section>
  )
}

export default ZalMashqAnjomlari
