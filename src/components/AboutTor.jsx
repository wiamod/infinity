import React from 'react'
import "../styles/abouttor.css"
import about__tor from "../images/about-4.svg"

export default function AboutTor() {
    return (
        <section className=''>
            <div className="container">
                <div className="abouttor__wrapper">
                    <img className='abouttor_imguka' src={about__tor} alt="" />
                    <div className="aboutjiyanim">
                        <h1 className='aboutor_h1'>
                        Build outstanding equipment, Innovate and Inspire
                        </h1>
                        <p className='abouttor_p'>
                        Since 2006, Again Faster has produced top-quality gear for commercial gyms, CrossFit boxes, weekend warriors, and everyday athletes. But we’re also redefining what customers expect from a fitness company. We offer expert advice and inspiring stories of fitness and beyond to share with your friends.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    )
}
