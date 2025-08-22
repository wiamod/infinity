import React from 'react'
import "../styles/artikaluch.css"
import artikaluch_img1 from "../images/artikaluch-img1.svg"
function ArtikalUch() {
    return (
        <section className='artikaluch'>
            <div className="container">
                <div className="artikaluch__wrapper">
                    <h1 className='artikaluch_h1'>“Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.”</h1>
                    <div className="artikaluch_cupidatat">
                        <h4 className='artikaluch_h4'>
                            Cupidatat non proident
                        </h4>
                        <p className='artikaluch_p'>
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                        </p>
                        <img className='artikaluch_img_1' src={artikaluch_img1} alt="" />
                    </div>
                </div>
            </div>
        </section>
    )
}

export default ArtikalUch
