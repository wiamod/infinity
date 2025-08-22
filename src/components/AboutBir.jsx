import React from 'react'
import "../styles/aboutbir.css"
import down_arrow from "../images/down-arrow.svg"
function AboutBir() {
    return (
        <section className='AboutBir'>
            <div className="container">
                <div className="aboutbir__wrapper">
                    <p className='istol' >Our story</p>
                    <h1 className='Journey'>Again faster’s journey</h1>
                    <img className='down_arrow' src={down_arrow} alt="" />
                </div>
            </div>
        </section>
        
    )
}

export default AboutBir
