"use client";

import React from "react";
import Slider from "react-slick";
import Image from "next/image";

const logos = [
  {
    src: "https://media.cricheroes.in/server_images/website_images/featured_in_1.png",
    alt: "YourStory",
  },
  {
    src: "https://media.cricheroes.in/server_images/website_images/featured_in_2.png",
    alt: "Economic Times",
  },
  {
    src: "https://media.cricheroes.in/server_images/website_images/featured_in_3.png",
    alt: "Hindustan Times",
  },
  {
    src: "https://media.cricheroes.in/server_images/website_images/featured_in_4.png",
    alt: "NDTV",
  },
  {
    src: "https://media.cricheroes.in/server_images/website_images/featured_in_5.png",
    alt: "Aaj Tak",
  },
  {
    src: "https://media.cricheroes.in/server_images/website_images/featured_in_6.png",
    alt: "Indian Express",
  },
];

const FeaturedIn = () => {
  const settings = {
    infinite: true,
    autoplay: true,
    speed: 2000,
    autoplaySpeed: 2500,
    slidesToShow: 5,
    slidesToScroll: 1,
    arrows: false,
    pauseOnHover: false,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 3 } },
      { breakpoint: 768, settings: { slidesToShow: 2 } },
      { breakpoint: 480, settings: { slidesToShow: 1 } },
    ],
  };

  return (
    <section className="py-16 bg-white text-center">
      <h2 className="text-2xl md:text-3xl font-semibold text-gray-800 mb-8">
        Featured In
      </h2>
      <div className="max-w-6xl mx-auto">
        <Slider {...settings}>
          {logos.map((logo, index) => (
            <div key={index} className="px-4">
              <div className="flex justify-center">
                <Image
                  src={logo.src}
                  alt={logo.alt}
                  width={200}
                  height={100}
                  className="object-contain grayscale hover:grayscale-0 transition-all duration-300"
                />
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
};

export default FeaturedIn;
