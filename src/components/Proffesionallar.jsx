import React from 'react'
import "../styles/professionallar.css"
import gantelbekjon from "../images/ogirtoshkotaeish.png"
import kichiktoshlar from "../images/kichiktoshlar.png"
function Proffesionallar() {
    return (
        <section className='professional'>
            <div className="container">
                <div className="professional__wrapper">
                    <div className="ogirtosh_kotarish">
                        <img className='tosh_kotar_ayol' src={gantelbekjon} alt="" />
                        <h3 className='ganteluka'>
                            Professional gym
                        </h3>
                        <p className='gaybullajon'>
                            Shop Professional
                        </p>
                    </div>
                    <div className="ogirtosh_kotarish1">
                        <img className='tosh_kotar_ayol' src={kichiktoshlar} alt="" />
                        <h3 className='ganteluka'>
                            Home gym
                        </h3>
                        <p className='gaybullajon'>
                            Shop Home
                        </p>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Proffesionallar
