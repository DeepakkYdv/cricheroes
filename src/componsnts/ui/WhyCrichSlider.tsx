"use client";
import React, { useState } from "react";
import Slider from "react-slick";
import Image from "next/image";

interface Feature {
  id: number;
  title: string;
  description: string;
  img: string;
}

const features: Feature[] = [
  {
    id: 1,
    title: "Live Scoring",
    description: "Get instant updates on ongoing matches with live scoring.",
    img: "https://media.cricheroes.in/server_images/website_images/why-cricheroes/live-scoring.jpg",
  },
  {
    id: 2,
    title: "Scorecard",
    description: "Explore player performances and match outcomes with a professional scorecard.",
    img: "https://media.cricheroes.in/server_images/website_images/why-cricheroes/scorecard.jpg",
  },
  {
    id: 3,
    title: "Organise Tournaments",
    description: "Seamlessly organise tournaments and plan them better.",
    img: "https://media.cricheroes.in/server_images/website_images/why-cricheroes/organise-tournaments.jpg",
  },
  {
    id: 4,
    title: "Live Streaming",
    description: "Get real-time cricket match updates with live streaming.",
    img: "https://media.cricheroes.in/server_images/website_images/why-cricheroes/live-streaming.jpg",
  },
  {
    id: 5,
    title: "The Dressing Room",
    description: "Explore customized merchandise and cricket equipment with CricHeroes Store.",
    img: "https://media.cricheroes.in/server_images/website_images/why-cricheroes/the-dressing-room.jpg",
  },
  {
    id: 6,
    title: "Leaderboards",
    description: "Track and compare your cricket stats with other players.",
    img: "https://media.cricheroes.in/server_images/website_images/why-cricheroes/leaderboards.jpg",
  },
  {
    id: 7,
    title: "CricInsights",
    description: "Get in-depth analysis of matches, players, and opponents.",
    img: "https://media.cricheroes.in/server_images/website_images/why-cricheroes/cricInsights.jpg",
  },
  {
    id: 8,
    title: "Highlights",
    description: "Watch AI-generated highlights from your live-stream matches.",
    img: "https://media.cricheroes.in/server_images/website_images/why-cricheroes/highlights.jpg",
  },
  {
    id: 9,
    title: "Looking",
    description: "Find players, umpires, and scorers with the Looking feature.",
    img: "https://media.cricheroes.in/server_images/website_images/why-cricheroes/looking.jpg",
  },
  {
    id: 10,
    title: "Cricket Community",
    description: "Join the worldwide CricHeroes community and connect with other players.",
    img: "https://media.cricheroes.in/server_images/website_images/why-cricheroes/cricket-community.jpg",
  },
];


const WhyCricHeroes = () => {
  const [active, setActive] = useState(0);

  const settings = {
    dots: false,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 2500,
    speed: 600,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    beforeChange: (_: any, next: number) => setActive(next),
  };

  return (
    <section className="py-20 bg-white text-center">
      <h2 className="text-4xl font-bold text-red-600 mb-12">
        Why CricHeroes?
      </h2>

      <div className="flex flex-col md:flex-row justify-center items-center gap-8">
        {/* Left Side - Features */}
        <div className="hidden md:flex flex-col items-end gap-6 text-right w-full md:w-1/3">
          {features.slice(0,5).map((f, idx) => (
            <div
              key={f.id}
              className={`cursor-pointer my-5 transition-all ${
                active === idx ? "text-black h-[12vh] font-semibold py-5 px-4 shadow-2xl" : "text-gray-600"
              }`}
              onMouseEnter={() => setActive(idx)}
            >
               <div className="flex">
     
      <div><h3 className="text-lg font-semibold">{f.title}</h3>
      <p className="text-sm">{f.description}</p></div>
       <div className="font-semibold text-gray-300 text-5xl ml-2"><h1>{f.id<10?"0"+f.id:f.id}</h1></div>
      </div>
            </div>
          ))}
        </div>

        {/* Center Image Slider */}
        <div className="w-[280px] md:w-[320px]">
          <Slider {...settings}>
            {features.map((f, idx) => (
              <div key={idx} className="p-4">
                <Image
                  src={f.img}
                  alt={f.title}
                  width={320}
                  height={600}
                  className="rounded-xl shadow-lg object-contain"
                />
              </div>
            ))}
          </Slider>
        </div>

        {/* Right Side - Mirrored Features */}
        <div className="hidden md:flex flex-col items-start gap-6 text-left w-1/3">
        {features.slice(5, 10).map((f, idx) => (
    <div
      key={f.id + "left"}
      className={`cursor-pointer transition-all my-5 ${
        active === f.id ? "text-black font-semibold h-[12vh] py-5 px-4 shadow-2xl" : "text-gray-600"
      }`}
      onMouseEnter={() => setActive(idx)}
    >
      <div className="flex">
      <div className="font-semibold text-gray-300 text-5xl mr-2"><h1>{f.id<10?"0"+f.id:f.id}</h1></div>
      <div><h3 className="text-lg font-semibold">{f.title}</h3>
      <p className="text-sm">{f.description}</p></div>
      </div>
    </div>
  ))}
        </div>
      </div>
    </section>
  );
};

export default WhyCricHeroes;
