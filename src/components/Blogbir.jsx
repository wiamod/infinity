import React from 'react'
import "../styles/blogbir.css"
import sumkabratanchauz from "../images/sumka_kotargan_brat.svg"

function Blogbir() {
    return (
        <section className='BlogBir'>
            <div className="container">
                <div className="blogbir__wrapper">
                    <div className="xususiyblog__wrapper">
                        <div className="xususiyBlogcha">
                            <span className='spancha_brat1'>
                                Feature blog
                            </span>
                            <h3 className='kunda_birnarsa'>
                                A day in the woods
                            </h3>
                            <p className='sort_Mashqlari_shugullan'>
                                Conditioning Sandbag is a workout favorite that offers a versatile middle ground between the stability of a loaded barbell and the unpredictability of the playing field.
                            </p>
                            <span className='spancha_brat2'>
                                Read now
                            </span>
                        </div>
                        <img width="60%" className='sumkabratanchauz1' src={sumkabratanchauz} alt="" />
                    
                    </div>
     
                </div>
            </div>
            <div className="aboutbir__li">
                            <ul className='blog_ul' >
                                <li className='blog_li' >
                                Again faster
                                </li>


                                <li className='blog_li' >
                                Tutorial
                                </li>


                                <li className='blog_li' >
                                Interview
                                </li>


                                <li className='blog_li' >
                                Equipment
                                </li>



                            </ul>
                        </div>
        </section>
    )
}

export default Blogbir
