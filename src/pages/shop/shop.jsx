import React from 'react'
import header from './Header.png'
import layout from './layout.png'
import experience from './womanincoffee.png'
import coffeeman from './coffeeman.png'
import woman from './twowoman.png'
import peoples from './threepeople.png'
import cup from './cup.png'
import laptop from './laptopguy.png'
import './shop.css'

export const Shop = () => {
    return (
        <>
            <div className="section">
                <div className='firstbody'>
                    <div className="intro-text">
                        <h1>Fresh coffee brewed with passion and precision</h1>
                        <p>Every cup tell a story. We craft and exceptional
                            coffee from carefully selected beans.roasted to perfection
                        </p>
                        {/* <div className="introbtn">
                            <button className='introorder'>Order</button>
                            <button className='introlearn'>Learn</button>
                        </div> */}
                    </div>
                    <div className="Images">
                        <img src={header} alt="" />
                    </div>
                </div>
            </div>
            <div className="discover">
                <div className="discover-text">
                    <p>Seasonal</p>
                    <h1>Discover our signature autumn blend</h1>
                    <p>A rich, smooth coffee that captures the warmth
                        of fall. Carefully roasted to bring out deep,
                        complex flavors.
                    </p>
                    <ul>
                        <li>Smooth and balanced</li>
                        <li>Ethical sourced beans</li>
                        <li>Small batch roasted</li>
                    </ul>
                    {/* <div className="introbtn">
                        <button className="explore">Explore</button>
                        <button className="details">Details</button>
                    </div> */}
                </div>
                <div className="layout-image">
                    <img src={layout} alt="" />
                </div>
            </div>
            <div className="whitebg">
                <div className="experience">
                    <div className="exp-text">
                        <h1>Experience the art of coffee</h1>
                        <p>Step into our world of carefully crafted
                            coffee. Each brew tells a story of passion.
                        </p>
                        {/* <div className="introbtn">
                            <button className="introlearn visit">Visit</button>
                            <button className="exp-order">Order</button>
                        </div> */}
                    </div>
                    <div className="Images">
                        <img src={experience} alt="" />
                    </div>
                </div>
            </div>
            <div className="commitment">
                <p>Why choose us</p>
                <h1>Our commitment to exceptional coffee</h1>
                <p>We believe in delivering the finest coffee
                    experience through careful selection and expert
                    craft
                </p>
                <div className="commit-flex">
                    <div className="commit-desc">
                        <div className="commit-img">
                            <img src={coffeeman} alt="" />
                        </div>
                        <h3>Quality ingredients</h3>
                        <p>We source the finest sustainable grown coffee beans</p>
                    </div>
                    <div className="commit-desc">
                        <div className="commit-img">
                            <img src={woman} alt="" />
                        </div>
                        <h3>Expert roasting</h3>
                        <p>Our roasters bring out the unique flavors of each
                            beans
                        </p>
                    </div>
                    <div className="commit-desc">
                        <div className="commit-img">
                            <img src={peoples} alt="" />
                        </div>
                        <h3>Sustainable practices</h3>
                        <p>We support ethical forming and environmental
                            responsibility
                        </p>
                    </div>
                </div>
                {/* <div className="introbtn commitbtn">
                    <button className="introlearn">Learn</button>
                    <button className='introlearn'>More</button>
                </div> */}
            </div>
            <div className="commitment">
                <div className="cup">
                    <img src={cup} alt="" />
                </div>
                <p>Our story</p>
                <h1>A passion for coffee, rooted in tradition</h1>
                <p>Founded by coffee lovers in the power of a
                    perfect brew. Our journey begin in a small
                    roastry,driven by passion and dedication
                </p>
                <div className="big-image">
                    <img src={laptop} alt="" />
                </div>
            </div>
            <footer className='footer'>
                <div className="footlogo">
                    <div className="logo"></div>
                    <p>Address:</p>
                    <p>Level 1, 12 sample st,sydney
                        NSW2000
                    </p>
                    <p>Contact:
                    </p>
                    <p>1800 123 4567
                    </p>
                    <p>email@example.com
                    </p>
                </div>
                <div className="link-site">
                    <ul>
                        <li>link one</li>
                        <li>link two</li>
                        <li>link three</li>
                    </ul>
                    <ul>
                        <li>link four</li>
                        <li>link five</li>
                        <li>link six</li>
                    </ul>
                </div>
            </footer>
        </>
    )
}
