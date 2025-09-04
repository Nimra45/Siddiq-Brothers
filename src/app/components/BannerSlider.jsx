// components/BannerSlider.jsx
"use client";
import React from "react";
import Slider from "react-slick";
import './BannerSlider.css';

export default function BannerSlider() {
  const settings = {
    dots: true,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 4000, // 4 seconds
    slidesToShow: 1,
    slidesToScroll: 1,
    swipeToSlide: true,
    arrows: false,
  };

 const banners = [
    { url: "/Banner.png", alt: "School Uniforms Banner" },
    { url: "/Banner2.png", alt: "Medical Uniforms Banner" }
  ];

  return (
    <div className="banner-slider">
      <Slider {...settings}>
        {banners.map((banner, index) => (
          <div key={index} className="banner-slide">
            <img src={banner.url} alt={banner.alt} className="banner-image" />
          </div>
        ))}
      </Slider>
    </div>
  );
}
