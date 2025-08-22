import React from 'react'
import "../styles/aboutuch.css"
import aboutuch_img from "../images/about-3.jpg"
function AboutuUch() {
    return (
        <section className='AboutUch'>
            
            <img className='aboutuch_imgbek' src={aboutuch_img} alt="" />
        
                <div className="aboutuch__wrapper">



                    <h1 className='Aboutuch_h1'>
                        ev·o·lu·tion
                    </h1>





                    <div className="aboutuch_ustunjon">



                        <h2 className='aboutuch_h2'>
                            ev·o·lu·tion
                        </h2>
                        <p className='aboutuch_p'>ev-uh-loo-shuhn <span className='aboutuch__Span' > noun</span></p>
                        <h3 className='aboutuch_h3'>"The gradual development from a simple to a more complex form."</h3>



                    </div>






                </div>
       
        </section>
    )
}

export default AboutuUch
