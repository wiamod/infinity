import React from 'react'
import "../styles/xususiyblog.css"
import sumkabratanchauz from "../images/sumka_kotargan_brat.svg"
function XususiyBlog() {
    return (
        <section className='xususiyblog'>
            <div className="container">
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
        </section>
    )
}

export default XususiyBlog
