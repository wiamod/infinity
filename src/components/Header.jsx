import React, { useRef } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import logo1 from "../images/againlogo1.svg"
import logo2 from "../images/againlogo2.svg"
import "../styles/header.css"
import lupa1 from "../images/lupa1.svg"
import lupa2 from "../images/lupa2.svg"
import account1 from "../images/account1.svg"
import account2 from "../images/account2.svg"
import shop1 from "../images/shop1.svg"
import shop2 from "../images/shop2.svg"
import burger1 from "../images/burger1.svg"
import burger2 from "../images/burger2.svg"
import shop_gantel from "../images/shop-gantel.png"
import removecha from "../images/dumaloq-remove.svg"
import ErrorPage from '../pages/ErrorPage'
function Header() {

    let address = useLocation()
    let modal = useRef()
    let cart = useRef()
    let total = useRef()


    function openModal() {
        modal.current.classList.add("show_modal")
        document.querySelector("body").classList.add("stop_scrolling")
    }
    function closeModal() {
        modal.current.classList.remove("show_modal")
        document.querySelector("body").classList.remove("stop_scrolling")
    }
    function openCart() {
        cart.current.classList.add("show_cart")
    }
    function closeUka() {
        cart.current.classList.remove("show_cart")
    }

    function minesBtn(e) {
        if (e.target.nextElementSibling.textContent >= 1) {
            e.target.nextElementSibling.textContent = Number(e.target.nextElementSibling.textContent) - 1

            total.current.textContent = `$ ${8 * Number(e.target.nextElementSibling.textContent)}.00`
        }

    }
    function plusBtn(e) {
        e.target.previousElementSibling.textContent = Number(e.target.previousElementSibling.textContent) + 1

        total.current.textContent = `$ ${8 * Number(e.target.previousElementSibling.textContent)}.00`
    }


    return (

        <>
            <div ref={cart} className="Cart">
                <div className="cart__wrapper">
                    <h2 className='uzbek__My_Cart' >My Cart</h2>
                    <p onClick={closeUka} className='close_cart' id='close_bek' >X</p>
                </div>
                <div className="cart__grid">

                    <div className="cart_card">
                        <img src={shop_gantel} alt="" />
                        <div className="cart_content">
                            <h3 className='iplosbe' >Dumbbell Singles</h3>
                            <h4 className='iplosbek'>3lb Single</h4>
                            <div className="cart_btn">
                                <button onClick={minesBtn}>-</button>
                                <span className='header_cart_1' >1</span>
                                <button onClick={plusBtn}>+</button>
                            </div>
                        </div>
                        <div>
                            <h5 className='nima_pul_h5' >$8.00</h5>
                            <img src={removecha} alt="" />
                        </div>
                    </div>
                </div>
                <div className="cart__wrapper1">
                    <h2 className='UZB_subtotal'>Subtotal</h2>
                    <span className='faqat_dollor25' ref={total}>$25.00</span>
                </div>
            </div>





            <div ref={modal} className="modal">
                <button onClick={closeModal} className='close_btn'>X</button>
                <ul className='modal__list'>

                    <li onClick={closeModal}  >
                        <NavLink to="/collection"  >
                            Collection
                        </NavLink>
                    </li>
                    <li onClick={closeModal} >
                        <NavLink to="/pdp">
                            PDP
                        </NavLink>
                    </li>
                    <li onClick={closeModal} >
                        <NavLink to="/plp">
                            PLP
                        </NavLink>
                    </li>
                    <li onClick={closeModal} >
                        <NavLink to="/about">
                            about
                        </NavLink>
                    </li>
                    <li onClick={closeModal} >
                        <NavLink to="/blog">
                            blog
                        </NavLink>
                    </li>
                    <li onClick={closeModal} >
                        <NavLink to="/artikal">
                            artikal
                        </NavLink>
                    </li>


                </ul>
            </div>





            <header className={address.pathname === "/" ? "header" : "main_header"}>
                <div className="container">
                    <div className="header_wrapper">
                        <div onClick={openModal} className="burger">
                            <img src={address.pathname === "/" ? burger1 : burger2} alt="" /></div>
                        <NavLink to="/">
                            <img className='headerbir_logo_1' src={address.pathname === "/" ? logo1 : logo2} alt="" />
                        </NavLink>
                        <ul className='header__list'>
                            <li>
                                <NavLink to="/collection"  >
                                    Collection
                                </NavLink>
                            </li>
                            <li>
                                <NavLink to="/pdp">
                                    PDP
                                </NavLink>
                            </li>
                            <li>
                                <NavLink to="/plp">
                                    PLP
                                </NavLink>
                            </li>
                            <li>
                                <NavLink to="/about">
                                    About
                                </NavLink>
                            </li>
                            <li>
                                <NavLink to="/blog">
                                    Blog
                                </NavLink>
                            </li>
                            <li>
                                <NavLink to="/artikal">
                                    Artikal
                                </NavLink>
                            </li>

                        </ul>
                        <div className="header_btn">
                            <img className='headerbir_lupa' src={address.pathname === "/" ? lupa1 : lupa2} alt="" />
                            <NavLink to="/error "> <img className='headerbir_account' src={address.pathname === "/" ? account1 : account2} alt="" /></NavLink>
                            <NavLink >   <img onClick={openCart} src={address.pathname === "/" ? shop1 : shop2} alt="" /> </NavLink>

                        </div>

                    </div>
                </div>
            </header>
        </>

    )
}

export default Header
