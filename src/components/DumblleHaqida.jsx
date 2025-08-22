import React from 'react'
import "../styles/dumbllehaqida.css"
import zorga_gantel_ayal from  "../images/gantel_kotarolmaydigan_opa.svg"
function DumblleHaqida() {
    return (
        <section className='dumbllehaqida'>
            <div className="container">
                <div className="dumblle_uz_wrapper">
                    <img className='gantel_kotAROLMAYDIGAN' src={zorga_gantel_ayal} alt="" />
                    <div className="dumblle_malumotchaux">
                        <h1 className='Hers'>Here’s what you need to know about our dumbbells</h1>
                        <p className='texture'><span className='omadsizlik'>/</span>Texture design for better grip during strength and endurance work</p>
                        <p className='Lorem_ipsum_dolor_sit' ><span className='omadsizlik' >/</span>Lorem ipsum dolor sit amet, consectetur adipiscing elit</p>
                        <p className='sed_up_perspiciatis' ><span className='omadsizlik'>/</span>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam</p>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default DumblleHaqida
