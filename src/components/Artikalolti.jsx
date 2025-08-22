import React from 'react'
import "../styles/artikalolti.css"
import twitter_olti from "../images/artikalolti-img-twitter.svg"
import facebook_olti from "../images/artikal-img-facebook.png"
import email_olti from "../images/artikalolti-img-email.png"
import artikalolti_img_1 from "../images/artikalolti-.png"
import artikalolti_img_2 from "../images/artikalolti-img2.jpg"
import artikalolti_img_3 from "../images/artikalolti-img3.svg"
function Artikalolti() {
    return (
        <section className='artikalolti'>
            <div className="container">
                <div className="artikalolti_wrapper">
                    <div className="artikalolti_bekjon">
                        <span className='artikalolti_spa'>SHARE</span>
                        <div className="artikalolti_mezza">
                            <img className='artkaloltiimg_imgs' src={twitter_olti} alt="" />
                            <img className='artkaloltiimg_imgs' src={facebook_olti} alt="" />
                            <img className='artkaloltiimg_imgs' src={email_olti} alt="" />
                        </div>
               
                        <div className="artikalolti_ohirlab">
                            <h1 className='artikalolti_h1'>Related articles</h1>
                            <div className="artikalolti_cardchalar">
                                <div className="artikalolti_grid">
                                    <img className='artikalolti_img4' src={artikalolti_img_1} alt="" />
                                    <p className='artikalolti_p'>Again faster</p>
                                    <h2 className='artikalolti_h2'>2020 athletic goals</h2>
                                    <span className='artikalolti_police'>Read now</span>
                                </div>
                                <div className="artikalolti_grid">
                                    <img className='artikalolti_img4' src={artikalolti_img_2} alt="" />
                                    <p className='artikalolti_p'>Again faster</p>
                                    <h2 className='artikalolti_h2'>Challenges and changess</h2>
                                    <span className='artikalolti_police'>Read now</span>
                                </div>
                                <div className="artikalolti_grid">
                                    <img className='artikalolti_img4' src={artikalolti_img_3} alt="" />
                                    <p className='artikalolti_p'>Again faster</p>
                                    <h2 className='artikalolti_h2'>Workout at home</h2>
                                    <span className='artikalolti_police'>Read now</span>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    )
}

export default Artikalolti
