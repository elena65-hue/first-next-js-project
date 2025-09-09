"use client";

import React, { useState } from 'react';
import { FaArrowRight } from "react-icons/fa";


const slides = [
  {
    id: 1,
    title: "Explore your place to stay",
    description: "We provide a variety of the best lodging accommodations for those of you who need it. Don't worry about the quality of the service.",
    image: "/traveling-with-off-road-car.jpg",
    button:"Explore More",
  },
  {
    id: 2,
    title: "Discover new adventures",
    description: "Find the best activities and experiences tailored just for you.",
    image: "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1470&q=80",
    button:"Explore More",

  },
  {
    id: 3,
    title: "Relax and unwind",
    description: "Enjoy peaceful stays in beautiful locations around the world.",
    image: "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1470&q=80",
    button:"Explore More",
                
              
  },
];

export default function Banner() {
  const [current, setCurrent] = useState(0);

  const goToSlide = (index) => {
    setCurrent(index);
  };

  return (
    <section className="relative w-full h-[600px] rounded-lg overflow-hidden">
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${index === current ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
          style={{ backgroundImage: `url(${slide.image})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
        >
          <div className="absolute inset-0 bg-black/30" />
          <div className="relative z-20 flex flex-col justify-center h-full px-8 md:px-35 text-white max-w-6xl">
            <h1 className="text-4xl md:text-6xl font-bold mb-4 drop-shadow-lg">{slide.title}</h1>
            <p className="text-lg md:text-xl max-w-xl mb-8 drop-shadow-md">{slide.description}</p>
            <button className="btn-primary flex">{slide.button}<FaArrowRight /></button>
          </div>
        </div>
      ))}

      {/* Navigation dots */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-3 z-30">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-4 h-4 rounded-full ${index === current ? 'bg-[var(--color-primary)]' : 'bg-gray-300'}`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
