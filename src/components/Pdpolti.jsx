import React from 'react'
import "../styles/pdpolti.css"
import yulduzbolmoq from "../images/star.svg"
import yulduzjadvali from "../images/yulduzjadvali-pdp.svg"
import barry_m from "../images/pdpolti-img1.svg"
import like from "../images/pdpolti_like.png"
import dislike from "../images/pdpolti-dislike.svg"
import pdpolti_color_not from "../images/pdpolti_notcolor_like.svg"
import jg from "../images/JG.svg"
import mr from "../images/MR.svg"
import jm from "../images/JM.svg"
import pdpprofile_img5 from "../images/pdpolti_imgprofile5.svg"

function Pdpolti() {
    return (
        <section className='pdpolti'>
            <div className="container">
                <div className="pdpolti__wrapper">

                    <div className="pdpolti_reviews">
                    <h2 className='pdpolti_h9'>Reviews</h2>
                        <div className="pdp_bilmaslik">
                            <h1>5.0</h1>
                            <div className="pdpolti_oramaikki">
                                <img src={yulduzbolmoq} alt="" />
                                <p>18 reviews</p>
                            </div>

                        </div>
                        <div className="pdpolti_bratishkam">
                            <h2 className='pdpolti_h2'>Reviews</h2>
                            <img src={yulduzjadvali} alt="" />
                        </div>
                        <div className="pdpolti_reviews_btn">
                            <button className='pdpolti_btn1'>Write a review</button>
                            <button className='pdpolti_btn2'>Ask a question</button>
                        </div>
                    </div>



                    <div className="pdpolti_accounts">
                        <div className="pdpolti_account_1">
                            <div className="orjinbekk">
                                <div className="chester">
                                    <div className="pdpolti_account_1_ora">
                                        <img src={barry_m} alt="" />
                                        <h1 className='pdpolti_coount_1'>Barry M.</h1>
                                    </div>
                                    <img src={yulduzbolmoq} alt="" />
                                </div>
                                <div className="yozilgan_koment">
                                    <h2 className='pdpolti_account_h2'>
                                        Nice set, well packed! Quick delivery
                                    </h2>
                                    <p className='pdpolti_acconunt_1p'>
                                        These dumbbells are very nice. I’ve been using them for a couple of weeks now. Handles are comfortable, rubber seems a good formula. There was a smell that took a day or two to go away, I anticipated this, and let them air out a couple of days in garage.
                                        I’ve wanted a nice dumbbell set for a while, I’m glad I went with this set. I’ll be adding a few more pairs north of 50.
                                        Again faster has kept me going through quarantine!
                                    </p>
                                </div>
                            </div>

                            <div className="pdpolti_past">
                                <span className='pdpolti_sana'>05/28/2020</span>
                                <p className='pdpolti_pasttag'>Was this review helpful? <img src={like} alt="" /> <img src={dislike} alt="" /> </p>
                            </div>
                        </div>





                        <div className="pdpolti_account_1">
                            <div className="orjinbekk">
                                <div className="chester">
                                    <div className="pdpolti_account_1_ora">
                                        <img src={jg} alt="" />
                                        <h1 className='pdpolti_coount_1'>Jasmine G.</h1>
                                    </div>
                                    <img src={yulduzbolmoq} alt="" />
                                </div>
                                <div className="yozilgan_koment">
                                    <h2 className='pdpolti_account_h2'>
                                    Works great!
                                    </h2>
                                    <p className='pdpolti_acconunt_1p'>
                                    I do crossfit, and it works well for what I need. Super durable and can handle being dropped.
                                    </p>
                                </div>
                            </div>

                            <div className="pdpolti_past">
                                <span className='pdpolti_sana'>05/28/2020</span>
                                <p className='pdpolti_pasttag'>Was this review helpful? <img src={pdpolti_color_not} alt="" /> <img src={dislike} alt="" /> </p>
                            </div>
                        </div>




                        <div className="pdpolti_account_1">
                            <div className="orjinbekk">
                                <div className="chester">
                                    <div className="pdpolti_account_1_ora">
                                        <img src={mr} alt="" />
                                        <h1 className='pdpolti_coount_1'>Missy R.</h1>
                                    </div>
                                    <img src={yulduzbolmoq} alt="" />
                                </div>
                                <div className="yozilgan_koment">
                                    <h2 className='pdpolti_account_h2'>
                                    Dumbbells
                                    </h2>
                                    <p className='pdpolti_acconunt_1p'>
                                    Pre-ordered these dumbbells during Covid when I saw on their website that they were going to be restocked. Very impressed with the pre-order process and the shipping.
                                    </p>
                                </div>
                            </div>

                            <div className="pdpolti_past">
                                <span className='pdpolti_sana'>05/28/2020</span>
                                <p className='pdpolti_pasttag'>Was this review helpful? <img src={pdpolti_color_not} alt="" /> <img src={dislike} alt="" /> </p>
                            </div>
                        </div>



                        <div className="pdpolti_account_1">
                            <div className="orjinbekk">
                                <div className="chester">
                                    <div className="pdpolti_account_1_ora">
                                        <img src={jm} alt="" />
                                        <h1 className='pdpolti_coount_1'>Jennifer M.</h1>
                                    </div>
                                    <img src={yulduzbolmoq} alt="" />
                                </div>
                                <div className="yozilgan_koment">
                                    <h2 className='pdpolti_account_h2'>
                                    Dumbbells
                                    </h2>
                                    <p className='pdpolti_acconunt_1p'>
                                    Pre-ordered these dumbbells during Covid when I saw on their website that they were going to be restocked. Very impressed with the pre-order process and the shipping.
                                    </p>
                                </div>
                            </div>

                            <div className="pdpolti_past">
                                <span className='pdpolti_sana'>05/28/2020</span>
                                <p className='pdpolti_pasttag'>Was this review helpful? <img src={pdpolti_color_not} alt="" /> <img src={dislike} alt="" /> </p>
                            </div>
                        </div>





                        <div className="pdpolti_account_1">
                            <div className="orjinbekk">
                                <div className="chester">
                                    <div className="pdpolti_account_1_ora">
                                        <img src={pdpprofile_img5} alt="" />
                                        <h1 className='pdpolti_coount_1'>Barry M.</h1>
                                    </div>
                                    <img src={yulduzbolmoq} alt="" />
                                </div>
                                <div className="yozilgan_koment">
                                    <h2 className='pdpolti_account_h2'>
                                    Perfect set for your home gym!
                                    </h2>
                                    <p className='pdpolti_acconunt_1p'>
                                    These dumbbells are perfect! They were super fast to get here, too! 
                                    </p>
                                </div>
                            </div>

                            <div className="pdpolti_past">
                                <span className='pdpolti_sana'>05/28/2020</span>
                                <p className='pdpolti_pasttag'>Was this review helpful? <img src={pdpolti_color_not} alt="" /> <img src={dislike} alt="" /> </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Pdpolti
