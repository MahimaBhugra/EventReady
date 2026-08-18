import React from 'react'
import "../../css/carousel.css"
// import { useEffect } from 'react';
const slides = [
    {
        src: '/images/Carousel2.jpg',
        title: 'Plan Smarter, Stress Less',
        subtitle: 'Your go-to platform for event essentials and custom checklists.',
    },
    {
        src: '/images/aboutUs_img.jpg',
        title: 'Event Planning, Perfected',
        subtitle: 'Never miss a detail with our step-by-step event checklists.',
    },
    {
        src: '/images/Carousel1.jpg',
        title: 'From Overwhelmed to Organized',
        subtitle: 'Smart tools and curated checklists for stress-free event planning.',
    },
];


function Carousel() {
    // useEffect(() => {
    //     const el = document.querySelector('#cinematicCarousel');
    //     if (el) el.setAttribute('data-bs-ride', 'carousel');
    //   }, []);
      
    return (
       
        <div className="carousel-fullscreen">
        <div id="cinematicCarousel" className="carousel slide" data-bs-ride="carousel" data-bs-interval="2000" data-bs-pause="false">
            <div className="carousel-inner">
                {slides.map((slide, index) => (
                    <div className={`carousel-item ${index === 0 ? 'active' : ''}`} key={index}>
                        <div className="carousel-bg">
                            <img src={slide.src} alt={slide.title} />
                        </div>
                        <div className="carousel-content">
                            <h1 className="animate-title">{slide.title}</h1>
                            <p className="animate-subtitle">{slide.subtitle}</p>
                        </div>
                    </div>
                ))}
            </div>
            <button className="carousel-control-prev" type="button" data-bs-target="#cinematicCarousel" data-bs-slide="prev">
                <span className="carousel-control-prev-icon" aria-hidden="true" />
                <span className="visually-hidden">Previous</span>
            </button>
            <button className="carousel-control-next" type="button" data-bs-target="#cinematicCarousel" data-bs-slide="next">
                <span className="carousel-control-next-icon" aria-hidden="true" />
                <span className="visually-hidden">Next</span>
            </button>
        </div>
    </div>
    )
}

export default Carousel