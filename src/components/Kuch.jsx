import React from 'react'
import "../styles/kuch.css"
import arrowchabek from "../images/Arrow 1.svg"
import kuchbgatan from "../images/kuch-bgatan.jpg"
import kuchmashqcha from "../images/kuch-mashqcha.jpg"
function Kuch() {
    return (
        <section className='Kuch'>
            <div className="container">
                <div className="kuch__wrapper">
                    <div className="kuch_divcha">
                        <span className='kuch_span'>/ Strength </span>
                        <h1 className='kuch_motivation'>
                            highest quality equipment for your strength training
                        </h1>
                        <button className='button_kuch'>consultasion <img src={arrowchabek} alt="" /></button>
                    </div>
                    <div className="kuch_divcha1">
                        <img className='kuchmashqcha' src={kuchmashqcha} alt="" />
                        <img className='kuchbgatan' src={kuchbgatan} alt="" />


                    </div>
                </div>
            </div>

        </section>
    )
}

export default Kuch
