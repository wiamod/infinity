import React from 'react'
import "../styles/artikaltor.css"
import artikal_img4 from "../images/artikal-img4.svg"
function ArtikalTor() {
    return (
        <section className='artikaltor'>
            <div className="container">
                <div className="artikaltor__wrapper">
                    <div className="artikaltor_bgatan_uzb">
                        <h1 className='artikaltor_h1'>Sint occaecat cupidatat </h1>
                        <h5 className='artikaltor_h5'>Ut enim ad minima veniam</h5>
                        <p className='artikaltor_p'>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
                        <h5 className='artikaltor_h5'>Quis autem vel eum iure reprehenderit</h5>
                        <p className='artikaltor_p'>
                            Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.
                        </p>

                    </div>
                </div>
            </div>
            <img className='artikaltor_img' src={artikal_img4} alt="" />
        </section>
    )
}

export default ArtikalTor
