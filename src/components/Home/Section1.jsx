import React from 'react'
import "./Section1.css"

function Section1() {
    return (
        <div className="sec1 aos-init aos-animate" data-aos="fade-right" data-aos-duration="1000">
            <div className="lefty">
                <div className=" one1">
                    <span>Eat Natural </span><span>Herbs To Be <i>Healthy</i></span>
                </div>
                <div className="one2">
                    <p>Praesent egestas tristique nibh. Sed mollis, eros et ultrices tempus, mauris ipsum aliquam
                        libero, non
                        adipiscing dolor urna a orci. Fusce convallis metus id felis luctus adipiscing. Integer
                        tincidunt. Etiam
                        imperdiet imperdiet orci</p>
                </div>
                <div className="box1">
                    <div className="box-11">
                        <div className="circle"><i className="fa-solid fa-trophy fa-xl" style={{color: "#ffffff"}}></i></div>
                        <div className="right-22">
                            <span id="f11">Unbeatable quality</span>
                            <span>Greater productivity and relaxation</span>
                        </div>
                    </div>
                    <div className="box-22">
                        <div className="circle"><i className="fa-solid fa-truck fa-xl" style={{color: "#ffffff"}}></i></div>
                        <div className="right-22">
                            <span id="f11">Unbeatable quality</span>
                            <span>Greater productivity and relaxation</span>
                        </div>
                    </div>
                    <div className="box-33">
                        <div className="circle"><i className="fa-solid fa-plant-wilt fa-xl" style={{color: "#ffffff"}}></i>
                        </div>
                        <div className="right-22">
                            <span id="f11">Unbeatable quality</span>
                            <span>Greater productivity and relaxation</span>
                        </div>
                    </div>
                </div>
            </div>
            <div className="righty">
                <img src="/elsippse.png" alt=""/>
            </div>
        </div>
    )
}

export default Section1
