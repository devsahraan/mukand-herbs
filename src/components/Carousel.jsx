import React from 'react'
import image1 from "/slider1.jpg"
import image2 from "/slider2.jpg"
import image3 from "/slider3.jpg"
import "../components/Carousel.css"
import { useNavigate } from 'react-router-dom'

function Carousel({setProgress}) {
    const navigate = useNavigate()

    const handleprogress = (progress,url) => {
        setProgress(progress)
        const timer = setTimeout(() => {
          setProgress(100);
          navigate(url);
        }, 1000);
    
      }
  return (
    <>
        <div id="carouselExampleControlsNoTouching" className="carousel slide carousel-fade" data-bs-touch="false" data-bs-ride="carousel">
            <div className="carousel-indicators">
                <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="0" className="rounded-circle bg-secondary" aria-label="Slide 1" style={{width: "20px", height: "20px" }}></button>
                <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="1" aria-label="Slide 2" className="rounded-circle bg-secondary active" style={{width: "20px", height: "20px" }} aria-current="true"></button>
                <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="2" aria-label="Slide 3" className="rounded-circle bg-secondary" style={{width: "20px", height: "20px" }}></button>
            </div>
            <div className="carousel-inner">
                <div className="carousel-item position-relative" data-bs-interval="5000">
                    <img src={image1} className="d-block w-100" alt="..." />
                    <div className="carousel-container-t">
                        <div className="caro-co animate__animated animate__zoomIn">
                            <h1>BIG SALE</h1>
                            <span>Discount <span>20% off For MukandHerb Members</span></span>
                            <button onClick={()=> handleprogress(85,"/shop")}>Discover Now</button>
                        </div>
                    </div>
                </div>
                <div className="carousel-item active" data-bs-interval="5000">
                    <img src={image2} className="d-block w-100" alt="..." />
                    <div className="carousel-container-t">
                        <div className="caro-co animate__animated animate__zoomIn">
                            <h1>BIG SALE</h1>
                            <span>Discount <span>20% off For MukandHerb Members</span></span>
                            <button onClick={()=> handleprogress(85,"/shop")}>Discover Now</button>
                        </div>
                    </div>
                </div>
                <div className="carousel-item" data-bs-interval="5000">
                    <img src={image3} className="d-block w-100" alt="..." />
                    <div className="carousel-container-t">
                        <div className="caro-co animate__animated animate__zoomIn">
                            <h1>BIG SALE</h1>
                            <span>Discount <span>20% off For MukandHerb Members</span></span>
                            <button onClick={()=> handleprogress(85,"/shop")}>Discover Now</button>
                        </div>
                    </div>
                </div>
            </div>
            <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleControlsNoTouching" data-bs-slide="prev">
                <span className="carousel-control-prev-icon " aria-hidden="true"></span>
                <span className="visually-hidden">Previous</span>
            </button>
            <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleControlsNoTouching" data-bs-slide="next">
                <span className="carousel-control-next-icon" aria-hidden="true"></span>
                <span className="visually-hidden">Next</span>
            </button>
        </div>
    </>
  )
}

export default Carousel