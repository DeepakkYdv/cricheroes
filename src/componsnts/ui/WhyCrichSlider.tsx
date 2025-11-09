"use client";
import React from "react";
import Slider from "react-slick";
import { ArrowLeft, ArrowRight } from "lucide-react";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const WhyCricHeroeSlider = () => {
  const settings = {
    dots: false,
    infinite: true,
    speed: 600,
    slidesToShow: 4,
    slidesToScroll: 1,
    nextArrow: <ArrowRight size={28} />,
    prevArrow: <ArrowLeft size={28} />,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 3 } },
      { breakpoint: 768, settings: { slidesToShow: 2 } },
      { breakpoint: 480, settings: { slidesToShow: 1 } },
    ],
  };

  const images = [
    {
      src: "https://media.cricheroes.in/server_images/website_images/why-cricheroes/live-scoring.jpg",
      title: "Live Scoring",
      text: "Get instant updates on ongoing matches with live scoring.",
    },
    {
      src: "https://media.cricheroes.in/server_images/website_images/why-cricheroes/scorecard.jpg",
      title: "Scorecard",
      text: "Explore player performances and match outcomes.",
    },
    {
      src: "https://media.cricheroes.in/server_images/website_images/why-cricheroes/organise-tournaments.jpg",
      title: "Organise Tournaments",
      text: "Plan and manage cricket tournaments easily.",
    },
    {
      src: "https://media.cricheroes.in/server_images/website_images/why-cricheroes/live-streaming.jpg",
      title: "Live Streaming",
      text: "Watch your matches live in real-time.",
    },
  ];

  return (
    <div className="p-8 bg-gray-50">
      <h2 className="text-3xl font-bold mb-6 text-center">Why CricHeroes?</h2>
      <Slider {...settings}>
        {images.map((item, i) => (
          <div key={i} className="p-3">
            <div className="rounded-2xl overflow-hidden shadow-md">
              <img src={item.src} alt={item.title} className="w-full h-56 object-cover" />
              <div className="p-4 bg-white">
                <h3 className="text-lg font-semibold">{item.title}</h3>
                <p className="text-sm text-gray-600">{item.text}</p>
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default WhyCricHeroeSlider;
