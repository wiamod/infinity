import React from 'react'
import "../styles/truly.css"
import trulybrat1 from "../images/trulybrat1.jpg"
import trulybrat2 from "../images/trulybrat2.jpg"
function Trully() {
    return (
        <section className='truly'>
            <div className="container">
                <div className="truly__wrapper">
                    <img className='trulymash1' src={trulybrat1} alt="" />
                    <div className="truly__content">
                        <img className='trluymashq2' src={trulybrat2} alt="" /> 
                        <h6>Best seller</h6>
                        <h2>TRULY, AN ALL IN ONE BARBELL</h2>
                        <p>Design that matches the performance and quality of other elite level competition bars</p>
                        <span>Shop weights</span>
                    </div>

                </div>
                <div className="truly__content2">
                    <h6>Best seller</h6>
                    <h2>TRULY, AN ALL IN ONE BARBELL</h2>
                    <p>Design that matches the performance and quality of other elite level competition bars</p>
                    <span>Shop weights</span>
                </div>
            </div>
        </section>
    )
}

export default Trully
