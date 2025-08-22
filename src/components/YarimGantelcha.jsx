import React from 'react'
import "../styles/yarimgantel.css"
import  yarim_gantel_100 from "../images/yarim_pdp_gantel.png"
function YarimGantelcha() {
    return (
        <section className='yarim_gantel_pdp'>
            <div className="container">
                <div className="yarim_pdp__wrapper">
                    <div className="pdp_10">
                        <h1 className='h1_pdp_10'>Rubber Hex Dumbbells</h1>
                        <p className='p_pdp_10'>Again Faster® Rubber Hex Dumbbells offer one of the most effective ways to add variance to any training program. Functional dumbbell movements cultivate stability, coordination and strength in ways that cannot be achieved using a barbell. Lighter dumbbells are great tools for accommodating athletes with an injury or those not yet comfortable with a bar. Whether you are making your first equipment purchase or looking to expand your gym's capabilities, making dumbbells a priority will take your training to the next level.</p>
                        <span className='s_pdp_10'>Need a way to organize your weights? Check out some of our Storage Options.</span>
                    </div>
                    <img className='img_pdp_10' src={yarim_gantel_100} alt="" />
                </div>
            </div>
        </section>
    )
}

export default YarimGantelcha
