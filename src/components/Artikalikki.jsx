import React from 'react'
import "../styles/artikalikki.css"
import artikalikki_img_2 from "../images/artikalikki-img-2.png"
function Artikalikki() {
    return (
        <section className='artikalikki'>
            <div className="container">
                <div className="artikalikki__wrapper">
                    <div className="artikalikki_ukajonbek">
                        <h6 className='artikaliki_h6_1'><span>/</span> 09.03.2020 </h6> <h6 className='artikaliki_h6_2'>Andy Smith</h6>
                    </div>
                    <div className="artikalikki_orauka">
                        <h1 className='artikalikki_h1'>
                        Excepteur sint occaecat
                        </h1>
                        <p className='artikalikki_p'>
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                        </p>
                        <p className='artikalikki_p'>
                        At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident, similique sunt in culpa qui officia deserunt mollitia animi, id est laborum et dolorum fuga. Et harum quidem rerum facilis est et expedita distinctio. Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit quo minus id quod maxime placeat facere possimus, omnis voluptas assumenda est, omnis dolor repellendus. Temporibus autem quibusdam et aut officiis debitis aut rerum necessitatibus saepe eveniet ut et voluptates repudiandae sint et molestiae non recusandae. Itaque earum rerum hic tenetur a sapiente delectus, ut aut reiciendis voluptatibus maiores alias consequatur aut perferendis doloribus asperiores repellat.
                        </p>
                        <img className='artikalikki_img_2' src={artikalikki_img_2} alt="" />
                    </div>


                </div>
            </div>
        </section>
    )
}

export default Artikalikki
