import React from 'react'
import ogir_toshlar from "../images/ogirgantel.svg"
import turnik from '../images/turnik.svg'
import ogirgantel from '../images/ogirgantel2.svg'
import gantelqoygich from '../images/gantelqoygich.svg'
import "../styles/swiper.css"
function Swiper() {
    return (
        <section className='swiper'>
            <div className="container">
                <div className="swiper__wrapper">
                    <div className="card">
                        <img src={ogir_toshlar} alt="" />
                        <p>
                            Bumper plates
                        </p>
                    </div>
                    <div className="card">
                        <img src={turnik} alt="" />
                        <p>Squat racks</p>
                    </div>
                  
                        <div className="card">
                            <img src={ogirgantel} alt="" />
                            <p>Garage package</p>
                        </div>
                        <div className="card">
                            <img src={gantelqoygich} alt="" />
                            <p>Affiliate outfitting</p>
                        </div>
                 

                </div>
            </div>
        </section>
    )
}

export default Swiper
